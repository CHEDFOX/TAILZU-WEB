import {bindPaging} from "./viewport.js";
import {initFilmstrip} from "./filmstrip.js";
import {initJournal} from "./journal.js";
export function initOpening({card,run,box,ty,ask,initJoin,clips}){
  const opening=document.querySelector(".opening");
  const showDay=createDay(opening);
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
    films.sync(page===4,stop);
  }

  // Seven stops on a short native scrollbar. Only the layers inside the
  // stationary frame change, including when history restores a scroll offset.
  const distance=parseFloat(getComputedStyle(document.body).getPropertyValue("--step-distance"));
  function onScroll(){
    const next=Math.min(6,Math.max(0,Math.round(scrollY/distance)));
    if(next===page) return;
    const from=page;
    page=next;
    contact.inert=image.inert=page!==1;
    pen.setAttribute("aria-hidden",String(page!==0));
    if(!from || !page){
      opening.classList.toggle("keep-wide",page>0 && !!pair.querySelector(":scope > :hover"));
    }
    showDay(page);
    pair.inert=page>=2;
    opening.classList.toggle("show-contact",page>=1);
    opening.classList.toggle("show-films",page===4);
    opening.classList.toggle("show-journal",page>=5);
    journal.show(page<4?Math.min(page,1):page-2,from===undefined?undefined:from<4?Math.min(from,1):from-2);
    if(from!==undefined && !menu.open){
      const hash=page===6?journal.locationHash():page===5?"#books":null;
      if(hash && location.hash!==hash) history.replaceState(history.state,"",hash);
      if(page<5 && from>=5 && /^#(books|quotes|team)(\/|$)/.test(location.hash)){
        history.replaceState(history.state,"",page===4?"#films":location.pathname+location.search);
      }
    }
    step.setAttribute("aria-controls",["join","day","focus","films","journal","films","journal"][page]);
    step.setAttribute("aria-label",["Show contact form","A Day With X0","The Value Of Time","Explore films","Open the books","Back to films","Close book"][page]);
    sync();
  }
  function move(direction){
    window.scrollTo({top:(page+direction)*distance,behavior:"instant"});
    onScroll();
  }
  bindPaging(move);
  step.addEventListener("click",()=>move(page>=5 ? -1 : 1));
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
      window.scrollTo({top:(target+2)*distance,behavior:"instant"});
      onScroll();
      return;
    }
    const match=location.hash.match(/^#films(?:\/([a-z]+))?$/);
    if(!match) return;
    window.scrollTo({top:4*distance,behavior:"instant"});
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

const scenes=[
  ["8:12 AM","A Little Longer","Over Coffee.","The Ceremony Starts At Eleven. X0 Works Out When To Leave, Parking Included.","Leave At 10:05. That Gives You 35 Minutes To Drive, Five To Park And 15 To Spare.","See The Plan","planning",""],
  ["11:40 AM","A Toast Without","The Clichés.","You Give X0 One Detail About The Couple. It Gives You An Opening Line.","They Met Because Neither Of Them Would Ask For Directions. Somehow, Here We Are.","Explore Writing","writing","writing"],
  ["4:26 PM","The Long Way","Home.","You Have An Hour To Spare Before The Train. Make It Feel Like A Holiday.","Walk Along The River For 20 Minutes, Turn Back At The Bridge And Keep 20 Minutes For The Station.","Explore Travel","travel","travel"],
  ["6:03 PM","A Review From","The Bouquet.","Give A Bot A Voice And A Job. This One Reviews Weddings From The Flowers’ Point Of View.","Excellent Light. Generous Water. A Sudden Flight Across The Room. Four Stars.","Create Your Bot","wall","dusk"]
];
function skyline(){
  let roofs="";
  for(let i=0;i<13;i++){
    const y=330+(i*47)%84,x=i*42-12;
    roofs+='<g transform="translate('+x+' '+y+')"><path d="M0 180V0L21 -25L42 0V180M0 0H42M32 -12V-30H36V-7" fill="#f7ebd6" stroke="#29231c"/>';
    for(let j=0;j<12;j++) roofs+='<rect x="'+(7+j%3*11)+'" y="'+(9+Math.floor(j/3)*26)+'" width="5" height="13" fill="#393028"/>';
    roofs+='</g>';
  }
  return '<svg viewBox="0 0 500 500" aria-hidden="true"><circle cx="344" cy="123" r="83" fill="#d65d23"/><path d="M35 80q9 -3 16 6q4 -10 15 -11M92 48q8 0 13 6q7 -9 13 -8M84 100q7 -1 12 5q4 -8 11 -10" stroke="#282016" stroke-width="2" fill="none"/>'+roofs+'</svg>';
}
function clocks(){
  return Array.from({length:100},(_,i)=>`<svg aria-hidden="true" viewBox="0 0 30 30" style="color:${i<68?'#c6531b':'#bdbbb7'};--delay:${i*10}ms"><ellipse cx="15" cy="15" rx="12" ry="12.4" stroke="currentColor" stroke-width="1.35" fill="none"/><path stroke="currentColor" stroke-width="1.6" fill="none" d="M15 5V15l6 1" transform="rotate(${i*47} 15 15)"/></svg>`).join("");
}
function createDay(opening){
  opening.insertAdjacentHTML("beforeend",`
  <section class="xday" id="day" inert aria-label="A Day With X0">
    <div><small>A Day With X0</small><h2></h2><p></p><a></a><nav aria-label="Time Of Day">${scenes.map(s=>'<button type="button">'+s[0]+'</button>').join("")}</nav></div>
    <figure><div class="art"></div><figcaption><small>X0 Bot · Sample</small><div></div></figcaption></figure>
  </section>
  <section class="xday" id="focus" inert aria-label="The Value Of Time">
    <div class="clocks">${clocks()}</div>
    <div><small>The Value Of Time</small><h2>When Did You Last Have An Hour To Yourself?</h2>
    <p><strong>68%</strong> Of People Surveyed Said They Didn’t Have Enough Uninterrupted Focus Time During The Workday.</p>
    <a href="https://www.microsoft.com/en-us/worklab/work-trend-index/will-ai-fix-work">Microsoft Work Trend Index, 2023 ↗</a>
    <p><a href="/examples/">Explore The Unexpected ↗</a></p></div>
  </section>`);
  const day=opening.querySelector("#day"),focus=opening.querySelector("#focus");
  const buttons=[...day.querySelectorAll("button")];
  function select(i){
    const [,first,last,body,reply,label,slug,film]=scenes[i];
    buttons.forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)));
    day.querySelector("h2").innerHTML=first+'<br><em>'+last+'</em>';
    day.querySelector("p").textContent=body;
    const link=day.querySelector("a");
    link.href="/uses/"+slug+"/"+(slug==="wall"?"#create":"");
    link.textContent=label+" ↗";
    day.querySelector(".art").innerHTML=film?'<img alt="" src="/media/cuts/'+film+'.webp">':skyline();
    day.querySelector("figcaption div").textContent=reply;
  }
  buttons.forEach((b,i)=>b.onclick=()=>select(i));
  select(0);
  return page=>{
    day.inert=page!==2;
    focus.inert=page!==3;
    opening.classList.toggle("reading-day",page===2||page===3);
  };
}