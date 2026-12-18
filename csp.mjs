// The Content-Security-Policy of the home page (vercel.json, the header rule
// for "/(|index\\.html)") allows index.html's inline <script> and <style> by
// their sha256, so ANY edit to one of them — a hand edit, or
// tulmi/scripts/sync-site.mts rewriting the copy inside the script — changes
// its hash, and a stale hash stops that block from running.
// The feature pages (mail.html, code.html, studio.html) have a rule of their own,
// "/(mail|code|studio)", and the same hazard: their inline blocks are the tag
// manager's loader and its <noscript> frame, copied byte for byte from index.html,
// and nothing else. So the three pages must carry the SAME inline blocks (this
// fails if they differ, if a page the rule names is missing, or if a page has an
// inline <script> or <style> or a style="" that is not the tag manager's).
// Run this after every such edit (and after every sync), then deploy both files:
//
//   node csp.mjs            write the hashes into vercel.json, then remake deploy/nginx/ from it
//   node csp.mjs --check    exit 1 if vercel.json or deploy/nginx/ is stale
//
// It edits ONE value per rule: the CSP of the home page's rule (not /demo/*'s, which
// allows no inline script at all) and the CSP of the feature pages' rule, and in
// each only the hash runs after script-src 'self' and style-src 'self'. Every other
// directive is by hand. The file is edited in place (that one JSON string is swapped
// for its new value), so its layout, one rewrite to a line, is kept.
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import fs from "node:fs";

const at = (f) => new URL(f, import.meta.url);
const read = (f) => fs.readFileSync(at(f), "utf8");
const die = (msg) => { console.error(msg); process.exit(1); };
const sha = (text) => `'sha256-${createHash("sha256").update(text, "utf8").digest("base64")}'`;
// Only attribute-less tags: the JSON-LD block is data, never executed, and needs no hash.
const hashes = (html, tag) => [...html.matchAll(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`, "g"))].map((m) => sha(m[1])).join(" ");
// "script-src 'self'" and its hashes, rewritten to the given ones (none: just 'self')
const withHashes = (value, scripts, styles) => value
  .replace(/script-src 'self'( 'sha256-[^']+')*/, `script-src 'self'${scripts && " " + scripts}`)
  .replace(/style-src 'self'( 'sha256-[^']+')*/, `style-src 'self'${styles && " " + styles}`);

const before = read("vercel.json");
const json = JSON.parse(before);
const cspOf = (source) => {
  const rule = (json.headers || []).find((h) => h.source === source);
  const csp = rule && (rule.headers || []).find((h) => h.key === "Content-Security-Policy");
  if (!csp) die(`vercel.json: no Content-Security-Policy on the ${source} rule`);
  return csp.value;
};

// the home page
const html = read("index.html");
const homeOld = cspOf("/(|index\\.html)");
const homeNew = withHashes(homeOld, hashes(html, "script"), hashes(html, "style"));

// the feature pages: the same blocks on each, and nothing inline besides them
const FEATURE = "/(mail|code|studio)";
const names = (/^\/\(([a-z0-9-]+(?:\|[a-z0-9-]+)*)\)$/.exec(FEATURE) || die(`csp.mjs: cannot read the pages out of ${FEATURE}`))[1].split("|");
const gtm = /<iframe [^>]*style="([^"]*)"/.exec(html);
if (!gtm) die("index.html: the tag manager's <noscript> frame, with its style attribute, is gone");
let blocks;
for (const name of names) {
  const file = `${name}.html`;
  if (!fs.existsSync(at(file))) die(`${file} is missing, and the ${FEATURE} rule names it`);
  const page = read(file);
  // an inline <script> is one with no src (JSON-LD is data, and needs no hash); there is no inline <style> at all
  const inline = [...page.matchAll(/<script(?![^>]*\bsrc=)[^>]*>/g)].filter((m) => m[0] !== "<script>" && !/\btype="application\/ld\+json"/.test(m[0]));
  if (inline.length) die(`${file}: an inline <script> besides the tag manager's (${inline[0][0]}); the rule allows only that one`);
  if (/<style\b/.test(page)) die(`${file}: an inline <style>; the feature pages have none (css/feature.css)`);
  const attrs = [...page.matchAll(/\sstyle="([^"]*)"/g)].map((m) => m[1]);
  if (attrs.some((a) => a !== gtm[1])) die(`${file}: a style="" attribute that is not the tag manager's frame`);
  const mine = JSON.stringify({ scripts: hashes(page, "script"), styles: hashes(page, "style"), noscripts: [...page.matchAll(/<noscript>[\s\S]*?<\/noscript>/g)].map((m) => m[0]).filter((n) => n.includes("googletagmanager.com")) });
  if (blocks === undefined) blocks = { file, mine };
  else if (mine !== blocks.mine) die(`${file}'s inline blocks differ from ${blocks.file}'s: they must be identical to index.html's tag manager`);
}
const loader = JSON.parse(blocks.mine);
if (!loader.scripts) die(`${blocks.file}: the tag manager's loader <script> is missing`);
const featOld = cspOf(FEATURE);
const featNew = withHashes(featOld, loader.scripts, loader.styles);
if (!featNew.includes(sha(gtm[1]))) die(`vercel.json: the ${FEATURE} CSP lacks the hash of the tag manager frame's style attribute ${sha(gtm[1])} ('unsafe-hashes')`);

let after = before;
for (const [old, value] of [[homeOld, homeNew], [featOld, featNew]]) {
  const was = JSON.stringify(old);
  if (after.split(was).length !== 2) die("vercel.json: each page's CSP value must appear exactly once");
  after = after.replace(was, () => JSON.stringify(value));
}
JSON.parse(after);
if (process.argv.includes("--check")) {
  if (after !== before) die("vercel.json CSP is stale: run node csp.mjs");
  console.log("CSP in sync");
} else {
  fs.writeFileSync(at("vercel.json"), after);
  console.log(after === before ? "CSP already in sync" : "vercel.json CSP updated");
}
// The VPS serves what vercel.json says, through the nginx config made from it.
const nginx = [new URL("deploy/nginx.mjs", import.meta.url).pathname];
if (process.argv.includes("--check")) nginx.push("--check");
execFileSync(process.execPath, nginx, { stdio: "inherit" });
