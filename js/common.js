/* What every page here shares: X0's own weight, the town as a picture, and the small moving portraits. */
import { TINT, tintOf } from "./x0/shape.js";
import { flatHead } from "./x0/flat.js";
import { SIZE, cl } from "./x0/screen.js";
import { away } from "./where.js";
export { TINT, tintOf, cl };
export const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)],
  ss = (a, b, v) => {
    v = cl((v - a) / (b - a));
    return v * v * (3 - 2 * v);
  };
export const calm = matchMedia("(prefers-reduced-motion: reduce)").matches,
  /* a window that stands upright has the words under the picture (css/site.css); everything else is the same everywhere */
  tall = matchMedia("(max-aspect-ratio: 1/1)");
export const glass = document.createElement("canvas");
[glass.width, glass.height] = SIZE;
/* The live 3D is a file of its own, asked for once the page is up. Until it is here (or where a browser has none) stills and a flat X0 stand in. noGL: no live 3D; soon: it is on its way */
export const env = { noGL: true, soon: false, quality: 1 };
let live = null;
export function load3D() {
  if (live || env.soon || new URLSearchParams(location.search).has("flat")) return;
  env.soon = true;
  document.body.classList.add("soon");
  const done = () => {
    env.soon = false;
    document.body.classList.remove("soon");
  };
  setTimeout(done, 3000);
  import("./x0/head.js")
    .then((h) => {
      live = { head: h.drawHead };
      env.noGL = !h.gl();
    })
    .catch(() => {})
    .finally(done);
}
export const get = (place, words = "Get X0 Bot") => `<a class="visor" href="${away("/download")}" data-place="${place}">${words}</a>`;
export const bars = `<span class="voice" aria-hidden="true">${"<b></b>".repeat(10)}</span>`;

/* X0's own weight: it leans, its antennas follow, it looks towards the pointer */
export const P = { yaw: 0, pitch: 0, sway: 0, vs: 0, nod: 0, vn: 0, squash: 0, vq: 0 },
  hop = (k = 1) => {
    P.vq += 2.2 * k;
    P.vn += 1.5 * k;
  };
let mx = innerWidth / 2,
  my = innerHeight / 2,
  moved = -9e9;
addEventListener(
  "pointermove",
  (e) => {
    mx = e.clientX;
    my = e.clientY;
    moved = performance.now();
  },
  { passive: true },
);
export function body(dt, now) {
  if (calm) return { yaw: 0.05, pitch: 0 };
  const idle = performance.now() - moved > 2400,
    e = 1 - Math.exp(-dt * 6),
    py = P.yaw,
    ty = idle ? Math.sin(now / 2.3) * 0.16 : cl((mx / innerWidth - 0.5) * 1.1, -0.5, 0.5),
    tp = idle ? 0 : cl((my / innerHeight - 0.6) * 0.5, -0.25, 0.2);
  P.yaw += (ty - P.yaw) * e;
  P.pitch += (tp + Math.sin(now * 1.1) * 0.02 - P.pitch) * e;
  P.vs += (-P.sway * 210 - P.vs * 7 - ((P.yaw - py) / Math.max(dt, 0.001)) * 7) * dt;
  P.sway = cl(P.sway + P.vs * dt, -0.5, 0.5);
  P.vn += (-P.nod * 190 - P.vn * 7) * dt;
  P.nod += P.vn * dt;
  P.vq += (-P.squash * 260 - P.vq * 13) * dt;
  P.squash += P.vq * dt;
  return { yaw: P.yaw, pitch: P.pitch, roll: -P.sway * 0.16, sway: P.sway, nod: P.nod, squash: P.squash };
}

export const size = (cv, cap = 4.4e6, q = env.quality) => {
  const w = cv.clientWidth,
    h = cv.clientHeight,
    r = Math.min(devicePixelRatio || 1, 2, Math.sqrt(cap / Math.max(1, w * h))) * q,
    W = Math.max(1, Math.round(w * r)),
    H = Math.max(1, Math.round(h * r));
  if (cv.width !== W || cv.height !== H) {
    cv.width = W;
    cv.height = H;
  }
};

/* The visor carries the one colour on the site: red for X0 itself, and each job its own. */
export const RGB = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)),
  blend = (o, to, e) => {
    for (let i = 0; i < 3; i++) o[i] += (parseInt(to.slice(1 + i * 2, 3 + i * 2), 16) - o[i]) * e;
    return `rgb(${o.map(Math.round)})`;
  };
export const mini = (cv, pose, e = 1) => {
  /* zoom: drawn larger than it is laid out (js/pages/flow.js), so with more pixels */
  size(cv, 4.4e6, Math.max(0.85, env.quality) * (cv.zoom || 1));
  const x = cv.extra,
    o = {
      ...pose,
      ...(x && { yaw: (pose.yaw || 0) * 0.5 + x.yaw, pitch: (pose.pitch || 0) + x.pitch, sway: (pose.sway || 0) + x.sway, roll: (pose.roll || 0) + (x.roll || 0), glow: x.glow }),
      screen: cv.face || glass,
      tint: blend((cv.hue ||= RGB(tintOf(cv.dataset.hue))), tintOf(cv.dataset.hue), e),
    };
  if (env.noGL || !live.head(cv, o)) flatHead(cv, o, o.screen);
};
export const seen = (el) => {
  if (!el) return false;
  const r = el.getBoundingClientRect();
  return r.bottom > 0 && r.top < innerHeight && r.width > 0;
};

/* One line at a time, on a strip that turns over the way the blocks in town do: white is you, black is X0. */
export function captions(box) {
  return {
    say(who, html, label) {
      const old = box.lastElementChild,
        p = document.createElement("p");
      p.className = "cap " + who;
      p.innerHTML = `<b>${label || { you: "You", x0: "X0" }[who]}</b>${html}`;
      if (old) {
        old.classList.add("off");
        setTimeout(() => old.remove(), calm ? 0 : 340);
      }
      box.append(p);
    },
    clear() {
      box.textContent = "";
    },
  };
}
/* seconds that only pass while the page they belong to is being looked at */
export function clock() {
  let q = [],
    t = 0;
  return {
    wait: (s) => new Promise((ok) => q.push([t + s, ok])),
    tick(dt) {
      t += dt;
      const due = q.filter(([a]) => a <= t);
      if (due.length) {
        q = q.filter(([a]) => a > t);
        due.sort((a, b) => a[0] - b[0]).forEach(([, ok]) => ok());
      }
    },
    drop() {
      q = [];
    },
  };
}
