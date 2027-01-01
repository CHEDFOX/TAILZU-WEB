import { box, card, chart, keys, note, peek, rows, sheet, swap, tags, x0, you } from "./kit.mjs";

/* the top row of the keyboard, with X0 in its corner */
const KEYS = `<p class="tags keyrow">${"qwertyuiop"
  .split("")
  .map((k) => `<span>${k}</span>`)
  .join("")}</p>`;

export default {
  id: "writing",
  name: "Writing",
  hue: "sand",
  pages: [
    {
      id: "dictation",
      name: "Dictation",
      line: "Talk. It’s typed, clean.",
      title: "Dictation: Talk And It’s Typed, In Any App — X0 Bot",
      h: "Say it. It’s typed.",
      p: "Hold a key on your computer, or tap the X0 key on your phone, and talk the way you talk. Clean words land where your cursor is.",
      hero: [
        you("Um, so can we push the call to four, no wait, five."),
        `<div class="card box">${peek("red", "l")}<small>To Priya</small><p>Can we push the call to five?<i class="caret"></i></p></div>`,
      ],
      uses: [
        ["Any app, any box", "Chats, mail, documents, search. If you can type there, you can talk there.", box("Running ten minutes late. Start without me.", "Team chat")],
        ["Change your mind out loud", "Say “no wait” or “scratch that.” Only what you meant stays.", swap("Send the deck Monday, no wait, Tuesday", "Send the deck Tuesday.")],
        [
          "A name for long things",
          "Save “my address” once. Say it, and the whole address is written. Names come out spelled your way.",
          you("Courier it to my address."),
          box("Courier it to 14 Lake View Road, Pune 411001."),
        ],
      ],
      say: ["See you at five. Make it shorter.", "In bullet points.", "No emojis.", "Write a birthday note for my cousin.", "My meeting link.", "Make it formal."],
      how: ["Hold right Ctrl on Windows, or right Command on a Mac. On a phone, tap the X0 key on the keyboard.", "Talk. A pause is fine.", "Let go. It’s written."],
      know: [
        ["Where does it work?", "On iPhone and Android as a keyboard, and on Windows, Mac and Linux in every app."],
        ["Is my voice kept?", "No. Only the words are, so you can find them again. You can clear them, or switch that off."],
        ["What about password boxes?", "It doesn’t listen there."],
        ["Does it need the internet?", "Yes, to write clean words."],
      ],
    },
    {
      id: "keyboard",
      name: "Phone keyboard",
      line: "A keyboard that listens.",
      title: "A Phone Keyboard You Can Talk To — X0 Bot",
      h: "A keyboard that listens.",
      p: "Type when you want to, talk when you don’t. X0 sits in the corner of your keyboard, in every app, and looks the way you like it.",
      hero: [`<div class="card box">${peek("sand", "a")}<small>Family</small><p>Yes, I will reach by 7 PM.<i class="caret"></i></p></div>`, KEYS],
      uses: [
        [
          "Made to your size",
          "Light or dark, short or tall keys, and a buzz on only the keys you choose.",
          tags(["Short", "Normal", "Tall"], 2),
          tags(["Light", "Dark", "Like my phone"], 1),
        ],
        ["Hindi, in its own letters", "Switch on the Hindi keys, an emoji page, or typing by sliding.", box("नमस्ते", "अ")],
        ["Small things, done right", "Hold space and slide to move the cursor. Twice on space for a full stop.", box("See you at the sta", "Station")],
      ],
      say: ["Yes, I will reach by seven.", "My address.", "In Hindi, please.", "Make it shorter.", "New line.", "Scratch that."],
      how: ["Switch on the X0 keyboard in your phone’s settings.", "Tap X0 in the corner, and talk.", "Tap it again. It’s typed."],
      know: [
        ["Which phones?", "iPhone and Android."],
        ["Can I just type?", "Yes. It’s a full keyboard, with a row of numbers and corrections in English."],
        ["Why does the iPhone ask for full access?", "So the keyboard can send what you say to be written down. There’s no voice key in password boxes."],
        ["Do the keys move while I talk?", "They’re asleep, so a stray thumb types nothing."],
      ],
    },
    {
      id: "rewrite",
      name: "Rewrite & reply",
      line: "Select it. Say what should change.",
      title: "Rewrite Any Text And Draft Replies By Voice — X0 Bot",
      h: "Select it. Say what should change.",
      p: "Shorter, kinder, in bullets, in Hindi. The words change where they stand. And when you owe an answer, say the gist: X0 writes the rest.",
      hero: [
        sheet("", "<mark>As per my last email, the invoice is still pending and I need it at the earliest.</mark>"),
        you("Friendlier. And half as long."),
        `<div class="card sheet">${peek("sea", "a")}<p>Hi Dev, could you send the invoice when you get a minute? Thank you!</p></div>`,
      ],
      uses: [
        ["Half as long", "Or twice as clear. Say it again until it’s right.", tags(["Shorter", "Warmer", "In bullets", "Plain words", "In Hindi"], 0)],
        [
          "Answers, from the gist",
          "Put your cursor in the reply box and say what you mean.",
          you("Tell her yes, but after six."),
          box("Yes, happy to! Could we make it after six?", "Reply"),
        ],
        [
          "Or just ask",
          "Say “explain this” and nothing is changed. You get the meaning.",
          sheet("", "<mark>Force majeure</mark>"),
          x0("Something nobody could control, like a flood. Then nobody is late."),
        ],
      ],
      say: ["Make it sound friendlier.", "Say thanks, and that I’ll check.", "Ask for the invoice by Friday, politely.", "Three bullet points.", "In Spanish.", "Explain this."],
      how: ["Highlight the words on your computer.", "Hold the key and say what should change.", "It’s rewritten in place. Undo works as always."],
      know: [
        ["Does it work on a phone?", "Replies do, from the X0 keyboard. Rewriting what you select is for the computer."],
        ["Does it send my reply?", "No. It writes, you press send."],
        ["Can it see my private fields?", "No. Passwords and private boxes are never read or changed."],
      ],
    },
    {
      id: "tones",
      name: "Tones",
      line: "Sixteen ways to sound. One is yours.",
      title: "Sixteen Writing Tones, One Of Them Yours — X0 Bot",
      h: "Same words. Sixteen ways to say them.",
      p: "Professional for the client, warm for your grandmother, pirate for no reason at all. One of the sixteen writes like you.",
      look: "black",
      hero: [
        you("Send the file tonight, it’s urgent."),
        card("Noir", "<p>The file. Tonight. In this town, urgent means yesterday.</p>"),
        `<div class="card">${peek("ochre", "r", "l")}<p class="t">Shakespeare</p><p>Prithee, send the file ere night doth fall. ’Tis most urgent.</p></div>`,
      ],
      uses: [
        [
          "The right tone for each app",
          "Easy in chats, polite in mail, short at work. It knows where you are.",
          card(
            "",
            rows([
              ["Chats", "Easy"],
              ["Mail", "Clear and polite"],
              ["Work", "Short"],
            ]),
          ),
        ],
        [
          "Yours, learned",
          "Say ten everyday lines your way. About three minutes. Anything it got wrong, press “not me.”",
          card("Line 4 of 10", "<p>I’m on my way, see you soon.</p>", keys("That’s how I say it", "Skip")),
        ],
        ["Make one up", "Give it a name and say how it writes.", card("Dad mode", "<p>Short. Caring. No emojis. Always asks if you’ve eaten.</p>")],
      ],
      say: ["Make it formal.", "As a pirate.", "Warmer, please.", "Write it the way I would.", "For my teacher.", "Less salesy."],
      how: ["Open Voice in the app and hear the same line sixteen ways.", "Put your favourites on the keyboard.", "Switch in the middle of a message with one tap."],
      know: [
        ["Does it change my facts?", "It shouldn’t, and it’s told not to: names, numbers, times and facts stay as you said them."],
        ["Is this my voice?", "No. It’s how your words are written, not how you sound."],
        ["Which one do I start with?", "The one that writes like you. Add the others when you want them."],
      ],
    },
    {
      id: "languages",
      name: "Languages",
      line: "Speak yours. Write theirs.",
      title: "Speak One Language, Write Another: 74 Languages — X0 Bot",
      h: "Speak yours. Write theirs.",
      p: "Talk in any of 74 languages, or two at once. End with “in Hindi,” or any other, and that’s what gets written.",
      hero: [
        you("See you tomorrow at five, in Hindi."),
        `<div class="card box">${peek("plum", "l")}<small>To Maa</small><p>कल मिलते हैं, 5 बजे<i class="caret"></i></p></div>`,
        tags(["हिन्दी", "Español", "日本語", "العربية", "தமிழ்"], 0),
      ],
      uses: [
        ["Mix them freely", "Hinglish stays Hinglish. Nothing is translated unless you ask.", box("Deck ready hai, just numbers ka ek pass baaki.", "Work chat")],
        [
          "Your letters, or its own",
          "Hindi in English letters for friends, in its own script for family.",
          card(
            "",
            rows([
              ["English letters", "Kal milte hain"],
              ["Its own letters", "कल मिलते हैं"],
            ]),
          ),
        ],
        [
          "A whole paragraph",
          "On your computer, select it and name the language.",
          sheet("", "<mark>The shop opens at nine and closes at seven.</mark>"),
          you("In Spanish."),
          x0("La tienda abre a las nueve y cierra a las siete."),
        ],
      ],
      say: [
        "I’ll be there at five, in Spanish.",
        "Translate this to Tamil.",
        "Kal nahi aa paunga. Write it in English.",
        "In French, politely.",
        "Same thing, in Marathi.",
        "In Japanese, for a client.",
      ],
      how: ["Speak. It follows the language you’re in.", "End with “in” and a language to change it.", "Pick English letters or the language’s own, once."],
      know: [
        ["Which languages?", '74, with all 22 of India’s scheduled languages. <a href="/languages">See the whole list</a>.'],
        ["Is every one as good?", "No. Some are stronger than others. Try yours on the Free plan first."],
        ["Will it translate by itself?", "Never. Only when you ask."],
      ],
    },
    {
      id: "words-and-shortcuts",
      name: "Your words",
      line: "Names right. Long things short.",
      title: "Your Names, Spellings And Shortcuts — X0 Bot",
      h: "Names right. Long things short.",
      p: "Teach X0 the names it should never get wrong, and give long things a short name. Say “my address,” and the whole address is there.",
      hero: [
        you("Send the meeting link to Sharvari."),
        `<div class="card box">${peek("clay", "l")}<small>To Sharvari</small><p>Here’s the link for Friday: meet.example/friday<i class="caret"></i></p></div>`,
      ],
      uses: [
        ["Spelled your way", "People, streets, your company. It picks up new ones as you go.", swap("Sarvari from Koramangla", "Sharvari from Koramangala")],
        [
          "One name, many lines",
          "An address, a sign-off, your payment ID. It can fill in today’s date too.",
          card(
            "My shortcuts",
            rows([
              ["My address", "3 lines"],
              ["My sign-off", "2 lines"],
              ["Meeting link", "1 line"],
            ]),
          ),
        ],
        [
          "See which ones help",
          "Which words turned up this month, and which never did.",
          card(
            "This month",
            rows([
              ["Sharvari", "31"],
              ["Koramangala", "12"],
              ["Xooteq", "9"],
            ]),
          ),
        ],
      ],
      say: ["My address.", "My sign-off.", "Meeting link.", "My payment ID.", "Courier it to my address.", "Write it as Sharvari."],
      how: ["Open Your words.", "Add a name, a spelling, or a shortcut.", "Say it anywhere you can type."],
      know: [
        ["How many can I save?", "Up to four hundred words, and as many shortcuts."],
        ["How long can one be?", "Six hundred characters, on as many lines as you like."],
        ["Does it learn by itself?", "Yes, and you can forget any word it learned."],
        ["Phone and computer?", "Both. Save it once."],
      ],
    },
    {
      id: "history",
      name: "What you said",
      line: "Every word you spoke, findable.",
      title: "Find, Copy Or Forget Anything You Dictated — X0 Bot",
      h: "Every word you spoke, findable.",
      p: "The long message from yesterday, the idea from the car. Search it, copy it again, or have it forgotten. And see how much typing you didn’t do.",
      hero: [
        `<div class="card">${peek("pine", "a")}<p class="t">Invoice</p>${rows([
          ["Could you send the March invoice?", "Mail"],
          ["Invoice is paid, thank you!", "Chat"],
          ["Add the invoice number", "Notes"],
        ])}</div>`,
      ],
      uses: [
        [
          "Time you got back",
          "Said against typed, week by week.",
          chart([
            ["M", 4],
            ["T", 7],
            ["W", 5],
            ["T", 9],
            ["F", 6],
            ["S", 2],
            ["S", 3],
          ]),
        ],
        ["Forget one, or all", "One line, or everything.", card("Forget this?", keys("Forget", "Keep"))],
        [
          "Where your words went",
          "Chats, mail, work, and in which languages.",
          card(
            "This week",
            rows([
              ["Chats", "1,840"],
              ["Mail", "960"],
              ["Work", "440"],
            ]),
          ),
        ],
      ],
      say: ["Invoice.", "Only my mails.", "Copy that again.", "Forget this line.", "Clear it all.", "Don’t keep what I say."],
      how: ["Open What you said.", "Search, or choose chats, mail or work.", "Copy it, or forget it."],
      know: [
        ["Is my voice in there?", "No. Only the text, never the sound."],
        ["Can I switch it off?", "Yes. Then nothing you dictate is kept there."],
        ["Where is it kept?", "With your account, so it’s on your phone and your computer."],
        ["What does it count?", "Words, minutes, apps and languages. The numbers are yours alone."],
      ],
    },
    {
      id: "learn-a-language",
      name: "Learn a language",
      line: "By saying it, not tapping it.",
      title: "Learn A Language By Talking — X0 Bot",
      h: "Learn it by saying it.",
      p: "Short sets, real turns of talk, and your own words first. A word counts as learned when you’ve said it right, out loud, twice.",
      hero: [
        you("How do I say “the bill, please”?"),
        `<div class="card">${peek("pine", "a")}<p class="t">La cuenta, por favor</p>${note("Say it back to me")}</div>`,
        you("La cuenta, por favor."),
      ],
      uses: [
        ["Taught in your language", "Spanish, explained in Hindi. Any pair you like, not only English.", card("Learn", rows([["Spanish", "Taught in Hindi"]]))],
        [
          "Your words first",
          "What you ask for today is in tomorrow’s set.",
          card(
            "Today’s twelve",
            rows([
              ["The bill, please", "Yours"],
              ["Where is the station?", "New"],
              ["A little slower", "Again"],
            ]),
          ),
        ],
        ["Back before you forget", "It asks again just before a word would slip away.", x0("It’s been four days. How do you ask for the bill?")],
      ],
      say: ["Teach me Spanish.", "Teach me Spanish in Hindi.", "How do I say “I’m lost”?", "What should I practise?", "Let’s talk about food.", "One more set."],
      how: ["Say which language, and which one to teach it in.", "Say what it’s for: a trip, work, family.", "A dozen at a time. Stop whenever."],
      know: [
        ["Is my accent a problem?", "No. An accent or one slip counts as close, and you go again."],
        ["Are there lessons in order?", "Yes: 24 steps, each something you can do, like ordering food."],
        ["Do I need to type?", "You can, but most of it is meant to be said."],
      ],
    },
  ],
};
