import { box, card, chart, code, draw, keys, note, peek, rows, strip, tags, term, todo, x0, you } from "./kit.mjs";

export default {
  id: "code",
  name: "Code",
  hue: "pine",
  pages: [
    {
      id: "fix-code",
      name: "Fix & build",
      line: "Say what’s broken. Read the fix.",
      title: "Say What’s Broken, Read The Fix: Code With X0 Bot",
      h: "Say what’s broken. Read the fix.",
      p: "X0 reads your project on GitHub, agrees a plan with you, makes the change on a branch of its own and runs your tests. Nothing goes live until you merge it.",
      look: "black wide",
      hero: [
        you("Checkout takes nine seconds. Fix it."),
        `<div class="lift">${peek("moss", "l")}<div class="card code asis"><p class="t">checkout/total.ts</p><pre><span class="cut">for (i of cart) await price(i);</span><span class="add">await Promise.all(cart.map(price));</span><span>return sum(cart);</span></pre></div></div>`,
        card("9.1 seconds, now 0.4", note("All 212 tests pass"), keys("Merge", "Ask for a change")),
      ],
      uses: [
        [
          "Ask your own code",
          "Every answer points at a real file and line. If the line isn’t there, the answer isn’t either.",
          you("Where is the session cookie set?"),
          code("auth/session.ts:41", [' res.cookie("sid", id, opts)']),
        ],
        [
          "A plan first",
          "Three to six steps. Talk it over, then say yes once.",
          card(
            "The plan",
            todo([
              [1, "Find what’s slow"],
              [1, "Load prices together"],
              [0, "Time it again"],
            ]),
            keys("Start"),
          ),
        ],
        [
          "It checks itself",
          "Your own tests, types and build. What was already broken is listed apart.",
          card(
            "Checks",
            rows([
              ["Types", "Pass"],
              ["Tests", "212 pass"],
              ["Broken before", "1"],
            ]),
          ),
        ],
      ],
      say: [
        "How does login work?",
        "What would break if I rename this?",
        "Add a dark mode switch to settings.",
        "Show me a mockup first.",
        "Also make it work on a phone.",
        "The button that says Get started does nothing.",
      ],
      how: ["Connect GitHub and pick a project.", "Say what you want. Agree the plan.", "Read the change, then merge it, or ask for another."],
      know: [
        ["Does it touch my main branch?", "Never without you. It works on its own branch, and it doesn’t merge."],
        ["What about keys and passwords?", "Secret files aren’t read, and every change is checked for keys before it’s saved."],
        ["Is the fix always right?", "No. That’s why it shows its tests and you press merge."],
        ["Can I show it something?", "Yes. A screenshot, a screen recording, a design, a file or a link."],
        ["Where do the tests run?", "On your own computer, for the projects you allow, or on GitHub."],
        ["Only GitHub?", "For now, yes."],
      ],
    },
    {
      id: "new-projects",
      name: "New projects",
      line: "One sentence to a first version.",
      title: "From One Sentence To A First Version — X0 Bot",
      h: "One sentence. A first version.",
      p: "Say what you want to exist. X0 asks up to five questions, writes the plan with you, then builds it step by step in your own GitHub.",
      hero: [
        you("A booking page for my salon."),
        `<div class="card">${peek("ochre", "l")}<p class="t">Before I start</p>${rows([
          ["Do people pay when they book?", "No"],
          ["More than one chair?", "Three"],
          ["Phone, or web?", "You decide"],
        ])}</div>`,
      ],
      uses: [
        [
          "Built in steps",
          "Each one ends with something you can open and check.",
          card(
            "",
            todo([
              [1, "Pages and look"],
              [1, "Booking a time"],
              [0, "Your calendar"],
              [0, "Going live"],
            ]),
          ),
        ],
        [
          "A team, for the big ones",
          "It splits the work, and every part is checked by another before you see it.",
          card(
            "Payments and alerts",
            rows([
              ["Payments", "Working"],
              ["Alerts", "Done"],
              ["Checking", "Done"],
            ]),
          ),
        ],
        ["It’s yours", "Your GitHub, your plan in plain words, and how to run it without X0.", card("PLAN.md", "<p>What it is. What’s next. How to host it yourself.</p>")],
      ],
      say: ["A portfolio for a photographer.", "An app that tracks what I spend.", "A page for our school fair.", "You decide.", "Keep it private.", "Start building."],
      how: ["Say the idea in a sentence or two.", "Answer a few questions. “You decide” is an answer.", "Nothing is built until you say so. Then it is."],
      know: [
        ["Do I need to write code?", "No. You read the plan and try the result."],
        ["Does it put the site online?", "It tells you how, step by step. Pressing the button is yours."],
        ["What can it build?", "Websites, phone apps, and the services behind them."],
        ["Can I take it elsewhere?", "Yes. It’s ordinary code in your own account."],
      ],
    },
    {
      id: "designs",
      name: "Designs",
      line: "See it before it’s code.",
      title: "See A New Screen Before It Becomes Code — X0 Bot",
      h: "See it before it’s code.",
      p: "Ask what a screen could look like, in your app’s own colours and letters. Touch any part and say what’s wrong with it. When it’s right, X0 builds it into your app.",
      look: "wide",
      hero: [
        you("How would a pricing page look?"),
        `<div class="card">${peek("slate", "l")}<p class="t">Pricing, version 3</p>${strip(card("Free", "<p>Try it</p>"), `<div class="chosen">${card("Plus", "<p>Every day</p>")}</div>`, card("Team", "<p>Together</p>"))}</div>`,
        you("Make the middle one stand out."),
      ],
      uses: [
        ["Touch what you mean", "Only the part you picked is made again.", box("Rounder, and green.", "This button")],
        ["Nothing is lost", "Every version is kept. Go back when the third idea was the good one.", tags(["1", "2", "3", "4"], 2)],
        ["Then make it real", "One press, and it becomes a change to your project.", card("Pricing page", keys("Build it into my app"))],
      ],
      say: ["How would a pricing page look?", "Make this button bigger.", "Like this, but calmer.", "Go back to the second one.", "Show it on a phone.", "Build it into my app."],
      how: ["Ask for a screen, or send a picture of one you like.", "Touch and change until it’s right.", "Press build, and read the change."],
      know: [
        ["Does it know my app’s style?", "Yes, once it has read your project."],
        ["Do I need a project?", "To build it, yes. To look at ideas, no."],
        ["Is it only a picture?", "No. It’s a working page you can press."],
        ["Who can see it?", "Only you."],
      ],
    },
    {
      id: "pull-requests",
      name: "Pull requests",
      line: "Red overnight. Green by morning.",
      title: "Pull Requests That Look After Themselves — X0 Bot",
      h: "Red overnight. Green by morning.",
      p: "Hand over a pull request. X0 fixes the checks that fail, answers reviewers, and brings it up to date, until the only thing left is your merge.",
      look: "wide",
      hero: [
        `<div class="card">${peek("moss", "a")}<p class="t">Faster checkout, #42</p>${rows([
          ["Tests failed at 2:10 AM", "Fixed"],
          ["“Rename this variable”", "Done"],
          ["Behind main by 6", "Up to date"],
          ["Merge", "Yours"],
        ])}</div>`,
      ],
      uses: [
        [
          "Reviewers, answered",
          "Small asks are done and marked. Big ones come to you first.",
          card("Dev", "<p>Could this be one function?</p>"),
          x0("Done. Same tests, eleven lines fewer."),
        ],
        [
          "It won’t cheat",
          "No skipped tests, no forced pushes. After three tries in a day it stops and tells you.",
          card("Stopped after three tries", note("The test server is down. It isn’t your code.")),
        ],
        [
          "Chores, on a schedule",
          "Updates every Monday, dead links every month. Each one arrives as a pull request.",
          card("Every Monday, 9 AM", "<p>Update the packages and fix what breaks.</p>"),
        ],
      ],
      say: ["Look after number 42.", "Why is this red?", "Answer the review.", "Every Monday, update the packages.", "Stop looking after it.", "What did you change last night?"],
      how: ["Say which pull request.", "X0 watches it and works when something happens.", "You merge when you’re happy."],
      know: [
        ["Does it ever merge?", "No. That button is yours."],
        ["Whose comments does it follow?", "Only those of people who can write to the project."],
        ["What about two people changing the same thing?", "If it’s a matter of judgement, it asks you."],
        ["Does it work on forks?", "Not yet."],
      ],
    },
    {
      id: "standing-jobs",
      name: "Standing jobs",
      line: "Every Monday, without asking.",
      title: "Code Chores On A Schedule — X0 Bot",
      h: "The chores, every Monday.",
      p: "Updates, dead links, the notes you left for later. Give a project a standing job in plain words, and a finished change is waiting when you come in.",
      look: "wide",
      hero: [
        `<div class="card">${peek("pine", "a")}<p class="t">Standing jobs</p>${rows([
          ["Update the packages, fix what breaks", "Mondays, 9 AM"],
          ["Look for dead links", "The 1st"],
          ["Tidy up the to-dos in the code", "Fridays"],
        ])}</div>`,
      ],
      uses: [
        ["In plain words", "And in your own time zone.", you("On the first of each month, check for dead links.")],
        ["You read, you merge", "Each job ends as a change for you to look at.", card("Packages updated", note("14 updated, 1 fixed, all tests pass"), keys("Read it"))],
        ["As big as you like", "Say how much it may take on.", tags(["A little", "Some", "A lot"], 1)],
      ],
      say: [
        "Every Monday, update the packages.",
        "Every Friday, tidy up the to-dos.",
        "Run it now.",
        "Pause it this month.",
        "Make it the first of the month.",
        "What did Monday’s job do?",
      ],
      how: ["Open a project and choose Scheduled tasks.", "Say what, and when.", "Read what it made."],
      know: [
        ["Does it merge by itself?", "Never."],
        ["How many can I have?", "Twenty."],
        ["What if it can’t start?", "It tells you, and pauses itself after three times."],
        ["Does it use my allowance?", "Yes, and it waits when the month’s is used up."],
      ],
    },
    {
      id: "terminal",
      name: "Terminal",
      line: "The same X0, where you already type.",
      title: "X0 In Your Terminal — X0 Bot",
      h: "Type xode. Say the rest.",
      p: "The same X0, in the folder you’re in. Agree the plan, watch it work, and the changes come back to your files.",
      look: "black wide",
      hero: [
        `<div class="lift">${peek("sea", "r")}<div class="card term asis"><pre><span>$ curl -fsSL https://x0bot.com/install.sh | bash</span><span>$ xode "fix the cart"</span><span class="d">Two items with one id share a row. 3 files to change.</span><span class="d">Start this plan?  1. Yes   2. Change it</span><span>$ 1</span><span class="d">Done. 212 tests pass. The changes are in your folder.</span></pre></div></div>`,
      ],
      uses: [
        ["Hand it the error", "Anything you can pipe, it can read.", term(['$ cat err.log | xode -p "why?"', "The port is taken. An old", "server is still running."])],
        ["Close it, it goes on", "The work doesn’t live in the window. Your phone shows it too.", card("Still working", note("Step 3 of 5"))],
        [
          "Your folder, respected",
          "Keys and secrets stay on your computer. It never forces, resets or hides your work.",
          card(
            "Left where they are",
            rows([
              ["Key files", "3"],
              ["Secrets", "1"],
            ]),
          ),
        ],
      ],
      say: ["`xode`", '`xode "fix the cart"`', '`xode -p "how does login work?"`', "`xode doctor`", "`xode update`", "Put it on GitHub, private."],
      how: ["Run the install line. On Windows: `irm https://x0bot.com/install.ps1 | iex`", "Type `xode`, and approve the code it shows in the app.", "Say what you want."],
      know: [
        ["What does it need?", "Mac, Windows or Linux, and Node.js 20 or newer."],
        ["Do I type my password?", "No. You approve the sign-in in the app, and can remove it there."],
        ["What can it reach?", "Your code work. Nothing else of your account."],
        ["Does my code have to be on GitHub?", "To change it, yes. If it isn’t, X0 offers to make a private place for it."],
      ],
    },
    {
      id: "translate-your-app",
      name: "Translate your app",
      line: "Your app, in their language.",
      title: "Put Your App Into Other Languages — X0 Bot",
      h: "Your app, in their language.",
      p: "One line, and X0 moves the words out of your code, translates them, makes room for the long ones, and sends you a pull request.",
      hero: [
        you("`/localize` Hindi, Spanish."),
        `<div class="card">${peek("plum", "l")}${rows([
          ["Add to cart", "Agregar al carrito"],
          ["Checkout", "Pagar"],
          ["3 items", "3 artículos"],
        ])}${note("2 languages, 418 phrases, 1 pull request")}</div>`,
      ],
      uses: [
        [
          "Said the way they say it",
          "It looks up the words similar apps use in each place, and keeps the list in your project.",
          card(
            "Cart",
            rows([
              ["Spain", "Cesta"],
              ["Mexico", "Carrito"],
            ]),
          ),
        ],
        [
          "Nothing gets lost",
          "Names, numbers and plurals are checked by code, not by eye.",
          card(
            "",
            rows([
              ["1 item", "1 artículo"],
              ["2 items", "2 artículos"],
            ]),
          ),
        ],
        ["Kept up to date", "Run it again after a change, and only the new words are done.", card("7 new phrases", note("Hindi, Spanish and Tamil brought up to date"))],
      ],
      say: ["`/localize` Japanese.", "And in Tamil as well.", "Only the settings screen.", "Informal, please.", "Put the app in Arabic.", "`/localize`"],
      how: ["Type `/localize` and the languages.", "Say yes to the plan.", "Read the pull request."],
      know: [
        ["Is it as good as a translator?", "It’s a strong first version. Have somebody who speaks it read the important screens."],
        ["Which kinds of app?", "Web, iPhone and Android, and most common ways of keeping words."],
        ["Right to left?", "Yes."],
        ["Can I correct a word?", "Yes, in the list it keeps. It uses yours from then on."],
      ],
    },
    {
      id: "small-apps",
      name: "Small apps",
      line: "Ask for a tool. Use it now.",
      title: "Small Apps, Charts And Pages From A Sentence — X0 Bot",
      h: "Ask for a tool. Use it now.",
      p: "A tip calculator, a countdown, a chart of your sales. It’s made in front of you and works right there in the chat.",
      hero: [
        you("Split a bill, with a tip."),
        `<div class="card">${peek("sand", "a")}<p class="t">Split the bill</p>${rows([
          ["Bill", "₹2,400"],
          ["Tip", "10%"],
          ["People", "4"],
        ])}<p class="keys"><b>₹660 each</b></p></div>`,
      ],
      uses: [
        ["Point and change", "Touch the part you mean, and say what’s wrong with it.", box("Make this button bigger."), note("Version 3 of 3")],
        [
          "Numbers, drawn",
          "Paste them in. Ask for the shape you want.",
          chart([
            ["Jan", 4],
            ["Feb", 6],
            ["Mar", 5],
            ["Apr", 9],
            ["May", 12],
          ]),
        ],
        [
          "A plan you can see",
          "How something works, as a picture instead of a page.",
          draw(240, 96, ["M4 32h56v32H4z", "M92 32h56v32H92z", "M180 32h56v32h-56z", "M60 48h32m-6-5 6 5-6 5", "M148 48h32m-6-5 6 5-6 5"]),
        ],
      ],
      say: [
        "A countdown page for the launch.",
        "Chart my sales by month.",
        "Draw how our signup works.",
        "Make the title bigger.",
        "Go back to version two.",
        "A quiz about capitals.",
      ],
      how: ["Say what you need.", "Use it in the chat.", "Point at a part to change it. Every version is kept."],
      know: [
        ["Is it a real app?", 'It’s a small page that runs in the chat. For a real one, see <a href="/products/new-projects">New projects</a>.'],
        ["Does it use the internet?", "No. It works with what you give it."],
        ["Is it safe to run?", "It runs closed off from the rest of your device."],
        ["Can I undo?", "Yes, back to any version."],
      ],
    },
    {
      id: "your-servers",
      name: "Your servers",
      line: "“Is it OK?” From the bus.",
      title: "Look After Your Own Servers By Asking — X0 Bot",
      h: "“Is it OK?” From the bus.",
      p: "Connect a Linux server with one line. Then ask how it’s doing, read its logs, find what’s filling the disk, and restart what’s stuck, from your phone.",
      look: "black wide",
      hero: [
        you("Why is the site slow?"),
        `<div class="lift">${peek("sea", "l")}<div class="card term asis"><pre><span>$ df -h /</span><span class="d">/dev/vda1   40G   39G   1.0G   98%</span><span class="d">The disk is nearly full. 22 GB of it is old logs.</span></pre></div></div>`,
        card("Delete logs older than 30 days?", keys("Yes, delete them", "Not now")),
      ],
      uses: [
        [
          "Looking is free",
          "Health, services, logs, files. Nothing changes.",
          card(
            "Web server",
            rows([
              ["Up", "41 days"],
              ["Memory", "62%"],
              ["Disk", "98%"],
            ]),
          ),
        ],
        ["Changing asks", "Every time, with the whole command in front of you.", term(["$ systemctl restart api"]), card("", keys("Run it", "No"))],
        [
          "Or never change",
          "Connect it to look only. That can be undone on the server, and nowhere else.",
          term(["$ curl -fsSL \\", "  api.x0bot.com/server.sh", "  | sh -s -- --look-only"]),
        ],
      ],
      say: ["Is my server OK?", "Why is the site down?", "How full is the disk?", "Restart the API.", "Show me the last errors.", "What changed since yesterday?"],
      how: ["Run one line on the server: `curl -fsSL https://api.x0bot.com/server.sh | sh`", "Type the code it shows into the app.", "Ask."],
      know: [
        ["Does it open a port?", "No. The server calls out, and nothing can call in."],
        ["What about secrets?", "Key files aren’t read, and what looks like a password is hidden. A command you approve can still print one, so read it first."],
        ["Which servers?", "Linux. Or over SSH, with a key made for it."],
        ["Does it watch for trouble?", "No. It looks when you ask."],
      ],
    },
  ],
};
