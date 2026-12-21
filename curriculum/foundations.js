// The pantry is a fictional client. All sample numbers are for practice.
Object.assign(window.lessons, {
  1: [
    {
      title: 'What does an FDE do?',
      minutes: 8,
      intro: 'A forward deployed engineer (FDE) works alongside customers to find a problem, build a solution and check that it helps. Your first customer is Cedar Pantry. Two families arrived for the same pickup slot yesterday, and the coordinator wants a new app.',
      steps: [
        'Watch a booking. A volunteer checks a paper list, promises a time by phone, then enters it online after the call.',
        'Test the smallest useful change. Try having one volunteer reserve a time on the shared calendar while the family is still on the phone.',
        'Check the result with the team. Count extra bookings and watch how long callers wait. A slower phone line could create another problem.'
      ],
      flow: ['Listen', 'Observe a pickup', 'Try a change', 'Measure the result'],
      question: 'The coordinator wants a mobile app by Friday. What should you do first?',
      choices: ['Choose a mobile framework', 'Ask to walk through yesterday’s double booking', 'Set a target for app downloads'],
      answer: 1,
      why: 'The walkthrough reveals where the two promises happened. An app might help, but you need to know which step it would change.',
      task: 'Write a three-sentence reply to the coordinator. Name the problem, suggest a first step and say how you will check for improvement.',
      hint: 'Picture a family arriving to find its time taken. What would change for that family?',
      lang: 'text',
      starter: '',
      solution: 'Two families were promised the same time. Could we replay those two bookings with the volunteers today? We can track how often a family arrives without an available slot before and after a small trial.',
      expected: ''
    },
    {
      title: 'Ask questions that reveal the work',
      minutes: 10,
      intro: 'A discovery interview helps you understand how people actually do their jobs. An open question invites a story, while a leading question nudges someone toward your preferred solution.',
      steps: [
        'Start with a recent event. Ask “What happened on your last pickup call?” A specific story is easier to check than a guess about a typical day.',
        'Follow the details. When a volunteer says “I updated the list,” ask which list, when, and who else could see the change.',
        'Read back what you heard. “The website stays open while you write on paper. Did I get that right?” Give the volunteer room to correct you.'
      ],
      flow: ['Recent event', 'Follow-up question', 'Confirm the story'],
      question: 'Which question is least likely to steer the volunteer toward your own idea?',
      choices: ['Would automatic alerts make this easier?', 'Should we get rid of the paper list?', 'Can you show me the last time you had to change a booking?'],
      answer: 2,
      why: 'A real example can uncover causes you never thought to ask about. Both other questions already suggest a fix.',
      task: 'The volunteer says, “We usually catch mistakes in time.” Write two follow-up questions and one sentence that checks your understanding.',
      hint: 'Ask about the most recent mistake and what made it visible.',
      lang: 'text',
      starter: '',
      solution: 'Can you walk me through the last mistake you caught? What was the first sign that something was wrong? It sounds like you compare two lists before pickup starts. Is that right?',
      expected: ''
    },
    {
      title: 'Map the path of one booking',
      minutes: 12,
      intro: 'A workflow map shows who does what and where information moves. Trace one booking from the first request to the final confirmation. Look for places where a copy of the information can fall behind.',
      steps: [
        'At 09:00 a volunteer sees one opening on the website and writes a phone booking on paper. The website still shows one opening.',
        'At 09:02 another family takes that opening online. Their email confirms the booking before anyone enters the paper note.',
        'At 09:05 the volunteer types the phone booking into the system. The five-minute gap is a useful place to investigate.'
      ],
      flow: ['09:00 phone request', 'Paper note', '09:02 web booking', '09:05 late update'],
      question: 'Where did the two views of availability first disagree?',
      choices: ['When the first promise went on paper only', 'When both families arrived', 'When the team counted the day’s pickups'],
      answer: 0,
      why: 'The first promise changed real availability immediately, but the website continued to advertise the opening.',
      task: 'Map the same process for a cancellation. A family cancels by phone at noon, a volunteer erases a paper note and the website updates at 14:00. Identify who loses out during that gap.',
      hint: 'Track which system thinks the slot is taken and which person needs to see it.',
      lang: 'text',
      starter: '',
      solution: 'At noon the family calls, the volunteer frees the paper slot and the website still shows it as taken. Until 14:00 a family searching online misses a real opening.',
      expected: ''
    },
    {
      title: 'Choose a measurable goal',
      minutes: 12,
      intro: 'A baseline is a measurement you take before changing anything. A rate compares events against the total number of opportunities, which makes it useful when the pantry handles a different number of bookings each week.',
      steps: [
        'Agree on the event. Count each confirmed booking beyond a slot’s capacity once. Two promises for one space means one extra booking.',
        'Divide extra bookings by all confirmed bookings and multiply by 100. Six extras out of 200 confirmations gives a 3% baseline.',
        'Set a target and a second check. Aim for under 1% over the next two weeks while keeping the average call under four minutes.'
      ],
      flow: ['6 extra bookings', '200 confirmations', '6 ÷ 200 × 100', '3% baseline'],
      question: 'A busy week has eight extra bookings out of 400 confirmations. What is the rate?',
      choices: ['0.2%', '2%', '8%'],
      answer: 1,
      why: 'Eight divided by 400 is 0.02. Multiplying by 100 gives 2%. The count rose from six to eight while the rate fell.',
      task: 'A trial has three extras out of 250 confirmations and an average call time of 3.5 minutes. Write a short update against both targets.',
      hint: 'Compare 3 ÷ 250 × 100 with 1%. Check the call time separately.',
      lang: 'text',
      starter: '',
      solution: 'Extra bookings fell from 3% to 1.2%, which is still above the goal of under 1%. The average call stayed below four minutes. We should investigate the three remaining cases before expanding.',
      expected: ''
    },
    {
      title: 'Scope a pilot you can finish',
      minutes: 10,
      intro: 'A pilot is a limited trial with real users. Its scope tells everyone which people, actions and locations are included. Pick a small slice that still tests the suspected cause.',
      steps: [
        'Choose one branch and one busy pickup period. Include both phone and website requests because those channels compete for the same slots.',
        'Build the smallest complete path. Check availability, reserve a slot and tell the family whether it succeeded.',
        'List what can wait. A new logo and reminder emails will not tell you whether both channels can safely share a calendar.'
      ],
      flow: ['One branch', 'Both channels', 'Shared reservation', 'Two-week review'],
      question: 'Which pilot best tests whether sharing a calendar stops conflicting promises?',
      choices: ['Redesign the website at all branches', 'Test reminders for online users', 'Use one reservation service for phone and web bookings at one branch'],
      answer: 2,
      why: 'Both channels must take part to test the suspected cause. Limiting the branch keeps training and support manageable.',
      task: 'Write a pilot brief with a location, a time limit, a core feature, something you will postpone and a success measure.',
      hint: 'Use one sentence for the trial and another for what you will measure.',
      lang: 'text',
      starter: '',
      solution: 'For two weeks, East Branch volunteers and website visitors will reserve Tuesday pickups through one calendar. We will postpone reminder emails and check whether extra bookings drop below 1% without longer calls.',
      expected: ''
    },
    {
      title: 'Turn a promise into a test',
      minutes: 12,
      intro: 'Acceptance criteria describe what a working feature must do in terms a customer can check. A simple test has a starting situation, an action and an observable result.',
      steps: [
        'Given a slot with one place left, when a volunteer reserves it, then the family gets a confirmation and the slot shows zero openings.',
        'Check the boundary. Given a full slot, when someone tries to book it, then they see an alternative and the booking count stays unchanged.',
        'Check uncertainty. If the screen loses its connection after sending a request, show “Checking booking” until the service confirms the outcome.'
      ],
      flow: ['Starting state', 'User action', 'Visible result', 'Saved result'],
      question: 'Which requirement could a volunteer test without asking what it means?',
      choices: ['A full slot offers the next available time and creates no booking', 'Make booking feel seamless', 'Improve the reservation experience'],
      answer: 0,
      why: 'The first requirement names the starting state, the screen result and what should happen to the saved records.',
      task: 'Write two tests for cancellation. Cover a valid booking and a second cancellation of the same booking.',
      hint: 'The slot has zero openings at the start. How many openings should it have after each action?',
      lang: 'text',
      starter: '',
      solution: 'Given a full slot, cancelling a confirmed booking should show “Cancelled” and make one place available. Cancelling that same booking again should show “Already cancelled” and leave exactly one place open.',
      expected: ''
    },
    {
      title: 'Protect the last pickup slot',
      minutes: 14,
      intro: 'A race condition happens when the outcome depends on which action finishes first. Two people can both see the last place before either booking is saved, even with a shared calendar.',
      steps: [
        'Pause the timeline. Ana checks and sees one place. Before Ana saves, Ben also sees one. Both screens think a booking should work.',
        'Move the decision to the database. Have it check for capacity and reserve a place together as one protected operation. Only one request can claim the last place.',
        'Send a confirmation only for the request that got the place. Give the other family a clear option to choose another time.'
      ],
      flow: ['Two requests', 'One protected check', 'One confirmation', 'One alternative'],
      question: 'Why can two people still claim the last slot if you disable the button after a click?',
      choices: ['Disabled buttons always send requests', 'Each person has a separate screen and can click once', 'The two people must share a password'],
      answer: 1,
      why: 'A button affects one screen. The shared reservation service needs to enforce the limit across all screens.',
      task: 'Design a test with two browser tabs and one opening. Describe the screen results and the final booking count you expect.',
      hint: 'Check both tabs before refreshing either one, then check the saved list.',
      lang: 'text',
      starter: '',
      solution: 'Open the same last slot in two tabs. Submit both requests together. One tab should confirm and the other should offer a different time. The saved list should have exactly one new booking and zero openings.',
      expected: ''
    },
    {
      title: 'Give each role the right access',
      minutes: 11,
      intro: 'Authentication tells the app who is signed in. Authorization decides what that person can do. A useful starting point is to give each person only the access needed for their work.',
      steps: [
        'A family needs to view and cancel its own bookings. It needs the available times, without the names of other families.',
        'A volunteer needs the pickup list for the assigned branch. A manager may need totals across branches without individual contact details.',
        'Check access on the service for each request. Hiding a menu keeps a screen tidy, but the service still needs to enforce who can see each record.'
      ],
      flow: ['Sign in', 'Identify role', 'Check ownership', 'Return allowed data'],
      question: 'A coordinator needs the number of pickups per branch. What should the report contain?',
      choices: ['Every family’s phone number', 'Full booking histories and notes', 'Branch names and pickup totals'],
      answer: 2,
      why: 'The coordinator can answer the stated question from totals alone. Personal details add no value to this report.',
      task: 'A driver needs to deliver boxes today. List the fields they need, one field to leave out and when their access should end.',
      hint: 'Consider only the driver’s assigned route and what they need to complete each delivery.',
      lang: 'text',
      starter: '',
      solution: 'Show today’s assigned stop addresses, delivery windows and box counts. Leave out past pickup records. End access to the route when the shift finishes.',
      expected: ''
    },
    {
      title: 'Release in small steps',
      minutes: 12,
      intro: 'A rollout is how a change reaches users. A rollback is a planned way to return to a working version if something goes wrong. Decide in advance who can pause a release and how to protect bookings already made.',
      steps: [
        'Rehearse with sample records first. Confirm a booking, cancel it and ask a volunteer to find the saved result without coaching.',
        'Start with one shift. Watch failed confirmations and call times. Agree that two missing confirmations in a row will pause the trial.',
        'If the pause rule fires, stop new requests, reconcile pending bookings with the saved list and switch back to a tested process. Tell the shift lead what changed.'
      ],
      flow: ['Rehearse', 'Start one shift', 'Monitor results', 'Continue or pause'],
      question: 'Two confirmations go missing in a row. What should happen under this rollout plan?',
      choices: ['Pause and check which reservations were saved', 'Ask both families to submit again immediately', 'Expand to another branch to gather more data'],
      answer: 0,
      why: 'The agreed pause rule has been reached. A missing confirmation can hide a successful booking, so check the saved records before retrying.',
      task: 'Write a short incident update for the shift lead. Include the symptom, immediate action, and the time of the next update.',
      hint: 'Separate what you know from what you are still checking. Avoid guessing at the cause.',
      lang: 'text',
      starter: '',
      solution: 'Two families did not receive confirmations. We paused new bookings and are checking the saved list before anyone submits again. Please hold new requests and expect an update at 10:30.',
      expected: ''
    },
    {
      title: 'Show the impact and hand over',
      minutes: 15,
      intro: 'Adoption measures how often people actually use the new process. Pair it with a customer outcome so you can explain both whether the team used your solution and whether their work improved.',
      steps: [
        'Count usage. If volunteers used the new process on 90 of 100 eligible calls, adoption was 90%. Ask what happened on the remaining ten.',
        'Compare the outcome. One extra booking out of 200 is 0.5%, down from 3%. That is a drop of 2.5 percentage points. A short pilot still needs follow-up.',
        'Hand over the work. Give the shift lead a one-page guide, a contact for missing confirmations and a date to review next week’s figures.'
      ],
      flow: ['Check usage', 'Compare rates', 'Explain limits', 'Name the owner'],
      question: 'What is the clearest evidence that the pilot helped customers?',
      choices: ['The team shipped five updates', 'Extra bookings fell from 3% to 0.5% during the pilot', 'The dashboard has a new chart'],
      answer: 1,
      why: 'The rate measures the problem families experienced. Code changes and charts are work completed, but they cannot show that fewer slots were overbooked.',
      task: 'Write a four-sentence portfolio summary. Use the pilot numbers above, explain one limit and name the next step for the shift lead.',
      hint: 'Include the original problem, what changed, the measured result and a follow-up. Label the case as a simulation.',
      lang: 'text',
      starter: '',
      solution: 'In a simulated pantry pilot, phone and online reservations sometimes promised the same slot. We gave both channels one reservation service. Extra bookings fell from 3% to 0.5% during the trial, but we tested one branch only. The shift lead will review the ten calls that skipped the new process before expanding.',
      expected: ''
    }
  ],
  2: [
    {
      title: 'Count openings with variables',
      minutes: 10,
      intro: 'JavaScript lets you give a value a name and reuse it. At Cedar Pantry the pickup room has a fixed capacity, while the number of confirmed bookings changes throughout the day.',
      steps: [
        'Write const capacity = 12; to name a number that you do not plan to reassign. Use let booked = 7; for a count that will change.',
        'A new reservation arrives. The line booked = booked + 1; reads the old count, adds one, then saves the result back into booked.',
        'Use console.log(capacity - booked); to see the remaining openings. With 12 places and eight bookings, the console prints 4.'
      ],
      flow: ['12 places', '7 bookings', '1 new booking', '4 openings'],
      question: 'Which line can be followed by booked = booked + 1; without reassigning a constant?',
      choices: ['const booked = 7;', 'let booked = 7;', 'const booked = "7";'],
      answer: 1,
      why: 'The let declaration allows a new value to be assigned. Reassigning a const name raises an error.',
      task: 'Two new bookings arrive. Update booked, then print the number of openings left. Use the variables so the math still works tomorrow.',
      hint: 'Add 2 to booked before subtracting it from capacity.',
      lang: 'js',
      starter: 'const capacity = 14;\nlet booked = 8;\n\n// Add two bookings here.\nconsole.log(capacity - booked);',
      solution: 'const capacity = 14;\nlet booked = 8;\n\nbooked = booked + 2;\nconsole.log(capacity - booked);',
      expected: '4'
    },
    {
      title: 'Build a readable status message',
      minutes: 9,
      intro: 'A string is text inside quotes. JavaScript can join strings with the + operator. When one side is text, + often turns the other side into text too, so do the math before building your message.',
      steps: [
        'Put labels inside quotes. The line const branch = "East"; stores the word East. Writing branch without quotes reads its value.',
        'Try "East" + " has " + 4. The result is the text “East has 4”. The spaces are part of the middle string.',
        'Compare "Total " + 2 + 3 with "Total " + (2 + 3). The first gives “Total 23” and the second gives “Total 5” because the parentheses run first.'
      ],
      flow: ['Read counts', 'Do the math', 'Join the text', 'Print the message'],
      question: 'What does console.log("Slots " + (3 + 2)); print?',
      choices: ['Slots 5', 'Slots 32', '5 Slots'],
      answer: 0,
      why: 'The parentheses add two numbers before JavaScript joins the result to the label.',
      task: 'Print exactly “West has 5 openings” using the branch name and the difference between capacity and booked.',
      hint: 'Calculate a number called open first. Join branch, " has ", open and " openings".',
      lang: 'js',
      starter: 'const branch = "West";\nconst capacity = 12;\nconst booked = 7;\n\n// Build the message.\nconsole.log(branch);',
      solution: 'const branch = "West";\nconst capacity = 12;\nconst booked = 7;\n\nconst open = capacity - booked;\nconsole.log(branch + " has " + open + " openings");',
      expected: 'West has 5 openings'
    },
    {
      title: 'Make decisions with if and else',
      minutes: 11,
      intro: 'A condition is an expression that gives true or false. An if statement runs a block of code when its condition is true. An else block handles the other possibility.',
      steps: [
        'Compare the numbers. The test booked < capacity asks whether at least one space remains. The test booked === capacity asks whether they are exactly equal.',
        'Place the true path inside braces. For example, if (booked < capacity) { console.log("Open"); } prints Open only when there is space.',
        'Add else { console.log("Full"); } for the other path. Check equality carefully. A room with ten places and ten bookings has zero openings.'
      ],
      flow: ['Read the counts', 'Below capacity?', 'Open or full'],
      question: 'Which condition correctly allows a booking only while there is space?',
      choices: ['booked <= capacity', 'booked === capacity', 'booked < capacity'],
      answer: 2,
      why: 'The strict less-than check is false at exactly full capacity. Using <= would let an extra booking through.',
      task: 'Fix the boundary bug. Print “Waitlist” when a slot is full or over capacity and “Confirm” otherwise. Try changing booked to 9, then restore it to 10.',
      hint: 'The current test also accepts equality. Remove that possibility.',
      lang: 'js',
      starter: 'const capacity = 10;\nconst booked = 10;\n\nif (booked <= capacity) {\n  console.log("Confirm");\n} else {\n  console.log("Waitlist");\n}',
      solution: 'const capacity = 10;\nconst booked = 10;\n\nif (booked < capacity) {\n  console.log("Confirm");\n} else {\n  console.log("Waitlist");\n}',
      expected: 'Waitlist'
    },
    {
      title: 'Write a reusable function',
      minutes: 12,
      intro: 'A function gives a name to a piece of work. Parameters hold the inputs for each call, and return sends the result back to the caller. You can use one calculation for every branch.',
      steps: [
        'Define a function with function openings(capacity, booked) { return capacity - booked; }. The names in parentheses are its parameters.',
        'Call openings(12, 8) to get 4. You can save that value with const left = openings(12, 8); or print it directly.',
        'An old overbooked record might produce a negative count. Math.max(0, -2) chooses the larger number, 0. Use this to keep a display count at zero or above.'
      ],
      flow: ['Pass two inputs', 'Subtract bookings', 'Keep at least zero', 'Return openings'],
      question: 'What does a return statement do inside this function?',
      choices: ['Prints the input values', 'Ends the function and gives a value back to the caller', 'Changes every branch’s booking count'],
      answer: 1,
      why: 'Returning a value lets the caller use it in another calculation, a message or a test. Printing is a separate action.',
      task: 'Complete openings so it returns the number of available places and never displays a negative value. Keep both test calls.',
      hint: 'Subtract booked from capacity, then pass the difference and 0 into Math.max.',
      lang: 'js',
      starter: 'function openings(capacity, booked) {\n  // Return the available places.\n}\n\nconsole.log(openings(12, 8));\nconsole.log(openings(10, 11));',
      solution: 'function openings(capacity, booked) {\n  return Math.max(0, capacity - booked);\n}\n\nconsole.log(openings(12, 8));\nconsole.log(openings(10, 11));',
      expected: '4\n0'
    },
    {
      title: 'Keep pickup times in an array',
      minutes: 10,
      intro: 'An array is an ordered list. Each item has a numbered position called an index. The first item is at index 0, which means the last index is always one less than the length of a nonempty array.',
      steps: [
        'Create a list with const times = ["09:00", "10:00"];. Reading times[0] gives the first time, "09:00".',
        'Add a time with times.push("11:00");. The array now holds three strings. The const name still points to the same list.',
        'Read times.length to get 3. The expression times[times.length - 1] picks index 2 and gives "11:00".'
      ],
      flow: ['09:00, 10:00', 'Append 11:00', 'Length is 3', 'Last index is 2'],
      question: 'An array has four items. Which expression reads its last item?',
      choices: ['times[3]', 'times[4]', 'times[1]'],
      answer: 0,
      why: 'Four items occupy indexes 0, 1, 2 and 3. Reading index 4 would give undefined.',
      task: 'Add “14:00” to the end of the list. Print the updated list length, then print the final time using its index.',
      hint: 'Use push, then read the item at times.length - 1.',
      lang: 'js',
      starter: 'const times = ["11:00", "12:00", "13:00"];\n\n// Add the next hour.\nconsole.log(times.length);\n// Print the last time.',
      solution: 'const times = ["11:00", "12:00", "13:00"];\n\ntimes.push("14:00");\nconsole.log(times.length);\nconsole.log(times[times.length - 1]);',
      expected: '4\n14:00'
    },
    {
      title: 'Describe a booking with an object',
      minutes: 10,
      intro: 'An object groups related information into named properties. Our booking has an ID, a pickup time and a status. Named properties make the meaning of each value clear.',
      steps: [
        'Create a record with const booking = { id: 42, time: "09:00", status: "held" };. The property names are id, time and status.',
        'Use a dot to read a property. The expression booking.time gives "09:00". A missing property, such as booking.room, gives undefined.',
        'When the family confirms, run booking.status = "confirmed";. Only that property changes. The original time and ID are still there.'
      ],
      flow: ['Booking 42', 'Read status', 'Update status', 'Keep ID and time'],
      question: 'Which line changes only the booking status?',
      choices: ['booking.status === "confirmed";', 'booking = "confirmed";', 'booking.status = "confirmed";'],
      answer: 2,
      why: 'A single equals sign assigns a value to the named property. Three equals signs check equality without changing anything.',
      task: 'Change the status from held to confirmed. Read the object to print exactly “B17 confirmed at 10:30”.',
      hint: 'Assign booking.status first. Then join booking.id, the updated status and booking.time with spaces and the word at.',
      lang: 'js',
      starter: 'const booking = { id: "B17", time: "10:30", status: "held" };\n\n// Confirm the booking.\nconsole.log(booking.id);',
      solution: 'const booking = { id: "B17", time: "10:30", status: "held" };\n\nbooking.status = "confirmed";\nconsole.log(booking.id + " " + booking.status + " at " + booking.time);',
      expected: 'B17 confirmed at 10:30'
    },
    {
      title: 'Calculate a total with a loop',
      minutes: 12,
      intro: 'A for...of loop takes one value at a time from a list. A running total is a variable you update on each pass. You can combine these ideas to count how many food boxes the team should pack.',
      steps: [
        'Start with let total = 0; before the loop. Placing this line inside the loop would erase your previous work each time.',
        'Read each number with for (const count of [2, 1, 3]) { total += count; }. The short form total += count adds count to the current total.',
        'Trace the values. Starting at zero, the total becomes 2, then 3, then 6. Print once after the closing brace to show just the final answer.'
      ],
      flow: ['Start at 0', 'Add 2 to get 2', 'Add 1 to get 3', 'Add 3 to get 6'],
      question: 'Where should the total begin at zero if you need one sum for the whole list?',
      choices: ['At the end of every loop pass', 'Once before the loop', 'After printing the result'],
      answer: 1,
      why: 'The variable must keep its previous value between passes. Starting it once lets the count build up.',
      task: 'Count boxes for confirmed bookings only. Ignore cancelled bookings and print the total after the loop.',
      hint: 'Inside the loop, test row.status === "confirmed" before adding row.boxes to the total.',
      lang: 'js',
      starter: 'const rows = [\n  { status: "confirmed", boxes: 2 },\n  { status: "cancelled", boxes: 5 },\n  { status: "confirmed", boxes: 3 }\n];\n\nlet total = 0;\nfor (const row of rows) {\n  // Add confirmed boxes here.\n}\nconsole.log(total);',
      solution: 'const rows = [\n  { status: "confirmed", boxes: 2 },\n  { status: "cancelled", boxes: 5 },\n  { status: "confirmed", boxes: 3 }\n];\n\nlet total = 0;\nfor (const row of rows) {\n  if (row.status === "confirmed") {\n    total += row.boxes;\n  }\n}\nconsole.log(total);',
      expected: '5'
    },
    {
      title: 'Filter slots and format results',
      minutes: 13,
      intro: 'Two array tools can turn a list of records into a short menu. filter keeps items that pass a test. map turns each kept item into a new value. Both return new arrays.',
      steps: [
        'The expression slot => slot.open > 0 is a short function. It takes a slot and returns true if its open count is positive.',
        'Use slots.filter(slot => slot.open > 0) to keep available slots. Then use available.map(slot => slot.time) to collect just their time strings.',
        'Turn the time strings into one readable line with times.join(", "). A list of two times becomes “09:00, 11:00”.'
      ],
      flow: ['All slots', 'Keep open slots', 'Extract times', 'Join with commas'],
      question: 'Which operation can reduce a three-item array to two items by checking a condition?',
      choices: ['filter', 'map', 'push'],
      answer: 0,
      why: 'filter keeps only items that pass. map produces a value for every item in the original list, and push adds an item.',
      task: 'Build a menu for a family that needs two places together. Keep slots with at least two openings, then print their times separated by a comma and a space.',
      hint: 'Use the >= comparison so a slot with exactly two places is included.',
      lang: 'js',
      starter: 'const slots = [\n  { time: "09:00", open: 2 },\n  { time: "10:00", open: 1 },\n  { time: "11:00", open: 4 }\n];\n\nconst available = slots.filter(slot => slot.open > 0);\n// Extract the times and join them.\nconsole.log(available.length);',
      solution: 'const slots = [\n  { time: "09:00", open: 2 },\n  { time: "10:00", open: 1 },\n  { time: "11:00", open: 4 }\n];\n\nconst available = slots.filter(slot => slot.open >= 2);\nconst times = available.map(slot => slot.time);\nconsole.log(times.join(", "));',
      expected: '09:00, 11:00'
    },
    {
      title: 'Handle broken JSON safely',
      minutes: 14,
      intro: 'JSON is a text format that apps use to exchange data. JSON.parse turns valid JSON text into a JavaScript value. A damaged message can cause an error, so handle that case before showing availability.',
      steps: [
        'In JSON, a property name needs double quotes. The text {"open":4} describes a record. Calling JSON.parse on it gives an object whose open property is 4.',
        'Put the parsing step inside try { ... }. If reading the text fails, JavaScript jumps to catch { ... } where you can return a useful message.',
        'Check the value after parsing. Number.isInteger(data.open) accepts the number 4 and rejects the string "4". A real zero means full, while a missing count means unknown.'
      ],
      flow: ['Receive text', 'Try JSON.parse', 'Check the count', 'Display or retry'],
      question: 'A message cannot be parsed. Why is it risky to display zero openings?',
      choices: ['Zero is always invalid JSON', 'Zero means the server has stopped', 'A failed read gives no evidence that the slot is full'],
      answer: 2,
      why: 'Unknown availability and zero availability mean different things. A clear retry message helps the user decide what to do.',
      task: 'Finish readOpen. Return a nonnegative whole number when present and “Retry” for broken JSON or a missing or invalid count. Leave all three example calls in place.',
      hint: 'Inside try, parse the text and return the count only when it is a nonnegative integer. Return “Retry” for all other paths.',
      lang: 'js',
      starter: `function readOpen(text) {
  // Parse, check and return the count.
}

console.log(readOpen('{"open":0}'));
console.log(readOpen('{}'));
console.log(readOpen('broken'));`,
      solution: `function readOpen(text) {
  try {
    const data = JSON.parse(text);
    if (Number.isInteger(data.open) && data.open >= 0) {
      return data.open;
    }
  } catch {
    return "Retry";
  }
  return "Retry";
}

console.log(readOpen('{"open":0}'));
console.log(readOpen('{}'));
console.log(readOpen('broken'));`,
      expected: '0\nRetry\nRetry'
    },
    {
      title: 'Wait for a booking update',
      minutes: 15,
      intro: 'A Promise represents a result that might arrive later. An async function returns a Promise, and await pauses that function until the result is ready. Other work in the app can continue while it waits.',
      steps: [
        'Simulate a service with async function getCount() { return 3; }. Calling getCount() gives a Promise even though this practice service has its answer immediately.',
        'Inside another async function, write const count = await getCount(); to receive the number 3. Without await you would be working with the Promise itself.',
        'A service can fail. Put the await inside try and show a retry message in catch. A failed request should leave the family with a clear next step.'
      ],
      flow: ['Request slots', 'Wait for result', 'Read the count', 'Show availability'],
      question: 'What does calling an async function give you before you await it?',
      choices: ['A Promise', 'Always a number', 'A copy of the entire database'],
      answer: 0,
      why: 'The Promise stands for the future result. Awaiting it gives you its resolved value or raises the failure for your catch block.',
      task: 'Fix the mini dashboard by waiting for loadSlot() before reading its properties. Subtract bookings from capacity and keep the retry message for failures.',
      hint: 'Add await to the line inside try that assigns slot. That line is already inside an async function.',
      lang: 'js',
      starter: `async function loadSlot() {
  return { capacity: 12, booked: 9 };
}

async function showSlot() {
  try {
    const slot = loadSlot();
    console.log("Openings " + (slot.capacity - slot.booked));
  } catch {
    console.log("Please retry");
  }
}

showSlot();`,
      solution: `async function loadSlot() {
  return { capacity: 12, booked: 9 };
}

async function showSlot() {
  try {
    const slot = await loadSlot();
    console.log("Openings " + (slot.capacity - slot.booked));
  } catch {
    console.log("Please retry");
  }
}

showSlot();`,
      expected: 'Openings 3'
    }
  ],
  3: [
    {
      title: 'Translate your first JavaScript program',
      minutes: 9,
      intro: 'Python uses names, values and arithmetic much like JavaScript. Start by translating the pickup counter you already understand. You can use both languages to answer the same customer question.',
      steps: [
        'In JavaScript you might write let booked = 6;. In Python write booked = 6 on its own line. Python does not need let, const or a semicolon here.',
        'Write booked += 1 to add one booking. The same shorthand works in both languages. Python names are case sensitive, so booked and Booked are different.',
        'Replace console.log(capacity - booked) with print(capacity - booked). If capacity is 10 and booked is now 7, the result is 3.'
      ],
      flow: ['Name the values', 'Update bookings', 'Subtract', 'Print openings'],
      question: 'Which is a valid Python line for displaying the value stored in booked?',
      choices: ['console.log(booked)', 'print(booked)', 'let booked = print'],
      answer: 1,
      why: 'Python uses the built-in print function for ordinary text output. The name inside its parentheses supplies the value.',
      task: 'The team has 16 boxes and has promised 9. Three more boxes are requested. Update promised and print the number of boxes left.',
      hint: 'Use promised += 3 first. Print the difference between stock and promised.',
      lang: 'py',
      starter: 'stock = 16\npromised = 9\n\n# Add the new request here.\nprint(stock - promised)',
      solution: 'stock = 16\npromised = 9\n\npromised += 3\nprint(stock - promised)',
      expected: '4'
    },
    {
      title: 'Clean up text from a form',
      minutes: 10,
      intro: 'People may type the same branch name as “east”, “EAST” or “ East ”. A small cleanup step lets the program group these answers together. Keep the original text if it may be needed later.',
      steps: [
        'In JavaScript, name.trim() removes spaces at the edges. The Python equivalent is name.strip(). Spaces between words are left alone.',
        'Python uses .lower() where JavaScript uses .toLowerCase(). The line clean = name.strip().lower() saves a new lowercase string.',
        'Python keeps strings and numbers separate when adding. Use print(clean, count) to display both with a space, or str(count) when you need a text value.'
      ],
      flow: ['Read raw text', 'Strip edge spaces', 'Convert to lowercase', 'Print the label'],
      question: 'What does "  NORTH HALL ".strip().lower() produce?',
      choices: ['north hall', 'northhall', 'NORTH HALL'],
      answer: 0,
      why: 'strip removes whitespace at the two ends. The space between NORTH and HALL remains, and lower changes the letter case.',
      task: 'Clean the branch label without changing raw. Print the lowercase branch and the box count on one line with a single separating space.',
      hint: 'Chain strip() and lower() on raw. Use print(clean, boxes) for the final line.',
      lang: 'py',
      starter: 'raw = "  WeST  "\nboxes = 8\n\nclean = raw\nprint(clean, boxes)',
      solution: 'raw = "  WeST  "\nboxes = 8\n\nclean = raw.strip().lower()\nprint(clean, boxes)',
      expected: 'west 8'
    },
    {
      title: 'Choose a path with indentation',
      minutes: 11,
      intro: 'Python uses indentation to show which lines belong together. Write a colon after an if condition and indent the lines that should run. Use elif for another condition and else for the remaining cases.',
      steps: [
        'Translate JavaScript if (count === 0) into Python if count == 0: followed by an indented action. A single = assigns a value and == compares values.',
        'Use four spaces for each level. Line up if, elif and else at the same level. Python runs only the first matching branch in that chain.',
        'The value None can stand for a missing count. Test count is None before comparing numbers so an unknown slot can show “Check” while zero shows “Full”.'
      ],
      flow: ['Read count', 'Missing?', 'Zero or below?', 'Check, Full or Open'],
      question: 'Why check count is None before checking whether a slot is full?',
      choices: ['None always means zero', 'A missing count means the slot is open', 'Missing data and a known count of zero need different messages'],
      answer: 2,
      why: 'None records a missing value. Checking it first also avoids trying to order None and a number with <=.',
      task: 'Fill the missing branch so a count of zero or less prints “Full”. Keep “Check” for None and “Open” for positive values.',
      hint: 'Replace the comment with elif count <= 0: and indent the line that prints Full.',
      lang: 'py',
      starter: 'count = 0\n\nif count is None:\n    print("Check")\n# Add a branch for a full slot.\nelse:\n    print("Open")',
      solution: 'count = 0\n\nif count is None:\n    print("Check")\nelif count <= 0:\n    print("Full")\nelse:\n    print("Open")',
      expected: 'Full'
    },
    {
      title: 'Turn a rule into a Python function',
      minutes: 12,
      intro: 'Python starts a function with def where JavaScript uses function. Both use parameters for inputs and return for the result. A short function lets you check the same rule against several examples.',
      steps: [
        'Write def can_book(openings, group_size): on the first line. Python developers often separate words in names with underscores.',
        'Inside the function, return group_size <= openings gives True when the whole group fits. Python spells these values True and False with a capital first letter.',
        'A zero-sized group should fail too. Combine checks with and, like && in JavaScript. Both parts must be true for the joined result to be true.'
      ],
      flow: ['Get group size', 'Positive size?', 'Enough openings?', 'Return True or False'],
      question: 'Which condition accepts a party of two when exactly two openings remain?',
      choices: ['group_size < openings', 'group_size <= openings', 'group_size > openings'],
      answer: 1,
      why: 'The <= comparison includes equality, so the final two places can go to a party of two.',
      task: 'Return True only if the group has at least one person and everyone fits. Keep all three calls to check a perfect fit, a group that is too large and an empty group.',
      hint: 'Join group_size > 0 and group_size <= openings with the Python keyword and.',
      lang: 'py',
      starter: 'def can_book(openings, group_size):\n    return group_size < openings\n\nprint(can_book(2, 2))\nprint(can_book(2, 3))\nprint(can_book(2, 0))',
      solution: 'def can_book(openings, group_size):\n    return group_size > 0 and group_size <= openings\n\nprint(can_book(2, 2))\nprint(can_book(2, 3))\nprint(can_book(2, 0))',
      expected: 'True\nFalse\nFalse'
    },
    {
      title: 'Select times from a list',
      minutes: 11,
      intro: 'Python calls its ordered collection a list. It works much like a JavaScript array, with a few convenient ways to read items from the end or select a range.',
      steps: [
        'For times = ["08:00", "09:00", "10:00"], times[0] gives the first time and times[-1] gives the last. Use len(times) to count the items.',
        'Add an item with times.append("11:00"), like array.push in JavaScript. append changes the existing list and returns None.',
        'A slice such as times[1:3] starts at index 1 and stops before index 3. Use times[:2] for the first two or times[-2:] for the last two.'
      ],
      flow: ['Read the times', 'Append a time', 'Slice the last two', 'Join the labels'],
      question: 'What items does times[1:3] include from a four-item list?',
      choices: ['Indexes 1 and 2', 'Indexes 1, 2 and 3', 'Indexes 0 and 1'],
      answer: 0,
      why: 'The starting position is included and the stopping position is excluded. This slice takes the second and third items.',
      task: 'Append “12:00”, then select the last two times and print them using the provided join line. Python puts the separator before .join().',
      hint: 'Use times.append("12:00") on its own line, followed by late = times[-2:].',
      lang: 'py',
      starter: 'times = ["09:00", "10:00", "11:00"]\n\n# Append the new time.\nlate = times\nprint(", ".join(late))',
      solution: 'times = ["09:00", "10:00", "11:00"]\n\ntimes.append("12:00")\nlate = times[-2:]\nprint(", ".join(late))',
      expected: '11:00, 12:00'
    },
    {
      title: 'Look up details in a dictionary',
      minutes: 10,
      intro: 'A Python dictionary holds values under keys. It can represent the same booking you stored in a JavaScript object. You choose how to handle each field when data is missing.',
      steps: [
        'Create a dictionary with row = {"id": "B7", "boxes": 2}. Read the required ID with row["id"]. A missing key here raises a KeyError.',
        'For an optional field, use row.get("note", "No note"). It reads the note when present and supplies your default only when that key is missing.',
        'Add a field with row["status"] = "ready". Use bracket access to read it back. Ordinary dictionary keys in Python do not use JavaScript’s dot notation.'
      ],
      flow: ['Find the record', 'Read required ID', 'Check optional note', 'Use value or default'],
      question: 'What does {"boxes": 0}.get("boxes", 1) return?',
      choices: ['1', 'None', '0'],
      answer: 2,
      why: 'The key exists, so Python keeps its value of zero. The default applies only if the key is absent.',
      task: 'Mark the booking ready and supply “No note” when the note key is missing. Use the provided print lines to show both values.',
      hint: 'Set row["status"] first and use row.get("note", "No note") to read the optional message.',
      lang: 'py',
      starter: 'row = {"id": "B7", "status": "held"}\n\n# Update the status.\nnote = row.get("note")\nprint(row["id"], row["status"])\nprint(note)',
      solution: 'row = {"id": "B7", "status": "held"}\n\nrow["status"] = "ready"\nnote = row.get("note", "No note")\nprint(row["id"], row["status"])\nprint(note)',
      expected: 'B7 ready\nNo note'
    },
    {
      title: 'Group a delivery report by branch',
      minutes: 14,
      intro: 'A Python for loop can read each record in a list, like JavaScript’s for...of. If you keep totals in a dictionary, each branch gets its own running count. A new branch can appear without changing the code.',
      steps: [
        'Start with totals = {}. The loop for row in rows: gives you one dictionary at a time. Inside the loop, read branch = row["branch"].',
        'Look up the amount so far with previous = totals.get(branch, 0). The first time a branch appears, its starting count is zero.',
        'Save the new amount with totals[branch] = previous + row["boxes"]. If East appears with 2 boxes and later 3, its final total is 5.'
      ],
      flow: ['Read a delivery', 'Find its branch', 'Read prior count', 'Add its boxes'],
      question: 'Why would totals[branch] = row["boxes"] lose information?',
      choices: ['It always adds a new branch', 'It replaces the previous count instead of adding to it', 'It sorts the delivery list'],
      answer: 1,
      why: 'Assigning just the latest value removes the earlier amount for that branch. Add the previous total before assigning.',
      task: 'Complete the loop to total boxes for each branch. Print the East total first and the West total second using the supplied lines.',
      hint: 'Read the old count using totals.get(branch, 0), then add the boxes from the current row.',
      lang: 'py',
      starter: `rows = [
    {"branch": "East", "boxes": 2},
    {"branch": "West", "boxes": 4},
    {"branch": "East", "boxes": 3}
]

totals = {}
for row in rows:
    branch = row["branch"]
    totals[branch] = row["boxes"]

print("East", totals["East"])
print("West", totals["West"])`,
      solution: `rows = [
    {"branch": "East", "boxes": 2},
    {"branch": "West", "boxes": 4},
    {"branch": "East", "boxes": 3}
]

totals = {}
for row in rows:
    branch = row["branch"]
    previous = totals.get(branch, 0)
    totals[branch] = previous + row["boxes"]

print("East", totals["East"])
print("West", totals["West"])`,
      expected: 'East 5\nWest 4'
    },
    {
      title: 'Build a shortlist in one expression',
      minutes: 12,
      intro: 'A list comprehension is a compact way to create a list from another collection. It can filter and transform values together, much like JavaScript’s filter and map. Start with a simple rule that is easy to read.',
      steps: [
        'Read [n for n in counts if n > 0] from the middle. For each n in counts, keep it if n is positive. The first n says what goes into the result.',
        'Change the first part to transform each value. The expression [n * 2 for n in [1, 3]] creates [2, 6]. The original list stays the same.',
        'For a list of slots, [s["time"] for s in slots if s["open"] > 0] gives the time strings for available slots. Use a normal loop if the rule needs several steps.'
      ],
      flow: ['Visit each slot', 'Check openings', 'Keep its time', 'Build a new list'],
      question: 'What does [n * 2 for n in [1, 2, 3] if n > 1] produce?',
      choices: ['[4, 6]', '[2, 4, 6]', '[2, 3]'],
      answer: 0,
      why: 'The condition keeps 2 and 3. The expression n * 2 turns those values into 4 and 6.',
      task: 'Use a list comprehension to pick times that can fit a group of three. Keep the original order and display the result with the provided join line.',
      hint: 'Start with s["time"] and end with if s["open"] >= 3 inside the brackets.',
      lang: 'py',
      starter: 'slots = [\n    {"time": "09:00", "open": 4},\n    {"time": "10:00", "open": 2},\n    {"time": "11:00", "open": 3}\n]\n\ntimes = [s["time"] for s in slots]\nprint(", ".join(times))',
      solution: 'slots = [\n    {"time": "09:00", "open": 4},\n    {"time": "10:00", "open": 2},\n    {"time": "11:00", "open": 3}\n]\n\ntimes = [s["time"] for s in slots if s["open"] >= 3]\nprint(", ".join(times))',
      expected: '09:00, 11:00'
    },
    {
      title: 'Handle a damaged count',
      minutes: 13,
      intro: 'Spreadsheet exports often store numbers as text. The int function turns a whole-number string into an integer. A bad entry such as “many” raises a ValueError that you can handle without losing the rest of the report.',
      steps: [
        'Try int(" 12 ") to get the number 12. Keeping "12" as text can lead to the wrong operation. For example, "1" + "2" gives the string "12".',
        'Put only the conversion inside try. Follow it with except ValueError: to handle text that cannot be read as a whole number. This is like a targeted JavaScript catch.',
        'Check the business rule too. The text "-2" converts to an integer, but a negative box count needs review. Return None for invalid input so zero remains a real count.'
      ],
      flow: ['Read text', 'Try int()', 'Check the range', 'Return count or None'],
      question: 'Which input passes int() but still fails the rule that a box count must be zero or greater?',
      choices: ['"many"', '"0"', '"-2"'],
      answer: 2,
      why: 'Negative whole numbers are valid integers. The pantry has a separate rule about which integers make sense for a box count.',
      task: 'Update read_count so it returns None for negative counts and unreadable strings. Keep zero and positive integers as valid numbers.',
      hint: 'Wrap int(raw) in try and except ValueError. After a successful conversion, check count < 0.',
      lang: 'py',
      starter: 'def read_count(raw):\n    count = int(raw)\n    return count\n\nfor raw in ["4", "0", "-2", "many"]:\n    print(read_count(raw))',
      solution: 'def read_count(raw):\n    try:\n        count = int(raw)\n    except ValueError:\n        return None\n    if count < 0:\n        return None\n    return count\n\nfor raw in ["4", "0", "-2", "many"]:\n    print(read_count(raw))',
      expected: '4\n0\nNone\nNone'
    },
    {
      title: 'Automate the morning packing list',
      minutes: 18,
      intro: 'Your final Python task combines records, loops and conditions into a small automation. A booking export contains duplicate rows after a retry. Pack boxes once for each confirmed booking, even if its row appears twice.',
      steps: [
        'Use the booking ID to recognize repeated rows. Families can share a pickup time, so the time alone is a poor way to identify a booking.',
        'Start with seen = {}. The test booking_id in seen checks whether that ID is already a key. Use continue to skip the current row and move to the next one.',
        'Ignore cancelled rows, record each confirmed ID and add its boxes once. This rule assumes repeated confirmations are identical. In a real export, flag conflicting copies for review.'
      ],
      flow: ['Read a row', 'Confirmed?', 'Already counted?', 'Add boxes once'],
      question: 'Two confirmed rows have the same time but different booking IDs. How should the packing list treat them?',
      choices: ['Keep only the first row', 'Count boxes for both bookings', 'Drop both as duplicates'],
      answer: 1,
      why: 'The ID identifies a booking. Two families can share a pickup window and each requires its own boxes.',
      task: 'Complete the loop so it skips cancelled rows and duplicate confirmed IDs. Print the number of distinct confirmed bookings and the number of boxes to pack.',
      hint: 'Use continue when the status is not "confirmed" or when the ID is in seen. Otherwise set seen[booking_id] = True and add the boxes.',
      lang: 'py',
      starter: `rows = [
    {"id": "B1", "status": "confirmed", "boxes": 2},
    {"id": "B1", "status": "confirmed", "boxes": 2},
    {"id": "B2", "status": "cancelled", "boxes": 6},
    {"id": "B3", "status": "confirmed", "boxes": 3}
]

seen = {}
total = 0
for row in rows:
    booking_id = row["id"]
    # Skip cancelled and repeated rows here.
    seen[booking_id] = True
    total += row["boxes"]

print("Bookings", len(seen))
print("Boxes", total)`,
      solution: `rows = [
    {"id": "B1", "status": "confirmed", "boxes": 2},
    {"id": "B1", "status": "confirmed", "boxes": 2},
    {"id": "B2", "status": "cancelled", "boxes": 6},
    {"id": "B3", "status": "confirmed", "boxes": 3}
]

seen = {}
total = 0
for row in rows:
    booking_id = row["id"]
    if row["status"] != "confirmed" or booking_id in seen:
        continue
    seen[booking_id] = True
    total += row["boxes"]

print("Bookings", len(seen))
print("Boxes", total)`,
      expected: 'Bookings 2\nBoxes 5'
    }
  ]
});
