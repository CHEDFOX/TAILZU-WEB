/* Around town: it is Mia's birthday, you forgot, and there is one day to put it right.
   The whole street is in one wide picture, from the bakery to the lake, and the light on it changes with the hour; a framed picture over it goes in close on the place where something could still go wrong.
   A few small words stand on the ground in front, and a small block is filled for each thing that is sorted.
   The pictures and the short clips are made by scripts/town (a set built and lit in Blender); only the fireworks are drawn live. */
import { $, ss, cl, calm, size, bars } from "../common.js";
import { MEDIA } from "../where.js";
import { fireworks, mirror } from "../town/fireworks.js";

/* light: which wide picture; hour: written on the framed one; shots: what is framed while you ask, and once X0 has the answer; you: what you say (call: X0 rings you instead);
   then: what follows, line by line (a line with `you` is yours again); cut: with which of them the framed picture changes; kept: what the small block says to a screen reader */
const STORY = [
  {
    id: "cake",
    light: "morning",
    hour: "8:10 AM",
    you: "It’s Mia’s birthday. I forgot.",
    then: ["One lemon cake left. Want it?"],
    cut: 0,
    kept: "a cake",
  },
  {
    id: "table",
    light: "noon",
    hour: "12:30 PM",
    you: "Yes! And dinner at eight?",
    then: ["The hotel is full.", "The pier had one table. It’s yours."],
    cut: 1,
    kept: "a table",
  },
  {
    id: "time",
    light: "golden",
    hour: "5:40 PM",
    you: "I’m stuck at work. The cake!",
    then: ["Stay. The bakery delivers."],
    cut: 0,
    kept: "the cake is on its way",
  },
  {
    id: "leave",
    light: "dusk",
    hour: "7:20 PM",
    call: "Is calling you",
    then: ["Your tram is cancelled. Get a cab?", { you: "Please!" }, "It’s outside. Go."],
    cut: 2,
    kept: "a cab",
  },
  {
    id: "say",
    light: "night",
    hour: "9:00 PM",
    you: "What do I tell her?",
    then: ["You nearly forgot. She’ll laugh.", "Now look up.", "Next year I’ll tell you a week early."],
    cut: 1,
    kept: "next year",
  },
];
/* the wide pictures. w: computers and phones on their side; t: tall windows. shape: width over height; sky and page: how light the top and the ground are at each hour, morning to night;
   lake: where the fireworks go up; water: the corners of the open lake, which carries their light */
const WIDE = {
  w: {
    file: "wide",
    sizes: [1400, 2400],
    shape: 2.464,
    sky: [255, 255, 253, 139, 15],
    page: [255, 255, 255, 23, 16],
    lake: [0.93, 0.62],
    water: [
      [0.682, 0.43],
      [1.02, 0.43],
      [1.02, 0.96],
      [0.818, 0.96],
    ],
  },
  t: { file: "along", sizes: [720, 1080], shape: 0.64, sky: [254, 254, 246, 183, 16], page: [255, 255, 255, 23, 16], lake: [0.62, 0.17] },
};
/* where each framed picture lies in the wide ones: the corners, as parts of the picture */
const SPOT = {
  "cake-1": [
    [
      [0.076, 0.685],
      [0.153, 0.68],
      [0.157, 0.806],
      [0.081, 0.812],
    ],
    [
      [0.112, 0.78],
      [0.213, 0.694],
      [0.221, 0.778],
      [0.124, 0.867],
    ],
  ],
  "cake-2": [
    [
      [0.085, 0.771],
      [0.13, 0.767],
      [0.131, 0.806],
      [0.086, 0.81],
    ],
    [
      [0.127, 0.833],
      [0.187, 0.779],
      [0.19, 0.805],
      [0.131, 0.859],
    ],
  ],
  "table-1": [
    [
      [0.389, 0.677],
      [0.487, 0.67],
      [0.487, 0.771],
      [0.39, 0.779],
    ],
    [
      [0.437, 0.495],
      [0.52, 0.424],
      [0.519, 0.483],
      [0.438, 0.556],
    ],
  ],
  "table-2": [
    [
      [0.894, 0.687],
      [0.947, 0.683],
      [0.945, 0.733],
      [0.893, 0.738],
    ],
    [
      [0.761, 0.229],
      [0.788, 0.206],
      [0.786, 0.23],
      [0.759, 0.254],
    ],
  ],
  "time-1": [
    [
      [0.537, 0.555],
      [0.665, 0.547],
      [0.664, 0.593],
      [0.537, 0.602],
    ],
    [
      [0.58, 0.327],
      [0.668, 0.256],
      [0.667, 0.281],
      [0.58, 0.353],
    ],
  ],
  "time-2": [
    [
      [0.117, 0.774],
      [0.183, 0.769],
      [0.185, 0.827],
      [0.119, 0.832],
    ],
    [
      [0.243, 0.79],
      [0.32, 0.718],
      [0.322, 0.755],
      [0.246, 0.829],
    ],
  ],
  "leave-1": [
    [
      [0.69, 0.714],
      [0.748, 0.709],
      [0.746, 0.772],
      [0.689, 0.777],
    ],
    [
      [0.708, 0.33],
      [0.742, 0.3],
      [0.74, 0.332],
      [0.706, 0.364],
    ],
  ],
  "leave-2": [
    [
      [0.655, 0.748],
      [0.703, 0.744],
      [0.703, 0.785],
      [0.654, 0.789],
    ],
    [
      [0.706, 0.365],
      [0.734, 0.338],
      [0.733, 0.359],
      [0.704, 0.386],
    ],
  ],
  "say-1": [
    [
      [0.909, 0.694],
      [0.934, 0.692],
      [0.933, 0.721],
      [0.908, 0.723],
    ],
    [
      [0.76, 0.227],
      [0.773, 0.216],
      [0.772, 0.23],
      [0.759, 0.241],
    ],
  ],
  "say-2": [
    [
      [0.89, 0.676],
      [0.95, 0.672],
      [0.948, 0.733],
      [0.888, 0.738],
    ],
    [
      [0.759, 0.226],
      [0.789, 0.2],
      [0.787, 0.229],
      [0.757, 0.256],
    ],
  ],
};
/* the framed pictures that move, each a short clip (`<name>.mp4`). Those marked true go round and round and take over from their still whenever they are here. The others tell something once and rest on it: their still already shows the end, so one that is not here in time is left out */
const MOVES = {
  "cake-1": false,
  "table-1": false,
  "table-2": true,
  "time-1": false,
  "time-2": false,
  "leave-1": false,
  "leave-2": false,
  "say-1": true,
  "say-2": true,
};
/* where the framed picture hangs at each stop: its middle across the window; and on a phone lying on its side */
const HANG = [
  [0.4, 0.74],
  [0.56, 0.66],
  [0.36, 0.3],
  [0.4, 0.3],
  [0.32, 0.26],
];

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
    ask(html, who = "You") {
      drop(asked);
      drop(found);
      found = null;
      asked = put("asked", who, html);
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

/* a picture that is only asked for once it is nearly its turn */
const photo = (cls) => Object.assign(new Image(), { className: cls, alt: "", decoding: "async", draggable: false }),
  ready = (im) => im.complete && im.naturalWidth > 0;

/* one framed picture: its still, and its clip if it has one */
function view(name) {
  const im = photo(""),
    clip = name in MOVES && !calm ? Object.assign(document.createElement("video"), { muted: true, playsInline: true, preload: "none", loop: MOVES[name], tabIndex: -1 }) : null,
    parts = clip ? [im, clip] : [im],
    /* a browser that will not play it (a phone saving its battery) gets the still */
    play = () =>
      clip.play().catch((e) => {
        if (!live || e.name !== "NotAllowedError") return;
        live = false;
        im.classList.add("on");
        clip.classList.remove("on");
      });
  let up = false, // it is this picture's turn
    live = false; // and the clip is what is seen
  clip?.addEventListener("playing", () => clip.classList.toggle("on", live));
  return {
    parts,
    ready: () => ready(im),
    ask() {
      if (im.getAttribute("src")) return;
      im.src = `${MEDIA}town/${name}.webp`;
      if (!clip) return;
      Object.assign(clip, { preload: "auto", src: `${MEDIA}town/${name}.mp4` });
      /* a phone only fetches a film it has begun to play */
      play().then(() => {
        if (live) return;
        clip.pause();
        clip.currentTime = 0;
      });
    },
    show(yes) {
      if (yes === up) return;
      up = yes;
      parts.forEach((el) => el.classList.toggle("go", yes));
      live = yes && !!clip && (clip.loop || clip.readyState > 2);
      const once = live && !clip.loop;
      im.classList.toggle("on", yes && !once);
      if (!clip) return;
      clip.classList.toggle("on", once);
      if (live) {
        if (clip.currentTime) clip.currentTime = 0;
        play();
      } else clip.pause();
    },
    rest(yes) {
      if (live && !clip.ended) yes ? clip.pause() : play();
    },
  };
}

/** root: where the street goes; go(): the pager. */
export function aroundTown(root, go) {
  root.innerHTML = `<div id="stage"><div class="street" aria-hidden="true"></div><canvas id="burst" aria-hidden="true"></canvas><svg class="sight" aria-hidden="true"><path/><path/></svg><div class="shot" aria-hidden="true"><canvas></canvas><span class="hour"></span></div><h2 class="sr">Around town: you forgot a birthday</h2><div class="said" role="status"></div><nav id="sorted" aria-label="What is sorted"></nav></div><div id="beats"></div>`;
  const stage = $("#stage", root),
    street = $(".street", root),
    burst = $("#burst", root),
    shot = $(".shot", root),
    near = $("canvas", shot),
    hour = $(".hour", root),
    [eyeOf, lines] = root.querySelectorAll(".sight path"),
    beats = $("#beats", root),
    row = $("#sorted", root),
    words = talk($(".said", root)),
    found = new Set();
  const flashes = [photo("flash"), photo("flash")];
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
    q.plate = photo("plate");
    street.append(q.plate);
    q.shots = [1, 2].map((n) => {
      const v = view(`${q.id}-${n}`);
      near.before(...v.parts);
      return v;
    });
  }
  street.append(flashes[0]);
  near.before(flashes[1]);
  let at = -1,
    S = 0,
    ride = null,
    said = 0,
    saidAt = 0,
    turned = 0,
    time = 0,
    seenAt = 0,
    party = 0,
    form = null,
    shown = "",
    sky = 1,
    ground = 1,
    look = { x: 0, y: 0 },
    eye = null;

  /* nothing plays while nobody can see it */
  new IntersectionObserver(([e]) => STORY.forEach((q) => q.shots.forEach((v) => v.rest(!e.isIntersecting)))).observe(stage);

  const wide = () => innerWidth > 860 && innerWidth > innerHeight * 1.05,
    /* a phone on its side: the framed picture stands beside the words */
    low = () => innerHeight < 480 && innerWidth > innerHeight,
    lie = () => wide() || low();

  /* this stop's pictures and the next one's */
  function fetchFor(i) {
    const f = lie() ? WIDE.w : WIDE.t;
    if (form !== f) {
      form = f;
      shown = "";
      STORY.forEach((q) => (q.asked = false));
    }
    STORY.slice(Math.max(0, i - 1), i + 2).forEach((q) => {
      if (q.asked) return;
      q.asked = true;
      const src = (light) => f.sizes.map((w) => `${MEDIA}town/${f.file}-${light}-${w}.webp ${w}w`).join(),
        want = "105vw",
        fill = (im, light) => {
          im.sizes = want;
          im.srcset = src(light);
        };
      fill(q.plate, q.light);
      q.shots.forEach((v) => v.ask());
      if (q.id === "say") {
        fill(flashes[0], "flash");
        flashes[1].src = `${MEDIA}town/say-3.webp`;
      }
    });
  }
  const keep = (n) => {
    found.add(n);
    STORY.forEach((q, i) => {
      q.tab.classList.toggle("found", found.has(i));
      q.tab.setAttribute("aria-label", found.has(i) ? `Sorted: ${q.kept}` : `Stop ${i + 1}, not sorted yet`);
    });
  };
  /* the framed picture: a plain cut, as in a film */
  const frame = (i, n) => {
    const key = `${STORY[i].id}-${n + 1}`;
    if (key === shown) return;
    shown = key;
    STORY.forEach((q, a) => q.shots.forEach((v, b) => v.show(a === i && b === n)));
    [flashes[1], near].forEach((el) => el.classList.toggle("go", key === "say-2")); // what lies over the last one moves with it
    hour.textContent = STORY[i].hour;
  };

  function read(now) {
    const mid = innerHeight * 0.5;
    let i = 0;
    STORY.forEach((q, n) => {
      if (q.beat.getBoundingClientRect().top <= mid) i = n;
    });
    if (i !== at) {
      const q = STORY[i];
      if (at < 0) S = i;
      ride = { from: S, to: i, t0: now, secs: at < 0 ? 0.01 : 2 + 0.7 * Math.abs(i - S) };
      at = i;
      turned = 0;
      said = 0;
      fetchFor(i);
      STORY.forEach((x, n) => {
        x.tab.setAttribute("aria-current", n === i);
        if (n < i) keep(n); // streets already passed keep their answers
      });
      if (q.call) words.ask(bars + q.call, "X0");
      else words.ask(q.you);
      saidAt = now;
    }
    const u = cl((now - ride.t0) / ride.secs);
    ride.u = u;
    S = ride.from + (ride.to - ride.from) * u * u * (3 - 2 * u);
  }

  /* where the wide picture lies in the window: the street stands just above the words; on a tall window the picture slides along so the place in question is in the open part of it */
  function lay(spot) {
    const W = stage.clientWidth,
      H = stage.clientHeight,
      f = form;
    let w, h, x, y;
    if (f === WIDE.w) {
      w = W * 1.05;
      h = w / f.shape;
      x = -(w - W) * (S / (STORY.length - 1));
      y = H - (low() ? 74 : 116) - h * 0.93;
    } else {
      w = W * 1.06;
      h = w / f.shape;
      const top = shot.offsetTop + shot.offsetHeight,
        foot = H - 158,
        my = spot.reduce((t, p) => t + p[1], 0) / 4,
        [a, b] = [top - 0.02 * h, foot - 0.92 * h];
      x = -(w - W) * (S / (STORY.length - 1));
      y = Math.min(Math.max((top + foot) / 2 - my * h, Math.min(a, b)), Math.max(a, b));
    }
    return { W, H, w, h, x, y };
  }
  let hung = "";
  function hang(L, spot) {
    const { W, H } = L,
      w = shot.offsetWidth,
      h = shot.offsetHeight,
      a = Math.floor(S),
      b = Math.min(STORY.length - 1, a + 1),
      k = low() ? 1 : 0,
      mid = HANG[a][k] + (HANG[b][k] - HANG[a][k]) * (S - a),
      x = lie() ? cl(mid, w / 2 / W + 0.025, 1 - w / 2 / W - 0.025) * W - w / 2 : (W - w) / 2,
      y = shot.offsetTop,
      e = spot.map(([p, q]) => [cl(L.x + p * L.w, 6, W - 6), L.y + q * L.h]),
      key = [x, W, H, w, h, ...e.flat()].map((v) => v.toFixed(1)).join();
    if (key === hung) return;
    hung = key;
    shot.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
    street.style.width = `${L.w.toFixed(1)}px`;
    street.style.height = `${L.h.toFixed(1)}px`;
    street.style.transform = `translate3d(${L.x.toFixed(1)}px,${L.y.toFixed(1)}px,0)`;
    stage.style.setProperty("--cut", `${(L.y + L.h * 0.5).toFixed(0)}px`);
    const q = ([m, n]) => `${m.toFixed(1)} ${n.toFixed(1)}`,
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
        .map(([m, n]) => `M${q(m)}L${q(n)}`)
        .join(""),
    );
  }

  /* the hour: each wide picture comes up over the one before it */
  function daylight() {
    let a = 0,
      p = 0;
    STORY.forEach((q, n) => {
      const o = n ? ss(n - 0.85, n - 0.12, S) * (ready(q.plate) ? 1 : 0) : 1;
      q.shown = o;
      a += (form.sky[n] - a) * o;
      p += (form.page[n] - p) * o;
    });
    STORY.forEach((q, n) => {
      const under = STORY.slice(n + 1).some((x) => x.shown === 1);
      q.plate.style.opacity = under ? 0 : q.shown;
    });
    sky = a / 255;
    ground = p / 255;
    stage.classList.toggle("night", ground < 0.5);
    stage.style.setProperty("--sky", `${[a, a, a].map(Math.round)}`);
    stage.style.setProperty("--page", `${[p, p, p].map(Math.round)}`);
  }

  function lights(L, now) {
    const t = calm ? 6.35 : now - party,
      on = party && at === STORY.length - 1;
    stage.classList.toggle("party", !!on);
    if (!on) {
      flashes.forEach((f) => (f.style.opacity = 0));
      return;
    }
    size(burst, 2.4e6);
    size(near, 7e5);
    const k = burst.width / L.W,
      g = burst.getContext("2d"),
      n = near.getContext("2d"),
      lake = [L.x + form.lake[0] * L.w, L.y + form.lake[1] * L.h],
      under = shot.offsetTop + shot.offsetHeight,
      big = lie() ? Math.min(L.W * 0.125, L.H * 0.24) : L.W * 0.27,
      room = lie() ? [L.W * 0.62, 70, L.W * 0.34, lake[1] - 70 - big * 0.55] : [L.W * 0.1, under + big * 0.3, L.W * 0.8, Math.max(big * 0.4, lake[1] - under - big * 0.5)];
    g.clearRect(0, 0, burst.width, burst.height);
    const light = fireworks(g, t, { sky: room.map((v) => v * k), from: lake.map((v) => v * k), size: big * k });
    if (form.water) {
      g.save();
      g.beginPath();
      form.water.forEach(([p, q]) => g.lineTo((L.x + p * L.w) * k, (L.y + q * L.h) * k));
      g.clip();
      mirror(g, burst, t, { line: lake[1] * k, top: (lake[1] + 4) * k, bottom: (lake[1] + L.h * 0.3) * k, step: 5 * k, stretch: 2.2, strength: 0.34 });
      g.restore();
    }
    const { width: w, height: h } = near;
    n.clearRect(0, 0, w, h);
    fireworks(n, t, { sky: [w * 0.08, h * 0.04, w * 0.84, h * 0.42], from: [w * 0.5, h * 0.7], size: h * 0.34 });
    mirror(n, near, t, { line: h * 0.69, top: h * 0.7, bottom: h * 0.86, step: h * 0.011, stretch: 3.4, strength: 0.4 });
    flashes.forEach((f) => (f.style.opacity = ready(f) ? (0.12 + 0.88 * light).toFixed(3) : 0));
  }

  return {
    start() {
      at = -1;
      ride = null;
      party = 0;
      shown = "";
      words.clear();
      found.clear();
      STORY.forEach((q) => {
        q.tab.classList.remove("found");
        q.shots.forEach((v) => v.show(false));
      });
      fetchFor(0);
    },
    tick(dt, clock) {
      /* the story keeps its own time: while the page is busy or out of sight nothing is said that nobody could read */
      time += Math.min(0.25, clock - seenAt);
      seenAt = clock;
      const now = time;
      read(now);
      if (calm) S = at;
      const q = STORY[at],
        there = calm || ride.u >= 1;
      if (!turned && there && now - saidAt > (calm ? 1.2 : 3.4)) turned = now;
      if (turned && said < q.then.length && now - (said ? saidAt : turned) > (!said ? 0.2 : q.then[said - 1].you ? 1.4 : 2.5)) {
        const line = q.then[said++];
        if (line.you) words.ask(line.you);
        else words.say(line);
        saidAt = now;
        if (said === q.then.length) keep(at);
      }
      const answered = said > q.cut;
      if (calm || (ride.u > 0.4 && q.shots[0].ready()) || !shown) frame(at, answered && q.shots[1].ready() ? 1 : 0);
      if (q.id !== "say" || !answered) party = 0;
      else if (!party) party = now + (calm ? 0 : 0.5);
      /* the outline glides along the street to the next place, and the lines swing with it */
      const to = SPOT[shown][form === WIDE.w ? 0 : 1],
        e = calm || !eye ? 1 : 1 - Math.exp(-dt * 3.2);
      eye =
        eye && eye.form === form
          ? eye
          : Object.assign(
              to.map((p) => [...p]),
              { form },
            );
      eye.forEach((p, i) => [0, 1].forEach((c) => (p[c] += (to[i][c] - p[c]) * e)));
      const L = lay(eye);
      hang(L, eye);
      daylight();
      lights(L, now);
      stage.classList.add("up");
    },
    /* for the menu over it */
    get dark() {
      return sky < 0.5;
    },
    stage,
    /* for the checks: where it is, and a way to be there at once */
    state: () => ({ at, S: +S.toFixed(3), u: +(ride?.u || 0).toFixed(2), turned: !!turned, party: !!party, said, shot: shown, found: [...found].sort().join("") }),
    snap(now = time) {
      read(now);
      if (ride) ride.t0 = -9e9;
      read(now);
      saidAt = -9;
      eye = null;
    },
  };
}
