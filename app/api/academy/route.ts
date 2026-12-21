import { env } from 'cloudflare:workers';
import { getLearner, signedOutView } from '../../learner';
export const dynamic = 'force-dynamic';
const result = (data: unknown,status=200) => Response.json(data,{status,headers:{'Cache-Control':'private, no-store'}});
export async function GET(req:Request) {
  const me = await getLearner(req);
  const DB=env.DB!;
  const section = new URL(req.url).searchParams.get('section');
  if(section === 'posts'){
    if (!me) return result({error:'Sign in to open the community.'},401);
    if (!await DB.prepare('SELECT 1 FROM learners WHERE account=?').bind(me.userId).first()) return result({error:'Finish your profile first.'},403);
    const rows = await DB.prepare('SELECT id,alias,topic,message,created,account = ? AS mine FROM posts ORDER BY created DESC LIMIT 60').bind(me?.userId||'').all();
    return result(rows.results);
  }
  if(!me) return signedOutView(req);
  const row = await DB.prepare('SELECT progress,revision FROM learners WHERE account=?').bind(me.userId).first<{progress:string,revision:number}>();
  return result({signedIn:true,account:me.userId,progress:row? JSON.parse(row.progress):null,revision:row?.revision||0});
}
export async function POST(req:Request) {
  if(req.headers.get('x-academy-action')!=='save'||!req.headers.get('content-type')?.includes('application/json')) return result({error:'Use the academy page.'},403);
  const me = await getLearner(req);
  if(!me) return result({error:'Please sign in.'},401);
  const db=env.DB!;
  const raw=await req.text();
  if(new TextEncoder().encode(raw).length>1500000) return result({error:'Back up your work locally. The cloud file is over 1.5 MB.'},413);
  let body;
  try { body=JSON.parse(raw); } catch { return result({error:'Invalid request.'},400); }
  // Identity is always read from the signed-in request. Reject stale tabs
  // before processing writes if another learner has since signed in.
  if(body?.account!==me.userId) return result({error:'Your sign-in has changed. Save a backup and reload before continuing.'},409);
  if(body.action==='enroll'){
    const profile=body.progress;
    if(profile?.format!==1||typeof profile.name!=='string'||!profile.name.trim()||profile.name.length>26||
       ![1,3,5,7].includes(profile.goal)||!Array.isArray(profile.saved)||!profile.done||!profile.notes)
      return result({error:'Choose a display name and weekly goal.'},400);
    const created=await db.prepare('INSERT OR IGNORE INTO learners(account,progress,revision) VALUES(?,?,1)')
      .bind(me.userId,JSON.stringify(profile)).run();
    if(!created.meta.changes)return result({error:'Your profile already exists. Reload to open it.'},409);
    return result({revision:1});
  }
  if(body.action==='save'&&body.progress?.format===1&&Number.isSafeInteger(body.revision)&&body.revision>0){
    const rev=body.revision;
    const data=JSON.stringify(body.progress);
    const response=
      await db.prepare('UPDATE learners SET progress=?,revision=revision+1 WHERE account=? AND revision=?').bind(data,me.userId,rev).run();
    if(!response.meta.changes) return result({error:'Another device saved changes. Download a backup and reload to see the latest version.'},409);
    return result({revision:rev+1});
  }
  if(!await db.prepare('SELECT 1 FROM learners WHERE account=?').bind(me.userId).first()) return result({error:'Finish your profile first.'},403);
  if(body.action==='post'){
    const {alias,topic,message}=body;
    if(typeof alias!=='string'||!alias.trim()||alias.length>26||!['Project','Question','Tip'].includes(topic)||typeof message!=='string'||message.trim().length<8||message.length>700)
      return result({error:'Use a short name and write 8–700 characters.'},400);
    const now=Date.now();
    const saved=await db.prepare('INSERT INTO posts(id,account,alias,topic,message,created) SELECT ?,?,?,?,?,? WHERE NOT EXISTS (SELECT 1 FROM posts WHERE account=? AND created>?)').bind(crypto.randomUUID(),me.userId,alias.trim(),topic,message.trim(),now,me.userId,now-30000).run();
    return saved.meta.changes?result({ok:true}):result({error:'Wait 30 seconds between posts.'},429);
  }
  if(body.action==='delete'&&typeof body.id==='string'){
    await db.prepare('DELETE FROM posts WHERE account=? AND id=?').bind(me.userId,body.id).run();
    return result({ok:true});
  }
  return result({error:'Invalid action.'},400);
}
