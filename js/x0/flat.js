/* The same head drawn flat, for a browser without live 3D. */
import { SHAPE as G, VISOR } from "./shape.js";
const TAU = Math.PI * 2;
export function flatHead(cv, o, glass) {
  const x = cv.getContext("2d"),
    w = cv.width,
    h = cv.height,
    u = o.unit || h * 0.47,
    cx = o.unit ? o.x : w / 2,
    cy = o.unit ? o.y : h * 0.56;
  x.clearRect(0, 0, w, h);
  if (o.bg) {
    x.fillStyle = o.bg;
    x.fillRect(0, 0, w, h);
  }
  x.save();
  x.translate(cx, cy);
  x.rotate(-(o.roll || 0));
  x.scale(u, u);
  x.fillStyle = x.strokeStyle = "#0b0b0c";
  if (o.bg === "#0b0b0c") x.fillStyle = x.strokeStyle = "#242427";
  x.lineCap = x.lineJoin = "round";
  x.save();
  x.scale(0.9, 0.9);
  for (const s of [-1, 1]) {
    x.beginPath();
    x.roundRect(s * 0.66 - 0.17, -0.145, 0.34, 0.35, 0.08);
    x.fill();
  }
  for (const k of ["aL", "aR"]) {
    const [p, , c, r] = G[k];
    x.lineWidth = 0.052;
    x.beginPath();
    p.forEach(([a, b], i) => (i ? x.lineTo(a, -b) : x.moveTo(a, -b + 0.08)));
    x.stroke();
    x.beginPath();
    x.arc(c[0], -c[1], r * 1.15, 0, TAU);
    x.fill();
  }
  const body = (k) => {
    x.beginPath();
    G.R.forEach((r, i) => {
      const a = (i / G.R.length) * TAU - Math.PI;
      x.lineTo(k * r * Math.cos(a), -k * r * Math.sin(a));
    });
    x.closePath();
  };
  body(1);
  x.fill();
  x.restore();
  body(0.9);
  x.clip();
  const g = x.createRadialGradient(-0.28, -0.5, 0.02, -0.28, -0.5, 0.42);
  g.addColorStop(0, "rgba(255,255,255,.45)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  x.fillStyle = g;
  x.fillRect(-1, -1, 2, 2);
  const l = -VISOR.half,
    t = -VISOR.top,
    W = VISOR.half * 2,
    H = VISOR.top - VISOR.bottom;
  x.beginPath();
  x.roundRect(l, t, W, H, [0.06, 0.06, 0.18, 0.18]);
  x.clip();
  x.drawImage(glass, l, t, W, H);
  if (o.tint) {
    x.globalCompositeOperation = "multiply";
    x.fillStyle = o.tint;
    x.fillRect(l, t, W, H);
  }
  x.restore();
}
