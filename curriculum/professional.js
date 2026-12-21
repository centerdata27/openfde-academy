// These lessons use small, deterministic examples. The cloud and customer cases are simulations.
Object.assign(window.lessons, {
  11: [
    {
      title: "Find your way around a server",
      minutes: 9,
      intro: "A terminal lets you talk to a computer by typing commands. A Linux server often has no desktop, so the current folder is your starting point for finding an app and its logs.",
      steps: [
        "Run pwd to print your current location. If you see /srv/shop, a path like logs/app.log means /srv/shop/logs/app.log.",
        "Run ls -a to list the files, including hidden ones. Use cd logs to enter the logs folder, then cd .. to go back up one level.",
        "Run tail -n 5 logs/app.log to see the last five lines. Read the timestamp and event name before deciding what happened."
      ],
      flow: ["Locate folder", "List files", "Inspect log"],
      question: "You are in /srv/shop/logs. Which command takes you to /srv/shop?",
      choices: ["pwd", "cd ..", "ls -a"],
      answer: 1,
      why: "Two dots name the parent folder. The other commands only display information.",
      task: "Write a sequence of shell commands to show your current folder, enter /srv/shop, list its files including hidden ones and read the last three lines of logs/app.log.",
      hint: "Use the full path after cd. Adjust the number after tail -n.",
      lang: "text",
      starter: "",
      solution: "pwd\ncd /srv/shop\nls -a\ntail -n 3 logs/app.log",
      expected: ""
    },
    {
      title: "Choose a home in the cloud",
      minutes: 10,
      intro: "A cloud provider rents computing power and storage. Start by asking which parts of an app can be replaced and which information must survive a restart.",
      steps: [
        "Static files such as logos and style sheets can go into object storage. On AWS, Amazon S3 is an example of this kind of storage.",
        "Code that calculates a live delivery quote needs a service that runs code. A small virtual machine such as an EC2 instance is one option.",
        "Put orders in a durable database so replacing the app server keeps the orders intact. A managed PostgreSQL database is one example."
      ],
      flow: ["Browser", "Quote service", "Order database"],
      question: "Which item needs to survive replacing the app server?",
      choices: ["A temporary sort buffer", "A list of test colors in memory", "Yesterday's paid orders"],
      answer: 2,
      why: "The order history is business data. A new server can rebuild temporary values, but it needs access to that history.",
      task: "A bakery needs a home for menu photos, code that calculates pickup times and confirmed reservations. Choose a service type for each and explain one failure your design handles.",
      hint: "Think about what would happen if the machine calculating pickup times went offline.",
      lang: "text",
      starter: "",
      solution: "Use object storage for menu photos, a small app service for pickup times and a managed relational database for reservations. If the app machine fails, its replacement can reconnect to the database and recover the bookings. Pickup estimates may be unavailable during the restart.",
      expected: ""
    },
    {
      title: "Package an app with Docker",
      minutes: 14,
      intro: "A Docker image bundles an app with the software it needs. A container is a running copy of that image. One image can give teammates the same starting point.",
      steps: [
        "For a small Node app with no packages, start a Dockerfile with FROM node:22-alpine and WORKDIR /app on separate lines. These choose a runtime and working folder.",
        "Use COPY server.js . to add the file. Set CMD [\"node\", \"server.js\"] as the command to run when a container starts.",
        "With Docker installed, use docker build -t shop:1 . in that folder. If your app listens on 0.0.0.0:3000, docker run --rm -p 127.0.0.1:8080:3000 shop:1 makes it available on localhost:8080."
      ],
      flow: ["Dockerfile", "Build image", "Run container", "Visit app"],
      question: "An app listens on port 3000 inside a container. Which mapping lets you visit it on port 8080 on your own computer?",
      choices: ["127.0.0.1:8080:3000", "127.0.0.1:3000:8080", "127.0.0.1:8080:8080"],
      answer: 0,
      why: "After the address, the first number is the host port and the second is the container port.",
      task: "Draft a four-line Dockerfile for a dependency-free Node app named quotes.js. Use /service as its working folder. Add the build command as a separate line below the file.",
      hint: "Choose the runtime, set the folder, copy the file, then specify how the container starts.",
      lang: "text",
      starter: "",
      solution: "FROM node:22-alpine\nWORKDIR /service\nCOPY quotes.js .\nCMD [\"node\", \"quotes.js\"]\n\nBuild from the folder containing both files with docker build -t quotes:1 .",
      expected: ""
    },
    {
      title: "Change settings without rebuilding",
      minutes: 10,
      intro: "The same release may run in a test environment and a live one. Environment variables supply different settings at launch. In this exercise a JavaScript object stands in for those settings.",
      steps: [
        "An environment value like '5000' arrives as text. Convert it with Number before using it in arithmetic.",
        "Use a default for a missing optional value. For example, Number(env.LIMIT ?? '25') gives 25 when LIMIT is absent.",
        "Check that a port is an integer in the range 1 through 65535. An invalid setting should produce a clear message before serving requests."
      ],
      flow: ["Read setting", "Convert value", "Validate", "Start service"],
      question: "What does the JavaScript expression '5000' + 1 produce?",
      choices: ["5001", "'50001'", "An error"],
      answer: 1,
      why: "The first value is a string, so JavaScript joins the text. Converting it to a number first gives numeric addition.",
      task: "Complete readPort. Default a missing PORT to 3000. Return the number for a valid port and the string invalid otherwise. Keep all three calls.",
      hint: "Use Number(env.PORT ?? '3000') and check Number.isInteger(port) before testing the range.",
      lang: "js",
      starter: "function readPort(env) {\n  // Convert and validate the setting.\n}\nconsole.log(readPort({PORT: '5050'}));\nconsole.log(readPort({}));\nconsole.log(readPort({PORT: '70000'}));",
      solution: "function readPort(env) {\n  const port = Number(env.PORT ?? '3000');\n  if (Number.isInteger(port) && port >= 1 && port <= 65535) return port;\n  return 'invalid';\n}\nconsole.log(readPort({PORT: '5050'}));\nconsole.log(readPort({}));\nconsole.log(readPort({PORT: '70000'}));",
      expected: "5050\n3000\ninvalid"
    },
    {
      title: "Catch mistakes before release",
      minutes: 12,
      intro: "Continuous integration, or CI, means running checks whenever code changes. A release can wait for the tests to pass, which keeps a broken version away from users.",
      steps: [
        "Pick a rule a customer depends on. For example, the shop offers free shipping for baskets of at least $50.",
        "Put a test right on the boundary. An order of $50 catches a mistaken greater-than sign that a $70 example would miss.",
        "Run the checks for each proposed change. A CI service can treat a failing check as a reason to stop a merge or deployment."
      ],
      flow: ["Code change", "Run checks", "Report result", "Approve release"],
      question: "The code uses total > 50 when the rule says at least $50. Which basket exposes the bug?",
      choices: ["$49", "$70", "$50"],
      answer: 2,
      why: "Only the exact threshold distinguishes greater than from greater than or equal to.",
      task: "Fix the shipping rule. Add the missing $50 test to the cases list with the correct expected result. Print the total number of checks that pass.",
      hint: "Each pair holds a basket amount and a Boolean. Use >= to include the threshold.",
      lang: "py",
      starter: "def free_shipping(total):\n    return total > 50\n\ncases = [(49, False), (70, True)]\npassed = 0\nfor amount, expected in cases:\n    if free_shipping(amount) == expected:\n        passed += 1\nprint(passed)",
      solution: "def free_shipping(total):\n    return total >= 50\n\ncases = [(49, False), (50, True), (70, True)]\npassed = 0\nfor amount, expected in cases:\n    if free_shipping(amount) == expected:\n        passed += 1\nprint(passed)",
      expected: "3"
    },
    {
      title: "Move a build through staging",
      minutes: 10,
      intro: "Staging is a practice environment for a release. Continuous delivery, or CD, keeps tested builds ready to ship. A person can still decide when to send one to customers.",
      steps: [
        "Build a version once and give it a fixed identity, such as a build ID tied to a specific image. Record the ID so you can find that same artifact later.",
        "Deploy to staging with test records. A smoke test is a quick check of an essential action, such as placing a sample order and seeing it in the queue.",
        "After approval, promote the tested artifact with the live settings. Keep the last good build available in case the new one fails."
      ],
      flow: ["Build once", "Stage", "Smoke test", "Promote"],
      question: "Build B17 passed its smoke test. Which action gives you the strongest link to the tested code?",
      choices: ["Promote the exact B17 artifact", "Rebuild from the latest edits", "Copy a developer's whole folder"],
      answer: 0,
      why: "Rebuilding may pick up different files or dependencies. Promoting the tested artifact keeps its contents fixed.",
      task: "Implement a simulated release gate. Print the build ID only for builds with passing tests, a passing smoke check and approval.",
      hint: "Use a for...of loop with && to require all three conditions.",
      lang: "js",
      starter: "const builds = [\n  {id:'B15', tests:true, smoke:false, approved:true},\n  {id:'B16', tests:true, smoke:true, approved:false},\n  {id:'B17', tests:true, smoke:true, approved:true}\n];\n// Print eligible IDs.",
      solution: "const builds = [\n  {id:'B15', tests:true, smoke:false, approved:true},\n  {id:'B16', tests:true, smoke:true, approved:false},\n  {id:'B17', tests:true, smoke:true, approved:true}\n];\nfor (const build of builds) {\n  if (build.tests && build.smoke && build.approved) console.log(build.id);\n}",
      expected: "B17"
    },
    {
      title: "Trace a request through logs",
      minutes: 12,
      intro: "A log records an event. One request may pass through several services, each writing its own events. A shared request ID helps you follow one journey through the noise.",
      steps: [
        "Record fields you can filter, such as time, request ID, service and event. A line like 10:02 R7 stock timeout tells you where to look.",
        "Filter to one request first. Two events that happen close together can belong to different shoppers.",
        "Find the earliest sign of failure. A checkout error can follow a stock timeout. That tells you where to investigate, though it does not prove the cause."
      ],
      flow: ["Request ID", "Filter events", "Find first failure"],
      question: "Two shoppers place an order in the same second. What best separates their log entries?",
      choices: ["The minute of the hour", "A unique request ID", "The name of the checkout service"],
      answer: 1,
      why: "The same service can handle many requests at once. A unique ID stays with a single request as it travels.",
      task: "The events are already in time order. Print the service and event for request R7 only, with a space between the values.",
      hint: "Unpack each item into request, service and event. Python print(service, event) inserts a space.",
      lang: "py",
      starter: "logs = [('R7','api','start'), ('R8','stock','ok'),\n        ('R7','stock','timeout'), ('R7','api','failed')]\n# Follow R7.",
      solution: "logs = [('R7','api','start'), ('R8','stock','ok'),\n        ('R7','stock','timeout'), ('R7','api','failed')]\nfor request, service, event in logs:\n    if request == 'R7':\n        print(service, event)",
      expected: "api start\nstock timeout\napi failed"
    },
    {
      title: "Monitor what users experience",
      minutes: 11,
      intro: "Metrics summarize events over a period of time. A busy server can look healthy while shoppers wait too long. Track the time a shopper actually waits and the share of requests that fail.",
      steps: [
        "Divide failed requests by total requests in the same time window. For example, 3 failures in 150 requests is a 2% error rate.",
        "Sort response times to see the slow end. With 100 measurements, the nearest-rank 95th percentile is the 95th value in this sorted list.",
        "Use a rule that names a threshold and a time window. If traffic falls to zero, flag a lack of data so nobody mistakes it for perfect service."
      ],
      flow: ["Count requests", "Calculate rate", "Apply threshold"],
      question: "A service handled 200 requests in five minutes and 6 failed. What is its error rate?",
      choices: ["6%", "0.3%", "3%"],
      answer: 2,
      why: "Six divided by 200 is 0.03. Multiplying by 100 gives 3%.",
      task: "For each five-minute window, print ALERT if more than 2% of requests failed, OK otherwise, and NO DATA for zero requests.",
      hint: "Check for zero first. The word more means an exact 2% stays OK.",
      lang: "js",
      starter: "const windows = [[100, 2], [200, 6], [0, 0]];\nfor (const [total, failed] of windows) {\n  // Decide what to print.\n}",
      solution: "const windows = [[100, 2], [200, 6], [0, 0]];\nfor (const [total, failed] of windows) {\n  if (total === 0) console.log('NO DATA');\n  else if (failed / total > 0.02) console.log('ALERT');\n  else console.log('OK');\n}",
      expected: "OK\nALERT\nNO DATA"
    },
    {
      title: "Release to a small group",
      minutes: 10,
      intro: "A canary release sends a new version to a small share of traffic. Compare its results with the current version before sending it to everyone.",
      steps: [
        "Choose a test group, such as 5% of shoppers. Keep the same shopper on the same version for the whole checkout.",
        "Compare like with like. Ten failures among 1,000 new requests is 1%. Twenty among 10,000 old requests is 0.2%.",
        "Decide the pause rule before launch. In this exercise, wait for at least 100 new requests and pause if the new error rate is over twice the old rate."
      ],
      flow: ["Small group", "Compare rates", "Pause or expand"],
      question: "The new build had fewer failures but served far fewer requests. How should you compare the versions?",
      choices: ["Compare failure rates on similar traffic", "Choose the lower failure count", "Choose the newest build"],
      answer: 0,
      why: "A rate accounts for different traffic volumes. A comparable test group also helps prevent misleading results.",
      task: "Use a baseline error rate of 0.01. Print WAIT for fewer than 100 new requests. Otherwise print PAUSE for a rate above twice the baseline and EXPAND for everything else.",
      hint: "Use if, elif and else. Each pair contains a request count followed by a failure count.",
      lang: "py",
      starter: "baseline = 0.01\nsamples = [(30, 1), (200, 6), (200, 4)]\n# Evaluate each sample.",
      solution: "baseline = 0.01\nsamples = [(30, 1), (200, 6), (200, 4)]\nfor total, failed in samples:\n    if total < 100:\n        print('WAIT')\n    elif failed / total > 2 * baseline:\n        print('PAUSE')\n    else:\n        print('EXPAND')",
      expected: "WAIT\nPAUSE\nEXPAND"
    },
    {
      title: "Recover from a broken release",
      minutes: 14,
      intro: "An incident is a problem that disrupts service. A rollback restores a known good version. Check that the earlier version can still read the current data before choosing that option.",
      steps: [
        "At 14:00 build B18 goes live. At 14:05 checkout errors climb from 1% to 9%. Pause the rollout and give one person responsibility for updates.",
        "If the database format is unchanged and B17 is compatible, restore it through your deployment system. Place a sample order and watch the error rate.",
        "Keep a timeline. After service recovers, write down the trigger, the impact and one test that would catch this problem earlier."
      ],
      flow: ["Pause rollout", "Restore B17", "Verify checkout", "Review incident"],
      question: "What evidence best supports telling the store that checkout has recovered?",
      choices: ["The rollback button was clicked", "Orders succeed and error rates return to normal", "The engineering team joined a call"],
      answer: 1,
      why: "Successful orders and normal error rates measure the experience that was broken.",
      task: "Write an incident update for the store manager at 14:06. Then add a short recovery checklist for engineering. B17 is compatible. The cause is still unknown.",
      hint: "Separate what you observed from what you suspect. Include a time for the next update.",
      lang: "text",
      starter: "",
      solution: "Store update, 14:06. Checkout errors rose from 1% to 9% after a release. We paused the rollout and are restoring the previous version. We are investigating the cause. Next update at 14:15.\n\nEngineering checklist\n1. Restore B17 and confirm which version is serving traffic.\n2. Complete a test checkout and check the order record.\n3. Watch error rates and order volume for the next five minutes.\n4. Report the outcome and save the timeline for review.",
      expected: ""
    }
  ],
  12: [
    {
      title: "Interview the person doing the work",
      minutes: 10,
      intro: "A customer may ask for a feature before describing the problem. Ask for a recent example so you can watch the work and hear where it gets difficult.",
      steps: [
        "A manager says, 'We need a chatbot for our returns desk.' Ask a desk agent to walk you through the last return that took too long.",
        "Listen for concrete steps. The agent opened three systems, copied an order number and waited six minutes for an approval.",
        "Check your understanding aloud. Ask which delay mattered most, who could remove it and how often it happens."
      ],
      flow: ["Hear request", "Observe real case", "Check assumptions"],
      question: "Which first question is most likely to uncover the actual problem?",
      choices: ["Which chatbot color do you like?", "Can you show me the last difficult return?", "Would you prefer a larger model?"],
      answer: 1,
      why: "A specific example reveals the steps, tools and delays that a solution needs to address.",
      task: "A restaurant owner asks for an AI booking assistant. Write three neutral questions for the host about a recent booking mix-up.",
      hint: "Ask about the sequence, the consequences and how often the issue happens. Leave the technology choice open.",
      lang: "text",
      starter: "",
      solution: "Can you walk me through the last booking that went wrong?\nWhat did the guest and your team have to do next?\nHow many similar situations did you see during the last seven shifts?",
      expected: ""
    },
    {
      title: "Choose a measurable outcome",
      minutes: 10,
      intro: "A baseline describes what happens today. A target says what you hope to improve by a certain date. A second measure can catch a harmful side effect.",
      steps: [
        "Define the unit and population. Count minutes from opening a return to confirming the refund for ordinary in-store returns.",
        "Set an explicit target. A fall from 10 minutes to 8 saves 2 minutes, which is 20% of the original time.",
        "Track a second measure, such as the share of refunds needing correction. A faster average can hide extra work later."
      ],
      flow: ["Measure baseline", "Set target", "Check side effects"],
      question: "Refund time falls from 12 minutes to 9 minutes. How large is the decrease relative to the baseline?",
      choices: ["3%", "33%", "25%"],
      answer: 2,
      why: "The team saved 3 minutes out of the original 12. Three divided by twelve is one quarter.",
      task: "Calculate the percentage decrease in average handling time for the two groups. Print the rounded whole number followed by a percent sign.",
      hint: "Average each group with sum(values) / len(values). Divide the difference by the original average.",
      lang: "py",
      starter: "before = [9, 10, 11]\nafter = [7, 9, 8]\n# Compare the two averages.",
      solution: "before = [9, 10, 11]\nafter = [7, 9, 8]\nold = sum(before) / len(before)\nnew = sum(after) / len(after)\nchange = (old - new) / old * 100\nprint(str(round(change)) + '%')",
      expected: "20%"
    },
    {
      title: "Scope a first release",
      minutes: 11,
      intro: "Scope is the work you agree to deliver. A useful first release lets one group finish a whole task and tells you whether the idea is worth expanding.",
      steps: [
        "Name one user and job. For the returns desk, an agent needs to find a purchase by order number during a call.",
        "Write a test the customer can observe. Given an existing order number, show the purchase date and eligible items within two seconds.",
        "Agree on exclusions. A lookup can help the agent today while refund approvals and automatic payments stay with the existing process."
      ],
      flow: ["Pick one user", "Define small task", "Agree on a test"],
      question: "Which sentence is easiest for the customer to test?",
      choices: ["Show eligible items within two seconds for a valid order", "Make everything feel faster", "Use modern tools"],
      answer: 0,
      why: "The first sentence gives a starting condition, a visible result and a time limit.",
      task: "Plan a one-week pilot for a warehouse team that loses time searching for shelf locations. Include a user, one feature, one exclusion and a pass condition.",
      hint: "Give the picker a real action and the supervisor a way to judge it.",
      lang: "text",
      starter: "",
      solution: "One aisle team will scan a product code and see its shelf location. Editing inventory counts is outside this pilot. In a test of 20 known products, at least 19 must show the correct location within two seconds of scanning.",
      expected: ""
    },
    {
      title: "Draw the system boundaries",
      minutes: 12,
      intro: "A system diagram explains where work happens and who owns each piece of information. Start with one user action and follow it through the services that make the result possible.",
      steps: [
        "A picker scans a box. The scanner screen captures the code, shows loading feedback and displays the shelf name.",
        "An API checks the request, asks the inventory system for the current location and returns a small response. The screen can change without changing the storage format.",
        "Choose one source of truth. If the warehouse database owns locations, other copies need a refresh plan and a way to show old data."
      ],
      flow: ["Picker scans", "App asks API", "Inventory lookup", "Screen updates"],
      question: "Two screens disagree on the shelf location. What should the design specify first?",
      choices: ["Which screen has brighter colors", "Which system owns the location record", "Which programmer wrote the screens"],
      answer: 1,
      why: "Naming the authoritative record gives the team a way to settle disagreements and refresh stale copies.",
      task: "Describe the journey of a seat reservation through a browser, a booking API and a database. Explain where the last available seat should be claimed and what a second visitor sees.",
      hint: "Two browsers can both see an open seat. The final claim needs a single shared decision.",
      lang: "text",
      starter: "",
      solution: "The browser sends the seat ID to the booking API. The API asks the database to change the seat from available to reserved only if it is still available. The first successful change confirms the seat. If no row changes, the API tells the other browser the seat was taken and offers a refreshed list.",
      expected: ""
    },
    {
      title: "Define an API contract",
      minutes: 13,
      intro: "An API contract is a shared agreement about inputs, outputs and errors. It lets a frontend and a backend team build at the same time using the same examples.",
      steps: [
        "Write a sample request such as GET /items/B5 and a successful response containing code and shelf.",
        "Specify what happens when the code is unknown. A 404 response can carry a short message so the screen can offer another scan.",
        "Allow extra fields when reading a valid response. A new field like color should not break a client that only needs the shelf."
      ],
      flow: ["Request item", "Check response", "Render shelf"],
      question: "The API adds a color field but still provides a valid shelf. How should the shelf screen respond?",
      choices: ["Stop until every field is displayed", "Delete the record", "Display the shelf and ignore the extra field"],
      answer: 2,
      why: "Reading only the fields the screen depends on lets the API grow without unnecessary breakage.",
      task: "Write a display function that returns Try another code for a 404, the shelf for a 200 with a nonempty string shelf, and Unavailable for other cases.",
      hint: "Check the status first, then use typeof reply.shelf === 'string' and trim() to check the value.",
      lang: "js",
      starter: "function display(reply) {\n  // Return the right screen message.\n}\nconsole.log(display({status:200, shelf:'A4', color:'blue'}));\nconsole.log(display({status:404}));\nconsole.log(display({status:200}));",
      solution: "function display(reply) {\n  if (reply.status === 404) return 'Try another code';\n  if (reply.status === 200 && typeof reply.shelf === 'string' && reply.shelf.trim()) return reply.shelf;\n  return 'Unavailable';\n}\nconsole.log(display({status:200, shelf:'A4', color:'blue'}));\nconsole.log(display({status:404}));\nconsole.log(display({status:200}));",
      expected: "A4\nTry another code\nUnavailable"
    },
    {
      title: "Handle bursts with a queue",
      minutes: 13,
      intro: "A queue holds jobs until a worker can handle them. That helps when a large batch of tasks arrives all at once, such as hundreds of shipping labels after a sale.",
      steps: [
        "The API gives each accepted label job an ID and puts it in a queue. The screen can show 'waiting' while a worker prepares the label.",
        "If 12 jobs arrive in a minute and a worker can finish 8, four jobs remain. Track that backlog from one minute to the next.",
        "A worker may receive the same job again after a retry. Keep the completed result by job ID so a repeated request can reuse it."
      ],
      flow: ["Accept job", "Queue work", "Worker processes", "Save result"],
      question: "A worker has 4 waiting jobs, receives 3 more and can process 8. How many remain after this minute?",
      choices: ["0", "1", "7"],
      answer: 0,
      why: "There are seven jobs in total. Extra processing capacity goes unused and the backlog never drops below zero.",
      task: "A worker can complete 8 jobs per minute. Print the backlog after each minute, carrying unfinished jobs forward.",
      hint: "Use max(0, backlog + incoming - capacity).",
      lang: "py",
      starter: "arrivals = [12, 9, 2, 10]\ncapacity = 8\nbacklog = 0\n# Track the next four minutes.",
      solution: "arrivals = [12, 9, 2, 10]\ncapacity = 8\nbacklog = 0\nfor incoming in arrivals:\n    backlog = max(0, backlog + incoming - capacity)\n    print(backlog)",
      expected: "4\n5\n0\n2"
    },
    {
      title: "Estimate capacity at peak time",
      minutes: 12,
      intro: "Capacity planning starts with a rough estimate of the busiest period. A daily average can hide the ten minutes when everyone opens an app at once.",
      steps: [
        "If 60,000 requests arrive in 10 minutes, divide by 600 seconds. The average within that busy window is 100 requests per second.",
        "Suppose a test shows one instance handles 40 requests per second at the desired speed. A demand of 100 needs at least three instances in this simplified model.",
        "Add spare capacity and test the whole system. A shared database can become the next bottleneck even if the app servers have room."
      ],
      flow: ["Estimate demand", "Test one instance", "Add headroom", "Test together"],
      question: "Three servers share one overloaded database. Why might adding a fourth server have little effect?",
      choices: ["Four is an even number", "The same database still limits every server", "Web traffic always drops automatically"],
      answer: 1,
      why: "Adding capacity to one layer cannot remove a limit in another layer. Measure where requests spend their time.",
      task: "Allow 25% spare demand above a peak of 180 requests per second. Each instance can handle 40. Print the number of whole instances required.",
      hint: "Multiply peak by 1.25 before dividing. Math.ceil rounds a fraction up to the next whole number.",
      lang: "js",
      starter: "const peak = 180;\nconst perInstance = 40;\nconst extra = 0.25;\n// Print a whole number of instances.",
      solution: "const peak = 180;\nconst perInstance = 40;\nconst extra = 0.25;\nconst target = peak * (1 + extra);\nconsole.log(Math.ceil(target / perInstance));",
      expected: "6"
    },
    {
      title: "Plan for a dependency failure",
      minutes: 11,
      intro: "A dependency is another service your app needs. A fallback is a limited behavior you can still offer when that service fails. Decide with the customer which actions can continue.",
      steps: [
        "If the inventory service is slow, stop waiting after an agreed time. Show the picker that a fresh check could not finish.",
        "For browsing, the team may accept a shelf location saved five minutes ago if the screen clearly shows its age.",
        "For confirming a stock transfer, the team requires a live check. Leave the request pending until the current count is available."
      ],
      flow: ["Try live check", "Detect timeout", "Choose fallback"],
      question: "The customer requires a live stock check before a transfer. What should happen during an outage?",
      choices: ["Confirm from a saved count", "Report a made-up count", "Keep the transfer pending and explain the delay"],
      answer: 2,
      why: "The fallback respects the customer's rule and tells staff what remains unfinished.",
      task: "Return Live for a successful check. During a failure, allow a Saved view only for browsing with a copy at most five minutes old. Return Pending in other cases.",
      hint: "Check live first. Combine the action and age conditions with &&.",
      lang: "js",
      starter: "function result(live, action, age) {\n  // Return the display state.\n}\nconsole.log(result(true, 'transfer', 9));\nconsole.log(result(false, 'browse', 5));\nconsole.log(result(false, 'transfer', 1));\nconsole.log(result(false, 'browse', 6));",
      solution: "function result(live, action, age) {\n  if (live) return 'Live';\n  if (action === 'browse' && age <= 5) return 'Saved view';\n  return 'Pending';\n}\nconsole.log(result(true, 'transfer', 9));\nconsole.log(result(false, 'browse', 5));\nconsole.log(result(false, 'transfer', 1));\nconsole.log(result(false, 'browse', 6));",
      expected: "Live\nSaved view\nPending\nPending"
    },
    {
      title: "Run a customer demo",
      minutes: 10,
      intro: "A good demo starts with a task the customer recognizes. Let a user try it themselves, then ask what would stop them from using it on their next shift.",
      steps: [
        "Open with the pain. Yesterday a picker spent four minutes searching for a product after its shelf changed.",
        "Show one normal scan and one missing product. Ask the picker to try a third item without coaching so you can observe confusion.",
        "Close with an owner and a decision. The shift lead could run a two-day pilot and record search times and wrong locations."
      ],
      flow: ["Name the pain", "Show the task", "Watch user try", "Agree on pilot"],
      question: "A picker says the demo looks great but cannot finish a scan alone. What is the most useful next move?",
      choices: ["Observe where they get stuck and ask what they expected", "Count the compliment as proof of adoption", "Add three new features immediately"],
      answer: 0,
      why: "Watching the actual task reveals where the interface fails to support the work.",
      task: "Write a short demo script for a dispatcher who spends 15 minutes every hour finding late trucks. Include a failed lookup and an invitation to try the tool.",
      hint: "Speak directly to the dispatcher. Finish by asking for one action you can observe.",
      lang: "text",
      starter: "",
      solution: "You spend 15 minutes each hour checking trucks. Here is the late list, sorted by delay. Truck 31 is 20 minutes overdue. Truck 88 has no recent update, so it needs a call before we assume a delay. Could you find the next truck to contact and tell me what you would do if its update were missing?",
      expected: ""
    },
    {
      title: "Tell your engineering story",
      minutes: 13,
      intro: "A technical interview often asks you to defend a decision. A useful portfolio case study gives enough evidence for someone to understand your role, your trade-offs and the limits of your results.",
      steps: [
        "Set the scene and identify your contribution. For a practice project, say which records were simulated and what you personally implemented.",
        "Name one decision and a cost. A scheduled sync was easier to ship than live updates, but the screen needed a last-updated time.",
        "Show a measured result and the next test. A replay can show faster processing in a sample. Real adoption requires observing people at work."
      ],
      flow: ["Problem", "Your decision", "Evidence", "Next test"],
      question: "A simulated replay cut lookup time by 30%. Which portfolio statement is accurate?",
      choices: ["All customer teams now work 30% faster", "In a simulated replay, lookup time fell 30%", "The company saved 30% of its payroll"],
      answer: 1,
      why: "The replay measures one task under simulated conditions. Wider claims would require evidence from actual teams.",
      task: "Draft a four-sentence interview answer about a practice project. You built a queue that reduced duplicate labels from 8 to 2 in 100 simulated jobs. Mention a trade-off and the next test.",
      hint: "Start with the user's problem, then explain your decision, evidence and remaining uncertainty.",
      lang: "text",
      starter: "",
      solution: "In a practice warehouse, retries sometimes printed duplicate labels. I added a record of completed job IDs, which uses more storage but lets a retry reuse the existing result. In 100 simulated jobs, duplicates fell from eight to two. I would trace those two cases and replay a worker restart before testing with operators.",
      expected: ""
    }
  ],
  13: [
    {
      title: "Meet FreshLoop dispatch",
      minutes: 12,
      intro: "FreshLoop is a fictional grocery delivery service. Its manager wants an AI assistant. A dispatcher says, 'Every hour I spend 15 minutes opening orders to see which drivers need a call.' Your project is to build and evaluate a late-order queue.",
      steps: [
        "Interview for the decision. The dispatcher calls a driver when an active order is at least 15 minutes late. Delivered and canceled orders should stay off the list.",
        "Check the data. FreshLoop exports an order ID, a status and the number of minutes late. Missing delay values need a separate review list.",
        "Agree on a goal. In a simulated shift, reduce list preparation from 15 minutes to at most 5 per round and miss zero known late orders."
      ],
      flow: ["Read export", "Find late orders", "Dispatcher reviews", "Call driver"],
      question: "Which first release directly addresses the dispatcher's daily problem?",
      choices: ["A chatbot that writes new menus", "A redesign of the driver's profile", "A list of active orders at least 15 minutes late"],
      answer: 2,
      why: "The dispatcher needs to decide whom to contact. Status and delay already provide a clear starting rule.",
      task: "Write a brief for the FreshLoop pilot. Include the user, the decision, the two acceptance measures and one activity that stays with a human.",
      hint: "A dispatcher owns the call. The software prepares the list.",
      lang: "text",
      starter: "",
      solution: "For one dispatch team, build a queue of active orders delayed by at least 15 minutes. Put missing delay values in a review list. In a simulated shift, each round should take at most five minutes to prepare and miss zero known late orders. A dispatcher decides whether to call each driver.",
      expected: ""
    },
    {
      title: "Inspect the incoming orders",
      minutes: 12,
      intro: "FreshLoop sends a new snapshot each hour. A snapshot describes one moment in time. Start by checking the shape and completeness of the records before making any decisions.",
      steps: [
        "Each row contains an ID, a status and a delay in whole minutes. An active order with delay 0 is on time.",
        "A missing delay is different from zero. Python represents a missing value here with None. Check it using is None.",
        "Compare the number of records with the number of unique IDs. If the counts differ, find out why before showing duplicate calls to dispatchers."
      ],
      flow: ["Load snapshot", "Count rows", "Check IDs", "Find gaps"],
      question: "Why does a missing delay need a separate check?",
      choices: ["Zero is a valid delay while a missing value is unknown", "Missing means the driver is on time", "Every missing value is exactly 15 minutes"],
      answer: 0,
      why: "A known zero supports a decision. An unknown value needs more information.",
      task: "Print three lines containing the total record count, the number of unique IDs and the ID of each active order missing its delay. This snapshot has one missing active delay.",
      hint: "Use a set of IDs to count unique values. Unpack the rows into code, status and delay.",
      lang: "py",
      starter: "rows = [('A1','active',22), ('B2','delivered',34),\n        ('C3','active',15), ('D4','active',None),\n        ('E5','active',0), ('F6','active',31)]\n# Audit the snapshot.",
      solution: "rows = [('A1','active',22), ('B2','delivered',34),\n        ('C3','active',15), ('D4','active',None),\n        ('E5','active',0), ('F6','active',31)]\nprint(len(rows))\nprint(len({row[0] for row in rows}))\nfor code, status, delay in rows:\n    if status == 'active' and delay is None:\n        print(code)",
      expected: "6\n6\nD4"
    },
    {
      title: "Turn the policy into code",
      minutes: 14,
      intro: "Build the decision at the heart of the queue as a small JavaScript function. A function that depends only on its inputs is easy to test and reuse.",
      steps: [
        "Handle status first. The export uses active, delivered or canceled. A completed or canceled order can be skipped even if its old delay is large.",
        "For active orders, use Number.isFinite to check the delay. The missing Python value None reaches JavaScript as null in this example.",
        "An active order delayed exactly 15 minutes belongs in the call queue. Use >= so the threshold itself counts."
      ],
      flow: ["Check status", "Validate delay", "Apply 15 min rule"],
      question: "Where should an active order with a delay of exactly 15 minutes go?",
      choices: ["Skip", "Call", "Review"],
      answer: 1,
      why: "At least 15 includes the boundary. An exact value is known, so a missing-data review is unnecessary.",
      task: "Implement decide. Return skip for non-active orders, review for an active order without a finite delay, call for an active delay of 15 or more and skip for smaller delays.",
      hint: "Use early returns for non-active records and missing delays before comparing the number.",
      lang: "js",
      starter: "function decide(status, delay) {\n  // Return call, review or skip.\n}\nconsole.log(decide('active', 15));\nconsole.log(decide('delivered', 34));\nconsole.log(decide('active', null));\nconsole.log(decide('active', 0));",
      solution: "function decide(status, delay) {\n  if (status !== 'active') return 'skip';\n  if (!Number.isFinite(delay)) return 'review';\n  return delay >= 15 ? 'call' : 'skip';\n}\nconsole.log(decide('active', 15));\nconsole.log(decide('delivered', 34));\nconsole.log(decide('active', null));\nconsole.log(decide('active', 0));",
      expected: "call\nskip\nreview\nskip"
    },
    {
      title: "Build the priority queue",
      minutes: 15,
      intro: "A dispatcher should see the longest delays first. Turn the snapshot into two lists so an unknown delay still gets attention without interrupting the ordered call list.",
      steps: [
        "Filter the rows by decision. Each row contains an ID, a status and a delay. The filter method returns a new array.",
        "Sort only the call list by delay in descending order. For numbers, (a, b) => b[2] - a[2] puts larger delays first.",
        "Map each list to its order IDs. Joining the IDs with a comma and space gives a compact preview the dispatcher can verify."
      ],
      flow: ["Classify rows", "Split lists", "Sort calls", "Show IDs"],
      question: "Why keep the review list separate?",
      choices: ["A missing delay always belongs first", "Dispatchers can safely ignore missing data", "The team cannot rank an unknown delay by its length"],
      answer: 2,
      why: "Separating unresolved rows keeps them visible without inventing a priority.",
      task: "Use the provided decision function. Print the call IDs from longest delay to shortest on one line, then the review IDs on the next. Join IDs using a comma and a space.",
      hint: "rows.filter(row => decide(row) === 'call') selects the call rows. Map each row to row[0] after sorting.",
      lang: "js",
      starter: "const rows = [['A1','active',22], ['B2','delivered',34],\n  ['C3','active',15], ['D4','active',null],\n  ['E5','active',0], ['F6','active',31]];\nfunction decide([id, status, delay]) {\n  if (status !== 'active') return 'skip';\n  if (!Number.isFinite(delay)) return 'review';\n  return delay >= 15 ? 'call' : 'skip';\n}\n// Filter, sort and print.",
      solution: "const rows = [['A1','active',22], ['B2','delivered',34],\n  ['C3','active',15], ['D4','active',null],\n  ['E5','active',0], ['F6','active',31]];\nfunction decide([id, status, delay]) {\n  if (status !== 'active') return 'skip';\n  if (!Number.isFinite(delay)) return 'review';\n  return delay >= 15 ? 'call' : 'skip';\n}\nconst calls = rows.filter(row => decide(row) === 'call');\nconst review = rows.filter(row => decide(row) === 'review');\ncalls.sort((a,b) => b[2] - a[2]);\nconsole.log(calls.map(row => row[0]).join(', '));\nconsole.log(review.map(row => row[0]).join(', '));",
      expected: "F6, A1, C3\nD4"
    },
    {
      title: "Make a dispatcher view",
      minutes: 13,
      intro: "The queue now needs a display that helps a busy person take the right action. Build a compact text prototype first. It lets a dispatcher check the words and the order of information before anyone designs a full interface.",
      steps: [
        "Show the snapshot time once at the top. A dispatcher reading a 09:00 export at 09:50 should know the data may have changed.",
        "Give each call a clear reason, such as 31 min late. Keep the action and ID visible even if the screen cannot show colors.",
        "Write a distinct review message for an unknown delay. Never print null minutes late to a user."
      ],
      flow: ["Read queue", "Show timestamp", "Show action", "Explain reason"],
      question: "What should the queue show for D4, whose delay is unknown?",
      choices: ["Review D4, delay missing", "Call D4, 0 min late", "Call D4, 15 min late"],
      answer: 0,
      why: "An explicit review instruction explains the missing data and gives the dispatcher a next step.",
      task: "Print Snapshot 09:00, then a line for each call in the format CALL F6 | 31 min late. Finish with a line for each review in the format REVIEW D4 | delay missing.",
      hint: "Loop over the [id, minutes] pairs. Use + to combine labels and values.",
      lang: "js",
      starter: "const snapshot = '09:00';\nconst calls = [['F6',31], ['A1',22], ['C3',15]];\nconst review = ['D4'];\n// Build the dispatcher's view.",
      solution: "const snapshot = '09:00';\nconst calls = [['F6',31], ['A1',22], ['C3',15]];\nconst review = ['D4'];\nconsole.log('Snapshot ' + snapshot);\nfor (const [id, minutes] of calls) {\n  console.log('CALL ' + id + ' | ' + minutes + ' min late');\n}\nfor (const id of review) console.log('REVIEW ' + id + ' | delay missing');",
      expected: "Snapshot 09:00\nCALL F6 | 31 min late\nCALL A1 | 22 min late\nCALL C3 | 15 min late\nREVIEW D4 | delay missing"
    },
    {
      title: "Test an optional AI summary",
      minutes: 13,
      intro: "FreshLoop wants to know whether AI could summarize the queue for a shift handover. Before connecting a model, try a simulation with three sample outputs and a trusted answer for each one.",
      steps: [
        "Keep the call list under the tested 15-minute rule. The proposed AI feature only drafts a summary for a person to review.",
        "Compare the numbers mentioned by each simulated draft with the trusted call and review counts. One wrong count makes the whole draft fail this check.",
        "FreshLoop requires all three sample drafts to pass this initial check. Even a perfect score here would leave wording, omitted facts and more varied cases to test."
      ],
      flow: ["Trusted counts", "Draft summary", "Check numbers", "Human review"],
      question: "A draft says three calls and zero reviews when D4 still needs review. What should happen?",
      choices: ["Remove D4 from the queue", "Reject the draft and keep the original counts", "Assume D4 was already handled"],
      answer: 1,
      why: "The tested queue is the source for the summary. A draft that drops a review could hide unfinished work.",
      task: "Each pair holds the trusted counts and the counts from a simulated AI draft. Print the number of exact matches as 2/3, then print HOLD if any draft fails or PASS if all pass.",
      hint: "Python compares both items when you compare two tuples with ==. Use len(samples) for the total.",
      lang: "py",
      starter: "samples = [((3, 1), (3, 0)), ((0, 1), (0, 1)), ((2, 0), (2, 0))]\npassed = 0\n# Grade the drafts.",
      solution: "samples = [((3, 1), (3, 0)), ((0, 1), (0, 1)), ((2, 0), (2, 0))]\npassed = 0\nfor truth, draft in samples:\n    if truth == draft:\n        passed += 1\nprint(str(passed) + '/' + str(len(samples)))\nprint('PASS' if passed == len(samples) else 'HOLD')",
      expected: "2/3\nHOLD"
    },
    {
      title: "Test the edge cases",
      minutes: 14,
      intro: "FreshLoop has a release candidate with two mistakes in its decision rule. Before a pilot, replay cases where a small coding error could change a dispatcher's next action.",
      steps: [
        "Use examples just below, on and above 15. A strict greater-than check misses exactly 15 minutes.",
        "Include both canceled and delivered cases. Checking only for delivered orders could send a canceled order to a driver.",
        "Keep the expected decisions separate from the function. Count failures and inspect the input for each mismatch."
      ],
      flow: ["Define examples", "Run candidate", "Find mismatches", "Repair and retest"],
      question: "Which pair of cases reveals both a strict > 15 comparison and a missing canceled-order check?",
      choices: ["Active 14 and active 16", "Delivered 18 and active 20", "Active 15 and canceled 30"],
      answer: 2,
      why: "The exact boundary exposes the comparison error. A canceled order with a long delay exposes the status error.",
      task: "Fix the two bugs in decide without changing the test cases. Keep the summary line and make all six checks pass.",
      hint: "Accept only active orders for processing. Include exactly 15 in the call range.",
      lang: "js",
      starter: "function decide(status, delay) {\n  if (status === 'delivered') return 'skip';\n  if (!Number.isFinite(delay)) return 'review';\n  return delay > 15 ? 'call' : 'skip';\n}\nconst cases = [['active',14,'skip'], ['active',15,'call'],\n  ['active',16,'call'], ['canceled',30,'skip'],\n  ['delivered',30,'skip'], ['active',null,'review']];\nconst passed = cases.filter(([s,d,want]) => decide(s,d) === want);\nconsole.log(passed.length + '/' + cases.length);",
      solution: "function decide(status, delay) {\n  if (status !== 'active') return 'skip';\n  if (!Number.isFinite(delay)) return 'review';\n  return delay >= 15 ? 'call' : 'skip';\n}\nconst cases = [['active',14,'skip'], ['active',15,'call'],\n  ['active',16,'call'], ['canceled',30,'skip'],\n  ['delivered',30,'skip'], ['active',null,'review']];\nconst passed = cases.filter(([s,d,want]) => decide(s,d) === want);\nconsole.log(passed.length + '/' + cases.length);",
      expected: "6/6"
    },
    {
      title: "Rehearse the rollout",
      minutes: 12,
      intro: "The rule passed six checks, and the AI drafts remain on hold. Rehearse a pilot in shadow mode. The dispatcher still uses the existing list while the prototype runs beside it.",
      steps: [
        "Take a snapshot at the start of the round. Give the old process and the new queue the same records so the comparison is fair.",
        "At 10:00 the latest available export still says 09:00. A stale snapshot could hide a new late order. Pause the queue and tell the shift lead.",
        "Use the existing dispatch process until the new export arrives. Compare the refreshed queue with the shift lead's verified list before resuming."
      ],
      flow: ["Run side by side", "Check freshness", "Pause if stale", "Verify and resume"],
      question: "The 10:00 snapshot is missing. Which move preserves the pilot's reliability?",
      choices: ["Flag stale data and continue with the existing process", "Change the timestamp to 10:00", "Treat all unlisted orders as on time"],
      answer: 0,
      why: "The team needs a fresh snapshot for a fair comparison. The existing process remains available during the pilot.",
      task: "Write a pilot checklist for the dispatch lead. Include the release scope, one condition that stops the pilot, the backup process and one condition for resuming.",
      hint: "Give the dispatch lead a visible way to check freshness and verify the queue before resuming.",
      lang: "text",
      starter: "",
      solution: "Run the rule-based queue for one shift beside the manual list. Leave the AI draft feature off. Check the snapshot time at the start of every round. If the hour is wrong or any known late order is missing, pause the queue and use manual checks. Resume when a fresh export is available and the lead confirms every known late order is present.",
      expected: ""
    },
    {
      title: "Measure the pilot results",
      minutes: 12,
      intro: "FreshLoop has four simulated rounds with fresh snapshots. You promised a maximum preparation time of five minutes per round and zero missed late orders. Evaluate both promises.",
      steps: [
        "The manual baseline is 15 minutes per round. Four rounds would normally take 60 minutes.",
        "Subtract the total observed time from the baseline total to find the minutes saved. Check the largest round separately because an average could hide a slow round.",
        "Count missed late orders across all rounds. A fast queue that missed even one known late order would fail this pilot."
      ],
      flow: ["Check time", "Count misses", "Compare targets", "Decide"],
      question: "The average time is four minutes, but one round took six. Did every round meet the five-minute target?",
      choices: ["Yes, the average is below five", "No, the six-minute round failed", "Yes, if it was the first round"],
      answer: 1,
      why: "The customer set a limit for each round. Averages answer a different question.",
      task: "Print total minutes saved across the four rounds. Then print PASS if each time is at most five and the total misses are zero, or HOLD otherwise.",
      hint: "Use max(times) for the slowest round and sum(misses) for the total missed orders.",
      lang: "py",
      starter: "baseline = 15\ntimes = [4, 5, 3, 4]\nmisses = [0, 0, 0, 0]\n# Evaluate the pilot.",
      solution: "baseline = 15\ntimes = [4, 5, 3, 4]\nmisses = [0, 0, 0, 0]\nsaved = baseline * len(times) - sum(times)\nprint(saved)\nif max(times) <= 5 and sum(misses) == 0:\n    print('PASS')\nelse:\n    print('HOLD')",
      expected: "44\nPASS"
    },
    {
      title: "Present your FreshLoop case study",
      minutes: 18,
      intro: "Your final deliverable is a short case study that a customer or interviewer can follow. Show the working queue, the evidence you collected and the decision you would make next.",
      steps: [
        "Open with the task. Show the 09:00 sample. F6, A1 and C3 need calls in that order, D4 needs review and B2 was delivered.",
        "Present the results accurately. In four simulated rounds the queue took 16 minutes in total against a 60-minute baseline. No known late orders were missed.",
        "Explain the limits. The AI drafts passed only two of three checks. Recommend a supervised field trial of the queue and keep the draft feature off."
      ],
      flow: ["Show the need", "Demo the queue", "Report evidence", "Propose next test"],
      question: "Which recommendation follows from the evidence you collected?",
      choices: ["Guarantee the same savings in every store", "Launch every feature globally", "Try a supervised queue pilot and hold the AI drafts"],
      answer: 2,
      why: "The simulated queue met its targets. A small real-world trial can test adoption while the unreliable draft feature stays off.",
      task: "Write a portfolio case study in your own words. Include the fictional customer, your code, one example output, the simulated results, the AI decision and the next experiment. Save your queue code alongside it for a live demo.",
      hint: "Use four short paragraphs. Explain one decision that a teammate might challenge, such as keeping missing delays separate.",
      lang: "text",
      starter: "",
      solution: "FreshLoop is a fictional grocery delivery business. Its dispatchers needed a quicker way to identify drivers to call.\n\nI built a JavaScript queue that ranks active orders at least 15 minutes late. The 09:00 snapshot put F6 first at 31 minutes. D4 went to review because its delay was missing.\n\nIn four simulated rounds, preparation fell from 60 to 16 minutes total with zero known late orders missed. I used Python to check simulated AI drafts. One of three omitted a review, so I kept that feature off.\n\nI would run the queue beside the manual process for one supervised shift. I would track preparation time, missed orders and whether dispatchers found the review list useful.",
      expected: ""
    }
  ]
});
