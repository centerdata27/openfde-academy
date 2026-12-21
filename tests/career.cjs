// Run from the repository root with node tests/career.cjs. Never touches account data.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=file=>fs.readFileSync(file,'utf8');
const ctx={console,URL,clearInterval,addEventListener(){},document:{addEventListener(){}}};
ctx.window=ctx;
vm.createContext(ctx);
const run=source=>vm.runInContext(source,ctx);
for(const file of ['icons','catalog','accounts','access','weeks','academy'])run(read('public/'+file+'.js'));
run('book=courseIDs.flatMap(n=>lessons[n].map((l,i)=>n+"-"+i))');
for(const route of ['assessment','instructor','career','practicum','challenges','customers','interviews']){
 assert.equal(run('publicPage')(route),false);
 assert.equal(fs.existsSync('public/'+route+'.js'),false);
 assert.equal(vm.runInContext('typeof '+route+'Page',ctx),'undefined');
}
const scripts=['foundations','engineering','intelligence','professional','missions','labs','projects','runner','profile','syntax','syntax-tools','syntax-basics','syntax-web','syntax-data','syntax-ai','syntax-launch','syntax-capstone','classroom','career','instructor','customers','challenges','interviews','practicum'];
run(scripts.map(n=>read('curriculum/'+n+'.js')).join('\n;\n'));
run('user={signedIn:true,account:"unit-test",revision:1}');
const old=run('blank()');
delete old.career;old.done['1-0']='2026-01-01';
ctx.restore(old);
assert.equal(run('xp()'),50);
assert.equal(ctx.careerMetrics().total,0);
for(const [query,expected] of [
 ['What is an API?','6-1'],['What is a function in Python?','3-3'],['What does an FDE do?','1-0'],
 ['Explain a SQL join','7-5'],['What is RAG?','10-0'],['Docker','11-2'],['What is an embedding?','10-3']
])assert.equal(ctx.instructorFind(query,'1-0'),expected,query);
assert.equal(run('challengeTasks.reduce((n,t)=>n+t.checks.length,0)'),42);
assert.equal(run('interviewRounds.flatMap(r=>r.questions).length'),12);
assert.equal(run('projectRubrics.length'),6);
assert.equal(run('careerQuestions.every(q=>q.options[q.key] && lessonById(q.lesson))'),true);
assert.equal(run('new Set(careerQuestions.map(q=>q.skill)).size'),10);
assert.equal(ctx.projectDemoUrl('javascript:alert(1)'),'');
run(`state.career.projects={
 0:{url:'https://one.example.com',deployed:true},
 1:{url:'https://one.example.com/',deployed:true},
 2:{url:'https://two.example.com/',deployed:false}
}`);
assert.equal(ctx.projectLiveCount(),1);
run(`state=blank();
for(const id of book) state.done[id]=day();
for(const [field,n] of [['customers',4],['projects',5],['challenges',9],['interviews',3]]){
 for(let i=0;i<n;i++)state.career[field][i]={best:field==='challenges'?100:80};
}
for(let i=0;i<3;i++)Object.assign(state.career.projects[i],{deployed:true,url:'https://demo'+i+'.example.com/'});
state.career.practicum.best=80;
state.career.assessment.last=careerQuestions.map(q=>q.key);`);
assert.equal(ctx.careerMetrics().total,100);
assert.equal(ctx.careerMetrics().passed,8);
const saved=run('JSON.stringify(state)');
run('state=blank()');
ctx.restore(JSON.parse(saved));
assert.equal(ctx.careerMetrics().passed,8);
assert.match(ctx.careerPage(),/met every practice target/);
run('state.career.challenges[0].best=99');
assert.equal(ctx.careerMetrics().passed,7);
assert.equal(ctx.careerNext(ctx.careerMetrics())[1],'challenges');
for(const [route,max] of [['challenges',9],['interviews',3],['customers',4],['project',6]]){
 for(let i=0;i<max;i++){
   const html=ctx[route+'Page'](String(i));
   assert(!html.includes('undefined'),route);
   assert(html.includes('<h1'),route);
 }
}
for(const route of ['instructor','assessment','practicum','career','badges','progress']){
 assert.match(ctx[route+'Page'](),/<h1/);
}
console.log('Career Lab routes, skill matching, scoring, migration and progress restored successfully.');
