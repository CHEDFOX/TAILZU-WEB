// Two inks and the colour of the paper. Each motif belongs to one text.
const repeat=(count,draw)=>Array.from({length:count},(_,i)=>draw(i)).join('');
const red='var(--accent-ink)', paper='var(--paper)';
const disk=(x,y,r,fill='currentColor')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const path=(d,fill='currentColor')=>`<path fill="${fill}" d="${d}"/>`;
const star=path('M0 -72 Q4 -4 72 0 Q4 4 0 72 Q-4 4 -72 0 Q-4 -4 0 -72',red);
const at=(x,y,art,scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})">${art}</g>`;
const stripes=(x,y,w,n,gap)=>repeat(n,i=>path(`M${x} ${y+gap*i}h${w}v2h-${w}Z`));
export const prints={
  penn:()=>disk(150,88,64,red)+path('M48 88H252L150 163Z')+
    path('M48 261L150 182L252 261Z')+disk(150,173,5,red)+
    path('M82 261L150 236L218 261Z',red)+stripes(48,268,204,3,5),
  weiser:()=>repeat(24,i=>{
    const x=150-Math.sqrt(120**2-(115-i*10)**2);
    return at(x,35+i*10,path(`M0 0H${300-2*x}v${9-i*.37}H0Z`,i<8?red:'currentColor'));
  }),
  einstein:()=>repeat(4,i=>`<ellipse cx="150" cy="150" rx="131" ry="49" fill="none" stroke="currentColor" stroke-width="2.5" transform="rotate(${22.5+i*45} 150 150)"/>`)+disk(150,150,29,red)+disk(62,58,8,red),
  kay:()=>disk(98,92,60,red)+path('M25 268V227h43v-39h43v-39h43v-39h43v-39h43v-39h35v236Z')+stripes(25,275,250,1,3),
  'saint-exupery':()=>disk(150,150,119)+disk(177,123,85,paper)+disk(208,94,43,red),
  clarke:()=>disk(157,152,112)+at(170,139,star,1.5)+at(67,54,star,.55)+at(48,233,star,.4),
  johnson:()=>repeat(16,i=>`<g transform="rotate(${i*22.5} 150 150)">${path('M148 145L139 58L150 22L161 58L152 145Z')}</g>`)+disk(150,150,49,red),
  whitehead:()=>repeat(9,i=>disk(72+i%3*78,72+Math.floor(i/3)*78,36,i===2?red:'currentColor')+disk(72+i%3*78,72+Math.floor(i/3)*78,14,paper)),
  'last-tenth':()=>repeat(10,i=>at(26+i*25,264,path(`M0 0v-${50+i*19}l21 -16V0Z`,i===9?red:'currentColor'))),
  coffee:()=>disk(223,165,43)+disk(223,165,31,paper)+path('M51 127H226V144A87.5 87.5 0 0 1 51 144Z')+path('M29 236H264L242 247H51Z')+repeat(3,i=>at(95+42*i,38,path('M4 72C-26 34 22 37 5 0C42 40 -5 40 4 72',red))),
  once:()=>path('M33 52H266V213H154L78 262V213H33Z')+disk(150,132,50,red)+at(150,132,star,.48),
  busywork:()=>repeat(5,i=>at(100-i*16,36+i*27,path('M0 0H166V97H0Z',paper)+path('M0 0H166V97H0Z M5 5V92H161V5Z',i===4?red:'currentColor')))+stripes(54,165,86,4,12),
  morning:()=>disk(150,164,105,red)+path('M21 164H279V272H21Z',paper)+repeat(10,i=>stripes(23+i*8,164+i*9,254-i*16,1,1)),
  next:()=>path('M36 117H145V40L267 150L145 260V183H36Z')+disk(80,150,25,red),
  purpose:()=>disk(150,150,124)+disk(150,150,94,paper)+disk(150,150,67)+disk(150,150,42,paper)+disk(150,150,24,red),
  words:()=>stripes(36,60,224,5,15)+stripes(36,150,123,5,15)+path('M184 150H260V231H184Z',red),
  small:()=>disk(74,225,29,red)+disk(156,161,51)+disk(222,77,55)+disk(222,77,48,paper),
  weeks:()=>repeat(7,i=>path(`M${40+32*i} 241v-${[144,193,97,156,67,106,208][i]}h21V241Z`,i===6?red:'currentColor')),
  hand:()=>path('M93 232L45 150Q26 119 57 125L104 171V58Q113 28 128 53V138H135V30Q146 3 160 31V135H167V46Q180 20 192 48V145H199V81Q214 52 224 81V197Q224 249 186 260V279H112V255Z')+at(154,194,star,.55),
  minutes:()=>disk(150,150,119)+disk(150,150,110,paper)+repeat(12,i=>disk(150+96*Math.sin(i*Math.PI/6),150-96*Math.cos(i*Math.PI/6),4))+path('M143 75H157V146L216 190L209 201L143 156Z')+disk(150,150,13,red)
};
export function woodcut(key){
  return `<svg viewBox="0 0 300 300" aria-hidden="true">${prints[key]()}</svg>`;
}
