// Each option includes the reply, its practical consequence and the coaching note.
// Only the chosen indices need to travel with the learner's saved progress.
function customerChoice(points, line, reply, note) {
  return {points, line, reply, note};
}

const customerCases = [
  {
    title:'Find the urgent tickets', company:'Orbit Desk', name:'Maya Ellis', role:'Support lead',
    topic:'AI evaluation', icon:'messages-square', lesson:'8-8',
    goal:'Help agents spot urgent requests sooner without flooding the review queue.',
    open:'We have 50,000 past support tickets. Can AI sort new messages by topic and get urgent ones answered faster?',
    rounds:[
      {
        ask:'What do you ask Maya first?',
        choices:[
          customerChoice(10,'Which ticket categories cause the most confusion?','Billing and access get mixed up a lot. I’m more worried about what happens while those tickets wait.','You found a sorting problem. Ask who is affected and how long they wait.'),
          customerChoice(20,'Walk me through the last urgent case. Where did the delay happen?','A locked-out store sat in Billing for eight hours before anyone opened the message. We want a first human reply within an hour.','One example uncovered the delay, its impact and a concrete target.'),
          customerChoice(0,'What model should we use for all 50,000 tickets?','I don’t have a model in mind. My team needs a way to tell whether this actually helps.','Choosing a model first leaves the team without a way to judge it.')
        ]
      },
      {
        ask:'How will you make a fair test?',
        choices:[
          customerChoice(20,'Have two agents label a private sample. Reserve recent cases for a final test.','We can remove personal details and have a lead settle disagreements. The recent tickets will stay out of development.','Separate test data helps reveal mistakes on new cases. A second reviewer catches unclear labels.'),
          customerChoice(0,'Use the old queue name as the correct answer for every ticket.','That would mark the store lockout as Billing again. It’s the mistake we want to catch.','Past decisions can contain the exact errors the project needs to fix.'),
          customerChoice(10,'Have an agent review a few urgent examples before the demo.','We can find those. How do we check if ordinary messages get marked urgent too?','Include routine requests so you can estimate the extra work for agents.')
        ]
      },
      {
        ask:'What should agents see in the first version?',
        choices:[
          customerChoice(0,'Move tickets automatically and hide the old queue from agents.','If the model misses a lockout, there’s no second chance to catch it. I need a safer trial.','Keep the original workflow available while you learn which cases the model misses.'),
          customerChoice(10,'Suggest a topic and let agents handle priority as they do now.','That might save typing. Agents would still have to open every message to find an emergency.','A topic label helps routing but leaves the main delay untouched.'),
          customerChoice(20,'Show topic and urgency suggestions beside the original queue. Let agents correct them.','That works for us. We can see the mistakes and still decide who gets a reply first.','Keeping people in control makes errors visible and preserves a fallback.')
        ]
      },
      {
        ask:'We tested two settings on one day’s 100 cases. Ten were urgent. Agents can review 16 extra flags per day. Which setting should we trial?',
        data:[['Setting','Urgent found','Extra flags'],['A','6 of 10','0'],['B','9 of 10','14']],
        choices:[
          customerChoice(10,'Try A first. It adds no unnecessary reviews.','That saves time, but four urgent customers would still be waiting.','A controls the review load. B stays under the cap and catches three more urgent requests.'),
          customerChoice(20,'Try B with human review. It catches nine urgent cases and stays within the limit.','Fourteen extra reviews will fit. Let’s watch the one urgent case we still missed.','Compare missed urgent cases and staff capacity together. Never promise the trial result will hold at full scale.'),
          customerChoice(0,'Treat all 100 cases as urgent so no urgent ticket is missed.','We can’t take on 90 extra reviews. That would put everyone back in the same line.','If every case is urgent, the signal stops helping.')
        ]
      },
      {
        ask:'What result would justify a wider rollout?',
        choices:[
          customerChoice(20,'Compare urgent first replies within one hour to the old queue. Stop if misses or extra reviews exceed agreed limits.','I’ll assign a shift lead to watch both measures during a small trial and switch back if needed.','A measured trial ties technical behavior to customer benefit and gives the team a way out.'),
          customerChoice(0,'Go live now. The model ran successfully on the sample.','Running the test didn’t tell us whether real customers get help faster.','A working demo alone cannot show impact under real traffic.'),
          customerChoice(10,'Track how often agents accept the suggested topic and share a weekly report.','That’s useful for tuning. The directors will ask how long an urgent customer waited.','Adoption is a useful clue. Pair it with the time customers actually wait.')
        ]
      }
    ],
    recovery:{
      ask:'Maya has time for one follow-up before you propose the design. What do you ask?',
      choices:[
        customerChoice(0,'Can we reuse every existing ticket label as the truth?','Some of our slowest cases were labeled incorrectly. I’d hate to repeat that.','Copying historic mistakes makes them invisible in a test.'),
        customerChoice(10,'Which team can help with a small trial?','The morning shift can review cases. They want urgent replies within one hour.','You found an owner and a target. Agree on what counts as urgent before testing.'),
        customerChoice(20,'What makes a case urgent, how fast should you reply and who can verify examples?','Store lockouts stop sales. We aim for a first human reply within an hour. Two agents can label a private test set.','This catches up on the business problem and identifies people who can check the data.')
      ]
    }
  },
  {
    title:'One parcel, two labels', company:'Parcel Wing', name:'Omar Bell', role:'Dispatch manager',
    topic:'API reliability', icon:'package', lesson:'6-8',
    goal:'Keep shipping reliable when a printer or network connection fails.',
    open:'The warehouse paid twice for 12 shipments yesterday. Staff say labels sometimes appear after the screen reports a timeout.',
    rounds:[
      {
        ask:'How do you start diagnosing the duplicates?',
        choices:[
          customerChoice(20,'Can we follow one shipment through the scanner, server and carrier logs?','Shipment 82 reached the carrier. Our scanner timed out, retried and the carrier charged us again.','A shared shipment ID lets you trace one business action across systems.'),
          customerChoice(10,'How often do scanner timeouts happen?','About 30 a day. Only some of them lead to a second label.','The frequency helps size the problem. Trace one duplicate to learn what happened.'),
          customerChoice(0,'Could staff stop tapping Print twice?','The scanner retries by itself. No one touched it the second time.','A repeat request can come from software even when the person tapped once.')
        ]
      },
      {
        ask:'Which identifier should a retry carry?',
        data:[['Time','Event'],['09:02:01','Label request for shipment 82'],['09:02:03','Carrier accepted the order'],['09:02:06','Scanner retried shipment 82']],
        choices:[
          customerChoice(10,'Use the order number for every package in that order.','Some orders ship in two parcels, so those need separate labels.','The identifier needs to match the exact unit of work.'),
          customerChoice(0,'Create a new request ID each time the network retries.','The carrier would see two separate purchases again.','A different ID on each retry hides the fact that the same action is being repeated.'),
          customerChoice(20,'Give each parcel purchase one stable ID. Send that same ID on retries.','The carrier supports purchase IDs and returns the first label if we reuse one.','One stable key represents one purchase. This makes safe retries possible.')
        ]
      },
      {
        ask:'Two scanners submit the same purchase at once. How do you keep both from buying a label?',
        choices:[
          customerChoice(10,'Check our records for a label before contacting the carrier.','What if both scanners check before either one saves the label?','A separate check and write leaves a gap where two requests can slip through.'),
          customerChoice(20,'Reserve the ID once with a unique database rule. Have the other scanner wait for that result.','Good. Our server can show “Printing” until the purchase finishes.','An enforced unique key gives one request the right to start the purchase.'),
          customerChoice(0,'Keep a list of recent labels on each scanner.','The other scanner can’t see the list. A restart would also erase it.','Independent devices need one shared, durable record.')
        ]
      },
      {
        ask:'The carrier accepted a purchase but the reply never arrived. What should an agent do?',
        choices:[
          customerChoice(20,'Check the carrier by purchase ID. Retry only with the same key and flag unresolved cases.','We can check the original purchase and reprint the existing label. The lead can review anything unclear.','A timeout means the outcome is unknown. Recover the result before creating another purchase.'),
          customerChoice(0,'Mark it failed and buy a replacement using a new ID.','That’s how we ended up paying twice.','A missing reply does not prove the purchase failed.'),
          customerChoice(10,'Stop every timed-out request and have staff call the carrier.','It’s safe for a few shipments, but 30 calls a day would slow us down.','Manual checks are a useful fallback. Automate the checks that have a clear answer.')
        ]
      },
      {
        ask:'How should we prove the fix before the holiday rush?',
        choices:[
          customerChoice(0,'Print ten different labels over a stable connection.','That’s how we tested last time. The duplicates appeared during network trouble.','Recreate the original failure when you test a fix.'),
          customerChoice(10,'Test rapid double clicks on one scanner and check that one label prints.','I also need to see the bill after we lose a carrier reply.','Cover simultaneous requests and lost replies, then verify the external charge.'),
          customerChoice(20,'Simulate retries and lost replies on two scanners. Verify one charge per parcel, then pilot on one line.','I’ll compare the carrier bill with our parcel log and pause the trial if another duplicate appears.','Verify the real business effect and limit early exposure.')
        ]
      }
    ],
    recovery:{
      ask:'Omar shares a trace. The first request timed out on the scanner. What can you conclude?',
      data:[['Time','Carrier log'],['09:02:03','Shipment 82 purchased'],['09:02:06','Shipment 82 purchased again']],
      choices:[
        customerChoice(20,'Both requests succeeded. Can the carrier reuse the same purchase ID on a retry?','Yes. Repeating a purchase ID returns the original label. We should keep that ID for the life of each parcel purchase.','You distinguished a lost reply from a failed purchase and found the carrier’s retry rule.'),
        customerChoice(0,'The timeout means no purchase happened. We should generate a new ID.','The bill shows two charges for that parcel. A new ID would create another purchase.','The carrier log is stronger evidence than the scanner’s timeout.'),
        customerChoice(10,'Can we give the scanner a longer timeout?','That might reduce retries. The carrier also accepts a stable ID per parcel purchase.','A longer wait may reduce the frequency but cannot make retries safe by itself.')
      ]
    }
  },
  {
    title:'The missing evening sales', company:'Northstar Market', name:'Imani Reed', role:'Store analyst',
    topic:'Data quality', icon:'chart-column-big', lesson:'7-9',
    goal:'Make the daily dashboard agree with the register and explain the difference.',
    open:'Our register closed with 120 sales on Tuesday. The dashboard only shows 108. The data team wants to rerun the whole month.',
    rounds:[
      {
        ask:'Where do you look first?',
        choices:[
          customerChoice(0,'Can I add 12 sales to Tuesday’s dashboard total?','I need to trust tomorrow’s report too. I can’t explain an adjustment without records.','A manual correction hides the source of the discrepancy.'),
          customerChoice(10,'Can you send the sales totals from the other stores?','This only happens at our new western store. I have the individual receipts if they help.','Comparing stores narrows the search. Checking actual receipts can pinpoint the cause.'),
          customerChoice(20,'Can we compare receipt IDs for Tuesday and check how each report defines a day?','All 12 missing IDs appear in Wednesday’s report. The register uses store time and the warehouse stores UTC.','Matching the same receipts across reports reveals a time boundary problem.')
        ]
      },
      {
        ask:'Which business day should receipt 701 count toward at this store?',
        data:[['Clock','Recorded time'],['Store','Tuesday 20:30'],['UTC','Wednesday 03:30']],
        choices:[
          customerChoice(20,'Tuesday. Confirm that the store closes its reporting day at local midnight.','Correct. The finance team compares each store with its own local calendar day.','The agreed business day determines how to group the event.'),
          customerChoice(10,'Wednesday in the warehouse, with a separate note showing the store time.','That makes the mismatch easier to explain. It still leaves our daily dashboard wrong.','Documenting the mismatch alone leaves the user without a consistent metric.'),
          customerChoice(0,'Use the day we imported the file, so late deliveries count when they arrive.','A delivery delay would change the day of a sale. Finance needs the day the buyer paid.','The time you receive data and the time an event happened serve different purposes.')
        ]
      },
      {
        ask:'How should we build the report for every store?',
        choices:[
          customerChoice(0,'Convert the UTC timestamp to a date first. Then apply the store offset.','The date has no time left. How would you tell which receipts crossed midnight?','Keep the time until after you translate it into the store’s local time.'),
          customerChoice(20,'Keep the original UTC time. Convert to the store’s named time zone before grouping by date.','We already have each location’s time zone. That also covers the changing offset during the year.','A named zone handles seasonal changes. Preserving the original time lets you audit the calculation.'),
          customerChoice(10,'Subtract seven hours from every receipt at the new store.','Our offset changes during the year. That could work this week and fail later.','A fixed offset misses changes in local clock rules.')
        ]
      },
      {
        ask:'A test run produces these counts. How would you check that all 12 sales moved correctly?',
        data:[['Report','Tuesday','Wednesday'],['Old','108','105'],['Updated','120','93']],
        choices:[
          customerChoice(10,'Check that both versions contain 213 sales across the two days.','That’s reassuring. Can two receipts still be swapped or duplicated?','Total counts can hide a duplicate and a missing row. Compare the identifiers too.'),
          customerChoice(0,'Approve the change because Tuesday now matches 120.','What about the 12 Wednesday sales that disappeared?','Check both sides of a date boundary.'),
          customerChoice(20,'Match receipt IDs and amounts to the register for both dates. Verify the same 12 IDs moved once.','The 12 IDs and amounts match. Wednesday also balances, and no receipt appears twice.','Row-level checks and total amounts catch errors that a single count can hide.')
        ]
      },
      {
        ask:'What’s your handoff plan for the finance team?',
        choices:[
          customerChoice(20,'Preview changed dates with Finance, rerun the affected range, then alert on future mismatches.','I’ll sign off on the comparison and add the local-day definition to our report.','Confirm the scope and ownership before changing historical data.'),
          customerChoice(10,'Fix future reports and send Finance the formula now.','That helps next week. The monthly report still includes incorrect dates.','A change to future reports leaves the historical issue open.'),
          customerChoice(0,'Overwrite every store’s historical reports immediately.','Several stores already closed their books. I need to review which reports would change.','Large corrections need a preview and a way to restore the previous view.')
        ]
      }
    ],
    recovery:{
      ask:'Imani finds one missing receipt in Wednesday’s report. What would you check next?',
      data:[['Clock','Receipt 701'],['Store','Tuesday 20:30'],['UTC','Wednesday 03:30']],
      choices:[
        customerChoice(10,'Compare daily totals across a longer period.','The month adds up. The register uses local midnight, while the dashboard groups by UTC date.','A longer period can hide a boundary error. Check the receipts near midnight.'),
        customerChoice(20,'Find the other 11 IDs on Wednesday and confirm which local day Finance expects.','All 12 moved to Wednesday. Finance expects each store’s local day, so Tuesday is correct for receipt 701.','You confirmed both the cause and the intended definition.'),
        customerChoice(0,'Remove that receipt from Wednesday and see if a rerun restores it.','The original data is correct. We need to keep the receipt and show the store’s local date.','Preserve source records while you investigate the calculation.')
      ]
    }
  },
  {
    title:'A slow checkout release', company:'Sunset Pass', name:'Jon Li', role:'Ticketing director',
    topic:'Incident response', icon:'gauge', lesson:'11-9',
    goal:'Protect ticket buyers during a release and make a clear call under pressure.',
    open:'A concert goes on sale in 30 minutes. Our new seat map is live for 10% of shoppers. A few people say checkout feels slow.',
    rounds:[
      {
        ask:'How do you respond in the first minute?',
        choices:[
          customerChoice(10,'Check the average checkout time across all shoppers.','The overall average barely moved. The complaints are still coming in.','A small rollout can hide a big problem in a global average.'),
          customerChoice(20,'Pause expansion. Compare errors and slow checkouts for the new and old versions.','I’ve paused the rollout. One in twenty checkouts on the new version takes more than six seconds.','Pausing limits harm. Separating the groups makes a small rollout measurable.'),
          customerChoice(0,'Expand to half the shoppers to collect more examples before the sale.','I’ll keep the rollout at 10%. We already have enough traffic to compare both groups.','Expanding before checking impact puts more users at risk.')
        ]
      },
      {
        ask:'Our limit is 2% failed checkouts. The previous version still works. What’s your call?',
        data:[['Version','Failures','Attempts'],['Old','10','1,000'],['New','7','100']],
        choices:[
          customerChoice(0,'Keep the new version. Seven failures is fewer than ten.','The new version had a tenth of the traffic. Its failure rate is seven times higher.','Compare failures per attempt when group sizes differ.'),
          customerChoice(10,'Keep it at 10% while we investigate the slowest request.','We’d keep exposing shoppers to a 7% failure rate during the investigation.','A limited rollout still affects real users. The agreed limit has been crossed.'),
          customerChoice(20,'Switch back. The new version fails 7% of attempts versus 1% on the old version.','We’re switching back now. I need a quick way to tell when shoppers are safe.','A clear threshold lets the team act quickly under pressure.')
        ]
      },
      {
        ask:'The team switches back to the old version. How do you confirm recovery?',
        choices:[
          customerChoice(20,'Complete a test purchase, check payment and seat records, then verify error rates and wait times.','Our test produced one seat and one payment. Checkout failures are back to 1%, and the long waits have cleared.','Verify both the customer journey and the system’s measurements.'),
          customerChoice(10,'Check that every server is on the previous release.','The servers look right. How do I know a customer can still buy a seat?','A deployment check is useful. Also verify the outcome that users care about.'),
          customerChoice(0,'Treat the rollback message as proof that sales are healthy.','That only tells us the command finished. We’re still checking purchases.','A successful rollback command does not prove the service recovered.')
        ]
      },
      {
        ask:'A trace shows that the new seat map waited on a slow thumbnail service. Seat availability stayed fast. What fix do you propose?',
        choices:[
          customerChoice(10,'Cache thumbnails for popular seats before a sale.','That might help, but brand-new seats can still hit the slow service.','Caching reduces repeated work. A fallback still matters on a cache miss.'),
          customerChoice(20,'Use a placeholder when the image is late. Always check live availability before selling a seat.','A missing picture is acceptable. A seat must never be sold twice.','A nonessential feature can fail gracefully while a critical check remains required.'),
          customerChoice(0,'Reuse yesterday’s seat availability to make the whole page faster.','We can’t sell seats based on yesterday’s inventory.','A faster page is a poor trade if two customers buy the same seat.')
        ]
      },
      {
        ask:'Support wants an update and Engineering wants to retry the release. What do you tell them?',
        choices:[
          customerChoice(10,'Send the trace to Engineering and let Support know we’re investigating.','Can you add what buyers experienced and when we will update them?','Give support a clear statement of impact and a time for the next update.'),
          customerChoice(0,'Announce a permanent fix and retry for all shoppers during the concert sale.','We’ve restored the old version. No one has tested the fix under heavy traffic.','Distinguish recovery from a verified fix.'),
          customerChoice(20,'Report the impact and recovery evidence. Name an owner to test under load and retry with a small group after the sale.','I’ll share the status now. Our release lead will report back after the test and use the same stop rule.','A useful handoff names the owner, the next check and the conditions for stopping.')
        ]
      }
    ],
    recovery:{
      ask:'Jon pauses expansion and shares the rates below. The agreed stop limit is 2%. What should happen now?',
      data:[['Version','Failed checkouts'],['Old','1%'],['New','7%']],
      choices:[
        customerChoice(20,'Switch back to the healthy release now and keep the trace for later investigation.','Agreed. I’ll let support know we’re restoring the old map.','You acted on the threshold while keeping evidence for the investigation.'),
        customerChoice(0,'Continue the rollout because most checkouts still work.','The agreed stop limit is already exceeded. Our release lead is rolling back.','Set stop conditions before the launch and honor them under pressure.'),
        customerChoice(10,'Investigate for another ten minutes before deciding.','We can capture the trace now and investigate after we restore the old version.','Preserve evidence quickly while minimizing the time customers remain affected.')
      ]
    }
  }
];

// A weak opening changes the next question into a chance to recover.
// Rebuild the conversation from valid choices, including after a page refresh.
function customerHistory(id) {
  const scenario = customerCases[id];
  const record = state.career.customers[id] || {};
  const answers = [];
  const turns = [];
  let score = 0;
  let round = scenario.rounds[0];
  if (Array.isArray(record.answers)) {
    for (const pick of record.answers.slice(0,scenario.rounds.length)) {
      if (!Number.isInteger(pick) || !round.choices[pick]) break;
      const choice = round.choices[pick];
      answers.push(pick);
      turns.push({round,choice});
      score += choice.points;
      round = turns.length === 1 && choice.points < 20
        ? scenario.recovery : scenario.rounds[turns.length];
    }
  }
  const best = Number.isInteger(record.best) && record.best >= 0 && record.best <= 100
    ? record.best : null;
  return {answers, turns, score, best, round};
}

function customerAnswer(id, step, pick) {
  if (!Number.isInteger(id) || !customerCases[id]) return;
  const progress = customerHistory(id);
  if (progress.turns.length !== step || !Number.isInteger(pick)) return;
  const choice = progress.round?.choices[pick];
  if (!choice) return;
  const record = {answers:[...progress.answers,pick]};
  if (progress.best !== null) record.best = progress.best;
  if (record.answers.length === customerCases[id].rounds.length) {
    record.best = Math.max(progress.best || 0, progress.score + choice.points);
  }
  state.career.customers[id] = record;
  save();
  render();
  document.getElementById('customerNow')?.focus();
}

function customerReplay(id) {
  if (!Number.isInteger(id) || !customerCases[id]) return;
  const progress = customerHistory(id);
  if (progress.round) return;
  state.career.customers[id] = {answers:[],best:progress.best};
  save();
  render();
  document.getElementById('customerNow')?.focus();
}

function customerFace(scenario) {
  const initials = scenario.name.split(' ').map(word=>word[0]).join('');
  return `<div class="row"><span class="customerFace" aria-hidden="true">${initials}</span>
    <div><strong>${scenario.name}</strong><small>${scenario.role} · ${scenario.company}</small></div></div>`;
}

function customerTable(round) {
  if (!round.data) return '';
  const [columns,...rows] = round.data;
  return `<table class="customerTable"><thead><tr>${columns.map(key=>`<th scope="col">${key}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(row=>`<tr>${row.map(item=>`<td>${item}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}

function customerList() {
  return careerHead('Customer simulations','Practice a customer call. Each reply changes the conversation. Make five decisions, then review what worked and try a different approach.') +
    '<div class="two customerDeck">' + customerCases.map((scenario,id)=>{
      const {answers,round,best} = customerHistory(id);
      const action = !round ? 'Review debrief' : answers.length ? 'Resume call' : 'Start call';
      return `<a class="panel card customerCard customerTone${id}" href="#customers/${id}">
        <div class="between"><div class="row"><span class="boxIcon">${icon(scenario.icon,22)}</span>${scenario.topic}</div>
        <small>${best !== null ? 'Best '+best+'/100' : answers.length ? answers.length+'/5 decisions' : '5 decisions'}</small></div>
        <h2>${scenario.title}</h2><p>${scenario.goal}</p>
        <div class="between">${customerFace(scenario)}<span class="textlink">${action}</span></div></a>`;
    }).join('') + '</div>';
}

function customerDebrief(id, progress) {
  const scenario = customerCases[id];
  const {score,best,turns} = progress;
  const missed = turns.find(turn=>turn.choice.points < 20);
  const next = customerCases.findIndex((_,i)=>i !== id && customerHistory(i).best === null);
  return `<section class="customerReport">
    <div class="panel customerResult" id="customerNow" tabindex="-1">
      <div class="customerScore" style="--total:${score}%"><div><b>${score}</b><small>out of 100</small></div></div>
      <div><div class="eyebrow">Call complete · Best ${best ?? score}/100</div>
      <h2>${score===100?'Every decision earned full marks':score>=80?'A solid customer conversation':'Another practice call will help'}</h2>
      <p>${missed ? 'Next time, start here. '+missed.choice.note : 'Try explaining your plan out loud in one minute. Name the customer’s goal, the risk and how you will know the change helped.'}</p>
      <div class="row customerActions">
        <button class="primary" onclick="customerReplay(${id})">${icon('rotate-ccw',16)} Replay call</button>
        <a class="secondary" href="${next < 0 ? '#career' : '#customers/'+next}">${next < 0 ? 'Career Lab' : 'Next simulation'}</a>
        <a class="textlink" href="#lesson/${scenario.lesson}">Review related lesson</a>
        ${id===0?'<a class="textlink" href="#practicum">Try Maya’s final practicum</a>':''}
      </div></div>
    </div>
    <h2 class="section">Decision review</h2>
    <p>Each reply earns 20 points for handling the main risk, 10 for partial progress or 0 for overlooking the risk. Aim for 80 out of 100. Your best score stays saved.</p>
    <div class="stack">${turns.map(({round,choice},i)=>{
      const ideal = round.choices.find(item=>item.points===20);
      return `<section class="panel customerRecord">
        <div class="between"><strong>Decision ${i+1}</strong><span class="${choice===ideal?'customerFull':'muted'}">${choice.points} / 20</span></div>
        <p><b>${scenario.name.split(' ')[0]}</b> · ${i ? turns[i-1].choice.reply : scenario.open}</p>
        <h3>${round.ask}</h3>${customerTable(round)}
        <p><b>You</b> · ${choice.line}</p><p><b>Reply</b> · ${choice.reply}</p>
        <div class="customerNote">${choice.note}${choice===ideal?'':`<p><b>Try saying</b> · ${ideal.line}</p>`}</div>
      </section>`;
    }).join('')}</div></section>`;
}

function customersPage(id) {
  if (typeof id !== 'string' && typeof id !== 'number') return customerList();
  if (!/^[0-3]$/.test(String(id))) return customerList();
  const index = Number(id);
  const scenario = customerCases[index];
  const progress = customerHistory(index);
  const {round,turns} = progress;
  const last = turns.at(-1)?.choice;
  const header = `<a class="back" href="#customers">${icon('messages-square',17)} All customer simulations</a>
    <div class="pagehead"><h1>${scenario.title}</h1></div>`;
  if (!round) return header + customerDebrief(index,progress);

  return header + `<div class="customerCall customerTone${index}">
    <section class="panel customerThread" id="customerNow" tabindex="-1">
      <div class="between">${customerFace(scenario)}<small>Decision ${turns.length+1} of 5</small></div>
      <div class="customerSteps" aria-hidden="true">${scenario.rounds.map((_,i)=>`<i class="${i < turns.length?'made':i===turns.length?'current':''}"></i>`).join('')}</div>
      ${last?`<div class="customerLine"><small>You</small>${last.line}</div>`:''}
      <div class="customerLine customerReply"><small>${scenario.name}</small>${last ? last.reply : scenario.open}</div>
      <h2>${round.ask}</h2>${customerTable(round)}
      <div class="stack customerOptions">${round.choices.map((choice,i)=>`<button onclick="customerAnswer(${index},${turns.length},${i})">
        <span aria-hidden="true">${'ABC'[i]}</span>${choice.line}</button>`).join('')}</div>
    </section>
    <aside class="panel customerBrief">
      <h2 class="row">${icon('notebook-text',20)} Call brief</h2><p>${scenario.goal}</p>
      <small>Choose the reply you would give. Aim for 80 out of 100. You can leave and resume the call from this step.</small>
      ${turns.length ? `<details><summary>Read the conversation</summary>
        <p><b>${scenario.name}</b> · ${scenario.open}</p>
        ${turns.map(({choice})=>`<p><b>You</b> · ${choice.line}</p><p><b>${scenario.name}</b> · ${choice.reply}</p>`).join('')}
      </details>`:''}
      <a class="textlink" href="#career">Back to Career Lab</a>
    </aside>
  </div>`;
}
