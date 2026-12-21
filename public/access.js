// Every route outside the public catalog needs a learner profile.
const catalogPages=new Set(['dashboard','courses','roadmap','course','schedule']);
const enrolled=()=>Boolean(user.signedIn&&user.account&&user.revision>0&&!setupRequired);
const publicPage=route=>catalogPages.has(route.split('/')[0]);
let verifiedRoute='',loadStudy=null,requestNumber=0;
function statusPanel(heading,detail){
 document.body.classList.add('authView');
 return '<section class="authScene"><div class="authCard"><h1>'+esc(heading)+'</h1><p>'+esc(detail)+'</p>'+
 '<button class="primary authContinue" onclick="location.reload()">Try again</button>'+
 '<a class="guestReturn" href="#courses">Browse courses</a></div></section>';
}
function requestAccount(route){
 returnRoute=safeRoute(route);
 closePop();drawer(false);
 document.body.classList.add('authView');
 const requested=route.split('/');
 const lesson=requested[0]==='lesson'&&book.includes(requested[1])?lessonById(requested[1]):null;
 page='signin';
 $('#main').innerHTML=user.unavailable?
   statusPanel('Sign-in unavailable','We couldn’t check your account. Connect to the internet and try again to start learning.'):
   accountScreen(false,lesson?.title||'');
 document.title='Sign in to learn • OpenFDE';
}
async function verifyAccess(){
 const result=await fetch('/api/classroom?part=access',{cache:'no-store',signal:AbortSignal.timeout?.(10000)});
 if(result.status===401||result.status===403)return false;
 if(!result.ok)throw Error('Could not check your profile.');
 const data=await result.json();
 return data.account===user.account;
}
async function enterPage(){
 const route=location.hash.slice(1)||'dashboard';
 const ticket=++requestNumber;
 verifiedRoute='';
 if(!enrolled()||publicPage(route)||['signup','signin'].includes(route.split('/')[0]))return render();
 closePop();drawer(false);
 $('#main').innerHTML='<div class="launch" role="status">Opening your classroom…</div>';
 try{
   if(!await verifyAccess()){
     if(ticket===requestNumber)sessionChanged();
     return;
   }
   if(!window.studyReady){
     if(!loadStudy)loadStudy=loadScript('/api/classroom?part=materials');
     await loadStudy;
   }
   if(!window.studyReady)throw Error('Classroom is unavailable.');
   if(ticket!==requestNumber||route!==location.hash.slice(1))return;
   verifiedRoute=route;
   render();
 }catch{
   if(ticket!==requestNumber)return;
   loadStudy=null;
   $('#main').innerHTML=statusPanel('Couldn’t open the classroom','Your account or connection could not be verified. Please try again.');
 }
}
function sessionChanged(){
 verifiedRoute='';closePop();drawer(false);
 if(!dirty&&!saving){location.reload();return}
 $('#main').innerHTML=statusPanel('Sign in again','Your session changed. Export a backup of unsaved work before reloading.');
 showSyncStatus('Session changed. Back up your work before reloading.');
}
document.addEventListener('visibilitychange',async()=>{
 if(document.hidden||!enrolled()||!verifiedRoute)return;
 const route=verifiedRoute;
 try{
   const valid=await verifyAccess();
   if(!valid&&route===verifiedRoute)sessionChanged()
 }catch{
   if(route===verifiedRoute&&!dirty&&!saving){
     verifiedRoute='';closePop();
     $('#main').innerHTML=statusPanel('Connection interrupted','Reconnect to verify your account and continue.');
   }
 }
});
