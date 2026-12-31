"""What moves in a close-up. town.py <folder> <shot> <time> 960 <samples> clip=1 [fr=0,143] : one picture for each frame, only the part where something moves; frame -1 is the still ground they are laid on"""
fps=24; FR=[int(v) for v in O['fr'].split(',')] if 'fr' in O else None; os.makedirs(out,exist_ok=True)
ez=lambda u:(lambda u:u*u*(3-2*u))(max(0,min(1,u))); water_=[n for n in MAT['water'].node_tree.nodes if n.type=='TEX_NOISE']
def swim(t):
    """the water goes on: each layer of waves slides its own way"""
    for i,n in enumerate(water_): n.noise_dimensions='4D'; n.inputs['W'].default_value=t*(.35,.55,.8)[i]; mp=n.inputs['Vector'].links[0].from_node; mp.inputs['Location'].default_value=(t*(.05,.16,.3)[i],t*(-.12,-.3,.4)[i],0)
def bake_():
    a=L.Walk(4,-16.6,-3.1,math.pi/2); b=L.Walk(6,3.6,-2.7,-math.pi/2); return 112,(0,1,0,.36),lambda t:(a.go(1.22*t),b.go(1.28*t))
def hotel_():
    a=L.Walk(3,60.9,-2.1,math.pi)
    def f(t): d=1.28*t; a.go(d); y=-2.1+d; a.o.location.z=.14+.16*ez((y-1.6)/.8)
    return 150,(.40,.66,.0,.62),f
def table_(): return 96,(0,1,.36,1),swim
def office_():
    a=L.Walk(2,*at(of,3.6,0,-4.3)[:2],math.pi/2,z=kz); b=L.Walk(6,*at(of,20.4,0,-2.6)[:2],-math.pi/2,z=kz); c_=L.Walk(5,*at(of,17.2,0,-4.6)[:2],math.pi/2+.12,z=kz); return 112,(0,1,.27,.74),lambda t:(a.go(1.15*t),b.go(1.2*t),c_.go(1.1*t))
def bake2_():
    w=L.Walk(3,-1.0,-3.75,math.pi/2-.2,top='dress',legs='jean',shape='jacket',hair='short',reach=1); g=L.gift(0,0,0,.42,.36); wh=[o for o in VAN.children if o.name.startswith(('tyre','hub','rb','o'))]; x0=VAN.location.x
    def f(t):
        d=1.22*t; w.go(d); p=w.o.location; q=w.o.rotation_euler.z; g.location=(p.x+math.sin(q)*.44,p.y-math.cos(q)*.44,p.z+.9+.012*math.cos(d/L.STEP*TAU*2)); g.rotation_euler.z=q
        gone=d>7.2; [setattr(o,'hide_render',gone) for o in(w.o,g,*g.children)]
        u=max(0,t-5.0); VAN.location.x=x0+.9*u*u; VAN.rotation_euler.y=-.012*math.exp(-u*1.5)*math.sin(min(u,1)*math.pi) if u else 0
        now(lamp=.12+(.5 if 4.4<t else 0))
    return 200,(.0,1,.06,.72),f
def stop_():
    B2=BOARD[2]; r_=random.Random(5); T='CANCELLED'; A='ON TIME  '; ab='ABCDEFGHIKLMNOPRSTUVW'
    def f(t):
        k=(t-1.1)*24; B2.data.body=''.join(a if k<2+i*1.6 else c if k>9+i*1.9 else ab[(int(k)*7+i*5)%21] for i,(a,c) in enumerate(zip(A,T))).rstrip() or ' '
    return 60,(.5,.8,.46,.8),f
def cab_():
    x1=CAB.location.x; T=3.1; X=17.
    def f(t): u=min(1,t/T); CAB.location.x=x1-X*(1-u)**2.0; v=2*X*(1-u)/T; CAB.rotation_euler.y=.012*math.sin(max(0,t-T+.12)*16)*math.exp(-max(0,t-T+.12)*5) if t>T-.12 else .006*(1-u); now()
    return 92,(0,1,0,.8),f
def cake_():
    """five flames: each stands on its wick, its tip sways and stretches; the turn ends where it began. The light they throw on the cake is a picture of its own (lamp.exr), laid on more or less strongly by comp.py"""
    fl=[o for o in bpy.data.objects if o.data and o.active_material and o.active_material.name.startswith('flame') and o.parent and o.parent.name.startswith('cake')]; rr=random.Random(4); n=48
    for o in fl: o.data=o.data.copy()
    rest=[[v.co.copy() for v in o.data.vertices] for o in fl]; wave=[[[(k,a/k**.8,rr.uniform(0,TAU)) for k,a in((1,.5),(2,1),(3,.8),(5,.7))] for _ in range(3)] for o in fl]
    def f(t):
        for o,R,W in zip(fl,rest,wave):
            x,y,z=(sum(a*math.sin(TAU*k*t*fps/n+p) for k,a,p in w) for w in W)
            for v,c in zip(o.data.vertices,R): h=max(0,c.z-.079); s=(h/.0255)**2; v.co=(c.x*(1-.05*z)+x*.0021*s,c.y*(1-.05*z)+y*.0021*s,c.z+h*.11*z)
            o.data.update()
        for l in bpy.data.lights:
            if l.name.startswith('cnd'): l.energy=0
    return n,(0,1,.42,1),f
def two_(): return 72,(0,1,.09,.36),swim
N_,box_,mv=dict(bake=bake_,hotel=hotel_,table=table_,office=office_,bake2=bake2_,stop=stop_,cab=cab_,cake=cake_,two=two_)[shot]()
json_=__import__('json'); json_.dump(dict(n=N_,box=box_,fps=fps),open(out+'/clip.json','w')); S.render.use_persistent_data=True; t0=time.time()
for f_ in ([-1]+list(range(N_)) if not FR else [f for f in range(FR[0],FR[1]+1,FR[2] if len(FR)>2 else 1)]):
    p_=f'{out}/{f_:04d}.exr' if f_>=0 else f'{out}/base.exr'
    if os.path.exists(p_): continue
    mv(max(0,f_)/fps); S.render.filepath=p_
    if f_<0: S.render.use_border=False; S.cycles.samples=max(spp*2,48)
    else: S.render.use_border=True; S.render.use_crop_to_border=True; S.render.border_min_x,S.render.border_max_x,S.render.border_min_y,S.render.border_max_y=box_; S.cycles.samples=spp
    bpy.ops.render.render(write_still=True); print('CLIP',shot,f_,'%.1fs'%(time.time()-t0),flush=True)
if shot=='cake' and not os.path.exists(out+'/lamp.exr'):
    mv(0)
    for l in bpy.data.lights:
        if l.name.startswith('cnd'): l.energy=1
    S.render.use_border=False; S.cycles.samples=max(spp*2,48); S.render.filepath=out+'/lamp.exr'; bpy.ops.render.render(write_still=True)
