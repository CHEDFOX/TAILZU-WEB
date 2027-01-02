/* How a thing goes, told in order when somebody can see it: the words arrive, the steps are ticked off, and what you get builds itself
   piece by piece. css/page.css has the movements; this only says when. Without a script, or with less motion asked for, all of it is there at once. */
import { stir } from "./toy.js";

export const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
/* everything that arrives as a piece of its own, in the order it is read */
const PIECES = ".you, .x0, .card, .card > p, .card > small, .rows > li, .files > li, tr, pre > span, .tags > span, .note, .hum, .wave, .fan > .art, .art, .ph, .model, .window > i";
const after = (s, f) => {
  const t = setTimeout(f, s * 1000);
  return () => clearTimeout(t);
};
const again = (el) => {
  el.classList.remove("run");
  void el.offsetWidth;
  el.classList.add("run");
};

/* seen: f is called the first time this much of it can be seen */
export const seen = (el, much, f) => {
  const eye = new IntersectionObserver(
    (list) => {
      if (!list.some((e) => e.isIntersecting)) return;
      eye.disconnect();
      f();
    },
    { threshold: much },
  );
  eye.observe(el);
  return () => eye.disconnect();
};

/* ---- drawings with a small movement: they move while they can be seen ---- */
const reel = new IntersectionObserver(
  (list) => {
    for (const { target: v, isIntersecting } of list) isIntersecting ? v.play().catch(() => {}) : v.pause();
  },
  { threshold: 0.2 },
);
/* from just after the start, when the parts have left and are about to come */
const roll = (box) => box.querySelectorAll("video[data-loop]").forEach((v) => (v.currentTime = 0.3));

/** Number the pieces of a result, so each comes a moment after the one before it. */
function order(box) {
  const all = box.querySelectorAll(PIECES);
  all.forEach((el, i) => el.style.setProperty("--i", i));
  box.style.setProperty("--gap", `${Math.min(0.14, 1.9 / all.length).toFixed(3)}s`);
}
function build(box) {
  again(box);
  box.classList.remove("wait");
  roll(box);
}

/* every word by itself; gives back how many there are */
function words(el) {
  if (el.dataset.n) return +el.dataset.n;
  const texts = [],
    walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) texts.push(walk.currentNode);
  let n = 0;
  for (const t of texts) {
    const all = document.createDocumentFragment();
    for (const s of t.data.split(/(\s+)/)) {
      if (!s.trim()) {
        all.append(s);
        continue;
      }
      const word = document.createElement("span");
      word.className = "word";
      word.textContent = s;
      word.style.setProperty("--i", n++);
      all.append(word);
    }
    t.replaceWith(all);
  }
  return (el.dataset.n = n);
}

/* a number goes from nothing to what it says, in the room it will need at the end */
function count(el, wait) {
  const to = +el.textContent.replace(/,/g, ""),
    t0 = performance.now() + wait * 1000;
  el.style.minWidth = `${el.offsetWidth}px`;
  const step = (now) => {
    const u = Math.max(0, Math.min(1, (now - t0) / 900));
    el.textContent = Math.round(to * (1 - (1 - u) ** 3)).toLocaleString("en-US");
    if (u < 1) requestAnimationFrame(step);
  };
  el.textContent = "0";
  requestAnimationFrame(step);
}

const running = new WeakMap();
/** Play a stage from the start. quick: the result does not wait for the last step. */
export function play(stage, quick) {
  if (calm) return;
  const gets = stage.querySelector(".gets .in"),
    spoken = 0.5 + words(stage.querySelector(".said")) * 0.075,
    steps = stage.querySelectorAll(".does > li").length,
    each = quick ? 0.7 : 0.85;
  running.get(stage)?.forEach((stop) => stop());
  stage.style.setProperty("--said", `${spoken.toFixed(2)}s`);
  stage.style.setProperty("--each", `${each}s`);
  stage.classList.remove("wait");
  gets.classList.add("wait");
  again(stage);
  order(gets);
  const ready = spoken + (quick ? 0.4 : steps * each);
  const stops = [
    after(ready, () =>
      stops.push(
        seen(gets, 0.15, () => {
          build(gets);
        }),
      ),
    ),
    /* the thing beside your words moves once they are said, and again by itself */
    after(spoken, () => stir(stage)),
    after(ready + 2, () => stage.classList.add("done")),
  ];
  running.set(stage, stops);
}

if (!calm) {
  for (const v of document.querySelectorAll("video[data-loop]")) reel.observe(v);
  const stage = document.querySelector(".stage");
  if (stage) {
    const button = stage.querySelector(".again");
    button.hidden = false;
    button.addEventListener("click", () => {
      stage.classList.remove("done");
      play(stage);
    });
    stage.classList.add("run", "wait");
    stage.querySelector(".gets .in").classList.add("wait");
    words(stage.querySelector(".said"));
    seen(stage, 0.3, () => play(stage));
  }
  /* the three things about it come one after the other, and a number among them counts up to what it says */
  const short = document.querySelector(".short");
  if (short) {
    short.classList.add("run", "wait");
    seen(short, 0.4, () => {
      short.classList.remove("wait");
      short.querySelectorAll("i").forEach((el, k) => count(el, 0.25 + k * 0.14));
    });
  }
  /* the examples under it, each as soon as some of it shows: an empty box would look broken */
  for (const box of document.querySelectorAll(".made .in")) {
    order(box);
    box.classList.add("run", "wait");
    seen(box, 0.06, () => build(box));
  }
}
