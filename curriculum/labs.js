'use strict';
// Self-contained simulations. A lab keeps its inputs only while it is open.
const labs = [
  {
    name: 'The last pickup slot', icon: 'calendar-check', course: 1,
    desc: 'Two families book the last spot at once. Step through both requests, then test a fix.',
    challenge: 'Give exactly one family a confirmation and the other a waitlist offer.',
    controls: () => labToggle('safe','Reserve in one step'),
    run: labPickup
  },
  {
    name: 'An API request', icon: 'route', course: 6,
    desc: 'Follow a request from the browser to the order database and back again.',
    challenge: 'Compare a successful request with a missing login and an offline database.',
    controls: () => labToggle('guest','Signed out') + labToggle('down','Database offline'),
    run: labApi
  },
  {
    name: 'The JavaScript event loop', icon: 'repeat', course: 2,
    desc: 'Watch a promise and a timer compete for a turn after the main script finishes.',
    challenge: 'Predict the output. Reverse the order of the two callbacks in the script and try again.',
    controls: () => labToggle('flip','Schedule the promise first'),
    run: labEvent
  },
  {
    name: 'Branching in Git', icon: 'waypoints', course: 4,
    desc: 'Create a feature branch, make a change and bring it back into the main branch.',
    challenge: 'Compare a fast-forward merge with a merge after another developer updates main.',
    controls: () => labToggle('team','A teammate also commits to main'),
    run: labGit
  },
  {
    name: 'SQL order filter', icon: 'database', course: 7,
    desc: 'Turn filters into a SQL query and see which customer orders match.',
    challenge: 'Find the two packed orders worth at least $50. Put the most expensive one first.',
    controls: () => `<label>Order status <select data-lab="status"><option>All</option><option>Packed</option><option>Shipped</option></select></label>` +
      labRange('min','Minimum total',0,100,5,0) + labToggle('high','Highest total first'),
    run: labSql
  },
  {
    name: 'Inside a tokenizer', icon: 'brackets', course: 8,
    desc: 'Type a message and see how a simple tokenizer splits it into smaller pieces.',
    challenge: 'Keep the message under 16 pieces. Try a different piece size and compare the counts.',
    controls: () => `<label class="lb-wide">Message<textarea data-lab="message" maxlength="260" rows="2">Can I collect my bike today?</textarea></label>` +
      labRange('width','Letters per piece',1,8,1,4),
    run: labTokens
  },
  {
    name: 'Vector search', icon: 'crosshair', course: 10,
    desc: 'Move a search query across a two-dimensional map and find the closest support article.',
    challenge: 'Find a point where the repair guide ranks first. Then move closer to the invoice.',
    controls: () => labRange('repair','Repair relevance',0,10,1,4) + labRange('bill','Billing relevance',0,10,1,7),
    run: labVectors
  },
  {
    name: 'An agent needs approval', icon: 'bot', course: 9,
    desc: 'Decide when a support assistant may call a tool that changes a customer’s booking.',
    challenge: 'Approve one move and decline another. Try approving a time that has already filled up.',
    controls: () => labToggle('taken','New slot fills up before saving'),
    run: labAgent
  },
  {
    name: 'Cloud traffic', icon: 'cloud', course: 11,
    desc: 'Balance incoming traffic across servers, then compare spare capacity with cost.',
    challenge: 'Handle 430 requests per second using the fewest servers. Compare with automatic scaling.',
    controls: () => labRange('traffic','Requests per second',10,800,10,430) + labRange('servers','Minimum servers',1,8,1,3) + labToggle('auto','Scale up automatically'),
    run: labCloud
  },
  {
    name: 'Design a fast storefront', icon: 'network', course: 12,
    desc: 'Route product searches through a cache and database copies to remove a bottleneck.',
    challenge: 'Serve 600 reads per second. Can you do it with only one database?',
    controls: () => labRange('reads','Product reads per second',100,1000,50,600) + labToggle('cache','Cache popular products') + labToggle('replica','Add a read replica'),
    run: labDesign
  }
];

function labList(){
  return head('Practice zone','Visual labs','Explore a system one step at a time. Change the inputs and see what happens.') +
    '<div class="grid lb-grid">' + labs.map((lab,i)=>`
      <a class="card panel lb-card" href="#lab/${i}">
        <div class="between"><span class="boxIcon">${icon(lab.icon,24)}</span><span class="lb-meta">Course ${pad(lab.course)}</span></div>
        <h3>${lab.name}</h3><p>${lab.desc}</p>
        <span class="lb-link">${icon('circle-play',18)} Open lab</span>
      </a>`).join('')+'</div>';
}
function labPage(id){
  const i=Number(id), lab=Number.isInteger(i)&&labs[i];
  if(!lab)return labList();
  return `<a class="back" href="#labs">${icon('chevron-left',16)}Visual labs</a>
    ${head('Visual lab · Course '+pad(lab.course),lab.name,lab.desc)}
    <section id="lb-root" data-id="${i}" class="panel">
      <div class="between lb-title"><div class="row">${icon(lab.icon,22)}<h2>Simulator</h2></div>
        <button class="secondary" data-lab-action="reset">${icon('rotate-ccw',16)}Reset</button>
      </div>
      <div id="lb-controls">${lab.controls()}</div>
      <div id="lb-screen"></div>
      <div id="lb-actions"></div>
      <div class="lb-explain">${icon('lightbulb',21)}<div id="lb-result" role="status"></div></div>
    </section>
    <div class="lb-bottom"><div><b>Try it yourself</b><p>${lab.challenge}</p></div>
      <a href="#course/${lab.course}" class="secondary">${icon('book-open',17)}Related course</a>
    </div>`;
}
function labToggle(key,label){
  return `<label class="lb-toggle"><input type="checkbox" data-lab="${key}">${label}</label>`;
}
function labRange(key,label,min,max,step,value){
  return `<label class="lb-slider"><span>${label} <b data-num="${key}">${value}</b></span><input type="range" data-lab="${key}" min="${min}" max="${max}" step="${step}" value="${value}"></label>`;
}
function labAction(text,action='next',secondary=false){
  return `<button class="${secondary?'secondary':'primary'}" data-lab-action="${action}">${esc(text)}</button>`;
}
function labNode(symbol,title,sub,mode=''){
  return `<div class="lb-node lb-${mode}">${icon(symbol,24)}<strong>${title}</strong><span>${sub}</span></div>`;
}
function labFlow(...nodes){return '<div class="lb-flow">'+nodes.join('<i aria-hidden="true"></i>')+'</div>'}
function labSequence(step,frames,screen){
  const [result,action]=frames[step];
  return {screen:`<div class="lb-ticks" aria-label="Stage ${step+1} of ${frames.length}">${frames.map((_,i)=>`<i class="${i<=step?'lit':''}"></i>`).join('')}</div>`+screen, result,
    actions:(step?labAction('Back one step','prev',true):'') + (action?labAction(action):labAction('Replay','replay'))};
}
function setupLab(){
  const root=$('#lb-root');
  if(!root)return;
  const lab=labs[+root.dataset.id];
  let step=0, choice='';
  function update(){
    const s={step,choice};
    root.querySelectorAll('[data-lab]').forEach(field=>{
      const key=field.dataset.lab;
      s[key]=field.type==='checkbox'?field.checked:field.type==='range'?Number(field.value):field.value;
      if(field.type==='range')root.querySelector('[data-num="'+key+'"]').textContent=s[key];
    });
    const view=lab.run(s);
    root.querySelector('#lb-screen').innerHTML=view.screen;
    root.querySelector('#lb-result').textContent=view.result;
    root.querySelector('#lb-actions').innerHTML=view.actions||'';
  }
  root.oninput=()=>{step=0;choice='';update()};
  root.onclick=e=>{
    const button=e.target.closest('[data-lab-action]');
    if(!button)return;
    const op=button.dataset.labAction;
    if(op==='reset')root.querySelector('#lb-controls').innerHTML=lab.controls();
    if(op==='reset'||op==='replay'){step=0;choice=''}
    else if(op==='prev'){step=Math.max(0,step-1);choice=''}
    else {step++;choice=op}
    update();
    if(op!=='reset'){
      const actionBox=root.querySelector('#lb-actions');
      const target=actionBox.querySelector('[data-lab-action="'+op+'"]')||actionBox.querySelector('.primary');
      target?.focus({preventScroll:true});
    }
  };
  update();
}

function labPickup({step:t,safe}){
  const booked = 9 + (t>=2?1:0) + (t===3&&!safe?1:0);
  const frames=[
    ['The pantry has 10 slots. Nine are booked. Both families tap Book at the same time.','Send both requests'],
    [safe?'The database handles one reservation at a time. Family B waits while family A reserves.':'Both requests read the same count of 9. Each thinks the last slot is available.', 'Process family A'],
    [safe?'The database now shows 10 bookings. Family B can check the updated count.':'Family A books the tenth slot. Family B still has the old count of 9.', 'Process family B'],
    [safe?'One confirmation, one waitlist offer. Checking and reserving in one database operation keeps the total at 10.':'Both families received a confirmation. This race condition created 11 bookings for 10 slots. Enable “Reserve in one step” to compare.']
  ];
  const a=['Ready',safe?'Reserving':'Sees 9 of 10','Confirmed','Confirmed'][t];
  const b=['Ready',safe?'Waiting':'Sees 9 of 10',safe?'Sees 10 of 10':'Still sees 9',safe?'Waitlist':'Confirmed'][t];
  const seats=Array.from({length:Math.max(10,booked)},(_,i)=>`<div class="${i===10?'lb-danger':i===9&&booked===9?'lb-open':i===9?'lb-good':''}">${i===9&&booked===9?icon('plus'):icon('user-round',20)}</div>`).join('');
  return labSequence(t,frames,`<h3 class="lb-center">${booked} / 10 slots booked</h3><div class="lb-seats">${seats}</div>
    <div class="lb-pair">${labNode('users-round','Family A',a,t>1?'good':t?'active':'')}${labNode('users-round','Family B',b,t===3?(safe?'active':'danger'):t?'active':'')}</div>`);
}

function labApi({step:t,guest,down}){
  const path=[
    [0,'Clicking the order button will send an HTTP request to the shop’s API.','Send request','GET /orders/42'],
    [1,'The API checks who signed in before it looks for order 42.', 'Check login','Checking session']
  ];
  if(guest)path.push([0,'The API returned 401 because there is no login. The database never received a query.',null,'401 · Login required']);
  else {
    path.push([2,'The API requests order 42 for this customer. The browser never connects directly to this database.','Read order','Lookup · order 42']);
    path.push(down?[1,'The lookup failed. Our API maps this temporary outage to a 503 response.', 'Return error','Database unavailable']:[1,'The API has the order. It prepares a JSON response with the fields the customer needs.','Return order','{"id":42,"status":"packed"}']);
    path.push(down?[0,'503 means this service is temporarily unavailable. Show a retry option and keep the current order on screen.',null,'503 · Try again later']:[0,'The browser received 200 OK and can display the packed order. The API checked the session before reading the record.',null,'200 OK · Packed']);
  }
  const active=path[t][0], fail=t>=2&&(guest||down);
  const nodes=[['monitor','Browser','Customer'],['server','API',guest?'No login':'Signed in'],['database','Database',down?'Offline':'Online']].map(([ic,name,label],i)=>labNode(ic,name,label,active===i?(fail?'danger':'active'):''));
  return labSequence(t,path.map(row=>row.slice(1)),labFlow(...nodes)+`<div class="lb-code">${esc(path[t][3])}</div>`);
}
function labEvent({step:t,flip}){
  const timer='setTimeout(() => log("Timer"), 0)',promise='Promise.resolve().then(() => log("Promise"))';
  const lines=['console.log("Start")',flip?promise:timer,flip?timer:promise,'console.log("End")'].map(line=>line.replace('=> log(', '=> console.log('));
  const frames=[
    ['Read the script and predict which message will appear last.', 'Start script'],
    ['The script prints Start right away. It still owns the call stack.', 'Schedule first callback'],
    [flip?'The resolved promise queues a microtask.':'The timer asks the browser to schedule a task when it is ready. Zero delay still has to wait.','Schedule second callback'],
    ['Both callbacks must wait for the current script to finish.', 'Finish script'],
    ['End prints before either callback. The main script has now left the stack.', 'Run microtask'],
    ['The browser runs the promise callback before starting the next timer task.', 'Run timer'],
    ['The timer prints last. Swap the scheduling order to check whether the same rule still applies.']
  ];
  const line=t===5?(flip?1:2):t===6?(flip?2:1):t-1;
  const output=['Start','End','Promise','Timer'].slice(0,t>=4?t-2:t?1:0);
  const script=lines.map((str,i)=>`<div class="${i===line?'lb-hot':''}">${esc(str)}</div>`).join('');
  return labSequence(t,frames,`<div class="lb-code">${script}</div>` +
    labFlow(labNode('layers','Call stack',t>0&&t<4?'Script':'Empty',t>0&&t<4?'active':''),
      labNode('zap','Microtask',t>=(flip?2:3)&&t<5?'Promise queued':t===5?'Promise ran':'Empty',t===5?'active':''),
      labNode('timer','Timer',t>=(flip?3:2)&&t<6?'Scheduled':t===6?'Timer ran':'Empty',t===6?'active':''))+
      `<div class="lb-code">Console · ${output.join(' · ')||'empty'}</div>`);
}
function labGit({step:t,team}){
  const frames=[
    ['You start on main at commit A. Each dot is a saved snapshot.', 'Create feature branch','git switch -c pickup'],
    ['The new pickup branch points to A until you commit. You are working on pickup now.', 'Commit the feature','git commit -am "Show slots"'],
    ['Your change to an existing file is saved as B. The main branch still points to A.', 'Switch to main','git switch main'],
    [team?'A teammate has added commit C on main in a different file. Both branches now have new work.':'Back on main, the feature is still available on pickup.', 'Merge pickup','git merge pickup'],
    [team?'Commit D joins B and C. This merge keeps both changes and their shared history.':'Git moved main forward to B. This fast-forward needed no extra merge commit.',null,team?'Merge complete · main at D':'Fast-forward · main at B']
  ];
  const point=(x,y,label,tint)=>`<circle cx="${x}" cy="${y}" r="13" fill="var(--panel)" stroke="${tint}" stroke-width="2"/><text x="${x}" y="${y+5}" font-size="14" font-weight="bold" text-anchor="middle" fill="currentColor">${label}</text>`;
  const violet='var(--accent)',teal='var(--lb-green)';
  const active=t===1||t===2?'pickup':'main',main=t<3?'A':t===3?(team?'C':'A'):team?'D':'B';
  const graph=`<svg class="lb-git" viewBox="0 0 320 126" role="img" aria-label="Git history. Main at ${main}. Current branch ${active}.">
    <g fill="currentColor" font-size="14"><text x="4" y="33">main</text>${t?'<text x="4" y="101">pickup</text>':''}</g>
    ${t>=2?`<path d="M78 28 C120 28 120 96 170 96" stroke="${teal}" stroke-width="3" fill="none"/>`:''}
    ${team&&t>=3?`<path d="M78 28 H194" stroke="${violet}" stroke-width="3"/>${point(194,28,'C',violet)}`:''}
    ${team&&t===4?`<path d="M207 28 H285 M170 96 C230 96 240 28 285 28" stroke="${violet}" fill="none" stroke-width="3"/>${point(285,28,'D',violet)}`:''}
    ${point(78,28,'A',violet)}${t>=2?point(170,96,'B',teal):''}
    ${t===1?`<path d="M78 41 V95" stroke="${teal}" stroke-width="2" stroke-dasharray="4 3"/><text fill="currentColor" x="88" y="101" font-size="14">also at A</text>`:''}
  </svg>`;
  return labSequence(t,frames,graph+`<div class="lb-center">Working on <b>${active}</b> · main at <b>${main}</b></div><div class="lb-code">${esc(frames[t][2])}</div>`);
}

function labSql({status,min,high}){
  const orders=[[101,'Packed',30],[102,'Shipped',90],[103,'Packed',50],[104,'Packed',85],[105,'Shipped',55],[106,'Shipped',100]];
  const rows=orders.filter(row=>(status==='All'||row[1]===status)&&row[2]>=min);
  if(high)rows.sort((a,b)=>b[2]-a[2]);
  const query="SELECT id, status, total FROM orders\nWHERE "+(status==='All'?'':"status = '"+status+"' AND ")+'total >= '+min+(high?'\nORDER BY total DESC':'')+';';
  return {screen:`<div class="lb-code">${esc(query)}</div>
    <table class="lb-table"><thead><tr><th>Order</th><th>Status</th><th>Total</th></tr></thead><tbody>
    ${rows.map(([id,st,cost])=>`<tr><td>#${id}</td><td>${st}</td><td>$${cost}</td></tr>`).join('')||'<tr><td colspan="3">No matches</td></tr>'}
    </tbody></table>`,
    result:rows.length+' of 6 orders match. '+(status==='Packed'&&min===50&&high?'Correct! The $85 order comes first and the $50 order stays because >= includes the boundary.':'WHERE keeps rows that pass every condition joined by AND. ORDER BY changes their order without changing which rows match.')};
}
function labTokens({message,width}){
  const parts=[];
  for(const word of message.match(/[\p{L}\p{N}]+|[^\p{L}\p{N}]/gu)||[]){
    const chars=Array.from(word);
    for(let i=0;i<chars.length;i+=width)parts.push(chars.slice(i,i+width).join(''));
  }
  const tokens=parts.map((piece,i)=>`<span class="lb-piece p${i%4}">${esc(piece.replace(/ /g,'␣').replace(/\n/g,'↵').replace(/\t/g,'⇥'))}</span>`).join('');
  return {screen:`<div class="lb-pair">${labNode('text-search','Characters',Array.from(message).length)}${labNode('brackets','Pieces',parts.length,parts.length>=16?'danger':'good')}</div>
    <div class="lb-tokens">${tokens||'Type something above.'}</div>
    <div class="lb-center">␣ marks a space · ↵ marks a new line</div>`,
    result:'This teaching tokenizer groups letters and digits into pieces of up to '+width+' characters. Punctuation and spaces get their own pieces. Real models use a learned vocabulary, so their token counts will differ.'};
}
function labVectors({repair,bill}){
  const articles=[['A','Repair guide',9,2],['B','Invoice',1,8],['C','Repair costs',8,8],['D','Store hours',2,1]];
  const x=n=>24+n*23,y=n=>210-n*18;
  const ranked=articles.map(([id,label,a,b])=>({id,label,a,b,d:Math.hypot(repair-a,bill-b)})).sort((p,q)=>p.d-q.d);
  const first=ranked[0],tie=first.d===ranked[1].d;
  const graph=`<svg class="lb-plot" viewBox="0 0 280 240" role="img" aria-label="Query at repair ${repair} and billing ${bill}. Nearest article is ${first.label}.">
    ${[0,2,4,6,8,10].map(n=>`<path d="M24 ${y(n)} H254 M${x(n)} 30 V210" stroke="currentColor" opacity=".14"/>`).join('')}
    <g font-size="13" fill="currentColor"><text x="24" y="15">Billing</text><text x="187" y="232">Repair</text><text x="5" y="34">10</text><text x="9" y="214">0</text><text x="246" y="232">10</text></g>
    ${ranked.map(({id,a,b,d})=>`<line x1="${x(a)}" y1="${y(b)}" x2="${x(repair)}" y2="${y(bill)}" stroke="var(--accent)" stroke-width="2" stroke-dasharray="4 3" opacity="${d===first.d?1:.25}"/>
      <circle cx="${x(a)}" cy="${y(b)}" r="5" fill="var(--accent)"/><text x="${x(a)+8}" y="${y(b)-6}" fill="currentColor" font-size="14">${id}</text>`).join('')}
    <circle cx="${x(repair)}" cy="${y(bill)}" r="10" fill="none" stroke="var(--lb-green)" stroke-width="3"/></svg>`;
  return {screen:`<div class="lb-map">${graph}<div class="stack"><b>Distance from query</b>${ranked.map(({id,label,d})=>`<div class="between ${d===first.d?'lb-hot':''}"><span>${id} · ${label}</span><b>${d.toFixed(2)}</b></div>`).join('')}</div></div>`,
    result:(tie?'Several guides tie at the shortest distance. ':first.label+' is the nearest article. ')+'The ring is your question. A shorter straight line means a closer match in this two-number example.'};
}
function labAgent({step,taken,choice}){
  const declined=choice==='decline', done=step===2, saved=done&&!declined&&!taken;
  const status=done?(saved?'Saved':declined?'Declined':'Slot unavailable'):step===1?'Needs approval':'Draft';
  const nodes=[labNode('bot','Assistant','Move to Tuesday','active'),labNode('user-round','Customer',step===0?'Waiting':step===1?'Choose below':declined?'Declined':'Approved',step===1?'active':''),
    labNode('calendar-check','Booking tool',status,saved?'good':done?'danger':'')];
  return {screen:labFlow(...nodes)+`<div class="lb-code">Central Shop · Free tune-up\nCurrent booking · ${saved?'Tuesday, 2 PM':'Monday, 9 AM'}${step===1?'\nProposed move · Tuesday, 2 PM · No fee':''}</div>`,
    actions:step===0?labAction('Preview change'):step===1?labAction('Keep Monday','decline',true)+labAction('Approve Tuesday','approve'):labAction('Try again','replay'),
    result:!step?'The assistant has prepared a draft. The calendar still shows the original appointment.':step===1?'Check the proposed time before the tool can run. Only an explicit approval lets the app attempt the change.':saved?'The app rechecked availability and saved the new time. It can now send a confirmation.':declined?'No booking tool was called. The Monday appointment stays in place.':'The time filled up between the preview and the save. Keep the original booking and ask the customer to choose a different time.'};
}
function labMeter(value,max){
  return `<div class="lb-meter"><i style="width:${Math.min(100,value/max*100)}%"></i></div>`;
}
function labCloud({traffic,servers,auto}){
  const needed=Math.ceil(traffic/100),n=auto?Math.max(servers,needed):servers;
  const backlog=Math.max(0,traffic-n*100);
  const meters=Array.from({length:n},(_,i)=>{
    const used=Math.floor(traffic/n)+(i<traffic%n?1:0);
    return `<div class="lb-server ${used>100?'lb-danger':''}">${icon('server',22)}<strong>Server ${i+1}</strong>${labMeter(used,100)}<span>${used} / 100</span></div>`;
  }).join('');
  return {screen:`<div class="lb-summary"><div><b>${n}</b> servers</div><div><b>${backlog}</b> waiting / sec</div><div><b>$${(n*.1).toFixed(2)}</b> per hour</div></div>
     <div class="lb-servers">${meters}</div>`,
    result:(backlog?'The queue grows by '+backlog+' requests each second. ':n===needed?'Every request fits with the fewest possible servers. ':'All requests fit with spare capacity. ')+
      'Each simulated server handles 100 requests per second at $0.10 an hour. Scaling is instant here. Real servers need time to start.'};
}
function labDesign({reads,cache,replica}){
  const hits=cache?reads*.75:0, db=reads-hits, capacity=replica?400:200;
  const missed=Math.max(0,db-capacity), served=reads-missed;
  const diagram=labFlow(labNode('monitor','Storefront',reads+' reads / sec','active'),
    labNode('layers',cache?'Cache':'No cache',hits+' served',cache?'good':''),
    labNode('database',replica?'Two databases':'One database',db+' / '+capacity,missed?'danger':'good'));
  return {screen:diagram+`<div class="lb-code">Reads served per second · ${served} / ${reads}${labMeter(served,reads)}${missed} waiting per second</div>`,
    result:(missed?'The database is the bottleneck. ':reads===600&&!replica?'Goal met. The cache handles 450 reads, leaving 150 for one database. ':'This setup handles all incoming reads. ')+
      'Each database serves 200 reads per second. Our cache serves 75% of requests from saved results. When prices change, refresh those results to keep them accurate.'};
}
