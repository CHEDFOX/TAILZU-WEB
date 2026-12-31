/* One day on one screen. It is a phone, then it stretches into a computer, then into a cinema: what starts in your hand carries on at your desk.
   The phone is the app's own chat screen, at its own sizes. The computer does what the desktop app does. X0 rides on the edge the whole way.
   What happens when is in scenes.js; the songs, the desktop, the film and the talk at night each have a file of their own; spill.js draws behind the screen. */
import { rider as ride } from "../x0/rider.js";
import { $, $$, bars, calm, clock, get, ss, tall } from "../common.js";
import { deskTop } from "./desk.js";
import { film } from "./film.js";
import { night } from "./night.js";
import { songs } from "./song.js";
import { spill } from "./spill.js";
import { DAY, TICK } from "./scenes.js";
import { MEDIA } from "../where.js";
const I = (d, w = 1.7, z = 20) =>
  `<svg viewBox="0 0 24 24" width="${z}" height="${z}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const PLUS = "M12 5v14M5 12h14",
  MIC = "M12 3h0a3 3 0 0 1 3 3v5a3 3 0 0 1 -3 3h0a3 3 0 0 1 -3 -3v-5a3 3 0 0 1 3 -3zM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21",
  BALLOON = "M12 3.5c-3.5 0-6 2.7-6 6.1 0 3.7 3 6.8 6 7.4 3-.6 6-3.7 6-7.4 0-3.4-2.5-6.1-6-6.1zM10.9 18.7 12 17l1.1 1.7zM12 18.7c-1.3 1 1.3 1.7 0 2.8",
  PLANE = "M12 1.8c1 0 1.6 1.4 1.6 3.2v4l8 6.6v1.9l-8-2.9-.3 4 2.7 2.3v1.3L12 21.2l-4 1v-1.3l2.7-2.3-.3-4-8 2.9v-1.9l8-6.6V5c0-1.8.6-3.2 1.6-3.2z";
const TALK = `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.6 11.8v-1.6a7.4 7.4 0 0 1 14.8 0v1.6" stroke-width="2.1"/><path d="M4.5 10.8h.4a1.9 1.9 0 0 1 1.9 1.9v3.2a1.9 1.9 0 0 1-1.9 1.9h-.4a1.9 1.9 0 0 1-1.9-1.9v-3.2a1.9 1.9 0 0 1 1.9-1.9zM19.1 10.8h.4a1.9 1.9 0 0 1 1.9 1.9v3.2a1.9 1.9 0 0 1-1.9 1.9h-.4a1.9 1.9 0 0 1-1.9-1.9v-3.2a1.9 1.9 0 0 1 1.9-1.9z" fill="#fff" stroke-width=".8"/><path d="M19.3 17.8v.4a2.6 2.6 0 0 1-2.6 2.6h-2.4" stroke-width="1.8"/><path d="M12.1 19.2h1a1.5 1.5 0 0 1 0 3h-1a1.5 1.5 0 0 1 0-3zM10.9 6h2.2a3.6 3.6 0 0 1 3.6 3.6v4.4a3.6 3.6 0 0 1-3.6 3.6h-2.2a3.6 3.6 0 0 1-3.6-3.6V9.6A3.6 3.6 0 0 1 10.9 6z" fill="#fff" stroke-width=".6"/><path d="M10.2 10.6v2.2M13.8 10.6v2.2" stroke="#0a0a0a" stroke-width="2"/></svg>`;
const ring = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}"/>`,
  DOCK = `<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path fill="none" d="M6.4 9.8C7.6 13.4 10.6 15.6 12 18.6M17.6 9.8C16.4 13.4 13.4 15.6 12 18.6M12 7.5C12.5 11.8 11.6 15.4 12 18.6M10.6 20.4c1-1.4 1.8-1.4 2.8 0"/>${ring(6.4, 7.1, 2.7)}${ring(17.6, 7.1, 2.7)}${ring(12, 4.8, 2.7)}</svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 4.5h17v6h-17zM3.5 13.5h7.5v6H3.5zM14 13.5h6.5v6H14z"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 7C10.2 5.6 7.3 5 3.2 5.3v12.9c4.1-.3 7 .3 8.8 1.8M12 7c1.8-1.4 4.7-2 8.8-1.7v12.9c-4.1-.3-7 .3-8.8 1.8M12 7v13M5.6 9c1.6 0 3 .3 4.2.9M5.6 12c1.6 0 3 .3 4.2.9M14.2 9.9c1.2-.6 2.6-.9 4.2-.9M14.2 12.9c1.2-.6 2.6-.9 4.2-.9M14.2 15.9c1.2-.6 2.6-.9 4.2-.9"/></svg>`;
/* the shapes of the screen, the same on every window: how wide and tall, how round, how big X0 is on it, and the room it needs over it (for X0) and under it (the stand, what you say).
   Everything is measured from the middle of all that. */
const SHAPE = {
  phone: { w: 406, h: 730, r: 58, z: 222, lift: -6, over: 120, under: 12 },
  desk: { w: 616, h: 436, r: 28, z: 176, lift: 4, over: 86, under: 58 },
  cine: { w: 640, h: 276, r: 20, z: 164, lift: 4, over: 80, under: 46 },
};
for (const q of Object.values(SHAPE)) {
  q.x = -q.w / 2;
  q.y = (q.over - q.h - q.under) / 2;
  q.py = q.y + q.lift;
}
const tools = `<p class="tools" aria-hidden="true"><span>Copy</span><span>Share</span><span>Report</span></p>`;
const POINTER = `<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M5 3l14 8.2-6.3 1.6L9.2 19z" fill="#0a0a0a" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
/** onHop: X0 gives a little jump. still(): whether nobody is scrolling right now. */
export function dayFlow(root, onHop, still) {
  const count = (d) => (d.takes && !d.loop ? d.takes.length : d.says || 0);
  root.innerHTML = `<div class="holder"><canvas class="spill" aria-hidden="true"></canvas><div class="set" role="group" aria-label="X0 on your phone and your computer"><i class="shade"></i><div class="dev"><div class="glass"><div class="app"><div class="head" aria-hidden="true"><i>${I(PLUS)}</i><i>${I(BALLOON)}</i></div><div id="chat"></div><div class="foot" aria-hidden="true"><div class="field"><i>${I(PLUS)}</i><span></span><i class="mic">${I(MIC, 1.7, 18)}</i><i class="go">${TALK}</i></div><div class="dock">${DOCK}</div></div></div><div class="scr"><div class="menubar" aria-hidden="true"><b></b><span>File</span><span>Edit</span><span>View</span><time></time></div><div id="scene"></div></div></div></div><div class="mover"><canvas class="mini rider" data-hue="red" aria-hidden="true"></canvas></div><p class="you ask2" hidden></p></div></div><div class="words">${DAY.map(
    (d, i) => {
      const n = count(d),
        last = i === DAY.length - 1,
        body = i
          ? `<h2>${d.h}</h2><p>${d.p}</p>${n ? `<ol class="${Array.isArray(d.says) ? "todo" : "todo-here"}">${Array.isArray(d.says) ? d.says.map((q, j) => `<li><button type="button" data-take="${j}"><i>${TICK}</i>${q}</button></li>`).join("") : ""}</ol>` : ""}${d.get ? get("day", last ? "Get X0 Bot" : "Get it for your computer") : ""}`
          : `<h1>Just say it.</h1><p>A song, a film, a tidy desk, a fixed bug. You have the last word.</p>${get("first")}`,
        copy = `<div class="copy">${body}</div>`;
      if (n) return `<section class="step list n${n}"><div class="pin">${copy}</div>${'<i class="mark" data-stop></i>'.repeat(n)}</section>`;
      return last ? `<section class="step last" data-stop><div class="pin">${copy}</div></section>` : `<section class="step" data-stop>${copy}</section>`;
    },
  ).join("")}</div>`;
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
    copies = $$(".copy", root),
    marks = parts.map((q) => $$(".mark", q)),
    takes = $$("[data-take]", root),
    menu = $(".top"),
    EMPTY = "Say it…  / a bot, @ someone";
  let step = -1,
    run = 0,
    k = 0,
    line = 0,
    kind = "phone";
  const wait = (ms) => new Promise((r) => setTimeout(r, calm ? 0 : ms)),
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
    answer = (D, m) => `${by(D)}<p class="say">${said(m.say)}</p>${m.html || ""}${m.bare ? "" : tools}`;
  /* The screen is one number: 0 is the phone, 1 is the computer. It moves on a spring, everything is drawn from it, and it can turn round half way. */
  const dev = $(".dev", root),
    app = $(".app", root),
    scr = $(".scr", root),
    glassEl = $(".glass", root),
    shade = $(".shade", root),
    X = ride(mover, rider),
    T = clock(),
    desk = deskTop(onHop),
    song = songs(onHop),
    movie = film(onHop),
    late = night(DAY.find((d) => d.talk).talk, onHop, () => aloud),
    behind = $(".spill", root),
    backdrop = { w: 0, x: 0 },
    back = spill(behind, { box: () => box, left: () => backdrop.x, level: song.level, wave: late.wave, light: movie.light });
  glassEl.append(movie.root);
  $(".todo-here", root).replaceWith(desk.todo);
  /* moments with several stops: which one it is at, and how to go to another */
  const LIST = {
    tidy: desk,
    songs: {
      start: (n) => sing(n),
      to: (n) => sing(n),
      stop: song.stop,
      get at() {
        return take;
      },
      tick: song.tick,
    },
  };
  let take = 0,
    box = [0, 0, 1, 1];
  const mix = (a, b, u) => a + (b - a) * u,
    px = (v) => v.toFixed(2) + "px",
    KEYS = ["x", "y", "w", "h", "r", "py", "z"];
  let m = 0,
    mv = 0,
    /* and a second number for the cinema: 0 is not at all */
    c = 0,
    cv = 0,
    /* how large the screen is drawn and how far down its middle is, each with its speed; and where the two are going */
    place = null,
    goal = null,
    sized = "",
    left = 0,
    aim = "",
    since = 9,
    drawn = "",
    G = null,
    spotKey = "",
    spot = null;
  /* what the words of this step leave for the screen: beside them, or over them */
  function room() {
    const H = Math.min(innerHeight, parts[0].offsetHeight),
      W = holder.clientWidth,
      up = tall.matches,
      top = menu.offsetHeight,
      gap = parseFloat(getComputedStyle(copies[step]).rowGap),
      foot = up ? H - copies[step].offsetHeight - gap * 3.4 : H,
      { w, h, over, under } = SHAPE[kind],
      k = Math.min((foot - top) / (over + h + under + (up ? 0 : 10)), W / (w + (up ? 18 : 44)));
    /* on an upright window the words of the step before go under this much of it */
    root.style.setProperty("--room", px(foot));
    return [k, (top + foot) / 2];
  }
  function form(dt) {
    const H = innerHeight,
      W = innerWidth,
      cw = holder.clientWidth,
      to = kind === "phone" ? 0 : 1,
      tc = kind === "cine" ? 1 : 0,
      win = [W, H, cw].join();
    if (`${step} ${win}` !== aim) {
      aim = `${step} ${win}`;
      since = 0;
      goal = room();
      left = tall.matches ? 0 : holder.offsetLeft;
      /* a window that changes its size takes the screen along at once */
      if (!place || win !== sized) place = goal.map((v) => [v, 0]);
      sized = win;
    }
    if (calm || !G) {
      m = to;
      c = tc;
      mv = cv = 0;
      place = goal.map((v) => [v, 0]);
    } else {
      const n = Math.ceil(dt / 0.004),
        h = dt / n;
      for (let i = 0; i < n; i++) {
        since += h;
        const g = 0.04 + 0.96 * ss(0, 0.3, since),
          pull = 112 * g,
          drag = 19.6 * (0.4 + 0.6 * g);
        mv += (-(m - to) * pull - mv * drag) * h;
        m += mv * h;
        cv += (-(c - tc) * pull - cv * drag) * h;
        c += cv * h;
        /* over the words it makes room at once: they are already on their way */
        const [far, slow] = tall.matches ? [340, 37] : [pull, drag];
        place.forEach((p, i) => {
          p[1] += (-(p[0] - goal[i]) * far - p[1] * slow) * h;
          p[0] += p[1] * h;
        });
      }
      if (Math.abs(m - to) < 0.0004 && Math.abs(mv) < 0.004) {
        m = to;
        mv = 0;
      }
      if (Math.abs(c - tc) < 0.0004 && Math.abs(cv) < 0.004) {
        c = tc;
        cv = 0;
      }
      place.forEach((p, i) => {
        if (Math.abs(p[0] - goal[i]) < 0.0004 * goal[i] && Math.abs(p[1]) < 0.004 * goal[i]) {
          p[0] = goal[i];
          p[1] = 0;
        }
      });
    }
    const [k, down] = place.map((p) => p[0]),
      key = [m, c, k, down, W, H, cw].map((v) => v.toFixed(5)).join();
    if (key === drawn) return;
    drawn = key;
    const { phone: a, desk: b, cine: e } = SHAPE,
      u = Math.min(1, Math.max(0, m)),
      w = Math.min(1, Math.max(0, c));
    G = {};
    for (const q of KEYS) G[q] = mix(mix(a[q], b[q], m), e[q], c);
    set.dataset.kind = kind;
    set.style.top = px(down);
    set.style.transform = `scale(${k.toFixed(4)})`;
    dev.style.left = px(G.x);
    dev.style.top = px(G.y);
    dev.style.width = px(G.w);
    dev.style.height = px(G.h);
    dev.style.borderRadius = px(G.r);
    glassEl.style.borderRadius = px(G.r - 8);
    dev.style.setProperty("--st", (ss(0.6, 1, u) * (1 - ss(0, 0.4, w))).toFixed(3));
    shade.style.transform = `translate(${px(G.x + G.w / 2 - 500)},${px(G.y + G.h - 60)}) scale(${(G.w / 840).toFixed(4)},1)`;
    /* where the screen is in the window, for what goes on behind it */
    if (backdrop.w !== W || backdrop.x !== left) {
      backdrop.w = W;
      backdrop.x = left;
      behind.style.left = px(-left);
      behind.style.width = px(W);
    }
    box = [left + cw / 2 + G.x * k, down + G.y * k, G.w * k, G.h * k];
    /* what was on the screen shrinks into it while the next one grows under it: never an empty screen */
    const oa = 1 - ss(0.14, 0.5, u),
      oc = ss(0.12, 0.5, w),
      ob = ss(0.1, 0.46, u) * (1 - oc);
    app.style.opacity = oa.toFixed(3);
    app.style.visibility = oa > 0.004 ? "" : "hidden";
    app.style.transform = `scale(${mix(1, 0.56, u).toFixed(4)})`;
    scr.style.opacity = ob.toFixed(3);
    scr.style.visibility = ob > 0.004 ? "" : "hidden";
    scr.style.transform = `scale(${mix(0.6, 1, m).toFixed(4)})`;
    movie.root.style.opacity = oc.toFixed(3);
    movie.root.style.visibility = oc > 0.004 ? "" : "hidden";
  }
  /* X0 stands with its middle on an edge: the top of the screen, a card, the terminal, the pill at the foot */
  function stand(dt) {
    let id = "edge",
      to = [G.x + G.w / 2, G.py, G.z],
      how;
    const on = kind === "desk" && m > 0.8 && c < 0.2,
      at = on && DAY[step].list === "tidy" ? desk.stand() : null;
    if (at) {
      id = "desk " + at.id;
      to = [G.x + G.w / 2 + at.to[0], G.y + G.h / 2 + at.to[1], at.to[2]];
      how = at.how;
    } else if (on && DAY[step].night) {
      /* at night it comes down off the edge and fills the screen */
      id = "night";
      to = [G.x + G.w / 2, G.y + 134, 340];
    } else if (on) {
      const el = $$("[data-perch]", scene)
        .filter((q) => +q.dataset.perch <= k)
        .pop();
      if (el) {
        id = step + ":" + el.dataset.perch;
        const key = id + drawn + scene.className + (el.offsetParent?.offsetHeight || 0);
        if (key !== spotKey) {
          spotKey = key;
          let x = SHAPE.desk.x + 8,
            y = SHAPE.desk.y + 38;
          for (let n = el; n && n !== scene; n = n.offsetParent) {
            x += n.offsetLeft;
            y += n.offsetTop;
          }
          spot = [x, y, +el.dataset.z];
        }
        to = spot;
      }
    }
    X.tick(to, id, dt, how);
    rider.zoom = Math.min(2, Math.max(1, Math.round((to[2] * place[0][0]) / 120) / 2));
    /* and for that one talk it has a look on its face */
    rider.face = id === "night" ? late.face : null;
    if (rider.face) for (const [q, v] of Object.entries(late.pose)) rider.extra[q] = (rider.extra[q] || 0) + v;
  }
  const upto = (n) => {
    k = n;
    scene.dataset.k = n;
    $$("[data-at]", scene).forEach((x) => x.classList.toggle("in", +x.dataset.at <= n));
  };
  /* a time that runs as fast as you watch it */
  function clocks(dt) {
    for (const x of $$("[data-count]", scene)) {
      if (x.closest("[data-at]:not(.in)")) continue;
      x.t = Math.min(+x.dataset.count, (x.t || 0) + (calm ? 99 : dt * x.dataset.rate));
      x.textContent = `${x.t.toFixed(1)} s`;
    }
  }
  /* the pointer goes to the button that waits, and presses it, unless you were quicker */
  async function point(sel, ok) {
    const b = $(sel, scene);
    if (!b || b.disabled) return;
    let x = 0,
      y = 0;
    for (let n = b; n && n !== scene; n = n.offsetParent) {
      x += n.offsetLeft;
      y += n.offsetTop;
    }
    const p = document.createElement("i");
    p.className = "pointer";
    p.innerHTML = POINTER;
    const to = `translate(${x + b.offsetWidth * 0.62}px,${y + b.offsetHeight * 0.55}px)`;
    p.style.transform = `translate(${x + b.offsetWidth * 0.6 + 150}px,${y + 170}px)`;
    scene.append(p);
    void p.offsetWidth;
    p.style.transform = to;
    await T.wait(calm ? 0 : 0.75);
    if (!ok() || b.disabled) return p.remove();
    p.classList.add("hit");
    b.click();
    await T.wait(0.7);
    p.classList.add("gone");
  }
  /* one exchange in the chat: what you say, then what X0 answers */
  async function talk(D, chatter, ok, first, turn) {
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
      if (chatter[0].me) add("m you", chatter[0].me);
    }
    if (!first) await wait(turn ? 330 : 170);
    if (!ok()) return;
    if (!turn) {
      old.forEach((o) => o.remove());
      chat.textContent = "";
      add("since", `Today, ${D.at}`);
      if (!first) await wait(40);
    }
    for (const m of turn && chatter[0].me ? chatter.slice(1) : chatter) {
      if (!ok()) return;
      if (m.me) {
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
        const el = $(".tune", t);
        if (el) song.card(el);
        onHop(0.9);
        await wait(260 + m.say.split(" ").length * 22);
      }
    }
  }
  /* the song you asked for: said in the chat, then played */
  function sing(n, first = false, turn = false) {
    take = n;
    const mine = ++run,
      D = DAY[step];
    takes.forEach((b, i) => {
      b.classList.toggle("on", i === n);
      b.setAttribute("aria-current", String(i === n));
    });
    return talk(D, D.takes[n], () => mine === run, first, turn);
  }
  async function show(i) {
    if (i === step) return;
    leave();
    const first = step < 0,
      turn = !first && (DAY[i].kind === "phone") !== (kind === "phone");
    step = i;
    const mine = ++run,
      D = DAY[i],
      ok = () => mine === run;
    kind = D.kind;
    k = 0;
    ask.hidden = true;
    rider.dataset.hue = D.hue;
    root.classList.toggle("dark", !!D.dark);
    root.classList.toggle("night", !!D.night);
    back.set(D.spill);
    if (kind === "phone") {
      if (D.list) return sing(line, first, turn);
      if (!D.takes) return talk(D, D.chat, ok, first, turn);
      /* the first screen goes through a few of the things you can say */
      for (let n = 0; ok(); n = (n + 1) % D.takes.length) {
        await talk(D, D.takes[n], ok, first && !n, turn && !n);
        if (calm) return;
        await wait(D.loop * 1000);
      }
      return;
    }
    if (turn)
      setTimeout(() => {
        if (kind !== "phone") chat.textContent = "";
      }, 600);
    if (kind === "desk") {
      scene.className = "";
      if (D.list) scene.replaceChildren(...desk.on);
      else if (D.night) scene.replaceChildren(late.root);
      else scene.innerHTML = D.html;
      $$(".page i", scene).forEach((x, n) => (x.style.animationDelay = (0.3 + n * 0.3).toFixed(2) + "s"));
      $$(".write2 i", scene).forEach((x, n) => (x.style.animationDelay = (0.1 + n * 0.2).toFixed(2) + "s"));
      /* the squares that queue on the left of the bank, and where each one ends up */
      for (const l of $$(".lane", scene)) {
        const w = l.offsetWidth,
          q = w / 31;
        [...l.children].forEach((x, n) => {
          x.style.setProperty("--sq", px(Math.min(12, q * 0.76)));
          x.style.setProperty("--a", px(w * 0.46 - 12 - n * q));
          x.style.setProperty("--b", px(w - 18 - n * q));
          x.style.setProperty("--d", l.classList.contains("slow") ? `${(0.1 + n * 0.19).toFixed(2)}s` : "0.1s");
        });
      }
      $(".menubar b", root).textContent = D.app;
      $(".menubar time", root).textContent = D.time;
      upto(0);
      if (D.list) return desk.start(line);
      if (D.night) return late.start(turn ? 1 : 0.8);
    }
    if (kind === "cine") movie.start(calm);
    await T.wait(turn ? 0.42 : 0.12);
    if (!ok()) return;
    ask.innerHTML = bars + D.ask;
    ask.hidden = false;
    onHop(0.6);
    if (kind === "cine") return;
    let t = 0.12;
    for (let n = 0; n < D.t.length; n++) {
      await T.wait(D.t[n] - t);
      if (!ok()) return;
      t = D.t[n];
      upto(n + 1);
      onHop(0.6);
    }
    await T.wait(D.press[0] - t);
    if (ok()) point(D.press[1], ok);
  }
  /* whoever turned the sound on, or off, wants the talk at the end that way too */
  let aloud = false;
  root.addEventListener("click", (e) => {
    if (e.target.closest(".hush, .snd, .bar button, .talk")) aloud = song.on() || movie.on() || late.on();
  });
  /* whatever was playing stops when its moment has gone */
  function leave() {
    const D = DAY[step];
    T.drop();
    if (!D) return;
    if (D.list) LIST[D.list].stop();
    if (D.kind === "cine") movie.stop();
    if (D.night) late.stop();
  }
  chat.addEventListener("click", (e) => {
    const b = e.target.closest("[data-phone]");
    if (!b || b.disabled) return;
    const c = b.closest(".bot"),
      k = b.dataset.phone,
      last = () => {
        $$("button", c).forEach((x) => (x.disabled = true));
        onHop(1.5);
      },
      done = (t) => {
        $(".keys", c).outerHTML = `<p class="done">${I("M5 12.5l4.5 4.5L19 7.5", 2, 18)}${t}</p>`;
      };
    if (k === "move") {
      last();
      done("Asked. She says Friday is better anyway.");
    }
    if (k === "keep") {
      last();
      done("Both, then. Eat slowly.");
    }
  });
  scene.addEventListener("click", (e) => {
    const b = e.target.closest("[data-desk]");
    if (!b || b.disabled) return;
    const d = b.dataset.desk,
      keys = b.closest(".keys");
    onHop(1.5);
    if (d === "merge") {
      b.disabled = true;
      b.innerHTML = TICK + "Merged";
      $("small", keys).textContent = "Live in a minute.";
      scene.classList.add("merged");
    }
    if (d === "send") {
      $$("button", keys).forEach((x) => (x.disabled = true));
      scene.classList.add("sent");
    }
    if (d === "hold") {
      $$("button", keys).forEach((x) => (x.disabled = true));
      scene.classList.add("held");
    }
  });
  takes.forEach((b, i) =>
    b.addEventListener("click", () => {
      song.ask(DAY[step].takes[i][1].html);
      if (i !== take) sing(i);
    }),
  );
  const last = (els, mid) => els.reduce((at, q, i) => (q.getBoundingClientRect().top < mid ? i : at), 0);
  /* The songs and the desktop have a stop for each thing you say, while the screen and the words stay where they are. Scroll, and it goes to that one;
     when it goes on by itself, or you press another, the page moves along unseen, so the next flick is always the next thing. */
  function follow(mid) {
    const l = LIST[DAY[step].list],
      els = marks[step],
      n = last(els, mid);
    if (n !== line) l.to((line = n));
    else if (l.at !== null && l.at !== n && still()) {
      line = l.at;
      scrollBy({ top: els[line].getBoundingClientRect().top - els[n].getBoundingClientRect().top, behavior: "instant" });
    }
  }
  return {
    start() {
      step = -1;
      run++;
      kind = "phone";
      drawn = spotKey = aim = "";
      G = place = null;
      m = mv = c = cv = 0;
      X.reset();
      back.reset();
      root.classList.remove("dark", "night");
      chat.textContent = scene.innerHTML = "";
      ask.hidden = true;
      type("");
    },
    step: () => step,
    kind: () => kind,
    clip: desk.state,
    dark: () => !!DAY[step]?.dark,
    stop() {
      run++;
      leave();
    },
    tick(dt) {
      const mid = innerHeight * 0.55;
      const at = last(parts, mid);
      if (at !== step) line = marks[at].length ? last(marks[at], mid) : 0;
      show(at);
      const D = DAY[at];
      T.tick(dt);
      if (D.list) follow(mid);
      form(dt);
      if (D.list) LIST[D.list].tick(dt);
      if (D.kind === "cine") movie.tick(dt);
      if (D.night) late.tick(dt);
      if (D.html) clocks(dt);
      stand(dt);
      back.tick(dt, tall.matches);
    },
    now: () => ({ m, c, box: G, x0: X.now(), sound: song.on() || movie.on() || late.on() }),
  };
}
