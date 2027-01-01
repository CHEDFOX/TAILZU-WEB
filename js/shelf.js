/* Everything X0 does, by category: point at a name and the stage beside it shows that thing happening; press it and its page opens.
   Left alone, a category that can be seen goes on to its next thing by itself, until somebody chooses one. */
import { hush } from "./play.js";
import { calm, play } from "./stage.js";

const nav = document.querySelector(".jump"),
  cats = [...document.querySelectorAll(".cat")];

for (const cat of cats) {
  const names = [...cat.querySelectorAll(".pick a")],
    scenes = [...cat.querySelectorAll(".scene")];
  let at = 0,
    begun = false,
    by = "",
    wish = 0;
  const show = (i) => {
    if (i === at && begun) return;
    hush();
    begun = true;
    at = i;
    names.forEach((a, k) => a.classList.toggle("on", k === i));
    scenes.forEach((s, k) => s.classList.toggle("on", k === i));
    play(scenes[i], true);
  };
  const choose = (i) => {
    cat.classList.add("held");
    show(i);
  };
  names.forEach((a, i) => {
    /* only a pointer that moves means it: a name that scrolls by under one that rests does not */
    a.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse" || wish || i === at || !(e.movementX || e.movementY)) return;
      wish = setTimeout(() => {
        wish = 0;
        choose(i);
      }, 110);
    });
    a.addEventListener("pointerleave", () => (wish = clearTimeout(wish)));
    a.addEventListener("focus", () => a.matches(":focus-visible") && choose(i));
    /* with a finger, the first press shows it and the second opens it; a mouse has shown it already */
    a.addEventListener("pointerdown", (e) => (by = e.pointerType));
    a.addEventListener("click", (e) => {
      if (i === at || by === "mouse" || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      choose(i);
    });
    /* the line under the chosen name has run out: css/page.css */
    a.addEventListener("animationend", (e) => e.animationName === "reach" && show((i + 1) % names.length));
  });
  if (!calm) {
    scenes[0].classList.add("run", "wait");
    scenes[0].querySelector(".gets .in").classList.add("wait");
  }
  /* it starts as soon as its words can be read, and goes on by itself only while most of it is there */
  new IntersectionObserver(
    (list) => {
      const much = list.at(-1).intersectionRatio;
      cat.classList.toggle("live", much > 0.55 && !calm);
      if (much > 0.3 && !begun) show(0);
    },
    { threshold: [0.31, 0.56] },
  ).observe(cat.querySelector(".scenes"));
}

/* the categories at the top: the one being looked at is the one that is lit */
if (nav) {
  const links = [...nav.children],
    lit = document.createElement("i");
  nav.prepend(lit);
  let now = null;
  const mark = (a) => {
    if (a === now) return;
    now?.removeAttribute("aria-current");
    now = a;
    a.setAttribute("aria-current", "true");
    lit.style.width = `${a.offsetWidth}px`;
    lit.style.height = `${a.offsetHeight}px`;
    lit.style.transform = `translate(${a.offsetLeft}px, ${a.offsetTop}px)`;
    if (nav.scrollWidth > nav.clientWidth) nav.scrollTo({ left: a.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2, behavior: calm ? "auto" : "smooth" });
  };
  const look = () => {
    const line = innerHeight * 0.45;
    let k = 0;
    cats.forEach((c, i) => c.getBoundingClientRect().top < line && (k = i));
    mark(links[k]);
  };
  addEventListener("scroll", look, { passive: true });
  addEventListener("resize", () => {
    now = null;
    look();
  });
  document.fonts.ready.then(look);
}
