// The Content-Security-Policy of the site's pages (vercel.json) allows their inline
// <script>, the tag manager's loader, by its sha256, so ANY edit to it changes its
// hash, and a stale hash stops that block from running. Two rules carry the policy:
// "/(|index\\.html)" for the home page and "/(day|products|products/…)" for the others, whose
// files scripts/pages.mjs makes from index.html, so their inline blocks are the same.
// Run this after every such edit (and after every sync), then deploy both files:
//
//   node csp.mjs            write the hashes into vercel.json, then remake deploy/nginx/ from it
//   node csp.mjs --check    exit 1 if vercel.json or deploy/nginx/ is stale
//
// It edits one value in each rule, and in it only the hashes after script-src 'self'
// and style-src 'self'. Every other directive is by hand. The file is edited in place,
// so its layout, one rewrite to a line, is kept. It also refuses a page the second rule
// does not match (it would be served with no policy), and a page whose inline blocks
// are not index.html's.
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import fs from "node:fs";

const at = (f) => new URL(f, import.meta.url);
const read = (f) => fs.readFileSync(at(f), "utf8");
const die = (msg) => { console.error(msg); process.exit(1); };
// Only attribute-less tags: the JSON-LD block is data, never executed, and needs no hash.
const hashes = (html, tag) => [...html.matchAll(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`, "g"))]
  .map((m) => ` 'sha256-${createHash("sha256").update(m[1], "utf8").digest("base64")}'`).join("");

const before = read("vercel.json"), rules = JSON.parse(before).headers || [], html = read("index.html");
const HOME = "/(|index\\.html)", OTHERS = "/(day|products|products/[a-z0-9-]+)";
const cspOf = (r) => r && (r.headers || []).find((h) => h.key === "Content-Security-Policy")?.value;
const home = rules.find((r) => r.source === HOME), others = rules.find((r) => r.source === OTHERS);
if (!cspOf(home) || !cspOf(others)) die("vercel.json: the home page's rule and the other pages' rule must each carry a Content-Security-Policy");

const inline = (h) => hashes(h, "script") + hashes(h, "style") + JSON.stringify([...h.matchAll(/\sstyle="[^"]*"/g)].map((m) => m[0]));
const pages = (dir) => fs.readdirSync(at(dir)).filter((f) => f.endsWith(".html") && f !== "index.html").map((f) => dir.slice(2) + f.slice(0, -5));
const there = [...pages("./"), ...pages("./products/")], lost = there.filter((p) => !new RegExp(`^${OTHERS}$`).test(`/${p}`));
if (lost.length) die(`no rule of vercel.json gives these pages their policy: ${lost.join(", ")}`);
for (const p of there) if (inline(read(`${p}.html`)) !== inline(html)) die(`${p}.html: its inline blocks are not index.html's. Run node scripts/pages.mjs`);

const fresh = (value) => value
  .replace(/script-src 'self'( 'sha256-[^']+')*/, `script-src 'self'${hashes(html, "script")}`)
  .replace(/style-src 'self'( 'sha256-[^']+')*/, `style-src 'self'${hashes(html, "style")}`);
let after = before;
for (const old of new Set([cspOf(home), cspOf(others)])) after = after.replaceAll(JSON.stringify(old), () => JSON.stringify(fresh(old)));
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
