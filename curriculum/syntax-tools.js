// Customer work and developer tools. The text examples are worked scenarios.
Object.assign(window.learnExamples, {
  '1-0': {
    title: 'Check whether a new sign helped',
    lang: 'text', label: 'Field notes',
    code: 'Problem — 6 of 20 visitors joined the wrong line.\nTrial — Put a pickup sign by the door.\nAfter — 2 of 20 visitors joined the wrong line.',
    lines: [
      'Watch people arrive. Count how many need to switch lines before you change anything.',
      'Try one small fix so the team can test it during the next shift.',
      'Count the same thing for the next 20 visitors. Keep the group size the same for an easy comparison.'
    ],
    terms: [
      ['Problem', 'What went wrong for a real person. Here it cost visitors time.'],
      ['6 of 20', 'Six people had trouble among twenty people you watched.'],
      ['Trial', 'A short test of one idea.'],
      ['After', 'The new count tells you whether the situation improved during the trial.']
    ],
    output: '4 fewer visitors joined the wrong line.',
    why: 'Subtract the new count of 2 from the original 6. Ask staff to repeat the test on a busier day before ordering permanent signs.',
    change: ['2 of 20', '7 of 20', '1 more visitor joined the wrong line. Ask what confused people.', 'Seven visitors had trouble after the change, one more than the original six.']
  },
  '1-1': {
    title: 'Follow a detail in an interview',
    lang: 'text', label: 'Interview',
    code: 'You — Walk me through the last late pickup.\nClerk — I learned about it from a paper note.\nYou — Who left the note, and when did you see it?\nClerk — The morning lead left it. I saw it after closing.',
    lines: [
      'Ask for one event the clerk remembers. This gives both of you a specific moment to explore.',
      'Listen for a detail you could follow. The clerk mentions paper.',
      'Use their words to learn who passed along the news and when it arrived.',
      'The clerk found the message too late to act during the shift. Read this back and let them correct you.'
    ],
    terms: [
      ['Walk me through', 'Invites a story in the other person’s own words.'],
      ['last', 'Points to a specific pickup instead of asking for a guess about every pickup.'],
      ['Who', 'Names the person at the other end of the handoff.'],
      ['when', 'Checks whether the message arrived in time to help.']
    ],
    output: '“You missed the update during your shift. Did I get that right?”',
    why: 'The note existed, yet nobody saw it in time. Checking this detail keeps you from assuming the clerk forgot.',
    change: ['after closing', 'before opening', '“You saw the update before the shift began. What happened next?”', 'The note arrived in time, so the next question should explore what happened after the clerk read it.']
  },
  '1-2': {
    title: 'Spot a gap between two lists',
    lang: 'text', label: 'Workflow map',
    code: '09:10  Desk → binder     Book the last box\n09:14  Website → family  Show one box left\n09:18  Binder → website  Show zero boxes',
    lines: [
      'A clerk reserves the last food box. Only the binder reflects that change.',
      'Four minutes later a family sees a box online even though a clerk already promised it to someone else.',
      'The online count finally agrees with the binder. Compare the first and last times.'
    ],
    terms: [
      ['09:10', 'The time the real supply changed.'],
      ['→', 'Read this arrow as “sends information to.”'],
      ['Binder → website', 'A handoff between two places that store the count.'],
      ['09:18', 'The time the website caught up.']
    ],
    output: 'The website showed an extra box for 8 minutes.',
    why: 'The clock moved from 09:10 to 09:18. A visit at 09:14 fell inside that gap.',
    change: ['09:18', '09:25', 'The website showed an extra box for 15 minutes.', 'The gap lasts from 09:10 until 09:25, a difference of fifteen minutes.']
  },
  '1-3': {
    title: 'Compare shifts of different sizes',
    lang: 'text', label: 'Rate calculation',
    code: 'Goal — Fewer than 5% of orders need a correction.\nLast shift — 6 ÷ 60 × 100 = 10%\nThis shift — 8 ÷ 200 × 100',
    lines: [
      'Choose a target before looking at the results. Exactly 5% would miss this target.',
      'Divide six corrected orders by sixty total orders. Multiply by 100 to get 10%.',
      'This shift had eight corrections and two hundred orders. Use the same calculation so the larger shift gets a fair comparison.'
    ],
    terms: [
      ['÷', 'Divide the number of corrected orders by all the orders in the same shift.'],
      ['× 100', 'Turn the fraction into a number out of a hundred.'],
      ['=', 'Both sides have the same value.'],
      ['%', 'Percent means “out of every hundred.”']
    ],
    output: '4% needed a correction. The shift met the goal.',
    why: 'Eight divided by 200 is 0.04. Multiply by 100 to get 4%. The correction count went up but the share of orders needing help fell.',
    change: ['8 ÷ 200', '10 ÷ 200', '5% needed a correction. The shift missed the goal.', 'Ten out of 200 equals 5%, and the goal says fewer than 5%.']
  },
  '1-4': {
    title: 'Decide what fits in a one-day test',
    lang: 'text', label: 'Pilot brief',
    code: 'Where — North desk, Friday morning\nIn scope — Print a label when a bag is packed\nLater — Print labels in three languages\nGoal — All 15 bags carry the right order number\nRequest — Add a language picker',
    lines: [
      'Name the people and time involved so a volunteer knows when to try the change.',
      'Describe one complete action. A packer finishes a bag and gets its label.',
      'Write down the bigger request so people know you heard it.',
      'A volunteer can compare each label with the packing list and count matches.',
      'Check the new request against the goal. The picker helps with the later translation work.'
    ],
    terms: [
      ['In scope', 'The work the team agrees to deliver in this test.'],
      ['Later', 'Useful ideas the team will revisit after the test.'],
      ['All 15', 'A clear success rule. Even one wrong label needs attention.'],
      ['Request', 'New work to weigh against the purpose of the pilot.']
    ],
    output: 'Save the language picker for the translation work.',
    why: 'A single-language label lets the team check the order number. Adding a picker would take time away from Friday’s test.',
    change: ['Add a language picker', 'Print the order number', 'Include the order number. Volunteers need it to check every bag.', 'The order number gives volunteers a way to compare each label with the packing list.']
  },
  '1-5': {
    title: 'Write a check for picking up a bag',
    lang: 'text', label: 'Acceptance test',
    code: 'Given bag 42 is ready\nWhen the clerk scans bag 42\nThen the screen says “Collected”',
    lines: [
      'Set up one bag that a family can collect. The number lets a tester find the same bag each time.',
      'Take one action. Scan that bag once.',
      'Write the exact words a tester should look for. A different message means the check failed.'
    ],
    terms: [
      ['Given', 'The starting facts that must be true before you begin.'],
      ['When', 'The action that triggers the behavior.'],
      ['Then', 'A result someone can see and compare with what actually happened.'],
      ['“Collected”', 'Quotation marks show the exact text expected on the screen.']
    ],
    output: 'If the screen says “Collected”, this check passes.',
    why: 'The first scan of a ready bag should mark it as collected. A second scan needs a separate test for a bag that has already been collected.',
    change: ['is ready', 'was already collected', 'The expected message needs updating. A repeat scan should say “Already collected”.', 'The bag was already collected, so the clerk needs a warning that the scan is a repeat.']
  },
  '1-6': {
    title: 'Trace two requests for the same cart',
    lang: 'text', label: 'Reservation trace',
    code: 'Available carts = 1\nA and B both see the starting count.\nA checks and reserves in one step.\nB checks again before reserving.',
    lines: [
      'Begin with one cart that two packers want.',
      'Two screens can display the same number. Seeing an available cart does not reserve it.',
      'The service finishes A’s check and reservation together before any other request can take the cart.',
      'The service reads the latest count for B. If the count is zero it must stop.'
    ],
    terms: [
      ['Available carts', 'The number still free to reserve.'],
      ['A and B', 'Two requests that arrived close together. Either one could have gone first.'],
      ['in one step', 'No other request can slip in between this check and the reservation. Engineers call that atomic.'],
      ['checks again', 'Uses the current saved count even if the screen still shows the old number.']
    ],
    output: 'A gets a cart. B waits. 0 carts remain.',
    why: 'A took the only cart. B’s fresh check prevents a second promise for that same cart.',
    change: ['= 1', '= 2', 'A and B each get a cart. 0 carts remain.', 'After A takes the first cart, B finds one more available.']
  },
  '1-7': {
    title: 'Check a packer’s permissions',
    lang: 'text', label: 'Access rule',
    code: 'Signed in as Mina\nRole = packer\nAllowed fields = bag number, item count\nRequested field = phone number',
    lines: [
      'The app has verified that Mina owns this account. This identity check is called authentication.',
      'Mina is packing bags today. Her role tells the service which rules apply to her.',
      'The service lists just the details needed to fill a bag.',
      'Compare the requested field with the allowed list. This permission check is called authorization.'
    ],
    terms: [
      ['Role', 'The job someone has in this system.'],
      ['=', 'In this rule sheet, read it as “is set to.”'],
      ['Allowed fields', 'The pieces of information that role may read.'],
      ['Requested field', 'The one piece of information the app is asking the service to return.']
    ],
    output: 'Deny access to the phone number.',
    why: 'The allowed list includes the bag number and item count. Mina can pack a bag without knowing the family’s phone number.',
    change: ['field = phone number', 'field = item count', 'Allow access to the item count. It is on the packer’s list.', 'The service can return this field because the packer needs it to fill the bag.']
  },
  '1-8': {
    title: 'Practice a release pause',
    lang: 'text', label: 'Rollout plan',
    code: 'Pilot — New label printer at desk A only\nPause if mismatches >= 3\nOwner — Shift lead\nMismatches today = 3',
    lines: [
      'Start at a single desk. The rest of the team can keep using the existing printers.',
      'Agree to stop the new printer as soon as three labels fail to match their orders.',
      'Give one person authority to pause the trial and return to the old printer.',
      'Compare the current count with the pause rule before printing another label.'
    ],
    terms: [
      ['Pilot', 'A limited release that helps the team catch trouble early.'],
      ['mismatches', 'Labels whose order numbers disagree with the packing list.'],
      ['>=', 'Greater than or equal to. The rule applies at exactly three and at any higher count.'],
      ['Owner', 'The person responsible for acting when the rule applies.']
    ],
    output: 'Pause desk A’s trial. Check the affected bags and switch back to the old printer.',
    why: 'Three mismatches meet the pause rule exactly. The shift lead can return to the previous setup without waiting for another mistake.',
    change: ['today = 3', 'today = 2', 'Correct the affected bags and keep watching desk A. One more mismatch will pause the trial.', 'Two is below the agreed stopping point of three.']
  },
  '1-9': {
    title: 'Hand over a scanning trial',
    lang: 'text', label: 'Handover note',
    code: 'Use — 32 scans out of 40 eligible pickups\nImpact — 4 wrong bags before, 1 after, per 40 pickups\nLimit — One weekday shift\nNext — The desk lead checks every skipped scan on Friday',
    lines: [
      'Count pickups where volunteers used the scanner. Divide by the number where they could have used it.',
      'Compare two equal groups of forty. Three fewer families got the wrong bag during the trial.',
      'One weekday cannot tell us how well this will work during the weekend rush.',
      'Name someone who can follow up. Give them a task and a date.'
    ],
    terms: [
      ['eligible pickups', 'Pickups where a scan was possible. These form the total for measuring adoption.'],
      ['Impact', 'A change that matters to families, such as receiving the right bag.'],
      ['Limit', 'A reason to be careful about applying the result to other shifts.'],
      ['Next', 'An action that keeps the work moving after the engineer leaves.']
    ],
    output: '80% adoption. The desk lead has 8 skipped scans to review.',
    why: '32 divided by 40 gives 0.8, or 80%. Subtract 32 from 40 to find the 8 pickups the lead should investigate.',
    change: ['32 scans', '38 scans', '95% adoption. The desk lead has 2 skipped scans to review.', '38 out of 40 is 95%, leaving just 2 pickups without a scan.']
  },
  '4-0': {
    title: 'Move up one folder',
    lang: 'text', label: 'Bash',
    code: 'cd /work/kiosk/src\ncd ..\npwd',
    lines: [
      'Assume this folder exists. Start at the top of the file system and follow work, then kiosk, then src.',
      'Move up from src to the folder that contains it. That folder is kiosk.',
      'Print the path to the folder you are now in. This is the only command here that normally prints anything.'
    ],
    terms: [
      ['cd', 'Short for “change directory.” It moves you to a different folder.'],
      ['/', 'A slash at the start means the top of the file system. Later slashes separate folder names.'],
      ['..', 'Two dots mean the folder one level up.'],
      ['pwd', 'Short for “print working directory.” It tells you where the next command will start.']
    ],
    output: '/work/kiosk',
    why: 'Moving up one level drops src from the end of the path. All the files stay where they are.',
    change: ['cd ..', 'cd .', '/work/kiosk/src', 'A single dot means the current folder, so the path stays the same.']
  },
  '4-1': {
    title: 'Catch a number hiding in text',
    lang: 'js',
    code: 'const waiting = "7";\nconsole.log(typeof waiting);\nconsole.log(waiting + 1);\nconsole.log(Number(waiting) + 1);',
    lines: [
      'Create a value called waiting. The quotes make 7 a piece of text, just like a value from a form.',
      'Inspect the type before doing any math. JavaScript calls text a string.',
      'Because one value is text, JavaScript joins the characters 7 and 1. The result looks like seventy-one.',
      'Convert the text to a number first. Adding one now gives eight.'
    ],
    terms: [
      ['const', 'Names a value that you will not reassign.'],
      ['"7"', 'Quotes tell JavaScript to treat these characters as text.'],
      ['typeof', 'Ask JavaScript what kind of value follows this word.'],
      ['+', 'Adds two numbers. If either side is text here, it joins the two pieces as text.'],
      ['Number(waiting)', 'Send waiting into Number to turn numeric text into a number.'],
      ['console.log', 'Print the value inside the parentheses so you can inspect it.']
    ],
    output: 'string\n71\n8',
    why: 'The first line of output explains the bug. The value started as text, so only the last calculation added two numbers.',
    change: ['"7"', '7', 'number\n8\n8', 'Without quotes, 7 starts as a number and both additions give eight.']
  },
  '4-2': {
    title: 'Match a server reply to the screen',
    lang: 'text', label: 'Network panel',
    code: 'GET /repairs?state=ready\nStatus 200 OK\nResponse [{"id":8,"state":"ready"}]\nScreen — 0 ready repairs',
    lines: [
      'The browser asks the server for repairs that are ready. Look for this request when you open the Ready tab.',
      'The server says the request succeeded. You still need to read the reply to see which records came back.',
      'The reply contains one repair. Its number is 8 and its state is ready.',
      'The browser shows zero. Check whether a second filter in the page hid the record.'
    ],
    terms: [
      ['GET', 'Ask the server to send back information.'],
      ['/repairs', 'The path tells the server which collection you want.'],
      ['?', 'Starts extra details about the request.'],
      ['state=ready', 'A filter. The name goes before the equals sign and the value goes after it.'],
      ['200 OK', 'The server handled this request successfully.'],
      ['[{"id":8,"state":"ready"}]', 'Brackets hold a list. The braces inside describe a single repair.']
    ],
    output: 'The server sent 1 ready repair. The screen shows 0.',
    why: 'The ready repair reached the browser. Checking the page’s display logic is a useful next step.',
    change: ['[{"id":8,"state":"ready"}]', '[]', 'The reply and screen both show 0 repairs.', 'Empty brackets mean an empty list, so check the saved records and the request filter if a repair is missing.']
  },
  '4-3': {
    title: 'Choose the files in a snapshot',
    lang: 'text', label: 'Git',
    code: '# Two edited files, label.js and notes.md. Nothing staged.\ngit add label.js\ngit diff --staged\ngit commit -m "Update label wording"',
    lines: [
      'Start in an existing project. You edited a label and a note, but have yet to select any changes for the next snapshot.',
      'Choose only the label file. Editing a file and choosing it for the next commit are separate steps.',
      'Read the exact edits selected for the snapshot. Stop here if the wrong changes appear.',
      'Record the selected changes in your local project history. The short message helps a teammate understand the change.'
    ],
    terms: [
      ['#', 'Starts a shell comment. It gives the reader context and the shell skips it.'],
      ['git add', 'Stages the current changes in the files you name. Staging means choosing them for the next commit.'],
      ['--staged', 'Tells git diff to show the edits selected for the next snapshot.'],
      ['git commit', 'Saves a snapshot of what you staged.'],
      ['-m', 'Use the following text as the commit message.'],
      ['"Update label wording"', 'Quotes keep all three words together as one message.']
    ],
    output: 'The commit includes the label.js edit. The notes.md edit stays in your working folder.',
    why: 'Only label.js appeared after git add. You can still review and save the note separately.',
    change: ['git add label.js', 'git add label.js notes.md', 'The commit includes both edits.', 'The space separates two file names, so Git stages both for this snapshot.']
  },
  '4-4': {
    title: 'Publish the branch you are on',
    lang: 'text', label: 'Git',
    code: 'git switch -c print-labels\ngit branch --show-current\n# Make and commit your changes here.\ngit push -u origin HEAD',
    lines: [
      'From a clean main branch, make a separate branch for label printing and move onto it.',
      'Check the name before editing. The terminal should show “print-labels”.',
      'Make your edits, test them and commit them on this branch. This line is a reminder for you.',
      'Assume you can publish to the shared repository named origin. Send the current branch there and remember where it goes.'
    ],
    terms: [
      ['-c', 'With git switch, this creates a new branch using the name that follows.'],
      ['--show-current', 'Print only the name of the branch you are using.'],
      ['git push', 'Send local commits to a shared repository.'],
      ['-u', 'Remember the shared branch so future pushes can use a shorter command.'],
      ['origin', 'A local nickname for the shared repository.'],
      ['HEAD', 'Here it points to the tip of your current branch, so Git can use that branch’s name.']
    ],
    output: 'The current branch is print-labels. The shared copy is origin/print-labels.',
    why: 'You stayed on print-labels for the whole example. Publishing that branch leaves main unchanged.',
    change: ['print-labels', 'fix-spacing', 'The current branch is fix-spacing. The shared copy is origin/fix-spacing.', 'HEAD follows the branch you switched to, so the same push command publishes the new name.']
  },
  '4-5': {
    title: 'Review a sort without losing the original',
    lang: 'js',
    code: 'const prices = [12, 3, 25];\nconst ordered = [...prices].sort((a, b) => a - b);\nconsole.log(ordered.join(", "));\nconsole.log(prices.join(", "));',
    lines: [
      'Create a list of three prices in the order the shop received them.',
      'Make a copy, then sort the copy from lowest price to highest. The comparison tells JavaScript how to order pairs of numbers.',
      'Print the sorted prices as one readable line.',
      'Print the original list too. A reviewer can check that the sort left the original order alone.'
    ],
    terms: [
      ['[...prices]', 'The three dots pull values from prices. The brackets collect them in a new list.'],
      ['.sort', 'Rearranges the list it is called on. Calling it on a copy protects the original.'],
      ['(a, b)', 'Names the two values JavaScript is comparing right now.'],
      ['=>', 'Starts a short function. The expression to the right gives back the comparison result.'],
      ['a - b', 'A negative result puts a before b. For 3 and 12 the result is −9, so 3 goes first.'],
      ['.join(", ")', 'Connects the items with a comma and a space to make one line of text.']
    ],
    output: '3, 12, 25\n12, 3, 25',
    why: 'The copied list starts with the lowest price, 3. The original list still starts with 12.',
    change: ['[...prices]', 'prices', '3, 12, 25\n3, 12, 25', 'Sorting prices directly changes the original list, so both names now show the same sorted order.']
  },
  '4-6': {
    title: 'Read both sides of a merge conflict',
    lang: 'text', label: 'Git conflict',
    code: '<<<<<<< HEAD\nReady jobs\n=======\nJobs (7)\n>>>>>>> add-total',
    lines: [
      'Git marks the start of two competing edits to a heading that used to say “Jobs”.',
      'Your branch made the heading more specific by adding the word Ready.',
      'This line separates the two proposals. It will disappear after you resolve the conflict.',
      'The other branch kept the old title and added the number of ready jobs.',
      'This marker ends the conflict and identifies the other branch. Replace all five lines with one combined heading.'
    ],
    terms: [
      ['<<<<<<<', 'The first version begins just below this marker.'],
      ['HEAD', 'In this merge, the version on the branch you are working on.'],
      ['=======', 'The first version ends here and the second begins below it.'],
      ['>>>>>>>', 'The second version ends here.'],
      ['add-total', 'The branch that introduced the count.']
    ],
    output: 'Ready jobs (7)',
    why: 'Keep the clearer title and the count. Remove the marker lines, check the page, run the tests and stage the resolved file.',
    change: ['Jobs (7)', 'Jobs (0)', 'Ready jobs (0)', 'A count of zero is useful information, so keep it beside the new title.']
  },
  '4-7': {
    title: 'Catch a one-minute mistake',
    lang: 'js',
    code: 'const needsCall = minutes => minutes > 30;\nconst actual = needsCall(30);\nconst expected = true;\nconsole.log(actual === expected ? "PASS" : "FAIL");',
    lines: [
      'The shop promises a call once a customer has waited at least 30 minutes. This function accidentally waits until the time is greater than 30.',
      'Test the exact moment the promise starts. Save the answer the function actually gives.',
      'Record the answer the shop expects. At 30 minutes the customer should get a call.',
      'Compare the two answers. Print PASS if they match and FAIL if they differ.'
    ],
    terms: [
      ['=>', 'Takes the input on the left and gives back the result of the expression on the right.'],
      ['> 30', 'Strictly greater than 30. Exactly 30 makes this false.'],
      ['needsCall(30)', 'Run needsCall with 30 as its minutes input.'],
      ['true', 'A yes or no value. Here true means the shop should call.'],
      ['===', 'Checks whether two values match in both type and value.'],
      ['? "PASS" : "FAIL"', 'Choose the first message if the comparison is true and the second if it is false.']
    ],
    output: 'FAIL',
    why: 'At exactly 30, the function returns false but the promise requires true. Testing only 29 and 31 would miss this mistake.',
    change: ['> 30', '>= 30', 'PASS', 'The >= sign means greater than or equal to, so a wait of exactly 30 minutes now qualifies.']
  },
  '4-8': {
    title: 'Stop a build when a check fails',
    lang: 'text', label: 'Bash',
    code: '# This project has a lockfile and a build script.\n# One test fails.\nnpm ci && npm test && npm run build',
    lines: [
      'Assume the project records the exact packages it needs and has a command for building the app.',
      'Imagine one test fails on the shared machine. The test command reports that failure to the shell.',
      'Install packages first. If that succeeds, run the tests. Only start the build when the test command also succeeds.'
    ],
    terms: [
      ['npm', 'A tool for installing JavaScript packages and running project commands.'],
      ['npm ci', 'Install a clean copy of the packages using the versions in the lockfile.'],
      ['&&', 'Run the next command only if the previous command succeeds.'],
      ['npm test', 'Run the test command the team defined in package.json.'],
      ['npm run build', 'Run the project’s build script to prepare the app for use.']
    ],
    output: 'Install succeeds. Tests fail. The build is skipped.',
    why: 'The second pair of ampersands checks whether the tests passed. A failure stops this chain and gives the team a chance to fix the test.',
    change: ['One test fails.', 'All tests pass.', 'Install succeeds. Tests pass. The build starts.', 'Both earlier steps reported success, so the shell can run the build command.']
  },
  '4-9': {
    title: 'Give a contributor a first success',
    lang: 'text', label: 'README excerpt',
    code: '# Box Counter\nAdd two packing counts from the terminal.\nWith Node 22 installed, run `npm ci`.\nTry `npm run count -- 4 3`.\nCheck your edits with `npm test`.\nFirst task — Add a test for a box count of zero.',
    lines: [
      'Start the Markdown guide with the project name. A contributor can check that they opened the right folder.',
      'Explain what someone can accomplish with this tool in one sentence.',
      'Name the Node version and install the packages recorded in the project’s lockfile.',
      'The sample project defines a count script that adds two whole numbers. Give readers exact inputs so they can check their setup.',
      'Tell contributors how to run the checks before they submit a change.',
      'Suggest a small first contribution. For example, adding zero to three should give three.'
    ],
    terms: [
      ['#', 'At the start of a Markdown line, one hash and a space make a main heading.'],
      ['`npm ci`', 'The backticks mark a command in the guide. Type only the words inside them.'],
      ['npm run count', 'Run the script this example project named count in package.json.'],
      ['--', 'Pass the remaining inputs through npm to the script.'],
      ['4 3', 'The space separates the two numbers the script should add.']
    ],
    output: 'The example command should print 7.',
    why: 'The script adds 4 and 3. Giving readers this expected result lets them check whether the example worked before editing anything.',
    change: ['4 3', '0 3', 'The example command should print 3.', 'Adding zero leaves the second number unchanged, which makes this a useful first test.']
  }
});
