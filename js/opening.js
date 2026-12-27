import {bindPaging} from "./viewport.js";
import {initFilmstrip} from "./filmstrip.js";
import {initJournal} from "./journal.js";
export function initOpening({card,run,box,ty,ask,initJoin,clips}){
  const opening=document.querySelector(".opening");
  const step=opening.querySelector(".opening-step");
  const menu=document.getElementById("explore");
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  const saveData=Boolean(navigator.connection?.saveData);

  // Use the same markup, submission handler and portrait as the About page.
  // Move them only once so a trip back to the greeting preserves the draft.
  const about=document.getElementById("about").content;
  const source=about.querySelector("#handled");
  const contact=source.querySelector(".f-left");
  const image=source.querySelector(".f-right");
  const portrait=image.querySelector("video");
  const pen=opening.querySelector(".ink video");
  // Keep the About template and its submission handler intact.
  contact.querySelector("h2").innerHTML='What Would You <span>Hand Off?</span>';
  contact.querySelector(".f-say p").textContent="Tell Us About A Task That Keeps Taking Up Your Day.";
  contact.querySelector("#joinsay").textContent="Talk To The Team";
  const ink=pen.parentElement;
  ink.insertAdjacentHTML("beforeend",`
    <svg class="pen-line" width="0" height="0" viewBox="0 0 500 500" aria-hidden="true" fill="none">
      <path pathLength="1" d="M 76 281 C 4 329 51 233 185 145 S 460 3 444 82 C 436 119 356 157 299 147"/>
    </svg>`);
  // One stroke per loop. Follow the actual film clock through pause and resume.
  const stroke=ink.querySelector(".pen-line path");
  function trace(){
    const progress=pen.currentTime/pen.duration;
    if(!Number.isFinite(progress)) return;
    stroke.style.strokeDashoffset=String(1-Math.min(1,progress*2.4));
    stroke.style.opacity=String(Math.min(1,(1-progress)*4));
  }
  if("requestVideoFrameCallback" in pen){
    pen.requestVideoFrameCallback(function frame(){
      trace();
      pen.requestVideoFrameCallback(frame);
    });
  }else pen.addEventListener("timeupdate",trace);

  pen.poster=pen.dataset.poster;
  for(const film of [pen,portrait]){
    film.loop=true;
    film.muted=true;
    film.playsInline=true;
  }
  portrait.autoplay=false;
  portrait.preload=saveData || reduced.matches ? "none" : "metadata";
  opening.querySelector(".greeting").append(contact);
  opening.querySelector(".ink").append(image);
  // Resolve the relative clip URL in the page, outside the inert template.
  portrait.load();
  initJoin(contact.querySelector("#join"));

  let started=false;
  const pair=opening.querySelector(".diptych");
  const films=initFilmstrip(opening.querySelector(".filmstrip"),clips);
  const journal=initJournal(opening.querySelector(".journal"),about,reduced,()=>move(1));
  let page;
  function playback(video,play){
    if(!play) return video.pause();
    if(!video.src) video.src=video.dataset.src;
    // If autoplay is blocked the original poster remains in place.
    video.play().catch(()=>{});
  }
  function sync(){
    const stop=reduced.matches || saveData || document.hidden || menu.open;
    ink.classList.toggle("film-stopped",stop);
    const showingForm=page>=1;
    if(!started){
      if(stop || showingForm){
        box.classList.add("in","ready","still");
        ty.textContent=ask;
      }else{
        box.classList.remove("in","ready","still");
        ty.textContent="";
        run({loop:true});
        started=true;
      }
    }
    for(const animation of card.getAnimations({subtree:true})){
      if(stop || showingForm) animation.pause();
      else if(animation.playState==="paused") animation.play();
    }
    // Let each outgoing clip play until its own fade finishes.
    const fading=layer=>layer.getAnimations().some(a=>a.transitionProperty==="opacity");
    playback(pen,!stop && (page===0 || fading(pen)));
    playback(portrait,!stop && (page===1 || (page>=2 ? fading(pair) : fading(image))));
    films.sync(page===2,stop);
  }

  // Five stops on a short native scrollbar. Only the layers inside the
  // stationary frame change, including when history restores a scroll offset.
  const distance=parseFloat(getComputedStyle(document.body).getPropertyValue("--step-distance"));
  function onScroll(){
    const next=Math.min(4,Math.max(0,Math.round(scrollY/distance)));
    if(next===page) return;
    const from=page;
    page=next;
    contact.inert=image.inert=page!==1;
    pen.setAttribute("aria-hidden",String(page!==0));
    if(!from || !page){
      opening.classList.toggle("keep-wide",page>0 && !!pair.querySelector(":scope > :hover"));
    }
    pair.inert=page>=2;
    opening.classList.toggle("show-contact",page>=1);
    opening.classList.toggle("show-films",page===2);
    opening.classList.toggle("show-journal",page>=3);
    journal.show(page,from);
    if(from!==undefined && !menu.open){
      const hash=page===4?journal.locationHash():page===3?"#books":null;
      if(hash && location.hash!==hash) history.replaceState(history.state,"",hash);
      if(page<3 && from>=3 && /^#(books|quotes|team)(\/|$)/.test(location.hash)){
        history.replaceState(history.state,"",page===2?"#films":location.pathname+location.search);
      }
    }
    step.setAttribute("aria-controls",["join","films","journal","films","journal"][page]);
    step.setAttribute("aria-label",["Show contact form","Explore films","Open the books","Back to films","Close book"][page]);
    sync();
  }
  function move(direction){
    window.scrollTo({top:(page+direction)*distance,behavior:"instant"});
    onScroll();
  }
  bindPaging(move);
  step.addEventListener("click",()=>move(page>=3 ? -1 : 1));
  pair.addEventListener("transitionend",event=>{
    if(event.propertyName==="opacity" && [pair,pen,image].includes(event.target)) sync();
  });
  addEventListener("scroll",onScroll,{passive:true});
  addEventListener("pageshow",onScroll);
  reduced.addEventListener("change",sync);
  document.addEventListener("visibilitychange",sync);
  new MutationObserver(sync).observe(menu,{attributes:true,attributeFilter:["open"]});
  function followRoute(){
    const target=journal.openLink(location.hash);
    if(target){
      window.scrollTo({top:target*distance,behavior:"instant"});
      onScroll();
      return;
    }
    const match=location.hash.match(/^#films(?:\/([a-z]+))?$/);
    if(!match) return;
    window.scrollTo({top:2*distance,behavior:"instant"});
    onScroll();
    if(match[1]) films.feature(match[1]);
  }
  menu.addEventListener("click",event=>{
    const link=event.target.closest("a");
    if(link && link.hash===location.hash && /^#(team|quotes)$/.test(link.hash)){
      event.preventDefault();
      menu.close();
      followRoute();
    }
  });
  addEventListener("hashchange",followRoute);
  followRoute();
  onScroll();
}
