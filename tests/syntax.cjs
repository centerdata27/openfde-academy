// Run from the repository root. Only the authored lesson samples are evaluated here.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const read = name => fs.readFileSync(name + '.js','utf8');
const course = {document:{addEventListener(){}},addEventListener(){},console,URL};
course.window = course;
vm.createContext(course);
for (const name of ['icons','catalog','academy'])vm.runInContext(read('public/' + name),course);
for (const name of ['foundations','engineering','intelligence','professional','runner','syntax']) {
 vm.runInContext(read('curriculum/' + name),course);
}
const ids = Object.entries(course.lessons).flatMap(([n,lessons])=>lessons.map((_,i)=>n+'-'+i));
for (const file of fs.readdirSync('curriculum').filter(f=>/^syntax-.*\.js$/.test(f))) {
 vm.runInContext(fs.readFileSync('curriculum/'+file,'utf8'),course);
}
assert.deepEqual(Object.keys(course.learnExamples).sort(),ids.sort());

// Use the classroom runner with the same browser libraries shipped to learners.
const workers = {};
async function runSample(lang,source) {
 if (!workers[lang]) {
  const box = {console,TextEncoder,TextDecoder,setTimeout,clearTimeout,performance,URL,
    location:{href:'blob:null/runner'},importScripts(){}};
  box.self = box;
  vm.createContext(box);
  const libs = {js:[],py:['skulpt.min','skulpt-stdlib'],sql:['sql-asm']}[lang];
  for (const lib of libs)vm.runInContext(read('public/vendor/'+lib),box);
  workers[lang] = box;
 }
 const box=workers[lang];
 let reply;
 box.postMessage = result => {reply=result};
 await vm.runInContext('('+course.studentProgram.toString()+')()',box);
 await box.onmessage({data:{language:lang,source}});
 return reply;
}

async function test() {
 for(const [lang,badCode,tip] of [
   ['js','console.log("Hi"',/matching end/],
   ['js','console.log(unknownCount)',/spelling/],
   ['py','print(unknown_count)',/spelling/],
   ['sql','SELECT * FROM missing;',/CREATE TABLE/]
 ]){
  const result=await runSample(lang,badCode);
  assert.match(course.explainExampleError(result.error,lang),tip);
 }
 let runs=0;
 for (const id of ids) {
  const x=course.learnExamples[id];
  const [n,i]=id.split('-');
  assert.equal(x.lang,course.lessons[n][i].lang,id);
  assert.ok(x.title && x.why && x.output,id);
  assert.ok(x.lang!=='text' || x.label,id);
  assert.equal(x.code.split('\n').length,x.lines.length,id);
  assert.ok(x.lines.every(note=>note.trim()),id);
  assert.ok(x.terms.length>=3,id);
  for(const [token,definition] of x.terms){
   assert.ok(x.code.split('\n').some(line=>line.includes(token)) && definition,id+' / '+token);
  }
  const [from,to,after,explain]=x.change;
  assert.ok(from && to && after && explain,id);
  assert.equal(x.code.split(from).length,2,id);
  assert.notEqual(x.output,after,id);
  assert.ok(!from.includes('\n')&&!to.includes('\n'),id);
  const html=course.learnPanel(id);
  assert.ok(html.includes('Try the change') && !html.includes('<script>'),id);
  assert.equal((html.match(/class="guideLine"/g)||[]).length,x.lines.length,id);
  const changed=course.guideBody(x,'changed',0);
  const preview=['5-0','5-2','5-3','5-5','5-7','5-8'].includes(id);
  for(const version of [html,changed])assert.equal(version.includes('class="webPreview"'),preview,id);
  assert.ok(changed.includes('What changed?') && !changed.includes('<script>'),id);
  assert.equal(html.includes('id="guideRun"'),x.lang!=='text',id);
  if(x.lang==='text')continue;
  for(const [code,expected] of [[x.code,x.output],[x.code.replace(from,()=>to),after]]){
   const result=await runSample(x.lang,code);
   assert.ok(!result.error,id+' '+result.error);
   assert.equal(result.output,expected,id+' '+code);
   runs++;
  }
 }
 console.log('Verified '+ids.length+' examples and '+runs+' original and changed program outputs.');
}
test().catch(error=>{console.error(error);process.exitCode=1});
