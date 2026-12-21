import { env } from 'cloudflare:workers';
import { createHash, randomBytes } from 'node:crypto';
import { getChatGPTUser, chatGPTSignInPath } from './chatgpt-auth';

const sessionKey = '__Host-ofde-session';
const browserKey = '__Host-ofde-browser';
const lifetime = 30 * 24 * 60 * 60;

export function digest(value: string) {
  return createHash('sha256').update(value).digest('hex');
}

function readCookie(req: Request, name: string) {
  const value = req.headers.get('cookie')?.split(';')
    .map(item => item.trim()).find(item => item.startsWith(name + '='))?.slice(name.length + 1);
  return value && /^[0-9a-f]{64}$/.test(value) ? value : '';
}

function cookie(name: string, value: string, seconds: number) {
  return `${name}=${value}; Secure; HttpOnly; SameSite=Lax; Path=/; Max-Age=${seconds}`;
}

export function authResult(data: object, status = 200, setCookie = '') {
  const headers = new Headers({
    'Cache-Control':'private, no-store, max-age=0',
    'Cross-Origin-Resource-Policy':'same-origin',
    'X-Content-Type-Options':'nosniff'
  });
  if (setCookie) headers.set('Set-Cookie',setCookie);
  return Response.json(data,{status,headers});
}

export const browserId = (req: Request) => readCookie(req,browserKey);
export function googleClientId() {
  const id = env.GOOGLE_CLIENT_ID?.trim();
  return id && /^[0-9]+-[a-zA-Z0-9_-]+\.apps\.googleusercontent\.com$/.test(id) ? id : '';
}

// Only a first-time transfer uses the original hosted identity. A platform
// cookie alone never opens the classroom, including after a learner signs out.
export async function previousProfile(browser: string) {
  const previous = await getChatGPTUser();
  if (!previous || !browser) return null;
  const row = await env.DB!.prepare(
    'SELECT progress FROM learners WHERE account=? AND NOT EXISTS (SELECT 1 FROM identities WHERE account=learners.account)'
  ).bind(previous.userId).first<{progress:string}>();
  if (!row) return null;
  return {
    account: previous.userId,
    name: JSON.parse(row.progress).name || 'OpenFDE learner',
    ticket: digest('transfer:' + browser + ':' + previous.userId)
  };
}

export async function signedOutView(req: Request) {
  const browser = browserId(req) || randomBytes(32).toString('hex');
  const google = googleClientId();
  const legacy = new URL(req.url).searchParams.get('legacy') === '1'
    ? await previousProfile(browser) : null;
  return authResult({
    signedIn:false,
    legacyLogin:chatGPTSignInPath('/?account=legacy'),
    ...(legacy && {legacyName:legacy.name,legacyTicket:legacy.ticket}),
    ...(google && {googleClientId:google,nonce:digest('google:' + browser)})
  },200,cookie(browserKey,browser,3600));
}

export async function getLearner(req: Request) {
  const session = readCookie(req,sessionKey);
  if (!session) return null;
  return env.DB!.prepare('SELECT account AS userId FROM sessions WHERE digest=? AND expires>?')
    .bind(digest(session), Date.now()).first<{userId:string}>();
}

export async function beginSession(req: Request, account: string) {
  const session = randomBytes(32).toString('hex');
  const old = readCookie(req,sessionKey);
  const db = env.DB!;
  const now = Date.now();
  await db.batch([
    db.prepare('DELETE FROM sessions WHERE digest=? OR expires<=?').bind(digest(old),now),
    db.prepare('DELETE FROM auth_limits WHERE expires<=?').bind(now),
    db.prepare('INSERT INTO sessions(digest,account,expires) VALUES(?,?,?)')
      .bind(digest(session),account,now + lifetime * 1000)
  ]);
  return authResult({ok:true},200,cookie(sessionKey,session,lifetime));
}

export async function endSession(req: Request, account: unknown) {
  const learner = await getLearner(req);
  if (learner && learner.userId !== account) {
    return authResult({error:'Your account changed. Reload this page before signing out.'},409);
  }
  const current = readCookie(req,sessionKey);
  if (current) await env.DB!.prepare('DELETE FROM sessions WHERE digest=?').bind(digest(current)).run();
  return authResult({ok:true},200,cookie(sessionKey,'',0));
}

