"""What lives in the town: people, trees, cars, the van, the cab, the tram, and a table for two."""
from kit import *
def materials():
    M('leaf',.09,.6,'leaf'); M('leaf2',.14,.6,'leaf'); M('bark',.09,.9,'wood'); M('skin',.42,.5,var=.04,spec=.3); M('hair',.015,.45,var=0); M('hair2',.05,.45,var=0); M('coat0',.025,.85,sheen=.3); M('coat1',.16,.85,sheen=.3); M('coat2',.4,.85,sheen=.2); M('coat3',.07,.85,sheen=.3); M('jean',.05,.9); M('shoe',.012,.35); M('dress',.78,.8,var=.03,sheen=.2); M('dress2',.3,.8,var=.03)
    M('car0',.02,.3,coat=1,var=0); M('car1',.62,.35,coat=1,var=0); M('car2',.2,.3,coat=1,var=0,metal=.4); M('van',.016,.35,'corr',coat=1); M('vanp',.016,.28,coat=1,var=0); M('cab',.72,.3,coat=1,var=0); M('glass',.012,.03,var=0,spec=.8); M('rub',.012,.8); M('chrome',.75,.12,metal=1,var=0); M('head',.9,.2,var=0,emit=('lamp',7)); M('tail',.3,.3,var=0,emit=('lamp',2.4)); M('sign',.85,.4,var=0,emit=('lamp',1.15)); M('taxi',.8,.4,var=0,emit=('lamp',.34)); M('neon',.05,.4,var=0,emit=('lamp',5)); M('globe',.85,.3,var=0,emit=('lamp',9)); M('bulb',.9,.3,var=0,emit=('lamp',11)); M('tram',.6,.32,coat=1,var=0); M('tramw',.02,.05,var=0,emit=('lamp',.9)); M('wood',.2,.6,'wood'); M('plank',.3,.75,'wood'); M('plank2',.22,.75,'wood'); M('paper',.88,.6,var=0); M('gift',.9,.45,var=0); M('ribbon',.012,.3,var=0,coat=.5); M('cream',.86,.5,var=.02,spec=.4); M('flame',1,.5,var=0,emit=('lamp',9)); M('wine',.05,.05,var=0); M('china',.85,.15,var=0,coat=1); M('boat',.55,.5); M('board',.008,.4,var=0); M('bag',.5,.6); M('grass',.075,.95,'grass'); M('hedge',.05,.9,'grass')
R_=random.Random(3)
# ---------- people
def human(name,h=1.74,stride=.0,arms=.12,top='coat0',legs='jean',shape='jacket',hair='short',hm='hair',sit=False,reach=0,gait=None):
    """a body on a skeleton, skinned; then clothes and hair over it. Looks along -Y"""
    k=h/1.74; V=[];E=[];Rr=[]
    def p(x,y,z,r,to=None,r2=None): V.append((x,y,z)); Rr.append((r,r2 or r)); i=len(V)-1; (E.append((to,i)) if to is not None else None); return i
    zz=-.44 if sit else 0
    if gait is not None: zz=.018*math.cos(2*TAU*gait+.6)-.022
    hip=p(0,0,.96+zz,.135,None,.11); wa=p(0,.01,1.1+zz,.115,hip,.09); ch=p(0,-.005,1.32+zz,.155,wa,.105); nk=p(0,.01,1.47+zz,.06,ch); p(0,-.005,1.56+zz,.052,nk)
    for s in(-1,1):
        a=p(s*.175,.0,1.425+zz,.062,ch); f=arms*s*(1 if stride else 0)
        if sit or reach: e=p(s*.24,-.12,1.18+zz,.045,a); w=p(s*.16,-.36,1.1+zz+reach*.12,.034,e); p(s*.14,-.44,1.11+zz+reach*.13,.036,w)
        elif gait is not None: v=-.24*math.cos(TAU*(gait+(0 if s<0 else .5)))*arms/.13; e=p(s*.235,.03+v*.42,1.15+zz,.046,a); w=p(s*.235,-.03+v*.95,.925+zz+abs(v)*.12,.034,e); p(s*.225,-.05+v*1.15,.85+zz+abs(v)*.2,.036,w)
        else: e=p(s*.235,.03+f*.9,1.15+zz,.046,a); w=p(s*.235,-.06+f*2.0,.92+zz,.034,e); p(s*.225,-.09+f*2.1,.84+zz,.036,w)
        q=stride*s
        if gait is not None: # one foot stands and slides back under the body, the other swings forward; the knee follows from the two
            c=(gait+(0 if s>0 else .5))%1; A=.33; u=(c-.5)*2; g=u*u*(3-2*u)
            fy,fz,ti=(-A+4*A*c,.09+.09*max(0,(c-.36)/.14)**2*(c>.36),max(0,(c-.36)/.14)*.07) if c<.5 else (A-2*A*g,.09+.09*(1-u)+.07*math.sin(math.pi*u),.07*(1-u)-.05*math.sin(math.pi*u))
            hz=.88+zz; dy,dz=fy,fz-hz; D=min(.805,math.hypot(dy,dz)); k1,k2=.405,.405; al=math.acos(max(-1,min(1,(k1*k1+D*D-k2*k2)/(2*k1*D)))); b=math.atan2(-dy,-dz)+al
            th=p(s*.095,0,hz,.088,hip); kn=p(s*.1,-math.sin(b)*k1,hz-math.cos(b)*k1,.06,th); an=p(s*.1,fy,fz,.04,kn); p(s*.112,fy-.14,max(.035,fz-.05-ti),.038,an)
        elif sit: kn=p(s*.11,-.44,.5,.066,p(s*.1,-.06,.5,.088,hip)); an=p(s*.11,-.4,.1,.042,kn); p(s*.11,-.53,.05,.04,an)
        else: th=p(s*.095,0,.88,.088,hip); kn=p(s*.1,-q*.55-.03*(stride>0),.5,.06,th); an=p(s*.1,-q*1.0+(.07 if q<0 else 0),.09+(.05 if q<0 else 0),.04,kn); p(s*.115,-q*1.0-.14+(.07 if q<0 else 0),.04+(.01 if q<0 else 0),.038,an)
    me=bpy.data.meshes.new(name); me.from_pydata([tuple(c*k for c in v) for v in V],E,[]); o=put(me,None); o.modifiers.new('k','SKIN'); d=me.skin_vertices[0].data
    for i,(a,b) in enumerate(Rr): d[i].radius=(a*k,b*k)
    d[0].use_root=True; o.modifiers.new('s','SUBSURF').render_levels=2; o.modifiers['s'].levels=2; me=baked(o,name); [me.materials.append(MAT[m]) for m in(top,legs,'skin','shoe')]
    for f in me.polygons: z=f.center[2]/k-zz; low=f.center[2]/k; f.use_smooth=True; f.material_index=3 if low<.085 else 2 if z>1.47 or (z<.9 and abs(f.center[0])>.17*k and not sit and not stride<0) else 1 if (z<.97) else 0
    bm=bmesh.new(); bm.from_mesh(me)
    def add(m,mat_):
        i=me.materials.find(MAT[mat_].name); 
        if i<0: me.materials.append(MAT[mat_]); i=len(me.materials)-1
        b2=bmesh.new(); b2.from_mesh(m); [setattr(f,'material_index',i) for f in b2.faces]; t=bpy.data.meshes.new('t'); b2.to_mesh(t); b2.free(); bm.from_mesh(t); bpy.data.meshes.remove(t)
    def ell(c,r,mat_,cut=None):
        b=bmesh.new(); bmesh.ops.create_uvsphere(b,u_segments=20,v_segments=14,radius=1,matrix=Matrix.Translation(Vector(c)*k)@Matrix.Diagonal((*[x*k for x in r],1)))
        if cut: bmesh.ops.delete(b,geom=[v for v in b.verts if cut(v.co/k)],context='VERTS')
        add(mesh(b),mat_)
    H=1.655+zz; ell((0,-.012,H),(.075,.094,.115),'skin'); ell((0,-.105,H-.012),(.014,.02,.02),'skin'); ell((0,.012,H+.018),(.086,.1,.112),hm,lambda c:c.y<-.05 and c.z<H+.055)
    if hair=='long': ell((0,.05,H-.13),(.1,.06,.19),hm)
    if hair=='bun': ell((0,.1,H+.05),(.05,.05,.05),hm)
    def skirt(z0,z1,r0,r1,m,open_=0,fold=9,amp=.05):
        l=lathe([(r0*.62*k,(z0+.052)*k),(r0*.9*k,(z0+.03)*k),(r0*k,z0*k),(r0*1.03*k,(z0*.75+z1*.25)*k),((r0+(r1-r0)*.55)*k,(z0*.45+z1*.55)*k),(r1*k,z1*k)],40,fold,amp,False); l.transform(Matrix.Translation((0,(-.18 if sit else 0)*k,0))@Matrix.Diagonal((1,(1.5 if sit else .74),1,1))); add(l,m)
    if shape=='dress': skirt(1.14+zz,.5 if not sit else .38,.125,.27,top,0,8,.09)
    if shape=='coat': skirt(1.36+zz,.62 if not sit else .42,.168,.235,top,0,5,.03)
    if shape=='jacket': skirt(1.36+zz,.86+zz,.166,.185,top,0,4,.02)
    n=bpy.data.meshes.new(name); bm.to_mesh(n); bm.free(); [n.materials.append(m) for m in me.materials]; n.polygons.foreach_set('use_smooth',[True]*len(n.polygons)); return n
CROWD=[]
def crowd():
    for i,(s,t,l,sh,ha,hm,h) in enumerate(((.24,'coat0','jean','coat','short','hair',1.8),(.2,'coat2','coat0','dress','long','hair',1.68),(.27,'coat1','jean','jacket','short','hair2',1.76),(.0,'coat3','coat1','coat','bun','hair',1.7),(.22,'coat2','jean','jacket','long','hair2',1.66),(.0,'coat0','coat1','jacket','short','hair',1.83),(.25,'dress2','coat0','coat','long','hair',1.71))): CROWD.append(human(f'p{i}',h,s,.13,t,l,sh,ha,hm))
LOOKS=((1.8,'coat0','jean','coat','short','hair'),(1.68,'coat2','coat0','dress','long','hair'),(1.76,'coat1','jean','jacket','short','hair2'),(1.7,'coat3','coat1','coat','bun','hair'),(1.66,'coat2','jean','jacket','long','hair2'),(1.83,'coat0','coat1','jacket','short','hair'),(1.71,'dress2','coat0','coat','long','hair'))
STEP=1.32; NG=14
class Walk:
    """somebody who walks: put them at the distance they have come, and the feet follow"""
    def __init__(s,i,x,y,a,z=.14,box=None,**k):
        h,t,l,sh,ha,hm=LOOKS[i%7]; k={**dict(top=t,legs=l,shape=sh,hair=ha,hm=hm),**k}; s.p=(x,y,z); s.a=a; s.h=h; s.m=[human(f'w{i}-{j}',h,0,.13,gait=j/NG,**k) for j in range(NG)]; s.o=put(s.m[0],None,s.p,(0,0,a),name='walk')
    def go(s,d):
        s.o.location=(s.p[0]+math.sin(s.a)*d,s.p[1]-math.cos(s.a)*d,s.p[2]); s.o.data=s.m[int(d/(STEP*s.h/1.74)*NG)%NG]
def walker(i,x,y,a,z=.14,k=1): return put(CROWD[i%len(CROWD)],None,(x,y,z),(0,0,a),k,'walker')
# ---------- trees
TREES=[]
def tree(seed,h=8,w=5.4,n=5200,kind='round',m='leaf'):
    r=random.Random(seed); V=[];F_=[]; pts=[]
    def limb(a,b,r0,r1,k=7):
        d=(Vector(b)-Vector(a)); q=d.to_track_quat('Z','Y'); i=len(V)
        for c,rr in((a,r0),(b,r1)):
            for j in range(k): t=TAU*j/k; V.append(tuple(Vector(c)+q@Vector((math.cos(t)*rr,math.sin(t)*rr,0))))
        F_.extend([(i+j,i+(j+1)%k,i+k+(j+1)%k,i+k+j) for j in range(k)])
    t0=h*.3; limb((0,0,0),(.05,.03,t0),.2*h/8,.15*h/8); blobs=[]
    for j in range(11 if kind=='round' else 9):
        if kind=='round': a=TAU*j*.382; e=r.uniform(-.2,1); c=(math.cos(a)*w*.27*math.sqrt(1-e*e*.8)*r.uniform(.7,1.2),math.sin(a)*w*.27*math.sqrt(1-e*e*.8)*r.uniform(.7,1.2),t0+(h-t0)*(.42+.33*e)); rad=w*r.uniform(.2,.29)
        else: u=j/8; c=(r.uniform(-.12,.12)*w,r.uniform(-.12,.12)*w,t0*.5+(h-t0*.6)*u*.92+.6); rad=w*.3*(1-u*.72)
        blobs.append((c,rad)); limb((.05,.03,t0*(1 if kind=='round' else .9)),tuple(Vector((.05,.03,t0)).lerp(Vector(c),.85)),.07*h/8,.02,5)
    wood=len(F_)
    for _ in range(n):
        c,rad=blobs[r.randrange(len(blobs))]; d=Vector((r.gauss(0,1),r.gauss(0,1),r.gauss(0,1))).normalized(); q=Vector(c)+d*rad*(r.random()**.28)*Vector((1,1,.82)).length/1.62; s=r.uniform(.09,.17)*(h/8)**.4; nr=(d+Vector((r.gauss(0,.6),r.gauss(0,.6),r.gauss(0,.6)+.3))).normalized(); t=nr.orthogonal().normalized(); t=Matrix.Rotation(r.uniform(0,TAU),3,nr)@t; b=nr.cross(t); i=len(V)
        V+= [tuple(q-t*s),tuple(q-b*s*.55),tuple(q+t*s),tuple(q+b*s*.55)]; F_.append((i,i+1,i+2,i+3))
    me=bpy.data.meshes.new('tree'); me.from_pydata(V,[],F_); me.materials.append(MAT['bark']); me.materials.append(MAT[m]); me.polygons.foreach_set('material_index',[0]*wood+[1]*(len(F_)-wood)); me.update(); return me
def trees():
    TREES.extend([tree(1,8.5,6),tree(2,7.2,5.2,4600),tree(3,9.6,6.6,6000,m='leaf2'),tree(4,6.2,4.2,3600),tree(5,11,3.4,5000,'tall'),tree(6,5,3.8,3000,m='leaf2')])
def plant(i,x,y,z=0,k=1): return put(TREES[i],None,(x,y,z),(0,0,(x*7.3+y*3.1)%TAU),k,'tree')
# ---------- wheels
def wheel(par,x,y,r=.33,w=.21):
    prof=[(r*.62,-w/2),(r*.93,-w/2),(r,-w*.32),(r,w*.32),(r*.93,w/2),(r*.62,w/2)]; t=lathe(prof,36,cap=False,name='tyre'); put(t,'rub',(x,y,r),(math.pi/2,0,0),par=par); c=lathe([(.0,-w*.3),(r*.6,-w*.3),(r*.64,-w*.42),(r*.64,w*.42),(r*.6,w*.3),(0,w*.36)],28,name='hub'); put(c,'chrome',(x,y,r),(math.pi/2,0,0),par=par)
    for a in range(5): b=TAU*a/5; s=1 if y>0 else -1; put(rbox(.05,.05,w*.86,.01),'rub',(x+math.cos(b)*r*.38,y-w*.43,r+math.sin(b)*r*.38),(-math.pi/2,0,0),par=par)
def sec(w,z0,z1,t=.94,u=.9): a=w/2; return [(-a*t,z0),(0,z0),(a*t,z0),(a,z0+(z1-z0)*.4),(a*u,z1),(0,z1+.015),(-a*u,z1),(-a,z0+(z1-z0)*.4)]
def car(x,y,a,paint='car0',kind=0,z=0,roof=False):
    """nose towards +X"""
    P=put(None,None,(x,y,z),(0,0,a),name='car'); L=(4.3,4.6,3.9)[kind]; h=L/2; W_=1.78; b=.88
    put(loft([(-h,sec(1.5,.34,.8,.9)),(-h+.1,sec(1.68,.27,.93)),(-h+.7,sec(W_,.24,.96)),(-.2,sec(W_,.22,.93)),(h-1.1,sec(W_,.23,.88)),(h-.35,sec(1.68,.26,.78)),(h-.06,sec(1.5,.3,.66,.9)),(h,sec(1.36,.34,.6,.9))],3,'body'),paint,par=P)
    r0,r1=((-h+.25,1.05) if kind!=1 else (-h+.75,1.0)); T=1.44
    put(loft([(r0,sec(1.4,.86,.93,1,.96)),(r0+.42,sec(1.46,.86,T-.09,1,.78)),(-.5,sec(1.52,.86,T+.02,1,.84)),(.1,sec(1.52,.86,T+.01,1,.84)),(r1-.42,sec(1.5,.86,T-.12,1,.82)),(r1+.08,sec(1.44,.86,.92,1,.96))],3,'top'),'glass',par=P)
    put(loft([(r0+.38,sec(1.1,T-.1,T-.05,1,.92)),(r0+.6,sec(1.16,T-.06,T-.005,1,.92)),(-.4,sec(1.26,T-.02,T+.045,1,.92)),(r1-.66,sec(1.22,T-.1,T-.03,1,.92))],2,'roof'),paint,par=P)
    for s in(-1,1):
        [wheel(P,wx,s*(W_/2-.12)) for wx in(-h+.82,h-.86)]; put(rbox(.12,.36,.14,.04),'head',(h-.12,s*.58,.56),par=P); put(rbox(.08,.34,.12,.03),'tail',(-h+.05,s*.6,.72),par=P); put(rbox(.18,.1,.12,.04),paint,(.62,s*.97,.95),par=P)
        put(rbox(.05,.02,.5,.005),paint,(-.25,s*.735,.88),(math.radians(-14)*s*-1,0,0),par=P)
        put(tube([(-h+.5,s*.893,.62),(h-.6,s*.893,.6)],.012),'chrome',par=P)
    put(rbox(.03,.5,.11,.01),'paper',(h+.005,0,.36),par=P); put(rbox(.03,.5,.11,.01),'paper',(-h-.005,0,.5),par=P); put(rbox(.05,1.0,.1,.02),'black',(h-.02,0,.45),par=P)
    if roof: put(rbox(.2,.62,.2,.04),'taxi',(-.25,0,T+.02),par=P); words('TAXI',.15,(-.145,0,T+.12),(math.pi/2,0,math.pi/2),'black',.002,P); words('TAXI',.15,(-.355,0,T+.12),(math.pi/2,0,-math.pi/2),'black',.002,P)
    return P
def van(x,y,a,z=0,load=True):
    """the baker's old van, nose towards +X, the cake on its roof"""
    P=put(None,None,(x,y,z),(0,0,a),name='van'); sq=lambda w,z0,z1,t=.985: sec(w,z0,z1,.98,t)
    put(loft([(-2.35,sq(1.8,.42,2.1)),(-2.3,sq(1.9,.38,2.2)),(-1.6,sq(1.94,.36,2.26)),(.4,sq(1.94,.36,2.26)),(.86,sq(1.92,.36,2.24)),(.95,sq(1.84,.4,2.16))],2,'cargo'),'van',par=P)
    put(loft([(.85,sq(1.84,.4,2.08,.93)),(1.12,sq(1.82,.4,2.02,.9)),(1.5,sq(1.8,.4,1.3,.94)),(1.7,sq(1.74,.4,1.2,.92)),(2.15,sq(1.5,.42,1.08,.86)),(2.3,sq(1.3,.46,.98,.82))],2,'nose'),'vanp',par=P)
    w=put(rbox(.03,1.42,.66,.012),'glass',(1.42,0,1.28),(0,math.radians(-27),0),par=P); put(rbox(.035,.035,.68,.01),'vanp',(1.435,0,1.28),(0,math.radians(-27),0),par=P)
    for s in(-1,1):
        put(rbox(.62,.03,.56,.02),'glass',(.98,s*.905,1.32),par=P); put(rbox(2.3,.03,.86,.03),'paper',(-.95,s*.975,1.12),par=P); words('BAKERY',.44,(-.95,s*.995,1.56),(math.pi/2,0,0 if s<0 else math.pi),'black',.003,P)
        [wheel(P,wx,s*.8,.36,.2) for wx in(-1.45,1.5)]; q=lathe([(0,.0),(.13,.0),(.155,-.05),(.15,-.1),(.1,-.2),(0,-.22)],24); put(q,'chrome',(2.24,s*.66,.92),(0,math.pi/2,0),par=P); put(lathe([(0,.012),(.115,.004),(.12,0)],24),'head',(2.245,s*.66,.92),(0,math.pi/2,0),par=P); put(rbox(.05,.16,.1,.02),'tail',(-2.36,s*.8,.7),par=P); put(tube([(1.0,s*.95,1.5),(1.12,s*1.12,1.55)],.012),'chrome',par=P); put(rbox(.05,.14,.22,.03),'black',(1.12,s*1.16,1.46),par=P)
    put(rbox(.09,1.66,.13,.04),'chrome',(2.36,0,.42),par=P); put(rbox(.09,1.7,.13,.04),'chrome',(-2.4,0,.42),par=P)
    [put(tube([(2.31-.004*i,-.4,.56+i*.05),(2.33-.004*i,0,.56+i*.05),(2.31-.004*i,.4,.56+i*.05)],.011),'chrome',par=P) for i in range(8)]
    [put(tube([(-1.9+i*.75,-.8,2.26),(-1.9+i*.75,-.8,2.36),(-1.9+i*.75,.8,2.36),(-1.9+i*.75,.8,2.26)],.018),'chrome',par=P) for i in range(4)]; [put(tube([(-1.95,s*.8,2.37),(.4,s*.8,2.37)],.018),'chrome',par=P) for s in(-1,1)]
    if load: gift(-.75,0,2.39,1.05,.8,P)
    return P
def gift(x,y,z,w,h,par=None):
    """a cake in its box, tied with a black ribbon"""
    P=put(None,None,(x,y,z),name='gift',par=par); put(rbox(w,w,h*.8,.012),'gift',par=P); put(rbox(w*1.045,w*1.045,h*.24,.014),'gift',(0,0,h*.78),par=P); r=w*.11
    put(rbox(r,w*1.05,h*1.024,.004),'ribbon',par=P); put(rbox(w*1.05,r,h*1.024,.004),'ribbon',par=P)
    for s in(-1,1):
        pts=[]; 
        for i in range(17): t=TAU*i/16; pts.append((s*(w*.17*(1-math.cos(t)))+0,w*.02*math.sin(t*2),h*1.03+w*.13*max(0,math.sin(t/2))**1.2+w*.05*math.sin(t)))
        c=tube(pts,.004); c.extrude=r*.42; put(c,'ribbon',rot=(0,0,.5),par=P)
    return P
def tram(x,y,cars=3,z=0):
    P=put(None,None,(x,y,z),name='tram'); L=9.4
    for i in range(cars):
        u=i*(L+.35); e0=1 if i==0 else 0; e1=1 if i==cars-1 else 0
        put(loft([(u,sec(2.3 if e0 else 2.46,.4,3.0 if e0 else 3.2,.98,.93)),(u+.5,sec(2.5,.35,3.25,.98,.93)),(u+L-.5,sec(2.5,.35,3.25,.98,.93)),(u+L,sec(2.3 if e1 else 2.46,.4,3.0 if e1 else 3.2,.98,.93))],2,'tc'),'tram',par=P)
        for s in(-1,1):
            put(rbox(L-.7,.03,1.12,.05),'tramw',(u+L/2,s*1.235,1.52),par=P); [put(rbox(.07,.05,1.14,.01),'tram',(u+.9+q*1.27,s*1.245,1.51),par=P) for q in range(7)]; put(rbox(L-.6,.02,.2,.01),'black',(u+L/2,s*1.25,.92),par=P)
            for q in(.27,.73): put(rbox(1.2,.05,2.1,.03),'tramw',(u+L*q,s*1.24,.5),par=P); put(rbox(.05,.07,2.1,.01),'black',(u+L*q,s*1.245,.5),par=P)
        if i<cars-1: put(rbox(.5,2.2,2.6,.1),'rub',(u+L+.17,0,.5),par=P)
        put(rbox(2.4,1.4,.3,.08),'steel',(u+L/2,0,3.22),par=P)
    for s,u in((-1,0),(1,cars*(L+.35)-.35)): put(rbox(.05,1.9,1.25,.1),'glass',(u+s*.06,0,1.45),(0,math.radians(6*s*-1),0),par=P); put(rbox(.05,1.3,.26,.03),'sign',(u+s*.03,0,2.76),par=P); [put(lathe([(0,.02),(.09,.0)],16),'head',(u+s*.04,q*.8,.85),(0,math.pi/2*s,0),par=P) for q in(-1,1)]
    return P
# ---------- a table for two
def smooth(p,n=6,closed=False):
    """a soft line through the points"""
    p=[Vector(q) for q in p]; m=len(p); g=(lambda i:p[i%m]) if closed else (lambda i:p[max(0,min(m-1,i))]); o=[]
    for i in range(m if closed else m-1):
        a,b,c,d=g(i-1),g(i),g(i+1),g(i+2)
        for j in range(n): t=j/n; o.append(tuple(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3)))
    if not closed: o.append(tuple(p[-1]))
    return o
def chair(x,y,a,z=.0,m='iron'):
    P=put(None,None,(x,y,z),(0,0,a),name='chair'); put(lathe([(0,.45),(.195,.45),(.212,.458),(.212,.472),(.195,.482),(0,.478)],36),m,par=P)
    for s in(-1,1): put(tube(smooth([(s*.15,-.14,.45),(s*.17,-.165,.25),(s*.2,-.2,0)]),.0115),m,par=P)
    put(tube(smooth([(-.2,.21,0),(-.175,.175,.25),(-.17,.17,.46),(-.175,.2,.68),(-.135,.225,.86),(0,.24,.93),(.135,.225,.86),(.175,.2,.68),(.17,.17,.46),(.175,.175,.25),(.2,.21,0)]),.0115),m,par=P)
    put(tube(smooth([(-.1,.165,.47),(-.115,.19,.62),(-.08,.21,.75),(0,.217,.8),(.08,.21,.75),(.115,.19,.62),(.1,.165,.47)]),.0085),m,par=P); put(tube([(math.cos(t)*.165,math.sin(t)*.165,.22) for t in [TAU*i/28 for i in range(28)]],.007,closed=True),m,par=P); return P
def table(x,y,z=0,r=.45,cloth=True,laid=True,candle=True):
    P=put(None,None,(x,y,z),name='table')
    if cloth: put(lathe([(.0,.752),(r*.9,.752),(r+.005,.748),(r+.02,.73),(r+.035,.6),(r+.06,.38),(r+.075,.2)],140,17,.075,False),'cloth',par=P)
    else: put(lathe([(0,.75),(r,.75),(r,.72),(0,.72)],36),'wood',par=P)
    put(lathe([(0,.72),(.03,.72),(.03,.05),(.22,.02),(.22,0),(0,0)],20),'iron',par=P)
    if laid:
        for s in(-1,1):
            put(lathe([(0,.758),(.07,.758),(.12,.772),(.125,.776),(.07,.764),(0,.764)],32),'china',(s*r*.55,0,0),par=P); put(rbox(.012,.17,.004,.001),'chrome',(s*r*.55-.16,-.08,.756),par=P); put(rbox(.016,.17,.004,.001),'chrome',(s*r*.55+.16,-.08,.756),par=P)
            put(lathe([(0,.756),(.034,.756),(.034,.759),(.004,.764),(.004,.85),(.026,.88),(.036,.92),(.034,.965)],24,cap=False),'glassw',(s*r*.28,.2*s+.02,0),par=P); put(rbox(.1,.14,.012,.004),'cloth',(s*r*.55,0,.778),(0,0,.3),par=P)
    if candle: put(lathe([(0,.756),(.045,.756),(.045,.765),(.014,.77),(.014,.8),(0,.8)],20),'chrome',par=P); put(lathe([(0,.8),(.011,.8),(.011,.98),(0,.985)],14),'cream',par=P); put(lathe([(0,.985),(.007,.997),(.009,1.008),(.005,1.03),(0,1.045)],14),'flame',par=P)
    return P
def vase(x,y,z,seed=2):
    r=random.Random(seed); P=put(None,None,(x,y,z)); put(lathe([(0,0),(.028,0),(.036,.05),(.024,.11),(.017,.14),(.021,.16)],24,cap=False),'china',par=P)
    for i in range(6):
        a=r.uniform(0,TAU); t=(math.cos(a)*r.uniform(.03,.09),math.sin(a)*r.uniform(.03,.09),r.uniform(.24,.33)); put(tube([(0,0,.1),(t[0]*.4,t[1]*.4,.2),t],.0022),'leaf',par=P)
        for j in range(9): b=TAU*j/9; put(rbox(.011,.03,.003,.001),'dress',(t[0]+math.cos(b)*.016,t[1]+math.sin(b)*.016,t[2]),(.5,0,b-math.pi/2),par=P)
    return P
def cake(x,y,z,k=1,par=None,candles=5,sold=False):
    P=put(None,None,(x,y,z),k=k,name='cake',par=par); put(lathe([(0,0),(.05,0),(.045,.05),(.17,.07),(.17,.078),(0,.078)],36),'china',par=P)
    if sold: return P
    put(lathe([(0,.08),(.135,.08),(.138,.09),(.138,.17),(.13,.182),(0,.184)],48),'cream',par=P); put(lathe([(.1395,.1),(.1395,.125)],48,cap=False),'ribbon',par=P)
    for i in range(16): t=TAU*i/16; put(lathe([(0,0),(.016,.004),(.012,.014),(0,.026)],10),'cream',(math.cos(t)*.115,math.sin(t)*.115,.182),par=P)
    for i in range(candles): t=TAU*i/candles; q=(math.cos(t)*.062,math.sin(t)*.062,.183); put(lathe([(0,0),(.0033,0),(.0033,.074),(0,.0755)],10),'paper',q,par=P); put(tube([(0,0,.075),(.0004,0,.081)],.0004),'black',q,par=P); put(lathe([(0,.0775),(.0022,.081),(.0031,.0855),(.0026,.091),(.0013,.098),(0,.1045)],14),'flame',q,par=P)
    return P
def lamp(x,y,z=.14,h=4.3,a=0,lights=None):
    put(lathe([(0,0),(.13,0),(.13,.35),(.07,.45),(.05,.6),(.035,h-.3),(.06,h-.25),(0,h-.2)],14),'iron',(x,y,z)); put(tube([(x-.42*math.cos(a),y-.42*math.sin(a),z+h-.35),(x+.42*math.cos(a),y+.42*math.sin(a),z+h-.35)],.02),'iron')
    for s in(-1,1): q=(x+s*.42*math.cos(a),y+s*.42*math.sin(a),z+h-.12); put(lathe([(0,-.2),(.1,-.19),(.19,0),(.13,.17),(0,.2)],18),'globe',q); 
    if lights is not None: lights.append((x,y,z+h+.0))
def bench(x,y,a,z=.14):
    P=put(None,None,(x,y,z),(0,0,a),name='bench'); [put(rbox(1.7,.09,.03,.008),'wood',(0,-.17+i*.115,.44),par=P) for i in range(4)]; [put(rbox(1.7,.03,.09,.008),'wood',(0,.27+i*.02,.56+i*.12),par=P) for i in range(3)]; [put(tube([(s*.7,-.2,0),(s*.7,-.18,.43),(s*.7,.22,.43),(s*.7,.33,.86)],.022),'iron',par=P) for s in(-1,1)]
def parasol(x,y,z=.14,r=1.35,m='cloth'):
    put(lathe([(0,0),(.25,0),(.25,.05),(.02,.07),(.02,2.4),(0,2.4)],14),'iron',(x,y,z)); bm=bmesh.new(); t=bm.verts.new((0,0,2.62)); R=[bm.verts.new((math.cos(TAU*i/8)*r,math.sin(TAU*i/8)*r,2.12)) for i in range(8)]; R2=[bm.verts.new((v.co.x*1.005,v.co.y*1.005,1.95)) for v in R]
    for i in range(8): bm.faces.new((t,R[i],R[(i+1)%8])); bm.faces.new((R[i],R2[i],R2[(i+1)%8],R[(i+1)%8]))
    put(mesh(bm,False),m,(x,y,z))
def planter(x,y,z=.14,i=5,k=.32): put(rbox(.7,.7,.6,.04),'stone',(x,y,z)); plant(i,x,y,z+.5,k)
