// The examples use different inputs from Practice so learners can try the same ideas twice.
Object.assign(window.learnExamples, {
  '2-0': {
    title: 'How many lockers are still free?',
    lang: 'js',
    code: `const lockers = 9;
let used = 3;
used = used + 2;
console.log(lockers - used);`,
    lines: [
      'Give the number 9 the name lockers. The pantry has nine lockers all day.',
      'Start with three lockers in use. This number can change.',
      'Read the right side first. Add 2 to the old value of used, then save 5 back in used.',
      'Subtract the five occupied lockers from the nine available at the start. Display the result.'
    ],
    terms: [
      ['const', 'Creates a name you cannot assign a different value to later.'],
      ['let', 'Creates a name you can update later.'],
      ['=', 'Stores the value on the right under the name on the left.'],
      ['+', 'Adds the two numbers here. The minus sign on the last line subtracts.'],
      ['console.log', 'Displays the value you put between the parentheses.'],
      [';', 'Marks the end of a JavaScript instruction.']
    ],
    output: '4',
    why: 'Two arrivals bring the used count from 3 to 5. That leaves 9 − 5, or 4 free lockers.',
    change: ['+ 2', '+ 4', '2', 'Using four more lockers brings the occupied count to 7, leaving 2 free.']
  },
  '2-1': {
    title: 'Put a count on a pickup sign',
    lang: 'js',
    code: `const desk = "North";
const left = 7 - 2;
const sign = desk + " has " + left + " bags";
console.log(sign);`,
    lines: [
      'Store the desk name as text. The quotation marks tell JavaScript where the name begins and ends.',
      'Find how many of the seven bags remain after two pickups. Save the number 5.',
      'Join the desk name, the words and the number into one message. Keep the spaces inside the quotes.',
      'Display the finished message without its quotation marks.'
    ],
    terms: [
      ['"North"', 'A string is a piece of text inside quotes. North is the text here.'],
      ['-', 'Subtracts before the program starts building the message.'],
      ['+', 'When one side is a string, this joins the pieces as text.'],
      ['" has "', 'The spaces on both sides of has keep the next pieces apart.'],
      ['left', 'Holds a number. Joining it to text displays that number as digits.']
    ],
    output: 'North has 5 bags',
    why: 'The calculation gives 5 first. JavaScript then places that 5 between “North has ” and “ bags”.',
    change: ['7 - 2', '7 - 4', 'North has 3 bags', 'Four pickups leave 3 bags, so the same sentence now contains the number 3.']
  },
  '2-2': {
    title: 'Does one more cart fit?',
    lang: 'js',
    code: `const limit = 4;
const carts = 3;
if (carts < limit) {
  console.log("Bring one in");
} else {
  console.log("Wait outside");
}`,
    lines: [
      'The loading area can hold four carts.',
      'Three carts are already inside.',
      'Ask whether 3 is less than 4. The answer is true, so enter the first block.',
      'Display the invitation to bring in one more cart.',
      'End the first block. The second block runs only if the test was false.',
      'This message is skipped because there is room.',
      'Close the second block. Both possible paths are now finished.'
    ],
    terms: [
      ['if', 'Runs the next block only when the test is true.'],
      ['(carts < limit)', 'The parentheses hold the yes-or-no question.'],
      ['<', 'Means strictly less than. Four is equal to four, so 4 < 4 is false.'],
      ['{', 'Starts a block of instructions. A matching } ends it.'],
      ['else', 'Gives the program a second path when the first test is false.']
    ],
    output: 'Bring one in',
    why: 'Three carts leave one space. Try four carts to see why the exact limit matters.',
    change: ['carts = 3', 'carts = 4', 'Wait outside', 'Four carts fill the loading area, so the less-than test fails and the second message appears.']
  },
  '2-3': {
    title: 'Reuse one packing rule for two orders',
    lang: 'js',
    code: `function stillNeeded(order, packed) {
  return Math.max(0, order - packed);
}
console.log(stillNeeded(9, 5));
console.log(stillNeeded(3, 4));`,
    lines: [
      'Name a calculation stillNeeded. Each time you use it, give it the order size and how many bags are packed.',
      'Subtract packed from order. Send back whichever is larger, zero or the difference.',
      'End the function. So far JavaScript has saved the recipe without running it.',
      'Run the recipe with order set to 9 and packed set to 5. Print the returned 4.',
      'Run it again with 3 and 4. This time the function sends back 0.'
    ],
    terms: [
      ['function', 'Defines a reusable set of instructions.'],
      ['(order, packed)', 'These input names are called parameters. The comma separates them.'],
      ['return', 'Ends this run of the function and sends a value back to the line that called it.'],
      ['Math.max', 'Chooses the largest number inside the parentheses. Including 0 keeps the result from going below zero.'],
      ['stillNeeded(9, 5)', 'Calls the function. The two actual values, called arguments, fill the input names in order.'],
      ['console.log', 'Prints the value the inner function returned. Returning a value alone does not display it.']
    ],
    output: '4\n0',
    why: 'The first order needs 9 − 5 more bags. The second already has an extra bag, so there is nothing left to pack.',
    change: ['(3, 4)', '(3, 1)', '4\n2', 'Packing just one of the three bags leaves two still needed for the second order.']
  },
  '2-4': {
    title: 'Find the newest pickup window',
    lang: 'js',
    code: `const windows = ["08:30", "09:30"];
windows.push("10:30");
const last = windows.length - 1;
console.log(windows[0]);
console.log(windows[last]);`,
    lines: [
      'Make an ordered list with two times. Their positions are 0 and 1.',
      'Add a third time at the end. The list itself can change even though windows always points to this list.',
      'Count three entries, then subtract one. Save the final position, 2, as last.',
      'Print the entry at position 0, the first time.',
      'Use the number stored in last to print the entry at position 2.'
    ],
    terms: [
      ['[', 'Here the opening bracket on line one starts an array, a list of values. The ] closes it.'],
      [',', 'Separates one list entry from the next.'],
      ['.push', 'Adds the value in parentheses to the end of this array.'],
      ['.length', 'Reads the number of items. No parentheses are needed.'],
      ['[0]', 'After a list name, brackets select a position called an index. The first index is 0.'],
      ['[last]', 'Reads the position stored in last and selects that entry.']
    ],
    output: '08:30\n10:30',
    why: 'Three times occupy positions 0, 1 and 2. Reading positions 0 and 2 gives the first and last times.',
    change: ['"10:30"', '"11:45"', '08:30\n11:45', 'The new time takes the same last position, so only the second line of output changes.']
  },
  '2-5': {
    title: 'Update a parcel label',
    lang: 'js',
    code: `const parcel = { id: "P8", desk: "East" };
parcel.desk = "South";
console.log(parcel.id + " goes to " + parcel.desk);`,
    lines: [
      'Create one object called parcel. Give it two named details, an ID of P8 and a desk of East.',
      'Change just the desk to South. The parcel keeps its ID.',
      'Read both details and join them with the words “ goes to ” to print a new label.'
    ],
    terms: [
      ['{', 'Opens an object here. Everything up to the matching } describes one parcel.'],
      ['id: "P8"', 'A named detail is a property. The colon pairs the name id with its value "P8".'],
      [',', 'Separates the id property from the desk property.'],
      ['parcel.desk', 'The dot selects a named detail. To the left of = it tells JavaScript which detail to change.'],
      ['parcel.id', 'Reads the value stored under id. This gives the text P8.']
    ],
    output: 'P8 goes to South',
    why: 'The program reads the object after the desk changes, so it uses South with the original ID.',
    change: ['"South"', '"West"', 'P8 goes to West', 'Changing the assignment sends P8 to West while its ID stays the same.']
  },
  '2-6': {
    title: 'Total the bags ready to load',
    lang: 'js',
    code: `const loads = [{ state: "ready", bags: 4 }, { state: "held", bags: 3 }];
let total = 0;
for (const load of loads) {
  if (load.state === "ready") {
    total += load.bags;
  }
}
console.log(total);`,
    lines: [
      'Make a list of two loads. Four bags are ready and three are on hold.',
      'Start the running count at zero before looking at any loads.',
      'Take each load in turn. On the first pass, load refers to the four-bag record.',
      'Check whether the current load has exactly the status "ready".',
      'For a match, add the number of bags to the running count.',
      'End the part that runs only when the test passes.',
      'Finish this pass. Try the next load if there is one.',
      'After both passes, print the total once.'
    ],
    terms: [
      ['for', 'Starts a loop that repeats the work inside its braces.'],
      ['const load of loads', 'Gives one item from loads the temporary name load on each pass.'],
      ['load.state', 'Reads the state property of the current item.'],
      ['===', 'Checks for the same value and type. A single = would assign a value.'],
      ['+=', 'Adds to the running count. Here it means total = total + load.bags.']
    ],
    output: '4',
    why: 'The first load brings the count to 4. The second fails the status check, so the count stays at 4.',
    change: ['"held"', '"ready"', '7', 'Both loads now pass the ready check, so their bag counts add up to 7.']
  },
  '2-7': {
    title: 'List vans that fit a delivery',
    lang: 'js',
    code: `const vans = [
  { name: "A", space: 6 }, { name: "B", space: 2 },
  { name: "C", space: 4 }
];
const fits = vans.filter(van => van.space >= 4);
const names = fits.map(van => van.name);
console.log(names.join(", "));`,
    lines: [
      'Start a list of vans.',
      'Van A has six spaces and B has two. Each van has its own record.',
      'Van C has four spaces.',
      'Finish the list. Its original order is A, B, C.',
      'Check each van for at least four spaces. Save the records for A and C in a new list.',
      'Take just the name from each matching record. Now the list holds two strings.',
      'Put a comma and space between the names, then display them as one line.'
    ],
    terms: [
      ['.filter', 'Creates a new array with only the items that pass the test.'],
      ['=>', 'Makes a short function. The left side names one item and the right side gives the result for that item.'],
      ['>=', 'Means greater than or equal to. A van with exactly four spaces qualifies.'],
      ['.map', 'Builds a new array by producing one value for each item. Here each record becomes a name.'],
      ['.join(", ")', 'Turns the list into text, inserting a comma and a space between items.']
    ],
    output: 'A, C',
    why: 'Six and four both meet the minimum of four. The names keep the same order as the original records.',
    change: ['>= 4', '>= 5', 'A', 'Raising the minimum to five removes van C and leaves only A.']
  },
  '2-8': {
    title: 'Read a bag count from a message',
    lang: 'js',
    code: `const text = '{"bags":6}';
try {
  const row = JSON.parse(text);
  const valid = Number.isInteger(row.bags) && row.bags >= 0;
  console.log(valid ? row.bags : "Check count");
} catch {
  console.log("Resend");
}`,
    lines: [
      'Keep the incoming message as text. The outer single quotes let us use double quotes inside it.',
      'Start a block where reading a damaged message could fail.',
      'Turn the JSON text into an object so we can read its bags property.',
      'Check two things. The value must be a whole number and at least zero.',
      'Choose what to display. If valid is true, print the count. Otherwise print “Check count”.',
      'If reading the message threw an error, skip to this block.',
      'Ask for another copy of the message.',
      'End the error handler.'
    ],
    terms: [
      ['try', 'Runs instructions that could fail and pairs them with a plan for errors.'],
      ['JSON.parse', 'Reads text written in the JSON data format. Broken JSON causes an error.'],
      ['Number.isInteger', 'Checks whether the value is a number with no fractional part. The text "6" would fail.'],
      ['&&', 'Means both tests must pass. If the first fails, JavaScript skips the second.'],
      ['? row.bags : "Check count"', 'The value after ? is used when the test is true. The value after the colon is used when it is false.'],
      ['catch', 'Handles an error thrown in try. A false result from a test is a normal result, so it does not trigger catch.']
    ],
    output: '6',
    why: 'The message is readable and 6 is a whole number above zero. Remove the final brace inside the text and reading fails before either test runs.',
    change: ['{"bags":6}', '{"bags":6', 'Resend', 'The missing closing brace makes the JSON unreadable, so the catch block prints Resend.']
  },
  '2-9': {
    title: 'Wait for the packing desk to reply',
    lang: 'js',
    code: `async function getUpdate() {
  return { ready: 6 };
}
async function showReady() {
  const report = await getUpdate();
  console.log("Ready " + report.ready);
}
showReady();`,
    lines: [
      'Define a practice version of a desk update. It gives back a Promise, a way to receive a result when it is ready.',
      'Supply a sample report with six orders ready. This example needs no network connection.',
      'End the function that supplies the report.',
      'Define a second function to wait for the report and show it.',
      'Request the update. Pause this function until the Promise delivers the object, then save it as report.',
      'Read the count from the report and add it to the label.',
      'End the display function.',
      'Start the display function. Now it requests an update and prints the answer.'
    ],
    terms: [
      ['async', 'Makes a function return a Promise and lets you use await inside it.'],
      ['return', 'Provides the value that the Promise will deliver here.'],
      ['await', 'Waits inside this function while other JavaScript can keep running.'],
      ['getUpdate()', 'The parentheses on line five call the function without sending any inputs.'],
      ['report.ready', 'Reads the ready property from the delivered object. Without await, report would still be a Promise.']
    ],
    output: 'Ready 6',
    why: 'The update delivers an object with ready set to 6. The display function waits to read that value before printing.',
    change: ['ready: 6', 'ready: 12', 'Ready 12', 'The report now carries 12, so the same display line shows Ready 12.']
  },
  '3-0': {
    title: 'Count spare coolers in Python',
    lang: 'py',
    code: `coolers = 12
reserved = 5
reserved += 2
print(coolers - reserved)`,
    lines: [
      'Give the number 12 the name coolers. Python lets you create a name without typing let or const.',
      'Five coolers have already been promised to drivers.',
      'Add two reservations to the current five. The new value of reserved is 7.',
      'Subtract the reserved count from the total, then display the number of spare coolers.'
    ],
    terms: [
      ['=', 'Gives the name on the left the value on the right. A new line usually ends the instruction.'],
      ['+=', 'Updates a number by adding to it. Here this is short for reserved = reserved + 2.'],
      ['-', 'Subtracts the second number from the first.'],
      ['print', 'Displays a result, like console.log in JavaScript.'],
      ['(coolers - reserved)', 'The parentheses enclose what you want print to display. Python does the subtraction first.']
    ],
    output: '5',
    why: 'The reservation count rises to 7, leaving 12 − 7, or 5 coolers.',
    change: ['+= 2', '+= 4', '3', 'Four more reservations bring the total to 9, leaving 3 coolers.']
  },
  '3-1': {
    title: 'Clean a driver name for a report',
    lang: 'py',
    code: `raw = "  Jo LEE  "
trips = 3
name = raw.strip().lower()
print(name, trips)`,
    lines: [
      'Save the name exactly as it arrived, including the extra spaces.',
      'Store the number of trips as a number.',
      'Remove spaces from both ends, then turn the letters in the result into lowercase. Keep the cleaned copy under name.',
      'Print the cleaned name and the trip count on one line. Python adds a space between them.'
    ],
    terms: [
      ['"', 'Quotation marks surround text. Any spaces inside them count as part of the text.'],
      ['.strip()', 'Removes spaces and other blank characters from both ends. It leaves the space between Jo and LEE alone.'],
      ['.lower()', 'Makes a lowercase copy of the text just before the dot. The original raw value stays intact.'],
      ['()', 'Empty parentheses run an action without passing extra information.'],
      [',', 'Separates the two values sent to print. The comma itself is not printed.']
    ],
    output: 'jo lee 3',
    why: 'The outside spaces disappear, the middle space stays, and Jo LEE becomes jo lee.',
    change: ['.lower()', '.upper()', 'JO LEE 3', 'The upper method makes every letter uppercase after the outside spaces are removed.']
  },
  '3-2': {
    title: 'Read a missing or empty stock count',
    lang: 'py',
    code: `stock = None
if stock is None:
    print("Ask staff")
elif stock <= 0:
    print("Restock")
else:
    print("In stock")`,
    lines: [
      'Use None to show that nobody has entered a count yet.',
      'Check for a missing count first. This test is true.',
      'The spaces at the start put this line inside the first branch. Ask staff to check.',
      'Only if the first test failed would Python check for zero or less.',
      'A count of zero or less would trigger a restock message.',
      'Use this last path only if both earlier tests were false.',
      'A positive count would print “In stock”.'
    ],
    terms: [
      ['is None', 'Checks whether the value is missing. A measured zero is a real count.'],
      [':', 'Tells Python that an indented group of instructions follows.'],
      ['print', 'Four leading spaces before print show that print belongs to the branch directly above it.'],
      ['elif', 'Means “otherwise, if”. Python tries this test only if earlier tests failed.'],
      ['<=', 'Means less than or equal to. Zero passes this test.'],
      ['else', 'Covers the remaining cases without another test.']
    ],
    output: 'Ask staff',
    why: 'The stock value is missing. Python takes the first branch and skips the number comparison.',
    change: ['stock = None', 'stock = 0', 'Restock', 'Zero is a known count, so the first test fails and the second passes.']
  },
  '3-3': {
    title: 'Can the van carry this order?',
    lang: 'py',
    code: `def fits(space, bags):
    return bags > 0 and bags <= space
print(fits(6, 6))
print(fits(6, 8))`,
    lines: [
      'Define a function called fits with two inputs. The first is space in the van and the second is bags to load.',
      'Send back True only if there is at least one bag and there is room for every bag.',
      'Ask about six bags in six spaces. Display the returned True.',
      'Ask about eight bags in six spaces. This time the function returns False.'
    ],
    terms: [
      ['def', 'Starts a function definition, like function in JavaScript.'],
      ['(space, bags)', 'Names the inputs, called parameters, in the order the function expects them.'],
      [':', 'Starts the function body. The indented line belongs to the function.'],
      ['return', 'Gives a result back to the line that called the function. The outer print displays it.'],
      ['and', 'Requires both tests to be true, like && in JavaScript.'],
      ['<=', 'Means less than or equal to. A perfect fit is allowed.']
    ],
    output: 'True\nFalse',
    why: 'Six bags fit exactly. Eight exceed the limit. Each call checks the rule again using its own inputs.',
    change: ['fits(6, 8)', 'fits(6, 4)', 'True\nTrue', 'Four bags fit in the same six spaces, so the second call now returns True too.']
  },
  '3-4': {
    title: 'Show the final two departures',
    lang: 'py',
    code: `times = ["14:15", "15:15", "16:15"]
times.append("17:15")
latest = times[-2:]
print(" / ".join(latest))`,
    lines: [
      'Make an ordered list of three departure times.',
      'Add 17:15 as a fourth departure at the end of the same list.',
      'Start two places from the end and copy everything from there into a shorter list.',
      'Put a slash with spaces between the selected times. Print the result.'
    ],
    terms: [
      ['[', 'On the first line, brackets enclose a list. Commas separate its values.'],
      ['.append', 'Adds one value to the end of the existing list, like push in JavaScript.'],
      ['-2', 'Counts back from the end. The final position is −1 and the one before it is −2.'],
      ['[-2:]', 'A slice copies a range. Leaving the stop position blank after the colon means go to the end.'],
      ['" / ".join', 'Combines strings into one line. In Python the separator comes before the dot.']
    ],
    output: '16:15 / 17:15',
    why: 'The added departure is last. Counting back two places starts at 16:15, so the slice contains two times.',
    change: ['[-2:]', '[-3:]', '15:15 / 16:15 / 17:15', 'Starting three places from the end also includes the 15:15 departure.']
  },
  '3-5': {
    title: 'Look up a missing loading bay',
    lang: 'py',
    code: `van = {"id": "V4", "state": "out"}
van["state"] = "back"
bay = van.get("bay", "Ask desk")
print(van["id"], van["state"])
print(bay)`,
    lines: [
      'Make a dictionary for van V4. It has an ID and a state, with no loading bay listed.',
      'Find the state entry and change its value to "back".',
      'Look for a bay. Since that key is missing, save the backup message "Ask desk".',
      'Print the ID and updated state together.',
      'Display the result of the bay lookup on its own line.'
    ],
    terms: [
      ['{', 'Starts a dictionary, a collection of values you look up by names called keys. The } ends it.'],
      ['"id": "V4"', 'The colon pairs the key "id" with its value "V4".'],
      ['["state"]', 'Selects a key. Before = this updates the entry. Inside print it reads the entry.'],
      ['.get', 'Looks for a key and can give a backup value when it is missing. Direct brackets would raise an error for a missing key.'],
      ['"Ask desk"', 'The second input to get is the backup. Using it does not add a bay to the dictionary.']
    ],
    output: 'V4 back\nAsk desk',
    why: 'The state changes to back. The bay is still missing, so the desk gets a question instead of a guessed bay number.',
    change: ['"out"}', '"out", "bay": "C2"}', 'V4 back\nC2', 'With a bay recorded, get returns C2 and skips the backup message.']
  },
  '3-6': {
    title: 'Group repeated stops by driver',
    lang: 'py',
    code: `stops = [{"name": "Jo", "bags": 4}, {"name": "Lee", "bags": 2},
         {"name": "Jo", "bags": 3}]
totals = {}
for stop in stops:
    driver = stop["name"]
    previous = totals.get(driver, 0)
    totals[driver] = previous + stop["bags"]
print(totals["Jo"], totals["Lee"])`,
    lines: [
      'Start a list of stops. Jo has four bags at the first stop and Lee has two at the next.',
      'Add a second stop for Jo with three bags, then close the list.',
      'Create an empty dictionary where each driver will have a separate total.',
      'Visit the stops one at a time. Use stop as the name of the current record.',
      'Read the driver name from this stop.',
      'Look up that driver’s running total. Use zero the first time a name appears.',
      'Add the bags at this stop and store the new total under the same driver name.',
      'The loop is over because print is back at the left edge. Show Jo’s total followed by Lee’s.'
    ],
    terms: [
      ['{}', 'An empty dictionary has no keys yet. The loop will add them.'],
      ['for stop in stops', 'Repeats the indented lines once for each record in the list.'],
      ['stop["name"]', 'Looks for the literal key "name" in the current record.'],
      ['.get(driver, 0)', 'Uses the value of driver as the key and returns zero if that key is missing.'],
      ['totals[driver]', 'Selects the entry named by driver. Without quotes, driver can stand for Jo on one pass and Lee on another.']
    ],
    output: '7 2',
    why: 'Jo starts at 4, Lee gets a separate 2, then Jo’s second stop adds 3 to the earlier 4.',
    change: ['"Jo", "bags": 3', '"Lee", "bags": 3', '4 5', 'The final three bags now go to Lee, bringing Lee up to 5 and leaving Jo at 4.']
  },
  '3-7': {
    title: 'Shortlist routes with enough space',
    lang: 'py',
    code: `routes = [
    {"id": "R1", "free": 5},
    {"id": "R2", "free": 1},
    {"id": "R3", "free": 2}
]
ids = [r["id"] for r in routes if r["free"] >= 2]
print(", ".join(ids))`,
    lines: [
      'Begin a list of routes.',
      'Route R1 has five free spaces.',
      'Route R2 has one free space.',
      'Route R3 has exactly two free spaces.',
      'Close the original list.',
      'Read from the middle first. Visit each route, test its free spaces and collect the ID only when it passes.',
      'Join the selected IDs with a comma and space, then print them.'
    ],
    terms: [
      ['for r in routes', 'Visits the records in order, giving the current route the short name r.'],
      ['if', 'Keeps only records that pass the test that follows.'],
      ['>=', 'Means at least. An exact match passes.'],
      ['r["id"]', 'The expression before for says what to put into the new list for each passing record.'],
      ['[', 'On line six the outer brackets collect the answers into a list. This compact way of building a list is called a list comprehension.']
    ],
    output: 'R1, R3',
    why: 'R1 and R3 have at least two spaces. R2 fails the test, so its ID never enters the new list.',
    change: ['>= 2', '> 2', 'R1', 'The strict greater-than test drops R3 because its two spaces exactly match the cutoff.']
  },
  '3-8': {
    title: 'Keep reading after a bad entry',
    lang: 'py',
    code: `def read_bags(text):
    try:
        count = int(text)
    except ValueError:
        return None
    return count if count >= 0 else None
for entry in ["7", "many", "-1", "0"]:
    print(read_bags(entry))`,
    lines: [
      'Define a function that checks one bag count at a time.',
      'Start a block for a step that could fail.',
      'Try to turn the incoming text into a whole number.',
      'Handle the specific error Python raises when text like "many" cannot become an integer.',
      'Return None to mark that entry as unusable. This ends only the current function call.',
      'If conversion worked, keep a count of zero or more. Return None for a negative count.',
      'Visit four text entries, including a word, a negative number and a zero.',
      'Check each entry and print its result. The loop can continue after a damaged entry.'
    ],
    terms: [
      ['try:', 'Starts a group of instructions that may raise an error.'],
      ['int(text)', 'Turns whole-number text like "7" into a number you can compare.'],
      ['except ValueError:', 'Runs the next indented line when the conversion cannot read the value.'],
      ['None', 'Marks a missing or unusable value. It is different from a valid count of zero.'],
      ['count if count >= 0 else None', 'Choose the value before if when the test passes. Otherwise choose the value after else.']
    ],
    output: '7\nNone\nNone\n0',
    why: 'The word fails conversion. The negative number converts successfully but fails the count rule. Both give None, and the final zero is kept.',
    change: ['"many"', '"12"', '7\n12\nNone\n0', 'The second entry now converts to 12 and passes the count rule.']
  },
  '3-9': {
    title: 'Count each pickup ticket once',
    lang: 'py',
    code: `tickets = ["T4", "void", "T4", "T7"]
seen = {}
for ticket in tickets:
    if ticket == "void" or ticket in seen:
        continue
    seen[ticket] = True
print(len(seen))`,
    lines: [
      'A scanner sent four entries including one cancelled ticket marked "void" and a repeat of T4.',
      'Start an empty dictionary to remember tickets we accept.',
      'Read the tickets in arrival order.',
      'Ask whether the ticket is cancelled or its ID is already a key in seen.',
      'If either test passes, skip the remaining lines for this ticket and move to the next one.',
      'Save an accepted ticket as a key so we can recognize it later.',
      'After all four entries, print the number of distinct accepted tickets.'
    ],
    terms: [
      ['==', 'Compares the ticket with the text "void". A single = would store a value.'],
      ['or', 'Only one of the two tests needs to be true to skip the ticket.'],
      ['in seen', 'Checks whether the ticket is already a key in the dictionary.'],
      ['continue', 'Jumps to the next pass of the loop. The lines below it in this pass are skipped.'],
      ['seen[ticket] = True', 'Adds a key for this ticket. True is a simple marker that we saw it.'],
      ['len(seen)', 'Counts the keys in the dictionary. Every accepted ticket has one key.']
    ],
    output: '2',
    why: 'T4 counts once, the void ticket is skipped, and the repeated T4 is skipped. T7 brings the count to two.',
    change: ['"void", "T4"', '"void", "T5"', '3', 'T5 is a new ticket, so all three valid IDs now count.']
  }
});
