/* What every page here shares: X0's own weight, the town as a picture, and the small moving portraits. */
import { TINT, tintOf } from "./x0/shape.js";
import { flatHead } from "./x0/flat.js";
import { SIZE, cl } from "./x0/screen.js";
import { MEDIA, away } from "./where.js";
export { TINT, tintOf, cl };
export const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)],
  ss = (a, b, v) => {
    v = cl((v - a) / (b - a));
    return v * v * (3 - 2 * v);
  };
export const calm = matchMedia("(prefers-reduced-motion: reduce)").matches,
  slim = matchMedia("(max-width: 860px) and (max-aspect-ratio: 5/4), (max-aspect-ratio: 21/20)");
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
  Promise.all([import("./x0/head.js"), import("./town/world.js")])
    .then(([h, w]) => {
      live = { head: h.drawHead, town: w.frame };
      env.noGL = !h.gl();
    })
    .catch(() => {})
    .finally(done);
}
export const get = (place, words = "Get X0 Bot") => `<a class="visor" href="${away("/download")}" data-place="${place}">${words}</a>`;
export const bars = `<span class="voice" aria-hidden="true">${"<b></b>".repeat(10)}</span>`;

/* X0's own weight: it leans, its antennas follow, it looks towards the pointer */
export const P = { yaw: 0, pitch: 0, sway: 0, vs: 0, nod: 0, vn: 0, squash: 0, vq: 0, g: null, kick: 0 },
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
  let gy = 0,
    gp = 0;
  if (P.g) {
    P.g.t += dt;
    const t = P.g.t,
      a = Math.max(0, 1 - t / 0.9);
    if (P.g.no) gy = Math.sin(t * 15) * 0.2 * a;
    else gp = Math.sin(t * 13) * 0.15 * a;
    if (!a) P.g = null;
  }
  P.vs += (-P.sway * 210 - P.vs * 7 - ((P.yaw - py) / Math.max(dt, 0.001) + P.kick) * 7) * dt;
  P.sway = cl(P.sway + P.vs * dt, -0.5, 0.5);
  P.vn += (-P.nod * 190 - P.vn * 7) * dt;
  P.nod += P.vn * dt;
  P.vq += (-P.squash * 260 - P.vq * 13) * dt;
  P.squash += P.vq * dt;
  return { yaw: P.yaw + gy, pitch: P.pitch + gp, roll: -P.sway * 0.16, sway: P.sway, nod: P.nod, squash: P.squash };
}

/* the town at s; where a browser has no live 3D, a still of the same scene */
const STILL = { hero: 1, plan: 1, trips: 0.67, email: 1, voice: 0.045, meetings: 1, code: 1, films: 0.508, languages: 0.045, "sign-trips": 0.556 },
  CENTRE = {
    plan: 0.5,
    trips: 0.55,
    email: 0.4,
    code: 0.58,
    languages: 0.5,
    "sign-plan": 0.49,
    "sign-email": 0.51,
    "sign-code": 0.48,
    "sign-trips": 0.5,
    "sign-languages": 0.55,
  },
  IM = {};
const near = (s) => (s < 1.04 ? "hero" : s < 2 ? "plan" : s < 2.95 ? "email" : s < 3.95 ? "code" : s < 4.9 ? "trips" : "languages");
function still(cv, id, o) {
  const sign = id.startsWith("sign-"),
    bg = STILL[id] ?? STILL[id.replace("sign-", "")],
    fx = CENTRE[id] ?? 0.5,
    g = cv.getContext("2d"),
    w = cv.width,
    h = cv.height,
    im = (IM[id] ||= Object.assign(new Image(), { src: `${MEDIA}town/${id}.webp` })),
    v = Math.round(bg * 255),
    tone = `rgb(${v},${v},${v})`,
    tall = w < h * 1.05,
    k = tall ? Math.min(w * (sign ? 1.6 : 1.75), h * 1.1) / 1600 : sign ? Math.max(w / 1900, h / 1000) * (cv.clientHeight < 480 ? 0.86 : 1) : Math.max(w / 1600, (h * 0.94) / 1000),
    W = 1600 * k,
    H = 1000 * k,
    x = (w - W) / 2 - (tall ? (fx - 0.5) * W * (sign ? 1 : 0.7) : 0),
    y = tall ? h * (sign ? 0.8 : 0.93) - H : sign ? 0 : h - H;
  g.fillStyle = tone;
  g.fillRect(0, 0, w, h);
  if (im.complete && im.width) {
    g.drawImage(im, x, y, W, H);
    const fade = (x0, y0, x1, y1) => {
      const l = g.createLinearGradient(x0, y0, x1, y1);
      l.addColorStop(0, tone);
      l.addColorStop(1, `rgba(${v},${v},${v},0)`);
      g.fillStyle = l;
      g.fillRect(Math.min(x0, x1) - 1, Math.min(y0, y1) - 1, x0 === x1 ? w + 2 : Math.abs(x1 - x0) + 1, y0 === y1 ? h + 2 : Math.abs(y1 - y0) + 1);
    };
    fade(0, y, 0, y + H * (sign ? (tall ? 0.08 : 0.02) : 0.2));
    fade(0, y + H, 0, y + H * 0.9);
    if (x > 0) {
      fade(x, 0, x + W * 0.1, 0);
      fade(x + W, 0, x + W * 0.9, 0);
    }
  }
  return { dark: bg < 0.47, bg };
}
export const picture = (cv, s, o) => {
  if (!env.noGL && !o.still) {
    const r = live.town(cv, s, { wide: 1.2, pose: { yaw: 0.05, pitch: 0 }, t: 1.3, screen: glass, ...o });
    if (r) return r;
    env.noGL = true;
  }
  return still(cv, o.id || near(s), o);
};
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
  size(cv, 4.4e6, Math.max(0.85, env.quality));
  const x = cv.extra,
    o = {
      ...pose,
      ...(x && { yaw: (pose.yaw || 0) * 0.5 + x.yaw, pitch: (pose.pitch || 0) + x.pitch, sway: (pose.sway || 0) + x.sway }),
      screen: glass,
      tint: blend((cv.hue ||= RGB(tintOf(cv.dataset.hue))), tintOf(cv.dataset.hue), e),
    };
  if (env.noGL || !live.head(cv, o)) flatHead(cv, o, glass);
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
