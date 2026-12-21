'use strict';
const courseNames = ['','FDE Fundamentals','JavaScript Essentials','Python for JS Developers','Developer Tools','Frontend Engineering','Backend & APIs','Data Engineering','AI Fundamentals','AI Agents & Automation','AI with Your Data','Cloud & Deployment','System Design & Customers','FDE Capstone'];
const summaries=['','Turn a customer problem into a working solution.','Write functions, handle data and debug your code.','Use what you know about JavaScript to write Python.','Track changes and collaborate with Git and the terminal.','Create interactive interfaces everyone can use.','Connect a browser to a server and handle errors.','Clean, query and move data with Python and SQL.','Work with language models and test their answers.','Give an assistant tools and decide when to ask for help.','Find useful documents and link answers to evidence.','Practice releases, monitor a service and recover safely.','Plan reliable systems and explain trade-offs to a team.','Build a late-order queue for FreshLoop and present your work.'];
const phases=['Foundations','Application development','AI engineering','Professional practice'];
const phase=n=>n<=4?0:n<=7?1:n<=10?2:3;
const courseIDs=Array.from({length:13},(_,i)=>i+1);
const languages={js:'JavaScript',py:'Python',sql:'SQL',text:'Written response'};
const levels=['Explorer','Builder','Developer','Integrator','Data engineer','AI engineer','Cloud engineer','Systems designer','Field engineer','FDE master'];
const levelScores=[0,250,600,1100,1700,2400,3200,4200,5400,6700];
const nav=[
 ['dashboard','layout-dashboard','Dashboard'],['courses','book-open','Courses'],['roadmap','map','Roadmap'],['playground','square-terminal','Playground'],['missions','rocket','Missions'],['labs','flask-conical','Visual labs'],
 ['instructor','sparkles','AI instructor'],['career','crosshair','Career Lab'],
 ['progress','chart-no-axes-combined','My progress'],['badges','trophy','Achievements'],['saved','bookmark','Bookmarks'],['portfolio','briefcase-business','Portfolio'],
 ['community','users-round','Community'],['settings','settings','Settings']
];
const $=selector=>document.querySelector(selector);
const all=selector=>[...document.querySelectorAll(selector)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon=(name,size=19)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes[name]||shapes.circle}</svg>`;
const pad=n=>('0'+n).slice(-2);
const time=mins=>mins>=60?Math.floor(mins/60)+'h '+(mins%60?mins%60+'m':''):mins+' min';
const day=(offset=0)=>{const d=new Date();d.setDate(d.getDate()+offset);return [d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-')};
const isDone=id=>!!state.done[id];
const lessonById=id=>{const [n,i]=id.split('-');return lessons[n]?.[i]};
const total=n=>lessons[n].reduce((a,b)=>a+b.minutes,0);
const count=n=>lessons[n].filter((_,i)=>isDone(n+'-'+i)).length;
const bar=n=>`<div class="bar"><i style="width:${Math.max(0,Math.min(n,100))}%"></i></div>`;
// Keep each kind of fieldwork separate. Accounts created before the Career
// Lab update have no career property and start these activities from scratch.
const newCareer=()=>({customers:{},challenges:{},interviews:{},projects:{},practicum:{},assessment:{}});
const careerLinks=[
 ['Career Lab','Job readiness','career','crosshair'],
 ['AI instructor','Guided lesson help','instructor','sparkles'],
 ['Customer simulations','Career Lab','customers','messages-square'],
 ['Coding challenges','Career Lab','challenges','code-xml'],
 ['Mock interviews','Career Lab','interviews','users-round'],
 ['Graded projects','Portfolio','portfolio','folder-kanban'],
 ['Final practicum','Career Lab','practicum','rocket'],
 ['Job readiness assessment','Career Lab','assessment','clipboard-check']
];
const blank=()=>({format:1,career:newCareer(),done:{},active:'',steps:{},completedSteps:{},drafts:{},notes:{},saved:[],visits:{},mission:{},quiz:{},practice:{},projects:{},name:'',light:false,reduced:false,read:false,goal:3});
let state=blank(),user={},book=[],page='',values=[],query='',cloudTimer,saving=false,dirty=false,disconnected=false,courseFilter='All',toastTimer;
const storeKey='openfde.v1';
const xp=()=>Object.keys(state.done).length*50+Object.values(state.mission).filter(m=>m.done).length*150+Object.keys(state.practice).length*20;
const level=()=>levelScores.filter(s=>s<=xp()).length;
function streak(){let i=state.visits[day()]?0:1,days=0;while(state.visits[day(-i)]&&days<5000){days++;i++}return days}
function track(){state.visits[day()]=(state.visits[day()]||0)+1; save()}
function nextUnfinished(id){
 return book.slice(book.indexOf(id)+1).find(key=>!isDone(key)) || book.find(key=>!isDone(key));
}
function current(){
 if(book.includes(state.active)&&!isDone(state.active))return state.active;
 return nextUnfinished(state.active)||book.at(-1);
}
function lessonStep(id){
 const step=Number(state.steps[id]);
 return step===1||step===2 ? step : 0;
}
function stepsFinished(id){
 if(isDone(id))return 3;
 const saved=state.completedSteps[id];
 return Math.max(lessonStep(id),saved===1||saved===2?saved:0);
}
function learningMeter(label,amount,maximum,unit){
 const percent=Math.round(100*amount/maximum);
 const detail=amount+' of '+maximum+' '+unit;
 return `<div class="learningMeter${amount===maximum?' finishedMeter':''}">
   <div class="meterInfo"><strong>${esc(label)}</strong><small>${detail}</small><b>${percent}%</b></div>
   <div class="meterRail" role="progressbar" aria-label="${esc(label)}" aria-valuemin="0" aria-valuemax="${maximum}" aria-valuenow="${amount}" aria-valuetext="${detail} complete, ${percent}%">
    <span style="width:${100*amount/maximum}%;--previous:${100*Math.max(0,amount-1)/maximum}%"></span>
   </div>
 </div>`;
}
function pathProgress(){
 const completed=book.filter(isDone).length;
 const finished=completed===book.length;
 const id=current();
 const [course,index]=id.split('-');
 const stage=['Learn','Practice','Quick quiz'][lessonStep(id)];
 const caption=finished?'All courses complete':(completed||state.active?'Up next':'Start here')+' · Course '+pad(course)+' · Lesson '+pad(+index+1);
 return `<section class="pathProgress card">
   <div class="meterOverview">
    ${learningMeter('Overall progress',completed,book.length,'lessons')}
    <div class="meterFoot">
     <small>${finished?'All lessons complete':!enrolled()?'Sign in to save your progress.':(book.length-completed===1?'1 lesson':(book.length-completed)+' lessons')+' left'}</small>
     ${page==='progress'?'':`<a class="textlink" href="#progress">My progress ${icon('chevron-right',15)}</a>`}
    </div>
   </div>
   <a class="progressNext" href="#${finished?'certificate':'lesson/'+id}">
    <span class="boxIcon">${icon(finished?'trophy':!enrolled()?'lock':lessonStep(id)?'circle-play':'book-open',21)}</span>
    <span class="grow"><small>${caption}${!finished&&enrolled()?' · '+stage:''}</small>
    <b>${finished?'View your certificate':esc(lessonById(id).title)}</b></span>
    ${icon('chevron-right',18)}
   </a>
 </section>`;
}
function notify(message){
 const t=$('#toast');if(!t)return;
 t.textContent=message;t.classList.add('visible');clearTimeout(toastTimer);
 toastTimer=setTimeout(()=>t.classList.remove('visible'),3500)
}
async function api(body,section=''){
 const response=await fetch('/api/academy'+section,body?{method:'POST',headers:{'content-type':'application/json','x-academy-action':'save'},body:JSON.stringify({...body,account:user.account})}:{cache:'no-store'});
 const info=await response.json();
 if(!response.ok)throw Error(info.error||'Could not connect.');
 return info;
}
function restore(data){
 if(data?.format!==1||!Array.isArray(data.saved))throw Error('Choose an OpenFDE backup.');
 const next=blank();
 for(const k of Object.keys(next)){
   if(k==='completedSteps'){
     // Earlier accounts only saved the open tab. Use that until they advance.
     for(const id of book){
       const value=data.completedSteps?.[id];
       if(value===1||value===2)next.completedSteps[id]=value;
     }
     continue;
   }
   if(k==='career'){
     for(const name of Object.keys(next.career)){
       const value=data.career?.[name];
       if(value&&typeof value==='object'&&!Array.isArray(value))next.career[name]=value;
     }
     continue;
   }
   if(k==='saved'){next.saved=data.saved.filter(id=>book.includes(id)||/^c(1[0-3]|[1-9])$/.test(id));continue}
   if(typeof next[k]==='object'){
     if(!data[k]||Array.isArray(data[k])||typeof data[k]!=='object')throw Error('The backup is missing data.');
     next[k]=data[k]
   }else if(typeof data[k]===typeof next[k])next[k]=data[k]
 }
 next.done=Object.fromEntries(book.filter(id=>typeof next.done[id]==='string'&&next.done[id]).map(id=>[id,next.done[id]]));
 if(!book.includes(next.active))next.active='';next.goal=[1,3,5,7].includes(next.goal)?next.goal:3;
 state=next;
}
function save(){
 if(!enrolled())return;
 dirty=true;clearTimeout(cloudTimer);cloudTimer=setTimeout(syncCloud,500);
}
let pendingSave=null;
async function syncCloud(){
 if(saving)return pendingSave;
 if(!dirty||!user.signedIn||setupRequired)return;
 saving=true;dirty=false;
 pendingSave=api({action:'save',progress:state,revision:user.revision}).then(result=>{user.revision=result.revision;disconnected=false;showSyncStatus()})
 .catch(e=>{dirty=true;disconnected=true;showSyncStatus(e.message)})
 .finally(()=>{saving=false;if(dirty&&!disconnected)return syncCloud()});
 return pendingSave;
}
window.addEventListener('beforeunload',e=>{if(saving||dirty){e.preventDefault();e.returnValue=''}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)syncCloud()});
async function startAcademy(info){
 book=courseIDs.flatMap(n=>lessons[n].map((l,i)=>n+'-'+i));
 try{restore(JSON.parse(localStorage.getItem(storeKey)));pastGuest=state}catch{}
 state=blank();
 $('#academy').innerHTML=`<aside id="sidebar"></aside><button id="shade" aria-label="Close navigation" onclick="drawer(false)"></button><div id="body"><header id="top"></header><div id="syncAlert" role="alert" hidden></div><main id="main"></main></div><dialog id="popup"></dialog><div role="status" id="toast"></div>`;
 let notice='';
 if(info)notice=await openAccount(info);
 const pop=$('#popup');pop.onclick=e=>{if(e.target===pop)pop.close()};
 window.onhashchange=()=>{courseFilter='All';enterPage();window.scrollTo(0,0)};
 document.addEventListener('keydown',e=>{
 if(!document.body.classList.contains('authView')&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();searchBox()}
 if(e.key==='Escape')drawer(false);
 });
 await enterPage();
 if(notice)notify(notice);
}
function drawer(open){document.body.classList.toggle('drawer',open)}
function go(route){
 closePop();drawer(false);
 if(location.hash==='#'+route){enterPage();window.scrollTo(0,0)}else location.hash=route;
}
function markButton(id){
 if(!enrolled()&&id[0]!=='c')return '<a class="iconbtn lessonLock" aria-label="Sign in to open this lesson" href="#lesson/'+id+'">'+icon('lock',17)+'</a>';
 const saved=state.saved.includes(id);
 return `<button class="iconbtn mark ${saved?'marked':''}" aria-label="${saved?'Remove bookmark':'Bookmark'}" aria-pressed="${saved}" onclick="toggleMark('${id}',this)">${icon('bookmark',18)}</button>`;
}
function toggleMark(id,button){
 if(!enrolled()){go('signin/'+(id.startsWith('c')?'course/'+id.slice(1):'lesson/'+id));return}
 const before=state.saved.includes(id);
 state.saved=before?state.saved.filter(k=>k!==id):[...state.saved,id];save();
 if(page==='saved')render();else button.outerHTML=markButton(id);
 notify(before?'Removed from bookmarks':'Saved to bookmarks')
}
function shell(){
 document.body.classList.toggle('light',state.light);
 document.body.classList.toggle('reduce',state.reduced);
 const active=({customers:'career',challenges:'career',interviews:'career',assessment:'career',practicum:'career',schedule:'roadmap',course:'courses',lesson:'courses',mission:'missions',project:'portfolio',lab:'labs',practice:'dashboard',certificate:'badges'})[page]||page;
 const navList=items=>items.map(([route,ic,label])=>`<a href="#${route}" ${active===route?'class="selected" aria-current="page"':''} onclick="drawer(false)">${icon(ic,20)}${label}</a>`).join('');
 document.body.classList.toggle('guestMode',!user.signedIn&&!user.unavailable);
 const lv=level(),next=levelScores[lv],score=xp();
 $('#sidebar').innerHTML=`<a href="#dashboard" class="brand" onclick="drawer(false)"><img src="/favicon.svg" alt="">Open<span>FDE</span></a>
 <nav><div class="group">Learn</div>${navList(nav.slice(0,7))}<div class="group">Personal</div>${navList(nav.slice(7,12))}</nav>
 <div class="sidebottom"><nav>${navList(nav.slice(12))}</nav>
 <a class="rank" href="#progress"><div class="row"><div class="gem">${icon('gem',20)}</div><div><strong>${levels[lv-1]}</strong><small>Level ${lv}</small></div></div>${bar(next?(score-levelScores[lv-1])*100/(next-levelScores[lv-1]):100)}<small>${score.toLocaleString()} ${next?'/ '+next.toLocaleString()+' XP':'XP · Max level'}</small></a></div>`;
 $('#top').innerHTML=`<button class="iconbtn mobile" onclick="drawer(true)" aria-label="Open navigation">${icon('menu',24)}</button><button class="iconbtn collapse" onclick="document.body.classList.toggle('collapsed')" aria-label="Toggle sidebar">${icon('panel-left',21)}</button>
 <button class="search" onclick="searchBox()" aria-label="Search courses and lessons">${icon('search',18)}<span>Search courses, lessons...</span><kbd>⌘ K</kbd></button>
 <div class="topend"><button class="stat" onclick="go('progress')" title="Daily streak">${icon('flame',20)}<b>${streak()}<span> day streak</span></b></button>
 <button class="stat xp" onclick="go('badges')">${icon('zap',19)}<b>${score.toLocaleString()} XP</b></button>
 <i class="divider"></i><button class="iconbtn bell ${!state.read?'unread':''}" aria-label="Notifications" onclick="notifications()">${icon('bell',21)}</button>
 ${headerAccount()}</div>`;
}
function render(){
 closePop();drawer(false);
 const previous=location.hash.slice(1)||'dashboard';
 const [accountAction,...requested]=previous.split('/');
 const isAccount=['signin','signup'].includes(accountAction);
 const authView=setupRequired||(!enrolled()&&isAccount);
 document.body.classList.toggle('authView',authView);
 if(authView){
   if(isAccount&&requested.length)returnRoute=safeRoute(requested.join('/'));
   page=setupRequired?'signup':accountAction;
   $('#main').innerHTML=user.unavailable?statusPanel('Sign-in unavailable','Check your connection to sign in and open the classroom.'):accountScreen(page==='signup');
   document.title=(page==='signup'?'Sign up':'Sign in')+' • OpenFDE';
   return;
 }
 if(!isAccount&&!publicPage(previous)){
   if(!enrolled())return requestAccount(previous);
   if(verifiedRoute!==previous||!window.studyReady)return enterPage();
 }
 returnRoute=safeRoute(previous);
 [page,...values]=(location.hash.slice(1)||'dashboard').split('/');
 const fn={schedule,dashboard,courses,roadmap,course:coursePage};
 if(enrolled()&&window.studyReady)Object.assign(fn,{career:careerPage,instructor:instructorPage,assessment:assessmentPage,customers:customersPage,challenges:challengesPage,interviews:interviewsPage,practicum:practicumPage,lesson:lessonPage,playground:playgroundPage,labs:labList,lab:labPage,missions:missionList,mission:missionPage,progress:progressPage,badges:badgesPage,portfolio:portfolioPage,project:projectPage,saved:savedPage,settings:settingsPage,practice:practicePage,community:communityPage,certificate:certificatePage});
 if(!Object.hasOwn(fn,page))page='dashboard';
 shell();
 try{$('#main').innerHTML=fn[page](...values);afterPage()}
 catch(error){console.error(error);$('#main').innerHTML=`<div class="panel">This page could not be opened. <a href="#dashboard">Return to dashboard</a></div>`}
 document.title=($('#main h1')?.textContent||'Academy')+' • OpenFDE';
}
function afterPage(){
 if(page==='instructor')instructorInit();
 if(page==='community')loadPosts();
 if(page==='lab')setupLab();
 if($('#editor'))editorInit();
}
function dialog(title,body,extra=''){
 const pop=$('#popup');
 pop.innerHTML=`<div class="modal ${extra}"><div class="between"><h2>${title}</h2><button class="iconbtn" aria-label="Close" onclick="closePop()">${icon('x')}</button></div>${body}</div>`;
 if(!pop.open)pop.showModal()
}
function closePop(){if($('#popup')?.open)$('#popup').close()}
function searchBox(){
 dialog('Search OpenFDE',`<input type="search" class="searchField" placeholder="Search courses, lessons, labs and missions" aria-label="Search" id="lookup" oninput="findResults(this.value)"><div id="results"></div>`);
 $('#lookup').focus();findResults('')
}
function findResults(v){
 const results=[...courseIDs.map(n=>[courseNames[n],'Course '+pad(n),'course/'+n,'book-open']),...careerLinks,...missions.map((m,i)=>[m.title,'Mission','mission/'+i,'rocket']),...labNames.map((name,i)=>[name,'Visual lab','lab/'+i,'flask-conical']),...book.map(id=>[lessonById(id).title,courseNames[id.split('-')[0]],'lesson/'+id,'file-text',lessonById(id).intro])];
 const match=results.filter(r=>(r[0]+' '+r[1]+' '+(r[4]||'')).toLowerCase().includes(v.trim().toLowerCase())).slice(0,24);
 $('#results').innerHTML=match.map(([title,sub,route,ic])=>`<a class="result" href="#${route}" onclick="closePop()">${icon(ic)}<div>${esc(title)}<small>${esc(sub)}</small></div></a>`).join('')||'<p>No matches yet. Try “Python” or “data”.</p>'
}
function notifications(){
 state.read=true;if(enrolled())save();shell();
 dialog('Notifications',`<div class="stack"><a class="result" href="#lesson/${current()}" onclick="closePop()">${icon('book-open')}<div>${state.active?'Resume your lesson':'Your first lesson is ready'}<small>${esc(lessonById(current()).title)}</small></div></a><a class="result" href="#practice" onclick="closePop()">${icon('zap')}<div>Daily challenge<small>${state.practice[day()]?'Completed today':'A new question every day · 20 XP'}</small></div></a></div>`);
}
function profile(){
 dialog(esc(state.name||levels[level()-1]),`<div class="row"><img class="portrait" src="/assets/avatar.webp" alt=""><div>Level ${level()} · ${xp()} XP<small>${user.signedIn?(disconnected?'Sync paused':'Signed in · Cloud progress'):'Guest · Progress on this device'}</small></div></div><div class="stack"><a href="#progress" onclick="closePop()" class="result">${icon('chart-column-big')} My progress</a><a href="#settings" onclick="closePop()" class="result">${icon('settings')} Profile & settings</a>${accountButton()}</div>`)
}
function head(kicker,title,desc=''){
 return `<div class="pagehead"><div class="eyebrow">${kicker}</div><h1>${title}</h1>${desc?`<p>${desc}</p>`:''}</div>`;
}
function section(title,link='',label='View all'){
 return `<div class="between section"><h2>${title}</h2>${link?`<a class="textlink" href="#${link}">${label}</a>`:''}</div>`;
}
function card(n){
 const complete=count(n),idx=phase(n);
 return `<article class="course card"><a href="#course/${n}"><div class="art"><img src="/assets/${n}.webp" alt=""><span class="num">COURSE ${pad(n)}</span></div>
 <div class="courseInfo"><h3>${courseNames[n]}</h3><div class="meta">${icon('book-open',16)}10 lessons<i></i>${icon('clock-3',15)}${time(total(n))}</div>
 <div class="cardProgress">${bar(complete*10)}<small>${complete*10}%</small></div></div></a>${markButton('c'+n)}</article>`;
}
function dashboard(){
 const resume=(state.active&&(state.active!=='1-0'||state.steps[state.active]||state.drafts[state.active]))||Object.keys(state.done).length, id=current(),n=Number(id.split('-')[0]);
 const done=book.every(isDone);
 return `<section class="hero"><div class="heroText">
 <div class="pathLabel">${icon('graduation-cap',20)} Career path</div>
 <h1>Forward Deployed <br>Engineer</h1>
 <div class="heroMeta"><span>${icon('layers',17)}13 courses</span><i></i><span>${icon('book-open',17)}130 lessons</span><i></i><span>${icon('calendar-days',17)}24 weeks</span></div>
 <div class="row actions"><a href="#${done?'certificate':'lesson/'+id}" class="primary">${icon(!enrolled()?'log-in':done?'trophy':'play',17)}${!enrolled()?'Sign in to learn':done?'View certificate':resume?'Continue learning':'Start learning'}</a><a class="secondary" href="#roadmap">${icon('map',18)} View roadmap</a></div>
 </div></section>
 ${pathProgress()}
 ${section('Your courses','courses','View all courses')}<div class="grid">${courseIDs.slice(Math.min(n-1,10),Math.min(n-1,10)+3).map(card).join('')}</div>
 ${section('Career practice','career','Open Career Lab')}
 <div class="two">
 <a href="#customers" class="card result homeCareer"><span class="boxIcon">${icon('messages-square',23)}</span><div><h3>Meet a customer</h3><small>Run a discovery call and get feedback</small></div></a>
 <a href="#assessment" class="card result homeCareer"><span class="boxIcon">${icon('crosshair',23)}</span><div><h3>Check job readiness</h3><small>Try 10 field decisions and get a study plan</small></div></a>
 </div>
 ${section('Practice zone','missions','All missions')}<div class="two">
 <a href="#practice" class="panel result"><span class="boxIcon amber">${icon('zap',23)}</span><div><h3>Daily challenge</h3><small>${state.practice[day()]?'Completed today':'Test your knowledge · 20 XP'}</small></div>${icon('chevron-right')}</a>
 <a href="#lab/0" class="panel result"><span class="boxIcon">${icon('flask-conical',23)}</span><div><h3>Visual lab</h3><small>The last pickup slot</small></div>${icon('chevron-right')}</a></div>`;
}
function courses(){
 const list=courseIDs.filter(n=>courseFilter==='All'||courseFilter==='In progress'&&(count(n)>0&&count(n)<10||state.active.split('-')[0]==n&&count(n)<10)||courseFilter==='Completed'&&count(n)===10||courseFilter===phases[phase(n)]);
 return head('Course library','Courses',enrolled()?'Explore all 13 courses at your own pace.':'Browse the full course catalog. Sign in with a free profile to start any lesson.')+`<div class="filters">${['All',...phases,'In progress','Completed'].map(f=>`<button class="${courseFilter===f?'on':''}" onclick="courseFilter='${f}'; render()">${f}</button>`).join('')}</div><div class="grid">${list.map(card).join('')||'<p>No courses here yet. Start any lesson to begin.</p>'}</div>`;
}
function roadmap(){
 return head('13 courses · 24 weeks','Learning roadmap','Follow the suggested order or jump ahead. Select any course to see its ten lessons.')+'<a class="secondary" href="#schedule">View weekly study plan</a>'+phases.map((title,p)=>`<section class="roadgroup"><div class="row"><span class="boxIcon">${icon(['layers','code-xml','brain-circuit','rocket'][p],24)}</span><div><small>Weeks ${p*6+1}–${p*6+6}</small><h2>${title}</h2></div></div>
 <div class="road">${courseIDs.filter(n=>phase(n)===p).map(n=>`<a href="#course/${n}" class="card result"><span class="roadnum">${count(n)===10?icon('circle-check'):pad(n)}</span><img src="/assets/${n}.webp" alt=""><div class="grow"><h3>${courseNames[n]}</h3><small>${summaries[n]}</small></div><span class="muted">${count(n)}/10</span>${icon('chevron-right')}</a>`).join('')}</div></section>`).join('')
}
function coursePage(param){
 const n=Number(param);if(!courseIDs.includes(n))return courses();
 const done=count(n);
 return `<a class="back" href="#courses">${icon('chevron-left',16)}Courses</a>
 <section class="courseHero panel" style="--cover:url('/assets/${n}.webp')"><div class="eyebrow">Course ${pad(n)} · ${phases[phase(n)]}</div><h1>${courseNames[n]}</h1><p>${summaries[n]}</p>
 <div class="row"><a class="primary" href="#lesson/${n}-${Math.max(0,lessons[n].findIndex((_,i)=>!isDone(n+'-'+i)))}">${icon(enrolled()?'play':'log-in',16)}${!enrolled()?'Sign in to start':done===10?'Review course':done?'Continue course':'Start course'}</a>${markButton('c'+n)}</div></section>
 <div class="between section"><h2>Course lessons</h2><span class="muted">${done} of 10 complete · ${time(total(n))}</span></div>${bar(done*10)}
 <div class="stack">${lessons[n].map((l,i)=>lessonRow(n+'-'+i)).join('')}</div>`;
}
function lessonRow(id){
 const l=lessonById(id),[n,i]=id.split('-');
 return `<div class="row card lessonrow"><a class="result grow" href="#lesson/${id}"><span class="roadnum">${isDone(id)?icon('circle-check'):pad(+i+1)}</span><div>${esc(l.title)}<small>${l.minutes} min · ${l.lang==='text'?'Field exercise':languages[l.lang]+' lab'} · 50 XP</small></div></a>${markButton(id)}</div>`;
}

