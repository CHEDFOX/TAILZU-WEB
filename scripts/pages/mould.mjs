// The one shape every page of the products has: where you are, what it is, a picture of it, what people use it for,
// things to say, how it goes, the plain answers, and what else is near it. The words come from the files beside this one.
import { esc, peek, plain, w } from "./kit.mjs";

export const at = (p) => `/products/${p.id}`;
const GET = (place) => `<a class="visor" href="/download" data-place="${place}">Get X0 Bot</a>`;
const pic = (inner, cls) => `<div class="pic ${cls}"><div class="in">${inner}</div></div>`;
const part = (title, inner) => `<section class="part"><h2>${title}</h2>${inner}</section>`;
export const near = (list) => `<ul class="near">${list.map((p) => `<li><a href="${at(p)}"><b>${w(p.name)}</b><span>${w(p.line)}</span></a></li>`).join("")}</ul>`;

/** A page for one thing X0 does. */
export function page(p, group) {
  const others = group.pages.filter((o) => o !== p);
  return `<main class="page">
<header class="head"><p class="where"><a href="/products">Products</a> <a href="/products#${group.id}">${w(group.name)}</a></p>
<h1>${w(p.h)}</h1>
<p class="lead">${w(p.p)}</p>
${GET(p.id)}</header>
${pic(p.hero.join(""), `hero ${p.look || ""}`)}${p.sample ? `\n<p class="sample">${w(p.sample)}</p>` : ""}
<section class="uses">${p.uses.map(([t, s, ...inner]) => `<article>${pic(inner.join(""), "")}<h2>${w(t)}</h2><p>${w(s)}</p></article>`).join("\n")}</section>
${part("Things to say", `<ul class="say">${p.say.map((s) => `<li>${w(s)}</li>`).join("")}</ul>`)}
${part("How it goes", `<ol class="how">${p.how.map((s) => `<li>${w(s)}</li>`).join("")}</ol>`)}
${part("Good to know", `<dl class="know">${p.know.map(([q, a]) => `<div><dt>${w(q)}</dt><dd>${w(a)}</dd></div>`).join("")}</dl>`)}
${part(`More in ${w(group.name)}`, near(others))}
</main>`;
}

/** Everything X0 does: each category, and inside it every page it has. */
export const shelf = (s, groups) => `<main class="page">
<header class="head"><h1>${w(s.h)}</h1>
<p class="lead">${w(s.p)}</p></header>
<div class="cats">${groups
  .map(
    (g) => `<section class="cat" id="${g.id}">${peek(g.hue)}<h2>${w(g.name)}</h2><ul>${g.pages.map((p) => `<li><a href="${at(p)}">${w(p.name)}</a></li>`).join("")}</ul></section>`,
  )
  .join("\n")}</div>
</main>`;

/** A day with X0: a few lines, and a picture of the one that is chosen (js/day.js). */
export const day = (d, find) => `<main class="page day">
<header class="head"><h1>${w(d.h)}</h1>
<p class="lead">${w(d.p)}</p></header>
<ol class="hours">${d.hours.map(([t, s], i) => `<li><button type="button" aria-pressed="${!i}"><time>${t}</time><span>${w(s)}</span></button></li>`).join("")}</ol>
<div class="pic ${d.look || ""}">${d.hours
  .map(([, , id, ...inner], i) => {
    const p = find(id);
    return `<div class="in${i ? "" : " on"}">${inner.join("")}<a class="more" href="${at(p)}">${w(p.name)}</a></div>`;
  })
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
