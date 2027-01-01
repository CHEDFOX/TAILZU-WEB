/* The site: home (the block, the town under it, and the contact form last), the day, and the products with a page for each.
   This file decides which is showing, carries the block you press into the page behind it, and keeps the one clock everything moves on. */
import { screen } from "./x0/screen.js";
import { $, $$, body, calm, env, glass, hop, load3D, mini, seen } from "./common.js";
import { here, onTravel, to, visit } from "./where.js";
import { stepper } from "./step.js";
import { opening } from "./pages/home.js";
import { flow } from "./pages/flow.js";
import { goods, isGood } from "./pages/goods.js";
import { DAY as MOMENTS } from "./pages/scenes.js";
import { aroundTown } from "./pages/town.js";
import { contact } from "./pages/contact.js";
import { CONTACT, DAY, HOME, PLACES, TOWN } from "./pages/places.js";
import "./pixel.js";

const main = Object.fromEntries(["home", "day", "goods"].map((id) => [id, $("#at-" + id)]));

let on = "home",
  id = "home",
  up = false,
  grow = null,
  later = 0;
const door = opening($("#open")),
  day = flow($("#flow"), MOMENTS, hop, () => step.still),
  shelf = goods(main.goods, hop, () => step.still),
  town = aroundTown($("#around"), () => step),
  inTown = () => on === "home" && seen(town.stage);
/* the screens of the home page under the block, by address */
const UNDER = { [TOWN.id]: town.stage.parentNode, [CONTACT.id]: contact($("#write")) };
/* what each page does when it opens, when it is left, and on every frame */
const VIEW = {
  home: {
    start() {
      door.start();
      town.start();
    },
    stop: door.stop,
    tick(dt, now) {
      if (seen(door.section)) door.tick(dt);
      if (seen(town.stage)) town.tick(dt, now);
    },
  },
  day,
  goods: shelf,
};
/* the page that plays scenes, if it is one of those that is showing */
const playing = () => (on === "day" ? day : on === "goods" ? shelf.flow : null);
const known = (id) => id === HOME.id || id === DAY.id || isGood(id) || id in UNDER;
const travel = (id) => {
  if (id !== here()) visit(id);
  route();
};
const step = stepper(
  /* in town a wheel that keeps turning walks, it does not run */
  () => inTown() && Math.abs(town.stage.getBoundingClientRect().top) < innerHeight * 0.5,
);

/* the block opens where it stands, and grows until it is the whole window */
$("#open").addEventListener(
  "click",
  (e) => {
    const a = e.target.closest("[data-place]");
    if (a && !e.metaKey && !e.ctrlKey) grow = { id: a.dataset.place, r: a.getBoundingClientRect() };
  },
  true,
);

function route() {
  const was = on,
    asked = here(),
    from = grow?.id === asked && !calm ? grow.r : null;
  grow = null;
  id = known(asked) ? asked : "home";
  on = isGood(id) ? "goods" : id === DAY.id ? id : "home";
  step.stop();
  /* from one screen of the home page to the other: walk there */
  if (up && on === "home" && was === "home") return step.to(UNDER[id] || door.section, 620);
  up = true;
  VIEW[was]?.stop?.();
  clearTimeout(later);
  main.home.classList.remove("beneath");
  for (const k in main) main[k].hidden = k !== on;
  document.body.dataset.view = on;
  document.title = (PLACES.find((p) => p.id === id) || HOME).title;
  /* a product's page belongs to the list of them */
  const now = to(on === "goods" ? "products" : id);
  $$(".top nav a").forEach((a) => (a.getAttribute("href") === now ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
  VIEW[on]?.start(id);
  scrollTo({ top: UNDER[id] ? UNDER[id].getBoundingClientRect().top + scrollY : 0, behavior: "instant" });
  if (!from || was !== "home") return;
  const el = main[on],
    h = el.offsetHeight,
    W = innerWidth,
    H = innerHeight;
  main.home.hidden = false;
  main.home.classList.add("beneath");
  el.animate([{ clipPath: `inset(${from.top}px ${W - from.right}px ${h - from.bottom}px ${from.left}px round 26px)` }, { clipPath: `inset(0px 0px ${h - H}px 0px round 0px)` }], {
    duration: 620,
    easing: "cubic-bezier(.5,0,.12,1)",
  });
  later = setTimeout(() => {
    main.home.hidden = true;
    main.home.classList.remove("beneath");
  }, 620);
}

/* how tall the foot is: it shares the last screen of both pages (css: --foot) */
new ResizeObserver(([e]) => document.body.style.setProperty("--foot", `${e.target.offsetHeight}px`)).observe($("footer"));

/* the header is white on black over anything dark, and takes a ground of its own once the picture has gone by */
const top = $(".top"),
  under = (el) => {
    const r = el.getBoundingClientRect();
    return r.top <= 36 && r.bottom > 36;
  };
function header() {
  const street = inTown() && under(town.stage),
    over = street || (on === "home" && under(door.section));
  const p = playing(),
    end = on === "goods" && shelf.end;
  top.classList.toggle("lit", (street && town.dark) || !!(end && under(end)) || (!!p?.dark() && under(p.root)));
  top.classList.toggle("solid", !over);
}

/* pictures and links stay where they are (css: nothing can be selected either) */
addEventListener("dragstart", (e) => e.target.closest?.("input, textarea") || e.preventDefault());

$("footer button").addEventListener("click", (e) => {
  const box = $("#credits");
  box.hidden = !box.hidden;
  e.target.setAttribute("aria-expanded", String(!box.hidden));
});

let last = performance.now(),
  slow = 0;
function tick(at) {
  const raw = at - last,
    dt = Math.min(0.034, raw / 1000),
    now = at / 1000;
  last = at;
  const p = playing();
  if (!p || seen(p.root)) VIEW[on].tick(dt, now);
  let pose = null;
  for (const c of $$("canvas.mini", main[on])) if (seen(c)) mini(c, (pose ||= body(dt, now)), calm ? 1 : 1 - Math.exp(-dt * 9));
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
onTravel(known, route);
/* the letters on X0's visor and on the blocks are drawn, so the typeface has to be here first */
const type = document.fonts?.load ? Promise.race([document.fonts.load("650 100px Geist"), new Promise((ok) => setTimeout(ok, 1500))]) : Promise.resolve();
type.finally(() => {
  screen(glass.getContext("2d"));
  if (here() === "home") (window.requestIdleCallback || setTimeout)(load3D);
  else load3D();
  route();
  requestAnimationFrame(tick);
});

/* for the checks, only when asked for: x0bot.com/?check */
if (new URLSearchParams(location.search).has("check"))
  window.__x0 = {
    travel,
    stops: step.stops,
    go: () => step,
    flow: () => playing()?.now(),
    to(sel, i = 0) {
      const el = $$(sel, main[on])[i];
      step.stop();
      scrollTo({ top: el.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0), behavior: "instant" });
    },
    snap() {
      if (on === "home") town.snap();
    },
    state: () => ({
      on,
      page: id,
      quality: +env.quality.toFixed(2),
      noGL: env.noGL,
      soon: env.soon,
      step: (playing() || day).step(),
      kind: (playing() || day).kind(),
      clip: day.clip(),
      ...town.state(),
    }),
  };
