// The site's other pages: /products, a page for each thing X0 does (/products/<name>), and /day. Each is a plain file that
// needs no script to be read: the words and pictures are in scripts/pages/, one file for each group, and mould.mjs gives them
// their shape. The header, the foot and the tag manager are index.html's own, so they are written once.
//
//   node scripts/pages.mjs            write the pages, the HEAD, LINKS and PRELOAD parts of index.html, and pages.xml
//   node scripts/pages.mjs --check    exit 1 if any of that is stale
//
// Run it after editing index.html, anything in scripts/pages/, and after adding a module to js/.
// Then `node csp.mjs`.
import fs from "node:fs";
import path from "node:path";
import { DAY } from "./pages/day.mjs";
import { HOME } from "./pages/home.mjs";
import { GROUPS, SHELF } from "./pages/shelf.mjs";
import { at, day, facts, head, page, shelf } from "./pages/mould.mjs";

const root = path.join(path.dirname(new URL(import.meta.url).pathname), "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");
const swap = (s, name, inner) => {
  const re = new RegExp(`(<!-- ${name}\\b[^]*?-->\\n?)[^]*?([ \\t]*<!-- /${name} -->)`);
  if (!re.test(s)) throw new Error(`index.html: no ${name} … /${name}`);
  return s.replace(re, (_, a, b) => a + inner + b);
};
const piece = (s, from, to) => {
  const a = s.indexOf(from),
    b = s.indexOf(to, a);
  if (a < 0 || b < 0) throw new Error(`index.html: no ${from} … ${to}`);
  return s.slice(a, b + to.length);
};

const ALL = GROUPS.flatMap((g) => g.pages.map((p) => [p, g])),
  find = (id) => {
    const p = ALL.find(([p]) => p.id === id)?.[0];
    if (!p) throw new Error(`no page called ${id}`);
    return p;
  };
if (new Set(ALL.map(([p]) => p.id)).size !== ALL.length) throw new Error("two pages with one name");

// js/app.js and everything it imports, so the browser asks for them all at once. The 3D (import(…)) stays out: it comes later.
function modules(f, seen = new Set()) {
  if (seen.has(f)) return seen;
  seen.add(f);
  for (const [, to] of read(f).matchAll(/(?:\bfrom|^import)\s*"(\.[^"]+)"/gm)) modules(path.join(path.dirname(f), to), seen);
  return seen;
}
const early = (f) => [...modules(f)].map((m) => `<link rel="modulepreload" href="/${m}">\n`).join("");

/* the home page's links for whoever runs no script */
const links = `  <ul>\n${[
  ["/products", SHELF.name],
  ["/day", DAY.name],
  ["/pricing", "Pricing"],
  ["/faq", "Questions, answered"],
  ["/languages", "Every language"],
  ...ALL.map(([p]) => [at(p), p.name]),
]
  .map(([href, name]) => `    <li><a href="${href}">${name.replace(/&/g, "&amp;")}</a></li>`)
  .join("\n")}\n  </ul>\n`;
let home = swap(read("index.html"), "PRELOAD", early("js/app.js"));
home = swap(home, "LINKS", links);
home = swap(home, "HEAD", head(HOME, "/"));

/* what every page takes from index.html */
const tags = piece(home, "<!-- Google Tag Manager -->", "<!-- End Google Tag Manager -->"),
  none = piece(home, "<!-- Google Tag Manager (noscript) -->", "<!-- End Google Tag Manager (noscript) -->"),
  ads = piece(home, "<!-- Meta's pixel", "async></script>"),
  top = piece(home, "<header", "</header>"),
  foot = piece(home, "<footer", "</footer>");
const write = (p, to, up, body, now) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
${tags}
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#ffffff">
${ads}
${head(p, to)}<script type="application/ld+json">${JSON.stringify(facts(p, to, up))}</script>
<link rel="icon" href="/favicon-32x32.png" type="image/png" sizes="32x32">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/media/fonts/geist.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/site.css">
<link rel="stylesheet" href="/css/page.css">
${early("js/page.js")}</head>
<body>
${none}
${top.replace('class="top"', 'class="top solid"').replace(`<a href="${now}"`, `<a href="${now}" aria-current="${now === to ? "page" : "true"}"`)}
${body}
${foot}
<script type="module" src="/js/page.js"></script>
</body>
</html>
`;

const out = new Map([["index.html", home]]),
  paths = ["/products", "/day", ...ALL.map(([p]) => at(p))];
out.set("products.html", write(SHELF, "/products", [], shelf(SHELF, GROUPS), "/products"));
out.set("day.html", write(DAY, "/day", [], day(DAY, find), "/day"));
for (const [p, g] of ALL) out.set(`${at(p).slice(1)}.html`, write(p, at(p), [[SHELF.name, "/products"]], page(p, g), "/products"));
out.set(
  "pages.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>https://x0bot.com${p}</loc></url>`).join("\n")}\n</urlset>\n`,
);

const check = process.argv.includes("--check"),
  stale = [];
fs.mkdirSync(path.join(root, "products"), { recursive: true });
for (const [f, text] of out) {
  if (fs.existsSync(path.join(root, f)) && read(f) === text) continue;
  if (check) stale.push(f);
  else {
    fs.writeFileSync(path.join(root, f), text);
    console.log(`wrote ${f}`);
  }
}
/* a page that has lost its words */
for (const f of fs.readdirSync(path.join(root, "products"))) if (!out.has(`products/${f}`)) stale.push(`products/${f} (no longer made: delete it)`);
if (stale.length) {
  console.error(`stale: ${stale.join(", ")}. Run node scripts/pages.mjs`);
  process.exit(1);
}
if (check) console.log("pages in sync");
