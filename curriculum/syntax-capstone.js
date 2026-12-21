Object.assign(window.learnExamples, {
 '13-0': {
  title:'Turn a broad request into a testable promise',
  lang:'text',label:'Pilot brief',
  code:`User → morning dispatch lead
Decision → which orders need a second look?
Time limit → 6 minutes per check
Trial time → 7 minutes`,
  lines:[
   'Name one person who will use the result. You can ask the lead how the morning check works.',
   'Write down the choice that person needs to make. They still decide whether to call.',
   'Set a limit before the trial. A check taking exactly six minutes would pass.',
   'Record the actual time using the same unit as the limit.'
  ],
  terms:[
   ['User','The person doing the job during this test.'],
   ['→','Read the label on the left and its value on the right. This arrow is a writing aid.'],
   ['Time limit','The longest check the team agreed to accept.'],
   ['Trial time','The time you measured when someone tried the new process.']
  ],
  output:'Over the limit by 1 minute',
  why:'The check took 7 minutes. The lead needed it done in 6 minutes or less.',
  change:['7 minutes','4 minutes','Within the limit by 2 minutes','The lead finishes in 4 minutes, leaving 2 minutes to spare.']
 },
 '13-1': {
  title:'Spot a repeat order and a missing time',
  lang:'py',
  code:`rows = [("K7", 8), ("N2", None), ("K7", 9)]
ids = [code for code, delay in rows]
print(len(rows), len(set(ids)))
for code, delay in rows:
    if delay is None:
        print(code)`,
  lines:[
   'Make a list of three observations. Each pair contains an order ID and a delay in minutes.',
   'Take the first item of each pair to build a list of IDs. K7 appears twice.',
   'Print the total number of observations, then the number of different IDs.',
   'Visit each pair again. The two names hold the current ID and delay.',
   'Check for a missing delay. Zero would mean the order is on time.',
   'The extra spaces put this line inside the check, so only orders missing a delay are printed.'
  ],
  terms:[
   ['[','Starts a list of items. The matching closing bracket ends it.'],
   ['code, delay','Two names receive the two parts of one pair, in order.'],
   ['len','Counts the items inside a collection.'],
   ['set(ids)','Keeps each ID only once for this count.'],
   ['is None','Checks whether the value is missing.']
  ],
  output:'3 2\nN2',
  why:'There are three rows but only two different orders. N2 is the only order without a time.',
  change:['"K7", 9','"M4", 9','3 3\nN2','Giving the final row its own ID raises the unique count to three. N2 still needs review.']
 },
 '13-2': {
  title:'Decide whether a parcel needs a reminder',
  lang:'js',
  code:`function reminder(minutes) {
  if (!Number.isFinite(minutes)) return "check time";
  return minutes >= 10 ? "remind" : "wait";
}
console.log(reminder(10));`,
  lines:[
   'Name the rule reminder. The number you pass in will be called minutes.',
   'If the input is missing or is not a usable number, stop and ask someone to check it.',
   'Choose the first message when the delay is ten minutes or more. Otherwise choose the second.',
   'Close the function. Its instructions run only when someone calls it.',
   'Call the rule with exactly ten minutes and display the message it returns.'
  ],
  terms:[
   ['Number.isFinite','Checks for a number that is neither infinite nor invalid. It also rejects missing values.'],
   ['!','Flips true to false and false to true. Here that catches unusable times.'],
   ['return','Ends this call and sends one value back.'],
   ['>=','Means greater than or equal to. Ten counts too.'],
   ['?','Starts the choice for a true test. The colon separates the false choice.']
  ],
  output:'remind',
  why:'The input is a valid number and exactly meets the ten-minute limit.',
  change:['reminder(10)','reminder(null)','check time','The missing value fails the number check, so the function stops before comparing times.']
 },
 '13-3': {
  title:'Sort the parcels that still need attention',
  lang:'js',
  code:`const parcels = [["P6", 12], ["R4", 3], ["D1", 18]];
const waiting = parcels.filter(row => row[1] >= 10);
waiting.sort((a, b) => b[1] - a[1]);
const ids = waiting.map(row => row[0]);
console.log(ids.join(", "));`,
  lines:[
   'Each inner pair holds a parcel ID and its wait in minutes.',
   'Keep only parcels waiting ten minutes or longer. P6 and D1 pass the test.',
   'Compare two waits at a time. Subtracting in this order puts the longest wait first.',
   'Make a list containing just the IDs in the new order.',
   'Combine the IDs into a single line of text and display it.'
  ],
  terms:[
   ['row[1]','Reads the second item, the wait. Counting positions starts at zero.'],
   ['filter','Builds a new list from rows that pass a test.'],
   ['=>','Separates a small function’s inputs from the work it does.'],
   ['sort','Reorders the waiting list using the comparison in parentheses.'],
   ['map','Turns each row into one new value, here the ID.'],
   ['join','Puts the text between the quotes between consecutive IDs.']
  ],
  output:'D1, P6',
  why:'R4 has waited only three minutes. Of the remaining parcels, D1 has waited six minutes longer than P6.',
  change:['"R4", 3','"R4", 21','R4, D1, P6','R4 passes the ten-minute test and moves straight to the front with the longest wait.']
 },
 '13-4': {
  title:'Make one readable line per pickup',
  lang:'js',
  code:`const pickups = [["Bay A", 4], ["Bay B", 2]];
for (const [bay, count] of pickups) {
  console.log(bay + " | " + count + " bags");
}`,
  lines:[
   'Each pair holds the name of a pickup bay and the number of bags there.',
   'Take one pair at a time and give its two parts easy names.',
   'Combine the bay, divider, count and unit. Print the finished line.',
   'End this pass through the loop. If another pair is waiting, the loop starts again.'
  ],
  terms:[
   ['for','Begins a loop so one instruction can run several times.'],
   ['[bay, count]','Gives the first item the name bay and the second the name count.'],
   ['of','Points to the list to read from.'],
   ['+','Joins text here. The number becomes part of the message.'],
   ['" | "','The spaces and vertical line are text that helps a reader separate the two fields.']
  ],
  output:'Bay A | 4 bags\nBay B | 2 bags',
  why:'There are two pairs. The loop prints once for each pair, in the order they appear.',
  change:['"Bay B", 2','"Bay B", 5','Bay A | 4 bags\nBay B | 5 bags','Only the second pair changes, so the first line stays the same.']
 },
 '13-5': {
  title:'Check both numbers in a draft summary',
  lang:'py',
  code:`checks = [((4, 1), (4, 1)), ((2, 2), (2, 0))]
matches = 0
for actual, draft in checks:
    if actual == draft:
        matches += 1
print(matches, "of", len(checks))`,
  lines:[
   'Each check compares two pairs of counts. The first pair is trusted. The second comes from a simulated draft.',
   'Start at zero because no drafts have been checked yet.',
   'Read the trusted pair and the draft pair for one check at a time.',
   'Compare the pairs in order. Both counts must match.',
   'Add one to the total only for a fully correct draft.',
   'After the loop, print the number of matches and the number of checks.'
  ],
  terms:[
   ['(4, 1)','A tuple keeps two values together in order, here four calls and one review.'],
   ['==','Tests whether two values are equal. A single equals sign assigns a value.'],
   [':','Ends the opening line of a block. The indented lines belong to it.'],
   ['+= 1','Adds one to the current count and saves the new value.'],
   ['len(checks)','Counts how many checks were tried.']
  ],
  output:'1 of 2',
  why:'Only the first draft is an exact match. The second draft dropped two reviews.',
  change:['(2, 0)','(2, 2)','2 of 2','The second draft now includes both reviews, so both pairs agree with the trusted counts.']
 },
 '13-6': {
  title:'Catch the mistake right at a cutoff',
  lang:'js',
  code:`function needsHelp(wait) {
  return wait > 20;
}
const tests = [[19, false], [20, true], [21, true]];
const missed = tests.filter(([wait, expected]) => needsHelp(wait) !== expected);
console.log(missed.length);`,
  lines:[
   'Create a rule for a desk that promises help at twenty minutes or more.',
   'This first attempt checks for a wait strictly longer than twenty. Look closely at the cutoff.',
   'Close the function before setting up the tests.',
   'Pair each wait with the answer we want. Test just below, right at and just above the limit.',
   'Run each wait through the rule. Keep a pair only if the answer differs from the expected one.',
   'Print how many tests caught a problem.'
  ],
  terms:[
   ['>','Means strictly greater than. Equal values fail this check.'],
   ['true','A yes answer. The word false means no.'],
   ['[wait, expected]','Unpacks the test pair so the function can use the two values by name.'],
   ['!==','Checks for a difference in value or type.'],
   ['.length','Reads the number of entries in this list.']
  ],
  output:'1',
  why:'The function returns false for 20, even though the desk promised help at exactly 20 minutes.',
  change:['> 20','>= 20','0','Adding the equals sign includes the boundary value, so all three tests now agree.']
 },
 '13-7': {
  title:'Check a queue against a manual list',
  lang:'text',label:'Shadow test',
  code:`Manual checks → Q1, Q4, Q9
Trial queue → Q1, Q4
Stop if → any confirmed order is missing
Backup → keep the manual list`,
  lines:[
   'Record the IDs that a person has already checked and confirmed.',
   'Run the new tool beside the current process. No messages go out from the trial.',
   'Decide in advance what would make you pause the trial.',
   'Keep a working alternative so the dispatcher can finish the round.'
  ],
  terms:[
   ['Manual checks','The confirmed cases you use for comparison.'],
   ['Trial queue','The cases the new tool found for the same round.'],
   ['Stop if','A condition that tells the person in charge when to pause.'],
   ['Backup','The process to follow while the new tool is being fixed.']
  ],
  output:'Pause the trial. Q9 is missing.',
  why:'Q9 is on the confirmed list but absent from the trial. The dispatcher keeps working from the manual list.',
  change:['queue → Q1, Q4','queue → Q1, Q4, Q9','Continue the supervised trial.','All three confirmed orders appear. This check passes for one round, so keep comparing the lists.']
 },
 '13-8': {
  title:'Check the slowest round',
  lang:'py',
  code:`minutes = [3, 4, 6]
misses = [0, 0, 0]
on_time = max(minutes) <= 5
complete = sum(misses) == 0
print("GO" if on_time and complete else "HOLD")`,
  lines:[
   'Store the time taken for each of three test rounds.',
   'Count how many late orders the tool missed in those same rounds.',
   'Look at the longest round. Save whether it finished in five minutes or less.',
   'Add up the missed orders. Save whether that total is zero.',
   'Display GO only when both checks pass. Otherwise display HOLD.'
  ],
  terms:[
   ['max(minutes)','Finds the largest time in the list.'],
   ['<=','Means less than or equal to. Five minutes is allowed.'],
   ['sum(misses)','Adds the three counts together.'],
   ['and','Requires both checks to be true.'],
   ['else','Introduces the fallback value to use when a check fails.']
  ],
  output:'HOLD',
  why:'No orders were missed, but the six-minute round broke the time promise. Looking at the average could hide that slow round.',
  change:['4, 6','4, 5','GO','The slowest round now takes five minutes, and zero missed orders means the second check also passes.']
 },
 '13-9': {
  title:'Support a portfolio claim with evidence',
  lang:'text',label:'Case study excerpt',
  code:`Before → 12 minutes per round
After → 8 minutes per round
Evidence → 3 simulated rounds
Next → compare with a real shift`,
  lines:[
   'Give the reader a starting point with a clear unit of time.',
   'Use the same unit for the trial so the reader can compare the two values.',
   'Say how much testing you did and where the data came from.',
   'Describe a follow-up that would tell you if this result holds outside the simulation.'
  ],
  terms:[
   ['Before','The time it took using the original process.'],
   ['After','The time it took with the prototype.'],
   ['simulated','These rounds used invented data for practice.'],
   ['Next','A proposed check that still needs to happen.']
  ],
  output:'In three simulated rounds, the prototype saved 4 minutes per round.',
  why:'Subtract 8 from 12 to find the time saved. Naming the simulation keeps the claim honest.',
  change:['8 minutes','13 minutes','In three simulated rounds, the prototype took 1 extra minute per round.','Thirteen minutes is one more than twelve. Report the slowdown and investigate it before expanding the trial.']
 }
});
