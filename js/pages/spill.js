/* What goes on behind the screen in the day: loose notes that find their way into the phone, a tune running along strings, the rain of a film, a voice.
   One canvas as large as the window. Each picture fades in when its moment comes and out when it goes; with nothing to show, nothing is drawn. */
import { calm, cl, size, ss } from "../common.js";
const TAU = Math.PI * 2,
  rnd = (i, n = 0) => {
    const v = Math.sin(i * 91.7 + n * 47.3 + 3.1) * 43758.5;
    return v - Math.floor(v);
  };
/* what goes round in a head at half past seven */
const NOTES =
  "Rent?|Dentist, 11|Milk|8 PM, but where?|Riya lands|Passport|Reply to Sam|Umbrella|Insurance|Call Maa back|Gift|Charger|Two dinners|Book the train|Gym, again|Invoice 14|Keys|Water the plants|Cab|That email|Sleep|Friday?".split(
    "|",
  );

/** o.box(): where the screen is in the window, [x, y, w, h]; o.left(): where the words end; o.level(b, back): how loud band b was; o.voice(): how loudly somebody speaks; o.light(): the film as a few pixels. */
export function spill(cv, o) {
  const g = cv.getContext("2d"),
    look = { notes: 0, strings: 0, rain: 0, voice: 0 };
  let name = "",
    t = 0,
    since = 0,
    clean = true;
  const line = (a, dark) => (dark ? `rgba(255,255,255,${a})` : `rgba(11,11,12,${a})`);

  /* they drift, and then, one after another, they are drawn into the phone */
  function notes(a, W, H, [x, y, w, h], thin) {
    const cx = x + w / 2,
      cy = y + h * 0.42;
    g.textAlign = "center";
    g.textBaseline = "middle";
    const n = thin ? 12 : NOTES.length;
    for (let i = 0; i < n; i++) {
      const side = i % 2 ? 1 : -1,
        far = 0.16 + rnd(i, 1) * 0.84,
        px = thin
          ? (side < 0 ? rnd(i, 2) * 0.16 : 1 - rnd(i, 2) * 0.16) * W
          : cx + side * (w * 0.62 + rnd(i, 2) * Math.max(60, side < 0 ? x - w * 0.12 - o.left() - 70 : W - x - w - 120)),
        py = H * (0.12 + 0.76 * ((i * 0.618) % 1)) * (thin ? 0.62 : 1) + (thin ? 40 : 0),
        go = ss(0, 1, (since - 0.7 - i * 0.075) / 0.85),
        e = go * go * (3 - 2 * go),
        swirl = Math.sin(e * Math.PI) * (thin ? 30 : 90) * (i % 3 ? 1 : -1),
        X = px + (cx - px) * e + Math.sin(t * 0.5 + i) * 7 * (1 - e),
        Y = py + (cy - py) * e + swirl + Math.cos(t * 0.42 + i * 2) * 6 * (1 - e),
        s = (thin ? 13 : 15 + 17 * far) * (1 - 0.72 * e);
      if (e > 0.985) continue;
      g.font = `${far > 0.6 ? 600 : 500} ${s.toFixed(1)}px Geist, sans-serif`;
      g.save();
      g.translate(X, Y);
      g.rotate((rnd(i, 3) - 0.5) * 0.34 * (1 - e));
      g.fillStyle = line(a * (0.16 + 0.5 * far) * (1 - ss(0.8, 1, e)), false);
      g.fillText(NOTES[i], 0, 0);
      g.restore();
    }
  }

  /* a string for each part of the tune, deep ones low: every beat leaves the phone and runs along them to the edge of the window */
  function strings(a, W, H, [x, y, w, h], thin) {
    const n = thin ? 15 : 27,
      cx = x + w / 2,
      top = Math.max(thin ? 74 : 92, y + h * 0.03),
      tall = Math.min(H * (thin ? 0.63 : 0.94), y + h * 0.97) - top,
      stepX = thin ? 5 : 7,
      ink = g.createLinearGradient(0, 0, W, 0);
    const L = Math.max(0.01, (thin ? x : o.left()) / W);
    ink.addColorStop(0, line(thin ? 0.7 * a : 0, false));
    if (!thin) ink.addColorStop(cl(L), line(0, false));
    ink.addColorStop(cl(x / W, 0.02, 0.98), line(0.8 * a, false));
    ink.addColorStop(cl((x + w) / W, 0.03, 0.99), line(0.8 * a, false));
    ink.addColorStop(1, line(thin ? 0.7 * a : 0.06 * a, false));
    g.strokeStyle = ink;
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1),
        yy = top + tall * u,
        b = Math.min(6, Math.floor((1 - u) * 7)),
        amp = (thin ? 0.55 : 1) * (9 + 25 * u),
        k = 0.075 - 0.056 * u,
        v = thin ? 420 : 760;
      g.lineWidth = 0.7 + 0.9 * u;
      g.beginPath();
      for (let X = thin ? 0 : L * W; X <= W + stepX; X += stepX) {
        const d = X < x ? x - X : X > x + w ? X - x - w : 0,
          e = o.level(b, d / v),
          near = d === 0 ? 0 : ss(0, 46, d),
          Y = yy + Math.sin(d * k - t * k * v * 0.3 + i * 0.9) * amp * e * e * near * (1 - 0.55 * ss(0, W * 0.5, d));
        X ? g.lineTo(X, Y) : g.moveTo(X, Y);
      }
      g.stroke();
    }
  }

  /* the light of the film on the room, and its rain */
  const pool = Object.assign(document.createElement("canvas"), { width: 72, height: 44 }),
    pg = pool.getContext("2d", { willReadFrequently: true }),
    glow = Object.assign(document.createElement("canvas"), { width: 72, height: 44 }),
    gg = glow.getContext("2d");
  function rain(a, W, H, [x, y, w, h], thin) {
    const lit = o.light();
    if (lit) {
      pg.fillStyle = "rgba(0,0,0,.12)";
      pg.fillRect(0, 0, 72, 44);
      pg.globalAlpha = 0.05;
      for (let i = 0; i < 10; i++) {
        const b = rnd(i, t) * TAU,
          r = 9 * Math.sqrt(rnd(i, t + 1));
        pg.drawImage(lit, 12 + Math.cos(b) * r, 9 + Math.sin(b) * r * 0.8, 48, 26);
      }
      pg.globalAlpha = 1;
    } else {
      pg.fillStyle = "rgba(0,0,0,.2)";
      pg.fillRect(0, 0, 72, 44);
    }
    /* light only: the darker it is, the less of it there is */
    const im = pg.getImageData(0, 0, 72, 44),
      d = im.data;
    for (let i = 0; i < d.length; i += 4) {
      d[i + 3] = d[i] * 0.72;
      d[i] = d[i + 1] = d[i + 2] = 255;
    }
    gg.putImageData(im, 0, 0);
    g.globalAlpha = a;
    g.imageSmoothingQuality = "high";
    g.drawImage(glow, x - w * 0.27, y - h * 0.4, w * 1.54, h * 1.8);
    g.globalAlpha = 1;
    const n = thin ? 90 : 230;
    g.lineCap = "round";
    for (let i = 0; i < n; i++) {
      const z = 0.25 + 0.75 * rnd(i, 1),
        v = (900 + 900 * z) / H,
        u = (rnd(i, 2) + t * v) % 1.2,
        X = ((rnd(i, 3) * 1.2 + u * 0.05) % 1.2) * W - W * 0.05,
        Y = u * H - H * 0.1,
        l = 16 + 46 * z;
      g.strokeStyle = line(a * (0.03 + 0.2 * z * z), true);
      g.lineWidth = 0.6 + z * 0.9;
      g.beginPath();
      g.moveTo(X, Y);
      g.lineTo(X + l * 0.06, Y + l);
      g.stroke();
    }
  }

  /* a voice: a few threads that swell when somebody speaks and lie still when nobody does */
  function voice(a, W, H, [x, y, w, h], thin) {
    const e = o.voice(),
      n = thin ? 7 : 11,
      cy = y + h * 0.5,
      ink = g.createLinearGradient(0, 0, W, 0);
    ink.addColorStop(0, line(thin ? 0.3 * a : 0, true));
    if (!thin) ink.addColorStop(cl(o.left() / W), line(0, true));
    ink.addColorStop(cl(x / W, 0.02, 0.97), line((0.3 + 0.5 * e) * a, true));
    ink.addColorStop(cl((x + w) / W, 0.03, 0.98), line((0.3 + 0.5 * e) * a, true));
    ink.addColorStop(1, line(0.12 * a, true));
    g.strokeStyle = ink;
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1) - 0.5;
      g.lineWidth = 1.5 - Math.abs(u) * 1.6;
      g.beginPath();
      for (let X = 0; X <= W + 8; X += 8) {
        const q = X / W,
          swell = 0.25 + 0.75 * Math.pow(Math.sin(q * 3.1 + t * 0.35 + 0.6), 2),
          A = ((thin ? 12 : 30) + (thin ? 46 : 120) * e) * swell,
          Y = cy + A * u * 2 * Math.sin(q * 9.5 - t * 2.1 + i * 0.12) + A * 0.42 * Math.sin(q * 21 - t * 3.4 + u * 2.2);
        X ? g.lineTo(X, Y) : g.moveTo(X, Y);
      }
      g.stroke();
    }
  }
  const DRAW = { notes, strings, rain, voice };
  return {
    set(to) {
      if (to !== name) since = 0;
      name = to || "";
    },
    reset() {
      name = "";
      for (const k in look) look[k] = 0;
    },
    tick(dt, thin) {
      t += calm ? 0 : dt;
      since += calm ? 9 : dt;
      let any = false;
      for (const k in look) {
        const to = k === name ? 1 : 0;
        look[k] = calm ? to : cl(look[k] + (to - look[k]) * (1 - Math.exp(-dt * (to ? 5 : 9))));
        if (look[k] > 0.01) any = true;
        else if (!to) look[k] = 0;
      }
      if (!any && clean) return;
      size(cv, 1.7e6);
      const W = cv.clientWidth,
        H = cv.clientHeight,
        k = cv.width / Math.max(1, W);
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.clearRect(0, 0, cv.width, cv.height);
      clean = !any;
      if (!any) return;
      g.setTransform(k, 0, 0, k, 0, 0);
      const box = o.box();
      for (const q in look) if (look[q] > 0.01) DRAW[q](look[q], W, H, box, thin);
    },
  };
}
