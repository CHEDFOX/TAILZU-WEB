/* One day on one screen. It is a phone, then it stretches into a computer, then folds back: what starts in your hand carries on at your desk.
   The phone is the app's own chat screen, at its own sizes. The computer does what the desktop app does. X0 rides on the edge the whole way. */
import { rider as ride } from "../x0/rider.js";
import { get } from "../common.js";
import { LINES, deskTop } from "./desk.js";
import { MEDIA } from "../where.js";
const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)],
  calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const I = (d, w = 1.7, z = 20) =>
  `<svg viewBox="0 0 24 24" width="${z}" height="${z}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const PLUS = "M12 5v14M5 12h14",
  MIC = "M12 3h0a3 3 0 0 1 3 3v5a3 3 0 0 1 -3 3h0a3 3 0 0 1 -3 -3v-5a3 3 0 0 1 3 -3zM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21",
  BALLOON = "M12 3.5c-3.5 0-6 2.7-6 6.1 0 3.7 3 6.8 6 7.4 3-.6 6-3.7 6-7.4 0-3.4-2.5-6.1-6-6.1zM10.9 18.7 12 17l1.1 1.7zM12 18.7c-1.3 1 1.3 1.7 0 2.8",
  PLANE = "M12 1.8c1 0 1.6 1.4 1.6 3.2v4l8 6.6v1.9l-8-2.9-.3 4 2.7 2.3v1.3L12 21.2l-4 1v-1.3l2.7-2.3-.3-4-8 2.9v-1.9l8-6.6V5c0-1.8.6-3.2 1.6-3.2z";
const TALK = `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.6 11.8v-1.6a7.4 7.4 0 0 1 14.8 0v1.6" stroke-width="2.1"/><path d="M4.5 10.8h.4a1.9 1.9 0 0 1 1.9 1.9v3.2a1.9 1.9 0 0 1-1.9 1.9h-.4a1.9 1.9 0 0 1-1.9-1.9v-3.2a1.9 1.9 0 0 1 1.9-1.9zM19.1 10.8h.4a1.9 1.9 0 0 1 1.9 1.9v3.2a1.9 1.9 0 0 1-1.9 1.9h-.4a1.9 1.9 0 0 1-1.9-1.9v-3.2a1.9 1.9 0 0 1 1.9-1.9z" fill="#fff" stroke-width=".8"/><path d="M19.3 17.8v.4a2.6 2.6 0 0 1-2.6 2.6h-2.4" stroke-width="1.8"/><path d="M12.1 19.2h1a1.5 1.5 0 0 1 0 3h-1a1.5 1.5 0 0 1 0-3zM10.9 6h2.2a3.6 3.6 0 0 1 3.6 3.6v4.4a3.6 3.6 0 0 1-3.6 3.6h-2.2a3.6 3.6 0 0 1-3.6-3.6V9.6A3.6 3.6 0 0 1 10.9 6z" fill="#fff" stroke-width=".6"/><path d="M10.2 10.6v2.2M13.8 10.6v2.2" stroke="#0a0a0a" stroke-width="2"/></svg>`;
const ring = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}"/>`,
  DOCK = `<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path fill="none" d="M6.4 9.8C7.6 13.4 10.6 15.6 12 18.6M17.6 9.8C16.4 13.4 13.4 15.6 12 18.6M12 7.5C12.5 11.8 11.6 15.4 12 18.6M10.6 20.4c1-1.4 1.8-1.4 2.8 0"/>${ring(6.4, 7.1, 2.7)}${ring(17.6, 7.1, 2.7)}${ring(12, 4.8, 2.7)}</svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 4.5h17v6h-17zM3.5 13.5h7.5v6H3.5zM14 13.5h6.5v6H14z"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 7C10.2 5.6 7.3 5 3.2 5.3v12.9c4.1-.3 7 .3 8.8 1.8M12 7c1.8-1.4 4.7-2 8.8-1.7v12.9c-4.1-.3-7 .3-8.8 1.8M12 7v13M5.6 9c1.6 0 3 .3 4.2.9M5.6 12c1.6 0 3 .3 4.2.9M14.2 9.9c1.2-.6 2.6-.9 4.2-.9M14.2 12.9c1.2-.6 2.6-.9 4.2-.9M14.2 15.9c1.2-.6 2.6-.9 4.2-.9"/></svg>`;
const me = (t) => ({ me: t }),
  voice = (t) => ({ me: t, voice: 1 }),
  x0 = (say, html = "") => ({ say, html });
/* the app's own "steps": a bead for now, open beads for what is next, a dotted thread between */
const steps = (l) => `<ol class="beads">${l.map(([t, n], i) => `<li${i ? "" : ' class="now"'}><b>${t}</b><small>${n}</small></li>`).join("")}</ol>`,
  tools = `<p class="tools" aria-hidden="true"><span>Copy</span><span>Share</span><span>Report</span></p>`;
const BILL = `<p><span>Lemon cake, minus one</span><span><s>−99.50</s></span></p><p class="sum"><span>Total</span><span>99.50</span></p>`;
const bars = `<span class="voice" aria-hidden="true">${"<b></b>".repeat(10)}</span>`,
  TICK = `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;
const win = (cls, name, body) => `<div class="win ${cls}"><header aria-hidden="true"><i></i><i></i><i></i><span>${name}</span></header>${body}</div>`,
  words = (t) =>
    t
      .split(" ")
      .map((w, i) => `<i>${w}</i>`)
      .join(" "),
  pill = (t) => `<div class="pill" data-at="1">${t}</div>`;
/* t: when each part arrives (seconds); data-at in the markup says which part; data-perch where X0 stands from that part on, and how big */
const table = (n, seats) =>
    `<div class="table"><b>${n}</b>${seats.map((s) => `<span${s === "Your ex" ? ' class="ex"' : s ? "" : ' class="free"'}>${s || "free"}</span>`).join("")}</div>`,
  face = (n, c = "") => `<div class="tile ${c}">${c === "boo" ? `<img src="${MEDIA}things/ghost.webp" alt="">` : "<u></u><s></s>"}<span>${n}</span></div>`;
/* things: phone [picture, x, y, size, turn, blur, colour], computer [picture, x, y, size, turn, colour]; one that is in the next scene too travels there */
const DAY = [
  {
    kind: "phone",
    at: "7:45 am",
    hue: "red",
    chat: [
      me("What needs me today?"),
      x0(
        "Three things. One of them is a rooster.",
        steps([
          ["The wedding cake", "It’s taller than you. Leave at 10:20, slowly"],
          ["A letter to next door", "Their rooster starts at 4"],
          ["The shop sold minus one cake", "There’s a fix to show you"],
        ]),
      ),
    ],
    things: [
      ["rooster", 44, 262, 112, -8, 0, 1],
      ["ring", 562, 300, 74, 14],
      ["cake", 566, 640, 118, 10, 0, 1],
      ["alarm", 50, 676, 84, -12, 1.5],
    ],
  },
  {
    kind: "phone",
    at: "8:10 am",
    hue: "ochre",
    h: "Know when to leave. And how slowly.",
    p: "X0 works back from where you need to be.",
    chat: [
      me("Wedding at 11, 35 minutes away. The cake is huge, so add 5."),
      x0(
        "Leave at 10:20. One coffee first, nowhere near the cake.",
        steps([
          ["Coffee, at a distance", "10 am"],
          ["Leave, slowly", "10:20, 35 min drive, 5 to carry the cake"],
          ["The wedding", "11 am. Hand over the cake. Breathe"],
        ]),
      ),
    ],
    things: [
      ["cake", 572, 500, 146, 8, 0, 1],
      ["ring", 46, 300, 80, -12],
      ["coffee", 48, 650, 86, -14, 1.2, 1],
    ],
  },
  {
    kind: "desk",
    hue: "red",
    app: "Seating plan",
    time: "8:40",
    ask: "Why is my ex at table 4?",
    t: [0.35, 1.15],
    h: "Ask why your ex is at table 4.",
    p: "At your desk, X0 looks at what’s on the screen and points. Like the answer? It does the small job too.",
    html:
      win(
        "seats",
        "Wedding, final, FINAL",
        `<div class="tables">${table(4, ["You", "Aunt Jo", "Your ex"])}${table(11, ["The band", "Noor", "Uncle Al"])}${table(19, ["Gerald", "A goat", ""])}</div>`,
      ) +
      `<div class="card" data-at="2"><i class="perch" data-perch="2" data-z="138"></i><h4>X0<small>Seating plan</small></h4><p class="q">Why is my ex at table 4?</p><p class="a" role="status">Because the plan seats people by surname. Table 19 has a free chair, by the door.</p><div class="keys"><button type="button" class="pri" data-desk="move">Move them</button><button type="button" data-desk="leave">Not now</button></div></div>`,
    things: [
      ["ring", 852, 200, 80, 14],
      ["slice", 24, 470, 92, -10, 1],
      ["shades", 812, 624, 88, 10],
    ],
  },
  {
    kind: "phone",
    at: "9:05 am",
    hue: "sand",
    h: "Say it crossly. Send it kindly.",
    p: "X0 turns the grumble into a letter you’d sign. You press send.",
    chat: [
      voice("Tell next door their rooster thinks 4 a.m. is morning. Be nice"),
      x0(
        "Here’s the nice version. It waits for you.",
        `<div class="box mail"><small>To next door. A small thing about Gerald</small><p>Gerald has a wonderful voice, and we hear all of it from 4 a.m. Could he sleep indoors until 7? We’ll bring cake.</p></div><div class="keys"><button type="button" class="pri" data-phone="send">Send</button><button type="button" data-phone="short">Shorter</button></div>`,
      ),
    ],
    things: [
      ["rooster", 574, 392, 146, 10, 0, 1],
      ["alarm", 44, 330, 84, -14],
      ["envelope", 44, 650, 102, -10, 0, 1],
      ["moon", 566, 672, 66, 12, 1.5],
    ],
  },
  {
    kind: "desk",
    hue: "voice",
    app: "Messages",
    time: "9:20",
    ask: "um good news everyone, Gerald’s on the the flexible hours now, so he starts at, uh, 7",
    t: [0.45, 1.7],
    h: "Talk to your computer. It types.",
    p: "In any app, wherever your cursor is. The ums stay with you.",
    html:
      win(
        "chat",
        "Our street",
        `<div class="talkers"><p><b>Number 9</b>Has anyone seen the rooster?</p><p><b>Number 4</b>Don’t jinx it. I slept.</p></div><p class="type" data-at="2">${words("Good news, everyone. Gerald’s on flexible hours now, so he starts at 7.")}</p>`,
      ) + pill(`<span class="hears"><em></em>Listening</span><span class="typed2">${TICK}Typed</span>`),
    things: [
      ["rooster", 846, 214, 124, 10, 1],
      ["alarm", 26, 330, 82, -12],
      ["coffee", 806, 618, 88, -8, 1],
    ],
  },
  {
    kind: "desk",
    clip: 1,
    hue: "red",
    app: "Desktop",
    time: "12:10",
    h: "Say it. It’s done.",
    p: "X0 works on your computer. Anything that matters waits for your yes.",
    get: 1,
    things: [
      ["sandwich", 850, 206, 90, 12],
      ["coffee", 22, 470, 84, -10, 1],
      ["sun", 826, 630, 84, 8],
    ],
  },
  {
    kind: "phone",
    at: "1:15 pm",
    hue: "moss",
    h: "Someone bought minus one cake. Fix it from the queue.",
    p: "X0 finds the bug and tests the fix. You merge it.",
    chat: [
      me("The shop just sold minus one cake. We paid them."),
      x0(
        "Found it. The cart lets people order less than nothing.",
        `<div class="box bill">${BILL}</div><div class="keys"><button type="button" class="pri" data-phone="merge">Merge</button><button type="button" data-phone="see">See the change</button></div>`,
      ),
    ],
    things: [
      ["slice", 570, 470, 128, 8, 0, 1],
      ["laptop", 40, 322, 102, -10],
      ["coin", 50, 676, 82, 12, 1.2, 1],
    ],
  },
  {
    kind: "desk",
    hue: "code",
    app: "Terminal",
    time: "1:30",
    ask: "Someone sent a cake to the Moon. Make the shop stop that.",
    t: [0.4, 1, 1.7, 2.4, 3],
    h: "Stop the shop delivering to the Moon.",
    p: "Same shop, now at your desk. X0 runs the tests on your own computer and waits for you to merge.",
    html:
      win("shop", "Cake shop", `<p>Lemon cake</p><dl><dt>Deliver to</dt><dd class="to">The Moon</dd><dt>Arrives</dt><dd class="when">Tomorrow, by 9</dd></dl>`) +
      `<div class="win term"><i class="perch" data-perch="1" data-z="150"></i><pre><span data-at="1">reading checkout.js</span><span data-at="2">found it: any address will do</span><span data-at="3">testing on this computer</span><span data-at="4">48 of 48 passed</span></pre><div class="keys" data-at="5"><button type="button" data-desk="merge">Merge</button><small role="status">Your yes first.</small></div></div>`,
    things: [
      ["moon", 846, 176, 100, 12, 1],
      ["rocket", 26, 440, 96, -8],
      ["slice", 812, 612, 98, 6, 1],
    ],
  },
  {
    kind: "desk",
    hue: "meetings",
    app: "Video call",
    time: "2:30",
    ask: "Take notes. I’ll nod.",
    t: [0.35, 1, 1.7, 2.3],
    h: "Say “take notes”. Then just nod.",
    p: "X0 writes down what was agreed, and who has to do it. Even with a ghost in the call.",
    html:
      win("call", "The ghost, again", `<div class="tiles">${face("Noor")}${face("Landlord")}${face("You", "nod")}${face("The ghost", "boo")}</div>`) +
      win(
        "notes2",
        "Notes",
        `<ul><li data-at="2">The ghost can stay.</li><li data-at="3">Noor tells the landlord, slowly.</li><li data-at="4">You ask it about the piano.</li></ul>`,
      ) +
      `<div class="pill big" data-at="1"><i class="perch" data-perch="1" data-z="150"></i>Taking notes <time>24:10</time></div>`,
    things: [
      ["ghost", 850, 190, 110, 10],
      ["piano", 22, 440, 96, -10, 1],
      ["coffee", 806, 622, 84, -8, 1],
    ],
  },
  {
    kind: "phone",
    at: "4 pm",
    hue: "sea",
    h: "Walk off an argument about soup.",
    p: "X0 starts at sunset and plans back to now.",
    chat: [
      me("We argued about soup. Somewhere by the water?"),
      x0(
        "Go now. Sunset fixes most soup.",
        steps([
          ["Pick up a picnic, no soup", "4:30 pm"],
          ["Walk it off along the shore", "5:15 pm"],
          ["The end of the pier", "7:30 pm, sunset is at 8"],
        ]),
      ),
    ],
    things: [
      ["soup", 572, 440, 140, 8],
      ["sun", 44, 312, 86, 0, 0, 1],
      ["basket", 46, 650, 114, -8, 0, 1],
      ["shades", 562, 664, 86, 12, 1.2],
    ],
  },
  {
    kind: "phone",
    at: "9 pm",
    hue: "pine",
    h: "Learn to say sorry. In Italian. To a goat.",
    p: "X0 plays the other side. You answer out loud.",
    chat: [
      x0("You’re in Tuscany and you sat on a goat’s lunch. Say sorry."),
      voice("Mi scusi, signora capra"),
      x0(
        "Lovely, and very polite. The goat says “Beee.”",
        `<p class="q">What do you say back?</p><div class="keys chips"><button type="button" data-phone="pick" data-pick="Grazie">Grazie</button><button type="button" data-phone="pick" data-pick="Prego">Prego</button><button type="button" data-phone="pick" data-pick="Beee">Beee</button></div>`,
      ),
    ],
    things: [
      ["goat", 574, 330, 150, 6],
      ["sandwich", 44, 650, 106, -12, 0, 1],
      ["moon", 566, 664, 62, 16, 1.5, 1],
    ],
  },
];
/* the two shapes, measured from the middle of the stage (on a phone's own small window: from its top) */
const SHAPE = {
  wide: { phone: { x: -203, y: -321, w: 406, h: 730, r: 58, px: 0, py: -327, z: 222 }, desk: { x: -408, y: -242, w: 816, h: 502, r: 30, px: 0, py: -238, z: 196 } },
  slim: { phone: { x: -203, y: 90, w: 406, h: 730, r: 58, px: 0, py: 88, z: 180 }, desk: { x: -216, y: 78, w: 432, h: 404, r: 26, px: 0, py: 82, z: 170 } },
};
const SLIMDESK = [
  [392, 40, 78],
  [62, 42, 62],
  [404, 508, 74],
];
/** onHop: X0 gives a little jump. still(): whether nobody is scrolling right now. */
export function dayFlow(root, onHop, still) {
  root.innerHTML = `<div class="holder"><div class="set" role="group" aria-label="X0 on your phone and your computer"><i class="shade"></i><div class="dev"><div class="glass"><div class="app"><div class="head" aria-hidden="true"><i>${I(PLUS)}</i><i>${I(BALLOON)}</i></div><div id="chat"></div><div class="foot" aria-hidden="true"><div class="field"><i>${I(PLUS)}</i><span></span><i class="mic">${I(MIC, 1.7, 18)}</i><i class="go">${TALK}</i></div><div class="dock">${DOCK}</div></div></div><div class="scr"><div class="menubar" aria-hidden="true"><b></b><span>File</span><span>Edit</span><span>View</span><time></time></div><div id="scene"></div></div></div></div><div class="mover"><canvas class="mini rider" data-hue="red" aria-hidden="true"></canvas></div><p class="you ask2" hidden></p></div></div><div class="words">${DAY.map((d, i) => (i ? `<section class="step${d.clip ? ` list"><div class="pin">` : `" data-stop>`}<h2>${d.h}</h2><p>${d.p}</p>${d.clip ? `<ol class="todo-here"></ol>` : ""}${d.get ? `${get("day", "Get it for your computer")}` : ""}${d.clip ? `</div>${'<i class="mark" data-stop></i>'.repeat(LINES)}` : ""}</section>` : `<section class="step first" data-stop><h1>Just say it.</h1><p>X0 plans it, writes it, finds it, fixes it. You have the last word.</p><button type="button" class="visor open">What do you need?</button></section>`)).join("")}</div>`;
  const set = $(".set", root),
    chat = $("#chat", root),
    field = $(".field", root),
    typed = $("span", field),
    go = $(".go", field),
    scene = $("#scene", root),
    ask = $(".ask2", root),
    mover = $(".mover", root),
    rider = $(".rider", root),
    holder = $(".holder", root),
    parts = $$(".step", root),
    marks = $$(".mark", root),
    slim = matchMedia("(max-width: 860px) and (max-aspect-ratio: 5/4), (max-aspect-ratio: 21/20)"),
    EMPTY = "Say it…  / a bot, @ someone";
  let step = -1,
    run = 0,
    k = 0,
    line = 0,
    kind = "phone";
  const wait = (ms) => new Promise((r) => setTimeout(r, calm ? 0 : ms)),
    shapes = () => SHAPE[slim.matches ? "slim" : "wide"],
    add = (cls, html) => {
      const d = document.createElement("div");
      d.className = cls;
      d.innerHTML = html;
      chat.append(d);
      return d;
    },
    said = (t) =>
      t
        .split(" ")
        .map((w, i) => `<i>${w}</i>`)
        .join(" ");
  const type = (t, how = "") => {
    field.className = "field " + how;
    typed.textContent = t || EMPTY;
    go.innerHTML = how === "full" ? I(PLANE, 1.6, 19) : how === "hear" ? "<b></b>" : TALK;
  };
  type("");
  const by = (D) => `<p class="by"><img src="${MEDIA}faces/${D.hue}.webp" alt="X0" width="22" height="22">${D.at}</p>`,
    answer = (D, m) => `${by(D)}<p class="say">${said(m.say)}</p>${m.html || ""}${tools}`;
  /* The screen is one number: 0 is the phone, 1 is the computer. It moves on a spring, everything is drawn from it, and it can turn round half way. */
  const dev = $(".dev", root),
    app = $(".app", root),
    scr = $(".scr", root),
    glassEl = $(".glass", root),
    shade = $(".shade", root),
    X = ride(mover, rider),
    desk = deskTop(onHop, () => [G.x + G.w / 2, G.y + G.h / 2]);
  mover.before(desk.bird);
  $(".todo-here", root).replaceWith(desk.todo);
  const mix = (a, b, u) => a + (b - a) * u,
    ss = (a, b, v) => {
      v = Math.min(1, Math.max(0, (v - a) / (b - a)));
      return v * v * (3 - 2 * v);
    },
    px = (v) => v.toFixed(2) + "px",
    KEYS = ["x", "y", "w", "h", "r", "px", "py", "z"];
  let m = 0,
    mv = 0,
    aim = 0,
    since = 9,
    drawn = "",
    G = null,
    spotKey = "",
    spot = null;
  function form(dt) {
    const H = innerHeight,
      W = innerWidth,
      thin = slim.matches,
      cw = holder.clientWidth,
      to = kind === "desk" ? 1 : 0;
    if (to !== aim) {
      aim = to;
      since = 0;
    }
    if (calm || !G) {
      m = to;
      mv = 0;
    } else {
      const n = Math.ceil(dt / 0.004),
        h = dt / n;
      for (let i = 0; i < n; i++) {
        since += h;
        const g = 0.04 + 0.96 * ss(0, 0.3, since);
        mv += (-(m - to) * 112 * g - mv * 19.6 * (0.4 + 0.6 * g)) * h;
        m += mv * h;
      }
      if (Math.abs(m - to) < 0.0004 && Math.abs(mv) < 0.004) {
        m = to;
        mv = 0;
      }
    }
    const key = [m.toFixed(5), W, H, cw].join();
    if (key === drawn) return;
    drawn = key;
    const { phone: a, desk: b } = shapes(),
      sa = thin ? Math.min((H * 0.66 - 66) / 588, W / 432) : Math.min(1.3, (H - 92) / 840, cw / 640),
      sb = thin ? Math.min((H * 0.66 - 66) / 568, W / 452) : Math.min(1.12, (H - 96) / 690, cw / 890),
      u = Math.min(1, Math.max(0, m));
    G = {};
    for (const q of KEYS) G[q] = mix(a[q], b[q], m);
    set.dataset.kind = kind;
    set.style.top = thin ? "66px" : `calc(50% + ${mix(32 + 11 * sa, 26, m).toFixed(2)}px)`;
    set.style.transform = `scale(${mix(sa, sb, m).toFixed(4)})`;
    dev.style.left = px(G.x);
    dev.style.top = px(G.y);
    dev.style.width = px(G.w);
    dev.style.height = px(G.h);
    dev.style.borderRadius = px(G.r);
    glassEl.style.borderRadius = px(G.r - 8);
    dev.style.setProperty("--st", ss(0.6, 1, u).toFixed(3));
    shade.style.transform = `translate(${px(G.x + G.w / 2 - 500)},${px(G.y + G.h - 60)}) scale(${(G.w / 840).toFixed(4)},1)`;
    /* what was on the screen shrinks into it while the next one grows under it: never an empty screen */
    const oa = 1 - ss(0.14, 0.5, u),
      ob = ss(0.1, 0.46, u);
    app.style.opacity = oa.toFixed(3);
    app.style.visibility = oa > 0.004 ? "" : "hidden";
    app.style.transform = `scale(${mix(1, 0.56, u).toFixed(4)})`;
    scr.style.opacity = ob.toFixed(3);
    scr.style.visibility = ob > 0.004 ? "" : "hidden";
    scr.style.transform = `scale(${mix(0.6, 1, m).toFixed(4)})`;
  }
  /* X0 stands with its middle on an edge: the top of the screen, a card, the terminal, the pill at the foot */
  function stand(dt) {
    let id = "edge",
      to = [G.x + G.w / 2, G.py, G.z],
      how;
    const on = kind === "desk" && m > 0.8,
      at = on && DAY[step].clip ? desk.stand() : null;
    if (at) {
      id = "desk " + at.id;
      to = [G.x + G.w / 2 + at.to[0], G.y + G.h / 2 + at.to[1], at.to[2]];
      how = at.how;
    } else if (on) {
      const el = $$("[data-perch]", scene)
        .filter((q) => +q.dataset.perch <= k)
        .pop();
      if (el) {
        id = step + ":" + el.dataset.perch;
        const key = id + drawn + scene.className + (el.offsetParent?.offsetHeight || 0);
        if (key !== spotKey) {
          spotKey = key;
          const g = shapes().desk;
          let x = g.x + 8,
            y = g.y + 37;
          for (let n = el; n && n !== scene; n = n.offsetParent) {
            x += n.offsetLeft;
            y += n.offsetTop;
          }
          spot = [x, y, +el.dataset.z * (slim.matches ? 0.86 : 1)];
        }
        to = spot;
      }
    }
    X.tick(to, id, dt, how);
  }
  /* the things around it: moved by transform only, so nothing has to be laid out again on the way */
  function things(D) {
    const left = $$(".thing:not(.gone)", root),
      thin = slim.matches;
    D.things.forEach((q, j) => {
      const desk = D.kind === "desk",
        [n, X0, Y0, w0, r] = q,
        c = desk ? q[5] : q[6],
        b = desk ? 0 : q[5] || 0,
        t = desk && thin ? SLIMDESK[j] : null,
        w = t ? t[2] : w0,
        x = t ? t[0] - 226 : desk ? X0 - 440 : X0 - 300,
        y = t ? t[1] : desk ? Y0 - 330 : thin ? Y0 + 2 : Y0 - 415;
      let el = left.find((o) => o.dataset.n === n);
      if (el) left.splice(left.indexOf(el), 1);
      else {
        el = document.createElement("div");
        el.className = "thing";
        el.dataset.n = n;
        const im = new Image();
        im.src = `${MEDIA}things/${n}.webp`;
        im.alt = "";
        im.style.animationDelay = (0.06 + j * 0.07).toFixed(2) + "s";
        el.append(im);
        mover.before(el);
      }
      el.classList.toggle("hue", !!c);
      el.classList.toggle("soft", b > 0);
      el.classList.toggle("back", !desk && !!(b || j % 2));
      el.style.transform = `translate(${x - 80}px,${y - 80}px) rotate(${r}deg) scale(${(w / 160).toFixed(3)})`;
    });
    left.forEach((o) => {
      o.classList.add("gone");
      setTimeout(() => o.remove(), calm ? 0 : 400);
    });
  }
  const upto = (n) => {
    k = n;
    scene.dataset.k = n;
    $$("[data-at]", scene).forEach((x) => x.classList.toggle("in", +x.dataset.at <= n));
  };
  async function show(i) {
    if (i === step) return;
    if (DAY[step]?.clip) desk.stop();
    const first = step < 0,
      turn = !first && DAY[i].kind !== kind;
    step = i;
    const mine = ++run,
      D = DAY[i],
      ok = () => mine === run;
    kind = D.kind;
    k = 0;
    ask.hidden = true;
    rider.dataset.hue = D.hue;
    things(D);
    if (kind === "phone") {
      const old = [...chat.children];
      type("");
      if (turn) {
        old.forEach((o) => o.remove());
        setTimeout(() => {
          if (kind === "phone") scene.innerHTML = "";
        }, 600);
      } else old.forEach((o) => o.classList.add("out"));
      if (!first && !turn) X.hop();
      if (turn) {
        chat.textContent = "";
        add("since", `Today, ${D.at}`);
        if (D.chat[0].me) add("m you", D.chat[0].me);
      }
      if (!first) await wait(turn ? 330 : 170);
      if (!ok()) return;
      if (!turn) {
        old.forEach((o) => o.remove());
        chat.textContent = "";
        add("since", `Today, ${D.at}`);
        if (!first) await wait(40);
      }
      for (const m of turn && D.chat[0].me ? D.chat.slice(1) : D.chat) {
        if (!ok()) return;
        if (m.me) {
          if (m.voice) {
            type("", "hear");
            await wait(420);
            if (!ok()) return;
          }
          type(m.me, "full");
          await wait(340);
          if (!ok()) return;
          type("");
          add("m you", m.me);
          onHop(0.5);
          await wait(160);
        } else {
          const t = add("m bot", `${by(D)}<p class="busy"><b></b><b></b><b></b></p>`);
          await wait(m.html ? 420 : 300);
          if (!ok()) return;
          t.innerHTML = answer(D, m);
          $$(".say i", t).forEach((x, i) => (x.style.animationDelay = (i * 0.025).toFixed(3) + "s"));
          onHop(0.9);
          await wait(260 + m.say.split(" ").length * 22);
        }
      }
    } else {
      scene.className = "";
      if (D.clip) scene.replaceChildren(...desk.on);
      else scene.innerHTML = D.html;
      $$(".type i", scene).forEach((x, n) => (x.style.animationDelay = (n * 0.055).toFixed(3) + "s"));
      $(".menubar b", root).textContent = D.app;
      $(".menubar time", root).textContent = D.time;
      upto(0);
      if (turn)
        setTimeout(() => {
          if (kind === "desk") chat.textContent = "";
        }, 600);
      if (D.clip) return desk.start(line);
      const lag = turn ? 420 : 120;
      await wait(lag);
      if (!ok()) return;
      ask.innerHTML = bars + D.ask;
      ask.hidden = false;
      onHop(0.6);
      let t = 0.12;
      for (let n = 0; n < D.t.length; n++) {
        await wait((D.t[n] - t) * 1000);
        if (!ok()) return;
        t = D.t[n];
        upto(n + 1);
        onHop(0.6);
      }
    }
  }
  chat.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-phone]");
    if (!b || b.disabled) return;
    const mine = run,
      D = DAY[step],
      ok = () => mine === run,
      c = b.closest(".bot"),
      k = b.dataset.phone,
      last = () => {
        $$("button", c).forEach((x) => (x.disabled = true));
        onHop(1.5);
      },
      done = (t) => {
        $(".keys", c).outerHTML = `<p class="done">${I("M5 12.5l4.5 4.5L19 7.5", 2, 18)}${t}</p>`;
      };
    if (k === "short") {
      $(".mail p", c).textContent = "Lovely rooster. Could he start at 7? We’ll bring cake.";
      b.disabled = true;
      onHop(1);
    }
    if (k === "send") {
      last();
      done("Sent. Sleep well.");
      $$(".thing", root)
        .filter((x) => x.dataset.n === "envelope")
        .forEach((x) => x.classList.add("fly"));
    }
    if (k === "see") {
      const s = b.textContent === "See the change";
      $(".bill", c).innerHTML = s ? `<pre><s>qty = Number(input)</s>\nqty = Math.max(1, Number(input))</pre>` : BILL;
      b.textContent = s ? "See the total" : "See the change";
      onHop(0.6);
    }
    if (k === "merge") {
      last();
      done("Merged. Cakes are positive again.");
    }
    if (k === "pick") {
      last();
      b.classList.add("pri");
      await wait(300);
      if (!ok()) return;
      $(".tools", c)?.remove();
      c.insertAdjacentHTML(
        "beforeend",
        `<p class="done">${I("M5 12.5l4.5 4.5L19 7.5", 2, 18)}${b.dataset.pick === "Beee" ? "Perfetto. Fluent, even." : "Perfetto. The goat forgives you."}</p>`,
      );
    }
  });
  scene.addEventListener("click", (e) => {
    const b = e.target.closest("[data-desk]");
    if (!b || b.disabled) return;
    const d = b.dataset.desk,
      keys = b.closest(".keys");
    onHop(1.5);
    if (d === "move") {
      const x = $(".ex", scene),
        f = $(".free", scene),
        at = (n) => {
          let X = 0,
            Y = 0;
          for (; n && n !== scene; n = n.offsetParent) {
            X += n.offsetLeft;
            Y += n.offsetTop;
          }
          return [X, Y];
        },
        [a, c] = at(x),
        [g, h] = at(f);
      x.style.transform = `translate(${g - a}px,${h - c}px)`;
      scene.classList.add("moved");
      $(".a", scene).textContent = "Moved. It’s a long walk to the bar.";
      keys.remove();
    }
    if (d === "leave") {
      $(".a", scene).textContent = "Left where they were. Brave.";
      scene.classList.add("left");
      keys.remove();
    }
    if (d === "merge") {
      b.disabled = true;
      b.innerHTML = TICK + "Merged";
      $("small", keys).textContent = "Earth only, for now.";
      $(".to", scene).textContent = "Earth";
      $(".when", scene).textContent = "Tomorrow, by 9";
      scene.classList.add("merged");
    }
  });
  slim.addEventListener("change", () => {
    if (step >= 0) things(DAY[step]);
  });
  const last = (els, mid) => els.reduce((at, q, i) => (q.getBoundingClientRect().top < mid ? i : at), 0);
  /* The desktop has a stop for each thing you say, while the screen and the words stay where they are. Scroll, and it goes to that one;
     leave it alone, and it goes on by itself with the page moving along unseen, so the next flick is always the next thing. */
  function follow(mid) {
    const n = last(marks, mid);
    if (n !== line) desk.to((line = n));
    else if (desk.at !== null && desk.at !== n && still()) {
      line = desk.at;
      scrollBy({ top: marks[line].getBoundingClientRect().top - marks[n].getBoundingClientRect().top, behavior: "instant" });
    }
  }
  return {
    start() {
      step = -1;
      run++;
      kind = "phone";
      drawn = spotKey = "";
      G = null;
      m = mv = 0;
      X.reset();
      chat.textContent = scene.innerHTML = "";
      ask.hidden = true;
      type("");
      $$(".thing", root).forEach((o) => o.remove());
    },
    step: () => step,
    kind: () => kind,
    clip: desk.state,
    stop() {
      if (DAY[step]?.clip) desk.stop();
    },
    tick(dt) {
      const mid = innerHeight * (slim.matches ? 0.76 : 0.55);
      const at = last(parts, mid);
      if (at !== step) line = last(marks, mid);
      show(at);
      if (DAY[at].clip) follow(mid);
      form(dt);
      if (DAY[step].clip) desk.tick(dt);
      stand(dt);
    },
    now: () => ({ m, box: G, x0: X.now() }),
  };
}
