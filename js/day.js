/* A day with X0: press a line and its picture comes. Left alone, the day goes by on its own, until somebody touches it. */
import { hush } from "./play.js";

const lines = [...document.querySelectorAll(".hours button")],
  pics = [...document.querySelectorAll(".day .in")],
  calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
let at = 0,
  timer = 0;
const show = (i) => {
  if (i === at) return;
  hush();
  at = i;
  lines.forEach((b, k) => b.setAttribute("aria-pressed", String(k === i)));
  pics.forEach((p, k) => p.classList.toggle("on", k === i));
};
const still = () => clearInterval(timer);
lines.forEach((b, i) =>
  b.addEventListener("click", () => {
    still();
    show(i);
  }),
);
if (lines.length && !calm) {
  timer = setInterval(() => document.hidden || show((at + 1) % lines.length), 4200);
  for (const e of ["pointerdown", "keydown", "focusin"]) document.querySelector(".day").addEventListener(e, still);
}
