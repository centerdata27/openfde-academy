function lessonMeters(id){
 const course=id.split('-')[0];
 return learningMeter('Course progress',count(course),lessons[course].length,'lessons')+
   learningMeter('Lesson progress',stepsFinished(id),3,'steps');
}
function lessonTabs(id,step){
 const completed=stepsFinished(id);
 return ['Learn','Practice','Quick quiz'].map((name,index)=>{
   const active=index===step;
   const symbol=index<completed?'circle-check-big':['book-open','square-terminal','circle-check'][index];
   return `<button class="${active?'active':''}" ${active?'aria-current="step"':''} ${index>completed?'disabled':''} onclick="moveLesson('${id}',${index})">${icon(symbol,17)}${name}</button>`;
 }).join('');
}
function lessonPage(id){
 if(!book.includes(id))return courses();
 const [n,i]=id.split('-'),l=lessonById(id);
 if(state.active!==id){state.active=id;save()}
 const step=lessonStep(id);
 return `<div class="between"><a class="back" href="#course/${n}">${icon('chevron-left',17)}${courseNames[n]}</a><div class="row"><a class="textlink lessonCoach" href="#instructor/${id}" aria-label="Ask your AI instructor">${icon('sparkles',18)}<span>Ask instructor</span></a><button class="iconbtn" aria-label="Lesson notes" onclick="lessonNotes('${id}')">${icon('notebook-pen')}</button>${markButton(id)}</div></div>
 <div class="pagehead lessonHeading"><div class="eyebrow">Lesson ${pad(+i+1)} of ${lessons[n].length} · ${l.minutes} min · <span id="lessonStatus">${isDone(id)?'Completed':'50 XP'}</span></div><h1>${esc(l.title)}</h1></div>
 <div id="lessonMeters" class="lessonMeters" aria-live="polite" aria-atomic="true">${lessonMeters(id)}</div>
 <div class="tabs" id="lessonTabs">${lessonTabs(id,step)}</div>
 ${[()=>teach(id,l),()=>taskPage(id,l),()=>quizBox(id,false)][step]()}`;
}
function lessonNotes(id){
 dialog('Lesson notes',`<p>${esc(lessonById(id).title)}</p><div class="stack"><textarea rows="8" aria-label="Notes" placeholder="Write a reminder or an idea…" oninput="state.notes['${id}']=this.value; save()">${esc(state.notes[id])}</textarea><small>Your notes save as you type. Find them under Bookmarks.</small><button class="primary" onclick="closePop()">Done</button></div>`)
}
function moveLesson(id,step){
 if(!isDone(id))state.completedSteps[id]=Math.max(stepsFinished(id),step);
 state.steps[id]=step;save();render();window.scrollTo(0,0)
}
function teach(id,l){
 const n=Number(id.split('-')[0]),lab=[0,0,2,4,3,1,1,4,5,7,6,8,9,0][n];
 return `<div class="study"><p class="intro">${esc(l.intro)}</p>
 ${learnPanel(id)}
 <div class="panel flowPanel"><div class="steps">${l.flow.map((f,i)=>`<div class="node"><span>${icon(['target','search','cog','chart-no-axes-combined'][i%4],23)}</span>${esc(f)}</div>`).join('')}</div>
 <a href="#lab/${lab}" class="textlink">${icon('flask-conical',17)}Related lab · ${esc(labs[lab].name)}</a></div>
 ${n===3?sideBySide(+id.split("-")[1]):""}<h2>Walk through it</h2>
 <ol class="teaching">${l.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>
 <div class="between"><button class="secondary" onclick="lessonNotes('${id}')">${icon('notebook-pen',17)}Take notes</button><button class="primary" onclick="moveLesson('${id}',1)">Start practice</button></div></div>`
}
function taskPage(id,l){
 return `<div class="study"><div class="between"><h2>Try it yourself</h2><button class="textlink" onclick="showHint('${id}')">${icon('lightbulb',17)}Need a hint?</button></div><p class="intro">${esc(l.task)}</p>
 ${l.lang==='text'?`<label class="stack">Your response<textarea id="response" rows="7" maxlength="12000" placeholder="Write your answer here…" oninput="state.drafts['${id}']=this.value;save();$('#complete').disabled=this.value.trim().length<8">${esc(state.drafts[id])}</textarea><small>Write your response, then compare it with the example. You’ll grade your own work.</small></label>`:editorBox(id,l.lang,l.starter,l.expected)}
 <details><summary>${l.lang==='text'?'Compare with a sample response':'View worked solution'}</summary><pre>${esc(l.solution)}</pre>${l.lang==='text'?'':'<button class="secondary" onclick="useSolution()">Load into editor</button>'}</details>
 <div class="between"><button class="secondary" onclick="moveLesson('${id}',0)">Review lesson</button><button class="primary" id="complete" ${l.lang==='text'&&String(state.drafts[id]||'').trim().length>=8?'':'disabled'} onclick="moveLesson('${id}',2)">Take quiz</button></div></div>`;
}
function showHint(id){dialog('A little help',`<p>${esc(lessonById(id).hint)}</p>`)}
function useSolution(){
 const id=$('#labEditor').dataset.id;
 if(!confirm('Replace your code with the solution?'))return;
 $('#editor').value=lessonById(id).solution;$('#editor').oninput();$('#editor').focus();
}
function quizBox(id,daily){
 const l=lessonById(id),finished=daily?state.practice[day()]:isDone(id);
 return `<div class="panel quiz"><div class="eyebrow">${daily?'Daily challenge · 20 XP':'Knowledge check'}</div><h2>${esc(l.question)}</h2>
 <div class="stack">${l.choices.map((c,i)=>`<button class="option ${finished&&l.answer===i?'correct':''}" onclick="chooseAnswer('${id}',${i},${daily})"><b>${String.fromCharCode(65+i)}</b>${esc(c)}</button>`).join('')}</div>
 <div id="feedback" aria-live="polite">${finished?quizResult(id,daily,false):''}</div></div>`;
}
function quizResult(id,daily,first){
 const next=nextUnfinished(id);
 return `<div class="notice"><strong>${first?`Correct! +${daily?20:50} XP`:'Completed'}</strong><p>${esc(lessonById(id).why)}</p></div>
 <div class="row actions">${daily?`<a href="#lesson/${id}" class="secondary">Study this lesson</a><a href="#dashboard" class="primary">Dashboard</a>`:`<a href="#course/${id.split('-')[0]}" class="secondary">Course overview</a><a class="primary" href="#${next?'lesson/'+next:'certificate'}">${next?'Next lesson':'Get certificate'}</a>`}</div>`
}
function chooseAnswer(id,index,daily){
 const l=lessonById(id),option=all('.quiz .option')[index];
 if(index!==l.answer){
  option.classList.add('wrong');
  $('#feedback').innerHTML=`<div class="notice retry"><strong>Try another answer</strong><p>${esc(l.hint)}</p></div>`;
  state.quiz[id]=(Number(state.quiz[id])||0)+1;save();return
 }
 const first=daily?!state.practice[day()]:!isDone(id);
 if(daily)state.practice[day()]=id;
 else{
  if(first)state.done[id]=day();
  state.active=nextUnfinished(id)||id;
  if(first){
   $('#lessonStatus').textContent='Completed';
   $('#lessonMeters').innerHTML=lessonMeters(id);
   $('#lessonMeters').classList.add('justCompleted');
   $('#lessonTabs').innerHTML=lessonTabs(id,2);
  }
 }
 option.classList.add('correct');$('#feedback').innerHTML=quizResult(id,daily,first);
 if(first){track();shell();notify(daily?'Daily challenge complete · +20 XP':'Lesson complete · +50 XP');celebrate()}
}
function celebrate(){
 if(state.reduced||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 for(let i=0;i<32;i++){
  const el=document.createElement('i');el.className='spark';el.style.left=Math.random()*100+'%';el.style.background=['#956aff','#4cf6d3','#ffb615','#4495ff'][i%4];
  el.style.animationDelay=Math.random()*.45+'s';document.body.appendChild(el);setTimeout(()=>el.remove(),2300)
 }
}
function practicePage(){
 const id=book[Math.floor(new Date(day()+'T00:00:00Z').getTime()/86400000)%book.length];
 return head('Daily practice','Daily challenge','Try one question from the academy each day. Return tomorrow for a new topic.')+quizBox(id,true)
}
function missionList(){
 return head('Field practice','Customer missions','Speak with a simulated customer, make three decisions and deliver your recommendation. Earn 150 XP for each completed case.')+`<div class="two">${missions.map((m,i)=>`<a class="panel card mission" href="#mission/${i}"><div class="between"><span class="boxIcon">${icon(['package','credit-card','bot','navigation','gauge','server','chart-column-big','globe'][i],24)}</span><small>${state.mission[i]?.done?'Completed':m.level}</small></div><div class="eyebrow">${esc(m.company)}</div><h2>${esc(m.title)}</h2><p>${esc(m.brief)}</p><span class="textlink">${state.mission[i]?.done?'Review case':state.mission[i]?'Resume mission':'Start mission'}</span></a>`).join('')}</div>`;
}
function missionPage(raw){
 const i=Number(raw),m=missions[i];if(!m)return missionList();
 const progress=state.mission[i]||{stage:0},step=progress.stage,scene=m.stages[step];
 return `<a class="back" href="#missions">${icon('chevron-left',16)}All missions</a>`+head(esc(m.company)+' · '+m.level,esc(m.title),esc(m.brief))+`<div class="study panel quiz">
 ${bar(progress.done?100:step*25)}
 ${scene?`<div class="eyebrow">Decision ${step+1} of 3</div><p>${esc(m.role)}</p><h2>“${esc(scene.say)}”</h2><div class="stack">${scene.options.map((s,j)=>`<button class="option" onclick="reply(${i},${j})"><b>${String.fromCharCode(65+j)}</b>${esc(s)}</button>`).join('')}</div><div id="feedback" aria-live="polite"></div>`:
 `<div class="eyebrow">${progress.done?'Mission complete':'Final handoff'}</div><h2>${esc(m.outcome)}</h2><p>${esc(m.prompt)}</p><div class="stack"><textarea id="report" aria-label="Recommendation" placeholder="Write your customer handoff…" oninput="state.mission[${i}].report=this.value;save()" rows="6">${esc(progress.report)}</textarea></div><details><summary>Compare with a sample handoff</summary><p>${esc(m.model)}</p></details><div class="row actions"><button class="primary" onclick="finishMission(${i})">${progress.done?'Save to portfolio':'Complete mission'}</button>${progress.done?`<button class="secondary" onclick="replayMission(${i})">Replay case</button>`:''}</div>`}</div>`
}
function reply(i,j){
 const step=state.mission[i]?.stage||0,scene=missions[i].stages[step],correct=scene.answer===j;
 if(correct)all('.option').forEach(el=>el.disabled=true);
 all('.option')[j].classList.add(correct?'correct':'wrong');
 $('#feedback').innerHTML=`<div class="notice ${correct?'':'retry'}"><b>${correct?'Customer reply':'Try a different approach'}</b><p>${esc(scene.feedback[j])}</p></div>${correct?`<button class="primary" onclick="render();window.scrollTo(0,0)">${step===2?'Prepare handoff':'Next decision'}</button>`:''}`;
 if(correct){state.mission[i]={...state.mission[i],stage:step+1};save()}
}
function finishMission(i){
 const report=$('#report').value.trim();
 if(report.length<20)return notify('Write a recommendation of at least 20 characters.');
 if(!state.mission[i].done){state.mission[i].done=true;track();celebrate();notify('Mission complete · +150 XP')}
 state.projects['mission'+i]={title:missions[i].title,text:report};save();go('portfolio')
}
function replayMission(i){state.mission[i].stage=0;save();render()}

