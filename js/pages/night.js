/* Twenty to twelve in the day: nobody types. What is said comes up large on the dark screen, one line after another, and the older lines step back. */
import { calm, clock } from "../common.js";
/** lines: [who, words]; hop: X0 gives a little jump. */
export function night(lines, hop) {
  const root = document.createElement("div"),
    T = clock();
  root.className = "talk";
  root.setAttribute("aria-label", "A conversation at night");
  let run = 0,
    t = 0,
    until = 0,
    from = 0,
    who = "",
    loud = 0;
  return {
    root,
    who: () => who,
    /* somebody speaks: syllables, not a hum */
    voice: () => loud,
    async start(wait = 0.8) {
      const mine = ++run;
      T.drop();
      root.textContent = "";
      until = 0;
      await T.wait(wait);
      for (;;) {
        for (const [w, text] of lines) {
          if (mine !== run) return;
          const p = document.createElement("p"),
            n = text.split(" "),
            secs = 0.35 + n.length * 0.27;
          p.className = w;
          p.innerHTML = `<b class="sr">${w === "x0" ? "X0" : "You"}: </b>${n.map((x) => `<i>${x}</i>`).join(" ")}`;
          [...p.querySelectorAll("i")].forEach((x, i) => (x.style.animationDelay = `${(i * 0.27).toFixed(2)}s`));
          root.append(p);
          [...root.children].forEach((x, i, l) => {
            x.dataset.back = Math.min(3, l.length - 1 - i);
            if (l.length - 1 - i > 3) x.remove();
          });
          who = w;
          from = t;
          until = t + secs;
          if (w === "x0") hop(0.6);
          await T.wait(calm ? 1.2 : secs + (w === "x0" ? 1.05 : 0.7));
        }
        if (calm) return;
        await T.wait(4);
        if (mine !== run) return;
        root.classList.add("over");
        await T.wait(0.5);
        if (mine !== run) return;
        root.textContent = "";
        root.classList.remove("over");
      }
    },
    stop() {
      run++;
      T.drop();
      until = 0;
    },
    tick(dt) {
      t += dt;
      T.tick(dt);
      const u = t - from,
        on = t < until ? 0.35 + 0.65 * Math.pow(Math.abs(Math.sin(u * 5.8) * Math.sin(u * 2.3 + 1)), 0.7) : 0;
      loud += (on - loud) * (1 - Math.exp(-dt * (on > loud ? 16 : 5)));
    },
  };
}
