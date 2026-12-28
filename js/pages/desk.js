/* Ten past twelve in the day (js/pages/day.js): you say it, X0 does it on the computer. The mess goes into folders, the invoice is found, named and sent on. It stops and asks before anything that matters.
   Everything it does here is something the desktop app does; the words on its cards are the app's own. */
import { $, $$, cl, calm, slim, bars, captions, clock } from "../common.js";
import { MEDIA } from "../where.js";
const TICK = `<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10.5l4 4 8-9"/></svg>`;
/* what lies about on the desktop: name, folder, what is on it */
const FILES = [
  ["IMG_2041", 0, "cake"],
  ["seating v7", 1, "grid"],
  ["4am.m4a", 2, "wave"],
  ["vows FINAL", 1, "text"],
  ["scan_0047", 0, "bill"],
  ["Gerald", 2, "rooster"],
  ["ring", 1, "ring"],
  ["sponge", 0, "text"],
  ["4am again", 2, "wave"],
  ["IMG_2042", 0, "slice"],
  ["band", 1, "text"],
  ["petition", 2, "text"],
  ["vows REAL", 1, "text"],
  ["alarm", 2, "alarm"],
  ["cake cake", 0, "text"],
  ["letter", 2, "text"],
  ["shades", 1, "shades"],
  ["40 swans", 0, "grid"],
];
const FOLDERS = ["Cake", "Wedding", "Gerald"],
  SAY = ["Tidy this up.", "Find the cake invoice.", "Give it a proper name.", "Tell #wedding it’s 40 swans.", "Remind me on Friday."];
/* the two sizes of the screen, in its own points: under the menu bar, from its top left corner */
const L = {
  wide: { w: 800, h: 486, bar: 29, x0: 66, y0: 74, dx: 100, dy: 118, z: 1, fx: 716, fy: [92, 212, 332], folder: 1, x0s: 122 },
  slim: { w: 416, h: 388, bar: 29, x0: 34, y0: 58, dx: 53, dy: 80, z: 0.74, fx: 366, fy: [74, 160, 246], folder: 0.74, x0s: 104 },
};
const paper = (k) =>
  /^(cake|rooster|ring|slice|alarm|shades)$/.test(k)
    ? `<img src="${MEDIA}things/${k}.webp" alt="">`
    : k === "bill"
      ? "<u></u><u></u><b>€</b>"
      : k === "grid"
        ? "<em></em>"
        : k === "wave"
          ? "<s></s>"
          : "<u></u><u></u><u></u>";
const el = (tag, cls, html = "") => Object.assign(document.createElement(tag), { className: cls, innerHTML: html });
/** How many things you say here: the page has a stop for each. */
export const LINES = SAY.length;
/** hop: X0 gives a little jump. middle(): where the middle of the screen is, for the one that runs across it. */
export function deskTop(hop, middle) {
  const root = el(
      "div",
      "top3",
      `${FOLDERS.map((f, i) => `<div class="folder" data-f="${i}"><img src="${MEDIA}things/${["cake", "ring", "rooster"][i]}.webp" alt=""><i></i><b>${f}</b><small></small></div>`).join("")}${FILES.map(([n, , k]) => `<div class="file"><i class="${k}">${paper(k)}</i><b>${n}</b></div>`).join("")}
      <div class="win pdf"><header aria-hidden="true"><i></i><i></i><i></i><span class="roll"><span>scan_0047</span></span></header><div class="bill2"><p><span>Swan cake</span><span>40</span></p><p><span>One each</span><span>99.50</span></p><p class="sum"><span>Total</span><span>3,980.00</span></p></div></div>
      <div class="win room"><header aria-hidden="true"><i></i><i></i><i></i><span>#wedding</span></header><div class="talkers"><p><b>Noor</b>How many cakes are coming?</p><p class="late"><b>You</b>It’s 40 swans. The invoice agrees.</p><p class="later"><b>Noor</b>Forty.</p></div><div class="write"><span></span></div></div>
      <div class="fri"><b>Fri</b><span>40 swans to the hotel<small>Added to your plan</small></span></div>
      <div class="yes"><p></p><div class="keys"><button type="button" class="pri" data-yes>Do it</button><button type="button" data-no>Not now</button></div></div>`,
    ),
    caps = Object.assign(el("div", "caps"), { role: "status" }),
    todo = el("ol", "todo", SAY.map((t, i) => `<li><button type="button" data-say="${i}"><i>${TICK}</i>${t}</button></li>`).join("")),
    bird = Object.assign(el("img", "bird"), { src: `${MEDIA}things/rooster.webp`, alt: "" }),
    cap = captions(caps),
    list = $$("[data-say]", todo),
    folders = $$(".folder", root),
    pdf = $(".pdf", root),
    room = $(".room", root),
    yes = $(".yes", root),
    fri = $(".fri", root),
    roll = $(".roll", root),
    write = $(".write span", root),
    T = clock();
  const F = $$(".file", root).map((el, i) => ({ el, i, g: FILES[i][1], s: 1, x: 0, y: 0, r: 0, vx: 0, vy: 0, vs: 0, hold: 0, mode: "home", drawn: "" }));
  let lay = L.wide,
    run = 0,
    k = 0,
    round = 0,
    spot = null,
    id = "edge",
    path = null,
    trail = [],
    answer = null,
    birdT = -1,
    count = [0, 0, 0];
  const rnd = (i, n) => {
      const v = Math.sin(i * 127.1 + n * 311.7) * 43758.5;
      return v - Math.floor(v) - 0.5;
    },
    wait = (s) => T.wait(calm ? Math.min(s, 0.5) + 0.25 : s);
  /* places, measured from the middle of the screen */
  const P0 = (x, y) => [x - lay.w / 2, y - lay.h / 2 + lay.bar],
    home = (f) => {
      const q = f.i % 6,
        r = Math.floor(f.i / 6);
      return [lay.x0 + q * lay.dx + rnd(f.i, 1) * lay.dx * 0.5, lay.y0 + r * lay.dy + rnd(f.i, 2) * lay.dy * 0.42, rnd(f.i, 3) * 34];
    };
  const over =
    (el, at = 0.5, z = lay.x0s) =>
    () => {
      let x = 0,
        y = lay.bar;
      for (let n = el; n && n !== root; n = n.offsetParent) {
        x += n.offsetLeft;
        y += n.offsetTop;
      }
      return [x + el.offsetWidth * at - lay.w / 2, y - lay.h / 2, z];
    };
  /* on the shoulder of the first folder (folders are put in place by a transform, so over() cannot find them) */
  const byFolder = () => [...P0(lay.fx - 48 * lay.folder, lay.fy[0] - 24 * lay.folder), lay.x0s * 0.86];
  /* where X0 stands; nothing: on the edge of the screen, as everywhere else in the day */
  const go = (name, f = null) => {
    id = name;
    spot = f;
    path = null;
  };
  function fit() {
    const now = slim.matches ? L.slim : L.wide;
    if (lay === now && root.dataset.lay) return;
    lay = now;
    root.dataset.lay = "1";
    root.style.setProperty("--fz", lay.z);
    root.style.setProperty("--dz", lay.folder);
    folders.forEach((f, i) => (f.style.transform = `translate(${lay.fx}px,${lay.fy[i]}px)`));
    for (const f of F)
      if (f.mode === "home") {
        [f.x, f.y, f.r] = home(f);
        f.vx = f.vy = 0;
      }
  }
  const say = (who, t, label) => {
      cap.say(who, t, label);
      hop(0.5);
    },
    tally = () =>
      folders.forEach((f, i) => {
        $("small", f).textContent = count[i] || "";
        f.classList.toggle("full", count[i] > 0);
      });
  /* everything as it stands before command n: 0 is the mess */
  function reset(n) {
    k = n;
    list.forEach((b, i) => {
      b.classList.remove("on");
      b.classList.toggle("did", i < n);
      b.setAttribute("aria-current", i === n);
    });
    folders.forEach((f) => f.classList.toggle("on", n > 0));
    count = n ? [6, 6, 6] : [0, 0, 0];
    tally();
    for (const f of F) {
      f.mode = n ? "in" : "home";
      /* put away before you came, or, if you scroll on while they still lie about, on their way into the folders */
      if (n) {
        if (calm || f.hold > 0) f.s = 0;
      } else if (f.s < 0.5 || calm) {
        [f.x, f.y, f.r] = home(f);
        if (calm) f.s = 1;
      }
      f.vx = f.vy = f.vs = 0;
    }
    pdf.classList.toggle("on", n === 2 || n === 3);
    roll.innerHTML = `<span>${n > 2 ? "Cake invoice, 40 swans" : "scan_0047"}</span>`;
    room.className = "win room";
    write.textContent = "";
    fri.classList.remove("on");
    yes.classList.remove("on");
    birdT = -1;
    path = null;
    go("edge");
  }
  /* the card that waits. In the clip it is pressed after a moment; the buttons are real, so you can press either */
  function ask(text, place, mine) {
    yes.dataset.spot = place;
    $("p", yes).textContent = text;
    $$("button", yes).forEach((b) => {
      b.disabled = false;
      b.classList.remove("hit");
    });
    yes.classList.add("on");
    go("yes" + place + k, over(yes, 0.5));
    return new Promise((ok) => {
      answer = ok;
      T.wait(calm ? 2.4 : 1.75).then(() => {
        if (mine === run && answer === ok) press(true);
      });
    });
  }
  function press(y) {
    const ok = answer;
    if (!ok) return;
    answer = null;
    const b = $(y ? "[data-yes]" : "[data-no]", yes);
    b.classList.add("hit");
    hop(1);
    $$("button", yes).forEach((x) => (x.disabled = true));
    T.wait(0.24).then(() => {
      yes.classList.remove("on");
      ok(y);
    });
  }
  yes.addEventListener("click", (e) => {
    if (e.target.closest("[data-yes]")) press(true);
    if (e.target.closest("[data-no]")) press(false);
  });
  /* a smooth line through a few points, walked at an even pace */
  function sweep(pts, secs) {
    const q = [pts[0], ...pts, pts[pts.length - 1]],
      out = [];
    for (let i = 1; i < q.length - 2; i++)
      for (let j = 0; j < 24; j++) {
        const u = j / 24,
          [a, b, c, d] = [q[i - 1], q[i], q[i + 1], q[i + 2]],
          f = (n) => 0.5 * (2 * b[n] + (c[n] - a[n]) * u + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * u * u + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * u * u * u);
        out.push([f(0), f(1)]);
      }
    out.push(pts[pts.length - 1]);
    const len = [0];
    for (let i = 1; i < out.length; i++) len.push(len[i - 1] + Math.hypot(out[i][0] - out[i - 1][0], out[i][1] - out[i - 1][1]));
    return { out, len, all: len[len.length - 1], t: 0, secs };
  }
  const along = (p, d) => {
    d = cl(d, 0, p.all);
    let i = 1;
    while (i < p.len.length - 1 && p.len[i] < d) i++;
    const u = (d - p.len[i - 1]) / Math.max(0.001, p.len[i] - p.len[i - 1]);
    return [p.out[i - 1][0] + (p.out[i][0] - p.out[i - 1][0]) * u, p.out[i - 1][1] + (p.out[i][1] - p.out[i - 1][1]) * u];
  };
  async function tidy(mine) {
    folders.forEach((f, i) => setTimeout(() => mine === run && f.classList.add("on"), calm ? 0 : i * 110));
    if (calm) {
      F.forEach((f) => {
        f.mode = "in";
        f.s = 0;
      });
      count = [6, 6, 6];
      tally();
      return;
    }
    const l = lay,
      r = (n) => l.y0 + n * l.dy,
      a = l.x0 - 14,
      b = l.x0 + 5 * l.dx + 18,
      pts = [
        [b, r(0) - 8],
        [a + l.dx, r(0)],
        [a, r(0.5)],
        [a + l.dx, r(1)],
        [b - l.dx, r(1)],
        [b, r(1.5)],
        [b - l.dx, r(2)],
        [a, r(2)],
        [a + l.dx * 2.4, r(2.62)],
        [b, r(2.5)],
        [l.fx - 20, l.fy[2] + 40],
        [l.fx - 34, l.fy[2]],
        [l.fx - 34, l.fy[1]],
        [l.fx - 34, l.fy[0]],
      ];
    path = sweep(pts, 3.7);
    trail = [];
    id = "run";
    spot = () => {
      const [x, y] = path ? along(path, path.d || 0) : [0, 0],
        [X, Y] = P0(x, y);
      return [X, Y, l.x0s];
    };
    const p = path;
    await new Promise((ok) => (p.done = ok));
  }
  async function play(n, mine) {
    const ok = () => mine === run;
    reset(n);
    list[n].classList.add("on");
    say("you", bars + SAY[n]);
    await wait(n === 3 ? 1.5 : 1.15);
    if (!ok()) return;
    if (n === 0) {
      if (!(await ask("I’ll move 18 files into 3 folders.", "mid", mine))) return no();
      if (!ok()) return;
      await tidy(mine);
      if (!ok()) return;
      say("x0", "Done. 18 files, 3 folders.");
      await wait(1.5);
    } else if (n === 1) {
      go("f0", byFolder);
      await wait(0.62);
      if (!ok()) return;
      pdf.classList.add("on");
      go("pdf", over(pdf, 0.9));
      say("x0", "Here. It was called scan_0047.");
      await wait(2.1);
    } else if (n === 2) {
      if (!(await ask("I’ll rename scan_0047 to Cake invoice, 40 swans.", "low", mine))) return no();
      if (!ok()) return;
      go("pdf", over(pdf, 0.9));
      roll.innerHTML = "<span class='up'>scan_0047</span><span class='in'>Cake invoice, 40 swans</span>";
      await wait(0.5);
      if (!ok()) return;
      say("x0", "Now it has a name.");
      await wait(1.6);
    } else if (n === 3) {
      pdf.classList.remove("on");
      go("f0", byFolder);
      await wait(0.35);
      if (!ok()) return;
      room.classList.add("on");
      const text = "It’s 40 swans. The invoice agrees.";
      go("type", () => {
        const a = over(write.parentNode, 0, lay.x0s * 0.82)();
        return [a[0] + 58 * lay.z + write.offsetWidth, a[1] - 16 * lay.z, a[2]];
      });
      await wait(0.55);
      for (let i = 1; i <= text.length; i++) {
        if (!ok()) return;
        write.textContent = text.slice(0, i);
        if (!calm) await T.wait(0.028);
      }
      if (!(await ask("Send this to #wedding?", "low", mine))) return no();
      if (!ok()) return;
      write.textContent = "";
      room.classList.add("sent");
      go("room", over(room, 0.76));
      say("x0", "Sent.");
      await wait(1.1);
      if (!ok()) return;
      room.classList.add("back");
      await wait(1.5);
    } else {
      room.classList.remove("on");
      await wait(0.2);
      if (!ok()) return;
      fri.classList.add("on");
      go("fri", () => {
        const a = over(fri, 0.5)();
        return [a[0], a[1] - 22 * lay.z, a[2]];
      });
      say("x0", "Friday at 9. I’ll nudge you.");
      await wait(2.3);
      if (!ok()) return;
      list.forEach((b) => b.classList.add("did"));
      list[n].classList.remove("on");
      fri.classList.remove("on");
      go("edge");
      say("x0", "Anything else?");
      await wait(1.5);
      if (!ok()) return;
      say("you", bars + "No. Lunch.");
      await wait(1.7);
      if (!ok() || calm) return;
      /* and then the rooster comes through, so there is something to tidy again */
      cap.clear();
      birdT = 0;
      await T.wait(2.2);
      if (!ok()) return;
      say("goat", "Cock-a-doodle-doo.", "Gerald");
      await wait(1.7);
      if (!ok()) return;
      round++;
      return play(0, ++run);
    }
    if (ok()) {
      list[n].classList.remove("on");
      list[n].classList.add("did");
      play(n + 1, ++run);
    }
  }
  function no() {
    yes.classList.remove("on");
    go("edge");
    say("x0", "Left as it was.");
    list.forEach((b) => b.classList.remove("on"));
  }
  function jump(n) {
    T.drop();
    answer = null;
    play(n, ++run);
  }
  todo.addEventListener("click", (e) => {
    const b = e.target.closest("[data-say]");
    if (b) {
      round = 0;
      jump(+b.dataset.say);
    }
  });
  function files(dt) {
    const n = Math.ceil(dt / 0.008),
      h = dt / n;
    if (path) {
      const p = path;
      p.t += dt;
      const u = cl(p.t / p.secs),
        e = u * u * (3 - 2 * u) * 0.35 + u * 0.65;
      p.d = p.all * e;
      const [hx, hy] = along(p, p.d);
      let tail = trail.length;
      for (const f of F)
        if (f.mode === "home" && Math.hypot(f.x - hx, f.y - hy) < lay.dx * 0.72) {
          f.mode = "line";
          f.n = tail++;
          trail.push(f);
          f.hx = p.d;
        }
      if (u > 0.4)
        for (const f of F)
          if (f.mode === "home" && u > 0.78) {
            f.mode = "line";
            f.n = tail++;
            trail.push(f);
          }
      /* past the folders, everyone gets off at their own stop */
      let q = 0;
      for (const f of trail)
        if (f.mode === "line") {
          const back = p.d - (26 + q * 15) * lay.z,
            [x, y] = along(p, back);
          f.tx = x;
          f.ty = y;
          f.tr = rnd(f.i, 5) * 20;
          q++;
          if ((x > lay.fx - 48 && Math.abs(y - lay.fy[f.g]) < 34 * lay.folder) || u >= 1) {
            f.mode = "in";
            f.go = 1;
          }
        }
      if (u >= 1 && !trail.some((f) => f.go)) {
        const d = p.done;
        p.done = null;
        path = null;
        go("f0", byFolder);
        d?.();
      }
    }
    for (const f of F) {
      let tx,
        ty,
        tr,
        ts = 1,
        K = 210,
        D = 23;
      if (f.mode === "home") {
        [tx, ty, tr] = home(f);
        if ((f.hold -= dt) > 0) ts = 0;
      } else if (f.mode === "line") {
        tx = f.tx;
        ty = f.ty;
        tr = f.tr;
        ts = 0.92;
        K = 420;
        D = 36;
      } else {
        tx = lay.fx;
        ty = lay.fy[f.g] + 6;
        tr = 0;
        ts = 0;
        K = 330;
        D = 30;
      }
      if (calm) {
        f.x = tx;
        f.y = ty;
        f.r = tr;
        f.s = ts;
      } else
        for (let i = 0; i < n; i++) {
          f.vx += ((tx - f.x) * K - f.vx * D) * h;
          f.vy += ((ty - f.y) * K - f.vy * D) * h;
          f.x += f.vx * h;
          f.y += f.vy * h;
          f.r += (tr - f.r) * h * 12;
          f.vs += ((ts - f.s) * 190 - f.vs * 24) * h;
          f.s += f.vs * h;
        }
      if (f.go && f.s < 0.3) {
        f.go = 0;
        count[f.g]++;
        tally();
        const el = folders[f.g];
        el.classList.remove("gulp");
        void el.offsetWidth;
        el.classList.add("gulp");
      }
      const s = Math.max(0, f.s),
        t = s < 0.06 && f.mode === "in" ? "off" : `translate(${f.x.toFixed(1)}px,${f.y.toFixed(1)}px) rotate(${f.r.toFixed(1)}deg) scale(${s.toFixed(3)})`;
      if (t !== f.drawn) {
        f.drawn = t;
        f.el.classList.toggle("off", t === "off");
        f.el.classList.toggle("moving", f.mode === "line" || !!f.go);
        if (t !== "off") f.el.style.transform = t;
      }
    }
    /* Gerald, straight through the middle: whatever he passes flies back out */
    if (birdT >= 0) {
      birdT += dt;
      const u = birdT / 1.9,
        c = middle(),
        x = (1 - u) * (lay.w / 2 + 170) + u * (-lay.w / 2 - 190),
        y = lay.h * 0.2 - Math.abs(Math.sin(birdT * 11)) * 30;
      bird.style.transform = `translate(${(c[0] + x - 70).toFixed(1)}px,${(c[1] + y - 70).toFixed(1)}px) rotate(${(Math.sin(birdT * 22) * 9).toFixed(1)}deg)`;
      bird.classList.toggle("on", u < 1);
      if (u > 0.2) folders.forEach((f) => f.classList.remove("on"));
      for (const f of F)
        if (f.mode === "in" && u > 0.12 + f.i * 0.02) {
          const [a, b] = P0(f.x, f.y);
          f.mode = "home";
          f.vx = (x - a) * 5 + rnd(f.i, 7) * 1400;
          f.vy = -500 + rnd(f.i, 8) * 1100;
          f.vs = 6;
          if (count[0]) {
            count = [0, 0, 0];
            tally();
          }
        }
      if (u > 1.3) birdT = -1;
    }
  }
  return {
    /* what the day puts on the screen, beside it, and across it */
    on: [root, caps],
    todo,
    bird,
    /* the files drop in one by one, then the first command is said; coming back up the page, it starts from the last one */
    start(n = 0) {
      T.drop();
      const mine = ++run;
      answer = null;
      cap.clear();
      fit();
      round = 0;
      F.forEach((f) => {
        [f.x, f.y, f.r] = home(f);
        f.s = calm && !n ? 1 : 0;
        f.hold = 0.12 + f.i * 0.022;
      });
      reset(n);
      T.wait(calm ? 0.1 : n ? 0.7 : 1.3).then(() => mine === run && play(n, mine));
    },
    /* the page was scrolled to thing n */
    to(n) {
      round = 0;
      if (n !== k) jump(n);
    },
    /* which one it is at, for the page to keep up with; nothing once it has been through them all and goes round by itself */
    get at() {
      return round ? null : k;
    },
    stop() {
      T.drop();
      run++;
      birdT = -1;
      bird.classList.remove("on");
    },
    tick(dt) {
      fit();
      T.tick(dt);
      files(dt);
    },
    /* where X0 is wanted: from the middle of the screen, how big, and under what name */
    stand: () => spot && { to: spot(), id, how: path ? { hop: 0 } : {} },
    state: () => ({ k, run, on: id, line: trail.length, counts: count.join() }),
  };
}
