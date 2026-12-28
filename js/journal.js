import {woodcut} from "./prints.js";

// The old About wall is the single source for the wording and the bylines.
// The order here pairs each entry with a print and sets the italic phrase.
export const plates={
  quotes:[
    ["penn",15,"worst."],
    ["weiser",12,"disappear."],
    ["einstein",11,"passionately curious."],
    ["kay",10,"invent it."],
    ["saint-exupery",17,"take away."],
    ["clarke",14,"magic."],
    ["johnson",16,"vigorous mind."],
    ["whitehead",9,"without thinking about them."]
  ],
  team:[
    ["last-tenth",39,"tenth."],
    ["coffee",35,"coffee."],
    ["once",31,"plenty."],
    ["busywork",27,"shift."],
    ["morning",34,"awake."],
    ["next",29,"then?"],
    ["purpose",37,"exit."],
    ["words",38,"aloud."],
    ["small",32,"small."],
    ["weeks",30,"cut."],
    ["hand",28,"hand."],
    ["minutes",36,"way."]
  ]
};
function spread(source,section,index,bookTitle){
  const [key,id,italic]=plates[section][index];
  const original=source.querySelector(".k"+id);
  const team=section==="team";
  const pair=document.createElement("div");
  pair.className="book-spread";
  pair.dataset.entry=key;
  const print=document.createElement("div");
  print.className="leaf print";
  print.classList.add(section);
  print.innerHTML=woodcut(key);
  const page=document.createElement("div");
  page.className="leaf page";
  const copy=document.createElement("div");
  copy.className=team?"entry note":"entry quotation";
  const title=original.querySelector(team?"h3":"blockquote").cloneNode(true);
  const text=title.textContent.replace(/^“|”$/g,"");
  if(text.endsWith(italic)){
    title.textContent=text.slice(0,-italic.length);
    const em=document.createElement("em");
    em.textContent=italic;
    title.append(em);
  }
  if(text.length>90) title.classList.add("long");
  copy.append(title);
  if(team) copy.append(original.querySelector("p").cloneNode(true));
  copy.append(original.querySelector("cite").cloneNode(true));
  page.innerHTML=`<div class="running-head" aria-hidden="true">
    <img src="/media/xooteq.png" alt="">
  </div>`;
  page.firstElementChild.append(bookTitle);
  page.append(copy);
  if(team) pair.append(page,print);
  else pair.append(print,page);
  return pair;
}

export function initJournal(section,source,reduced,enter){
  const leaves=section.querySelector(".leaves");
  const buttons=[...section.querySelectorAll("[data-section]")];
  const titles=Object.fromEntries(buttons.map(button=>[button.dataset.section,button.textContent]));
  const positions={quotes:0,team:0};
  let active="quotes",present=null,queued,turning=false;
  const current=()=>plates[active][positions[active]][0];
  const locationHash=()=>"#"+active+"/"+current();

  const folio=section.querySelector('.folio');
  const covers=[...folio.querySelectorAll('.volume')];
  const cue=section.querySelector('.open-volume');
  let selected='quotes',open=false,transition;
  function point(book){
    selected=book;
    cue.querySelector('span').textContent=titles[book];
    for(const cover of covers) cover.classList.toggle('selected',cover.dataset.book===selected);
  }
  for(const cover of covers){
    cover.onpointermove=event=>{
      if(event.pointerType==='mouse' && !open && !transition && selected!==cover.dataset.book) point(cover.dataset.book);
    };
    cover.onfocus=()=>{if(!open) point(cover.dataset.book)};
    cover.onclick=()=>{
      if(open || transition) return;
      point(cover.dataset.book);
      enter();
    };
  }
  cue.onclick=()=>{if(!open && !transition) enter()};
  point(selected);

  // Lay the selected volume over the right board. The printed cover and its
  // reverse (the left leaf) then rotate about one hinge, in opposite phases.
  function bind(opening){
    const chosen=covers.find(cover=>cover.dataset.book===active);
    const other=covers.find(cover=>cover!==chosen);
    const compact=getComputedStyle(leaves).getPropertyValue('--single')==='1';
    const w=folio.clientWidth,h=folio.clientHeight;
    const width=compact?w:w/2;
    const x=w-width-chosen.offsetLeft;
    const y=(h-chosen.offsetHeight)/2-chosen.offsetTop;
    const align='translate('+x+'px,'+y+'px) scale('+width/chosen.offsetWidth+','+h/chosen.offsetHeight+')';
    const options={duration:1220,easing:'cubic-bezier(.32,.06,.24,1)',fill:'both',direction:opening?'normal':'reverse'};
    const moves=[];
    const animate=(el,frames)=>moves.push(el.animate(frames,options));
    folio.classList.add('binding');
    const rotate=deg=>'perspective('+w*3+'px) rotateY('+deg+'deg)';
    animate(other,[{opacity:1},{opacity:0,offset:.16},{opacity:0}]);
    animate(chosen,[
      {transform:'none',easing:'ease-in-out'},
      {offset:.36,transform:align+' '+rotate(0)},
      {offset:.64,transform:align+' '+rotate(-90)},
      {transform:align+' '+rotate(-180)}
    ]);
    const back=compact?present:present.lastElementChild;
    animate(back,[{opacity:0},{offset:.35,opacity:0},{offset:.36,opacity:1,filter:'brightness(.55)'},{opacity:1,filter:'brightness(1)'}]);
    if(!compact) animate(present.firstElementChild,[
      {transform:rotate(180),opacity:0},
      {offset:.63,opacity:0,transform:rotate(93)},
      {offset:.64,opacity:1,transform:rotate(90),filter:'brightness(.72)'},
      {transform:rotate(0),opacity:1,filter:'brightness(1)'}
    ]);
    transition=moves;
    Promise.allSettled(moves.map(move=>move.finished)).then(()=>{
      if(transition!==moves) return;
      stopBinding();
    });
  }
  function stopBinding(){
    transition?.forEach(move=>move.cancel());
    transition=null;
    folio.classList.remove('binding');
  }

  function render(direction){
    if(turning){queued=direction;return}
    if(present?.dataset.entry===current()) return;
    const previous=present;
    present=spread(source,active,positions[active],titles[active]);
    const animate=direction && previous && !reduced.matches && !section.inert;
    if(!animate){
      leaves.replaceChildren(present);
      return;
    }
    // The two faces share the same spine. Underneath, the old left page and
    // the new right page stay put (or the opposite pair on a backwards turn).
    turning=true;
    previous.setAttribute("aria-hidden","true");
    previous.classList.add("outgoing");
    present.classList.add("incoming");
    leaves.dataset.turn=direction>0?"forward":"back";
    leaves.append(present);
    const animations=leaves.getAnimations({subtree:true}).filter(a=>a.animationName?.startsWith("leaf-"));
    Promise.allSettled(animations.map(a=>a.finished)).then(()=>{
      previous.remove();
      present.classList.remove("incoming");
      delete leaves.dataset.turn;
      turning=false;
      if(queued){const next=queued;queued=null;render(next)}
    });
  }
  function choose(name,index,direction,update=true){
    active=name;
    point(name);
    positions[name]=index;
    buttons.forEach(button=>button.setAttribute("aria-pressed",button.dataset.section===name));
    render(direction);
    if(update) history.replaceState(history.state,"",locationHash());
  }
  function turn(direction){
    if(!open || transition) return;
    const n=plates[active].length;
    choose(active,(positions[active]+n+direction)%n,direction);
  }
  for(const button of buttons) button.onclick=()=>{
    const name=button.dataset.section;
    if(!transition && name!==active) choose(name,positions[name],name==="team"?1:-1);
  };
  for(const button of section.querySelectorAll("[data-turn]")){
    button.onclick=()=>turn(Number(button.dataset.turn));
  }
  window.addEventListener("keydown",event=>{
    if(section.inert || document.querySelector("dialog[open]") || event.altKey || event.metaKey || event.ctrlKey) return;
    if(!["ArrowLeft","ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    if(!open){
      const book=event.key==="ArrowRight"?"team":"quotes";
      covers.find(cover=>cover.dataset.book===book).focus({preventScroll:true});
    }else if(!event.repeat) turn(event.key==="ArrowRight"?1:-1);
  });
  let start;
  leaves.addEventListener("touchstart",event=>{
    start=event.touches.length===1?event.touches[0]:null;
  },{passive:true});
  leaves.addEventListener("touchmove",event=>{
    if(!start || event.touches.length!==1 || !event.cancelable) return;
    const dx=Math.abs(event.touches[0].clientX-start.clientX);
    const dy=Math.abs(event.touches[0].clientY-start.clientY);
    if(dx>9 && dx>dy) event.preventDefault();
  },{passive:false});
  leaves.addEventListener("touchcancel",()=>{start=null});
  leaves.addEventListener("touchend",event=>{
    if(!start || section.inert) return;
    const touch=event.changedTouches[0];
    const dx=touch.clientX-start.clientX,dy=touch.clientY-start.clientY;
    if(Math.abs(dx)>38 && Math.abs(dx)>Math.abs(dy)*1.3){
      if(event.cancelable) event.preventDefault();
      turn(dx<0?1:-1);
    }
    start=null;
  },{passive:false});
  leaves.addEventListener("click",event=>{
    if(!getSelection().isCollapsed) return;
    const box=leaves.getBoundingClientRect();
    turn(event.clientX<box.left+box.width/2?-1:1);
  });
  return {
    locationHash,
    show(page,from){
      const animate=(from===3 && page===4)||(from===4 && page===3);
      stopBinding();
      open=page===4;
      section.inert=page<3;
      leaves.inert=!open;
      if(open && (!present || selected!==active)) choose(selected,positions[selected],0,false);
      section.classList.toggle('opened',open);
      if(animate && !reduced.matches && !turning) bind(open);
    },
    openLink(hash){
      if(hash==='#books') return 3;
      const match=hash.match(/^#(team|quotes)(?:\/([a-z-]+))?$/);
      if(!match) return;
      const [,name,slug]=match;
      if(!slug){
        if(!open){
          point(name);
          return 3;
        }
        if(name!==active) choose(name,positions[name],name==='team'?1:-1,false);
        return 4;
      }
      const index=plates[name].findIndex(([id])=>id===slug);
      choose(name,Math.max(0,index),open && name==="team"?1:open?-1:0,false);
      return 4;
    }
  };
}
