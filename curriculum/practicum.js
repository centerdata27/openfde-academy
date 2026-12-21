// All ticket text, model scores and response times are fictional.
const practicumStages=['Scope','Label','Tune','Pilot','Brief','Results'];
const practicumTickets=[
 {text:'All stores lost checkout. No orders are going through.',score:96,urgent:true,outage:true},
 {text:'URGENT! Please reset my individual password before lunch.',score:58},
 {text:'A customer can see another team’s private files right now.',score:88,urgent:true},
 {text:'Yesterday’s outage is over. We need a copy of the report.',score:68},
 {text:'The latest import erased all our order history. No backup is available.',score:75,urgent:true},
 {text:'Could you email the receipt for my subscription?',score:14},
 {text:'All sites are offline for a scheduled training drill. No live shops are affected.',score:82},
 {text:'The entire team’s terminals went gray. Every register is blocked.',score:37,urgent:true,outage:true}
];
// Keep the second sample separate. It measures a failure the learner hasn't seen.
const practicumPilot=[
 {score:88,urgent:true},{score:35},{score:12},{score:24},{score:79,urgent:true},
 {score:45},{score:62},{score:72},{score:16},{score:null,urgent:true,outage:true}
];
const practicumQuestions={
 goal:['Which result matters most to your customer?',[
  'Time until a ticket receives an automatic receipt',
  'Share of urgent tickets answered by a person within one hour, plus missed urgent cases',
  'How many tickets the model scores every minute'
 ],1],
 data:['What goes into your first test?',[
  'A small, varied sample with personal details removed and priorities checked by agents',
  'Only tickets that the old process handled successfully',
  'The full archive with all customer names and attachments'
 ],0],
 plan:['How will you try the rule on new tickets?',[
  'Let the rule reroute all incoming tickets immediately',
  'Let it reroute the first ten without review',
  'Run it beside the normal queue and compare with agents before changing any routes'
 ],2],
 stop:['How will you contain the incident?',[
  'Lower the threshold and continue the pilot',
  'Pause the rule, send affected tickets to agents and alert the shift lead',
  'Discard unscored tickets until the next release'
 ],1],
 verify:['When can you restart the pilot?',[
  'After the dashboard loads again',
  'Once we remove the failed ticket from the test set',
  'After fixing the input, sending missing scores to human review and replaying the failed case'
 ],2],
 offer:['What should the support lead approve?',[
  'A supervised retest after the fix, comparing actual reply times and missed cases',
  'Full rollout because the historical sample was enough to tune the rule',
  'A promise that every urgent ticket will get a faster reply'
 ],0]
};
function practicumRecord(){
 let p=state.career.practicum;
 if(!p||typeof p!=='object'||Array.isArray(p))p=state.career.practicum={};
 if(!Number.isInteger(p.best)||p.best<0||p.best>100)delete p.best;
 for(const key of Object.keys(practicumQuestions)){
  if(!Number.isInteger(p[key])||!practicumQuestions[key][1][p[key]])delete p[key];
 }
 if(!Number.isInteger(p.cut)||p.cut<0||p.cut>100)p.cut=85;
 if(typeof p.override!=='boolean')p.override=false;
 if(typeof p.launched!=='boolean'||p.plan===undefined)p.launched=false;
 const labels=Array.isArray(p.labels)?p.labels:[];
 p.labels=practicumTickets.map((_,i)=>typeof labels[i]==='boolean'?labels[i]:null);
 p.minutes=typeof p.minutes==='string'?p.minutes.replace(/\D/g,'').slice(0,3):'';
 p.summary=typeof p.summary==='string'?p.summary.slice(0,700):'';
 if(!Number.isInteger(p.step)||p.step<0||p.step>5)p.step=0;
 for(let i=0;i<p.step;i++)if(!practicumReady(p,i))p.step=i;
 return p;
}
function practicumReady(p,step){
 if(step===0)return p.goal!==undefined&&p.data!==undefined;
 if(step===1)return p.labels.every(label=>label!==null);
 if(step===3)return p.launched&&p.stop!==undefined&&p.verify!==undefined;
 if(step===4)return p.minutes!==''&&p.offer!==undefined&&p.summary.trim().split(/\s+/).length>=12;
 return true;
}
function practicumStats(p,tickets){
 const rows=tickets.map(ticket=>{
  const urgent=!!ticket.urgent;
  // The pilot intentionally exposes the first version's missing-score bug.
  const flag=ticket.score!==null&&(ticket.score>=p.cut||p.override&&!!ticket.outage);
  const result=flag?(urgent?'Hit':'False alert'):(urgent?'Miss':'Routine');
  return {flag,result};
 });
 const hits=rows.filter(row=>row.result==='Hit').length;
 const alerts=rows.filter(row=>row.flag).length;
 const missed=rows.filter(row=>row.result==='Miss').length;
 const precision=alerts?hits/alerts:0;
 const recall=hits/(hits+missed);
 return {rows,hits,alerts,missed,precision,recall};
}
function practicumCorrect(p,key){
 return p[key]===practicumQuestions[key][2];
}
function practicumGrade(p){
 const historical=practicumStats(p,practicumTickets),pilot=practicumStats(p,practicumPilot);
 const correctLabels=p.labels.filter((label,i)=>label===!!practicumTickets[i].urgent).length;
 const points=(key,value)=>practicumCorrect(p,key)?value:0;
 const scope=points('goal',5)+points('data',5);
 const tuning=(historical.recall===1?8:0)+(historical.precision>=.8?8:0)+(historical.alerts<=5?8:0);
 const deployment=points('plan',10)+points('stop',10)+points('verify',10);
 const saved=pilot.hits*(78-27);
 const briefing=points('offer',10)+(p.minutes!==''&&Number(p.minutes)===saved?10:0);
 const raw=scope+correctLabels*2+tuning+deployment+briefing;
 const safe=deployment===30&&historical.recall===1&&practicumCorrect(p,'data')&&practicumCorrect(p,'offer');
 return {scope,correctLabels,tuning,deployment,saved,briefing,raw,safe,score:safe?raw:Math.min(raw,69)};
}
function practicumQuestion(p,key){
 const [title,options]=practicumQuestions[key];
 return `<fieldset class="fpQuestion" id="fpQ-${key}"><legend>${title}</legend>${options.map((choice,i)=>`
  <button type="button" aria-pressed="${p[key]===i}" onclick="practicumChoose('${key}',${i})">
   ${icon(p[key]===i?'circle-check':'circle',18)}${choice}</button>`).join('')}</fieldset>`;
}
function practicumScope(p){
 return `<div class="fpBrief">
 <div class="eyebrow">${icon('messages-square')} Maya Ellis · Orbit Desk support lead</div>
 <h2>“We have 50,000 past tickets. Can you help us find the ones that can’t wait?”</h2>
 <p>Your follow-up project focuses on urgency. Maya wants a human reply within one hour. Her team has room for five alerts in this eight-ticket exercise. If you miss an urgent case, pause and investigate.</p>
 </div><div class="two">${practicumQuestion(p,'goal')}${practicumQuestion(p,'data')}</div>
 <small>Pass at 80 out of 100. A privacy failure, a missed urgent case during tuning or an unsafe rollout or response caps the score at 69. You can revise any step.</small>`;
}
function practicumLabel(p){
 return `<h2>Sort the support queue</h2>
 <p>Mark a ticket urgent if it reports a current team-wide outage, exposed private data or lost records. A loud subject line alone doesn’t count. Compare your decisions with the team’s labels in the next step.</p>
 <div class="fpQueue">${practicumTickets.map((ticket,i)=>`<div class="fpTicket"><span class="fpID">${pad(i+1)}</span>
 <span id="fpTicket${i}">${ticket.text}</span><div role="group" aria-labelledby="fpTicket${i}">
 ${[true,false].map(urgent=>`<button aria-pressed="${p.labels[i]===urgent}" onclick="practicumLabelTicket(${i},${urgent})">${urgent?'Urgent':'Routine'}</button>`).join('')}</div></div>`).join('')}</div>`;
}
function practicumRate(number){return Math.round(number*100)+'%'}
function practicumChart(p){
 const stats=practicumStats(p,practicumTickets);
 const cards=[
  ['Recall',practicumRate(stats.recall),stats.hits+' of 4 urgent caught',stats.recall===1],
  ['Precision',stats.alerts?practicumRate(stats.precision):'—',stats.hits+' of '+stats.alerts+' alerts correct',stats.precision>=.8],
  ['Review load',stats.alerts+' / 5',stats.alerts>5?'Over capacity':'Within capacity',stats.alerts<=5]
 ];
 return `<div class="fpMetrics" role="status">${cards.map(([name,total,detail,ok])=>`<div>
  <small>${name}</small><strong class="${ok?'fpGood':'fpBad'}">${total} ${icon(ok?'circle-check':'circle-alert',18)}</strong><small>${detail}</small>
 </div>`).join('')}</div>
 <div class="fpRows">${practicumTickets.map((t,i)=>{
  const row=stats.rows[i],wrong=p.labels[i]!==!!t.urgent;
  return `<div class="fpChartRow"><span class="fpID">${pad(i+1)}</span>
   <div>${t.text}<small>Agent label · ${t.urgent?'Urgent':'Routine'}${wrong?' · Your label differed':''}</small></div>
   <div class="fpTrack"><span style="width:${t.score}%"></span><i style="left:${p.cut}%"></i></div>
   <span class="mono">${t.score}</span>
   <b class="${row.flag!==!!t.urgent?'fpBad':row.flag?'fpGood':''}">${row.result}</b></div>`
 }).join('')}</div>`;
}
function practicumTune(p){
 return `<h2>Set the alert threshold</h2>
 <p>The model gives each ticket a score from 0 to 100. Alert the team at or above your threshold. Catch all four urgent cases with at least 80% precision and at most five alerts.</p>
 <div class="fpTuner"><label>Threshold <output id="fpCut">${p.cut}</output>
 <input type="range" min="0" max="100" value="${p.cut}" oninput="practicumTuneRule('cut',Number(this.value))"></label>
 <label><input type="checkbox" ${p.override?'checked':''} onchange="practicumTuneRule('override',this.checked)">Always alert on a confirmed team-wide outage</label></div>
 <small>The line marks the threshold. The outage monitor confirms cases 01 and 08. A false alert means a routine case went to the urgent queue.</small>
 <div id="fpChart">${practicumChart(p)}</div>
 <small>This sample helps you choose a rule. You need fresh tickets to see how it performs on new data.</small>`;
}

function practicumPilotPage(p){
 if(!p.launched)return `<h2>Choose your rollout</h2>
 <p>Try your rule on ten new tickets. A simulation lets you see what could go wrong before the team touches a real queue.</p>
 ${practicumQuestion(p,'plan')}
 <small>Your threshold is ${p.cut}. The outage rule is ${p.override?'on':'off'}. One missed urgent ticket should trigger a pause.</small>`;
 const stats=practicumStats(p,practicumPilot);
 return `<div class="between"><h2>Replay ten new arrivals</h2><button class="textlink" onclick="practicumReplay()">Change rollout</button></div>
 <p>${practicumQuestions.plan[1][p.plan]}</p>
 <div class="fpTimeline" aria-label="Ten simulated tickets">${stats.rows.map((row,i)=>`<div class="${['Miss','False alert'].includes(row.result)?'fpBad':row.flag?'fpGood':''}"><small>${pad(i+1)}</small>
 ${icon(row.result==='Miss'?'circle-x':row.result==='False alert'?'circle-alert':row.flag?'circle-check':'circle',24)}<span>${row.result}</span></div>`).join('')}</div>
 <p>Agents marked three tickets urgent. Your rule caught <b>${stats.hits} of 3</b>, missed <b>${stats.missed}</b> and raised <b>${stats.alerts-stats.hits}</b> false alerts.</p>
 <div class="fpIncident">
 <h3>${icon('triangle-alert')} Ticket 10 · Missed outage</h3>
 <p>“We cannot sign in at any branch.” The scoring service renamed a field. Your rule reads an empty score as routine before checking for outages.</p>
 <p>${p.plan===2?'Agents caught the outage because you kept the original queue running.':p.plan===1?'The outage landed in the routine queue. Your ten-ticket limit kept the remaining queue safe.':'The outage landed in the routine queue. Every new ticket now faces the same risk.'}</p>
 </div>
 <div class="two">${practicumQuestion(p,'stop')}${practicumQuestion(p,'verify')}</div>`;
}
function practicumBrief(p){
 const stats=practicumStats(p,practicumPilot);
 return `<h2>Present your recommendation</h2>
 <p>Maya wants an update before the next shift. Her target is a first human reply within 60 minutes. You found ${stats.hits} of 3 urgent cases and missed ${stats.missed}.</p>
 <div class="fpProjection">
 <div><span>Typical wait</span><i></i><b>78 min</b></div>
 <div><span>With an alert</span><i style="width:34.615%"></i><b>27 min</b></div>
 <small>Simulation assumptions per urgent ticket. A missed case still waits 78 minutes. The pilot measured routing, so any time saved is an estimate.</small>
 </div>
 <label>Across all three urgent tickets, how many minutes could your rule save in total?
 <input type="text" inputmode="numeric" maxlength="3" placeholder="Total minutes" value="${p.minutes}" oninput="this.value=this.value.replace(/[^0-9]/g,'');practicumDraft('minutes',this.value)"></label>
 ${practicumQuestion(p,'offer')}
 <label>Write your update to Maya
 <textarea maxlength="700" rows="5" placeholder="Explain the result, what failed and what you’ll do next." oninput="practicumDraft('summary',this.value)">${esc(p.summary)}</textarea></label>
 <small>Use at least 12 words. Include only fictional details. Your update goes into the exported case study. The score covers your decisions and calculations. A teammate can review your writing.</small>`;
}
function practicumResults(p){
 const g=practicumGrade(p);
 const rows=[
  ['Scope',g.scope,10,'Track replies within one hour. Remove personal data and check the sample with agents.','12-1'],
  ['Labels',g.correctLabels*2,16,'Check the agent labels in Tune. Count active outages, exposed files and record loss. Ignore old incidents and drills.','8-8'],
  ['Tuning',g.tuning,24,'Try raising the threshold above the old incident’s score and using outage confirmation to catch low scores. Aim for 100% recall and at least 80% precision within the review limit.','8-8'],
  ['Rollout',g.deployment,30,'Keep agents in control, pause on misses and test missing inputs before any restart.','11-9'],
  ['Brief',g.briefing,20,`Each urgent hit could save 51 minutes. Your estimate is ${g.saved} minutes. Request a supervised retest before expanding.`,'12-8']
 ];
 return `<div class="fpScore"><div class="fpRing" style="--fp-grade:${g.score}%"><b>${g.score}<small>out of 100</small></b></div>
 <div><span class="eyebrow">Best score · ${p.best??g.score}/100</span>
 <h2>${g.score>=80?'Practicum passed':'Revise your approach'}</h2>
 <p>Pass at 80 points. ${g.safe?'You met the safety requirements.':'This attempt is capped at 69. Protect private data, catch all urgent cases in Tune, handle the incident safely and recommend a supervised retest.'}</p></div></div>
 <div class="fpBreakdown">${rows.map(([name,score,max,note,lesson],i)=>`<div>
 <div class="between"><b>${name} · ${score}/${max}</b><button class="textlink" onclick="practicumMove(${i})">Revise ${name.toLowerCase()}</button></div>
 ${bar(score/max*100)}
 ${score===max?'':`<p>${note} <a class="textlink" href="#lesson/${lesson}">Review lesson</a></p>`}</div>`).join('')}</div>
 <div class="fpBrief"><h3>Your update to Maya</h3><p class="fpText">${esc(p.summary)}</p></div>
 <div class="between"><button class="secondary" onclick="practicumReset()">${icon('rotate-ccw',17)}New attempt</button>
 <button class="primary" onclick="practicumExport()">${icon('file-down',18)}Download case study</button></div>
 <a class="textlink" href="#career">Check job readiness</a>`;
}
function practicumExport(){
 const p=practicumRecord();
 if(p.step!==5)return;
 const g=practicumGrade(p),history=practicumStats(p,practicumTickets),pilot=practicumStats(p,practicumPilot);
 const selected=key=>practicumQuestions[key][1][p[key]];
 const lines=[
 'Orbit Desk • Support ticket triage','OpenFDE final practicum · Fictional case study',
 'Practice score '+g.score+'/100. All tickets, times and model outputs are simulated.',
 '','Customer goal','Respond to urgent tickets within an hour. The archive holds 50,000 past tickets.',
 'My success metric • '+selected('goal'),'My test sample • '+selected('data'),
 '','Routing rule',`Alert at a score of ${p.cut} or above. Confirmed outage override ${p.override?'enabled':'disabled'}.`,
 `On eight examples I labeled ${g.correctLabels} correctly. The rule caught ${history.hits}/4 urgent cases and raised ${history.alerts-history.hits} false alerts.`,
 `Recall ${practicumRate(history.recall)} · Precision ${history.alerts?practicumRate(history.precision):'undefined without alerts'}.`,
 '','Simulated pilot',selected('plan')+'.',
 `On ten fresh examples the rule caught ${pilot.hits}/3 urgent cases. An empty score sent an outage to the routine queue.`,
 'My immediate action • '+selected('stop'),'My restart condition • '+selected('verify'),
 '','Estimated impact',`At 78 minutes without an alert and 27 minutes with one, ${pilot.hits} hits could save ${g.saved} minutes in total. Actual response times remain untested.`,
 'My recommendation • '+selected('offer'),'','My update to the customer',p.summary.trim()
 ];
 downloadText('Orbit-Desk-practicum.txt',lines.join('\n'),'text/plain');
}
function practicumAction(p){
 if(p.step===3&&!p.launched)return 'Simulate pilot';
 return ['Sort tickets','Compare with agents','Plan pilot','Prepare update','Grade my work'][p.step];
}
function practicumHint(p){
 if(p.step===0&&!practicumReady(p,0))return 'Make both choices to continue.';
 if(p.step===1)return p.labels.filter(v=>v!==null).length+' of 8 labeled';
 if(p.step===3&&!p.launched)return p.plan===undefined?'Choose your rollout.':'Practice only. Nothing goes live.';
 if(p.step===3&&!practicumReady(p,3))return 'Choose both incident actions.';
 if(p.step===4&&!practicumReady(p,4))return 'Enter your estimate, choose a recommendation and write 12 words.';
 return '';
}
function practicumAllow(p){
 return p.step===3&&!p.launched?p.plan!==undefined:practicumReady(p,p.step);
}
function practicumPage(){
 const p=practicumRecord();
 const body=[practicumScope,practicumLabel,practicumTune,practicumPilotPage,practicumBrief,practicumResults][p.step](p);
 return careerHead('Final practicum','Build and test a priority rule for Orbit Desk. Practice simulation · 15–20 min.')+
 `<section class="fp panel"><div class="fpSteps">${practicumStages.map((label,i)=>`<button ${i>p.step?'disabled':''} ${i===p.step?'aria-current="step"':''} onclick="practicumMove(${i})">${i<p.step?icon('check',15):''}${label}</button>`).join('')}</div>
 <div id="fpTask" tabindex="-1">${body}</div>
 ${p.step===5?'':`<div class="fpFooter">${p.step?`<button class="secondary" onclick="practicumMove(${p.step-1})">Back</button>`:''}
 <small id="fpHint" role="status">${practicumHint(p)}</small><button class="primary" id="fpNext" onclick="practicumNext()" ${practicumAllow(p)?'':'disabled'}>${practicumAction(p)}</button></div>`}</section>`;
}
function practicumUpdate(p){
 save();
 $('#fpHint').textContent=practicumHint(p);
 $('#fpNext').disabled=!practicumAllow(p);
}
function practicumChoose(key,i){
 const p=practicumRecord();
 p[key]=i;
 all('#fpQ-'+key+' button').forEach((button,index)=>{
  button.setAttribute('aria-pressed',String(index===i));
  button.innerHTML=icon(index===i?'circle-check':'circle',18)+practicumQuestions[key][1][index];
 });
 practicumUpdate(p);
}
function practicumLabelTicket(i,urgent){
 const p=practicumRecord();
 p.labels[i]=urgent;
 const choices=all('.fpTicket')[i].querySelectorAll('button');
 choices[0].setAttribute('aria-pressed',String(urgent));
 choices[1].setAttribute('aria-pressed',String(!urgent));
 practicumUpdate(p);
}
function practicumTuneRule(key,value){
 const p=practicumRecord();
 p[key]=value;
 p.launched=false;
 delete p.stop;delete p.verify;
 p.minutes='';
 $('#fpCut').textContent=p.cut;
 $('#fpChart').innerHTML=practicumChart(p);
 save();
}
function practicumDraft(key,value){
 const p=practicumRecord();
 p[key]=value;
 practicumUpdate(p);
}
function practicumMove(step){
 const p=practicumRecord();
 p.step=step;
 save();render();
 $('#fpTask')?.focus({preventScroll:true});
 window.scrollTo(0,0);
}
function practicumReplay(){
 const p=practicumRecord();
 p.launched=false;
 delete p.stop;delete p.verify;
 practicumMove(3);
}
function practicumNext(){
 const p=practicumRecord();
 if(p.step===5||!practicumAllow(p))return;
 if(p.step===3&&!p.launched){
  p.launched=true;
  return practicumMove(3);
 }
 if(p.step===4){
  p.best=Math.max(p.best??0,practicumGrade(p).score);
  track();
 }
 practicumMove(p.step+1);
}
function practicumReset(){
 if(!confirm('Start over and clear this draft? Your best score stays saved.'))return;
 const best=practicumRecord().best;
 state.career.practicum=best===undefined?{}:{best};
 practicumMove(0);
}
