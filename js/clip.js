// The explaining clips: one engine for every clip on the feature pages.
//
// A clip is a pure function of time. render(t) sets every opacity, transform, width and piece of text from t alone, so
// seek(t) shows exactly that moment and a paused clip is a still of it; nothing is chained on timers and no beat leans on
// a CSS transition. (Only the caret's blink and the thinking dots' hop are CSS animations: they carry no meaning.)
//
// Each clip plays only while at least 40% of it is on screen, and stops when it leaves or the tab is hidden. With motion
// reduced it does not play on its own: it shows its finished state, and Play still plays it on request.
// window.clips lists them in page order, each with seek(t), play() and pause(), for tests.
import { reduced } from "./util.js";

export const clips = (window.clips = window.clips || []);

const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
};
const pad = (n) => (n < 10 ? "0" : "") + n;

/**
 * host      the [data-clip] element; the engine puts the card, the caption, the progress segments and the button in it
 * duration  seconds in one loop
 * beats     [{ at, caption }] in order; a beat runs until the next one starts (the last, to the end)
 * build     (card) => parts: makes the card's inside, once, and returns what render needs
 * render    (t, parts, beat) the whole picture at time t
 * rest      the time shown when motion is reduced: the finished state
 */
export function createClip(host, { name, duration, beats, build, render, rest }) {
  const card = el("div", "clipcard");
  card.setAttribute("aria-hidden", "true");
  const parts = build(card) || {};
  // The words for a screen reader: the card itself is a picture of them.
  const sr = el("p", "sr", beats.map((b) => b.caption).join(" "));
  const bar = el("div", "clipbar");
  const cap = el("p", "cap");
  cap.setAttribute("aria-hidden", "true");
  const segs = el("div", "segs");
  segs.setAttribute("aria-hidden", "true");
  const fills = beats.map(() => {
    const s = el("i", "seg"), f = el("b");
    s.appendChild(f); segs.appendChild(s);
    return f;
  });
  const btn = el("button", "clipbtn", "Pause");
  btn.type = "button";
  bar.append(cap, segs, btn);
  host.append(card, sr, bar);

  const state = { t: 0, on: false, user: null, seen: 0, raf: 0, last: 0, beat: -1 };
  const beatAt = (t) => { let i = 0; beats.forEach((b, k) => { if (t >= b.at) i = k; }); return i; };

  function seek(t) {
    t = Math.max(0, Math.min(duration - 1e-6, t));
    state.t = t;
    const i = beatAt(t);
    if (i !== state.beat) { state.beat = i; cap.textContent = String(i + 1).padStart(2, "0") + "  " + beats[i].caption; }
    beats.forEach((b, k) => {
      const end = k + 1 < beats.length ? beats[k + 1].at : duration;
      fills[k].style.transform = "scaleX(" + Math.max(0, Math.min(1, (t - b.at) / (end - b.at))) + ")";
    });
    render(t, parts, i);
  }

  function label() {
    btn.textContent = state.on ? "Pause" : "Play";
    btn.setAttribute("aria-label", state.on ? "Pause the clip" : "Play the clip");
  }
  function tick(ms) {
    state.raf = 0;
    if (!state.on) return;
    const dt = Math.min(.1, Math.max(0, (ms - state.last) / 1000));
    state.last = ms;
    seek((state.t + dt) % duration);
    state.raf = requestAnimationFrame(tick);
  }
  function play() {
    if (state.on) return;
    state.on = true; label();
    if (state.t >= rest && reduced) state.t = 0;      // a still of the finish: Play starts it again from the top
    state.last = performance.now();
    state.raf = requestAnimationFrame(tick);
  }
  function pause() {
    state.on = false; label();
    if (state.raf) cancelAnimationFrame(state.raf);
    state.raf = 0;
  }

  btn.addEventListener("click", () => {
    if (state.on) { state.user = "paused"; pause(); } else { state.user = "playing"; play(); }
  });

  // Plays while 40% or more of it is in the window, unless the person paused it.
  const watcher = new IntersectionObserver((entries) => {
    state.seen = entries[entries.length - 1].intersectionRatio;
    settle();
  }, { threshold: [0, .1, .2, .3, .4, .5, .6, .8, 1] });
  function settle() {
    const visible = state.seen >= .4 && !document.hidden;
    if (!visible) { if (state.on) pause(); return; }
    if (!reduced && state.user !== "paused") play();
  }
  document.addEventListener("visibilitychange", settle);

  const clip = { name, duration, seek, play, pause, get playing() { return state.on; }, get t() { return state.t; } };
  clips.push(clip);
  label();
  seek(reduced ? rest : 0);
  watcher.observe(host);
  return clip;
}

export { el, pad };
