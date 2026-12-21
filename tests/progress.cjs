// Run with node tests/progress.cjs. All learner data stays in this VM.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const read = file => fs.readFileSync(file,'utf8');
const feedback = {};
const meters = {classList:{add(){}}};
const nodes = {'#feedback':feedback,'#lessonMeters':meters,'#lessonStatus':{},'#lessonTabs':{}};
const options = Array.from({length:4},()=>({classList:{add(){}}}));
const ctx = {
 console,URL,clearInterval,addEventListener(){},scrollTo(){},
 document:{
  addEventListener(){},
  querySelector:selector=>nodes[selector]||null,
  querySelectorAll:selector=>selector==='.quiz .option'?options:[]
 }
};
ctx.window=ctx;
vm.createContext(ctx);
const run = source=>vm.runInContext(source,ctx);
for(const file of ['icons','catalog','weeks','accounts','access','academy']){
 run(read('public/'+file+'.js'));
}
run(`book=courseIDs.flatMap(n=>lessons[n].map((_,i)=>n+"-"+i));
 user={signedIn:true,account:"progress-test",revision:1};`);

function checkBar(html,label,value,total){
 const tags=html.match(/<[^>]+\brole="progressbar"[^>]*>/g)||[];
 const bar=tags.find(tag=>tag.includes('aria-label="'+label+'"'));
 assert.ok(bar,'Missing '+label+' bar');
 for (const [key,number] of [['min',0],['max',total],['now',value]]){
  assert.ok(bar.includes('aria-value'+key+'="'+number+'"'),label+' expected '+key+' '+number+' in '+bar);
 }
}

// The dashboard must work before the protected scripts arrive.
checkBar(ctx.dashboard(),'Overall progress',0,130);
const route=read('app/api/classroom/route.ts');
for(const [,file] of route.matchAll(/from '@\/(curriculum\/[^']+\.js)\?raw'/g))run(read(file));
// Skip browser rendering and cloud calls but use the actual state transitions.
for(const name of ['save','render','shell','notify','celebrate'])ctx[name]=()=>{};

function overall(value,route){
 for(const html of [ctx.dashboard(),ctx.progressPage()]){
  checkBar(html,'Overall progress',value,130);
  if(route)assert.ok(html.includes('href="#'+route+'"'),'Missing link to '+route);
 }
}
function lesson(id,steps,complete){
 const html=ctx.lessonPage(id);
 checkBar(html,'Course progress',complete,10);
 checkBar(html,'Lesson progress',steps,3);
}
function answer(id,daily=false,correct=true){
 const {answer,choices}=ctx.lessons[id.split('-')[0]][id.split('-')[1]];
 ctx.chooseAnswer(id,correct?answer:(answer+1)%choices.length,daily);
}

// A daily challenge gives XP without completing a lesson.
answer('1-0',true);
assert.equal(run('xp()'),20);
overall(0,'lesson/1-0');
lesson('1-0',0,0);
ctx.moveLesson('1-0',1);
lesson('1-0',1,0);
ctx.moveLesson('1-0',2);
lesson('1-0',2,0);
answer('1-0',false,false);
overall(0);
ctx.moveLesson('1-0',0);
lesson('1-0',2,0);

// Save while reviewing Learn, then reload in a fresh profile.
const saved=run('JSON.stringify(state)');
run('state=blank()');
lesson('1-0',0,0);
ctx.restore(JSON.parse(saved));
lesson('1-0',2,0);
ctx.moveLesson('1-0',2);
answer('1-0');
checkBar(meters.innerHTML,'Course progress',1,10);
checkBar(meters.innerHTML,'Lesson progress',3,3);
answer('1-0');
assert.equal(run('xp()'),70);
overall(1,'lesson/1-1');
lesson('1-0',3,1);
lesson('2-0',0,0);

// Older accounts only have the last tab and a map of finished lesson IDs.
const legacy=run('blank()');
delete legacy.completedSteps;
legacy.steps['2-0']=2;
legacy.done['2-1']='2026-01-01';
legacy.active='2-0';
ctx.restore(legacy);
overall(1,'lesson/2-0');
lesson('2-0',2,1);
ctx.moveLesson('2-0',0);
lesson('2-0',2,1);
ctx.moveLesson('2-0',2);
answer('2-0');
assert.match(feedback.innerHTML,/href="#lesson\/2-2"/);
overall(2,'lesson/2-2');

// The final missing lesson can be in the middle of the curriculum.
run('for(const id of book)if(id!=="3-4")state.done[id]=day();state.active="3-4"');
overall(129,'lesson/3-4');
ctx.moveLesson('3-4',2);
lesson('3-4',2,9);
answer('3-4');
assert.match(feedback.innerHTML,/href="#certificate"/);
lesson('3-4',3,10);
overall(130,'certificate');
console.log('Progress bars passed for practice, quizzes, review, reload, older profiles and completion.');
