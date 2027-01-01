// node film.cjs <folder for the .mp4> <folder with the @fontsource packages> [names…]
// Films the movements of moves.mjs, frame by frame, so every clip is the same each time. Needs ffmpeg and what shoot.cjs needs.
const { chromium } = require("playwright"),
  { spawn } = require("child_process"),
  fs = require("fs"),
  path = require("path");
const { css, route } = require("./shoot.cjs");
const [out, fonts, ...only] = process.argv.slice(2),
  LONG = 5,
  FPS = 30,
  W = 720;

/* in the page: what moves.mjs is given */
function helpers(LONG) {
  const root = document.body.firstElementChild,
    svg = root.querySelector("svg"),
    view = svg.viewBox.baseVal,
    all = [],
    ticks = [];
  let end = 0,
    always = false;
  const EASE = {
    out: "cubic-bezier(.2,.8,.2,1)",
    back: "cubic-bezier(.3,1.7,.5,1)",
    drop: "cubic-bezier(.5,0,.3,1.35)",
    inout: "cubic-bezier(.6,0,.2,1)",
    brake: "cubic-bezier(.1,.7,.2,1)",
    linear: "linear",
  };
  const HIDE = {
    fade: { opacity: 0 },
    rise: { opacity: 0, transform: "translate(0,26px)" },
    pop: { opacity: 0, transform: "scale(.5)" },
    growY: { transform: "scaleY(0)" },
    growX: { transform: "scaleX(0)" },
    tall: { transform: "scaleY(.03)" },
    write: { clipPath: "inset(-30% 100% -30% -5%)" },
  };
  const FROM = { growY: "50% 100%", growX: "0 50%" };
  const shown = (el, k) => (k === "opacity" ? getComputedStyle(el).opacity : k === "clipPath" ? "inset(-30% -8% -30% -5%)" : k === "strokeDashoffset" ? 0 : "none");
  const list = (x) => (x instanceof Element ? [x] : [...x]);
  const wrap = (el) => {
    const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    el.replaceWith(g);
    g.append(el);
    return g;
  };
  const own = (el) => (el.hasAttribute("transform") ? wrap(el) : el);
  const play = (el, frames, o) => {
    const a = el.animate(frames, o);
    a.pause();
    all.push(a);
  };
  const h = {
    add: (s) => {
      svg.insertAdjacentHTML("beforeend", s);
      return svg.lastElementChild;
    },
    wrap,
    q: (s) => [...root.querySelectorAll(s === "svg > path" ? ":scope > svg > path" : s)].filter((e) => s.includes("#half") || !e.closest("defs, clipPath")),
    whole: (i) => wrap([...svg.children].filter((e) => e.tagName === "g")[i]),
    last: (n) => [...svg.children].slice(-n),
    texts: (...s) => s.map((x) => [...svg.querySelectorAll("text")].find((e) => e.textContent === x) || h.lose(x)),
    lose: (x) => {
      throw new Error(`no words “${x}”`);
    },
    /* whatever has its middle in this part of the drawing */
    box: (x0, y0, x1, y1, tag = "path,rect,circle,ellipse,text,image") =>
      [...svg.querySelectorAll(tag)].filter((e) => {
        if (e.closest("defs, clipPath")) return false;
        const r = e.getBoundingClientRect(),
          k = view.width / innerWidth,
          x = (r.x + r.width / 2) * k,
          y = (r.y + r.height / 2) * k;
        return x >= x0 && x <= x1 && y >= y0 && y <= y1 && r.width * k < 960;
      }),
    keys: (el, frames, origin = "50% 50%") => {
      end = Math.max(end, frames.at(-1)[0]);
      el.style.transformBox = "fill-box";
      el.style.transformOrigin = origin;
      play(el, [...frames.map(([t, f, easing = "ease-in-out"]) => ({ ...f, offset: t / LONG, easing })), { ...frames.at(-1)[1], offset: 1 }], {
        duration: LONG * 1000,
        fill: "both",
      });
    },
    come: (els, how, at, dur = 0.5, gap = 0, ease = "out", origin) =>
      list(els).forEach((e, i) => {
        const el = own(e),
          hide = HIDE[how] || how,
          show = Object.fromEntries(Object.keys(hide).map((k) => [k, shown(el, k)])),
          t = at + i * gap,
          easing = EASE[ease || (how === "pop" ? "back" : "out")] || ease;
        h.keys(
          el,
          [
            [0, show, "ease-in"],
            [0.3, hide],
            [t, hide, how === "pop" && ease === "out" ? EASE.back : easing],
            [t + dur, show],
          ],
          origin || FROM[how],
        );
      }),
    draw: (els, at, dur, gap = 0, ease = "out", back = 0) =>
      list(els).forEach((el, i) => {
        el.setAttribute("pathLength", 1);
        el.style.strokeDasharray = "1 2";
        const t = at + i * gap,
          show = { strokeDashoffset: 0, opacity: getComputedStyle(el).opacity },
          hide = { strokeDashoffset: back ? -1 : 1, opacity: 0 },
          start = { ...hide, opacity: show.opacity };
        h.keys(el, [
          [0, show],
          [0.25, { ...show, opacity: 0 }],
          [0.3, hide],
          [t, hide, "steps(1)"],
          [t + 0.001, start, EASE[ease]],
          [t + dur, show],
        ]);
      }),
    count: (el, from, at, dur, say, to) => {
      const was = el.textContent,
        n = to ?? parseFloat(was.replace(/,/g, ""));
      h.each((t) => {
        if (t < 0.15 || t >= at + dur) el.textContent = was;
        else {
          const v = from + (n - from) * h.ease((t - at) / dur);
          el.textContent = say(to !== undefined && !Number.isInteger(to) ? v : Math.round(v));
        }
      });
      end = Math.max(end, at + dur);
    },
    /* n: how often in one round; phase: how far it is already */
    /* the bars of a voice, each at its own pace; they end as they are drawn */
    speaks: (bars, n) =>
      bars.forEach((b, i) =>
        h.sway(
          b,
          [1, 0.5 + (i % 3) * 0.16, 1.16 - (i % 4) * 0.12, 0.62, 1].map((k) => ({ transform: `scaleY(${k})` })),
          n,
          (i % 4) * 0.08,
        ),
      ),
    sway: (el, frames, n = 1, phase = 0, ease = "ease-in-out", origin = "50% 50%", box = "fill-box") => {
      always = true;
      el.style.transformBox = box;
      el.style.transformOrigin = origin;
      play(
        el,
        frames.map((f) => ({ ...f, easing: ease })),
        { duration: (LONG * 1000) / n, iterations: Infinity, delay: (-phase * LONG * 1000) / n },
      );
    },
    turn: (el, angles, origin) =>
      h.keys(
        wrap(el),
        angles.map((a, i) => [0.4 + i * 0.35 - (i ? 0 : 0.4), { transform: `rotate(${a}deg)` }]),
        origin,
      ),
    press: (els, at) =>
      list(els).forEach((el) =>
        h.keys(own(el), [
          [0, { transform: "none" }],
          [at, { transform: "none" }],
          [at + 0.12, { transform: "scale(.9)" }],
          [at + 0.4, { transform: "none" }],
        ]),
      ),
    shake: (els, at) =>
      list(els).forEach((el) =>
        h.keys(
          own(el),
          [0, 0, -12, 12, -9, 9, 0].map((x, i) => [i ? at + (i - 1) * 0.08 : 0, { transform: `translate(${x}px,0)` }]),
        ),
      ),
    ease: (u) => ((u = Math.max(0, Math.min(1, u))), 1 - (1 - u) ** 3),
    each: (f, was) => {
      if (was) h.was = was;
      ticks.push(f);
      end = Math.max(end, 4);
    },
  };
  window.h = h;
  window.at = (t) => {
    for (const a of all) a.currentTime = t * 1000;
    for (const f of ticks) f(t);
  };
  window.length = () => (always ? LONG : Math.min(LONG, end + 0.1));
}

(async () => {
  const { DESIGNS } = await import("./designs.mjs"),
    { MOVES } = await import("./moves.mjs");
  fs.mkdirSync(out, { recursive: true });
  const todo = DESIGNS.filter(([n, , , inner]) => inner && MOVES[n] && (!only.length || only.includes(n)));
  const b = await chromium.launch(),
    c = await b.newContext({ deviceScaleFactor: W / 1000 });
  await c.route("**/*", route(fonts));
  let bad = 0;
  await Promise.all(
    [0, 1, 2].map(async () => {
      const g = await c.newPage();
      await g.goto("http://x/");
      for (let d; (d = todo.shift()); ) {
        const [n, w, hh, inner] = d;
        try {
          await g.goto("http://x/");
          await g.setViewportSize({ width: w, height: hh });
          await g.evaluate(async (s) => {
            document.body.innerHTML = s;
            document.body.style.cssText = "width:100vw;height:100vh;overflow:hidden";
            await document.fonts.ready;
            await Promise.all([...document.images].map((i) => i.decode()));
            await document.fonts.ready;
          }, inner);
          await g.evaluate(`(${helpers})(${LONG});(${MOVES[n]})(h);at(0)`);
          const frames = Math.round((await g.evaluate("length()")) * FPS),
            hold = LONG - frames / FPS;
          const f = spawn(
            "ffmpeg",
            `-y -loglevel error -f image2pipe -framerate ${FPS} -c:v mjpeg -i - -vf ${hold > 0.01 ? `tpad=stop_mode=clone:stop_duration=${hold.toFixed(3)},` : ""}scale=trunc(iw/2)*2:trunc(ih/2)*2:out_color_matrix=bt709:out_range=tv,format=yuv420p -c:v libx264 -preset slow -crf 24 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -movflags +faststart -an ${path.join(out, n + ".mp4")}`.split(
              " ",
            ),
            { stdio: ["pipe", "inherit", "inherit"] },
          );
          for (let i = 0; i < frames; i++) {
            await g.evaluate((t) => at(t), i / FPS);
            const shot = await g.screenshot({ type: "jpeg", quality: 97 });
            if (!f.stdin.write(shot)) await new Promise((r) => f.stdin.once("drain", r));
          }
          f.stdin.end();
          await new Promise((r) => f.on("close", r));
          console.log(n, frames, Math.round(fs.statSync(path.join(out, n + ".mp4")).size / 1024) + " KB");
        } catch (e) {
          bad++;
          console.log("FAILED", n, e.message.split("\n")[0]);
        }
      }
    }),
  );
  await b.close();
  process.exit(bad ? 1 : 0);
})();
