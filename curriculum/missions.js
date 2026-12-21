// Each conversation uses fictional customers, events and results.
window.missions = [
  {
    title: "The disappearing inventory",
    company: "Threadline",
    role: "Maya • Warehouse lead",
    level: "Beginner",
    brief: "Our shop keeps selling jackets after the last one leaves the shelf. Find the gap and protect the next customer.",
    stages: [
      {
        say: "The website showed two jackets at noon. A few minutes later we had three paid orders. Where do we start?",
        options: [
          "Compare total sales with warehouse totals at closing time.",
          "Trace the order times, stock updates and shelf count for this jacket.",
          "Time how long the product page takes to load."
        ],
        answer: 1,
        feedback: [
          "Our daily totals balance after refunds. We need a record of what happened before the refund.",
          "I pulled the jacket history. Two customers saw the last available jacket in the same second.",
          "The page loads quickly. That tells me how fast the number appears, but I still need to know where it came from."
        ]
      },
      {
        say: "Both checkouts read one jacket left. Both recorded a sale. What stops that?",
        options: [
          "Refresh the displayed count every second.",
          "Read the count one more time just before saving each sale.",
          "Reserve one jacket in a single database update that only succeeds if stock is above zero."
        ],
        answer: 2,
        feedback: [
          "Our two customers clicked within a single second. They could still see the same count.",
          "What if both checkouts finish that second read together? They could both think the last jacket is theirs.",
          "That gives us one winner. We can charge only the customer who got the reservation and offer the other a restock alert."
        ]
      },
      {
        say: "We have a small test shop. How should my team prove the fix works?",
        options: [
          "Set stock to one. Submit two orders together and check for one reservation, one sold-out message and zero left.",
          "Buy the jacket twice, waiting for each confirmation before the next order.",
          "Start with ten jackets and place two orders together."
        ],
        answer: 0,
        feedback: [
          "We repeated that test 50 times and saw exactly one reservation every time. That recreates the risky moment.",
          "The old checkout already handled one order at a time. Can we make the two orders overlap?",
          "Two orders with ten jackets should both succeed. Our failure happens when they compete for the final item."
        ]
      }
    ],
    outcome: "The test shop passed 50 races for the last jacket. Maya agrees to try the change on one product line.",
    prompt: "Write a short rollout note for Maya. Explain the fix, the test result and one number to watch in the live shop.",
    model: "Each checkout now has to reserve a jacket before charging. When two people tried to buy the last one, only one reservation succeeded in all 50 tests. We’ll start with jackets and track refunds caused by missing stock per 100 paid orders."
  },
  {
    title: "The double checkout",
    company: "Crumb & Co.",
    role: "Jon • Store manager",
    level: "Intermediate",
    brief: "Customers on slow connections see two charges for a single bakery pickup. Fix the retry flow without losing real orders.",
    stages: [
      {
        say: "A customer tapped Pay, waited, then tried again. We have two receipts. What would help you understand the sequence?",
        options: [
          "Match both request times and payment references to the same checkout ID.",
          "Compare the average checkout time on mobile and desktop.",
          "Count all matching basket totals in the last day."
        ],
        answer: 0,
        feedback: [
          "Both payments came from checkout 712. The first succeeded, but the screen timed out before it got the receipt.",
          "Mobile is slower, but that average cannot tell us whether this payment went through.",
          "We sell lots of identical pastry boxes. Two equal totals could belong to separate customers."
        ]
      },
      {
        say: "We still want people to retry if the screen freezes. How can we make that safe?",
        options: [
          "Reject every order with the same total for five minutes.",
          "Reuse one unique key for this purchase on every retry and have the payment service return its existing result.",
          "Disable Pay until the page is refreshed."
        ],
        answer: 1,
        feedback: [
          "A second customer ordering the same box could get blocked. I need to distinguish purchases.",
          "Our provider supports that. A retry can retrieve the first payment, while a fresh order gets its own key.",
          "That helps with quick taps, but a refresh or an automatic network retry can still send the payment again."
        ]
      },
      {
        say: "How do we test a retry without accidentally blocking the next genuine sale?",
        options: [
          "Send a normal checkout and confirm the receipt appears.",
          "Repeat the same request three times and check for one charge.",
          "Drop the first reply, retry the same key, then make a fresh purchase with a new key and the same total."
        ],
        answer: 2,
        feedback: [
          "That tests the easy path. Our complaint starts when a payment succeeds and the reply goes missing.",
          "That checks one half of the problem. We also need proof that a separate purchase can go through.",
          "The retry returned receipt A. The next purchase got receipt B. We saw exactly two charges across the two real purchases."
        ]
      }
    ],
    outcome: "The sandbox now produces one charge per purchase, even if a reply goes missing.",
    prompt: "Explain to the store team when to reuse a purchase key, when to make a new one and how to handle a payment whose result is still unknown.",
    model: "Keep the original purchase key when a customer retries after a timeout. A separate checkout gets a fresh key, even for the same basket. While the first result is unknown, show a pending message and look up that payment before taking another one."
  },
  {
    title: "The confused chatbot",
    company: "Orbit Gear",
    role: "Priya • Support lead",
    level: "Intermediate",
    brief: "An assistant promised a 60-day return window. The current policy allows 30 days. Find out why and design a fair test.",
    stages: [
      {
        say: "The answer sounds convincing and even includes a link. Which part should we inspect first?",
        options: [
          "Check whether a longer prompt makes the answer sound more careful.",
          "Compare the bot’s answer with the most common answer in old tickets.",
          "Replay that question and inspect the passage, version and region the bot used."
        ],
        answer: 2,
        feedback: [
          "A careful tone might help, but a polite promise of 60 days would still be wrong.",
          "Our old tickets include last year’s holiday exception. That could be the source of the error.",
          "It pulled an expired holiday policy. The link was real, but the rule no longer applied."
        ]
      },
      {
        say: "Some regions have different return windows. What should happen before the assistant makes a promise?",
        options: [
          "Use approved, in-date passages for the right region. Ask for the region if missing and hand off if no rule applies.",
          "Always use 30 days because that covers our biggest market.",
          "Send every version to the assistant and pick the passage with the closest wording."
        ],
        answer: 0,
        feedback: [
          "Good. Now I can see which rule supports the answer, and an agent gets the cases where that rule is missing.",
          "That would make returns harder for people in regions with a longer window.",
          "The expired page closely matches the question too. Similar words alone cannot tell us which rule applies."
        ]
      },
      {
        say: "I have time to review 40 test chats. Which set would give me a useful launch decision?",
        options: [
          "Use 40 rewrites of the original question with the same region.",
          "Include different regions, expired offers and missing details. Score the answer and evidence against the expected action.",
          "Time the 40 shortest chats and check how often the assistant includes any link."
        ],
        answer: 1,
        feedback: [
          "That would check wording changes, but all 40 could pass while another region still gets incorrect promises.",
          "We found two unsupported promises in 40 cases, both with missing dates. We’ll keep human review while we fix that gap.",
          "The original wrong answer was fast and included a link. We need a way to judge whether its source supports the promise."
        ]
      }
    ],
    outcome: "Review caught two risky promises before launch. Priya keeps the assistant in draft mode.",
    prompt: "Write a launch rule for this assistant. Include a test for uncertainty and a reason to keep a human in the loop.",
    model: "Keep drafts under agent review while two of 40 cases still invent a return window. Add a case with a missing purchase date. The assistant should ask for the date or hand off. Before expanding the pilot, require zero unsupported promises on the reviewed set and keep sampling live replies."
  },
  {
    title: "The delayed departure",
    company: "Northwind Air",
    role: "Ellis • Gate coordinator",
    level: "Beginner",
    brief: "A departures board keeps replacing a new flight estimate with an older one. Help gate teams trust the screen again.",
    stages: [
      {
        say: "Flight 86 showed 16:40, then slipped back to 16:10. What do you need from me?",
        options: [
          "The largest delay for each flight today.",
          "The flight and date, each update’s source version, when it arrived and what the screen displayed.",
          "A screenshot of every gate at the end of the shift."
        ],
        answer: 1,
        feedback: [
          "A maximum delay hides the order of events. Sometimes flights really do regain time.",
          "Version 18 arrived first with 16:40. Version 17 arrived later with 16:10, and the board switched back.",
          "By then the wrong time was gone. I can pull the update history if you tell me what to look for."
        ]
      },
      {
        say: "The feed guarantees increasing version numbers for each flight on a given day. Which update should the board trust?",
        options: [
          "Use whichever estimated departure time is later.",
          "Use whichever update reached the board most recently.",
          "Keep the highest source version for that flight and date."
        ],
        answer: 2,
        feedback: [
          "A real update can move a flight earlier. We would miss that change.",
          "Version 17 reached us last. That rule explains the problem we’re seeing.",
          "Now we can ignore a delayed copy while still accepting a newer estimate that moves departure earlier."
        ]
      },
      {
        say: "Try this sequence for the same flight today. We receive v18 at 16:40, v17 at 16:10, v19 at 16:25 and a repeat of v18. What should show at the end?",
        options: [
          "16:25 from v19",
          "16:40 from v18",
          "16:10 from v17"
        ],
        answer: 0,
        feedback: [
          "Exactly. Version 19 is the newest estimate, even though the repeat of version 18 arrived last.",
          "That is the latest clock time and the last arrival. The source already sent a higher version.",
          "That was the original estimate, but the source replaced it twice."
        ]
      }
    ],
    outcome: "The replay keeps the 16:25 estimate and ignores old copies. Ellis asks for a warning when the feed stops.",
    prompt: "Draft a two-sentence guide for the gate team. Explain which update wins and how the board should handle stale information.",
    model: "The board uses the highest update number for each flight and date, so an older message cannot undo a new estimate. If the feed misses two scheduled updates, show the last refresh time and ask staff to verify the estimate with operations."
  },
  {
    title: "The silent sensor",
    company: "Kiln Works",
    role: "Inez • Maintenance planner",
    level: "Intermediate",
    brief: "A factory report shows sudden drops to zero. Decide whether the readings, the software or the machines need attention.",
    stages: [
      {
        say: "Every day at 03:00 the average temperature drops. What would you compare?",
        options: [
          "Line up raw readings, expected sample times and the values stored in the report.",
          "Compare weekly averages before and after the dip.",
          "Remove zeroes and see whether the graph looks normal."
        ],
        answer: 0,
        feedback: [
          "The sensor sent nothing during a network restart. Our report filled every empty minute with zero.",
          "A weekly trend hides a gap that lasts just a few minutes. I can show you the original readings.",
          "The graph looks smoother, but we sometimes record real zeroes. I need to tell those apart."
        ]
      },
      {
        say: "In a five-minute window we got 20, 22, missing, 24 and 22. What should the historical summary say?",
        options: [
          "Average 17.6 across five readings.",
          "Average 22 across four readings, with 80% coverage.",
          "Average 22 across five readings, with 100% coverage."
        ],
        answer: 1,
        feedback: [
          "That divides 88 by five. The missing minute became a zero again.",
          "Four measurements total 88, so the observed average is 22. Showing four out of five tells my team how much data is missing.",
          "Even if we estimate the missing value, only four measurements actually arrived. The coverage number matters."
        ]
      },
      {
        say: "What should the live report show when a whole window is missing?",
        options: [
          "Carry the previous average forward as the current reading.",
          "Hide the sensor’s row until the next sample arrives.",
          "Mark the reading unavailable, show the last sample time and flag the gap for the team."
        ],
        answer: 2,
        feedback: [
          "An old value can look reassuring when we have no idea what the current value is.",
          "If the row goes away, the team may never notice the outage.",
          "Now a missing signal stands out. Our operators can follow their existing procedures for a sensor outage."
        ]
      }
    ],
    outcome: "The report separates real zeroes from missing readings and displays how complete each window is.",
    prompt: "Write a test plan with one case for a true zero, one for a gap and one for an entirely missing window.",
    model: "For 0 and 20, expect an average of 10 with full coverage. For 20 and one missing reading, expect 20 with 50% coverage. For two missing readings, expect no average, 0% coverage and a visible signal warning."
  },
  {
    title: "The midnight outage",
    company: "Harbor Desk",
    role: "Sam • Incident lead",
    level: "Advanced",
    brief: "A release has disrupted a customer booking service. Reduce the impact, verify recovery and keep everyone informed.",
    stages: [
      {
        say: "At 00:05 we sent 20% of traffic to a new version. Errors rose from 1% to 12%. The old version has spare capacity. What now?",
        options: [
          "Restart every server together to clear any stale state.",
          "Pause the rollout, compare errors by version and check that routing back is safe.",
          "Leave the rollout running while we collect a full hour of traces."
        ],
        answer: 1,
        feedback: [
          "That would interrupt healthy traffic too. We can first isolate the version serving failed requests.",
          "The new version fails on 56% of requests. The old one is at 1%. There were no data changes and the old version can take the load.",
          "The next step would send half our traffic to the new release. That could expose even more customers."
        ]
      },
      {
        say: "We can change traffic instantly. Logs are saved and the old version still works. What should we do next?",
        options: [
          "Route traffic back to the healthy version and monitor both booking success and service errors.",
          "Keep 20% on the failing version until we know the exact line of code.",
          "Turn off booking for everyone and publish an incident report."
        ],
        answer: 0,
        feedback: [
          "Traffic is back on the old version. Errors fell to 1%, and test bookings are succeeding again.",
          "We have the logs we need to investigate separately. People are still losing bookings while we wait.",
          "We have a working version with enough capacity. I’d like to keep serving customers during the investigation."
        ]
      },
      {
        say: "The graphs look healthy for five minutes. Some customers reported a charge without a booking. What goes into our update?",
        options: [
          "Everything is fixed. Ask everyone to book again now.",
          "Tell people the new code caused a database outage.",
          "Report the restored service, say we’re checking affected charges and give a time for the next update."
        ],
        answer: 2,
        feedback: [
          "A second booking could lead to another charge. We still need to check the affected transactions.",
          "We’ve linked failures to a release, but we have no evidence that the database went down.",
          "That separates the recovery we measured from the customer impact we’re still checking. I’ll assign an owner to match charges to bookings."
        ]
      }
    ],
    outcome: "Service errors returned to baseline. A separate review is matching payments to bookings made during the incident.",
    prompt: "Write a customer update under 60 words. Include the known impact, current state, advice for affected customers and a specific next update time.",
    model: "Some booking attempts failed after 00:05 UTC. New bookings are working again. We’re checking payments that may lack a confirmation. If you were charged without a booking, please contact support with your reference before retrying. We’ll update you by 00:45 UTC."
  },
  {
    title: "The CEO’s dashboard",
    company: "Sprout Studio",
    role: "Ari • Chief executive",
    level: "Beginner",
    brief: "Two teams disagree about customer growth. Settle the definition and build a dashboard that supports a decision.",
    stages: [
      {
        say: "Marketing says we added 1,200 customers in May. Finance says 800. Can you build me one number?",
        options: [
          "Average the counts and show the midpoint as our best estimate.",
          "Use the finance count because it is smaller and more conservative.",
          "Ask what decision the number supports and how each team counts a customer."
        ],
        answer: 2,
        feedback: [
          "That would give me 1,000, but I couldn’t say what those people did.",
          "I might need the finance number. First I need to know what it counts.",
          "We’re deciding whether our trial helps people become paying users. Marketing counted new trials. Finance counted first payments from any signup month."
        ]
      },
      {
        say: "We want the share of May trial users who paid within 14 days. Everyone has had the full 14 days. Which groups belong in the calculation?",
        options: [
          "May trial users who paid within 14 days divided by all May trial users.",
          "All first payments in May divided by May trials.",
          "May trial users who paid at any time divided by all paying users."
        ],
        answer: 0,
        feedback: [
          "That follows the same people from trial to payment and gives each one the same amount of time.",
          "Some of those payments came from April trials. Late May trials could also pay in June.",
          "I want to know how many trial users convert. That denominator would answer a different question."
        ]
      },
      {
        say: "We found 420 unique May trial users who paid within 14 days out of 1,200 unique May trial users. April’s rate was 32%. What can we say?",
        options: [
          "The rate is 35%, so the new trial design caused an improvement.",
          "The rate is 35%, up 3 percentage points. Check changes in the audience before crediting the design.",
          "The rate is 66.7% because finance saw 800 first payments."
        ],
        answer: 1,
        feedback: [
          "The math is right. We also changed advertising in May, so we need more evidence about the cause.",
          "That gives me a clear comparison and a sensible next question. We can break it down by signup source.",
          "Those 800 payments include people outside our May trial group. We found only 420 who met both conditions."
        ]
      }
    ],
    outcome: "Ari has a clear 14-day conversion measure and a next step for investigating the change.",
    prompt: "Write the dashboard headline, one sentence defining the number and one question for the next meeting.",
    model: "May trial conversion reached 35%, up 3 percentage points from April. Of 1,200 people who started a trial in May, 420 made a first payment within 14 days. Did conversion improve within each advertising channel?"
  },
  {
    title: "A second continent",
    company: "Atlas Tickets",
    role: "Noor • Engineering director",
    level: "Advanced",
    brief: "A ticket platform is expanding overseas. Make browsing faster while preserving one confirmed owner per seat.",
    stages: [
      {
        say: "We have a week to improve a slow overseas launch. What should we measure before choosing a design?",
        options: [
          "Compare regional timings for browsing and booking, including the slowest 5% of requests.",
          "Calculate one worldwide average time for the entire site.",
          "Measure database storage growth and estimate next year’s capacity."
        ],
        answer: 0,
        feedback: [
          "For overseas visitors, 95% of catalog requests finish within 2.4 seconds. Booking takes 0.4 seconds at the same cutoff. Event images and descriptions dominate the wait.",
          "Most of our current users live near the original servers. A global average hides the overseas experience.",
          "That will help our budget, but I still won’t know which part of today’s customer journey is slow."
        ]
      },
      {
        say: "Descriptions change rarely. Two fans in different regions can click on the same seat at once. Which part should we move closer to fans first?",
        options: [
          "Copy the whole booking database to both regions and reconcile successful sales every hour.",
          "Cache images and descriptions near visitors. Keep seat reservations in a single system that checks availability and reserves in one step.",
          "Route every image and description through the seat reservation service."
        ],
        answer: 1,
        feedback: [
          "Both copies could sell seat B12 before they sync. We cannot issue two valid tickets for one seat.",
          "We can speed up browsing and keep one authority for each seat. A cached seat map can be a preview, with availability confirmed at booking.",
          "That would add traffic to the part of the system handling scarce seats, while images would still travel the full distance."
        ]
      },
      {
        say: "Our target is a catalog time below one second for 95% of visits and zero duplicate seats. How would you launch?",
        options: [
          "Switch every region at once and watch average page speed.",
          "Test the catalog in one region and expand when cache usage reaches 90%.",
          "Pilot a small share of traffic, race two buyers for one seat and track regional timing and duplicate bookings before expanding."
        ],
        answer: 2,
        feedback: [
          "An average can look fast while many visitors still wait. A global change also makes a mistake harder to contain.",
          "Cache usage helps us debug, but it doesn’t prove the target speed or the seat guarantee.",
          "In the pilot, 95% of visits loaded the catalog within 0.8 seconds. We saw no duplicate seats in 1,000 paired attempts. We’ll keep monitoring as we expand."
        ]
      }
    ],
    outcome: "The pilot met both targets in testing. Noor wants a gradual rollout with a clear stop condition.",
    prompt: "Write a short expansion plan that explains what is cached, which action stays centralized, what the pilot proved and when to pause.",
    model: "Serve event text and images close to fans. Confirm each seat through one reservation service. The pilot reached 0.8 seconds at the 95th percentile and found no duplicate seats in 1,000 races. Expand one region at a time. Pause on any duplicate or if the regional 95th percentile reaches one second."
  }
]
