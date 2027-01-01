/* The products: a list of them, and a page for each (js/goods/). All of them play on the same screen as a day with X0 (flow.js), and a product's page ends with the plain answers.
   A page is made the first time somebody opens it, and kept. */
import { $, get } from "../common.js";
import { GOODS, SHELF } from "../goods/index.js";
import { to } from "../where.js";
import { flow } from "./flow.js";
const ARROW = `<svg viewBox="0 0 20 20" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 10h13M11 4.5l5.5 5.5-5.5 5.5"/></svg>`;
/* the list: the screen shows what each one does as you go through the names */
const names = `<h1>${SHELF.head}</h1><ol class="names">${GOODS.map((g) => `<li data-pick><a href="${to(g.id)}">${g.name}${ARROW}<small>${g.line}</small></a></li>`).join("")}</ol>`;
const know = (g, next) =>
  `<section class="know" data-stop><div class="next"><h2>Good to know</h2>${get(g.id)}<a href="${to(next.id)}"><small>Next</small><b>${next.name}${ARROW}</b></a></div><dl>${g.know.map(([q, a]) => `<div><dt>${q}</dt><dd>${a}</dd></div>`).join("")}</dl></section>`;

export const isGood = (id) => id === SHELF.id || GOODS.some((g) => g.id === id);
export function goods(root, onHop, still) {
  const made = {};
  let now = null;
  function make(id) {
    const el = document.createElement("div"),
      n = GOODS.findIndex((g) => g.id === id),
      g = GOODS[n];
    el.className = "good";
    el.innerHTML = `<div class="flow"></div>${g ? know(g, GOODS[(n + 1) % GOODS.length]) : ""}`;
    root.append(el);
    const page = flow($(".flow", el), g ? g.scenes : GOODS.map((q) => q.scenes[0]), onHop, still, g ? "" : names);
    return { el, page, end: $(".know", el) };
  }
  return {
    start(id) {
      now = made[id] ||= make(id);
      for (const q of Object.values(made)) q.el.hidden = q !== now;
      now.page.start();
    },
    stop: () => now?.page.stop(),
    tick: (dt) => now.page.tick(dt),
    get flow() {
      return now?.page;
    },
    get end() {
      return now?.end;
    },
  };
}
