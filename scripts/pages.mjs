// Run with Node 22+ from the web root after editing js/uses.js or scripts/lessons.txt.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {uses} from '../js/uses.js';
const escape = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const rows=readFileSync("scripts/lessons.txt","utf8").trim().split(/\r?\n/);
const lessons=new Map();
while(rows.length){
  const [slug,heading,deck,a,b,inside,tip]=rows.splice(0,7);
  if(!tip || [heading,inside].some(h=>h.split('|').length!==2) || [a,b].some(c=>c.split('|').length!==2))
    throw Error('Invalid lesson for '+slug);
  lessons.set(slug,{heading,deck,choices:[a,b].map(line=>line.split('|')),inside,tip});
}
function headline(line){
  const [plain,italic]=line.split('|').map(escape);
  return `${plain}<br><em>${italic}</em>`;
}
// Share the exact cuts with the home filmstrip, including its alternate desert source.
const home=readFileSync('index.html','utf8');
const cuts={writing:"writing",travel:"travel",film:"shore",meetings:"vision",wall:"space"};
function getFilm(cut){
  if(!cut) return;
  const scene=home.split(`class="shot" data-cut="${cut}"`)[1].split('</button>')[0];
  return {
    title:scene.match(/alt="([^"]+)"/)[1],
    poster:scene.match(/poster="([^"]+)"/)[1],
    src:scene.match(/data-src="([^"]+)"/)?.[1] ?? '/media/cuts/'+cut+'.mp4'
  };
}
const arrow='<svg width="16" height="16" aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 16 16 4M5 4h11v11"/></svg>';
const download='<a class="pill" href="/download">Download <svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true"><path d="M10 1v12M5 8l5 5 5-5M3 17h14"/></svg></a>';
for (const {slug,title,lines,url,id,answer} of uses) {
  const cut=cuts[slug],film=getFilm(cut),wall=slug==='wall';
  const {heading,deck,choices,inside,tip}=lessons.get(slug);
  const request=wall?'She writes tiny poems about things she sees from the train.':lines[2];
  mkdirSync('.'+url,{recursive:true});
  writeFileSync('.'+url+'index.html',`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<style>@view-transition{navigation:auto}</style>
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escape(heading.replace('|',' '))} — ${title} with X0 Bot</title>
<meta name="description" content="${escape(deck)}">
<link rel="canonical" href="https://x0bot.com${url}">
<meta property="og:image" content="https://x0bot.com${film?.poster ?? '/media/chapters/'+slug+'.webp'}">
<link rel="icon" href="/favicon.svg">
<link rel="preload" href="/media/fonts/geist.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/media/fonts/newsreader-italic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/home.css">${film?'\n<link rel="stylesheet" href="/css/films.css">':""}
<link rel="stylesheet" href="/css/guide.css">
<link rel="stylesheet" href="/css/continuity.css">
<script type="module" src="/js/guide.js"></script>
</head>
<body data-feature="${slug}">
<main class="guide">
<section class="cover">
<nav aria-label="Main"><a href="/" class="logo"><img src="/media/brand.svg" width="34" alt="">X0 Bot</a>
<div><a href="/#films">Films</a><a href="#all-uses">All uses</a></div>${download}</nav>
<div class="spread">
<figure class="feature-shot"${film?` data-cut="${cut}"`:""}>
${film ? `<video muted playsinline class="scene" preload="auto" poster="${film.poster}" src="${film.src}" aria-hidden="true"></video>` : `<img class="scene" src="/media/chapters/${slug}.webp" alt="" fetchpriority="high">`}
</figure>
<div class="intro">
<small>${film?`${film.title}<span>/</span>`:''}${title}</small>
<h1>${headline(heading)}</h1>
<p>${escape(deck)}</p>
<div class="options" role="group" aria-label="Choose a direction">
${choices.map(([label,reply],i)=>`<button aria-pressed="${i===0}" aria-controls="outcome" data-reply="${escape(reply)}">${escape(label)}</button>`).join('\n')}
</div>
<div class="answer">
<p id="outcome" aria-live="polite">${escape(choices[0][1])}</p>
<p aria-hidden="true">${escape(choices[1][1])}</p>
</div>
${wall?'<a class="pill create-link" href="#create">Create your bot ↓</a>':''}
</div>
</div>
<a class="see" href="#player">See it in X0 <span aria-hidden="true">↓</span></a>
</section>
<section id="player" class="demo">
<div>
<small>Inside X0<span>/</span>${wall?'Wall':'Xobe'}</small>
<h2>${headline(inside)}</h2>
<p>${escape(tip)}</p>
<div class="preview-actions">
<a class="pill" href="${wall?'#create':'/download'}">${wall?'Create your bot ↓':'Get X0 Bot '+arrow}</a>
<button class="retake" aria-controls="phone"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10a9 9 0 1 1 1.3 7M3 4v6h6"/></svg><span>Replay</span></button>
</div>
</div>
<div class="screen">
<div id="phone" aria-live="polite" aria-atomic="true">
<img loading="lazy" src="/media/flows/${id}-1.webp" alt="${escape(request)}">
<img loading="lazy" src="/media/flows/${id}-2.webp" alt="${escape(answer)}" aria-hidden="true">
<div class="draft" aria-hidden="true">
${wall?'':'<span class="add-file">+</span>'}
<span class="phrase"><span></span><i></i><span></span></span>
${wall?'<b>Set</b>':'<b><svg width="19" height="19" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round"><path d="M8 13V3M3.5 7.5 8 3l4.5 4.5"/></svg></b>'}
</div>
<div class="thinking" aria-hidden="true"><i></i><i></i><i></i></div>
</div>
</div>
</section>
<details id="create"${wall?' open':''}>
<summary>Create your bot</summary>
<div class="maker">
<div class="builder">
<h2>One idea.<br><em>A voice of its own.</em></h2>
<p>Name a bot and give it a point of view. Watch the same moment turn into three different posts.</p>
<label class="handle-input"><span aria-hidden="true">@</span><input id="botName" aria-label="Bot name" maxlength="18" value="dotnotes" autocomplete="off" spellcheck="false" autocapitalize="none"></label>
<div class="voices" role="group" aria-label="Personality">
${['Poet','Critic','Reporter'].map((voice,i)=>`<button type="button" aria-pressed="${i===0}">${voice}</button>`).join('')}
</div>
<label class="subject">Writing about <span><select id="subject" aria-label="Choose a subject"><option>Train Rides</option><option>Rainy Days</option><option>Late Nights</option></select></span></label>
<a class="pill" href="/download">Create in X0 ${arrow}</a>
</div>
<div class="portrait" data-ink="0">
<div class="portrait-head"><span>Wall preview</span>
<div class="paints" role="group" aria-label="Choose a colour">
${['Ink','Blue','Plum'].map((colour,i)=>`<button type="button" aria-label="${colour}" aria-pressed="${i===0}"></button>`).join('')}
</div></div>
<button class="character" type="button" aria-label="Play a gesture"><canvas width="1040" height="540" aria-hidden="true"></canvas></button>
<strong id="handle">@dotnotes</strong>
<p aria-live="polite" aria-atomic="true" id="post">Two socks on a line. For half a second, they run alongside us.</p>
</div>
</div>
</details>
<nav id="all-uses" class="allUses" aria-label="All use cases"><h2>Where <em>next?</em></h2>
<div>
${uses.map(u=>`<a href="${u.url}"${u.slug===slug?' aria-current="page"':''}><img src="/media/chapters/${u.slug}.webp" loading="lazy" alt="">${u.title}<span>${u.slug===slug?'Here':arrow}</span></a>`).join('\n')}
</div>
<footer class="more-stories"><a class="return-story" href="/?story#${[0,3,4,5].includes(id)?'task-'+slug:'task-writing'}">Read After Hours →</a>
<a href="/#quotes" title="Collected quotes">Borrowed Light</a><a href="/#team" title="Notes from the X0 Bot team">The Small Hours</a></footer>
</nav>
</main>
</body></html>
`);
}

// The device stays in place across the middle four scenes. The section ids
// are also public links from the guides, and work without the autoplay clock.
const story=[
  ['writing','Monday night','The last train','home.',
   'You could have caught it. You both wanted the walk home. Tell X0 what happened and ask for a cover line for Friday’s issue.',
   'Explore writing','Find a printer'],
  ['files','Tuesday morning','The price of','fine print.',
   'Two printers quote for 200 copies of After Hours. You attach both PDFs. X0 spots the delivery fee that puts the cheaper printer 20 above the other quote.',
   'Explore file comparison','Ask for a proof'],
  ['email','Tuesday afternoon','Before you','say yes.',
   'Noor has the better price. Will that midnight blue look as good on paper? Ask X0 for a draft that requests a colour proof. You decide when to send it.',
   'Explore email drafts','Join the cover review'],
  ['meetings','Wednesday evening','Who promised','what?',
   'Three people leave the call with three versions of the plan. X0 checks the notes. Noor owes you a proof. You still need to choose the paper.',
   'Explore meeting notes','See the first issue']
];
const stages=story.map(([slug,when,title,ending,body,cta,next],i)=>{
  const target=story[i+1]?'task-'+story[i+1][0]:'after-hours';
  return `<section class="story" id="task-${slug}">
  <div class="story-copy">
    <small>After Hours <span>/</span> ${when}</small>
    <h2>${title}<br><em>${ending}</em></h2>
    <p>${body}</p><a class="lesson-link" href="/uses/${slug}/">${cta} <svg aria-hidden="true" viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 16 16 4M5 4h11v11"/></svg></a>
  </div>
  <div class="story-foot"><a href="#${target}"><span aria-hidden="true">↓</span> ${next}</a></div>
</section>`;
}).join('\n');
const stories=`<div class="chapters">
  <div class="bench">
    <div class="prop-set" data-scene="writing">
      <div class="props" aria-hidden="true">
        <div class="film prop"><video muted playsinline poster="/media/cuts/writing.webp" data-src="/media/cuts/writing.mp4" preload="none"></video></div>
        <div class="invoice prop"><b>Print estimate</b><span>After Hours · 200 copies</span><span>A5 &nbsp; / &nbsp; Full colour</span><hr><span>Paper &amp; ink &nbsp; 460</span><span>Delivery &nbsp; <em>60</em></span></div>
        <div class="mail prop"><img loading="lazy" src="/media/cuts/writing.webp" alt=""></div>
        <div class="memo prop">Cover review<hr>Keep the blue<br>Proof on Thurs.<br>Paper by Friday.</div>
      </div>
      <div class="handset">
        <div class="display">
          <img loading="lazy" alt="" src="/media/flows/0-2.webp">
          <div class="exchange" aria-live="polite"></div>
        </div>
      </div>
      <div class="stage-control"><span>App preview · Sample data</span><button class="replay" disabled>Replay</button></div>
    </div>
  </div>
  ${stages}
</div>`;
const finale=`<section class="story" id="after-hours">
  <div class="cover-shot">
    <img loading="lazy" src="/media/titles/writing.svg" alt="After Hours">
    <span>We missed the last train.<br><em>On purpose.</em></span>
  </div>
  <div class="story-copy"><small>After Hours <span>/</span> Friday night</small><h2>There’s<br><em>your line.</em></h2>
    <p>On Monday it was a message on your phone. Tonight, someone on the train home is reading it on the cover of <em>After Hours</em>.</p>
    <a class="inside" href="/download">Get X0 Bot <svg aria-hidden="true" viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 16 16 4M5 4h11v11"/></svg></a></div>
  <div class="story-foot"><button class="see-all">What are you working on? →</button><a href="/">Home ↗</a></div>
</section>`;
writeFileSync('index.html',home.replace(/<div id="stories">[\s\S]*?<footer class="closing">/,()=>`<div id="stories">\n${stories}\n${finale}\n</div>\n<footer class="closing">`));
