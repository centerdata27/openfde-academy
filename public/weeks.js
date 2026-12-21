function studyWeeks(){
 return phases.flatMap((name,p)=>{
  const ids=book.filter(id=>phase(+id.split('-')[0])===p);
  return Array.from({length:6},(_,i)=>ids.slice(Math.floor(i*ids.length/6),Math.floor((i+1)*ids.length/6)));
 })
}
function schedule(){
 const practiceWeeks={
   1:['assessment','Take your first readiness assessment'],
   2:['customers/0','Run a discovery call'],
   5:['challenges/0','Test your JavaScript'],
   6:['challenges/1','Solve a Python problem'],
   9:['customers/1','Scope a pilot with a customer'],
   11:['challenges/2','Practice SQL'],
   14:['customers/2','Agree on a success measure'],
   16:['challenges/6','Route support tickets'],
   17:['interviews/0','Practice a technical interview'],
   19:['customers/3','Manage a customer trade-off'],
   20:['interviews/1','Tell your engineering story'],
   21:['interviews/2','Respond to a live incident'],
   22:['portfolio','Document your deployments'],
   23:['practicum','Deliver the support ticket pilot'],
   24:['career','Review your readiness and next steps']
 };
 const weeks=studyWeeks(),next=weeks.findIndex(ids=>ids.some(id=>!isDone(id)));
 return head('24-week roadmap','Weekly study plan','Pick a week and work down its checklist. Use the extra time to build, test and explain your project.')+
 `<a class="back" href="#roadmap">${icon('map')}Course roadmap</a><div class="stack">${weeks.map((ids,i)=>{
   const practice=practiceWeeks[i+1];
   const completed=ids.filter(isDone).length;
   const project=[8,10,12,18,20,24].indexOf(i+1);
   const names=[...new Set(ids.map(id=>courseNames[id.split('-')[0]]))];
   return `<details class="panel weekplan" ${next===i?'open':''}>
   <summary><span>Week ${i+1} · ${names.join(' & ')}</span> <small>${completed} of ${ids.length} lessons complete · ${time(ids.reduce((t,id)=>t+lessonById(id).minutes,0))} of class time</small></summary>
   ${bar(100*completed/ids.length)}
   <div class="stack">${ids.map(lessonRow).join('')}${project<0?'':`<a class="secondary" href="#project/${project}">${icon('briefcase-business',18)} Project · ${projectNames[project]}</a>`}${practice?`<a class="secondary weekCareer" href="#${practice[0]}">${icon('crosshair',18)}${practice[1]}</a>`:''}</div></details>`;
 }).join('')}</div>`;
}
