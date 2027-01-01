// node shoot.cjs <folder for the .png> <folder with the @fontsource packages> [names…]
// Needs: @fontsource/{instrument-serif,anton,rozha-one,caveat,unbounded,space-mono,noto-sans-devanagari,noto-naskh-arabic,noto-sans-tamil,noto-sans-jp}
const { chromium } = require("playwright"),
  fs = require("fs"),
  path = require("path");
const ROOT = path.join(__dirname, "../..");
const face = (n, p, w, more = "") => `@font-face{font-family:${n};src:url(/fonts/${p}.woff2);font-weight:${w};${more}}`;
const css = `${face("Geist", "../geist", "100 900")}${face("Instr", "instrument-serif/files/instrument-serif-latin-400-normal", 400)}${face("Instr", "instrument-serif/files/instrument-serif-latin-400-italic", 400, "font-style:italic")}${face("Anton", "anton/files/anton-latin-400-normal", 400)}${face("Rozha", "rozha-one/files/rozha-one-latin-400-normal", 400)}${face("Caveat", "caveat/files/caveat-latin-600-normal", 600)}${face("Unb", "unbounded/files/unbounded-latin-700-normal", 700)}${face("Mono", "space-mono/files/space-mono-latin-700-normal", 700)}${[500, 700].map((w) => face("Hindi", `noto-sans-devanagari/files/noto-sans-devanagari-devanagari-${w}-normal`, w) + face("Tamil", `noto-sans-tamil/files/noto-sans-tamil-tamil-${w}-normal`, w) + face("Jp", `noto-sans-jp/files/noto-sans-jp-japanese-${w}-normal`, w) + face("Arab", `noto-naskh-arabic/files/noto-naskh-arabic-arabic-${w}-normal`, w)).join("")}
*{box-sizing:border-box;margin:0;-webkit-font-smoothing:antialiased}body{font:500 20px/1.3 Geist,Hindi,Arab}i:not(:empty){font-style:italic}h1{font-weight:700}.full{position:relative;width:100%;height:100%;overflow:hidden}.w{background:#fff;color:#0b0b0c}.k{background:#0b0b0c;color:#fff}.serif{font-family:Instr;font-weight:400}.anton{font-family:Anton;font-weight:400;letter-spacing:-.01em}.rozha{font-family:Rozha;font-weight:400}.unb{font-family:Unb;font-weight:700}.cav{font-family:Caveat;font-weight:600}.mono{font-family:Mono;font-weight:700}.hindi{font-family:Geist,Hindi}.tamil{font-family:Tamil}.jp{font-family:Jp}.arab{font-family:Geist,Arab}svg{display:block}`;
/** What the pages of shoot.cjs and film.cjs are served: the type, the pictures, and an empty page. */
const route = (fonts) => (r) => {
  const p = decodeURIComponent(new URL(r.request().url()).pathname);
  const f =
    p === "/fonts/../geist.woff2" || p === "/geist.woff2"
      ? path.join(ROOT, "media/fonts/geist.woff2")
      : p.startsWith("/fonts/")
        ? path.join(fonts, p.slice(7))
        : p === "/asleep.webp"
          ? path.join(__dirname, p)
          : p.startsWith("/media/")
            ? path.join(ROOT, p)
            : null;
  if (!f) return r.fulfill({ body: "<!DOCTYPE html><style>" + css + "</style><body></body>", contentType: "text/html" });
  fs.existsSync(f) ? r.fulfill({ path: f }) : (console.log("missing", p), r.abort());
};
module.exports = { css, route };

if (require.main === module)
  (async () => {
    const [out, fonts, ...only] = process.argv.slice(2);
    const { DESIGNS } = await import("./designs.mjs");
    fs.mkdirSync(out, { recursive: true });
    const b = await chromium.launch(),
      c = await b.newContext({ deviceScaleFactor: 1 });
    await c.route("**/*", route(fonts));
    const list = DESIGNS.filter(([n, , , inner]) => inner && (!only.length || only.includes(n)));
    await Promise.all(
      [0, 1, 2, 3].map(async (k) => {
        const g = await c.newPage();
        await g.goto("http://x/");
        for (const [n, w, h, inner] of list.filter((_, i) => i % 4 === k)) {
          await g.setViewportSize({ width: w, height: h });
          await g.evaluate(async (s) => {
            document.body.innerHTML = s;
            document.body.style.cssText = "width:100vw;height:100vh;overflow:hidden";
            await document.fonts.ready;
            await Promise.all([...document.images].map((i) => i.decode()));
            await document.fonts.ready;
          }, inner);
          await g.waitForTimeout(60);
          await g.screenshot({ path: path.join(out, n + ".png") });
        }
      }),
    );
    await b.close();
    console.log(list.length, "designs");
  })();
