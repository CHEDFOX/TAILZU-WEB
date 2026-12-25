// Recycle a card only when it has cleared the edge. Each film keeps one
// decoder, one playback position and one keyboard stop for the whole loop.
export function initFilmstrip(strip,clips){
  const cards=clips.map(({cut,video,title,scene})=>{
    const link=document.createElement("a");
    link.className="film-card";
    link.dataset.cut=cut;
    link.href="/uses/"+scene.guide+"/";
    link.setAttribute("aria-label","Explore "+title.alt+" — "+scene.link);
    link.draggable=false;
    video.muted=true;
    link.innerHTML=`
      <span class="film-frame"><span class="film-art"></span></span>
      <span class="film-detail" aria-hidden="true">
        <span class="film-copy">
          <span class="film-prompt"><span class="typed"></span><span class="unsaid"></span></span>
          <em class="film-ending"></em>
        </span>
        <span class="film-link">Explore</span>
      </span>`;
    const art=link.querySelector(".film-art");
    art.before(video);
    art.append(title);
    link.querySelector(".film-ending").textContent=scene.ending;
    link.querySelector(".unsaid").textContent=scene.prompt;
    video.addEventListener("ended",()=>{
      if(active===link) link.classList.add("finished");
    });
    return link;
  });

  const wrap=(n,m)=>((n%m)+m)%m;
  let width,base,pitch,wide,phase=0;
  let active=null,motionEnabled=false,frame,last,release,drag;
  let typing,preview,departing=false;
  // Keep the complete line in the layout so the words never jump as it types.
  function startCaption(card,scene){
    const ink=card.querySelector(".typed"),rest=card.querySelector(".unsaid");
    const line=scene.prompt;
    ink.textContent="";
    rest.textContent=line;
    let position=0;
    function type(){
      if(card!==active || card.classList.contains("finished")) return;
      // If the user opens the menu, leave a complete thought on return.
      position=motionEnabled ? position+1 : line.length;
      ink.textContent=line.slice(0,position);
      rest.textContent=line.slice(position);
      if(position<line.length){
        typing=setTimeout(type,line[position-1]==="." ? 165 : 32);
      }
    }
    typing=setTimeout(type,600);
  }
  function left(i){
    return wrap((i-phase)*pitch+(width-base)/2,cards.length*pitch)-pitch;
  }
  function layout(){
    const anchor=active ? left(cards.indexOf(active)) : 0;
    const extra=active ? wide-base : 0;
    // Expand around the current centre, pulling a cropped edge card entirely
    // into view. Move both neighbouring groups by exactly the space it takes.
    const centre=(width-wide)/2;
    const canCentre=wide>=width*.9 || (anchor>=centre && anchor+base<=centre+wide);
    const target=canCentre ? centre : Math.max(0,Math.min(width-wide,anchor-extra/2));
    const shift=active ? target-anchor : 0;
    cards.forEach((card,i)=>{
      const x=left(i);
      card.style.transform="translate3d("+(x+shift+(x>anchor?extra:0))+"px,0,0)";
    });
  }
  function resize(){
    width=strip.clientWidth;
    const height=strip.clientHeight;
    const gap=parseFloat(getComputedStyle(strip).columnGap);
    const portrait=width<height*1.82;
    // Always keep one recycling point outside each edge, even on ultrawide screens.
    const minimum=(width-3*gap)/4+2;
    base=portrait ? Math.min(width*.67,height*.78) : Math.max(minimum,Math.min(width*.3,height*.8));
    pitch=base+gap;
    wide=portrait ? width*.9 : Math.max(base*1.42,Math.min(width*.76,height*16/9));
    strip.style.setProperty("--poster",base+"px");
    strip.style.setProperty("--wide",wide+"px");
    layout();
  }
  function tick(now){
    const elapsed=Math.min(64,now-last);
    last=now;
    phase=wrap(phase+elapsed/11200,cards.length);
    layout();
    frame=requestAnimationFrame(tick);
  }
  function drift(){
    cancelAnimationFrame(frame);
    if(motionEnabled && !active && !drag && !release){
      last=performance.now();
      frame=requestAnimationFrame(tick);
    }
  }
  function select(card){
    if(departing || active===card) return;
    clearTimeout(typing);
    clearTimeout(preview);
    clearTimeout(release);
    release=null;
    if(active){
      active.classList.remove("expanded");
      const {video}=clips[cards.indexOf(active)];
      video.pause();
      // Let a completed film keep its final frame as the strip moves on.
      if(!video.ended && video.currentTime>0) video.currentTime=0;
    }
    active=card;
    strip.classList.add("framing");
    strip.classList.toggle("watching",!!card);
    if(card){
      card.classList.add("expanded");
      card.classList.remove("finished");
      if(motionEnabled) startCaption(card,clips[cards.indexOf(card)].scene);
      else card.classList.add("finished");
      syncPlayback(true);
    }else{
      // Finish the return to portrait width before resuming the loop.
      release=setTimeout(()=>{
        release=null;
        strip.classList.remove("framing");
        drift();
      },600);
    }
    layout();
    drift();
  }

  // Browser navigation sends pointerleave before snapshotting the outgoing
  // document. Keep the selected frame intact until history brings it back.
  window.addEventListener("pageswap",()=>{departing=true});
  window.addEventListener("pageshow",()=>{departing=false});
  // Do not catch a stationary cursor when the user scrolls into the scene.
  strip.addEventListener("pointermove",event=>{
    if(event.pointerType==="mouse" && !drag){
      select(event.target.closest(".film-card"));
    }
  });
  strip.addEventListener("pointerleave",event=>{
    if(event.pointerType==="mouse" && !active?.matches(":focus-visible")) select(null);
  });
  strip.addEventListener("focusin",event=>{
    if(event.target.matches(":focus-visible")) select(event.target);
  });
  strip.addEventListener("focusout",event=>{
    if(!strip.contains(event.relatedTarget)) select(null);
  });
  strip.addEventListener("keydown",event=>{
    if(event.key==="Escape") return select(null);
    if(!["ArrowRight","ArrowLeft"].includes(event.key)) return;
    event.preventDefault();
    const next=cards.indexOf(event.target)+(event.key==="ArrowRight"?1:-1);
    cards[wrap(next,cards.length)].focus({preventScroll:true});
  });
  strip.addEventListener("click",event=>{
    const card=event.target.closest(".film-card");
    if(card && card!==active && event.detail && (event.pointerType==="touch" || matchMedia("(hover:none)").matches)){
      event.preventDefault();
      select(card);
      return;
    }
    if(!card || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    // Hand the playback position to the next document, including an ending
    // held on screen. The link still works with private storage disabled.
    const video=card.querySelector("video");
    try{
      sessionStorage.setItem("x0-film",JSON.stringify({
        cut:card.dataset.cut,time:video.currentTime,ended:video.ended,at:Date.now()
      }));
    }catch{}
  });
  document.addEventListener("pointerdown",event=>{
    if(active && !strip.contains(event.target)) select(null);
  });

  // Horizontal gestures still work when automatic movement is disabled.
  function scrub(position){
    clearTimeout(preview);
    select(null);
    strip.classList.remove("framing");
    phase=wrap(position,cards.length);
    layout();
  }
  strip.addEventListener("wheel",event=>{
    if(event.ctrlKey || event.metaKey || !event.cancelable) return;
    const dx=event.shiftKey && !event.deltaX ? event.deltaY : event.deltaX;
    if(!dx || (!event.shiftKey && Math.abs(dx)<=Math.abs(event.deltaY))) return;
    event.preventDefault();
    scrub(phase+dx*(event.deltaMode===1 ? 16 : 1)/pitch);
  },{passive:false});
  strip.addEventListener("touchstart",event=>{
    if(event.touches.length!==1) return;
    const {clientX:x,clientY:y}=event.touches[0];
    drag={x,y,phase};
    drift();
  },{passive:true});
  strip.addEventListener("touchmove",event=>{
    if(!drag || event.touches.length!==1 || !event.cancelable) return;
    const dx=drag.x-event.touches[0].clientX;
    const dy=drag.y-event.touches[0].clientY;
    if(Math.abs(dx)<=Math.abs(dy)) return;
    event.preventDefault();
    scrub(drag.phase+dx/pitch);
  },{passive:false});
  function endDrag(){drag=null;drift()}
  strip.addEventListener("touchend",endDrag);
  strip.addEventListener("touchcancel",endDrag);

  function syncPlayback(newSelection=false){
    if(!active) return;
    const {video,src}=clips[cards.indexOf(active)];
    if(!motionEnabled) return video.pause();
    // A tab or menu becoming visible again must not replay a finished clip.
    if(video.ended && !newSelection) return;
    if(!video.src) video.src=src;
    if(video.ended) video.currentTime=0;
    video.play().catch(()=>{
      // Retain the still and link if the browser blocks playback.
      if(video.paused && active===video.closest(".film-card") && motionEnabled) active.classList.add("finished");
    });
  }
  return {
    // A link to a specific film gives the same reveal as a deliberate tap.
    feature(cut){
      const index=clips.findIndex(clip=>clip.cut===cut);
      if(index<0) return;
      clearTimeout(preview);
      select(null);
      phase=wrap(index-1,cards.length);
      layout();
      preview=setTimeout(()=>select(cards[index]),motionEnabled ? 1550 : 0);
    },
    sync(visible,stop){
      if(visible && !strip.childElementCount){
        strip.append(...cards);
        resize();
        new ResizeObserver(resize).observe(strip);
      }
      strip.inert=!visible;
      if(!visible){
        clearTimeout(preview);
        select(null);
      }
      motionEnabled=visible && !stop;
      syncPlayback();
      drift();
    }
  };
}
