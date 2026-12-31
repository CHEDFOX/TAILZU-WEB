/* Seven in the evening of the day: one line in, a film out. Three drawings appear, the first one opens, and the film runs.
   The clip is ours (media/day/film.mp4, 8 seconds, in black and white); the drawings are made from its own frames. */
import { $, $$, calm, clock } from "../common.js";
import { MEDIA } from "../where.js";
const SHOTS = [
    [0, "Out of the haze."],
    [2.75, "Low, by the wheel."],
    [5, "Follow it home."],
  ],
  SOUND = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.4L12 18.5v-13L7.4 9.5z"/><path class="w" d="M15.5 9a4.4 4.4 0 0 1 0 6M18 6.6a8 8 0 0 1 0 10.8"/></svg>`;
export function film(hop) {
  const root = document.createElement("div"),
    T = clock();
  root.className = "cin";
  root.innerHTML = `<div class="frames">${SHOTS.map(([, t], i) => `<figure><img src="${MEDIA}day/sketch-${i + 1}.webp" alt="" draggable="false"><figcaption>${i + 1}<span>${t}</span></figcaption></figure>`).join("")}</div>
    <video muted loop playsinline preload="none" poster="${MEDIA}day/shot-1.webp" src="${MEDIA}day/film.mp4" aria-label="A rickshaw races down a wet street at night, in black and white."></video><p class="slate"><span></span></p><button type="button" class="snd" aria-label="Sound">${SOUND}</button>`;
  const v = $("video", root),
    slate = $(".slate span", root),
    snd = $(".snd", root),
    figs = $$("figure", root);
  let run = 0,
    shot = -1,
    /* what the light of the film is right now, for the room around it: a few pixels are enough */
    wee = Object.assign(document.createElement("canvas"), { width: 24, height: 10 }),
    g = wee.getContext("2d", { willReadFrequently: false }),
    live = false;
  snd.addEventListener("click", () => {
    v.muted = !v.muted;
    snd.classList.toggle("on", !v.muted);
    snd.setAttribute("aria-pressed", String(!v.muted));
    if (v.paused) v.play().catch(() => {});
  });
  return {
    root,
    on: () => !v.muted,
    light: () => (live ? wee : null),
    async start(quick) {
      const mine = ++run,
        ok = () => mine === run;
      T.drop();
      live = false;
      shot = -1;
      root.classList.remove("rolling");
      figs.forEach((f) => f.classList.remove("in"));
      v.preload = "auto";
      v.currentTime = 0;
      await T.wait(calm || quick ? 0.1 : 1.1);
      for (const f of figs) {
        if (!ok()) return;
        f.classList.add("in");
        hop(0.4);
        await T.wait(calm ? 0.1 : 0.62);
      }
      await T.wait(calm ? 0.8 : 0.9);
      if (!ok()) return;
      root.classList.add("rolling");
      live = true;
      if (!calm) v.play().catch(() => {});
      hop(1);
    },
    stop() {
      run++;
      T.drop();
      live = false;
      v.pause();
      v.muted = true;
      snd.classList.remove("on");
    },
    tick(dt) {
      T.tick(dt);
      if (!live) return;
      const n = SHOTS.reduce((a, [t], i) => (v.currentTime >= t ? i : a), 0);
      if (n !== shot) {
        shot = n;
        slate.textContent = `${n + 1}. ${SHOTS[n][1]}`;
        slate.style.animation = "none";
        void slate.offsetWidth;
        slate.style.animation = "";
      }
      if (v.readyState > 1) g.drawImage(v, 0, 0, 24, 10);
    },
  };
}
