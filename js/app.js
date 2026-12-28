/* The site. One page for each address: home (the block, and the town under it), the day, your say and one for every kind of work.
   This file decides which is showing, carries the block you press into the page behind it, and keeps the one clock everything moves on. */
import { screen } from "./x0/screen.js";
import { $, $$, P, body, calm, env, get, glass, hop, load3D, mini, seen } from "./common.js";
import { here, onTravel, to, visit } from "./where.js";
import { stepper } from "./step.js";
import { menu as makeMenu } from "./menu.js";
import { opening } from "./pages/home.js";
import { dayFlow } from "./pages/day.js";
import { aroundTown } from "./pages/town.js";
import { jobs, nextUp } from "./pages/job.js";
import { job } from "./pages/jobs.js";
import { DAY, SAY } from "./pages/places.js";

const main = Object.fromEntries(["home", "day", "page"].map((id) => [id, $("#at-" + id)]));
$("#day-next").innerHTML = nextUp("say", "Your say");

let on = "home",
  id = "home",
  up = false,
  grow = null,
  later = 0;
const door = opening($("#open")),
  day = dayFlow($("#flow"), hop, () => step.still),
  town = aroundTown($("#around"), $("#closed"), () => step, get("town")),
  work = jobs(main.page),
  inTown = () => on === "home" && seen(town.stage);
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
};
const known = (id) => id in VIEW || id === "town" || id === "say" || !!job(id);
const travel = (id) => {
  if (id !== here()) visit(id);
  route();
};
const menu = makeMenu(travel, () => work.at);
const step = stepper(
  () => menu.open,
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

/* the home page's title is written by the backend, into its head */
const HOME = here() === "home" ? document.title : "X0 Bot",
  titleOf = (id) => (job(id) ? `${job(id).name} with X0 Bot` : ([DAY, SAY].find((p) => p.id === id)?.title ?? HOME));

function route() {
  const was = on,
    asked = here(),
    from = grow?.id === asked && !calm ? grow.r : null;
  grow = null;
  menu.shut();
  id = known(asked) ? asked : "home";
  on = VIEW[id] ? id : id === "town" ? "home" : "page";
  step.stop();
  /* from one screen of the home page to the other: walk there */
  if (up && on === "home" && was === "home") return step.to(id === "town" ? town.stage.parentNode : door.section, 620);
  up = true;
  VIEW[was]?.stop?.();
  clearTimeout(later);
  main.home.classList.remove("beneath");
  for (const k in main) main[k].hidden = k !== on;
  document.body.dataset.view = on;
  work.show(on === "page" ? (id === "say" ? { id } : job(id)) : null);
  document.title = titleOf(id);
  const now = to(id);
  $$(".top nav a, .menu a").forEach((a) => (a.getAttribute("href") === now ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
  VIEW[on]?.start();
  scrollTo({ top: id === "town" ? innerHeight : 0, behavior: "instant" });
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

/* the header is white on black over anything dark, and takes a ground of its own once the picture has gone by */
const top = $(".top"),
  under = (el) => {
    const r = el.getBoundingClientRect();
    return r.top <= 36 && r.bottom > 36;
  };
function header() {
  const street = inTown() && under(town.stage),
    over = street || (on === "home" ? under(door.section) : on === "page" && !!work.top && under(work.top));
  top.classList.toggle("lit", (over && (street ? town.dark : on === "page" && work.dark)) || $$(".dark", main[on]).some(under));
  top.classList.toggle("solid", !over);
}

let last = performance.now(),
  slow = 0;
function tick(at) {
  const raw = at - last,
    dt = Math.min(0.034, raw / 1000),
    now = at / 1000;
  last = at;
  if (menu.open) menu.tick(dt, now);
  else {
    if (on === "page") work.tick(dt, now);
    else if (on === "home" || seen($("#flow"))) VIEW[on].tick(dt, now);
    let pose = null;
    for (const c of $$("canvas.mini", main[on])) if (seen(c)) mini(c, (pose ||= work.live ? { yaw: P.yaw, pitch: P.pitch } : body(dt, now)), calm ? 1 : 1 - Math.exp(-dt * 9));
  }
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
  screen(glass.getContext("2d"), "x0");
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
    flow: day.now,
    to(sel, i = 0) {
      const el = $$(sel, main[on])[i];
      step.stop();
      scrollTo({ top: el.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0), behavior: "instant" });
    },
    snap() {
      if (on === "home") town.snap();
      menu.snap();
    },
    state: () => ({ on, page: id, quality: +env.quality.toFixed(2), noGL: env.noGL, soon: env.soon, step: day.step(), kind: day.kind(), clip: day.clip(), ...town.state() }),
  };
