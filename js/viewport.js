// Stop once per gesture, even when a trackpad keeps sending momentum events.
export function initPaging(reduced){
  const panels=[...document.querySelectorAll('.sky,.story')];
  let destination=null;
  function step(direction){
    if(destination!==null && Math.abs(scrollY-destination)>2) return;
    // For large type or short windows, keep the rest of a tall panel reachable.
    const stops=panels.flatMap(panel=>{
      const {top,bottom}=panel.getBoundingClientRect();
      const start=scrollY+top,end=scrollY+bottom-innerHeight;
      const positions=[start];
      for(let y=start+innerHeight*.8;y<end-4;y+=innerHeight*.8) positions.push(y);
      if(end>start+4) positions.push(end);
      return positions;
    });
    stops.push(document.documentElement.scrollHeight-innerHeight);
    if(direction<0) stops.reverse();
    const next=stops.find(y=>(y-scrollY)*direction>3);
    if(next===undefined) return;
    destination=next;
    window.scrollTo({top:next,behavior:reduced.matches?'instant':'smooth'});
    clearTimeout(releaseTimer);
    releaseTimer=setTimeout(release,850);
  }
  let releaseTimer;
  function release(){destination=null}
  addEventListener('scrollend',release);
  addEventListener('resize',release);
  bindPaging(step);
}

export function bindPaging(step){
  const blocked=()=>document.querySelector('dialog[open],.sheet:not([hidden])') ||
    (window.visualViewport?.scale ?? 1)>1;
  // Let a long form or a multiline field consume its own scroll first.
  function scrollingField(target,delta){
    for(const field of [target.closest('textarea'),target.closest('.greeting .f-left')]){
      if(!field || field.scrollHeight<=field.clientHeight+1) continue;
      if(delta>0 ? field.scrollTop+field.clientHeight<field.scrollHeight-1 : field.scrollTop>0) return true;
    }
    return false;
  }
  let last=0,total=0,used=false;
  addEventListener('wheel',event=>{
    if(blocked() || event.ctrlKey || event.shiftKey || event.metaKey ||
       Math.abs(event.deltaX)>=Math.abs(event.deltaY) || !event.cancelable ||
       scrollingField(event.target,event.deltaY)) return;
    event.preventDefault();
    const now=performance.now();
    if(now-last>170){used=false;total=0}
    last=now;
    if(used) return;
    total+=event.deltaY*(event.deltaMode===1?16:event.deltaMode===2?innerHeight:1);
    if(Math.abs(total)<9) return;
    used=true;
    step(Math.sign(total));
  },{passive:false});

  let start=null,swiped=false;
  addEventListener('touchstart',event=>{
    swiped=false;
    start=event.touches.length===1&&!blocked()? event.touches[0]:null;
  },{passive:true});
  addEventListener('touchmove',event=>{
    if(!start || event.touches.length!==1 || !event.cancelable) return;
    // Keep the remainder of this swipe from also moving the native scrollbar.
    if(swiped){event.preventDefault();return}
    const touch=event.touches[0];
    const dy=start.clientY-touch.clientY;
    if(Math.abs(touch.clientX-start.clientX)>Math.abs(dy) || scrollingField(event.target,dy)){start=null;return}
    event.preventDefault();
    if(Math.abs(dy)<18) return;
    swiped=true;
    step(Math.sign(dy));
  },{passive:false});

  addEventListener('keydown',event=>{
    if(blocked() || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey ||
       event.target.closest('input,select,textarea,[contenteditable]')) return;
    const direction=event.key===' ' && !event.target.closest('button') ? (event.shiftKey?-1:1) :
      {ArrowDown:1,PageDown:1,ArrowUp:-1,PageUp:-1}[event.key];
    if(!direction) return;
    event.preventDefault();
    if(!event.repeat) step(direction);
  });
}
