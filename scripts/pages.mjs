// The site's other pages. Each has an address and a file of its own (day.html is
// served at /day), and every file is index.html with three things changed: the head
// a search engine or a shared link reads, the words shown without JavaScript, and
// nothing else, since js/app.js draws the page the address asks for.
//
//   node scripts/pages.mjs            write them, the HEAD and the PRELOAD list in index.html, and pages.xml
//   node scripts/pages.mjs --check    exit 1 if any of that is stale
//
// Run it after editing index.html or js/pages/places.js, and after adding a
// module to js/. Then `node csp.mjs`.
import fs from "node:fs";
import path from "node:path";
import { DAY, HOME } from "../js/pages/places.js";
import { to } from "../js/where.js";

const root = path.join(path.dirname(new URL(import.meta.url).pathname), "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const swap = (s, name, inner) => {
  const re = new RegExp(`(<!-- ${name}\\b[^]*?-->\\n?)[^]*?([ \\t]*<!-- /${name} -->)`);
  if (!re.test(s)) throw new Error(`index.html: no ${name} … /${name}`);
  return s.replace(re, (_, a, b) => a + inner + b);
};

/* The day's moments, as js/pages/scenes.js has them: what is on the page, for the crawlers that run no script (most of the AI ones). */
const day = read("js/pages/scenes.js"),
  part = (k) => [...day.matchAll(new RegExp(`^ {4}${k}: ("(?:[^"\\\\]|\\\\.)*"),?$`, "gm"))].map((m) => JSON.parse(m[1])),
  [heads, lines] = [part("h"), part("p")];
if (heads.length < 6 || heads.length !== lines.length) throw new Error(`js/pages/scenes.js: ${heads.length} headings, ${lines.length} lines`);
const moments = heads.map((h, i) => `  <h2>${esc(h)}</h2>\n  <p>${esc(lines[i])}</p>`);

/** Every page but the home page: its name, its title, what it is about, and its words. */
export const PAGES = [{ ...DAY, words: [`  <p>${esc(DAY.about)}</p>`, ...moments] }];

// js/app.js and everything it imports, so the browser asks for them all at once. The 3D (import(…)) stays out: it comes later.
function modules(f = "js/app.js", seen = new Set()) {
  if (seen.has(f)) return seen;
  seen.add(f);
  for (const [, to] of read(f).matchAll(/\bfrom\s*"(\.[^"]+)"/g)) modules(path.join(path.dirname(f), to), seen);
  return seen;
}
/* the backend's pages that say more in words */
const MORE = [
  ["/ai-assistant", "What X0 Bot does"],
  ["/ai-meeting-notes", "Meeting notes"],
  ["/faq", "Questions, answered"],
  ["/pricing", "Pricing"],
  ["/languages", "Every language"],
];
const links = `  <ul>\n${[...PAGES.map((p) => [to(p.id), p.name]), ...MORE].map(([href, name]) => `    <li><a href="${href}">${name}</a></li>`).join("\n")}\n  </ul>\n`;
let home = swap(read("index.html"), "PRELOAD", [...modules()].map((f) => `<link rel="modulepreload" href="/${f}">\n`).join(""));
home = swap(home, "LINKS", links);

const head = (p) => `<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.about)}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
<link rel="canonical" href="https://x0bot.com${to(p.id)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="X0 Bot">
<meta property="og:url" content="https://x0bot.com${to(p.id)}">
<meta property="og:title" content="${esc(p.card)}">
<meta property="og:description" content="${esc(p.about)}">
<meta property="og:image" content="https://x0bot.com/media/home/card.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="A day with X0. You say it, X0 does it: on your phone, then at your desk.">
<meta name="twitter:card" content="summary_large_image">
<meta name="apple-itunes-app" content="app-id=6784811357">
<link rel="icon" href="https://x0bot.com/favicon.ico" sizes="48x48">
<link rel="icon" href="https://x0bot.com/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="https://x0bot.com/apple-touch-icon.png">
`;
home = swap(home, "HEAD", head(HOME));
/* where the page stands on the site, for search engines */
const SITE = "https://x0bot.com",
  facts = (p) => ({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": SITE + to(p.id), url: SITE + to(p.id), name: p.name, description: p.about, inLanguage: "en", isPartOf: { "@id": `${SITE}/#website` }, about: { "@id": `${SITE}/#app` } },
      { "@type": "BreadcrumbList", itemListElement: [["X0 Bot", "/"], [p.name, to(p.id)]].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + path })) },
    ],
  });
const out = new Map([["index.html", home]]);
for (const p of PAGES) {
  let html = swap(home, "HEAD", head(p));
  html = html.replace(/<!-- FACTS\b[^]*?<!-- \/FACTS -->\n/, () => `<script type="application/ld+json">${JSON.stringify(facts(p))}</script>\n`);
  html = html.replace(/<link rel="preload" href="\/media\/home\/pen\.webp"[^>]*>\n/, ""); // the home page's own picture
  html = swap(html, "WORDS", `<div class="nojs">\n  <h1>${esc(p.name)}</h1>\n${p.words.join("\n")}\n${links}</div>\n`);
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
