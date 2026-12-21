// Project titles and indices are stable so existing portfolios keep their drafts.
const projectBriefs=[
 {name:'Pickup dashboard',course:5,icon:'monitor',goal:'Give a volunteer a live count of open slots and an alert when the last one fills.',
  plan:['Start with ten slots. Build a button that books a slot and displays the remaining count.','Disable booking at zero. Use a text label for the full state, with color as a second hint.','Animate the width of a capacity meter. Add a reduced-motion option and try using only your keyboard.'],
  evidence:'Record a demo that goes from one slot to zero. Show what happens on the next click.',
  note:'Save this as index.html and open it in your browser. Finish the booking function and the full-state label.',
  file:'index.html',source:`<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>Pickup desk</title>
<style>
 #meter { background: #8056fc; height: 12px; transition: width .3s; }
 @media(prefers-reduced-motion: reduce) { #meter { transition: none; } }
</style>
<h1>Pickup desk</h1>
<p id="count" aria-live="polite"></p>
<div id="meter"></div>
<button id="book">Book one slot</button>
<script>
 let available = 10;
 const button = document.querySelector('#book');
 function draw() {
   document.querySelector('#count').textContent = available + ' open';
   document.querySelector('#meter').style.width = available * 10 + '%';
 }
 button.onclick = function () {
   // Check capacity, update the count and disable the button at zero.
   draw();
 };
 draw();
</script>
</html>`},
 {name:'Repair desk API',course:6,icon:'network',goal:'Connect a small JavaScript page to a Python server that tracks repair jobs.',
  plan:['Start the local Python API and inspect the response at /jobs.','Add an HTML page to the same FastAPI app. Use fetch("/jobs") in the page to load and display the results.','Add a status filter and handle a failed request. Give your users a clear retry action.'],
  evidence:'Include a request, the matching response, a screenshot and one failure test.',
  note:'This local project uses FastAPI. In a Python virtual environment run python -m pip install fastapi uvicorn. Save the starter as main.py. Run python -m uvicorn main:app and open http://127.0.0.1:8000/jobs.',
  file:'main.py',source:`from fastapi import FastAPI
from fastapi.responses import HTMLResponse

app = FastAPI()
jobs = [{"id": 1, "status": "ready"}, {"id": 2, "status": "open"}]

@app.get("/jobs")
def get_jobs():
    return jobs

@app.get("/", response_class=HTMLResponse)
def home():
    return """
    <h1>Repair desk</h1>
    <ul id="jobs"></ul>
    <script>
      async function refresh() {
        const response = await fetch('/jobs');
        const rows = await response.json();
        // Add a list item for each row. Use textContent for labels.
      }
      refresh();
    </script>
    """`},
 {name:'Repair data pipeline',course:7,icon:'database',goal:'Clean a small repair log and report the average time by shop.',
  plan:['Inspect the rows. Count duplicates and missing durations separately.','Use pandas to remove duplicate IDs and keep unknown durations out of the average.','Group by shop and save a report with the average and the number of usable rows. Compare the output with a hand calculation.'],
  evidence:'Publish the input, cleaning rules, excluded row counts and a repeatable command.',
  note:'On your computer, use a Python virtual environment and run python -m pip install pandas. Save the starter as report.py and run python report.py.',
  file:'report.py',source:`import pandas as pd

jobs = pd.DataFrame({
    "id": [1, 1, 2, 3, 4],
    "shop": ["East", "East", "East", "West", "West"],
    "hours": [2, 2, 4, None, 5]
})
print(jobs)
unique = jobs.drop_duplicates(subset="id")
# Drop rows where hours is missing before computing the mean.
# Try groupby("shop") and agg(["mean", "count"]) on the hours column.
# East should average 3 hours and West should average 5.`},
 {name:'Handbook assistant',course:10,icon:'bot',goal:'Answer simple customer questions from approved shop policies. Show evidence for each answer.',
  plan:['Start with keyword search on two short policy documents. Include a source ID when a document matches.','Handle ambiguous questions by asking for details. Route unsupported requests to a person.','Write ten example questions, including a case the handbook cannot answer. Measure correct citations.'],
  evidence:'Show the question set, the rule for scoring answers, your actual results and one improvement.',
  note:'Run the starter in the JavaScript playground. This first version uses keyword matching, so you can build it without a paid AI service.',
  file:'assistant.js',source:`const handbook = [
  { id: 'A', topic: 'pickup', rule: 'Bring your ticket.' },
  { id: 'B', topic: 'return', rule: 'Bring the original receipt.' }
];
function answer(question) {
  const text = question.toLowerCase();
  const matches = handbook.filter(page => text.includes(page.topic));
  // Handle zero, one or multiple matches here.
  return matches.length;
}
console.log(answer('What do I need for pickup?'));`},
 {name:'Release rehearsal',course:11,icon:'cloud',goal:'Deploy the repair desk in a local container and practice recovering from a failed release.',
  plan:['Place the Dockerfile beside the completed main.py. Build an image with docker build -t desk:v1 .','Run docker run --rm -p 127.0.0.1:8080:8000 desk:v1 and test /jobs on port 8080.','Build a second version with an intentionally incorrect display label. Stop the test container, run v2, detect the issue and restart v1.'],
  evidence:'Include your health check, rollback command and measured recovery time. Label this a local rehearsal.',
  note:'This project needs Docker on your computer. Use fictional repair data. Keep the deployment on your own machine.',
  file:'Dockerfile',source:`FROM python:3.12-slim
WORKDIR /app
RUN pip install --no-cache-dir fastapi uvicorn
COPY main.py /app/main.py
USER 10001
CMD ["python","-m","uvicorn","main:app","--host","0.0.0.0","--port","8000"]`},
 {name:'FreshLoop dispatch',course:13,icon:'rocket',goal:'Turn the capstone exercises into a complete demonstration of your late-order queue.',
  plan:['Combine your input checks and prioritization rule into one program.','Show the queue to a practice customer and collect feedback. Measure the time to find the first late order.','Document the pilot, the risks of an AI summary and a clear plan to turn it off.'],
  evidence:'Present a three-minute demo, an architecture sketch, a test report and an honest summary of simulated outcomes.',
  note:'Download this outline, then collect evidence from the ten capstone lessons.',
  file:'FreshLoop.md',source:`# FreshLoop dispatch

## Customer and decision
Who acts on a late order?

## Inputs and rules
Which orders should enter the queue?

## Design and tests
What happens when delay information is missing?

## Pilot and next steps
Report simulated results and limits. Add a link to your demo.`}
];
const translations=[
 ['Variables','const booked = 6;\nconsole.log(10 - booked);','booked = 6\nprint(10 - booked)'],
 ['Text',"const name = ' Sam ';\nconsole.log(name.trim());","name = ' Sam '\nprint(name.strip())"],
 ['Conditions',"if (slots > 0) {\n  console.log('Open');\n}","if slots > 0:\n    print('Open')"],
 ['Functions','function left(n) {\n  return 10 - n;\n}','def left(n):\n    return 10 - n'],
 ['Lists','const times = [9, 10];\ntimes.push(11);','times = [9, 10]\ntimes.append(11)'],
 ['Records',"const row = {id: 3};\nconsole.log(row.id);","row = {'id': 3}\nprint(row['id'])"],
 ['Loops','for (const row of rows) {\n  console.log(row);\n}','for row in rows:\n    print(row)'],
 ['Filtering','const open = counts.filter(\n  n => n > 0\n);','open_slots = [\n    n for n in counts if n > 0\n]'],
 ['Errors',"try {\n  JSON.parse('oops');\n} catch (e) {\n  console.log('Bad data');\n}","try:\n    int('oops')\nexcept ValueError:\n    print('Bad data')"],
 ['Sorting','const sizes = [4, 12, 2];\nsizes.sort((a,b) => a-b);','sizes = [4, 12, 2]\nsizes.sort()']
];
function sideBySide(i){
 const [name,js,py]=translations[i];
 return `<section class="languagePair"><h2>${name} side by side</h2><div class="two stackPair"><div class="panel"><h3>JavaScript</h3><pre>${esc(js)}</pre></div><div class="panel"><h3>Python</h3><pre>${esc(py)}</pre></div></div></section>`
}


// Each project is marked against a small, reproducible example.
// Every test contains a prompt, its reference output and a coaching note.
const projectRubrics = [
 {
  fixture:'Start with 10 open slots. Try 12 bookings in a row with no cancellations. Use your own dashboard and enter what it shows.',
  tests:[
   ['Open slots after booking 9', '1', 'Subtract successful bookings from capacity. Start counting at 10, before the first click.'],
   ['Open slots after attempt 12', '0', 'Check available capacity before subtracting. A rejected request leaves the counter unchanged.'],
   ['Successful bookings in total', '10', 'Disable the button when the last slot fills. A repeated click should have no effect.']
  ],
  question:'A volunteer uses a keyboard and a screen reader. How will they know the last spot filled?',
  choices:['Change the meter to red.','Announce “Full” in a live text region and disable booking.','Show a tooltip on hover.'],
  key:1, why:'Text in a live region can announce the change without a mouse or color cue. Test it with the actual assistive tool.',
  checks:['I included a recording or test log for the last slot and an extra attempt.','I tested keyboard access and described the reduced-motion behavior.'],
  publish:'Publish the HTML page with fictional bookings. Try the final slot in a fresh browser window.'
 },
 {
  fixture:'Use the starter data. Job 1 is ready and job 2 is open. Request /jobs, filter for open jobs, then test a route that does not exist.',
  tests:[
   ['Number of jobs before filtering','2','Count each job once. If the list doubles after refresh, clear the old rows first.'],
   ['ID of the open job','2','Compare each row’s status with “open”. Return the ID field from the matching row.'],
   ['HTTP status for a missing route in this FastAPI app','404','Inspect the status in the Network panel. A missing route and an offline server give different results.']
  ],
  question:'Your page receives a 503 response. How do you keep the queue trustworthy?',
  choices:['Replace all rows with “No repairs needed”.','Keep retrying continuously.','Check response.ok, show an error and offer a retry.'],
  key:2, why:'A failed request gives no evidence that the queue is empty. Check the status before reading rows and show a clear retry action.',
  checks:['I included a sample request, response and a screenshot or recording of the filter.','I recorded the failure and the result of a successful retry.'],
  publish:'Publish your page and its API together with fictional jobs. Verify the filter and retry controls on the hosted copy.'
 },
 {
  fixture:'Use the five starter rows. IDs are 1, 1, 2, 3 and 4. East has hours 2, 2 and 4. West has one missing value and 5. Keep one row per ID and skip unknown durations.',
  tests:[
   ['Usable rows across both shops','3','Remove the repeated ID once, then exclude the row with missing hours. Track the two exclusions separately.'],
   ['East mean in hours','3','East has two distinct jobs. Average 2 and 4 after dropping duplicates.'],
   ['West mean in hours','5','An unknown duration is different from zero. West has one usable job.']
  ],
  question:'The next file has the same job ID twice with different hours and no timestamps. How should your pipeline handle it?',
  choices:['Flag the conflict and confirm the source of truth with the shop.','Choose the largest value automatically.','Average the two values and hide the duplicate.'],
  key:0, why:'Without a reliable update order, either row could be stale. Separate the conflict and ask the shop which record wins.',
  checks:['I listed the input, missing values and duplicate count separately.','I included a repeatable command and checked the result by hand.'],
  publish:'Build a small interactive report from the fictional rows. Host the report and check that switching shops updates the numbers.'
 },
 {
  fixture:'Use approved records A for pickup and B for returns. Your program should cite one clear match, ask for clarification on multiple matches and hand off unknown topics. For each request enter a source ID, “clarify” or “handoff”.',
  tests:[
   ['“What do I need for a return?”','B','Only the return record mentions bringing the original receipt. Cite that record’s ID.'],
   ['“Is this for pickup or return?”','clarify','Two approved topics match. Ask which task the customer wants to complete before giving instructions.'],
   ['“Can you fix my laptop?”','handoff','Neither record covers repairs. Send this question to a person instead of inventing a policy.']
  ],
  question:'You found nine correct answers in ten questions, but one response cited an unrelated policy. What should you report?',
  choices:['A 100% success rate because every answer sounded plausible.','Answer accuracy and citation accuracy separately, with the failed example.','Only the nine successful examples.'],
  key:1, why:'An answer can read well while citing the wrong rule. Report both checks and add a test for the failure.',
  checks:['I included ten test questions, their expected sources and my observed results.','I recorded a failure, a change and what happened after the change.'],
  publish:'Add an input and an answer panel to your assistant. Host the demo with fictional policies and test the human handoff.'
 },
 {
  fixture:'Rehearse a release locally with the supplied Docker command. The display breaks at 14:03:20. A passing check confirms recovery at 14:05:00. Use that example for the timing question.',
  tests:[
   ['Port you open on your computer','8080','The port before the final colon in 127.0.0.1:8080:8000 is the host port.'],
   ['Port where the app listens inside the container','8000','The last number in the port mapping should match the port in your Dockerfile.'],
   ['Recovery time in seconds','100','Count 40 seconds to the next minute and 60 more until the passing check.']
  ],
  question:'The new image gives HTTP 200 but shows the wrong status label. What would you do?',
  choices:['Keep it because the server responded.','Restart v2 until the label changes.','Restore the known-good image, then check both status and content.'],
  key:2, why:'A reachable service can still show incorrect data. Confirm that the old release restores the label a user actually sees.',
  checks:['I included the check and exact commands for restoring the earlier version.','I measured my own recovery time and labeled the exercise as local.']
 },
 {
  fixture:'Replay these orders. A1 is active and 22 minutes late. B2 is delivered and 34 minutes late. C3 is active and 15 minutes late. D4 is active with no delay value. F6 is active and 31 minutes late. Call active orders at least 15 minutes late, longest delay first.',
  tests:[
   ['First ID in the call queue','F6','Skip deliveries that are complete before sorting the remaining delays from largest to smallest.'],
   ['How many orders need calls?','3','Include the order at exactly 15 minutes. Exclude delivered orders and separate missing delays.'],
   ['ID sent to manual review','D4','An unknown delay belongs in review. Treating it as zero could hide a late order.']
  ],
  question:'At 10:00 your latest snapshot still says 09:00. What is your pilot decision?',
  choices:['Pause the queue, tell the lead and check the orders manually.','Quietly keep calling the old queue.','Ask AI to estimate the missing orders.'],
  key:0, why:'An old snapshot can miss new delays. Use the backup process until the lead confirms a current, complete export.',
  checks:['I included a demo, an architecture sketch and test results for the queue.','I labeled simulated outcomes and explained when to switch off the AI summary.'],
  publish:'Host a demo with sample orders. Try the manual-review case and the stale-data warning on your published page.'
 }
];

function projectRecord(i){
 const value=state.career.projects[i];
 return value && typeof value==='object' && !Array.isArray(value)?value:{};
}
function projectChange(i,changes){
 state.career.projects[i]={...projectRecord(i),...changes};
 save();
}

// A demo is confirmed by its learner. Never fetch links or store access tokens.
function projectDemoUrl(input){
 if(typeof input!=='string'||input.length>500||!/^https:\/\/[^\s\\]+$/i.test(input)||/[?#]/.test(input))return '';
 try{
  const url=new URL(input),host=url.hostname;
  if(url.protocol!=='https:'||url.username||url.password||url.port||url.hash)return '';
  if(!/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(host)||host.includes('..')||/\.(local|localhost|test|invalid|internal|example)$/i.test(host))return '';
  return url.href;
 }catch{return ''}
}
function projectDemoKey(input){
 return projectDemoUrl(input).replace(/\/+$/,'');
}
function projectLiveUrl(i){
 const r=projectRecord(i);
 return projectRubrics[i].publish && r.deployed===true?projectDemoUrl(r.url):'';
}
function projectLiveCount(){
 return new Set(projectBriefs.map((p,i)=>projectDemoKey(projectLiveUrl(i))).filter(Boolean)).size;
}

function projectTracker(){
 const passed=projectBriefs.filter((p,i)=>Number.isInteger(projectRecord(i).best)&&projectRecord(i).best>=80).length;
 const live=projectLiveCount();
 return `<section class="panel projectTracker">
  <div><h2>Portfolio goals</h2><p>Choose five builds. Aim for 80 or more on each, then publish three working demos.</p></div>
  <div><div class="between"><span>Passing projects</span><b>${passed>5?passed+' passed':passed+' / 5'}</b></div>${bar(passed*20)}<small>Latest submission</small></div>
  <div><div class="between"><span>Published apps</span><b>${live>3?live+' live':live+' / 3'}</b></div>${bar(live*100/3)}<small>Confirmed by you</small></div>
 </section>`;
}
function projectCards(){
 return section('Guided projects')+`<div class="grid">${projectBriefs.map((p,i)=>{
  const r=projectRecord(i),scored=Number.isInteger(r.best);
  const status=scored?`${r.best}/100 · ${r.revised?'Draft changed':r.best>=80?'Passed':'Revise'}`:state.projects['brief'+i]?'Case saved':state.notes['brief'+i]?'In progress':'Open project';
  return `<a class="card panel projectCard" href="#project/${i}">
   <div class="between"><span class="boxIcon">${icon(p.icon,24)}</span><small>Course ${pad(p.course)}</small></div>
   <h3>${p.name}</h3><p>${p.goal}</p>
   <div class="between"><b class="${r.best>=80?'projectGood':''}">${status}</b>
   ${projectLiveUrl(i)?`<small class="projectGood">${icon('globe',16)} Live</small>`:''}</div></a>`;
 }).join('')}</div>`;
}
function projectPage(raw){
 const i=Number(raw),project=projectBriefs[i];
 if(!Number.isInteger(i)||!project)return portfolioPage();
 return `<div class="between"><a href="#portfolio" class="back">${icon('briefcase-business',17)}Portfolio</a><a href="#career" class="back">Career Lab</a></div>`+
  head('Project · Course '+pad(project.course),project.name,project.goal)+
  `<div class="study projectStudio"><div id="projectSteps">${projectSteps(i,0)}</div>
  <div id="projectWork" tabindex="-1">${projectAssignment(i)}</div></div>`;
}
function projectSteps(i,step){
 const r=projectRecord(i),graded=Number.isInteger(r.best);
 const labels=['Assignment','Evidence',graded?'Score · '+r.best+'/100':'Scorecard'];
 if(projectRubrics[i].publish)labels.push(projectLiveUrl(i)?'Live demo':'Publish');
 return labels.map((label,j)=>`<button class="secondary" ${j===step?'aria-current="step"':''} ${j===2&&!graded?'disabled':''} onclick="projectOpen(${i},${j})">${label}</button>`).join('');
}
function projectOpen(i,step){
 $('#projectSteps').innerHTML=projectSteps(i,step);
 const work=$('#projectWork');
 work.innerHTML=[projectAssignment,projectEvidence,projectScorecard,projectPublish][step](i);
 work.focus({preventScroll:true});
 $('#projectSteps').scrollIntoView?.({block:'start'});
}
function projectAssignment(i){
 const project=projectBriefs[i];
 return `<section class="panel"><h2>Your assignment</h2><ol class="teaching">${project.plan.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>
 <p>${esc(project.note)}</p>
 <details><summary>Read the starter file</summary><pre class="codeSample">${esc(project.source)}</pre></details>
 <div class="row actions"><button class="primary" onclick="downloadText(projectBriefs[${i}].file,projectBriefs[${i}].source)">${icon('download',16)}Get starter file</button><a href="#course/${project.course}" class="secondary">Study the course</a></div></section>
 <section class="panel"><h2>What to submit</h2><p>${esc(project.evidence)}</p>
 <p>Enter a short case study and compare your results against a sample. Your three test results are worth 75 points. An engineering decision adds 15 and your evidence checklist adds 10. Aim for 80 out of 100.</p>
 <button class="primary" onclick="projectOpen(${i},1)">${state.projects['brief'+i]?'Review your evidence':'Add evidence'}</button></section>`;
}

function projectEvidence(i){
 const key='brief'+i,p=projectBriefs[i],r=projectRecord(i),rubric=projectRubrics[i];
 const text=state.notes[key]??state.projects[key]?.text??'';
 return `<form onsubmit="event.preventDefault();projectSubmit(${i})">
  <section class="panel">
   <h2>Write your case study</h2>
   <p>${p.evidence}</p>
   <label for="caseDraft">Who needed this? What did you change? How did you test the result?</label>
   <textarea id="caseDraft" rows="7" required maxlength="16000" placeholder="Explain your work in your own words. Include a result and one limitation." oninput="state.notes['${key}']=this.value;projectChange(${i},{revised:true})">${esc(text)}</textarea>
   <small>Write at least 18 words to submit for grading. Keep passwords and private customer details out of your work.</small>
   <button class="secondary" type="button" onclick="saveBrief(${i})">Save to portfolio</button>
  </section>
  <section class="panel"><div class="between"><h2>Check the results</h2><b>75 points</b></div>
   <p>${rubric.fixture}</p>
   <div class="projectResults">${rubric.tests.map(([label,expected],j)=>`<label>${label}
    <input required maxlength="50" autocomplete="off" placeholder="${isNaN(Number(expected))?'Your result':'Number'}" value="${esc(r['v'+j])}" oninput="projectChange(${i},{v${j}:this.value,revised:true})"></label>`).join('')}</div>
   <small>Each entry is compared with a reference result for 25 points. OpenFDE does not run your app.</small>
  </section>
  <section class="panel">
   <div class="between"><h2>Make a decision</h2><b>15 points</b></div>
   <fieldset><legend>${rubric.question}</legend>
    ${rubric.choices.map((choice,j)=>`<label class="projectPick"><input type="radio" required name="projectDecision" ${r.choice===j?'checked':''} onchange="projectChange(${i},{choice:${j},revised:true})">${choice}</label>`).join('')}
   </fieldset>
  </section>
  <section class="panel"><div class="between"><h2>Review your evidence</h2><b>10 points</b></div>
   <p>Give yourself 5 points for each item you can show in your case study.</p>
   ${rubric.checks.map((label,j)=>`<label class="projectPick"><input type="checkbox" ${r['proof'+j]===true?'checked':''} onchange="projectChange(${i},{proof${j}:this.checked,revised:true})">${label}</label>`).join('')}
   <small>Submitting saves the case study and replaces your previous score. You can revise and submit again.</small>
   <button type="submit" class="primary">${icon('clipboard-check',18)}Grade project</button>
  </section></form>`;
}

function saveBrief(i){
 const key='brief'+i,text=$('#caseDraft').value.trim();
 if(!text){notify('Write your case study before saving.');$('#caseDraft').focus();return false}
 state.projects[key]={title:state.projects[key]?.title||projectBriefs[i].name,text};
 delete state.notes[key];
 save();notify('Case study saved to your portfolio.');
 return true;
}
function projectGrade(i,answers){
 const rubric=projectRubrics[i];
 const tests=rubric.tests.map(([,expected],j)=>{
  const actual=String(answers['v'+j]??'').trim();
  if(/^\d+$/.test(expected))return /^\d+(?:\.\d+)?$/.test(actual)&&Number(actual)===Number(expected);
  return actual.toLowerCase()===expected.toLowerCase();
 });
 const decision=answers.choice===rubric.key;
 const proofs=rubric.checks.map((label,j)=>answers['proof'+j]===true);
 const score=tests.filter(Boolean).length*25+(decision?15:0)+proofs.filter(Boolean).length*5;
 return {score,tests,decision,proofs};
}
function projectSubmit(i){
 const r=projectRecord(i),draft=$('#caseDraft');
 if(draft.value.trim().split(/\s+/).length<18){
  notify('Add more detail to your case study. Use at least 18 words to submit.');draft.focus();return
 }
 if(!saveBrief(i))return;
 const marked={v0:r.v0,v1:r.v1,v2:r.v2,choice:r.choice,proof0:r.proof0,proof1:r.proof1};
 const best=projectGrade(i,marked).score;
 projectChange(i,{marked,best,revised:false,submitted:day()});
 projectOpen(i,2);
}
function projectScorecard(i){
 const r=projectRecord(i),rubric=projectRubrics[i],marked=r.marked||{};
 const {score,tests,decision,proofs}=projectGrade(i,marked);
 const passed=score>=80;
 const item=(good,title,points,note)=>`<div class="projectFeedback">
  <span class="${good?'projectGood':'projectImprove'}">${icon(good?'circle-check':'circle-alert',21)}</span>
  <div><strong>${esc(title)}</strong><p>${esc(note)}</p></div><b>${good?points:0}/${points}</b>
 </div>`;
 return `<section class="panel">
  <div class="projectSummary">
   <div class="projectDial" style="--project-score:${score}%"><span>${score}<small>of 100</small></span></div>
   <div><small>Latest submission · ${esc(r.submitted)}</small><h2>${passed?'Project passed':'Revise and try again'}</h2>
   <p>${passed?'Your reported results matched all three checks. Keep your demo and evidence ready for an interview.':'Aim for 80. Use the notes below to fix your work, retest and submit again.'}</p></div>
  </div>
  ${r.revised?'<small>You edited this project after grading. Submit your changes for a new score.</small>':''}
  <div class="row actions">
   <button class="primary" onclick="projectOpen(${i},1)">Revise evidence</button>
   ${rubric.publish?`<button class="secondary" onclick="projectOpen(${i},3)">Record a live demo</button>`:''}
   <a class="textlink" href="#portfolio">Portfolio</a>
  </div>
 </section>
 <section class="panel"><h2>Checked answers</h2><small>OpenFDE compared the results and decision you entered against the project example.</small>
 ${rubric.tests.map(([prompt,expected,hint],j)=>item(tests[j],prompt,25,`You entered “${marked['v'+j]}”. Reference result is ${expected}. ${hint}`)).join('')}
 ${item(decision,'Engineering decision',15,`Your choice was “${rubric.choices[marked.choice]||'No answer'}”. ${rubric.why}`)}
 </section>
 <section class="panel"><h2>Your self-review</h2>
 ${rubric.checks.map((label,j)=>item(proofs[j],label,5,proofs[j]?'You confirmed this evidence. Keep a copy for your demo.':'Add this evidence and check the box when it’s ready.')).join('')}
 <a href="#career" class="textlink">Review your career goals</a></section>`;
}

function projectPublish(i){
 const r=projectRecord(i),url=projectLiveUrl(i);
 return `<section class="panel"><div class="between"><h2>Record a published app</h2><b>${projectLiveCount()} recorded · Goal 3</b></div>
 <p>${projectRubrics[i].publish}</p>
 <p>Deploy your project with your chosen host. OpenFDE records your confirmation and checks the link format. You are responsible for testing the live app.</p>
 ${url?`<div class="notice"><strong>Confirmed by you on ${esc(r.published)}</strong>
  <p><a class="textlink" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(url)} ${icon('external-link',16)}</a></p>
  <button class="secondary" onclick="projectRemoveLive(${i})">Remove demo</button></div>`:''}
 <form onsubmit="event.preventDefault();projectRecordLive(${i})">
  <label for="projectUrl">Public HTTPS link</label>
  <input id="projectUrl" type="url" required placeholder="https://your-app.example.com" maxlength="500" value="${esc(url)}" oninput="$('#projectConfirmed').checked=false">
  <small>Use the direct address without query strings, fragments, ports or credentials.</small>
  <label class="projectPick"><input type="checkbox" required id="projectConfirmed">I opened the published app in a private window and completed its main task using sample data.</label>
  <div id="projectUrlError" role="alert"></div>
  <button type="submit" class="primary">${icon('cloud-check',18)}${url?'Update demo':'Record live demo'}</button>
 </form></section>`;
}
function projectRecordLive(i){
 const url=projectDemoUrl($('#projectUrl').value.trim()),warning=$('#projectUrlError');
 if(!url){warning.textContent='Enter a public HTTPS address without credentials, a port, a query or a fragment.';return}
 const duplicate=projectBriefs.findIndex((p,j)=>j!==i&&projectDemoKey(projectLiveUrl(j))===projectDemoKey(url));
 if(duplicate>=0){warning.textContent='That demo already counts toward '+projectBriefs[duplicate].name+'. Use a different app.';return}
 if(!$('#projectConfirmed').checked||!projectRubrics[i].publish)return;
 projectChange(i,{deployed:true,url,published:day()});projectOpen(i,3);
 notify('Published app recorded.');
}
function projectRemoveLive(i){
 projectChange(i,{deployed:false,url:'',published:''});projectOpen(i,3);
 notify('Demo removed from the tracker.');
}
function projectExportNotes(key){
 const found=/^brief([0-5])$/.exec(key);
 if(!found)return '';
 const i=Number(found[1]),r=projectRecord(i),url=projectLiveUrl(i);
 const lines=[];
 if(Number.isInteger(r.best)&&r.marked){
  const grade=projectGrade(i,r.marked);
  lines.push(`Practice score on ${r.submitted} · ${grade.score}/100 (reported results, decision and self-review)`);
  projectRubrics[i].tests.forEach(([label],j)=>lines.push(`- ${label} — ${r.marked['v'+j]} (${grade.tests[j]?'matched':'review'})`));
  if(r.revised)lines.push('The case study has changed since grading.');
 }
 if(url)lines.push('Live demo confirmed by learner · '+url);
 return lines.length?'\n\n'+lines.join('\n'):'';
}
