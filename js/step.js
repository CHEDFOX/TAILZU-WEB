/* One flick, one thing. A wheel, a trackpad, a key or a finger moves straight to the next stop. */
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches,
  root = document.documentElement;
export function stepper(slow = () => false) {
  let to = null,
    busy = 0,
    free = 0,
    log = [],
    lastT = -1e9,
    lastDir = 0,
    raf = 0;
  /* every stop on the page now: the top of each thing, and a few on the way down one that is taller than the window */
  const stops = () => {
    const H = innerHeight,
      max = Math.max(0, root.scrollHeight - H),
      out = [0];
    for (const el of document.querySelectorAll("[data-stop]")) {
      const r = el.getBoundingClientRect();
      if (!r.height) continue;
      const m = parseFloat(getComputedStyle(el).scrollMarginTop) || 0,
        y = r.top + scrollY - m,
        over = r.height + m - H;
      out.push(y);
      if (over > 40)
        for (let k = H * 0.8; ; k += H * 0.8) {
          out.push(y + Math.min(k, over));
          if (k >= over) break;
        }
    }
    out.push(max);
    return out
      .map((y) => Math.round(Math.min(max, y)))
      .sort((a, b) => a - b)
      .filter((y, i, a) => !i || y - a[i - 1] > 24 || (y === max && a[i - 1] !== max));
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    to = null;
  };
  function go(y, ms = 380) {
    stop();
    const from = scrollY;
    if (Math.abs(y - from) < 1.5) return;
    to = y;
    if (calm) {
      scrollTo({ top: y, behavior: "instant" });
      return stop();
    }
    const t0 = performance.now();
    const f = (now) => {
      const u = Math.min(1, Math.max(0, (now - t0) / ms));
      scrollTo({ top: from + (y - from) * (1 - Math.pow(1 - u, 3.4)), behavior: "instant" });
      if (u < 1) raf = requestAnimationFrame(f);
      else stop();
    };
    raf = requestAnimationFrame(f);
  }
  const next = (dir) => {
      const y = to ?? scrollY,
        s = stops(),
        t = dir > 0 ? s.find((v) => v > y + 12) : s.filter((v) => v < y - 12).pop();
      if (t !== undefined) go(t);
    },
    near = () => stops().reduce((a, b) => (Math.abs(b - scrollY) < Math.abs(a - scrollY) ? b : a));
  const avg = (a) => a.reduce((x, y) => x + y, 0) / a.length;
  addEventListener(
    "wheel",
    (e) => {
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      /* a long message scrolls in its own box */
      if (e.target.matches?.("textarea") && e.target.scrollHeight > e.target.clientHeight + 1) return;
      e.preventDefault();
      const d = Math.abs(e.deltaY) * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 800 : 1),
        dir = Math.sign(e.deltaY),
        t = performance.now(),
        fresh = t - lastT > 150 || dir !== lastDir,
        low = log.length ? Math.min(...log.slice(-8)) : 0;
      if (fresh) log = [];
      lastT = t;
      lastDir = dir;
      log.push(d);
      if (log.length > 60) log.shift();
      if (!dir || d < 3) return;
      /* one push is one step: the long tail a trackpad sends after a flick is not another push, a wheel that keeps turning is */
      const push = !fresh && d > 30 && d > low * 2.2,
        tail = !fresh && !push && log.length > 6 && avg(log.slice(-6)) < avg(log.slice(-30)) * 0.97;
      if (t < (fresh ? free : busy) || tail) return;
      next(dir);
      free = t + 360;
      busy = t + (slow() ? 1900 : 620); /* in town a wheel that keeps turning walks, it does not run */
    },
    { passive: false },
  );
  addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const on = e.target,
      space = e.key === " ";
    if (on.matches?.("input, textarea, select") || (space && on.closest?.("button, a"))) return;
    const dir = e.key === "ArrowDown" || e.key === "PageDown" || (space && !e.shiftKey) ? 1 : e.key === "ArrowUp" || e.key === "PageUp" || (space && e.shiftKey) ? -1 : 0;
    if (dir) {
      e.preventDefault();
      next(dir);
    }
  });
  /* a scroll bar let go, or the Tab key, can leave the page between two things: it settles on the nearer one */
  const typing = () => document.activeElement?.matches?.("input, textarea"),
    settle = () => {
      if (to === null && !finger && !typing()) go(near(), 260);
    };
  let finger = null;
  addEventListener("scrollend", settle);
  /* one finger, up or down: one step as soon as it means it. Sideways, two fingers, typing, and pulling down at the very top stay the browser's own */
  addEventListener(
    "touchstart",
    (e) => {
      finger = e.touches.length === 1 && !typing() ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : { own: 1 };
    },
    { passive: true },
  );
  addEventListener(
    "touchmove",
    (e) => {
      const f = finger;
      if (!f || f.own) return;
      const dx = e.touches[0].clientX - f.x,
        dy = e.touches[0].clientY - f.y;
      if (e.touches.length > 1 || (!f.ours && (Math.abs(dx) > Math.abs(dy) || (dy > 0 && scrollY < 2)))) {
        f.own = 1;
        return;
      }
      f.ours = 1;
      if (e.cancelable) e.preventDefault();
      if (!f.done && Math.abs(dy) > 18) {
        f.done = 1;
        next(dy < 0 ? 1 : -1);
      }
    },
    { passive: false },
  );
  for (const ev of ["touchend", "touchcancel"])
    addEventListener(
      ev,
      (e) => {
        if (!e.touches.length) {
          const own = finger?.own;
          finger = null;
          if (own) setTimeout(settle, 400);
        }
      },
      { passive: true },
    );
  let wide = innerWidth,
    idx = 0;
  addEventListener(
    "scroll",
    () => {
      if (to === null) idx = stops().indexOf(near());
    },
    { passive: true },
  );
  addEventListener("resize", () => {
    if (innerWidth === wide && matchMedia("(pointer: coarse)").matches) return;
    wide = innerWidth;
    stop();
    const s = stops();
    scrollTo({ top: s[Math.min(idx, s.length - 1)], behavior: "instant" });
  });
  return {
    go,
    next,
    stops,
    stop,
    /* nothing is moving the page, and no finger is on it */
    get still() {
      return to === null && !finger;
    },
    to: (el, ms) =>
      go(Math.min(root.scrollHeight - innerHeight, Math.round(el.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0))), ms),
  };
}
