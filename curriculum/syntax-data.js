Object.assign(window.learnExamples, {
  '7-0': {
    title: 'Trace two repairs to one bike',
    lang: 'text', label: 'Table sketch',
    code: `bikes(id, color)
  (12, "red")
  (19, "blue")
repairs(id, bike_id)
  (81, 12)
  (82, 12)`,
    lines: [
      'Give each bike its own ID and a color. The names in parentheses are column names.',
      'The first bike has ID 12 and is red. Read the values in the order of the column names.',
      'The second bike has its own ID, 19, and is blue.',
      'Each repair gets a separate ID and a link back to the bike.',
      'Repair 81 points to bike 12. Look up 12 in the first table to find its color.',
      'Repair 82 also points to bike 12. The shop can record another repair without copying the color.'
    ],
    terms: [
      ['id', 'A primary key identifies one row in its own table. Each bike needs a different ID.'],
      ['bike_id', 'A foreign key holds the ID of a row in another table. Here it tells us which bike needed the repair.'],
      ['(81, 12)', 'One row in this sketch. The comma separates the repair ID from the bike ID.']
    ],
    output: 'Repair 81 → red bike\nRepair 82 → red bike',
    why: 'Both repairs link to bike 12. Following either link takes you to the same red bike.',
    change: ['(82, 12)', '(82, 19)', 'Repair 81 → red bike\nRepair 82 → blue bike', 'Repair 82 now follows the link to bike 19, whose color is blue.']
  },
  '7-1': {
    title: 'Choose which columns reach the parts desk',
    lang: 'sql',
    code: `CREATE TABLE parts(id INTEGER, name TEXT, price INTEGER);
INSERT INTO parts VALUES (8, 'Bell', 9), (2, 'Lock', 25);
SELECT id, name
FROM parts
ORDER BY id;`,
    lines: [
      'Make a table with three columns. The ID and price are whole numbers. The name is text.',
      'Add two rows. The first puts 8 under id, Bell under name and 9 under price.',
      'Ask to see the ID first and the name second. The price stays in the table.',
      'Look for those columns in the parts table.',
      'Sort by ID, smallest first. SQL can display the rows in a different order from the one you entered.'
    ],
    terms: [
      ['CREATE TABLE', 'Define a new table and the kinds of values it can hold.'],
      ['INSERT INTO', 'Add rows to the named table. Each pair of parentheses after VALUES holds one row.'],
      ["'Bell'", 'Single quotes tell SQL that Bell is a piece of text.'],
      ['SELECT', 'Choose what to display. A comma separates the columns.'],
      ['ORDER BY', 'Choose how to sort the result. Add DESC after a column to put larger numbers first.'],
      [';', 'End this SQL statement so the next command can begin.']
    ],
    output: '2 | Lock\n8 | Bell',
    why: 'ID 2 comes before ID 8. The vertical bar in this display separates the two selected values.',
    change: ['id, name', 'id, price', '2 | 25\n8 | 9', 'Selecting price in the second column shows the cost of each part while the ID order stays the same.']
  },
  '7-2': {
    title: 'Which waiting bike should come first?',
    lang: 'sql',
    code: `CREATE TABLE line(id INTEGER, state TEXT, hours INTEGER);
INSERT INTO line VALUES (8,'open',5), (4,'open',5),
                        (2,'done',9), (3,'open',1);
SELECT id, hours FROM line
WHERE state = 'open'
ORDER BY hours DESC, id ASC
LIMIT 1;`,
    lines: [
      'Store a ticket number, its status and the number of hours it has waited.',
      'Add two open tickets that have waited equally long. The last comma signals more rows below.',
      'Finish adding the rows with a completed job and a shorter open job.',
      'Show each matching ticket number and its wait time.',
      'Keep only tickets whose status is the text open. This removes the nine-hour job.',
      'Put longer waits first. When hours are equal, put the smaller ticket number first.',
      'Take only the first row after filtering and sorting.'
    ],
    terms: [
      ['WHERE', 'Test each row. Keep it only when the condition is true.'],
      ["= 'open'", 'A single equals sign checks for a match in SQL. The quotes mark the text to match.'],
      ['DESC', 'Descending order. Read the hours from largest to smallest.'],
      ['id ASC', 'Ascending order. For tied jobs, read IDs from smallest to largest.'],
      ['LIMIT', 'Set the maximum number of rows to return.']
    ],
    output: '4 | 5',
    why: 'Tickets 8 and 4 both waited five hours. ID 4 wins the tie and the limit leaves one row.',
    change: ['LIMIT 1', 'LIMIT 2', '4 | 5\n8 | 5', 'Allowing a second row brings back ticket 8 after ticket 4 in the tie.']
  },
  '7-3': {
    title: 'Tell an empty reading from a real zero',
    lang: 'sql',
    code: `CREATE TABLE checks(psi INTEGER);
INSERT INTO checks VALUES (35), (0), (NULL);
SELECT COUNT(*), COUNT(psi),
       COUNT(*) - COUNT(psi)
FROM checks;`,
    lines: [
      'Make a table for tire pressure readings. Each row represents one check.',
      'Enter a pressure of 35, a flat tire reading of zero and a missing reading.',
      'Ask for the total number of checks and the number with a recorded pressure.',
      'Subtract recorded pressures from total checks to find out how many are missing.',
      'Use the checks table for all three calculations.'
    ],
    terms: [
      ['NULL', 'A marker for an unknown value. Enter it without quotes.'],
      ['COUNT(*)', 'Count every row. The star includes rows with missing readings.'],
      ['COUNT(psi)', 'Count rows where psi has a value. A measured zero counts.'],
      ['-', 'Subtract the number on the right from the one on the left.']
    ],
    output: '3 | 2 | 1',
    why: 'Three checks took place. Two have numbers, so one check still needs a reading.',
    change: ['(NULL)', '(0)', '3 | 3 | 0', 'The third check now has a measured zero, so all three rows have a recorded pressure.']
  },
  '7-4': {
    title: 'Find parts that need restocking',
    lang: 'sql',
    code: `CREATE TABLE sales(part TEXT, units INTEGER);
INSERT INTO sales VALUES ('Tire',2), ('Bell',4), ('Tire',3);
SELECT part, SUM(units) AS sold
FROM sales
GROUP BY part
HAVING SUM(units) >= 5
ORDER BY sold DESC;`,
    lines: [
      'Give each sale a part name and a count of items sold.',
      'Record two tire sales and one bell sale. The tires appear in two different rows.',
      'Show the part name and add up its units. Name the total sold.',
      'Read the three rows from sales.',
      'Put both tire rows together and give bells their own group.',
      'Keep a group only if its sales total reaches five items.',
      'Show the largest sales total first.'
    ],
    terms: [
      ['SUM(units)', 'Add the numbers in the units column for the current group.'],
      ['AS sold', 'Give the calculated column a short name you can reuse for sorting.'],
      ['GROUP BY part', 'Collect rows that share a part name so each part gets one total.'],
      ['HAVING', 'Check a whole group after adding its numbers. WHERE would check individual sales before grouping.'],
      ['>=', 'Read this as “greater than or equal to.” Exactly five qualifies.']
    ],
    output: 'Tire | 5',
    why: 'Two tires plus three tires reach the five-item mark. Four bells fall just below it.',
    change: ['>= 5', '>= 4', 'Tire | 5\nBell | 4', 'Lowering the threshold to four includes bells and keeps tires first by total sales.']
  },
  '7-5': {
    title: 'Look up the color of each bike in the shop',
    lang: 'sql',
    code: `CREATE TABLE bikes(id INTEGER PRIMARY KEY, color TEXT);
INSERT INTO bikes VALUES (12,'red'), (19,'blue');
CREATE TABLE repairs(id INTEGER, bike_id INTEGER);
INSERT INTO repairs VALUES (81,12), (82,NULL);
SELECT r.id, COALESCE(b.color, 'Unknown')
FROM repairs r
LEFT JOIN bikes b ON r.bike_id = b.id
ORDER BY r.id;`,
    lines: [
      'Make a bikes table. Each bike ID can appear only once, so each ID leads to one color.',
      'Record one red bike and one blue bike.',
      'Give each repair an ID and a place to store the bike ID.',
      'Link repair 81 to bike 12. Leave the bike for repair 82 unknown.',
      'Display the repair ID and the matching color. Show Unknown when there is no color.',
      'Start with all repairs and use r as a short name for that table.',
      'Look up each bike using its ID. Keep the repair row even when no bike matches.',
      'List the results in repair number order.'
    ],
    terms: [
      ['r.id', 'The dot picks the id column from repairs. This distinguishes a repair ID from a bike ID.'],
      ['COALESCE', 'Use the first value that is present. If the color is missing, use the text Unknown.'],
      ['repairs r', 'Give repairs the nickname r for this query. Likewise, b stands for bikes.'],
      ['LEFT JOIN', 'Keep every row from the first table and attach any matching rows from the second.'],
      ['ON r.bike_id = b.id', 'The matching rule. Find the bike whose ID equals the bike number on the repair.']
    ],
    output: '81 | red\n82 | Unknown',
    why: 'Bike 12 supplies the red color. Repair 82 has no bike ID, so the second row uses the fallback text.',
    change: ['(82,NULL)', '(82,19)', '81 | red\n82 | blue', 'Linking repair 82 to bike 19 gives the lookup a matching blue bike.']
  },
  '7-6': {
    title: 'Clean names before printing part labels',
    lang: 'py',
    code: `raw = ["  Tire ", "   ", "BELL"]
parts = []
for entry in raw:
    part = entry.strip().lower()
    if part:
        parts.append(part)
print(" / ".join(parts))
print(len(raw) - len(parts))`,
    lines: [
      'Start with three entries. The middle one contains only spaces.',
      'Make an empty list for the cleaned names so the original entries stay intact.',
      'Take one entry at a time. The indented lines below run for each entry.',
      'Remove spaces at both ends, then turn the remaining letters into lowercase.',
      'Continue into the next indented line only if the cleaned text has at least one character.',
      'Add that name to the end of the clean list.',
      'After the loop, print all the saved names with a slash between them.',
      'Compare the two list sizes to show how many entries were skipped.'
    ],
    terms: [
      ['[]', 'Square brackets hold a list. Empty brackets start a list with zero items.'],
      ['.strip()', 'Remove extra spaces and other whitespace from both ends of the text.'],
      ['.lower()', 'Return a lowercase copy of the text from the previous step.'],
      ['if part:', 'Empty text counts as false. The colon starts a block that runs only for a nonempty name.'],
      ['.append(part)', 'Add the current name as a new item at the end of the list.'],
      ['.join(parts)', 'Combine the names into one piece of text using the separator before the dot.']
    ],
    output: 'tire / bell\n1',
    why: 'The middle entry becomes empty when the spaces disappear. Two of the three names remain, so one was skipped.',
    change: ['"   "', '" Rim "', 'tire / rim / bell\n0', 'Rim contains letters after trimming, so it joins the other two names and no entries are skipped.']
  },
  '7-7': {
    title: 'Avoid counting a repeated sale twice',
    lang: 'py',
    code: `sales = [("A", 4), ("B", 4), ("A", 4)]
seen = set()
units = 0
for sale, count in sales:
    if sale in seen: continue
    seen.add(sale)
    units += count
print(len(seen), units)`,
    lines: [
      'Each pair holds a sale ID and a quantity. The same sale A arrived twice.',
      'Start a set that will remember which sale IDs you have counted.',
      'Start the running total at zero units.',
      'Read one pair at a time. Give the first value the name sale and the second the name count.',
      'If the ID is already in the set, skip directly to the next pair.',
      'Remember the new sale ID so a repeat will be skipped.',
      'Add the quantity from this new sale to the running total.',
      'Print the number of different sale IDs and the total units sold.'
    ],
    terms: [
      ['("A", 4)', 'A pair of values called a tuple. Parentheses group the sale ID and its quantity together.'],
      ['set()', 'Create an empty collection in which each value can appear only once.'],
      ['in seen', 'Check whether the set already contains this ID.'],
      ['continue', 'Skip the rest of this trip through the loop.'],
      ['.add(sale)', 'Put the current ID into the set.'],
      ['+=', 'Add the value on the right to the current total and save the result.']
    ],
    output: '2 8',
    why: 'A and B represent separate sales even though their quantities match. Counting each once gives four plus four units.',
    change: ['("A", 4)]', '("C", 4)]', '3 12', 'The three sales now have different IDs, so each adds four units.']
  },
  '7-8': {
    title: 'Rebuild a daily count of parts used',
    lang: 'py',
    code: `rows = [("Bell", 2), ("Tire", -1), ("Bell", 3)]
totals = {}
for part, count in rows:
    if count < 0:
        print("Skipped", part)
        continue
    totals[part] = totals.get(part, 0) + count
print(totals.get("Bell", 0))`,
    lines: [
      'Read three records from one day. Each pair gives a part and a quantity used.',
      'Start a fresh dictionary. It will store a separate total for each part.',
      'Read one part name and quantity from each record.',
      'Check for a negative quantity, which this usage report cannot accept.',
      'Print the part that needs a second look.',
      'Skip the bad record and start the next trip through the loop.',
      'Find the previous total for this part, add the new quantity and store the result under its name.',
      'Report how many bells were used. Display zero if no bell records passed the check.'
    ],
    terms: [
      ['{}', 'An empty dictionary. Each part name will point to its own total.'],
      ['< 0', 'Check whether the quantity is less than zero. A quantity of zero is allowed.'],
      ['continue', 'Move straight to the next record before adding anything to the totals.'],
      ['totals[part]', 'Pick the dictionary entry named by the current part. On the left of = this is where Python stores the total.'],
      ['.get(part, 0)', 'Look up the current part. If this is its first appearance, start from zero.']
    ],
    output: 'Skipped Tire\n5',
    why: 'Two bells plus three bells make five. The negative tire count is the one rejected row. Running again starts from an empty dictionary.',
    change: ['"Tire", -1', '"Bell", 1', '6', 'Replacing the bad tire count with one valid bell adds one to the total and leaves no rejected rows.']
  },
  '7-9': {
    title: 'Measure the share of quick tune-ups',
    lang: 'sql',
    code: `CREATE TABLE tuneups(minutes INTEGER);
INSERT INTO tuneups VALUES (15), (30), (38), (45), (NULL);
SELECT 100.0 * SUM(
  CASE WHEN minutes <= 30 THEN 1 ELSE 0 END
) / NULLIF(COUNT(minutes), 0) AS quick_pct,
COUNT(*) - COUNT(minutes) AS missing
FROM tuneups;`,
    lines: [
      'Store one time per tune-up in minutes.',
      'Four tune-ups have a time. The fifth still needs a measurement.',
      'Multiply the number of quick jobs by 100 to start a percentage calculation.',
      'Give each job one point if it took at most 30 minutes. All other jobs earn zero.',
      'Divide by the number of measured jobs. If none were measured, leave the percentage unknown.',
      'Report how many jobs are missing a time in a separate column.',
      'Use all rows in the tuneups table for both calculations.'
    ],
    terms: [
      ['100.0', 'The decimal point keeps fractional percentages in the calculation.'],
      ['SUM(', 'Add up the points from the rule inside the parentheses.'],
      ['CASE WHEN', 'Start a choice for each row. THEN gives the value for a match and ELSE gives the other value.'],
      ['<=', 'Less than or equal to. A job exactly at the target qualifies.'],
      ['COUNT(minutes)', 'Count only tune-ups that have a recorded time.'],
      ['NULLIF', 'Return a missing value if the two inputs are equal. Here it keeps a zero count out of the division.']
    ],
    output: '50 | 1',
    why: 'The 15-minute and 30-minute jobs meet the goal. That is two out of four measured jobs, or 50%. One time is still missing.',
    change: ['<= 30', '<= 40', '75 | 1', 'The 38-minute job now qualifies, bringing the total to three of four measured jobs.']
  },
  '8-0': {
    title: 'Decide which part of a reply needs AI',
    lang: 'text', label: 'Support workflow',
    code: `Message = "Any chance I can get my bike back yet?"
Suggested topic = pickup
Verified ticket status = testing
Rule = Offer pickup only when status is ready`,
    lines: [
      'Read the customer’s wording. They are asking about collecting a bike without saying the word pickup.',
      'Let the model suggest a topic that captures the meaning of the question.',
      'After checking who owns the ticket, have the app get the latest status from the shop’s records.',
      'Use an exact rule to decide whether the app may offer pickup.'
    ],
    terms: [
      ['Message', 'The words the customer sent. They can phrase the same request many ways.'],
      ['Suggested topic', 'A model’s best guess about what the customer needs. Staff can correct a bad guess.'],
      ['Verified ticket status', 'The current fact from the shop’s own records.'],
      ['only when', 'A condition that must be true before the app can take this action.']
    ],
    output: 'Your bike is still being tested.',
    why: 'The model recognized a pickup question, but the verified status says testing. The app can report that status without promising a pickup time.',
    change: ['status = testing', 'status = ready', 'Your bike is ready for pickup.', 'The shop record now meets the rule for offering pickup.']
  },
  '8-1': {
    title: 'Pick the next word for “The shop is”',
    lang: 'py',
    code: `words = ["open", "closed", "busy"]
scores = [0.5, 0.3, 0.2]
best = max(scores)
position = scores.index(best)
print(words[position])`,
    lines: [
      'List three possible endings for the sentence. The first word is at position zero.',
      'Give each word a made-up probability in the same order. The numbers add up to one.',
      'Find the largest probability and call it best.',
      'Find where that probability sits in the list of scores.',
      'Use the same position in the words list and display the word you find.'
    ],
    terms: [
      ['=', 'Save the value on the right under the name on the left.'],
      ['[0.5, 0.3, 0.2]', 'An ordered list of three probabilities. A score of 0.5 means a 50% chance in this example.'],
      ['max(scores)', 'Return the largest number in the list.'],
      ['.index(best)', 'Find the first position holding the best score. Python counts positions from zero.'],
      ['words[position]', 'Square brackets after a list name retrieve the item at a particular position.']
    ],
    output: 'open',
    why: 'The highest score is 0.5 at position zero. The word at position zero is open. This predicts text and cannot verify the shop’s actual hours.',
    change: ['0.5, 0.3, 0.2', '0.2, 0.3, 0.5', 'busy', 'The highest score moves to position two, which matches the third word, busy.']
  },
  '8-2': {
    title: 'Set aside space for a support reply',
    lang: 'js',
    code: `const limit = 500;
const reply = 100;
const question = 75;
const remaining = limit - reply - question;
console.log(Math.max(0, remaining));`,
    lines: [
      'Set a total budget of 500 tokens for the whole exchange in this example.',
      'Reserve 100 tokens for the answer before adding any extra notes.',
      'The customer’s question uses 75 tokens.',
      'Subtract the reserved space and the question from the total budget.',
      'Display the space left for notes. If the calculation falls below zero, display zero.'
    ],
    terms: [
      ['const', 'Name a value that this program will keep fixed.'],
      ['=', 'Assign the value on the right to the name on the left.'],
      ['-', 'Subtract the next amount from the running balance.'],
      ['Math.max', 'Choose the larger of the numbers inside the parentheses. Zero acts as a lower limit here.'],
      ['console.log', 'Print the calculated value so you can inspect it.']
    ],
    output: '325',
    why: 'Reserve 100 of the 500 tokens, then spend 75 on the question. That leaves 325 tokens for notes.',
    change: ['question = 75', 'question = 450', '0', 'The question and reply exceed the budget by 50 tokens, so no notes fit and the input needs shortening.']
  },
  '8-3': {
    title: 'Write a rule for sorting booking requests',
    lang: 'text', label: 'Prompt',
    code: `Classify a message about an appointment.
Return one word only — book, cancel or review.
Choose review if the request is unclear or mixed.
"Please reserve Monday" → book
"Drop my appointment" → cancel
Message = "Cancel Tuesday and book Friday."`,
    lines: [
      'Give the model one task. It should label the request without changing an appointment.',
      'Specify the complete list of allowed answers and how short the response should be.',
      'Provide a safe answer for messages with more than one request.',
      'Show a booking request and its expected label.',
      'Show a cancellation phrased without the word cancel.',
      'Supply a new message that asks for two changes at once.'
    ],
    terms: [
      ['Classify', 'Choose the category that best fits the message.'],
      ['one word only', 'A format instruction that makes the reply easier for an app to read.'],
      ['review', 'A label that asks a person to check the case.'],
      ['→', 'Read the arrow as “should produce.” This is an example for the model.'],
      ['Message =', 'Mark the new input so it is easy to distinguish from the examples above.']
    ],
    output: 'review',
    why: 'The customer wants to cancel and book in the same message. The rule for mixed requests gives us an answer to check the model against.',
    change: ['Cancel Tuesday and book Friday.', 'Please drop my Tuesday visit.', 'cancel', 'The new message asks for a single cancellation, just like the second example.']
  },
  '8-4': {
    title: 'Check a suggested appointment label',
    lang: 'js',
    code: `const allowed = ["book", "cancel"];
const raw = '{"action":"book"}';
try {
  const data = JSON.parse(raw);
  console.log(allowed.includes(data.action) ? data.action : "review");
} catch {
  console.log("review");
}`,
    lines: [
      'List the only two labels this app accepts automatically.',
      'Keep a sample model reply as text. The inner double quotes are part of the JSON.',
      'Start a block where a broken reply can be caught.',
      'Turn the JSON text into a JavaScript object so you can read its fields.',
      'Check the action against the list. Print it if allowed or print review otherwise.',
      'If the code above throws an error, such as a missing closing brace in the JSON, run the next block.',
      'Ask a person to check the message when reading it fails.',
      'Close the error-handling block.'
    ],
    terms: [
      ['{"action":"book"}', 'A JSON object with one field. The colon separates the field name from its value.'],
      ['JSON.parse(raw)', 'Read the text as JSON. Broken JSON causes an error.'],
      ['data.action', 'Use the dot to read the value of the action field.'],
      ['.includes', 'Ask whether the list contains this exact value. The answer is true or false.'],
      ['? data.action : "review"', 'After the question mark comes the choice for true. After the colon comes the choice for false.'],
      ['catch', 'Run the recovery code if something in the try block fails.']
    ],
    output: 'book',
    why: 'The text is valid JSON and its action matches the first allowed label. This check only prints a suggestion.',
    change: ['"action":"book"', '"action":"move"', 'review', 'The JSON still parses, but move is absent from the list of accepted actions.']
  },
  '8-5': {
    title: 'Read a saved reply only when the call succeeds',
    lang: 'py',
    code: `reply = {"ok": True, "answer": {"team": "billing"}}
def find_team(data):
    if data["ok"]:
        return data["answer"]["team"]
    return "review"
print(find_team(reply))`,
    lines: [
      'Store a sample reply with a success flag and an answer that holds a team name.',
      'Define a function that takes one reply and calls it data while it works.',
      'Check the success flag before looking for an answer.',
      'When the call succeeded, open the answer first and then read the team inside it.',
      'If the call failed, the previous return was skipped. Send the case to review.',
      'Pass the saved reply to the function and print what it gives back.'
    ],
    terms: [
      ['{"team": "billing"}', 'A dictionary inside another dictionary. The colon pairs the name team with its value billing.'],
      ['True', 'A yes value in Python. Its capital T matters and it needs no quotes.'],
      ['def', 'Define a named set of steps that can be called again with different data.'],
      ['if data["ok"]:', 'Read the ok field. Run the indented line beneath it when that value is true.'],
      ['["answer"]["team"]', 'Use two lookups in order. The first gets a dictionary and the second gets the team from it.'],
      ['return', 'Give the caller a value and stop the function immediately.']
    ],
    output: 'billing',
    why: 'The success flag is true, so the function reaches the team inside the answer and returns billing.',
    change: ['True, "answer": {"team": "billing"}', 'False, "error": "busy"', 'review', 'The false flag skips the lookup, so the function safely handles a reply with no answer field.']
  },
  '8-6': {
    title: 'Price a batch of short replies',
    lang: 'js',
    code: `const inputTokens = 250;
const outputTokens = 50;
const requests = 2000;
const inputCost = inputTokens * 2 / 1000000;
const outputCost = outputTokens * 6 / 1000000;
const total = (inputCost + outputCost) * requests;
console.log(total.toFixed(2));`,
    lines: [
      'Suppose one question uses 250 input tokens.',
      'Suppose its answer uses another 50 output tokens.',
      'Plan for 2,000 requests of this size.',
      'Use a sample price of $2 per million input tokens to find the dollar cost of one question.',
      'Use a sample price of $6 per million output tokens to find the cost of one answer.',
      'Add the costs of one exchange before multiplying by the number of requests.',
      'Display the final dollar amount with two digits after the decimal point.'
    ],
    terms: [
      ['*', 'Multiply the values on either side.'],
      ['/ 1000000', 'Divide by a million because each sample price covers a million tokens.'],
      ['(inputCost + outputCost)', 'Parentheses make JavaScript add the two costs before multiplying.'],
      ['.toFixed(2)', 'Turn the number into text with exactly two decimal places. Save rounding for the final display.']
    ],
    output: '1.60',
    why: 'Each question costs $0.0005 and each answer costs $0.0003. Multiplying $0.0008 by 2,000 gives $1.60.',
    change: ['outputTokens = 50', 'outputTokens = 100', '2.20', 'Doubling the answer length adds $0.0003 per reply, or $0.60 for the batch.']
  },
  '8-7': {
    title: 'Check a pickup promise against the repair log',
    lang: 'text', label: 'Reply review',
    code: `Repair log = New brake pads installed
Safety check = pending
Draft = "Your bike is ready for pickup."
Shop rule = Offer pickup only after the check passes`,
    lines: [
      'Start with the completed work the technician recorded.',
      'Look up the safety check separately. Pending means there is no result yet.',
      'Identify the claim a customer might act on if the draft is sent.',
      'Check that the condition for making this promise is met before writing a reply.'
    ],
    terms: [
      ['Repair log', 'Evidence of the work that has already happened.'],
      ['pending', 'A result is still missing. The check could go either way.'],
      ['Draft', 'A suggested message that still needs to be verified.'],
      ['only after', 'A required step must happen first. Here the safety check must pass.']
    ],
    output: 'Your new brake pads are installed. I’ll check with the technician about the pending safety test.',
    why: 'The log confirms the new pads. The pickup claim goes beyond the record, so the reply gives a concrete next step.',
    change: ['check = pending', 'check = passed', 'Your new brake pads are installed. Your bike passed its safety check and is ready for pickup.', 'The completed check supplies the missing evidence for the pickup claim.']
  },
  '8-8': {
    title: 'Score four appointment suggestions',
    lang: 'py',
    code: `expected = ["book", "cancel", "review", "book"]
guesses = ["book", "review", "review", "book"]
correct = 0
for i in range(len(expected)):
    if guesses[i] == expected[i]:
        correct += 1
percent = round(100 * correct / len(expected))
print(str(percent) + "%")`,
    lines: [
      'Start with the four answers a teammate checked by hand.',
      'Store the model’s suggestions for those same messages in the same order.',
      'Start the match counter at zero.',
      'Visit each list position from zero through three. Both lists have four items.',
      'Compare the suggestion and the checked answer for the same message.',
      'Count one more match only when those labels are equal.',
      'After the loop, turn the fraction of correct guesses into a rounded percentage.',
      'Convert the number to text so you can add the percent sign and print it.'
    ],
    terms: [
      ['len(expected)', 'Count the checked labels. This gives the number of test cases.'],
      ['range', 'Produce the positions starting at zero and stopping before the number in parentheses.'],
      ['[i]', 'Read the entry at the current position in a list.'],
      ['==', 'Compare two values. A single equals sign would assign a value instead.'],
      ['+= 1', 'Increase the counter by one.'],
      ['str(percent)', 'Make a text version of the number so + can join it to the percent sign.']
    ],
    output: '75%',
    why: 'Only the second suggestion differs from the checked label. Three matches divided by four cases gives 75%.',
    change: ['"review", "review"', '"cancel", "review"', '100%', 'Fixing the second suggestion makes all four predictions match the checked answers.']
  },
  '8-9': {
    title: 'Choose whether to expand a booking trial',
    lang: 'text', label: 'Pilot scorecard',
    code: `Before = 70 seconds per request
Trial = 45 seconds per request
Mistakes = 5 per 100 requests
Expand if time saved >= 15 seconds AND mistakes <= 4 per 100`,
    lines: [
      'Record the average time staff needed with their original booking process.',
      'Measure the same task while staff review model suggestions.',
      'Count the incorrect suggestions in a batch of 100 requests.',
      'Use the agreed rule to decide whether to invite more staff into the trial.'
    ],
    terms: [
      ['Before', 'The starting measurement used for comparison.'],
      ['per 100', 'Express mistakes for the same number of requests each time so comparisons are fair.'],
      ['>=', 'At least this much time must be saved.'],
      ['AND', 'Both checks must pass to expand the trial.'],
      ['<=', 'At most this many mistakes are allowed. Exactly four would qualify.']
    ],
    output: 'Keep the trial small. Review the five mistakes before testing a new batch.',
    why: 'The team saved 25 seconds per request, which meets its time goal. Five mistakes exceed the limit by one.',
    change: ['Mistakes = 5', 'Mistakes = 4', 'Expand to one more team and keep measuring both results.', 'Four mistakes meet the agreed limit, and the team still saves 25 seconds.']
  }
});
