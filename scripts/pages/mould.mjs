// The shapes of the product pages. Each one teaches one thing X0 does on a single stage: what you say, what X0 does about it, step by
// step, and what you get. Under it: three things about it in large letters, what else it can make, three plain answers, and what is near it.
// /products has the same stage for every category, under the names of the things in it. js/stage.js lets it happen in order; without a script it is all there at once.
// The words come from the files beside this one; the pictures of things are scripts/toys, one for each page.
import fs from "node:fs";
import { esc, plain, w } from "./kit.mjs";

const MOVES = JSON.parse(fs.readFileSync(new URL("../toys/moves.json", import.meta.url), "utf8"));
export const at = (p) => `/products/${p.id}`;
const GET = (place) => `<a class="btn" href="/download" data-place="${place}">Get X0 Bot</a>`;
/* the thing that stands for it; data-move: where in the picture it moves, in how many frames, and how (js/toy.js) */
const toy = (id, first) =>
  `<figure class="toy"${MOVES[id] ? ` data-move="${MOVES[id].join(" ")}"` : ""}><img src="/media/toys/${id}.webp" alt="" width="960" height="800" ${first ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></figure>`;
/* somebody's words, between their marks; a command stands as it is */
const said = (s) => (s[0] === "`" ? w(s) : `“${w(s.replace(/“/g, "‘").replace(/”/g, "’"))}”`);
/* a number at the start of a figure stands by itself, so it can count up to what it says (js/stage.js) */
const fig = (s) => s.replace(/^\d[\d,]*/, (n) => `<i>${n}</i>`);
const pic = (inner) => `<div class="pic"><div class="in">${inner}</div></div>`;
const asks = (p, first) => `<div class="asks"><h3>${w(p.who || "You say")}</h3><p class="said">${said(p.say)}</p>${toy(p.id, first)}</div>`;

/** A page for one thing X0 does. */
export const page = (p, group) => `<main class="page">
<header class="head"><div><p class="where"><a href="/products">Products</a> <a href="/products#${group.id}">${w(group.name)}</a></p>
<h1>${w(p.h)}</h1>
<p class="lead">${w(p.p)}</p></div>
${GET(p.id)}</header>
<section class="stage">
${asks(p, 1)}
<div class="acts"><h3>X0 does</h3><ol class="does">${p.does.map(([a, b]) => `<li><b>${w(a)}</b><span>${w(b)}</span></li>`).join("")}</ol><button type="button" class="again" hidden>Show me again</button></div>
<div class="gets"><h3>You get</h3><div class="in">${p.get.join("")}</div></div>
</section>
<section class="short"><h2>In short</h2><ul>${p.short.map(([k, s]) => `<li><b>${fig(w(k))}</b><span>${w(s)}</span></li>`).join("")}</ul></section>
<section class="made">${p.ex.map(([say, line, ...inner]) => `<figure>${pic(inner.join(""))}<figcaption><b>${said(say)}</b>${line ? `<span>${w(line)}</span>` : ""}</figcaption></figure>`).join("\n")}</section>${p.sample ? `\n<p class="sample">${w(p.sample)}</p>` : ""}
<section class="know"><h2>Good to know</h2><dl>${p.know.map(([q, a]) => `<div><dt>${w(q)}</dt><dd>${w(a)}</dd></div>`).join("")}</dl></section>
<nav class="near"><h2>More in ${w(group.name)}</h2><ul>${group.pages
  .filter((o) => o !== p)
  .map((o) => `<li><a href="${at(o)}">${w(o.name)}</a></li>`)
  .join("")}</ul></nav>
</main>`;

/* one thing on the stage of its category: what it is for in a line, then the same three parts as on its own page */
const scene = (p, i, first) => `<div class="scene${i ? "" : " on"}"><p class="about"><b>${w(p.line)}</b> <a href="${at(p)}">See ${w(p.name)}</a></p>
${asks(p, first)}
<div class="acts"><h3>X0 does</h3><ol class="does">${p.does.map(([a]) => `<li><b>${w(a)}</b></li>`).join("")}</ol></div>
<div class="gets"><h3>You get</h3><div class="in">${p.get.join("")}</div></div></div>`;

/** Everything X0 does: each category, the things in it by name in a row, and under them a stage that shows the one that is chosen (js/shelf.js). */
export const shelf = (s, groups) => `<main class="page shelf">
<header class="head"><div><h1>${w(s.h)}</h1>
<p class="lead">${w(s.p)}</p></div></header>
<nav class="jump">${groups.map((g) => `<a href="#${g.id}">${w(g.name)}</a>`).join("")}</nav>
${groups
  .map(
    (g, k) => `<section class="cat" id="${g.id}"><div class="pick"><h2>${w(g.name)}</h2>
<ul>${g.pages.map((p, i) => `<li><a href="${at(p)}"${i ? "" : ' class="on"'}>${w(p.name)}</a></li>`).join("")}</ul></div>
<div class="scenes">${g.pages.map((p, i) => scene(p, i, !k && !i)).join("\n")}</div></section>`,
  )
  .join("\n")}
</main>`;

/** A day with X0, morning to night: a few lines, and a picture of the one that is chosen (js/day.js). */
export const day = (d, find) => `<main class="page day">
<header class="head"><div><h1>${w(d.h)}</h1>
<p class="lead">${w(d.p)}</p></div></header>
<ol class="hours">${d.hours.map(([t, s], i) => `<li><button type="button" aria-pressed="${!i}"><time>${t}</time><span>${w(s)}</span></button></li>`).join("")}</ol>
<div class="views">${d.hours
  .map(
    ([, , line, id, ...inner], i) =>
      `<div class="hour${i ? "" : " on"}"><div class="pic">${inner.join("")}</div><p class="tale"><span>${w(line)}</span> <a href="${at(find(id))}">${w(find(id).name)}</a></p></div>`,
  )
  .join("\n")}</div>
</main>`;

/* ---- what a search engine and a shared link read ---- */
const SITE = "https://x0bot.com";
export const head = (p, path) => `<title>${esc(p.title)}</title>
<meta name="description" content="${esc(plain(p.p))}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
<link rel="canonical" href="${SITE + path}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="X0 Bot">
<meta property="og:url" content="${SITE + path}">
<meta property="og:title" content="${esc(plain(p.card || p.h))}">
<meta property="og:description" content="${esc(plain(p.p))}">
<meta property="og:image" content="${SITE}/media/home/card.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="A day with X0. You say it, X0 does it: on your phone, then at your desk.">
<meta name="twitter:card" content="summary_large_image">
<meta name="apple-itunes-app" content="app-id=6784811357">
<link rel="icon" href="${SITE}/favicon.ico" sizes="48x48">
<link rel="icon" href="${SITE}/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${SITE}/apple-touch-icon.png">
`;
/** Where the page stands on the site, and the questions it answers. up: the pages above it, [name, path]. */
export const facts = (p, path, up) => {
  const trail = [["X0 Bot", "/"], ...up, [p.name, path]];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": SITE + path,
        url: SITE + path,
        name: p.name,
        description: plain(p.p),
        inLanguage: "en",
        isPartOf: { "@id": `${SITE}/#website` },
        about: { "@id": `${SITE}/#app` },
      },
      ...(p.know
        ? [
            {
              "@type": "FAQPage",
              "@id": `${SITE + path}#questions`,
              mainEntity: p.know.map(([q, a]) => ({ "@type": "Question", name: plain(q), acceptedAnswer: { "@type": "Answer", text: plain(a) } })),
            },
          ]
        : []),
      { "@type": "BreadcrumbList", itemListElement: trail.map(([name, to], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + to })) },
    ],
  };
};
