import { art, card, keys, note, ringed, rows } from "./kit.mjs";

export default {
  id: "your-computer",
  name: "Your computer",
  hue: "slate",
  pages: [
    {
      id: "computer",
      sample: "Samples, made for this page",
      name: "Do it for me",
      line: "Say it, and watch it happen.",
      title: "Let X0 Use Your Computer While You Watch — X0 Bot",
      h: "Say it. Watch it happen.",
      p: "Opening, clicking, filling in. X0 uses your apps the way you do, and stops before anything that matters.",
      say: "Write a leave letter for Friday, and get it ready to send.",
      does: ["Opens Word", "Writes the letter", "Opens a mail, and attaches it", "Stops at Send"],
      get: [
        card(
          "Ready. Press Send?",
          rows([
            ["To", "Anita, HR"],
            ["Attached", "Leave on Friday.docx"],
          ]),
          keys("Send", "Let me read it"),
        ),
      ],
      ex: [
        ["The letter it wrote.", "A finished thing, not an open app.", art("letter", "print")],
        ["Shut down in ten minutes.", "Volume, light, sleep, too. Anything big gives you time to say no.", art("off", "full")],
        [
          "Book this slot.",
          "Passwords, codes, cards and “are you human” are always yours.",
          card("Your turn", "<p>It wants your card number. I’ll look away.</p>", keys("Done, go on", "Stop here")),
        ],
      ],
      know: [
        ["Windows or Mac?", "Both. Not on Linux yet."],
        ["Can it see my bank?", "It won’t look at banking, payment, password, tax or health apps."],
        ["How do I stop it?", "Press Esc. Any time."],
      ],
    },
    {
      id: "files",
      name: "Files",
      line: "Find it. Sort it. Undo it.",
      title: "Find, Sort And Rename Files By Asking — X0 Bot",
      h: "Find it. Sort it. Undo it.",
      p: "The desktop you’ve been avoiding, two hundred screenshots, the file with no name. Say what you want done.",
      say: "Sort my Downloads.",
      does: ["Looks at names, kinds and dates", "Makes four folders", "Moves 218 files", "Remembers where each one was"],
      get: [art("desk", "full")],
      ex: [
        ["Find my resume.", "You don’t need to know what you called it.", art("cv", "full")],
        ["Give these proper names.", "One, or five hundred in one go.", art("rename", "full")],
        ["Undo that.", "The last ten jobs can be put back.", art("undo", "full")],
      ],
      know: [
        ["Does it read my files?", "To move and name them, it looks at names, kinds and dates."],
        ["Can it delete for good?", "No. It only puts things in the bin."],
        ["Which folders?", "The ones you can open. From a Mac App Store copy, only Downloads."],
      ],
    },
    {
      id: "on-your-screen",
      name: "On your screen",
      line: "Where’s that button? There.",
      title: "Point At It: Help With What’s On Your Screen — X0 Bot",
      h: "Where’s that button? There.",
      p: "Ask about whatever you’re looking at. X0 rings the button, explains the error, or draws it on a board.",
      say: "Where do I change the page to sideways?",
      does: ["Looks at your screen, once", "Finds it under Layout", "Draws a ring round it"],
      get: [ringed(["Home", "Insert", "Layout", "View"], 2, ["Margins", "Orientation", "Size"], 1)],
      ex: [
        ["What does this error mean?", "In words, and what to do next.", card("0x80070005", "<p>Windows won’t let this app write there. Run it once as administrator.</p>")],
        ["Explain how this works.", "It draws while it talks, one step at a time.", art("board", "full")],
        ["Read me this chart.", "Only what it shows.", art("sales", "full")],
      ],
      know: [
        ["Is it always looking?", "No. Only when you ask."],
        ["What won’t it look at?", "Banking, payments, passwords, tax and health."],
        ["Does it click for me?", 'Not here. It shows, you press. For doing, see <a href="/products/computer">Do it for me</a>.'],
      ],
    },
    {
      id: "from-your-phone",
      name: "From your phone",
      line: "Your laptop, from anywhere.",
      title: "Ask Your Laptop From Your Phone — X0 Bot",
      h: "Your laptop, from anywhere.",
      p: "You’re on the train and the file is at home. Ask your phone. Your computer does it.",
      say: "Find the lease on my laptop.",
      does: ["Your phone asks your laptop", "The laptop looks for it", "The answer lands in your chat"],
      get: [art("phone-ask", "phone")],
      ex: [
        ["Shut it down in ten minutes.", "You left it on. Again.", card("Your laptop", note("Going off at 9:40 PM"), keys("Cancel"))],
        [
          "It’s switched off right now.",
          "The job waits, up to seven days, and starts when it wakes.",
          card("Waiting for your laptop", rows([["Put the photos in one folder", "Next"]])),
        ],
        ["Which one do you mean?", "If you have two computers, it asks.", art("pair", "full")],
      ],
      know: [
        ["Can I see its screen?", "No. You ask, it does, and you read the answer."],
        ["Does it work when it’s locked?", "It waits until you unlock it."],
        ["Can somebody else ask it?", "Only your own account."],
      ],
    },
  ],
};
