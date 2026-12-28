import {initShowcase} from "./showcase.js";
// The home page: the opening card's film, the art card's scroll, the form, and the wall. The foot's cards are sheet.js.
import "./sheet.js";
import {uses,matches} from "./uses.js";

const card = document.getElementById("card"), cam = document.getElementById("cam"), box = document.getElementById("box");
const ty = document.getElementById("ty"), send = document.getElementById("send"), reply = document.getElementById("reply");
const ASK = "hey X0", HOME = "let\u2019s go home", THINK = 2800, HOLD = 2400;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
// Typing delays share the card's animation clock so opening the menu
// or leaving the tab suspends the whole sequence together.
const at = (ms, fn) => { cam.animate([], ms).onfinish = fn; };
const wide = (cut) => { cam.classList.toggle("cut", !!cut); cam.style.transform = "none"; if (cut) { cam.offsetWidth; cam.classList.remove("cut"); } };
// aim the camera: the point (x, y) of the card to the middle, at scale s
const shoot = (x, y, s) => { cam.style.transform = `translate(${card.clientWidth / 2 - x * s}px, ${card.clientHeight / 2 - y * s}px) scale(${s})`; };
const centre = (s) => shoot(card.clientWidth / 2, card.clientHeight / 2, s);

// ---- "hey X0", the think, the answer, then "let's go home" ----
const key = document.getElementById("key");
let handed = false;
function keyRest() { handed = true; key.classList.add("show", "said"); key.style.transform = "none"; }
function typeOut(text, close, then, {press = true} = {}) {
  const t = box.querySelector(".ty");
  if (close) shoot(box.offsetLeft + t.offsetLeft + 26, card.clientHeight / 2, innerWidth < 760 ? 1.5 : 2.05); else centre(innerWidth < 760 ? 1 : 1.12);
  let d = 450;
  [...text].forEach((ch, i) => { d += 100 + Math.random() * 120 + (ch === " " ? 110 : 0); at(d, () => { ty.textContent = text.slice(0, i + 1); box.classList.add("ready"); }); });
  if (press) at(d + 520, () => send.classList.add("press"));
  at(d + 720, () => box.classList.add("out"));
  at(d + 1090, then);
}
function handOver() {
  const r = card.getBoundingClientRect();
  if (handed) return;
  if (r.bottom < 120 || r.top > innerHeight - 120) return keyRest();   // the card is off the screen: no flight to show
  handed = true;
  const k = key.getBoundingClientRect(), there = `translate(${r.left + r.width / 2 - (k.left + k.width / 2)}px, ${r.top + r.height / 2 - (k.top + k.height / 2)}px)`;
  key.classList.add("cut"); key.style.transform = there + " scale(.7)"; key.offsetWidth; key.classList.remove("cut");
  key.classList.add("show"); key.style.transform = there + " scale(1.15)";
  at(1300, () => { key.style.transform = "none"; });
  at(2500, () => key.classList.add("said"));
}
function run({loop = false} = {}) {
  at(300, () => box.classList.add("in"));
  at(1100, () => typeOut(ASK, true, () => {
    wide(true); reply.classList.add("in");
    at(230, () => {
      // A landscape phone can have a wide viewport but a short, narrow card.
      const zoom = innerWidth < 760 ? 1.15 : 1.75;
      centre(Math.min(zoom, (card.clientWidth - 24) / reply.offsetWidth));
    });
    at(THINK, () => reply.classList.add("spoken"));
    at(THINK + HOLD, () => reply.classList.add("gone"));
    at(THINK + HOLD + 300, () => { wide(true); box.classList.remove("out", "ready"); send.classList.remove("press"); ty.textContent = ""; box.classList.add("in"); });
    at(THINK + HOLD + 900, () => typeOut(HOME, false, () => {
      wide(true);
      if (loop) return replay();
      // Only the standalone minimal page hands off to its mast.
      handOver();
      at(2600, () => reply.classList.remove("gone"));
    }, {press: !loop}));
  }));
}
function replay() {
  // Keep the answer hidden while it resets, leaving a beat of plain white.
  reply.classList.remove("in", "spoken");
  box.classList.remove("in", "out", "ready");
  send.classList.remove("press");
  ty.textContent = "";
  at(400, () => {
    reply.classList.remove("gone");
    run({loop:true});
  });
}

const dialog=document.querySelector("#explore");
const field=dialog.querySelector("input");
const routes=dialog.querySelector("#routes");
const browseUses=dialog.querySelector('.browse-uses');
const credits=dialog.querySelector("#art-credits");
const creditToggle=dialog.querySelector('[aria-controls="art-credits"]');
function showCredits(show){
  credits.hidden=!show;
  creditToggle.setAttribute("aria-expanded",String(show));
}
creditToggle.onclick=()=>showCredits(credits.hidden);
function listUses(showAll=false){
  const empty=!field.value.trim() && showAll!==true;
  routes.hidden=empty;
  browseUses.hidden=!empty;
  if(empty) return;
  const hits=matches(field.value);
  routes.replaceChildren();
  if(!hits.length){
    const note=document.createElement("p");
    note.textContent="Try a task like “compare two quotes” or “plan a trip”.";
    browseUses.hidden=false;
    routes.append(note);
  }
  for(const item of hits){
    const link=document.createElement("a");
    link.href=item.url;
    link.textContent=item.title;
    const description=document.createElement("small");
    description.textContent=item.headline;
    const still=new Image();
    still.alt="";
    still.src="/media/chapters/"+item.slug+".webp";
    link.prepend(still);
    link.append(description);
    routes.append(link);
  }
  routes.scrollTop=0;
}
function openMenu(query){
  field.value=typeof query==="string"?query:"";
  listUses(true);
  dialog.showModal();
}
document.querySelector(".ask-guide").onclick=openMenu;
dialog.querySelector("button").onclick=()=>dialog.close();
dialog.onclose=()=>{
  showCredits(false);
  if(location.hash==="#flows" || location.hash==="#cinema") history.replaceState(null,"",location.pathname+location.search);
};
browseUses.onclick=()=>{field.value="";listUses(true)};
field.oninput=()=>listUses();
field.onkeydown=e=>{
  if(e.key==="Escape"){
    e.preventDefault();
    dialog.close();
  }
  if(e.key==="ArrowDown" && !routes.hidden){
    e.preventDefault();
    routes.querySelector("a")?.focus();
  }
};
field.form.onsubmit=e=>{
  e.preventDefault();
  const hit=matches(field.value)[0];
  if(field.value.trim() && hit) location.assign(hit.url);
};
if(location.hash==="#flows" || location.hash==="#cinema") openMenu();
const params=new URLSearchParams(location.search);
const about=params.has("about") || ["#meanwhile","#wall","#handled"].includes(location.hash);
if(about || params.has("minimal")){
  document.body.classList.remove("showcase");
  document.querySelectorAll(".opening,#screening,.horizon,#stories,.closing,#pause-story").forEach(el=>el.remove());
}
if(about){
  document.querySelector(".view").remove();
  const template=document.querySelector("#about");
  template.replaceWith(template.content);
  document.title="About X0 Bot";
  keyRest();
  initAbout();
  document.getElementById(location.hash.slice(1))?.scrollIntoView();
} else if (!params.has("minimal")){
  const storyRoute=()=>params.has("story") || /^#(task-|after-hours)/.test(location.hash);
  const issue=storyRoute();
  document.querySelector(".view").remove();
  document.querySelector(".mast").remove();
  initShowcase(openMenu,{
    issue, films:params.has("films"),
    greeting:{card,run,box,ty,ask:ASK,initJoin}
  });
  window.addEventListener("hashchange",()=>{
    if(issue!==storyRoute()) return location.reload();
    if(location.hash==="#flows" || location.hash==="#cinema") openMenu();
    else if(dialog.open) dialog.close();
  });
} else if (reduced) { reply.classList.add("in", "spoken"); keyRest(); } else run();

function initJoin(join) {
  // ---- the form: posted to Xooteq Mail's forms service, as the Xooteq site does (forms.xooteq.online) ----
  const FORM_URL = "https://forms.xooteq.online/s/x0_D230kZjZZ4tC";
  const joinsay = join.querySelector("#joinsay");
  const tell = (t, bad) => { joinsay.textContent = t; joinsay.classList.toggle("bad", !!bad); };
  join.addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(join)), btn = join.querySelector("button");
    if (f.botcheck) return;   // a field people never see: only a script fills it
    if (!f.name.trim() || !f.message.trim()) return tell("Your name and a few words, please.", true);
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.trim())) return tell("That email doesn't look right.", true);
    btn.disabled = true; tell("Sending…");
    try {
      const res = await fetch(FORM_URL, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ _subject: "X0 Bot site: join the tribe", name: f.name.trim(), email: f.email.trim(), message: f.message.trim(), source: "x0bot.com" }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.ok === false) throw new Error();
      join.classList.add("sent"); tell("Received. Welcome in. We'll write back soon.");
    } catch (_) { btn.disabled = false; tell("It didn't go through. Please try again in a moment.", true); }
  });
}

function initAbout(){
// ---- view 2: the scroll moves one position through the four cards; each rests, then slides out as the next slides in ----
const sec = document.getElementById("meanwhile"), cards = [...sec.querySelectorAll(".rc")], says = [...sec.querySelectorAll(".say")];
const N = cards.length, titles = [...sec.querySelectorAll(".t2")], rws = [...sec.querySelectorAll(".rw")], st2 = sec.querySelector(".stage2");   // the black band's width for each drawing
const io = (k) => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
let pos = 0, want = 0, raf = 0, shown = -1;
function target() {
  const r = sec.getBoundingClientRect(), room = r.height - innerHeight;
  const p = room > 0 ? Math.min(1, Math.max(0, -r.top / room)) : 0, x = Math.min(1, p / .74) * (N - 1), i = Math.min(N - 2, Math.floor(x));
  sec.style.setProperty("--dim", (Math.min(1, Math.max(0, (p - .775) / .225)) * .55).toFixed(3));   // the last fifth of the scroll is the next view coming over
  return i + io(Math.min(1, Math.max(0, (x - i - .3) / .4)));   // rest, move, rest
}
function draw() {
  cards.forEach((c, i) => {
    const d = i - pos;   // 0 in the card, -1 gone out of its top, 1 waiting under it
    c.style.transform = `translate3d(0, ${d * 100}%, 0)`;
    c.classList.toggle("in", Math.abs(d) < .015);
    rws[i].classList.toggle("on", Math.abs(d) < .015);   // the word is brushed on once its drawing has landed
    c.style.visibility = Math.abs(d) > 1.05 ? "hidden" : "visible";
  });
  const k = Math.round(pos);
  if (k !== shown) { shown = k; [says, titles].forEach((set) => set.forEach((s, i) => { s.classList.toggle("on", i === k); s.classList.toggle("past", i < k); })); }
}
function tick() {
  raf = 0; want = target();
  pos += (want - pos) * (reduced ? 1 : .11);
  if (Math.abs(want - pos) < .0005) pos = want; else raf = requestAnimationFrame(tick);
  draw();
}
const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
// the two inks part a little with the pointer, as if the word were on the wall and the drawing a step in front of it
if (matchMedia("(pointer: fine)").matches && !reduced) st2.addEventListener("pointermove", (e) => {
  st2.style.setProperty("--mx", (e.clientX / innerWidth * 2 - 1).toFixed(3)); st2.style.setProperty("--my", (e.clientY / innerHeight * 2 - 1).toFixed(3));
}, { passive: true });
// THE PAGE TURNS. Every change of screen takes one short scroll: from the opening to the first drawing, from one
// drawing to the next, from the last drawing to the form, from the form (once the whole of it has been seen) to the
// wall, and from one screen of the wall to the next. Moved a little past where a screen rests, the page carries on by
// itself to where the next one rests; moved back up, it returns. On a phone the wall is an ordinary page and is left alone.
const formView = document.getElementById("handled"), wallView = document.getElementById("wall"), WALL = wallView.querySelectorAll(".wstep").length;
function turns() {
  const vh = innerHeight, top = sec.offsetTop, room = sec.offsetHeight - vh;
  const art = [0, .74 / 3, .74 * 2 / 3, .771].map((f) => top + room * f);
  const formTop = top + sec.offsetHeight - vh, formEnd = formTop + Math.max(0, formView.offsetHeight - vh);   // the form's own place, whatever it is stuck to
  const list = [[art[0], art[1]], [art[1], art[2]], [art[2], art[3]], [art[3], formTop], [formEnd, wallView.offsetTop]];
  if (innerWidth > 820) {
    const wroom = wallView.offsetHeight - vh; let from = wallView.offsetTop;
    for (let k = 1; k < WALL; k++) { const to = wallView.offsetTop + wroom * (k + .08) / WALL; list.push([from, to]); from = to; }
  }
  return list;
}
// the form stays where it is while the wall comes up over it; taller than the screen (a phone), it is first read to its end
const pinForm = () => { formView.style.top = Math.min(0, innerHeight - formView.offsetHeight) + "px"; };
pinForm(); addEventListener("resize", pinForm);
const bkbg = document.getElementById("bkbg"), bkrider = document.getElementById("bkrider");
let lastY = scrollY, carrying = 0, rodeOff = false, leaving = 0, held = -1, aim = scrollY, settleT = 0;
// a scroll that comes while the page is still carrying itself is not lost: once the carry ends, if the page has been
// moved off where it was going, it goes on to the next resting place in that direction (or back to the last)
function settle() {
  settleT = 0;
  if (held >= 0 || performance.now() < carrying) return;
  const y = scrollY; if (Math.abs(y - aim) <= 6) return;
  for (const [from, end] of turns()) if (y > from + 4 && y < end - 4) {
    const to = y > aim ? end : from; aim = to; carrying = performance.now() + 900;
    scrollTo({ top: to, behavior: reduced ? "auto" : "smooth" }); return;
  }
}
function rideBack() {                         // the world moves again and she rides in from the right
  if (!rodeOff) return; rodeOff = false;
  bkrider.classList.remove("gone"); bkrider.classList.add("wait"); bkrider.offsetWidth;
  bkrider.classList.remove("wait"); bkrider.classList.add("in");
  const p = bkbg.play(); if (p) p.catch(() => {});
  setTimeout(() => bkrider.classList.remove("in"), 950);
}
addEventListener("scroll", () => {
  if (held >= 0) { if (Math.abs(scrollY - held) > 1) scrollTo({ top: held, behavior: "auto" }); lastY = held; return; }   // the page does not move while she rides out
  const y = scrollY, down = y > lastY; lastY = y;
  const T = turns(), bike = T[3];              // the step from the last drawing to the form
  if (rodeOff && !down && y <= bike[0] + 4 && performance.now() > leaving) rideBack();   // not while she is still on her way out
  if (performance.now() < carrying) { if (!settleT) settleT = setTimeout(settle, carrying - performance.now() + 40); return; }
  if (!reduced && !rodeOff && down && y > bike[0] + 6 && y < bike[1] - 4) {
    rodeOff = true; carrying = performance.now() + 2300; leaving = carrying; held = bike[0];
    bkbg.pause(); bkrider.classList.remove("in"); bkrider.classList.add("gone");   // the camera stops; she rides out of the picture
    scrollTo({ top: bike[0], behavior: "auto" });
    setTimeout(() => { held = -1; aim = bike[1]; scrollTo({ top: bike[1], behavior: "smooth" }); }, 1180);   // only once she is out of the picture
    return;
  }
  let to = -1;
  for (const [from, end] of T) {
    if (down && y > from + 6 && y < end - 4) to = end;
    else if (!down && y < end - 6 && y > from + 4) to = from;
  }
  if (to < 0) return;
  carrying = performance.now() + 900; aim = to;
  scrollTo({ top: to, behavior: reduced ? "auto" : "smooth" });
}, { passive: true });
addEventListener("scroll", kick, { passive: true }); addEventListener("resize", kick);
pos = target(); draw();
const v3 = document.getElementById("handled");
new IntersectionObserver((es, io) => es.forEach((e) => { if (e.isIntersecting) { v3.classList.add("on"); io.disconnect(); } }), { threshold: .3 }).observe(v3);
initJoin(document.getElementById("join"));
// ---- view 4: the wall. The scroll picks the message; the black slides to that message's side and share, and its
// picture and words take the two sides. On a narrow screen the split runs top and bottom instead. ----
const wsec = document.getElementById("wall"), blk = document.getElementById("blk"), labclip = document.getElementById("labclip");
let labPlayed = false;
function playLab() { if (labPlayed) return; labPlayed = true; labclip.currentTime = 0; const p = labclip.play(); if (p) p.catch(() => {}); }
if (innerWidth <= 820) new IntersectionObserver((es, o) => es.forEach((e) => { if (e.isIntersecting) { playLab(); o.disconnect(); } }), { threshold: .4 }).observe(labclip);
const wsteps = [...wsec.querySelectorAll(".wstep")], wms = [...wsec.querySelectorAll(".wm")], wqs = [...wsec.querySelectorAll(".wq")];
let wk = -1;
function wlay() { wk = -1; wshow(); }
function wshow() {
  const r = wsec.getBoundingClientRect(), room = r.height - innerHeight;
  const p = room > 0 ? Math.min(1, Math.max(0, -r.top / room)) : 0, k = Math.min(wsteps.length - 1, Math.floor(p * wsteps.length));
  if (k === wk) return; wk = k;
  const s = wsteps[k], q = +s.dataset.p, tall = innerWidth <= 820, near = s.dataset.black === "l";
  blk.style.inset = tall ? (near ? `0 0 ${100 - q}% 0` : `${100 - q}% 0 0 0`) : (near ? `0 ${100 - q}% 0 0` : `0 0 0 ${100 - q}%`);
  wqs.forEach((t, i) => t.classList.toggle("on", i === k));
  if (!tall && wqs[k].contains(labclip)) playLab();
}
addEventListener("scroll", wshow, { passive: true }); addEventListener("resize", wlay); wlay();


}
