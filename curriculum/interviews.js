// Four prompts per round. Each follow-up has one best move for the stated constraints.
// Free responses are for the learner to compare with the two checks after answering.
const interviewRounds = [
 {
  title:'Technical design',icon:'network',host:'Ari',role:'Staff engineer',
  intro:'Design a system that sorts urgent support tickets for a team with a large backlog.',
  questions:[
   {
    title:'Handle a burst',lesson:'12-5',
    ask:'We have 50,000 old tickets to sort. New tickets still arrive, and agents need those results within a minute. Walk me through the path from arrival to the agent’s screen.',
    follow:'We can process 40 tickets a second. New tickets arrive at 10 a second. What keeps the backlog from blocking the new work?',
    options:['Load all 50,000 into one first-in, first-out queue.','Reserve 15 slots a second for new work and let the archive use the rest.','Pause all archive work whenever any new ticket is waiting.'],
    answer:1,
    why:'Serving 15 new tickets a second leaves room above the current arrival rate. The archive still gets 25 a second. It should drain in about 33 minutes and 20 seconds at that rate. Watch actual waiting times in both queues.',
    sample:'I’d save each ticket with its ID, then put the ID in either the live or archive queue. Workers read the ticket, suggest a priority and store the result. Agents can see new tickets even while sorting is pending. I’d alert if the oldest live ticket waits 45 seconds, leaving time for manual handling.',
    checks:['I followed a ticket from storage through sorting to the agent’s screen.','I explained how to detect a delay before a live ticket misses its deadline.']
   },
   {
    title:'Protect the customer boundary',lesson:'10-5',
    ask:'Two clients share the system. Both have a ticket numbered 182. Agents can search past cases for examples. How would you keep one client’s data out of the other client’s results?',
    follow:'A shared cache now returns the last search for “lost package” to anyone who types that phrase. What should change first?',
    options:['Shorten the cache life to ten seconds.','Strip names from cached results before display.','Disable shared results until each lookup uses the verified client and access scope.'],
    answer:2,
    why:'Even a short leak can reveal private content. Check permissions on every lookup and isolate cached results by authorized scope. Clear unsafe entries and test with identical queries from both clients.',
    sample:'I’d get the client and role from the signed-in session, check access on the server and use the client ID plus ticket number to look up a case. I’d filter before search. In a test account for client A, I’d request 182 and search for a phrase unique to client B. Neither should expose B’s ticket.',
    checks:['I described how the server determines who can see a record.','I described a test that would catch a leak between clients.']
   },
   {
    title:'Choose the right measure',lesson:'8-8',
    ask:'Only 10 out of 1,000 test tickets are urgent. The model gets 99% of all tickets right. Is that enough to ship? Explain which errors matter most and what else you need to know.',
    follow:'The model finds 8 of the 10 urgent cases and wrongly flags 2 routine cases. What fraction of actual urgent tickets did it find?',
    options:['80%','99.6%','20%'],
    answer:0,
    why:'Urgent recall is 8 divided by 10, or 80%. Overall accuracy here is 996 out of 1,000. The two numbers answer different questions. Two missed emergencies could matter more than the high overall score.',
    sample:'A model that marks every ticket routine also gets 99% right. I’d measure how many actual urgent cases we catch and how many false alarms agents can review. I’d test on more urgent cases from recent weeks and agree on a target with the team before changing the live queue.',
    checks:['I explained why the overall score can hide missed urgent tickets.','I named a second check, such as false alarms or an independent test set.']
   },
   {
    title:'Plan for an outage',lesson:'12-7',
    ask:'The sorting service is slow and sometimes unavailable. Customers must still be able to submit tickets. What happens during a failure and when the service comes back?',
    follow:'A worker timed out after asking the service to sort a ticket. It may already have saved a result. How should the worker retry?',
    options:['Send a fresh ticket with a new ID each time.','Use the same ticket ID and version, and make repeated writes safe.','Mark the job complete since the first attempt probably worked.'],
    answer:1,
    why:'A timeout leaves the outcome uncertain. Make the ticket ID and version unique together. A retry can reuse a saved result without creating a duplicate or replacing a more recent edit.',
    sample:'I’d save the ticket first, return a receipt and mark it for manual review. Workers would try again with increasing delays and stop after a set limit. Once sorting is healthy, I’d drain pending jobs slowly, keep human decisions and compare the pending count with the number of saved tickets.',
    checks:['I kept intake and manual review available during the outage.','I explained how to recover pending work without losing a human decision.']
   }
  ]
 },
 {
  title:'Customer and teamwork',icon:'messages-square',host:'Jo',role:'Delivery lead',
  intro:'Practice listening, handling pushback and explaining a difficult project decision.',
  questions:[
   {
    title:'Discover the real request',lesson:'12-0',
    ask:'A warehouse manager says “Build me a dashboard by Friday.” Tell me how you would spend your first 20 minutes with them. Give me the actual words you would use.',
    follow:'The manager has five minutes left. Which question gives you the clearest evidence to guide a first version?',
    options:['Can you walk me through the last shipment you missed and what you knew at the time?','Which charts would fit on your main screen?','How many people should have a dashboard login?'],
    answer:0,
    why:'A real missed shipment shows the decision, the timing and the missing information. Layout and access matter once you know which decision the dashboard should support.',
    sample:'“Could you show me yesterday’s last dispatch? Where did you first notice a delay? What did you do next?” I’d ask the person doing the work to show the source file. Then I’d check my understanding. “Would a list of orders at risk before noon help you reassign a driver in time?”',
    checks:['I asked about one recent event in the customer’s own workflow.','I checked my understanding of the decision the team needs to make.']
   },
   {
    title:'Handle a disagreement',lesson:'12-2',
    ask:'The manager wants a prediction model by Friday. Your teammate says the records are incomplete. You have two days. Explain the disagreement to the manager and offer a useful next step.',
    follow:'The team can reliably see promised ship times and the latest scan. Which pilot could test value by Friday?',
    options:['Train on the complete records and publish predictions for every order.','Spend both days writing a plan for a future data warehouse.','Show a dispatcher a list of overdue scans and count useful interventions.'],
    answer:2,
    why:'The pilot tests whether a visible delay leads to a useful action. A model trained on the small complete subset might miss exactly the shipments people worry about.',
    sample:'“I hear you need earlier warning. Missing scans make it hard to tell whether our predictions would be reliable. Could we try an overdue list at one desk on Thursday? We’ll count how often it lets someone act. On Friday we can review that result and decide which missing data to collect.”',
    checks:['I acknowledged the goal and described a concrete risk without blaming anyone.','I proposed a small test with an owner, a measure and a deadline.']
   },
   {
    title:'Own a mistake',lesson:'12-8',
    ask:'Think of a time something you built gave a wrong result. A practice project counts. What did you personally do after you noticed, and what changed because of it?',
    follow:'Imagine a customer catches a wrong total during a demo. What do you say in the moment?',
    options:['“The source file probably changed. I’ll ask your team to check.”','“That total is wrong. Please pause decisions based on it. I’ll check the affected reports and update you by 3.”','“I’ll fix it now and we can continue once the number looks right.”'],
    answer:1,
    why:'Acknowledge what is known, limit the harm and promise a specific update. Looking right is weaker evidence than matching a checked example. Avoid guessing the cause.',
    sample:'In my practice report, the East shop showed four jobs when the source had three unique IDs. I stopped sharing the report, traced the extra row to a repeated import and told my teammate which totals to ignore. I added a test that imports the same file twice. Now both runs leave three jobs.',
    checks:['I named the wrong result and an action I personally took.','I explained how I checked the fix or prevented the same mistake.']
   },
   {
    title:'Tell a project story',lesson:'12-9',
    ask:'Pick a project you know well. Tell me who needed it, what you chose not to build and what evidence changed your thinking. Use only results you actually observed.',
    follow:'Your only evidence comes from replaying 20 examples locally. Which closing line is fair to the customer?',
    options:['“We cut delivery delays by 30% for customers.”','“On 20 saved examples, we found 6 delays. We still need a live trial to measure the effect.”','“We expect the same rate of delays next month because we tested the workflow.”'],
    answer:1,
    why:'A replay can show what a tool flags. It cannot establish how often a real team would act or how many delays it would prevent. State the denominator and name the next test.',
    sample:'My practice dispatcher needed to spot orders near their cutoff. I chose a simple deadline rule over a model so a dispatcher could explain each flag. On 20 saved examples, it flagged 6 delays. I found one late scan that looked like a late order. I’d show the scan time and ask one dispatcher to check alerts for a shift.',
    checks:['I connected a specific design trade-off to a real user need.','I distinguished observed evidence from a result that still needs testing.']
   }
  ]
 },
 {
  title:'Live delivery and debugging',icon:'terminal',host:'Sam',role:'On-call engineer',
  intro:'Read the release signals, narrow down a bug and guide the customer through recovery.',
  questions:[
   {
    title:'Make the launch call',lesson:'11-8',
    ask:'We sent a new scheduling screen to 5% of traffic. The release plan says stop if more than 2% of saves fail. Read this five-minute sample. What do you do immediately, and what do you record?',
    signal:'                 Saves    Failed\nOld version      1,900        19\nNew version        100         8',
    follow:'A teammate points out the combined failure rate is only 1.35%. Which rate should drive the stop decision for the new version?',
    options:['1%, the baseline on the old version','1.35%, the average across all traffic','8%, the failure rate for exposed traffic'],
    answer:2,
    why:'Eight failures in 100 exposed attempts exceeds the 2% stop rule. The much larger old group hides the problem in the combined rate. Pause the rollout, route traffic back and verify that saves recover.',
    sample:'I’d stop the rollout and return the 5% to the known working version. The new group failed 8 out of 100 times against 1% on the old version. I’d record the build ID, time window and failed request IDs, then compare the next five minutes with the baseline.',
    checks:['I applied the 2% stop rule to the new group and named an immediate action.','I named evidence to preserve and a way to confirm recovery.']
   },
   {
    title:'Trace the bad value',lesson:'6-9',
    ask:'The service uses a whole number of minutes after midnight. The new screen fails on midnight pickups. Where would you look first, and what small experiment could confirm the cause?',
    signal:'11:59 PM   minute = 1439   HTTP 200\n12:00 AM   minute = 0      HTTP 400\nValidator  if (!minute) reject()',
    follow:'Only integers from 0 through 1439 are allowed. Which JavaScript check accepts exactly those values?',
    options:['Number.isInteger(minute) && minute >= 0 && minute < 1440','Boolean(minute) && minute < 1440','minute != null && minute <= 1440'],
    answer:0,
    why:'Zero is a valid time but fails a truthiness check. The integer check also rejects strings and fractions. The range includes midnight and excludes the next day.',
    sample:'I’d reproduce the request with minute set to 0 and then 1, holding everything else constant. The validator treats 0 as missing. I’d first write a failing test for midnight, then check 1439, 1440, a missing field and a string before releasing the change.',
    checks:['I connected the midnight failure to the check for a missing value.','I proposed a controlled reproduction and at least one invalid input test.']
   },
   {
    title:'Reconcile uncertain saves',lesson:'6-8',
    ask:'Three customers saw a timeout and retried. The database may have committed the first save. How do you find out who has a valid booking and avoid making extra ones?',
    signal:'Attempt A   request Q42   timeout\nRetry A     request Q42   HTTP 200\nBooking     request Q42   slot 07',
    follow:'Our database already has one committed booking for Q42. The same signed-in customer sends Q42 with the same details again. What does the API return?',
    options:['Another booking in slot 07.','The original booking and its saved confirmation.','A new suggestion for a different time slot.'],
    answer:1,
    why:'A repeat of the same request should retrieve the same outcome. Verify the customer and request details. A unique request key scoped to that customer prevents simultaneous retries from creating extra bookings.',
    sample:'I’d match request IDs in the logs to committed rows for each customer. For Q42 I’d confirm slot 07 once. I’d review any missing or repeated rows before contacting the customer. On retry the API should check the same customer, key and booking details and return the stored result.',
    checks:['I checked committed data instead of treating a timeout as proof of failure.','I explained how to handle a repeated request without an extra booking.']
   },
   {
    title:'Close the loop',lesson:'11-9',
    ask:'You rolled back and saves look normal again. The three timeout cases are still under review. Give the customer a brief update, then tell me what would justify releasing the fix.',
    signal:'14:10   Rollback complete\n14:20   Save failures back to baseline\n14:20   3 confirmations still under review',
    follow:'The new tests pass in staging. How should we return the fix to production?',
    options:['Release to everyone at once since the rollback worked.','Send it to a small group and check only the service heartbeat.','Use a small group, watch successful saves by version and keep the stop rule in place.'],
    answer:2,
    why:'A healthy service can still reject valid bookings. Monitor the customer action itself. Keep the rollback ready, check the midnight path and widen access only after the agreed observation window.',
    sample:'“Scheduling is back to normal after we restored the previous version. We’re still checking three confirmations. I’ll update you by 2:45 PM.” I’d test midnight and retries in staging, then roll the fix to a small group. We’d stop again above 2% failed saves and review the results with support.',
    checks:['I separated restored service from open cases and gave a next update time.','I proposed a release check based on real saves and a clear stop condition.']
   }
  ]
 }
];

// Resume only valid steps from the learner's saved profile.
function interviewRecord(id){
 const stored=state.career.interviews[id];
 const answers=interviewRounds[id].questions.map((q,i)=>{
  const a=stored?.answers?.[i];
  const text=typeof a?.text==='string'?a.text.slice(0,2400):'';
  const submitted=a?.submitted===true && text.trim().length>=20;
  const choice=submitted && [0,1,2].includes(a.choice)?a.choice:null;
  const marks=q.checks.map((_,index)=>choice!==null && a.marks?.[index]===true);
  return {text,submitted,choice,marks,reviewed:choice!==null && a.reviewed===true};
 });
 const result={answers};
 if(Number.isInteger(stored?.best)&&stored.best>=0&&stored.best<=100)result.best=stored.best;
 state.career.interviews[id]=result;
 return result;
}
function interviewPoints(q,a){
 return (a.choice===q.answer?15:0)+a.marks.filter(Boolean).length*5;
}
function interviewBreakdown(round,answers){
 const decisions=answers.filter((a,i)=>a.choice===round.questions[i].answer).length*15;
 const self=answers.reduce((sum,a)=>sum+a.marks.filter(Boolean).length*5,0);
 return {decisions,self,total:decisions+self};
}
function interviewMenu(){
 const cards=interviewRounds.map((round,id)=>{
  const record=interviewRecord(id);
  const done=record.answers.filter(a=>a.reviewed).length;
  const started=record.answers.some(a=>a.text);
  const action=done===4?'View scorecard':started?'Resume round':'Start round';
  return `<article class="panel ivCard">
   <div class="between"><span class="boxIcon">${icon(round.icon,24)}</span><small>${record.best!==undefined?'Best '+record.best+'/100':'4 questions · 12 min'}</small></div>
   <h2>${round.title}</h2><p>${round.intro}</p>
   <div class="ivFoot"><div class="cardProgress">${bar(done*25)}<small>${done}/4 reviewed</small></div>
   <a href="#interviews/${id}" class="${done===4?'secondary':'primary'}" aria-label="${action} · ${round.title}">${icon(done===4?'clipboard-check':'play',16)}${action}</a></div>
  </article>`;
 });
 return careerHead('Mock interviews','Practice a short answer, make a decision when the interviewer pushes back, then compare your work with an example.')+
 `<section class="ivGrid">${cards.join('')}</section>
 <div class="ivNote">${icon('info',20)}<div><b>How the score works</b>
 <p>Each round is worth 100 points. The four follow-up decisions earn up to 60 points automatically. You rate your own written answers against eight checks worth 5 points each. Timing is optional. Aim for 80 points in each round to reach the Career Lab target.</p></div></div>`;
}

function interviewsPage(id){
 interviewStopTimer();
 if(!['0','1','2',0,1,2].includes(id))return interviewMenu();
 id=Number(id);
 const round=interviewRounds[id],record=interviewRecord(id);
 const index=record.answers.findIndex(a=>!a.reviewed);
 const back=`<a class="back" href="#interviews">${icon('chevron-left',17)}Mock interviews</a>`;
 if(index<0)return back+interviewReport(id,round,record);
 const q=round.questions[index],a=record.answers[index];
 const reviewing=a.choice!==null;
 const stage=reviewing?'Review':a.submitted?'Follow-up':'Your answer';
 const steps=record.answers.map((item,i)=>`<i class="${item.reviewed?'ivDone':i===index?'ivActive':''}"></i>`).join('');
 return `<section class="ivWrap">${back}
 <div class="ivHeading"><h1 tabindex="-1" id="ivTitle">${round.title}</h1><div><small>Question ${index+1} of 4 · ${stage}</small><div class="ivSteps" aria-hidden="true">${steps}</div></div></div>
 <article class="panel ivBody">
 <header class="row"><span class="boxIcon">${icon(round.icon,23)}</span><div><b>${round.host}</b><small>${round.role} · Practice interview</small></div></header>
 <h2>${q.title}</h2><p class="ivAsk">${esc(q.ask)}</p>
 ${q.signal?`<pre class="ivSignal">${esc(q.signal)}</pre>`:''}
 ${!a.submitted?interviewDraft(id,index,a):reviewing?interviewReview(id,index,q,a):interviewFollow(id,index,q,a)}
 </article></section>`;
}
function interviewDraft(id,index,a){
 return `<form class="ivDraft" onsubmit="event.preventDefault();interviewSubmit(${id},${index})">
 <div class="between"><label for="ivText">Your answer</label>
 <button class="textlink" type="button" id="ivTimer" onclick="interviewClock(this)">${icon('timer',17)}Start 2 min timer</button></div>
 <textarea id="ivText" aria-describedby="ivHint" rows="6" required minlength="20" maxlength="2400" placeholder="Say it out loud, then write down the key points…" oninput="interviewType(${id},${index},this)">${esc(a.text)}</textarea>
 <small id="ivHint">Use at least 20 characters. Leave out private details. Your draft saves as you type.</small>
 <div class="between ivSubmit"><small id="ivCount">${a.text.length} / 2,400</small><button class="primary">Get follow-up</button></div></form>`;
}
function interviewType(id,index,box){
 state.career.interviews[id].answers[index].text=box.value.slice(0,2400);
 box.setCustomValidity('');
 $('#ivCount').textContent=box.value.length+' / 2,400';
 save();
}
function interviewRefresh(){
 save();
 render();
 $('#ivTitle')?.focus({preventScroll:true});
 window.scrollTo(0,0);
}
function interviewSubmit(id,index){
 const box=$('#ivText');
 if(box.value.trim().length<20){
  box.setCustomValidity('Write at least 20 characters about your approach.');
  box.reportValidity();
  return;
 }
 const a=state.career.interviews[id].answers[index];
 a.text=box.value.slice(0,2400);
 a.submitted=true;
 interviewRefresh();
}
function interviewFollow(id,index,q,a){
 return `<details class="ivSaved"><summary>Read your answer</summary><p>${esc(a.text)}</p></details>
 <div class="ivLine"><div class="eyebrow">Follow-up · 15 points</div>
 <h3>${esc(q.follow)}</h3><div class="stack">
 ${q.options.map((option,i)=>`<button class="option" onclick="interviewChoose(${id},${index},${i})"><b>${String.fromCharCode(65+i)}</b><span>${esc(option)}</span></button>`).join('')}
 </div></div>`;
}
function interviewChoose(id,index,choice){
 const a=state.career.interviews[id].answers[index];
 if(a.choice!==null||!a.submitted)return;
 a.choice=choice;
 interviewRefresh();
}
function interviewCompare(q,a,report){
 const pass=a.choice===q.answer;
 return `<div class="notice ${pass?'':'retry'}">
 <strong>${pass?'Good decision · 15/15':'Review this decision · 0/15'}</strong>
 <p><b>You chose</b> · ${esc(q.options[a.choice])}</p>
 ${pass?'':`<p><b>Best choice</b> · ${esc(q.options[q.answer])}</p>`}<p>${esc(q.why)}</p></div>
 <div class="ivCompare"><div><h3>Your answer</h3><p>${esc(a.text)}</p></div>
 <div><h3>Sample answer</h3><p>${esc(q.sample)}</p></div></div>
 ${report?`<div class="ivChecks">${q.checks.map((check,i)=>`<div class="row">${icon(a.marks[i]?'circle-check':'circle',18)}<span>${esc(check)} <small>${a.marks[i]?'Self-rated · 5/5':'Practice again · 0/5'}</small></span></div>`).join('')}</div>`:''}`;
}
function interviewReview(id,index,q,a){
 return `<div class="ivLine"><div class="eyebrow">Follow-up</div><h3>${esc(q.follow)}</h3></div>
 ${interviewCompare(q,a,false)}
 <div class="ivLine"><h3>Rate your written answer</h3>
 <p>Check only what you included before seeing the sample. Each check adds 5 points. You can leave both blank.</p>
 <div class="ivChecks">${q.checks.map((check,i)=>`<label class="row"><input type="checkbox" ${a.marks[i]?'checked':''} onchange="interviewMark(${id},${index},${i},this.checked)">${esc(check)}</label>`).join('')}</div>
 <div class="between ivSubmit"><strong aria-live="polite" id="ivPoints">${interviewPoints(q,a)} / 25 points</strong>
 <button class="primary" onclick="interviewAdvance(${id},${index})">${index===3?'Finish round':'Next question'}</button></div></div>`;
}
function interviewMark(id,index,item,checked){
 const a=state.career.interviews[id].answers[index];
 a.marks[item]=checked;
 $('#ivPoints').textContent=interviewPoints(interviewRounds[id].questions[index],a)+' / 25 points';
 save();
}
function interviewAdvance(id,index){
 const record=state.career.interviews[id];
 const a=record.answers[index];
 if(a.choice===null||a.reviewed)return;
 a.reviewed=true;
 if(record.answers.every(item=>item.reviewed)){
  const score=interviewBreakdown(interviewRounds[id],record.answers);
  record.best=Math.max(record.best??0,score.total);
 }
 interviewRefresh();
}


function interviewReport(id,round,record){
 const score=interviewBreakdown(round,record.answers);
 const misses=round.questions.filter((q,i)=>interviewPoints(q,record.answers[i])<25);
 const rows=round.questions.map((q,i)=>{
  const a=record.answers[i];
  return `<details class="panel ivResult"><summary>${q.title} · ${interviewPoints(q,a)}/25</summary>
  <p>${esc(q.ask)}</p>${q.signal?`<pre class="ivSignal">${esc(q.signal)}</pre>`:''}
  <h3>${esc(q.follow)}</h3>${interviewCompare(q,a,true)}
  <a class="textlink" href="#lesson/${q.lesson}">${icon('book-open',17)}${esc(lessonById(q.lesson).title)}</a></details>`;
 });
 return `<section class="ivWrap"><div class="ivHeading">
 <h1 tabindex="-1" id="ivTitle">${round.title}</h1><small>Round complete</small></div>
 <section class="panel ivReport">
 <div class="ivScore"><span>${score.total}</span> / 100<small>Personal best · ${record.best??score.total}</small><small>${(record.best??score.total)>=80?'Career Lab target met':'Target · 80 points'}</small></div>
 <div><div class="between"><b>Decisions</b><span>${score.decisions}/60</span></div>${bar(score.decisions*100/60)}
 <div class="between"><b>Self-assessment</b><span>${score.self}/40</span></div>${bar(score.self*100/40)}</div>
 </section>
 <div class="ivNote">${icon('lightbulb',22)}<div>${misses.length?
 `<b>Practice next · ${misses[0].title}</b><p>Open the question below, revise your answer out loud, then study the related lesson.</p><a class="textlink" href="#lesson/${misses[0].lesson}">${esc(lessonById(misses[0].lesson).title)}</a>`:
 '<b>Try a fresh example</b><p>Explain the same decisions without your notes. Ask a partner which assumptions they would challenge.</p>'}</div></div>
 <h2>Review your answers</h2>
 <div class="stack">${rows.join('')}</div>
 <div class="row actions"><a class="primary" href="${id===2?'#career':'#interviews/'+(id+1)}">${id===2?'Back to Career Lab':'Next round'}</a>
 <button class="secondary" onclick="interviewExport(${id})">${icon('download',17)}Save transcript</button>
 <button class="textlink" onclick="interviewRetry(${id})">${icon('rotate-ccw',17)}Retry round</button></div>
 </section>`;
}
function interviewExport(id){
 const {answers}=interviewRecord(id),round=interviewRounds[id];
 const score=interviewBreakdown(round,answers);
 const lines=['OpenFDE mock interview',round.title,'Score '+score.total+'/100 · Decisions '+score.decisions+'/60 · Self-assessment '+score.self+'/40'];
 round.questions.forEach((q,i)=>{
  const a=answers[i];
  lines.push('',q.title+' · '+interviewPoints(q,a)+'/25',q.ask,q.signal||'','My answer',a.text,'Follow-up',q.follow,
   'My decision',q.options[a.choice],'Best choice',q.options[q.answer],q.why,'Sample answer',q.sample,
   ...q.checks.map((check,j)=>(a.marks[j]?'[x] ':'[ ] ')+check));
 });
 downloadText('OpenFDE-interview-'+(id+1)+'.txt',lines.join('\n'));
}
function interviewRetry(id){
 if(!confirm('Replace the current transcript with a fresh attempt? Your best score stays saved.'))return;
 const record=state.career.interviews[id];
 record.answers=[];
 interviewRefresh();
}

// The optional practice clock never submits work. Returning later starts untimed.
let interviewTimer=null;
function interviewStopTimer(){
 clearInterval(interviewTimer);
 interviewTimer=null;
}
function interviewClock(button){
 if(interviewTimer!==null){
  interviewStopTimer();
  button.innerHTML=icon('timer',17)+'Start 2 min timer';
  return;
 }
 const end=Date.now()+120000;
 function tick(){
  if(!button.isConnected){interviewStopTimer();return}
  const seconds=Math.max(0,Math.ceil((end-Date.now())/1000));
  button.textContent='Stop · '+Math.floor(seconds/60)+':'+pad(seconds%60);
  if(seconds===0){
   interviewStopTimer();
   button.textContent='Time’s up · Restart';
   notify('Two minutes are up. Finish your thought when ready.');
  }
 }
 interviewTimer=setInterval(tick,500);
 tick();
}
window.addEventListener('hashchange',interviewStopTimer);

