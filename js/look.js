/* X0 in its pictures is awake: it looks where the pointer goes, looks about when it is left alone, and blinks. Its head is a strip of
   frames (scripts/toys/heads.py) laid over the picture where X0 is; the picture itself stays underneath for when there is no script. */
const W = 960,
  H = 800,
  REST = 4,
  heads = new Map(),
  awake = new Set(),
  rnd = (a, b) => a + Math.random() * (b - a);
let px = 0,
  moved = -1e9,
  frame = 0,
  last = 0;

const load = (src) => {
  const i = new Image();
  i.src = src;
  return i.decode().then(() => i);
};

function head(box) {
  const [x, y, w, h, n] = box.dataset.head.split(" ").map(Number),
    img = box.firstElementChild,
    turns = n > 3,
    shut = turns ? [REST, 9, 10, 10, 9] : [0, 1, 2, 2, 1];
  let strip = null,
    cv = null,
    g = null,
    at = REST,
    to = REST,
    next = 0,
    blink = 0,
    from = 0,
    drawn = "";
  const part = (i, a, how) => {
    g.globalAlpha = a;
    g.globalCompositeOperation = how;
    g.drawImage(strip, i * w, 0, w, h, x, y, w, h);
  };
  const me = {
    get box() {
      return box;
    },
    /** Look this way for a while: 0 is to the left, 8 to the right. */
    glance(i, ms) {
      to = i;
      next = performance.now() + ms;
    },
    async wake() {
      me.on = true;
      strip ??= load(img.src.replace(".webp", "-h.webp"));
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
      blink = performance.now() + rnd(900, 3000);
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
    step(now, dt) {
      if (turns) {
        if (now - moved < 2600) {
          const b = box.getBoundingClientRect(),
            d = (px - b.left - ((x + w / 2) / W) * b.width) / (innerWidth * 0.36);
          if (now > next) to = Math.round(REST + Math.max(-1, Math.min(1, d)) * 4);
        } else if (now > next) {
          /* most of the time it stands as it was made */
          to = to === REST && Math.random() < 0.6 ? Math.round(rnd(1, 7)) : REST;
          next = now + (to === REST ? rnd(2600, 6000) : rnd(900, 1900));
        }
        at += (to - at) * Math.min(1, dt * 6);
        if (Math.abs(to - at) < 0.03) at = to;
      }
      const still = !turns || at === REST;
      if (!from && now > blink && still) from = now;
      let k = 0;
      if (from) {
        k = Math.floor((now - from) / 45);
        if (k > 4) {
          from = k = 0;
          blink = now + (Math.random() < 0.2 ? 160 : rnd(2200, 6000));
        }
      }
      const i = from ? shut[k] : turns ? at : 0,
        name = i.toFixed(2);
      if (name === drawn) return;
      drawn = name;
      const a = Math.floor(i),
        t = i - a;
      g.globalAlpha = 1;
      g.clearRect(x, y, w, h);
      part(a, 1 - t, "source-over");
      if (t) part(a + 1, t, "lighter");
      if (!cv.parentNode) {
        box.append(cv);
        box.classList.add("live");
      }
    },
  };
  return me;
}

function tick(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  for (const h of awake) h.step(now, dt);
  frame = awake.size ? requestAnimationFrame(tick) : 0;
}

/** X0 in this part of the page looks to the side where something has just appeared. */
export const glance = (part, side = 8, ms = 1500) => heads.get(part.querySelector("[data-head]"))?.glance(side, ms);

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const eye = new IntersectionObserver((list) => {
    for (const e of list) heads.get(e.target)[e.isIntersecting ? "wake" : "sleep"]();
  });
  for (const box of document.querySelectorAll("[data-head]")) {
    heads.set(box, head(box));
    eye.observe(box);
  }
  addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse") return;
      px = e.clientX;
      moved = performance.now();
    },
    { passive: true },
  );
}
