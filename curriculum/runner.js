// Each run gets an isolated, short-lived worker inside a sandboxed frame.
// The sandbox cannot read the portal, profile or local storage.
async function studentProgram(){
 const parts=[];
 const add=text=>{
   if(parts.length>2000||String(text).length>50000)throw Error('Too much output. Try printing a smaller sample.');
   parts.push(String(text));
 };
 self.onmessage=async({data:{language,source}})=>{
   try{
     if(language==='js'){
       const log=(...args)=>add(args.map(x=>x&&typeof x==='object'?JSON.stringify(x):String(x)).join(' ')+'\n');
       const AsyncFunction=Object.getPrototypeOf(async function(){}).constructor;
       await new AsyncFunction('console','"use strict";\n'+source)({log,info:log,error:log,warn:log,table:log});
     }
     if(language==='py'){
       Sk.configure({output:add,__future__:Sk.python3,execLimit:3000,read:name=>{
         if(!Sk.builtinFiles.files[name])throw Error('This module is unavailable in the browser.');
         return Sk.builtinFiles.files[name];
       }});
       await Sk.misceval.asyncToPromise(()=>Sk.importMainWithBody('<stdin>',false,source,true));
     }
     if(language==='sql'){
       const SQL=await initSqlJs(),database=new SQL.Database();
       const tables=database.exec(source);
       tables.forEach(t=>t.values.forEach(row=>add(row.map(v=>v===null?'NULL':v).join(' | ')+'\n')));
       database.close();
     }
     self.postMessage({output:parts.join('').trim().slice(0,50000)});
   }catch(e){self.postMessage({error:String(e).slice(0,3000)})}
 };
}
function makeRelay(){
 window.onmessage=({data})=>{
  try{
    const url=URL.createObjectURL(new Blob([data.script],{type:'text/javascript'}));
    const w=new Worker(url);
    w.onmessage=e=>{parent.postMessage(e.data,'*');w.terminate()};
    w.onerror=e=>parent.postMessage({error:e.message||'Runner could not start.'},'*');
    w.postMessage(data.input);
    setTimeout(()=>{w.terminate();URL.revokeObjectURL(url)},5000);
  }catch(e){parent.postMessage({error:String(e)},'*')}
 }
}
const libCache={};
async function runProgram(language,source){
 const files={js:[],py:['skulpt.min','skulpt-stdlib'],sql:['sql-asm']}[language];
 const libs=await Promise.all(files.map(file=>libCache[file]??=fetch('/vendor/'+file+'.js').then(r=>{if(!r.ok)throw Error('Reload to try again.');return r.text()})));
 const script=libs.join('\n')+'\n;('+studentProgram.toString()+')()';
 return new Promise(resolve=>{
  const frame=document.createElement('iframe');
  frame.hidden=true;
  frame.sandbox='allow-scripts';
  frame.srcdoc=`<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src 'none'; worker-src blob:; script-src 'unsafe-inline' 'unsafe-eval' blob:;"><script>(${makeRelay.toString()})();</script>`;
  const finish=result=>{clearTimeout(timer);window.removeEventListener('message',listen);frame.remove();resolve(result)};
  const listen=e=>{if(e.source===frame.contentWindow)finish(e.data)};
  const timer=setTimeout(()=>finish({error:'Stopped after 5 seconds. Check for an endless loop.'}),5200);
  window.addEventListener('message',listen);
  frame.onload=()=>frame.contentWindow.postMessage({script,input:{language,source}},'*');
  document.body.appendChild(frame);
 });
}
const starters={
 js:'function available(capacity, booked) {\n  return capacity - booked;\n}\n\nconsole.log(available(12, 9));',
 py:'def available(capacity, booked):\n    return capacity - booked\n\nprint(available(12, 9))',
 sql:"CREATE TABLE slots(time TEXT, booked INT);\nINSERT INTO slots VALUES ('10:00', 3), ('11:00', 0);\n\nSELECT time FROM slots WHERE booked = 0;"
};
function playgroundPage(lang='js'){
 if(!['js','py','sql'].includes(lang))lang='js';
 return head('Developer tools','Playground','Experiment with code here. Each run starts fresh, and your last draft stays saved for each language.')+`<div class="filters">${Object.keys(starters).map(k=>`<button onclick="go('playground/${k}')" class="${k===lang?'on':''}">${languages[k]}</button>`).join('')}</div>`+editorBox('free-'+lang,lang,starters[lang])+`<div class="between section"><p>${{js:'Use console.log to see output. Browser page elements and network calls are unavailable.',py:'This Python 3 playground uses Skulpt. Some Python packages and newer syntax are unavailable.',sql:'SQLite runs in memory. Include your table setup in every run.'}[lang]}</p><button class="secondary" onclick="downloadText('practice.${lang}', $('#editor').value)">${icon('download',17)}Download code</button></div>`
}
function editorBox(id,lang,starter,expected){
 return `<div class="editor" id="labEditor" data-id="${id}" data-lang="${lang}"><div class="editorHead between"><span class="row">${icon('square-terminal')}${languages[lang]}</span><div class="row"><button class="iconbtn" aria-label="Reset code" title="Reset code" onclick="resetEditor()">${icon('rotate-ccw',17)}</button><button class="primary" id="run" onclick="executeCode()">${icon('play',15)}Run code</button></div></div>
 <div class="codearea"><pre id="lines" aria-hidden="true"></pre><textarea id="editor" spellcheck="false" aria-label="${languages[lang]} code editor" autocomplete="off" autocorrect="off" wrap="off" autocapitalize="off">${esc(state.drafts[id]??starter)}</textarea></div>
 <div class="out"><div class="between"><b>Output</b><small>Ctrl + Enter to run</small></div><pre id="output" aria-live="polite">Run your code to see the result.</pre></div>
 ${expected!==undefined?`<div class="out"><b>Expected output</b><pre>${esc(expected)}</pre></div>`:''}</div>`;
}
function editorInit(){
 const box=$('#editor'),nums=$('#lines'),id=$('#labEditor').dataset.id;
 const update=()=>{nums.textContent=box.value.split('\n').map((_,i)=>i+1).join('\n');nums.scrollTop=box.scrollTop};
 box.oninput=()=>{state.drafts[id]=box.value;update();save();if($('#complete'))$('#complete').disabled=true};
 box.onscroll=update;
 box.onkeydown=e=>{
   if((e.metaKey||e.ctrlKey)&&e.key==='Enter'){e.preventDefault();executeCode()}
   if(e.key==='Enter'&&!e.metaKey&&!e.ctrlKey){
    const before=box.value.slice(0,box.selectionStart).split('\n').pop(), indent=before.match(/^\s*/)[0]+(/[{:]\s*$/.test(before)?'  ':'');
    if(indent){e.preventDefault();box.setRangeText('\n'+indent,box.selectionStart,box.selectionEnd,'end');box.oninput()}
   }
 };
 update();
}
function resetEditor(){
 const {id,lang}=$('#labEditor').dataset;
 if(!confirm('Replace your current code with the starter code?'))return;
 $('#editor').value=lessonById(id)?.starter??starters[lang];$('#editor').oninput();$('#output').textContent='Ready for another run.';
}
async function executeCode(){
 const btn=$('#run');if(!btn||btn.disabled)return;
 const {id,lang}=$('#labEditor').dataset, box=$('#editor'), output=$('#output'), lesson=lessonById(id),source=box.value;
 btn.disabled=true;output.textContent='Running…';output.className='';
 try{
  const r=await runProgram(lang,source);
  if(!output.isConnected)return;
  if(r.error)throw Error(r.error);
  const passed=!lesson||String(r.output).trim()===String(lesson.expected).trim();
  output.textContent=(r.output||'Finished with no output.')+(lesson?(passed?'\n✓ Output matches.':'\nCompare your result with the expected output and try again.'):'');
  output.className=passed?'success':'error';
  if(lesson&&$('#complete'))$('#complete').disabled=!(passed&&source===box.value)
 }catch(error){output.className='error';output.textContent=error.message}
 finally{btn.disabled=false}
}
