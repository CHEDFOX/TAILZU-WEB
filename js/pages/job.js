/* The page for one kind of work (the words are in js/pages/jobs.js), and the page about who decides. */
import { $, $$, RGB, P, body, calm, cl, get, hop, picture, seen, size, tintOf } from "../common.js";
import { to } from "../where.js";
import { job } from "./jobs.js";

export const nextUp = (id, name) => `<section class="next" data-stop><a href="${to(id)}"><span>Next</span>${name}</a>${get("next")}</section>`;

const jobPage = (
  j,
) => `<section class="first-look" data-stop><canvas aria-hidden="true"></canvas>${j.id === "films" ? '<i class="finder" aria-hidden="true"></i>' : ""}<div><h1>${j.head}</h1><p>${j.sub}</p></div></section>
  <section class="work" data-stop><p class="me on">${j.ask}</p><div class="desk"><canvas class="mini" data-hue="${j.id}" aria-hidden="true"></canvas><div class="sheet">${j.work}</div><p class="done" role="status"></p></div></section>
  <ul class="facts dark" data-stop>${j.facts.map((f) => `<li>${f}</li>`).join("")}</ul>${nextUp(j.next, job(j.next).name)}`;

const askCard = `<div class="wait"><canvas class="mini" aria-hidden="true"></canvas><div class="ask"><p>Delete “Dinner with my ex” from your calendar?</p><small role="status">It repeats every week. This removes all of them.</small><div class="row"><button type="button" class="pri" data-keep>Keep it</button><button type="button" data-delete>Delete</button></div></div></div>`;
const sayPage = `<section class="lastword" data-stop><div>${askCard}</div><h1>You have the last word.</h1></section>
  <section class="rules" data-stop><div><h2>Does it</h2><p>Reads, searches, drafts and plans. You can look before anything leaves.</p></div><div><h2>Asks first</h2><p>Sending a message, changing a connected app, merging code. You can set some of these to run by themselves.</p></div><div><h2>Always asks</h2><p>Any payment. Any deletion. No setting skips it.</p></div></section>${nextUp("plan", "Planning")}`;

/** root: where the page goes. show(job or {id:"say"}) puts one up, tick draws its picture of the town. */
export function jobs(root) {
  let page = null,
    born = 0,
    canvas = null,
    dark = false;

  /* the card about deleting something: keep it or let it go, and it comes back for the next person */
  root.addEventListener("click", (e) => {
    const b = e.target.closest("[data-keep],[data-delete]");
    if (!b) return;
    const box = b.closest(".wait"),
      keep = b.hasAttribute("data-keep"),
      note = $("small", box),
      was = note.textContent;
    P.g = { t: 0, no: keep };
    hop(1.3);
    box.classList.add(keep ? "kept" : "gone");
    $$("button", box).forEach((x) => (x.disabled = true));
    note.textContent = keep ? "Kept. Nothing changed." : "Deleted, because you said so.";
    setTimeout(() => {
      box.classList.remove("kept", "gone");
      $$("button", box).forEach((x) => (x.disabled = false));
      note.textContent = was;
    }, 3000);
  });

  /* the buttons on the work itself */
  root.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-do],button[data-pick]");
    if (!b) return;
    const desk = b.closest(".desk"),
      done = (t) => {
        $$("button", desk).forEach((x) => (x.disabled = true));
        $(".done", desk).textContent = t;
        hop(1.5);
        P.g = { t: 0 };
      };
    if (b.dataset.do === "short") {
      $(".mail p", desk).textContent = "Lovely rooster. Could he start at 7? We’ll bring cake.";
      b.disabled = true;
      hop();
    }
    if (b.dataset.do === "send") {
      done("Sent, because you said so.");
      $(".row", desk).remove();
      desk.classList.add("off");
    }
    if (b.dataset.do === "see") {
      const d = $(".diff", desk);
      d.hidden = !d.hidden;
      $(".bill", desk).hidden = !d.hidden;
      b.textContent = d.hidden ? "See the change" : "See the total";
      hop(0.6);
    }
    if (b.dataset.do === "merge") {
      done("Merged. The next cake adds up.");
      $(".row", desk).remove();
    }
    if (b.dataset.pick) {
      done(`“${b.dataset.pick}” Perfetto. The goat forgives you.`);
      b.classList.add("pri");
    }
  });

  return {
    show(j) {
      page = j;
      dark = false;
      born = performance.now();
      root.innerHTML = j ? (j.id === "say" ? sayPage : jobPage(j)) : "";
      canvas = $(".first-look canvas", root);
    },
    tick(dt, now) {
      if (!seen(canvas)) return;
      size(canvas);
      const t = (performance.now() - born) / 1000,
        [a, b] = page.s,
        len = b > a ? 9 : 6,
        u = calm ? 0.5 : (t % (len + 2)) / len,
        look = $(".first-look", root);
      const r = picture(canvas, calm ? page.at : a + (b - a) * cl(u), {
        tint: tintOf(page.id),
        id: page.id,
        t: now,
        pose: body(dt, now),
        cam: page.cam,
        talk: page.talk,
        wide: innerWidth > innerHeight ? 1.36 : 1.1,
        lift: 0.1,
      });
      const v = Math.round(cl(r.bg) * 255);
      dark = r.dark;
      look.style.setProperty("--on", dark ? "#fff" : "#0b0b0c");
      look.style.setProperty("--sky", `${v},${v},${v}`);
    },
    /* the top of the page, and whether it is dark just now: the menu's colour follows it */
    get top() {
      return $(".first-look", root);
    },
    get dark() {
      return dark;
    },
    get live() {
      return !!canvas && seen(canvas);
    },
    get at() {
      return page?.at;
    },
  };
}
