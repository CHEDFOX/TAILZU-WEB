import './maker.js';

const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const clip=document.querySelector('.feature-shot video');
if(clip){
  let resume,visible=false,reframing=false;
  try{
    const saved=JSON.parse(sessionStorage.getItem('x0-film'));
    sessionStorage.removeItem('x0-film');
    if(saved?.cut===clip.parentElement.dataset.cut && Date.now()-saved.at<15000) resume=saved;
  }catch{}
  // The outgoing frame stays visible during the seek. A finished film holds
  // its last image, even after leaving and returning to the top of the page.
  function update(){
    if(reframing || !visible || document.hidden || reduce.matches || navigator.connection?.saveData || resume?.ended || clip.ended){
      clip.pause();
    }else clip.play().catch(()=>{});
  }
  function start(){
    if(resume?.time) clip.currentTime=Math.min(resume.time,Math.max(0,clip.duration-.03));
    update();
  }
  window.addEventListener('pagereveal',event=>{
    if(!event.viewTransition || !resume) return;
    // Match the still under the outgoing frame before it starts moving again.
    reframing=true;
    update();
    event.viewTransition.finished.then(()=>{
      reframing=false;
      update();
    });
  },{once:true});
  if(clip.readyState>=1) start();
  else clip.addEventListener("loadedmetadata",start,{once:true});
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    if(clip.readyState>=1) update();
  }).observe(clip);
  reduce.addEventListener("change",update);
  document.addEventListener("visibilitychange",update);
}

const options=[...document.querySelectorAll('.intro .options button')];
const outcome=document.querySelector('#outcome');
let choice=options[0],change;
function select(buttons,selected){
  buttons.forEach(button=>button.setAttribute('aria-pressed',button===selected));
}
options.forEach(button=>button.addEventListener('click',async()=>{
  if(choice===button) return;
  choice=button;
  select(options,choice);
  change?.cancel();
  if(!reduce.matches){
    change=outcome.animate([{opacity:1},{opacity:0}],{duration:155,fill:'forwards'});
    try{await change.finished}catch{return}
    change.cancel();
  }
  // Reserve the taller of the two lines so there is no reflow on a cut.
  outcome.nextElementSibling.textContent=outcome.textContent;
  outcome.textContent=button.dataset.reply;
  if(!reduce.matches) change=outcome.animate([{opacity:0},{opacity:1}],{duration:340,easing:'ease-out'});
}));
// Magnify only the composer. Keep the device and captured conversation fixed.
const phone=document.querySelector('#phone');
const retake=document.querySelector('.retake');
const caption=retake.querySelector('span');
const [before,after]=phone.querySelectorAll('img');
const draft=phone.querySelector('.draft');
const [ink,,rest]=draft.querySelector('.phrase').children;
const words=Array.from(before.alt);
const wall=document.body.dataset.feature==='wall';
const reveal=wall?'Show profile':'Show reply';
const keys=[];
let sent=700;
for(const char of words){
  keys.push(sent);
  sent+=/[,.?!]/.test(char)?115:char===' '?58:35;
}
sent+=500;
const end=sent+1390;
let elapsed=0,frame,last,visible=false,shown=-1;

// A collapsed composer sits exactly over the input on the captured screen.
function size(){
  const width=phone.offsetWidth*(wall ? .74 : .90);
  draft.style.setProperty('--dock',width/draft.offsetWidth);
}
new ResizeObserver(size).observe(phone);
size();
function paint(){
  const done=elapsed>=end;
  const beat=done?'result':elapsed>=sent+600?'think':elapsed>=sent+180?'send':
    elapsed>=sent?'press':elapsed>=280?'write':'idle';
  if(phone.dataset.beat!==beat){
    phone.dataset.beat=beat;
    before.setAttribute('aria-hidden',String(done));
    after.setAttribute('aria-hidden',String(!done));
    caption.textContent=done?(reduce.matches?(wall?'Show personality':'Show request'):'Replay'):reveal;
  }
  let count=shown<0?0:shown;
  while(count<keys.length && keys[count]<=elapsed) count++;
  if(shown!==count){
    ink.textContent=words.slice(0,count).join('');
    rest.textContent=words.slice(count).join('');
    shown=count;
  }
}
function tick(now){
  if(last!=null) elapsed=Math.min(end,elapsed+Math.min(now-last,100));
  last=now;
  paint();
  if(elapsed<end) frame=requestAnimationFrame(tick);
}
function sync(){
  cancelAnimationFrame(frame);
  last=null;
  if(!visible || document.hidden || reduce.matches || elapsed>=end) return;
  frame=requestAnimationFrame(tick);
}
function reset(result){
  elapsed=result?end:0;
  shown=-1;
  paint();
  sync();
}
retake.onclick=()=>{
  const bounds=phone.getBoundingClientRect();
  reset(elapsed<end);
  if(bounds.top<0 || bounds.top+bounds.height*.75>innerHeight){
    phone.scrollIntoView({block:'center',behavior:reduce.matches?'instant':'smooth'});
  }
};
new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting;
  sync();
},{threshold:Math.min(.56,innerHeight*.55/phone.offsetHeight)}).observe(phone);
reduce.addEventListener('change',()=>reset(false));
document.addEventListener('visibilitychange',sync);
reset(false);


function openMaker(){
  if(location.hash==='#create') document.querySelector('#create').open=true;
}
window.addEventListener('hashchange',openMaker);
openMaker();
