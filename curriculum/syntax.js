// The guide is local to Learn. Experiments never touch saved Practice work.
window.learnExamples = {};

function learnPanel(id){
 const sample = window.learnExamples[id];
 return `<section id="learnGuide" class="panel learnGuide" aria-labelledby="exampleTitle" data-id="${id}">
   <div class="eyebrow">${icon(sample.lang==='text'?'book-open-text':'code-xml',18)}Worked example · ${esc(sample.label || languages[sample.lang])}</div>
   <h2 id="exampleTitle">${esc(sample.title)}</h2>
   <div class="guideBody">${guideBody(sample,'read',0)}</div>
 </section>`;
}

function colorCode(line){
 const token = /('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|\x60(?:\\.|[^\x60\\])*\x60|\b(?:const|let|function|if|else|for|while|return|true|false|null|def|in|of|and|or|not|None|True|False|is|try|catch|except|await|async|from|import|SELECT|FROM|WHERE|AS|AND|OR|ON|JOIN|LEFT|GROUP|BY|ORDER|LIMIT|DESC|CREATE|TABLE|INSERT|INTO|VALUES|WITH)\b|\b\d+(?:\.\d+)?\b|\b\w+(?=\())/g;
 return line.split(token).map((piece,index)=>{
   if(index%2===0)return esc(piece);
   const tone=/^['"\x60]/.test(piece)?'string':/^\d/.test(piece)?'number':'keyword';
   return `<span class="token-${tone}">${esc(piece)}</span>`;
 }).join('');
}

function guideLines(sample,source,active,changed){
 return source.split('\n').map((line,i)=>{
   const content = sample.lang==='text' ? esc(line) : colorCode(line);
   const body = `<span class="gutter" aria-hidden="true">${i+1}</span><code>${content}</code>`;
   if(changed)return `<div class="guideLine ${i===active?'modified':''}">${body}</div>`;
   return `<button class="guideLine" aria-pressed="${i===active}" aria-controls="lineReading" aria-label="Line ${i+1}, ${esc(line.trim())}" onclick="readLine(${i})">${body}</button>`;
 }).join('');
}

function guideTerms(sample,active){
 const isCode = sample.lang!=='text' || ['HTML','CSS','HTML + JavaScript','React JSX','TypeScript','Express','Bash','Git','Linux shell','Dockerfile'].includes(sample.label);
 const lines = sample.code.split('\n');
 const firstSteps = [window.learnExamples['2-0'],window.learnExamples['3-0'],window.learnExamples['7-1']];
 return `<div class="guideTerms"><h3>${isCode?'Syntax explained':'What it means'}</h3>
   ${firstSteps.includes(sample)?'<p class="syntaxIntro">Syntax is how you put words and symbols together so the computer can read your instructions.</p>':''}
   <small class="termTip">Select a term to find it in the example.</small>
   <dl>${sample.terms.map(([term,meaning])=>{
     const index=lines.findIndex(line=>line.includes(term));
     const label=`Show ${esc(term)} on line ${index+1}`;
     return `<div><dt><button class="guideTerm" aria-label="${label}" title="${label}" onclick="findTerm(${index})"><code class="${lines[active].includes(term)?'onLine':''}">${esc(term)}</code></button></dt><dd>${esc(meaning)}</dd></div>`;
   }).join('')}</dl>
 </div>`;
}

function guideBody(sample,mode,active){
 const [from,to,after,reason] = sample.change;
 const canRun = sample.lang!=='text';
 const edit = mode==='edit';
 const changed = mode==='changed';
 const source = changed ? sample.code.replace(from,()=>to) : sample.code;
 const changeLine = sample.code.slice(0,sample.code.indexOf(from)).split('\n').length-1;
 const count = sample.lines.length;
 const instructions = edit?'Your experiment':changed?'Changed example':count===1?'Example':'Select a line';
 return `<div class="guideGrid">
   <div class="guideLeft">
    <div class="guideConsole">
     <div class="between guideBar">
      <span class="row">${icon(edit?'pencil':changed?'repeat':'mouse-pointer-click',16)}${instructions}</span>
      ${canRun?`<div class="row">
       ${edit?'':`<button class="textlink" onclick="guideMode('edit')">${icon('pencil',15)}Edit</button>`}
       <button class="primary" id="guideRun" onclick="runExample()">${icon('play',14)}${edit?'Run code':'Run example'}</button>
      </div>`:''}
     </div>
     ${edit?`<textarea id="guideEditor" rows="${Math.max(5,count+1)}" spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off" aria-label="Edit ${languages[sample.lang]} example" oninput="guideInput()" onkeydown="if((event.ctrlKey||event.metaKey)&&event.key==='Enter'){event.preventDefault();runExample()}"></textarea>`:
       `<div class="guideSource">${guideLines(sample,source,changed?changeLine:active,changed)}</div>`}
     <div class="guideResult" aria-live="polite" aria-atomic="true">
       <strong>${edit?'Output':canRun?'Expected output':'Example result'}</strong>
       <pre>${edit?'Run your code to see what happens.':esc(changed?after:sample.output)}</pre>
     </div>
     ${edit?'':webIllustration(sample,changed)}
    </div>
    ${mode==='read'?`<div class="guideReading">
      <div class="between">
       <b class="eyebrow" id="guidePosition">Line ${active+1} of ${count}</b>
       ${count>1?`<div class="row">
        <button class="iconbtn" aria-label="Previous line" id="guidePrevious" onclick="stepLine(-1)" ${active===0?'disabled':''}>${icon('chevron-left')}</button>
        <button class="iconbtn" aria-label="Next line" id="guideNext" onclick="stepLine(1)" ${active===count-1?'disabled':''}>${icon('chevron-right')}</button>
       </div>`:''}
      </div>
      <p id="lineReading" aria-live="polite">${esc(sample.lines[active])}</p>
    </div>`:''}
   </div>
   ${edit?`<div class="guideTerms"><h3>Make it yours</h3>
     <p>Try changing one value. Guess what the output will be, then choose <b>Run code</b> to check.</p>
     <p>These edits are temporary. Your Practice work stays saved separately.</p>
     <button class="secondary" onclick="guideMode('read')">${icon('rotate-ccw',16)}Reset to example</button></div>`:
     changed?`<div class="guideTerms"><h3>What changed?</h3>
       <p>On line ${changeLine+1}, <code>${esc(from)}</code> became <code>${esc(to)}</code>.</p>
       <small>Original result</small><pre>${esc(sample.output)}</pre>
       <p>${esc(reason)}</p>
       <button class="secondary" onclick="guideMode('read')">${icon('rotate-ccw',16)}Back to example</button></div>`:
     guideTerms(sample,active)}
 </div>
 ${mode==='read'?`<div class="guideWhy"><span>${icon('lightbulb',20)}</span><p><b>Why this result?</b> ${esc(sample.why)}</p></div>
 <div class="guideChange between">
   <p>What happens if you change <code>${esc(from)}</code> to <code>${esc(to)}</code>?</p>
   <button class="secondary" onclick="guideMode('changed')">${icon('repeat',17)}Try the change</button>
 </div>`:''}`;
}

function findTerm(index){
 readLine(index);
 const line = $('#learnGuide button.guideLine[aria-pressed="true"]');
 line.focus({preventScroll:true});
 line.scrollIntoView({block:'center'});
}
function readLine(index){
 const panel = $('#learnGuide');
 const sample = window.learnExamples[panel.dataset.id];
 const buttons = panel.querySelectorAll('button.guideLine');
 if(!buttons[index])return;
 buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
 const code = sample.code.split('\n')[index];
 panel.querySelectorAll('.guideTerm code').forEach(term=>term.classList.toggle('onLine',code.includes(term.textContent)));
 $('#guidePosition').textContent=`Line ${index+1} of ${buttons.length}`;
 $('#lineReading').textContent=sample.lines[index];
 if(buttons.length>1){
   $('#guidePrevious').disabled=index===0;
   $('#guideNext').disabled=index===buttons.length-1;
 }
}
function guideLineNumber(){
 return Array.from(document.querySelectorAll('button.guideLine')).findIndex(button=>button.getAttribute('aria-pressed')==='true');
}
function stepLine(step){
 readLine(guideLineNumber()+step);
}

function guideMode(mode){
 const panel = $('#learnGuide');
 const sample = window.learnExamples[panel.dataset.id];
 const line = guideLineNumber();
 if(line>=0)panel.dataset.line=String(line);
 const current = panel.querySelector('.guideLine.modified') ? sample.code.replace(sample.change[0],()=>sample.change[1]) : sample.code;
 panel.querySelector('.guideBody').innerHTML=guideBody(sample,mode,Number(panel.dataset.line)||0);
 if(mode==='edit'){
   $('#guideEditor').value=current;
   $('#guideEditor').focus();
 }else if(mode==='changed'){
   panel.querySelector('.secondary').focus({preventScroll:true});
   if(sample.lang!=='text')runExample();
 }else{
   panel.querySelector('button[aria-pressed="true"]').focus({preventScroll:true});
 }
 const top = panel.getBoundingClientRect().top;
 if(top<0)panel.scrollIntoView({block:'start'});
}

function guideInput(){
 const result = $('#learnGuide .guideResult');
 result.classList.remove('guideError');
 result.querySelector('strong').textContent='Output';
 result.querySelector('pre').textContent='Run your code to see the new result.';
}

function explainExampleError(message,lang){
 if(/IndentationError|bad indentation/i.test(message))
   return 'Spaces at the start of a Python line show which instructions belong together. Line up steps in the same block.';
 if(/ReferenceError|NameError|is not defined/i.test(message))
   return 'The program could not find a name. Check its spelling and capital letters. Put quotes around it if you meant to write text.';
 if(/no such (table|column)/i.test(message))
   return 'Check the table and column names against CREATE TABLE. Each run starts with an empty database.';
 if(/SyntaxError|syntax error|incomplete input|unterminated/i.test(message)){
   return {
     js:'Check that each opening quote, parenthesis or brace has a matching end. For example, console.log("Hi") needs both the closing quote and the closing parenthesis.',
     py:'Check the quotes and parentheses. A line like if count > 0: needs a colon at the end and an indented line below it.',
     sql:'Check for missing commas between columns, quotes around text and a semicolon between separate statements.'
   }[lang];
 }
 if(/TypeError/i.test(message))
   return 'Check the kind of value each step needs. For example, "3" is text and 3 is a number.';
 return '';
}

async function runExample(){
 const panel = $('#learnGuide');
 const button = panel.querySelector('#guideRun');
 if(!button || button.disabled)return;
 const sample = window.learnExamples[panel.dataset.id];
 const editor = panel.querySelector('#guideEditor');
 const result = panel.querySelector('.guideResult');
 const source = editor ? editor.value : panel.querySelector('.guideLine.modified') ?
   sample.code.replace(sample.change[0],()=>sample.change[1]) : sample.code;
 const output = result.querySelector('pre');
 const label = result.querySelector('strong');
 button.disabled=true;
 result.classList.remove('guideError');
 label.textContent='Running…';
 output.textContent='Checking your code…';
 try{
   const run = await runProgram(sample.lang,source);
   if(!button.isConnected || (editor && editor.value!==source))return;
   if(run.error)throw Error(run.error);
   label.textContent='Output';
   output.textContent=run.output || 'No output. '+({js:'Try console.log(value).',py:'Try print(value).',sql:'Try a SELECT query.'}[sample.lang]);
 }catch(error){
   if(!button.isConnected || (editor && editor.value!==source))return;
   result.classList.add('guideError');
   label.textContent='Could not run this example';
   const help=explainExampleError(error.message,sample.lang);
   output.textContent=help ? help+'\n\n'+error.message : error.message;
 }finally{
   button.disabled=false;
 }
}
