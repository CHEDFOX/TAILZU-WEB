// The shapes of the product pages. Each one teaches one thing X0 does, in the order somebody would ask: what it is, how it goes
// (what you say, what X0 does, what you get), what it can make, the plain answers, and what else is near it.
// The words come from the files beside this one; the pictures at the top are scripts/toys, one for each page.
import { esc, plain, w } from "./kit.mjs";

export const at = (p) => `/products/${p.id}`;
const GET = (place) => `<a class="visor" href="/download" data-place="${place}">Get X0 Bot</a>`;
const toy = (id, small) =>
  `<img class="toy" src="/media/toys/${id}${small ? "-s" : ""}.webp" alt="" width="960" height="800" ${small ? 'loading="lazy" ' : 'fetchpriority="high" '}decoding="async">`;
/* somebody's words, between their marks; a command stands as it is */
const said = (s) => (s[0] === "`" ? w(s) : `“${w(s.replace(/“/g, "‘").replace(/”/g, "’"))}”`);
const pic = (inner, cls) => `<div class="pic${cls ? ` ${cls}` : ""}"><div class="in">${inner}</div></div>`;
/** Pages as their pictures, with the name under each. */
const shelfOf = (pages) => `<ul class="things">${pages.map((p) => `<li><a href="${at(p)}">${toy(p.id, 1)}<b>${w(p.name)}</b></a></li>`).join("")}</ul>`;

/** A page for one thing X0 does. */
export const page = (p, group) => `<main class="page">
<header class="head"><div><p class="where"><a href="/products">Products</a> <a href="/products#${group.id}">${w(group.name)}</a></p>
<h1>${w(p.h)}</h1>
<p class="lead">${w(p.p)}</p>
${GET(p.id)}</div>
${toy(p.id)}</header>
<section class="flow">
<div><h2>You say</h2><div class="pic said"><p>${said(p.say)}</p></div></div>
<div><h2>X0 does</h2><div class="pic does"><ol>${p.does.map((s) => `<li>${w(s)}</li>`).join("")}</ol></div></div>
<div><h2>You get</h2>${pic(p.get.join(""), "gets")}</div>
</section>
<section class="made">${p.ex.map(([say, line, ...inner]) => `<figure>${pic(inner.join(""))}<figcaption><b>${said(say)}</b>${line ? `<span>${w(line)}</span>` : ""}</figcaption></figure>`).join("\n")}</section>${p.sample ? `\n<p class="sample">${w(p.sample)}</p>` : ""}
<dl class="know">${p.know.map(([q, a]) => `<div><dt>${w(q)}</dt><dd>${w(a)}</dd></div>`).join("")}</dl>
<nav class="near"><h2>More in ${w(group.name)}</h2>${shelfOf(group.pages.filter((o) => o !== p))}</nav>
</main>`;

/** Everything X0 does: each category, and inside it every page it has. */
export const shelf = (s, groups) => `<main class="page">
<header class="head"><div><h1>${w(s.h)}</h1>
<p class="lead">${w(s.p)}</p></div></header>
<nav class="jump">${groups.map((g) => `<a href="#${g.id}">${w(g.name)}</a>`).join("")}</nav>
${groups.map((g) => `<section class="cat" id="${g.id}"><h2>${w(g.name)}</h2>${shelfOf(g.pages)}</section>`).join("\n")}
</main>`;

/** A day with X0, morning to night: a few lines, and a picture of the one that is chosen (js/day.js). */
export const day = (d, find) => `<main class="page day">
<header class="head"><div><h1>${w(d.h)}</h1>
<p class="lead">${w(d.p)}</p></div></header>
<ol class="hours">${d.hours.map(([t, s], i) => `<li><button type="button" aria-pressed="${!i}"><time>${t}</time><span>${w(s)}</span></button></li>`).join("")}</ol>
<div class="scenes">${d.hours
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
