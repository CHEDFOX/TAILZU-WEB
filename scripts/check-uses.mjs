import assert from "node:assert/strict";
import {readFileSync,existsSync} from "node:fs";
import {matches,uses} from "../js/uses.js";
import {prints} from "../js/prints.js";
import {plates} from "../js/journal.js";

const bookTitles = {quotes:"Borrowed Light",team:"The Small Hours"};
function checkBookLinks(html){
  for(const [section,title] of Object.entries(bookTitles)){
    const link=html.split('href="/#'+section+'"')[1]?.split("</a>")[0];
    assert.equal(link?.split(">").pop(),title,section+" link");
  }
}
for (const use of uses) {
  assert.equal(matches(use.title)[0].url,use.url);
  assert.ok(uses.some(other=>other.id===use.related));
  const html=readFileSync("."+use.url+"index.html","utf8");
  assert.ok(html.includes('data-feature="'+use.slug+'"'));
  assert.ok(html.includes('https://x0bot.com'+use.url));
  const cut = {travel:"travel",writing:"writing",film:"shore",meetings:"vision",wall:"space"}[use.slug];
  const cover = cut === "vision" ? ["cuts/dusk.webp","duo/do.mp4"]
    : cut ? ["cuts/"+cut+".webp","cuts/"+cut+".mp4"] : ["chapters/"+use.slug+".webp"];
  if (cut) {
    assert.ok(html.includes('data-cut="'+cut+'"') && html.includes('/css/films.css'),use.slug);
    assert.doesNotMatch(html,/<video[^>]*\b(?:controls|loop|autoplay)\b/);
  }
  for (const asset of [...cover,"flows/"+use.id+"-1.webp","flows/"+use.id+"-2.webp"]) {
    assert.ok(existsSync("media/"+asset) && html.includes("/media/"+asset),asset);
  }
  assert.doesNotMatch(html,/chapters\/\d+\.mp4|sceneToggle|id="motion"/);
  assert.equal(html.match(/data-reply="[^"]+"/g)?.length,2);
  assert.ok(html.includes('class="draft"') && html.includes('aria-controls="phone"'));
  checkBookLinks(html);
  assert.doesNotMatch(html,/copy prompt|copy personality|data-prompt|id="copy"/i);
  assert.ok(html.includes('id="subject"') && html.includes('class="character"'));
  assert.ok(html.includes('/css/continuity.css'));
  const directory=html.split('class="allUses"')[1];
  for (const item of uses) assert.ok(directory.includes('href="'+item.url+'"'));
  assert.equal(directory.split('aria-current="page"').length,2);
  assert.ok(html.includes('id="botName"'));
  assert.ok(html.includes('class="feature-shot"'));
  const returnLink=[0,3,4,5].includes(use.id)?use.slug:'writing';
  assert.ok(html.includes('href="/?story#task-'+returnLink+'"'));
  assert.ok(!html.includes("undefined"));
  for (const file of ["art-"+use.id, use.id+"-1",use.id+"-2"])
    assert.ok(existsSync("media/flows/"+file+".webp"),file);
}
for (const [query,slug] of Object.entries({
  "plan a trip":"travel", "write an email":"email", "summarise my meeting":"meetings",
  "every Friday summarise my meeting":"routines", "schedule a meeting":"planning",
  "compare pdf files":"files", "fix my GitHub repo":"code", "learn Italian":"languages",
  "magazine cover line":"writing","a walk at sunset":"travel",
  "voice typing":"writing","make a bot":"wall","storyboard a film":"film","birth chart":"astrology"
})) assert.equal(matches(query)[0]?.slug,slug,query);
assert.equal(matches("xyzzy").length,0);
console.log(uses.length+" feature routes and assets checked");
const landing=readFileSync("index.html","utf8");
const opening=landing.split('<section class="opening"')[1].split('<template id="screening">')[0];
assert.doesNotMatch(opening,/opening-copy|One chat\.|A whole team\.|Explore X0/);
assert.ok(opening.includes('class="opening-film"'));
assert.ok(opening.includes('aria-controls="join"'));
assert.ok(opening.includes('class="filmstrip"') && existsSync("js/filmstrip.js"));
assert.ok(landing.includes("/css/filmstrip.css") && existsSync("css/filmstrip.css"));
const contact=landing.split('<section class="v3" id="handled"')[1].split('</section>')[0];
assert.ok(contact.includes('id="join"') && contact.includes('id="joinsay"'));
for(const asset of ["media/home/calm_loop.mp4","media/home/calm_poster.jpg"]){
  assert.ok(existsSync(asset) && contact.includes("/"+asset),asset);
}
assert.match(opening, /<video[^>]* muted playsinline loop\b/);
assert.doesNotMatch(opening, /opening-motion|<video[^>]*\bcontrols\b/);
assert.ok(landing.includes('<template id="screening">'));
for(const asset of ["media/home/pen.mp4","media/home/pen.webp"]){
  assert.ok(existsSync(asset) && opening.includes("/"+asset),asset);
}
assert.doesNotMatch(landing,/AI keyboard|voice typing|talk instead of type|speak in 74 languages/i);
const card=landing.match(/property="og:image" content="https:\/\/x0bot\.com(\/[^"]+)"/)?.[1];
assert.ok(card && existsSync("."+card),"Homepage share image is present");
const scenes=[...landing.matchAll(/<section class="story" id="([^"]+)">/g)].map(match=>match[1]);
assert.deepEqual(scenes,['task-writing','task-files','task-email','task-meetings','after-hours']);
for(const id of scenes){
  if(id!=="task-writing") assert.ok(landing.includes('href="#'+id+'"'),id);
  if(id.startsWith('task-')) assert.ok(uses.some(use=>'task-'+use.slug===id));
}
for (const asset of ['titles/writing.svg','cuts/writing.mp4','brand.svg']) {
  assert.ok(existsSync('media/'+asset) && landing.includes('/media/'+asset),asset);
}
assert.equal(landing.match(/class="handset"/g)?.length,1);
const reel=landing.split('<section class="sky"')[1].split('<template id="issue">')[0];
const cuts=[...reel.matchAll(/class="shot" data-cut="([a-z]+)"/g)].map(m=>m[1]);
assert.deepEqual(cuts,['writing','travel','shore','vision','space']);
for (const cover of ['sun.jpg','storm.jpg','xooteq.png']){
  assert.ok(opening.includes(cover),cover);
}
assert.equal(opening.match(/class="volume"/g)?.length,2);
assert.doesNotMatch(opening.split('id="journal"')[1].split('</section>')[0],/<video/);
assert.doesNotMatch(readFileSync('js/journal.js','utf8'),/createElement\(["']video["']\)|<video|\.play\(/);
assert.ok(landing.includes('href="/uses/wall/#create"'));
assert.ok(opening.includes('id="journal"') && existsSync("css/journal.css"));
checkBookLinks(landing);
for(const [name,items] of Object.entries(plates)){
  const jacket=opening.split('data-book="'+name+'"')[1].split('</button>')[0];
  const label=jacket.split('class="book-name">')[1].split('</span>')[0].replaceAll(/<\/?em>/g,'');
  assert.equal(label,bookTitles[name]);
  assert.equal(opening.split('data-section="'+name+'"')[1].split('</button>')[0].split('>').pop(),label);
  assert.equal(items.length,name==="quotes"?8:12);
  assert.equal(new Set(items.map(([slug])=>slug)).size,items.length);
  const expected=name==="quotes"?"blockquote":"h3";
  const ids=[...landing.matchAll(new RegExp('class="k(\\d+) wt[^"]*"><'+expected+'>','g'))]
    .map(match=>Number(match[1])).filter(id=>name==="quotes" || id>=27);
  assert.deepEqual(items.map(([,id])=>id).sort((a,b)=>a-b),ids);
  for(const [slug,id,accent] of items) {
    assert.ok(prints[slug]?.(),slug);
    const text=landing.split('class="k'+id+' wt')[1].split('<'+expected+'>')[1].split('</'+expected+'>')[0];
    assert.ok(text.replace(/&rdquo;$/,'').endsWith(accent),slug+" emphasis");
  }
}
assert.ok(landing.includes('/css/films.css') && existsSync('css/films.css'));
assert.ok(existsSync('media/titles/grain.svg'));
// Reserve the old montage and looping hero clips to avoid repeating their footage.
const sources=new Set(["/media/cuts/vision.mp4","/media/home/calm_loop.mp4","/media/home/pen.mp4"]);
for(const cut of cuts){
  const markup=reel.split('class="shot" data-cut="'+cut+'"')[1].split('</button>')[0];
  const poster=markup.match(/poster="([^"]+)"/)[1];
  const src=markup.match(/data-src="([^"]+)"/)?.[1] ?? '/media/cuts/'+cut+'.mp4';
  assert.ok(existsSync('.'+poster) && existsSync('.'+src),cut);
  assert.match(markup,/<video muted playsinline preload="none"/);
  assert.doesNotMatch(markup,/<video[^>]*\b(?:controls|loop|autoplay)\b/);
  assert.ok(!sources.has(src),'Each card needs its own clip');
  sources.add(src);
  const art='media/titles/'+cut+'.svg';
  const title=readFileSync(art,'utf8').match(/<title>([^<]+)<\/title>/)?.[1];
  assert.ok(title && reel.includes('src="/'+art+'" alt="'+title+'"'),art);
}
assert.equal(reel.match(/data-place="center"/g)?.length,1);
assert.ok(!/(team.webp|class="story"|<input)/.test(reel));
assert.ok(landing.includes('href="/?story"'));
assert.equal(landing.match(/class="lesson-link"/g)?.length,4);
