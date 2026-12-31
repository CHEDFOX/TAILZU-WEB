/* The day, moment by moment: when, what you say, what X0 answers and what is on the screen. js/pages/day.js plays it.
   kind: which shape the screen has (phone, desk, cine). takes: several answers under one heading, each with a stop of its own.
   t: when each part arrives (seconds); data-at in the markup says which part; data-perch: where X0 stands from that part on, and how big;
   press: the button the pointer presses when nobody else does. spill: what goes on behind the screen (js/pages/spill.js). */
import { MEDIA } from "../where.js";
const me = (t) => ({ me: t }),
  x0 = (say, html = "", bare = 0) => ({ say, html, bare });
export const TICK = `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;
/* the app's own "steps": a bead for now, open beads for what is next, a dotted thread between */
const steps = (l) => `<ol class="beads">${l.map(([t, n], i) => `<li${i ? "" : ' class="now"'}><b>${t}</b><small>${n}</small></li>`).join("")}</ol>`,
  win = (cls, name, body) => `<div class="win ${cls}"><header aria-hidden="true"><i></i><i></i><i></i><span>${name}</span></header>${body}</div>`,
  words = (t) =>
    t
      .split(" ")
      .map((w) => `<i>${w}</i>`)
      .join(" "),
  still = (n, cls = "") => `<img class="${cls}" src="${MEDIA}day/${n}.webp" alt="" draggable="false">`,
  cells = (n) => "<i></i>".repeat(n);
const tune = (id) => `<div class="tune" data-tune="${id}"></div>`;

export const DAY = [
  {
    kind: "phone",
    at: "7:30 AM",
    hue: "red",
    loop: 2.6,
    takes: [
      [me("Make me a song."), x0("Here. Turn it up.", `<div class="tile hum">${cells(34)}</div>`, 1)],
      [me("Film a rickshaw in the rain."), x0("Rolling.", `<div class="tile">${still("shot-1")}</div>`, 1)],
      [me("Tidy my laptop."), x0("Done. 18 files, 3 folders.", `<div class="tile trio"><i><b>Photos</b></i><i><b>Home</b></i><i><b>Work</b></i></div>`, 1)],
      [
        me("Checkout is slow. Fix it."),
        x0("Nine seconds. Now half of one.", `<div class="tile race2"><p><i></i><b class="asis">9.1 s</b></p><p><i></i><b class="asis">0.4 s</b></p></div>`, 1),
      ],
    ],
  },
  {
    kind: "phone",
    at: "7:40 AM",
    hue: "ochre",
    spill: "notes",
    h: "Your day, already in order.",
    p: "X0 finds what’s due, what clashes and when to leave.",
    chat: [
      me("What needs me today?"),
      x0(
        "Four things. Two of them want the same evening.",
        steps([
          ["Rent, due today", "Ready. It only needs your yes"],
          ["Dentist, 11 AM", "Leave at 10:25. It’s raining"],
          ["Riya lands, 6:40 PM", "Leave at 5:50 to be there first"],
          ["Dinner at 8. And dinner at 8.", "Maa’s, and Meera’s"],
        ]) + `<div class="keys"><button type="button" class="pri" data-phone="move">Move Meera to Friday</button><button type="button" data-phone="keep">Not now</button></div>`,
      ),
    ],
  },
  {
    kind: "phone",
    at: "8:30 AM",
    hue: "red",
    spill: "strings",
    list: "songs",
    h: "Say a song. Hear it.",
    p: "Any style, any mood, sung or not. Don’t like a line? Say so.",
    says: ["An Indian street-style rap.", "Rain on a train window.", "A Bombay dance floor, 1979."],
    takes: [
      [me("An Indian street-style rap."), x0("Tabla, dhol and a lot of attitude.", tune("street"), 1)],
      [me("Rain on a train window. No words."), x0("Close your eyes for this one.", tune("rain"), 1)],
      [me("A Bombay dance floor, 1979."), x0("Mind the collar.", tune("disco"), 1)],
    ],
  },
  {
    kind: "desk",
    list: "tidy",
    hue: "red",
    app: "Desktop",
    time: "10:10",
    h: "Say it. It’s done.",
    p: "X0 works on your computer. Anything that matters waits for your yes.",
    says: 5,
    get: 1,
  },
  {
    kind: "desk",
    hue: "moss",
    app: "Terminal",
    time: "11:30",
    ask: "Checkout takes nine seconds. Fix it.",
    t: [0.35, 1, 3.7, 4.6],
    press: [6.4, "[data-desk=merge]"],
    h: "Nine seconds, gone.",
    p: "X0 finds the slow line, fixes it and tests it on your computer. You merge.",
    html:
      win(
        "code asis",
        "checkout.js",
        `<ol><li>async function checkout(cart) {</li><li class="old">  for (const item of cart)</li><li class="old">    await bank.check(item);</li><li class="new" data-at="3">  await Promise.all(</li><li class="new" data-at="3">    cart.map(bank.check));</li><li>  return pay(cart);</li><li>}</li></ol>`,
      ) +
      `<div class="win race" data-at="2"><i class="perch" data-perch="2" data-z="150"></i><section><h4>One at a time<b class="asis" data-count="9.1" data-rate="3.8">0.0 s</b></h4><p class="lane slow">${cells(12)}</p></section><section data-at="3"><h4>All at once<b class="asis" data-count="0.4" data-rate="1">0.0 s</b></h4><p class="lane quick">${cells(12)}</p></section><div class="keys" data-at="4"><button type="button" class="pri" data-desk="merge">Merge</button><small role="status">48 of 48 tests passed</small></div></div>`,
  },
  {
    kind: "desk",
    hue: "sea",
    app: "Writing",
    time: "2:05",
    ask: "My phone’s in the kitchen. Tell Maa I’ve eaten.",
    t: [0.5, 1.7, 2.6, 3.5, 5],
    press: [7, "[data-desk=send]"],
    h: "Leave the phone in the kitchen.",
    p: "Your phone comes up on your screen, and X0 works it. You keep typing.",
    html:
      win(
        "page",
        "Novel, draft 9",
        `<h3>The rain had been late</h3><p class="type in">${words("all week, and so had the trains, and so, if anyone was counting, had Anand. Nobody was counting. The platform had given up on him")}</p>`,
      ) +
      `<div class="mirror" data-at="1"><i class="perch" data-perch="1" data-z="118"></i><div class="glass2"><div class="homes" aria-hidden="true"><time>2:05</time><p>${cells(12)}</p><p class="low"><i></i><i class="tap"></i><i></i></p></div><div class="maa"><header>Maa</header><p>Khaana khaya?</p><p class="mine">Haan Maa, khaa liya.</p><p class="late">Good. Call me.</p><div class="write2"><span>${words("Haan Maa, khaa liya.")}</span></div></div></div></div><div class="yes2" data-at="5"><p>Send this to Maa?</p><div class="keys"><button type="button" class="pri" data-desk="send">Send</button><button type="button" data-desk="hold">Not now</button></div></div>`,
  },
  {
    kind: "cine",
    dark: 1,
    hue: "red",
    spill: "rain",
    ask: "A rickshaw racing the monsoon. Make it a film.",
    h: "Say it. Watch it.",
    p: "X0 writes it, draws every shot, films them and cuts it together.",
  },
  {
    kind: "desk",
    dark: 1,
    night: 1,
    hue: "red",
    spill: "voice",
    app: "Talk",
    time: "11:40",
    h: "Talk to it like a friend.",
    p: "Late, early, about nothing much. Out loud, and it answers.",
    /* who, what, and X0's look meanwhile (js/pages/night.js) */
    talk: [
      ["you", "You up?", "wake"],
      ["x0", "Always. What happened?", "open"],
      ["you", "I waved back at someone. They weren’t waving at me.", "hark"],
      ["x0", "Oh no. What did you do with the hand?", "wince"],
      ["you", "Turned it into a stretch.", "hark"],
      ["x0", "Flawless. I’d have believed it.", "laugh"],
      ["you", "You’re supposed to say it’s fine.", "hark"],
      ["x0", "It’s fine. It’s also very funny.", "laugh"],
      ["you", "Okay. It’s a bit funny.", "warm"],
      ["x0", "There you are. Now sleep. I’ll ring you at seven.", "drowsy"],
    ],
    get: 1,
  },
];
