function downloadText(name,text,type='text/plain'){
 const url=URL.createObjectURL(new Blob([text],{type})),a=document.createElement('a');
 a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)
}
function settingsPage(){
 return head('Your account','Settings')+`<div class="two">
 <section class="panel"><h2>Profile</h2><div class="stack"><div class="row"><img class="portrait" src="/assets/avatar.webp" alt=""><div><b>${esc(state.name||levels[level()-1])}</b><small>Level ${level()} · ${xp()} XP</small></div></div>
 <label>Display name<input id="alias" maxlength="26" placeholder="Choose your name" value="${esc(state.name)}"></label><label>Weekly goal<select id="goal">${[1,3,5,7].map(n=>`<option value="${n}" ${n===state.goal?'selected':''}>${n} active ${n===1?'day':'days'}</option>`).join('')}</select></label>
 <button class="primary" onclick="saveProfile()">Save profile</button></div></section>
 <section class="panel"><h2>Progress sync</h2><div class="stack"><p>${user.signedIn?(disconnected?'Saving paused. Back up your work before leaving this page.':'You are signed in. Your lessons, answers, notes and projects sync with this account.'):'Guest work stays in this browser. Sign up to copy it to a new profile, or sign in to open your existing progress.'}</p>
 ${accountButton()}<button class="secondary" onclick="downloadText('OpenFDE-progress.json',JSON.stringify(state,null,2),'application/json')">${icon('download',17)}Export progress</button>
 <input id="backup" type="file" accept=".json" hidden onchange="importProgress(this)"><button class="secondary" onclick="$('#backup').click()">${icon('upload',17)}Import progress</button></div></section>
 <section class="panel"><h2>Appearance</h2><div class="stack"><label class="row"><input type="checkbox" ${state.light?'checked':''} onchange="state.light=this.checked;save();shell()">Light mode</label>
 <label class="row"><input type="checkbox" ${state.reduced?'checked':''} onchange="state.reduced=this.checked;save();shell()">Reduce motion</label></div></section>
 <section class="panel"><h2>Open source</h2><div class="stack"><p>Free to study and adapt. Download the lessons, illustrations, simulators and portal source.</p><a class="secondary" download href="/api/classroom?part=source">${icon('download',17)}Download OpenFDE source</a></div></section></div>`
}
function saveProfile(){
 state.name=$('#alias').value.trim().slice(0,26);state.goal=+$('#goal').value;save();render();notify('Profile saved')
}
async function importProgress(el){
 const file=el.files[0];if(!file)return;
 try{
 if(file.size>2000000)throw Error('This file is too large.');
 const data=JSON.parse(await file.text());
 if(!confirm('Replace your current progress with this backup?'))return;
 restore(data);save();go('dashboard');notify('Progress imported')
 }catch(error){notify(error.message)}
}
function progressPage(){
 const done=book.filter(isDone),active=Array.from({length:7},(_,i)=>day(i-6)),days=active.filter(d=>state.visits[d]).length;
 const finishedCourses=courseIDs.filter(n=>count(n)===lessons[n].length).length;
 const review=book.filter(id=>state.quiz[id]>0),career=careerMetrics();
 return head('Learning activity','My progress','Keep track of your lessons, practice days and skills to revisit.')+
 `${pathProgress()}<div class="grid">${[['book-open','Courses complete',finishedCourses+' / '+courseIDs.length],['clock-3','Lesson time covered',time(done.reduce((t,id)=>t+lessonById(id).minutes,0))],['rocket','Missions complete',Object.values(state.mission).filter(m=>m.done).length+' / 8']].map(([ic,title,num])=>`<div class="panel"><div class="row"><span class="boxIcon">${icon(ic,23)}</span><small>${title}</small></div><h2 class="metric">${num}</h2></div>`).join('')}</div>
 <div class="two section"><section class="panel"><div class="between"><h3>Last 7 days</h3><a class="textlink" href="#settings">Edit goal</a></div><div class="week">${active.map(d=>`<div><span class="${state.visits[d]?'dayOn':''}">${state.visits[d]?icon('check'):d.slice(-2)}</span><small>${new Date(d+'T12:00:00').toLocaleDateString('en',{weekday:'short'})}</small></div>`).join('')}</div><p>${days} of ${state.goal} active days · ${streak()} day streak</p></section>
 <section class="panel"><h3>Skill review</h3><div class="stack"><p>${review.length?review.length+' missed questions to revisit.':'Practice with a flashcard from any lesson. Missed quiz questions will appear here.'}</p><button class="secondary" onclick="flashCard(0)">${icon('layers')}Practice flashcards</button></div></section></div>
 <a class="panel result resume" href="#career"><span class="boxIcon">${icon('crosshair',23)}</span><div><h3>Career Lab · ${career.total}/100</h3><small>${career.passed} of 8 practice targets met · Open your readiness report</small></div></a>
 ${section('Course progress','badges','Achievements')}<div class="stack">${courseIDs.map(n=>`<a href="#course/${n}" class="card result progressline"><span class="roadnum">${pad(n)}</span><b>${courseNames[n]}</b>${bar(count(n)*10)}<small>${count(n)} / 10</small></a>`).join('')}</div>`
}
function flashCard(index){
 const missed=book.filter(id=>state.quiz[id]>0),list=missed.length?missed:book,id=list[index%list.length],l=lessonById(id);
 dialog('Flashcards',`<div class="stack"><small>${index%list.length+1} / ${list.length} · ${courseNames[id.split('-')[0]]}</small><h3>${esc(l.question)}</h3><details><summary>Show answer</summary><strong>${esc(l.choices[l.answer])}</strong><p>${esc(l.why)}</p></details><div class="row actions"><button class="secondary" onclick="go('lesson/${id}')">Open lesson</button><button class="primary" onclick="flashCard(${index+1})">Next card</button></div>${missed.length?`<button class="textlink" onclick="delete state.quiz['${id}'];save();render();flashCard(0)">I know this now</button>`:''}</div>`)
}
function badgesPage(){
 const readiness=careerMetrics();
 const badges=[
 ['sparkles','First step','Finish a lesson.',book.some(isDone)],['flame','On a roll','Study three days in a row.',Object.keys(state.visits).some(d=>[1,2].every(i=>state.visits[new Date(new Date(d+'T12:00Z')-86400000*i).toISOString().slice(0,10)]))],
 ['zap','Quick thinker','Finish a daily challenge.',Object.keys(state.practice).length>0],
 ['rocket','First deployment','Complete a customer mission.',Object.values(state.mission).some(m=>m.done)],
 ['code-xml','Bilingual','Finish JavaScript and Python.',count(2)+count(3)===20],
 ['users-round','Trusted advisor','Complete all eight missions.',Object.values(state.mission).filter(m=>m.done).length===8],
 ['terminal','Test pilot','Pass all nine coding challenges.',readiness.areas[1].met],
 ['messages-square','Customer partner','Reach 80 in every customer simulation.',readiness.areas[2].met],
 ['folder-kanban','Project showcase','Pass five graded projects.',readiness.areas[3].met],
 ['globe','Live demos','Confirm three different published apps.',readiness.areas[4].met],
 ['users-round','Interview practice','Score at least 80 on all three rounds.',readiness.areas[5].met],
 ['clipboard-check','Pilot complete','Pass the final practicum.',readiness.areas[6].met],
 ['crosshair','Career Lab graduate','Meet all eight practice targets.',readiness.passed===8],
 ...courseIDs.map(n=>[['layers','book-open','code-xml','terminal','monitor','network','database','brain-circuit','bot','search','cloud','boxes','trophy'][n-1],courseNames[n],'Finish course '+pad(n)+'.',count(n)===10])];
 return head('Level '+level()+' · '+xp()+' XP','Achievements',badges.filter(b=>b[3]).length+' of '+badges.length+' badges earned. Every lesson earns 50 XP.')+`<a href="#certificate" class="card result"><span class="boxIcon">${icon('award',25)}</span><div>Certificate of completion<small>${book.every(isDone)?'Ready to print or save':'Complete all 130 lessons to unlock'}</small></div>${icon(book.every(isDone)?'check':'lock')}</a><div class="grid section">${badges.map(([ic,n,goal,won])=>`<div class="panel badge ${won?'earned':''}"><span class="boxIcon">${icon(ic,29)}</span><h3>${n}</h3><small>${goal}</small><div class="eyebrow">${won?'Earned':'Locked'}</div></div>`).join('')}</div>`
}
function certificatePage(){
 if(!book.every(isDone))return head('Certificate of completion','Keep learning','Complete all 130 lessons to earn your OpenFDE certificate. You have finished '+Object.keys(state.done).length+'.')+`<a href="#lesson/${current()}" class="primary">Continue learning</a>`;
 return `<article class="panel certificate"><img width="56" src="/favicon.svg" alt=""><h2>OpenFDE</h2><div class="eyebrow">Certificate of completion</div><h1>${esc(state.name||'Explorer')}</h1><p>has completed 130 lessons across 13 courses in</p><h2>Forward Deployed Engineering</h2><p>${Object.values(state.done).sort().at(-1)} · OpenFDE Academy</p><small>Self-paced course completion record</small></article><div class="row actions noPrint"><a class="secondary" href="#settings">Edit name</a><button class="primary" onclick="window.print()">Print or save PDF</button></div>`;
}
function savedPage(){
 const c=courseIDs.filter(n=>state.saved.includes('c'+n)),ls=book.filter(id=>state.saved.includes(id)),ns=book.filter(id=>state.notes[id]);
 return head('Study collection','Bookmarks','Save a course or lesson with its bookmark icon. Your lesson notes also appear here.')+
 (c.length?section('Courses')+`<div class="grid">${c.map(card).join('')}</div>`:'')+(ls.length?section('Lessons')+`<div class="stack">${ls.map(lessonRow).join('')}</div>`:'')+(ns.length?section('My notes')+`<div class="stack">${ns.map(id=>`<button class="panel note" onclick="lessonNotes('${id}')"><h3>${esc(lessonById(id).title)}</h3><p>${esc(state.notes[id])}</p></button>`).join('')}</div>`:'')+
 (!c.length&&!ls.length&&!ns.length?'<a class="primary" href="#courses">Browse courses</a>':'')
}
function portfolioPage(){
 const projects=Object.values(state.projects).filter(p=>p&&typeof p.title==='string'&&typeof p.text==='string');
 const hasWork=book.some(id=>state.drafts[id]);
 return '<a class="back" href="#career">'+icon('crosshair',16)+'Career Lab</a>'+head('My work','Portfolio','Build, test and present your work. Save a case study at any stage or send it through the project rubric.')+projectTracker()+
 `<div class="row actions"><button class="primary" onclick="editProject(-1)">${icon('plus')}Add a project</button><button class="secondary" onclick="exportProjects()" ${!hasWork&&!projects.length?'disabled':''}>${icon('download',17)}Export work</button></div>
 ${projectCards()}
 ${projects.length?section('Projects')+`<div class="two">${projects.map((p,i)=>`<div class="panel"><h3>${esc(p.title)}</h3><p class="excerpt">${esc(p.text)}</p><button class="textlink" onclick="editProject(${i})">View and edit</button></div>`).join('')}</div>`:''}
 ${section('Career practice','interviews','Mock interviews')}<div class="two"><a class="panel result" href="#course/13"><span class="boxIcon">${icon('briefcase-business')}</span><div>FreshLoop capstone<small>Build your final case study</small></div>${icon('chevron-right')}</a><button class="panel result" onclick="mockInterview(0)"><span class="boxIcon">${icon('messages-square')}</span><div>Interview practice<small>Rehearse a technical interview</small></div>${icon('chevron-right')}</button></div>
 ${hasWork?section('Lesson drafts')+`<div class="stack">${book.filter(id=>state.drafts[id]).map(lessonRow).join('')}</div>`:''}`
}
function mockInterview(n){
 const pairs=[['Tell me about a vague request you turned into a working tool.','Explain who needed it, what you observed, the smallest change you tested and one result. Use your Cedar Pantry case.'],['Your customer wants AI for every request. What do you ask first?','Ask which decisions need judgment. Compare a simple rule with AI on a small labeled set. Include cost, mistakes and handoffs.'],['The order API slows down after a release. What do you do?','Check customer impact, compare errors and response times, roll back if needed and give a time for your next update.'],['Explain a design trade-off to a nontechnical customer.','Give two options, the risk of each and the choice you would recommend. Describe the test that might change your mind.'],['What belongs in your project repository and résumé?','Give the project a setup guide, sample data, a small test and a demo. Write one résumé bullet with your contribution and a measured outcome. Label simulated results clearly.']];
 dialog('Interview practice',`<div class="stack"><small>Prompt ${n+1} of ${pairs.length}</small><h3>${pairs[n][0]}</h3><textarea aria-label="Your answer" placeholder="Practice your response…" oninput="state.notes.interview${n}=this.value;save()">${esc(state.notes['interview'+n])}</textarea><details><summary>What to cover</summary><p>${pairs[n][1]}</p></details><button class="primary" onclick="${n===4?'closePop()':'mockInterview('+(n+1)+')'}">${n===4?'Finish':'Next prompt'}</button></div>`)
}
function editProject(i){
 const project=Object.values(state.projects)[i]||{};
 dialog(i<0?'Add a project':'Case study',`<div class="stack"><input id="projectName" aria-label="Project title" maxlength="80" placeholder="Project title" value="${esc(project.title)}"><textarea id="caseText" aria-label="Case study" rows="9" maxlength="16000" placeholder="Who was the customer? What did you build? What changed? Add demo and repository links.">${esc(project.text)}</textarea><button class="primary" onclick="storeProject(${i})">Save project</button>${i>=0?`<button class="secondary" onclick="removePortfolioProject(${i})">Delete project</button>`:''}</div>`)
}
function storeProject(i){
 const title=$('#projectName').value.trim(),text=$('#caseText').value.trim();
 if(!title||!text){(title?$('#caseText'):$('#projectName')).focus();return}
 const key=Object.keys(state.projects)[i]||'p'+Date.now();
 if(/^brief[0-5]$/.test(key)){
  if(state.notes[key] && state.notes[key]!==text && !confirm('Replace the draft on your project page with this version?'))return;
  delete state.notes[key];projectChange(Number(key.slice(5)),{revised:true});
 }
 state.projects[key]={title,text};save();render()
}
function removePortfolioProject(i){
 const key=Object.keys(state.projects)[i],guided=/^brief[0-5]$/.test(key);
 if(!confirm(guided?'Delete the case study, draft, grade and live demo entry for this project?':'Delete this project?'))return;
 if(guided){delete state.notes[key];delete state.career.projects[Number(key.slice(5))]}
 delete state.projects[key];save();render();
}
function exportProjects(){
 const work=Object.entries(state.projects).map(([key,p])=>'## '+p.title+'\n\n'+p.text+projectExportNotes(key));
 for(const id of book.filter(id=>state.drafts[id]))work.push('### '+lessonById(id).title+'\n\n'+state.drafts[id]);
 downloadText('OpenFDE-portfolio.md','# '+(state.name||'Explorer')+' · OpenFDE portfolio\n\n'+work.join('\n\n'),'text/markdown')
}
function communityPage(){
 return head('Student board','Community','Ask a question, share a tip or describe a project. Posts are visible to other learners. Keep personal information and private code out of your message.')+
 `<div class="panel">${user.signedIn?`<div class="two"><label>Public name<input id="postName" maxlength="26" value="${esc(state.name||'Explorer')}"></label><label>Topic<select id="topic"><option>Question</option><option>Tip</option><option>Project</option></select></label></div><div class="stack"><textarea id="message" maxlength="700" aria-label="Message" placeholder="What did you learn?"></textarea><button class="primary" onclick="sharePost()">Post to community</button></div>`:`<div class="between"><p>Sign in to join the conversation.</p>${accountButton()}</div>`}</div>
 <div class="between section"><h2>Latest posts</h2><button class="iconbtn" aria-label="Refresh posts" onclick="loadPosts()">${icon('refresh-cw')}</button></div><div id="posts" class="stack">Loading posts…</div>`
}
async function loadPosts(){
 const target=$('#posts');try{
 const rows=await api(null,'?section=posts');
 target.innerHTML=rows.map(p=>`<div class="panel"><div class="between"><h3>${esc(p.alias)}</h3><span class="eyebrow">${esc(p.topic)}</span></div><small>${new Date(p.created).toLocaleDateString()}</small><p class="excerpt">${esc(p.message)}</p>${p.mine?`<button class="textlink" onclick="deletePost('${p.id}')">Delete my post</button>`:''}</div>`).join('')||'<div class="panel"><h3>Start the first discussion</h3><p>What would you ask the pantry coordinator before writing any code?</p></div>';
 }catch{target.textContent='The discussion board needs an online connection. You can still practice in the classroom.'}
}
async function sharePost(){
 try{await api({action:'post',alias:$('#postName').value,topic:$('#topic').value,message:$('#message').value});$('#message').value='';loadPosts()}catch(e){notify(e.message)}
}
async function deletePost(id){
 if(!confirm('Delete this post from the public board?'))return;
 try{await api({action:'delete',id});loadPosts()}catch(e){notify(e.message)}
}

