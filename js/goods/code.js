/* Code: a project read, explained, fixed and tested, up to your yes. */
import { typed, win } from "../pages/parts.js";
const line = (n, t, cls = "") => `<li class="${cls}" value="${n}">${t}</li>`,
  STAGES = ["Understand", "Plan", "Build", "Check", "Ship"];
/* what uses startSession: [name, x, y, kind], around the middle of a 560 by 290 picture */
const USES = [
    ["login.js", 96, 74, ""],
    ["refresh.js", 78, 158, ""],
    ["invite.js", 112, 240, ""],
    ["/api/login", 446, 70, ""],
    ["/api/me", 482, 152, ""],
    ["admin.js", 440, 240, "bare"],
  ],
  web = `<svg class="web" viewBox="0 0 560 290" aria-hidden="true">${USES.map(([, x, y, c], i) => `<path class="${c}" data-i="${i}" pathLength="1" d="M280 152Q${(280 + x) / 2} ${y} ${x} ${y}"/>`).join("")}</svg>`;
export default {
  id: "code",
  name: "Code",
  line: "Say what to build or fix. It lands tested.",
  title: "AI Coding Agent That Reads, Fixes and Tests Your Project | X0 Bot",
  card: "Say What’s Broken. Merge The Fix.",
  about: "X0 Bot reads your GitHub project, answers questions with the file and the line, builds and fixes on a safe copy, runs your checks, and waits for your yes to merge.",
  scenes: [
    {
      kind: "desk",
      hue: "moss",
      app: "Code",
      time: "11:30",
      ask: "The cart total is a cent off. Fix it.",
      h: "Code",
      p: "Say what to build or fix. X0 works on a safe copy, and nothing merges without your yes.",
      get: "Get X0 Bot",
      t: [0.7],
      press: [2.3, "[data-go=going]"],
      then: [0.4, 0.8, 0.9, 1, 0.9],
      html:
        win(
          "plan",
          "The plan",
          `<ol data-at="1"><li>Find where the total is rounded</li><li>Round once, at the very end</li><li>Test it with three odd prices</li></ol><div class="keys" data-at="1"><button type="button" class="pri" data-go="going" data-then="Started">Approve and start</button></div>`,
        ) +
        `<div class="stages" data-at="2"><ol>${STAGES.map((s, i) => `<li data-at="${i + 2}"><b>${s}</b></li>`).join("")}</ol><p data-at="6">Your checks pass, old and new. Ready for you to merge.</p></div>`,
    },
    {
      kind: "desk",
      hue: "moss",
      app: "Code",
      time: "11:42",
      ask: "Where do we set the login cookie?",
      h: "Ask where anything lives.",
      p: "New to the project, or back after a year. Ask in plain words, and get the file and the line.",
      how: ["Reads the whole project", "Answers with the file and the line", "Checks the line is really there"],
      t: [0.6, 2.1, 3.2],
      html:
        win(
          "tree",
          "Your shop",
          `<ul class="asis"><li>cart/</li><li>checkout/</li><li class="hit">login/</li><li class="in2">form.js</li><li class="in2 hit">session.js</li><li class="in2">reset.js</li><li>orders/</li><li>search/</li></ul>`,
        ) +
        win(
          "codes asis",
          "login/session.js",
          `<ol>${line(40, "const week = 7 * DAY;")}${line(41, "")}${line(42, 'set("sid", id, week);', "mark2")}${line(43, "return id;")}</ol>`,
          ' data-at="2"',
        ) +
        `<div class="reply" data-at="3"><b class="asis">login/session.js:42</b><p>It’s set here, and it lasts a week.</p></div>`,
    },
    {
      kind: "desk",
      hue: "moss",
      app: "Code",
      time: "12:05",
      ask: "What breaks if I rename startSession?",
      h: "Know what breaks before you touch it.",
      p: "X0 follows every thread from the thing you want to change, and tells you where it would hurt.",
      how: ["Everything that uses it", "The tests to run", "The part nobody tests"],
      t: [0.6, 2.3, 3.4],
      html: `<div class="graph">${web}<b class="hub asis">startSession</b>${USES.map(([n, x, y, c], i) => `<span class="asis ${c}" data-at="1" data-x="${x}" data-y="${y}" data-i="${i}">${n}</span>`).join("")}<p class="tests" data-at="2">Run <b>login</b> and <b>me</b> after</p><p class="warn" data-at="3">Nothing tests this one</p></div>`,
    },
    {
      kind: "desk",
      hue: "moss",
      app: "Code",
      time: "15:20",
      h: "The checks went red. It’s handled.",
      p: "X0 stays with your pull request. It reads why a check failed, fixes it and pushes again, and it answers the reviewer.",
      how: ["Reads what went wrong", "Fixes it and pushes", "Does what the reviewer asked"],
      t: [0.8, 2, 3.4, 4.9, 6],
      lit: [1, 2, 5],
      html: win(
        "pull",
        "Faster checkout",
        `<ul><li class="good2"><b>Style</b><em>Passed</em></li><li class="bad"><b>Tests</b><em data-off="3">Failed</em><em data-at="3">Passed</em></li></ul><p class="note" data-at="1">${typed("One test only works on Fridays. Fixed the date it checks.", 0.06, 0.3)}<small data-at="2">Pushed by X0</small></p><p class="peer" data-at="4"><i>M</i><span><b>Meera</b>Can this be called total?</span></p><p class="note done2" data-at="5">Renamed it. Thread closed.</p>`,
      ),
    },
    {
      kind: "desk",
      hue: "moss",
      app: "Terminal",
      time: "18:45",
      h: "Or never leave the terminal.",
      p: "One command in your project’s folder, and the same chat is there, with everything you’ve already said.",
      how: ["Install it with one line", "Say what you want", "Get a pull request, tested"],
      t: [0.6, 2.2, 3.5, 4.2, 4.9, 5.6],
      lit: [1, 2, 6],
      html: `<div class="term asis"><p data-at="1"><u>$</u>${typed("npm i -g @xooteqlab/xode", 0.25, 0.1)}</p><p data-at="2"><u>&gt;</u>${typed("search is slow on phones", 0.14, 0.1)}</p><p class="run" data-at="3">Plan <s>wait until typing stops</s></p><p class="run" data-at="4">Build <s>search.js</s></p><p class="run" data-at="5">Check <s>passed</s></p><p class="run end2" data-at="6">Ship <s>pull request ready</s></p></div>`,
    },
  ],
  know: [
    ["What does it work with?", "Your GitHub projects, from the app, your computer or the terminal."],
    ["Can it break my live site?", "It works on a branch of its own. Merging, or anything you can’t take back, asks you first."],
    ["How do I know it works?", "It runs your project’s own checks before and after, and says what was already broken."],
    ["Not on GitHub yet?", "Start it in your folder and it offers to make a private project for you. Your keys stay behind."],
  ],
};
