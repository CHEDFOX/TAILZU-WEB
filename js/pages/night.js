/* Twenty to twelve in the day: nobody types. X0 fills the screen like a friend on a call: it wakes when you speak, listens, winces, laughs, and nods off at the end.
   Its face is only the light on its visor and two dark lids over it (js/x0/screen.js). What is said stands under it, one line at a time, and is heard by whoever asks for it. */
import { calm, size, ss } from "../common.js";
import { MEDIA } from "../where.js";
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

/* when each line begins and ends and when its words are said, for a page that could not get the recording's own times */
function guess(lines) {
  let t = 0.3;
  const out = lines.map(([who, text]) => {
    const words = text.split(" ").map((_, i) => t + 0.12 + i * 0.25),
      end = t + 0.3 + words.length * 0.25,
      line = [t, end, words];
    t = end + (who === "x0" ? 1.25 : 0.75);
    return line;
  });
  return { secs: t, lines: out };
}

/** lines: [who, words, X0's look meanwhile]; hop: X0 gives a little jump; ready(): somebody has already asked this page for sound.
    The recording (media/day/talk.mp3, with its times and how loud it is in talk.json) leads everything. Until it is asked for, the same talk goes by in silence, on the page's own clock. */
export function night(lines, hop, ready) {
  const root = document.createElement("div"),
    air = document.createElement("canvas"),
    said = document.createElement("div"),
    tap = Object.assign(document.createElement("button"), { type: "button", className: "hush" }),
    sound = Object.assign(new Audio(), { preload: "none" }),
    face = Object.assign(document.createElement("canvas"), { width: 640, height: 244 }),
    fg = face.getContext("2d"),
    ag = air.getContext("2d"),
    now = { ...LOOK.asleep },
    pose = { roll: 0, pitch: 0, glow: 0 };
  root.className = "talk";
  root.setAttribute("aria-label", "A conversation at night");
  said.className = "lines";
  root.append(air, said, tap);
  let beat = guess(lines),
    loads = null,
    on = false, // the scene is up
    aloud = false, // and it is heard
    t = 0, // where in the talk it is
    line = -1, // the one being said
    life = 0, // for what goes on by itself: breath, blinking
    look = "asleep",
    loud = 0,
    at = 0,
    way = 1,
    blink = 2.4,
    drawn = "";
  const clear = () => [...said.children].forEach((p) => (p.classList.contains("gone") ? 0 : (p.classList.add("gone"), setTimeout(() => p.remove(), calm ? 0 : 460))));
  /* how loud the voice is right now: 0 to 1 */
  const level = () => {
    if (!beat.loud) return 0;
    const f = t * beat.fps,
      i = Math.floor(f),
      v = (n) => (beat.loud.charCodeAt(n) || 48) - 48;
    return (v(i) * (1 - f + i) + v(i + 1) * (f - i)) / 40;
  };
  function hear(yes) {
    aloud = yes;
    tap.textContent = yes ? "Mute" : "Tap for sound";
    tap.classList.toggle("on", yes);
    if (!yes) return sound.pause();
    if (!sound.src) sound.src = `${MEDIA}day/talk.mp3`;
    sound.currentTime = 0;
    begin(0);
    sound.play().catch((e) => e.name !== "AbortError" && hear(false));
  }
  function begin(from) {
    t = from;
    line = -1;
    look = "asleep";
    clear();
  }
  function say(i) {
    line = i;
    const [who, text, mood] = lines[i],
      p = document.createElement("p"),
      words = beat.lines[i][2];
    p.className = who === "x0" ? "its" : "yours";
    p.innerHTML = `<b class="sr">${who === "x0" ? "X0" : "You"}: </b>${text
      .split(" ")
      .map((x) => `<i>${x}</i>`)
      .join(" ")}`;
    [...p.querySelectorAll("i")].forEach((x, n) => (x.style.animationDelay = `${Math.max(-0.3, words[n] - t).toFixed(2)}s`));
    clear();
    said.append(p);
    look = mood;
    if (who === "x0") hop(mood === "laugh" ? 1.3 : 0.6);
  }
  sound.addEventListener("ended", () => hear(false));
  /* the whole screen is the button, so a thumb cannot miss it */
  root.addEventListener("click", () => hear(!aloud));
  hear(false);
  return {
    root,
    face,
    pose,
    wave: () => ({ loud, at }),
    on: () => aloud,
    start(wait = 0.8) {
      loads ||= fetch(`${MEDIA}day/talk.json`)
        .then((r) => r.json())
        .then((d) => (beat = d))
        .catch(() => 0);
      on = true;
      said.textContent = "";
      Object.assign(now, LOOK.asleep);
      begin(-wait);
      if (ready()) hear(true);
    },
    stop() {
      on = false;
      hear(false);
    },
    tick(dt) {
      life += dt;
      /* heard, the recording is the clock; until its first sound the talk waits for it */
      if (on) t = !aloud ? t + dt : sound.currentTime > 0 ? (Math.abs(sound.currentTime - t) > 0.09 ? sound.currentTime : t + dt * (sound.paused ? 0 : 1)) : 0;
      const next = beat.lines.findIndex(([a], n) => t >= a && !(t >= beat.lines[n + 1]?.[0]));
      if (on && next > line) say(next);
      if (on && !calm && t > beat.secs) {
        if (look !== "asleep") {
          look = "asleep";
          clear();
        }
        if (t > beat.secs + 4.2) begin(-0.3);
      }
      const [from, until] = beat.lines[line] || [0, 0],
        who = lines[line]?.[0],
        u = t - from,
        talking = line >= 0 && t < until,
        aim = beat.loud ? level() : talking ? 0.35 + 0.65 * Math.pow(Math.abs(Math.sin(u * 5.8) * Math.sin(u * 2.3 + 1)), 0.7) : 0,
        e = calm ? 1 : 1 - Math.exp(-dt * (look === "asleep" || look === "drowsy" ? 2.6 : 9));
      loud += (aim - loud) * (1 - Math.exp(-dt * (aim > loud ? 24 : 9)));
      way += ((who === "x0" ? 1 : -1) - way) * (1 - Math.exp(-dt * 4));
      if (!calm) at += way * dt * (1.1 + 3.4 * loud);
      for (const k in now) now[k] += (LOOK[look][k] - now[k]) * e;
      /* it blinks, now and then */
      if ((blink -= dt) < -0.16) blink = 2.2 + Math.abs(Math.sin(life * 7.7)) * 3.2;
      const shut = calm || look === "asleep" || blink > 0 ? 0 : Math.sin((-blink / 0.16) * Math.PI),
        talks = who === "x0" ? loud : 0,
        shakes = look === "laugh" && talks ? Math.sin(life * 21) * 0.03 * talks : 0;
      pose.roll = now.roll + Math.sin(life * 0.8) * 0.015;
      pose.pitch = now.pitch - talks * 0.05 + (who === "you" ? Math.pow(Math.max(0, Math.sin(u * 2.1)), 8) * 0.09 * (talking ? 1 : 0) : 0) + shakes;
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
