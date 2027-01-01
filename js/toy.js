/* The things in the pictures move a little, each in its own way: a letter comes out of its envelope, a button goes down, a record turns.
   The frames of the movement are in a strip (scripts/toys/moves.py) and laid over the picture where something changes; the picture itself
   stays underneath for when there is no script. */
const W = 960,
  H = 800,
  GO = 0.75,
  STAY = 0.45,
  BACK = 0.9,
  toys = new Map(),
  awake = new Set(),
  rnd = (a, b) => a + Math.random() * (b - a),
  /* leaves quickly, arrives softly, and goes a little too far on the way */
  out = (t) => 1 + 2.1 * (t - 1) ** 3 + 1.1 * (t - 1) ** 2,
  soft = (t) => t * t * (3 - 2 * t);
let frame = 0,
  last = 0;

const load = (src) => {
  const i = new Image();
  i.src = src;
  return i.decode().then(() => i);
};

function toy(box) {
  const [x, y, w, h, n, how, turn] = box.dataset.move.split(" ").map((v) => (isNaN(v) ? v : +v)),
    img = box.firstElementChild;
  let strip = null,
    cv = null,
    g = null,
    t = -1,
    wait = 0,
    drawn = "";
  const part = (i, a, mix) => {
    g.globalAlpha = a;
    g.globalCompositeOperation = mix;
    g.drawImage(strip, i * w, 0, w, h, x, y, w, h);
  };
  const me = {
    /** Move now, if it is not moving already. */
    stir() {
      if (t < 0) wait = 0;
    },
    async wake() {
      me.on = true;
      strip ??= load(img.src.replace(".webp", "-m.webp"));
      try {
        const [s] = await Promise.all([strip, img.decode()]);
        strip = s;
      } catch {
        return;
      }
      if (!me.on || cv) return;
      cv = document.createElement("canvas");
      cv.width = W;
      cv.height = H;
      g = cv.getContext("2d");
      g.drawImage(img, 0, 0, W, H);
      drawn = "";
      t = -1;
      wait = rnd(1.2, 2.2);
      awake.add(me);
      frame ||= requestAnimationFrame(tick);
    },
    sleep() {
      me.on = false;
      awake.delete(me);
      cv?.remove();
      box.classList.remove("live");
      if (cv) cv.width = 0;
      cv = null;
    },
    step(dt) {
      let i;
      if (how === "swing") {
        if (t < 0) {
          if ((wait -= dt) <= 0) t = 0;
        } else if ((t += dt) > GO + STAY + BACK) {
          t = -1;
          wait = rnd(2.4, 4.2);
        }
        const u = t < 0 ? 0 : t < GO ? out(t / GO) : t < GO + STAY ? 1 : 1 - soft((t - GO - STAY) / BACK);
        i = Math.max(0, Math.min(1, u)) * (n - 1);
      } else {
        t = (Math.max(0, t) + dt / turn) % 1;
        i = t * n;
        /* a hand that ticks stands still in between */
        if (how === "tick") i = Math.floor(i);
      }
      const name = i.toFixed(2);
      if (name === drawn) return;
      drawn = name;
      const a = Math.floor(i),
        k = i - a;
      g.globalAlpha = 1;
      g.clearRect(x, y, w, h);
      part(a % n, 1 - k, "source-over");
      if (k > 0.004) part((a + 1) % n, k, "lighter");
      if (!cv.parentNode) {
        box.append(cv);
        box.classList.add("live");
      }
    },
  };
  return me;
}

function tick(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  for (const t of awake) t.step(dt);
  frame = awake.size ? requestAnimationFrame(tick) : 0;
}

/** What stands in this part of the page moves now. */
export const stir = (part) => toys.get(part.querySelector("[data-move]"))?.stir();

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const eye = new IntersectionObserver((list) => {
    for (const e of list) toys.get(e.target)[e.isIntersecting ? "wake" : "sleep"]();
  });
  for (const box of document.querySelectorAll("[data-move]")) {
    const t = toy(box);
    toys.set(box, t);
    eye.observe(box);
    box.addEventListener("pointerenter", t.stir);
  }
}
