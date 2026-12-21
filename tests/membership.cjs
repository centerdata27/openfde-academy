// Run with Node 24 from the project root. All accounts exist only in memory.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {DatabaseSync} = require('node:sqlite');
const ts = require('typescript');
const jose = require('jose');

const db = new DatabaseSync(':memory:');
for (const file of fs.readdirSync('drizzle').sort()) {
  if (file.endsWith('.sql')) db.exec(fs.readFileSync('drizzle/' + file, 'utf8'));
}

// Adapt the same SQL and bound parameters used by the Worker to SQLite.
function prepare(sql, values = []) {
  const statement = db.prepare(sql);
  return {
    bind: (...args) => prepare(sql, args),
    first(column) {
      const row = statement.get(...values);
      return (column ? row?.[column] : row) ?? null;
    },
    run: () => ({success:true, meta:statement.run(...values)}),
    all: () => ({success:true, results:statement.all(...values)})
  };
}
const env = {DB:{prepare, batch:statements => statements.map(q => q.run())}};
let legacyIdentity = null;
let googleKeys;
const modules = new Map();
function load(file) {
  if (modules.has(file)) return modules.get(file);
  function imports(name) {
    if (name === 'cloudflare:workers') return {env};
    // Test the production token verifier with fresh, local test keys.
    if (name === 'jose') return {...jose, createRemoteJWKSet:() => async () => googleKeys.publicKey};
    if (name.endsWith('/chatgpt-auth')) return {
      getChatGPTUser: async () => legacyIdentity,
      chatGPTSignInPath: () => '/signin-with-chatgpt'
    };
    if (name.startsWith('@/curriculum/')) {
      const data = fs.readFileSync(name.split('?')[0].slice(2));
      return {default:name.endsWith('?raw') ? data.toString() : 'data:application/zip;base64,' + data.toString('base64')};
    }
    if (name.startsWith('.')) return load(path.join(path.dirname(file), name + '.ts'));
    return require(name);
  }
  const code = ts.transpile(fs.readFileSync(file,'utf8'), {
    module:ts.ModuleKind.CommonJS, target:ts.ScriptTarget.ES2022
  });
  const exports = {};
  modules.set(file, exports);
  new Function('require', 'exports', code)(imports, exports);
  return exports;
}
const routes = {};
for (const name of ['academy','auth','classroom']) routes[name] = load('app/api/' + name + '/route.ts');

// A separate cookie jar simulates each device without using a live account.
function device() {
  const cookies = new Map();
  async function call(endpoint, body, extraHeaders = {}) {
    const origin = 'https://example.com';
    const name = endpoint.split('?')[0];
    const method = body ? 'POST' : 'GET';
    const headers = {
      origin,
      cookie:[...cookies].map(([key,value]) => key + '=' + value).join('; '),
      'x-academy-action':name === 'auth' ? 'auth' : 'save',
      'content-type':'application/json',
      ...extraHeaders
    };
    const request = new Request(origin + '/api/' + endpoint, {method, headers, body:JSON.stringify(body)});
    const response = await routes[name][method](request);
    for (const cookie of response.headers.getSetCookie()) {
      const [key,...parts] = cookie.split(';')[0].split('=');
      if (!parts.join('') || /Max-Age=0/i.test(cookie)) cookies.delete(key);
      else cookies.set(key,parts.join('='));
    }
    return response;
  }
  async function read(endpoint = 'academy') {
    const response = await call(endpoint);
    assert.equal(response.status, 200, endpoint);
    return response.json();
  }
  async function auth(body) {
    const response = await call('auth', body);
    assert.equal(response.status, 200, body.action);
    assert.equal((await response.json()).ok, true);
    if (body.action !== 'logout') {
      const cookie = response.headers.getSetCookie().find(s => /HttpOnly/i.test(s) && !/Max-Age=0/i.test(s));
      assert.ok(cookie, 'Login returns an HttpOnly cookie');
      assert.match(cookie, /;\s*Secure/i);
      assert.match(cookie, /SameSite=(Lax|Strict)/i);
    }
  }
  async function classroom(status) {
    for (const part of ['access','materials','source']) {
      const response = await call('classroom?part=' + part);
      assert.equal(response.status, status, part);
      assert.match(response.headers.get('cache-control'), /no-store/);
    }
  }
  return {cookies, call, read, auth, classroom};
}

const signup = () => ({
  action:'signup', email:crypto.randomUUID() + '@example.com', password:crypto.randomUUID()
});
const progress = {format:1, name:'Student', goal:3, saved:[], done:{}, notes:{}};

async function membership() {
  const first = device();
  const credentials = signup();
  assert.equal((await first.call('auth', credentials)).status, 403);
  assert.equal((await first.read()).signedIn, false);
  assert.equal((await first.read('auth')).cookies, true);
  await first.classroom(401);
  assert.equal((await first.call('academy', {action:'enroll',progress})).status, 401);
  assert.equal((await first.call('academy?section=posts')).status, 401);
  assert.equal((await first.call('auth', credentials, {'x-academy-action':''})).status, 403);
  assert.equal((await first.call('auth', credentials, {'sec-fetch-site':'cross-site'})).status, 403);
  assert.equal((await first.call('auth', {...credentials,password:'short'})).status, 400);
  await first.auth(credentials);
  const {signedIn, account, revision} = await first.read();
  assert.equal(signedIn, true);
  assert.ok(account);
  assert.equal(revision, 0);
  const {password_hash} = db.prepare('SELECT password_hash FROM identities WHERE account=?').get(account);
  assert.ok(password_hash && !password_hash.includes(credentials.password));
  await first.classroom(403);
  assert.equal((await first.call('academy?section=posts')).status, 403);

  const enroll = {action:'enroll', account, progress};
  assert.equal((await first.call('academy', enroll)).status, 200);
  assert.equal((await first.call('academy', enroll)).status, 409);
  await first.classroom(200);
  const lesson = {...progress, active:'3-1', notes:{'3-1':'My private notes'}};
  const save = {action:'save', account, progress:lesson, revision:1};
  assert.equal((await first.call('academy', save)).status, 200);
  assert.equal((await first.call('academy', save)).status, 409);
  assert.equal((await first.call('auth', {action:'logout',account:'stale-tab'})).status,409);

  const stale = device();
  for (const [key,value] of first.cookies) stale.cookies.set(key,value);
  await first.auth({action:'logout',account});
  await first.classroom(401);
  await stale.classroom(401);
  assert.equal((await stale.call('academy', save)).status, 401);

  const next = device();
  await next.read();
  const upper = {...credentials, email:credentials.email.toUpperCase()};
  assert.equal((await next.call('auth', upper)).status, 409);
  const login = {...upper, action:'signin'};
  assert.equal((await next.call('auth', {...login,password:crypto.randomUUID()})).status, 401);
  await next.classroom(401);
  await next.auth(login);
  const restored = await next.read();
  assert.equal(restored.account, account);
  assert.deepEqual(restored.progress, lesson);
  assert.equal(restored.revision, 2);
  await next.classroom(200);

  const other = device();
  await other.read();
  await other.auth(signup());
  const separate = await other.read();
  assert.notEqual(separate.account, account);
  assert.equal(separate.progress, null);
  assert.equal((await other.call('academy', {...save,revision:2})).status, 409);
  assert.deepEqual((await next.read()).progress, lesson);
  db.prepare('UPDATE sessions SET expires=0 WHERE account=?').run(account);
  await next.classroom(401);
  assert.equal((await next.read()).signedIn, false);
  return credentials.email;
}

async function migration() {
  const account = crypto.randomUUID();
  const old = {...progress, name:'Returning learner', active:'7-2', saved:['7-2']};
  db.prepare('INSERT INTO learners VALUES (?,?,?)').run(account,JSON.stringify(old),9);
  const returning = device();
  assert.ok(!(await returning.read('academy?legacy=1')).legacyTicket);
  legacyIdentity = {userId:account};
  const {legacyName, legacyTicket} = await returning.read('academy?legacy=1');
  assert.equal(legacyName, old.name);
  assert.ok(legacyTicket);
  await returning.classroom(401);
  const credentials = signup();
  const anotherBrowser = device();
  await anotherBrowser.read();
  assert.equal((await anotherBrowser.call('auth',{...credentials,linkLegacy:true,legacyTicket})).status, 403);
  legacyIdentity = null;
  assert.equal((await returning.call('auth',{...credentials,linkLegacy:true,legacyTicket})).status, 403);
  legacyIdentity = {userId:account};
  await returning.auth({...credentials,linkLegacy:true,legacyTicket});
  legacyIdentity = null;
  const profile = await returning.read();
  assert.equal(profile.account, account);
  assert.deepEqual(profile.progress, old);
  assert.equal(profile.revision, 9);
  await returning.classroom(200);
  await returning.auth({action:'logout',account});
  await returning.read();
  await returning.auth({...credentials,action:'signin'});
  assert.deepEqual((await returning.read()).progress, old);
  legacyIdentity = {userId:account};
  assert.ok(!(await device().read('academy?legacy=1')).legacyTicket);
  legacyIdentity = null;
}

async function googleLogin(existingEmail) {
  const learner = device();
  assert.ok(!(await learner.read()).googleClientId);
  assert.equal((await learner.call('auth',{action:'google'})).status, 503);
  env.GOOGLE_CLIENT_ID = '123456789012-local-test.apps.googleusercontent.com';
  googleKeys = await jose.generateKeyPair('RS256');
  const {googleClientId, nonce} = await learner.read();
  assert.equal(googleClientId, env.GOOGLE_CLIENT_ID);
  assert.ok(nonce);
  const claims = {
    iss:'https://accounts.google.com', aud:googleClientId, sub:'100000000000000000001',
    nonce, email:existingEmail, email_verified:true
  };
  async function google(overrides = {}) {
    const credential = await new jose.SignJWT({...claims,...overrides})
      .setProtectedHeader({alg:'RS256', kid:'local-test'})
      .setIssuedAt().setExpirationTime('5m').sign(googleKeys.privateKey);
    return {action:'google', credential};
  }
  for (const invalid of [{aud:'another-app'}, {iss:'https://example.com'}, {azp:'other-client'},
                          {nonce:'another-device'}, {email_verified:false}]) {
    const response = await learner.call('auth', await google(invalid));
    assert.equal(response.status, 401);
  }
  await learner.classroom(401);
  const request = await google();
  await learner.auth(request);
  const {account, progress:initial} = await learner.read();
  assert.ok(account);
  // Matching an email address alone must never open somebody's existing profile.
  assert.equal(initial, null);
  assert.equal((await learner.call('academy',{action:'enroll',account,progress})).status, 200);
  await learner.classroom(200);
  await learner.auth({action:'logout',account});
  assert.equal((await learner.call('auth',request)).status, 401, 'A browser cannot reuse a Google credential');
  const next = device();
  const challenge = await next.read();
  await next.auth(await google({nonce:challenge.nonce,email:'new-address@example.com'}));
  assert.equal((await next.read()).account, account);
  assert.deepEqual((await next.read()).progress, progress);
}

async function main() {
  const email = await membership();
  await migration();
  await googleLogin(email);
  console.log('Membership, classroom access, profile migration and offline Google sign-in tests passed.');
}
main().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => db.close());
