import { env } from 'cloudflare:workers';
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { Buffer } from 'node:buffer';
import { createRemoteJWKSet, jwtVerify } from 'jose';
import { z } from 'zod';
import {
  authResult, beginSession, browserId, digest, endSession,
  getLearner, googleClientId, previousProfile
} from '../../learner';

export const dynamic = 'force-dynamic';
const googleKeys = createRemoteJWKSet(new URL('https://www.googleapis.com/oauth2/v3/certs'));
const emailInput = z.string().trim().email().max(254);
const reject = (error: string, status = 400) => authResult({error}, status);
const waitMessage = 'Too many tries. Wait 10 minutes before trying again.';

export async function GET(req: Request) {
  return authResult({cookies:Boolean(browserId(req))});
}

// Count attempts atomically, even when requests arrive at the same time.
async function allowed(key: string, max: number) {
  const now = Date.now();
  const counter = await env.DB!.prepare(`
    INSERT INTO auth_limits(key,count,expires) VALUES(?,1,?)
    ON CONFLICT(key) DO UPDATE SET
      count=CASE WHEN expires<=? THEN 1 ELSE count+1 END,
      expires=CASE WHEN expires<=? THEN excluded.expires ELSE expires END
    RETURNING count`)
    .bind(digest(key),now + 600_000,now,now).first<{count:number}>();
  return Boolean(counter && counter.count <= max);
}

// The stored format includes the algorithm and its cost so that a later
// release can migrate passwords without changing existing sign-ins.
function passwordKey(value: string, salt: string) {
  return scryptSync(value,salt,32,{N:32768,r:8,p:3,maxmem:64 * 1024 * 1024});
}
function encodePassword(value: string) {
  const salt = randomBytes(16).toString('hex');
  return ['scrypt','32768','8','3',salt,passwordKey(value,salt).toString('hex')].join(':');
}
function matchesPassword(value: string, saved?: string) {
  const [, , , ,salt,expected] = (saved || '').split(':');
  // Do the same work when the email is unknown.
  const actual = passwordKey(value,salt || randomBytes(16).toString('hex'));
  const known = Buffer.from(expected || '0'.repeat(64),'hex');
  return known.length === actual.length && timingSafeEqual(actual,known) && !!saved;
}

async function googleSubject(credential: string, browser: string) {
  const clientId = googleClientId();
  if (!clientId) return null;
  try {
    const {payload} = await jwtVerify(credential,googleKeys,{
      issuer:['accounts.google.com','https://accounts.google.com'],
      audience:clientId, algorithms:['RS256'], maxTokenAge:'5m',
      requiredClaims:['exp','iat','sub','nonce','email_verified']
    });
    if (!payload.sub || payload.email_verified !== true ||
        payload.nonce !== digest('google:' + browser) ||
        (payload.azp !== undefined && payload.azp !== clientId)) return null;
    if (!await allowed('token:' + credential,1)) return null;
    return payload.sub;
  } catch {
    return null;
  }
}

type Login = {account:string, password_hash:string};
async function authenticate(req: Request) {
  const site = req.headers.get('sec-fetch-site');
  if ((site && site !== 'same-origin') || req.headers.get('x-academy-action') !== 'auth' ||
      req.headers.get('content-type')?.split(';')[0] !== 'application/json') {
    return reject('Open the sign-in page and try again.',403);
  }
  if (Number(req.headers.get('content-length')) > 16_384) return reject('Request too large.',413);
  const raw = await req.text();
  if (raw.length > 16_384) return reject('Request too large.',413);
  let body;
  try { body = JSON.parse(raw); } catch { return reject('Invalid request.'); }
  if (!body || typeof body !== 'object') return reject('Invalid request.');
  const {action,password,credential,linkLegacy} = body;
  if (action === 'logout') return endSession(req,body.account);
  if (!['signin','signup','google'].includes(action)) return reject('Unknown sign-in method.');
  const browser = browserId(req);
  if (!browser) return reject('Allow cookies and refresh the page to sign in.',403);
  if (await getLearner(req)) return reject('You are already signed in. Reload to open your account.',409);

  const ip = req.headers.get('cf-connecting-ip');
  if (!await allowed('browser:' + browser,30) || (ip && !await allowed('ip:' + ip,100))) {
    return reject(waitMessage,429);
  }

  let account = 'ofde_' + crypto.randomUUID();
  if (linkLegacy) {
    const previous = await previousProfile(browser);
    if (!previous || previous.ticket !== body.legacyTicket || action === 'signin') {
      return reject('Your earlier profile could not be confirmed. Open the transfer link again.',403);
    }
    account = previous.account;
  }
  const db = env.DB!;
  let identity: string;
  let hash: string | null = null;
  if (action === 'google') {
    if (!googleClientId()) return reject('Google sign-in is unavailable. Use your email and password.',503);
    const sub = typeof credential === 'string' && await googleSubject(credential,browser);
    if (!sub) return reject('Google could not confirm this sign-in. Please try again.',401);
    // A Google identity is identified by Google's stable subject. Do not
    // merge profiles by email, since passwords do not prove mailbox ownership.
    identity = 'google:' + sub;
    const existing = await db.prepare('SELECT account FROM identities WHERE identity=?')
      .bind(identity).first<{account:string}>();
    if (existing && !linkLegacy) return beginSession(req,existing.account);
  } else {
    const input = emailInput.safeParse(body.email);
    if (!input.success) return reject('Enter a valid email address.');
    if (typeof password !== 'string' || !password || password.length > 128) {
      return reject('Enter a password of up to 128 characters.');
    }
    identity = 'email:' + input.data.toLowerCase();
    if (!await allowed(identity,10)) return reject(waitMessage,429);
    if (action === 'signin') {
      const login = await db.prepare('SELECT account,password_hash FROM identities WHERE identity=?')
        .bind(identity).first<Login>();
      if (!matchesPassword(password,login?.password_hash) || !login) {
        return reject('That email or password is incorrect.',401);
      }
      return beginSession(req,login.account);
    }
    if ([...password].length < 12) return reject('Use at least 12 characters for your password.');
    hash = encodePassword(password);
  }
  const created = await db.prepare(
    'INSERT OR IGNORE INTO identities(identity,account,password_hash,created) VALUES(?,?,?,?)'
  ).bind(identity,account,hash,Date.now()).run();
  if (!created.meta.changes) return reject('This login is already in use. Sign in or choose a different one.',409);
  return beginSession(req,account);
}

export async function POST(req: Request) {
  try { return await authenticate(req); }
  catch { return reject('We couldn’t finish signing you in. Please try again.',503); }
}

