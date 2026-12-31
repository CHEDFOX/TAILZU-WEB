/* Twenty to twelve in the day: nobody types. X0 fills the screen like a friend on a call: it wakes when you speak, listens, winces, laughs, and nods off at the end.
   Its face is only the light on its visor and two dark lids over it (js/x0/screen.js). What is said stands under it, one line at a time. */
import { calm, clock, size, ss } from "../common.js";
import { eye } from "../x0/screen.js";

/* down: how far the upper lid has come; up: how far the lower one has risen; smile: how much that one arches; then how X0 holds its head and how bright it is */
const LOOK = {
  asleep: { down: 0.66, up: 0.3, smile: 0, roll: 0.13, pitch: 0.2, glow: 0.42 },
  wake: { down: 0.3, up: 0.06, smile: 0, roll: 0.06, pitch: 0.06, glow: 0.8 },
  open: { down: 0, up: 0, smile: 0, roll: 0, pitch: -0.03, glow: 1 },
  hark: { down: 0.13, up: 0, smile: 0, roll: -0.12, pitch: 0.02, glow: 0.92 },
  wince: { down: 0.34, up: 0.27, smile: 0, roll: 0.05, pitch: 0.09, glow: 0.95 },
  laugh: { down: 0, up: 0.36, smile: 1, roll: 0.09, pitch: -0.1, glow: 1.08 },
  warm: { down: 0.1, up: 0.2, smile: 0.7, roll: -0.07, pitch: 0.01, glow: 0.98 },
  drowsy: { down: 0.44, up: 0.1, smile: 0.35, roll: 0.07, pitch: 0.07, glow: 0.8 },
};
const N = 11;

/** The voice as a few threads that run into X0 when you speak and out of it when it answers. The same ones are drawn on the screen and in the room behind it (js/pages/spill.js).
    cx, cy: where X0 is; k: how large; x0, x1: from where to where; w: what wave() says. */
export function threads(g, cx, cy, k, x0, x1, w) {
  const step = Math.max(4, 7 * k);
  for (let i = 0; i < N; i++) {
    const u = i / (N - 1) - 0.5;
    g.lineWidth = (1.4 - Math.abs(u) * 1.5) * Math.max(0.8, k);
    g.beginPath();
    for (let X = x0; X <= x1 + step; X += step) {
      const d = Math.abs(X - cx) / k,
        A = (9 + 74 * w.loud) * ss(60, 430, d) * (1 - 0.45 * ss(500, 1300, d)),
        p = d * 0.0165 - w.at,
        Y = cy + k * A * (u * 2 * Math.sin(p + i * 0.12) + 0.42 * Math.sin(p * 2.1 + u * 2.2 + (X < cx ? 1.4 : 0)));
      X > x0 ? g.lineTo(X, Y) : g.moveTo(X, Y);
    }
    g.stroke();
  }
}

/** lines: [who, words, X0's look meanwhile]; hop: X0 gives a little jump. */
export function night(lines, hop) {
  const root = document.createElement("div"),
    air = document.createElement("canvas"),
    said = document.createElement("div"),
    face = Object.assign(document.createElement("canvas"), { width: 640, height: 244 }),
    fg = face.getContext("2d"),
    ag = air.getContext("2d"),
    T = clock(),
    now = { ...LOOK.asleep },
    pose = { roll: 0, pitch: 0, glow: 0 };
  root.className = "talk";
  root.setAttribute("aria-label", "A conversation at night");
  said.className = "lines";
  root.append(air, said);
  let run = 0,
    t = 0,
    until = 0,
    from = 0,
    who = "",
    look = "asleep",
    loud = 0,
    at = 0,
    way = 1,
    blink = 2.4,
    drawn = "";
  const clear = () => [...said.children].forEach((p) => (p.classList.contains("gone") ? 0 : (p.classList.add("gone"), setTimeout(() => p.remove(), calm ? 0 : 460))));
  return {
    root,
    face,
    pose,
    /* somebody speaks: syllables, not a hum */
    wave: () => ({ loud, at }),
    async start(wait = 0.8) {
      const mine = ++run;
      T.drop();
      said.textContent = "";
      until = 0;
      look = "asleep";
      Object.assign(now, LOOK.asleep);
      await T.wait(wait);
      for (;;) {
        for (const [w, text, mood] of lines) {
          if (mine !== run) return;
          const p = document.createElement("p"),
            n = text.split(" "),
            secs = 0.3 + n.length * 0.25;
          p.className = w === "x0" ? "its" : "yours";
          p.innerHTML = `<b class="sr">${w === "x0" ? "X0" : "You"}: </b>${n.map((x) => `<i>${x}</i>`).join(" ")}`;
          [...p.querySelectorAll("i")].forEach((x, i) => (x.style.animationDelay = `${(0.12 + i * 0.25).toFixed(2)}s`));
          clear();
          said.append(p);
          who = w;
          look = mood;
          from = t;
          until = t + secs;
          if (w === "x0") hop(mood === "laugh" ? 1.3 : 0.6);
          await T.wait(calm ? 2.4 : secs + (w === "x0" ? 1.25 : 0.75));
        }
        if (calm) return;
        await T.wait(1.1);
        if (mine !== run) return;
        look = "asleep";
        clear();
        await T.wait(4.2);
      }
    },
    stop() {
      run++;
      T.drop();
      until = 0;
    },
    tick(dt) {
      t += dt;
      T.tick(dt);
      const u = t - from,
        on = t < until ? 0.35 + 0.65 * Math.pow(Math.abs(Math.sin(u * 5.8) * Math.sin(u * 2.3 + 1)), 0.7) : 0,
        e = calm ? 1 : 1 - Math.exp(-dt * (look === "asleep" || look === "drowsy" ? 2.6 : 9));
      loud += (on - loud) * (1 - Math.exp(-dt * (on > loud ? 16 : 5)));
      way += ((who === "x0" ? 1 : -1) - way) * (1 - Math.exp(-dt * 4));
      if (!calm) at += way * dt * (1.1 + 3.4 * loud);
      for (const k in now) now[k] += (LOOK[look][k] - now[k]) * e;
      /* it blinks, now and then */
      if ((blink -= dt) < -0.16) blink = 2.2 + Math.abs(Math.sin(t * 7.7)) * 3.2;
      const shut = calm || look === "asleep" || blink > 0 ? 0 : Math.sin((-blink / 0.16) * Math.PI),
        talks = who === "x0" ? loud : 0,
        shakes = look === "laugh" && talks ? Math.sin(t * 21) * 0.03 * talks : 0;
      pose.roll = now.roll + Math.sin(t * 0.8) * 0.015;
      pose.pitch = now.pitch - talks * 0.05 + (who === "you" ? Math.pow(Math.max(0, Math.sin(u * 2.1)), 8) * 0.09 * (t < until ? 1 : 0) : 0) + shakes;
      pose.glow = now.glow * (0.94 + 0.16 * talks);
      const lids = { down: now.down + (1 - now.down) * 0.62 * shut, up: now.up + (1 - now.up) * 0.34 * shut, smile: now.smile },
        key = Object.values(lids)
          .map((v) => v.toFixed(3))
          .join();
      if (key !== drawn) {
        drawn = key;
        eye(fg, lids);
        face.fresh = true;
      }
      root.style.setProperty("--lit", (0.25 + 0.75 * pose.glow).toFixed(3));
      size(air, 1.6e6, 1.5);
      const W = air.clientWidth,
        k = air.width / Math.max(1, W);
      ag.setTransform(k, 0, 0, k, 0, 0);
      ag.clearRect(0, 0, W, air.clientHeight);
      ag.strokeStyle = `rgba(255,255,255,${(0.2 + 0.42 * loud).toFixed(3)})`;
      threads(ag, W / 2, 96, 1, 0, W, { loud, at });
    },
  };
}
