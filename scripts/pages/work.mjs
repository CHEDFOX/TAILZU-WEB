import { card, files, hum, keys, note, peek, rows, tags, todo, x0, you } from "./kit.mjs";

export default {
  id: "work",
  name: "Work",
  hue: "moss",
  pages: [
    {
      id: "mail",
      name: "Business mail",
      line: "Every customer, answered in your voice.",
      title: "Business Mail That Answers In Your Voice — X0 Bot",
      h: "Every customer gets an answer.",
      p: "Bring your domain. X0 sets up the mailbox, reads your website to learn the business, and writes a reply to each customer, ready for you or sent for you.",
      hero: [
        `<div class="card"><p class="t">Do you deliver to Pune?</p>${note("Asha, 11:48 PM")}</div>`,
        `<div class="card sheet">${peek("sea", "a")}<p>Hi Asha, yes, we do. Two days, and free over ₹1,000. Shall I keep one aside for you?</p>${keys("Send", "Change it")}</div>`,
      ],
      uses: [
        [
          "Some things always wait",
          "Money, complaints, legal matters, and anything it isn’t sure of stay drafts.",
          card(
            "Needs you",
            rows([
              ["A refund request", "Money"],
              ["A late order", "Complaint"],
            ]),
          ),
        ],
        ["Change it in a word", "It learns from what you change.", tags(["Shorter", "Warmer", "More formal", "Offer a call"], 1)],
        [
          "Sorted before you look",
          "Questions, orders, sales, bills. One line on each.",
          card(
            "This morning",
            rows([
              ["Questions", "6"],
              ["Orders", "3"],
              ["Partnerships", "1"],
            ]),
          ),
        ],
      ],
      say: [
        "Any customer emails waiting?",
        "Shorter, and offer a call.",
        "Say no, kindly.",
        "What needs me today?",
        "When it says “invoice,” move it to Billing.",
        "Draft only, don’t send.",
      ],
      how: [
        "Give your business name and domain.",
        "Add four records where you bought the domain. Each has a copy button and a live check.",
        "Choose: drafts for you, or sent by itself after a short wait.",
      ],
      know: [
        ["Do I need my own domain?", "Yes, one whose settings you can change. X0 doesn’t sell domains."],
        ["Does it pretend to be a person?", "Never. It writes for your business, and doesn’t claim to be anybody."],
        ["What if I answer first?", "Its reply is withdrawn. It waits two minutes and looks again before it sends."],
        ["What happens to my old mail?", "Pointing a domain here moves its new mail here. What you have stays where it is."],
      ],
    },
    {
      id: "meetings",
      name: "Meeting notes",
      line: "You talk. It writes it down.",
      title: "Meeting Notes, Decisions And To-Dos, Written For You — X0 Bot",
      h: "You talk. It writes it down.",
      p: "On a call, in a room, or with X0 in the meeting for you. Afterwards: what was said, what was decided, and who does what.",
      hero: [
        hum("talk", 72),
        `<div class="card">${peek("moss", "l")}<p class="t">Launch, 24 minutes</p>${note("Decided: we ship on Friday. The price stays.")}${todo([
          [1, "Send the deck", "Asha"],
          [0, "Book the photographer", "You"],
          [0, "Tell support", "Ravi"],
        ])}</div>`,
      ],
      uses: [
        ["On your computer", "Say “take notes.” Nobody has to join the call, and it knows you from the others.", you("Take notes."), x0("Taking notes now.")],
        [
          "In the call, for you",
          "Paste a Meet, Zoom, Teams or Webex link. It joins, listens, and answers when somebody asks.",
          card("Ravi", "<p>X0, what have we covered so far?</p>"),
          x0("Price, dates, and who tells support."),
        ],
        [
          "On the table",
          "Put your phone down between you. Up to an hour and a half, and who said what.",
          card(
            "Who said what",
            rows([
              ["Asha", "We start small"],
              ["Ravi", "And test it first"],
              ["You", "Friday, then"],
            ]),
          ),
        ],
      ],
      say: ["Take notes.", "Stop notes.", "What did we decide with Asha?", "Translate this into Hindi.", "Put my last notes in a Google Doc.", "X0, write that down."],
      how: ["Say “take notes,” paste a link, or put the phone on the table.", "Talk.", "Read it, tick things off, or send it to your team’s channel."],
      know: [
        ["Should I tell people?", "Yes. In a call, X0 says who it is and whom it’s taking notes for."],
        ["Is the sound kept?", "X0 keeps the words, not the sound. For a call it joins, the meeting service keeps its recording for seven days."],
        ["Which languages can I read it in?", "Eighteen. What was really said is always there too."],
        ["Does somebody have to let it in?", "Into a call, yes, like any guest."],
      ],
    },
    {
      id: "documents",
      name: "Documents",
      line: "Ask for the file. Get the file.",
      title: "Word, Excel And PowerPoint Files From A Sentence — X0 Bot",
      h: "Ask for the file. Get the file.",
      p: "A letter in Word, a sheet that adds up, five slides for Monday. Or hand it a long one, and ask what it says.",
      hero: [
        you("An invoice for 12 hours at 2,500, with a total."),
        `<div class="card">${peek("ash", "a")}<p class="t">Invoice, March</p><table><tr><th>Work</th><th>Hours</th><th>Amount</th></tr><tr><td>Design</td><td>12</td><td>₹30,000</td></tr><tr><td>Total</td><td></td><td>₹30,000</td></tr></table></div>`,
      ],
      uses: [
        [
          "Real files, not pictures",
          "They open in Word, Excel and PowerPoint, and the sums still work.",
          files([
            ["Leave letter", "Word"],
            ["Budget", "Excel"],
            ["Diwali offer", "Slides"],
          ]),
        ],
        ["Hand it the long one", "A PDF, a sheet, a photo of a letter. Ask what you need to know.", files([["Rental agreement", "PDF"]]), you("When can I leave without paying?")],
        ["Change it by saying so", "It makes a new one. The old one stays.", tags(["Change row three", "Make it shorter", "Add a total"], 0)],
      ],
      say: [
        "A leave letter in Word.",
        "Put these in Excel.",
        "Five slides on our Diwali offer.",
        "What’s the total in this sheet?",
        "Sum this up in five lines.",
        "Change row three.",
      ],
      how: ["Say what you need, or add a file.", "Open it from the chat.", "Say what to change, or send it on."],
      know: [
        ["How long can it be?", "About eight pages or three hundred rows at a time."],
        ["Does it change my original?", "No. You get a new file."],
        ["How long are files kept?", "Thirty days, unless you choose to keep them."],
        ["How many at once?", "Up to eight files with one question."],
      ],
    },
    {
      id: "research",
      name: "Research",
      line: "An answer, and where it came from.",
      title: "Research With Its Sources Shown — X0 Bot",
      h: "An answer, and where it came from.",
      p: "Ask about today. X0 searches, opens the pages and reads them, then tells you what they say and which one said it.",
      hero: [
        you("Which of these two phones lasts longer?"),
        `<div class="card">${peek("slate", "r")}<p>The second one, by about two hours. Both tests agree on that. They don’t agree on the camera. [1] [2]</p>${rows([
          ["1", "A battery test"],
          ["2", "A long review"],
        ])}</div>`,
      ],
      uses: [
        ["Read this for me", "Paste a link, and ask only for the part you need.", you("What’s the last date to apply?"), x0("30 June, 5 PM. It’s under “How to apply.”")],
        ["A quick one", "Weather, currencies, metro times, the news.", card("200 dollars", rows([["In rupees", "₹17,180"]]), note("Today’s reference rate"))],
        [
          "A deep one",
          "For a big decision: up to fifteen pages read, and the gaps checked.",
          card(
            "Fifteen pages read",
            todo([
              [1, "Prices"],
              [1, "Repairs"],
              [0, "No good source on noise"],
            ]),
          ),
        ],
      ],
      say: [
        "Compare these two and show where you got it.",
        "What are people complaining about?",
        "Summarise this article.",
        "Will it rain in Pune this weekend?",
        "Is there a student discount here?",
        "What changed this week?",
      ],
      how: ["Ask, or paste a link.", "It reads the pages, not just the titles.", "Press a source to check it yourself."],
      know: [
        ["What if it finds nothing?", "It says so. And if it couldn’t reach the web, it says that instead."],
        ["Can it read pages behind a login?", "No. Only what anybody can open."],
        ["Is it always right?", "No. That’s why the sources are there."],
        ["Is there a limit?", "Two hundred searches and thirty deep ones a day."],
      ],
    },
    {
      id: "connected-apps",
      name: "Connected apps",
      line: "Your calendar, docs and tasks, by asking.",
      title: "Use Your Calendar, Docs And Tasks By Asking — X0 Bot",
      h: "Your apps, one sentence away.",
      p: "Connect the ones you already use. X0 looks things up when you ask, and shows you every change, word for word, before it makes it.",
      hero: [
        you("Find me 30 free minutes on Friday, and put Dev in it."),
        `<div class="card">${peek("clay", "l")}<p class="t">Add to Google Calendar?</p>${rows([
          ["Catch up with Dev", "Fri, 3:30"],
          ["Guest", "Dev gets an invite"],
        ])}${keys("Add it", "Not now")}</div>`,
      ],
      uses: [
        [
          "Connect these",
          "More are added over time. The app always has the current list.",
          card(
            "",
            rows([
              ["Google Calendar", "Docs"],
              ["Google Tasks", "Sheets"],
              ["Google Forms", "Notion"],
              ["Linear", "Todoist"],
              ["Google Classroom", "Reads only"],
            ]),
          ),
        ],
        ["Open these, filled in", "Nothing to connect. X0 writes it, you press the last button.", tags(["WhatsApp", "Gmail", "Maps", "Uber", "UPI", "Spotify"])],
        [
          "You set how far it goes",
          "For each app, and you can disconnect it any time.",
          card(
            "Google Sheets",
            todo([
              [0, "Read only"],
              [0, "Draft for me"],
              [1, "Act, asking first"],
            ]),
          ),
        ],
      ],
      say: [
        "What’s on my calendar tomorrow?",
        "Add “pay rent” to my tasks for the 5th.",
        "Add ₹20, chai, to my Expenses sheet.",
        "What’s due in Classroom this week?",
        "Create an issue for the login bug.",
        "Tell Riya on WhatsApp I’m running late.",
      ],
      how: ["Open Connected apps and sign in to one.", "Choose how far it may go.", "Ask."],
      know: [
        ["Does it read my email?", "No. It writes one and opens it in Gmail for you to send."],
        ["Can it see all my Google files?", "No. Only the Docs, Sheets and Forms it made itself."],
        ["Will it send or delete by itself?", "Never. Deleting and paying ask every single time."],
        ["What do you do with what it reads?", 'It’s used to answer you. <a href="/privacy">The privacy page</a> says exactly how.'],
      ],
    },
  ],
};
