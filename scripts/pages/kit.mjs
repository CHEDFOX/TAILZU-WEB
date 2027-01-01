// The pieces every picture on a page is put together from: what somebody said, what X0 answers, a card, a window, a terminal,
// a photograph, a finished design, a sound. css/page.css gives them their look; every size in it is one of the site's four.
import fs from "node:fs";
import { DESIGNS } from "../designs/designs.mjs";

const ROOT = new URL("../../", import.meta.url);
export const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
/* names and commands that keep their own letters, whatever the site does with capitals (css: .asis) */
const OWN = /`([^`]+)`|\b(iPhone|iCloud|macOS|Node\.js|x0bot\.com(?:\/[a-z/]+)?|[\w/-]+\.(?:pdf|docx|tsx?|srt|vtt)\b)|(\.(?:srt|vtt)\b)/g;
export const w = (s) => s.replace(OWN, (_, code, name, ext) => `<span class="asis">${code ?? name ?? ext}</span>`);
/** The same words without any marks, for a title or a search engine. */
export const plain = (s) => s.replace(/`/g, "").replace(/<[^>]+>/g, "");

const el = (tag, cls, inner) => `<${tag}${cls ? ` class="${cls}"` : ""}>${inner}</${tag}>`;

/** What you say, and what X0 answers. */
export const you = (s) => el("p", "you", w(s));
export const x0 = (s) => el("p", "x0", w(s));

/** Lines with something on the right: [left, right, small line under the left]. */
export const rows = (list) => el("ul", "rows", list.map(([a, b, c]) => `<li><span>${w(a)}${c ? el("small", "", w(c)) : ""}</span>${b ? el("span", "r", w(b)) : ""}</li>`).join(""));
/** Small blocks that fill when a thing is done: [done, what, right]. */
export const todo = (list) =>
  el("ul", "rows todo", list.map(([on, a, b]) => `<li${on ? ' class="on"' : ""}><i></i><span>${w(a)}</span>${b ? el("span", "r", w(b)) : ""}</li>`).join(""));
/** The two buttons on everything that matters. */
export const keys = (yes, no) => el("p", "keys", el("b", "", w(yes)) + (no ? el("span", "", w(no)) : ""));
export const card = (title, ...inner) => el("div", "card", (title ? el("p", "t", w(title)) : "") + inner.join(""));
export const note = (s) => el("p", "note", w(s));
/** A sheet of paper with words on it. */
export const sheet = (title, ...paras) => el("div", "card sheet", (title ? el("p", "t", w(title)) : "") + paras.map((p) => el("p", "", w(p))).join(""));
/** What was there, and what is there now. */
export const swap = (was, now) => el("div", "card swap", el("p", "was", w(was)) + el("p", "", w(now)));
/** A box somebody is typing in. */
export const box = (s, label) => el("div", "card box", (label ? el("small", "", w(label)) : "") + `<p>${w(s)}<i class="caret"></i></p>`);
/** A few words each in a capsule; on: which one is chosen. */
export const tags = (list, on = -1) => el("p", "tags", list.map((t, i) => `<span${i === on ? ' class="on"' : ""}>${w(t)}</span>`).join(""));

/** Lines of a file. "+" came in, "-" went out. */
export const code = (file, lines) =>
  el(
    "div",
    "card code asis",
    `<p class="t">${esc(file)}</p><pre>${lines.map((l) => `<span${/^[+-]/.test(l) ? ` class="${l[0] === "+" ? "add" : "cut"}"` : ""}>${esc(l.slice(1)) || " "}</span>`).join("")}</pre>`,
  );
/** A terminal. "$" is what somebody typed. */
export const term = (lines) => el("div", "card term asis", `<pre>${lines.map((l) => `<span${l[0] === "$" ? "" : ' class="d"'}>${esc(l)}</span>`).join("")}</pre>`);
/** A table: the first row is its head, the last column lines up on the right. */
export const table = (list) => `<table>${list.map((r, i) => `<tr>${r.map((c) => (i ? `<td>${w(c)}</td>` : `<th>${w(c)}</th>`)).join("")}</tr>`).join("")}</table>`;
/** Files on a desk: [name, kind]. */
export const files = (list) => el("ul", "files", list.map(([n, k]) => `<li><i>${w(k)}</i><span>${w(n)}</span></li>`).join(""));

/** The top of a window, with a ring round the button somebody asked about: its tabs, which one is open, what is under it, which one it is. */
export const ringed = (tabs, open, tools, which) =>
  `<div class="card window">${el("p", "tabs", tabs.map((t, i) => `<span${i === open ? ' class="on"' : ""}>${t}</span>`).join(""))}${el("p", "tools", tools.map((t, i) => (i === which ? `<b>${t}</b>` : `<span>${t}</span>`)).join(""))}<i></i><i></i><i></i></div>`;

/* ---- pictures ---- */
const size = Object.fromEntries(DESIGNS.map(([n, W, H]) => [n, [W, H]]));
/** A finished design (scripts/designs). cls says how it stands in its tile: print, wide, sq, big, tall, phone, screen, site, keys. */
const picture = (name, alt = "") => {
  if (!size[name]) throw new Error(`no design called ${name}`);
  return `<img src="/media/made/${name}.webp" alt="${esc(alt)}" width="${size[name][0]}" height="${size[name][1]}" loading="lazy" decoding="async">`;
};
/** The same drawing with its one small movement (scripts/designs/moves.mjs), where it has one: it moves while it can be seen (js/stage.js). */
const moving = (name, alt) =>
  fs.existsSync(new URL(`media/made/${name}.mp4`, ROOT))
    ? picture(name, alt)
        .replace(
          /^<img src="([^"]+)" alt="([^"]*)"(.*?) loading.*$/,
          '<video data-loop muted playsinline loop preload="none" poster="$1" src="/media/made/' + name + '.mp4" aria-label="$2"$3></video>',
        )
        .replace(' aria-label=""', "")
    : picture(name, alt);
export const art = (name, cls, alt) => `<figure class="art ${cls}">${moving(name, alt)}</figure>`;
/** One picture, and the same one afterwards: the second comes over the first. */
export const wipe = (a, b, alt) => `<figure class="art full wipe">${picture(a, alt)}${picture(b)}<i></i></figure>`;
export const fan = (...three) => el("div", "fan", three.map((n) => art(n, "")).join(""));
/** Something made in three dimensions (scripts/toys). */
export const model = (name) => `<figure class="full model"><img src="/media/toys/${name}.webp" alt="" width="960" height="800" loading="lazy" decoding="async"></figure>`;
/** A photograph from media/. cls: full (the whole tile), sq, slim, wide, grey. */
export const photo = (src, cls = "", words = "") =>
  `<figure class="ph ${cls}"><img src="/media/${src}.webp" alt="" loading="lazy" decoding="async">${words ? el("figcaption", "", w(words)) : ""}</figure>`;
export const strip = (...list) => el("div", "strip", list.join(""));
/** A clip that moves while it can be seen, without a sound until somebody presses it (js/play.js). */
export const clip = (src, poster, words) =>
  `<figure class="ph full clip"><video muted playsinline loop preload="none" poster="/media/${poster}.webp" src="/media/${src}.mp4"></video><button type="button" data-hear aria-pressed="false"><span>${w(words)}</span></button></figure>`;

const svg = (W, H, inner, cls) => `<svg class="${cls}" viewBox="0 0 ${W} ${H}" aria-hidden="true">${inner}</svg>`;
/** How loud a sound of ours is from start to end, from the file beside it. */
function loud(name, n) {
  const d = JSON.parse(fs.readFileSync(new URL(`media/day/${name}.json`, ROOT), "utf8")),
    all = (d.bands || [d.loud]).slice(0, 4),
    len = all[0].length;
  return Array.from({ length: n }, (_, i) => {
    let sum = 0,
      c = 0;
    for (const b of all) for (let k = Math.floor((i * len) / n); k < ((i + 1) * len) / n; k++, c++) sum += b.charCodeAt(k) - 48;
    return Math.min(1, sum / c / 26);
  });
}
const wave = (v) => {
  const bars = (cls) =>
    svg(
      v.length * 4,
      24,
      v
        .map((h, i) => {
          const t = Math.max(2, Math.round(h * 24));
          return `<rect x="${i * 4}" y="${(24 - t) / 2}" width="2" height="${t}" rx="1"/>`;
        })
        .join(""),
      cls,
    );
  return `<span class="wave">${bars("")}${bars("past")}</span>`;
};
const PLAY = `<svg viewBox="0 0 16 16" aria-hidden="true"><path class="go" d="M5 3.2v9.6a.6.6 0 0 0 .9.5l7.6-4.8a.6.6 0 0 0 0-1L5.9 2.7a.6.6 0 0 0-.9.5z"/><path class="no" d="M4.5 3h2.4v10H4.5zM9.1 3h2.4v10H9.1z"/></svg>`;
/** A sound with a button of its own. It plays when it is pressed, never before (js/play.js). */
export const sound = (file, name, kind) =>
  `<div class="card tune"><button type="button" data-play="/media/day/${file}.mp3" aria-pressed="false" aria-label="Play ${esc(name)}">${PLAY}</button><p><b>${w(name)}</b><small>${w(kind)}</small></p>${wave(loud(file, 32))}</div>`;
/** A song with its cover. */
export const tune = (cover, file, name, kind) =>
  `<div class="card tune"><button type="button" data-play="/media/day/${file}.mp3" aria-pressed="false" aria-label="Play ${esc(name)}"><img src="/media/made/${cover}.webp" alt="" width="900" height="900" loading="lazy" decoding="async">${PLAY}</button><p><b>${w(name)}</b><small>${w(kind)}</small></p>${wave(loud(file, 24))}</div>`;
/** The same picture of a sound, with nothing to press. */
export const hum = (file, n = 48) => `<p class="hum">${wave(loud(file, n))}</p>`;

/** Bars of a chart: [label, value]. */
export const chart = (list) => {
  const max = Math.max(...list.map(([, v]) => v));
  return el(
    "div",
    "card chart",
    list
      .map(
        ([l, v], i) =>
          `<p>${svg(8, 64, `<rect width="8" height="${Math.round((v / max) * 64)}" y="${64 - Math.round((v / max) * 64)}" rx="2"/>`, i === list.length - 1 ? "on" : "")}<small>${w(l)}</small></p>`,
      )
      .join(""),
  );
};
