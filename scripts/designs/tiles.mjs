// The drawings that fill a whole tile on a product page: a receipt, a map, a day laid out in hours. 1000 points square,
// black, white and grey, one idea each. designs.mjs adds them to its list; shoot.cjs photographs them.
const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const INK = "#0b0b0c",
  PALE = "#f1f1f3",
  GREY = "#c9c9ce",
  MID = "#85858a";
const S = (bg, inner, html = "") =>
  `<div class="full" style="background:${bg};color:${[INK, "#1f1f22", "#2a2a2d"].includes(bg) ? "#fff" : INK}"><svg viewBox="0 0 1000 1000" style="position:absolute;inset:0;width:100%;height:100%" fill="currentColor">${inner}</svg>${html}</div>`;
/* words: where, how large, what; then the face, the colour, the side they hang from, the weight */
const t = (x, y, size, s, { f = "", c = "", a = "start", w = 600, more = "" } = {}) =>
  `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${a}" ${f ? `class="${f}"` : `font-weight="${w}"`}${c ? ` fill="${c}"` : ""} ${more}>${s}</text>`;
const line = (d, w = 8, c = "currentColor", more = "") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
const rect = (x, y, w, h, c, r = 0, more = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${more}/>`;
const dot = (x, y, r, c = "currentColor", more = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${more}/>`;
const at = (x, y, inner, k = 1, turn = 0) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${k})">${inner}</g>`;
const P = (x, y, r, a) => [x + r * Math.cos(((a - 90) * Math.PI) / 180), y + r * Math.sin(((a - 90) * Math.PI) / 180)];
const arc = (x, y, r, a, b) => {
  const [p, q] = [P(x, y, r, a), P(x, y, r, b)];
  return `M${p[0].toFixed(1)} ${p[1].toFixed(1)}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${q[0].toFixed(1)} ${q[1].toFixed(1)}`;
};
let seed = 3;
const rnd = (a = 0, b = 1) => a + (b - a) * ((seed = (seed * 16807) % 2147483647) / 2147483647);
const paper = (x, y, w, h, inner, turn = 0) =>
  at(x, y, `<rect x="14" y="22" width="${w}" height="${h}" fill="#000" opacity=".16"/>${rect(0, 0, w, h, "#fff", 4)}<g fill="${INK}" color="${INK}">${inner}</g>`, 1, turn);
/* a button in the shape of X0's visor */
const visor = (x, y, w, s, dark = 1) =>
  `<path d="M${x + 24} ${y}h${w - 48}q24 0 24 24v24q0 44 -44 44h${-(w - 88)}q-44 0 -44 -44v-24q0 -24 24 -24z" fill="${dark ? INK : "#fff"}"/>${t(x + w / 2, y + 60, 36, s, { a: "middle", c: dark ? "#fff" : INK })}`;

/* ---- with you ---- */
const sign = () =>
  S(
    INK,
    `${rect(60, 150, 880, 700, "none", 36, 'stroke="#fff" stroke-width="10"')}${rect(84, 174, 832, 652, "none", 22, 'stroke="#fff" stroke-width="3"')}
${at(500, 300, `${line("M-120 90c0-70 40-110 120-110s120 40 120 110q0 20-20 20h-200q-20 0-20-20z", 9)}${line("M118 40l70-44", 9)}${line("M-70-24c0-90 140-90 140 0", 9)}${dot(0, -24, 13)}`)}
${t(500, 560, 160, "Boil", { f: "rozha", a: "middle" })}${t(500, 704, 160, "&amp; Gossip", { f: "rozha", a: "middle" })}${t(500, 800, 26, "CHAI, AND WHO SAID WHAT", { a: "middle", more: 'letter-spacing="6"' })}`,
  );
const shelf = () => {
  const jar = (x, w, h, fill, lid = 1) =>
    `${rect(x, 430 - h, w, h, "#fff", 22, `stroke="${INK}" stroke-width="8"`)}${fill}${lid ? rect(x + 10, 430 - h - 34, w - 20, 34, INK, 8) : ""}`;
  seed = 9;
  const rice = rep(120, () => {
    const x = rnd(126, 264),
      y = rnd(258, 414);
    return `<path d="M${x.toFixed(0)} ${y.toFixed(0)}l${rnd(-9, 9).toFixed(0)} ${rnd(-7, 7).toFixed(0)}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  });
  const lemon = (x, y, r) =>
    at(
      x,
      y,
      `<path d="M-62 0c8-46 42-52 62-52s54 6 62 52c-8 46-42 52-62 52s-54-6-62-52z" fill="#fff" stroke="${INK}" stroke-width="8"/>${line("M62 0l14-4", 8)}${dot(-16, -14, 4)}${dot(8, -26, 4)}${dot(14, 8, 4)}${dot(-12, 20, 4)}`,
      1,
      r,
    );
  return S(
    PALE,
    `${rect(60, 430, 880, 22, INK)}${rect(60, 850, 880, 22, INK)}${jar(106, 180, 250, rice)}${jar(
      330,
      130,
      190,
      rep(5, (i) => line(`M346 ${406 - i * 30}h98`, 6, GREY)),
    )}${at(560, 430, `<path d="M-50 0v-190q0-30 26-50v-60h48v60q26 20 26 50V0z" fill="#fff" stroke="${INK}" stroke-width="8"/>${rect(-28, -322, 56, 26, INK, 6)}<path d="M-46-130h92V-4h-92z" fill="${GREY}"/>${t(0, -54, 34, "Oil", { a: "middle" })}`)}
${rect(680, 250, 46, 180, INK)}${rect(732, 220, 58, 210, "#fff", 0, `stroke="${INK}" stroke-width="8"`)}${at(800, 428, rect(0, -196, 44, 196, GREY), 1, 9)}
${lemon(240, 800, -8)}${lemon(356, 802, 14)}${lemon(300, 716, 4)}${at(690, 850, `<path d="M-190-96h300q0 92-70 92h-160q-70 0-70-92z" fill="${INK}"/>${line("M110-84h190", 20, INK)}`)}
<g opacity=".999">${line("M90 300c-10-140 210-170 222-20s-30 180-110 176S92 400 90 300", 6, INK)}${line("M470 260c0-190 190-190 190 0s-40 200-96 198-94-70-94-198", 6, INK)}${line("M150 760c0-130 300-140 306 10s-60 110-160 108-146-40-146-118", 6, INK)}</g>
${t(70, 560, 66, "Lemon rice. Twenty minutes.", { f: "cav" })}`,
  );
};
const outfit = () => {
  const shirt = `<path d="M-60-200l-120 50-60 130 84 40 26-56v300h260V-36l26 56 84-40-60-130-120-50q-60 60-120 0z" fill="#fff" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>${line("M-60-200l34 66 26-34 26 34 34-66", 8, INK)}${line("M0-168V264", 5, INK)}${rep(5, (i) => dot(14, -100 + i * 78, 7, INK))}`;
  const legs = (fill) =>
    `<path d="M-110 0h220l34 420h-112L0 130l-32 290h-112z" fill="${fill}" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>${line("M-112 42h224", 6, fill === INK ? "#fff" : INK)}`;
  return S(
    PALE,
    `<defs><pattern id="chk" width="56" height="56" patternUnits="userSpaceOnUse"><path fill="#fff" d="M0 0h56v56H0z"/><path fill="${INK}" d="M0 0h28v28H0zM28 28h28v28H28z"/></pattern></defs>${at(300, 300, shirt, 0.92)}${at(250, 560, legs("url(#chk)"), 0.86, -4)}${at(700, 500, legs(INK), 1.02, 5)}
${line("M96 590L420 900M420 590L96 900", 16, INK)}${line("M96 590L420 900M420 590L96 900", 7, "#fff")}${t(590, 250, 66, "These.", { f: "cav" })}${line("M640 280c30 60 40 110 36 170M646 420l30 34 26-38", 6, INK)}`,
  );
};
const index = () =>
  S(
    INK,
    `${[2, 1].map((i) => at(150 + i * 26, 250 - i * 64, `<path d="M0 40h${i === 2 ? 420 : 200}l16-40h180l16 40h${i === 2 ? 68 : 288}v500H0z" fill="${i === 2 ? "#4a4a4f" : "#9a9aa0"}"/>${t(i === 2 ? 526 : 306, 32, 32, i === 2 ? "Places" : "Work", { a: "middle", c: i === 2 ? "#fff" : INK })}`)).join("")}
${at(
  150,
  250,
  `<path d="M0 40h24l16-40h180l16 40h464v520H0z" fill="#fff"/><g fill="${INK}" color="${INK}">${t(130, 34, 32, "People", { a: "middle" })}${t(56, 190, 130, "Meera", { f: "serif" })}${[
    ["Your sister", "Forget"],
    ["Birthday, 4 May", "Forget"],
    ["Doesn’t eat mushrooms", "Forget"],
  ]
    .map(([a, b], i) => `${line(`M56 ${246 + i * 88}h588`, 2, GREY)}${t(56, 302 + i * 88, 38, a, { w: 500 })}${t(644, 302 + i * 88, 32, b, { w: 500, c: MID, a: "end" })}`)
    .join("")}</g>`,
)}`,
  );
const receipt = () => {
  const L = [
    ["2  Paneer tikka", "640"],
    ["1  Dal makhani", "420"],
    ["2  Biryani", "980"],
    ["8  Naan", "480"],
    ["4  Lassi", "480"],
    ["4  Kulfi", "360"],
  ];
  return S(
    INK,
    at(
      210,
      60,
      `<path d="M0 0${rep(20, (i) => `l14.5 ${i % 2 ? 16 : -16}`)}l0 0${"h290"}V860${rep(40, (i) => `l-14.5 ${i % 2 ? -16 : 16}`)}z" fill="#fff"/><g fill="${INK}" color="${INK}">${t(290, 106, 70, "The Old Mill", { f: "serif", a: "middle" })}${t(290, 150, 26, "Table 7, Friday", { f: "mono", a: "middle" })}${L.map(([a, b], i) => t(50, 232 + i * 48, 31, a, { f: "mono" }) + t(530, 232 + i * 48, 31, b, { f: "mono", a: "end" })).join("")}${line("M50 512h480", 3, INK, 'stroke-dasharray="10 12"')}${t(50, 570, 38, "Total", { f: "mono" })}${t(530, 570, 38, "3,360", { f: "mono", a: "end" })}${rect(50, 612, 480, 196, INK, 12)}${t(290, 690, 34, "Four of you", { a: "middle", c: "#fff", w: 500 })}${t(290, 772, 80, "840 each", { f: "serif", a: "middle", c: "#fff" })}</g>`,
      1,
      -3,
    ),
  );
};
const stock = () => {
  const lamp = (c) => `<path d="M-30 4q30 34 60 0l8-10h-76z" fill="${c}"/><path d="M0-14c-12-14-4-24 0-34 4 10 12 20 0 34z" fill="${c}"/>`,
    boxy = (c) => `<path d="M-24-30h48v44h-48z" fill="${c}"/><path d="M0-30v44" stroke="${PALE}" stroke-width="5"/>`;
  return S(
    PALE,
    `${t(70, 130, 40, "Brass lamps")}${t(930, 130, 90, "42", { f: "serif", a: "end" })}${rep(42, (i) => at(108 + (i % 14) * 60.5, 210 + Math.floor(i / 14) * 76, lamp(INK), 0.78))}
${line("M70 436h860", 2, GREY)}${t(70, 514, 40, "Box of four")}${t(930, 524, 90, "18", { f: "serif", a: "end" })}${rep(18, (i) => at(108 + (i % 14) * 60.5, 594 + Math.floor(i / 14) * 70, boxy(INK), 0.86))}
${rect(40, 740, 920, 210, INK, 28)}${t(80, 832, 40, "Wicks", { c: "#fff" })}${t(920, 850, 90, "3", { f: "serif", a: "end", c: "#fff" })}${rep(14, (i) => `<path d="M${104 + i * 48} 912v-36" stroke="${i < 3 ? "#fff" : "#4a4a4f"}" stroke-width="9" stroke-linecap="round"/>`)}`,
  );
};
const wheel = () => {
  const c = 500,
    N = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
  const pl = [
    ["Sun", 18, 26],
    ["Moon", 96, 22],
    ["Mars", 143, 13],
    ["Venus", 214, 15],
    ["Saturn", 262, 19],
    ["Mercury", 318, 11],
  ];
  const at2 = (a, r) => P(c, c, r, a);
  return S(
    INK,
    `${[440, 360, 190].map((r, i) => `<circle cx="500" cy="500" r="${r}" fill="none" stroke="#fff" stroke-width="${i ? 3 : 7}"/>`).join("")}${rep(72, (i) => {
      const [a, b] = [at2(i * 5, 440), at2(i * 5, i % 6 ? 426 : 360)];
      return `<path d="M${a.map((v) => v.toFixed(1)).join(" ")}L${b.map((v) => v.toFixed(1)).join(" ")}" stroke="#fff" stroke-width="3"/>`;
    })}${rep(12, (i) => {
      const [a, b] = [at2(i * 30, 360), at2(i * 30, 190)],
        [x, y] = at2(i * 30 + 15, 393);
      return `<path d="M${a.map((v) => v.toFixed(1)).join(" ")}L${b.map((v) => v.toFixed(1)).join(" ")}" stroke="#55555a" stroke-width="2"/>${t(x, y + 14, 42, N[i], { f: "serif", a: "middle" })}`;
    })}${[
      [0, 2],
      [2, 4],
      [4, 0],
      [1, 5],
      [1, 3],
    ]
      .map(
        ([a, b]) =>
          `<path d="M${at2(pl[a][1], 190)
            .map((v) => v.toFixed(1))
            .join(" ")}L${at2(pl[b][1], 190)
            .map((v) => v.toFixed(1))
            .join(" ")}" stroke="#fff" stroke-width="3" opacity=".7"/>`,
      )
      .join("")}${pl
      .map(([n, a, r]) => {
        const [x, y] = at2(a, 262);
        return `${dot(x.toFixed(1), y.toFixed(1), r, "#fff")}${n === "Saturn" ? `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="36" ry="9" fill="none" stroke="#fff" stroke-width="5" transform="rotate(-20 ${x.toFixed(1)} ${y.toFixed(1)})"/>` : ""}${n === "Moon" ? dot((x + 11).toFixed(1), (y - 6).toFixed(1), 19, INK) : ""}${t(x.toFixed(1), (y + r + 36).toFixed(1), 28, n, { a: "middle", w: 500 })}`;
      })
      .join("")}`,
  );
};
const allowance = () => {
  const parts = [
    ["You", 46, INK],
    ["Maa", 12, "#5a5a60"],
    ["Dev", 9, "#a5a5ab"],
  ];
  let a = 0;
  return S(
    PALE,
    `<circle cx="500" cy="500" r="330" fill="none" stroke="#fff" stroke-width="130"/>${parts
      .map(([n, v, c]) => {
        const d = `<path d="${arc(500, 500, 330, a * 3.6 + 0.8, (a + v) * 3.6 - 0.8)}" fill="none" stroke="${c}" stroke-width="130"/>`,
          [x, y] = P(500, 500, 330, (a + v / 2) * 3.6);
        a += v;
        return d + t(x.toFixed(0), (y + 13).toFixed(0), 36, n, { a: "middle", c: "#fff" });
      })
      .join("")}${t(500, 530, 170, "33%", { f: "serif", a: "middle" })}${t(500, 590, 36, "left this month", { a: "middle", w: 500, c: MID })}`,
  );
};
const redacted = () =>
  S(
    PALE,
    `${rect(90, 130, 820, 740, "#fff", 28)}${rep(3, (i) => dot(136 + i * 36, 176, 10, GREY))}${line("M90 222h820", 2, GREY)}${[
      ["Name", "Nisha"],
      ["Shop", "Rose Villa Lamps"],
    ]
      .map(([a, b], i) => t(140, 308 + i * 84, 34, a, { w: 500, c: MID }) + t(860, 308 + i * 84, 38, b, { a: "end" }))
      .join("")}
${["Password", "Card", "Balance", "Doctor"].map((a, i) => t(140, 476 + i * 84, 34, a, { w: 500, c: MID }) + rect(860 - [300, 420, 220, 360][i], 436 + i * 84, [300, 420, 220, 360][i], 56, INK, 6)).join("")}${t(500, 812, 32, "X0 sees this much", { a: "middle", w: 500, c: MID })}`,
  );

/* ---- your day ---- */
const dayline = () => {
  const y = (h) => 120 + (h - 9) * 68;
  const b = (from, to, s, c, k = PALE, x = 160, w = 780) => `${rect(x, y(from) + 3, w, (to - from) * 68 - 6, c, 10)}${t(x + 24, y(from) + 44, 34, s, { c: k })}`;
  return S(
    "#fff",
    `${t(60, 80, 46, "Tuesday", { w: 600 })}${rep(13, (i) => `${line(`M160 ${y(9 + i)}H940`, 2, "#e4e4e7")}${t(128, y(9 + i) + 10, 28, String(((9 + i - 1) % 12) + 1), { a: "end", w: 500, c: MID })}`)}
${b(9, 9.9, "Standup", "#dcdce0", INK)}${b(11, 12, "Dentist", INK, "#fff", 160, 372)}${`<rect x="548" y="${y(11.5) + 5}" width="388" height="96" rx="10" fill="none" stroke="${MID}" stroke-width="3" stroke-dasharray="9 10"/>${t(572, y(11.5) + 46, 32, "Design review", { c: MID, w: 500 })}`}${b(14.5, 15.9, "Design review", "#dcdce0", INK)}${b(17.5, 18.5, "Gym fits here", INK)}${b(20, 21, "Dinner at Maa’s", "#dcdce0", INK)}
${line(`M760 ${y(13) + 8}V${y(14.5) - 16}`, 5, INK)}${line(`M738 ${y(14.5) - 40}l22 24 22-24`, 5, INK)}`,
  );
};
const notice = () =>
  S(
    "#2a2a2d",
    `${paper(190, 130, 600, 740, `${line("M60 70h480", 8, INK)}${t(300, 140, 40, "HILLTOP SCHOOL", { a: "middle", more: 'letter-spacing="5"' })}${line("M60 176h480", 3, INK)}${t(300, 320, 130, "Annual", { f: "serif", a: "middle" })}${t(300, 430, 130, "Day", { f: "serif", a: "middle" })}${t(300, 520, 40, "Friday, 20 February", { a: "middle" })}${t(300, 572, 36, "9 AM, main hall", { a: "middle", w: 500 })}${line("M200 612h200", 3, INK)}${t(300, 666, 34, "Costumes by the 13th", { a: "middle", w: 500 })}`, 3)}
${[
  [70, 70, 1, 1],
  [930, 70, -1, 1],
  [70, 930, 1, -1],
  [930, 930, -1, -1],
]
  .map(([x, y, a, b]) => line(`M${x} ${y + 90 * b}V${y}H${x + 90 * a}`, 10, "#fff"))
  .join("")}`,
  );
/* a voice: bars round a middle line */
const speaking = (x, y, w, gap, hs, c = "#fff") =>
  hs
    .map(
      (h, i) => `<rect class="voice" x="${x - ((hs.length - 1) / 2) * (w + gap) + i * (w + gap) - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${w / 2}" fill="${c}"/>`,
    )
    .join("");
const ringing = () =>
  S(
    INK,
    `${[430, 330].map((r, i) => `<circle cx="500" cy="430" r="${r}" fill="${["#151517", "#222226"][i]}"/>`).join("")}${t(500, 120, 40, "X0 is calling", { a: "middle", w: 500 })}${t(500, 760, 64, "Your flight is at six.", { f: "serif", a: "middle" })}${visor(170, 830, 310, "Answer", 0)}${rect(520, 830, 310, 92, "#2a2a2e", 24)}${t(675, 890, 36, "I’m up", { a: "middle", c: "#fff" })}${speaking(500, 430, 30, 24, [70, 130, 230, 320, 210, 290, 160, 100, 56])}`,
  );
const pills = () =>
  S(
    PALE,
    at(
      210,
      70,
      `${rect(14, 22, 580, 860, "#000", 44, 'opacity=".12"')}${rect(0, 0, 580, 860, "#fff", 44)}${t(290, 92, 44, "Nine, every night", { a: "middle" })}${[
        "M",
        "T",
        "W",
        "T",
        "F",
        "S",
        "S",
      ]
        .map((d, i) => {
          const y = 176 + i * 94;
          const one = (x, out) =>
            out
              ? `<circle cx="${x}" cy="${y}" r="34" fill="#e4e4e7"/>${line(`M${x - 20} ${y - 8}l16 12 12-22 12 30`, 5, "#a5a5ab")}`
              : `<circle cx="${x}" cy="${y}" r="34" fill="${INK}"/><path d="M${x - 18} ${y - 12}q10-12 24-10" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>`;
          return `${t(70, y + 14, 38, d, { a: "middle", w: 500, c: MID })}${one(200, 1)}${one(320, i < 4)}${one(440, 0)}`;
        })
        .join("")}`,
      1,
      -4,
    ),
  );
const bill = () =>
  S(
    PALE,
    paper(
      170,
      90,
      660,
      820,
      `${t(56, 100, 40, "Electricity")}${t(604, 100, 32, "January", { a: "end", w: 500, c: MID })}${line("M56 134h548", 3, INK)}${t(56, 330, 190, "2,140", { f: "serif" })}${t(56, 384, 34, "Due on the 14th", { w: 500, c: MID })}
${[62, 70, 58, 84, 120, 156, 148, 110, 90, 74, 66, 88].map((h, i) => rect(56 + i * 46.5, 640 - h * 1.1, 34, h * 1.1, i === 11 ? INK : "#dcdce0", 4)).join("")}${t(56, 686, 28, "Feb", { w: 500, c: MID })}${t(604, 686, 28, "Jan", { a: "end", w: 500, c: MID })}${visor(56, 716, 200, "Pay")}`,
      2,
    ),
  );
const week = () =>
  S(
    INK,
    `${t(70, 104, 40, "Your week", { w: 500, c: "#a8a8ae" })}${t(60, 420, 360, "14", { f: "serif" })}${t(400, 416, 46, "things done")}${[3, 1, 4, 2, 3, 1, 0].map((n, i) => `${rep(4, (k) => dot(112 + i * 129, 800 - k * 78, 27, k < n ? "#fff" : "#2a2a2e"))}${t(112 + i * 129, 900, 34, "MTWTFSS"[i], { a: "middle", w: 500, c: "#a8a8ae" })}`).join("")}`,
  );
const front = () => {
  const col = (x, y, n, w = 250) => rep(n, (i) => rect(x, y + i * 24, i === n - 1 ? w * 0.6 : w, 9, "#c4c4c9"));
  return S(
    PALE,
    paper(
      90,
      70,
      820,
      980,
      `${t(410, 120, 120, "The Morning", { f: "serif", a: "middle" })}${line("M40 152h740M40 162h740", 3, INK)}${t(40, 204, 26, "Five today. Start here.", { w: 500 })}${t(780, 204, 26, "8:00 AM", { a: "end", w: 500 })}${line("M40 226h740", 2, INK)}
${t(40, 316, 76, "A phone battery that", { f: "serif" })}${t(40, 392, 76, "lasts a week", { f: "serif" })}${rect(40, 430, 480, 300, INK)}${at(280, 580, `${rect(-130, -62, 240, 124, "none", 22, 'stroke="#fff" stroke-width="12"')}${rect(116, -26, 22, 52, "#fff", 6)}${rep(4, (i) => rect(-108 + i * 52, -40, 40, 80, "#fff", 6))}`)}${col(548, 438, 12, 232)}${col(40, 762, 7, 226)}${col(294, 762, 7, 226)}${t(548, 790, 40, "Rain by four", { f: "serif" })}${col(548, 812, 5, 232)}`,
      -2,
    ),
  );
};
const map = (pins = "") => {
  seed = 21;
  const blocks = rep(8, (r) =>
    rep(8, (c) => {
      const x = -60 + c * 140,
        y = -40 + r * 132;
      return rnd() < 0.16
        ? `<rect x="${x}" y="${y}" width="118" height="110" rx="8" fill="#dcdce0"/>${rep(5, () => dot((x + rnd(20, 98)).toFixed(0), (y + rnd(20, 90)).toFixed(0), 9, "#b9b9bf"))}`
        : rnd() < 0.35
          ? `${rect(x, y, 54, 110, "#fff", 8)}${rect(x + 64, y, 54, 50, "#fff", 8)}${rect(x + 64, y + 60, 54, 50, "#fff", 8)}`
          : rect(x, y, 118, 110, "#fff", 8);
    }),
  );
  return `<g transform="rotate(-12 500 500)">${blocks}</g><path d="M-20 820C200 700 330 860 560 800s300-160 480-120v90c-180-30-260 60-470 120S180 830-20 920z" fill="#b9b9bf"/>${pins}`;
};
const pin = (x, y, s, dark = 1) =>
  `<path d="M${x} ${y}c-60-70-78-96-78-136a78 78 0 0 1 156 0c0 40-18 66-78 136z" fill="${dark ? INK : "#fff"}" ${dark ? "" : `stroke="${INK}" stroke-width="6"`}/>${t(x, y - 122, 40, s, { a: "middle", c: dark ? "#fff" : INK })}`;
const dentist = () =>
  S(
    "#e9e9ec",
    map(
      `${line("M170 690L236 560 400 596 470 300 640 336", 12, INK, 'stroke-dasharray="2 24"')}${dot(170, 690, 22, "#fff", `stroke="${INK}" stroke-width="12"`)}${pin(640, 336, "4:30")}${rect(430, 380, 420, 130, "#fff", 24)}${t(462, 434, 36, "12, Hill Road", { c: INK })}${t(462, 482, 32, "Second floor, 11 minutes", { w: 500, c: MID })}`,
    ),
  );
const month = () =>
  S(
    PALE,
    `${t(70, 130, 46, "January")}${t(930, 130, 90, "64 done", { f: "serif", a: "end" })}${"MTWTFSS"
      .split("")
      .map((d, i) => t(118 + i * 128, 216, 32, d, { a: "middle", w: 500, c: MID }))
      .join("")}${rep(31, (i) => {
      const k = i + 3,
        x = 118 + (k % 7) * 128,
        y = 300 + Math.floor(k / 7) * 132,
        n = [2, 1, 0, 3, 4, 2, 3, 1, 0, 2, 4, 3, 2, 3, 2, 0, 1, 3, 4, 2, 3, 2, 1, 0, 3, 4, 2, 3, 2, 1, 1][i];
      return (
        rect(x - 54, y - 54, 108, 108, ["#fff", "#dcdce0", "#a5a5ab", "#5a5a60", INK][n], 18) + t(x, y + 12, 34, String(i + 1), { a: "middle", w: 500, c: n > 1 ? "#fff" : INK })
      );
    })}`,
  );
const fridge = () =>
  S(
    "#d9d9dd",
    `${line("M0 150h1000", 4, "#b9b9bf")}${rect(70, 30, 34, 90, "#fff", 12)}${rect(70, 190, 34, 300, "#fff", 12)}${paper(
      250,
      210,
      540,
      690,
      `${rep(9, (i) => line(`M40 ${146 + i * 64}h460`, 2, "#dcdce0"))}${[
        ["Rice", 1],
        ["Milk, two", 0],
        ["Lemons", 0],
        ["Candles, nine", 0],
        ["Not the cheap ghee", 0],
        ["Batteries", 0],
        ["Something nice for Dadi", 0],
      ]
        .map(([s, x], i) => t(56, 136 + i * 76, 62, s, { f: "cav", c: x ? "#a5a5ab" : INK }) + (x ? line(`M50 ${116 + i * 76}h110`, 5, "#a5a5ab") : ""))
        .join("")}`,
      -3,
    )}${dot(510, 212, 34, INK)}<path d="M494 196q12-12 28-8" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>${dot(800, 860, 30, INK)}${at(840, 330, `<path d="M0-60l18 42 46 4-35 30 11 45L0 37l-40 24 11-45-35-30 46-4z" fill="${INK}"/>`)}`,
  );
const widgets = () =>
  S(
    "#2a2a2d",
    `${rect(60, 60, 400, 400, "#fff", 72)}<g fill="${INK}">${t(110, 150, 34, "Next", { w: 500, c: MID })}${t(106, 270, 110, "11:00", { f: "serif" })}${t(110, 340, 38, "Dentist")}${t(110, 394, 32, "Indiranagar", { w: 500, c: MID })}</g>
${rect(500, 60, 440, 400, INK, 72)}${t(550, 160, 38, "Who picks up", { c: "#fff" })}${t(550, 212, 38, "Kabir at four?", { c: "#fff" })}${visor(548, 320, 170, "I will", 0)}${t(748, 380, 36, "Ask Dev", { c: "#a8a8ae", w: 500 })}
${rect(60, 500, 880, 440, "#fff", 72)}<g fill="${INK}">${[
      ["9:00", "Standup"],
      ["11:00", "Dentist"],
      ["2:30", "Design review"],
      ["8:00", "Dinner at Maa’s"],
    ]
      .map(([a, b], i) => `${i ? line(`M110 ${512 + i * 102}H890`, 2, "#e4e4e7") : ""}${t(110, 582 + i * 100, 36, a, { w: 500, c: MID })}${t(260, 582 + i * 100, 38, b)}`)
      .join("")}</g>`,
  );

/* ---- out and about ---- */
const pass = () => {
  seed = 5;
  let x = 0;
  const bars = rep(44, () => {
    const w = rnd(3, 11);
    x += w + rnd(4, 9);
    return rect((x - w).toFixed(1), 0, w.toFixed(1), 110, INK);
  });
  return S(
    INK,
    at(
      190,
      60,
      `<path d="M40 0h540q40 0 40 40v520a34 34 0 0 0 0 68v212q0 40-40 40H40q-40 0-40-40V628a34 34 0 0 0 0-68V40Q0 0 40 0z" fill="#fff"/><g fill="${INK}" color="${INK}">${t(50, 86, 34, "Delhi", { w: 500, c: MID })}${t(570, 86, 34, "Goa", { w: 500, c: MID, a: "end" })}${t(44, 216, 150, "DEL", { f: "serif" })}${t(576, 216, 150, "GOI", { f: "serif", a: "end" })}${line("M276 168h66M322 148l22 20-22 20", 6, INK)}
${[
  ["Monday", "12 January"],
  ["Leaves", "6:40 AM"],
  ["Gate", "23B"],
  ["Seats", "14A, 14B"],
]
  .map(([a, b], i) => t(i % 2 ? 340 : 50, 316 + Math.floor(i / 2) * 120, 30, a, { w: 500, c: MID }) + t(i % 2 ? 340 : 50, 364 + Math.floor(i / 2) * 120, 42, b))
  .join("")}${line("M48 594h524", 4, GREY, 'stroke-dasharray="4 16"')}<g transform="translate(50 680) scale(${(520 / x).toFixed(3)} 1)">${bars}</g></g>`,
      1,
      4,
    ),
  );
};
const stays = () => {
  const wave = rep(9, (r) => line(`M${-40 + (r % 2) * 40} ${640 + r * 44}${rep(14, () => "q20-18 40 0t40 0")}`, 5, "#fff", 'opacity=".55"'));
  return S(
    "#e9e9ec",
    `<path d="M0 560C200 500 320 620 520 570s320-90 480-40v470H0z" fill="#fff"/><path d="M0 610C200 550 320 670 520 620s320-90 480-40v420H0z" fill="${INK}"/><g opacity=".5">${wave}</g>
${line("M-20 330C240 260 420 380 1020 240", 26, "#fff")}${line("M640 310L600 590", 18, "#fff")}${line("M240 300L150 590", 18, "#fff")}${rep(7, (i) => at(90 + i * 138, 480 + (i % 3) * 18, `${line("M0 0q6-40-4-74", 7, MID)}${[-60, -20, 20, 60].map((a) => `<path d="M-4-74q${a * 0.5}-36 ${a}-6" fill="none" stroke="${MID}" stroke-width="8" stroke-linecap="round"/>`).join("")}`, 0.8))}
${pin(640, 470, "4")}${pin(250, 296, "9", 0)}${pin(850, 268, "22", 0)}${rect(450, 700, 400, 130, "#fff", 24)}${t(482, 754, 36, "Shanti Residence", { c: INK })}${t(482, 802, 32, "4 minutes to the sea", { w: 500, c: MID })}`,
  );
};
const packing = () => {
  const s = `stroke="${INK}" stroke-width="8" stroke-linejoin="round"`;
  const tee = (c) => `<path d="M-40-90l-70 34-34 74 54 24 14-30V96H76V12l14 30 54-24-34-74-70-34Q0-60-40-90z" fill="${c}" ${s}/>`;
  const ok = (x, y, done) =>
    done ? `${dot(x, y, 24, INK)}${line(`M${x - 10} ${y}l8 9 14-18`, 6, "#fff")}` : `<circle cx="${x}" cy="${y}" r="21" fill="#fff" stroke="${GREY}" stroke-width="6"/>`;
  return S(
    PALE,
    `${rep(4, (i) => at(150 + i * 40, 190 + i * 14, tee(i % 2 ? GREY : "#fff"), 0.82))}${at(560, 200, `<path d="M0-120q50 0 56 50l50 60v160h-212V-10l50-60q6-50 56-50z" fill="${INK}"/>${line("M0-64V150", 5, "#fff")}<circle cx="0" cy="-74" r="26" fill="${PALE}"/>`)}${at(820, 200, `${rect(-90, -70, 180, 130, "#fff", 14, s)}${line("M-60-30h80M-60 0h120M-60 28h60", 7, GREY)}`, 1, -8)}
${at(190, 540, `<circle cx="-62" cy="0" r="56" fill="${INK}"/><circle cx="78" cy="0" r="56" fill="${INK}"/>${line("M-10-14q18-16 36 0M-116-14l-26-34M132-14l26-34", 8, INK)}`)}${at(510, 540, `${rect(-50, -56, 100, 112, "#fff", 18, s)}${line("M-22-56v-30M22-56v-30", 10, INK)}${line("M0 56c0 90 120 20 110 90", 8, INK)}`)}${at(820, 540, `<path d="M-90 70q0-40 20-60l10-80h50l6 50q60 10 90 50v40z" fill="#fff" ${s}/>${line("M-90 70h176", 14, INK)}`)}
${at(200, 850, `${rect(-60, -90, 120, 170, INK, 18)}${rect(-36, -122, 72, 36, GREY, 8)}${t(0, 6, 34, "SPF", { a: "middle", c: "#fff" })}`, 1, 6)}${at(510, 850, `<path d="M0-96c70 0 130 48 140 108H-140C-130-48-70-96 0-96z" fill="#fff" ${s}/>${line("M0 12v66q0 26-26 26t-26-26", 8, INK)}`)}${at(820, 840, `${rect(-60, -100, 120, 200, INK, 20)}${rect(-48, -78, 96, 150, "#fff", 4)}`)}
${[
  [330, 120, 1],
  [660, 90, 0],
  [930, 120, 1],
  [330, 480, 0],
  [650, 470, 0],
  [930, 470, 1],
  [300, 760, 0],
  [670, 760, 0],
  [920, 730, 1],
]
  .map((a) => ok(...a))
  .join("")}`,
  );
};
const hampi = () => {
  const M = "JFMAMJJASOND".split(""),
    heat = [0.34, 0.46, 0.7, 0.9, 1, 0.66, 0.52, 0.5, 0.54, 0.5, 0.36, 0.3];
  return S(
    INK,
    `${t(70, 180, 150, "Hampi", { f: "serif" })}${t(72, 244, 36, "Go when it’s cool", { w: 500, c: "#a8a8ae" })}${M.map((m, i) => {
      const good = [0, 1, 10, 11].includes(i),
        h = heat[i] * 460;
      return rect(70 + i * 73, 860 - h, 56, h, good ? "#fff" : "#2f2f34", 10) + t(98 + i * 73, 920, 34, m, { a: "middle", w: 500, c: good ? "#fff" : "#77777d" });
    }).join("")}${t(930, 180, 40, "Two nights", { a: "end", w: 500 })}${t(930, 234, 36, "Night train to Hospet", { a: "end", w: 500, c: "#a8a8ae" })}`,
  );
};
const parcel = () =>
  S(
    PALE,
    `${rep(17, (r) => rep(17, (c) => dot(60 + c * 55, 60 + r * 55, 4, "#d3d3d8")))}${line("M170 800C180 560 420 700 460 480", 12, INK)}${line("M460 480C490 300 700 420 800 190", 12, GREY, 'stroke-dasharray="2 26"')}${dot(170, 800, 24, INK)}${t(214, 850, 40, "Jaipur")}${t(214, 898, 32, "Left yesterday", { w: 500, c: MID })}
${at(460, 480, `<path d="M0-96l92 46v100L0 96l-92-46V-50z" fill="#fff" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>${line("M-92-50L0-4l92-46M0-4V96M-46-73L46-27v34", 9, INK)}`)}${t(584, 500, 40, "Here, now")}${t(584, 548, 32, "Checked at noon", { w: 500, c: MID })}<circle cx="800" cy="190" r="24" fill="${PALE}" stroke="${INK}" stroke-width="12"/>${t(752, 134, 40, "You", { a: "end" })}${t(752, 180, 32, "Tomorrow, by 9 PM", { a: "end", w: 500, c: MID })}`,
  );

/* ---- writing ---- */
const birthday = () =>
  S(
    PALE,
    `${paper(
      190,
      80,
      620,
      820,
      `${at(
        310,
        330,
        `${[
          [200, 90, INK],
          [150, 84, "#fff"],
          [100, 78, INK],
        ]
          .map(([w, h, c], i) => rect(-w, 60 - i * 80, w * 2, h, c, 10, `stroke="${INK}" stroke-width="8"`))
          .join(
            "",
          )}${rep(7, (i) => `<path d="M${-150 + i * 50} 62q0 34 25 34t25-34" fill="#fff"/>`)}${rep(3, (i) => `${rect(-58 + i * 50, -170, 16, 66, INK)}<path d="M${-50 + i * 50}-178c-16-18-6-32 0-46 6 14 16 28 0 46z" fill="${INK}"/>`)}`,
      )}${t(310, 590, 84, "Thirty looks", { f: "serif", a: "middle" })}${t(310, 670, 84, "suspiciously good", { f: "serif", a: "middle" })}${t(310, 750, 84, "on you.", { f: "serif", a: "middle" })}`,
      -4,
    )}`,
  );
const tone = (i) => () =>
  [
    `<div class="full" style="background:#fff;color:${INK}"><svg viewBox="0 0 800 1000" style="position:absolute;inset:0">${t(64, 110, 32, "Professional", { w: 500, c: MID })}${line("M64 150h672", 3, INK)}${["I’m running", "ten minutes", "behind. Please", "start without", "me."].map((s, k) => t(60, 360 + k * 108, 100, s, { more: 'letter-spacing="-4"' })).join("")}</svg></div>`,
    `<div class="full" style="background:#e9e9ec;color:${INK}"><svg viewBox="0 0 800 1000" style="position:absolute;inset:0">${t(64, 110, 32, "Warm", { w: 500, c: MID })}${["Ten minutes,", "I promise.", "Save me", "a seat?"].map((s, k) => t(60, 380 + k * 140, 150, s, { f: "cav" })).join("")}${line("M64 850c120-30 240-30 330 6", 7, INK)}</svg></div>`,
    `<div class="full" style="background:${INK};color:#fff"><svg viewBox="0 0 800 1000" style="position:absolute;inset:0" fill="currentColor">${t(64, 110, 32, "Pirate", { w: 500, c: "#a8a8ae" })}${t(56, 420, 330, "Arr.", { f: "rozha" })}${t(64, 530, 74, "The tide be against me.", { f: "rozha", more: 'textLength="672" lengthAdjust="spacingAndGlyphs"' })}${t(64, 624, 74, "Ten minutes.", { f: "rozha" })}${rep(4, (r) => line(`M-40 ${760 + r * 64}${rep(11, () => "q20-30 40 0t40 0")}`, 9, "#fff", `opacity="${1 - r * 0.22}"`))}</svg></div>`,
  ][i];
const thanks = () =>
  S(
    INK,
    `${[
      ["धन्यवाद", 70, 190, 128, "hindi"],
      ["Gracias", 560, 180, 110, "serif"],
      ["நன்றி", 600, 362, 100, "tamil"],
      ["Thank you", 64, 350, 120, "serif"],
      ["ありがとう", 70, 560, 104, "jp"],
      ["شكرًا", 930, 590, 150, "arab", "end"],
      ["Merci", 70, 760, 150, "serif"],
      ["Danke", 500, 760, 96, "unb"],
      ["Obrigado", 64, 920, 104, "rozha"],
      ["Asante", 640, 920, 96, "serif"],
    ]
      .map(([s, x, y, z, f, a]) => t(x, y, z, s, { f, a: a || "start", more: f === "arab" ? 'direction="rtl" style="text-anchor:start"' : "" }))
      .join("")}`,
  );
const station = () =>
  S(
    PALE,
    `<path d="M0 640h1000v360H0z" fill="${INK}"/>${line("M0 640h1000", 10, INK)}${at(500, 640, `<path d="M-330 0v-190q0-70 70-70h420q150 0 190 190 10 70-60 70z" fill="${INK}"/>${rep(4, (i) => rect(-280 + i * 108, -206, 82, 84, "#fff", 12))}<path d="M170-206h40q70 10 96 84H170z" fill="#fff"/>${line("M-330-64h650", 8, "#fff")}${rep(4, (i) => dot(-250 + i * 150, 6, 36, "#fff", `stroke="${INK}" stroke-width="14"`))}`)}${line("M120 640V150h110", 10, INK)}${rect(200, 110, 330, 92, INK, 10)}${t(365, 172, 46, "Estación", { a: "middle", c: "#fff" })}
${t(70, 810, 130, "la estación", { f: "serif", c: "#fff" })}${t(74, 890, 44, "स्टेशन", { f: "hindi", c: "#a8a8ae" })}${t(930, 890, 36, "Said right, once", { a: "end", w: 500, c: "#a8a8ae" })}`,
  );
const signoff = () =>
  S(
    PALE,
    paper(
      -80,
      -60,
      900,
      820,
      `${rep(5, (i) => rect(200, 180 + i * 54, [560, 600, 520, 590, 260][i], 12, "#d9d9dd"))}${t(196, 560, 46, "Warmly,", { w: 500 })}${t(190, 690, 170, "Nisha", { f: "cav" })}${line("M200 716c110-20 200-18 290-6", 6, INK)}${t(196, 774, 30, "Rose Villa Lamps, open till nine", { w: 500, c: MID })}`,
      -3,
    ),
  );
const minutes = () =>
  S(
    PALE,
    `${t(70, 250, 250, "47", { f: "serif" })}${t(320, 246, 44, "minutes back")}${t(320, 170, 32, "This week", { w: 500, c: MID })}${[
      ["3 weeks ago", 22],
      ["2 weeks ago", 31],
      ["Last week", 28],
      ["This week", 47],
    ]
      .map(
        ([n, v], i) =>
          `${rect(70, 370 + i * 140, v * 15, 92, i === 3 ? INK : "#d3d3d8", 12)}${t(94, 428 + i * 140, 34, String(v), { c: i === 3 ? "#fff" : INK })}${t(94 + v * 15, 428 + i * 140, 32, n, { w: 500, c: MID })}`,
      )
      .join("")}`,
  );

/* ---- work ---- */
const sorted = () =>
  S(
    PALE,
    `${[
      ["Questions", 6],
      ["Orders", 3],
      ["Billing", 2],
      ["Selling", 11],
    ]
      .map(([n, k], i) => {
        const x = 70 + (i % 2) * 440,
          y = 70 + Math.floor(i / 2) * 440;
        return `${rect(x, y, 420, 420, "#d3d3d8", 20)}${rect(x + 18, y + 18, 384, 300, "#b4b4ba", 10)}${rep(k, (e) => `<g transform="translate(${x + 40 + (e % 2) * 8} ${y + 262 - e * 20})"><rect width="330" height="56" rx="6" fill="#fff" stroke="${INK}" stroke-width="5"/>${e === k - 1 ? line("M6 8l159 34L324 8", 5, INK) : ""}</g>`)}${t(x + 30, y + 386, 38, n)}${t(x + 390, y + 392, 62, String(k), { f: "serif", a: "end" })}`;
      })
      .join("")}`,
  );
const transcript = () => {
  const L = [
    ["N", 520],
    ["A", 400],
    ["N", 0],
    ["A", 460],
    ["D", 300],
    ["N", 420],
  ];
  return S(
    PALE,
    paper(
      110,
      70,
      780,
      900,
      `${t(50, 100, 62, "Launch, 12 January", { f: "serif" })}${L.map(([n, w], i) => {
        const y = 190 + i * 118 + (i > 2 ? 60 : 0);
        return `${dot(82, y, 32, n === "N" ? INK : n === "A" ? "#a5a5ab" : "#dcdce0")}${t(82, y + 12, 32, n, { a: "middle", c: n === "D" ? INK : "#fff" })}${w ? rect(140, y - 20, w, 14, "#dcdce0") + rect(140, y + 10, w * 0.7, 14, "#dcdce0") : `${rect(134, y - 40, 590, 140, INK, 14)}${t(160, y + 12, 42, "Friday for the launch.", { c: "#fff" })}${t(160, y + 68, 42, "No discount before March.", { c: "#fff" })}`}`;
      }).join("")}`,
      2,
    ),
  );
};
const battery = () => {
  const phone = (x, h, c, time, n) =>
    `${rect(x, 150, 330, 640, "#fff", 56, `stroke="${INK}" stroke-width="12"`)}${rect(x + 22, 768 - h, 286, h, c, 34)}${t(x + 165, 768 - h + 96, 84, time, { f: "serif", a: "middle", c: c === INK ? "#fff" : INK })}${t(x + 165, 768 - h + 144, 32, "hours", { a: "middle", w: 500, c: c === INK ? "#fff" : INK })}${t(x + 165, 860, 40, n, { a: "middle" })}`;
  return S(
    PALE,
    `${phone(130, 420, "#dcdce0", "11.6", "The first")}${phone(540, 560, INK, "13.7", "The second")}${t(500, 934, 32, "Two tests agree [1] [2]", { a: "middle", w: 500, c: MID })}`,
  );
};
const clipping = () =>
  S(
    PALE,
    `${paper(
      90,
      60,
      820,
      980,
      `${t(60, 120, 84, "How to apply", { f: "serif" })}${rep(7, (i) => rect(60, 180 + i * 40, [680, 700, 640, 690, 660, 700, 320][i], 13, "#dcdce0"))}${rect(50, 486, 560, 84, "#dcdce0")}${t(60, 546, 46, "Closes 30 June, 5 PM")}${rep(8, (i) => rect(60, 620 + i * 40, [700, 660, 690, 640, 700, 680, 690, 500][i], 13, "#dcdce0"))}`,
      -2,
    )}${line("M120 590c-10-110 560-150 620-50 30 90-130 120-320 122S90 680 130 560", 9, INK)}${t(700, 770, 74, "here", { f: "cav" })}${line("M690 744c-50 0-80-20-96-56M590 716l4-30 28 12", 7, INK)}`,
  );
const slot = () => {
  const B = [
    [0, 0, 2],
    [0, 3, 1],
    [0, 5, 2],
    [1, 1, 3],
    [1, 5, 1],
    [2, 0, 1],
    [2, 2, 2],
    [2, 5, 2],
    [3, 1, 1],
    [3, 3, 3],
    [4, 0, 2],
    [4, 3, 1],
    [4, 4, 1.4],
  ];
  return S(
    PALE,
    `${"Mon,Tue,Wed,Thu,Fri"
      .split(",")
      .map((d, i) => t(150 + i * 176, 100, 34, d, { a: "middle", w: i === 4 ? 600 : 500, c: i === 4 ? INK : MID }))
      .join(
        "",
      )}${rep(8, (i) => line(`M62 ${150 + i * 104}H938`, 2, "#e9e9ec"))}${B.map(([d, h, n]) => rect(70 + d * 176, 154 + h * 104, 160, n * 104 - 8, "#dcdce0", 12)).join("")}${rect(758, 728, 192, 74, INK, 12)}${t(776, 776, 34, "Dev, 3:30", { c: "#fff" })}`,
  );
};

/* ---- sound ---- */
const bars = (n, x, y, w, h, f, c) =>
  rep(n, (i) => {
    const v = Math.max(6, f(i / n) * h),
      s = w / n;
    return rect((x + i * s).toFixed(1), (y - v / 2).toFixed(1), (s * 0.5).toFixed(1), v.toFixed(1), c, 3);
  });
const voice = (u) => Math.abs(Math.sin(u * 31) * Math.sin(u * 9.4 + 0.6) * (0.55 + 0.45 * Math.sin(u * 77))) * (Math.sin(u * 19 + 1) > -0.55 ? 1 : 0.04);
const clean = () => {
  seed = 12;
  return S(
    INK,
    `${t(70, 130, 40, "Before", { w: 500, c: "#a8a8ae" })}${bars(64, 70, 300, 860, 260, (u) => 0.42 + rnd(0, 0.34) + voice(u) * 0.3, "#55555a")}${bars(64, 70, 300, 860, 260, (u) => voice(u) * 0.95, "#fff")}${line("M70 480h860", 2, "#333338")}${t(70, 580, 40, "After")}${bars(64, 70, 750, 860, 300, (u) => voice(u), "#fff")}${t(70, 940, 34, "The fan, gone", { w: 500, c: "#a8a8ae" })}${t(930, 940, 34, "0:42", { a: "end", w: 500, c: "#a8a8ae" })}`,
  );
};
const lanes = () => {
  seed = 30;
  const lane = (y, n, from, to, f, c, k) =>
    `${t(70, y - 76, 34, n, { w: 500, c: "#a8a8ae" })}${rect(70, y - 54, 860, 128, "#1b1b1e", 16)}${rect(70 + from * 43, y - 54, (to - from) * 43, 128, c, 16)}${bars(Math.round((to - from) * 3), 84 + from * 43, y + 10, (to - from) * 43 - 22, 84, f, k)}`;
  return S(
    INK,
    `${rep(5, (i) => t(70 + i * 215, 90, 28, `0:${String(i * 5).padStart(2, "0")}`, { a: i === 4 ? "end" : i ? "middle" : "start", w: 500, c: "#77777d" }))}${lane(240, "Her voice", 1, 8, (u) => voice(u) + 0.1, "#fff", INK)}${lane(460, "Rain", 5, 20, () => 0.25 + rnd(0, 0.5), "#55555a", "#fff")}${lane(680, "Piano", 8, 20, (u) => 0.3 + 0.6 * Math.abs(Math.cos(u * 26)) * (1 - ((u * 8) % 1) * 0.6), "#a5a5ab", INK)}${line("M285 120V780", 6, "#fff")}<path d="M262 104h46v26l-23 24-23-24z" fill="#fff"/>${t(70, 900, 40, "Rain, from five seconds")}`,
  );
};

/* ---- your computer ---- */
const desk = () => {
  seed = 44;
  const file = (x, y, k, r, o = 1) =>
    `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})" opacity="${o}"><path d="M-34-44h48l20 20v68h-68z" fill="#fff"/><path d="M14-44v20h20z" fill="#a5a5ab"/></g>`;
  const folder = (x, n, k) =>
    `${rep(3, (i) => rect(x + 18 + i * 6, 690 - i * 16, 150 - i * 12, 60, ["#fff", "#dcdce0", "#a5a5ab"][i], 4))}<path d="M${x} 720h70l16 20h100v130H${x}z" fill="#3a3a3f"/>${t(x + 93, 916, 34, n, { a: "middle" })}${t(x + 93, 838, 52, String(k), { f: "serif", a: "middle" })}`;
  return S(
    INK,
    `${rep(46, () => file(rnd(70, 930).toFixed(0), rnd(70, 440).toFixed(0), rnd(0.7, 1.05).toFixed(2), rnd(-34, 34).toFixed(0), rnd(0.35, 1).toFixed(2)))}${line("M500 506v70M476 556l24 24 24-24", 6, "#77777d")}${folder(70, "Photos", 94)}${folder(292, "Bills", 41)}${folder(514, "Work", 63)}${folder(736, "Installers", 20)}`,
  );
};
const cv = () =>
  S(
    PALE,
    paper(
      190,
      80,
      640,
      900,
      `${dot(112, 130, 62, INK)}<path d="M62 168q50-60 100 0a62 62 0 0 1-100 0z" fill="#fff"/>${dot(112, 116, 24, "#fff")}${t(206, 128, 72, "Nisha Rao", { f: "serif" })}${t(208, 176, 30, "Ten years of making lamps", { w: 500, c: MID })}${line("M50 236h540", 3, INK)}${[
        ["2024", 380],
        ["2021", 330],
        ["2016", 400],
      ]
        .map(
          ([y, w], i) =>
            t(50, 308 + i * 150, 34, y) +
            rect(190, 282 + i * 150, w, 16, INK) +
            rect(190, 316 + i * 150, w * 0.9, 12, "#dcdce0") +
            rect(190, 342 + i * 150, w * 0.6, 12, "#dcdce0"),
        )
        .join("")}${line("M50 732h540", 2, GREY)}${rep(4, (i) => rect(50, 768 + i * 30, [520, 480, 510, 300][i], 12, "#dcdce0"))}`,
      3,
    ),
  );
const dark = () =>
  S(
    PALE,
    at(
      270,
      70,
      `<defs><clipPath id="scr"><rect width="460" height="900" rx="64"/></clipPath><clipPath id="half"><path d="M460 0V900H0z"/></clipPath></defs><g clip-path="url(#scr)">${[0, 1]
        .map((d) => {
          const [b, f, m, g] = d ? [INK, "#fff", "#85858a", "#232326"] : ["#fff", INK, "#85858a", "#ececef"];
          return `<g ${d ? 'clip-path="url(#half)"' : ""}>${rect(0, 0, 460, 900, b)}${t(44, 120, 60, "Settings", { f: "serif", c: f })}${["Name", "Alerts", "Dark mode", "Language", "Help"].map((s, i) => `${rect(28, 170 + i * 104, 404, 88, g, 20)}${t(54, 226 + i * 104, 34, s, { c: f, w: 500 })}${i === 2 ? `${rect(324, 392, 84, 48, f, 24)}${dot(384, 416, 18, b)}` : line(`M396 ${204 + i * 104}l12 12-12 12`, 5, m)}`).join("")}${rect(28, 740, 404, 92, f, 24)}${t(230, 798, 36, "Save", { a: "middle", c: b })}</g>`;
        })
        .join("")}</g><rect width="460" height="900" rx="64" fill="none" stroke="${INK}" stroke-width="12"/>`,
      1,
    ),
  );
const branch = () =>
  S(
    INK,
    `${line("M70 800H930", 12, "#55555a")}${line("M140 800C210 800 190 420 290 420H710C810 420 790 800 860 800", 12, "#fff")}${[140, 860].map((x) => dot(x, 800, 24, INK, 'stroke="#fff" stroke-width="12"')).join("")}${[
      [330, "2:10", "Red"],
      [490, "2:31", "Fixed"],
      [650, "8:05", "Green"],
    ]
      .map(
        ([x, a, b], i) =>
          `${i ? dot(x, 420, 26, "#fff") : `${dot(x, 420, 26, INK, 'stroke="#fff" stroke-width="12"')}${line(`M${x - 9} 411l18 18M${x + 9} 411l-18 18`, 6, "#fff")}`}${t(x, 350, 34, a, { a: "middle", w: 500, c: "#a8a8ae" })}${t(x, 500, 36, b, { a: "middle" })}`,
      )
      .join("")}${t(70, 150, 120, "While you slept", { f: "serif" })}${t(70, 884, 34, "main", { w: 500, c: "#a8a8ae" })}${t(930, 884, 36, "Your merge", { a: "end" })}`,
  );
const mondays = () =>
  S(
    PALE,
    `${t(70, 130, 46, "Every Monday")}${t(930, 130, 90, "13 of 13", { f: "serif", a: "end" })}${rep(13, (w) =>
      rep(7, (d) => {
        const x = 96 + w * 67.5,
          y = 260 + d * 92;
        return d ? rect(x - 27, y - 27, 54, 54, "#e0e0e4", 10) : `${rect(x - 27, y - 27, 54, 54, INK, 10)}${line(`M${x - 11} ${y}l8 9 14-18`, 6, "#fff")}`;
      }),
    )}${["Jan", "Feb", "Mar"].map((m, i) => t(70 + i * 290, 910, 34, m, { w: 500, c: MID })).join("")}`,
  );
const dials = () =>
  S(
    INK,
    `${[
      ["Disk", 98],
      ["Memory", 62],
      ["Load", 31],
      ["Network", 12],
    ]
      .map(([n, v], i) => {
        const x = 270 + (i % 2) * 460,
          y = 270 + Math.floor(i / 2) * 470;
        return `<path d="${arc(x, y, 150, -130, 130)}" fill="none" stroke="#2a2a2e" stroke-width="30" stroke-linecap="round"/><path d="${arc(x, y, 150, -130, -130 + v * 2.6)}" fill="none" stroke="${i ? "#85858a" : "#fff"}" stroke-width="30" stroke-linecap="round"/>${t(x, y + 32, i ? 96 : 120, String(v), { f: "serif", a: "middle", c: i ? "#a8a8ae" : "#fff" })}${t(x, y + 150, 36, n, { a: "middle", c: i ? "#a8a8ae" : "#fff" })}`;
      })
      .join("")}`,
  );

/* ---- a second set ---- */
const drawer = () =>
  S(
    PALE,
    `${rect(160, 130, 680, 780, INK, 24)}${rect(190, 160, 620, 160, "#2a2a2e", 12)}${rect(190, 700, 620, 180, "#2a2a2e", 12)}${[240, 790].map((y) => rect(440, y - 9, 120, 18, "#fff", 9)).join("")}${rect(190, 350, 620, 320, "#000", 12)}
${at(420, 356, `${rect(0, 0, 200, 250, "#fff", 12)}<g fill="${INK}" color="${INK}"><circle cx="100" cy="108" r="46" fill="none" stroke="${INK}" stroke-width="7"/>${line("M54 108h92M100 62c-30 26-30 66 0 92M100 62c30 26 30 66 0 92", 5, INK)}${t(100, 204, 24, "PASSPORT", { a: "middle" })}</g>`, 1, -7)}${rect(660, 440, 90, 60, "#a5a5ab", 6)}${rect(250, 470, 110, 40, "#85858a", 6)}
<path d="M140 540h720l-26 190H166z" fill="#3c3c41"/>${rect(430, 620, 140, 20, "#fff", 10)}`,
  );
const rota = () =>
  S(
    "#d3d3d8",
    `${rect(70, 90, 860, 800, "#fff", 18, `stroke="${INK}" stroke-width="14"`)}<g fill="${INK}" color="${INK}">${t(130, 220, 92, "The flat", { f: "cav" })}${line("M130 246c90-10 170-10 250 0", 7, INK)}${[
      ["Rent", "1st, four ways"],
      ["Wi-Fi", "Dev"],
      ["Bins", "Arjun"],
      ["Bins", "Arjun (again)"],
      ["Cake", "whoever broke it"],
    ]
      .map(([a, b], i) => t(130, 366 + i * 112, 74, a, { f: "cav" }) + t(400, 366 + i * 112, 74, b, { f: "cav", c: i === 3 ? MID : INK }))
      .join("")}</g>${rect(620, 900, 180, 26, INK, 8)}${rect(660, 872, 100, 28, MID, 6)}`,
  );
const uptime = () => {
  seed = 8;
  return S(
    INK,
    `${t(70, 130, 40, "Your site, 9 to 6", { w: 500, c: "#a8a8ae" })}${t(60, 330, 210, "Up", { f: "serif" })}${t(330, 322, 40, "all day", {})}${rep(36, (i) => {
      const h = 130 + rnd(0, 60) + (i === 25 ? 210 : i === 26 ? 120 : 0);
      return rect(70 + i * 24, 800 - h, 15, h, i === 25 || i === 26 ? "#fff" : "#55555a", 4);
    })}${t(690, 424, 34, "Checkout, 1.2 s", { a: "middle", w: 500 })}${["9", "12", "3", "6"].map((h, i) => t(74 + i * 286, 870, 32, h, { w: 500, c: "#a8a8ae", a: i === 3 ? "end" : "start" })).join("")}`,
  );
};
const gym = () =>
  S(
    PALE,
    `${[
      ["Mon", "Legs", 0],
      ["Wed", "Run, 5 km", 1],
      ["Fri", "Early flight", 2],
      ["Sat", "Arms, moved", 3],
    ]
      .map(([d, n, k], i) => {
        const y = 76 + i * 216;
        const pic = [
          `${line("M-90 0H90", 12)}${[-90, -62, 62, 90].map((x) => rect(x - 9, Math.abs(x) > 80 ? -36 : -56, 18, Math.abs(x) > 80 ? 72 : 112, "currentColor", 6)).join("")}`,
          `<path d="M-96 10l14-50 46 18 30-26 34 34q50 6 66 30v20H-96z"/>${line("M-96 48H96", 9)}`,
          `<path d="M-90 20l180-64-40 40-20 60-34-36-40 20 4-26z"/>`,
          `${line("M-60 0H60", 14)}${[-74, 74].map((x) => rect(x - 18, -46, 36, 92, "currentColor", 10)).join("")}`,
        ][k];
        const off = k === 2;
        return `${rect(70, y, 860, 196, off ? "none" : k === 3 ? INK : "#fff", 24, off ? `stroke="${GREY}" stroke-width="4" stroke-dasharray="12 12"` : "")}<g fill="${k === 3 ? "#fff" : off ? "#a5a5ab" : INK}" color="${k === 3 ? "#fff" : off ? "#a5a5ab" : INK}">${t(116, y + 90, 34, d, { w: 500 })}${t(116, y + 142, 46, n)}${at(780, y + 98, pic)}</g>`;
      })
      .join("")}`,
  );
const thali = () =>
  S(
    INK,
    `${dot(500, 500, 400, "#3a3a3f")}${dot(500, 500, 372, "#d9d9dd")}${[
      [0, "Dal"],
      [58, "Raita"],
      [116, "Paneer"],
      [302, "Pickle"],
    ]
      .map(([a, n], i) => {
        const [x, y] = P(500, 500, 262, a);
        return `${dot(x, y, 84, "#fff", `stroke="${GREY}" stroke-width="6"`)}${dot(x, y, 66, ["#85858a", "#f1f1f3", "#55555a", INK][i])}${i === 2 ? rep(5, (k) => rect(x - 40 + (k % 3) * 28, y - 30 + Math.floor(k / 3) * 32, 24, 24, "#fff", 5)) : ""}${t(x, y + 11, 30, i === 2 ? "" : n, { a: "middle", c: i === 1 ? INK : "#fff" })}`;
      })
      .join(
        "",
      )}${dot(372, 590, 130, "#fff", `stroke="${GREY}" stroke-width="5"`)}${rep(16, (i) => dot(300 + ((i * 47) % 150), 520 + ((i * 71) % 150), 7 + (i % 3) * 3, "#c9c9ce"))}${t(440, 770, 62, "no eggs,", { f: "cav", c: INK })}${t(440, 826, 62, "it’s Tuesday", { f: "cav", c: INK })}`,
  );
const quiet = () =>
  S(
    INK,
    `<circle cx="500" cy="500" r="330" fill="none" stroke="#2a2a2e" stroke-width="90"/><path d="${arc(500, 500, 330, -30, 210)}" fill="none" stroke="#fff" stroke-width="90"/>${rep(
      12,
      (i) => {
        const [x, y] = P(500, 500, 426, i * 30);
        return t(x, y + 12, 34, String(i || 12), { a: "middle", w: 500, c: i === 11 || i === 7 ? "#fff" : "#77777d" });
      },
    )}${t(500, 500, 130, "Quiet", { f: "serif", a: "middle" })}${t(500, 570, 36, "11 to 7", { a: "middle", w: 500, c: "#a8a8ae" })}`,
  );
const subs = () =>
  S(
    PALE,
    `${[
      ["Music", 119, 0],
      ["Films", 649, 0],
      ["Cloud", 130, 0],
      ["News", 199, 0],
      ["Maps, pro", 97, 0],
      ["Gym", 1200, 1],
    ]
      .map(([n, v, x], i) => {
        const a = 70 + (i % 2) * 440,
          b = 70 + Math.floor(i / 2) * 290;
        return `${rect(a, b, 420, 270, x ? INK : "#fff", 28)}${t(a + 36, b + 74, 38, n, { c: x ? "#fff" : INK })}${t(a + 34, b + 218, 110, v.toLocaleString("en-IN"), { f: "serif", c: x ? "#fff" : INK })}${x ? t(a + 384, b + 74, 30, "last used in May", { a: "end", w: 500, c: "#a8a8ae" }) : ""}`;
      })
      .join("")}`,
  );
const hotel = () =>
  S(
    PALE,
    `${rect(0, 800, 1000, 200, GREY)}${at(90, 800, `${rect(0, -360, 220, 360, "#fff", 0, `stroke="${INK}" stroke-width="7"`)}${rep(12, (i) => rect(24 + (i % 3) * 64, -336 + Math.floor(i / 3) * 74, 42, 48, "#d9d9dd"))}`)}${at(700, 800, `<path d="M0 0v-240l110-90 110 90V0z" fill="#fff" stroke="${INK}" stroke-width="7"/>${rep(4, (i) => rect(36 + (i % 2) * 90, -220 + Math.floor(i / 2) * 84, 56, 56, "#d9d9dd"))}${rect(84, -56, 52, 56, "#d9d9dd")}`)}
${at(350, 800, `${rect(0, -520, 300, 520, INK)}${rect(-16, -540, 332, 26, INK)}${rep(15, (i) => rect(32 + (i % 3) * 86, -480 + Math.floor(i / 3) * 78, 62, 50, [1, 5, 6, 9, 11].includes(i) ? "#55555a" : "#fff"))}${rect(110, -84, 80, 84, "#fff")}<path d="M90-84h120l20-30H70z" fill="#fff"/>`)}${t(500, 190, 84, "Harbour House", { f: "serif", a: "middle" })}${t(500, 880, 36, "4 minutes to the beach", { a: "middle" })}${t(500, 930, 34, "No lift", { a: "middle", w: 500, c: "#55555a" })}`,
  );
const plant = () =>
  S(
    PALE,
    `${at(
      500,
      660,
      `<path d="M-110 0h220l-28 220H-82z" fill="${INK}"/>${rect(-128, -30, 256, 54, INK, 8)}${[
        [-60, -130, 200],
        [0, 0, 260],
        [58, 130, 190],
        [-28, -60, 240],
        [30, 70, 230],
      ]
        .map(
          ([a, x, h], i) =>
            `<path d="M${x * 0.1} -30q${x * 0.4} ${-h * 0.5} ${x} ${-h}" stroke="${INK}" stroke-width="8" fill="none"/><path transform="translate(${x} ${-h}) rotate(${a})" d="M0 40C-64 0-44-110 0-150 44-110 64 0 0 40z" fill="${i % 2 ? "#85858a" : INK}"/><path transform="translate(${x} ${-h}) rotate(${a})" d="M0 30V-120" stroke="${PALE}" stroke-width="4"/>`,
        )
        .join("")}`,
    )}${[
      ["Rohan", 1],
      ["Arjun", 0],
      ["Rohan", 0],
    ]
      .map(([n, on], i) => `${rect(110 + i * 270, 896, 240, 72, on ? INK : "#fff", 36)}${t(230 + i * 270, 944, 34, n, { a: "middle", c: on ? "#fff" : INK })}`)
      .join("")}`,
  );
const shoebox = () =>
  S(
    PALE,
    `${at(500, 560, `<path d="M-330-20h660v330h-660z" fill="${INK}"/><path d="M-330-20L-250-120H410L330-20z" fill="#2f2f34"/><path d="M-290-34L-226-106H366L302-34z" fill="#fff"/><path transform="translate(-40 -86) rotate(-6)" d="M-210 50V-60l60-30 50 40q70 40 170 46 110 10 124 46l6 24H-210z" fill="#fff" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/><path transform="translate(-40 -86) rotate(-6)" d="M-210 30H200v28H-210z" fill="${INK}"/>${line("M-130-96l40 44M-100-74l-30 24M-64-82l-34 26", 7, INK)}<path d="M-330-20h660v60h-660z" fill="${INK}"/>${rect(-290, 90, 260, 170, "#fff", 8)}<g fill="${INK}">${t(-264, 146, 34, "Size 9")}${t(-264, 196, 30, "Too small", { w: 500, c: MID })}${t(-264, 236, 30, "Going back", { w: 500, c: MID })}</g>`)}${t(500, 190, 84, "Saturday, 10 to 1", { f: "serif", a: "middle" })}${t(500, 246, 34, "Somebody comes for them", { a: "middle", w: 500, c: MID })}`,
  );
const three = () =>
  S(
    INK,
    `${t(70, 150, 40, "Monday", { w: 500, c: "#a8a8ae" })}${["Photograph the lamps", "Poster, in three sizes", "Message our regulars"].map((s, i) => `${t(64, 356 + i * 226, 170, String(i + 1), { f: "serif", c: "#55555a" })}${t(190, 320 + i * 226, 76, s.split(" ").slice(0, 2).join(" "), { f: "serif" })}${t(190, 394 + i * 226, 76, s.split(" ").slice(2).join(" "), { f: "serif" })}${i < 2 ? line(`M70 ${446 + i * 226}h860`, 2, "#333338") : ""}`).join("")}`,
  );
const label = () =>
  S(
    PALE,
    at(
      110,
      210,
      `${rect(14, 24, 780, 560, "#000", 10, 'opacity=".14"')}${rect(0, 0, 780, 560, "#cfcfd4", 10)}${rect(350, 0, 80, 560, "#bcbcc2")}${rect(70, 80, 560, 380, "#fff", 8)}<g fill="${INK}">${t(106, 146, 32, "To", { w: 500, c: MID })}${["14, Rose Villa", "Third Lane, behind", "the cinema"].map((s, i) => t(104, 226 + i * 74, 62, s, { f: "serif" })).join("")}</g>${at(660, 350, `${line("M-40-60v-60M-62-98l22-24 22 24M30-60v-60M8-98l22-24 22 24", 9, INK)}${line("M-64-40H56", 9, INK)}`)}`,
      1,
      -4,
    ),
  );
const gist = () =>
  S(
    PALE,
    `<g opacity=".8">${paper(
      90,
      50,
      820,
      1000,
      rep(26, (i) => rect(60, 70 + i * 36, [690, 700, 660, 700, 680, 300][i % 6], 11, "#e0e0e4")),
      3,
    )}</g>${rect(150, 270, 700, 460, INK, 28)}${["Ship on Friday.", "The price stays.", "Ravi tells support."].map((s, i) => t(200, 396 + i * 124, 82, s, { f: "serif", c: "#fff" })).join("")}`,
  );
const word = () =>
  S(
    "#fff",
    `${rect(0, 0, 1000, 1000, PALE)}${t(64, 260, 150, "force", { f: "serif" })}${t(64, 400, 150, "majeure", { f: "serif" })}${t(68, 470, 36, "in your contract, page 9", { w: 500, c: MID })}${line("M68 520h864", 3, INK)}${["Something nobody", "could control. A flood,", "say. Then nobody is late."].map((s, i) => t(68, 614 + i * 62, 50, s, { w: 500 })).join("")}${rep(4, (r) => line(`M-40 ${830 + r * 44}${rep(14, () => "q20-26 40 0t40 0")}`, 8, INK, `opacity="${0.35 + r * 0.2}"`))}`,
  );
const teacher = () =>
  S(
    "#1f1f22",
    `<rect x="10" y="10" width="980" height="980" fill="none" stroke="#85858a" stroke-width="20"/>${t(80, 170, 56, "Class 7B", { f: "cav", c: "#a8a8ae" })}${["Lovely effort,", "everyone.", "Ink next time.", "Not pencil."].map((s, i) => t(80, 330 + i * 130, 128, s, { f: "cav" })).join("")}${t(80, 880, 84, "Arjun, I mean you.", { f: "cav", c: "#c9c9ce" })}${line("M84 912c150-16 300-16 470-4", 6, "#c9c9ce")}${rect(740, 940, 110, 24, "#fff", 8)}${rect(870, 940, 60, 24, "#a5a5ab", 8)}`,
  );
const kal = () =>
  S(
    INK,
    `${rect(0, 500, 1000, 500, "#fff")}${t(60, 250, 150, "कल नहीं", { f: "hindi", w: 700 })}${t(60, 430, 150, "आ पाऊँगा", { f: "hindi" })}<g fill="${INK}">${t(60, 740, 190, "Kal nahi", { f: "serif" })}${t(60, 920, 190, "aa paunga", { f: "serif" })}</g>`,
  );
const tag = () =>
  S(
    PALE,
    at(
      130,
      200,
      `${rect(14, 24, 740, 560, "#000", 44, 'opacity=".14"')}${rect(0, 0, 740, 560, INK, 44)}${rect(300, 34, 140, 26, PALE, 13)}${t(370, 140, 44, "Hello, my name is", { a: "middle", c: "#fff" })}${rect(36, 184, 668, 300, "#fff", 10)}${t(370, 376, 190, "Sharvari", { f: "cav", a: "middle", c: INK })}${line("M312 404c40 20 90 20 126-4", 7, INK)}${t(370, 462, 32, "with a V", { a: "middle", w: 500, c: MID })}`,
      1,
      -5,
    ),
  );
const where = () =>
  S(
    PALE,
    `${rect(70, 70, 500, 860, INK, 24)}${t(106, 150, 40, "Chats", { c: "#fff" })}${t(100, 880, 180, "61%", { f: "serif", c: "#fff" })}${rect(590, 70, 340, 510, "#85858a", 24)}${t(626, 150, 40, "Mail", { c: "#fff" })}${t(622, 540, 120, "24%", { f: "serif", c: "#fff" })}${rect(590, 600, 340, 330, "#fff", 24)}${t(626, 680, 40, "Work")}${t(622, 890, 100, "15%", { f: "serif" })}`,
  );
const lost = () =>
  S(
    PALE,
    `${rect(484, 120, 32, 800, INK)}${rect(300, 900, 400, 30, INK, 8)}${[
      [180, 1, "Playa", 430],
      [300, -1, "Museo", 430],
      [420, 1, "Playa, otra vez", 470],
      [540, -1, "¿Hotel?", 360],
    ]
      .map(([y, d, s, w], i) => {
        const x = d > 0 ? 470 : 530 - w;
        return `<path d="${d > 0 ? `M${x} ${y}h${w - 50}l50 46-50 46h${-(w - 50)}z` : `M${x + w} ${y}H${x + 50}l-50 46 50 46H${x + w}z`}" fill="${i % 2 ? "#fff" : INK}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>${t(x + w / 2 + (d > 0 ? -14 : 14), y + 62, 44, s, { a: "middle", c: i % 2 ? INK : "#fff" })}`;
      })
      .join("")}${t(66, 770, 110, "Estoy", { f: "serif" })}${t(66, 870, 110, "perdido.", { f: "serif" })}${t(930, 860, 40, "I’m lost.", { a: "end", w: 500, c: MID })}`,
  );
const waiting = () => {
  const env = (x, y, turn, a, b, dark) =>
    at(
      x,
      y,
      `${rect(12, 22, 680, 380, "#000", 16, 'opacity=".14"')}${rect(0, 0, 680, 380, dark ? INK : "#fff", 16)}${line("M10 14l330 190L670 14", 6, dark ? "#55555a" : GREY)}${t(40, 290, 76, a, { f: "serif", c: dark ? "#fff" : INK })}${t(42, 340, 32, b, { w: 500, c: dark ? "#a8a8ae" : MID })}`,
      1,
      turn,
    );
  return S(
    PALE,
    `${env(210, 90, 4, "“Late, again.”", "A complaint, waits for you", 0)}${env(100, 510, -4, "Refund, ₹649", "Money, waits for you", 1)}`.replace(
      "₹",
      '<tspan class="hindi" font-size="62">₹</tspan>',
    ),
  );
};
const callgrid = () => {
  const head = (x, y, c, k) =>
    `<clipPath id="g${k}"><rect x="${x}" y="${y}" width="415" height="330" rx="26"/></clipPath><g clip-path="url(#g${k})">${rect(x, y, 415, 330, c)}${dot(x + 207, y + 142, 62, ["#fff", "#2a2a2e", "#55555a"][k])}<ellipse cx="${x + 207}" cy="${y + 330}" rx="128" ry="108" fill="${["#fff", "#2a2a2e", "#55555a"][k]}"/>${k === 1 ? `<path d="M${x + 145} ${y + 142}a62 62 0 0 1 124 0v46h-18v-46q-44 0-60-34-10 30-28 34v46h-18z" fill="#0b0b0c"/>` : k === 2 ? `<path d="M${x + 143} ${y + 132}a64 64 0 0 1 128 0q-60 10-128 0z" fill="#fff"/>` : `<path d="M${x + 150} ${y + 118}q56-70 114 0-56-20-114 0z" fill="#0b0b0c"/>`}</g>`;
  const name = (x, y, s, c) => t(x + 24, y + 50, 30, s, { c });
  return S(
    INK,
    `${head(75, 90, "#55555a", 0)}${head(510, 90, "#c9c9ce", 1)}${head(75, 440, "#d9d9dd", 2)}${rect(510, 440, 415, 330, "#1b1b1e", 26, 'stroke="#fff" stroke-width="6"')}${name(75, 90, "Asha", "#fff")}${name(510, 90, "Ravi", INK)}${name(75, 440, "Dev", INK)}${name(510, 440, "X0, for Nisha", "#fff")}${[0, 1, 2].map((i) => dot(400 + i * 100, 870, 34, "#2a2a2e")).join("")}${rect(380, 866, 40, 8, "#fff", 4)}${rect(480, 858, 40, 24, "#fff", 6)}${rect(580, 862, 40, 16, "#fff", 4)}${speaking(717, 622, 13, 11, [34, 62, 112, 74, 128, 88, 50, 28])}`,
  );
};
const lease = () =>
  S(
    PALE,
    `${rep(7, (i) => at(150 + i * 8, 110 - i * 8, `${rect(0, 0, 620, 820, "#fff", 4, 'stroke="#c9c9ce" stroke-width="3"')}`))}${at(
      198,
      62,
      rep(18, (i) => rect(60, 90 + i * 40, [480, 500, 460, 490, 500, 240][i % 6], 11, "#e0e0e4")),
    )}
<path d="M760 790l120 130" stroke="${INK}" stroke-width="46" stroke-linecap="round"/><circle cx="580" cy="590" r="270" fill="#fff" stroke="${INK}" stroke-width="26"/>${["Two months’", "notice, in", "writing."].map((s, i) => t(580, 546 + i * 86, 88, s, { f: "serif", a: "middle" })).join("")}`,
  );
const sky = () => {
  seed = 19;
  return S(
    PALE,
    `${rect(560, 0, 440, 1000, INK)}${dot(270, 420, 120, "#fff", `stroke="${INK}" stroke-width="10"`)}${rep(12, (i) => {
      const a = P(270, 420, 160, i * 30),
        b = P(270, 420, 205, i * 30);
      return line(`M${a.map((v) => v.toFixed(0)).join(" ")}L${b.map((v) => v.toFixed(0)).join(" ")}`, 10, INK);
    })}<path d="M650 460a84 84 0 0 1 20-166 104 104 0 0 1 200 10 80 80 0 0 1 20 156z" fill="#fff"/>${rep(26, () => {
      const x = rnd(640, 930),
        y = rnd(510, 720);
      return line(`M${x.toFixed(0)} ${y.toFixed(0)}l-14 50`, 7, "#fff");
    })}${t(70, 150, 40, "Saturday")}${t(70, 880, 110, "Dry", { f: "serif" })}${t(620, 880, 110, "Rain", { f: "serif", c: "#fff" })}${t(74, 930, 32, "until four", { w: 500, c: MID })}${t(624, 930, 32, "after four", { w: 500, c: "#a8a8ae" })}`,
  );
};
const expenses = () =>
  S(
    PALE,
    `${rect(70, 90, 860, 820, "#fff", 18)}<g fill="${INK}" color="${INK}">${t(110, 176, 46, "Expenses")}${rect(70, 214, 860, 62, "#ececef")}${[
      ["Date", 110, "start"],
      ["What", 340, "start"],
      ["₹", 890, "end"],
    ]
      .map(([s, x, a]) => t(x, 257, 32, s, { w: 500, c: MID, a, f: s === "₹" ? "hindi" : "" }))
      .join("")}${[
      ["11 Jan", "Samosas, six", "90"],
      ["11 Jan", "Auto to work", "120"],
      ["12 Jan", "Auto home", "140"],
      ["12 Jan", "Flowers", "60"],
    ]
      .map(
        ([a, b, c], i) =>
          `${t(110, 344 + i * 88, 36, a, { w: 500, c: MID })}${t(340, 344 + i * 88, 38, b, { w: 500 })}${t(890, 344 + i * 88, 38, c, { a: "end", w: 500 })}${line(`M70 ${372 + i * 88}h860`, 2, "#ececef")}`,
      )
      .join(
        "",
      )}${rect(50, 648, 900, 104, INK, 16)}${t(110, 713, 36, "12 Jan", { w: 500, c: "#a8a8ae" })}${t(340, 713, 40, "Chai", { c: "#fff" })}${t(890, 713, 40, "20", { a: "end", c: "#fff" })}${t(110, 846, 38, "Total")}${t(890, 854, 74, "430", { f: "serif", a: "end" })}</g>`,
  );
const off = () =>
  S(
    INK,
    `<circle cx="500" cy="450" r="290" fill="none" stroke="#2a2a2e" stroke-width="26"/><path d="${arc(500, 450, 290, 0, 300)}" fill="none" stroke="#fff" stroke-width="26" stroke-linecap="round"/>${t(500, 500, 190, "9:58", { f: "serif", a: "middle" })}${t(500, 566, 34, "then good night", { a: "middle", w: 500, c: "#a8a8ae" })}${visor(360, 820, 280, "Cancel", 0)}`,
  );
const sales = () =>
  S(
    PALE,
    `${[
      ["Oct", 21],
      ["Nov", 30],
      ["Dec", 34],
      ["Jan", 38],
      ["Feb", 26],
      ["Mar", 47],
    ]
      .map(([m, v], i) => `${rect(70 + i * 146, 850 - v * 12.5, 124, v * 12.5, i === 5 ? INK : "#d3d3d8", 12)}${t(132 + i * 146, 910, 32, m, { a: "middle", w: 500, c: MID })}`)
      .join(
        "",
      )}${t(862, 240, 90, "47", { f: "serif", a: "middle" })}${line("M640 480c-40-90-90-120-160-130", 6, INK)}${line("M656 452l-14 34-32-18", 6, INK)}${t(70, 300, 70, "the only dip", { f: "cav" })}${t(70, 366, 70, "was February", { f: "cav" })}`,
  );
const pair = () => {
  const lap = (x, y, on, n, s) =>
    at(
      x,
      y,
      `${rect(-240, -290, 480, 300, on ? INK : "#d3d3d8", 22)}${rect(-216, -266, 432, 252, on ? "#fff" : "#c4c4c9", 8)}<path d="M-310 10h620l-24 40h-572z" fill="${on ? INK : "#b4b4ba"}"/>${t(0, -120, 84, n, { f: "serif", a: "middle", c: on ? INK : "#85858a" })}${t(0, -66, 34, s, { a: "middle", w: 500, c: on ? MID : "#85858a" })}`,
    );
  return S(PALE, `${lap(390, 440, 1, "Home", "On")}${lap(640, 860, 0, "Office", "Asleep")}`);
};
const side = () => {
  seed = 31;
  return S(
    INK,
    `${rect(330, 70, 340, 980, "#1b1b1e", 64, 'stroke="#85858a" stroke-width="12"')}${rect(300, 250, 26, 96, "#fff", 10)}${rect(300, 400, 20, 130, "#55555a", 10)}${rect(300, 560, 20, 130, "#55555a", 10)}${[60, 100, 140].map((r, i) => line(arc(296, 298, r, 240, 300), 9, "#fff", `opacity="${1 - i * 0.28}"`)).join("")}${t(500, 210, 32, "Listening", { a: "middle", w: 500, c: "#a8a8ae" })}${bars(18, 380, 420, 240, 190, (u) => 0.15 + 0.85 * Math.abs(Math.sin(u * 9) * Math.cos(u * 23)), "#fff")}${["Call", "the", "school."].map((s, i) => t(500, 660 + i * 92, 92, s, { f: "serif", a: "middle" })).join("")}`,
  );
};

const rename = () =>
  S(
    INK,
    `${["IMG_2047 (3).pdf", "scan0001.pdf", "Untitled-4.pdf"].map((n, i) => `${t(70, 180 + i * 82, 50, n, { f: "mono", c: "#77777d" })}${line(`M66 ${164 + i * 82}h${n.length * 30.5 + 8}`, 5, "#77777d")}`).join("")}${line("M100 424v96M70 492l30 30 30-30", 8, "#fff")}${["March invoice", "Flat agreement", "Dadi’s recipe"].map((n, i) => t(64, 670 + i * 126, 118, n, { f: "serif" })).join("")}`,
  );
const undo = () =>
  S(
    PALE,
    `${line("M300 330H640a180 180 0 0 1 0 360H250", 46, INK)}<path d="M330 190L150 330l180 140z" fill="${INK}"/>${rep(9, (i) => at(330 + (i % 5) * 64, 486 + Math.floor(i / 5) * 76, '<path d="M-20-26h28l12 12v40h-40z" fill="#a5a5ab"/>'))}${t(150, 880, 120, "218, back.", { f: "serif" })}${t(850, 870, 34, "2 seconds", { a: "end", w: 500, c: MID })}`,
  );
const pair2 = () => {
  const v = (u) => voice(u) + 0.06;
  return S(
    PALE,
    `${rect(0, 500, 1000, 500, INK)}${t(70, 190, 120, "her", { f: "serif" })}${t(330, 184, 34, "warm", { w: 500, c: MID })}${bars(48, 70, 350, 860, 190, v, INK)}${t(70, 690, 120, "him", { f: "serif", c: "#fff" })}${t(330, 684, 34, "a little slower", { w: 500, c: "#a8a8ae" })}${bars(26, 70, 850, 860, 220, (u) => v(u * 0.62 + 0.1), "#fff")}`,
  );
};
const swell = () =>
  S(
    INK,
    `${rep(34, (i) => {
      const u = i / 33,
        h = 50 + 600 * u ** 2.6 * (0.72 + 0.28 * Math.sin(i * 2.1)) + 26 * Math.abs(Math.sin(i * 1.3));
      return rect(70 + i * 25.6, 560 - h / 2, 13, h, u > 0.62 ? "#fff" : "#55555a", 6);
    })}${t(70, 920, 34, "While she speaks", { w: 500, c: "#a8a8ae" })}${t(930, 920, 34, "After", { a: "end" })}`,
  );
const parts = () =>
  S(
    PALE,
    `${[
      [70, 250, "Hello", 0],
      [680, 250, "The end", 0],
    ]
      .map(
        ([x, w, n]) =>
          `${rect(x, 560, w, 200, "#fff", 20)}${bars(16, x + 24, 660, w - 44, 130, (u) => voice(u + x / 999) + 0.08, "#a5a5ab")}${t(x + 4, 810, 34, n, { w: 500, c: MID })}`,
      )
      .join(
        "",
      )}<rect x="340" y="560" width="320" height="200" rx="20" fill="none" stroke="#b9b9bf" stroke-width="4" stroke-dasharray="12 12"/>${at(70, 190, `${rect(0, 0, 330, 210, INK, 20)}${bars(22, 26, 105, 290, 150, (u) => voice(u * 0.9 + 0.3) + 0.1, "#fff")}`, 1, -4)}${t(430, 300, 84, "The story", { f: "serif" })}${t(434, 352, 34, "to the front", { w: 500, c: MID })}${line("M500 530C500 440 470 420 420 410M446 384l-32 24 30 28", 7, INK)}`,
  );
const round = () => {
  const seat = (a, n, on) => {
    const [x, y] = P(500, 500, 350, a);
    return on
      ? `${dot(x, y, 92, on)}${t(x, y + 15, 44, n, { a: "middle", c: on === "#fff" ? INK : "#fff" })}`
      : `<circle cx="${x}" cy="${y}" r="88" fill="none" stroke="#a5a5ab" stroke-width="5" stroke-dasharray="14 14"/>${line(`M${x - 24} ${y}h48M${x} ${y - 24}v48`, 7, "#a5a5ab")}`;
  };
  return S(
    PALE,
    `${dot(500, 500, 226, "#fff")}${t(500, 496, 92, "One plan", { f: "serif", a: "middle" })}${t(500, 552, 34, "one allowance", { a: "middle", w: 500, c: MID })}${seat(0, "You", INK)}${seat(72, "Maa", "#55555a")}${seat(144, "Dev", "#85858a")}${seat(216, "", 0)}${seat(288, "", 0)}`,
  );
};
const links = () => {
  const ring = (x, c, o = "") => `<rect x="${x}" y="440" width="230" height="120" rx="60" fill="none" stroke="${c}" stroke-width="30" ${o}/>`;
  return S(
    INK,
    `${[-110, 60].map((x) => ring(x, "#55555a")).join("")}${[570, 740, 910].map((x) => ring(x, "#55555a")).join("")}${ring(230, "#fff")}${ring(400, "#fff")}${t(70, 200, 130, "386 links", { f: "serif" })}${t(74, 262, 38, "checked this morning", { w: 500, c: "#a8a8ae" })}${t(70, 800, 130, "2 dead", { f: "serif" })}${t(74, 862, 38, "already replaced", { w: 500, c: "#a8a8ae" })}`,
  );
};
const sticky = () =>
  S(
    PALE,
    `${at(560, 170, `${rect(0, 0, 340, 340, "#d3d3d8")}${["dark mode", "someday?"].map((s, i) => t(36, 130 + i * 80, 66, s, { f: "cav", c: "#85858a" })).join("")}`, 1, 5)}${at(120, 240, `<path d="M14 24h520v520H14z" fill="#000" opacity=".14"/><path d="M0 0h520v400L400 520H0z" fill="${INK}"/><path d="M520 400H400v120z" fill="#55555a"/>${["remove this", "before launch!!"].map((s, i) => t(50, 190 + i * 100, 88, s, { f: "cav", c: "#fff" })).join("")}${line("M40 166c130-20 250 10 420-6M40 262c150 16 280-18 440-4", 8, "#fff")}`, 1, -6)}${t(930, 860, 92, "Gone.", { f: "serif", a: "end" })}${t(930, 914, 34, "Launch was in March", { a: "end", w: 500, c: MID })}`,
  );

const relay = () =>
  S(
    PALE,
    `${rect(0, 760, 1000, 240, GREY)}${at(70, 690, `<path d="M0 40h560l-22 34H22z" fill="#55555a"/><path d="M8 18h544q10 0 10 11v13H-2V29q0-11 10-11z" fill="${INK}"/>${rect(250, 34, 60, 8, "#85858a", 4)}`)}${t(70, 200, 120, "Lid down.", { f: "serif" })}${t(70, 320, 120, "Work on.", { f: "serif" })}${at(640, 130, `${rect(0, 0, 300, 640, INK, 50)}${rect(14, 14, 272, 612, "#fff", 38)}${rect(108, 30, 84, 20, INK, 10)}<g fill="${INK}" color="${INK}">${t(40, 120, 34, "fix the cart")}${["Plan agreed", "Two files", "38 tests"].map((n, k) => `${dot(54, 188 + k * 76, 16, INK)}${line(`M46 ${189 + k * 76}l6 6 11-13`, 4, "#fff")}${k < 2 ? line(`M54 ${208 + k * 76}v34`, 4, GREY) : ""}${t(88, 199 + k * 76, 30, n, { w: 500 })}`).join("")}</g>${rect(36, 400, 228, 190, "#f1f1f3", 20)}${t(60, 452, 30, "Ready", { c: INK })}${t(60, 492, 25, "Bring it back", { w: 500, c: MID })}${visor(60, 514, 180, "Yes")}`)}`,
  );
export const TILES = {
  relay,
  sign,
  shelf,
  outfit,
  index,
  receipt,
  stock,
  wheel,
  allowance,
  redacted,
  dayline,
  notice,
  ringing,
  pills,
  bill,
  week,
  front,
  dentist,
  month,
  fridge,
  widgets,
  pass,
  stays,
  packing,
  hampi,
  parcel,
  birthday,
  thanks,
  station,
  signoff,
  minutes,
  sorted,
  transcript,
  battery,
  clipping,
  slot,
  clean,
  lanes,
  desk,
  cv,
  dark,
  branch,
  mondays,
  dials,
  drawer,
  rota,
  uptime,
  gym,
  thali,
  quiet,
  subs,
  hotel,
  plant,
  shoebox,
  three,
  label,
  gist,
  word,
  teacher,
  kal,
  tag,
  where,
  lost,
  waiting,
  callgrid,
  lease,
  sky,
  expenses,
  rename,
  undo,
  pair2,
  swell,
  parts,
  round,
  links,
  sticky,
  off,
  sales,
  pair,
  side,
};
export const TONES = [0, 1, 2].map((i) => tone(i)());

export { rep, INK, PALE, GREY, MID, t, line, rect, dot, at, P, arc, bars, voice };
