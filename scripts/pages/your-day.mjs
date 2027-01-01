import { card, chart, keys, note, peek, rows, tags, todo, x0, you } from "./kit.mjs";

export default {
  id: "your-day",
  name: "Your day",
  hue: "ochre",
  pages: [
    {
      id: "planning",
      name: "Planning",
      line: "Say it, and it’s on your day.",
      title: "A Day Planner You Talk To — X0 Bot",
      h: "Your day, already in order.",
      p: "Say what’s coming, or photograph it. X0 puts it in its place, points out what clashes, and shows you the time you still have.",
      hero: [
        you("What’s my day like?"),
        `<div class="card">${peek("ochre", "a")}<p class="t">Today</p>${rows([
          ["9:00", "Standup"],
          ["11:00", "Dentist, Indiranagar"],
          ["12:30", "Free, two hours"],
          ["2:30", "Design review"],
          ["8:00", "Dinner at Maa’s"],
        ])}</div>`,
      ],
      uses: [
        [
          "Say it, it’s planned",
          "Three things in one breath is fine. You see the card before it’s saved.",
          you("Dentist Friday at five, and gym every Monday."),
          card(
            "",
            todo([
              [1, "Dentist", "Fri, 5 PM"],
              [1, "Gym", "Mondays, 7 AM"],
            ]),
          ),
        ],
        [
          "Photograph the school notice",
          "The dates come out, ready to add. A screenshot or a PDF works too.",
          card(
            "4 things from the school notice",
            todo([
              [1, "Sports day", "12 Nov"],
              [1, "Fees due", "15 Nov"],
              [0, "Costume", "Date?"],
            ]),
            keys("Add all"),
          ),
        ],
        [
          "Clashes, caught early",
          "Two things at once? You’re told, with three other times to pick from.",
          card("Dinner at 8. And dinner at 8.", tags(["Fri 8 PM", "Sat 1 PM", "Sun 8 PM"], 0)),
        ],
      ],
      say: [
        "Can I fit in a haircut this week?",
        "Move my dentist to Monday.",
        "Mom’s birthday, every year on 14 March.",
        "Take just this Friday’s class off.",
        "Link my work calendar.",
        "What’s tomorrow?",
      ],
      how: ["Say it, type it, or share a photo of it.", "See the card, with any clash already marked.", "Done. Undo is there if you change your mind."],
      know: [
        ["Can it show my work calendar?", "Yes: Google, Outlook or iCloud, through its private link. It only reads, and who else is invited isn’t kept."],
        ["Will it change my plan by itself?", "It adds what you share when the date is clear, with Undo. You can switch that off."],
        ["How far ahead can I see?", "Today and tomorrow in full, a week back, and up to eight weeks ahead."],
        ["Phone or computer?", "Both, with the same day on each."],
      ],
    },
    {
      id: "reminders",
      name: "Reminders",
      line: "It asks again until it’s done.",
      title: "Reminders That Ring Until It’s Done — X0 Bot",
      h: "It reminds. Then it rings.",
      p: "Answer a reminder right from the notification. Mark something “must not miss,” and it gets louder, then calls you, until somebody says done.",
      look: "black",
      hero: [
        `<div class="card">${peek("red", "a")}<p class="t">X0 is calling</p>${note("Your flight is at 6 AM. Anything you want me to do first?")}${keys("Answer", "Not now")}</div>`,
      ],
      uses: [
        ["Answered in one tap", "Done, or later. You never have to open the app.", card("Call the bank", note("Now"), keys("Done", "Later"))],
        [
          "Must not miss",
          "Medicine, a pickup, a flight. It won’t quietly give up.",
          card(
            "Medicine, 9 PM",
            rows([
              ["9:00", "A reminder"],
              ["9:05", "A louder one"],
              ["9:10", "X0 calls"],
            ]),
          ),
        ],
        [
          "One note about tomorrow",
          "In the evening, short. If you stop reading it, it stops coming.",
          card("Tomorrow", "<p>First: school drop, 8:30. Tonight: pack the costume. Two more.</p>"),
        ],
      ],
      say: [
        "Remind me to call the bank at four.",
        "Remind Mom about her medicine at nine every night.",
        "Don’t let me miss the 6 AM flight.",
        "Push it to later.",
        "Quiet from eleven to seven.",
        "That’s all.",
      ],
      how: ["Say what, and when.", "Switch on “must not miss” if it matters.", "Press done, and it’s over."],
      know: [
        ["Is it a real phone call?", "It rings in the app, like a call, and you can talk back. It doesn’t use your phone number."],
        ["Will it wake me up?", "Not in your quiet hours. You set them."],
        ["Can others see my lock screen?", "Amounts are never shown there, and anything about health just says “appointment.”"],
        ["Too many pings?", "Things close together come as one. You choose, one by one, what may ping you."],
      ],
    },
    {
      id: "bills",
      name: "Bills & debts",
      line: "Who owes what, to the last coin.",
      title: "Bills, Debts And Promises, Remembered — X0 Bot",
      h: "Who owes what, to the last coin.",
      p: "Bills with their dates. Money lent and borrowed. What people promised you, and by when. Say it once, ask any time.",
      hero: [
        you("Rahul owes me 500. He gave 200 back."),
        `<div class="card">${peek("pine", "l")}<p class="t">Rahul owes you 300</p>${rows([
          ["Lent", "500"],
          ["Given back", "200"],
        ])}</div>`,
      ],
      uses: [
        [
          "Bills, on the day",
          "It reminds you, and opens your own payment app. Next month’s is made by itself.",
          card("Electricity, 2,140", note("Due today"), keys("Pay", "Already paid")),
        ],
        [
          "Waiting on someone",
          "Say who promised what. On the day, the follow-up is written and waiting.",
          you("Rahul will send the numbers by Thursday."),
          card("Still waiting on Rahul", keys("Send", "Sorted")),
        ],
        [
          "Small things, lent and hidden",
          "The camera you lent. The drawer with the passport.",
          card(
            "",
            rows([
              ["Camera", "With Riya"],
              ["Passport", "Blue drawer"],
              ["Spare keys", "Next door"],
            ]),
          ),
        ],
      ],
      say: [
        "How much does Rahul owe me?",
        "Electricity, 2140, due on the 14th.",
        "Rent by the 5th, every month.",
        "I lent Riya my camera.",
        "The passport is in the blue drawer.",
        "We’re settled.",
      ],
      how: ["Say it the way you’d tell a friend.", "It’s kept exactly. The sums are counted, not guessed.", "Ask whenever you need it."],
      know: [
        ["Does X0 pay my bills?", "No. It opens your payment app with the bill filled in. You pay."],
        ["Will it chase my friends?", "Never by itself. It writes the message; you send it."],
        ["Can I keep passwords here?", "No. Passwords, PINs, one-time codes and card numbers are refused."],
        ["Who can see it?", "Only you."],
      ],
    },
    {
      id: "routines",
      name: "Routines",
      line: "Say it once. It happens every week.",
      title: "Routines That Run Themselves — X0 Bot",
      h: "Say it once. It happens every week.",
      p: "The Friday summary, the morning news, the check you keep forgetting. X0 does it on time, even with the app closed, and tells you how it went.",
      hero: [
        you("Every Friday at five, sum up my week."),
        `<div class="card">${peek("moss", "a")}<p class="t">Sum up my week</p>${rows([["Every Friday", "5 PM"]])}${keys("Save routine", "Change")}</div>`,
      ],
      uses: [
        [
          "Your morning, read for you",
          "The news you care about, or the weather somewhere that isn’t here.",
          you("Weekdays at nine, the top tech news."),
          x0("Five today. Start with the second one."),
        ],
        [
          "A check, all day long",
          "Every two hours, or as often as every fifteen minutes.",
          chart([
            ["8", 3],
            ["10", 5],
            ["12", 2],
            ["2", 6],
            ["4", 4],
            ["6", 7],
          ]),
        ],
        ["It still asks", "Anything that sends, deletes or pays waits for your yes, every time.", card("The weekly note to the team is ready", keys("Send it", "Not now"))],
      ],
      say: [
        "Every morning at eight, the weather in Lisbon.",
        "On the first of each month, list my subscriptions.",
        "Weekdays at six, what’s left for today.",
        "Make it Mondays instead.",
        "Pause that one.",
        "Run it now.",
      ],
      how: ["Say what, and how often.", "Check the card. Save it.", "The answer comes to you when it’s due."],
      know: [
        ["Does my phone have to be on?", "No. It runs without you, and the answer waits."],
        ["How many can I have?", "Twenty."],
        ["What if one fails?", "You’re told. After three in a row it pauses itself."],
        ["Is this a reminder?", "No. A reminder tells you to do it. A routine does it."],
      ],
    },
    {
      id: "errands",
      name: "Errands",
      line: "Three things in one breath.",
      title: "Several Jobs In One Sentence, Done For You — X0 Bot",
      h: "Three things in one breath.",
      p: "“Find it, put it in my calendar, and tell Riya.” X0 takes it as one job, does the steps by itself, asks once, and tells you once.",
      hero: [
        you("Find a dentist for Friday, put it on my calendar, and write to Riya with the address."),
        `<div class="card">${peek("moss", "a")}<p class="t">On it. I’ll tell you when it’s done.</p>${todo([
          [1, "Find a dentist for Friday"],
          [0, "Add it to your calendar"],
          [0, "Write to Riya"],
        ])}</div>`,
      ],
      uses: [
        ["You can leave", "Close the app. It carries on, and nothing pings you in between.", card("Working", note("Step 2 of 3"), keys("Stop"))],
        ["Every yes, together", "One message with all of them, not five interruptions.", card("Two things need you", keys("Yes to both", "One by one"))],
        [
          "Honest at the end",
          "What was done, what wasn’t, and why.",
          card(
            "Done, all but one",
            todo([
              [1, "Dentist, Friday at 4"],
              [1, "On your calendar"],
              [0, "Riya’s address is missing"],
            ]),
          ),
        ],
      ],
      say: [
        "Find a plumber for tomorrow and remind me an hour before.",
        "Check my week and draft a note to the team.",
        "Compare three hotels and share the best with Dev.",
        "Find the form, and tell me what I need for it.",
        "Stop that.",
        "How’s it going?",
      ],
      how: ["Say all of it, the way it comes to you.", "Answer once, if it needs a yes.", "Read what came of it."],
      know: [
        ["How big can it be?", "Up to six steps, and five jobs at a time."],
        ["Will it do something twice?", "No. If it isn’t sure something went through, it tells you to check."],
        ["Does it send things for me?", "What reaches other people waits for you."],
        ["Is this a routine?", 'No. An errand is once. For every week, see <a href="/products/routines">Routines</a>.'],
      ],
    },
    {
      id: "activity",
      name: "Activity",
      line: "What needs you. What’s done.",
      title: "See What Needs You And What X0 Has Done — X0 Bot",
      h: "What needs you. What’s done.",
      p: "One page for everything X0 is doing for you. What waits for your yes is on top, and you can answer it right there.",
      hero: [
        `<div class="card">${peek("ochre", "l")}<p class="t">Needs you</p>${rows([
          ["Electricity, last day today", "Pay"],
          ["Reply to the landlord", "Read"],
        ])}</div>`,
        card("In progress", rows([["Your film, shot 4 of 6", "3 min"]])),
        card("Coming up", rows([["Sum up my week", "5 PM"]])),
      ],
      uses: [
        ["Answer in the row", "You see every word of what you’re saying yes to.", card("Add Dev to Friday’s meeting?", keys("Yes", "No"))],
        ["Changed your mind?", "Most answers can be taken back for ten seconds.", card("Marked as paid", keys("Undo"))],
        [
          "A month of done",
          "And what didn’t finish says so.",
          card(
            "Earlier",
            todo([
              [1, "Made a table"],
              [1, "Found four flights"],
              [0, "Didn’t finish: the login page"],
            ]),
          ),
        ],
      ],
      say: ["What needs me?", "What did you do today?", "Is my film ready?", "Anything stuck?", "Show me last week.", "Undo that."],
      how: ["Open Activity.", "Answer what’s on top.", "The rest is taken care of."],
      know: [
        ["Where is it?", "The second tab on your phone, and in the window on your computer."],
        ["How far back does it go?", "Thirty days."],
        ["Will it ping me for everything?", "No. Only for what needs you, unless you say otherwise."],
        ["Is a payment made here?", "No. Pay opens your own payment app."],
      ],
    },
    {
      id: "family",
      name: "Family & friends",
      line: "Ask once. Somebody says yes.",
      title: "Plan And Share With Family And Friends — X0 Bot",
      h: "Ask once. Somebody says yes.",
      p: "Who picks up Kabir? Whose turn is it to water the plants? Ask your people in one line, and stop being the one who remembers everything.",
      hero: [
        you("Who can pick up Kabir on Wednesday?"),
        `<div class="card">${peek("plum", "a")}<p class="t">Kabir, Wednesday, 1 PM</p>${rows([
          ["Dadi", "Can’t"],
          ["Arjun", "I’ll do it"],
        ])}</div>`,
      ],
      uses: [
        [
          "Turns, kept fairly",
          "A reminder goes to whoever is next, the evening before.",
          card(
            "Water the plants",
            rows([
              ["This Sunday", "Arjun"],
              ["Next Sunday", "Rohan"],
              ["After that", "Arjun"],
            ]),
          ),
        ],
        ["Share the thing itself", "A list, a plan, a trip. Everyone sees the same one.", card("Goa, 12 to 15 January", note("Shared with Meera and Dev"))],
        ["If nobody answers", "It nudges quietly halfway, then tells you in time to fix it.", x0("Nobody has taken Wednesday yet. Ask Neha?")],
      ],
      say: [
        "Who can pick up Kabir on Wednesday?",
        "Arjun and Rohan take turns with the plants, every Sunday.",
        "Share the trip with everyone.",
        "Put milk on the family list.",
        "We split the rent on the first.",
        "Whose turn is it?",
      ],
      how: ["Make a space and invite your people.", "Ask in one line. You see it before it goes.", "The first yes settles it, and everybody knows."],
      know: [
        ["Do they need X0 Bot?", "Yes. Only people in your space are asked, and only inside the app."],
        ["Can they see everything of mine?", "Only what you share. Whoever runs the space sees no more than the others."],
        ["Can I leave?", "Any time. What you shared stops being shared."],
        ["Can I block someone?", "Yes, and report them."],
      ],
    },
    {
      id: "home-screen",
      name: "Home screen",
      line: "Answer without opening anything.",
      title: "Widgets, Lock Screen And Shortcuts For X0 — X0 Bot",
      h: "Answer without opening anything.",
      p: "A widget that knows what needs you, a button that starts listening, and a menu under the icon. X0, before you’ve opened X0.",
      hero: [
        `<div class="card">${peek("sand", "r")}<p class="t">Good evening, Aanya</p>${rows([
          ["School meeting, 9:30", "Fri"],
          ["Done this week", "4"],
        ])}${keys("Ask X0")}</div>`,
      ],
      uses: [
        ["Answer on the widget", "It asks, you tap, and you’re back to your day.", card("Round the total per item, or per order?", keys("Per item", "Per order"))],
        ["One press to talk", "Put the microphone on your iPhone’s Action button or in Control Center.", card("Action button", note("Dictate with X0"))],
        ["Under the icon", "Hold it, and choose.", card("", rows([["Ask"], ["Dictate"], ["New note"]]))],
      ],
      say: ["What needs me?", "Note: call the school.", "What’s next?", "Per item.", "Remind me at six.", "How’s the job going?"],
      how: ["Hold your home screen and add the X0 widget.", "Choose a size: small, medium or large.", "On an iPhone, add one to the lock screen too."],
      know: [
        ["Which phones?", "Android, and iPhone from iOS 17. The Action button and Control Center need iOS 18."],
        ["Can people read it on my locked phone?", "Private questions don’t show their words there."],
        ["Is it always up to date?", "It refreshes every few minutes, and when something needs you."],
        ["Can I pay from it?", "No. Paying and deleting always happen in the app."],
      ],
    },
  ],
};
