// The public catalog contains titles, times and language labels only.
const identityRequest=fetch('/api/academy'+(new URLSearchParams(location.search).get('account')==='legacy'?'?legacy=1':''),{cache:'no-store',signal:AbortSignal.timeout?.(10000)})
 .then(response=>{if(!response.ok)throw Error('Offline');return response.json()})
 .catch(()=>({unavailable:true}));

function loadScript(path){
 return new Promise((resolve,reject)=>{
   const script=document.createElement('script');
   script.src=path;
   script.onload=resolve;
   script.onerror=reject;
   document.head.appendChild(script);
 });
}
const publicScripts=['icons','catalog','weeks','accounts','access','academy'];
Promise.all(publicScripts.map(name=>loadScript('/'+name+'.js?v=8')))
 .then(async()=>startAcademy(await identityRequest))
 .catch(error=>{
   console.error(error);
   document.querySelector('#academy').innerHTML='<div class="launch">Could not open the academy. <a href="/">Reload</a></div>';
 });
