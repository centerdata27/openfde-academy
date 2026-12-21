// All scores are for practice. Only the enrolled classroom receives these cases.
function careerHead(title,description){
 return `<a class="back" href="#career">${icon('crosshair',18)}Career Lab</a>`+head('Career practice',title,description);
}

const careerQuestions=[
 {
  skill:'Discovery',lesson:'1-1',route:'customers/0',
  prompt:'A support lead wants an AI dashboard because urgent tickets take too long. You have 20 minutes with one agent. How do you use them?',
  options:['Sketch the dashboard together and prioritize the charts.','Trace the last missed urgent ticket and record where it waited.','Ask the agent to estimate the average time saved by AI.'],
  key:1,why:'A recent failure reveals the handoffs, delays and missing information. A dashboard might help only one of those steps.'
 },
 {
  skill:'JavaScript',lesson:'2-7',route:'challenges/0',
  prompt:'You have slot objects with a time and a numeric seats field. You need a list of times with at least one seat remaining. Which expression works?',
  options:['slots.filter(s => s.seats > 0).map(s => s.time)','slots.map(s => s.time).filter(s => s.seats > 0)','slots.filter(s => s.seats >= 0).map(s => s.time)'],
  key:0,code:true,why:'Filter while each object still has the seats field. A strict greater-than comparison excludes slots with zero seats. Then extract the times.'
 },
 {
  skill:'Python',lesson:'3-5',route:'challenges/1',
  prompt:'The API may omit the field minutes. A measured duration of 0 is valid. How do you keep zero and mark only missing measurements as unknown?',
  options:['row["minutes"] or "unknown"','row.get("minutes") or "unknown"','row.get("minutes", "unknown")'],
  key:2,code:true,why:'The second argument to get is used only when the key is missing. Python treats zero as false in an or expression.'
 },
 {
  skill:'SQL',lesson:'7-5',route:'challenges/2',
  prompt:'You need a count for every shop, including shops without repairs. Each repair has a nonempty ID. Which join and aggregate give zero for an empty shop?',
  options:['INNER JOIN repairs and COUNT(*)','LEFT JOIN repairs and COUNT(repairs.id)','LEFT JOIN repairs and COUNT(*)'],
  key:1,why:'A left join keeps the shop row. Counting the repair ID ignores the null value in that row, while COUNT(*) would count the row itself.'
 },
 {
  skill:'API design',lesson:'6-8',route:'interviews/0',
  prompt:'A client retries a booking request after a timeout. The original booking might have succeeded. What should happen on retry?',
  options:['Generate a fresh request ID and check for free slots.','Reject any request from that user for the next minute.','Reuse the same operation key and return the recorded result if the booking succeeded.'],
  key:2,why:'Use one stable key per intended booking and enforce uniqueness when the server saves it. A timeout tells you the client missed the reply, not what the server saved.'
 },
 {
  skill:'AI evaluation',lesson:'8-8',route:'practicum',
  prompt:'In a labeled sample of 1,000 tickets, 10 are urgent. A classifier marks every ticket routine. What is the biggest problem with reporting 99% accuracy?',
  options:['It hides that the classifier caught 0 of the 10 urgent cases.','The sample needs exactly as many urgent tickets as routine tickets.','Accuracy cannot be calculated unless humans rate every production ticket.'],
  key:0,why:'Urgent-case recall is 0%. Check recall alongside false alarms and reviewer workload before deciding whether to pilot.'
 },
 {
  skill:'Access controls',lesson:'10-5',route:'lesson/10-5',
  prompt:'A handbook assistant serves several customers. Each customer has private policy documents. Where should the access check happen?',
  options:['In the instructions to the model after gathering the closest passages.','In the server’s document query, using the verified customer and allowed versions.','In the browser after the answer and citations arrive.'],
  key:1,why:'Only authorized passages should reach the model. Do the check before retrieval, then return citations for the allowed sources.'
 },
 {
  skill:'Release safety',lesson:'11-9',route:'interviews/2',
  prompt:'A rollout reaches 5% of users. Failed saves breach the agreed stop limit, while the old version is healthy. What comes first?',
  options:['Increase traffic to get a larger sample.','Wait for the daily error report before deciding.','Stop the rollout, restore the safe version and check that saves recover.'],
  key:2,why:'Respect the agreed limit. Protect users first, confirm recovery with the same metric, then investigate and explain the incident.'
 },
 {
  skill:'System design',lesson:'12-5',route:'interviews/0',
  prompt:'A morning burst overloads a slow report service. Customers can wait a few minutes for a report but need confirmation right away. What would you build?',
  options:['Queue a job, return a tracking ID, and show its status.','Keep requests open with a longer timeout and immediate client retries.','Cache the most recent report once and return it to every caller.'],
  key:0,why:'A queue absorbs bursts. A tracking ID lets each customer check the right report while workers process requests at a safe rate.'
 },
 {
  skill:'Customer handoff',lesson:'12-8',route:'interviews/1',
  prompt:'The pilot lowered median response time from 40 to 25 minutes, but two urgent messages were missed. What should the closing demo include?',
  options:['Show the time savings and schedule a full rollout before the next support shift.','Walk through the improvement and both misses, agree on a safety check and name its owner.','Show both metrics but leave out the next decision until more data is collected.'],
  key:1,why:'The team needs enough detail to judge the risk. A named owner, a check and a follow-up date make the handoff actionable.'
 }
];
function careerAnswers(values){
 const clean=[];
 if(Array.isArray(values))for(const choice of values.slice(0,careerQuestions.length)){
   if(!Number.isInteger(choice)||choice<0||choice>2)break;
   clean.push(choice);
 }
 return clean;
}
function careerResult(answers){
 return careerQuestions.filter((q,i)=>answers[i]===q.key).length;
}
function careerMetrics(){
 const work=state.career;
 const scores=(section,length)=>Array.from({length},(_,i)=>Math.min(100,Math.max(0,Number(work[section][i]?.best)||0)));
 const passed=(list,cut=80)=>list.filter(n=>n>=cut).length;
 const code=scores('challenges',9),cases=scores('customers',4),rounds=scores('interviews',3);
 const projects=scores('projects',6);
 const live=projectLiveCount();
 const final=Math.min(100,Math.max(0,Number(work.practicum.best)||0));
 const last=careerAnswers(work.assessment.last);
 const checked=last.length===careerQuestions.length;
 const check=checked?careerResult(last):0;
 const areas=[
  ['Core lessons',book.filter(isDone).length,130,15,'lesson/'+current(),'Finish the course, including the FreshLoop capstone.'],
  ['Coding challenges',passed(code,100),9,15,'challenges','Pass every test in each challenge.'],
  ['Customer simulations',passed(cases),4,10,'customers','Earn 80 or more in each conversation.'],
  ['Graded projects',passed(projects),5,15,'portfolio','Score 80 or higher on five of the six projects.'],
  ['Published apps',live,3,10,'portfolio','Confirm three distinct live demos. You verify the links yourself.'],
  ['Mock interviews',passed(rounds),3,10,'interviews','Earn 80 or higher in every round. Includes self-review.'],
  ['Final practicum',final,80,15,'practicum','Score at least 80 on the ticket pilot.'],
  ['Readiness assessment',check,8,10,'assessment','Get at least 8 of 10 decisions right on your latest attempt.']
 ].map(([label,value,target,weight,route,help])=>({
   label,value,target,weight,route,help,met:value>=target,
   fraction:Math.min(value/target,1),points:Math.floor(Math.min(value/target,1)*weight)
 }));
 const total=areas.reduce((sum,a)=>sum+a.points,0);
 return {areas,total,checked,check,passed:areas.filter(a=>a.met).length,final,live};
}
function careerGauge(score){
 const ticks=Array.from({length:60},(_,i)=>`<path d="M100 4v${i%5===0?9:5}" transform="rotate(${i*6} 100 100)" stroke="${i<score*.6?'#76f4d3':'#bdaaff65'}" stroke-width="1.5"/>`).join('');
 return `<div class="careerGauge" role="img" aria-label="${score} of 100 readiness points"><svg viewBox="0 0 200 200" aria-hidden="true">
 <defs><linearGradient id="ringFade"><stop stop-color="#b082ff"/><stop offset="1" stop-color="#60fbe0"/></linearGradient></defs>
 ${ticks}<circle cx="100" cy="100" r="79" fill="#100f2dcd" stroke="#aa99f133" stroke-width="9"/>
 <circle cx="100" cy="100" r="79" pathLength="100" fill="none" stroke="url(#ringFade)" stroke-width="9" stroke-dasharray="${score} 100" transform="rotate(-90 100 100)"/></svg>
 <div><b>${score}<span>/100</span></b><small>Readiness</small></div></div>`;
}
function careerNext(metrics){
 if(state.career.assessment.retake)return ['Resume assessment','assessment'];
 if(!metrics.checked)return ['Start the assessment','assessment'];
 if(metrics.check<8){
   const last=careerAnswers(state.career.assessment.last);
   const miss=careerQuestions.find((q,i)=>q.key!==last[i]);
   return ['Review '+miss.skill.toLowerCase(),'lesson/'+miss.lesson];
 }
 const next=metrics.areas.find(a=>!a.met);
 return next ? ['Continue · '+next.label,next.route] : ['Review your portfolio','portfolio'];
}
function careerPage(){
 const m=careerMetrics(),[next,where]=careerNext(m);
 const inProgress=careerAnswers(state.career.assessment.answers).length;
 const tracks=[
   ['messages-square','Customer simulations','Ask better questions and negotiate a pilot.','customers',2,'#7fe4d7'],
   ['code-xml','Coding challenges','Solve JavaScript, Python and SQL tasks against real tests.','challenges',1,'#b99aff'],
   ['folder-kanban','Graded projects','Build, check results and document live demos.','portfolio',3,'#f7bb78'],
   ['users-round','Mock interviews','Practice technical decisions and telling your story.','interviews',5,'#8bbffc'],
   ['rocket','Final practicum','Pilot a triage system for 50,000 support tickets.','practicum',6,'#f79cc7'],
   ['clipboard-check','Readiness assessment','Make ten field decisions and get a study plan.','assessment',7,'#95e29d']
 ];
 return `<section class="careerHero">
 <div><div class="pathLabel">${icon('crosshair',20)} Job readiness</div>
 <h1>Career Lab</h1>
 <p>${m.passed===8?'You met every practice target. Rehearse a live demo and get an engineer to review your work.':m.checked?'You’ve met '+m.passed+' of 8 targets. Use your results to choose what to practice next.':'Start with ten decisions from an FDE’s workday. Get feedback and a plan you can follow at your own pace.'}</p>
 <div class="row actions"><a class="primary" href="#${where}">${icon('target',17)}${inProgress&&!m.checked?'Resume assessment':next}</a>
 <a href="#instructor" class="secondary">${icon('sparkles',18)}Ask instructor</a></div></div>
 ${careerGauge(m.total)}</section>
 ${section('Practice by skill','assessment',m.checked?'Score · '+m.check+'/10':'Take assessment')}
 <div class="grid careerGrid">${tracks.map(([ic,name,copy,route,j,color])=>{
   const a=m.areas[j];
   const status=j===6?(m.final?m.final+'/100':'Score 80 to pass'):j===7?(inProgress?inProgress+'/10 answered':m.checked?m.check+'/10 correct':'10 questions'):j===3?Math.min(a.value,5)+'/5 passed · '+Math.min(m.live,3)+'/3 live':a.value+'/'+a.target+' passed';
   return `<a class="card careerTile" href="#${route}" style="--hue:${color}"><div class="between"><span class="boxIcon">${icon(ic,24)}</span>
   <small>${a.met&&(j!==3||m.live>=3)?icon('circle-check',16):''} ${status}</small></div>
   <h3>${name}</h3><p>${copy}</p></a>`;
 }).join('')}</div>
 <div class="between section careerTools"><h2>Your readiness report</h2><button class="secondary" onclick="careerExport()">${icon('download',17)}Save report</button></div>
 <p class="careerNote">These points measure your practice here. Hiring decisions also depend on the role, your experience and how well you can explain your work.</p>
 <div class="panel careerReport">${m.areas.map(a=>`<a href="#${a.route}"><div><b>${a.label}</b><small>${a.help}</small></div>
 <div class="careerMeter">${bar(a.fraction*100)}<small>${a.points}/${a.weight} pts</small></div>${icon(a.met?'circle-check':'circle',20)}</a>`).join('')}</div>
 <small class="careerNote">Each area earns whole points in proportion to its target. Scores stop at the target. Interview and project grades include self-review, and published links are learner-confirmed.</small>`;
}
function careerExport(){
 const m=careerMetrics();
 const report=['OpenFDE  /  Career Lab',String(state.name)+'  ·  '+day(),'',m.total+' of 100 readiness points  ·  '+m.passed+' of 8 targets met',''];
 for(const a of m.areas)report.push(a.label+'  ·  '+a.points+'/'+a.weight+' pts  ·  '+a.value+' (target '+a.target+')',a.help,'');
 if(m.checked){
   const last=careerAnswers(state.career.assessment.last);
   report.push('Latest assessment  ·  '+m.check+'/10','');
   careerQuestions.forEach((q,i)=>{if(last[i]!==q.key)report.push('Review '+q.skill+'  ·  '+lessonById(q.lesson).title,q.why,'')});
 }
 report.push('Next step  ·  '+careerNext(m)[0],'','This is a practice record. It includes learner-confirmed deployments and self-review. It does not certify employment eligibility.');
 downloadText('OpenFDE-readiness.txt',report.join('\n'));
}


function assessmentPage(){
 const a=state.career.assessment;
 const answers=careerAnswers(a.answers),last=careerAnswers(a.last);
 const finished=last.length===careerQuestions.length;
 if(finished&&!a.retake){
   const correct=careerResult(last);
   const misses=careerQuestions.filter((q,i)=>last[i]!==q.key);
   return careerHead('Your study plan','Review each decision and try the linked practice before your next attempt.')+
   `<section class="panel careerFeedback"><div class="assessmentMark"><strong>${correct}</strong> / 10</div><div><h2>${correct===10?'All decisions correct':correct>=8?'Assessment target met':'Keep practicing'}</h2>
   <p>${misses.length?'Start with '+misses[0].skill.toLowerCase()+'. '+misses[0].why:'You’ve met the knowledge target. Put your decisions into practice in a mock interview or the final practicum.'}</p>
   <div class="row actions"><a class="primary" href="#${misses.length?misses[0].route:'practicum'}">${misses.length?'Practice this skill':'Try the practicum'}</a>
   <button class="secondary" onclick="assessmentRetry()">Try again</button><button class="textlink" onclick="careerExport()">Save report</button></div></div></section>
   ${section('Decision review','career','Readiness report')}<div class="stack assessmentReview">${careerQuestions.map((q,i)=>{
     const ok=last[i]===q.key;
     return `<details class="panel" ${ok?'':'open'}><summary>${icon(ok?'circle-check':'lightbulb',20)}${q.skill} · ${ok?'Correct':'Review'}</summary>
     <p>${esc(q.prompt)}</p>${ok?'':`<p>Your choice · ${esc(q.options[last[i]])}</p>`}
     <b>${esc(q.options[q.key])}</b><p>${q.why}</p>
     <div class="row actions"><a class="textlink" href="#lesson/${q.lesson}">${icon('book-open',16)}${esc(lessonById(q.lesson).title)}</a>
     <a class="textlink" href="#${q.route}">${icon('crosshair',16)}Practice</a></div></details>`;
   }).join('')}</div>`;
 }
 const i=answers.length,q=careerQuestions[i];
 if(!q){a.answers=[];delete a.pending;return assessmentPage()}
 const chosen=Number.isInteger(a.pending)&&q.options[a.pending]!==undefined?a.pending:-1;
 return careerHead('Readiness assessment','Choose what you would do. Your answers save as you go. Aim for 8 out of 10 to meet this target.')+
 `<section class="panel readinessTest">
 <div class="between"><span class="eyebrow">${q.skill}</span><small>Decision ${i+1} of 10</small></div>${bar(i*10)}
 <h2>${esc(q.prompt)}</h2>
 <div class="stack" role="group" aria-label="Answer choices">${q.options.map((text,k)=>`<button aria-pressed="${k===chosen}" class="option ${q.code?'mono':''}" onclick="assessmentPick(${k},this)"><b>${String.fromCharCode(65+k)}</b><span>${esc(text)}</span></button>`).join('')}</div>
 <div class="between section"><button class="secondary" onclick="assessmentBack()" ${i?'':'disabled'}>Back</button><button id="testNext" class="primary" onclick="assessmentNext(${i})" ${chosen<0?'disabled':''}>${i===9?'See my results':'Next decision'}</button></div>
 ${finished?'<button class="textlink" onclick="assessmentCancel()">Return to previous results</button>':''}</section>`;
}
function assessmentPick(k,button){
 state.career.assessment.pending=k;
 all('.readinessTest .option').forEach(b=>b.setAttribute('aria-pressed',b===button?'true':'false'));
 $('#testNext').disabled=false;
 save();
}
function assessmentRefresh(){
 save();render();
 const next=$('.readinessTest h2')||$('.careerFeedback h2');
 if(next){next.tabIndex=-1;next.focus()}
}
function assessmentNext(step){
 const a=state.career.assessment,answers=careerAnswers(a.answers);
 if(answers.length!==step||![0,1,2].includes(a.pending))return;
 answers.push(a.pending);
 delete a.pending;
 if(answers.length===careerQuestions.length){
   a.last=answers;a.answers=[];a.retake=false;track();
   if(careerResult(answers)>=8)celebrate();
 }else a.answers=answers;
 assessmentRefresh();
}
function assessmentBack(){
 const a=state.career.assessment,answers=careerAnswers(a.answers);
 a.pending=answers.pop();a.answers=answers;
 assessmentRefresh();
}
function assessmentRetry(){
 const a=state.career.assessment;
 a.retake=true;a.answers=[];delete a.pending;
 assessmentRefresh();window.scrollTo(0,0);
}
function assessmentCancel(){
 const a=state.career.assessment;
 a.retake=false;a.answers=[];delete a.pending;
 assessmentRefresh();
}
