// Every sample design on the product pages: posters, logos, sites, covers, cards, slides, screens. Drawn here, photographed by shoot.cjs.
// [name, width, height, what is in it]. Black, white and grey, and one idea each.
import { DAYS } from "./day.mjs";
import { TILES, TONES } from "./tiles.mjs";

const M = "/media/";
const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const svg = (w, h, inner, more = "") => `<svg viewBox="0 0 ${w} ${h}" ${more}>${inner}</svg>`;
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

/* ---- posters ---- */
const photoPoster = (img, big, a, b, pos = "50% 50%") =>
  `<div class="full k" style="background:#000"><img src="${M}${img}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${pos};filter:grayscale(1) contrast(1.12)"><div style="position:absolute;inset:0;background:linear-gradient(#000 4%,transparent 42%,transparent 62%,#000c)"></div><div style="position:absolute;inset:56px 60px;display:flex;flex-direction:column;justify-content:space-between"><h1 class="serif" style="font-size:190px;line-height:.86;letter-spacing:-.03em">${big}</h1><p style="display:flex;justify-content:space-between;align-items:end;font-size:34px;font-weight:600"><span>${a}</span><span class="serif" style="font-size:120px;line-height:.8">${b}</span></p></div></div>`;
const rain = () => {
  seed = 11;
  const R = 320,
    cx = 560,
    cy = 452;
  const lines = rep(560, () => {
    const x = rnd() * 1300 - 150,
      y = rnd() * 1250 - 60,
      l = 30 + rnd() * 90;
    const dx = x - cx;
    if (y + l > 860 && x < 760) return "";
    if (y + l > cy - Math.sqrt(Math.max(0, R * R - dx * dx)) - 14 && Math.abs(dx) < R + 8) return "";
    return `<path d="M${x.toFixed(0)} ${y.toFixed(0)}l${(-l * 0.16).toFixed(0)} ${l.toFixed(0)}" stroke-width="${1.5 + rnd() * 3}"/>`;
  });
  const ribs = [-320, -160, 0, 160, 320];
  return `<div class="full k">${svg(
    920,
    1150,
    `<g stroke="#fff" stroke-linecap="round">${lines}</g><path fill="#fff" d="M${cx - R} ${cy}a${R} ${R} 0 0 1 ${2 * R} 0${rep(4, (i) => `q-80 -58 -160 0`)}z"/><path d="M${cx} ${cy - R - 26}v26" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M${cx} ${cy - 20}v300q0 44 -44 44t-44 -40" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/><g stroke="#000" stroke-width="3" fill="none">${ribs
      .slice(1, 4)
      .map((x) => `<path d="M${cx} ${cy - R}Q${cx + x * 0.95} ${cy - R * 0.72} ${cx + x} ${cy - 1}"/>`)
      .join("")}</g>`,
    'style="position:absolute;inset:0"',
  )}<div style="position:absolute;left:60px;right:60px;bottom:56px;display:flex;justify-content:space-between;align-items:end"><h1 class="anton" style="font-size:118px;line-height:.98">Monsoon<br>Film Week</h1><p style="text-align:right;font-size:28px;line-height:1.35;font-weight:600">Nine films.<br>One roof.<br>14 to 20 July</p></div></div>`;
};
const raga = () => {
  const head = (x, y, r, d) =>
    `<circle cx="${x}" cy="${y}" r="${r}"/><circle cx="${x}" cy="${y}" r="${r * 0.93}" fill="#fff"/>${rep(48, (i) => `<path d="M${x} ${y}m${(Math.cos((i * Math.PI) / 24) * r * 0.79).toFixed(1)} ${(Math.sin((i * Math.PI) / 24) * r * 0.79).toFixed(1)}L${(x + Math.cos(((i + 0.5) * Math.PI) / 24) * r * 0.94).toFixed(1)} ${(y + Math.sin(((i + 0.5) * Math.PI) / 24) * r * 0.94).toFixed(1)}" stroke="#000" stroke-width="5"/>`)}<circle cx="${x}" cy="${y}" r="${r * 0.79}" fill="none" stroke="#000" stroke-width="5"/><circle cx="${x + d}" cy="${y + d * 0.4}" r="${r * 0.37}"/><circle cx="${x + d}" cy="${y + d * 0.4}" r="${r * 0.28}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>`;
  return `<div class="full w">${svg(920, 1150, head(330, 320, 420, 60) + head(700, 720, 290, 0), 'style="position:absolute;inset:0"')}<div style="position:absolute;left:56px;bottom:52px;right:56px;display:flex;justify-content:space-between;align-items:end"><h1 class="serif" style="font-size:132px;line-height:.84;letter-spacing:-.03em;background:#fff;padding:10px 20px 0 0">Raga<br><i>after dark</i></h1><p style="font-size:28px;line-height:1.35;font-weight:600;text-align:right;background:#fff;padding:12px 0 0 12px">Two hands.<br>Friday, 9 PM<br>Free entry</p></div></div>`;
};
const riya = () =>
  `<div class="full w">${svg(
    920,
    1150,
    rep(9, (i) => {
      const x = 92 + i * 92,
        h = 300 + ((i * 53) % 190);
      return `<rect x="${x - 22}" y="${830 - h}" width="44" height="${h}" rx="4"/>${rep(Math.floor(h / 40), (k) => `<path d="M${x - 22} ${830 - h + 30 + k * 40}l44 -22v10l-44 22z" fill="#fff"/>`)}<path d="M${x} ${830 - h}v-22" stroke="#000" stroke-width="5"/><path d="M${x} ${830 - h - 98}c26 34 28 48 28 60a28 28 0 0 1-56 0c0-14 8-24 28-60z"/><path d="M${x} ${830 - h - 50}c9 12 10 17 10 22a10 10 0 0 1-20 0c0-5 3-10 10-22z" fill="#fff"/>`;
    }) + `<rect x="0" y="830" width="920" height="320"/>`,
    'style="position:absolute;inset:0"',
  )}<div style="position:absolute;left:56px;right:56px;bottom:48px;color:#fff;display:flex;justify-content:space-between;align-items:end"><h1 class="anton" style="font-size:150px;line-height:1">Riya is 9!</h1><p style="text-align:right;font-size:28px;line-height:1.35;font-weight:600">Saturday, 5 PM<br>Our terrace<br>Bring lungs</p></div></div>`;
const jaali = (w, h, s, c = "#000") => {
  let o = "";
  for (let y = 0; y <= h / s; y++)
    for (let x = 0; x <= w / s; x++) {
      const X = x * s + (y % 2 ? s / 2 : 0),
        Y = y * s * 0.87;
      o += `<path transform="translate(${X.toFixed(1)} ${Y.toFixed(1)})" d="${rep(6, (i) => {
        const a = (i * Math.PI) / 3,
          b = a + Math.PI / 6;
        return `${i ? "L" : "M"}${(Math.cos(a) * s * 0.5).toFixed(1)} ${(Math.sin(a) * s * 0.5).toFixed(1)}L${(Math.cos(b) * s * 0.27).toFixed(1)} ${(Math.sin(b) * s * 0.27).toFixed(1)}`;
      })}z" fill="none" stroke="${c}" stroke-width="3.2"/>`;
    }
  return o;
};
const dadi = (day = "Sunday") =>
  `<div class="full w">${svg(
    920,
    1150,
    `<defs><clipPath id="j"><path clip-rule="evenodd" d="M36 36h848v1078H36z M150 1114V520c0-110 60-190 150-250 70-46 130-80 160-150 30 70 90 104 160 150 90 60 150 140 150 250v594z"/></clipPath></defs><rect width="920" height="1150" fill="#fff"/><g clip-path="url(#j)"><rect width="920" height="1150" fill="#0b0b0c"/>${jaali(940, 1340, 64, "#fff")}</g><path d="M150 1114V520c0-110 60-190 150-250 70-46 130-80 160-150 30 70 90 104 160 150 90 60 150 140 150 250v594z" fill="none" stroke="#000" stroke-width="5"/><path d="M36 36h848v1078H36z" fill="none" stroke="#000" stroke-width="5"/>`,
    'style="position:absolute;inset:0"',
  )}<div style="position:absolute;left:170px;right:170px;top:400px;text-align:center"><p style="font-size:30px;font-weight:600">You are needed</p><h1 class="rozha" style="font-size:124px;line-height:.95;margin:26px 0 30px">Dadi<br>is 70</h1><p class="serif" style="font-size:54px;line-height:1.1"><i>${day}, seven o’clock</i></p><p style="font-size:30px;line-height:1.5;margin-top:36px;font-weight:500">The old house, second floor.<br>Dinner, songs, and her stories.<br>Come hungry.</p></div></div>`;

/* ---- logos ---- */
const logo = (dark, mark, name, cls, size) =>
  `<div class="full ${dark ? "k" : "w"}" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:34px">${mark}<p class="${cls}" style="font-size:${size}px;line-height:1;letter-spacing:-.02em">${name}</p></div>`;
const MARK = {
  kaapi: svg(
    240,
    240,
    `<path d="M62 96h116l-16 104a12 12 0 0 1-12 10H90a12 12 0 0 1-12-10z" fill="currentColor"/><path d="M34 214h172" stroke="currentColor" stroke-width="12" stroke-linecap="round"/><g fill="none" stroke="currentColor" stroke-width="11" stroke-linecap="round"><path d="M92 74c-16-18 14-26 0-46"/><path d="M122 74c-16-18 14-26 0-46"/><path d="M152 74c-16-18 14-26 0-46"/></g>`,
    'width="240"',
  ),
  phool: svg(
    240,
    240,
    rep(8, (i) => `<ellipse cx="120" cy="58" rx="27" ry="50" transform="rotate(${i * 45} 120 120)" fill="currentColor" fill-opacity="${i % 2 ? 1 : 0.55}"/>`) +
      `<circle cx="120" cy="120" r="21" fill="#0b0b0c"/>`,
    'width="240"',
  ),
  chakka: svg(
    240,
    240,
    `<g fill="none" stroke="currentColor"><circle cx="120" cy="120" r="98" stroke-width="18"/><circle cx="120" cy="120" r="17" stroke-width="12"/>${rep(12, (i) => `<path d="M120 97V31" stroke-width="6" transform="rotate(${i * 30} 120 120)"/>`)}</g>`,
    'width="240"',
  ),
  oven: `<div style="width:220px;height:250px;border-radius:110px 110px 14px 14px;background:currentColor;display:grid;place-items:center"><b class="rozha" style="font-size:190px;line-height:1;color:#0b0b0c;transform:translateY(8px)">9</b></div>`,
};

/* ---- websites ---- */
const web = (inner, bar = "#f4f4f5") =>
  `<div class="full w" style="display:flex;flex-direction:column"><div style="height:44px;background:${bar};display:flex;gap:10px;align-items:center;padding-left:20px">${rep(3, () => '<i style="width:13px;height:13px;border-radius:50%;background:#c9c9ce"></i>')}</div><div style="flex:1;position:relative;overflow:hidden">${inner}</div></div>`;
const btn = (t, dark = 1, more = "") =>
  `<span style="display:inline-block;padding:13px 26px;border-radius:12px;font-weight:600;font-size:20px;${dark ? "background:#0b0b0c;color:#fff" : "background:#f0f0f2;color:#0b0b0c"};${more}">${t}</span>`;

/* ---- covers ---- */
const cover = (dark, art, t, cls = "", size = 62) =>
  `<div class="full ${dark ? "k" : "w"}">${svg(600, 600, art, 'style="position:absolute;inset:0"')}<p class="${cls}" style="position:absolute;left:36px;bottom:30px;font-size:${size}px;line-height:.92;letter-spacing:-.02em">${t}</p></div>`;

/* ---- cards of the tarot ---- */
const tarot = (n, name, art) =>
  `<div class="full w" style="padding:22px"><div style="position:relative;height:100%;border:5px solid #0b0b0c;border-radius:20px;overflow:hidden;display:flex;flex-direction:column"><p class="serif" style="text-align:center;font-size:40px;padding:12px 0 8px;border-bottom:5px solid #0b0b0c">${n}</p><div style="flex:1;position:relative;background:#0b0b0c">${svg(500, 640, art, 'style="position:absolute;inset:0;width:100%;height:100%" preserveAspectRatio="xMidYMid slice"')}</div><p class="serif" style="text-align:center;font-size:50px;padding:10px 0 14px;border-top:5px solid #0b0b0c">${name}</p></div></div>`;
const stars = (n, s = 5) => (
  (seed = s),
  rep(n, () => `<circle cx="${(rnd() * 500).toFixed(0)}" cy="${(rnd() * 380).toFixed(0)}" r="${(1 + rnd() * 2.4).toFixed(1)}" fill="#fff"/>`)
);

/* ---- places ---- */
const place = (name, line, art, dark = 0) =>
  `<div class="full ${dark ? "k" : "w"}">${svg(800, 1000, art, 'style="position:absolute;inset:0"')}<div style="position:absolute;left:48px;right:48px;top:44px;display:flex;justify-content:space-between;align-items:baseline"><h1 class="serif" style="font-size:108px;line-height:.9;letter-spacing:-.03em">${name}</h1><p style="font-size:25px;font-weight:600">${line}</p></div></div>`;

/* ---- phones ---- */
const phone = (inner, dark = 0) =>
  `<div class="full ${dark ? "k" : "w"}" style="padding:36px 40px;font-size:30px;line-height:1.35"><p style="display:flex;justify-content:space-between;font-size:26px;font-weight:600;margin-bottom:40px"><span>9:10</span><span style="width:46px;height:22px;border-radius:7px;background:currentColor"></span></p>${inner}</div>`;
const hello = (dir, hi, line, list, go, cls) =>
  phone(
    `<div dir="${dir}" class="${cls}"><p style="color:#77777c">${line}</p><h1 style="font-size:84px;line-height:1.12;margin:14px 0 50px">${hi}</h1>${list.map(([a, b]) => `<p style="display:flex;justify-content:space-between;padding:30px 0;border-top:2px solid #e4e4e7;font-size:34px"><b>${a}</b><span style="color:#77777c">${b}</span></p>`).join("")}<p style="margin-top:60px;background:#0b0b0c;color:#fff;border-radius:28px;text-align:center;padding:34px;font-weight:700;font-size:38px">${go}</p></div>`,
  );

/* ---- one pricing screen, from a drawing to the real thing ---- */
const ui = (s) => {
  const line = (w, h = 18, c = "#d9d9dd") => `<i style="display:block;width:${w};height:${h}px;background:${c};border-radius:${h / 2}px;margin:12px 0"></i>`;
  const plan = (n, p, on, pts) =>
    s === 0
      ? `<div style="flex:1;border:4px solid #0b0b0c;border-radius:26px;padding:30px;height:650px;position:relative">${svg(300, 460, `<path d="M0 0L300 460M300 0L0 460" stroke="#c9c9ce" stroke-width="3"/>`, 'style="position:absolute;inset:0;width:100%;height:100%" preserveAspectRatio="none"')}</div>`
      : s === 1
        ? `<div style="flex:1;background:${on ? "#c9c9ce" : "#ececef"};border-radius:26px;padding:34px;height:650px">${line("50%", 24, "#fff")}${line("80%", 54, "#fff")}<br>${line("90%", 18, "#fff")}${line("70%", 18, "#fff")}${line("80%", 18, "#fff")}</div>`
        : `<div style="flex:1;border-radius:26px;padding:34px;height:650px;${on ? "background:#0b0b0c;color:#fff" : "background:#f4f4f5"};display:flex;flex-direction:column"><b style="font-size:32px">${n}</b><p class="serif" style="font-size:104px;line-height:1;margin:16px 0 24px">${p}</p>${pts.map((t) => `<p style="font-size:27px;padding:9px 0;opacity:.8">${t}</p>`).join("")}<p style="margin-top:auto;padding:18px;border-radius:18px;text-align:center;font-size:28px;font-weight:700;${on ? "background:#fff;color:#0b0b0c" : "background:#0b0b0c;color:#fff"}">Choose</p></div>`;
  return `<div class="full w" style="padding:60px 56px">${s === 0 ? `<i style="display:block;width:64%;height:70px;border:4px solid #0b0b0c;border-radius:12px"></i><i style="display:block;width:86%;height:6px;background:#0b0b0c;margin:44px 0 22px"></i><i style="display:block;width:60%;height:6px;background:#0b0b0c;margin-bottom:56px"></i>` : s === 1 ? `${line("70%", 64, "#c9c9ce")}${line("88%", 22)}${line("60%", 22)}<br><br>` : `<h1 class="serif" style="font-size:112px;line-height:.9;letter-spacing:-.03em">Pick a seat.</h1><p style="font-size:30px;color:#66666a;margin:30px 0 52px">Change it whenever you like. We don’t sulk.</p>`}<div style="display:flex;gap:28px">${plan("Window", "₹199", 0, ["Four films", "One screen"])}${plan("Aisle", "₹399", 1, ["Every film", "Three screens"])}</div>${s === 2 ? `<p style="margin-top:46px;font-size:27px;color:#66666a;display:flex;justify-content:space-between"><span>Students pay half</span><b style="color:#0b0b0c">Ask us</b></p>` : s === 1 ? line("100%", 22) : `<i style="display:block;width:100%;height:6px;background:#0b0b0c;margin-top:60px"></i>`}</div>`;
};

/* ---- a keyboard ---- */
const keyb = (dark, rows, hindi, sug = ["I will reach", "by seven", "by eight"]) => {
  const bg = dark ? "#0b0b0c" : "#dcdce0",
    k = dark ? "#2a2a2e" : "#fff",
    c = dark ? "#fff" : "#0b0b0c",
    m = dark ? "#1a1a1d" : "#b9b9bf";
  const key = (t, w = 1, b = k) =>
    `<span class="${hindi ? "hindi" : ""}" style="flex:${w};height:118px;background:${b};border-radius:16px;display:grid;place-items:center;font-size:46px;color:${c};font-weight:500;box-shadow:0 3px 0 #0002">${t}</span>`;
  return `<div class="full" style="background:${bg};padding:26px 14px;display:flex;flex-direction:column;gap:20px;text-transform:none"><p style="display:flex;justify-content:space-between;align-items:center;color:${c};font-size:36px;padding:0 20px 2px"><span style="opacity:.55">${sug[0]}</span><b>${sug[1]}</b><span style="opacity:.55">${sug[2]}</span></p>${rows.map((r, j) => `<p style="display:flex;gap:11px;padding:0 ${j === 1 ? 50 : 0}px">${j === 2 ? key("⇧", 1.4, m) : ""}${r.map((t) => key(t)).join("")}${j === 2 ? key("⌫", 1.4, m) : ""}</p>`).join("")}<p style="display:flex;gap:11px">${key("123", 1.6, m)}<span style="flex:1.5;height:118px;background:${dark ? "#fff" : "#0b0b0c"};border-radius:16px;display:grid;place-items:center"><svg viewBox="0 0 100 64" width="100" fill="${dark ? "#0b0b0c" : "#fff"}">${[22, 42, 64, 34, 52, 26, 14].map((h, i) => `<rect x="${i * 14 + 2}" y="${32 - h / 2}" width="8" height="${h}" rx="4"/>`).join("")}</svg></span>${key(hindi ? "हिन्दी" : "space", 5)}${key("↵", 1.6, m)}</p></div>`;
};
const Q = ["qwertyuiop", "asdfghjkl", "zxcvbnm"].map((r) => [...r]);

export const DESIGNS = [
  ["poster-sale", 920, 1150, photoPoster("goods/lamps.webp", "Diwali<br>sale", "Saturday<br>10 to 9", "20% off")],
  ["poster-sunday", 920, 1150, photoPoster("goods/lamps.webp", "Diwali<br>sale", "Sunday<br>10 to 9", "20% off")],
  ["poster-holi", 920, 1150, photoPoster("goods/powder.webp", "Holi<br>sale", "Saturday<br>10 to 9", "20% off")],
  ["poster-rain", 920, 1150, rain()],
  ["poster-raga", 920, 1150, raga()],
  ["poster-riya", 920, 1150, riya()],
  ["poster-dadi", 920, 1150, dadi()],
  ...["Saturday", "Sunday"].flatMap((d, i) => [
    [
      ["story-sale", "story-sunday"][i],
      720,
      1280,
      photoPoster("goods/lamps.webp", "Diwali<br>sale", `${d}<br>10 to 9`, "20% off").replace("font-size:190px", "font-size:150px").replace("font-size:120px", "font-size:90px"),
    ],
    [
      ["banner-sale", "banner-sunday"][i],
      1600,
      900,
      photoPoster("goods/lamps.webp", "Diwali sale", `${d}, 10 to 9`, "20% off", "50% 78%")
        .replace("font-size:190px", "font-size:230px")
        .replace("font-size:120px", "font-size:160px"),
    ],
  ]),

  ["logo-kaapi", 600, 600, logo(0, MARK.kaapi, "Kaapi", "rozha", 92)],
  ["logo-phool", 600, 600, logo(1, MARK.phool, "Phool", "serif", 100)],
  ["logo-chakka", 600, 600, logo(0, MARK.chakka, "Chakka", "unb", 62)],
  ["logo-oven", 600, 600, logo(1, MARK.oven, "Oven No. 9", "serif", 74)],

  [
    "web-photo",
    1280,
    800,
    web(
      `<img src="${M}town/table-2.webp" style="position:absolute;right:0;top:0;width:56%;height:100%;object-fit:cover;filter:grayscale(1)"><div style="position:absolute;left:56px;top:48px;bottom:48px;width:38%;display:flex;flex-direction:column;justify-content:space-between"><p style="display:flex;gap:26px;font-size:20px;font-weight:600"><span>Work</span><span>Prints</span><span>Write to me</span></p><div><h1 class="serif" style="font-size:96px;line-height:.9;letter-spacing:-.03em">Tables after everyone has left.</h1><p style="font-size:22px;line-height:1.5;color:#66666a;margin-top:26px">Photographs by Meher.<br>Weddings too, if you must.</p></div><p style="font-size:20px;font-weight:600">1 of 24 →</p></div>`,
    ),
  ],
  [
    "web-salon",
    1280,
    800,
    web(
      `<div style="position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr"><div style="background:#0b0b0c;color:#fff;padding:56px;display:flex;flex-direction:column;justify-content:space-between"><b style="font-size:24px">Snip Snip</b><h1 class="anton" style="font-size:150px;line-height:1">Book<br>a chair.</h1><p style="font-size:22px;opacity:.7">Three chairs. No small talk, unless you start it.</p></div><div style="padding:56px"><p style="font-size:22px;font-weight:600;margin-bottom:22px">Saturday, 14 June</p><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px">${["10:00", "10:45", "11:30", "12:15", "2:00", "2:45", "3:30", "4:15", "5:00"].map((t, i) => `<span style="padding:24px 0;text-align:center;border-radius:14px;font-size:24px;font-weight:600;${i === 4 ? "background:#0b0b0c;color:#fff" : [1, 5, 6].includes(i) ? "background:#f4f4f5;color:#b9b9bf;text-decoration:line-through" : "background:#f4f4f5"}">${t}</span>`).join("")}</div><p style="display:flex;justify-content:space-between;font-size:24px;padding:40px 0 30px"><span>Cut, 40 minutes</span><b>₹450</b></p>${btn("Book 2:00", 1, "width:100%;text-align:center;font-size:26px;padding:24px")}</div></div>`,
    ),
  ],
  [
    "web-fair",
    1280,
    800,
    web(
      `<div style="position:absolute;inset:0;background:#fff">${svg(
        1280,
        756,
        `<path d="M-20 40Q640 210 1300 30" fill="none" stroke="#0b0b0c" stroke-width="4"/>${rep(13, (i) => {
          const x = 40 + i * 98,
            y = 40 + 148 * (1 - ((x - 640) / 660) ** 2) * 0.57;
          return `<path d="M${x - 34} ${y}h68l-34 84z" fill="${i % 2 ? "#0b0b0c" : "#c9c9ce"}"/>`;
        })}`,
        'style="position:absolute;inset:0"',
      )}<div style="position:absolute;left:0;right:0;top:250px;text-align:center"><h1 class="anton" style="font-size:190px;line-height:1">School Fair</h1><p class="serif" style="font-size:48px;margin:20px 0 34px"><i>14 February, from ten. Yes, there is a dunk tank.</i></p>${btn("Take a stall", 1, "font-size:26px;padding:20px 40px")} ${btn("See the map", 0, "font-size:26px;padding:20px 40px")}</div></div>`,
    ),
  ],

  [
    "cover-riya",
    600,
    600,
    cover(
      0,
      rep(
        9,
        (i) =>
          `<rect x="${44 + i * 58}" y="${110 + ((i * 37) % 90)}" width="30" height="${230 - ((i * 37) % 90)}" fill="#0b0b0c"/><circle cx="${59 + i * 58}" cy="${84 + ((i * 37) % 90)}" r="13" fill="#0b0b0c"/>`,
      ) + '<rect y="340" width="600" height="260" fill="#0b0b0c"/>',
      '<span style="color:#fff">Riya<br>is nine</span>',
      "anton",
      92,
    ),
  ],
  [
    "cover-lullaby",
    600,
    600,
    cover(
      1,
      stars(60, 9).replace(/cx="(\d+)"/g, (_, x) => `cx="${Math.round(x * 1.2)}"`) +
        '<circle cx="390" cy="210" r="130" fill="#fff"/><circle cx="330" cy="180" r="118" fill="#0b0b0c"/>',
      "So ja,<br>Aarav",
      "serif",
      96,
    ),
  ],
  [
    "cover-wedding",
    600,
    600,
    cover(
      0,
      rep(
        6,
        (i) =>
          `<circle cx="${230}" cy="220" r="${150 - i * 13}" fill="none" stroke="#0b0b0c" stroke-width="5"/><circle cx="${370}" cy="220" r="${150 - i * 13}" fill="none" stroke="#0b0b0c" stroke-width="5"/>`,
      ),
      "Meera &amp; Sam",
      "serif",
      88,
    ),
  ],
  [
    "cover-street",
    600,
    600,
    cover(
      1,
      rep(22, (i) => `<rect x="${i * 28}" y="${300 - ((i * 71) % 210)}" width="18" height="${((i * 71) % 210) * 2 - 60 < 20 ? 20 : ((i * 71) % 210) * 2 - 60}" fill="#fff"/>`),
      "Gali Mein",
      "anton",
      104,
    ),
  ],
  [
    "cover-window",
    600,
    600,
    cover(
      0,
      `<rect x="120" y="60" width="360" height="330" rx="60" fill="#0b0b0c"/>${
        ((seed = 4),
        rep(70, () => {
          const x = 130 + rnd() * 340,
            y = 70 + rnd() * 260;
          return `<path d="M${x.toFixed(0)} ${y.toFixed(0)}l-8 ${(20 + rnd() * 30).toFixed(0)}" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
        }))
      }`,
      "Window Seat",
      "serif",
      92,
    ),
  ],
  [
    "cover-disco",
    600,
    600,
    cover(
      1,
      `<circle cx="300" cy="215" r="160" fill="#fff"/>${rep(9, (i) => `<path d="M${300 - 160} ${215 - 128 + i * 32}h320" stroke="#0b0b0c" stroke-width="5"/>`)}${[0.15, 0.45, 0.75, 1].map((k) => `<ellipse cx="300" cy="215" rx="${160 * k}" ry="160" fill="none" stroke="#0b0b0c" stroke-width="5"/>`).join("")}<path d="M300 0v56" stroke="#fff" stroke-width="5"/>`,
      "Colaba<br>after dark",
      "anton",
      82,
    ),
  ],

  [
    "tarot-moon",
    600,
    1000,
    tarot(
      "XVIII",
      "The Moon",
      stars(50) +
        `<circle cx="250" cy="190" r="118" fill="#fff"/><circle cx="204" cy="176" r="104" fill="#0b0b0c"/>${rep(24, (i) => `<path d="M250 190m0 -138v-${i % 2 ? 24 : 44}" stroke="#fff" stroke-width="5" transform="rotate(${i * 15} 250 190)"/>`)}<path d="M0 470q125-70 250 0t250 0v170H0z" fill="#fff"/><path d="M236 480q60 40 10 80t20 90h60q-60-50-20-90t-30-90z" fill="#0b0b0c"/><path d="M36 500V370h14v-22h16v22h20v-22h16v22h14v118zM384 488V370h14v-22h16v22h20v-22h16v22h14v130z" fill="#fff" stroke="#0b0b0c" stroke-width="5"/><path d="M66 410h20v34H66zM414 410h20v34h-20z" fill="#0b0b0c"/>`,
    ),
  ],
  [
    "tarot-star",
    600,
    1000,
    tarot(
      "XVII",
      "The Star",
      stars(70, 8) +
        [
          [250, 180, 120],
          [90, 110, 34],
          [410, 110, 34],
          [70, 280, 28],
          [430, 280, 28],
          [160, 340, 24],
          [340, 340, 24],
        ]
          .map(
            ([x, y, r]) =>
              `<path d="${rep(16, (i) => {
                const q = i % 2 ? r * 0.34 : i % 4 ? r * 0.72 : r,
                  a = (i * Math.PI) / 8 - Math.PI / 2;
                return `${i ? "L" : "M"}${(x + Math.cos(a) * q).toFixed(1)} ${(y + Math.sin(a) * q).toFixed(1)}`;
              })}z" fill="#fff"/>`,
          )
          .join("") +
        `<path d="M0 470q250 60 500 0v170H0z" fill="#fff"/>${rep(5, (i) => `<path d="M${90 + i * 18} ${540 + i * 20}h${320 - i * 36}" stroke="#0b0b0c" stroke-width="5"/>`)}`,
    ),
  ],
  [
    "tarot-sun",
    600,
    1000,
    tarot(
      "XIX",
      "The Sun",
      `<circle cx="250" cy="220" r="92" fill="#fff"/>${rep(16, (i) => `<path d="${i % 2 ? "M238 104q24-22 0-44t12-44q12 22-4 44t16 44z" : "M232 106L250 8l18 98z"}" fill="#fff" transform="rotate(${i * 22.5} 250 220)"/>`)}<g stroke="#0b0b0c" stroke-width="6" fill="none" stroke-linecap="round"><path d="M214 208q10-12 22 0M264 208q12-12 22 0M222 246q28 26 56 0"/></g>${rep(5, (i) => `<g transform="translate(${50 + i * 100} 560)"><path d="M0 120V0" stroke="#fff" stroke-width="7"/><circle r="30" fill="#fff"/><circle r="13" fill="#0b0b0c"/></g>`)}`,
    ),
  ],

  [
    "place-hampi",
    800,
    1000,
    place(
      "Hampi",
      "November",
      `<circle cx="400" cy="480" r="250" fill="#c9c9ce"/>${rep(8, (i) => {
        const w = 330 - i * 30,
          y = 800 - i * 58;
        return `<path d="M${400 - w / 2} ${y}h${w}l-7 -46h-${w - 14}z" fill="#0b0b0c"/><path d="M${400 - w / 2 - 9} ${y - 46}h${w + 18 - 10}v-9h-${w + 18 - 10}z" fill="#0b0b0c" transform="translate(5 0)"/>${rep(
          Math.floor((w - 60) / 34),
          (k) => {
            const n = Math.floor((w - 60) / 34),
              x = 400 - (n * 34) / 2 + k * 34 + 9;
            return Math.abs(x + 8 - 400) < 26 ? "" : `<path d="M${x} ${y - 6}v-22a8 8 0 0 1 16 0v22z" fill="#fff" fill-opacity=".85"/>`;
          },
        )}<path d="M${400 - 15} ${y - 2}v-30a15 15 0 0 1 30 0v30z" fill="#c9c9ce"/>`;
      })}<path d="M342 338q0-56 58-56t58 56z" fill="#0b0b0c"/>${[362, 387, 413, 438].map((x) => `<path d="M${x - 5} 286l5-30 5 30z" fill="#0b0b0c"/>`).join("")}<path d="M376 800v-52a24 24 0 0 1 48 0v52z" fill="#fff"/><path d="M0 1000V850q20-76 92-80 60 0 84 48 30-26 70-18 34 6 44 40h220q10-34 50-40 30-4 52 14 30-70 104-60 60 10 84 76v170z" fill="#77777c"/><path d="M0 1000v-96q60-50 130-20 50-40 110 8 60 20 160 16 90 6 140-22 60-34 110 0 70-40 150 20v94z" fill="#0b0b0c"/>`,
    ),
  ],
  [
    "place-spiti",
    800,
    1000,
    place(
      "Spiti",
      "June",
      `${((seed = 21), rep(90, () => `<circle cx="${(rnd() * 800).toFixed(0)}" cy="${(170 + rnd() * 380).toFixed(0)}" r="${(0.8 + rnd() * 2).toFixed(1)}" fill="#fff"/>`))}<path d="M0 760L150 470l90 120 170-270 150 230 80-90 160 290v250H0z" fill="#77777c"/><path d="M410 320l-76 120 50-16 30 40 36-34 40 26zM150 470l-44 84 40-12 24 26 30-20z" fill="#fff"/><path d="M0 1000V800l220-70 180 60 210-90 190 90v210z" fill="#2a2a2e"/><path d="M300 800v-60h40v-34h46v-30h60v30h46v34h40v60z" fill="#fff"/><g fill="#0b0b0c"><path d="M352 760h14v20h-14zM398 760h14v20h-14zM444 760h14v20h-14zM404 696h14v18h-14z"/></g>`,
      1,
    ),
  ],
  [
    "place-alleppey",
    800,
    1000,
    place(
      "Alleppey",
      "January",
      `<path d="M0 560h800v440H0z" fill="#0b0b0c"/>${rep(14, (i) => `<path d="M${(i * 173) % 560} ${610 + i * 27}h${120 + ((i * 67) % 160)}" stroke="#fff" stroke-opacity=".35" stroke-width="4" stroke-linecap="round"/>`)}<circle cx="250" cy="440" r="92" fill="#c9c9ce"/><path d="M190 700q210 54 430-4l60-36q-20 92-120 96H260q-60-6-70-56z" fill="#fff"/><path d="M262 690c0-120 60-170 150-170s150 50 150 164z" fill="#fff" stroke="#0b0b0c" stroke-width="6"/>${rep(7, (i) => `<path d="M${282 + i * 42} ${684}q${(i - 3) * 2} -100 ${(3 - i) * 20} -${150 - Math.abs(i - 3) * 14}" stroke="#0b0b0c" stroke-width="4" fill="none"/>`)}<path d="M372 690v-64a40 40 0 0 1 80 0v64z" fill="#0b0b0c"/><g stroke="#0b0b0c" stroke-width="13" fill="none"><path d="M650 566q-26-130 6-230"/></g><g fill="#0b0b0c">${rep(8, (i) => `<path transform="translate(656 334) rotate(${-170 + i * 29})" d="M0 0q70-38 150 6-76-10-150 2z"/>`)}</g>`,
    ),
  ],

  [
    "slide-1",
    1280,
    720,
    `<div class="full k"><img src="${M}goods/lamps.webp" style="position:absolute;right:0;top:0;height:100%;width:46%;object-fit:cover;filter:grayscale(1)"><div style="position:absolute;left:64px;top:60px;bottom:60px;display:flex;flex-direction:column;justify-content:space-between"><b style="font-size:24px">Our Diwali offer</b><h1 class="serif" style="font-size:140px;line-height:.88;letter-spacing:-.03em">Sell the<br>evening,<br><i>not the lamp.</i></h1><p style="font-size:22px;opacity:.6">1 / 5</p></div></div>`,
  ],
  [
    "slide-2",
    1280,
    720,
    `<div class="full w" style="padding:60px 64px;display:flex;flex-direction:column;justify-content:space-between"><h1 class="serif" style="font-size:76px;line-height:.95">Three boxes. One wins.</h1><div style="display:flex;align-items:end;gap:44px;height:380px">${[
      ["Single lamp", 118, "₹199"],
      ["Box of four", 352, "₹649"],
      ["Family set", 214, "₹1,299"],
    ]
      .map(
        ([n, h, p], i) =>
          `<div style="flex:1"><div style="height:${h}px;background:${i === 1 ? "#0b0b0c" : "#d9d9dd"};border-radius:10px 10px 0 0;color:${i === 1 ? "#fff" : "#0b0b0c"};padding:18px 22px;font-size:38px;font-weight:700">${[118, 352, 214][i] === 352 ? "312 sold" : i ? "190 sold" : "104 sold"}</div></div>`,
      )
      .join(
        "",
      )}</div><p style="display:flex;gap:44px;font-size:26px;font-weight:600">${["Single lamp, ₹199", "Box of four, ₹649", "Family set, ₹1,299"].map((t) => `<span style="flex:1">${t}</span>`).join("")}</p></div>`,
  ],
  [
    "slide-3",
    1280,
    720,
    `<div class="full w" style="padding:60px 64px;display:flex;justify-content:space-between"><h1 class="serif" style="font-size:112px;line-height:.9;letter-spacing:-.03em;align-self:end">By<br>Friday</h1><div style="width:54%;align-self:center">${[
      ["Mon", "Photograph the box of four"],
      ["Tue", "Poster, in three sizes"],
      ["Wed", "Message our regulars"],
      ["Fri", "Doors at ten"],
    ]
      .map(([a, b]) => `<p style="display:flex;gap:44px;font-size:34px;padding:28px 0;border-top:3px solid #0b0b0c"><b style="width:80px">${a}</b><span>${b}</span></p>`)
      .join("")}</div></div>`,
  ],
  [
    "letter",
    930,
    1230,
    `<div class="full w" style="padding:96px 90px;font-size:29px;line-height:1.6"><p style="text-align:right">12 January</p><p style="margin:60px 0 34px">To the manager,</p><p class="serif" style="font-size:66px;line-height:1;margin-bottom:40px">Leave on Friday, 16 January</p><p>I would like to take Friday off. My sister is getting married, and I have been told that attendance is not optional.</p><p style="margin-top:28px">Arjun has my open work and my phone number. I am back on Monday morning.</p><p style="margin-top:60px">Thank you,</p><p class="cav" style="font-size:74px;line-height:1.2;margin-top:10px">Nisha</p></div>`,
  ],
  [
    "sheet-sum",
    1460,
    1020,
    `<div class="full w" style="font-size:36px;font-variant-numeric:tabular-nums"><div style="display:grid;grid-template-columns:80px 1.5fr 1fr 1fr 1fr;height:100%">${[
      ["", "A", "B", "C", "D"],
      ["1", "Item", "Sold", "Price", "Total"],
      ["2", "Single lamp", "104", "199", "20,696"],
      ["3", "Box of four", "312", "649", "2,02,488"],
      ["4", "Family set", "190", "1,299", "2,46,810"],
      ["5", "Wicks", "88", "40", "3,520"],
      ["6", "", "", "", ""],
      ["7", "All of it", "694", "", "4,73,514"],
    ]
      .map((r, j) =>
        r
          .map(
            (c, i) =>
              `<span style="border-right:2px solid #e4e4e7;border-bottom:2px solid #e4e4e7;display:flex;align-items:center;padding:0 26px;${i > 1 ? "justify-content:end;" : i ? "" : "justify-content:center;padding:0;"}${!i || !j ? "background:#f4f4f5;color:#85858a;justify-content:center;" : ""}${j === 1 && i ? "font-weight:700;" : ""}${j === 7 && i ? "background:#0b0b0c;color:#fff;font-weight:700;" : ""}">${c}</span>`,
          )
          .join(""),
      )
      .join("")}</div></div>`,
  ],

  [
    "app-count",
    800,
    1000,
    `<div class="full k" style="padding:56px;display:flex;flex-direction:column;justify-content:space-between"><b style="font-size:32px">Until we open the doors</b><div>${[
      ["04", "days"],
      ["11", "hours"],
      ["26", "minutes"],
    ]
      .map(
        ([n, t]) =>
          `<p style="display:flex;align-items:baseline;justify-content:space-between;border-top:3px solid #333338;padding:6px 0 10px"><span class="anton" style="font-size:216px;line-height:1.08;font-variant-numeric:tabular-nums">${n}</span><span style="font-size:34px;opacity:.6">${t}</span></p>`,
      )
      .join("")}</div></div>`,
  ],
  [
    "app-tip",
    800,
    1000,
    `<div class="full w" style="padding:56px;font-size:34px"><b style="font-size:32px">Split the bill</b><p class="serif" style="font-size:190px;line-height:1;margin:34px 0 6px;letter-spacing:-.04em">₹462</p><p style="color:#77777c">each, for five</p><p style="display:flex;justify-content:space-between;margin:64px 0 22px"><span>Bill</span><b>₹2,100</b></p><i style="display:block;height:12px;border-radius:6px;background:linear-gradient(90deg,#0b0b0c 62%,#e4e4e7 62%)"></i><p style="display:flex;justify-content:space-between;margin:54px 0 22px"><span>Tip</span><b>10%</b></p><p style="display:flex;gap:16px">${["5%", "10%", "15%", "None"].map((t, i) => `<span style="flex:1;text-align:center;padding:26px 0;border-radius:18px;font-weight:600;${i === 1 ? "background:#0b0b0c;color:#fff" : "background:#f4f4f5"}">${t}</span>`).join("")}</p><p style="display:flex;justify-content:space-between;align-items:center;margin-top:54px"><span>People</span><span style="display:flex;gap:34px;align-items:center;font-weight:700"><i style="width:76px;height:76px;border-radius:20px;background:#f4f4f5;display:grid;place-items:center;font-style:normal">−</i>5<i style="width:76px;height:76px;border-radius:20px;background:#0b0b0c;color:#fff;display:grid;place-items:center;font-style:normal">+</i></span></p></div>`,
  ],
  [
    "app-chart",
    800,
    1000,
    `<div class="full w" style="padding:56px;display:flex;flex-direction:column;justify-content:space-between"><div><b style="font-size:32px">Sales, by month</b><p class="serif" style="font-size:120px;line-height:1;margin-top:30px;letter-spacing:-.03em">₹1,84,200</p><p style="font-size:32px;color:#77777c">in November, the best so far</p></div><div style="display:flex;align-items:end;gap:20px;height:480px">${[
      ["Jun", 41],
      ["Jul", 38],
      ["Aug", 52],
      ["Sep", 47],
      ["Oct", 78],
      ["Nov", 100],
    ]
      .map(
        ([m, v], i) =>
          `<div style="flex:1;text-align:center;font-size:28px;color:#77777c"><div style="height:${v * 4.2}px;border-radius:8px 8px 0 0;background:${i === 5 ? "#0b0b0c" : "#d9d9dd"};margin-bottom:16px"></div>${m}</div>`,
      )
      .join("")}</div></div>`,
  ],

  ["keys-light", 1080, 706, keyb(0, Q)],
  ["keys-dark", 1080, 706, keyb(1, Q)],
  [
    "keys-hindi",
    1080,
    706,
    keyb(
      0,
      ["ौैाीूबहगदज", "ोे्िुपरकत", "ंमनवलसय"].map((r) => [...r].map((c) => (/[\u093e-\u094d\u0902]/.test(c) ? "\u25cc" + c : c))),
      1,
      ["मैं सात", "बजे तक", "आऊँगा"],
    ),
  ],

  /* ---- what is on the screens and the paper in the studio (scripts/toys) ---- */
  [
    "phone-home",
    1060,
    1910,
    `<div class="full" style="background:#1a1a1d;color:#fff;padding:60px 64px"><p style="text-align:center;font-size:190px;font-weight:600;line-height:1;margin:70px 0 10px;letter-spacing:-.04em">9:10</p><p style="text-align:center;font-size:42px;opacity:.6;margin-bottom:90px">Tuesday, 12 January</p><div style="background:#fff;color:#0b0b0c;border-radius:64px;padding:52px"><p style="font-size:36px;color:#77777c">Needs you</p><p style="font-size:60px;font-weight:700;line-height:1.15;margin:10px 0 40px">Who picks up<br>Kabir at four?</p><p style="display:flex;gap:24px"><span style="flex:1;background:#0b0b0c;color:#fff;border-radius:34px;padding:32px;text-align:center;font-size:44px;font-weight:700">I will</span><span style="flex:1;background:#ececef;border-radius:34px;padding:32px;text-align:center;font-size:44px;font-weight:700">Ask Dev</span></p></div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:56px;margin-top:84px">${rep(12, (i) => `<i style="aspect-ratio:1;border-radius:50px;background:${["#3a3a40", "#e4e4e7", "#55555c", "#2a2a2e"][(i * 7) % 4]}"></i>`)}</div></div>`,
  ],
  [
    "phone-ask",
    680,
    1370,
    phone(
      `<p style="background:#0b0b0c;color:#fff;border-radius:34px;padding:28px 32px;margin-left:60px;font-size:36px">Find the lease on my computer.</p><div style="background:#f4f4f5;border-radius:34px;padding:34px;margin-top:40px;font-size:34px"><b>Found it</b><p style="color:#77777c;margin-top:8px">lease-2026.pdf<br>In Documents, Flat</p></div><p style="background:#0b0b0c;color:#fff;border-radius:34px;padding:28px 32px;margin:40px 0 0 200px;font-size:36px">Send it to me.</p>`,
    ),
  ],
  [
    "stamped",
    1400,
    960,
    `<div class="full w" style="padding:70px 80px;font-family:Caveat;font-size:82px;line-height:1.5"><p>On my way. <span style="opacity:.55">On my way.</span></p><p style="opacity:.8">14, Rose Villa, Third Lane,<br>behind the cinema</p><p>Warmly, Nisha</p><p style="opacity:.3">14, Rose Villa, Third Lane</p><p style="opacity:.14">On my way.</p></div>`,
  ],
  [
    "paper-lines",
    1000,
    1800,
    `<div class="full w" style="padding:60px 80px;font-size:44px;line-height:1.35">${["Tell Dev the gate code is on the fridge.", "Happy birthday! I am outside with cake.", "Three things for Monday. First, the lamp.", "No wait. Tuesday.", "The film was better than the book. Yes, I said it.", "I will be there at five.", "Invoice 204, due on Friday. Thank you.", "What if the door opens the other way?", "Milk, rice, two lemons.", "Goodnight. Call me when you land."].map((t, i) => `<p style="padding:30px 0;border-bottom:3px solid #e4e4e7;${i % 3 === 1 ? "font-weight:700" : ""}">${t}</p>`).join("")}</div>`,
  ],
  [
    "cutout",
    1040,
    700,
    `<div class="full"><img src="${M}goods/jug.webp" style="position:absolute;inset:0;filter:grayscale(1)"><div style="position:absolute;inset:0;-webkit-mask:url(${M}goods/jug-cut.webp);background:repeating-conic-gradient(#fff 0 25%,#c9c9ce 0 50%) 0 0/44px 44px"></div></div>`,
  ],
  ...[
    ["film-1", "say-1"],
    ["film-2", "cake-1"],
    ["film-3", "leave-2"],
    ["film-4", "table-1"],
  ].map(([n, f]) => [n, 690, 720, `<img src="${M}town/${f}.webp" style="width:100%;height:100%;object-fit:cover;filter:grayscale(1)">`]),
  [
    "tv",
    1360,
    1020,
    `<div class="full k"><img src="${M}town/say-2.webp" style="width:100%;height:100%;object-fit:cover;filter:grayscale(1)"><p style="position:absolute;left:0;right:0;bottom:90px;text-align:center"><span style="background:#000c;padding:12px 26px;font-size:64px;font-weight:600">I thought you’d forgotten.</span></p></div>`,
  ],
  [
    "tv-hi",
    1360,
    1020,
    `<div class="full k"><img src="${M}town/say-2.webp" style="width:100%;height:100%;object-fit:cover;filter:grayscale(1)"><p style="position:absolute;left:0;right:0;bottom:90px;text-align:center"><span style="background:#000c;padding:12px 26px;font-size:64px;font-weight:600">मुझे लगा तुम भूल गए</span></p></div>`,
  ],
  [
    "laptop",
    1464,
    920,
    `<div class="full" style="background:#2a2a2e;padding:70px 90px"><div style="background:#fff;border-radius:22px;height:100%;padding:60px 80px;font-size:34px;line-height:1.5;color:#0b0b0c"><p class="serif" style="font-size:78px;line-height:1">Leave on Friday</p><p style="margin-top:36px">I would like to take Friday off. My sister is getting married.</p></div></div>`,
  ],
  [
    "board",
    1080,
    1000,
    `<div class="full k" style="background:#141416">${svg(1080, 1000, `<g fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"><path d="M330 905h290l-38-300H368z"/><path d="M352 745h246" stroke-width="6"/><path d="M392 778h60M490 778h60M430 812h76M392 846h46M500 846h56" stroke-width="5" opacity=".5"/><path d="M362 605h226v-44H362z"/><path d="M475 880V668l-46-58M475 668l46-58" stroke-width="7"/><path d="M368 561L330 232h290l-38 329"/><path d="M475 556V300M443 334l32-36 32 36" stroke-width="7"/><path d="M360 474h92M498 474h94M366 514h52M520 514h62" stroke-width="5" opacity=".5"/><path d="M347 430h256" stroke-width="6"/><path d="M330 232l-62 22 74 82"/><path d="M350 232c8-62 242-62 250 0M475 180v-34" /><circle cx="475" cy="126" r="20"/><path d="M606 300h104c22 0 32 14 28 36l-36 196"/></g><g fill="#fff">${rep(26, (i) => `<circle cx="${382 + (i % 13) * 15.5}" cy="${575 + Math.floor(i / 13) * 15}" r="5"/>`)}</g><g stroke="#fff" stroke-width="4" opacity=".55" fill="none"><path d="M690 812H612M690 583h-88M740 420H618"/></g>`, 'style="position:absolute;inset:0"')}<div class="cav" style="font-size:52px;line-height:1"><p style="position:absolute;left:708px;top:786px">1. Water boils</p><p style="position:absolute;left:708px;top:557px">2. Steam pushes it<br>through the coffee</p><p style="position:absolute;left:758px;top:392px">3. Coffee<br>climbs out</p><p style="position:absolute;left:64px;top:60px;font-size:76px">How it works</p></div></div>`,
  ],
  [
    "crt",
    1275,
    930,
    `<div class="full mono" style="background:#050506;color:#fff;padding:70px;font-size:62px;line-height:1.42;text-transform:none"><p>$ xode</p><p style="opacity:.6">~/shop, ready</p><p>fix the cart</p><p style="opacity:.6">14 files read</p><p style="opacity:.6">2 lines changed</p><p style="opacity:.6">38 tests pass</p><p>_</p></div>`,
  ],
  [
    "crt-off",
    1275,
    930,
    `<div class="full mono" style="background:#050506;color:#fff;padding:70px;font-size:62px;line-height:1.42;text-transform:none"><p>$ xode</p><p style="opacity:.6">~/shop, ready</p><p>fix the cart</p><p style="opacity:.6">14 files read</p><p style="opacity:.6">2 lines changed</p><p style="opacity:.6">38 tests pass</p></div>`,
  ],
  [
    "doc-land",
    1330,
    980,
    `<div class="full w" style="padding:80px 90px"><p class="serif" style="font-size:96px;line-height:1">Minutes</p>${rep(7, (i) => `<i style="display:block;height:20px;width:${[92, 80, 88, 40, 90, 76, 52][i]}%;background:#d9d9dd;margin-top:44px;border-radius:10px"></i>`)}</div>`,
  ],
  ["ui-wire", 960, 1240, ui(0)],
  ["ui-grey", 960, 1240, ui(1)],
  ["ui-final", 960, 1240, ui(2)],
  [
    "hello-en",
    740,
    1470,
    hello(
      "ltr",
      "Good<br>morning",
      "Tuesday",
      [
        ["Breakfast", "8:00"],
        ["The fort", "10:30"],
        ["Ferry", "16:15"],
      ],
      "Show me the way",
      "",
    ),
  ],
  [
    "hello-hi",
    740,
    1470,
    hello(
      "ltr",
      "शुभ<br>प्रभात",
      "मंगलवार",
      [
        ["नाश्ता", "8:00"],
        ["किला", "10:30"],
        ["नाव", "16:15"],
      ],
      "रास्ता दिखाओ",
      "hindi",
    ),
  ],
  [
    "hello-ar",
    740,
    1470,
    hello(
      "rtl",
      "صباح<br>الخير",
      "الثلاثاء",
      [
        ["الفطور", "8:00"],
        ["القلعة", "10:30"],
        ["العبّارة", "16:15"],
      ],
      "أرني الطريق",
      "arab",
    ),
  ],
  ...TONES.map((d, i) => [`tone-${i + 1}`, 800, 1000, d]),
  ...Object.entries(TILES).map(([n, f]) => [n, 1000, 1000, f()]),
  ...Object.entries(DAYS).map(([n, f]) => [`day-${n}`, 1160, 1000, f()]),
  // these two come from the studio (scripts/toys/scenes.py), already photographed
  ["day-table", 1160, 967, null],
  ["day-clean", 1160, 967, null],
];
