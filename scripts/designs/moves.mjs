// One small movement for each drawing in tiles.mjs: the receipt prints, the train pulls in, the files go into their folders.
// Every clip starts and ends on the drawing itself, so it can stand still, start at any moment and go round without a seam.
// film.cjs runs these in a browser. What they are given (h) is in film.cjs; places are in the drawing's own 1000 points.
// come: what is there leaves for a moment and comes back; draw: a line is drawn; write: words appear from the left;
// count: a number runs up; sway: something that never stops. Times are in seconds.
export const MOVES = {
  relay: (h) => {
    [0, 1, 2].forEach((k) => h.come(h.box(660, 300 + k * 76, 940, 372 + k * 76), "rise", 0.6 + k * 0.5, 0.4));
    h.come(h.box(670, 530, 920, 740), "rise", 2.2, 0.5);
  },
  sign: (h) => {
    h.turn(h.q("g")[0], [0, 0, -14, -14, 0, 0], "50% 90%");
    h.come(h.texts("Boil", "& Gossip"), "rise", 1.5, 0.6, 0.25);
    h.come(h.texts("CHAI, AND WHO SAID WHAT"), "fade", 2.4, 0.6);
  },
  shelf: (h) => {
    h.come(h.texts("Lemon rice. Twenty minutes."), "write", 2.2, 1.1);
    h.draw(h.q("g[opacity='.999'] path"), 0.5, 0.6, 0.55);
  },
  outfit: (h) => {
    h.draw(
      h.q("path").filter((p) => /590L420 900/.test(p.getAttribute("d"))),
      0.5,
      0.5,
    );
    h.come(h.texts("These."), "write", 1.3, 0.5);
    h.draw(h.box(600, 280, 720, 480, "path"), 1.8, 0.5, 0.1);
  },
  index: (h) => {
    h.come(h.texts("Meera"), "rise", 0.5, 0.5);
    [0, 1, 2].forEach((i) => h.come(h.box(180, 510 + i * 88, 800, 560 + i * 88, "text"), "rise", 0.9 + i * 0.3, 0.4));
  },
  receipt: (h) => h.come(h.whole(0), { transform: "translate(0,-960px)" }, 0.5, 2, 0, "steps(14)"),
  stock: (h) => {
    h.come(h.q("svg > g, svg > svg").slice(0, 42), "pop", 0.4, 0.3, 0.02);
    h.come(h.q("svg > g").slice(42), "pop", 1.5, 0.3, 0.03);
    h.come(
      h.box(80, 860, 260, 930, "path").filter((p) => p.getAttribute("stroke") === "#fff"),
      "growY",
      2.3,
      0.3,
      0.2,
    );
  },
  wheel: (h) => {
    h.draw(
      h.box(300, 300, 700, 700, "path").filter((p) => p.getAttribute("fill") === "none"),
      0.5,
      0.7,
      0.16,
    );
    h.come(h.texts("Sun", "Moon", "Mars", "Venus", "Saturn", "Mercury"), "fade", 1.6, 0.4, 0.15);
  },
  allowance: (h) => {
    h.draw(h.q("path"), 0.5, 0.7, 0.4);
    h.come(h.texts("You", "Maa", "Dev"), "fade", 0.9, 0.4, 0.4);
    h.count(h.texts("33%")[0], 100, 0.5, 1.6, (n) => `${n}%`);
  },
  redacted: (h) =>
    h.come(
      h.box(400, 430, 880, 760, "rect").filter((r) => +r.getAttribute("width") < 600),
      "growX",
      0.6,
      0.45,
      0.3,
      null,
      "100% 50%",
    ),
  dayline: (h) => {
    const [a, b] = [h.box(160, 480, 940, 600, "rect"), h.box(160, 480, 460, 600, "text")];
    h.come([...a, ...b], { transform: "translate(0,-204px)", opacity: 0 }, 1, 0.8);
    h.come(h.box(700, 385, 800, 490, "path"), "fade", 0.7, 0.3);
    h.come([...h.box(160, 690, 940, 770, "rect"), ...h.box(160, 690, 500, 770, "text")], "rise", 2, 0.5);
  },
  notice: (h) => {
    h.box(0, 0, 130, 130, "path").forEach((p) => h.come([p], { transform: "translate(-34px,-34px)" }, 0.7, 0.35));
    h.box(870, 0, 1000, 130, "path").forEach((p) => h.come([p], { transform: "translate(34px,-34px)" }, 0.7, 0.35));
    h.box(0, 870, 130, 1000, "path").forEach((p) => h.come([p], { transform: "translate(-34px,34px)" }, 0.7, 0.35));
    h.box(870, 870, 1000, 1000, "path").forEach((p) => h.come([p], { transform: "translate(34px,34px)" }, 0.7, 0.35));
    h.keys(h.add('<rect width="1000" height="1000" fill="#fff" opacity="0"/>'), [
      [0, { opacity: 0 }],
      [1.2, { opacity: 0 }],
      [1.27, { opacity: 0.9 }],
      [1.75, { opacity: 0 }],
    ]);
  },
  ringing: (h) => {
    h.sway(h.q("circle")[0], [{ transform: "scale(1)" }, { transform: "scale(1.07)" }, { transform: "scale(1)" }], 3);
    h.sway(h.q("circle")[1], [{ transform: "scale(1)" }, { transform: "scale(1.06)" }, { transform: "scale(1)" }], 3, 0.15);
    h.sway(
      h.q("img")[0],
      [0, 0, -4, 4, -4, 4, 0, 0, 0, 0].map((a) => ({ transform: `rotate(${a}deg)` })),
      3,
    );
  },
  pills: (h) => h.come(h.q("circle[fill='#0b0b0c'], path[stroke='#fff']"), "pop", 0.5, 0.35, 0.07),
  bill: (h) => {
    h.count(h.texts("2,140")[0], 1180, 0.5, 1.4, (n) => n.toLocaleString("en-IN"));
    h.come(
      h.box(190, 540, 840, 740, "rect").filter((r) => +r.getAttribute("width") === 34),
      "growY",
      0.5,
      0.5,
      0.07,
    );
  },
  week: (h) => {
    h.count(h.texts("14")[0], 0, 0.5, 1.7, String);
    h.come(h.q("circle[fill='#fff']"), "pop", 0.5, 0.35, 0.11);
  },
  front: (h) => {
    h.come(h.texts("A phone battery that", "lasts a week"), "rise", 0.5, 0.6, 0.15);
    h.come(
      h.q("rect[fill='#fff']").filter((r) => +r.getAttribute("width") === 40),
      "growX",
      1.1,
      0.35,
      0.3,
    );
  },
  dentist: (h) => {
    h.come(h.q("path[stroke-dasharray]"), "write", 0.5, 1.3, 0, "linear");
    const p = h.box(560, 130, 720, 340);
    h.come(p, { transform: "translate(0,-120px)", opacity: 0 }, 1.7, 0.5, 0, "drop");
    h.come(h.box(430, 380, 860, 510), "fade", 2.2, 0.4);
  },
  month: (h) => {
    h.come(h.box(40, 240, 960, 920), "fade", 0.4, 0.3, 0.025);
    h.count(h.texts("64 done")[0], 0, 0.5, 1.8, (n) => `${n} done`);
  },
  fridge: (h) => {
    h.come(h.q("text"), "write", 0.5, 0.45, 0.28);
    h.draw(h.q("path[stroke='#a5a5ab']"), 2.8, 0.3);
  },
  widgets: (h) => {
    h.come(h.box(500, 60, 940, 460), "fade", 0.6, 0.4);
    h.press(h.box(540, 310, 730, 420), 2.2);
    [0, 1, 2, 3].forEach((i) => h.come(h.box(90, 530 + i * 101, 890, 600 + i * 101, "text"), "rise", 1 + i * 0.2, 0.4));
  },
  pass: (h) => {
    h.come(
      h.q("g path").filter((p) => /M276 168/.test(p.getAttribute("d"))),
      { transform: "translate(-60px,0)", opacity: 0 },
      0.6,
      0.7,
    );
    h.keys(h.add('<rect x="170" y="738" width="600" height="7" fill="#85858a" opacity="0" transform="rotate(4 190 60)"/>'), [
      [0, { opacity: 0, transform: "translate(0,-30px)" }],
      [1.3, { opacity: 0, transform: "translate(0,-30px)" }],
      [1.45, { opacity: 1, transform: "translate(0,-20px)" }],
      [2.2, { opacity: 1, transform: "translate(0,110px)" }],
      [2.9, { opacity: 1, transform: "translate(0,-20px)" }],
      [3.05, { opacity: 0, transform: "translate(0,-30px)" }],
    ]);
  },
  stays: (h) => {
    h.sway(h.q("g[opacity='.5']")[0], [{ transform: "translate(0,0)" }, { transform: "translate(-80px,0)" }], 2, 0, "linear");
    h.come(h.box(560, 300, 720, 480), { transform: "translate(0,-110px)", opacity: 0 }, 0.6, 0.5, 0, "drop");
    h.come(h.box(450, 700, 850, 830), "rise", 1.2, 0.5);
  },
  packing: (h) => {
    const d = [...h.q("svg > circle")];
    d.forEach((c, i) => {
      const r = c.getBBox();
      if (c.getAttribute("fill") !== "#0b0b0c") return;
      h.come([c, c.nextElementSibling], "pop", 0.6 + i * 0.3, 0.35);
    });
  },
  hampi: (h) => {
    h.come(h.q("rect[fill='#2f2f34']"), "growY", 0.5, 0.5, 0.06);
    h.come(h.q("rect[fill='#fff']"), "growY", 1.4, 0.5, 0.14);
  },
  parcel: (h) => {
    const way = h.q("path[stroke='#0b0b0c']")[0],
      box = h.whole(0),
      n = way.getTotalLength();
    h.draw([way], 0.5, 1.7, 0, "inout");
    h.each((t) => {
      const u = t < 0.35 ? 1 - h.ease(t / 0.35) : h.ease((t - 0.5) / 1.7),
        p = way.getPointAtLength(n * u);
      box.style.transform = `translate(${p.x - 460}px,${p.y - 480}px)`;
    });
    h.come(h.texts("Here, now", "Checked at noon"), "fade", 2.2, 0.4, 0.15);
  },
  birthday: (h) => {
    h.q("path")
      .filter((p) => /c-16-18/.test(p.getAttribute("d")))
      .forEach((p, i) =>
        h.sway(
          p,
          [
            { transform: "none" },
            { transform: "scale(.86,1.16) skewX(5deg)" },
            { transform: "scale(1.06,.9)" },
            { transform: "scale(.9,1.1) skewX(-6deg)" },
            { transform: "none" },
          ],
          6,
          i * 0.3,
          "ease-in-out",
          "50% 100%",
        ),
      );
  },
  thanks: (h) => h.come(h.q("text"), "rise", 0.4, 0.5, 0.18),
  station: (h) => {
    h.come(h.whole(0), { transform: "translate(-980px,0)" }, 0.5, 2.1, 0, "brake");
    h.come(h.texts("la estación"), "write", 2.1, 0.8);
  },
  signoff: (h) => {
    h.come(h.texts("Nisha"), "write", 0.6, 1, 0, "inout");
    h.draw(h.q("path"), 1.6, 0.5);
  },
  minutes: (h) => {
    h.count(h.texts("47")[0], 0, 0.5, 1.8, String);
    h.come(h.q("rect").slice(-4), "growX", 0.5, 0.7, 0.3);
    h.come(h.box(60, 380, 900, 900, "text"), "fade", 0.9, 0.3, 0.14);
  },
  sorted: (h) => h.come(h.q("g"), { transform: "translate(0,-70px)", opacity: 0 }, 0.5, 0.35, 0.09, "drop"),
  transcript: (h) => {
    h.come(h.q("rect[fill='#dcdce0']"), "growX", 0.4, 0.4, 0.08);
    h.come(h.q("rect[fill='#0b0b0c']"), "growX", 1.5, 0.5);
    h.come(h.texts("Friday for the launch.", "No discount before March."), "write", 1.9, 0.5, 0.3);
  },
  battery: (h) => {
    h.come(h.q("rect[fill='#dcdce0']"), "growY", 0.5, 1.1);
    h.come(
      h.q("rect").filter((r) => r.getAttribute("fill") === "#0b0b0c"),
      "growY",
      0.9,
      1.4,
    );
    h.count(h.texts("11.6")[0], 0, 0.5, 1.1, (n) => n.toFixed(1), 11.6);
    h.count(h.texts("13.7")[0], 0, 0.9, 1.4, (n) => n.toFixed(1), 13.7);
  },
  clipping: (h) => {
    h.draw(h.q("svg > path"), 0.6, 0.9, 0.9);
    h.come(h.texts("here"), "write", 1.9, 0.5);
  },
  slot: (h) => {
    h.come(h.q("rect[fill='#dcdce0']"), "fade", 0.4, 0.35, 0.05);
    h.come([...h.q("rect[fill='#0b0b0c']"), ...h.texts("Dev, 3:30")], { transform: "translate(0,-70px)", opacity: 0 }, 1.6, 0.5, 0, "drop");
  },
  clean: (h) => {
    h.q("rect[fill='#55555a']").forEach((r, i) => h.sway(r, [{ transform: "scaleY(1)" }, { transform: "scaleY(.72)" }, { transform: "scaleY(1)" }], 7, (i * 0.37) % 1));
    h.come(
      h.q("rect[fill='#fff']").filter((r) => +r.getAttribute("y") > 540),
      "tall",
      0.6,
      0.3,
      0.025,
    );
  },
  lanes: (h) => {
    h.come(h.q("svg > path"), { transform: "translate(-200px,0)" }, 0.5, 2.2, 0, "linear");
    h.come(h.box(290, 400, 930, 540, "rect"), "fade", 2.5, 0.4, 0.008);
  },
  desk: (h) => {
    h.q("g").forEach((g, i) => {
      const r = g.getBoundingClientRect(),
        k = 1000 / innerWidth,
        x = (r.x + r.width / 2) * k,
        y = (r.y + r.height / 2) * k,
        to = 163 + (i % 4) * 222;
      h.keys(h.wrap(g), [
        [0, { transform: "none", opacity: 1 }],
        [0.7 + i * 0.035, { transform: "none", opacity: 1 }, "ease-in"],
        [1.35 + i * 0.035, { transform: `translate(${to - x}px,${700 - y}px)`, opacity: 1 }],
        [1.4 + i * 0.035, { transform: `translate(${to - x}px,${712 - y}px)`, opacity: 0 }],
        [4.5, { transform: "none", opacity: 0 }],
        [4.95, { transform: "none", opacity: 1 }],
      ]);
    });
    [
      ["94", 48],
      ["41", 30],
      ["63", 51],
      ["20", 8],
    ].forEach(([s, n]) => h.count(h.texts(s)[0], n, 1.3, 1.7, String));
  },
  cv: (h) =>
    h.come(
      h.box(190, 340, 860, 1000, "rect").filter((r) => +r.getAttribute("height") < 20),
      "growX",
      0.5,
      0.45,
      0.13,
    ),
  dark: (h) => {
    const p = h.q("#half path")[0];
    h.each((t) => {
      const u = t < 0.5 ? h.ease(t / 0.5) : t < 2.9 ? 1 : 1 - h.ease((t - 2.9) / 1),
        v = t < 1.2 ? 0 : t < 2.9 ? h.ease((t - 1.2) / 1) : 1,
        /* the line leaves to the right, comes back all the way, and stops in the middle */
        s = t < 1.2 ? 1400 * u : t < 2.9 ? 1400 - 2900 * v : -1500 * u;
      p.setAttribute("d", `M${460 + s} 0V900H${s}z M${460 + s} 0H3000V900H${460 + s}z`);
    });
  },
  branch: (h) => {
    h.draw(h.q("path").slice(1, 2), 0.5, 2, 0, "inout");
    [330, 490, 650].forEach((x, i) => h.come(h.box(x - 70, 300, x + 70, 520), "pop", 1 + i * 0.35, 0.35));
  },
  mondays: (h) => {
    h.come(h.box(60, 230, 960, 290), "pop", 0.4, 0.3, 0.06);
    h.count(h.texts("13 of 13")[0], 0, 0.4, 1.7, (n) => `${n} of 13`, 13);
  },
  dials: (h) => {
    h.draw(
      h.q("path").filter((_, i) => i % 2),
      0.5,
      1,
      0.2,
    );
    ["98", "62", "31", "12"].forEach((s, i) => h.count(h.texts(s)[0], 0, 0.5 + i * 0.2, 1, String));
  },
  drawer: (h) => h.come(h.whole(0), { transform: "translate(0,110px)", opacity: 0 }, 0.9, 0.7, 0, "back"),
  rota: (h) => h.come(h.q("text"), "write", 0.4, 0.4, 0.2),
  uptime: (h) => {
    h.come(h.q("rect[fill='#55555a']"), "growY", 0.4, 0.4, 0.03);
    h.come(h.q("rect[fill='#fff']"), "growY", 1.6, 0.5, 0.1, "back");
    h.come(h.texts("Checkout, 1.2 s"), "rise", 2, 0.4);
  },
  gym: (h) => {
    h.come(h.last(4), { transform: "translate(0,-216px)", opacity: 0 }, 1, 0.8);
  },
  thali: (h) => {
    h.q("svg > circle")
      .slice(2)
      .forEach((c, i) => h.come([c], "pop", 0.5 + Math.floor(i / 2) * 0.25, 0.35));
    h.come(h.texts("Dal"), "fade", 0.7, 0.3);
    h.come(h.texts("Raita"), "fade", 0.95, 0.3);
    h.come(h.texts("Pickle"), "fade", 1.45, 0.3);
    h.come(
      h.q("rect").filter((r) => +r.getAttribute("width") === 24),
      "pop",
      1.3,
      0.25,
      0.04,
    );
    h.come(h.texts("no eggs,", "it’s Tuesday"), "write", 2.1, 0.5, 0.35);
  },
  quiet: (h) => h.draw(h.q("path"), 0.5, 2, 0, "inout"),
  subs: (h) => {
    h.come(h.q("text.serif"), "rise", 0.4, 0.4, 0.16);
    h.shake(h.box(510, 650, 930, 920), 2.1);
  },
  hotel: (h) =>
    h.come(
      h.box(360, 300, 640, 700, "rect").filter((r) => +r.getAttribute("width") === 62),
      "fade",
      0.5,
      0.15,
      0.12,
    ),
  plant: (h) => {
    h.q("path[transform]").forEach((p, i) =>
      h.sway(
        h.wrap(p),
        [0, 3.5, 0, -3.5, 0].map((a) => ({ transform: `rotate(${a}deg)` })),
        2,
        Math.floor(i / 2) * 0.13,
        "ease-in-out",
        "50% 100%",
      ),
    );
  },
  shoebox: (h) => {
    const g = h.q("svg > g")[0].children;
    h.come([g[3], g[4], g[5]], { transform: "translate(0,-170px)", opacity: 0 }, 0.7, 0.6, 0, "drop");
    h.come(h.box(200, 640, 480, 830), "fade", 1.6, 0.4);
  },
  three: (h) => [0, 1, 2].forEach((i) => h.come(h.box(50, 220 + i * 226, 960, 430 + i * 226, "text"), "rise", 0.5 + i * 0.5, 0.5)),
  label: (h) => {
    h.come(h.texts("14, Rose Villa", "Third Lane, behind", "the cinema"), "write", 0.5, 0.5, 0.4);
    const up = h.q("g g path").filter((p) => /60v-60/.test(p.getAttribute("d")));
    up.forEach((p) =>
      h.keys(p, [
        [0, { transform: "none" }],
        [1.9, { transform: "none" }],
        [2.15, { transform: "translate(0,-22px)" }],
        [2.4, { transform: "none" }],
        [2.65, { transform: "translate(0,-22px)" }],
        [2.9, { transform: "none" }],
      ]),
    );
  },
  gist: (h) => {
    h.come(h.q("svg > rect"), { transform: "translate(0,120px) scale(.94)", opacity: 0 }, 0.5, 0.6);
    h.come(h.texts("Ship on Friday.", "The price stays.", "Ravi tells support."), "rise", 1, 0.45, 0.3);
  },
  word: (h) => {
    h.q("path[opacity]").forEach((p, i) =>
      h.sway(
        p,
        [{ transform: "translate(0,0)" }, { transform: `translate(${i % 2 ? -80 : 80}px,0)` }].map((f, k) => (i % 2 ? f : { transform: `translate(${k * 80 - 80}px,0)` })),
        2,
        0,
        "linear",
      ),
    );
    h.come(h.texts("Something nobody", "could control. A flood,", "say. Then nobody is late."), "rise", 0.6, 0.45, 0.25);
  },
  teacher: (h) => {
    h.come(h.texts("Lovely effort,", "everyone.", "Ink next time.", "Not pencil.", "Arjun, I mean you."), "write", 0.5, 0.5, 0.42);
    h.draw(h.q("path"), 2.7, 0.4);
  },
  kal: (h) => h.come(h.texts("Kal nahi", "aa paunga"), "write", 0.7, 0.7, 0.6),
  tag: (h) => {
    h.come(h.texts("Sharvari"), "write", 0.5, 1, 0, "inout");
    h.draw(h.q("path"), 1.6, 0.4);
    h.come(h.texts("with a V"), "fade", 2, 0.4);
  },
  where: (h) => {
    h.come(h.q("svg > rect"), "growY", 0.4, 0.8, 0.2);
    h.come(h.texts("Chats", "Mail", "Work"), "fade", 1, 0.4, 0.2);
    h.come(h.texts("61%", "24%", "15%"), "fade", 0.5, 0.4, 0.2);
    [
      ["61%", 0.5],
      ["24%", 0.7],
      ["15%", 0.9],
    ].forEach(([s, at]) => h.count(h.texts(s)[0], 0, at, 1, (n) => `${n}%`));
  },
  lost: (h) => {
    const p = h.q("svg > path");
    p.forEach((s, i) => {
      h.come([s], "growX", 0.5 + i * 0.35, 0.4, 0, "back", i % 2 ? "100% 50%" : "0 50%");
      h.come([s.nextElementSibling], "fade", 0.8 + i * 0.35, 0.25);
    });
  },
  waiting: (h) => {
    h.come(h.whole(0), { transform: "translate(900px,-60px) rotate(8deg)" }, 0.5, 0.7);
    h.come(h.whole(1), { transform: "translate(-900px,40px) rotate(-8deg)" }, 0.9, 0.7);
  },
  callgrid: (h) => {
    const ring = h.q("rect[stroke='#fff']")[0];
    h.sway(ring, [{ strokeOpacity: 1 }, { strokeOpacity: 0.25 }, { strokeOpacity: 1 }], 4);
    h.q("clipPath ~ g, g[clip-path]").forEach((g, i) => {
      const [c, e] = [g.querySelector("circle"), g.querySelectorAll("path")];
      [c, ...e].forEach((x) => h.sway(x, [{ transform: "none" }, { transform: `translate(0,${5 + i * 2}px)` }, { transform: "none" }], 1 + i));
    });
  },
  lease: (h) => {
    const glass = [...h.q("svg > path"), ...h.q("svg > circle")];
    h.come(glass, { transform: "translate(-190px,-260px)" }, 0.5, 1.4, 0, "inout");
    h.come(h.texts("Two months’", "notice, in", "writing."), "fade", 1.9, 0.4, 0.12);
  },
  sky: (h) => {
    const rays = h.q("path[stroke-width='10']");
    rays.forEach((r) => h.sway(r, [{ transform: "rotate(0deg)" }, { transform: "rotate(30deg)" }], 1, 0, "linear", "270px 420px", "view-box"));
    h.q("path[stroke-width='7']").forEach((r, i) =>
      h.sway(
        r,
        [
          { transform: "translate(0,0)", opacity: 1 },
          { transform: "translate(-28px,100px)", opacity: 0, offset: 0.5 },
          { transform: "translate(20px,-70px)", opacity: 0, offset: 0.51 },
          { transform: "translate(0,0)", opacity: 1 },
        ],
        5,
        (i * 0.37) % 1,
        "linear",
      ),
    );
  },
  expenses: (h) => {
    [0, 1, 2, 3].forEach((i) => h.come(h.box(100, 300 + i * 88, 900, 366 + i * 88, "text"), "rise", 0.4 + i * 0.22, 0.35));
    h.come(h.box(50, 640, 950, 760), { transform: "translate(0,50px)", opacity: 0 }, 1.5, 0.5, 0, "back");
    h.count(h.texts("430")[0], 0, 0.5, 1.6, String);
  },
  rename: (h) => {
    h.draw(
      h.q("path").filter((p) => /^M66/.test(p.getAttribute("d"))),
      0.5,
      0.35,
      0.18,
    );
    h.come(h.texts("March invoice", "Flat agreement", "Dadi’s recipe"), "write", 1.3, 0.5, 0.3);
  },
  undo: (h) => {
    h.draw(h.q("path").slice(0, 1), 0.5, 1.1, 0, "inout", 1);
    h.come(h.q("path").slice(1, 2), { transform: "translate(60px,0)", opacity: 0 }, 1.4, 0.35);
    h.come(h.q("g"), "pop", 1.3, 0.35, 0.1);
  },
  pair2: (h) => {
    const b = h.q("rect").filter((r) => +r.getAttribute("rx") === 3);
    b.forEach((r, i) => {
      const him = +r.getAttribute("y") > 500;
      h.sway(
        r,
        [1, 0.5 + 0.3 * Math.sin(i * 2.3), 1.05, 0.62 + 0.3 * Math.cos(i * 1.7), 1].map((k) => ({ transform: `scaleY(${k.toFixed(2)})` })),
        him ? 2 : 3,
        (i * 0.13) % 1,
      );
    });
  },
  swell: (h) => h.come(h.q("rect"), "tall", 0.4, 0.4, 0.055),
  parts: (h) => {
    h.come(h.whole(0), { transform: "translate(265px,372px) rotate(4deg)" }, 0.8, 1, 0, "inout");
    h.draw(h.q("svg > path"), 1.7, 0.4, 0.25);
    h.come(h.texts("The story", "to the front"), "fade", 1.9, 0.4, 0.15);
  },
  round: (h) => {
    const s = [0, 1, 2, 3, 4].map((i) => [500 + 350 * Math.sin((i * 72 * Math.PI) / 180), 500 - 350 * Math.cos((i * 72 * Math.PI) / 180)]);
    s.forEach(([x, y], i) => h.come(h.box(x - 60, y - 60, x + 60, y + 60), "pop", 0.5 + i * 0.3, 0.4));
  },
  links: (h) => {
    const r = h.q("rect[stroke='#fff']");
    h.come([r[0]], { transform: "translate(0,-150px) rotate(-24deg)", opacity: 0 }, 1, 0.6, 0, "back");
    h.come([r[1]], { transform: "translate(0,150px) rotate(24deg)", opacity: 0 }, 1.5, 0.6, 0, "back");
    h.count(h.texts("386 links")[0], 0, 0.4, 1.3, (n) => `${n} links`);
  },
  sticky: (h) => {
    h.draw(
      h.q("path").filter((p) => /^M40/.test(p.getAttribute("d"))),
      0.6,
      0.5,
      0.5,
    );
    h.come(h.texts("Gone."), "rise", 1.8, 0.5);
  },
  off: (h) => {
    h.draw(h.q("path").slice(0, 1), 0.5, 1.6, 0, "inout");
    const [clock] = h.texts("9:58");
    h.each((t) => (clock.textContent = t > 0.3 && t < 1.2 ? "10:00" : t >= 1.2 && t < 2.2 ? "9:59" : "9:58"));
  },
  sales: (h) => {
    h.come(h.q("rect"), "growY", 0.4, 0.6, 0.14);
    h.come(h.texts("47"), "rise", 1.5, 0.4);
    h.come(h.texts("the only dip", "was February"), "write", 1.9, 0.4, 0.35);
    h.draw(h.q("path"), 2.6, 0.4, 0.2);
  },
  pair: (h) => {
    h.come(h.whole(0), { transform: "translate(-700px,0)" }, 0.5, 0.7);
    h.come(h.whole(1), { transform: "translate(700px,0)" }, 0.8, 0.7);
  },
  side: (h) => {
    const key = h.q("rect[height='96']")[0];
    h.keys(key, [
      [0, { transform: "none" }],
      [0.5, { transform: "none" }],
      [0.62, { transform: "translate(13px,0)" }],
      [0.95, { transform: "none" }],
    ]);
    h.q("path[opacity]").forEach((p, i) => h.sway(p, [{ strokeOpacity: 1 }, { strokeOpacity: 0.1 }, { strokeOpacity: 1 }], 4, 1 - i * 0.2));
    h.box(380, 320, 630, 520, "rect").forEach((r, i) =>
      h.sway(
        r,
        [1, 0.45, 0.9, 0.35, 1].map((k) => ({ transform: `scaleY(${k})` })),
        4,
        (i * 0.29) % 1,
      ),
    );
    h.come(h.texts("Call", "the", "school."), "rise", 1.1, 0.4, 0.3);
  },
  "tone-1": (h) => h.come(h.q("text").slice(1), "rise", 0.5, 0.45, 0.22),
  "tone-2": (h) => {
    h.come(h.q("text").slice(1), "write", 0.5, 0.5, 0.45);
    h.draw(h.q("path"), 2.4, 0.5);
  },
  "tone-3": (h) => {
    h.q("path[opacity]").forEach((p, i) =>
      h.sway(
        p,
        [0, 1].map((k) => ({ transform: `translate(${(i % 2 ? -1 : 1) * k * 80 - (i % 2 ? 0 : 80) + (i % 2 ? 0 : 0)}px,0)` })),
        2,
        0,
        "linear",
      ),
    );
    h.come(h.texts("Arr."), "pop", 0.5, 0.5, 0, "back");
  },
};
