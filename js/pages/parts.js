/* The small pieces every scene is written with: js/pages/scenes.js (the day) and js/goods/ (a page for each product). */
import { MEDIA } from "../where.js";
export const TICK = `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;
/* the chat: what you say, and what X0 answers with what it shows; bare: nothing under it */
export const me = (t) => ({ me: t }),
  x0 = (say, html = "", bare = 0) => ({ say, html, bare });
/* the app's own "steps": a bead for now, open beads for what is next, a dotted thread between */
export const steps = (l) => `<ol class="beads">${l.map(([t, n], i) => `<li${i ? "" : ' class="now"'}><b>${t}</b><small>${n}</small></li>`).join("")}</ol>`,
  win = (cls, name, body, more = "") => `<div class="win ${cls}"${more}><header aria-hidden="true"><i></i><i></i><i></i><span>${name}</span></header>${body}</div>`,
  /* each word by itself, so they can arrive one after another */
  words = (t) =>
    t
      .split(" ")
      .map((w) => `<i>${w}</i>`)
      .join(" "),
  /* words that are typed once their part is there: pace is seconds a word, late is how long they wait first */
  typed = (t, pace = 0.07, late = 0) => `<span class="spell" data-pace="${pace}" data-late="${late}">${words(t)}</span>`,
  cells = (n) => "<i></i>".repeat(n),
  tune = (id) => `<div class="tune" data-tune="${id}"></div>`,
  pic = (src, cls = "") => `<img class="${cls}" src="${MEDIA}${src}.webp" alt="" draggable="false">`,
  /* buttons: [words, what it does (a class the scene gets), what it says after]; the first is the one to press */
  keys = (...l) =>
    `<div class="keys">${l.map(([t, go, then], i) => `<button type="button"${i ? "" : ' class="pri"'} data-go="${go}"${then ? ` data-then="${then}"` : ""}>${t}</button>`).join("")}</div>`;
