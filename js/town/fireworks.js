/* The fireworks over the lake, drawn live over a picture. Every star's path is worked out from the time alone, so any moment can be drawn at once and two pictures of the same sky agree. */
const TAU = Math.PI * 2,
  LAG = 1.05, // seconds from the water to the burst
  LOOP = 15.6;
/* when each one bursts: [second, across, up, how big, kind]. ball: a round one; willow: long, slow, hanging; ring: a circle; pistil: a small ball inside a big one */
const SHOW = [
  [0.0, 0.5, 0.62, 0.8, "ball"],
  [0.9, 0.22, 0.78, 0.95, "pistil"],
  [1.7, 0.76, 0.7, 1.0, "willow"],
  [2.7, 0.4, 0.92, 0.7, "ring"],
  [3.3, 0.62, 0.5, 0.75, "ball"],
  [4.4, 0.14, 0.6, 0.8, "willow"],
  [4.9, 0.88, 0.86, 0.85, "ball"],
  [5.7, 0.5, 0.8, 1.25, "pistil"],
  [7.0, 0.3, 0.58, 0.7, "ball"],
  [7.4, 0.7, 0.62, 0.7, "ring"],
  [8.6, 0.5, 0.95, 1.2, "willow"],
  [10.0, 0.18, 0.84, 0.8, "ball"],
  [10.3, 0.82, 0.74, 0.8, "ball"],
  [11.3, 0.36, 0.66, 0.9, "pistil"],
  [12.2, 0.64, 0.88, 1.1, "willow"],
];
const KIND = {
  ball: { n: 104, life: 2.1, drag: 2.5, fall: 0.1, tail: 0.24 },
  pistil: { n: 132, life: 2.3, drag: 2.4, fall: 0.1, tail: 0.24 },
  ring: { n: 44, life: 1.8, drag: 2.6, fall: 0.09, tail: 0.16 },
  willow: { n: 74, life: 3.3, drag: 2.1, fall: 0.16, tail: 0.6 },
};
/* a number between 0 and 1 that is always the same for the same place in the show */
const luck = (a, b) => {
  const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return v - Math.floor(v);
};
const stars = SHOW.map(([, , , , kind], b) => {
  const { n } = KIND[kind];
  return Array.from({ length: n }, (_, i) => {
    if (kind === "ring") {
      const a = (i / n) * TAU,
        x = Math.cos(a),
        y = Math.sin(a) * 0.42;
      return [x * 0.94 - y * 0.34, x * 0.34 + y * 0.94, 1];
    }
    const z = 1 - (2 * (i + 0.5)) / n,
      a = i * 2.39996 + b,
      r = Math.sqrt(1 - z * z),
      k = (kind === "pistil" && i % 3 === 0 ? 0.42 : 1) * (0.9 + 0.16 * luck(b, i));
    return [Math.cos(a) * r * k, z * k, 0.5 + 0.5 * luck(i, b + 7)];
  });
});

/**
 * g: where to draw; t: seconds into the show; o.sky [x, y, w, h]: the piece of sky they fill, in pixels; o.from [x, y]: the spot on the water they rise from; o.size: how far a burst reaches.
 * Returns how much light they throw on everything else just now, 0 to 1.
 */
export function fireworks(g, t, o) {
  if (t < 0) return 0;
  const [X, Y, W, H] = o.sky,
    T = t % LOOP;
  let flash = 0;
  g.save();
  g.globalCompositeOperation = "lighter";
  g.lineCap = "round";
  SHOW.forEach(([at, ax, ay, big, kind], b) => {
    const k = KIND[kind],
      cx = X + ax * W,
      cy = Y + (1 - ay) * H,
      R = big * o.size;
    let u = T - LAG - at;
    if (u < -LAG || u > k.life) return;
    if (u < 0) {
      /* on its way up: a spark with a thin tail */
      const p = (v) => {
          const e = 1 - (1 - v) * (1 - v);
          return [o.from[0] + (cx - o.from[0]) * e, o.from[1] + (cy - o.from[1]) * e + Math.sin(v * 40 + b) * 0.6];
        },
        v = 1 + u / LAG;
      for (let i = 0; i < 7; i++) {
        const a = p(Math.max(0, v - i * 0.02)),
          c = p(Math.max(0, v - (i + 1) * 0.02));
        g.strokeStyle = `rgba(255,255,255,${0.75 * (1 - i / 7) * (1 - v * 0.55)})`;
        g.lineWidth = o.size * 0.013 * (1 - i / 9);
        g.beginPath();
        g.moveTo(...a);
        g.lineTo(...c);
        g.stroke();
      }
      return;
    }
    const lit = Math.exp(-u * 3.4) * big;
    flash += lit;
    /* the sky around it lights up for a moment */
    const halo = g.createRadialGradient(cx, cy, 0, cx, cy, R * 1.9);
    halo.addColorStop(0, `rgba(255,255,255,${Math.min(0.75, 0.62 * Math.exp(-u * 7) + 0.13 * Math.exp(-u * 1.8))})`);
    halo.addColorStop(0.18, `rgba(255,255,255,${0.17 * Math.exp(-u * 2.4)})`);
    halo.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = halo;
    g.fillRect(cx - R * 2, cy - R * 2, R * 4, R * 4);
    const place = (s, v) => {
        const e = (1 - Math.exp(-k.drag * v)) * R;
        return [cx + s[0] * e, cy + s[1] * e + k.fall * v * v * R];
      },
      age = u / k.life,
      glow = Math.pow(1 - age, kind === "willow" ? 1.2 : 1.6);
    /* each star is a short piece of its own path, brighter towards its head; those equally bright are drawn in one go */
    for (let part = 0; part < 3; part++)
      for (let bin = 0; bin < 3; bin++) {
        const path = new Path2D(),
          v0 = Math.max(0, u - (k.tail * (3 - part)) / 3),
          v1 = Math.max(0, u - (k.tail * (2 - part)) / 3);
        stars[b].forEach((s, i) => {
          if (i % 3 !== bin) return;
          /* near the end they gutter out one by one */
          if (age > 0.55 && luck(i, Math.floor(u * 22) + b) < (age - 0.55) * 1.9) return;
          path.moveTo(...place(s, v0));
          path.lineTo(...place(s, v1));
        });
        const a = glow * [0.3, 0.58, 1][part] * [1, 0.78, 0.55][bin];
        g.strokeStyle = `rgba(255,255,255,${a * 0.16})`;
        g.lineWidth = o.size * 0.045;
        g.stroke(path);
        g.strokeStyle = `rgba(255,255,255,${a})`;
        g.lineWidth = o.size * 0.0135 * (0.5 + 0.5 * glow);
        g.stroke(path);
      }
  });
  g.restore();
  return Math.min(1, flash);
}

/** The same sky again on the water below it, broken up by the waves. cv: what has just been drawn; o.top, o.bottom: the water, in pixels; o.line: where the far shore meets it. */
export function mirror(g, cv, t, o) {
  const rows = Math.max(6, Math.round((o.bottom - o.top) / o.step));
  g.save();
  g.globalCompositeOperation = "lighter";
  for (let i = 0; i < rows; i++) {
    const y = o.top + ((o.bottom - o.top) * i) / rows,
      h = (o.bottom - o.top) / rows,
      from = o.line - (y - o.line) * o.stretch - h * o.stretch;
    if (from < 0) break;
    const sway = (Math.sin(i * 1.9 + t * 2.3) + Math.sin(i * 0.73 - t * 1.4)) * o.step * (0.35 + (1.4 * i) / rows);
    g.globalAlpha = o.strength * (0.55 + 0.45 * Math.sin(i * 2.7 + t * 3.1)) * (1 - (0.5 * i) / rows);
    g.drawImage(cv, 0, from, cv.width, h * o.stretch, sway, y, cv.width, h * 0.86);
  }
  g.restore();
}
