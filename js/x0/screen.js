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
/* 3 by 5 numbers: an 8 and a 9 differ by a single square */
export const DIGIT = { 0: "111101101101111", 1: "010110010010111", 9: "111101111001111", 8: "111101111101111" };
/* what is on the visor: dark glass and two streaks of light */
export function screen(x) {
  x.clearRect(0, 0, W, H);
  base(x);
  streaks(x, 1);
}
