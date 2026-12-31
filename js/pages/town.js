/* Around town: it is Mia's birthday, you forgot, and there are twelve hours to put it right.
   The whole street is in one wide picture, from the bakery to the lake, and a framed one over it goes in close on the place where something could still go wrong.
   A few small words stand on the ground in front, and a small block is filled for each thing that is sorted. */
import { $, ss, cl, calm, env, picture, size, bars } from "../common.js";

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
/* the blocks, in the order they land as the page opens */
const BLOCKS = ["roof", "hotel", "lake"];
/* where the framed picture hangs as you go down the street: [how far along, its middle across the window]. At the end it leaves the sky over the lake to the fireworks */
const HANG = [
  [1.4, 0.29, 0.74],
  [2.87, 0.42, 0.79],
  [3.815, 0.44, 0.2],
  [4.47, 0.4, 0.2],
  [5.74, 0.31, 0.24],
];
const hangAt = (s, k) => {
  const i =
      s > HANG[HANG.length - 1][0]
        ? HANG.length - 1
        : Math.max(
            1,
            HANG.findIndex(([a]) => a >= s),
          ),
    [a, x] = [HANG[i - 1][0], HANG[i - 1][k]],
    [b, y] = [HANG[i][0], HANG[i][k]];
  return x + (y - x) * ss(a, b, s);
};

/* the two lines that would hold both shapes together, like a band around them: they never cross either one */
function around(A, B) {
  const all = [...A.map((p) => [...p, 0]), ...B.map((p) => [...p, 1])].sort((a, b) => a[0] - b[0] || a[1] - b[1]),
    half = (l) => {
      const o = [];
      for (const p of l) {
        while (o.length > 1) {
          const [a, b] = o.slice(-2);
          if ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 0) break;
          o.pop();
        }
        o.push(p);
      }
      return o;
    },
    ring = [...half(all).slice(0, -1), ...half(all.reverse()).slice(0, -1)];
  return ring.map((p, i) => [p, ring[(i + 1) % ring.length]]).filter(([a, b]) => a[2] !== b[2]);
}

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

/** root: where the street goes; go(): the pager. */
export function aroundTown(root, go) {
  root.innerHTML = `<div id="stage"><canvas id="town" aria-hidden="true"></canvas><svg class="sight" aria-hidden="true"><path/><path/></svg><div class="shot"><canvas id="near" aria-hidden="true"></canvas></div><h2 class="sr">Around town: you forgot a birthday</h2><div class="said" role="status"></div><nav id="sorted" aria-label="What is sorted"></nav></div><div id="beats"></div>`;
  const stage = $("#stage", root),
    canvas = $("#town", root),
    near = $("#near", root),
    shot = $(".shot", root),
    [eyeOf, lines] = root.querySelectorAll(".sight path"),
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
    party = 0,
    drawn = 0;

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
    /* a phone on its side: the framed picture stands beside the words */
    low = () => innerHeight < 480 && innerWidth > innerHeight;
  /* the framed picture, and the two lines from it to the piece of the street it shows */
  let hung = "";
  function hang(eye) {
    const W = stage.clientWidth,
      H = stage.clientHeight,
      w = shot.offsetWidth,
      h = shot.offsetHeight,
      x = wide() || low() ? cl(hangAt(S, low() ? 2 : 1), w / 2 / W + 0.025, 1 - w / 2 / W - 0.025) * W - w / 2 : (W - w) / 2,
      y = shot.offsetTop,
      key = [x.toFixed(1), W, H, w, h, ...eye.flat().map((v) => v.toFixed(4))].join();
    if (key === hung) return;
    hung = key;
    shot.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
    let e = eye.map(([a, b]) => [cl(a, 0.004, 0.996) * W, Math.min(b * H, H - (low() ? 94 : 8))]);
    if (!wide() && !low()) {
      /* on a tall window the wide shot looks along the street, where the piece it shows would lie askew: a plain frame around its middle instead */
      const [a, b] = [0, 1].map((k) => eye.reduce((t, q) => t + q[k], 0) / 4),
        rx = W * 0.17,
        ry = W * 0.15,
        cx = cl((a - 0.09 * (1 - ss(4, 4.47, S))) * W, rx + 8, W - rx - 8),
        cy = cl((b + 0.012) * H, y + h + ry + 16, H - 120 - ry); // the words stand under it
      e = [
        [cx - rx, cy - ry],
        [cx + rx, cy - ry],
        [cx + rx, cy + ry],
        [cx - rx, cy + ry],
      ];
    }
    const q = ([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`,
      r = 6;
    eyeOf.setAttribute("d", `M${e.map(q).join("L")}Z`);
    lines.setAttribute(
      "d",
      around(
        [
          [x + r, y + r],
          [x + w - r, y + r],
          [x + w - r, y + h - r],
          [x + r, y + h - r],
        ],
        e,
      )
        .map(([a, b]) => `M${q(a)}L${q(b)}`)
        .join(""),
    );
  }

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
      BLOCKS.forEach((id, n) => {
        const r = roll[id] || { from: 0, to: 0, t0: -9 };
        signs[id] = { up: calm ? 1 : cl((now - rise - 0.5 - n * 0.35) / 1.3), from: r.from, to: r.to, u: cl((now - r.t0) / 1.5) };
      });
      size(canvas, 3.4e6);
      size(near, 1.5e6);
      const tall = !W && !low();
      last = picture(near, S, q.id, {
        t: now,
        rise: calm ? 1 : ss(0, 1.3, now - rise),
        signs,
        say: voice,
        glow,
        party: !party ? 0 : calm ? 1.62 : now - party,
        lift: open * 0.07,
        room: 1 + open * 0.3,
        /* the wide picture changes slowly: every other frame is enough for it */
        whole: {
          cv: canvas,
          id: q.id,
          lift: tall ? 0.15 : low() ? 0.12 : 0.17,
          sky: tall ? [0.3, 0.3, 0.5, 0.4, 0.5] : [0.5, 0.52, 0.42, 0.62, 0.72],
          skip: drawn++ % 2 && !calm,
        },
      });
      if (last.eye) hang(last.eye);
      stage.classList.toggle("flat", !last.eye);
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
