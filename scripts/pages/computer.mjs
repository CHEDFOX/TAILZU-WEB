import { cap, card, draw, files, keys, note, peek, rows, tags, todo, x0, you } from "./kit.mjs";

const LOUD = `<span class="ring">Export</span>`;

export default {
  id: "your-computer",
  name: "Your computer",
  hue: "slate",
  pages: [
    {
      id: "computer",
      name: "Do it for me",
      line: "Say it, and watch it happen.",
      title: "Say It And Your Computer Does It — X0 Bot",
      h: "Say it. Watch it happen.",
      p: "Opening, clicking, filling in, sending. X0 uses your apps and websites the way you do, on your own screen, and stops before anything that matters.",
      hero: [
        you("Tell the design channel the drawings are ready."),
        `<div class="card">${peek("red", "l")}${todo([
          [1, "Open the team chat"],
          [1, "Find the design channel"],
          [0, "Send “The drawings are ready.”"],
        ])}${keys("Send it", "Not now")}</div>`,
      ],
      uses: [
        [
          "Whole jobs",
          "“Write a leave letter for Friday” ends with a letter, not with Word open.",
          you("Fill this form with my details."),
          card("Eleven boxes filled", note("Two left for you: signature, and card")),
        ],
        [
          "The computer itself",
          "Volume, light, sleep, screenshots. Anything big gives you five seconds to say no.",
          tags(["Volume to 40", "Dark mode", "Lock it", "Shut down in ten minutes"], 1),
        ],
        ["Your turn, when it’s yours", "Passwords, codes, cards and “are you human” are always yours.", card("Your turn", "<p>Sign in, and I’ll carry on.</p>")],
      ],
      say: ["Turn on captions.", "Shut down in ten minutes.", "Reply saying I’m running late.", "Next song.", "Open the PDF I got yesterday.", "Book this slot."],
      how: ["Press Alt twice, and talk.", "Watch it work. Esc stops it, any time.", "Say yes when it asks."],
      know: [
        ["Windows or Mac?", "Both. Not on Linux yet."],
        ["Can it see my bank?", "It won’t look at banking, payment, password, tax or health apps and sites."],
        ["Will it buy things?", "It never pays by itself."],
        ["Does it work in every app?", "In most. When it can’t, it says so and stops."],
      ],
    },
    {
      id: "files",
      name: "Files",
      line: "Find it. Sort it. Undo it.",
      title: "Find, Sort And Rename Files By Asking — X0 Bot",
      h: "Find it. Sort it. Undo it.",
      p: "The desktop you’ve been avoiding, the download you can’t find, two hundred screenshots. Say what you want done, and put it back if you don’t like it.",
      look: "wide",
      hero: [
        you("Tidy my desktop."),
        `<div class="card">${peek("ash", "a")}<p class="t">18 files, 3 folders</p>${files([
          ["Photos", "9"],
          ["Home", "4"],
          ["Work", "5"],
        ])}${keys("Keep it", "Undo")}</div>`,
      ],
      uses: [
        ["Found, by what it is", "You don’t need its name.", you("The PDF from the landlord."), card("", rows([["Lease 2026.pdf", "Downloads"]]))],
        [
          "Hundreds at once",
          "Move, rename or sort up to five hundred files in one go.",
          card(
            "Screenshots, renamed",
            rows([
              ["IMG 4471", "Receipt, 3 March"],
              ["IMG 4472", "Receipt, 9 March"],
            ]),
          ),
        ],
        ["Put back, just like that", "The last ten jobs can be undone.", you("Undo that."), x0("Done. Everything’s where it was.")],
      ],
      say: ["Find my resume.", "Sort my Downloads.", "All the screenshots into one folder.", "Call this “March invoice.”", "Bin the old installers.", "Undo that."],
      how: ["Press Alt twice, and say it.", "Watch it happen. Anything big asks first.", "Changed your mind? Say “undo that.”"],
      know: [
        ["Does it read my files?", "To move and name them, it looks at names, kinds and dates."],
        ["Can it delete for good?", "It only puts things in the bin. To get them back, open the bin yourself."],
        ["Which folders?", "The ones you can open on your computer. From a Mac App Store copy, only Downloads."],
        ["Is my desktop sent anywhere?", "Only what’s needed to answer you, like the names of files."],
      ],
    },
    {
      id: "on-your-screen",
      name: "On your screen",
      line: "Where’s that button? There.",
      title: "Ask About Anything On Your Screen — X0 Bot",
      h: "Where’s that button? There.",
      p: "Ask about whatever you’re looking at. X0 puts a ring round the button, explains the error, reads the chart, or draws it for you on a board.",
      look: "wide",
      hero: [
        you("Where’s export?"),
        `<div class="card bar">${peek("sea", "l")}<p class="tools"><span>File</span><span>Edit</span><span>View</span>${LOUD}<span>Help</span></p></div>`,
        x0("Top right. Choose PDF if it’s for printing."),
      ],
      uses: [
        [
          "What does this mean?",
          "An error, a clause, a graph, a few seconds of a video.",
          card("Error 0x80070005", note("Access is denied.")),
          x0("It can’t write to that folder. Save it in Documents."),
        ],
        [
          "Learn it on a board",
          "It draws while it talks, one step at a time.",
          draw(240, 128, [
            "M120 112V60",
            "M120 78c-16-4-26-14-28-30 18 0 28 10 28 30z",
            "M120 70c16-4 26-14 28-30-18 0-28 10-28 30z",
            '<circle cx="196" cy="28" r="12"/>',
            "M184 40l-20 12M172 34l-20 8",
            "M76 112h88",
            '<text x="44" y="60">Light</text>',
            '<text x="52" y="100">Water</text>',
            "M64 54l18 4M76 96l34 6",
          ]),
        ],
        [
          "Draw over anything",
          "A circle, an arrow, a hat on your boss’s slide.",
          draw(240, 120, [
            '<rect class="g" x="40" y="24" width="160" height="80" rx="8"/>',
            "M92 64c0-14 14-22 30-22s28 8 28 22-12 22-28 22-30-8-30-22z",
            "M176 96l-22-18m2 14-2-14 14 2",
          ]),
        ],
      ],
      say: [
        "What does this error mean?",
        "What’s this graph saying?",
        "Explain photosynthesis with a drawing.",
        "Draw a box around Save.",
        "What’s happening in this video?",
        "Don’t speak, just show me.",
      ],
      how: ["Press Alt twice, and ask.", "It answers out loud, and points.", "Say “clear it” when you’re done."],
      know: [
        ["Is it always looking?", "No. Only when you ask, and only when the question needs it."],
        ["What won’t it look at?", "Banking, payments, passwords, tax, health and insurance."],
        ["Are pictures of my screen kept?", "No. They’re used to answer you."],
        ["Windows or Mac?", "Both."],
      ],
    },
    {
      id: "from-your-phone",
      name: "From your phone",
      line: "Your laptop, from anywhere.",
      title: "Ask Your Computer From Your Phone — X0 Bot",
      h: "Your laptop, from anywhere.",
      p: "You’re on the train and the file is at home. Ask your phone. Your computer does it, and the answer comes back to the same chat.",
      hero: [
        you("How much space is left on my laptop?"),
        `<div class="card">${peek("slate", "r")}<p class="t">Home laptop</p>${rows([
          ["Free", "41 GB"],
          ["Biggest folder", "Old videos, 96 GB"],
        ])}</div>`,
      ],
      uses: [
        ["It waits for your computer", "If it’s off, the job waits, up to seven days, and starts when it wakes.", card("Waiting for your computer", note("Shut since 9:12 PM"))],
        [
          "More than one?",
          "It asks which, and shows which are on.",
          card(
            "Which one?",
            rows([
              ["Home laptop", "On"],
              ["Work PC", "Off"],
            ]),
          ),
        ],
        ["Signed in by your phone", "Point your phone at a code. No password typed on a computer that isn’t yours.", cap("Scan to sign in")],
      ],
      say: [
        "Open Spotify on my laptop.",
        "Shut down my PC in ten minutes.",
        "Put the holiday photos in one folder.",
        "Is my laptop still on?",
        "Find the lease on my computer.",
        "Show me on my laptop where export is.",
      ],
      how: ["Scan the code on your computer, once.", "Ask from your phone, wherever you are.", "See the result in the chat."],
      know: [
        ["Can it do anything from there?", "Payments and things that can’t be undone are still asked on the computer."],
        ["Can I see my computer’s screen?", "No. You ask, it does, and you read the answer."],
        ["Does it work when it’s locked?", "It waits until you unlock it."],
        ["Can somebody else ask my computer?", "Only your own account can."],
      ],
    },
  ],
};
