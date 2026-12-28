// The site's other pages. Each has an address and a file of its own (day.html is
// served at /day), and every file is index.html with three things changed: the head
// a search engine or a shared link reads, the words shown without JavaScript, and
// nothing else, since js/app.js draws the page the address asks for.
//
//   node scripts/pages.mjs            write them, the PRELOAD list in index.html and pages.xml
//   node scripts/pages.mjs --check    exit 1 if any of that is stale
//
// Run it after editing index.html, js/pages/places.js or js/pages/jobs.js, after
// adding a module to js/, and after the backend's sync. Then `node csp.mjs`.
import fs from "node:fs";
import path from "node:path";
import { JOBS } from "../js/pages/jobs.js";
import { DAY, SAY } from "../js/pages/places.js";
import { to } from "../js/where.js";

const root = path.join(path.dirname(new URL(import.meta.url).pathname), "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const plain = (s) =>
  s
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
const swap = (s, name, inner) => {
  const re = new RegExp(`(<!-- ${name}\\b[^]*?-->\\n?)[^]*?([ \\t]*<!-- /${name} -->)`);
  if (!re.test(s)) throw new Error(`index.html: no ${name} … /${name}`);
  return s.replace(re, (_, a, b) => a + inner + b);
};

/** Every page but the home page: its name, its title, what it is about, and its words. */
export const PAGES = [
  ...[DAY, SAY].map((p) => ({ id: p.id, name: p.name, title: p.title, about: p.about, h1: p.name, words: [p.about] })),
  ...JOBS.map((j) => ({
    id: j.id,
    name: j.name,
    title: `${j.name} with X0 Bot`,
    about: `${j.head} ${j.sub}`,
    h1: j.head,
    words: [j.sub, `You say: “${plain(j.ask)}”`, ...j.facts.map((f) => f + ".")],
  })),
];

// js/app.js and everything it imports, so the browser asks for them all at once. The 3D (import(…)) stays out: it comes later.
function modules(f = "js/app.js", seen = new Set()) {
  if (seen.has(f)) return seen;
  seen.add(f);
  for (const [, to] of read(f).matchAll(/\bfrom\s*"(\.[^"]+)"/g)) modules(path.join(path.dirname(f), to), seen);
  return seen;
}
const links = `  <ul>\n${PAGES.map((p) => `    <li><a href="${to(p.id)}">${p.name}</a></li>`).join("\n")}\n  </ul>\n`;
let home = swap(read("index.html"), "PRELOAD", [...modules()].map((f) => `<link rel="modulepreload" href="/${f}">\n`).join(""));
home = swap(home, "LINKS", links);

const head = (p) => `<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.about)}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
<link rel="canonical" href="https://x0bot.com${to(p.id)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="X0 Bot">
<meta property="og:url" content="https://x0bot.com${to(p.id)}">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.about)}">
<meta property="og:image" content="https://x0bot.com/media/home/card.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="X0 Bot">
<meta name="twitter:card" content="summary_large_image">
<meta name="apple-itunes-app" content="app-id=6784811357">
<link rel="icon" href="https://x0bot.com/favicon.ico" sizes="48x48">
<link rel="icon" href="https://x0bot.com/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="https://x0bot.com/apple-touch-icon.png">
`;
const out = new Map([["index.html", home]]);
for (const p of PAGES) {
  let html = home.replace(/<!-- SEO:HEAD[^]*?<!-- \/SEO:HEAD -->\n/, () => `<!-- Written by scripts/pages.mjs from index.html: edit that, not this. -->\n${head(p)}`);
  html = swap(html, "WORDS", `<div class="nojs">\n  <h1>${esc(p.h1)}</h1>\n${p.words.map((w) => `  <p>${esc(w)}</p>`).join("\n")}\n${links}</div>\n`);
  out.set(to(p.id).slice(1) + ".html", html);
}
out.set(
  "pages.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PAGES.map((p) => `  <url><loc>https://x0bot.com${to(p.id)}</loc></url>`).join("\n")}\n</urlset>\n`,
);

const check = process.argv.includes("--check"),
  stale = [];
for (const [f, text] of out) {
  if (fs.existsSync(path.join(root, f)) && read(f) === text) continue;
  if (check) stale.push(f);
  else {
    fs.writeFileSync(path.join(root, f), text);
    console.log(`wrote ${f}`);
  }
}
if (stale.length) {
  console.error(`stale: ${stale.join(", ")}. Run node scripts/pages.mjs`);
  process.exit(1);
}
if (check) console.log("pages in sync");
