// A bike rental desk gives the agent lessons one story to follow.
Object.assign(window.learnExamples, {
  '9-0': {
    title: 'Choose the right check at the rental desk',
    lang: 'text', label: 'Decision guide',
    code: `Customer → Can I still get a bike?
Ask → Do you already have a reservation?
If yes → Check my reservation
If no → Check available bikes
Reply → No`,
    lines: [
      'The customer might have a bike on hold or need a new rental.',
      'The agent asks one question to tell those situations apart.',
      'An existing reservation calls for a lookup on the signed-in account.',
      'For a new rental, start with the bikes that are free.',
      'The customer says no, so follow the fourth line.'
    ],
    terms: [
      ['→', 'Read the text on the right as the message or action for this step.'],
      ['Ask', 'Pause and get the detail that would change the next action.'],
      ['If', 'Follow this path only when its condition matches the reply.'],
      ['Reply', 'This is the new information the agent can use.']
    ],
    output: 'Check available bikes',
    why: 'The agent recognized an unclear request. Once the customer answers, a fixed rule picks the lookup.',
    change: ['Reply → No', 'Reply → Yes', 'Check my reservation', 'A yes means the customer has a reservation to look up.']
  },

  '9-1': {
    title: 'Describe a tool that counts free bikes',
    lang: 'text', label: 'Tool description',
    code: `countFreeBikes(branch)
Required input → branch name
Returns → number of free bikes
Read only → cannot reserve a bike
Sample stock → East 4, West 2
Call → countFreeBikes("East")`,
    lines: [
      'Give the tool a name that says exactly what it does.',
      'The agent must give one branch name before it can call the tool.',
      'The answer is a number, so the app can compare it with the group size.',
      'The tool may check stock. Booking needs a separate action.',
      'Use a tiny sample with four bikes at East and two at West.',
      'Pass the branch name East to the tool.'
    ],
    terms: [
      ['countFreeBikes', 'The function name tells the app which tool to use.'],
      ['(branch)', 'The parentheses hold a name for the input the tool expects.'],
      ['"East"', 'Quotes mark the actual text sent in this call.'],
      ['Returns', 'This tells the agent what kind of answer to expect.']
    ],
    output: '4',
    why: 'East has four free bikes in the sample. Reading that number leaves all four available.',
    change: ['"East"', '"West"', '2', 'The West branch lists two bikes in the sample stock.']
  },

  '9-2': {
    title: 'Check a tool name and bike tag',
    lang: 'js',
    code: `const call = {name: "findBike", tag: "B317"};
const format = /^B[0-9]{3}$/;
const rightTool = call.name === "findBike";
const rightTag = format.test(call.tag);
console.log(rightTool && rightTag);`,
    lines: [
      'Store the proposed tool and its bike tag together in one object.',
      'Describe the whole tag as a capital B followed by exactly three digits.',
      'Compare the requested name with the one tool this screen allows.',
      'Check whether the tag matches the pattern. The answer is true or false.',
      'Print true only when both checks pass.'
    ],
    terms: [
      ['call.name', 'The dot reads the name field from the call object.'],
      ['/^B[0-9]{3}$/', 'The slashes enclose a text pattern. The ^ marks the start and $ marks the end, so the pattern checks the whole tag.'],
      ['[0-9]{3}', 'Pick a digit from 0 through 9 exactly three times.'],
      ['===', 'Check that the values are equal and have the same type.'],
      ['.test(', 'Check the text inside the parentheses against the pattern.'],
      ['&&', 'Read this as “and”. Both sides must be true here.']
    ],
    output: 'true',
    why: 'The name matches and B317 has three digits after B. The app still needs to check access before sharing any bike details.',
    change: ['B317', 'B31', 'false', 'B31 has only two digits after B, so the tag check fails.']
  },

  '9-3': {
    title: 'Read a rental for its owner',
    lang: 'py',
    code: `rentals = {"H5": {"owner": 24, "bike": "Lime"}}
customer = 24
row = rentals.get("H5")
if row and row["owner"] == customer:
    print(row["bike"])
else:
    print("unavailable")`,
    lines: [
      'Store one rental under H5. Its details are a second dictionary with an owner and a bike name.',
      'Use 24 as the signed-in customer for this example.',
      'Ask for H5. Python gives us None if the rental is missing.',
      'First check that a record exists, then compare its owner with the customer.',
      'The spaces at the start put this line inside the successful check.',
      'Take the other path when either check fails.',
      'Show one simple message for both missing and private records.'
    ],
    terms: [
      ['.get("H5")', 'Find the record labeled H5 without raising an error if it is missing.'],
      ['and', 'Check the right side only if the left side passes. This avoids reading fields on None.'],
      ['["owner"]', 'Square brackets read the value stored under the key owner.'],
      ['==', 'Compare values. A single = would assign a value instead.'],
      ['else:', 'The colon starts the indented group that runs when the check fails.']
    ],
    output: 'Lime',
    why: 'Customer 24 owns H5, so the lookup can reveal the bike name.',
    change: ['customer = 24', 'customer = 25', 'unavailable', 'Customer 25 does not own H5, so the lookup hides the bike name.']
  },

  '9-4': {
    title: 'Keep approval tied to one bike',
    lang: 'js',
    code: `const draft = {bike: "Lime", approved: true};
const choice = "Sky";
if (draft.bike !== choice) {
  draft.approved = false;
}
draft.bike = choice;
console.log(draft.bike, draft.approved);`,
    lines: [
      'Start with a booking draft for Lime that the customer already approved.',
      'The next message selects Sky.',
      'Compare the old bike with the new choice before replacing anything.',
      'A different bike needs a fresh yes from the customer.',
      'The closing brace ends the part that only runs for a different bike.',
      'Store the latest choice for the next message.',
      'Print the selected bike and whether it is approved.'
    ],
    terms: [
      ['const', 'Keep the same object under the name draft. Its fields can still change.'],
      ['!==', 'Test whether two values differ in value or type.'],
      ['{', 'After if, this opens the group of lines controlled by the check.'],
      ['draft.approved', 'The dot selects one field in the saved draft.'],
      ['= false', 'Store a no in the approval field.'],
      [',', 'Inside console.log, the comma separates two values to print.']
    ],
    output: 'Sky false',
    why: 'The customer approved Lime. Switching to Sky clears that approval before the app saves the new bike.',
    change: ['"Sky"', '"Lime"', 'Lime true', 'The bike stayed the same, so the earlier approval still applies.']
  },

  '9-5': {
    title: 'Confirm a rental extension',
    lang: 'text', label: 'Confirmation screen',
    code: `East desk · Bike B317
Return today → 4 PM to 6 PM
Extra fee → $8
[Extend to 6 PM for $8] [Keep 4 PM]
Choice → Extend
Final availability → Full`,
    lines: [
      'Identify the bike and branch so the customer can catch a mix-up.',
      'Show the current return time and the proposed time together.',
      'Make the extra cost visible before asking for a decision.',
      'Offer a clear way to accept or keep the current time.',
      'The customer agrees to this specific time and fee.',
      'Check again just before saving. Another reservation now blocks the extension.'
    ],
    terms: [
      ['4 PM to 6 PM', 'Read this as the old time followed by the proposed one.'],
      ['[Keep 4 PM]', 'The brackets stand for a button that leaves the rental alone.'],
      ['Choice', 'Record which action the customer actually picked.'],
      ['Final availability', 'This fresh check can stop a change even after the customer says yes.']
    ],
    output: 'Extension unavailable. Your return time is still 4 PM. No fee was added.',
    why: 'Approval lets the app try the extension. It can only save the change and add the fee if the time is still free.',
    change: ['→ Full', '→ Free', 'Return by 6 PM today. An $8 fee was added.', 'The final check now finds room for the approved extension.']
  },

  '9-6': {
    title: 'Stop after two lock checks',
    lang: 'py',
    code: `def check_lock(replies):
    for reply in replies[:2]:
        if reply == "open":
            return "unlocked"
    return "ask staff"
print(check_lock(["busy", "busy", "open"]))`,
    lines: [
      'Name a function that takes a list of replies from a bike lock.',
      'Visit at most the first two replies, one at a time.',
      'Check whether this reply says the lock opened.',
      'End the function right away if the lock opened.',
      'The smaller indent puts this line after the loop. It runs when no allowed reply succeeded.',
      'Try a list where the first open reply arrives third.'
    ],
    terms: [
      ['def', 'Define a function so you can run the same rule on many lists.'],
      ['[:2]', 'Take entries from the beginning up to, but excluding, position 2. Positions start at 0.'],
      ['for reply in', 'Give each item the temporary name reply as you visit it.'],
      ['==', 'Ask whether the two values are equal.'],
      ['return', 'Send a value back to the caller and leave the function immediately.']
    ],
    output: 'ask staff',
    why: 'The first two replies both say busy. The third reply is outside the limit.',
    change: ['[:2]', '[:3]', 'unlocked', 'A limit of three lets the loop reach the open reply.']
  },

  '9-7': {
    title: 'Send one receipt per request',
    lang: 'js',
    code: `const requests = ["X1", "X1", "Y2"];
const sent = new Set();
for (const id of requests) {
  if (sent.has(id)) continue;
  sent.add(id);
  console.log("Receipt", id);
}`,
    lines: [
      'The same receipt request X1 arrived twice. Y2 is a separate request.',
      'Start with an empty collection of IDs already handled.',
      'Read each request ID in order.',
      'If this ID is already in the collection, skip to the next request.',
      'Add this new ID to the collection so a retry will be skipped.',
      'Print a sample receipt instead of sending a real message.',
      'End the loop body. The loop stops when it runs out of IDs.'
    ],
    terms: [
      ['new Set()', 'Create a collection that keeps each value only once.'],
      ['of', 'Use the actual values from the requests list, one at a time.'],
      ['.has(id)', 'Check if the collection already contains this ID.'],
      ['continue', 'Skip the remaining lines for this item only.'],
      ['.add(id)', 'Keep this ID in the collection for the next check.']
    ],
    output: 'Receipt X1\nReceipt Y2',
    why: 'The second X1 is a retry, so only two lines print. This set lasts for one run. A live app needs a lasting record of successful requests.',
    change: ['"X1", "Y2"', '"X3", "Y2"', 'Receipt X1\nReceipt X3\nReceipt Y2', 'X3 is a different ID, so all three requests get a receipt.']
  },

  '9-8': {
    title: 'Check whether payment came before release',
    lang: 'py',
    code: `events = ["scan", "release", "paid"]
complete = "paid" in events and "release" in events
safe = complete and events.index("paid") < events.index("release")
print(safe)`,
    lines: [
      'Read the list in time order. This rental kiosk released the bike before payment.',
      'Make sure both events are present before asking Python where they happened.',
      'Check that the first payment appears earlier in the list than the first release.',
      'Show whether the recorded order passed the rule.'
    ],
    terms: [
      ['in', 'Check whether an item appears anywhere in the list.'],
      ['and', 'Stop checking when the first part is false. This protects the position lookup if an event is missing.'],
      ['.index("paid")', 'Find the position of the first paid event. The first item has position 0.'],
      ['<', 'A smaller position means the event happened earlier.']
    ],
    output: 'False',
    why: 'Payment is at position 2 and release is at position 1. Two is greater than one, so the check catches the mistake.',
    change: ['"release", "paid"', '"paid", "release"', 'True', 'Payment moved to position 1, before release at position 2.']
  },

  '9-9': {
    title: 'Design a helmet add-on assistant',
    lang: 'text', label: 'Support plan',
    code: `findMyRental("H5") → active
checkHelmets("East") → 2 available
Draft → H5, 1 helmet, $3
Customer → Approve
If approved → recheck stock, then add once
If declined → clear draft`,
    lines: [
      'Look up the rental on the signed-in account. Stop and offer help if the lookup fails.',
      'Read the stock for the branch. Offer staff help if the count is missing or zero.',
      'Keep only the rental, quantity and price needed for confirmation.',
      'The customer accepts the exact draft shown on screen.',
      'If stock still exists, save the add-on with one request ID so retries reuse the same result.',
      'If the customer declines, delete the draft and leave the rental unchanged.'
    ],
    terms: [
      ['findMyRental', 'This tool checks that a rental belongs to the signed-in customer.'],
      ['("East")', 'Pass the text East as the branch to check.'],
      ['Draft', 'A proposed change that is waiting for permission.'],
      ['If approved', 'The agent can reach the action that changes the rental only through this path.'],
      ['once', 'Send the same request ID on a retry to prevent a second charge.']
    ],
    output: 'Stock rechecked. One helmet added to H5 for $3.',
    why: 'In this example the customer approved the draft and stock was still available. Both checks had to pass.',
    change: ['Customer → Approve', 'Customer → Decline', 'Draft cleared. No helmet added and no charge.', 'The decline sends the agent down the path that discards the draft.']
  },

  '10-0': {
    title: 'Find the right rule before replying',
    lang: 'text', label: 'Search and answer',
    code: `Question → When should I return a day rental?
[D2] Day rentals are due by 5 PM on the rental date.
[D3] Weekend rentals are due by 9 AM on Monday.
Selected source → D2
Instruction → Cite the rule or ask staff if it is missing.`,
    lines: [
      'The phrase day rental tells us which rule to look for.',
      'Store the day rental rule with its section number D2.',
      'Keep the weekend rule separate. It covers a different rental.',
      'The search picked D2. Give the model only that selected passage and the question.',
      'Ask the model to point to its evidence and leave gaps for a teammate.'
    ],
    terms: [
      ['[D2]', 'The brackets label a passage so a reader can find it again.'],
      ['Selected source', 'The result the search system actually passes to the model.'],
      ['Cite', 'Show the section number next to the fact it supports.'],
      ['ask staff', 'Use a human follow-up when the selected passage cannot answer the question.']
    ],
    output: 'Return your day rental by 5 PM on the rental date [D2].',
    why: 'D2 covers the exact rental type and tells us both the day and the time.',
    change: ['→ D2', '→ D3', 'I’ll ask the desk to confirm the day rental deadline.', 'D3 covers weekends, so the model lacks evidence for a day rental deadline.']
  },

  '10-1': {
    title: 'Keep a heading with its rule',
    lang: 'py',
    code: `notes = ["Day pass", "Due by 5 PM", "Deposit", "Bring $10"]
step = 1
for start in range(0, len(notes) - 1, step):
    pair = notes[start:start + 2]
    print(" / ".join(pair))`,
    lines: [
      'Put four handbook lines into a list in reading order.',
      'Move the next starting position forward by one line.',
      'Visit positions 0, 1 and 2. Position 3 would leave only one line.',
      'Copy two lines starting at the current position.',
      'Join the two lines with a slash and print the result.'
    ],
    terms: [
      ['len(notes)', 'Count the items in the list. This list has four.'],
      ['range(', 'Generate starting positions using a start, a stopping point to exclude and a step size.'],
      ['- 1', 'Leave room for the second item of each pair.'],
      ['[start:start + 2]', 'Read from start through the item just before start plus two.'],
      ['" / ".join(pair)', 'Use a slash with spaces to separate the two items.']
    ],
    output: 'Day pass / Due by 5 PM\nDue by 5 PM / Deposit\nDeposit / Bring $10',
    why: 'Each pair shares one line with the next pair. The middle group crosses topics, which shows why heading boundaries can help.',
    change: ['step = 1', 'step = 2', 'Day pass / Due by 5 PM\nDeposit / Bring $10', 'Jumping two lines starts each pair on a heading in this sample.']
  },

  '10-2': {
    title: 'Find D4 without matching D40',
    lang: 'js',
    code: `const pages = ["D40 Late fees", "D4 Day passes"];
const query = "d4";
for (const page of pages) {
  const words = page.toLowerCase().split(" ");
  if (words.includes(query)) console.log(page);
}`,
    lines: [
      'The two page codes start with the same letters and digits.',
      'Use a lowercase search word for this test.',
      'Read one page title at a time.',
      'Turn capitals into lowercase letters, then split the title at each space.',
      'Only print the original title if one whole item matches the query.',
      'Finish this pass through the loop and try any remaining title.'
    ],
    terms: [
      ['of', 'Take the next title from the pages list.'],
      ['.toLowerCase()', 'Make a lowercase copy so D4 can match d4.'],
      ['.split(" ")', 'Cut the text at spaces to make a list of words.'],
      ['.includes(query)', 'On a list, check whether a whole item equals the search value.'],
      ['console.log(page)', 'Print the original title with its capital letters intact.']
    ],
    output: 'D4 Day passes',
    why: 'The first list contains d40, which is a different word from d4. The second list contains d4.',
    change: ['"d4"', '"d40"', 'D40 Late fees', 'The first title now contains the exact search word.']
  },

  '10-3': {
    title: 'Find the nearest topic on a tiny map',
    lang: 'py',
    code: `topics = {"helmet": [3, 0], "fee": [0, 3]}
query = [2, 0]
def gap(name):
    point = topics[name]
    return (point[0] - query[0]) ** 2 + (point[1] - query[1]) ** 2
print(min(topics, key=gap))`,
    lines: [
      'Use two made-up coordinates. The first measures helmet meaning and the second measures fee meaning.',
      'Give the question a strong helmet signal and no fee signal.',
      'Define a function that scores one topic by its distance from the question.',
      'Use the name to find the two coordinates for that topic.',
      'Subtract each pair of coordinates, square each difference and add the two results.',
      'Ask Python to score each topic with gap and print the name with the smallest score.'
    ],
    terms: [
      ['topics[name]', 'Read the coordinates stored under the current topic name.'],
      ['[0]', 'Read the first number. Python starts counting positions at zero.'],
      ['[1]', 'Read the second number.'],
      ['** 2', 'Multiply a number by itself. This makes a negative difference count toward the gap too.'],
      ['min(', 'Choose the item with the lowest score.'],
      ['key=gap', 'Give min the function to apply to each topic name. Python calls it for you.']
    ],
    output: 'helmet',
    why: 'Helmet scores 1 because only the first coordinate is off by one. Fee scores 13 from 4 plus 9. The smaller gap wins.',
    change: ['[2, 0]', '[0, 2]', 'fee', 'The question now points toward fees, which gives fee a gap of 1 and helmet a gap of 13.']
  },

  '10-4': {
    title: 'Keep the best matching rental pages',
    lang: 'js',
    code: `const hits = [{id: "D8", score: 42}, {id: "D3", score: 91}];
const k = 1;
hits.sort((a, b) => b.score - a.score);
const best = hits.slice(0, k);
const names = best.map(item => item.id);
console.log(names.join(", "));`,
    lines: [
      'Start with two sample search results. Higher scores mean stronger matches.',
      'Choose how many results should reach the answer step.',
      'Sort the list so the highest score comes first.',
      'Copy the first k entries from that sorted list.',
      'Take just the page ID from each selected result.',
      'Turn the IDs into one readable line and print it.'
    ],
    terms: [
      ['.sort(', 'Reorder this list using a comparison rule.'],
      ['=>', 'This arrow separates the input names on the left from the calculation on the right.'],
      ['b.score - a.score', 'A positive result moves b ahead of a. The larger score rises to the top.'],
      ['.slice(0, k)', 'Take positions starting at 0 and stop just before k.'],
      ['.map(', 'Create a new list by transforming each selected item.'],
      ['.join(", ")', 'Place a comma and space between neighboring IDs.']
    ],
    output: 'D3',
    why: 'D3 scores 91 and moves ahead of D8, which scores 42. With k set to 1, only D3 survives.',
    change: ['k = 1', 'k = 2', 'D3, D8', 'Keeping two results lets the lower-scoring D8 follow D3.']
  },

  '10-5': {
    title: 'Keep old rules and staff notes out',
    lang: 'py',
    code: `rules = [("D1", "public", False), ("S6", "staff", True)]
rules.append(("D2", "public", True))
for code, group, current in rules:
    if group == "public" and current:
        print(code)`,
    lines: [
      'Start with a retired public page and a current staff page.',
      'Add a current public page to the end of the same list.',
      'Unpack each row into a page code, its audience and a yes-or-no flag for the current version.',
      'Keep a row only when the audience is public and the rule is current.',
      'Print the code inside the check so excluded pages stay hidden.'
    ],
    terms: [
      ['("D1", "public", False)', 'The parentheses group three related values into one row called a tuple.'],
      ['False', 'A Python value meaning no. Here the page is no longer current.'],
      ['.append(', 'Add one item to the end of a list.'],
      ['code, group, current', 'Give the three values in each row names in the order they appear.'],
      ['and current', 'Also require the current flag to be True.']
    ],
    output: 'D2',
    why: 'D1 fails the version check. S6 fails the audience check. Only D2 passes both.',
    change: ['"S6", "staff"', '"D6", "public"', 'D6\nD2', 'Replacing the staff note with a current public page gives two eligible results.']
  },

  '10-6': {
    title: 'Combine search results without repeats',
    lang: 'js',
    code: `const byCode = ["D5", "D9"];
const byMeaning = ["D9", "D1"];
const together = [...byCode, ...byMeaning];
const unique = new Set(together);
console.log([...unique].join(" → "));`,
    lines: [
      'The code search found two rental pages.',
      'The meaning search found one of the same pages and one new page.',
      'Copy both lists into one list, with code matches first.',
      'Keep the first appearance of each page ID.',
      'Turn the set back into a list and show the order with arrows.'
    ],
    terms: [
      ['[', 'Open a list, called an array in JavaScript.'],
      ['...byCode', 'Spread the items from byCode into the new list one by one.'],
      ['new Set(together)', 'Keep one copy of each ID in the order it first appeared.'],
      ['[...unique]', 'Spread the set into an array so you can use array methods.'],
      ['.join(" → ")', 'Insert an arrow between successive page IDs.']
    ],
    output: 'D5 → D9 → D1',
    why: 'D9 appears in both searches. The set keeps the earlier D9 and adds D1 at the end.',
    change: ['"D9", "D1"', '"D7", "D1"', 'D5 → D9 → D7 → D1', 'The searches now have no ID in common, so all four IDs remain.']
  },

  '10-7': {
    title: 'Separate a supported answer from a guess',
    lang: 'text', label: 'Evidence check',
    code: `Question → What does a helmet cost? Is a light included?
[H2] Helmet rental costs $3 per day.
[L4] Lights are available at the desk.
Rule → Cite each fact and flag anything missing.`,
    lines: [
      'Treat the price and the included light as two separate questions.',
      'This passage supplies a price and the time period it covers.',
      'The desk has lights, but the passage says nothing about including one in the price.',
      'Answer what the evidence supports and offer to check the rest.'
    ],
    terms: [
      ['[H2]', 'Use this source label beside the price claim.'],
      ['[L4]', 'This label identifies the page about lights.'],
      ['available', 'This word tells us a light can be obtained. It leaves the fee open.'],
      ['Cite', 'Attach the matching page label to the fact it proves.']
    ],
    output: 'A helmet costs $3 per day [H2]. Lights are available at the desk [L4]. I’ll check whether one is included.',
    why: 'Each fact has its own source. The reply leaves the cost of a light open because neither page settles it.',
    change: ['Lights are available at the desk.', 'Each helmet rental includes a light.', 'A helmet costs $3 per day [H2]. A light is included [L4].', 'The new wording in L4 directly supports the claim that a light is included.']
  },

  '10-8': {
    title: 'Score the first search result',
    lang: 'py',
    code: `tests = [("D2", ["D2", "D8"]), ("H2", ["L4", "H2"])]
k = 1
hits = 0
for expected, found in tests:
    if expected in found[:k]:
        hits += 1
print(str(round(100 * hits / len(tests))) + "%")`,
    lines: [
      'Each test pairs a correct source with the pages the search returned in order.',
      'Only inspect the first result for each question.',
      'Start with zero successful searches.',
      'Read the expected ID and the list of actual results from one test at a time.',
      'Check whether the correct ID appears in the allowed part of the list.',
      'Count one hit for this question if the check passes.',
      'Divide hits by total tests, turn the share into a percentage and print it.'
    ],
    terms: [
      ['[:k]', 'Take up to the first k items in a list.'],
      ['in', 'Inside the if check, ask whether a value appears in the selected results.'],
      ['+= 1', 'Add one to the existing count and store the new count.'],
      ['len(tests)', 'Count all the questions, including the ones the search missed.'],
      ['round(', 'Round the calculated percentage to a whole number.'],
      ['str(', 'Convert that number to text so you can attach the percent sign.']
    ],
    output: '50%',
    why: 'D2 comes first for its question. H2 comes second for its question, so only one out of two searches counts as a hit.',
    change: ['k = 1', 'k = 2', '100%', 'Counting the first two results includes H2, giving two hits out of two.']
  },

  '10-9': {
    title: 'Decide whether to pilot a new handbook',
    lang: 'text', label: 'Release checklist',
    code: `Correct sources ≥ 9 of 10 → 9 of 10
Private notes shown = 0 → 1
Updated rule and citation → Pass
Missing rule sent to staff → Pass
Decision → Require every check to pass`,
    lines: [
      'Set the minimum number of questions with the right source and compare it with the observed count.',
      'A single staff note appeared in a public answer. This fails the privacy check.',
      'Confirm that a rewritten rental policy led to a fresh answer and a matching citation.',
      'Check that the assistant asked a teammate for help where the handbook had no answer.',
      'Review every result before deciding whether staff can start the pilot.'
    ],
    terms: [
      ['≥', 'Read this as greater than or equal to. Nine correct sources reach the minimum.'],
      ['=', 'On this checklist the count must match the target exactly.'],
      ['→', 'The observed result follows the arrow on each test line.'],
      ['Pass', 'The observed behavior met this check.']
    ],
    output: 'Hold the pilot. Fix access to staff notes and repeat the tests.',
    why: 'The search count meets the target, but one private note reached the wrong audience. Every check must pass.',
    change: ['= 0 → 1', '= 0 → 0', 'Start a staff pilot and review the answers before public release.', 'The privacy check now passes along with the other three tests.']
  }
});
