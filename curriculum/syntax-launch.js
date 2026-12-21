// Examples for shipping software and designing a solution with a customer.
Object.assign(window.learnExamples, {
  '11-0': {
    title: 'Read the newest events in a print server log',
    lang: 'text', label: 'Linux shell',
    code: 'cd /srv/print\npwd\nls -a\ntail -n 2 jobs.log',
    lines: [
      'Move into the folder for the print service on this example server.',
      'Print the full path so you can check that you are in the right place.',
      'List the folder contents. Look for jobs.log before trying to read it.',
      'Show the last two lines of that file, in the order they were written.'
    ],
    terms: [
      ['cd', 'Change the folder where commands will run.'],
      ['/srv/print', 'The first slash starts at the top of the file system. Enter srv and then print.'],
      ['pwd', 'Short for print working directory. A directory is a folder.'],
      ['ls', 'List files and folders.'],
      ['-a', 'Include names that start with a dot, like .config.'],
      ['-n 2', 'Ask tail for two lines from the end of the file.']
    ],
    output: '/srv/print\n.  ..  .config  jobs.log\n08:14 job 37 started\n08:15 job 37 done',
    why: 'On this sample server, pwd shows the folder, ls shows its contents, and tail reveals that job 37 finished.',
    change: ['-n 2', '-n 1', '/srv/print\n.  ..  .config  jobs.log\n08:15 job 37 done', 'With just one line requested, tail shows only the final event for job 37.']
  },
  '11-1': {
    title: 'Keep repair tickets when a server is replaced',
    lang: 'text', label: 'Storage plan',
    code: 'Damage photos → object storage\nPrice calculator → app server\nRepair tickets → shared database\nReplace the app server',
    lines: [
      'Save uploaded photos as separate files outside the running app.',
      'Run the price calculation on a machine you can replace.',
      'Save each ticket as a record the next machine can read.',
      'Imagine the old machine is gone and a new one starts from a clean copy of the app.'
    ],
    terms: [
      ['→', 'Read this arrow as “lives in.” This is a planning note, not a command.'],
      ['object storage', 'A service for saving files and finding each by its own name or key.'],
      ['app server', 'The computer that runs the calculator. Its temporary files disappear in this example when it is replaced.'],
      ['shared database', 'A separate store of records that both the old and new app can connect to.']
    ],
    output: 'The new app can reopen tickets and load the photos.',
    why: 'The new server reconnects to both storage services. Only the machine that runs the code was replaced.',
    change: ['shared database', 'temporary app files', 'The photos remain, but the new app has lost the ticket records.', 'Temporary files belonged to the old machine, so replacing it removed the only copy of the tickets.']
  },
  '11-2': {
    title: 'Check where a container starts',
    lang: 'text', label: 'Dockerfile',
    code: 'FROM node:22-alpine\nWORKDIR /desk\nCOPY report.js .\nCMD ["node", "-p", "process.cwd()"]',
    lines: [
      'Start with an image that already has Node.js installed.',
      'Choose /desk as the working folder. Docker creates the folder if needed.',
      'Copy report.js from the build folder into /desk. This example assumes that file exists.',
      'When the container starts, ask Node.js to print its working folder so you can check the setup.'
    ],
    terms: [
      ['FROM', 'Select the starting image for this build.'],
      [':22-alpine', 'The text after the colon selects the Node 22 image built on Alpine Linux.'],
      ['WORKDIR', 'Set the folder used by the following instructions.'],
      ['.', 'The dot after the filename means the current folder inside the image.'],
      ['CMD [', 'Set the default startup command. The first quoted item is the program. The other items are arguments passed to it.'],
      ['-p', 'Tell Node.js to evaluate the expression that follows and print its value.']
    ],
    output: '/desk',
    why: 'The container starts in /desk. The expression process.cwd() reads that folder path. This quick check runs before you switch to starting report.js.',
    change: ['/desk', '/reports', '/reports', 'Changing WORKDIR sets the new starting folder for the same Node.js command.']
  },
  '11-3': {
    title: 'Set a batch size at startup',
    lang: 'js',
    code: 'const env = { SIZE: "12" };\nconst size = Number(env.SIZE ?? "8");\nconst valid = Number.isInteger(size) && size > 0;\nconsole.log(valid ? size : "invalid");',
    lines: [
      'Use an object to stand in for the settings supplied to an app. The quotes make 12 text.',
      'Read SIZE, use "8" if the setting is missing, and turn the text into a number.',
      'Save true only if the size is a whole number greater than zero.',
      'Print the size if it passed both checks. Otherwise print invalid.'
    ],
    terms: [
      ['env.SIZE', 'The dot reads the setting named SIZE from the env object.'],
      ['??', 'Use the value on the right when the left side is missing or null. A supplied zero still gets checked.'],
      ['Number(', 'Convert the value inside the parentheses to a number.'],
      ['Number.isInteger', 'Check whether a value is a whole number.'],
      ['&&', 'Both checks must be true.'],
      ['? size : "invalid"', 'Pick size when valid is true, or the text after the colon when it is false.']
    ],
    output: '12',
    why: 'The text "12" becomes the number 12. It passes both checks, so the app can process 12 items at a time.',
    change: ['"12"', '"2.5"', 'invalid', 'The text converts to 2.5, which fails the whole-number check.']
  },
  '11-4': {
    title: 'Test the exact minute a pass expires',
    lang: 'py',
    code: 'def expired(minutes):\n    return minutes >= 30\ncases = [(29, False), (30, True)]\nfor minute, expected in cases:\n    print(minute, expired(minute) == expected)',
    lines: [
      'Give the rule a name and one input, the age of a pass in minutes.',
      'A pass expires as soon as it reaches 30 minutes.',
      'Pair each test minute with the answer the team expects.',
      'Take one pair at a time and put its two values into separate names.',
      'Print the minute and whether the result agrees with the expected answer.'
    ],
    terms: [
      ['def', 'Define a function you can call again with different inputs.'],
      [':', 'The indented lines below a colon belong to that function or loop.'],
      ['>=', 'Greater than or equal to. The exact cutoff counts.'],
      ['(29, False)', 'A pair of values. At 29 minutes the pass should still work.'],
      ['==', 'Compare the result with the expected answer. True here means the test passed.']
    ],
    output: '29 True\n30 True',
    why: 'At 29 the function returns False, which matches the first prediction. At 30 it returns True, which matches the second. Both tests pass.',
    change: ['>=', '>', '29 True\n30 False', 'With a strict greater-than check, a pass at exactly 30 minutes appears valid and the second test fails.']
  },
  '11-5': {
    title: 'Decide whether to release a tested build',
    lang: 'js',
    code: 'const build = { id: "C42", tests: true, smoke: true };\nconst approved = false;\nif (build.tests && build.smoke && approved) {\n  console.log("Release", build.id);\n} else {\n  console.log("Hold", build.id);\n}',
    lines: [
      'Record which build passed the automated tests and a quick check in staging.',
      'Record whether a person has approved this release. Approval is still pending.',
      'Check all three requirements together.',
      'If they all pass, print the instruction to release this exact build.',
      'Switch to the other path when any requirement fails.',
      'Keep the build in staging and print its ID.',
      'Close the block of instructions for a hold.'
    ],
    terms: [
      ['build.smoke', 'Read the result of a quick test of an important action, like creating one sample order.'],
      ['false', 'A yes-or-no value meaning no. It has no quotes.'],
      ['&&', 'Require the check on each side to pass.'],
      ['{', 'After if or else, a brace opens a group of instructions. The first pair on line one groups data instead.'],
      ['else', 'Run this block if the condition in parentheses is false.'],
      ['build.id', 'Look up the label C42 so the team knows which build the decision applies to.']
    ],
    output: 'Hold C42',
    why: 'The software passed its checks, but approval is still missing. This example prints a decision only.',
    change: ['approved = false', 'approved = true', 'Release C42', 'Approval was the last missing requirement, so all three checks now pass.']
  },
  '11-6': {
    title: 'Follow one receipt through two services',
    lang: 'py',
    code: 'events = [("Q2", "sales", "paid"), ("Q3", "sales", "cancelled"),\n          ("Q2", "printer", "offline")]\ntarget = "Q2"\nfor ticket, service, event in events:\n    if ticket == target:\n        print(service, event)',
    lines: [
      'Start a time-ordered list of events from two different purchases.',
      'Add a printer event for the first purchase and finish the list.',
      'Choose the purchase to follow.',
      'Split each record into a ticket ID, a service name and a description.',
      'Keep only records whose ticket ID matches the one you chose.',
      'Show the service and what happened, in the original order.'
    ],
    terms: [
      ['[', 'Start a list. Python keeps reading until it finds the closing square bracket.'],
      ['("Q2", "sales", "paid")', 'One record with three values in a fixed order. Python calls this a tuple.'],
      ['for ticket, service, event', 'Give each value in a record its own name on every trip through the loop.'],
      ['==', 'Check whether the two IDs have the same value.'],
      ['print(service, event)', 'The comma lets print show both values with a space between them.']
    ],
    output: 'sales paid\nprinter offline',
    why: 'The two Q2 records show payment followed by a printer problem. The cancellation belongs to Q3.',
    change: ['target = "Q2"', 'target = "Q3"', 'sales cancelled', 'Only the cancellation carries the Q3 ticket ID.']
  },
  '11-7': {
    title: 'Watch the rate of slow searches',
    lang: 'js',
    code: 'const total = 80;\nconst slow = 4;\nif (total === 0) {\n  console.log("No searches");\n} else {\n  const percent = slow / total * 100;\n  console.log(percent > 5 ? "Alert" : "OK");\n}',
    lines: [
      'Count all searches during the last five minutes.',
      'Count how many of those searches took over two seconds.',
      'Check for a window with no activity before doing any division.',
      'If there were no searches, report the missing data.',
      'Use the next block when there is traffic to measure.',
      'Divide the slow count by all searches, then convert that share to a percentage.',
      'Raise an alert only above 5 percent.',
      'Finish the block for windows with traffic.'
    ],
    terms: [
      ['===', 'Check that total is exactly the number zero.'],
      ['/', 'Divide the number of slow searches by the total count.'],
      ['* 100', 'Multiply a share such as 0.05 by 100 to express it as 5 percent.'],
      ['> 5', 'Exactly 5 does not trigger this rule. The value must be higher.'],
      ['? "Alert" : "OK"', 'Choose Alert for a true comparison and OK otherwise.']
    ],
    output: 'OK',
    why: 'Four slow searches out of 80 is exactly 5%. The team chose to alert only above 5%.',
    change: ['slow = 4', 'slow = 5', 'Alert', 'Five slow searches out of 80 is 6.25%, above the alert threshold.']
  },
  '11-8': {
    title: 'Check a small rollout before expanding',
    lang: 'py',
    code: 'old_rate = 2 / 100\nrequests, errors = 150, 7\nif requests < 100:\n    print("Wait")\nelif errors / requests > 2 * old_rate:\n    print("Pause")\nelse:\n    print("Expand")',
    lines: [
      'The current version failed twice in 100 tries. Save its error rate as a fraction.',
      'The small group using the new version made 150 requests, and seven failed.',
      'Check whether the new version has enough requests for this rule.',
      'If there are too few, collect more data.',
      'Otherwise, check whether the new failure rate exceeds twice the old one.',
      'Stop expanding when the new version breaks that limit.',
      'Take the remaining path when there is enough data and the limit holds.',
      'Invite a larger group to try the new version.'
    ],
    terms: [
      ['requests, errors = 150, 7', 'Assign values in order. requests gets 150 and errors gets 7.'],
      ['< 100', 'Fewer than 100 requests means this sample is too small for the team’s rule.'],
      ['elif', 'Short for else if. Try this check only if the earlier check was false.'],
      ['errors / requests', 'Find the share of requests that failed on the new version.'],
      ['2 * old_rate', 'Double the earlier error rate to get the pause threshold.']
    ],
    output: 'Pause',
    why: 'Seven failures in 150 requests is about 4.67%. That exceeds twice the old rate of 2%, so the team pauses.',
    change: ['150, 7', '150, 6', 'Expand', 'Six failures in 150 requests is exactly 4%, so the rate stays within the limit.']
  },
  '11-9': {
    title: 'Decide if the previous version is safe to restore',
    lang: 'text', label: 'Incident log',
    code: '09:10  Dispatch update D6 goes live\n09:13  12 of 60 labels fail to print\n09:14  Pause rollout and use manual labels\n09:15  D5 can read current records\n09:20  Next update due',
    lines: [
      'Record the time and version so everyone can follow the same timeline.',
      'Describe the impact with a count. The timing alone cannot prove the cause.',
      'Stop sending the update to more users and give staff a way to keep working.',
      'Check that the previous working version can still read the data D6 wrote.',
      'Set a time to tell dispatch what changed, even if the issue is still open.'
    ],
    terms: [
      ['09:13', 'A timestamp records when the team saw the problem.'],
      ['12 of 60', 'This tells dispatch that one in five label attempts failed.'],
      ['Pause rollout', 'Stop expanding the release while the team investigates.'],
      ['D5', 'The last working version and the candidate for a rollback.'],
      ['current records', 'Data saved since the update. The older app needs to understand it.']
    ],
    output: 'Restore D5, print a test label and check the failure rate. Update dispatch by 09:20.',
    why: 'D5 passed the compatibility check. A test label and fresh error counts help the team verify recovery.',
    change: ['can read', 'cannot read', 'Keep manual labels in place. Prepare a compatible fix and update dispatch by 09:20.', 'D5 cannot read the latest records, so restoring it could leave the app unable to work with new labels.']
  },
  '12-0': {
    title: 'Find the slow step at a repair desk',
    lang: 'text', label: 'Interview notes',
    code: 'Lead asks for automatic texts.\nYou ask, “What happened on the last pickup?”\nClerk says, “I waited seven minutes for a signature.”\nYou ask, “How often did that happen last week?”',
    lines: [
      'Write down the feature request so you can revisit it after learning how the desk works.',
      'Ask for one real event the clerk can remember.',
      'Listen for a delay and the exact step where it happened.',
      'Check how often that step slows the team down before choosing a fix.'
    ],
    terms: [
      ['automatic texts', 'A suggested solution. The team still needs to find the cause of the delay.'],
      ['What happened', 'An open question lets the clerk explain the work in their own words.'],
      ['seven minutes', 'The delay for one pickup. It is too soon to call this the average.'],
      ['last week', 'A fixed period makes it easier to count how often something happened.']
    ],
    output: 'Watch the signature step and ask whose approval the clerk needs.',
    why: 'A signature held up this pickup. Watching one handoff will show whether a text could help.',
    change: ['for a signature', 'for the printer', 'Watch the print step and ask what happens when a job gets stuck.', 'The clerk named the printer as the delay, so follow a print job next.']
  },
  '12-1': {
    title: 'Measure time saved at the return desk',
    lang: 'py',
    code: 'before = [14, 18]\nafter = [11, 13]\nold = sum(before) / len(before)\nnew = sum(after) / len(after)\nsaved = (old - new) / old * 100\nprint(str(round(saved)) + "%")',
    lines: [
      'Record the minutes spent on two returns before changing the process.',
      'Record the same measure for two returns after the change.',
      'Add the earlier times and divide by the number of returns to find the original average.',
      'Repeat the calculation for the new group.',
      'Find the minutes saved, compare them with the original average and convert the share to a percent.',
      'Round to a whole number, turn it into text and attach the percent sign.'
    ],
    terms: [
      ['[14, 18]', 'Square brackets collect two numbers in a list.'],
      ['sum(before)', 'Add all the numbers in the before list.'],
      ['len(before)', 'Count the entries in that list.'],
      ['(old - new)', 'The parentheses make Python subtract first.'],
      ['/ old', 'Use the original average as the starting point for the comparison.'],
      ['str(round(saved))', 'Work from the inside out. Round the number first, then make it text so you can add a symbol.']
    ],
    output: '25%',
    why: 'The averages are 16 and 12 minutes. Saving 4 of the original 16 minutes cuts the time by one quarter.',
    change: ['[11, 13]', '[7, 9]', '50%', 'The new average is 8 minutes, half of the original 16.']
  },
  '12-2': {
    title: 'Give a two-day pilot a pass rule',
    lang: 'text', label: 'Pilot plan',
    code: 'Users = evening repair crew\nTask = scan a bike tag to see its repair bay\nExcluded = changing the assigned bay\nPass = at least 9 of 10 correct within 3 seconds\nDay 2 = 8 correct and on time',
    lines: [
      'Choose one team to try the feature.',
      'Give them a full task with a clear result on the screen.',
      'Keep editing outside this small test.',
      'Agree on both accuracy and speed before anyone tests the tool.',
      'Count only scans that meet both requirements.'
    ],
    terms: [
      ['=', 'In these planning notes, read this as “is.” Each line pairs a label with a decision.'],
      ['Excluded', 'Work the team has agreed to leave out of this pilot.'],
      ['at least 9', 'Nine or ten qualifying scans pass the test.'],
      ['within 3 seconds', 'A correct answer that takes longer than three seconds misses the speed target.']
    ],
    output: 'Review the two missed scans before expanding.',
    why: 'Eight scans met both requirements. The crew agreed that at least nine had to qualify.',
    change: ['8 correct', '9 correct', 'The pilot meets the rule. Discuss a second crew with the lead.', 'Nine successful scans meet the minimum the crew set.']
  },
  '12-3': {
    title: 'Follow the last rental bike through the system',
    lang: 'text', label: 'Request trace',
    code: 'Kiosk → API   Rent bike 42\nAPI → Database   Claim 42 only if free\nDatabase → API   1 row changed\nAPI → Kiosk   Show the result',
    lines: [
      'The screen sends the bike number to the service that handles rentals.',
      'Ask the database to check availability and claim the bike in one operation.',
      'The database reports how many records it changed for this request.',
      'The service uses that count to tell the screen whether the claim worked.'
    ],
    terms: [
      ['→', 'Read the arrow from sender to receiver. The words on the right describe the message.'],
      ['API', 'The part of the app that accepts rental requests and reports the result.'],
      ['only if free', 'The database changes the record only if the bike is still available at that instant.'],
      ['1 row changed', 'The database updated one bike record for this request.']
    ],
    output: 'The kiosk confirms the rental of bike 42.',
    why: 'The database changed the record from free to rented. A second kiosk trying to claim the same bike must also pass that check.',
    change: ['1 row changed', '0 rows changed', 'The kiosk offers a new list of available bikes.', 'Zero changed rows means this request did not claim the bike.']
  },
  '12-4': {
    title: 'Check a parcel lookup before showing the result',
    lang: 'js',
    code: 'const reply = { status: 200, locker: "L7", floor: 1 };\nconst name = reply.locker;\nif (reply.status === 404) {\n  console.log("Check parcel number");\n} else if (reply.status === 200 && typeof name === "string" && name.trim()) {\n  console.log(name.trim());\n} else console.log("Try later");',
    lines: [
      'Model a successful reply with a locker name and an extra floor number.',
      'Read only the field the screen needs to display.',
      'Check for the status the service sends when it cannot find the parcel.',
      'Ask the person to check the parcel number if that happens.',
      'For a successful lookup, make sure the locker is text that contains more than spaces.',
      'Show the cleaned locker name.',
      'Use a safe message for other replies, including a missing locker name.'
    ],
    terms: [
      ['status: 200', 'Inside an object, a colon connects a field name to its value. Here 200 means success.'],
      ['reply.locker', 'Read the locker field. Extra fields such as floor do not affect this lookup.'],
      ['===', 'Check for the same value and type. The number 200 differs from the text "200".'],
      ['typeof name', 'Ask what kind of value name holds. A text value has the type "string".'],
      ['&&', 'Check from left to right and stop at the first failed test. This protects the call to trim.'],
      ['.trim()', 'Remove spaces at both ends. If only spaces were present, empty text fails the condition.']
    ],
    output: 'L7',
    why: 'The status is 200 and L7 is a usable locker name. The screen can ignore the floor number.',
    change: ['"L7"', '7', 'Try later', 'The number 7 fails the text check, so the screen uses its backup message.']
  },
  '12-5': {
    title: 'Carry unfinished photo uploads into the next minute',
    lang: 'py',
    code: 'arrivals = [7, 3, 1]\nspeed = 4\nwaiting = 0\nfor count in arrivals:\n    waiting = max(0, waiting + count - speed)\n    print(waiting)',
    lines: [
      'List the number of uploads that arrive at the start of each minute.',
      'One worker can finish four uploads in a minute.',
      'Start with an empty queue.',
      'Take the next minute’s arrivals from the list.',
      'Add the new jobs to the leftovers, subtract the work the service can do and keep the result at zero or above.',
      'Show how many uploads are still waiting after this minute.'
    ],
    terms: [
      ['for count in arrivals', 'Run the indented lines once per list entry. count takes the values 7, 3 and 1.'],
      ['waiting =', 'Replace the old count only after Python finishes the calculation on the right.'],
      ['waiting + count', 'Combine earlier unfinished uploads with this minute’s new uploads.'],
      ['- speed', 'Subtract one minute of processing capacity.'],
      ['max(0,', 'Keep the larger of zero and the calculated count. The queue cannot have a negative size.']
    ],
    output: '3\n2\n0',
    why: 'Three uploads remain after minute one. Adding three and finishing four leaves two. In minute three the worker finishes all three available jobs.',
    change: ['speed = 4', 'speed = 5', '2\n0\n0', 'At five uploads per minute, the worker clears the two leftovers and three new uploads in minute two.']
  },
  '12-6': {
    title: 'Plan for a busy minute on a ticket site',
    lang: 'js',
    code: 'const peak = 90;\nconst spare = 0.2;\nconst perServer = 25;\nconst target = peak * (1 + spare);\nconsole.log(Math.ceil(target / perServer));',
    lines: [
      'Start with a peak of 90 requests per second.',
      'Allow an extra 20 percent of demand during a rush.',
      'One server handles 25 requests each second in a load test.',
      'Multiply the peak by 1.2 to include the original traffic plus the spare capacity.',
      'Divide by the capacity of one server and round up to a whole server count.'
    ],
    terms: [
      ['const', 'Give a value a name that stays fixed during this calculation.'],
      ['0.2', 'Write 20 percent as a decimal by dividing 20 by 100.'],
      ['(1 + spare)', 'Add the original 100 percent and the extra share before multiplying.'],
      ['*', 'Multiply the peak traffic by that combined amount.'],
      ['/', 'Divide the target by what one server can handle.'],
      ['Math.ceil', 'Round upward to the nearest whole number so even a partial server load is covered.']
    ],
    output: '5',
    why: 'The target is 108 requests per second. Four servers handle only 100, while five can handle 125 in this estimate.',
    change: ['perServer = 25', 'perServer = 30', '4', 'Four faster servers can handle 120 requests per second, enough for the 108 target.']
  },
  '12-7': {
    title: 'Keep a menu readable during an outage',
    lang: 'js',
    code: 'function menu(online, action, minutes) {\n  if (online) return "Live menu";\n  if (action === "view" && minutes <= 10) {\n    return "Saved menu";\n  }\n  return "Wait for service";\n}\nconsole.log(menu(false, "view", 6));',
    lines: [
      'Create a rule that accepts the service status, the customer’s action and the age of the saved menu.',
      'When the service is online, use the live menu and stop here.',
      'During an outage, allow viewing only if the saved menu is at most ten minutes old.',
      'Tell the user this copy was saved earlier.',
      'Finish the block for a permitted view.',
      'For orders or an older copy, ask the customer to wait.',
      'End the menu rule.',
      'Try an offline view with a six-minute-old copy and print the result.'
    ],
    terms: [
      ['function menu', 'Name a reusable set of instructions. The names inside the parentheses are its inputs.'],
      ['return', 'Send a result back to the caller and stop the function right away.'],
      ['===', 'Check that the action matches the exact text "view".'],
      ['&&', 'Both the action and the age check must pass.'],
      ['<= 10', 'Ten minutes old or younger is allowed.'],
      ['false', 'The first input says the live service is offline.']
    ],
    output: 'Saved menu',
    why: 'The live service is offline, but the customer only wants to look. The saved copy is six minutes old and falls within the limit.',
    change: ['false, "view"', 'false, "order"', 'Wait for service', 'An order requires a live check even when the saved menu is recent.']
  },
  '12-8': {
    title: 'Let a receptionist try the room finder',
    lang: 'text', label: 'Demo script',
    code: 'You spent six minutes finding a room yesterday.\nRoom A shows a confirmed opening at noon.\nRoom B shows “Calendar unavailable.”\nTry booking a room for noon. What would you check first?',
    lines: [
      'Open with a delay the receptionist described so the task feels familiar.',
      'Demonstrate what a working calendar lookup looks like.',
      'Show how the tool handles a missing response. An unknown room status needs a separate check.',
      'Hand over the screen. Watch the receptionist choose a next step before offering tips.'
    ],
    terms: [
      ['six minutes', 'A concrete example of the time the person spent on a real task.'],
      ['confirmed opening', 'The calendar has returned a usable time.'],
      ['Calendar unavailable', 'The calendar could not be read. Room B may be occupied or free.'],
      ['What would you check first?', 'A question that reveals what the user looks for without giving away the next click.']
    ],
    output: 'Room A is a candidate for noon. Check Room B another way before offering it.',
    why: 'Only one calendar supplied a confirmed opening. Watch whether the receptionist notices the missing information.',
    change: ['Calendar unavailable', 'Open at noon', 'Both rooms are candidates for noon. Watch how the receptionist chooses.', 'Both calendars now report openings, so the demo can explore how the user chooses between them.']
  },
  '12-9': {
    title: 'Explain a design choice with evidence',
    lang: 'text', label: 'Interview answer',
    code: 'In a practice clinic, staff kept reopening the same form.\nI saved a draft after each step, which added database writes.\nIn 40 simulated visits, restarts fell from 10 to 4.\nNext I would test interrupted visits with staff using mock data.',
    lines: [
      'Identify the setting and the problem while being clear that this was practice.',
      'Name your own change and one cost another engineer might ask about.',
      'Give the sample size and the before and after counts so someone can check the claim.',
      'Propose a test with the people who would actually use the tool.'
    ],
    terms: [
      ['I saved a draft', 'This describes the specific part you built.'],
      ['database writes', 'Each save sends another change to storage, adding work for the database.'],
      ['simulated visits', 'These are test cases. They cannot tell us yet how real staff will use the feature.'],
      ['from 10 to 4', 'The first count is the starting point. The second is the observed result after the change.'],
      ['mock data', 'Invented records that let people try the workflow without using patient details.']
    ],
    output: 'The simulation showed 6 fewer restarts in 40 visits, a 60% drop.',
    why: 'Subtract 4 from 10 to get 6 avoided restarts. Divide 6 by the original 10 to find the percentage drop.',
    change: ['from 10 to 4', 'from 10 to 8', 'The simulation showed 2 fewer restarts in 40 visits, a 20% drop.', 'Two fewer restarts divided by the original ten gives a drop of 20%.']
  }
});
