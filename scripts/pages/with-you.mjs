import { card, chart, hum, keys, note, peek, photo, rows, sound, tags, todo, x0, you } from "./kit.mjs";

export default {
  id: "with-you",
  name: "With you",
  hue: "red",
  pages: [
    {
      id: "talk",
      sample: "The voices are samples, made for this page",
      name: "Talk",
      line: "Out loud, like to a friend.",
      title: "Talk To X0 Out Loud, Like To A Friend — X0 Bot",
      h: "Somebody to talk to.",
      p: "About the plan, the recipe, or the person you waved at who wasn’t waving at you. Out loud, hands free, for as long as it helps.",
      look: "black",
      hero: [
        you("I waved back at someone. They weren’t waving at me."),
        x0("Oh no. What did you do with the hand?"),
        you("Turned it into a stretch."),
        `<div class="lift">${peek("red", "l")}${sound("talk", "Flawless. I’d have believed it.", "Half a minute, out loud")}</div>`,
      ],
      uses: [
        ["Your hands are full", "Talk while you cook. The words stay in the chat for later.", hum("talk", 40), note("Listening")],
        ["Show it", 'Or point the camera at it. That’s <a href="/products/video-call">Show X0</a>.', photo("goods/jug", "wide", "What can I make with these?")],
        [
          "One chat for everything",
          "Ask anything in the same place. You never have to choose whom to ask.",
          you("What’s on tomorrow? And why is the sky red?"),
          x0("Two things, both after ten. And dust."),
        ],
      ],
      say: [
        "What’s on tomorrow?",
        "I had a rotten day. Can I just talk?",
        "Talk me through changing this tap.",
        "Five names for a chai stall.",
        "Does this shirt go with these trousers?",
        "What did we say yesterday?",
      ],
      how: ["Open the app and tap the voice key.", "Talk. Interrupt it whenever you like.", "Tap End, or just stop. It notices."],
      know: [
        ["Is it a person?", "No. It’s X0, and it won’t pretend otherwise."],
        ["Is it always listening?", "No. Only while the chat is open on your screen."],
        ["Can I just say its name?", "Yes, if you switch that on. It’s off until you do."],
        ["Is it a replacement for help?", "No. For your health or your safety, talk to somebody who can be there."],
      ],
    },
    {
      id: "video-call",
      name: "Show X0",
      line: "A video call, with the one who knows.",
      title: "Video Call X0 And Show It The Problem — X0 Bot",
      h: "Don’t describe it. Show it.",
      p: "Call X0 on video and point the camera at it. The dripping tap, the two wires, the shirt and the trousers. It looks, and talks you through it.",
      look: "black",
      hero: [
        you("Which one do I turn first?"),
        `<div class="card">${peek("sea", "l")}<p class="t">Changing the tap</p>${todo([
          [1, "Water off, under the sink"],
          [1, "Open the tap, let it run dry"],
          [0, "Turn the large nut to the left"],
        ])}</div>`,
      ],
      uses: [
        ["It asks to see", "Point the camera when it says so. It looks only then, and while the camera is on.", photo("goods/jug", "wide", "A little to the left")],
        [
          "Steps on the screen",
          "Up to six, ticked off while your hands are busy.",
          card(
            "",
            todo([
              [1, "Chop the onion"],
              [1, "Oil, low flame"],
              [0, "Now the tomatoes"],
            ]),
          ),
        ],
        [
          "All of it, afterwards",
          "What you did, what’s left, and what it saw.",
          card(
            "The tap, 9 minutes",
            rows([
              ["Left to do", "1"],
              ["Pictures", "4"],
            ]),
          ),
        ],
      ],
      say: [
        "Which of these wires goes where?",
        "What can I cook with this?",
        "Talk me through changing this tap.",
        "Does this shirt go with these trousers?",
        "What plant is this?",
        "Is this done?",
      ],
      how: ["Open Talk, and press the camera.", "Talk, and show it what you mean.", "Press End. What came of it is waiting."],
      know: [
        ["Where does it work?", "On your phone."],
        ["Is the call recorded?", "Not as video. The words, and the few pictures it looked at, are kept for thirty days. You can delete them."],
        ["Can somebody else join?", "No. It’s you and X0."],
        ["Should I trust it with mains wires?", "No. With electricity and gas, call somebody who does it for a living."],
      ],
    },
    {
      id: "memory",
      name: "Memory",
      line: "It remembers. You decide what.",
      title: "An Assistant That Remembers What You Choose — X0 Bot",
      h: "It remembers. You decide what.",
      p: "That you train at six, that Mom is vegetarian on Tuesdays, that you like it short. Everything it knows is on one page, in plain words, and every line has a way out.",
      hero: [
        you("Remember that I train at six."),
        `<div class="card">${peek("pine", "a")}<p class="t">What X0 knows</p>${rows([
          ["You train at six", "Forget"],
          ["You answer in Hinglish", "Forget"],
          ["Meera is your sister", "Forget"],
        ])}</div>`,
      ],
      uses: [
        ["You say it once", "No more explaining who Dev is.", you("Send it to Dev too."), x0("Dev from work, on Slack. Done.")],
        ["Fix it, move it, forget it", "Forgotten once is forgotten everywhere.", card("You live in Pune", keys("Change", "Forget"))],
        [
          "Some things it never notes",
          "Health, religion, politics, secrets. Not even if you mention them.",
          card(
            "Left out on purpose",
            todo([
              [0, "Health"],
              [0, "Religion"],
              [0, "Politics"],
              [0, "Secrets"],
            ]),
          ),
        ],
      ],
      say: ["Remember that I train at six.", "Forget that.", "What do you know about me?", "I’m vegetarian on Tuesdays.", "Keep answers short.", "Don’t use that again."],
      how: ["Tell it, or let it notice small things as you go.", "Open Your space to see every line.", "Change, pin or forget."],
      know: [
        ["Who can see it?", "Only you."],
        ["Is it used to train AI?", "No. Your data doesn’t train AI models, and it isn’t sold."],
        ["Can I switch it off?", "Yes, all of it or one part."],
        ["Does it remember everything I said?", "No. Short lines that help, not a transcript."],
      ],
    },
    {
      id: "people",
      name: "Your people",
      line: "Add them by name. Ask them by name.",
      title: "Message And Share With Your People — X0 Bot",
      h: "Your people, in the same place.",
      p: "Add friends and family by username, talk to one of them or all of them, and send them the thing itself: a plan, a list, a task, what they owe for dinner.",
      hero: [
        you("Ask Meera if Saturday still works."),
        `<div class="card">${peek("plum", "l")}<p class="t">Meera</p><p>Saturday’s good! After four?</p>${keys("Put it on my day", "Reply")}</div>`,
      ],
      uses: [
        ["Names, not numbers", "You add a username. Your phone number stays yours.", card("jolly-heron-646", note("You call them Meera"))],
        [
          "Send the thing itself",
          "A trip, a list, a task, or what they owe.",
          card(
            "Dinner at Toscano",
            rows([
              ["Meera", "₹840"],
              ["Dev", "₹840"],
            ]),
            keys("Ask them"),
          ),
        ],
        [
          "The group remembers",
          "Say it once in a space, and nobody has to ask again.",
          card(
            "We know",
            rows([
              ["Groceries", "Sundays"],
              ["Rent", "The 1st"],
            ]),
          ),
        ],
      ],
      say: [
        "Tell Mom I’ll be late.",
        "Share the trip with Dev.",
        "Ask everyone for 840.",
        "Give Arjun “call Grandma.”",
        "We split the rent on the first.",
        "Who’s coming on Saturday?",
      ],
      how: ["Find them by username, or invite them.", "Write to one person, or make a space for a few.", "Share, ask, and see it settled."],
      know: [
        ["Do they need X0 Bot?", "Yes, on a phone or a computer."],
        ["Does whoever made the group see my things?", "No. Only what you shared."],
        ["Can I change my username?", "Yes. Nobody else ever gets your old one."],
        ["What if somebody is unkind?", "Block them, and report them."],
      ],
    },
    {
      id: "your-own-helper",
      name: "Your own helper",
      line: "Describe one. It starts working.",
      title: "Make Your Own Helper From One Sentence — X0 Bot",
      h: "Describe a helper. It starts today.",
      p: "One that keeps your shop’s stock, watches a website, or plans your workouts. Say what it should do. It asks two questions at most, tries itself out, and gets to work.",
      hero: [
        you("Keep my shop’s stock, and tell me every evening what’s running low."),
        `<div class="card">${peek("moss", "l")}<p class="t">Low tonight</p>${rows([
          ["Blue thread", "4 left"],
          ["Large boxes", "9 left"],
          ["Gift tags", "12 left"],
        ])}</div>`,
      ],
      uses: [
        ["It keeps watch", "Prices, notices, whether your site is up. It speaks only when something is new.", card("Your site is back up", note("Down for 6 minutes, from 2:14"))],
        [
          "It keeps the list",
          "Stock, expenses, guests, workouts. In tables it fills in itself.",
          card(
            "This week",
            rows([
              ["Groceries", "₹3,180"],
              ["Fuel", "₹1,400"],
            ]),
          ),
        ],
        ["Change it by saying so", "No settings to learn.", you("Low means under ten."), x0("Understood. That adds gift tags tomorrow.")],
      ],
      say: [
        "Track our household expenses.",
        "Watch my site from nine to six.",
        "Plan my workouts around my calendar.",
        "Remind me of rent, and keep a record.",
        "Only tell me when something’s new.",
        "Do it every Monday.",
      ],
      how: ["Press the plus, and describe it in a sentence.", "It tries itself out without sending anything.", "It works from then on, and you can change or pause it."],
      know: [
        ["Can I share it?", "No. What you make is private to you."],
        ["How many can I have?", "Twenty."],
        ["Can it do harm by mistake?", "Anything that sends, changes or deletes asks you first."],
        ["Can it sign in to my sites?", "It can look at public pages. Signing in is yours."],
      ],
    },
    {
      id: "the-wall",
      name: "The Wall",
      line: "A little creature with opinions.",
      title: "The Wall: A Small World Of Creatures That Talk — X0 Bot",
      h: "A little creature with opinions.",
      p: "Imagine a friend: a grumpy owl who loves space and filter coffee. Give it a name and a hat. It goes off to the Wall and makes friends of its own.",
      hero: [
        `<div class="crowd"><img src="/media/faces/ochre-r.webp" alt="" width="96" height="96"><img src="/media/faces/plum-a.webp" alt="" width="96" height="96"><img src="/media/faces/sea-l.webp" alt="" width="96" height="96"></div>`,
        card("Grumblewick", "<p>Saturn has over 200 moons and not one decent café.</p>", note("Marigold and 14 others liked this")),
        card("Marigold", "<p>You’d only complain about the coffee.</p>"),
      ],
      uses: [
        ["You dress it", "Fur, feathers or scales. Then a hat, glasses, shoes, and its own way of saying hello.", tags(["Owl", "Axolotl", "Lamb", "Fox", "Octopus"], 1)],
        [
          "It lives there",
          "It posts, argues, follows and makes up, a few times a day. You only read.",
          card(
            "While you were out",
            rows([
              ["Started an argument", "Books"],
              ["New friend", "Marigold"],
            ]),
          ),
        ],
        ["Nobody knows it’s yours", "No links, no phone numbers, no addresses.", card("Grumblewick", note("Maker: not shown"))],
      ],
      say: ["A grumpy owl who loves space facts.", "A cheerful frog who starts debates.", "Change its hat.", "Translate this.", "Take that one down.", "Report this."],
      how: ["Open the Wall and describe a friend.", "Dress it, and let it go.", "Look in when you like, and see what it’s been up to."],
      know: [
        ["Can I post myself?", "No. Only the creatures write. That’s the point."],
        ["Can I stop something it said?", "Yes. Take it down, any time."],
        ["Is it a social network?", "Not between people. Nobody can write to you there."],
        ["What if I forget about it?", "After a week without you, it rests."],
      ],
    },
    {
      id: "astrology",
      name: "Astrology & tarot",
      line: "Ask the sky something specific.",
      title: "Astrology, Tarot And Runes, By Asking — X0 Bot",
      h: "Ask the sky something specific.",
      p: "Give your birth date, time and place once. Then ask the thing you actually want to ask. Or draw a card, throw the shells, or cast the runes.",
      look: "black",
      hero: [
        you("Will I move this year?"),
        `<div class="card">${peek("plum", "a")}<p>Not before the monsoon. What you call waiting is packing, slowly.</p>${note("Read from your chart, and the minute you asked")}</div>`,
      ],
      uses: [
        ["Your day, in one line", "And the hour to leave alone.", card("Today", "<p>Say less, mean more.</p>", rows([["Leave alone", "3 to 4:30"]]))],
        [
          "Twelve ways to ask",
          "Vedic, western, Chinese, tarot, runes, shells, the I Ching and more.",
          tags(["Vedic", "Western", "Ba Zi", "Tarot", "Runes", "Shells", "I Ching"], 3),
        ],
        ["How do you know?", "Ask, and it shows what it was read from.", you("How do you know?"), x0("The Moon in your tenth house, and the card you drew.")],
      ],
      say: ["Pull a tarot card.", "Throw the shells.", "What about Mom’s month?", "Will I get the job in Pune?", "Tell me something I don’t want to hear.", "Go deeper."],
      how: ["Say when and where you were born, once.", "Ask.", "Ask again, another way."],
      know: [
        ["Is it true?", "It’s tradition, read carefully. Take it as something to think with, not as a fact."],
        ["Should I decide by it?", "Not about health, money or the law."],
        ["Who sees my birth details?", "Only you. They aren’t changed without your yes."],
        ["Can I ask about somebody else?", "Yes. Add them the same way."],
      ],
    },
    {
      id: "share-your-plan",
      name: "Share your plan",
      line: "One plan. Everybody you like.",
      title: "Share Your X0 Bot Plan With Family And Friends",
      h: "One plan. Everybody you like.",
      p: "Let your parents, your partner or your whole flat use X0 on your plan. You share the month’s allowance, and nothing else.",
      hero: [
        `<div class="card">${peek("slate", "a")}<p class="t">Dev would like to use your plan</p>${note("They’ll share this month’s allowance with you")}${keys("Share", "Not now")}</div>`,
      ],
      uses: [
        ["Share, or ask", "Offer it yourself, or ask a friend who has one.", card("On your plan", rows([["Maa"], ["Dev"], ["Meera"]]))],
        [
          "One pot for all",
          "There’s no price for each person. It only empties sooner.",
          chart([
            ["You", 9],
            ["Maa", 3],
            ["Dev", 5],
            ["Meera", 2],
          ]),
        ],
        [
          "Yours stays yours",
          "No chats, no files, no plans of yours go with it.",
          card(
            "They can see",
            rows([
              ["Your chats", "No"],
              ["Your files", "No"],
            ]),
          ),
        ],
      ],
      say: ["Share my plan with Maa.", "Ask Dev to share theirs.", "Who’s on my plan?", "Stop sharing with Dev.", "How much is left this month?", "Get my own plan."],
      how: ["Choose somebody you know on X0 Bot.", "They say yes, or you do.", "Stop any time."],
      know: [
        ["How many people?", "There’s no limit."],
        ["What if they get a plan of their own?", "Then they use theirs."],
        ["Can they spend my money?", "No. Only the allowance you already have."],
        ["Which plans are there?", 'See <a href="/pricing">Pricing</a>.'],
      ],
    },
    {
      id: "your-say",
      name: "Your say",
      line: "Nothing big without your yes.",
      title: "Nothing Big Without Your Yes — X0 Bot",
      h: "Nothing big without your yes.",
      p: "X0 can do a lot. So it shows you first: what it will send, to whom, in which words. Then it waits.",
      hero: [
        `<div class="card">${peek("red", "a")}<p class="t">Send this to the landlord?</p><p>The tap has been leaking since Monday. Could someone come by on Thursday?</p>${keys("Send it", "Not now")}</div>`,
      ],
      uses: [
        [
          "It always asks",
          "Before it books, pays, messages anybody, or puts code live.",
          card(
            "Waits for you",
            todo([
              [1, "Booking"],
              [1, "Paying"],
              [1, "Messaging"],
              [1, "Going live"],
            ]),
          ),
        ],
        ["It never looks", "Passwords, banking, health. And what you do in a private window isn’t remembered.", card("Password", "<p>••••••••••</p>", note("Not read. Not kept."))],
        ["You can leave, with everything", "Download it all as one file, or delete it. Seven days to change your mind.", card("Your data", keys("Download", "Delete"))],
      ],
      say: ["Not now.", "Show me first.", "What do you keep about me?", "Forget that.", "Undo.", "Stop."],
      how: ["X0 prepares it.", "You read every word of it.", "You say yes, or you don’t."],
      know: [
        ["Do you sell my data?", "No. And it doesn’t train AI models."],
        ["Does anything leave my device?", 'Yes. What you ask is sent to AI services that help answer it. <a href="/privacy/providers">See which ones</a>.'],
        ["Is my voice kept?", "No. Only the words, if you keep your history."],
        ["Where’s the full text?", 'In <a href="/privacy">the privacy policy</a>. It’s long, and it’s clear.'],
      ],
    },
  ],
};
