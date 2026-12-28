/* The first screen: one block. On its white half a phone turns into a computer with X0 riding on the edge, on its black half a pen turns. The whole block opens the day. */
import { $, $$, calm, P } from "../common.js";
import { DAY, TOWN } from "./places.js";
import { MEDIA, to } from "../where.js";
import { rider } from "../x0/rider.js";
const ARROW = (d) =>
  `<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const mix = (a, b, u) => a + (b - a) * u;
/* what is on the little screen, as [x, y, width, height] of it: a few words in your hand, a window and its notes on the desk */
const PHONE = [
    [0.42, 0.2, 0.46, 0.12],
    [0.12, 0.4, 0.62, 0.07],
    [0.12, 0.52, 0.5, 0.07],
    [0.12, 0.64, 0.56, 0.07],
  ],
  DESK = [
    [0.08, 0.2, 0.5, 0.62],
    [0.64, 0.2, 0.28, 0.09],
    [0.64, 0.36, 0.22, 0.09],
    [0.64, 0.52, 0.26, 0.09],
  ];

/* the phone that turns into a computer; returns what to do on every frame */
function device(el) {
  el.innerHTML = `<img src="${MEDIA}things/cake.webp" alt=""><img src="${MEDIA}things/rooster.webp" alt=""><div class="wee"><i></i><i></i><i></i><i></i></div><div class="who"><canvas class="mini" data-hue="red" aria-hidden="true"></canvas></div>`;
  const dev = $(".wee", el),
    on = $(".who", el),
    bits = $$("i", dev),
    X = rider(on, $("canvas", on), 160);
  let m = 0,
    v = 0,
    t = 0,
    to = 0;
  return (dt) => {
    t += dt;
    if (!calm && t > 3.1) {
      t = 0;
      to = 1 - to;
    }
    const n = Math.ceil(dt / 0.004),
      h = dt / n;
    for (let i = 0; i < n; i++) {
      v += (-(m - to) * 80 - v * 15.5) * h;
      m += v * h;
    }
    const W = el.clientWidth,
      H = el.clientHeight,
      w = mix(Math.min(H * 0.44, W * 0.4), Math.min(H * 1.04, W * 0.66), m),
      tall = mix(H * 0.74, H * 0.62, m),
      y = H - tall + 2;
    dev.style.width = w.toFixed(2) + "px";
    dev.style.height = tall.toFixed(2) + "px";
    dev.style.transform = `translate(${((W - w) / 2).toFixed(2)}px,${y.toFixed(2)}px)`;
    dev.style.borderRadius = `${mix(H * 0.08, H * 0.045, m).toFixed(1)}px ${mix(H * 0.08, H * 0.045, m).toFixed(1)}px 0 0`;
    bits.forEach((b, i) => {
      const q = PHONE[i].map((a, k) => mix(a, DESK[i][k], m));
      b.style.transform = `translate(${(q[0] * w).toFixed(1)}px,${(q[1] * tall).toFixed(1)}px)`;
      b.style.width = (q[2] * w).toFixed(1) + "px";
      b.style.height = (q[3] * tall).toFixed(1) + "px";
    });
    X.tick([W / 2, y + 1, Math.min(168, H * 0.42)], "edge", dt);
  };
}

export function opening(root) {
  root.innerHTML = `<section class="opening"><h1 class="sr">X0 Bot. You say it, X0 does it.</h1>
    <a class="block" href="${to(DAY.id)}" data-place="${DAY.id}"><span class="half"><span class="device" aria-hidden="true"></span><span class="name"><span><b>${DAY.name}</b><small>${DAY.line}</small></span><i class="chip">${ARROW("M3.5 10h13M11 4.5l5.5 5.5-5.5 5.5")}</i></span></span>
      <span class="ink"><video muted playsinline loop preload="none" poster="${MEDIA}home/pen.webp" src="${MEDIA}home/pen.mp4" aria-label="A hand rolls a pen between its fingers in monochrome dots."></video></span></a>
    <a class="down" href="${to(TOWN.id)}">Today you forgot a birthday.${ARROW("M10 3.5v13M4.5 11l5.5 5.5 5.5-5.5")}</a></section>`;
  const section = $(".opening", root),
    video = $("video", root),
    draw = device($(".device", root));
  $(".block", root).addEventListener("pointerenter", () => {
    P.vq += 2;
  });
  return {
    section,
    start() {
      if (!calm) video.play?.().catch(() => {});
    },
    stop() {
      video.pause();
    },
    tick: draw,
  };
}
