// Test the actual route handlers with SQLite in memory and simulated identities.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const ts = require('typescript');
const {DatabaseSync} = require('node:sqlite');
const db = new DatabaseSync(':memory:');
const source = file => fs.readFileSync(file,'utf8');
db.exec(source('drizzle/0000_noisy_bastion.sql'));
const env = {DB:{prepare:sql=>({bind:(...values)=>({first:()=>db.prepare(sql).get(...values)})})}};
let learner = null;
function imports(key) {
  if(key==='cloudflare:workers')return {env};
  if(key==='../../learner')return {getLearner:async()=>learner};
  const file=key.split('?')[0].replace(/^@\//,'');
  return {default:key.endsWith('?raw')?source(file):'data:application/zip;base64,'+fs.readFileSync(file).toString('base64')};
}
const handler={};
const code=ts.transpile(source('app/api/classroom/route.ts'),{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022});
new Function('require','exports',code)(imports,handler);
const request=part=>handler.GET(new Request('https://example.com/api/classroom?part='+part));
async function expectAll(status){
  for(const part of ['access','materials','source']){
    const response=await request(part);
    assert.equal(response.status,status);
    assert.match(response.headers.get('cache-control'),/no-store/);
  }
}
async function main(){
  await expectAll(401);
  learner={userId:'first'};
  await expectAll(403);
  db.prepare('INSERT INTO learners (account, progress, revision) VALUES (?, ?, ?)').run('first','{}',1);
  await expectAll(200);
  const content=await (await request('materials')).text();
  assert(content.includes('window.studyReady = true'));
  assert(content.includes('function lessonPage'));
  assert(content.includes('function learnPanel'));
  assert(content.includes('Object.assign(window.learnExamples'));
  learner={userId:'second'};
  await expectAll(403);
  learner=null;
  await expectAll(401);
  for(const name of fs.readdirSync('curriculum')){
    assert(!fs.existsSync('public/'+name),name+' should stay outside the public directory');
  }
  const catalog=JSON.parse(source('public/catalog.js').split('Object.assign(window,')[1].split(');\n')[0]);
  const lessons=Object.values(catalog.lessons).flat();
  assert.equal(lessons.length,130);
  for(const item of lessons)assert.deepEqual(Object.keys(item).sort(),['lang','minutes','title']);
  console.log('Catalog and classroom access tests passed.');
}
main().catch(error=>{console.error(error);process.exitCode=1});
