/* Around town: one small mystery. You sent 40 cakes and 39 arrived; five questions later you know who ate the other one.
   Each answer leads to the next question. The town shows it, the words stand on the ground in front, and what X0 finds is kept in a row of blocks. */
import { $, ss, cl, calm, env, picture, size, blend, RGB, TINT, tintOf, bars, P } from "../common.js";
import { to as addr } from "../where.js";

/* stop: where the camera rests; turn: how far along the street the answer comes; sign: which blocks, and which of their faces asks and which answers;
   then: the answer, line by line; flip: after how many of those lines the blocks turn (0: before the first); clue: what goes in the row */
const CASE = [
  {
    id: "plan",
    stop: 1.4,
    turn: 1.34,
    sign: "roof",
    ask: 0,
    you: "I sent 40 cakes to a wedding. 39 arrived.",
    then: [["x0", "Your plan has all 40 leaving at 10:20. So it happened on the way."]],
    clue: "10:20",
  },
  {
    id: "email",
    stop: 2.87,
    turn: 2.47,
    sign: "hotel",
    ask: 0,
    you: "Write to the hotel. Ask them to count again.",
    then: [["x0", "They did. 39 cakes, and one ribbon. Chewed."]],
    clue: "a ribbon",
  },
  {
    id: "code",
    stop: 3.815,
    turn: 3.6,
    you: "The van’s log says its door opened 8 times. Is that right?",
    then: [["x0", "No, that’s a bug. It never opened. The thief was already inside."]],
    clue: "in the van",
  },
  {
    id: "trips",
    stop: 4.47,
    turn: 4.4,
    sign: "lake",
    ask: 0,
    you: "So where did the van stop?",
    then: [["x0", "Once, by the lake. Leave now and you’re there before sunset."]],
    clue: "the lake",
  },
  {
    id: "languages",
    stop: 5.74,
    turn: 5.3,
    sign: "lake",
    ask: 2,
    you: "It’s a goat. She only speaks Italian.",
    then: [
      ["x0", bars + "Scusi, signora. Ha mangiato la torta?"],
      ["goat", "Beee."],
      ["x0", "She says it needed more lemon."],
    ],
    flip: 3,
    clue: "the goat",
  },
];
/* the same five things, on a day without a goat in it */
const NEED = [
  ["plan", "Know when it happened", "Planning"],
  ["email", "Get an answer out of someone", "Email"],
  ["code", "Fix the number that’s wrong", "Code"],
  ["trips", "Get there in time", "Trips"],
  ["languages", "Say it in their language", "Languages"],
];
/* when each set of blocks is built, as the camera comes near */
const BUILT = { roof: [0.98, 1.12], hotel: [1.82, 2.12], lake: [4.0, 4.2] };
const WHO = { you: "You", x0: "X0", goat: "The goat" };

/* What is being said: the question stands large, and steps up and back when the answer comes. */
function talk(box) {
  const put = (cls, who, html) => {
    const p = document.createElement("p");
    p.className = cls;
    p.innerHTML = `<b>${WHO[who]}</b>${html}`;
    box.append(p);
    return p;
  };
  let asked = null,
    found = null;
  const drop = (p) => {
    if (!p) return;
    p.classList.add("off");
    setTimeout(() => p.remove(), calm ? 0 : 260);
  };
  return {
    ask(html) {
      drop(asked);
      drop(found);
      found = null;
      asked = put("asked", "you", html);
    },
    say(who, html) {
      asked?.classList.add("small");
      drop(found);
      found = put("found " + who, who, html);
    },
    clear() {
      box.textContent = "";
      asked = found = null;
    },
  };
}

/** root: where the street goes; end: where the case is closed; go(): the pager. */
export function aroundTown(root, end, go, get) {
  root.innerHTML = `<div id="stage"><canvas id="town" aria-hidden="true"></canvas><h2 class="sr">Around town: who ate cake 40?</h2><div class="said" role="status"></div><nav id="clues" aria-label="What X0 found"></nav></div><div id="beats"></div>`;
  end.innerHTML = `<section class="closed dark" data-stop><div><h2>Case closed.</h2><p>Your day may not have a goat in it. It will have these.</p></div>
    <ul>${NEED.map(([id, t, n]) => `<li><a href="${addr(id)}"><span>${t}</span><small>${n}</small></a></li>`).join("")}</ul><p class="after">A new lemon cake is in the basket. X0 orders it when you say yes. ${get}</p></section>`;
  const stage = $("#stage", root),
    canvas = $("#town", root),
    beats = $("#beats", root),
    row = $("#clues", root),
    words = talk($(".said", root)),
    skin = RGB(TINT.red),
    roll = {},
    found = new Set();
  for (const q of CASE) {
    q.beat = document.createElement("div");
    q.beat.className = "beat";
    q.beat.dataset.stop = "";
    beats.append(q.beat);
    q.tab = document.createElement("button");
    q.tab.type = "button";
    q.tab.innerHTML = `<i><u>?</u><u>${q.clue}</u></i>`;
    q.tab.addEventListener("click", () => go().to(q.beat));
    row.append(q.tab);
  }
  let at = -1,
    S = 0,
    goal = 0,
    rise = 0,
    ride = null,
    said = 0,
    saidAt = 0,
    turned = 0,
    last = null,
    time = 0,
    seenAt = 0;

  const turn = (id, to, now, quick) => {
    const r = (roll[id] ||= { from: 0, to: 0, t0: -9 });
    if (r.to === to) return;
    r.from = r.to;
    r.to = to;
    r.t0 = quick ? -9 : now;
  };
  const keep = (n) => {
    found.add(n);
    CASE.forEach((q, i) => {
      q.tab.classList.toggle("found", found.has(i));
      q.tab.setAttribute("aria-label", found.has(i) ? `Clue ${i + 1}: ${q.clue}` : `Clue ${i + 1}, not found yet`);
    });
  };
  /* the blocks turn over and the clue is kept */
  const solve = (now) => {
    const q = CASE[at];
    if (q.sign) turn(q.sign, q.ask + 1, now, calm);
    keep(at);
  };

  function read(now) {
    const mid = innerHeight * 0.5;
    let i = 0;
    CASE.forEach((q, n) => {
      if (q.beat.getBoundingClientRect().top <= mid) i = n;
    });
    if (i !== at) {
      const q = CASE[i];
      if (at < 0 && i) S = goal = q.stop - 0.4;
      at = i;
      ride = null;
      turned = 0;
      said = 0;
      CASE.forEach((x, n) => x.tab.setAttribute("aria-current", n === i));
      /* streets already passed keep their answers */
      CASE.slice(0, i).forEach((x, n) => {
        keep(n);
        if (x.sign && x.sign !== q.sign) turn(x.sign, x.ask + 1, now, true);
      });
      if (q.sign) turn(q.sign, q.ask, now, q.sign !== "lake" || S < 4.05);
      words.ask(q.you);
      saidAt = now;
    }
    if (!ride) {
      const to = CASE[i].stop;
      ride = { from: S, to, t0: now, secs: cl((1.9 + Math.abs(to - S) * 2.7) / 6.5) * 6.5 };
    }
    const u = cl((now - ride.t0) / ride.secs);
    ride.u = u;
    goal = ride.from + (ride.to - ride.from) * u * u * (3 - 2 * u);
  }
  const wide = () => innerWidth > 860 && innerWidth > innerHeight * 1.05,
    /* a phone on its side: the town steps back and up, the words need the ground */
    low = () => innerHeight < 480 && innerWidth > innerHeight;

  return {
    start() {
      at = -1;
      S = goal = 1.04;
      ride = null;
      rise = 0;
      words.clear();
      found.clear();
      CASE.forEach((q) => q.tab.classList.remove("found"));
      for (const k in roll) delete roll[k];
    },
    tick(dt, clock) {
      if (env.soon) return; // the 3D is on its way: the street waits for it
      /* the story keeps its own time: while the page is busy or out of sight nothing is said that nobody could read */
      time += Math.min(0.25, clock - seenAt);
      seenAt = clock;
      const now = time;
      if (!rise) rise = now;
      read(now);
      const q = CASE[at],
        W = wide();
      S += (goal - S) * (1 - Math.exp(-dt * 7));
      if (Math.abs(goal - S) < 0.0004) S = goal;
      if (calm) S = q.stop;
      P.kick = 0;
      /* the answer: far enough down the street, or riding back up it nearly there, and not before you could read the question */
      const there = calm || (ride.from > ride.to ? ride.u > 0.8 : S >= q.turn - 0.002) || ride.u >= 1;
      if (!turned && there && (calm || now - saidAt > (at ? 2.6 : 3.9))) {
        turned = now;
        if (!q.flip) solve(now);
      }
      if (turned && said < q.then.length && (calm || now - (said ? saidAt : turned) > (said ? 2.3 : 0.45))) {
        words.say(...q.then[said++]);
        saidAt = now;
        if (said === q.flip) solve(now);
      }
      const signs = {};
      for (const id in BUILT) {
        const r = roll[id] || { from: 0, to: 0, t0: -9 },
          [a, b] = BUILT[id];
        if (S > a) signs[id] = { up: calm ? 1 : id === "roof" ? cl((now - rise - 0.5) / 1.3) : ss(a, b, S), from: r.from, to: r.to, u: cl((now - r.t0) / 1.5) };
      }
      if (S > 2.6) delete signs.roof;
      size(canvas);
      last = picture(canvas, S, {
        tint: blend(skin, tintOf(q.id), 1),
        id: env.noGL ? "sign-" + q.id : undefined,
        t: now,
        rise: calm ? 1 : ss(0, 1.3, now - rise),
        signs,
        lift: low() ? -0.1 : W ? -0.12 : -0.03,
        room: low() ? 1.3 : W ? 1.13 : 1.04,
      });
      stage.classList.toggle("night", last.dark);
      const v = Math.round(cl(last.bg) * 255);
      stage.style.setProperty("--sky", `${v},${v},${v}`);
    },
    get dark() {
      return !!last?.dark;
    },
    stage,
    /* for the checks: where it is, and a way to be there at once */
    state: () => ({
      at,
      S: +S.toFixed(3),
      u: +(ride?.u || 0).toFixed(2),
      turned: !!turned,
      said,
      found: [...found].sort().join(""),
      faces: Object.fromEntries(Object.entries(roll).map(([k, r]) => [k, r.to])),
    }),
    snap(now = time) {
      rise = -9e9;
      read(now);
      if (ride) ride.t0 = -9e9;
      read(now);
      S = goal;
      saidAt = -9;
    },
  };
}
