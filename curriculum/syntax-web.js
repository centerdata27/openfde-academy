// Frontend and API examples. The text examples describe a browser or server result.
Object.assign(window.learnExamples, {
  '5-0': {
    title: 'Make a parts list',
    lang: 'text', label: 'HTML',
    code: `<main>
  <h1>Parts needed</h1>
  <ul>
    <li>Chain <button type="button">Order chain</button></li>
  </ul>
</main>`,
    lines: [
      'Open the main area of the page.',
      'Put the words “Parts needed” in the top-level heading.',
      'Start a bulleted list of parts.',
      'Add a single item with the part name and a button beside it.',
      'End the list. Anything below it sits outside the list.',
      'Close the main area.'
    ],
    terms: [
      ['<main>', 'Angle brackets mark an HTML tag. This tag starts the main content.'],
      ['<h1>', 'The 1 gives this heading the highest level.'],
      ['<ul>', 'An unordered list groups items without numbering them.'],
      ['<li>', 'A list item gets its own bullet here.'],
      ['type="button"', 'The equals sign gives the button a type. This one has no automatic form action.'],
      ['</button>', 'The slash closes the button. Text between its tags becomes its label.']
    ],
    output: 'A “Parts needed” heading above one bullet with Chain and an Order chain button.',
    why: 'The button sits inside the same list item as Chain. Ordering the part would require adding a click action.',
    change: ['<h1>Parts needed', '<h1>Restock today', 'A “Restock today” heading above one bullet with Chain and an Order chain button.', 'Changing the text inside h1 leaves the separate list and button untouched.']
  },
  '5-1': {
    title: 'Measure a label from edge to edge',
    lang: 'js',
    code: `const content = 120;
const padding = 8;
const border = 1;
const side = padding + border;
console.log(content + 2 * side);`,
    lines: [
      'Reserve 120 pixels for the text inside a CSS content-box.',
      'Leave 8 pixels of empty space on each side of the text.',
      'Draw a border 1 pixel thick around the padding.',
      'Add the padding and border on one side to get 9 pixels.',
      'Count both sides and add them to the text width. Print the total in pixels.'
    ],
    terms: [
      ['const', 'Give a value a name you will keep for the rest of this calculation.'],
      ['=', 'Store the result on the right under the name on the left.'],
      ['+', 'Add two numbers together.'],
      ['2 * side', 'The star means multiply. Count the left and right edges before adding the content.'],
      ['console.log', 'Show the value inside the parentheses in the output.']
    ],
    output: '138',
    why: 'The text uses 120 pixels and each edge adds 9. The total is 120 + 9 + 9 = 138 pixels before margins.',
    change: ['padding = 8', 'padding = 12', '146', 'Four extra pixels of padding on each side make the label eight pixels wider.']
  },
  '5-2': {
    title: 'Fit three cards on a wide screen',
    lang: 'text', label: 'CSS',
    code: `.parts {
  display: grid;
  gap: 12px;
  grid-template-columns: 1fr;
}
@media (min-width: 900px) {
  .parts { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}`,
    lines: [
      'Select the element with class="parts" that holds the cards.',
      'Arrange its children in a grid of rows and columns.',
      'Leave a 12-pixel gap between neighboring cards.',
      'Start with one column that uses the available width.',
      'Finish the default layout.',
      'Check whether the browser viewing area is at least 900 pixels wide.',
      'At that width, replace the one column with three equal columns.',
      'End the rules for wider screens.'
    ],
    terms: [
      ['.parts', 'The dot tells CSS to look for a class called parts.'],
      ['gap: 12px;', 'The colon separates a setting from its value. The semicolon ends that setting.'],
      ['@media', 'Apply the rules in braces only when the condition matches.'],
      ['min-width', 'The smallest width that passes this test, including the exact boundary.'],
      ['repeat(3, minmax(0, 1fr))', 'Create three copies of the same column. Each can shrink to zero or take one equal share of the available space.']
    ],
    output: 'At 960 pixels wide, three cards sit side by side with 12-pixel gaps.',
    why: '960 is at least 900, so the second column rule applies. The original gap still applies too.',
    change: ['900px', '1000px', 'At 960 pixels wide, the cards stack in one column with 12-pixel gaps.', 'A 960-pixel window falls below the new minimum of 1,000 pixels, so the default layout stays in place.']
  },
  '5-3': {
    title: 'Show a message after a click',
    lang: 'text', label: 'HTML + JavaScript',
    code: `<button id="pack">Pack order</button>
<p id="note">Waiting</p>
<script>
  const button = document.querySelector("#pack");
  button.addEventListener("click", () => {
    document.querySelector("#note").textContent = "Packed";
  });
</script>`,
    lines: [
      'Create a button with the unique page name pack.',
      'Put Waiting in a paragraph called note.',
      'Start the JavaScript after both elements exist.',
      'Find the button and give it a short name in the code.',
      'Ask the browser to run the next instruction each time someone clicks the button.',
      'Find the note paragraph and replace its text with Packed.',
      'Close the function and finish registering it with the button.',
      'Switch back to HTML.'
    ],
    terms: [
      ['document.querySelector', 'Search the page for the first element matching the text in parentheses.'],
      ['#pack', 'The hash points to an element by its id. Here it picks the button.'],
      ['addEventListener', 'Give the browser an event name and the function to run when that event happens.'],
      ['() =>', 'Start a short function. The empty parentheses mean we need no input from the click.'],
      ['.textContent', 'Use the dot to reach the text inside an element. Assigning a value replaces that text.']
    ],
    output: 'Click Pack order and the message changes from Waiting to Packed.',
    why: 'The browser saves the function for later. The click triggers the assignment to the paragraph.',
    change: ['"Packed"', '"Ready for pickup"', 'Click Pack order and the message changes from Waiting to Ready for pickup.', 'The same click now writes a different string into the paragraph.']
  },
  '5-4': {
    title: 'Show only parts that need restocking',
    lang: 'js',
    code: `const parts = [
  { name: "Chain", left: 2 },
  { name: "Bell", left: 4 }
];
const low = parts.filter(p => p.left < 3);
const names = low.map(p => p.name);
console.log(names.join(", "));
console.log(parts.length);`,
    lines: [
      'Start a list that holds every part.',
      'The first record describes two chains.',
      'The second record describes four bells.',
      'Close the list.',
      'Keep parts with fewer than three items left in a new list.',
      'Turn each selected record into just its name.',
      'Print the names together with a comma and space between them.',
      'Print how many different parts the original list still contains.'
    ],
    terms: [
      ['[', 'Open an array, which is a list in JavaScript. Each pair of braces here holds one part.'],
      ['.filter', 'Run a test for each part and collect the ones that pass.'],
      ['p => p.left < 3', 'Call the current part p. The arrow leads to the test asking if its count is less than 3.'],
      ['.map', 'Make one new value for each item. Here p.name picks the name.'],
      ['.join(", ")', 'Combine the names into one string with a separator between neighbors.'],
      ['.length', 'Read how many entries the list holds.']
    ],
    output: 'Chain\n2',
    why: 'Only the chain count falls below three. Filtering creates a separate list, so the original count stays at two.',
    change: ['< 3', '< 5', 'Chain, Bell\n2', 'Both 2 and 4 are less than 5, so both names appear while the original list stays the same size.']
  },
  '5-5': {
    title: 'Connect a label to a shelf number field',
    lang: 'text', label: 'HTML',
    code: `<form>
  <label for="shelf">Shelf number</label>
  <input id="shelf" name="shelf" required>
  <button type="submit">Find parts</button>
  <p role="status"></p>
</form>`,
    lines: [
      'Group the controls into a form.',
      'Show Shelf number as the field label and tell the browser which field it names.',
      'Give the field the matching ID and require a value before submission.',
      'Add a button that people can reach with Tab and activate with Enter.',
      'Reserve an empty spot where the app can announce search results.',
      'Finish the form.'
    ],
    terms: [
      ['for="shelf"', 'This label points to the field whose id is shelf.'],
      ['id="shelf"', 'A unique name for this field on the page. It must match the label’s for value.'],
      ['name="shelf"', 'Use shelf as the key when sending this field’s value in the form.'],
      ['required', 'The browser checks that the field has a value before submitting.'],
      ['role="status"', 'Screen readers can announce new text added here without moving the user away from the form.']
    ],
    output: 'Selecting “Shelf number” places the typing cursor in the field.',
    why: 'The for and id values both say shelf. Selecting the label gives the input focus, so you can start typing.',
    change: ['for="shelf"', 'for="bin"', 'Selecting “Shelf number” leaves the field unfocused. There is no field with id="bin".', 'Changing only the label breaks the link because the input still uses shelf.']
  },
  '5-6': {
    title: 'Tell an empty result from a failed request',
    lang: 'js',
    code: `function message(state, parts) {
  if (state === "loading") return "Checking stock";
  if (state === "failed") return "Try again";
  if (parts.length === 0) return "No stock";
  return "In stock";
}
console.log(message("failed", []));`,
    lines: [
      'Define a function that takes a request state and a list of parts.',
      'While the request runs, send back a waiting message.',
      'If the request failed, stop and offer another attempt.',
      'For a finished, successful request, check whether the list is empty.',
      'With at least one item left, report that stock is available.',
      'End the function.',
      'Test a failed request with an empty list and print the message.'
    ],
    terms: [
      ['function message', 'Name a set of steps so you can run it with different inputs.'],
      ['if', 'Run the following instruction only when the test in parentheses passes.'],
      ['===', 'Test whether two values match in both type and value.'],
      ['return', 'Send a value back and immediately leave the function.'],
      ['[]', 'An empty list. Its length is zero.']
    ],
    output: 'Try again',
    why: 'The second test succeeds, so the function stops before counting parts. The app still needs a successful reply to know what is in stock.',
    change: ['message("failed", [])', 'message("ready", [])', 'No stock', 'The ready state skips both early returns and the empty list then passes the length test.']
  },
  '5-7': {
    title: 'Give a React component a part name',
    lang: 'text', label: 'React JSX',
    code: `function Part({ name }) {
  return <li>{name}</li>;
}
function Shelf() {
  const parts = [{ id: 7, name: "Bell" }];
  const items = parts.map(p => <Part key={p.id} name={p.name} />);
  return <ul>{items}</ul>;
}`,
    lines: [
      'Define a component called Part. Take its name input from the values React passes in.',
      'Display that name inside one list item.',
      'Finish the Part component.',
      'Define the Shelf component that will contain the list.',
      'Make a sample list with one part, a bell with ID 7.',
      'Turn each record into a Part with its ID as the key and its name as the text.',
      'Put the resulting items inside a bulleted list.',
      'End the Shelf component.'
    ],
    terms: [
      ['{ name }', 'Pull the name field out of the component’s inputs, called props.'],
      ['{name}', 'Inside JSX, braces ask React to use the value of name as the visible text.'],
      ['.map', 'Create a component for every entry in the list.'],
      ['<Part', 'The capital P tells React to use the function named Part.'],
      ['key={p.id}', 'React uses this ID to keep track of the same part if the order changes.'],
      ['/>', 'Close a tag that has no content between opening and closing tags.']
    ],
    output: 'Rendering Shelf shows a one-item list with the word Bell.',
    why: 'Shelf passes “Bell” as the name. Part reads that input and puts it inside the list item.',
    change: ['"Bell"', '"Reflector"', 'Rendering Shelf shows a one-item list with the word Reflector.', 'The same component displays a different name because its input changed.']
  },
  '5-8': {
    title: 'Track how many labels were printed',
    lang: 'text', label: 'React JSX',
    code: `import { useState } from "react";
function LabelCount() {
  const [total, setTotal] = useState(2);
  function add() {
    setTotal(n => n + 1);
  }
  return <button onClick={add}>Labels {total}</button>;
}`,
    lines: [
      'Bring in React’s tool for remembering a value between screen updates.',
      'Define a component named LabelCount.',
      'Start at two labels. Read the count through total and update it through setTotal.',
      'Define what to do each time a user presses the button.',
      'Ask React to add one to the latest count.',
      'Finish the click function.',
      'Show a button that runs add when clicked and displays the current count.',
      'End the component.'
    ],
    terms: [
      ['[total, setTotal]', 'Give names to both values React returns, the current count and its update function.'],
      ['useState(2)', 'The 2 supplies the initial count the first time this component appears.'],
      ['n => n + 1', 'The arrow connects the previous count n to the next count, one higher.'],
      ['onClick={add}', 'Pass the function itself so React can call it when a click happens.'],
      ['{total}', 'Insert the current count into the button text.']
    ],
    output: 'The button starts at Labels 2. One click changes it to Labels 3.',
    why: 'The update receives 2, adds 1 and gives React 3. React draws the button again with that new value.',
    change: ['n + 1', 'n + 5', 'The button starts at Labels 2. One click changes it to Labels 7.', 'The update now adds five to the starting count of two.']
  },
  '5-9': {
    title: 'Catch a misspelled part status',
    lang: 'text', label: 'TypeScript',
    code: `type Part = {
  id: number;
  state: "new" | "used";
};
function isNew(part: Part): boolean {
  return part.state === "new";
}
isNew({ id: 4, state: "used" });`,
    lines: [
      'Describe the fields a Part must have.',
      'Require the ID to be a number.',
      'Allow exactly two spellings for the state.',
      'Finish the type description.',
      'Declare a function that accepts a Part and returns true or false.',
      'Check whether the state is exactly the text new.',
      'End the function.',
      'Ask about a used part with ID 4.'
    ],
    terms: [
      ['type Part', 'Give the record’s shape a name that you can reuse throughout your code.'],
      [': number', 'The colon introduces the expected kind of value. Here the ID must be numeric.'],
      ['|', 'Read this bar as “or”. Either of the two quoted values is allowed.'],
      ['part: Part', 'The lowercase word names the input. The uppercase word describes its required fields.'],
      [': boolean', 'The function promises to return either true or false.'],
      ['===', 'Compare two values when the program runs.']
    ],
    output: 'The type check passes. Calling isNew returns false.',
    why: 'The word “used” is allowed by the Part type. It differs from “new”, so the comparison returns false.',
    change: ['state: "used"', 'state: "uesd"', 'TypeScript flags “uesd” as an invalid state before the app runs.', 'TypeScript checks the spelling against both allowed values and finds no match.']
  },
  '6-0': {
    title: 'Reply to a shop-hours request',
    lang: 'js',
    code: `function reply(path) {
  if (path === "/hours") {
    return "9 am to 5 pm";
  }
  return "Page missing";
}
console.log(reply("/hours"));`,
    lines: [
      'Define a simple handler that receives the requested path.',
      'Check whether the path is exactly /hours.',
      'Send the opening hours back to the caller and leave the function.',
      'End the steps reserved for a matching path.',
      'Send a fallback message for any other path.',
      'Finish the handler.',
      'Pretend a phone asked for /hours and print the reply.'
    ],
    terms: [
      ['function reply(path)', 'The name is reply. The name inside the parentheses holds the input for one request.'],
      ['if', 'Run the steps inside the braces only if the test passes.'],
      ['===', 'Compare the path with the expected text, including the slash and spelling.'],
      ['return', 'Stop the handler and pass this value back to whoever called it.'],
      ['reply("/hours")', 'The parentheses call the handler with a sample request path.']
    ],
    output: '9 am to 5 pm',
    why: 'The sample path matches the condition, so the first return wins. You can test this rule before opening a network connection.',
    change: ['reply("/hours")', 'reply("/menu")', 'Page missing', 'The handler only recognizes /hours, so /menu reaches the fallback.']
  },
  '6-1': {
    title: 'Read a delivery time from JSON',
    lang: 'js',
    code: `const body = '{"id":31,"eta":"4 pm"}';
const delivery = JSON.parse(body);
console.log(delivery.eta);`,
    lines: [
      'Save a sample response body as one piece of text. The delivery has an ID and an estimated arrival time.',
      'Turn the JSON text into a JavaScript object called delivery.',
      'Look up the arrival time and print it.'
    ],
    terms: [
      ["'", 'The single quotes at the edges tell JavaScript that everything inside is text.'],
      ['"eta"', 'A JSON field name uses double quotes. Here eta means estimated arrival time.'],
      [':', 'Connect a field name on the left to its value on the right.'],
      ['JSON.parse', 'Read JSON text and build the corresponding JavaScript value.'],
      ['delivery.eta', 'The dot selects just the eta field from the object.']
    ],
    output: '4 pm',
    why: 'The text becomes a record with two fields. Reading eta picks out only the arrival time.',
    change: ['delivery.eta', 'delivery.id', '31', 'The name after the dot now selects the numeric ID from the same reply.']
  },
  '6-2': {
    title: 'Change one delivery and check the result',
    lang: 'text', label: 'REST requests',
    code: `PATCH /deliveries/9  {"state":"packed"}
GET /deliveries/9`,
    lines: [
      'Ask the server to set the state of delivery 9 to packed. This shorthand puts the JSON body beside the path.',
      'After the update succeeds, request a fresh copy of that same delivery.'
    ],
    terms: [
      ['PATCH', 'Ask to change part of an existing record.'],
      ['/deliveries', 'The first part of this path names the collection of deliveries.'],
      ['/9', 'Choose one record from the collection by its ID.'],
      ['{"state":"packed"}', 'Braces enclose the fields to update. The colon pairs the field with its new value.'],
      ['GET', 'Ask to read a record without requesting changes.']
    ],
    output: 'Delivery 9 now has the state “packed”.',
    why: 'Both requests use the same path. Assuming the update succeeds, the read shows the new state and the other fields stay as they were.',
    change: ['"packed"', '"shipped"', 'Delivery 9 now has the state “shipped”.', 'The JSON body supplies a new state while the path still points to delivery 9.']
  },
  '6-3': {
    title: 'Look up a shelf with Express',
    lang: 'text', label: 'Express',
    code: `const shelves = [{ id: "A1", part: "Chain" }];
app.get("/shelves/:id", (req, res) => {
  const shelf = shelves.find(s => s.id === req.params.id);
  if (!shelf) return res.status(404).json({ error: "Missing" });
  return res.json(shelf);
});`,
    lines: [
      'Start with one shelf record in an existing Express app.',
      'Listen for GET requests like /shelves/A1 and capture the last part as id.',
      'Look for the first shelf with an ID matching the text in the path.',
      'If no shelf matches, send a 404 error and stop.',
      'Otherwise, send the shelf data back as JSON.',
      'Finish the function and close the route registration.'
    ],
    terms: [
      ['app.get', 'Register a function that handles GET requests to the given path.'],
      [':id', 'The colon marks a spot for a value supplied in the URL.'],
      ['req.params.id', 'Read the text Express captured in that spot.'],
      ['.find', 'Return the first matching record, or undefined if the search fails.'],
      ['!shelf', 'The exclamation point reverses the test. This branch runs when the lookup found nothing.'],
      ['res.status(404).json', 'Set the status to 404 (Not Found), then send the error object as JSON.']
    ],
    output: 'GET /shelves/A1 → 200 {"id":"A1","part":"Chain"}',
    why: 'The last part of the request is A1. The record matches, so the handler sends it back with the default success status of 200.',
    change: ['id: "A1"', 'id: "B2"', 'GET /shelves/A1 → 404 {"error":"Missing"}', 'The request still asks for A1, but the only available shelf now has ID B2.']
  },
  '6-4': {
    title: 'Check a short shelf code',
    lang: 'js',
    code: `function validCode(code) {
  if (typeof code !== "string") return false;
  const size = code.trim().length;
  return size >= 2 && size <= 4;
}
console.log(validCode(" A2 "));`,
    lines: [
      'Define a check for one incoming shelf code.',
      'Reject values that are not text before trying any text operations.',
      'Remove spaces at the ends and count the remaining characters.',
      'Accept a length from two through four, including both limits.',
      'Finish the check.',
      'Test a two-character code surrounded by spaces and print the answer.'
    ],
    terms: [
      ['typeof', 'Ask JavaScript what kind of value it received. Text has type "string".'],
      ['!==', 'Read this as “does not match”. Here it catches a type other than string.'],
      ['.trim()', 'Make a copy without spaces or other whitespace at either end.'],
      ['.length', 'Read the length of the cleaned text.'],
      ['>=', 'Greater than or equal to. A length of exactly two passes this test.'],
      ['&&', 'Both tests must pass. The second test sets the upper limit of four.']
    ],
    output: 'true',
    why: 'After trimming, “A2” has length two. That meets the minimum and stays under the maximum.',
    change: ['" A2 "', '" A "', 'false', 'Only one character remains after trimming, which falls below the minimum of two.']
  },
  '6-5': {
    title: 'Check who can pack an order',
    lang: 'js',
    code: `const user = { role: "packer", shop: "West" };
const order = { shop: "West" };
function canPack(user, order) {
  if (!user) return false;
  return user.role === "packer" && user.shop === order.shop;
}
console.log(canPack(user, order));`,
    lines: [
      'Use a sample user whose role and shop the server already verified.',
      'Set up a sample order belonging to the West shop.',
      'Define the permission rule for one user and one order.',
      'Deny the action immediately if nobody is signed in.',
      'Require both the packer role and membership in the shop that owns this order.',
      'Finish the rule.',
      'Print whether this person can pack this order.'
    ],
    terms: [
      ['{ role: "packer", shop: "West" }', 'Braces group the two fields of a record. A comma separates them.'],
      ['!user', 'This test passes if the user is missing, so the rule can deny the action early.'],
      ['user.role', 'The dot reads the role field from the verified user record.'],
      ['===', 'Check for an exact match.'],
      ['&&', 'Read this as “and”. One failed check is enough to deny permission.']
    ],
    output: 'true',
    why: 'The user is a packer and both records say West. A real server must check trusted records each time it receives a request.',
    change: ['order = { shop: "West"', 'order = { shop: "East"', 'false', 'The order belongs to East now, so a West packer fails the shop check.']
  },
  '6-6': {
    title: 'Choose the next step after a failed request',
    lang: 'js',
    code: `const reply = { status: 503 };
function nextStep(reply) {
  if (reply.status === 404) return "Back to list";
  if (reply.status === 503) return "Try again later";
  return "Check the response";
}
console.log(nextStep(reply));`,
    lines: [
      'Use a sample HTTP reply with status 503, meaning the service is unavailable.',
      'Define a function that picks a message from a reply.',
      'If the requested record is missing, offer the list.',
      'If the service is unavailable, suggest waiting before trying again.',
      'Leave other replies for a separate check.',
      'Finish the function.',
      'Run it with the sample reply and display the advice.'
    ],
    terms: [
      ['{ status: 503 }', 'A small object holds the numeric status that a server might send.'],
      ['reply.status', 'Read the status number from this particular reply.'],
      ['===', 'Compare the status with a number. Quoting a number would make it text instead.'],
      ['return', 'Choose a message and stop checking further conditions.']
    ],
    output: 'Try again later',
    why: 'The request got a reply, but the service reported 503. The second check catches this even when the network connection worked.',
    change: ['status: 503', 'status: 404', 'Back to list', 'A 404 means the requested record could not be found, so the first check sends the user back to the list.']
  },
  '6-7': {
    title: 'Read three delivery IDs at a time',
    lang: 'js',
    code: `const ids = [12, 17, 23, 31, 42, 58, 64];
const page = 2;
const size = 3;
const start = (page - 1) * size;
const selected = ids.slice(start, start + size);
console.log(selected.join(", "));`,
    lines: [
      'Put seven delivery IDs in increasing order.',
      'Request the second page, counting the first page as one.',
      'Allow up to three IDs per page.',
      'Skip one whole page of three items. The next ID is at position 3 because positions start at zero.',
      'Copy the IDs from position 3 up to but excluding position 6.',
      'Print the selected IDs with a comma and space between them.'
    ],
    terms: [
      ['(page - 1)', 'Parentheses make the subtraction happen first. This counts full pages to skip.'],
      ['*', 'Multiply pages by items per page to get the number of items to skip.'],
      ['.slice', 'Copy part of a list into a new list while leaving the original intact.'],
      ['start + size', 'Stop just before this position, or at the end of the list if it comes sooner.'],
      ['.join(", ")', 'Turn a list of IDs into one readable line of text.']
    ],
    output: '31, 42, 58',
    why: 'Page one uses 12, 17 and 23. The next three entries belong to page two.',
    change: ['page = 2', 'page = 3', '64', 'Two full pages use six IDs, leaving only the seventh ID on the final page.']
  },
  '6-8': {
    title: 'Recognize a repeated print request',
    lang: 'js',
    code: `const seen = new Set();
const requests = ["r1", "r2", "r1"];
for (const key of requests) {
  if (seen.has(key)) continue;
  seen.add(key);
}
console.log(seen.size);`,
    lines: [
      'Start with an empty collection that remembers each request key once.',
      'Simulate three requests. The third repeats the first.',
      'Read each key in the order it arrived.',
      'Skip the rest of this turn if we already handled this key.',
      'Remember the new key before moving on.',
      'End the loop after the last request.',
      'Print how many different print jobs we recorded.'
    ],
    terms: [
      ['new Set()', 'Make an empty collection that can hold each distinct value once.'],
      ['for (const key of requests)', 'Take one entry at a time from the list and call it key.'],
      ['.has(key)', 'Ask whether this key is already in the collection.'],
      ['continue', 'Jump to the next turn of the loop.'],
      ['.add(key)', 'Remember a key in the collection.'],
      ['.size', 'Read how many distinct keys are stored.']
    ],
    output: '2',
    why: 'The last r1 is a retry. This short simulation remembers the two unique keys for the duration of the run.',
    change: ['"r2", "r1"', '"r2", "r3"', '3', 'The third request now carries its own key, so the loop records three distinct jobs.']
  },
  '6-9': {
    title: 'Test a successful stock reply',
    lang: 'js',
    code: `const reply = { status: 200, body: { count: 6 } };
const success = reply.status === 200;
const numeric = typeof reply.body?.count === "number";
const valid = success && numeric;
console.log(valid ? "PASS" : "FAIL");`,
    lines: [
      'Simulate a reply with a success status and a stock count inside its body.',
      'Check whether the status matches the agreed success code.',
      'Check whether the body contains a number in its count field.',
      'Combine the two checks. Both must pass for this reply to meet the agreement.',
      'Print PASS for a valid reply or FAIL for any mismatch.'
    ],
    terms: [
      ['body: { count: 6 }', 'The inner braces place the count inside a separate object named body.'],
      ['?.', 'Read count if the body exists. A missing body gives undefined instead of stopping the program with an error.'],
      ['typeof', 'Check the kind of value. A number and text that looks like a number have different types.'],
      ['&&', 'Require a successful status and the expected field type together.'],
      ['? "PASS" : "FAIL"', 'The question mark introduces the choice for true. The colon introduces the choice for false.']
    ],
    output: 'PASS',
    why: 'Status 200 meets the first rule and the value 6 is a number, so the reply passes both checks.',
    change: ['count: 6', 'count: "6"', 'FAIL', 'Quotes turn 6 into text, so the field fails the type check even though the status is still 200.']
  }
});

// These small previews use fixed markup. Lesson code is never inserted or executed.
function webIllustration(sample, changed) {
  const examples = window.learnExamples;
  if (!sample) return '';
  const preview = (heading, body) =>
    `<div class="webPreview"><div class="webCaption">${heading}</div>${body}</div>`;

  if (sample === examples['5-0']) {
    return preview('Preview', `
      <b class="webHeading">${changed ? 'Restock today' : 'Parts needed'}</b>
      <ul><li>Chain <button type="button" disabled>Order chain</button></li></ul>`);
  }
  if (sample === examples['5-2']) {
    const minimum = changed ? 1000 : 900;
    return preview('Try it · Adjust the screen width', `
      <output>960 px · ${changed ? '1 column' : '3 columns'}</output>
      <input type="range" aria-label="Screen width in pixels" min="720" max="1200"
        step="10" value="960" oninput="resizeWebPreview(this, ${minimum})">
      <div class="webCards${changed ? ' stacked' : ''}">
        <span>Bell</span><span>Chain</span><span>Tire</span>
      </div>`);
  }
  if (sample === examples['5-3']) {
    const message = changed ? 'Ready for pickup' : 'Packed';
    return preview('Try it', `
      <div class="webControls">
        <button type="button" onclick="this.nextElementSibling.textContent = '${message}'">Pack order</button>
        <span role="status">Waiting</span>
      </div>`);
  }
  if (sample === examples['5-5']) {
    const label = changed ? '<span>Shelf number</span>' : '<label for="learnShelfPreview">Shelf number</label>';
    return preview('Try it · Select the label', `
      <div class="webControls">
        ${label}
        <input type="text" ${changed ? 'aria-label="Shelf number"' : 'id="learnShelfPreview"'}
          autocomplete="off" inputmode="numeric" required>
      </div>`);
  }
  if (sample === examples['5-7']) {
    return preview('Preview', `<ul><li>${changed ? 'Reflector' : 'Bell'}</li></ul>`);
  }
  if (sample === examples['5-8']) {
    const step = changed ? 5 : 1;
    return preview('Try it · Click to count', `
      <button type="button" aria-live="polite" aria-atomic="true"
        onclick="this.firstElementChild.textContent = Number(this.firstElementChild.textContent) + ${step}">Labels <span>2</span></button>`);
  }
  return '';
}

function resizeWebPreview(slider, minimum) {
  const wide = Number(slider.value) >= minimum;
  slider.nextElementSibling.classList.toggle('stacked', !wide);
  slider.previousElementSibling.textContent = slider.value + ' px · ' + (wide ? '3 columns' : '1 column');
}
