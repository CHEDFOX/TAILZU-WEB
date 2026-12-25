import {initPaging} from "./viewport.js";
import {uses} from "./uses.js";

const motion = matchMedia("(prefers-reduced-motion: reduce)");

// Use the original 390 × 844 app captures. Cover the conversation area of
// the base frame and fade the new exchange in at exactly the same location.
function productPreview(){
  const stage=document.querySelector(".prop-set");
  const exchange=stage.querySelector(".exchange");
  const replay=stage.querySelector(".replay");
  const film=stage.querySelector("video");
  exchange.innerHTML=`<div class="capture"><img alt=""></div>
    <div class="question" aria-hidden="true"><span></span><b>↑</b></div>`;
  const frame=exchange.querySelector("img");
  const typed=exchange.querySelector(".question span");
  let current,timer,paused=false,step;
  function finish(){
    clearTimeout(timer);
    step=null;
    exchange.classList.remove("composing");
    replay.textContent="Replay";
  }
  function begin(){
    clearTimeout(timer);
    const prompt=current.lines[2];
    let i=0;
    replay.textContent="Show result";
    exchange.classList.add("composing");
    typed.textContent="";
    step=()=>{
      if(paused) return;
      if(i===prompt.length) return finish();
      typed.textContent=prompt.slice(0,++i);
      timer=setTimeout(step,i===prompt.length ? 460 : 1750/prompt.length);
    };
    step();
  }
  replay.onclick=()=>exchange.classList.contains("composing") ? finish() : begin();
  function enter(section){
    const item=uses.find(u=>"task-"+u.slug===section.id);
    if(current===item) return;
    current=item;
    finish();
    film.pause();
    replay.disabled=!item;
    if(!item) return;
    stage.dataset.scene=item.slug;
    frame.alt=item.lines[2]+" "+item.answer;
    frame.src="/media/flows/"+item.id+"-2.webp";
    if(motion.matches) return;
    if(item.slug==="writing"){
      if(!film.src) film.src=film.dataset.src;
      film.currentTime=0;
      if(!paused) film.play().catch(()=>{});
    }
    begin();
  }
  function hold(value){
    if(paused===value) return;
    paused=value;
    clearTimeout(timer);
    if(paused) film.pause();
    else{
      if(current?.slug==="writing" && !film.ended && !motion.matches) film.play().catch(()=>{});
      step?.();
    }
  }
  return {enter,hold};
}

// A single timeline navigates the same sections as a hand scroll. A new
// gesture takes over immediately. Never advance while another surface is open.
function story(preview){
  const sections=[...document.querySelectorAll(".story")];
  const pause=document.querySelector("#pause-story");
  let index=-1, timer, due, remaining;
  function stop(){
    clearTimeout(timer);
    index=-1;
    preview.hold(false);
    pause.hidden=true;
  }
  function schedule(delay){
    due=performance.now()+delay;
    pause.textContent="Pause story";
    timer=setTimeout(()=>go(index+1),delay);
  }
  function go(i){
    index=i;
    sections[i].scrollIntoView({behavior:motion.matches?"instant":"smooth"});
    if(i===sections.length-1) stop();
    else schedule(9500);
  }
  document.querySelector(".watch").onclick=()=>{
    pause.hidden=false;
    go(0);
    pause.focus({preventScroll:true});
  };
  pause.onclick=()=>{
    if(timer===null){preview.hold(false);schedule(remaining);return}
    clearTimeout(timer);
    timer=null;
    remaining=Math.max(500,due-performance.now());
    preview.hold(true);
    pause.textContent="Resume story";
  };
  for(const event of ["wheel","touchmove","keydown","pointerdown"]){
    window.addEventListener(event,e=>{
      if(index>=0 && (event==="wheel" || event==="touchmove" || !pause.contains(e.target) ||
        e.key==="Escape" || e.key?.startsWith("Arrow"))) stop();
    },{passive:true});
  }
  document.addEventListener("visibilitychange",()=>{if(document.hidden) stop()});
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
      const active=entry.intersectionRatio>=.48;
      entry.target.classList.toggle("in-frame",active);
      if(active) preview.enter(entry.target);
    }
  },{threshold:.48});
  document.querySelectorAll(".sky,.story").forEach(s=>observer.observe(s));
}

export function initIssue(){
  const button=document.createElement("button");
  button.className="watch";
  button.textContent="Play story";
  document.querySelector(".horizon nav").append(button);
  initPaging(motion);
  story(productPreview());
  document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
