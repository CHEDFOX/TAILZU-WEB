/* Half past eight in the day: you say a song and it plays. A tabla seen from above, a train window and a mirror ball, each drawn from the music itself.
   The three pieces are ours (media/day/*.mp3); beside each is how loud its seven bands are, thirty times a second, low to high.
   Nothing makes a sound until somebody asks for it: until then the pictures play on their own clock. */
import { $, $$, calm, cl, size, ss } from "../common.js";
import { MEDIA } from "../where.js";
const TUNES = {
  street: {
    name: "Gali Meri",
    kind: "Street rap, 92 BPM",
    lines: ["Gali meri, kahaani meri", "Chai garam, beat bhi garam", "Neend baad mein, pehle sapne", "Bolo kya? Bolo kya?"],
  },
  rain: { name: "Window Seat", kind: "Slow, no words", lines: ["Soft keys", "Upright bass", "The gaps in the rails", "Rain, all the way home"] },
  disco: { name: "Colaba After Dark", kind: "Disco, 118 BPM", lines: ["Strings, very sure of themselves", "A bass that can’t sit still", "One proud tabla", "Lights up at four"] },
};
const PLAY = `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M8 5.2v13.6a.8.8 0 0 0 1.2.7l11-6.8a.8.8 0 0 0 0-1.4l-11-6.8A.8.8 0 0 0 8 5.2z"/></svg>`,
  PAUSE = `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4.2" height="14" rx="1.2"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2"/></svg>`,
  TAU = Math.PI * 2,
  rnd = (i, n = 0) => {
    const v = Math.sin(i * 127.1 + n * 311.7 + 7.3) * 43758.5;
    return v - Math.floor(v);
  },
  grey = (v, a = 1) => `rgba(${v},${v},${v},${a})`;

/* two drums from above: the big one answers the deep notes, the small one the bright ones, and every hit runs outward over the skin */
function tabla(g, w, h, t, at) {
  const drum = (x, y, r, spot, dx, band, k) => {
    const hit = at(band, 0);
    g.save();
    g.translate(x, y);
    g.scale(1 + hit * k, 1 + hit * k);
    const skin = g.createRadialGradient(-r * 0.3, -r * 0.35, r * 0.1, 0, 0, r);
    skin.addColorStop(0, "#fafafa");
    skin.addColorStop(1, "#c9c9cd");
    g.fillStyle = "#2a2a2d";
    g.beginPath();
    g.arc(0, 0, r * 1.13, 0, TAU);
    g.fill();
    /* the braided rim */
    g.strokeStyle = "#8d8d92";
    g.lineWidth = r * 0.075;
    g.setLineDash([r * 0.085, r * 0.06]);
    g.beginPath();
    g.arc(0, 0, r * 1.06, 0, TAU);
    g.stroke();
    g.setLineDash([]);
    g.fillStyle = skin;
    g.beginPath();
    g.arc(0, 0, r, 0, TAU);
    g.fill();
    g.strokeStyle = grey(0, 0.2);
    g.lineWidth = 1;
    g.beginPath();
    g.arc(0, 0, r * 0.84, 0, TAU);
    g.stroke();
    for (let i = 0; i < 16; i++) {
      const u = i / 15,
        a = at(band, u * 0.3) * (1 - u * 0.5);
      if (a < 0.04) continue;
      g.strokeStyle = grey(10, a * 0.62);
      g.lineWidth = 0.6 + a * 2.2;
      g.beginPath();
      g.arc(dx, 0, spot + (r * 0.97 - spot - Math.abs(dx)) * u, 0, TAU);
      g.stroke();
    }
    const ink = g.createRadialGradient(dx - spot * 0.3, -spot * 0.4, 0, dx, 0, spot);
    ink.addColorStop(0, "#4a4a4e");
    ink.addColorStop(0.7, "#141416");
    ink.addColorStop(1, "#0b0b0c");
    g.fillStyle = ink;
    g.beginPath();
    g.arc(dx, 0, spot, 0, TAU);
    g.fill();
    g.restore();
  };
  g.fillStyle = "#0b0b0c";
  g.fillRect(0, 0, w, h);
  const r = Math.min(h * 0.46, w * 0.27);
  drum(w * 0.33, h * 0.56, r, r * 0.36, r * 0.2, 0, 0.035);
  drum(w * 0.76, h * 0.47, r * 0.76, r * 0.32, 0, 4, 0.045);
}
/* the window of a train: hills go by, slower the further off, and the rain walks down the glass */
function train(g, w, h, t, at) {
  const sky = g.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, "#1c1c1f");
  sky.addColorStop(0.62, "#8f8f95");
  sky.addColorStop(0.63, "#3a3a3e");
  sky.addColorStop(1, "#121214");
  g.fillStyle = sky;
  g.fillRect(0, 0, w, h);
  for (let l = 0; l < 4; l++) {
    const v = [10, 26, 62, 150][l],
      y = h * (0.6 + l * 0.07),
      a = h * [0.13, 0.1, 0.07, 0.03][l];
    g.fillStyle = grey([104, 74, 46, 20][l]);
    g.beginPath();
    g.moveTo(0, h);
    for (let x = 0; x <= w + 6; x += 6) {
      const q = (x + t * v) / w;
      g.lineTo(x, y - a * (0.5 + 0.32 * Math.sin(q * 5.1 + l * 2) + 0.18 * Math.sin(q * 13.7 + l)));
    }
    g.lineTo(w, h);
    g.fill();
  }
  /* the posts beside the line, one for each gap in the rails */
  g.fillStyle = grey(12);
  const gap = w * 1.4,
    x0 = w - ((t * 420) % gap);
  g.fillRect(x0, 0, w * 0.014, h);
  g.fillRect(x0 - w * 0.03, h * 0.13, w * 0.075, 2);
  for (let i = 0; i < 46; i++) {
    const s = 0.05 + rnd(i, 1) * 0.16,
      u = (rnd(i, 2) + t * s * (0.4 + Math.pow(Math.max(0, Math.sin(t * 0.9 + i)), 3))) % 1.15,
      x = rnd(i, 3) * w + Math.sin(u * 9 + i) * 3,
      y = u * h,
      r = 0.9 + rnd(i, 4) * 2.1 + at(5, 0) * 0.5;
    const tail = g.createLinearGradient(0, y - h * 0.2, 0, y);
    tail.addColorStop(0, grey(255, 0));
    tail.addColorStop(1, grey(255, 0.34));
    g.strokeStyle = tail;
    g.lineWidth = r * 0.7;
    g.beginPath();
    g.moveTo(x, y - h * 0.2);
    g.lineTo(x, y);
    g.stroke();
    g.fillStyle = grey(255, 0.8);
    g.beginPath();
    g.ellipse(x, y, r, r * 1.3, 0, 0, TAU);
    g.fill();
  }
}
/* a mirror ball: every tile catches the light in its turn, and throws a spot on the wall */
function ball(g, w, h, t, at) {
  const kick = at(0, 0),
    x0 = w * 0.5,
    y0 = h * 0.47,
    R = h * 0.37;
  g.fillStyle = "#0b0b0c";
  g.fillRect(0, 0, w, h);
  for (let i = 0; i < 70; i++) {
    const a = rnd(i, 1) * TAU + t * 0.24,
      d = (0.45 + rnd(i, 2) * 1.25) * w * 0.5,
      x = x0 + Math.cos(a) * d * 1.15,
      y = y0 + Math.sin(a) * d * 0.62,
      s = 2 + rnd(i, 3) * 5;
    g.fillStyle = grey(255, (0.05 + 0.4 * at(2 + (i % 4), 0)) * (0.35 + rnd(i, 4)));
    g.save();
    g.translate(x, y);
    g.rotate(a);
    g.fillRect(-s, -s * 0.62, s * 2, s * 1.24);
    g.restore();
  }
  g.strokeStyle = "#8d8d92";
  g.lineWidth = 1.5;
  g.beginPath();
  g.moveTo(x0, 0);
  g.lineTo(x0, y0 - R);
  g.stroke();
  const N = 15;
  for (let j = 0; j < N; j++) {
    const la = ((j + 0.5) / N - 0.5) * Math.PI,
      c = Math.cos(la),
      n = Math.max(5, Math.round(c * 30)),
      hh = (Math.PI * R) / N;
    for (let i = 0; i < n; i++) {
      const lo = ((i + 0.5) / n) * TAU + t * 0.5,
        z = Math.cos(lo) * c;
      if (z <= 0.02) continue;
      const x = x0 + Math.sin(lo) * c * R,
        y = y0 + Math.sin(la) * R,
        lit = Math.pow(Math.max(0, Math.sin(lo * 1 + 0.9) * c * 0.75 - Math.sin(la) * 0.66), 1.6),
        spark = Math.pow(rnd(i + Math.floor(t * 5 + rnd(i, j) * 5), j), 14) * (0.4 + at(5, 0) * 1.6),
        v = 22 + 205 * lit * (0.7 + 0.3 * rnd(i, j)) + 255 * spark + 30 * kick;
      g.fillStyle = grey(Math.min(255, Math.round(v)));
      const ww = Math.max(0.6, ((TAU * c * R) / n) * Math.abs(Math.cos(lo)) * 0.86),
        tall = Math.max(0.6, hh * Math.cos(la) * 0.86);
      g.fillRect(x - ww / 2, y - tall / 2, ww, tall);
    }
  }
}
const DRAW = { street: tabla, rain: train, disco: ball };

/** hop: X0 gives a little jump. Returns the thing the day plays: card(el) puts a tune on the chat's newest card. */
export function songs(hop) {
  const sound = Object.assign(new Audio(), { loop: true, preload: "none" });
  let id = "",
    own = 0,
    loud = false,
    card = null,
    beat = 0;
  for (const k in TUNES)
    TUNES[k].load = () =>
      (TUNES[k].asked ||= fetch(`${MEDIA}day/${k}.json`)
        .then((r) => r.json())
        .then((d) => {
          TUNES[k].bands = d.bands.map((s) => Uint8Array.from(s, (c) => c.charCodeAt(0) - 48));
          TUNES[k].secs = d.secs;
        })
        .catch(() => {}));
  const T = () => TUNES[id],
    now = () => (loud && !sound.paused && sound.currentTime > 0 ? sound.currentTime : own),
    /* how loud band b was, back seconds ago: 0 to 1 */
    level = (b, back = 0) => {
      const q = T();
      if (!q?.bands) return 0;
      const f = (((now() - back) / q.secs) % 1) * q.bands[b].length,
        l = q.bands[b],
        i = Math.floor(f + l.length) % l.length,
        u = f - Math.floor(f);
      return (l[i] * (1 - u) + l[(i + 1) % l.length] * u) / 40;
    };
  function show() {
    if (!card) return;
    card.classList.toggle("on", loud);
    const b = $(".bar button", card);
    if (!b) return;
    b.innerHTML = loud ? PAUSE : PLAY;
    b.setAttribute("aria-label", loud ? "Pause" : `Play ${T().name}`);
    $(".hush", card).hidden = loud;
  }
  function play(y) {
    loud = y;
    if (y) {
      if (!sound.src.endsWith(`${id}.mp3`)) sound.src = `${MEDIA}day/${id}.mp3`;
      sound.currentTime = own;
      sound.volume = 0.9;
      sound.play().catch(() => {
        loud = false;
        show();
      });
    } else sound.pause();
    show();
  }
  return {
    level,
    on: () => !!card && loud,
    /* a song was pressed, so it may be heard: it starts at once, and its card catches up */
    ask(html) {
      const next = /data-tune="(\w+)"/.exec(html)[1];
      if (next !== id) {
        id = next;
        own = 0;
      }
      card = card || document.createElement("div");
      loud = true;
      sound.src = `${MEDIA}day/${id}.mp3`;
      sound.play().catch(() => (loud = false));
    },
    /* the newest card in the chat gets its cover, its button and its lines */
    card(el) {
      const next = el.dataset.tune,
        was = loud;
      if (next !== id) {
        sound.pause();
        id = next;
        own = 0;
      }
      card = el;
      const q = T();
      q.load();
      el.innerHTML = `<canvas></canvas><button type="button" class="hush">Tap for sound</button><div class="bar"><button type="button"></button><p><b class="nc">${q.name}</b><small>${q.kind}</small></p></div><ol>${q.lines
        .map(
          (l) =>
            `<li>${l
              .split(" ")
              .map((w) => `<i>${w}</i>`)
              .join(" ")}</li>`,
        )
        .join("")}</ol>`;
      const [a, b] = $$("button", el);
      a.addEventListener("click", () => play(true));
      b.addEventListener("click", () => play(!loud));
      loud = false;
      show();
      /* someone who asked for sound keeps it for the next one */
      if (was) play(true);
    },
    stop() {
      play(false);
      card = null;
    },
    tick(dt) {
      if (!card) return;
      const q = T();
      if (!q.bands) return;
      own = loud && !sound.paused ? sound.currentTime : (own + dt * (calm ? 0 : 1)) % q.secs;
      const cv = $("canvas", card),
        g = cv.getContext("2d");
      size(cv, 6e5);
      const k = cv.width / cv.clientWidth,
        w = cv.clientWidth,
        h = cv.clientHeight,
        t = now();
      g.setTransform(k, 0, 0, k, 0, 0);
      DRAW[id](g, w, h, t, level);
      /* the whole piece as a line of bars, filled as far as it has played */
      const n = 58,
        l = q.bands[0].length,
        base = h - 13;
      const veil = g.createLinearGradient(0, h - 58, 0, h);
      veil.addColorStop(0, grey(11, 0));
      veil.addColorStop(1, grey(11, 0.92));
      g.fillStyle = veil;
      g.fillRect(0, h - 58, w, 58);
      for (let i = 0; i < n; i++) {
        const a = Math.floor((i / n) * l),
          b = Math.floor(((i + 1) / n) * l);
        let s = 0;
        for (let j = a; j < b; j++) s += q.bands[0][j] * 0.5 + q.bands[3][j] * 0.6 + q.bands[5][j] * 0.4;
        s = (s / (b - a) / 40) * 19 + 2;
        g.fillStyle = grey(255, i / n < t / q.secs ? 1 : 0.32);
        g.fillRect(16 + (i * (w - 32)) / n, base - s, Math.max(1.6, (w - 32) / n - 2.4), s);
      }
      /* the words come up as they fall on the beat */
      const li = $$("li", card),
        u = (t / q.secs) * li.length,
        at = Math.min(li.length - 1, Math.floor(u));
      li.forEach((x, i) => {
        x.className = i === at ? "now" : i < at ? "gone" : "";
        if (i === at) {
          const w = $$("i", x);
          w.forEach((y, j) => y.classList.toggle("lit", (u - at) * 1.28 > j / w.length));
        }
      });
      const kick = level(0);
      if (kick > 0.86 && beat < 0.5 && !calm) hop(0.32);
      beat = kick;
    },
    /* for the lines behind the phone: a voice that starts softly */
    ease: () => ss(0, 0.6, cl(own)),
  };
}
