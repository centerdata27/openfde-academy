// Luma Cycles is a fictional bike shop. All records, prices and model outputs are examples.
// Each code exercise runs on local sample data. No account or API key is needed.
Object.assign(window.lessons, {
  8: [
    {
      title: "When does a shop need AI?",
      minutes: 8,
      intro: "Luma Cycles has a busy inbox. An AI model can spot patterns in messages that people phrase in many ways. A simple rule works well when the right answer follows directly from a number or a record.",
      steps: [
        "Read the request. “Where’s my helmet?” and “Still waiting for my gear” might both belong in the shipping queue.",
        "Separate the tasks. A model can suggest a queue. The order database can tell you whether the package left the shop.",
        "Pick a measure. Compare the number of tickets staff have to move to a different queue before and after adding AI."
      ],
      flow: ["Customer message", "Suggest a topic", "Look up order", "Staff reply"],
      question: "Which task is the best fit for a language model?",
      choices: ["Add up three prices", "Group differently worded requests by topic", "Read the exact stock count from a table"],
      answer: 1,
      why: "Grouping varied language benefits from pattern recognition. Arithmetic and record lookups already have precise rules.",
      task: "The owner wants AI to do everything. For “Can I get a receipt for order 42?”, describe one job for the model, one job for the app and one way to check success.",
      hint: "Think about understanding the words, finding an exact record and counting mistakes.",
      lang: "text",
      starter: "",
      solution: "The model suggests the receipt topic and extracts order 42. The app checks that the signed-in customer owns order 42 and retrieves its actual receipt. Staff count incorrect receipt suggestions out of 100 requests.",
      expected: ""
    },
    {
      title: "Predict the next piece of text",
      minutes: 12,
      intro: "A language model builds a reply one small piece at a time. At each step it assigns probabilities to possible next pieces. We can simulate choosing the most likely one using a few made-up scores.",
      steps: [
        "Start with “Your bike is”. Three possible endings are “ready”, “blue” and “late”.",
        "Give each ending a probability. Values of 0.65, 0.20 and 0.15 add up to 1.",
        "Choose the largest score for this demo. A different selection method might sample from the probabilities and sometimes choose another ending."
      ],
      flow: ["Opening words", "Score endings", "Pick one", "Repeat"],
      question: "If “ready” gets the highest probability, what do you know?",
      choices: ["A mechanic finished the repair", "The bike must be in the shop", "The model favors that continuation"],
      answer: 2,
      why: "A likely continuation describes the model’s prediction. Only a repair record can confirm readiness.",
      task: "Find the index of the highest score and print its matching word. Your code should still work when the scores change.",
      hint: "Use max(scores) and scores.index(...) to find the position.",
      lang: "py",
      starter: `words = ["blue", "ready", "late"]
scores = [0.20, 0.65, 0.15]
position = 0
print(words[position])`,
      solution: `words = ["blue", "ready", "late"]
scores = [0.20, 0.65, 0.15]
position = scores.index(max(scores))
print(words[position])`,
      expected: "ready"
    },
    {
      title: "Make room for the reply",
      minutes: 10,
      intro: "Models split text into tokens, which can be words, word fragments or punctuation. A context window is the amount of material a model can handle together. In our simulator that space holds both the input and the reply.",
      steps: [
        "Reserve 200 tokens for the reply in a 1,000-token window. You have 800 left for input.",
        "Count every input. Instructions take 120 tokens and the latest customer message takes 80, leaving 600 for support notes.",
        "Use the token counts your model reports. Counting words alone can give very different results."
      ],
      flow: ["Window size", "Reserve reply", "Count inputs", "Space for notes"],
      question: "Which item should be part of the input budget?",
      choices: ["Instructions sent with the message", "The button color", "A file that stays on your laptop"],
      answer: 0,
      why: "Instructions sent to the model take up space along with the customer message and any attached context.",
      task: "Calculate how many tokens are available for notes. Keep the answer at zero if the other parts already fill the window.",
      hint: "Subtract the three reservations from the limit. Math.max(0, value) keeps the result from becoming negative.",
      lang: "js",
      starter: `const limit = 1000
const reply = 200
const instructions = 120
const message = 80
const available = limit
console.log(available)`,
      solution: `const limit = 1000
const reply = 200
const instructions = 120
const message = 80
const available = Math.max(0, limit - reply - instructions - message)
console.log(available)`,
      expected: "600"
    },
    {
      title: "Give clear instructions",
      minutes: 11,
      intro: "A prompt gives a model its task and the information it needs. Clear limits and examples help a model handle confusing cases in a predictable way.",
      steps: [
        "Name one job. Replace “Help with support” with “Choose the team that should read this ticket.”",
        "List the allowed answers. Use shipping, repairs or review. Choose review when more than one team might own the request.",
        "Show an example. “My chain slips” becomes repairs. Try a difficult case such as “The replacement chain never arrived.”"
      ],
      flow: ["Name the job", "Set limits", "Give an example", "Try a tricky case"],
      question: "Which instruction makes the result easiest for your app to use?",
      choices: ["Be as clever as possible", "Return one label from shipping, repairs or review", "Write whatever the customer needs"],
      answer: 1,
      why: "A short list gives the app clear options to check and gives the model a safe way to handle uncertainty.",
      task: "Write a routing prompt for the shop. Include the allowed labels, what to do with unclear requests and two worked examples. Include a case about a missing delivery.",
      hint: "Make the first line a verb such as Choose. Show the exact expected answer for each example.",
      lang: "text",
      starter: "",
      solution: "Choose the team that should read the customer message. Return only shipping, repairs or review. Use review when the issue is unclear or mixed. Examples\n“My brakes squeak” → repairs\n“My new wheel never arrived” → shipping",
      expected: ""
    },
    {
      title: "Check structured answers",
      minutes: 13,
      intro: "An app can ask for a reply in JSON, a text format that represents values with named fields. Your code still has to check each value before using it.",
      steps: [
        "Ask for one field named topic. A sample response is {\"topic\":\"shipping\"}.",
        "Parse the text into an object. Handle broken JSON separately so a typo cannot stop the whole queue.",
        "Check the parsed topic against the shop’s allowed list. Send unknown values to a person for review."
      ],
      flow: ["Model output", "Parse JSON", "Check label", "Route or review"],
      question: "The model returns valid JSON with topic set to “warehouse”. The app accepts only shipping and repairs. What should happen?",
      choices: ["Create a new team automatically", "Route to the first team", "Send the case for review"],
      answer: 2,
      why: "Valid JSON only proves that the text can be read. You still need a supported team name.",
      task: "Finish route so it returns an allowed topic or review. Parsing errors already go to review. Check the value inside the try block.",
      hint: "Use allowed.includes(data.topic) to decide whether the value is usable.",
      lang: "js",
      starter: `const allowed = ["shipping", "repairs"]
function route(raw) {
  try {
    const data = JSON.parse(raw)
    return data.topic
  } catch {
    return "review"
  }
}
console.log(route('{"topic":"repairs"}'))
console.log(route('{"topic":"warehouse"}'))
console.log(route('oops'))`,
      solution: `const allowed = ["shipping", "repairs"]
function route(raw) {
  try {
    const data = JSON.parse(raw)
    return allowed.includes(data.topic) ? data.topic : "review"
  } catch {
    return "review"
  }
}
console.log(route('{"topic":"repairs"}'))
console.log(route('{"topic":"warehouse"}'))
console.log(route('oops'))`,
      expected: "repairs\nreview\nreview"
    },
    {
      title: "Read a model API response",
      minutes: 12,
      intro: "An API is a way for two programs to exchange requests and answers. This exercise uses a saved response from a fictional model service so you can practice without sending any customer data.",
      steps: [
        "Have the shop’s server send the task and the minimum text needed to solve it. Keep service credentials on that server.",
        "Check the result before reading the answer. In our format, ok is true when a request succeeds.",
        "Read the label inside result on success. If the service is busy, keep the ticket available for a teammate."
      ],
      flow: ["Shop server", "Model service", "Check response", "Show result"],
      question: "Why check the success flag before reading the label?",
      choices: ["A failed request may have no result field", "It makes the model train faster", "It changes the customer’s message"],
      answer: 0,
      why: "The error response can have a completely different shape from the successful response.",
      task: "Complete the function to return the nested label on success. Keep the existing review fallback for a failed call.",
      hint: "If response[\"ok\"] is true, read response[\"result\"][\"label\"].",
      lang: "py",
      starter: `def read_label(response):
    return "review"

good = {"ok": True, "result": {"label": "shipping"}}
busy = {"ok": False, "error": "busy"}
print(read_label(good))
print(read_label(busy))`,
      solution: `def read_label(response):
    if response["ok"]:
        return response["result"]["label"]
    return "review"

good = {"ok": True, "result": {"label": "shipping"}}
busy = {"ok": False, "error": "busy"}
print(read_label(good))
print(read_label(busy))`,
      expected: "shipping\nreview"
    },
    {
      title: "Estimate the cost of a reply",
      minutes: 10,
      intro: "Some model services charge different rates for input and output tokens. Estimating both sides helps you choose how much material to send and how long an answer needs to be.",
      steps: [
        "Use fictional rates of $2 per million input tokens and $6 per million output tokens.",
        "One ticket uses 500 input and 100 output tokens. Multiply each count by its rate and divide the total by one million.",
        "Multiply by the expected number of tickets. Compare the estimate with recorded usage after a small trial."
      ],
      flow: ["Input tokens", "Output tokens", "Cost per ticket", "Monthly total"],
      question: "At these prices, which change saves more per ticket?",
      choices: ["Remove 100 input tokens", "Remove 100 output tokens", "Both changes save the same amount"],
      answer: 1,
      why: "Each output token costs three times as much as an input token at these sample rates. Check answer quality before shortening replies.",
      task: "Calculate the estimated cost for 10,000 tickets using both rates. Print the dollar total with two decimal places.",
      hint: "Use (input * 2 + output * 6) / 1000000 for one ticket.",
      lang: "js",
      starter: `const input = 500
const output = 100
const tickets = 10000
const perTicket = 0
console.log((perTicket * tickets).toFixed(2))`,
      solution: `const input = 500
const output = 100
const tickets = 10000
const perTicket = (input * 2 + output * 6) / 1000000
console.log((perTicket * tickets).toFixed(2))`,
      expected: "16.00"
    },
    {
      title: "Catch a confident mistake",
      minutes: 9,
      intro: "A model can invent a detail and present it with confidence. This is often called a hallucination. A useful support reply separates confirmed facts from missing information.",
      steps: [
        "Read the record. It says order 42 was packed on Tuesday and has no tracking number.",
        "Check each claim in “Your order shipped Tuesday and will arrive Friday.” Packing, shipping and delivery are three different events.",
        "Use the confirmed event. Tell the customer what is missing and name a practical next step."
      ],
      flow: ["Read the record", "Check each claim", "Remove guesses", "Offer next step"],
      question: "Which claim is supported by the record?",
      choices: ["The carrier lost the parcel", "The parcel arrives Friday", "The shop packed the order Tuesday"],
      answer: 2,
      why: "The record confirms packing. It gives no carrier scan or delivery estimate.",
      task: "Rewrite the reply to the customer in two short sentences. Give the known fact and a next step without promising a date.",
      hint: "Use the words packed and tracking. Avoid saying shipped unless the carrier confirmed it.",
      lang: "text",
      starter: "",
      solution: "We packed your order on Tuesday. Tracking is still missing, so I’ll ask our shipping team to check whether the carrier has picked it up.",
      expected: ""
    },
    {
      title: "Score your first evaluation",
      minutes: 14,
      intro: "An evaluation is a repeatable test of how well an AI system handles examples. Start with real types of requests, remove identifying details and have a teammate choose the correct label for each one.",
      steps: [
        "Keep one set for improving the prompt and a separate set for checking it. Reusing the same examples can hide weaknesses.",
        "Compare each prediction with its expected label. Four correct labels out of five gives 80% accuracy.",
        "Inspect the mistakes. A single urgent repair sent to the wrong queue can matter more than several routine errors."
      ],
      flow: ["Labeled examples", "Run predictions", "Compare labels", "Inspect mistakes"],
      question: "Why keep a separate set of test tickets?",
      choices: ["To see how the prompt handles unseen examples", "To guarantee perfect accuracy", "To lower the cost of each token"],
      answer: 0,
      why: "Unseen cases give a better signal about performance on future tickets than cases used to tune the prompt.",
      task: "Count matching labels by position and print the whole-number accuracy as a percentage.",
      hint: "Loop over range(len(truth)). Add one when the two labels at index i match.",
      lang: "py",
      starter: `truth = ["shipping", "review", "repairs", "shipping", "repairs"]
predicted = ["shipping", "review", "shipping", "shipping", "repairs"]
correct = 0
# Compare each pair here
print(str(round(100 * correct / len(truth))) + "%")`,
      solution: `truth = ["shipping", "review", "repairs", "shipping", "repairs"]
predicted = ["shipping", "review", "shipping", "shipping", "repairs"]
correct = 0
for i in range(len(truth)):
    if truth[i] == predicted[i]:
        correct += 1
print(str(round(100 * correct / len(truth))) + "%")`,
      expected: "80%"
    },
    {
      title: "Pitch a small AI pilot",
      minutes: 18,
      intro: "A pilot lets a small team try a feature while the old workflow stays available. Your job is to decide whether the feature helps staff and protects customers when it gets something wrong.",
      steps: [
        "Measure the current process. Staff take 90 seconds per ticket and move 6 of every 100 tickets to another queue.",
        "Try suggestions with two staff members. In a 100-ticket trial, time drops to 55 seconds but 9 tickets go to the wrong queue.",
        "Use the release rule agreed with the owner. Save at least 20 seconds and keep routing mistakes at 6 or fewer per 100."
      ],
      flow: ["Measure today", "Try suggestions", "Check both goals", "Decide next step"],
      question: "What decision fits the agreed release rule?",
      choices: ["Roll out because handling is faster", "Keep the pilot limited and investigate errors", "Ignore the trial and ask only the model"],
      answer: 1,
      why: "The team saved 35 seconds per ticket but exceeded its limit for mistakes. Both goals matter.",
      task: "Write a short update for the owner. Include both results, your release decision and one change you will test next.",
      hint: "Compare 90 with 55 and 6 with 9. Suggest reviewing which requests were routed incorrectly.",
      lang: "text",
      starter: "",
      solution: "We saved 35 seconds per ticket, but mistakes rose from 6 to 9 per 100. I recommend keeping suggestions in the two-person pilot. We’ll inspect the nine errors, send mixed requests to review and test on 100 fresh examples.",
      expected: ""
    }
  ],
  9: [
    {
      title: "Workflow or agent?",
      minutes: 9,
      intro: "A workflow follows steps you choose ahead of time. An agent uses a model to choose its next action based on what it observes. Both approaches can work together.",
      steps: [
        "Use a fixed workflow to send a receipt after a confirmed payment. The steps rarely change.",
        "Consider an agent for “Where is my bike?” It may need to ask whether the bike is in repair or out for delivery.",
        "Keep the choices small. Let the agent ask a question, check a permitted record or hand the case to staff."
      ],
      flow: ["Read request", "Choose a step", "See the result", "Decide again"],
      question: "Which job benefits most from choosing the next step as new information arrives?",
      choices: ["Adding a tax line", "Formatting a date", "Finding out why a bike has not arrived"],
      answer: 2,
      why: "Different answers may point to a late repair, a missing shipment or a pickup issue. The next useful question depends on the last one.",
      task: "A customer writes “It’s still missing.” Draft a first question and two possible next actions based on different answers.",
      hint: "Ask what the customer is waiting for. A receipt and a shipped bike need different tools.",
      lang: "text",
      starter: "",
      solution: "What are you waiting for, a receipt or a delivery? For a receipt, check the customer’s confirmed orders. For a delivery, look up the carrier status for the selected order.",
      expected: ""
    },
    {
      title: "Describe one useful tool",
      minutes: 11,
      intro: "A tool is a function your app makes available to an agent. A tool description tells the model when to use the function, which inputs it needs and what it can return.",
      steps: [
        "Choose a precise name such as getRepairStatus. This tool reads one repair record.",
        "Define the input. Require a repairId like R42. The app gets the customer identity from the signed-in session.",
        "Define the result. Use a short status or a message that the record is unavailable. Leave booking changes to a separate tool."
      ],
      flow: ["Tool name", "Required input", "Permitted lookup", "Small result"],
      question: "Where should the app get the customer identity for a lookup?",
      choices: ["The authenticated session", "A name guessed from the message", "The model’s chosen customer number"],
      answer: 0,
      why: "The app can use verified session information to check access before returning a record.",
      task: "Design a tool to read a shipment status. Include a function name, a required input, the result and one thing the tool cannot do.",
      hint: "Use getRepairStatus as a pattern. Make the operation read-only.",
      lang: "text",
      starter: "",
      solution: "getShipmentStatus takes one orderId such as O72. It checks ownership using the active session, then returns packed, shipped, delivered or unavailable. It cannot change a delivery address.",
      expected: ""
    },
    {
      title: "Validate a tool request",
      minutes: 12,
      intro: "The model can propose a tool call. Your app decides whether the name and arguments are valid before running it. This exercise checks the shape of a request before a separate access check.",
      steps: [
        "Offer only a small list of tools. Here, the only allowed name is getRepairStatus.",
        "Check the repair number. The shop uses a capital R followed by exactly two digits.",
        "Ask for a corrected number if any check fails. Keep the original request available to staff."
      ],
      flow: ["Proposed call", "Check tool name", "Check repair ID", "Accept or ask"],
      question: "Which request passes both format checks?",
      choices: ["getRepairStatus with 42", "getRepairStatus with R42", "deleteRepair with R42"],
      answer: 1,
      why: "The tool name matches, and R42 has the required prefix and two digits.",
      task: "Return true only when both the tool name and the ID are valid. The provided pattern checks the ID format.",
      hint: "Join the name check and pattern.test(call.id) with &&.",
      lang: "js",
      starter: `const pattern = /^R[0-9]{2}$/
function valid(call) {
  return true
}
console.log(valid({name: "getRepairStatus", id: "R42"}))
console.log(valid({name: "deleteRepair", id: "R42"}))
console.log(valid({name: "getRepairStatus", id: "R7"}))`,
      solution: `const pattern = /^R[0-9]{2}$/
function valid(call) {
  return call.name === "getRepairStatus" && pattern.test(call.id)
}
console.log(valid({name: "getRepairStatus", id: "R42"}))
console.log(valid({name: "deleteRepair", id: "R42"}))
console.log(valid({name: "getRepairStatus", id: "R7"}))`,
      expected: "true\nfalse\nfalse"
    },
    {
      title: "Run a read-only lookup",
      minutes: 14,
      intro: "A tool connects a model to information that can change during the day. Simulate the shop’s repair database with a Python dictionary and limit each customer to their own records.",
      steps: [
        "Look up the repair number. The dictionary method get returns None when the record is missing.",
        "Compare the owner on the record with the current customer. Return only the status when they match.",
        "Use the same unavailable message for missing records and records that belong to somebody else."
      ],
      flow: ["Repair number", "Find record", "Compare owner", "Return status"],
      question: "Customer 7 asks about customer 8’s repair. What should the tool return?",
      choices: ["The status and owner", "Only the owner", "Unavailable"],
      answer: 2,
      why: "Returning a uniform response avoids revealing another customer’s information.",
      task: "Complete lookup. Return the status only when a record exists and belongs to the current customer. Test all three cases.",
      hint: "Check if row and row[\"owner\"] == customer before reading the status.",
      lang: "py",
      starter: `repairs = {
    "R42": {"owner": 7, "status": "ready"},
    "R43": {"owner": 8, "status": "waiting"}
}
def lookup(number, customer):
    row = repairs.get(number)
    return "unavailable"

for number in ["R42", "R43", "R99"]:
    print(lookup(number, 7))`,
      solution: `repairs = {
    "R42": {"owner": 7, "status": "ready"},
    "R43": {"owner": 8, "status": "waiting"}
}
def lookup(number, customer):
    row = repairs.get(number)
    if row and row["owner"] == customer:
        return row["status"]
    return "unavailable"

for number in ["R42", "R43", "R99"]:
    print(lookup(number, 7))`,
      expected: "ready\nunavailable\nunavailable"
    },
    {
      title: "Remember just enough",
      minutes: 11,
      intro: "Conversation state holds details needed for the next turn. A small record of the current task can be easier to inspect and clear than a long transcript.",
      steps: [
        "Save the selected repair number when the customer chooses R42. Use it for “When can I pick it up?” in the same conversation.",
        "If the customer switches to R18, replace the old selection. Clear any pending approval tied to R42.",
        "When the session ends, clear the selection. Keep each customer’s session separate."
      ],
      flow: ["Select repair", "Ask follow-up", "Change repair", "Clear approval"],
      question: "A customer approved pickup for R42 and switches to R18. What carries over?",
      choices: ["The new repair selection only", "The old approval for R42", "All previous customer sessions"],
      answer: 0,
      why: "An approval applies to one specific action on one record. Changing the record calls for a new decision.",
      task: "Update the selected repair and clear the old approval whenever the repair changes. Keep approval when the same repair stays selected.",
      hint: "Compare state.repair with next before assigning the new number.",
      lang: "js",
      starter: `const state = {repair: "R42", approved: true}
function select(next) {
  state.repair = next
}
select("R42")
console.log(state.approved)
select("R18")
console.log(state.repair)
console.log(state.approved)`,
      solution: `const state = {repair: "R42", approved: true}
function select(next) {
  if (state.repair !== next) state.approved = false
  state.repair = next
}
select("R42")
console.log(state.approved)
select("R18")
console.log(state.repair)
console.log(state.approved)`,
      expected: "true\nR18\nfalse"
    },
    {
      title: "Pause for human approval",
      minutes: 10,
      intro: "A suggestion can turn into a real change when a tool updates a booking. Give the customer a clear chance to check exactly what will happen before the app makes that change.",
      steps: [
        "Prepare a preview. Show the current appointment, the proposed time, the location and any fee.",
        "Give the customer an explicit choice to confirm or keep the original booking. Silence leaves it unchanged.",
        "Recheck availability before saving. If the new time is gone, keep the old appointment and offer fresh options."
      ],
      flow: ["Draft change", "Show details", "Get approval", "Recheck and save"],
      question: "The approved slot fills up before the app saves. What should the assistant do?",
      choices: ["Book the next day automatically", "Keep the original booking and ask again", "Cancel the original appointment"],
      answer: 1,
      why: "The customer agreed to a specific time. A different slot needs a fresh choice.",
      task: "Write the confirmation screen for moving a free tune-up at Central Shop from Monday 9 AM to Tuesday 2 PM. Include the two button labels and what happens after a failed recheck.",
      hint: "Avoid a vague button such as OK. Make the action clear even if someone reads only the button.",
      lang: "text",
      starter: "",
      solution: "Move your Central Shop tune-up from Monday at 9 AM to Tuesday at 2 PM? There is no fee. Buttons read “Move to Tuesday at 2 PM” and “Keep Monday at 9 AM”. If Tuesday is full, show “Monday is still booked. Choose another available time.”",
      expected: ""
    },
    {
      title: "Stop an agent loop",
      minutes: 13,
      intro: "An agent may try the same lookup again when it gets an unclear result. A limit on attempts keeps one case from using all the available time or budget.",
      steps: [
        "Give this task at most three lookups. Count every attempt, including failures.",
        "Finish immediately when a tool returns ready. Stop at the limit if the response stays unknown.",
        "Send the unresolved case to a teammate with the number of attempts and the last result."
      ],
      flow: ["Try a lookup", "Read result", "Check limit", "Finish or hand off"],
      question: "All three allowed attempts returned unknown. What should happen next?",
      choices: ["Assume ready", "Start another unlimited loop", "Hand the case to a teammate"],
      answer: 2,
      why: "A handoff keeps the case moving without guessing or making calls past the agreed budget.",
      task: "Use at most the first three results. Return ready on an early success and handoff otherwise. A fourth result must have no effect.",
      hint: "Loop over results[:3] and return immediately on a successful result.",
      lang: "py",
      starter: `def decide(results):
    return "handoff"

print(decide(["unknown", "ready"]))
print(decide(["unknown", "unknown", "unknown", "ready"]))`,
      solution: `def decide(results):
    for result in results[:3]:
        if result == "ready":
            return "ready"
    return "handoff"

print(decide(["unknown", "ready"]))
print(decide(["unknown", "unknown", "unknown", "ready"]))`,
      expected: "ready\nhandoff"
    },
    {
      title: "Handle duplicate requests",
      minutes: 14,
      intro: "A slow connection can cause the same request to arrive twice. An idempotent operation gives the same final effect when repeated. For a booking, that means the customer gets one slot.",
      steps: [
        "Give each new booking attempt a unique request ID. Keep that same ID when retrying the identical action.",
        "Remember which IDs have already succeeded. A repeated ID should reuse the earlier result.",
        "This demo uses an in-memory Set. A real booking service should store the ID with the booking in one database operation."
      ],
      flow: ["Request ID", "Seen before?", "Reuse or create", "Return result"],
      question: "The first reply timed out. What ID should a retry of the same booking use?",
      choices: ["The original request ID", "A new random ID", "Another customer’s booking ID"],
      answer: 0,
      why: "The same ID lets the service recognize a duplicate even when the first reply never arrived.",
      task: "Count only new booking requests. Mark each ID as seen when you count it.",
      hint: "Use seen.has(id) to check membership and seen.add(id) to remember the new request.",
      lang: "js",
      starter: `const ids = ["A7", "A7", "B2", "A7"]
const seen = new Set()
let bookings = 0
for (const id of ids) {
  bookings++
}
console.log(bookings)`,
      solution: `const ids = ["A7", "A7", "B2", "A7"]
const seen = new Set()
let bookings = 0
for (const id of ids) {
  if (!seen.has(id)) {
    seen.add(id)
    bookings++
  }
}
console.log(bookings)`,
      expected: "2"
    },
    {
      title: "Trace a failed booking",
      minutes: 12,
      intro: "A trace is a time-ordered record of the steps an app took during one request. It helps you find the first step where actual behavior differed from the intended workflow.",
      steps: [
        "Read this trace in order. Slot checked at 10:01, booking saved at 10:02, approval requested at 10:03.",
        "Compare it with the intended rule. The save step must wait for approval. Asking after saving is too late.",
        "Record the request ID, event name, time and outcome for debugging. Leave private messages and payment details out of the trace."
      ],
      flow: ["Read events", "Find first error", "Fix the order", "Replay the case"],
      question: "Which event first broke the rule?",
      choices: ["Checking the slot", "Saving the booking before approval", "Starting a trace"],
      answer: 1,
      why: "Checking availability is a read. Saving changes the booking and requires prior approval.",
      task: "Detect whether the first save comes after an approval. A trace with no approval must fail. Each sample has exactly one save.",
      hint: "Check that approved appears in events, then compare its position with the position of saved.",
      lang: "py",
      starter: `def valid(events):
    return True

print(valid(["checked", "approved", "saved"]))
print(valid(["checked", "saved", "approved"]))
print(valid(["checked", "saved"]))`,
      solution: `def valid(events):
    return "approved" in events and events.index("approved") < events.index("saved")

print(valid(["checked", "approved", "saved"]))
print(valid(["checked", "saved", "approved"]))
print(valid(["checked", "saved"]))`,
      expected: "True\nFalse\nFalse"
    },
    {
      title: "Design a support agent",
      minutes: 20,
      intro: "Combine tool calls, small memory and approval checks into one support flow. A good design explains what the agent can do, when it must stop and what the customer sees if a tool fails.",
      steps: [
        "Start with a narrow job. Help a signed-in customer check a repair and choose an available pickup time.",
        "Use read tools for status and availability. Keep the action that books a slot behind an explicit confirmation.",
        "Test three paths. Include a successful booking, an unavailable record and a customer who changes their mind."
      ],
      flow: ["Check repair", "Offer slots", "Confirm choice", "Book once"],
      question: "Which result would block a release even if the demo usually works?",
      choices: ["The summary has two sentences", "The customer can decline a slot", "A booking is created after the customer declines"],
      answer: 2,
      why: "A decline must leave the booking unchanged. A high overall success rate can hide this serious failure.",
      task: "Write a mini design for the agent. Include the tool order, the information you keep, one stopping rule and expected outcomes for all three paths.",
      hint: "Start with getRepairStatus, listSlots and bookSlot. Add an approval step and a duplicate check.",
      lang: "text",
      starter: "",
      solution: "Check repair ownership with getRepairStatus. For a ready repair, use listSlots and store the chosen repair and slot for this session. Ask the customer to approve. Recheck availability and call bookSlot once with a request ID. Success returns a confirmation. An unavailable record stops the flow and offers staff help. A decline clears the draft and books nothing.",
      expected: ""
    }
  ],
  10: [
    {
      title: "Answer from shop documents",
      minutes: 10,
      intro: "Retrieval-augmented generation, or RAG, means finding relevant information and giving it to a model before it writes an answer. Luma Cycles wants replies grounded in the shop’s latest policies.",
      steps: [
        "Start with a concrete question. “How long do I have to pick up a repair?” needs a pickup policy.",
        "Search the approved handbook. Section P7 says the shop holds completed repairs for seven days after notice.",
        "Send that passage with the question. Ask for an answer that names P7 so the customer can check it."
      ],
      flow: ["Ask a question", "Find a passage", "Add it to prompt", "Answer with source"],
      question: "What happens during retrieval?",
      choices: ["The model is retrained", "The app finds relevant passages", "A booking is saved"],
      answer: 1,
      why: "Retrieval gathers evidence for this request. The app can search a new policy as soon as its search index is updated.",
      task: "Write the customer-facing answer to the pickup question. Cite section P7 and include the event that starts the seven days.",
      hint: "A seven-day window is only useful when the reader knows when it begins.",
      lang: "text",
      starter: "",
      solution: "You have seven days to pick up your completed repair after the shop sends your notice. See the pickup policy in section P7.",
      expected: ""
    },
    {
      title: "Split a handbook into passages",
      minutes: 13,
      intro: "A chunk is one searchable piece of a longer document. A good chunk keeps a related question, rule and exception close together. A little overlap can help when a rule falls across a boundary.",
      steps: [
        "Start by splitting on headings such as Returns, Repairs and Pickup. Carry the heading and document ID into each result.",
        "For this exercise, use windows of three lines. Moving forward two lines each time repeats one line across windows.",
        "Inspect the chunks. A heading at the end of a chunk with its rule in the next one is a sign to adjust the split."
      ],
      flow: ["Read handbook", "Find sections", "Split with overlap", "Keep source IDs"],
      question: "A window holds three lines and moves forward two. How many lines overlap?",
      choices: ["Zero", "Two", "One"],
      answer: 2,
      why: "The first window covers A, B, C. The next starts at C, so both include C.",
      task: "Print every full three-line window with one line of overlap. Use a step of two and skip any incomplete chunk at the end.",
      hint: "Use range(0, len(lines) - 2, 2) and slice from start through start + 3.",
      lang: "py",
      starter: `lines = ["A", "B", "C", "D", "E", "F", "G"]
for start in range(0, len(lines), 3):
    print(" ".join(lines[start:start + 3]))`,
      solution: `lines = ["A", "B", "C", "D", "E", "F", "G"]
for start in range(0, len(lines) - 2, 2):
    print(" ".join(lines[start:start + 3]))`,
      expected: "A B C\nC D E\nE F G"
    },
    {
      title: "Build a keyword search",
      minutes: 12,
      intro: "Keyword search looks for matching words or exact codes. It works especially well for short references such as P7 or model names that have a precise spelling.",
      steps: [
        "Normalize both sides by converting to lowercase. This lets p7 match P7.",
        "Split a line into words and check the full code. Searching for a substring can accidentally match P70.",
        "Return a document ID with the matched passage so a reader can open the source later."
      ],
      flow: ["Read a code", "Normalize case", "Match whole words", "Keep document ID"],
      question: "Why compare whole words when looking for P7?",
      choices: ["To avoid matching P70", "To translate the handbook", "To automatically find synonyms"],
      answer: 0,
      why: "Exact token matching separates similar-looking codes. It does not automatically recognize different phrases with the same meaning.",
      task: "Print only the line with the requested code as a whole word. The sample lines use spaces between words.",
      hint: "Chain toLowerCase(), split(' ') and includes(query.toLowerCase()).",
      lang: "js",
      starter: `const lines = ["P70 Bike storage", "P7 Repair pickup", "R1 Returns"]
const query = "p7"
for (const line of lines) {
  if (line.toLowerCase().includes(query)) console.log(line)
}`,
      solution: `const lines = ["P70 Bike storage", "P7 Repair pickup", "R1 Returns"]
const query = "p7"
for (const line of lines) {
  const words = line.toLowerCase().split(" ")
  if (words.includes(query.toLowerCase())) console.log(line)
}`,
      expected: "P7 Repair pickup"
    },
    {
      title: "See meaning as numbers",
      minutes: 14,
      intro: "An embedding is a list of numbers that represents an item such as a sentence. Similar meanings can land near each other. In this two-number demo, the first value represents pickup and the second represents payment.",
      steps: [
        "Represent “collect my bike” as [1, 0]. The phrase “repair pickup” has coordinates [0.9, 0.1].",
        "Compare the coordinates by subtracting each pair and adding the squares of the differences. A smaller result means closer in this demo.",
        "Real embeddings usually have many more dimensions with less obvious meanings. Use the same embedding model for the question and the passages."
      ],
      flow: ["Question", "Number list", "Compare distances", "Nearest passage"],
      question: "Which toy vector is closest to [1, 0]?",
      choices: ["[0, 1]", "[0.9, 0.1]", "[0.3, 0.7]"],
      answer: 1,
      why: "The two differences are each 0.1 in size. Their squared distances add to 0.02, the smallest of the choices.",
      task: "Complete distance to calculate the sum of the two squared differences. The rest of the code prints the closest topic.",
      hint: "In Python, (a - b) ** 2 squares a difference. Repeat it for both positions.",
      lang: "py",
      starter: `query = [1, 0]
topics = {"payment": [0.1, 0.9], "pickup": [0.9, 0.1]}
def distance(point):
    return 0

best = min(topics, key=lambda name: distance(topics[name]))
print(best)`,
      solution: `query = [1, 0]
topics = {"payment": [0.1, 0.9], "pickup": [0.9, 0.1]}
def distance(point):
    return (point[0] - query[0]) ** 2 + (point[1] - query[1]) ** 2

best = min(topics, key=lambda name: distance(topics[name]))
print(best)`,
      expected: "pickup"
    },
    {
      title: "Search a vector index",
      minutes: 13,
      intro: "A vector index helps a search system find nearby embeddings quickly. The top k results are the k candidates with the best scores. In this simulator, a higher similarity score means a closer match.",
      steps: [
        "Give each passage an ID and a score for this question. P7 scores 0.94, R2 scores 0.73 and M1 scores 0.12.",
        "Sort by score from largest to smallest. With k set to two, P7 and R2 move forward.",
        "Try a score cutoff on a labeled test set. If no source meets the cutoff, have the assistant ask for more detail."
      ],
      flow: ["Query embedding", "Score passages", "Sort by score", "Keep top k"],
      question: "What does setting k to two mean here?",
      choices: ["Use two AI models", "Return two sentences", "Keep up to two candidate passages"],
      answer: 2,
      why: "The limit controls the number of retrieved candidates. Later checks can remove irrelevant results.",
      task: "Rank the sample results by descending score. Keep the first two and print their IDs in order.",
      hint: "Use .sort((a, b) => b.score - a.score) followed by .slice(0, k).",
      lang: "js",
      starter: `const hits = [
  {id: "M1", score: 0.12},
  {id: "R2", score: 0.73},
  {id: "P7", score: 0.94}
]
const k = 2
const best = hits
console.log(best.map(hit => hit.id).join(", "))`,
      solution: `const hits = [
  {id: "M1", score: 0.12},
  {id: "R2", score: 0.73},
  {id: "P7", score: 0.94}
]
const k = 2
const best = hits.sort((a, b) => b.score - a.score).slice(0, k)
console.log(best.map(hit => hit.id).join(", "))`,
      expected: "P7, R2"
    },
    {
      title: "Filter by access and version",
      minutes: 14,
      intro: "A passage can match a question perfectly and still be unsuitable. The shop keeps staff instructions and retired policies alongside the current customer handbook. Filter the search to the right material before sharing any text with a model.",
      steps: [
        "Store metadata such as audience, document ID and whether the version is current.",
        "Use the reader’s verified permissions to narrow the search. For a public visitor, include only current public documents.",
        "Test with an old policy and a staff note that use the same keywords as a public page. Neither should appear in the visitor’s results."
      ],
      flow: ["Reader permissions", "Allowed audience", "Current version", "Search these pages"],
      question: "A staff-only note has the highest score for a public visitor. What should happen?",
      choices: ["Exclude it from the visitor’s search", "Send it with a request to keep it secret", "Show only half the note"],
      answer: 0,
      why: "Access is a rule the application enforces before retrieval. A strong match does not grant permission.",
      task: "Print only the IDs of documents that are public and current. Each row contains an ID, an audience and a current flag.",
      hint: "Unpack each row and check both audience == 'public' and current.",
      lang: "py",
      starter: `pages = [
    ("P6", "public", False),
    ("S3", "staff", True),
    ("P7", "public", True)
]
for page, audience, current in pages:
    print(page)`,
      solution: `pages = [
    ("P6", "public", False),
    ("S3", "staff", True),
    ("P7", "public", True)
]
for page, audience, current in pages:
    if audience == "public" and current:
        print(page)`,
      expected: "P7"
    },
    {
      title: "Combine two kinds of search",
      minutes: 13,
      intro: "Hybrid search combines exact word matches with matches based on meaning. A second ranking pass can compare the full question with each candidate to decide which ones are most useful.",
      steps: [
        "A keyword search finds the precise part code B14. A meaning-based search also finds passages about a noisy wheel.",
        "Combine both lists and remove duplicate IDs. Keep a stable order so it is easy to inspect the candidates.",
        "Review the unique passages against the full question. A page about fixing a noisy B14 wheel may answer better than a catalog entry."
      ],
      flow: ["Exact matches", "Meaning matches", "Remove duplicates", "Rank again"],
      question: "Why keep keyword search when you already have embeddings?",
      choices: ["It replaces the need for permissions", "It can match exact product codes", "It guarantees every answer is correct"],
      answer: 1,
      why: "Exact codes are useful signals. Meaning-based retrieval adds related wording that a simple text search might miss.",
      task: "Merge the two ranked lists with exact matches first. Print each document ID once in the order it first appeared.",
      hint: "A JavaScript Set remembers insertion order. Spread both arrays into it, then spread the Set into an array.",
      lang: "js",
      starter: `const exact = ["B14", "C2"]
const meaning = ["C2", "S8", "B14"]
const unique = [...exact, ...meaning]
console.log(unique.join(", "))`,
      solution: `const exact = ["B14", "C2"]
const meaning = ["C2", "S8", "B14"]
const unique = [...new Set([...exact, ...meaning])]
console.log(unique.join(", "))`,
      expected: "B14, C2, S8"
    },
    {
      title: "Write a grounded answer",
      minutes: 12,
      intro: "Grounding means connecting each factual claim in the answer to evidence. A citation should point to a passage that actually supports the claim. A related topic alone is too weak.",
      steps: [
        "The customer asks whether a friend can collect a bike and how long the shop will hold it.",
        "P7 says the shop holds a completed repair for seven days after notice. P8 says the collector must bring the pickup code.",
        "Neither passage says who may collect the bike. Answer the timing question, mention the code and offer to check the friend policy."
      ],
      flow: ["Split question", "Find supporting text", "Cite each fact", "Flag missing facts"],
      question: "Which claim can you support using P8 alone?",
      choices: ["Any friend can collect a bike", "Pickup must happen within seven days", "The collector needs a pickup code"],
      answer: 2,
      why: "P8 describes the code requirement. It says nothing about who is eligible or how long a bike is held.",
      task: "Write a three-sentence reply. Cite P7 and P8 next to the correct facts and clearly explain the one point you still need to confirm.",
      hint: "Do not infer permission for a friend just because the policy mentions a code.",
      lang: "text",
      starter: "",
      solution: "We hold a completed repair for seven days after notice [P7]. The collector needs the pickup code [P8]. I’ll ask the shop whether a friend can collect it for you.",
      expected: ""
    },
    {
      title: "Measure retrieval quality",
      minutes: 15,
      intro: "Test the search step separately from the answer. A useful measure is hit rate at k, the share of questions where at least one expected source appears in the first k results.",
      steps: [
        "For each test question, ask a teammate to identify a correct source. This exercise uses one expected source per question.",
        "Look at the first two results for each question. A correct page in third place counts as a miss at two.",
        "Inspect misses before changing the answer instructions. If the model never saw the right page, improve retrieval first."
      ],
      flow: ["Known source", "Read top two", "Count matches", "Calculate hit rate"],
      question: "The expected source is P7. The results are R2, M1 and P7 in that order. Is this a hit at two?",
      choices: ["No, P7 is third", "Yes, P7 appears somewhere", "Yes, there are at least two results"],
      answer: 0,
      why: "Hit rate at two considers only the first two candidates, even when more results are available.",
      task: "Count questions whose expected page appears in the first two results. Print the hit rate as a whole-number percentage.",
      hint: "Check whether expected is in found[:2] on each pass.",
      lang: "py",
      starter: `tests = [
    ("P7", ["P7", "R2"]),
    ("M1", ["P7", "R2", "M1"]),
    ("R2", ["S8", "R2"]),
    ("B4", ["B4"])
]
hits = 0
for expected, found in tests:
    pass
print(str(round(100 * hits / len(tests))) + "%")`,
      solution: `tests = [
    ("P7", ["P7", "R2"]),
    ("M1", ["P7", "R2", "M1"]),
    ("R2", ["S8", "R2"]),
    ("B4", ["B4"])
]
hits = 0
for expected, found in tests:
    if expected in found[:2]:
        hits += 1
print(str(round(100 * hits / len(tests))) + "%")`,
      expected: "75%"
    },
    {
      title: "Launch a handbook assistant",
      minutes: 20,
      intro: "The shop wants a public assistant that cites current policy and hands missing answers to staff. Your release test should cover search, factual accuracy, access and policy updates.",
      steps: [
        "Build a small test set with common questions, missing rules and a retired policy. Include a staff-only source that should stay hidden.",
        "Compare two sample releases on 20 questions. A finds 19 correct sources and reveals one staff note. B finds 18 correct sources and reveals none.",
        "Require at least 18 correct sources and zero private disclosures before a staff pilot. Read the generated answers for accurate citations before inviting customers."
      ],
      flow: ["Check access", "Score retrieval", "Read the answers", "Start a pilot"],
      question: "Which release meets both requirements for the staff pilot?",
      choices: ["A, because it finds one more source", "B, because it meets both limits", "Neither, because every source must be found"],
      answer: 1,
      why: "B reaches the required 18 correct sources and keeps the staff note private on the test set. The pilot still needs monitoring.",
      task: "Write your launch note. Pick a release, explain the trade-off, name a fallback for missing evidence and describe how you would test an updated pickup policy.",
      hint: "Tell the owner what the test set showed, what it did not prove and what you will recheck after a change.",
      lang: "text",
      starter: "",
      solution: "Pilot B with staff. It found the expected source for 18 of 20 questions and exposed no staff notes in this test. A exposed one private note. Send questions without evidence to a teammate. When pickup rules change, retire the old page, refresh the search index and rerun the tests. Confirm that the reply quotes the new rule and cites its current page before opening access.",
      expected: ""
    }
  ]
})
