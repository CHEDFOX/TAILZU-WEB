// The pictures of a day with X0 (scripts/pages/day.mjs): one story, so the first and the last are the same view. 1160 by 1000 points.
import { rep, INK, PALE, GREY, MID, t, line, rect, dot, at, bars, voice } from "./tiles.mjs";

const D = (bg, inner, html = "") =>
  `<div class="full" style="background:${bg};color:${bg === INK ? "#fff" : INK}"><svg viewBox="0 0 1160 1000" style="position:absolute;inset:0;width:100%;height:100%" fill="currentColor">${inner}</svg>${html}</div>`;
const img = (src, x, y, w, more = "") => `<img src="${src[0] === "/" ? "" : "/media/"}${src}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;${more}">`;
const made = (n, x, y, w, more = "") => img(`made/${n}.webp`, x, y, w, `box-shadow:0 0 0 7px #fff,0 26px 50px #0003;${more}`);
const SOFT = "#a8a8ae",
  NIGHT = "#0b0b0c";

/* roofs, tanks and wires: the same town in the morning and at night */
const roofs = (c, lit = "") =>
  `<path d="M0 520V392h90v-46h70v46h60V300h130v92h44v-54h96v54h150v128z" fill="${c}"/><path d="M1160 520V330h-84v-40h-66v40h-40v88H850v-30h-84v132z" fill="${c}"/>${rect(246, 262, 62, 30, c, 6)}${rect(254, 290, 8, 14, c)}${rect(292, 290, 8, 14, c)}${line("M1040 292v-74M1018 236h44M1026 254h28", 5, c)}${line("M350 322Q560 372 766 400", 3, c)}${lit}`;
const row = (y, when, what, { on, done, note } = {}) =>
  `${on ? rect(60, y - 66, 1040, 100, "#fff", 50) : ""}${t(100, y, 38, when, { w: 500, c: on ? MID : SOFT })}${t(310, y, 46, what, { c: on ? INK : done ? SOFT : "#fff" })}${note ? t(1060, y, 36, note, { a: "end", w: 500, c: on ? MID : SOFT }) : ""}${done ? `${line(`M1006 ${y - 16}l16 16 32-34`, 8, "#fff")}` : ""}`;

const morning = () =>
  D(
    "#e6e6ea",
    `${rep(15, (i) => {
      const a = Math.PI + (i + 0.5) * (Math.PI / 15),
        x = 580 + Math.cos(a) * 250,
        y = 500 + Math.sin(a) * 250,
        k = i % 2 ? 1.5 : 1.34;
      return line(`M${x.toFixed(0)} ${y.toFixed(0)}L${(580 + Math.cos(a) * 250 * k).toFixed(0)} ${(500 + Math.sin(a) * 250 * k).toFixed(0)}`, 9, "#fff");
    })}${dot(580, 500, 206, "#fff")}${roofs("#b9b9c0")}`,
    `${img("faces/ochre-a.webp", 440, 268, 280)}<svg viewBox="0 0 1160 1000" style="position:absolute;inset:0" fill="#fff">${rect(0, 500, 1160, 500, NIGHT)}${row(610, "9:00", "Photograph the lamp", { on: 1, note: "Good light" })}${row(714, "10:00", "Poster for the sale")}${row(806, "2:30", "Call with Dev")}${row(898, "Tonight", "Post it everywhere")}</svg>`,
  );

const sizes = () =>
  D(
    "#dcdce1",
    `${rect(0, 900, 1160, 100, "#c4c4ca")}${rect(0, 896, 1160, 6, "#aeaeb5")}`,
    `${made("banner-sale", 470, 96, 620)}${made("poster-sale", 90, 196, 520, "transform:rotate(-3deg);")}<div style="position:absolute;left:700px;top:350px;width:322px;height:610px;border-radius:52px;background:#0b0b0c;padding:16px;box-shadow:0 30px 60px #0005"><img src="/media/made/story-sale.webp" style="width:100%;height:100%;object-fit:cover;border-radius:38px"></div>`,
  );

const letters = () => {
  const env = (x, y, kind) =>
    at(
      x,
      y,
      kind === 2
        ? `${rect(0, 0, 196, 140, INK, 12)}${line("M8 12l90 62 90-62", 5, "#6a6a70")}${t(98, 122, 46, "₹", { f: "hindi", a: "middle", c: "#fff" })}`
        : `${rect(0, 0, 196, 140, "#fff", 12)}${line("M8 12l90 62 90-62", 5, GREY)}${line("M78 104l16 16 30-32", 8, INK)}`,
    );
  const cells = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) cells.push([690 + c * 222, 76 + r * 176]);
  return D(
    PALE,
    `${cells.map(([x, y], i) => env(x, y, i === 2 || i === 5 ? 2 : 1)).join("")}${env(690, 780, 1)}${env(912, 780, 1)}
<path d="M70 560L350 380 630 560V920H70z" fill="#c4c4ca"/>${at(104, 60, `${rect(0, 0, 492, 700, "#fff", 8)}<g fill="${INK}">${t(40, 76, 34, "Asha, from Pune", { w: 500, c: MID })}${["Do you deliver", "here before", "Diwali?"].map((s, i) => t(38, 156 + i * 66, 68, s, { f: "serif" })).join("")}${rect(30, 318, 432, 230, INK, 30)}${["Yes. Two days.", "Shall I keep", "one for you?"].map((s, i) => t(62, 386 + i * 60, 46, s, { c: "#fff" })).join("")}</g>`)}<path d="M70 560l280 176 280-176v360H70z" fill="#fff" stroke="${GREY}" stroke-width="5" stroke-linejoin="round"/>${line("M76 914l216-212M624 914L408 702", 5, GREY)}`,
  );
};

const call = () => {
  const sheet = (x, d, s, more = {}) =>
    `${rect(x, 640, 236, 250, more.on ? "#fff" : "#1f1f22", 20)}${rect(x, 640, 236, 62, more.on ? INK : "#2c2c30", 20, more.on ? 'stroke="#fff" stroke-width="5"' : "")}${t(x + 118, 684, 34, s, { a: "middle", c: "#fff" })}${t(x + 118, 840, 130, d, { f: "serif", a: "middle", c: more.on ? INK : more.off ? "#55555a" : SOFT })}`;
  return D(
    INK,
    `${t(70, 116, 38, "Dev, four minutes in", { w: 500, c: SOFT })}${t(64, 226, 104, "“The boxes land on", { f: "serif" })}${t(64, 332, 104, "Saturday, not Friday.”", { f: "serif" })}
${bars(64, 70, 478, 1020, 150, (u) => 0.1 + voice(u), "#55555a")}${bars(13, 295, 478, 206, 190, (u) => 0.2 + voice(u + 0.2), "#fff")}
${sheet(70, "5", "Thu")}${sheet(331, "6", "Fri")}${sheet(592, "7", "Sat", { off: 1 })}${sheet(853, "8", "Sun", { on: 1 })}${line("M612 720l196 150", 11, "#fff")}${line("M968 604c-96 6-160 70-156 170 6 110 96 150 176 146 92-6 150-76 142-172-8-96-84-150-190-142", 9, "#fff")}${t(592, 956, 36, "The sale", { w: 500, c: SOFT })}${line("M744 944h64M788 928l22 16-22 16", 6, SOFT)}`,
  );
};

const sunday = () =>
  D(
    "#dcdce1",
    "",
    `${made("story-sunday", 770, 70, 300)}${made("banner-sunday", 560, 640, 510)}${made("poster-sunday", 80, 70, 620)}<svg viewBox="0 0 1160 1000" style="position:absolute;inset:0">${line("M112 744c-20 60 50 92 130 88 84-4 122-50 100-94-26-46-210-58-240 10", 11, "#fff")}${[
      [1070, 70],
      [1070, 640],
      [700, 70],
    ]
      .map(([x, y]) => `${dot(x, y, 40, INK, 'stroke="#fff" stroke-width="7"')}${line(`M${x - 16} ${y + 1}l12 12 22-25`, 8, "#fff")}`)
      .join("")}</svg>`,
  );

const checkout = () => {
  const W = [150, 130, 170, 120, 160, 140, 150];
  let x = 70;
  return D(
    INK,
    `${t(64, 160, 130, "9.1", { f: "serif", c: "#77777d" })}${t(232, 160, 38, "seconds, one price at a time", { w: 500, c: "#77777d" })}
${W.map((w, i) => {
  const o = rect(x, 208 + i * 42, w - 6, 30, "#3a3a40", 15);
  x += w;
  return o;
}).join("")}
${line("M70 560h1020", 2, "#2a2a2e")}
${t(52, 830, 330, "0.4", { f: "serif" })}${t(470, 826, 38, "seconds, all at once", { w: 500 })}${W.map((w, i) => rect(470, 612 + i * 24, w * 0.52, 15, "#fff", 8)).join("")}
${line("M76 918l14 14 28-30", 8, "#fff")}${t(140, 932, 38, "All 212 tests pass", { w: 500, c: SOFT })}`,
  );
};

const speakers = () => {
  const cone = (x, y, r, more = "") =>
    `${dot(x, y, r, "#2c2c30")}${dot(x, y, r * 0.9, INK)}${[0.74, 0.6, 0.47].map((k) => `<circle cx="${x}" cy="${y}" r="${r * k}" fill="none" stroke="#2c2c30" stroke-width="5"/>`).join("")}${dot(x, y, r * 0.3, "#3a3a40")}${rep(8, (i) => dot(x + Math.cos((i * Math.PI) / 4) * r * 0.95, y + Math.sin((i * Math.PI) / 4) * r * 0.95, 5, "#85858a"))}${more}`;
  const cab = (x, y, w, h, inner) =>
    `${rect(x, y, w, h, "#1a1a1d", 16, 'stroke="#000" stroke-width="6"')}${rep(4, (i) => dot(x + (i % 2 ? w - 22 : 22), y + (i > 1 ? h - 22 : 22), 7, "#55555a"))}${inner}`;
  const hoot = (x, y) => `${rect(x - 110, y - 46, 220, 92, INK, 12)}${rep(5, (i) => rect(x - 92 + i * 39, y - 32, 26, 64, "#2c2c30", 6))}`;
  return D(
    "#dcdce1",
    `${rect(0, 930, 1160, 70, "#c4c4ca")}${line("M0 60Q290 150 580 84T1160 50", 4, INK)}${[90, 250, 410, 570, 730, 890, 1050].map((x, i) => `${line(`M${x} ${[88, 112, 106, 86, 62, 46, 46][i]}v26`, 4, INK)}${dot(x, [130, 154, 148, 128, 104, 88, 88][i], 17, "#fff", `stroke="${INK}" stroke-width="5"`)}`).join("")}
${cab(60, 560, 320, 380, cone(220, 750, 140))}${cab(780, 560, 320, 380, cone(940, 750, 140))}${cab(390, 690, 380, 250, hoot(580, 758) + rep(3, (i) => cone(480 + i * 100, 872, 42)))}
${cab(80, 270, 280, 280, cone(220, 410, 112))}${cab(800, 270, 280, 280, cone(940, 410, 112))}${cab(390, 212, 380, 468, cone(580, 446, 170))}
${[1, 2, 3].map((i) => line(`M${46 - i * 20} ${700 - i * 26}q${-18} ${26 + i * 26} 0 ${52 + i * 52}M${1114 + i * 20} ${700 - i * 26}q18 ${26 + i * 26} 0 ${52 + i * 52}`, 7, INK, `opacity="${1 - i * 0.25}"`)).join("")}`,
    img("faces/red-a.webp", 452, 318, 256),
  );
};

const night = () =>
  D(
    INK,
    `${rep(26, (i) => dot((i * 313) % 1160, (i * 197) % 290, 2 + (i % 3), "#77777d"))}<path d="M930 70a104 104 0 1 0 82 168 86 86 0 1 1-82-168z" fill="#fff"/>${roofs(
      "#232327",
      `${[
        [30, 420],
        [180, 420],
        [262, 340],
        [306, 340],
        [430, 420],
        [1010, 360],
        [1100, 366],
        [1100, 430],
        [890, 440],
      ]
        .map(([x, y]) => rect(x, y, 22, 30, "#e6e6ea", 3))
        .join("")}`,
    )}`,
    `${img("/asleep.webp", 400, 250, 340)}<svg viewBox="0 0 1160 1000" style="position:absolute;inset:0" fill="#fff">${t(716, 282, 60, "z", { f: "serif", c: SOFT })}${t(756, 232, 84, "z", { f: "serif" })}${rect(0, 500, 1160, 500, "#17171a")}${row(588, "9:00", "Photograph the lamp", { done: 1 })}${row(668, "10:00", "Poster, now for Sunday", { done: 1 })}${row(748, "2:30", "Call with Dev", { done: 1 })}${row(828, "Tonight", "Posted everywhere", { done: 1 })}${row(932, "Friday", "Electricity bill", { on: 1, note: "I’ll remind you at ten" })}</svg>`,
  );

export const DAYS = { morning, sizes, letters, call, sunday, checkout, speakers, night };
