import { art, card, keys, note, rows, tags, todo, x0 } from "./kit.mjs";

export default {
  id: "your-day",
  name: "Your day",
  hue: "ochre",
  pages: [
    {
      id: "planning",
      name: "Planning",
      line: "Say it, and it’s on your day.",
      title: "Plan Your Day By Saying It — X0 Bot",
      h: "Your day, already in order.",
      p: "Say what’s coming, or photograph it. X0 puts it in its place and points out what clashes.",
      say: "Dentist Tuesday at eleven, dinner at Maa’s at eight, and where does the gym fit?",
      does: [
        ["Hears three things, not one", "Dentist, dinner, gym"],
        ["Sees the design review at 11:30", "It clashes with the dentist"],
        ["Asks, then moves it to 2:30", "From three times that are free"],
        ["Finds a free hour for the gym", "5:30 to 6:30, before dinner"],
      ],
      get: [art("dayline", "full")],
      ex: [
        ["Add this.", "A photo of the school notice is enough.", art("notice", "full")],
        [
          "Take just this Friday’s class off.",
          "One week changes. The rest stays.",
          card(
            "Pottery, Fridays at six",
            rows([
              ["16 January", "Off"],
              ["23 January", "On"],
              ["30 January", "On"],
            ]),
          ),
        ],
        [
          "Link my work calendar.",
          "See it beside your own. It only reads.",
          tags(["Google", "Outlook", "iCloud"], 0),
          card(
            "Today, both",
            rows([
              ["Standup", "Work"],
              ["Dentist", "You"],
            ]),
          ),
        ],
      ],
      more: [
        ["You see it first", "The card comes before anything is saved."],
        ["A PDF, a screenshot", "The dates come out, ready to add."],
        ["Clashes, caught early", "With three other times to pick from."],
      ],
      know: [
        ["Will it change my plan by itself?", "Only what you share with a clear date, and with Undo. You can switch that off."],
        ["How far ahead?", "Today and tomorrow in full, and up to eight weeks."],
        ["Phone or computer?", "Both, with the same day on each."],
      ],
    },
    {
      id: "reminders",
      name: "Reminders",
      line: "It asks again until it’s done.",
      title: "Reminders That Ask Again Until It’s Done — X0 Bot",
      h: "It reminds. Then it rings.",
      p: "Answer from the notification. Mark something “must not miss,” and it gets louder until somebody says done.",
      say: "Don’t let me miss the 6 AM flight.",
      does: [
        ["4:00, a reminder", "On your phone, like any other"],
        ["4:05, a louder one", "You haven’t said done"],
        ["4:10, it calls you in the app", "Your screen lights up, and it rings"],
        ["You say done, and it stops", "“I’m up” counts"],
      ],
      get: [art("ringing", "full")],
      ex: [
        ["Remind Mom about her medicine at nine.", "She answers. You can stop wondering.", art("pills", "full")],
        ["Push it to later.", "One tap, without opening anything.", card("Call the bank", note("Now"), keys("Done", "In an hour"))],
        ["Quiet from eleven to seven.", "Only what must not be missed gets through.", art("quiet", "full")],
      ],
      more: [
        ["It won’t quietly give up", "Medicine, a pickup, a flight."],
        ["One note about tomorrow", "In the evening, short."],
        ["Stopped reading it?", "Then it stops coming."],
      ],
      know: [
        ["Is it a real phone call?", "It rings in the app, like a call, and you can talk back."],
        ["Who sees my lock screen?", "Amounts never show there. Health just says “appointment.”"],
        ["Too many pings?", "Things close together come as one. You choose what may ping."],
      ],
    },
    {
      id: "bills",
      name: "Bills & debts",
      line: "Who owes what, to the last coin.",
      title: "Bills, Debts And Who Owes What — X0 Bot",
      h: "Who owes what, to the last coin.",
      p: "Bills with their dates, money lent and borrowed, and what people promised you. Say it once, ask any time.",
      say: "Rahul owes me 500. He gave 200 back.",
      does: [
        ["Finds Rahul", "You lent him 500 on 4 January"],
        ["Writes down both amounts", "500 out, 200 back"],
        ["Counts. It doesn’t guess", "300 still to come"],
      ],
      get: [
        card(
          "Rahul owes you 300",
          rows([
            ["Lent, 4 January", "500"],
            ["Given back, today", "200"],
            ["Still to come", "300"],
          ]),
          keys("Settled", "Remind Rahul"),
        ),
      ],
      ex: [
        ["Electricity, 2,140, due on the 14th.", "On the day, it opens your own payment app.", art("bill", "full")],
        [
          "Rahul said he’d send the numbers by Thursday.",
          "On the day, the follow-up is written.",
          card("Still waiting on Rahul", "<p>Hi Rahul, any luck with the numbers?</p>", keys("Send", "Give him a day")),
        ],
        ["Where did I put the passport?", "The blue drawer. You told it in October.", art("drawer", "full")],
      ],
      more: [
        ["Next month’s bill", "It’s made by itself."],
        ["Small things, lent and hidden", "The camera you lent. The drawer with the passport."],
        ["Only you can see it", "Rahul doesn’t."],
      ],
      know: [
        ["Does X0 pay my bills?", "No. It opens your payment app with the bill filled in. You pay."],
        ["Will it chase my friends?", "Never by itself. It writes, you send."],
        ["Can I keep passwords here?", "No. Passwords, PINs and card numbers are refused."],
      ],
    },
    {
      id: "routines",
      name: "Routines",
      line: "Say it once. It happens every week.",
      title: "Routines That Run Without You — X0 Bot",
      h: "Say it once. It happens every week.",
      p: "The Friday summary, the morning news, the check you keep forgetting. On time, even with the app closed.",
      say: "Every Friday at five, sum up my week.",
      does: [
        ["Saves it: Fridays, 5 PM", "In your own time zone"],
        ["Runs by itself, phone off or on", "You can be on a plane"],
        ["Brings you the answer", "14 things done, most on Wednesday"],
      ],
      get: [art("week", "full")],
      ex: [
        ["Weekdays at eight, the top tech news.", "Read for you, so you can skip most of it.", art("front", "full")],
        [
          "Every two hours, is the site up?",
          "As often as every fifteen minutes.",
          card(
            "Your site",
            rows([
              ["8:00", "Up"],
              ["10:00", "Up"],
              ["12:00", "Slow, 4 s"],
            ]),
          ),
        ],
        ["On the first, list my subscriptions.", "Once a month, no surprises.", art("subs", "full")],
      ],
      more: [
        ["Your morning, read for you", "The news you care about, or the weather somewhere else."],
        ["Up to twenty", "Each with its own day and hour."],
        ["Not a reminder", "A reminder tells you to do it. A routine does it."],
      ],
      know: [
        ["Does my phone have to be on?", "No. It runs without you, and the answer waits."],
        ["Does it still ask?", "Yes. Anything that sends, deletes or pays waits for you."],
        ["What if one fails?", "You’re told. After three in a row, it pauses itself."],
      ],
    },
    {
      id: "errands",
      name: "Errands",
      line: "Three things in one breath.",
      title: "Hand Over A Whole Errand In One Sentence — X0 Bot",
      h: "Three things in one breath.",
      p: "X0 takes it as one job, does the steps in order, asks you once, and tells you once.",
      say: "Find a dentist for Friday, put it on my calendar, and write to Riya with the address.",
      does: [
        ["Finds three, open on Friday", "It reads their pages, not their ads"],
        ["Picks the closest, 4:30 PM", "12, Hill Road, eleven minutes away"],
        ["Adds it to your calendar", "Friday, 4:30"],
        ["Writes the note to Riya", "With the address. You press send"],
      ],
      get: [art("dentist", "full")],
      ex: [
        ["Compare three hotels. Share the best with Dev.", "You see why it picked that one.", art("hotel", "full")],
        [
          "How’s it going?",
          "Ask any time. Otherwise it stays quiet.",
          card(
            "Step 3 of 4",
            todo([
              [1, "Found the form"],
              [1, "Listed what you need"],
              [0, "Looking for your old one"],
            ]),
          ),
        ],
        [
          "What came of it?",
          "Done, not done, and why.",
          card(
            "Plumber, tomorrow",
            todo([
              [1, "Found one, 10 AM"],
              [1, "Reminder at 9"],
              [0, "Couldn’t reach the landlord"],
            ]),
          ),
        ],
      ],
      more: [
        ["Every yes, together", "One message with all of them, not five interruptions."],
        ["Honest at the end", "What was done, what wasn’t, and why."],
        ["Every week?", 'Then it’s a routine. See <a href="/products/routines">Routines</a>.'],
      ],
      know: [
        ["How big can it be?", "Up to six steps, and five jobs at a time."],
        ["Can I close the app?", "Yes. It carries on without you."],
        ["Will it do something twice?", "No. If it isn’t sure, it tells you to check."],
      ],
    },
    {
      id: "activity",
      name: "Activity",
      line: "What needs you. What’s done.",
      title: "One Page For Everything X0 Is Doing — X0 Bot",
      h: "What needs you. What’s done.",
      p: "One page for everything X0 is doing. What waits for your yes is on top, and you answer it right there.",
      say: "What needs me?",
      does: [
        ["Puts what waits on top", "The electricity bill, last day today"],
        ["Shows what’s under way", "Your film, shot 4 of 6"],
        ["Files away what’s done", "Kept for thirty days"],
      ],
      get: [
        card(
          "Needs you",
          rows([
            ["Electricity, last day today", "Pay"],
            ["Reply to the landlord", "Read"],
          ]),
        ),
        card("In progress", rows([["Your film, shot 4 of 6", "3 min"]])),
      ],
      ex: [
        ["Add Dev to Friday’s meeting.", "You see what you’re saying yes to.", card("Add Dev to Friday’s meeting?", rows([["Design review", "Fri, 2:30"]]), keys("Yes", "No"))],
        ["Undo that.", "Most answers can be taken back for ten seconds.", card("Marked as paid", keys("Undo, 8 seconds"))],
        ["What did you do this month?", "Everything it finished, day by day.", art("month", "full")],
      ],
      more: [
        ["Answer in the row", "You see every word of what you’re saying yes to."],
        ["Didn’t finish?", "It says so."],
        ["Pay opens your own app", "No payment is made here."],
      ],
      know: [
        ["Where is it?", "The second tab on your phone, and in the window on your computer."],
        ["Will it ping me for everything?", "Only for what needs you, unless you say otherwise."],
        ["How far back does it go?", "Thirty days."],
      ],
    },
    {
      id: "family",
      name: "Family & friends",
      line: "Ask once. Somebody says yes.",
      title: "Ask The Whole Family Once — X0 Bot",
      h: "Ask once. Somebody says yes.",
      p: "Ask your people in one line, and stop being the one who remembers everything.",
      say: "Who can pick up Kabir on Wednesday?",
      does: [
        ["Asks the family space", "Dadi, Arjun and Maa, in one line"],
        ["Nudges, quietly, halfway", "Only whoever hasn’t answered"],
        ["Takes the first yes", "Arjun, after six minutes"],
        ["Tells everybody it’s settled", "Nobody else has to reply"],
      ],
      get: [
        card(
          "Kabir, Wednesday, 1 PM",
          rows([
            ["Dadi", "Can’t"],
            ["Arjun", "I’ll do it"],
            ["Maa", "Told"],
          ]),
          note("Settled in 6 minutes"),
        ),
      ],
      ex: [
        ["Arjun and Rohan take turns with the plants.", "Whoever is next hears the evening before.", art("plant", "full")],
        ["Put milk on the family list.", "Everyone sees the same one.", art("fridge", "full")],
        ["What if nobody answers?", "You’re told in time to fix it.", x0("Nobody has said yes yet, and it’s two hours to go. Ask Dadi’s neighbour?")],
      ],
      more: [
        ["Share the thing itself", "A list, a plan, a trip. Everyone sees the same one."],
        ["No boss in the space", "Whoever runs it sees no more than the others."],
        ["Not kind?", "Block them, and report them."],
      ],
      know: [
        ["Do they need X0 Bot?", "Yes. Only people in your space are asked."],
        ["What can they see?", "Only what you share."],
        ["Can I leave?", "Any time. What you shared stops being shared."],
      ],
    },
    {
      id: "home-screen",
      name: "Home screen",
      line: "Answer without opening anything.",
      title: "Widgets, One Press To Talk And A Menu Under The Icon — X0 Bot",
      h: "Answer without opening anything.",
      p: "A widget that knows what needs you, and a button that starts listening.",
      say: "Hold the home screen. Add X0.",
      does: [
        ["Shows the one thing that needs you", "“Who picks up Kabir at four?”"],
        ["You tap an answer", "“I will.” Nothing opens"],
        ["It carries on, you go back", "The family hears that it’s you"],
      ],
      get: [art("phone-home", "phone")],
      ex: [
        ["Press the side button, and talk.", "On an iPhone: the Action button, or Control Center.", art("side", "full")],
        ["Hold the icon.", "Four things, one press away.", card("", rows([["Ask"], ["Dictate"], ["New note"], ["What needs me"]]))],
        ["Small, medium or large?", "As much of your day as you like.", art("widgets", "full")],
      ],
      more: [
        ["Always fresh", "Every few minutes, and when something needs you."],
        ["Back to your day", "You tap, and that’s all."],
        ["Under the icon", "Hold it, and choose."],
      ],
      know: [
        ["Which phones?", "Android, and iPhone from iOS 17. The buttons need iOS 18."],
        ["Can others read it?", "On a locked phone, private questions don’t show their words."],
        ["Can I pay from it?", "No. Paying and deleting always happen in the app."],
      ],
    },
  ],
};
