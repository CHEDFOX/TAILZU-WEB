/* Around town: it is Mia's birthday, you forgot, and there are twelve hours to put it right.
   Each stop is the next thing that could still go wrong. The town shows it, a few small words stand on the ground in front, and a small block is filled for each thing that is sorted. */
import { $, ss, cl, calm, env, picture, size, bars } from "../common.js";
import { to as addr } from "../where.js";
import { DAY } from "./places.js";

/* id: the still for browsers without 3D; stop: where the camera rests; turn: how far along the street the answer comes; sign: which blocks, and which of their faces
   asks and which answers; then: what X0 says, line by line; flip: after how many of those lines the blocks turn (0: before the first); kept: what the small block says to a screen reader */
const STORY = [
  {
    id: "cake",
    stop: 1.4,
    turn: 1.34,
    sign: "roof",
    ask: 0,
    you: "I forgot Mia’s birthday.",
    then: ["Shall I order her cake?"],
    kept: "a cake",
  },
  {
    id: "table",
    stop: 2.87,
    turn: 2.47,
    sign: "hotel",
    ask: 0,
    you: "Yes. And a table at nine.",
    then: ["The hotel was full. I asked nicely."],
    kept: "a table",
  },
  {
    id: "time",
    stop: 3.815,
    turn: 3.6,
    you: "Is the booking right?",
    then: ["No, it said 8:00. Fixed."],
    kept: "9:00",
  },
  {
    id: "leave",
    stop: 4.47,
    turn: 4.4,
    sign: "lake",
    ask: 0,
    you: "When do I leave?",
    then: ["Mia is there. So is the cake."],
    kept: "on time",
  },
  {
    id: "say",
    stop: 5.74,
    turn: 5.3,
    sign: "lake",
    ask: 2,
    you: "Say happy birthday in Italian.",
    then: [bars + "Tanti auguri, Mia.", "I’ll remind you next year."],
    flip: 1,
    kept: "next year",
  },
];
/* when each set of blocks is built, as the camera comes near */
const BUILT = { roof: [0.98, 1.12], hotel: [1.82, 2.12], lake: [4.0, 4.2] };

/* What is being said: what you say, and under it what X0 answers. */
function talk(box) {
  const put = (cls, who, html) => {
    const p = document.createElement("p");
    p.className = cls;
    p.innerHTML = `<b>${who}</b><span>${html}</span>`;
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
      asked = put("asked", "You", html);
    },
    say(html) {
      asked?.classList.add("was");
      drop(found);
      found = put("found", "X0", html);
    },
    clear() {
      box.textContent = "";
      asked = found = null;
    },
  };
}

/** root: where the street goes; end: how it ends; go(): the pager. */
export function aroundTown(root, end, go, get) {
  root.innerHTML = `<div id="stage"><canvas id="town" aria-hidden="true"></canvas><h2 class="sr">Around town: you forgot a birthday</h2><div class="said" role="status"></div><nav id="sorted" aria-label="What is sorted"></nav></div><div id="beats"></div>`;
  end.innerHTML = `<section class="closed dark" data-stop><h2>Nobody has to know you forgot.</h2><p>X0 is one assistant on your phone and your computer. Say it, and it’s done.</p><p class="after">${get}<a href="${addr(DAY.id)}">See a whole day with X0</a></p></section>`;
  const stage = $("#stage", root),
    canvas = $("#town", root),
    beats = $("#beats", root),
    row = $("#sorted", root),
    words = talk($(".said", root)),
    roll = {},
    found = new Set();
  for (const q of STORY) {
    q.beat = document.createElement("div");
    q.beat.className = "beat";
    q.beat.dataset.stop = "";
    beats.append(q.beat);
    q.tab = document.createElement("button");
    q.tab.type = "button";
    q.tab.innerHTML = "<i></i>";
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
    seenAt = 0,
    voice = 0,
    glow = 0,
    party = 0;

  const turn = (id, to, now, quick) => {
    const r = (roll[id] ||= { from: 0, to: 0, t0: -9 });
    if (r.to === to) return;
    r.from = r.to;
    r.to = to;
    r.t0 = quick ? -9 : now;
  };
  const keep = (n) => {
    found.add(n);
    STORY.forEach((q, i) => {
      q.tab.classList.toggle("found", found.has(i));
      q.tab.setAttribute("aria-label", found.has(i) ? `Sorted: ${q.kept}` : `Stop ${i + 1}, not sorted yet`);
    });
  };
  const flip = (now) => {
    const q = STORY[at];
    if (q.sign) turn(q.sign, q.ask + 1, now, calm);
  };

  function read(now) {
    const mid = innerHeight * 0.5;
    let i = 0;
    STORY.forEach((q, n) => {
      if (q.beat.getBoundingClientRect().top <= mid) i = n;
    });
    if (i !== at) {
      const q = STORY[i];
      if (at < 0 && i) S = goal = q.stop - 0.4;
      at = i;
      ride = null;
      turned = 0;
      said = 0;
      STORY.forEach((x, n) => x.tab.setAttribute("aria-current", n === i));
      /* streets already passed keep their answers */
      STORY.slice(0, i).forEach((x, n) => {
        keep(n);
        if (x.sign && x.sign !== q.sign) turn(x.sign, x.ask + 1, now, true);
      });
      if (q.sign) turn(q.sign, q.ask, now, q.sign !== "lake" || S < 4.05);
      words.ask(q.you);
      saidAt = now;
    }
    if (!ride) {
      const to = STORY[i].stop;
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
      STORY.forEach((q) => q.tab.classList.remove("found"));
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
      const q = STORY[at],
        W = wide();
      S += (goal - S) * (1 - Math.exp(-dt * 7));
      if (Math.abs(goal - S) < 0.0004) S = goal;
      if (calm) S = q.stop;
      /* the answer: far enough down the street, or riding back up it nearly there, and not before you could read the question */
      const there = calm || (ride.from > ride.to ? ride.u > 0.8 : S >= q.turn - 0.002) || ride.u >= 1;
      if (!turned && there && (calm || now - saidAt > (at ? 2.1 : 2.8))) {
        turned = now;
        if (!q.flip) {
          flip(now);
          keep(at);
        }
      }
      if (turned && said < q.then.length && (calm || now - (said ? saidAt : turned) > (said ? 2.3 : 0.45))) {
        words.say(q.then[said++]);
        saidAt = now;
        if (said === q.flip) flip(now);
        if (said === q.then.length) keep(at);
      }
      /* the last stop: the windows move with X0's voice, then the candles are lit, every window in town after them, and up go the fireworks */
      const end = q.id === "say";
      voice += ((end && said === 1 ? 1 : 0) - voice) * (1 - Math.exp(-dt * 6));
      glow = end && said > 1 ? (calm ? 1 : cl(glow + dt / 3.4)) : cl(glow - dt * 2);
      if (!glow) party = 0;
      else if (end && !party) party = now + 0.5;
      /* on a wide window the towers fill the sky: step back and leave it to the fireworks */
      const open = !party ? 0 : calm ? 1 : ss(-0.4, 2.4, now - party);
      const signs = {};
      for (const id in BUILT) {
        const r = roll[id] || { from: 0, to: 0, t0: -9 },
          [a, b] = BUILT[id];
        if (S > a) signs[id] = { up: calm ? 1 : id === "roof" ? cl((now - rise - 0.5) / 1.3) : ss(a, b, S), from: r.from, to: r.to, u: cl((now - r.t0) / 1.5) };
      }
      if (S > 2.6) delete signs.roof;
      size(canvas);
      last = picture(canvas, S, q.id, {
        t: now,
        rise: calm ? 1 : ss(0, 1.3, now - rise),
        signs,
        say: voice,
        glow,
        party: !party ? 0 : calm ? 1.62 : now - party,
        lift: low() ? -0.11 + open * 0.05 : W ? -0.06 + open * 0.15 : 0.12,
        room: low() ? 1.2 + open * 0.3 : W ? 1.06 + open * 0.46 : 1.02,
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
      party: !!party,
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
