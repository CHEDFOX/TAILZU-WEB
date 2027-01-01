/* What is the same on every page: the credits in the foot, and pictures and links that stay where they are (css: nothing can be selected either). */
import "./pixel.js";

const more = document.querySelector("footer button"),
  box = document.querySelector("#credits");
more.addEventListener("click", () => {
  box.hidden = !box.hidden;
  more.setAttribute("aria-expanded", String(!box.hidden));
});
addEventListener("dragstart", (e) => e.target.closest?.("input, textarea") || e.preventDefault());
