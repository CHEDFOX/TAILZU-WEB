/* What each visor shows, in black on lit glass. q: how far through (0 to 1); t: seconds. */
const W = 1280,
  H = 488,
  TAU = Math.PI * 2,
  INK = "#0a0a0b",
  F = "Geist, system-ui, sans-serif";
export const SIZE = [W, H];
export const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)),
  seg = (t, a, b) => cl((t - a) / (b - a)),
  ez = (k) => {
    k = cl(k);
    return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
  };
const text = (x, s, X, Y, z, o = 1, a = "center") => {
  x.font = `650 ${z}px ${F}`;
  x.textAlign = a;
  x.textBaseline = "middle";
  x.letterSpacing = `${-0.05 * z}px`;
  x.globalAlpha = o;
  x.fillStyle = INK;
  x.fillText(s, X, Y);
  x.globalAlpha = 1;
};
function base(x) {
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#b4b4b6");
  g.addColorStop(0.5, "#e9e9ea");
  g.addColorStop(1, "#ffffff");
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);
  const e = x.createRadialGradient(W / 2, H * 0.6, 260, W / 2, H * 0.5, 800);
  e.addColorStop(0, "rgba(0,0,0,0)");
  e.addColorStop(1, "rgba(0,0,0,.5)");
  x.fillStyle = e;
  x.fillRect(0, 0, W, H);
}
const streaks = (x, k = 1) => {
  for (const [a, w, o] of [
    [0.12, 100, 0.6],
    [0.24, 32, 0.5],
    [0.74, 24, 0.45],
  ]) {
    x.fillStyle = `rgba(255,255,255,${o * k})`;
    x.beginPath();
    x.moveTo(a * W + 150, 0);
    x.lineTo(a * W + 150 + w, 0);
    x.lineTo(a * W + w, H);
    x.lineTo(a * W, H);
    x.fill();
  }
};
const wave = (x, y, h, t, a) => {
  x.fillStyle = INK;
  const n = 25;
  for (let i = 0; i < n; i++) {
    const v = 0.12 + a * Math.abs(Math.sin(t * 7 + i * 0.9) * Math.sin(t * 3.1 + i * 0.37)),
      k = Math.max(16, h * v * Math.sin((Math.PI * (i + 0.5)) / n));
    x.beginPath();
    x.roundRect(W / 2 - n * 17 + i * 34, y - k / 2, 16, k, 8);
    x.fill();
  }
};
/* 3 by 5 numbers: an 8 and a 9 differ by a single square */
export const DIGIT = { 0: "111101101101111", 1: "010110010010111", 9: "111101111001111", 8: "111101111101111" };
const S = {
  x0() {},
  plan(x, q, t) {
    const m = 660 - 40 * ez(q),
      h = Math.floor(m / 60),
      n = String(Math.floor(m % 60)).padStart(2, "0");
    text(x, `${h}:${n}`, W / 2, H * 0.53, 330);
  },
  email(x, q) {
    x.strokeStyle = INK;
    x.lineCap = "round";
    x.lineWidth = 34;
    [
      [0.2, 0.8, 0.3],
      [0.2, 0.72, 0.52],
      [0.2, 0.5, 0.74],
    ].forEach(([a, b, y], i) => {
      const k = seg(q, i * 0.18, i * 0.18 + 0.22);
      if (!k) return;
      x.beginPath();
      x.moveTo(W * a, H * y);
      x.lineTo(W * (a + (b - a) * k), H * y);
      x.stroke();
    });
    if (q > 0.55) {
      const k = ez(seg(q, 0.55, 0.8)),
        L = 260;
      x.lineWidth = 44;
      x.lineJoin = "round";
      x.setLineDash([L, L]);
      x.lineDashOffset = L * (1 - k);
      x.beginPath();
      x.moveTo(W * 0.62, H * 0.72);
      x.lineTo(W * 0.67, H * 0.84);
      x.lineTo(W * 0.78, H * 0.6);
      x.stroke();
      x.setLineDash([]);
    }
  },
  code(x, q) {
    const u = 66,
      x0 = W / 2 - 5.5 * u,
      y0 = H * 0.5 - 2.5 * u;
    ["1", "9", q > 0.62 ? "9" : "8"].forEach((d, n) =>
      [...DIGIT[d]].forEach((b, i) => {
        if (b === "1") {
          x.fillStyle = INK;
          x.beginPath();
          x.roundRect(x0 + (n * 4 + (i % 3)) * u + 4, y0 + Math.floor(i / 3) * u + 4, u - 8, u - 8, 10);
          x.fill();
        }
      }),
    );
    const s = seg(q, 0.05, 0.5);
    if (s > 0 && s < 1) {
      x.fillStyle = "rgba(0,0,0,.16)";
      x.fillRect(W * s - 70, 0, 140, H);
    }
  },
  trips(x, q) {
    const y = H * 0.66,
      Y = H * (0.3 + q * 0.56);
    x.save();
    x.beginPath();
    x.rect(0, 0, W, y);
    x.clip();
    x.fillStyle = INK;
    x.beginPath();
    x.arc(W / 2, Y, 130, 0, TAU);
    x.fill();
    x.restore();
    x.strokeStyle = INK;
    x.lineCap = "round";
    x.lineWidth = 20;
    for (let i = 0; i < 3; i++) {
      const w = W * (0.32 - i * 0.09);
      x.beginPath();
      x.moveTo(W / 2 - w, y + 22 + i * 48);
      x.lineTo(W / 2 + w, y + 22 + i * 48);
      x.stroke();
    }
  },
  languages(x, q, t) {
    text(x, "casco", W / 2, H * 0.37, 250, seg(q, 0.05, 0.15));
    wave(x, H * 0.79, 170, t, q > 0.08 && q < 0.96 ? 1 : 0);
  },
  meetings(x, q, t) {
    for (let i = 0; i < 3; i++) {
      const k = seg(q, 0.05 + i * 0.22, 0.25 + i * 0.22),
        y = H * (0.27 + i * 0.24);
      x.strokeStyle = INK;
      x.lineWidth = 22;
      x.lineJoin = "round";
      x.beginPath();
      x.roundRect(W * 0.2, y - 38, 76, 76, 18);
      x.stroke();
      if (k > 0.5) {
        x.beginPath();
        x.moveTo(W * 0.2 + 18, y);
        x.lineTo(W * 0.2 + 34, y + 16);
        x.lineTo(W * 0.2 + 60, y - 16);
        x.stroke();
      }
      x.lineWidth = 34;
      x.lineCap = "round";
      if (k > 0) {
        x.beginPath();
        x.moveTo(W * 0.31, y);
        x.lineTo(W * (0.31 + (i === 1 ? 0.36 : 0.46) * k), y);
        x.stroke();
      }
    }
  },
  films(x, q) {
    x.strokeStyle = INK;
    x.lineWidth = 26;
    for (let i = 0; i < 3; i++) {
      const k = seg(q, i * 0.2, i * 0.2 + 0.25),
        a = W * 0.18 + i * W * 0.225,
        w = W * 0.19,
        h = H * 0.5,
        y = H * 0.25;
      if (!k) continue;
      x.save();
      x.globalAlpha = k;
      x.beginPath();
      x.roundRect(a, y, w, h, 20);
      x.stroke();
      x.clip();
      x.fillStyle = INK;
      const u = seg(q, i * 0.2 + 0.15, i * 0.2 + 0.4);
      if (i === 0) {
        x.beginPath();
        x.moveTo(a, y + h);
        x.lineTo(a + w * 0.4, y + h * (1 - 0.6 * u));
        x.lineTo(a + w * 0.65, y + h * (1 - 0.3 * u));
        x.lineTo(a + w, y + h * (1 - 0.7 * u));
        x.lineTo(a + w, y + h);
        x.fill();
      }
      if (i === 1) {
        x.beginPath();
        x.arc(a + w / 2, y + h * 0.5, 62 * u, 0, TAU);
        x.fill();
      }
      if (i === 2) {
        x.beginPath();
        x.arc(a + w / 2, y + h * (1.05 - 0.5 * u), 46, 0, TAU);
        x.fill();
        x.beginPath();
        x.roundRect(a + w / 2 - 78, y + h * (1.3 - 0.5 * u), 156, 200, 70);
        x.fill();
      }
      x.restore();
    }
  },
  voice(x, q, t) {
    if (q < 0.5) wave(x, H * 0.5, 330, t, 1);
    else text(x, "typed.", W / 2, H * 0.5, 270, seg(q, 0.5, 0.62));
  },
  sure(x, q, t, o) {
    text(x, o.d < 0 ? "Delete all?" : o.no ? "Kept." : "Gone.", W / 2, H * 0.53, o.d < 0 ? 210 : 270);
  },
};
export function screen(x, key, q = 0.8, t = 0, o = { d: -1 }) {
  x.clearRect(0, 0, W, H);
  base(x);
  streaks(x, key === "x0" ? 1 : 0.55);
  S[key]?.(x, q, t, o);
}
