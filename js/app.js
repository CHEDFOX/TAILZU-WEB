/* The home page: the block, the town under it, and the contact form last. This file walks you from one to the other and keeps the one clock they move on.
   Every other page is a plain file (scripts/pages.mjs) with js/page.js. */
import { screen } from "./x0/screen.js";
import { $, $$, body, calm, env, glass, load3D, mini, seen } from "./common.js";
import { stepper } from "./step.js";
import { opening } from "./pages/home.js";
import { aroundTown } from "./pages/town.js";
import { contact } from "./pages/contact.js";
import "./foot.js";

const main = $("#at-home"),
  door = opening($("#open")),
  town = aroundTown($("#around"), () => step),
  /* the screens under the block, by address: /#town and /#contact */
  UNDER = { "#town": town.stage.parentNode, "#contact": contact($("#write")) },
  step = stepper(
    /* in town a wheel that keeps turning walks, it does not run */
    () => Math.abs(town.stage.getBoundingClientRect().top) < innerHeight * 0.5,
  );

/* a link to another screen of this page walks there */
const walk = () => step.to(UNDER[location.hash] || door.section, 620);
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[href]");
  if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.origin !== location.origin || a.pathname !== "/") return;
  e.preventDefault();
  if (a.hash !== location.hash) history.pushState(null, "", "/" + a.hash);
  walk();
});
addEventListener("popstate", walk);

/* how tall the foot is: it shares the last screen (css: --foot) */
new ResizeObserver(([e]) => document.body.style.setProperty("--foot", `${e.target.offsetHeight}px`)).observe($("footer"));

/* the header is white over a night sky, and takes a ground of its own once the picture has gone by */
const top = $(".top"),
  under = (el) => {
    const r = el.getBoundingClientRect();
    return r.top <= 36 && r.bottom > 36;
  };
function header() {
  const street = under(town.stage);
  top.classList.toggle("lit", street && town.dark);
  top.classList.toggle("solid", !street && !under(door.section));
}

let last = performance.now(),
  slow = 0;
function tick(at) {
  const raw = at - last,
    dt = Math.min(0.034, raw / 1000),
    now = at / 1000;
  last = at;
  if (seen(door.section)) door.tick(dt);
  if (seen(town.stage)) town.tick(dt, now);
  let pose = null;
  for (const c of $$("canvas.mini", main)) if (seen(c)) mini(c, (pose ||= body(dt, now)));
  header();
  /* a computer that cannot keep up gets fewer pixels, not fewer frames */
  slow = raw > 30 && raw < 220 ? slow + 1 : Math.max(0, slow - 1);
  if (slow > 40 && env.quality > 0.5) {
    env.quality *= 0.8;
    slow = 0;
  }
  requestAnimationFrame(tick);
}

if ("scrollRestoration" in history) history.scrollRestoration = "manual";
/* the letters on X0's visor are drawn, so the typeface has to be here first */
const type = document.fonts?.load ? Promise.race([document.fonts.load("650 100px Geist"), new Promise((ok) => setTimeout(ok, 1500))]) : Promise.resolve();
type.finally(() => {
  screen(glass.getContext("2d"));
  (window.requestIdleCallback || setTimeout)(load3D);
  door.start();
  town.start();
  const to = UNDER[location.hash];
  if (to) scrollTo({ top: to.getBoundingClientRect().top + scrollY, behavior: "instant" });
  requestAnimationFrame(tick);
});

/* for the checks, only when asked for: x0bot.com/?check */
if (new URLSearchParams(location.search).has("check"))
  window.__x0 = {
    stops: step.stops,
    go: () => step,
    to(sel, i = 0) {
      const el = $$(sel, main)[i];
      step.stop();
      scrollTo({ top: el.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0), behavior: "instant" });
    },
    snap: () => town.snap(),
    state: () => ({ on: "home", quality: +env.quality.toFixed(2), noGL: env.noGL, soon: env.soon, calm, ...town.state() }),
  };
