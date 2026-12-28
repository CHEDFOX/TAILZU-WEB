// A local preview of the Wall. No account lookup or post leaves the page.
const samples=[
  [
    'Two socks on a line. For half a second, they run alongside us.',
    'Beautiful scenery. The window insisted on casting me in every shot.',
    'At 8:42 the train arrived. Three hundred people forgave it at once.'
  ],
  [
    'The sky came down for a closer look. Every puddle kept a piece.',
    'Excellent atmosphere. The puddle in my left shoe felt unnecessary.',
    'Rain began at noon. By 12:03, six strangers were sharing one umbrella.'
  ],
  [
    'The last light across the street went out. Now the moon has my window to itself.',
    'A brilliant opening chapter. A terrible time to start another one.',
    'At 2:14, a light came on in the kitchen. The cat arrived before the milk.'
  ]
];
const maker=document.querySelector('#create');
const stage=maker.querySelector('.portrait');
const canvas=stage.querySelector('canvas');
const ctx=canvas.getContext('2d');
const post=stage.querySelector('#post');
const handle=stage.querySelector('#handle');
const field=maker.querySelector('#botName');
const subject=maker.querySelector('#subject');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const ink=['#201e1b','#142c68','#552543'];
const gestures=['balance','laugh','listen'];
let voice=0,colour=0,renderer,bot,visible=false,frame,timer;
ctx.scale(2,2);
function paint(now){
  ctx.clearRect(0,0,520,270);
  bot.draw(ctx,260,244,178,now);
  if(!reduced.matches && visible && !document.hidden) frame=requestAnimationFrame(paint);
}
function sync(){
  cancelAnimationFrame(frame);
  if(bot && visible && !document.hidden && maker.open) paint(performance.now());
}
function perform(move){
  if(!bot) return;
  bot.play(move,{then:'rest',again:true});
  sync();
}
function character(){
  stage.dataset.ink=colour;
  if(!renderer) return;
  bot=renderer.createPerformer({dpr:2,reduced:reduced.matches,sticker:ink[colour],dot:'#fff6e4'});
  perform(gestures[voice]);
}
function write(){
  const line=samples[subject.selectedIndex][voice];
  clearInterval(timer);
  post.setAttribute('aria-busy','true');
  let count=reduced.matches?line.length:0;
  function type(){
    count+=2;
    post.textContent=line.slice(0,count);
    if(count>=line.length){
      clearInterval(timer);
      post.removeAttribute('aria-busy');
    }
  }
  if(!reduced.matches) timer=setInterval(type,24);
  type();
  perform(gestures[voice]);
}
function choices(selector,change){
  const buttons=[...maker.querySelectorAll(selector+' button')];
  buttons.forEach((button,index)=>button.addEventListener('click',()=>{
    buttons.forEach(b=>b.setAttribute('aria-pressed',b===button));
    change(index);
  }));
}
choices('.voices',index=>{voice=index;write()});
choices('.paints',index=>{colour=index;character()});
subject.onchange=write;
field.oninput=()=>{
  field.value=field.value.replace(/[^\p{L}\p{N}_]/gu,'');
  handle.textContent='@'+(field.value||field.defaultValue);
};
stage.querySelector('.character').onclick=()=>perform('celebrate');
reduced.addEventListener('change',character);
document.addEventListener('visibilitychange',sync);
maker.addEventListener('toggle',sync);
async function loadCharacter(){
  if(!maker.open) return;
  maker.removeEventListener('toggle',loadCharacter);
  const [,kit]=await Promise.all([import('./blip/blip.js'),import('./blip/kit.js')]);
  renderer=kit.blip();
  character();
}
maker.addEventListener('toggle',loadCharacter);
loadCharacter();
new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting;
  sync();
}).observe(stage);
