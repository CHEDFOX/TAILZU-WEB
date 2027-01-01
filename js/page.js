/* The products and the day are plain pages (scripts/pages.mjs): this only wakes what can be pressed on them. */
import "./foot.js";
import "./play.js";
import "./day.js";

/* how it goes, told in order: it starts when somebody can see it (css/page.css moves it) */
const flow = document.querySelector(".flow");
if (flow) {
  const eye = new IntersectionObserver(
    ([e]) => {
      flow.classList.toggle("wait", !e.isIntersecting);
      if (e.isIntersecting) eye.disconnect();
    },
    { threshold: 0.25 },
  );
  eye.observe(flow);
}
