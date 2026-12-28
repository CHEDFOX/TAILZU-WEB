// The caption tells the story. The standalone film opens an example chat.
const scenes = {
  travel: {
    caption:["Leave tonight.", "Wake up here."],
    prompt:"My last call ends at four. Can I still catch the sunset?",
    ending:"The weekend is yours.",
    brief:"Find a free weekend. I want a lake and a mountain view.",
    replies:[
      ["Nudj","Next weekend is clear. Your last call ends at four on Friday."],
      ["Nomaz","Take the evening train. Catch sunset from the ridge on Saturday. Save Sunday morning for a swim in the lake."]
    ],
    link:"Plan a trip", guide:"travel"
  },
  shore: {
    caption:["Catch the light", "while it lasts."],
    prompt:"A red dress. A black cat. What can I shoot before dark?",
    ending:"You caught the light.",
    brief:"A woman in red. A black cat. Give me a six-second film with no dialogue.",
    answer:"Open on the cat’s reflection. A red dress crosses the water. Tilt up. The woman is still standing there, but her reflection has walked away.",
    link:"Build a shot list", guide:"film"
  },
  vision: {
    caption:["The call ends.", "Your evening starts."],
    prompt:"What did we decide on the call? I’m heading out.",
    ending:"You got your evening back.",
    brief:"Find the moment we agreed on a cover. What’s still mine to do?",
    answer:"Keep the midnight blue. Noor will send the colour proof on Thursday. You’ll need to confirm the paper stock by Friday.",
    link:"Revisit a meeting", guide:"meetings"
  },
  space: {
    caption:["Be someone else", "for a while."],
    prompt:"Make me a film critic who reviews everyday life.",
    ending:"You could be anyone.",
    brief:"Make a film critic who reviews ordinary life like it’s opening night.",
    answer:"“The 8:15 train arrives at 8:42. An audacious use of suspense, undone by a predictable ending.”",
    link:"Create your bot", guide:"wall", hash:"#create"
  },
  writing: {
    caption:["One stop left.", "One line to go."],
    prompt:"My magazine goes to print tomorrow. I need a cover line.",
    ending:"Your cover is ready before you get home.",
    brief:"We let the last train go so we could walk together. Make it a cover line.",
    answer:"“We missed the last train. On purpose.”",
    link:"Write with X0", guide:"writing"
  }
};
const names=Object.keys(scenes);
const clipSource=(video,cut)=>video.dataset.src || "/media/cuts/"+cut+".mp4";
const media=matchMedia("(prefers-reduced-motion: reduce)");
function initReel(){
  const main=document.querySelector(".cinematheque");
  const strip=main.querySelector(".takes");
  const hold=main.querySelector(".hold");
  const subtitle=main.querySelector(".subtitle");
  const captionParts=subtitle.querySelectorAll(".request span, .request em, .enter");
  const track=main.querySelector(".track");
  const moment=document.querySelector("#moment");
  const scenePause=moment.querySelector(".scene-pause");
  scenePause.append(hold.querySelector("svg").cloneNode(true));
  const shots=names.map(name=>strip.querySelector('[data-cut="'+name+'"]'));
  const titles=shots.map(shot=>shot.querySelector(".film-title").alt);
  const videos=shots.map(shot=>shot.querySelector("video"));
  // Only the standalone screening repeats its selected film.
  for(const video of videos) video.loop=true;
  const placements=["center","right","next","prev","left"];
  const count=names.length;
  let current=0, paused=media.matches || Boolean(navigator.connection?.saveData);
  const markers=titles.map((title,i)=>{
    const mark=document.createElement("button");
    mark.setAttribute("aria-label",title);
    mark.onclick=()=>select(i);
    track.append(mark);
    return mark;
  });
  function play(video,cut){
    if(!video.src) video.src=clipSource(video,cut);
    video.play().catch(()=>{
      if(video===videos[current] && video.paused && !document.hidden && !document.querySelector("#explore[open]")){
        paused=true;
        playback();
      }
    });
  }
  function settleCaption(){
    for(const part of captionParts) part.getAnimations().forEach(animation=>animation.cancel());
  }
  function playback(){
    const resting=paused || document.hidden || document.querySelector("#explore").open;
    if(resting || moment.open){
      shots[current].classList.remove("entering");
      settleCaption();
    }
    for(const button of [hold,scenePause]){
      button.dataset.paused=String(paused);
      button.title=paused?"Play motion":"Pause motion";
      button.setAttribute("aria-label",button.title);
    }
    videos.forEach((video,i)=>{
      if(!resting && i===current) play(video,names[i]);
      else video.pause();
    });
  }

  // Move the playing element with the cut, keeping its frame and network buffer.
  function reframe(video,parent){
    if(parent.moveBefore) parent.moveBefore(video,null);
    else parent.append(video);
  }
  function openScene(){
    const key=names[current], scene=scenes[key];
    const panel=shots[current], video=videos[current];
    moment.dataset.cut=key;
    moment.querySelector("h2").textContent=scene.brief;
    const answer=moment.querySelector("p");
    if(scene.replies){
      answer.replaceChildren(...scene.replies.map(([name,reply])=>{
        const line=document.createElement("span");
        const bot=document.createElement("strong");
        bot.textContent=name;
        line.append(bot," ",reply);
        return line;
      }));
    }else answer.textContent=scene.answer;
    const follow=moment.querySelector("a");
    follow.querySelector("span").textContent=scene.link;
    follow.href="/uses/"+scene.guide+"/"+(scene.hash||"");
    const from=panel.getBoundingClientRect();
    panel.style.backgroundImage='url("'+video.poster+'")';
    reframe(video,moment);
    moment.showModal();
    moment.scrollTop=0;
    if(!media.matches){
      const to=moment.getBoundingClientRect();
      const x=from.left+from.width/2-to.left-to.width/2;
      const y=from.top+from.height/2-to.top-to.height/2;
      const scale=Math.min(from.width/to.width,from.height/to.height);
      moment.animate([
        {transform:'translate('+x+'px,'+y+'px) scale('+scale+')'},
        {transform:'none'}
      ],{duration:590,easing:"cubic-bezier(.2,.72,.24,1)"});
    }
    playback();
  }
  moment.onclose=()=>{
    const video=moment.querySelector("video");
    if(video){
      const panel=shots[videos.indexOf(video)];
      reframe(video,panel);
      panel.style.removeProperty("background-image");
    }
    playback();
  };
  function select(index){
    current=(index+count)%count;
    const scene=scenes[names[current]];
    shots.forEach((shot,i)=>{
      const place=placements[(i-current+count)%count];
      shot.dataset.place=place;
      shot.classList.toggle("entering",i===current && !paused && !media.matches);
      shot.inert=place==="next" || place==="prev";
      shot.setAttribute("aria-label",place==="center"?"Explore "+titles[i]+" — "+scene.caption.join(" "):"Show "+titles[i]);
      if(place==="center") shot.setAttribute("aria-haspopup","dialog");
      else shot.removeAttribute("aria-haspopup");
      markers[i].setAttribute("aria-current",String(i===current));
    });
    // Let the new frame settle before the dialogue and its action appear.
    settleCaption();
    subtitle.dataset.cut=names[current];
    scene.caption.forEach((text,i)=>captionParts[i].textContent=text);
    if(!media.matches && !paused){
      captionParts.forEach((part,i)=>part.animate(
        [{opacity:0,transform:"translateY(7px)"},{opacity:1,transform:"none"}],
        {delay:260+i*130,duration:480,easing:"cubic-bezier(.2,.65,.25,1)",fill:"backwards"}
      ));
    }
    playback();
  }
  shots.forEach((shot,i)=>shot.onclick=()=>current===i?openScene():select(i));
  main.querySelector(".forward").onclick=()=>select(current+1);
  main.querySelector(".back").onclick=()=>select(current-1);
  hold.onclick=scenePause.onclick=()=>{paused=!paused;playback()};
  moment.querySelector(".dismiss").onclick=()=>moment.close();
  for(const dialog of document.querySelectorAll("dialog")){
    dialog.addEventListener("click",e=>{
      if(e.target!==dialog) return;
      const {left,top,right,bottom}=dialog.getBoundingClientRect();
      if(e.clientX<left || e.clientX>right || e.clientY<top || e.clientY>bottom) dialog.close();
    });
  }
  new MutationObserver(playback).observe(document.querySelector("#explore"),{attributes:true,attributeFilter:["open"]});
  document.addEventListener("visibilitychange",playback);
  media.onchange=()=>{paused=media.matches;playback()};
  function canMove(){
    return !document.querySelector("dialog[open]") && (window.visualViewport?.scale??1)===1;
  }
  window.addEventListener("keydown",e=>{
    if(!canMove() || e.altKey || e.ctrlKey || e.metaKey || e.repeat) return;
    if(e.key==="ArrowRight" || e.key==="ArrowLeft"){
      e.preventDefault();
      select(current+(e.key==="ArrowRight"?1:-1));
      if(strip.contains(document.activeElement)) shots[current].focus();
    }
  });
  let start;
  strip.addEventListener("touchstart",e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
  strip.addEventListener("touchend",e=>{
    if(!start || !canMove()) return;
    const end=e.changedTouches[0];
    const dx=start.clientX-end.clientX;
    const dy=start.clientY-end.clientY;
    start=null;
    if(Math.abs(dx)>34 && Math.abs(dx)>Math.abs(dy)){
      if(e.cancelable) e.preventDefault();
      select(current+Math.sign(dx));
    }
  },{passive:false});
  let last=0,used=false,delta=0;
  window.addEventListener("wheel",e=>{
    if(e.ctrlKey || e.metaKey || !canMove() || document.documentElement.scrollHeight>innerHeight+1) return;
    const now=performance.now();
    if(now-last>180){used=false;delta=0}
    last=now;
    if(used) return;
    delta+=(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)*(e.deltaMode===0?1:16);
    if(Math.abs(delta)<14) return;
    used=true;
    select(current+Math.sign(delta));
  },{passive:true});
  select(0);
}

export function initShowcase(openMenu,{issue,films,greeting}){
  const template=document.getElementById("issue");
  const screening=document.getElementById("screening");
  if(issue || films) document.querySelector(".opening").remove();
  if(issue){
    screening.remove();
    template.replaceWith(template.content);
    document.title="After Hours — X0 Bot";
    import("./issue.js").then(({initIssue})=>initIssue());
  }else if(films){
    template.remove();
    screening.replaceWith(screening.content);
    initReel();
  }else{
    template.remove();
    const clips=[...screening.content.querySelectorAll(".shot")].map(shot=>{
      const cut=shot.dataset.cut;
      const video=shot.querySelector("video");
      const title=shot.querySelector(".film-title");
      return {cut,video,title,scene:scenes[cut],src:clipSource(video,cut)};
    });
    screening.remove();
    document.querySelector(".opening-film").append(greeting.card);
    import("./opening.js").then(({initOpening})=>initOpening({...greeting,clips}));
  }
  document.querySelectorAll(".see-all").forEach(button=>button.onclick=openMenu);
}
