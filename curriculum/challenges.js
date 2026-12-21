// Each case has a name, an input and the expected result.
// Supply a fresh function call or a test database for each run.
const challengeTasks = [
 {
  title:'Price a delivery', lang:'js', minutes:6, lesson:'2-2',
  brief:'A bakery offers free delivery on orders of $25 or more.',
  rules:'Return the delivery fee in cents. Orders under 2,500 cents cost 399 cents to deliver. Larger orders and all pickup orders have no fee.',
  name:'deliveryFee',
  starter:`function deliveryFee(totalCents, pickup) {
  // Check pickup and totalCents.
  return 399;
}`,
  hint:'Use || to combine two ways to qualify. Check the exact limit with >=.',
  solution:`function deliveryFee(totalCents, pickup) {
  if (pickup || totalCents >= 2500) return 0;
  return 399;
}`,
  checks:[
   ['At the free delivery limit','2500, false','0'],
   ['Just below the limit','2499, false','399'],
   ['In-store pickup','900, true','0'],
   ['Large order','6100, false','0']
  ]
 },
 {
  title:'Clean branch codes', lang:'py', minutes:7, lesson:'3-1',
  brief:'A warehouse imports branch codes from a messy spreadsheet.',
  rules:'Remove spaces around the code and convert letters to uppercase. Keep spaces inside the code. If the input is None or contains only whitespace, return UNKNOWN.',
  name:'branch_code',
  starter:`def branch_code(raw):
    # Return one clean string.
    return raw`,
  hint:'Handle None first. Use strip() to trim the ends. An empty string counts as false in a condition.',
  solution:`def branch_code(raw):
    if raw is None:
        return "UNKNOWN"
    code = raw.strip().upper()
    return code or "UNKNOWN"`,
  checks:[
   ['Mixed case','"  ny-4  "','NY-4'],
   ['Missing cell','None','UNKNOWN'],
   ['Blank cell','"   "','UNKNOWN'],
   ['Space within a code','"sF west "','SF WEST']
  ]
 },
 {
  title:'Find overdue repairs', lang:'sql', minutes:9, lesson:'7-2',
  brief:'A repair desk needs a list of jobs that have waited too long.',
  rules:'Return only the id of each open job waiting at least 48 hours. Put the longest wait first. For equal waits, list the smaller id first. Skip missing times.',
  schema:'CREATE TABLE jobs(id INTEGER, status TEXT, hours INTEGER);',
  starter:`SELECT id
FROM jobs
WHERE status = 'open';`,
  hint:'Use AND for the second condition. Sort by two columns with ORDER BY hours DESC, id ASC.',
  solution:`SELECT id
FROM jobs
WHERE status = 'open' AND hours >= 48
ORDER BY hours DESC, id ASC;`,
  checks:[
   ['Oldest first',"INSERT INTO jobs VALUES (1,'open',48), (2,'open',72), (3,'open',12);",'2\n1'],
   ['Missing time and a closed job',"INSERT INTO jobs VALUES (5,'closed',80), (6,'open',NULL), (7,'open',49);",'7'],
   ['Equal waits',"INSERT INTO jobs VALUES (9,'open',50), (4,'open',50);",'4\n9'],
   ['No overdue jobs',"INSERT INTO jobs VALUES (10,'open',47);",'']
  ]
 },
 {
  title:'Stop duplicate alerts', lang:'js', minutes:12, lesson:'6-8',
  brief:'A delivery service sends duplicate events. Each event needs just one alert.',
  rules:'Return an array of unique event IDs in the order they first appeared. Skip null values and empty strings. All other IDs are nonempty strings and case matters.',
  name:'uniqueAlerts',
  starter:`function uniqueAlerts(ids) {
  const alerts = [];
  // Keep the first copy of each ID.
  return alerts;
}`,
  hint:'Loop through the IDs. For each nonempty ID, use alerts.includes(id) to check whether you have already seen it.',
  solution:`function uniqueAlerts(ids) {
  const alerts = [];
  for (const id of ids) {
    if (id && !alerts.includes(id)) alerts.push(id);
  }
  return alerts;
}`,
  checks:[
   ['Preserve arrival order','["b", "a", "b", "c", "a"]','["b","a","c"]'],
   ['Missing IDs','[null, "d", "", null, "d"]','["d"]'],
   ['Case matters','["A", "a", "A"]','["A","a"]'],
   ['Empty batch','[]','[]']
  ]
 },
 {
  title:'Measure queue time', lang:'py', minutes:12, lesson:'7-3',
  brief:'A weekly support report includes broken wait-time measurements.',
  rules:'A reading is a whole number of minutes or None. Ignore missing and negative readings. Count zero as a real wait. Return the average rounded down to a whole minute, or -1 if no readings are usable.',
  name:'mean_wait',
  starter:`def mean_wait(readings):
    valid = []
    # Keep usable readings before averaging.
    return -1`,
  hint:'Check for None before comparing a reading to zero. Use sum(valid) // len(valid) once the list has at least one item.',
  solution:`def mean_wait(readings):
    valid = []
    for minutes in readings:
        if minutes is not None and minutes >= 0:
            valid.append(minutes)
    if not valid:
        return -1
    return sum(valid) // len(valid)`,
  checks:[
   ['Mixed readings','[None, 0, 5, 8, -4]','4'],
   ['Instant service','[0, 0, 0]','0'],
   ['No usable values','[None, -8]','-1'],
   ['Empty batch','[]','-1']
  ]
 },
 {
  title:'Count open work by team', lang:'sql', minutes:15, lesson:'7-5',
  brief:'A team lead wants even the idle teams included in a report.',
  rules:'Return two columns, the team name and the number of its open tickets. Include every team, even those with zero. Sort by name from A to Z. Team names are unique.',
  schema:`CREATE TABLE teams(id INTEGER, name TEXT);
CREATE TABLE tickets(id INTEGER, team_id INTEGER, status TEXT);`,
  starter:`SELECT teams.name, COUNT(*)
FROM teams
JOIN tickets ON tickets.team_id = teams.id
GROUP BY teams.name;`,
  hint:'Use a LEFT JOIN and filter status in the ON clause to keep all teams. Count tickets.id because it is NULL when a team has no match.',
  solution:`SELECT teams.name, COUNT(tickets.id)
FROM teams
LEFT JOIN tickets ON tickets.team_id = teams.id
  AND tickets.status = 'open'
GROUP BY teams.name
ORDER BY teams.name;`,
  checks:[
   ['One idle team',`INSERT INTO teams VALUES (1,'West'), (2,'East');
INSERT INTO tickets VALUES (10,1,'open'), (11,1,'closed');`,'East | 0\nWest | 1'],
   ['All tickets closed',`INSERT INTO teams VALUES (3,'North');
INSERT INTO tickets VALUES (12,3,'closed');`,'North | 0'],
   ['Several active teams',`INSERT INTO teams VALUES (2,'Beta'), (9,'Alpha');
INSERT INTO tickets VALUES (1,2,'open'), (2,9,'open'), (3,2,'open');`,'Alpha | 1\nBeta | 2'],
   ['No tickets',"INSERT INTO teams VALUES (1,'Help');",'Help | 0']
  ]
 },
 {
  title:'Route support tickets', lang:'js', minutes:18, lesson:'8-7',
  brief:'A model tags 50,000 support tickets. Staff need a safe way to route uncertain predictions.',
  rules:'Return "urgent" for any outage, even when the model is unsure. Otherwise return the predicted team only for "billing" or "shipping" with numeric confidence between 0.8 and 1, inclusive. Return "review" for all other tickets, including missing fields.',
  name:'routeTicket',
  starter:`function routeTicket(ticket) {
  const { outage, team, confidence } = ticket;
  // Check outages before trusting the model.
  return "review";
}`,
  hint:'Check the outage flag first. Use typeof to reject strings like "0.9". Check both limits and restrict the team to a known list.',
  solution:`function routeTicket(ticket) {
  if (ticket.outage) return "urgent";
  const { team, confidence } = ticket;
  const known = ["billing", "shipping"].includes(team);
  if (known && typeof confidence === "number"
      && confidence >= 0.8 && confidence <= 1) {
    return team;
  }
  return "review";
}`,
  checks:[
   ['Outage takes priority','{outage:true, team:"billing", confidence:0.2}','"urgent"'],
   ['At the confidence limit','{team:"billing", confidence:0.8}','"billing"'],
   ['Confident prediction','{team:"shipping", confidence:1}','"shipping"'],
   ['Unclear prediction','{team:"billing", confidence:0.79}','"review"'],
   ['Unknown team','{team:"returns", confidence:0.95}','"review"'],
   ['Text instead of a number','{team:"shipping", confidence:"0.9"}','"review"'],
   ['Invalid confidence','{team:"shipping", confidence:1.1}','"review"'],
   ['Missing values','{}','"review"']
  ]
 },
 {
  title:'Decide on a rollout', lang:'py', minutes:18, lesson:'11-8',
  brief:'A small group is trying a new release. Your team must decide whether to expand it.',
  rules:'Each batch is [requests, errors], both whole numbers. Return "check" for negative counts or more errors than requests in any batch. Otherwise return "wait" for fewer than 100 total requests. For 100 or more, return "stop" if the overall error rate exceeds 2%, or "expand" if it does not.',
  name:'rollout',
  starter:`def rollout(batches):
    requests = 0
    errors = 0
    # Validate each batch, then add the counts.
    return "wait"`,
  hint:'Compare total errors times 100 to total requests times 2. Averaging separate percentages gives small batches too much weight.',
  solution:`def rollout(batches):
    requests = 0
    errors = 0
    for size, failed in batches:
        if size < 0 or failed < 0 or failed > size:
            return "check"
        requests += size
        errors += failed
    if requests < 100:
        return "wait"
    if errors * 100 > requests * 2:
        return "stop"
    return "expand"`,
  checks:[
   ['Exactly 2% errors','[[10, 2], [90, 0]]','expand'],
   ['Error limit exceeded','[[200, 4], [30, 1]]','stop'],
   ['Too little traffic','[[10, 4], [89, 1]]','wait'],
   ['No requests','[]','wait'],
   ['Impossible count','[[120, 1], [4, 5]]','check'],
   ['Negative reading','[[8, -1]]','check']
  ]
 },
 {
  title:'Rebuild the live queue', lang:'sql', minutes:21, lesson:'7-4',
  brief:'Tickets can close and reopen. A history table holds every change.',
  rules:'The highest seq number for each ticket is its newest event. Return ticket_id and owner from that event only when the latest status is open. Sort by ticket_id from smallest to largest. Each sequence number is unique within a ticket.',
  schema:'CREATE TABLE events(ticket_id INTEGER, seq INTEGER, status TEXT, owner TEXT);',
  starter:`SELECT ticket_id, owner
FROM events AS e
WHERE status = 'open'
ORDER BY ticket_id;`,
  hint:'Match e.seq to the maximum seq among rows with the same ticket_id. Include closed rows when finding that maximum.',
  solution:`SELECT e.ticket_id, e.owner
FROM events AS e
WHERE e.status = 'open'
  AND e.seq = (
    SELECT MAX(h.seq)
    FROM events AS h
    WHERE h.ticket_id = e.ticket_id
  )
ORDER BY e.ticket_id;`,
  checks:[
   ['Closed after opening',`INSERT INTO events VALUES
(3,1,'open','Mia'), (3,2,'closed','Mia'), (5,1,'open','Jai');`,'5 | Jai'],
   ['Reopened and reassigned',`INSERT INTO events VALUES
(9,1,'open','Jo'), (9,3,'open','Eli'), (9,2,'closed','Jo');`,'9 | Eli'],
   ['Two current owners',`INSERT INTO events VALUES
(4,2,'open','Ken'), (2,1,'open','Alex'), (4,1,'open','Sue');`,'2 | Alex\n4 | Ken'],
   ['All closed',"INSERT INTO events VALUES (8,1,'open','Ria'), (8,2,'closed','Ria');",'']
  ]
 }
];

const challengeLevels = ['Beginner','Intermediate','Advanced'];
const challengeIcons = {js:'code-xml', py:'terminal', sql:'database'};
function challengeRecord(id){
 const saved = state.career.challenges[id];
 const draft = typeof saved?.draft==='string' ? saved.draft.slice(0,6000) : challengeTasks[id].starter;
 const best = Number.isInteger(saved?.best) && saved.best>=0 && saved.best<=100 ? saved.best : 0;
 const attempts = Number.isSafeInteger(saved?.attempts) && saved.attempts>0 ? saved.attempts : 0;
 return {draft,best,attempts};
}
function challengeCard(task,id){
 const {best,attempts,draft} = challengeRecord(id);
 const status = best===100?'Passed':attempts?'Best '+best+'%':draft!==task.starter?'Draft saved':'Start';
 return `<a href="#challenges/${id}" class="panel card challengeCard">
  <div class="between"><span class="row"><span class="boxIcon">${icon(challengeIcons[task.lang])}</span>${languages[task.lang]}</span><small>${task.minutes} min</small></div>
  <h2>${esc(task.title)}</h2><p>${esc(task.brief)}</p>
  <div class="between"><small>${challengeLevels[Math.floor(id/3)]} · ${task.checks.length} tests</small>
  <span class="row ${best===100?'challengePass':''}">${best===100?icon('circle-check',17):''}${status}</span></div></a>`;
}
function challengesPage(id){
 if(/^[0-8]$/.test(String(id)))return challengeDesk(Number(id));
 const filter = ['js','py','sql'].includes(id)?id:'all';
 const passed = challengeTasks.filter((_,i)=>challengeRecord(i).best===100).length;
 return careerHead('Coding challenges','Solve a customer problem in code. Run the tests, compare the results and keep improving your best score.') +
 `<div class="between challengeTools"><div class="filters" role="group" aria-label="Filter by language">${['all','js','py','sql'].map(lang=>
   `<button class="${filter===lang?'on':''}" aria-pressed="${filter===lang}" onclick="go('challenges${lang==='all'?'':'/'+lang}')">${languages[lang]||'All languages'}</button>`
 ).join('')}</div><div class="row challengeMeter">${bar(passed*100/challengeTasks.length)}<strong>${passed} / ${challengeTasks.length} passed</strong></div></div>
 <div class="grid">${challengeTasks.map((task,i)=>filter==='all'||task.lang===filter?challengeCard(task,i):'').join('')}</div>`;
}

function challengeExample(task,input){
 return task.lang==='sql' ? task.schema+'\n'+input : task.name+'('+input+')';
}
function challengeSource(task,source,input){
 const example = challengeExample(task,input);
 if(task.lang==='sql')return example+'\n'+source;
 if(task.lang==='py')return source+'\n\nprint('+example+')';
 return source+'\n\nconsole.log(JSON.stringify('+example+'));';
}
function challengeCase(task,index,result){
 const [title,input,expected] = task.checks[index];
 const passed = result && !result.error && result.output===expected;
 const status = result ? (passed?'Passed':'Try again') : 'Waiting';
 const style = result ? (passed?'challengePass':'challengeFail') : '';
 const actual = result?.error || result?.output || (task.lang==='sql'?'No rows':'No output');
 return `<details class="challengeCase" ${result&&!passed?'open':''}>
  <summary><span>${esc(title)}</span><span class="${style}">${status}</span></summary>
  <small>${task.lang==='sql'?'Test database':'Function call'}</small><pre>${esc(challengeExample(task,input))}</pre>
  <div class="two"><div><small>Expected</small><pre>${esc(expected||'No rows')}</pre></div>
  <div><small>${result?.error?'Error':'Actual'}</small><pre class="${style}">${result?esc(actual.slice(0,900)):'Run tests to compare'}</pre></div></div>
 </details>`;
}
function challengeDesk(id){
 const task=challengeTasks[id], record=challengeRecord(id);
 const instructions=task.lang==='sql'?'Write the query only. Each test creates a new SQLite database.':'Keep the function name and return your result. The tests call the function for you.';
 const [label,example,expected]=task.checks[0];
 return `<a class="back" href="#challenges">${icon('code-xml',18)} All challenges</a>
 ${head(challengeLevels[Math.floor(id/3)]+' · '+task.minutes+' min',task.title,task.brief)}
 <div class="challengeDesk">
  <section class="panel challengeBrief">
   <h2>Your task</h2><p>${esc(task.rules)}</p>
   <div class="challengeExample">
    <small>${task.lang==='sql'?'Example database':'Example call'} · ${esc(label)}</small>
    <pre>${esc(challengeExample(task,example))}</pre>
    <small>Expected result</small><pre>${esc(expected)}</pre>
   </div>
   <details><summary>Get a hint</summary><p>${esc(task.hint)}</p></details>
   <details id="challengeAnswer" ${record.attempts?'':'hidden'}><summary>Compare with a solution</summary><pre>${esc(task.solution)}</pre></details>
   <a class="textlink" href="#lesson/${task.lesson}">${icon('book-open',16)} Review the related lesson</a>
  </section>
  <section class="challengeWork">
   <div class="editor">
    <div class="editorHead between"><span class="row">${icon(challengeIcons[task.lang],18)}${languages[task.lang]}</span>
     <div class="row"><button class="iconbtn" aria-label="Reset code" title="Reset code" onclick="challengeReset(${id})">${icon('rotate-ccw',17)}</button>
     <button class="primary" id="challengeRun" onclick="challengeTest(${id})">${icon('play',15)}Run tests</button></div></div>
    <textarea spellcheck="false" aria-label="${languages[task.lang]} challenge editor" id="challengeCode" maxlength="6000" wrap="off"
      autocomplete="off" autocapitalize="off" autocorrect="off" oninput="challengeEdit(${id})"
      onkeydown="if((event.ctrlKey||event.metaKey)&&event.key==='Enter'){event.preventDefault();challengeTest(${id})}">${esc(record.draft)}</textarea>
    <div class="out"><small>${instructions} Press Ctrl or ⌘ + Enter to test.</small></div>
   </div>
   <div class="panel challengeReport">
    <div class="between"><h2>Test results</h2><small id="challengeScore">${challengeScoreText(record)}</small></div>
    <div id="challengeSummary" role="status">Select a test to see its input and expected result.</div>
    <div id="challengeCases">${task.checks.map((_,i)=>challengeCase(task,i)).join('')}</div>
   </div>
  </section>
 </div>`;
}
function challengeScoreText(record){
 return record.attempts ? `Best ${record.best}% · ${record.attempts} ${record.attempts===1?'attempt':'attempts'}` : 'No attempts yet';
}
function challengeEdit(id){
 const record = challengeRecord(id);
 record.draft = $('#challengeCode').value.slice(0,6000);
 state.career.challenges[id]=record;
 save();
 if($('#challengeCases').dataset.ran){
  const task=challengeTasks[id];
  $('#challengeCases').innerHTML=task.checks.map((_,i)=>challengeCase(task,i)).join('');
  delete $('#challengeCases').dataset.ran;
  $('#challengeSummary').textContent='Code changed. Run the tests again.';
 }
}
function challengeReset(id){
 if(!confirm('Replace this draft with the starter code? Your best score stays saved.'))return;
 $('#challengeCode').value=challengeTasks[id].starter;
 challengeEdit(id);
 $('#challengeCode').focus();
}

async function challengeTest(id){
 const btn=$('#challengeRun'), box=$('#challengeCode');
 if(!btn || btn.disabled || !box.value.trim()){
  if(btn&&!btn.disabled)$('#challengeSummary').textContent='Enter your code before running the tests.';
  return;
 }
 const task=challengeTasks[id], source=box.value, summary=$('#challengeSummary');
 const list=$('#challengeCases'), label=btn.innerHTML;
 btn.disabled=true;
 list.dataset.ran='yes';
 list.innerHTML=task.checks.map((_,i)=>challengeCase(task,i)).join('');
 const current=()=>box.isConnected && box.value===source && list.dataset.ran==='yes';
 let passed=0, stopped=false;
 try{
  for(let i=0;i<task.checks.length;i++){
   const [,input,expected]=task.checks[i];
   btn.textContent=`Testing ${i+1}/${task.checks.length}`;
   summary.textContent=`Running test ${i+1} of ${task.checks.length}…`;
   // Each case runs independently, using the same sandbox as the playground.
   const result=await runProgram(task.lang,challengeSource(task,source,input));
   if(!current())return;
   if(typeof result?.output!=='string' && typeof result?.error!=='string')throw Error('The runner returned no output.');
   if(result.error)result.error=String(result.error);
   if(!result.error && result.output===expected)passed++;
   list.children[i].outerHTML=challengeCase(task,i,result);
   if(result.error){
    stopped=true;
    summary.textContent='Fix the error below, then try again. The remaining tests are paused.';
    break;
   }
  }
  const record=challengeRecord(id), total=task.checks.length;
  const firstWin=passed===total && record.best<100;
  record.attempts++;
  record.draft=source.slice(0,6000);
  record.best=Math.max(record.best,Math.round(100*passed/total));
  state.career.challenges[id]=record;
  save();
  $('#challengeScore').textContent=challengeScoreText(record);
  $('#challengeAnswer').hidden=false;
  if(passed===total){
   const next=challengeTasks.findIndex((_,i)=>i>id && challengeRecord(i).best<100);
   const target=next>=0?'#challenges/'+next:'#challenges';
   summary.innerHTML=`<div class="between"><strong class="challengePass">${icon('circle-check',18)} All ${total} tests passed!</strong><a class="textlink" href="${target}">${next>=0?'Next challenge':'All challenges'}</a></div>`;
   if(firstWin)celebrate();
  }else if(!stopped){
   summary.textContent=`${passed} of ${total} passed. Check the open tests below and try again.`;
  }
 }catch(error){
  if(current())summary.textContent=error.message||'The tests could not start. Please retry.';
 }finally{
  btn.disabled=false;
  btn.innerHTML=label;
 }
}

