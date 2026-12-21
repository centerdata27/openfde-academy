// Sign-in and profile setup are separate. Only the server can start a session.
let returnRoute='dashboard',setupRequired=false,setupError='',pastGuest=null;
let linkingProfile=false,authBusy=false,googleScript=null,googleNonce='';
const returnKey='openfde.auth.intent';

function guestHasWork(){
 return pastGuest&&(pastGuest.active||pastGuest.saved.length||pastGuest.name||
   ['done','drafts','notes','mission','projects','practice'].some(k=>Object.keys(pastGuest[k]).length));
}
function safeRoute(route){
 return typeof route==='string'&&/^[a-z]+(?:\/[a-z0-9-]+)?$/.test(route)&&!['signin','signup'].includes(route.split('/')[0])?route:'dashboard'
}
function headerAccount(){
 if(user.unavailable)return '';
 if(user.signedIn)return `<button class="profile signed" aria-label="Open profile" onclick="profile()"><img src="/assets/avatar.webp" alt=""><span>${esc(state.name||'My account')}</span>${icon('chevron-down',16)}</button>`;
 return `<div class="authLinks"><a class="signinLink" href="#signin">Sign in</a><a class="primary" href="#signup">Sign up</a></div>`
}
function accountButton(){
 if(user.unavailable)return '<small>Reconnect to manage your account.</small>';
 if(user.signedIn)return `<button type="button" class="secondary" onclick="signOut(this)">${icon('log-out',17)} Sign out</button>`;
 return headerAccount()
}

function profileForm(){
 return `<form onsubmit="event.preventDefault();finishEnrollment()">
 <div class="profileFields">
 <label for="signupName">Display name</label>
 <input id="signupName" placeholder="Choose a name" autocomplete="nickname" required maxlength="26" oninput="this.setCustomValidity('')">
 <label for="signupGoal">Weekly goal</label>
 <select id="signupGoal">${[1,3,5,7].map(n=>`<option value="${n}" ${n===state.goal?'selected':''}>${n} study ${n===1?'day':'days'} a week</option>`).join('')}</select>
 ${guestHasWork()?`<label class="copyGuest"><input type="checkbox" id="copyWork"><span>Copy my earlier guest progress to this account<small>Includes saved code, notes and projects. The guest copy stays in this browser.</small></span></label>`:''}
 </div>
 <div role="alert" id="authError"></div>
 <button type="submit" class="primary authContinue" id="enroll">Create free profile</button>
 </form>
 <div class="guestReturn">${accountButton()}</div>`
}

function credentialsForm(create,target){
 const googleEnabled=user.googleClientId&&user.nonce;
 queueMicrotask(checkCookies);
 return `<form id="accountForm" method="post" action="/api/auth" onsubmit="event.preventDefault();submitPassword(this)" data-action="${create?'signup':'signin'}">
 <div id="cookieWarning" role="alert" hidden>Allow cookies on this site to sign in or <a class="textlink" href="/#${create?'signup':'signin'}/${target}" target="_blank" rel="noopener">open OpenFDE in a new tab</a>.</div>
 ${googleEnabled?`<div class="googleOption"><div id="googleButton"></div><div class="authOr">or</div></div>`:''}
 <div class="profileFields">
 <label for="authEmail">Email address</label>
 <input id="authEmail" type="email" name="email" autocomplete="username" inputmode="email" autocapitalize="none" spellcheck="false" maxlength="254" placeholder="you@example.com" required>
 <label for="authPassword">${create?'Create a password':'Password'}</label>
 <div class="passwordField">
 <input id="authPassword" type="password" name="password" autocomplete="${create?'new':'current'}-password" ${create?'minlength="12" aria-describedby="passwordHint"':''} maxlength="128" required>
 <button class="iconbtn" type="button" aria-label="Show password" aria-controls="authPassword" onclick="togglePassword(this)">${icon('eye',19)}</button>
 </div>
 ${create?'<small id="passwordHint">Use at least 12 characters.</small>':''}
 </div>
 <div role="alert" id="authError">${esc(setupError)}</div>
 <button type="submit" class="primary authContinue">${linkingProfile?'Connect my profile':create?'Create free account':'Sign in'} ${icon('chevron-right',18)}</button>
 </form>
 <div class="authSwitch">${linkingProfile?`<a class="textlink" href="#signin/${target}">Cancel and return to sign in</a>`:
 `${create?'Already have an account?':'New to OpenFDE?'} <a class="textlink" href="#${create?'signin':'signup'}/${target}">${create?'Sign in':'Sign up free'}</a>`}</div>
 ${!create&&user.legacyLogin?`<details class="legacyProfile">
 <summary>Have an older OpenFDE profile?</summary>
 <small>If you joined using ChatGPT, confirm your old profile once to keep your progress and choose a new sign-in.</small>
 <a class="textlink" target="_top" href="${esc(user.legacyLogin)}" onclick="rememberRoute()">Connect my earlier profile ${icon('chevron-right',15)}</a>
 </details>`:''}`
}

function accountScreen(signup,lessonTitle=''){
 const target=safeRoute(returnRoute);
 const gated=!publicPage(target);
 const lessonId=target.split('/')[1];
 if(target.startsWith('lesson/')&&book.includes(lessonId))lessonTitle=lessonById(lessonId).title;
 let title=gated?'Sign in to continue':'Welcome back';
 let copy=gated?'Sign in or create a free account to start learning.':'Sign in to pick up where you left off.';
 const activity=careerLinks.find(link=>link[2]===target.split('/')[0]);
 if(activity&&gated&&!signup)copy='Sign in or create a free account to open '+activity[0]+'.';
 if(setupRequired){
   title='Finish your profile';
   copy='Choose a name and a weekly study goal. You can change both in Settings.';
 }else if(linkingProfile){
   title='Connect your profile';
   copy='Choose a new sign-in for '+user.legacyName+'. Your lessons, notes and projects will stay with you.';
 }else if(signup){
   title='Create your account';
   copy='Learn for free and save your progress across devices.';
 }else if(user.googleClientId&&user.nonce){
   copy='Use the same sign-in method you chose when you joined to find your saved progress.';
 }
 const brand='<img alt="" src="/favicon.svg">Open<span>FDE</span>';
 return `<section class="authScene">
 <div class="authCard">
 <div class="authTop">${setupRequired?`<div class="brand">${brand}</div>`:`<a class="brand" href="#dashboard">${brand}</a>
 <a class="iconbtn" aria-label="${lessonTitle?'Back to course outline':'Browse courses'}" href="#${lessonTitle?'course/'+lessonId.split('-')[0]:'courses'}">${icon('x',20)}</a>`}</div>
 <h1>${title}</h1><p>${esc(copy)}</p>
 ${lessonTitle?`<div class="lessonPreview"><span class="boxIcon">${icon('lock',20)}</span><div><small>${esc(courseNames[lessonId.split('-')[0]])} · Lesson ${pad(+lessonId.split('-')[1]+1)}</small><b>${esc(lessonTitle)}</b></div></div>`:''}
 ${setupRequired?profileForm():credentialsForm(signup||linkingProfile,target)}
 </div></section>`
}

function togglePassword(button){
 const input=$('#authPassword');
 const reveal=input.type==='password';
 input.type=reveal?'text':'password';
 button.setAttribute('aria-label',reveal?'Hide password':'Show password');
 button.innerHTML=icon(reveal?'eye-off':'eye',19);
}
async function checkCookies(){
 const warning=$('#cookieWarning');
 if(!warning)return;
 try{
   const response=await fetch('/api/auth',{cache:'no-store'});
   const status=await response.json();
   if(!warning.isConnected)return;
   if(status.cookies===false){
     warning.hidden=false;
     const option=$('.googleOption');
     if(option)option.hidden=true;
     return;
   }
 }catch{
   // A failed cookie check alone should not block sign-in.
 }
 if(warning.isConnected&&$('#googleButton'))renderGoogleButton();
}
async function authRequest(data){
 let response;
 try{
   response=await fetch('/api/auth',{method:'POST',credentials:'same-origin',cache:'no-store',
     headers:{'content-type':'application/json','x-academy-action':'auth'},body:JSON.stringify(data)});
 }catch{throw Error('Check your connection and try again.')}
 const result=await response.json().catch(()=>null);
 if(!response.ok||!result?.ok)throw Error(result?.error||'Couldn’t reach the account service. Try again.');
 return result;
}
function submitPassword(form){
 const email=form.querySelector('#authEmail').value.trim();
 const password=form.querySelector('#authPassword').value;
 authenticate(form,{action:form.dataset.action,email,password});
}
async function authenticate(form,data){
 if(authBusy||!form.isConnected)return;
 const button=form.querySelector('.authContinue');
 const alert=form.querySelector('#authError');
 const label=button.innerHTML;
 const target=safeRoute(returnRoute);
 authBusy=true;
 form.setAttribute('aria-busy','true');
 button.disabled=true;
 button.textContent=linkingProfile?'Connecting…':data.action==='signup'?'Creating account…':'Signing in…';
 alert.textContent='';
 try{
   if(linkingProfile){
     data.linkLegacy=true;
     data.legacyTicket=user.legacyTicket;
   }
   await authRequest(data);
   location.replace('/?account=signedin#'+target);
 }catch(error){
   authBusy=false;
   button.disabled=false;
   form.removeAttribute('aria-busy');
   button.innerHTML=label;
   alert.textContent=error.message;
   if(data.action==='google')refreshGoogle();
 }
}

// Load Google's button only on the account screens and only for configured sites.
async function renderGoogleButton(){
 const slot=$('#googleButton');
 if(!slot)return;
 try{
   if(!googleScript)googleScript=loadScript('https://accounts.google.com/gsi/client');
   await googleScript;
   if(!slot.isConnected)return;
   const googleID=window.google.accounts.id;
   if(googleNonce!==user.nonce){
     googleID.initialize({client_id:user.googleClientId,nonce:user.nonce,callback:googleResponse});
     googleNonce=user.nonce;
   }
   slot.dataset.state=crypto.randomUUID();
   googleID.renderButton(slot,{type:'standard',theme:'outline',size:'large',shape:'rectangular',
     text:'continue_with',width:Math.min(400,slot.clientWidth),state:slot.dataset.state});
 }catch{
   googleScript=null;
   slot.innerHTML='<small>Google couldn’t load. Use email or reload the page.</small>';
 }
}
function googleResponse(result){
 const slot=$('#googleButton');
 if(slot&&slot.dataset.state===result.state&&result.credential){
   authenticate(slot.closest('form'),{action:'google',credential:result.credential});
 }
}
async function refreshGoogle(){
 const slot=$('#googleButton');
 if(!slot)return;
 slot.replaceChildren();
 try{
   const info=await api();
   if(info.signedIn){location.reload();return}
   if(!info.nonce)throw Error();
   user.nonce=info.nonce;
   await renderGoogleButton();
 }catch{
   slot.innerHTML='<small>Reload the page to try Google again.</small>';
 }
}

async function finishEnrollment(){
 const input=$('#signupName');
 if(!input.value.trim()){
   input.setCustomValidity('Enter a display name for your profile.');
   input.reportValidity();input.focus();return;
 }
 const profile=$('#copyWork')?.checked&&pastGuest?structuredClone(pastGuest):blank();
 profile.name=input.value.trim();
 profile.goal=Number($('#signupGoal').value);
 const button=$('#enroll');
 if(button.disabled)return;
 button.disabled=true;
 button.textContent='Creating profile…';
 try{
   const created=await api({action:'enroll',progress:profile});
   user.revision=created.revision;
   state=profile;
   setupRequired=false;
 }catch(error){
   $('#authError').textContent=error.message;
   button.disabled=false;
   button.textContent='Try again';
   return;
 }
 history.replaceState(null,'','/#'+returnRoute);
 await enterPage();
 notify('Welcome to OpenFDE, '+state.name+'!');
}

// Save only the desired destination during a one-time profile transfer.
function rememberRoute(){
 try{sessionStorage.setItem(returnKey,JSON.stringify({returnRoute,at:Date.now()}))}catch{}
}
function rememberedRoute(){
 try{
   const entry=JSON.parse(sessionStorage.getItem(returnKey));
   sessionStorage.removeItem(returnKey);
   if(entry&&Date.now()-entry.at<30*60*1000)return entry.returnRoute;
 }catch{}
}
async function openAccount(info){
 const kind=new URLSearchParams(location.search).get('account');
 const requested=location.hash.slice(1);
 returnRoute=safeRoute((kind==='legacy'&&rememberedRoute())||requested);
 user=info;
 let next=returnRoute,message='';
 if(info.unavailable){
   if(kind)message='Account service unavailable. Reload to try again.';
 }else if(info.signedIn){
   if(info.progress){
     restore(info.progress);
     if(kind==='signedin')message='Signed in. Your saved progress is ready.';
   }else setupRequired=true;
 }else if(kind==='legacy'){
   linkingProfile=Boolean(user.legacyName&&user.legacyTicket);
   next=(linkingProfile?'signup/':'signin/')+returnRoute;
   if(!linkingProfile)setupError='No earlier profile was found to connect. Sign in or create a new account.';
 }else if(kind==='signedout')message='Signed out. Sign in again to open a lesson.';
 else if(kind==='signedin'){
   next='signin/'+returnRoute;
   setupError='Your session couldn’t start. Allow cookies for this site and try signing in again.';
 }
 if(kind)history.replaceState(null,'','/#'+next);
 return message;
}
async function signOut(button){
 if(authBusy)return;
 authBusy=true;
 button.disabled=true;
 closePop();
 try{
   await syncCloud();
   if(dirty||saving)throw Error('Your changes are still on this page. Retry the save or export a backup in Settings.');
   await authRequest({action:'logout',account:user.account});
   location.replace('/?account=signedout');
 }catch(error){
   authBusy=false;
   button.disabled=false;
   notify(error.message);
 }
}
function showSyncStatus(text=''){
 const banner=$('#syncAlert');if(!banner)return;
 banner.hidden=!text;
 banner.innerHTML=text?`<span>${esc(text)}</span><button class="textlink" onclick="syncCloud()">Retry save</button><button class="textlink" onclick="downloadText('OpenFDE-progress.json',JSON.stringify(state,null,2),'application/json')">Export backup</button>`:''
}
window.addEventListener('hashchange',()=>{linkingProfile=false;setupError=''});
window.addEventListener('pageshow',event=>{
 if(event.persisted&&!dirty&&!saving)location.reload();
});
