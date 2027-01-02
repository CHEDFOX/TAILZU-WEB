import { art, box, card, keys, note, rows, tags, todo } from "./kit.mjs";

export default {
  id: "work",
  name: "Work",
  hue: "moss",
  pages: [
    {
      id: "mail",
      name: "Business mail",
      line: "Every customer, answered in your voice.",
      title: "Business Mail That Answers Customers For You — X0 Bot",
      h: "Every customer gets an answer.",
      p: "Bring your domain. X0 sets up the mailbox, reads your website to learn the business, and writes the replies.",
      who: "Asha asks, 11:48 PM",
      say: "Do you deliver to Pune?",
      does: [
        ["Sees a question, not a complaint", "A complaint would wait for you"],
        ["Finds your delivery page", "Pune, two days, free over ₹1,000"],
        ["Writes it the way you do", "Short, warm, first names"],
        ["Waits two minutes, in case you answer first", "Then it looks again, and sends"],
      ],
      get: [card("Re: Delivery", "<p>Hi Asha, yes, we do. Two days, and free over ₹1,000. Shall I keep one aside for you?</p>", keys("Send", "Change it"))],
      ex: [
        ["What needs me today?", "Money, complaints and legal matters always wait for you.", art("waiting", "full")],
        ["Shorter, and offer a call.", "Change it in a word. It learns from that.", box("Hi Ravi, yes. Easier by phone? I’m free at four.", "Draft")],
        ["When it says “invoice,” move it to Billing.", "Sorted before you look.", art("sorted", "full")],
      ],
      short: [
        ["Your voice", "It learns from every word you change."],
        ["Always yours", "Money, complaints and legal matters wait for you."],
        ["4 records", "Bring your own domain. Each one has a live check."],
      ],
      know: [
        ["Do I need my own domain?", "Yes. You add four records, each with a copy button and a live check."],
        ["Does it pretend to be a person?", "Never. It writes for your business."],
        ["Does it send by itself?", "Only if you choose that. Otherwise you get drafts."],
      ],
    },
    {
      id: "meetings",
      name: "Meeting notes",
      line: "You talk. It writes it down.",
      title: "Meeting Notes, On A Call Or Across A Table — X0 Bot",
      h: "You talk. It writes it down.",
      p: "On a call, in a room, or with X0 there for you. Afterwards: what was decided, and who does what.",
      say: "Take notes.",
      does: [
        ["Listens, and tells voices apart", "You, Asha, Ravi"],
        ["Separates deciding from chatting", "One decision, in 24 minutes"],
        ["Puts a name on every job", "Three jobs. One is yours"],
      ],
      get: [
        card(
          "Launch, 24 minutes",
          "<p>Decided: we ship on Friday. The price stays.</p>",
          todo([
            [1, "Send the deck", "Asha"],
            [0, "Book the photographer", "You"],
            [0, "Tell support", "Ravi"],
          ]),
        ),
      ],
      ex: [
        ["Go to the three o’clock for me.", "Paste a Meet, Zoom, Teams or Webex link. It joins as your guest.", art("callgrid", "full")],
        ["What did we decide with Asha?", "Ask weeks later. It finds the line.", art("transcript", "full")],
        [
          "Put it in a Google Doc.",
          "Or in your team’s channel, or in Hindi.",
          tags(["Google Doc", "Channel", "हिन्दी", "Español"], 0),
          card("Launch, 12 January", note("In your Google Docs")),
        ],
      ],
      short: [
        ["Who does what", "A name on every job. Decisions kept apart."],
        ["4 services", "Meet, Zoom, Teams and Webex, as your guest."],
        ["18 languages", "To read it in. What was said stays, too."],
      ],
      know: [
        ["Should I tell people?", "Yes. In a call, X0 says who it is and whom it’s for."],
        ["Is the sound kept?", "X0 keeps the words. For a call it joins, the meeting service keeps its recording for seven days."],
        ["In a room?", "Put your phone on the table. Up to an hour and a half."],
      ],
    },
    {
      id: "documents",
      sample: "Samples, made for this page",
      name: "Documents",
      line: "Ask for the file. Get the file.",
      title: "Word, Excel And Slides From One Sentence — X0 Bot",
      h: "Ask for the file. Get the file.",
      p: "A letter in Word, a sheet that adds up, slides for Monday. Or hand it a long one, and ask what it says.",
      say: "Leave on Friday, my sister’s wedding. In Word.",
      does: [
        ["Writes it, politely", "Friday, the wedding, back on Monday"],
        ["Lays it out as a letter", "Date, greeting, your name at the end"],
        ["Gives you a real Word file", "Open it, change it, print it"],
      ],
      get: [art("letter", "print")],
      ex: [
        ["Put last month’s sales in Excel.", "The sums still work when you open it.", art("sheet-sum", "wide")],
        ["Five slides on our Diwali offer.", "For PowerPoint. Change a word, or all of them.", art("slide-1", "wide")],
        ["What does this contract say about leaving?", "Hand it forty pages. Ask for one line.", art("lease", "full")],
      ],
      short: [
        ["Real files", "Word, Excel, PowerPoint. Open, change, print."],
        ["8 files", "Hand them over at once, with one question."],
        ["A new copy", "Your original is never changed."],
      ],
      know: [
        ["How long can it be?", "About eight pages, or three hundred rows at a time."],
        ["Does it change my original?", "No. You get a new file."],
        ["How long are files kept?", "Thirty days, unless you keep them."],
      ],
    },
    {
      id: "research",
      name: "Research",
      line: "An answer, and where it came from.",
      title: "Answers From The Web, With Their Sources — X0 Bot",
      h: "An answer, and where it came from.",
      p: "X0 searches, opens the pages and reads them, then tells you what they say and which one said it.",
      say: "Which of these two phones lasts longer?",
      does: [
        ["Searches for real tests", "Not what the makers say"],
        ["Opens and reads the pages", "All of it, not just the first lines"],
        ["Compares what they measured", "11.6 hours against 13.7"],
        ["Says where they disagree", "Here, both tests agree"],
      ],
      get: [art("battery", "full")],
      ex: [
        ["What’s the last date to apply?", "Paste a link. Ask only for your part.", art("clipping", "full")],
        [
          "Should we open a second shop?",
          "A deep one reads up to fifteen pages, and checks the gaps.",
          card(
            "Before you decide",
            rows([
              ["Rents, last two years", "4 pages"],
              ["Who closed, and why", "6 pages"],
              ["Couldn’t find", "Sunday visitors"],
            ]),
          ),
        ],
        ["Will it rain on Saturday?", "Quick ones come quickly.", art("sky", "full")],
      ],
      short: [
        ["15 pages", "A deep one reads up to that many, in full."],
        ["Sources", "It tells you what they say, and which one said it."],
        ["No guess", "If it couldn’t get through, it says so."],
      ],
      know: [
        ["What if it finds nothing?", "It says so."],
        ["Is it always right?", "No. That’s why the sources are there."],
        ["Pages behind a login?", "No. Only what anybody can open."],
      ],
    },
    {
      id: "connected-apps",
      name: "Connected apps",
      line: "Your calendar, docs and tasks, by asking.",
      title: "Google Calendar, Docs, Notion, GitHub And More, By Asking — X0 Bot",
      h: "Your apps, one sentence away.",
      p: "X0 looks things up when you ask, and shows you every change, word for word, before it makes it.",
      say: "Find 30 free minutes on Friday, and put Dev in it.",
      does: [
        ["Opens your Google Calendar", "Only to look, so far"],
        ["Finds 3:30, free", "Between two meetings"],
        ["Shows you the invite first", "Word for word"],
        ["Adds it on your yes", "Friday, 3:30, with Dev"],
      ],
      get: [art("slot", "full")],
      ex: [
        ["Add 20, chai, to my Expenses sheet.", "One line, in the right row.", art("expenses", "full")],
        [
          "What’s due in Classroom this week?",
          "It reads, so you don’t have to look.",
          card(
            "Due",
            rows([
              ["Physics, chapter 4", "Wed"],
              ["Essay, one page", "Fri"],
            ]),
          ),
        ],
        ["Tell Riya I’m running late.", "On WhatsApp: it opens filled in, you press send.", box("Running ten minutes late. Start without me!", "WhatsApp, to Riya")],
      ],
      short: [
        ["Word for word", "Every change is shown before it’s made."],
        ["Your limits", "Set how far it goes, app by app."],
        ["Always asks", "Before deleting or paying. Every single time."],
      ],
      know: [
        ["Does it read my email?", "No. It writes one and opens it in Gmail for you to send."],
        ["Can it see all my Google files?", "No. Only the Docs, Sheets and Forms it made itself."],
        ["Will it delete by itself?", "Never. Deleting and paying ask every single time."],
      ],
    },
  ],
};
