import { art, card, code, keys, note, rows, strip, table, tags, term, todo, x0 } from "./kit.mjs";

export default {
  id: "code",
  name: "Code",
  hue: "pine",
  pages: [
    {
      id: "fix-code",
      name: "Fix & build",
      line: "Say what’s broken. Read the fix.",
      title: "Say What’s Broken, Read The Fix — X0 Bot",
      h: "Say what’s broken. Read the fix.",
      p: "X0 reads your project on GitHub, agrees a plan, makes the change on its own branch and runs your tests.",
      say: "Checkout takes nine seconds. Fix it.",
      does: [
        ["Reads 14 files", "Only the ones checkout touches"],
        ["Finds prices loaded one by one", "In `checkout/total.ts`"],
        ["Shows a plan, you say yes", "Three steps, in plain words"],
        ["Runs your 212 tests", "All of them pass"],
      ],
      get: [
        code("checkout/total.ts", ["-for (i of cart) await price(i);", "+await Promise.all(cart.map(price));"]),
        card("9.1 seconds, now 0.4", note("All 212 tests pass"), keys("Merge", "Ask for a change")),
      ],
      ex: [
        ["Where is the session cookie set?", "Every answer points at a real line.", code("auth/session.ts:41", [' res.cookie("sid", id, opts)'])],
        [
          "What would break if I rename this?",
          "Ask before you touch it.",
          card(
            "3 places",
            rows([
              ["api/user.ts", "Twice"],
              ["tests/login.ts", "Once"],
              ["README", "Mentions it"],
            ]),
          ),
        ],
        ["Add a dark mode switch.", "You say yes to a plan once. Then you try it.", art("dark", "full")],
      ],
      more: [
        ["Show it something", "A screenshot, a recording, a design, a link."],
        ["It checks itself", "Your own tests, types and build."],
        ["What was broken before", "Listed apart, so you can tell."],
      ],
      know: [
        ["Does it touch my main branch?", "Never without you. It doesn’t merge."],
        ["Is the fix always right?", "No. That’s why it shows its tests, and you press merge."],
        ["What about keys and passwords?", "Secret files aren’t read, and every change is checked for keys."],
      ],
    },
    {
      id: "new-projects",
      sample: "Samples, made for this page",
      name: "New projects",
      line: "One sentence to a first version.",
      title: "From One Sentence To A First Version — X0 Bot",
      h: "One sentence. A first version.",
      p: "Say what should exist. X0 asks a few questions, writes the plan, and builds it in your own GitHub.",
      say: "A booking page for my salon.",
      does: [
        ["Asks: three chairs, pay later?", "Or say “you decide”"],
        ["Writes the plan in plain words", "Pages, bookings, reminders"],
        ["Waits for your yes", "Change a line, and the plan changes"],
        ["Builds it, step by step", "Each ends with something to open"],
      ],
      get: [art("web-salon", "site")],
      ex: [
        ["A portfolio for a photographer.", "Few words, big pictures.", art("web-photo", "site")],
        ["A page for our school fair.", "Loud, and on one screen.", art("web-fair", "site")],
        [
          "You decide.",
          "That’s an answer, too.",
          card(
            "Before I start",
            rows([
              ["Do people pay when they book?", "No"],
              ["More than one chair?", "Three"],
              ["Phone, or web?", "You decide"],
            ]),
          ),
        ],
      ],
      more: [
        ["Websites, phone apps", "And the services behind them."],
        ["Checked by another", "On big ones, every part is read twice."],
        ["Run it without X0", "The notes for that come with it."],
      ],
      know: [
        ["Do I need to write code?", "No. You read the plan and try the result."],
        ["Does it put the site online?", "It tells you how, step by step. Pressing the button is yours."],
        ["Is it mine?", "Yes. Ordinary code, in your own account."],
      ],
    },
    {
      id: "designs",
      sample: "Samples, made for this page",
      name: "Designs",
      line: "See it before it’s code.",
      title: "See The Screen Before It’s Code — X0 Bot",
      h: "See it before it’s code.",
      p: "Ask what a screen could look like, in your app’s own style. Touch any part, and say what’s wrong with it.",
      say: "How would a pricing page look?",
      does: [
        ["Takes your colours and letters", "Read from your project"],
        ["Draws it as a page you can press", "Not a picture of one"],
        ["Changes the part you touch", "The rest doesn’t move"],
        ["Keeps every version", "The third idea may be the good one"],
      ],
      get: [art("ui-final", "tall")],
      ex: [
        ["Start rough.", "Version one. Only where things go.", art("ui-wire", "tall")],
        ["Now like our app.", "Version two. Your style, no words yet.", art("ui-grey", "tall")],
        [
          "Build it into my app.",
          "One press, and it’s a change to your project.",
          card(
            "Pricing page, version 3",
            rows([
              ["Becomes", "A pull request"],
              ["Touches", "4 files"],
            ]),
            keys("Build it", "Not yet"),
          ),
        ],
      ],
      more: [
        ["“Too loud” is enough", "Say it as you would to a friend."],
        ["Only what you picked", "That’s all that’s made again."],
        ["Go back", "Every version is still there."],
      ],
      know: [
        ["Is it only a picture?", "No. It’s a working page you can press."],
        ["Do I need a project?", "To build it, yes. To look at ideas, no."],
        ["Who can see it?", "Only you."],
      ],
    },
    {
      id: "pull-requests",
      name: "Pull requests",
      line: "Red overnight. Green by morning.",
      title: "A Pull Request, Looked After Until You Merge — X0 Bot",
      h: "Red overnight. Green by morning.",
      p: "Hand over a pull request. X0 fixes what fails and answers reviewers, until only your merge is left.",
      say: "Look after number 42.",
      does: [
        ["2:10 AM, a test fails", "One of 212, just after midnight"],
        ["2:31, fixed and pushed", "It expected yesterday’s date"],
        ["8:05, does what a reviewer asked", "Two functions become one"],
        ["8:20, up to date with main", "Nothing left but your merge"],
      ],
      get: [
        card(
          "Faster checkout, #42",
          todo([
            [1, "All checks pass"],
            [1, "Review answered"],
            [1, "No conflicts"],
          ]),
          keys("Merge", "See what changed"),
        ),
      ],
      ex: [
        [
          "Answer the review.",
          "Small asks are done. Big ones come to you first.",
          card("Dev", "<p>Could this be one function?</p>"),
          x0("It is now. Same tests, twelve lines fewer."),
        ],
        ["Why is this red?", "The reason, not the log.", card("1 of 212 failed", "<p>The test expects yesterday’s date. It fails after midnight.</p>", keys("Fix it"))],
        ["What happened last night?", "A test failed at 2:10. You were asleep.", art("branch", "full")],
      ],
      more: [
        ["It won’t cheat", "No skipped tests, no forced pushes."],
        ["A matter of judgement?", "Then it asks you."],
        ["Chores land here, too", 'See <a href="/products/standing-jobs">Standing jobs</a>.'],
      ],
      know: [
        ["Does it ever merge?", "No. That button is yours."],
        ["Whose comments does it follow?", "Only people who can write to the project."],
        ["What if it can’t fix it?", "It stops after three tries in a day, and tells you. It never skips a test."],
      ],
    },
    {
      id: "standing-jobs",
      name: "Standing jobs",
      line: "Every Monday, without asking.",
      title: "Coding Chores On A Schedule — X0 Bot",
      h: "The chores, every Monday.",
      p: "Give a project a standing job in plain words, and a finished change is waiting when you come in.",
      say: "Every Monday at nine, update the packages and fix what breaks.",
      does: [
        ["Updates 14 packages", "Most of them small"],
        ["One of them breaks a test", "It’s always the date one"],
        ["Fixes it, runs everything again", "Two lines changed"],
        ["Leaves it for you to read", "With a summary on top"],
      ],
      get: [
        card(
          "Packages updated",
          rows([
            ["Updated", "14"],
            ["Fixed on the way", "1"],
            ["Tests", "All pass"],
          ]),
          keys("Read it", "Merge"),
        ),
      ],
      ex: [
        ["On the first, look for dead links.", "Said in plain words, in your own time zone.", art("links", "full")],
        ["Every Friday, tidy up the to-dos.", "The notes you left for later.", art("sticky", "full")],
        ["Did it run every week?", "Run one now, move it, or pause it.", art("mondays", "full")],
      ],
      more: [
        ["As big as you like", "Say how much it may take on."],
        ["Your time zone", "Monday at nine means your nine."],
        ["Allowance used up?", "It waits for the next month."],
      ],
      know: [
        ["Does it merge by itself?", "Never."],
        ["How many can I have?", "Twenty."],
        ["What if it can’t start?", "It tells you, and pauses itself after three times."],
      ],
    },
    {
      id: "terminal",
      name: "Terminal",
      line: "The same X0, where you already type.",
      title: "X0 In Your Terminal: Type xode — X0 Bot",
      h: "Type `xode`. Say the rest.",
      p: "The same X0, in the folder you’re in. Agree the plan, watch it work, and the changes come back to your files.",
      say: '`xode "fix the cart"`',
      does: [
        ["Reads the folder you’re in", "Keys and secrets stay out of it"],
        ["Shows its plan", "Two files, in plain words"],
        ["Works on the yes", "You can close the window"],
        ["Brings the changes back", "Five lines in, two out"],
      ],
      get: [term(["Two items with one id", "share a row.", "", "cart/add.ts    +4 −1", "cart/row.tsx   +1 −1", "38 tests pass", "$ "])],
      ex: [
        [
          "`One line, and it’s in.`",
          "Mac, Linux or Windows. Node.js 20 or newer.",
          term(["Mac, Linux", "$ curl -fsSL https://x0bot.com/install.sh | bash", "", "Windows", "$ irm https://x0bot.com/install.ps1 | iex"]),
        ],
        ["Hand it the error.", "Anything you can pipe, it can read.", term(['$ cat err.log | xode -p "why?"', "The port is taken. An old", "server is still running."])],
        ["I’m closing the laptop.", "The work goes on, and your phone shows it.", art("relay", "full")],
      ],
      more: [
        ["It never forces", "No resets, nothing of yours hidden."],
        ["Remove a computer", "In the app, any time."],
        ["On your phone, too", "The same job, where you left it."],
      ],
      know: [
        ["Do I type my password?", "No. You approve the sign-in in the app."],
        ["What can it reach?", "Your code work. Nothing else of your account."],
        ["Does my code have to be on GitHub?", "To change it, yes. If it isn’t, X0 offers to make a private place for it."],
      ],
    },
    {
      id: "translate-your-app",
      sample: "Samples, made for this page",
      name: "Translate your app",
      line: "Your app, in their language.",
      title: "Translate A Whole App In One Line — X0 Bot",
      h: "Your app, in their language.",
      p: "X0 moves the words out of your code, translates them, makes room for the long ones, and sends a pull request.",
      say: "`/localize` Hindi, Arabic.",
      does: [
        ["Finds 418 phrases in the code", "Buttons, errors, the small print"],
        ["Looks up what similar apps say", "So “checkout” sounds right there"],
        ["Checks names, numbers, plurals", "By code, not by eye"],
        ["Turns the screen round for Arabic", "Right to left, buttons too"],
      ],
      get: [strip(art("hello-hi", "screen"), art("hello-ar", "screen"))],
      ex: [
        ["Where it started.", "The same screen, before.", art("hello-en", "phone")],
        [
          "Informal, please.",
          "The way people there really say it.",
          card(
            "",
            table([
              ["English", "Spanish"],
              ["Add to cart", "Agregar al carrito"],
              ["Checkout", "Pagar"],
              ["3 items", "3 artículos"],
            ]),
          ),
        ],
        [
          "Run it again.",
          "After a change, only the new words are done.",
          card(
            "Since last time",
            rows([
              ["New", "6"],
              ["Changed", "2"],
              ["Left alone", "410"],
            ]),
          ),
        ],
      ],
      more: [
        ["Room for the long ones", "So nothing is cut off."],
        ["One pull request", "Read it, then merge."],
        ["Kept in your project", "The list of words goes where the code goes."],
      ],
      know: [
        ["As good as a translator?", "A strong first version. Have somebody who speaks it read the important screens."],
        ["Which kinds of app?", "Web, iPhone and Android."],
        ["Can I correct a word?", "Yes, in the list it keeps. It uses yours from then on."],
      ],
    },
    {
      id: "small-apps",
      sample: "Samples, made for this page",
      name: "Small apps",
      line: "Ask for a tool. Use it now.",
      title: "Small Tools Made While You Watch — X0 Bot",
      h: "Ask for a tool. Use it now.",
      p: "A bill splitter, a countdown, a chart of your sales. Made in front of you, and working right there in the chat.",
      say: "Split a bill, with a tip.",
      does: [
        ["Writes the little app", "One page, nothing to install"],
        ["Runs it in the chat", "It works right there"],
        ["You point at what to change", "“Ten, not five.” Done"],
      ],
      get: [art("app-tip", "big")],
      ex: [
        ["A countdown for the launch.", "Send it to the big screen.", art("app-count", "big")],
        ["Chart my sales by month.", "Paste the numbers in.", art("app-chart", "big")],
        ["Go back to version two.", "Every version is kept.", tags(["1", "2", "3", "4"], 1), card("Version 2", note("Before the title got bigger"))],
      ],
      more: [
        ["A plan you can see", "How something works, as a picture."],
        ["Numbers, drawn", "Paste them in, and ask for a shape."],
        ["Touch what you mean", "And say what’s wrong with it."],
      ],
      know: [
        ["Is it a real app?", 'It’s a small page that runs in the chat. For a real one, see <a href="/products/new-projects">New projects</a>.'],
        ["Does it use the internet?", "No. It works with what you give it."],
        ["Is it safe to run?", "It runs closed off from the rest of your device."],
      ],
    },
    {
      id: "your-servers",
      name: "Your servers",
      line: "“Is it OK?” From the bus.",
      title: "Ask Your Server How It’s Doing — X0 Bot",
      h: "“Is it OK?” From the bus.",
      p: "Connect a Linux server with one line. Then ask how it is, find what’s wrong, and fix it from your phone.",
      say: "Why is the site slow?",
      does: [
        ["Looks at the disk, 98% full", "That’s why it’s slow"],
        ["Finds 22 GB of old logs", "Older than a month"],
        ["Shows you the command", "All of it, before it runs"],
        ["Waits for your yes", "From the bus, if you like"],
      ],
      get: [
        term(["$ find /var/log -mtime +30 -delete"]),
        card(
          "Delete logs older than 30 days?",
          rows([
            ["Frees", "22 GB"],
            ["Keeps", "The last month"],
          ]),
          keys("Yes, delete them", "Not now"),
        ),
      ],
      ex: [
        ["Is my server OK?", "Looking is free. Nothing changes.", art("dials", "full")],
        [
          "Show me the last errors.",
          "The line that matters, not the thousand around it.",
          term(["14:02  connection refused", "       payments-api:8080"]),
          x0("The payments service stopped at 14:01. Restart it?"),
        ],
        ["Never change anything.", "Connect it to look only. That can be undone on the server, and nowhere else.", tags(["Look only", "Ask me first"], 0)],
      ],
      more: [
        ["Linux, or over SSH", "With a key made for it."],
        ["Restart what’s stuck", "From your phone."],
        ["Since yesterday?", "Ask what changed."],
      ],
      know: [
        ["Does it open a port?", "No. The server calls out, and nothing can call in."],
        ["What about secrets?", "Key files aren’t read, and what looks like a password is hidden."],
        ["Does it watch for trouble?", "No. It looks when you ask."],
      ],
    },
  ],
};
