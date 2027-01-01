/* The sounds and clips on a page. Nothing makes a sound until somebody presses it, and never two at once. */
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
let now = null;
/** Stop whatever can be heard. */
export const hush = () => now?.stop();

/* a tune: its button, and the part of its picture that has gone by */
for (const b of document.querySelectorAll("[data-play]")) {
  const wave = b.parentNode.querySelector(".wave"),
    me = {
      stop() {
        song?.pause();
        b.setAttribute("aria-pressed", "false");
        if (now === me) now = null;
      },
    };
  let song = null;
  const draw = () => {
    if (now !== me) return;
    wave.style.setProperty("--at", (song.currentTime / (song.duration || 1)).toFixed(4));
    requestAnimationFrame(draw);
  };
  b.addEventListener("click", () => {
    if (now === me) return me.stop();
    hush();
    if (!song) {
      song = new Audio(b.dataset.play);
      song.addEventListener("ended", () => {
        me.stop();
        wave.style.setProperty("--at", 0);
      });
    }
    now = me;
    b.setAttribute("aria-pressed", "true");
    song.play().then(draw, me.stop);
  });
}

/* a clip moves without a sound while it can be seen; pressing it is asking to hear it */
for (const b of document.querySelectorAll("[data-hear]")) {
  const film = b.parentNode.querySelector("video"),
    words = b.firstElementChild,
    was = words.textContent,
    me = {
      stop() {
        film.muted = true;
        b.setAttribute("aria-pressed", "false");
        words.textContent = was;
        if (now === me) now = null;
      },
    };
  b.addEventListener("click", () => {
    if (now === me) return me.stop();
    hush();
    now = me;
    film.muted = false;
    film.currentTime = 0;
    film.play().catch(me.stop);
    b.setAttribute("aria-pressed", "true");
    words.textContent = "Sound off";
  });
  new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) {
      me.stop();
      film.pause();
    } else if (!calm) film.play().catch(() => {});
  }).observe(film);
}
