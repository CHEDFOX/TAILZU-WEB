/* The menu: say what you need and it takes you there. Beside the list, the street in town where that work happens. */
import { $, $$, RGB, TINT, blend, body, calm, hop, picture, size, tintOf } from "./common.js";
import { to } from "./where.js";
import { JOBS, job, match } from "./pages/jobs.js";
import { DAY, TOWN } from "./pages/places.js";

/** go(id): open that page. where(): the point in town to start the picture from. */
export function menu(go, where) {
  const box = $("#menu"),
    canvas = $("canvas", box),
    find = $(".find", box),
    skin = RGB(TINT.red);
  const link = (p, extra = "") => `<a href="${to(p.id)}"${extra}>${p.name}</a>`,
    groups = [...new Set(JOBS.map((j) => j.group))];
  let opener = null,
    pick = null,
    at = 1.1,
    camera = null,
    near = 0;

  find.innerHTML = `<form role="search"><input type="text" aria-label="What do you need?" placeholder="What do you need?" autocomplete="off" enterkeyhint="go"><button class="visor">Take me there</button></form>
    <ul><li><h3>See it</h3>${link(DAY)}${link(TOWN)}</li>${groups
      .map(
        (g) =>
          `<li><h3>${g}</h3>${JOBS.filter((j) => j.group === g)
            .map((j) => link(j, ` data-id="${j.id}"`))
            .join("")}</li>`,
      )
      .join("")}</ul>`;
  const input = $("input", find),
    credits = $(".credits", box);

  function choose(j) {
    if (pick === j) return;
    pick = j;
    find.classList.toggle("pick", !!j);
    $$("li a", find).forEach((a) => a.classList.toggle("on", !!j && a.dataset.id === j.id));
    hop(1);
  }
  function open(from) {
    opener = from;
    box.hidden = false;
    document.body.classList.add("held");
    $$(".open").forEach((b) => b.setAttribute("aria-expanded", "true"));
    input.value = "";
    find.classList.remove("hit");
    choose(null);
    at = where() || 1.2;
    if (matchMedia("(min-width: 861px)").matches) input.focus();
    else $(".shut").focus({ preventScroll: true });
  }
  function shut() {
    if (box.hidden) return;
    box.hidden = true;
    document.body.classList.remove("held");
    $$(".open").forEach((b) => b.setAttribute("aria-expanded", "false"));
    opener?.focus?.({ preventScroll: true });
  }

  input.addEventListener("input", () => {
    const j = match(input.value);
    choose(j);
    find.classList.toggle("hit", !!j);
  });
  $("form", find).addEventListener("submit", (e) => {
    e.preventDefault();
    if (pick) go(pick.id);
  });
  for (const ev of ["pointerover", "focusin"])
    $("ul", find).addEventListener(ev, (e) => {
      const a = e.target.closest("a");
      if (a) choose(job(a.dataset.id) || null);
    });
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".open");
    if (b) open(b);
  });
  $(".shut").addEventListener("click", shut);
  box.addEventListener("click", (e) => {
    if (e.target.closest("a")) shut();
  });
  $(".more button", box).addEventListener("click", (e) => {
    credits.hidden = !credits.hidden;
    e.target.setAttribute("aria-expanded", String(!credits.hidden));
  });
  addEventListener("keydown", (e) => {
    if (box.hidden) return;
    if (e.key === "Escape") shut();
    if (e.key !== "Tab") return;
    const f = $$("input, button, a", box).filter((x) => x.offsetParent),
      first = f[0],
      last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  return {
    shut,
    get open() {
      return !box.hidden;
    },
    snap() {
      if (pick) {
        at = pick.at;
        near = pick.cam ? 1 : 0;
      }
    },
    tick(dt, now) {
      const goal = pick ? pick.at : 1.2,
        e = calm ? 1 : 1 - Math.exp(-dt * 2.6);
      at += (goal - at) * e;
      if (pick?.cam) camera = pick.cam;
      near += ((pick?.cam && Math.abs(goal - at) < 0.5 ? 1 : 0) - near) * e;
      size(canvas);
      picture(canvas, at, {
        tint: blend(skin, pick ? tintOf(pick.id) : TINT.red, calm ? 1 : 1 - Math.exp(-dt * 5)),
        id: pick?.id || "plan",
        t: now,
        pose: body(dt, now),
        cam: camera || undefined,
        camK: near,
        talk: pick?.talk,
        wide: 1.05,
      });
    },
  };
}
