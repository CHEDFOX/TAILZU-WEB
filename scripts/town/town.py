"""The street from the bakery to the lake. python town.py <out.exr> <shot> <time> <width> <samples> [key=value ...]
x runs along the street, the houses stand on its far side and look at us (-y)."""
import sys,time; T0=time.time()
from kit import *
import houses as H, life as L
out,shot,when,width,spp=sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4]),int(sys.argv[5]); O=dict(a.split('=') for a in sys.argv[6:]); opt=lambda k,d: type(d)(O.get(k,d))
WIDE=shot in('wide','along'); CLIP='clip' in O; H.materials(); H.towers(); L.materials(); L.crowd(); L.trees(); r=random.Random(11); lights=[]
M('asphalt',.075,.82,'asphalt'); M('paving',.33,.8,'paving'); M('kerb',.42,.8,'concrete'); M('line',.7,.7,'concrete'); M('quay',.3,.85,'concrete'); M('earth',.2,.95,'grass'); M('rail',.4,.25,metal=1,var=0); M('hill',.1,1,'grass')
def thin(name,tint=.93):
    m=bpy.data.materials.new(name); m.use_nodes=True; k=N(m.node_tree); a=k.new('BsdfTransparent'); a.inputs[0].default_value=(tint,)*3+(1,); g=k.new('BsdfGlossy'); g.inputs['Roughness'].default_value=.01; f=k.new('Fresnel'); f.inputs[0].default_value=1.5; x=k.new('MixShader'); k.l.new(k.m('ADD',f.outputs[0],.015),x.inputs[0]); k.l.new(a.outputs[0],x.inputs[1]); k.l.new(g.outputs[0],x.inputs[2]); MAT[name]=m; hazed(m,x.outputs[0])
thin('glassw'); thin('vitrine',.9)
def water():
    m=bpy.data.materials.new('water'); m.use_nodes=True; k=N(m.node_tree); p=k.n['Principled BSDF']; MAT['water']=m; P=k.pos(); p.inputs['Base Color'].default_value=(.012,.012,.012,1); p.inputs['Roughness'].default_value=.05; p.inputs['IOR'].default_value=1.33; p.inputs['Specular IOR Level'].default_value=.6
    n1=k.bump(k.noise(P,.35,3,(1,2.2,1)),.35,opt('swell',.55)); n2=k.bump(k.noise(P,1.7,3,(1,2.4,1)),.05,.7,n1); k.l.new(k.bump(k.noise(P,6,2,(1,2,1)),.008,.5,n2),p.inputs['Normal']); hazed(m,p.outputs[0])
water()
# ---------- the ground
g=F(0,0)
B(g,'asphalt',-140,128,-.02,0,5,14); B(g,'paving',-140,128,-.02,.14,-14,4.72); B(g,'paving',-140,128,-.02,.14,14.28,18); [B(g,'kerb',-140,128,-.02,.15,a,a+.28) for a in(4.72,14)]
B(g,'grass',-200,128,-.3,.06,18,90); B(g,'earth',-400,128,-.4,.0,14.9,900); B(g,'earth',-400,128,-.4,.02,-300,-13.9)
for y in(22,51,79,108): B(F(0,y),'asphalt',-160,122,-.02,.05,0,7); B(F(0,y),'paving',-160,122,-.02,.12,-2,0); B(F(0,y),'paving',-160,122,-.02,.12,7,8.6)
LANES=[(3.6,8),(42,46),(76,81)]
for a,b in LANES: B(g,'asphalt',a,b,.0,.155,-14,4.9); B(g,'asphalt',a,b,-.02,.06,-120,-14)
for x in range(-136,126,6):
    if not any(abs(x+1-c)<6 for c in(8,62,112)): B(g,'line',x,x+2.4,0,.006,12.3,12.42)
for c in(8.2,60,110): [B(g,'line',c+i*.95,c+i*.95+.5,0,.007,5.2,13.8) for i in range(5)]
for y in(6.9,8.35): B(g,'rail',-140,122,0,.012,y,y+.07); B(g,'black',-140,122,0,.008,y+.07,y+.12)
for x in range(-130,126,13): B(g,'iron',x,x+.5,.0,.01,5.1,5.5)
poly('hill',[(x,y,z) for x,y,z in[(-400,298,0),(500,298,0),(500,520,70),(330,520,96),(150,520,60),(-40,520,104),(-220,520,70),(-400,520,90)]],[(0,1,2,3,4,5,6,7)])
# the lake, its walls, the far shore
W0=bpy.data.meshes.new('lake'); W0.from_pydata([(128,-900,-.9),(700,-900,-.9),(700,96,-.9),(128,96,-.9)],[],[(0,1,2,3)]); put(W0,'water')
q=F(128,-90,0,math.pi/2); B(q,'quay',0,186,-2,.14,-.6,.02); B(q,'kerb',0,186,.1,.3,-.75,.1); B(F(128,96),'quay',0,480,-2,.6,-.6,0); B(F(128,96),'paving',-6,480,-.5,.6,-30,-.5); B(F(100,126),'earth',-20,520,-.5,.6,-300,0)
for i in range(94):
    u=i*2.0
    if 88<u<99: continue
    B(q,'iron',u,u+.05,.3,1.25,-.36,-.31)
for a,b in((0,88),(99,186)): [B(q,'iron',a,b,z,z+.04,-.355,-.315) for z in(.62,.92,1.22)]
# ---------- the main street
x=-128
def row(x0,x1,seed,**k):
    rr=random.Random(seed); x=x0
    while x<x1-3: w=min(rr.uniform(6.6,10.4),x1-x); w=x1-x if x1-x-w<5 else w; H.terrace(F(x,0),w,11.5,rr.choice((3,4,4,5)),rr,**k); x+=w
row(-128,-21,5,det=2); row(8,42,opt('s2',9)); 
# the clock tower
c=F(-19.2,.3); tw=6.0; th=16.6; B(c,'stone',0,tw,0,th,-tw,0)
for z in(4.6,9.2,14.2,16.3): B(c,'trim',-.18,tw+.18,z,z+.34,-tw-.18,.18)
for u in(0,tw-.7): [B(c,'trim',u+(0 if i%2 else (-.02 if u==0 else .12)),u+(.7 if i%2 else (.58 if u==0 else .72)),.3+i*.62,.3+i*.62+.52,-.5,.07) for i in range(25)]
B(c,'door',2.1,3.9,0,2.9,0,.03); B(c,'trim',1.85,2.1,0,3.1,0,.16); B(c,'trim',3.9,4.15,0,3.1,0,.16); B(c,'trim',1.7,4.3,3.1,3.4,0,.24); B(c,'dark',2.6,3.4,5.6,8.2,0,.02); [B(c,'trim',2.45+a,2.6+a,5.5,8.3,0,.1) for a in(0,.95)]
hexa(c,'slate',[(-.45,th,.45),(tw+.45,th,.45),(tw/2+.08,th+6.4,-tw/2+.08),(tw/2-.08,th+6.4,-tw/2+.08),(-.45,th,-tw-.45),(tw+.45,th,-tw-.45),(tw/2+.08,th+6.4,-tw/2-.08),(tw/2-.08,th+6.4,-tw/2-.08)]); B(c,'iron',tw/2-.03,tw/2+.03,th+6.3,th+8.2,-tw/2-.03,-tw/2+.03)
fz=11.7; f0=at(c,tw/2,fz,.02); put(lathe([(0,0),(1.72,0),(1.72,.16),(1.55,.2),(1.5,.1),(0,.1)],64),'trim',f0,(math.pi/2,0,0)); put(lathe([(0,.11),(1.5,.11)],64,cap=False),'dial',f0,(math.pi/2,0,0)) if 'dial' in MAT else None
M('dial',.8,.5,var=.03,emit=('lamp',.3 if when=='night' else .4)); M('sign',.05,.4,var=0,emit=('lamp',{'dusk':.75,'night':.7}.get(when,5.))); put(lathe([(0,.105),(1.5,.105),(1.5,.1)],64),'dial',f0,(math.pi/2,0,0))
for i in range(60): a=TAU*i/60; l=.26 if i%5==0 else .07; w=.075 if i%5==0 else .025; o=put(rbox(w,.02,l,.002),'black',(f0[0]+math.sin(a)*(1.4-l),f0[1]-.115,f0[2]+math.cos(a)*(1.4-l)),(0,a,0))
clock={'morning':8*60+10,'noon':12*60+30,'golden':17*60+40,'dusk':19*60+20,'night':21*60}[when]
for a,l,w in((clock/720*TAU,.78,.12),(clock/60*TAU,1.2,.075)): put(rbox(w,.03,l+.22,.01),'black',(f0[0]-math.sin(a)*.22,f0[1]-.15,f0[2]-math.cos(a)*.22),(0,a,0))
put(lathe([(0,0),(.1,0),(.1,.05),(0,.06)],20),'black',(f0[0],f0[1]-.13,f0[2]),(math.pi/2,0,0))
# ---------- the bakery
b=F(-10.6,0); bw=14.2; gh=4.3; wall='pl2'; rb=random.Random(4); bh=gh+3.15*2+.45; B(b,wall,0,bw,gh,bh,-11.5,-.3); B(b,wall,0,.4,0,gh,-11.5,0); B(b,wall,bw-.4,bw,0,gh,-11.5,0); B(b,wall,0,bw,0,gh,-11.5,-5)
H.front(b,bw,bh,3,gh,3.15,wall,rb,'',2,6,1.2,1.85); H.cornice(b,bw,bh-.1); H.gable(b,bw,11.5,bh,3.3,'tile0',wall,rb)
WIN=[(.75,8.9),(10.75,13.45)]; DR=(9.25,10.4)
for u0,u1 in((0.4,.75),(8.9,9.25),(10.4,10.75),(13.45,13.8)): B(b,'door',u0,u1,0,3.35,-.3,.06)
B(b,'black',.3,13.9,3.35,4.15,-.3,.1); B(b,'trim',.2,14.0,4.15,4.3,-.1,.26); words('BAKERY',.62,at(b,4.8,3.75,.12),(math.pi/2,0,0),'cream',.02)
for u0,u1 in WIN: B(b,'door',u0,u1,0,.62,-.25,.02); B(b,'vitrine',u0,u1,.62,3.35,-.14,-.13); [B(b,'frameb',u0+i*(u1-u0)/max(1,round((u1-u0)/2))-.03,u0+i*(u1-u0)/max(1,round((u1-u0)/2))+.03,.62,3.35,-.18,-.06) for i in range(round((u1-u0)/2)+1)]; B(b,'frameb',u0,u1,2.65,2.71,-.18,-.06)
B(b,'door',DR[0],DR[1],0,.9,-.2,-.1); B(b,'vitrine',DR[0]+.12,DR[1]-.12,.9,2.35,-.16,-.15); [B(b,'door',DR[0]+a,DR[0]+a+.12,.9,2.4,-.2,-.1) for a in(0,1.03)]; B(b,'door',DR[0],DR[1],2.35,2.5,-.2,-.06); B(b,'vitrine',DR[0],DR[1],2.5,3.35,-.16,-.15); B(b,'chrome',DR[0]+.93,DR[0]+.97,1.0,1.35,-.08,-.04)
# inside: shelves of bread, a counter, the cakes in the window
B(b,'white',.4,13.8,0,.02,-5,-.3); B(b,'pl2',.4,13.8,0,gh,-5.02,-4.98); B(b,'pl2',.4,13.8,3.7,3.75,-5,-.3)
for v in(1.15,1.75,2.35,2.95): B(b,'wood',1,13,v,v+.04,-4.95,-4.4)
loaf=[]; 
for dims in((.34,.13,.11),(.17,.16,.12),(.44,.07,.07)): bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=14,v_segments=8,radius=1,matrix=Matrix.Diagonal((dims[0]*.5,dims[1]*.5,dims[2]*.6,1))); loaf.append(mesh(bm))
M('crust',.3,.6,var=.4)
for v in(1.19,1.79,2.39,2.99):
    u=1.15
    while u<12.8: k=r.randrange(3); w=(.36,.2,.46)[k]; [put(loaf[k],'crust',at(b,u+w/2,v+.05+j*.09,-4.62+j*.04)) for j in range(r.choice((1,1,2)))]; u+=w+.03
B(b,'wood',2,8,0,1.0,-3.4,-2.7); B(b,'white',1.95,8.05,1.0,1.05,-3.45,-2.65); B(b,'wood',.8,8.8,.62,.72,-1.0,-.2)
for i,u in enumerate((1.5,2.5,3.45,4.6,5.6,6.6,7.7)): L.cake(*at(b,u,.73,-.55),1.7 if i!=3 else 2.1,candles=0,sold=i!=3) # one left
OPEN=opt('open',0. if when in('dusk','night') else 1.)
if OPEN<1:
    M('roll',.42,.5,'corr',metal=.3); 
    for u0,u1 in WIN+[DR]: B(b,'roll',u0-.05,u1+.05,.05+3.3*OPEN,3.35,-.02,.03); B(b,'steel',u0-.05,u1+.05,3.3*OPEN,.1+3.3*OPEN,-.04,.06)
if shot=='mia': a=bpy.data.lights.new('win','AREA'); a.energy=95; a.size=1.4; put(a,None,(-8.4,-1.1,2.9),(math.radians(50),0,math.radians(-58)))
if OPEN>.05:
    a=bpy.data.lights.new('in','AREA'); a.energy=260*min(1,OPEN*1.4)*(1 if when!='noon' else 1.4); a.size=11; a.size_y=2.4; a.shape='RECTANGLE'; o=put(a,None,at(b,7,3.62,-2.6)); 
H.awning(b,.5,9.05,3.32,1.5*(.35+.65*min(1,OPEN*1.5)),True) if OPEN>.3 else None
if shot!='bake2': L.walker(3,*at(b,5.2 if shot!='mia' else 3.4,0,-3.9)[:2],0 if shot!='mia' else 2.7,.02)
P=put(None,None,at(b,4.12,.73,-.3),(0,0,-.2)); put(rbox(.2,.004,.115,.001),'paper',(0,0,0),(math.radians(-14),0,0),par=P); words('MIA',.075,(0,.012,.058),(math.pi/2-math.radians(14),0,0),'black',.0004,P)
if shot!='mia': L.bench(*at(b,3.2,0,1.6)[:2],0)
# ---------- the hotel and its terrace
hf=F(46.5,6.2); H.hotel(hf,29,16,random.Random(6)); FULL=[]
seat=[L.human('s0',1.76,0,.1,'coat1','coat0','jacket','short','hair',True),L.human('s1',1.66,0,.1,'dress2','coat0','jacket','long','hair',True),L.human('s2',1.8,0,.1,'coat0','jean','jacket','short','hair2',True),L.human('s3',1.68,0,.1,'coat2','coat0','jacket','bun','hair',True)]
def dine(x,y,n=2,a=0,busy=True,k=0,z=.14,**t):
    L.table(x,y,z,**t)
    for i in range(n):
        an=a+math.pi*i*2/n; px,py=x+math.cos(an)*.78,y+math.sin(an)*.78; L.chair(px,py,an-math.pi/2,z); 
        if busy: put(seat[(k+i)%4],None,(px+.02*math.cos(an),py,z+.02),(0,0,an-math.pi/2),name='sit')
if when!='night' or not WIDE or True:
    for i,(x,y) in enumerate(((49,-1.2),(52,.9),(54.6,-1.5),(50.4,2.9),(55.2,2.4),(68,-1.4),(71,.6),(73.6,-1.3),(69.2,3),(73.2,2.8))):
        dine(x,y,2 if i%3 else 3,i*.7,when!='morning',i); 
        if i%2==0: L.parasol(x+.75,y+.55)
for x in(47.6,57.2,65.4,75): L.planter(x,-3.6,i=5,k=.3)
if shot=='hotel': # the board by the terrace
    P=put(None,None,(opt('ex',55.7),opt('ey',-4.1),.14),(0,0,-.32)); put(rbox(1.02,.05,1.5,.02),'board',(0,0,.28),(math.radians(-9),0,0),par=P); [put(tube([(s*.47,-.05,0),(s*.47,.24,1.85)],.028),'wood',par=P) for s in(-1,1)]; put(tube([(0,.6,0),(0,.24,1.8)],.025),'wood',par=P)
    for t,z,sz in(('TONIGHT',1.42,.17),('FULLY',1.08,.27),('BOOKED',.78,.24)): words(t,sz,(0,-.04+(z-.28)*math.tan(math.radians(9))-.0,z),(math.pi/2-math.radians(9),0,0),'cream',.002,P)
# ---------- the office, the square, the tram stop
of=F(81,0); H.office(of,26,17,6,random.Random(8)); 
if True:
    pass
if 0:
    m=MAT['desk']=bpy.data.materials.new('desk'); m.use_nodes=True; k=N(m.node_tree); p=k.n['Principled BSDF']; p.inputs['Base Color'].default_value=(.02,.02,.02,1); p.inputs['Roughness'].default_value=.05; p.inputs['Emission Color'].default_value=(1,1,1,1); z=k.xyz(k.pos())[2]; k.l.new(k.m('MULTIPLY',k.m('MULTIPLY',k.g('lit'),1.0),k.m('ADD',.5,k.m('MULTIPLY',k.noise(k.pos(),1.3,2),2.6))),p.inputs['Emission Strength']); hazed(m,p.outputs[0])
kz=5+3.5*3+.2; who=[(3,0),(5,1),(8,2)] if when!='night' else []
if who:
    caller=L.human('caller',1.8,0,.06,'coat0','jean','jacket','short','hair'); put(caller,None,at(of,opt('ou',12.9),kz,-1.35),(0,0,.35),name='you'); 
    for i,(u,n,a) in enumerate(() if CLIP else ((6.4,-4.4,2.4),(17.5,-4.7,-1.9),(20.6,-2.6,1.2),(3.2,-6.9,.4))): put(L.CROWD[(2,4,6,5)[i]],None,at(of,u,kz,n),(0,0,a),name='late')
    a=bpy.data.lights.new('desk','AREA'); a.energy={'golden':900,'dusk':500}.get(when,250); a.shape='RECTANGLE'; a.size=24; a.size_y=6; put(a,None,at(of,13,kz+3.05,-4.4))
for i,(x,y) in enumerate(((110,3),(116,4.5),(122,2.6),(112.5,9),(119,10),(125,8))): L.plant(i%4,x,y,.14,.92)
for x in(112,118.5): L.bench(x,.4,0)
sx=opt('stop',116.); 
if True: # a glass shelter and the board that says when
    for u in(-2,2): put(tube([(sx+u,-2.7,.14),(sx+u,-2.7,2.6)],.045),'steel'); put(tube([(sx+u,-4.1,2.68),(sx+u,-2.7,2.6)],.035),'steel')
    put(rbox(4.6,1.9,.07,.02),'steel',(sx,-3.3,2.64)); put(rbox(4,.02,1.9,.004),'vitrine',(sx,-2.68,.5)); put(rbox(3.2,.4,.05,.01),'wood',(sx,-2.95,.58)); 
    px=sx+opt('bx',3.3); put(tube([(px,-4.0,.14),(px,-4.0,3.9)],.06),'iron'); put(rbox(2.7,.22,1.06,.04),'board',(px-.0,-4.0,2.75)); BOARD=[words(t,s,(px+dx,-4.125,z),(math.pi/2,0,0),'sign',.002,al=al) for t,s,dx,z,al in((('7:24',.27,-1.2,3.5,'LEFT'),('LAKE PIER',.27,-.42,3.5,'LEFT'),(('CANCELLED' if opt('cancel',1) else 'ON TIME'),.37,-1.2,3.06,'LEFT')))]
# ---------- the pier
py=4.0; [B(F(0,py),'plank' if r.random()<.6 else 'plank2',128+i*.2,128+i*.2+.188,.25+r.uniform(0,.006),.33,-1.9,1.9) for i in range(202)]
PX=131.7 if shot=='table' else 130
for i in range(11):
    for s in(-1.75,1.75):
        if WIDE or s>0 or i<7: put(lathe([(0,-3),(.13,-3),(.125,.9),(.1,.97),(0,1.0)],20),'wood',(PX+i*3.8,py+s,0))
    B(F(0,py),'wood',129.9+i*3.8,130.1+i*3.8,.05,.25,-1.9,1.9)
for s in(-1.75,1.75): [B(F(0,py),'wood',128,168.4,.05,.25,s-.08,s+.08)]; [wire((PX+i*3.8,py+s,.88),(PX+3.8+i*3.8,py+s,.88),.22,.022,'cloth',10) for i in range(10) if WIDE or s>0 or i<6]
end=164.4; bulbs=[]
for i in range(6): # poles and strings of bulbs
    x=134.4+i*6.4
    for s in(-1.75,1.75): put(tube([(x,py+s,.3),(x,py+s,3.5)],.035),'iron')
    if i<5: [bulbs.extend(wire((x,py+s,3.45),(x+6.4,py-s*(1 if i%2 else -1),3.45),.42,.008,'iron',14)[1:-1]) for s in(-1.75,1.75)]
bm=bmesh.new(); [bmesh.ops.create_icosphere(bm,subdivisions=2,radius=.045,matrix=Matrix.Translation(Vector(q)-Vector((0,0,.07)))) for q in bulbs]; put(mesh(bm),'bulb')
TX,TY=end-1.2,py
TY=py+1.0; SX=.46
if when!='morning':
    P=L.table(TX,TY,.33,r=.5,laid=False,candle=False); L.vase(TX-(.0 if when!='night' else .3),TY+.12,1.083)
    for s in(-1,1): L.chair(TX+s*SX,TY-.86,math.pi+s*.12,.33)
    for s in(-1,1): put(lathe([(0,.0),(.07,.0),(.12,.014),(.125,.018),(.07,.006),(0,.006)],32),'china',(TX+s*.27,TY-.2,1.084)); put(rbox(.012,.17,.004,.001),'chrome',(TX+s*.27-.155,TY-.28,1.084)); put(rbox(.016,.17,.004,.001),'chrome',(TX+s*.27+.155,TY-.28,1.084)); put(lathe([(0,.002),(.034,.002),(.034,.005),(.004,.01),(.004,.095),(.026,.125),(.036,.165),(.034,.21)],24,cap=False),'glassw',(TX+s*.36,TY+.12,1.084)); put(rbox(.1,.14,.014,.005),'cloth',(TX+s*.27,TY-.2,1.1),(0,0,.2*s))
    if when in('noon','golden'): P=put(None,None,(TX+opt('rx',.0),TY-.3,1.085),(0,0,opt('ra',.0))); put(rbox(.2,.004,.095,.001),'paper',(0,0,0),(math.radians(-16),0,0),par=P); put(rbox(.2,.004,.095,.001),'paper',(0,.052,0),(math.radians(16),0,0),par=P); words('RESERVED',.033,(0,.0108,.049),(math.pi/2-math.radians(16),0,0),'black',.0004,P)
mia=L.human('mia',1.68,0,.06,'dress','skin','dress','long','hair',True); you=L.human('you',1.78,0,.06,'coat0','coat0','jacket','short','hair',True)
if when in('dusk','night') and shot!='cake': put(mia,None,(TX+SX-.02,TY-.84,.35),(0,opt('lean',-.07),math.pi+.1),name='mia')
if when=='night':
    L.cake(TX,TY+.02,1.083,1.35)
    if shot!='cake': put(you,None,(TX-SX+.02,TY-.84,.35),(0,.04,math.pi-.16),name='you')
for x,y,a in((139,-1.5,.5),(152.5,-4.5,2.6),(181,34,1.1)): # rowing boats
    P=put(None,None,(x,y,-.86),(0,0,a)); put(loft([(-1.9,[(-.42,.1),(0,.02),(.42,.1),(.55,.5),(.5,.52),(0,.16),(-.5,.52),(-.55,.5)]),(-.6,[(-.6,.02),(0,-.1),(.6,.02),(.76,.5),(.7,.52),(0,.05),(-.7,.52),(-.76,.5)]),(.8,[(-.5,.04),(0,-.08),(.5,.04),(.68,.55),(.62,.57),(0,.08),(-.62,.57),(-.68,.55)]),(2.1,[(-.03,.4),(0,.3),(.03,.4),(.06,.72),(.04,.73),(0,.6),(-.04,.73),(-.06,.72)])],2),'boat',par=P); [put(rbox(.24,1.24,.04,.01),'wood',(q,0,.38),par=P) for q in(-.7,.5)]
# ---------- the town behind
def back(y,x0,x1,seed,det):
    rr=random.Random(seed); x=x0
    while x<x1-6:
        if rr.random()<.14: L.plant(rr.randrange(4),x+3,y+rr.uniform(1,5),0,rr.uniform(.8,1.1)); x+=6; continue
        w=rr.uniform(7,11.5)
        if not any(a-1<x+w and x<c+1 for a,c in LANES): H.terrace(F(x,y),w,rr.uniform(10,12),rr.choice((2,3,3,4,4)),rr,det=det,shop=False)
        x+=w+(rr.uniform(1.2,4) if rr.random()<.3 else 0)
if WIDE or shot in('cab','bake2'):
    for i,y in enumerate((31,60,88,117)): back(y,-120+i*4,112,20+i,1)
    for i in range(150):
        y=r.choice((16.5,44.5,73,101,130,142))+r.uniform(-2.4,2.6); x=r.uniform(-125,122); L.plant(r.randrange(6),x,y,0,r.uniform(.6,1.05))
    # a church, for the skyline
    ch=F(16,63); B(ch,'stone',0,11,0,11,-26,0); hexa(ch,'slate',[(-.4,11,.3),(11.4,11,.3),(5.6,18.5,.3),(5.4,18.5,.3),(-.4,11,-26.3),(11.4,11,-26.3),(5.6,18.5,-26.3),(5.4,18.5,-26.3)]); B(ch,'stone',3,8,0,24,-1,4); hexa(ch,'slate',[(2.7,24,4.3),(8.3,24,4.3),(5.55,42,1.55),(5.45,42,1.55),(2.7,24,-1.3),(8.3,24,-1.3),(5.55,42,1.45),(5.45,42,1.45)]); [B(ch,'dark',4.6,6.4,17.5,22,3.9,4.05)]
rt=random.Random(17)
for i in range(34): x=88+i*8.2+rt.uniform(-3,3); d=rt.uniform(112,190); h=rt.uniform(9,24)*(1.9 if rt.random()<.2 else 1); H.tower(F(x,d,.6),rt.uniform(12,22),rt.uniform(12,18),h,rt)
for i in range(70): L.plant(rt.randrange(6),128+i*4.3+rt.uniform(-1.4,1.4),101+rt.uniform(0,6),.6,rt.uniform(.9,1.3))
# ---------- street trees, lamps, wires
near=[-118,-104,-91,-77,-62,-49,-36,20,33,45,86]
for i,x in enumerate(near): 
    if WIDE: L.plant(i%4,x,-20.4+(i%3)*.8,.06,.95)
for i,x in enumerate((-116,-100,-84,-68,-52,-36,12,24,36,80.0)): 
    if not(shot=='bake2' and x<20 and x>0): L.plant((i*2+1)%4,x,-3.2,.14,.62); put(rbox(1.3,1.3,.02,.004),'iron',(x,-3.2,.135))
for x in range(-124,128,16):
    for y in(-4.4,-14.9):
        if not WIDE and (y<-10 and shot in('bake','hotel','office','stop') or shot in('stop','cab') and y>-10 and abs(x-sx)<6): continue
        L.lamp(x+(5 if y<-10 else 0),y,lights=lights)
for x in range(-122,128,24): put(tube([(x+10,-15.2,.14),(x+10,-15.2,6.4)],.07),'iron'); put(tube([(x+10,-15.2,6.0),(x+10,-7.4,6.2)],.03),'iron')
[wire((x+10,-7.6,6.15),(x+34,-7.6,6.15),.12,.012,'iron',6) for x in range(-122,104,24)]
for x in(131,): L.lamp(x,-4,lights=lights); L.lamp(x-4,14,lights=lights); L.lamp(x-4,30,lights=lights); L.lamp(x-4,-26,lights=lights)
# ---------- who is about
if shot not in('pier','two'):
    cars=[(-96,0),(-90,1),(-73,2),(-58,0),(-44,1),(-31,2),(14.5,1),(20.5,0),(27,2),(38.5,0),(84,1),(97,2)]
    for i,(x,kd) in enumerate(cars): L.car(x,-13.0,0 if i%4 else math.pi,('car0','car1','car2')[(i*5+1)%3],kd) if not(not WIDE and shot in('bake','hotel','office','stop','bake2')) else None
    at_={'morning':(-60,None),'noon':(14,None),'golden':(-108,None),'dusk':(None,None),'night':(-34,None)}[when][0]
    if at_ is not None and WIDE: L.tram(at_,-7.65)
    W_=[(-70,-2,1.6),(-54,-3.4,-1.5),(-41,-1.8,1.6),(-27,-2.6,-1.6),(-12,-3.9,1.7),(5.9,-3.2,-1.4),(13,-1.6,1.6),(23,-2.2,-1.6),(31,-3.6,1.5),(40,-1.7,-1.6),(58,-3.3,1.6),(64,-2.6,-1.5),(77,-3,1.6),(83.5,-2.4,-1.6),(91,-3.2,1.5),(101,-1.9,-1.6),(-30,-16,1.5),(4,-16.4,-1.6),(28,-16.2,1.5),(52,-16.4,-1.5),(74,-15.8,1.6),(98,-16.3,-1.6),(60.8,-8,3.1),(123,-6,-1.4),(126,18,.2),(126.4,33,3.0)]
    for i,(x,y,a) in enumerate(W_):
        if CLIP: break
        if when=='night' and i%2: continue
        if not WIDE and y<-10: continue
        if shot in('cab','stop') and 104<x<126: continue
        if shot=='hotel' and 45<x<77: a=3.0
        L.walker(i*3+1,x+{'morning':0,'noon':2.4,'golden':-2,'dusk':1.2,'night':3}[when],y,a)
if shot=='bake': # you at the window
    L.walker(0,*[at(b,opt('yu',6.9),0,2.1)[i] for i in(0,1)],math.pi-.25)
    if not CLIP: L.walker(4,-15.5,-3.1,1.55); L.walker(6,2.5,-2.8,-1.5)
if WIDE:
    if when in('morning','noon') : L.van(9.5 if when=='morning' else -4.5,-6.2,0,load=False)
    if when=='golden': L.van(opt('vx',30.),-10.9,0,load=False)
    if when=='dusk': L.van(120,-6.2,0,load=False); L.car(105,-6.3,0,'cab',1,roof=True)
if shot=='bake2': VAN=L.van(opt('vx',5.6),-6.35,0,load=False)
if shot=='bake2' and not CLIP:
    P=put(L.human('baker',1.77,.2,0,'dress','jean','jacket','short','hair',reach=1),None,(opt('ux',1.5),opt('uy',-4.0),.14),(0,0,math.pi/2-.35),name='baker'); L.gift(0,-.44,.9,.42,.36,P); L.walker(5,-7.5,-2.6,1.55)
if shot=='stop': [L.walker(i,x,y,a) for i,x,y,a in((3,sx-1.2,-3.5,.2),(5,sx+.7,-3.6,-.3),(0,sx+1.9,-4.3,.9))]
if shot=='cab':
    CAB=L.car(opt('cx',109.5),-6.3,0,'cab',1,roof=True); L.walker(0 if not CLIP else 3,opt('cx',109.5)-.3,-4.5,opt('ya',2.6))
    if not CLIP: L.walker(5,96,-3,1.6)
print('faces',flush(),'build %.1fs'%(time.time()-T0),flush=True)
# ---------- the light
def sun(e,az,el,size): 
    a=bpy.data.lights.new('sun','SUN'); a.energy=e; a.angle=math.radians(size); o=put(a,None); d=Vector((math.sin(math.radians(az))*math.cos(math.radians(el)),math.cos(math.radians(az))*math.cos(math.radians(el)),math.sin(math.radians(el)))); o.rotation_euler=d.to_track_quat('Z','Y').to_euler(); now(sx=d.x,sy=d.y,sz=d.z)
# az: where it stands, 0 is behind the town, 90 the lake, 180 behind us
LIGHT=dict(morning=dict(s=(3.6,238,24,1.2),hor=2.4,zen=2.1,amb=.29),noon=dict(s=(3.9,196,50,.9),hor=2.4,zen=2.1,amb=.28),golden=dict(s=(3.7,112,13,1.4),hor=1.5,zen=.95,amb=.3,glow=.4,tight=5.,lit=.22,lamp=.12,desk=7.),dusk=dict(s=(.32,62,3,3.),hor=.3,zen=.085,amb=.8,glow=.55,tight=9.,lit=.62,lamp=.8,wet=.7,desk=3.),night=dict(s=(.045,20,38,2.),hor=.0075,zen=.004,amb=3.2,lit=1.,lamp=1.,wet=.75))[when]
if opt('flash',0): LIGHT['s']=(opt('fe',1.1),opt('fa',100. if WIDE else 26.),opt('fl',48. if WIDE else 30.),2.) # a rocket has just gone off over the lake
sun(*LIGHT.pop('s')); now(page={'dusk':.012,'night':.0055}.get(when,LIGHT['hor'])); now(**LIGHT)
if when in('dusk','night'):
    for x,y,z in lights:
        a=bpy.data.lights.new('lamp','POINT'); a.energy=(190 if when=='dusk' else 520); a.shadow_soft_size=.2; put(a,None,(x,y,z))
    for i in range(11): a=bpy.data.lights.new('str','POINT'); a.energy=(12 if when=='dusk' else 34); a.shadow_soft_size=.3; put(a,None,(136+i*3,py,3.05))
if when=='night': a=bpy.data.lights.new('cnd','POINT'); a.energy=1 if shot=='cake' else 5; a.shadow_soft_size=.03; put(a,None,(TX,TY+.02,1.52))
# ---------- the camera
SHOTS=dict( # where it stands, what it looks at, lens, shift, focus, f-stop
 bake=((1.8,-24.5,1.7),(-6.4,0,1.7),34,.205,25,4.), bake2=((-5.2,-14.6,1.45),(2.6,-3.4,1.75),36,.05,11.6,2.4), mia=((-7.3,-1.9,1.22),(-6.13,.5,.985),56,.02,2.66,1.8), hotel=((57.6,-13.2,1.6),(61.6,6,1.6),30,.13,10,2.4), office=((90.5,-24,17.4),(94.6,0,17.4),62,-.01,24.5,2.), stop=((121.0,-15.6,.95),(117.2,-4,2.0),34,.08,12,2.4), cab=((118.4,-11.2,1.05),(109,-6.0,1.15),40,.05,9.6,1.6),
 table=((TX-1.95,1.3,1.78),(TX+.12,TY-.2,1.0),42,.035,4.0,2.2), cake=((TX+.34,TY-1.05,1.47),(TX,TY+.05,1.27),58,.04,1.12,2.), two=((TX+.5,-1.1,1.5),(TX+.0,9,1.62),33,.075,5.4,2.2))
cd=bpy.data.cameras.new('c'); cam=put(cd,None); S.camera=cam; cd.sensor_width=36; cd.clip_end=3000; asp=opt('asp',1.86)
if WIDE:
    lk,side,across,fov=((74,6,0),(-.09,-1,opt('up',.38)),opt('across',208.),18) if shot=='wide' else ((66,2,0),(-1,-.36,.62),opt('across',86.),30)
    asp=opt('asp',1.8 if shot=='wide' else .64); dist=across/(2*math.tan(math.radians(fov)/2)*asp) if shot=='wide' else across/(2*math.tan(math.radians(fov)/2)*asp); cd.sensor_fit='VERTICAL'; cd.sensor_height=24; cd.lens=12/math.tan(math.radians(fov)/2); s_=Vector(side).normalized(); cam.location=Vector(lk)+s_*dist; cam.rotation_euler=(-s_).to_track_quat('-Z','Y').to_euler(); cd.shift_y=opt('sy',.05 if shot=='wide' else 0.); now(fade0=opt('f0',-19.),fade1=opt('f1',-46. if shot=='wide' else -40.),haze0=dist*opt('h0',1.02 if shot=='wide' else 1.18),haze=opt('hz',.0044 if shot=='wide' else .0042)*(1 if when!='night' else .6))
else:
    p0,p1,lens,sh,foc,fs=SHOTS[shot]; p0=Vector(p0)+Vector((opt('dx',0.),opt('dy',0.),opt('dz',0.))); cam.location=p0; cam.rotation_euler=(Vector(p1)-p0).to_track_quat('-Z','Y').to_euler(); cd.lens=opt('lens',float(lens)); cd.shift_y=opt('sy',sh); cd.dof.use_dof=True; cd.dof.focus_distance=opt('foc',float(foc)); cd.dof.aperture_fstop=opt('f',fs); now(haze0=opt('h0',18.),haze=opt('hz',.0058)*(1 if when!='night' else .5))
S.render.resolution_x=width; S.render.resolution_y=round(width/asp/2)*2; S.render.resolution_percentage=100
if WIDE and width>1000: spp=round(spp*.6)
S.render.engine='CYCLES'; c=S.cycles; c.device='CPU'; c.samples=spp; c.use_adaptive_sampling=True; c.adaptive_threshold=.02; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.max_bounces=6; c.diffuse_bounces=3; c.glossy_bounces=3; c.transparent_max_bounces=12; c.transmission_bounces=2; c.caustics_reflective=False; c.caustics_refractive=False; c.sample_clamp_indirect=6; c.use_light_tree=True
S.render.threads_mode='AUTO'; S.render.image_settings.file_format='OPEN_EXR'; S.render.image_settings.color_mode='BW'; S.render.image_settings.color_depth='16'; S.render.filepath=out
if 'box' in O: x0,x1,y0,y1=(float(v) for v in O['box'].split(',')); S.render.use_border=True; S.render.use_crop_to_border=True; S.render.border_min_x,S.render.border_max_x,S.render.border_min_y,S.render.border_max_y=x0,x1,y0,y1
if CLIP: exec(open(HERE+'/clips.py').read())
else:
    bpy.context.view_layer.update(); t=time.time(); bpy.ops.render.render(write_still=True); print('RENDER %.1fs'%(time.time()-t),flush=True)
