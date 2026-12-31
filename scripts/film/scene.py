"""A rickshaw in the monsoon, in black and white. python scene.py <out dir> <scale %> <samples> <frame,frame,...|a-b>
Three shots: A it comes out of the haze, B low beside its wheel, C behind it, down the long street."""
import bpy, bmesh, math, random, sys, time
from mathutils import Vector, Matrix
out, scale, spp, fr = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]
FPS=24; A=(0,66); B=(66,120); C=(120,192)
random.seed(5)
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene; col=S.collection
S.render.engine='CYCLES'; S.cycles.device='CPU'; S.cycles.samples=spp; S.cycles.use_adaptive_sampling=True; S.cycles.adaptive_threshold=0.03
S.cycles.use_denoising=True; S.cycles.denoiser='OPENIMAGEDENOISE'
S.cycles.max_bounces=5; S.cycles.glossy_bounces=3; S.cycles.diffuse_bounces=2; S.cycles.transmission_bounces=3; S.cycles.caustics_reflective=False; S.cycles.caustics_refractive=False; S.cycles.sample_clamp_indirect=4
S.render.resolution_x=1280; S.render.resolution_y=536; S.render.resolution_percentage=scale; S.render.fps=FPS
S.render.threads_mode='FIXED'; S.render.threads=4; S.render.use_persistent_data=False; S.render.use_motion_blur=True; S.render.motion_blur_shutter=.5; S.render.motion_blur_position='START'
S.view_settings.view_transform='Standard'; S.render.image_settings.file_format='PNG'; S.render.image_settings.color_depth='16'; S.render.image_settings.color_mode='BW'
W=bpy.data.worlds.new('w'); S.world=W; W.use_nodes=True; W.node_tree.nodes['Background'].inputs[0].default_value=(.012,.012,.012,1)

def fogged(m, shader):
    """the haze: the further off, the more of the light at the end of the street is all you see"""
    n=m.node_tree.nodes; l=m.node_tree.links
    cam=n.new('ShaderNodeCameraData'); lp=n.new('ShaderNodeLightPath'); geo=n.new('ShaderNodeNewGeometry')
    d=n.new('ShaderNodeMath'); d.operation='MULTIPLY'; l.new(cam.outputs['View Distance'],d.inputs[0]); d.inputs[1].default_value=-0.0135
    e=n.new('ShaderNodeMath'); e.operation='EXPONENT'; l.new(d.outputs[0],e.inputs[0])
    f=n.new('ShaderNodeMath'); f.operation='SUBTRACT'; f.inputs[0].default_value=1; l.new(e.outputs[0],f.inputs[1])
    g=n.new('ShaderNodeMath'); g.operation='MULTIPLY'; l.new(f.outputs[0],g.inputs[0]); l.new(lp.outputs['Is Camera Ray'],g.inputs[1])
    sep=n.new('ShaderNodeSeparateXYZ'); l.new(geo.outputs['Position'],sep.inputs[0])
    far=n.new('ShaderNodeMapRange'); l.new(sep.outputs['Y'],far.inputs[0]); far.inputs[1].default_value=-10; far.inputs[2].default_value=130; far.inputs[3].default_value=.02; far.inputs[4].default_value=.6
    up=n.new('ShaderNodeMapRange'); l.new(sep.outputs['Z'],up.inputs[0]); up.inputs[1].default_value=0; up.inputs[2].default_value=24; up.inputs[3].default_value=1; up.inputs[4].default_value=.28
    q=n.new('ShaderNodeMath'); q.operation='MULTIPLY'; l.new(far.outputs[0],q.inputs[0]); l.new(up.outputs[0],q.inputs[1])
    em=n.new('ShaderNodeEmission'); l.new(q.outputs[0],em.inputs['Strength'])
    mix=n.new('ShaderNodeMixShader'); l.new(g.outputs[0],mix.inputs[0]); l.new(shader,mix.inputs[1]); l.new(em.outputs[0],mix.inputs[2])
    l.new(mix.outputs[0],n['Material Output'].inputs[0])
def mat(name,c,rough=.5,metal=0,emit=0,coat=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; p=m.node_tree.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value=(c,c,c,1); p.inputs['Roughness'].default_value=rough; p.inputs['Metallic'].default_value=metal
    if coat: p.inputs['Coat Weight'].default_value=coat
    if emit: p.inputs['Emission Color'].default_value=(1,1,1,1); p.inputs['Emission Strength'].default_value=emit
    fogged(m,p.outputs[0]); return m
def window(name,e):
    m=bpy.data.materials.new(name); m.use_nodes=True; n=m.node_tree.nodes; l=m.node_tree.links; geo=n.new('ShaderNodeNewGeometry'); sep=n.new('ShaderNodeSeparateXYZ'); l.new(geo.outputs['Position'],sep.inputs[0])
    def M(op,a,b=None,c=None):
        q=n.new('ShaderNodeMath'); q.operation=op
        for i,v in enumerate((a,b,c)):
            if v is None: continue
            if isinstance(v,(int,float)): q.inputs[i].default_value=v
            else: l.new(v,q.inputs[i])
        return q.outputs[0]
    bar=M('MULTIPLY',M('GREATER_THAN',M('FRACT',M('MULTIPLY',sep.outputs['Y'],2.15)),.09),M('GREATER_THAN',M('FRACT',M('MULTIPLY',sep.outputs['Z'],1.27)),.06))
    t=n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=1.7; t.inputs['Detail'].default_value=1; l.new(geo.outputs['Position'],t.inputs['Vector'])
    mp=n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(1,9,.25); l.new(geo.outputs['Position'],mp.inputs[0]); t2=n.new('ShaderNodeTexNoise'); t2.inputs['Scale'].default_value=1; l.new(mp.outputs[0],t2.inputs['Vector'])
    k=M('MULTIPLY',M('POWER',M('MULTIPLY',M('MULTIPLY',t.outputs[0],t2.outputs[0]),3.3),2.2),e)
    em=n.new('ShaderNodeEmission'); l.new(M('MAXIMUM',M('MULTIPLY',bar,k),.012),em.inputs['Strength']); fogged(m,em.outputs[0]); return m
def obj(name,me,m,par=None):
    o=bpy.data.objects.new(name,me); col.objects.link(o)
    if m: me.materials.append(m)
    if par: o.parent=par
    return o
def boxes(name,l,m,par=None,bev=0):
    bm=bmesh.new()
    for (x,y,z,w,d,h) in l:
        bmesh.ops.create_cube(bm,size=1,matrix=Matrix.Translation((x,y,z+h/2))@Matrix.Diagonal((w,d,h,1)))
    me=bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); o=obj(name,me,m,par)
    if bev: b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=3; [setattr(p,'use_smooth',True) for p in me.polygons]
    return o
def cyl(name,r,h,loc,axis,m,par=None,n=40,r2=None):
    bm=bmesh.new(); bmesh.ops.create_cone(bm,cap_ends=True,segments=n,radius1=r,radius2=r2 if r2 is not None else r,depth=h)
    me=bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); [setattr(p,'use_smooth',len(p.vertices)==4) for p in me.polygons]
    o=obj(name,me,m,par); o.location=loc; o.rotation_euler={'x':(0,math.pi/2,0),'y':(math.pi/2,0,0),'z':(0,0,0)}[axis]; return o

# --- the street
wet=bpy.data.materials.new('wet'); wet.use_nodes=True; n=wet.node_tree.nodes; l=wet.node_tree.links; p=n['Principled BSDF']
tc=n.new('ShaderNodeNewGeometry')
def noise(sc,det=4,stretch=(1,1,1)):
    mp=n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=stretch; l.new(tc.outputs['Position'],mp.inputs[0])
    t=n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=sc; t.inputs['Detail'].default_value=det; l.new(mp.outputs[0],t.inputs['Vector']); return t.outputs[0]
pud=n.new('ShaderNodeMapRange'); l.new(noise(.42,3,(1,.45,1)),pud.inputs[0]); pud.inputs[1].default_value=.44; pud.inputs[2].default_value=.56; pud.inputs[3].default_value=.34; pud.inputs[4].default_value=.035
l.new(pud.outputs[0],p.inputs['Roughness']); p.inputs['Base Color'].default_value=(.022,.022,.022,1); p.inputs['Specular IOR Level'].default_value=.8
bp=n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.16; bp.inputs['Distance'].default_value=.03; l.new(noise(7,5),bp.inputs['Height'])
rip=n.new('ShaderNodeBump'); rip.inputs['Strength'].default_value=.05; rip.inputs['Distance'].default_value=.02; l.new(noise(16,2),rip.inputs['Height']); l.new(bp.outputs[0],rip.inputs['Normal']); l.new(rip.outputs[0],p.inputs['Normal'])
fogged(wet,p.outputs[0])
bm=bmesh.new(); bmesh.ops.create_grid(bm,x_segments=2,y_segments=2,size=1); me=bpy.data.meshes.new('road'); bm.to_mesh(me); bm.free(); road=obj('road',me,wet); road.scale=(60,220,1); road.location=(0,60,0)
wall=[mat(f'wall{i}',c,.72) for i,c in enumerate((.10,.16,.07,.22))]; dark=mat('dark',.03,.5); trim=mat('trim',.28,.6); lit=[window(f'lit{i}',e) for i,e in enumerate((1.15,.5,1.9))]; pane=mat('pane',.02,.08); steel=mat('steel',.25,.35,.7)
kerb=boxes('kerb',[(sx*5.2,60,0,1.8,260,.16) for sx in(-1,1)],mat('kerb',.06,.3))
W_={'wall':[[],[],[],[]],'trim':[],'pane':[],'lit':[[],[],[]],'dark':[],'steel':[]}
for sx in (-1,1):
    y=-34
    while y<150:
        d=random.uniform(5.5,9.5); h=random.uniform(8,17); front=6.1+random.uniform(0,.5); w=8; x=sx*(front+w/2); yc=y+d/2
        W_['wall'][random.randrange(4)].append((x,yc,0,w,d-.12,h)); W_['trim'].append((sx*(front-.12),yc,h-.4,.5,d,.35))
        fl=int(h//3.1); nb=max(2,int(d//2))
        for f in range(1,fl):
            z=f*3.1
            if random.random()<.72:
                W_['trim'].append((sx*(front-.55),yc,z-.02,1.15,d*.9,.12))
                for k in range(int(d*.9/.24)): W_['steel'].append((sx*(front-1.08),yc-d*.45+k*.24,z+.1,.03,.03,.86))
                W_['steel'].append((sx*(front-1.08),yc,z+.95,.05,d*.9,.05))
            for k in range(nb):
                yy=yc-d/2+(k+.5)*d/nb; on=random.random()
                (W_['lit'][random.choice((0,1,1))] if on<.27 else W_['pane']).append((sx*(front-.03),yy,z+.55,.12,.95,1.75))
                W_['trim'].append((sx*(front-.06),yy,z+2.34,.22,1.25,.09))
        # the shops
        for k in range(nb):
            yy=yc-d/2+(k+.5)*d/nb; o=random.random()
            (W_['lit'][random.choice((0,1))] if o<.34 else W_['dark']).append((sx*(front-.04),yy,.3,.16,d/nb-.5,2.05))
            if random.random()<.7: W_['dark'].append((sx*(front-.75),yy,2.55+random.uniform(0,.15),1.5,d/nb-.2,.06))
            if random.random()<.3: (W_['lit'][random.choice((1,2))]).append((sx*(front-.85),yy,2.75,.1,d/nb-.6,.5))
            if random.random()<.12: (W_['lit'][random.choice((1,0))]).append((sx*(front-1.1),yy,3.6,1.1,.1,1.5))
        y+=d
for k,v in W_.items():
    if k=='wall': [boxes(f'{k}{i}',q,wall[i]) for i,q in enumerate(v) if q]
    elif k=='lit': [boxes(f'{k}{i}',q,lit[i]) for i,q in enumerate(v) if q]
    else: boxes(k,v,{'trim':trim,'pane':pane,'dark':dark,'steel':steel}[k])
# poles and wires across the street
def wire(a,b,sag,r=.012,m=dark):
    c=bpy.data.curves.new('wire','CURVE'); c.dimensions='3D'; c.bevel_depth=r; s=c.splines.new('POLY'); s.points.add(16)
    for i,pt in enumerate(s.points): u=i/16; q=Vector(a).lerp(Vector(b),u); pt.co=(q.x,q.y,q.z-sag*4*u*(1-u),1)
    o=bpy.data.objects.new('wire',c); col.objects.link(o); c.materials.append(m)
bulbs=[]
for y in range(-20,140,16):
    for sx in(-1,1): cyl('pole',.08,7.4,(sx*4.7,y,3.7),'z',dark,n=10)
    for k in range(4): wire((-4.7,y,7.2-k*.22),(4.7,y+random.uniform(-3,3),7.1-k*.22),random.uniform(.3,.9))
    for sx in(-1,1):
        for k in range(3): wire((sx*4.7,y,7.2-k*.2),(sx*4.7,y+16,7.2-k*.2),random.uniform(.25,.6))
    if (y//16)%2==0:
        wire((-5.6,y+6,5.6),(5.6,y+7,5.9),.8,.01)
        for k in range(13): u=(k+.5)/13; bulbs.append((-5.6+11.2*u,y+6+u,5.6+.3*u-.8*4*u*(1-u)-.1))
bm=bmesh.new()
for b in bulbs: bmesh.ops.create_icosphere(bm,subdivisions=2,radius=.055,matrix=Matrix.Translation(b))
me=bpy.data.meshes.new('bulbs'); bm.to_mesh(me); bm.free(); obj('bulbs',me,mat('bulb',1,.5,0,14))
# the light at the end of it
def area(loc,rot,size,e,sy=None):
    L=bpy.data.lights.new('a','AREA'); L.energy=e; L.size=size; L.shape='RECTANGLE'; L.size_y=sy or size; o=bpy.data.objects.new('a',L); o.location=loc; o.rotation_euler=rot; col.objects.link(o); return o
area((0,128,11),(math.radians(-83),0,0),13,5200,16)
moon=area((-14,-20,30),(math.radians(28),math.radians(-24),0),14,900)
glow=mat('glow',1,1,0,.75); boxes('end',[(0,150,0,60,.2,40)],glow)

# --- the rickshaw: it looks down -Y
R=bpy.data.objects.new('rick',None); col.objects.link(R)
paint=mat('paint',.035,.22,0,0,1); pale=mat('pale',.55,.3,0,0,.8); hood=mat('hood',.5,.5); cloth=mat('cloth',.02,.7); rub=mat('rub',.012,.8); chrome=mat('chrome',.8,.12,1); glassm=mat('glass',.05,.03)
def shell(name,secs,m,sub=2,par=R,closed=True):
    """a skin over cross sections: [y, [(x,z)...]]"""
    bm=bmesh.new(); rows=[[bm.verts.new((x,y,z)) for x,z in pts] for y,pts in secs]; k=len(rows[0])
    for a,b in zip(rows,rows[1:]):
        for i in range(k if closed else k-1): bm.faces.new((a[i],a[(i+1)%k],b[(i+1)%k],b[i]))
    if closed: bm.faces.new(rows[0][::-1]); bm.faces.new(rows[-1])
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); me=bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); [setattr(p,'use_smooth',True) for p in me.polygons]
    o=obj(name,me,m,par); s=o.modifiers.new('s','SUBSURF'); s.levels=s.render_levels=sub
    if not closed: t=o.modifiers.new('t','SOLIDIFY'); t.thickness=.03
    return o
def tub(w,z0,z1,t=.86): a=w/2; return [(-a*t,z0),(0,z0),(a*t,z0),(a,(z0+z1)/2),(a*.97,z1),(0,z1),(-a*.97,z1),(-a,(z0+z1)/2)]
# the back, where people sit, and the nose
shell('body',[(1.22,tub(1.2,.42,.95)),(1.16,tub(1.3,.3,1.02)),(.5,tub(1.34,.28,.98)),(.2,tub(1.32,.27,.62)),(-.3,tub(1.2,.27,.46)),(-.62,tub(.98,.27,.46)),(-.7,tub(.92,.28,.45))],paint)
shell('nose',[(-.62,tub(1.0,.3,.98,.9)),(-.8,tub(.92,.32,1.02,.85)),(-1.02,tub(.66,.36,.98,.8)),(-1.17,tub(.4,.42,.86,.8)),(-1.21,tub(.3,.48,.78,.8))],paint)
boxes('band',[(0,.84,.66,1.37,.72,.07)],pale,R,.02)
# the hood: one piece of canvas over hoops, open at the sides in front
def arch(w,z0,z1): a=w/2; return [(-a,z0),(-a*1.01,(z0+z1)/2),(-a*.95,z1-.13),(-a*.55,z1),(0,z1+.035),(a*.55,z1),(a*.95,z1-.13),(a*1.01,(z0+z1)/2),(a,z0)]
shell('hood',[(1.26,arch(1.16,.98,1.58)),(1.18,arch(1.3,.96,1.72)),(.72,arch(1.34,.96,1.79)),(.42,arch(1.34,1.5,1.8)),(-.1,arch(1.32,1.6,1.8)),(-.56,arch(1.26,1.6,1.76)),(-.68,arch(1.2,1.6,1.7))],hood,2,R,False)
boxes('back',[(0,1.2,.98,1.1,.04,.66)],hood,R)
for sx in(-1,1):
    c=[(sx*.6,-.66,.96),(sx*.585,-.6,1.68)]; o=cyl('post',.022,(Vector(c[0])-Vector(c[1])).length,(Vector(c[0])+Vector(c[1]))/2,'z',chrome,R,12)
    cyl('post2',.02,.9,(sx*.63,.42,1.25),'z',chrome,R,12)
    boxes('seat',[(0,.86,.78,1.12,.5,.16)],mat('seat',.05,.4),R,.05) if sx>0 else None
ws=boxes('screen',[(0,-.68,1.0,1.14,.02,.62)],glassm,R); ws.rotation_euler=(math.radians(-5),0,0)
boxes('frame',[(0,-.69,.98,1.2,.05,.05),(0,-.635,1.6,1.2,.05,.05),(-.585,-.66,1,.04,.05,.62),(.585,-.66,1,.04,.05,.62)],pale,R,.012)
# the lamp
cyl('rim',.125,.12,(0,-1.2,.74),'y',chrome,R); lamp=cyl('lamp',.1,.02,(0,-1.27,.74),'y',mat('lampm',1,.3,0,60),R)
for sx in(-1,1): cyl('ind',.035,.05,(sx*.36,-1.04,.8),'y',chrome,R,16); cyl('mirror',.075,.02,(sx*.74,-.7,1.22),'y',chrome,R,20); boxes('arm',[(sx*.67,-.68,1.2,.16,.015,.015)],chrome,R)
L=bpy.data.lights.new('beam','SPOT'); L.energy=2600; L.spot_size=math.radians(62); L.spot_blend=.8; L.shadow_soft_size=.06; bo=bpy.data.objects.new('beam',L); col.objects.link(bo); bo.parent=R; bo.location=(0,-1.32,.74); bo.rotation_euler=(math.radians(-81),0,0)
wheels=[]
for x,y in((0,-.98),(-.56,.86),(.56,.86)):
    E=bpy.data.objects.new('axle',None); col.objects.link(E); E.parent=R; E.location=(x,y,.22); wheels.append(E)
    bm=bmesh.new(); 
    me=bpy.data.meshes.new('tyre'); seg,ring=40,12
    vs=[[bm.verts.new((math.cos(v)*.066, (.17+.055*math.sin(v))*math.cos(u),(.17+.055*math.sin(v))*math.sin(u))) for v in [2*math.pi*j/ring for j in range(ring)]] for u in [2*math.pi*i/seg for i in range(seg)]]
    for i in range(seg):
        for j in range(ring): bm.faces.new((vs[i][j],vs[(i+1)%seg][j],vs[(i+1)%seg][(j+1)%ring],vs[i][(j+1)%ring]))
    bm.to_mesh(me); bm.free(); [setattr(q,'use_smooth',True) for q in me.polygons]; obj('tyre',me,rub,E)
    cyl('hub',.12,.05,(0,0,0),'x',chrome,E,24); 
    for k in range(5): a=k*2*math.pi/5; cyl('nut',.016,.07,(0,.06*math.cos(a),.06*math.sin(a)),'x',dark,E,8)
tail=mat('tail',1,.3,0,7)
for sx in(-1,1): cyl('tl',.05,.03,(sx*.47,1.235,.74),'y',tail,R,20)
boxes('plate',[(0,1.225,.5,.42,.02,.13)],pale,R)
fender=shell('fender',[(-1.3,[(-.09,.4),(0,.44),(.09,.4)]),(-1.18,[(-.11,.47),(0,.52),(.11,.47)]),(-.98,[(-.12,.5),(0,.55),(.12,.5)]),(-.76,[(-.11,.45),(0,.5),(.11,.45)])],paint,2,R,False)
# who drives it, and who rides: shapes against the light
def person(x,y,z,k=1):
    bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=20,v_segments=14,radius=.115*k,matrix=Matrix.Translation((x,y,z+.62*k))@Matrix.Diagonal((.86,1,1.15,1))); bmesh.ops.create_uvsphere(bm,u_segments=20,v_segments=14,radius=.23*k,matrix=Matrix.Translation((x,y+.03,z+.24*k))@Matrix.Diagonal((1,.68,1.25,1)))
    me=bpy.data.meshes.new('p'); bm.to_mesh(me); bm.free(); [setattr(q,'use_smooth',True) for q in me.polygons]; obj('p',me,cloth,R)
person(0,-.1,.72); person(.24,.84,.86,.96)
for sx in(-1,1): 
    o=cyl('arm',.045,.5,(sx*.2,-.36,1.02),'y',cloth,R,12); o.rotation_euler=(math.radians(68),0,sx*.12)

def walker(x,y,k):
    bm=bmesh.new(); T=lambda a,b,c,d=(1,1,1):Matrix.Translation((x+a,y+b,.16+c*k))@Matrix.Diagonal((*d,1))
    bmesh.ops.create_uvsphere(bm,u_segments=14,v_segments=10,radius=.12*k,matrix=T(0,0,1.56)); bmesh.ops.create_uvsphere(bm,u_segments=14,v_segments=10,radius=.27*k,matrix=T(0,0,1.05,(.85,.6,1.5))); bmesh.ops.create_cone(bm,cap_ends=True,segments=14,radius1=.17*k,radius2=.2*k,depth=.75*k,matrix=T(0,0,.42))
    bmesh.ops.create_cone(bm,cap_ends=True,segments=9,radius1=.68*k,radius2=.02,depth=.3*k,matrix=T(.1,0,2.0)); bmesh.ops.create_cone(bm,cap_ends=True,segments=6,radius1=.012,radius2=.012,depth=.95*k,matrix=T(.1,0,1.55))
    me=bpy.data.meshes.new('w'); bm.to_mesh(me); bm.free(); [setattr(q,'use_smooth',True) for q in me.polygons]; obj('w',me,cloth)
for x,y,k in ((-4.9,9,1),(-5.2,10,.94),(5.1,17,1.03),(-5,31,1),(4.9,38,.97),(5.2,52,1),(-4.9,60,1.02),(5,-3,1)): walker(x,y,k)
# --- rain: every drop is a short streak; it falls through a box around the camera
rain=bpy.data.materials.new('rain'); rain.use_nodes=True; n=rain.node_tree.nodes; l=rain.node_tree.links
em=n.new('ShaderNodeEmission'); em.inputs[1].default_value=.9; tr=n.new('ShaderNodeBsdfTransparent'); mx=n.new('ShaderNodeMixShader'); mx.inputs[0].default_value=.34; l.new(tr.outputs[0],mx.inputs[1]); l.new(em.outputs[0],mx.inputs[2]); l.new(mx.outputs[0],n['Material Output'].inputs[0])
drops=[(random.random(),random.random(),random.random(),random.uniform(.8,1.2)) for _ in range(5200)]
rm=bpy.data.meshes.new('rain'); ro=obj('rain',rm,rain); ro.visible_shadow=False; ro.visible_diffuse=False; ro.visible_glossy=False
BOX=(16,34,11); V_=13.5
def set_rain(t,c,fwd):
    base=Vector((c.x,c.y,0))+Vector((fwd.x,fwd.y,0)).normalized()*13; vs=[]; fs=[]; side=Vector((fwd.y,-fwd.x,0)).normalized()
    for a,b,h,k in drops:
        z=(h*BOX[2]-t*V_*k)%BOX[2]; f=(b-.5)*BOX[1]; q=base+side*((a-.5)*BOX[0]*1.6)+Vector((fwd.x,fwd.y,0)).normalized()*f; q.z=z; far=(q-c).length
        if far<1.4: continue
        w=.0016+far*.00042; ln=.34*k; i=len(vs); tilt=side*.045
        vs+= [q-side*w,q+side*w,q+side*w+tilt+Vector((0,0,ln)),q-side*w+tilt+Vector((0,0,ln))]; fs.append((i,i+1,i+2,i+3))
    rm.clear_geometry(); rm.from_pydata(vs,[],fs); rm.update()
# rings and small crowns where the rain lands
crown=[(random.uniform(-5,5),random.uniform(0,1),random.random()) for _ in range(900)]
cm=bpy.data.meshes.new('crown'); co=obj('crown',cm,rain); co.visible_shadow=False
def set_crown(t,y0,y1):
    vs=[];fs=[]
    for x,b,ph in crown:
        u=(t*4.2+ph)%1; jump=int(t*4.2+ph); rx=x+((jump*37)%19-9)*.21; ry=y0+((b+jump*.618)%1)*(y1-y0); r=.015+u*.05; h=.05*math.sin(math.pi*u)
        for k in range(5):
            an=k*2*math.pi/5+ph*6; px=rx+math.cos(an)*r; py=ry+math.sin(an)*r; i=len(vs); vs+=[(px-.0035,py,h*.6),(px+.0035,py,h*.6),(px+.0035,py,h*.6+.014),(px-.0035,py,h*.6+.014)]; fs.append((i,i+1,i+2,i+3))
    cm.clear_geometry(); cm.from_pydata(vs,[],fs); cm.update()
# water thrown up by the wheels
spray=[(random.random(),random.gauss(0,1),random.random(),random.random()) for _ in range(9000)]
water=bpy.data.materials.new('water'); water.use_nodes=True; n=water.node_tree.nodes; l=water.node_tree.links; em=n.new('ShaderNodeEmission'); em.inputs[1].default_value=.7; tr=n.new('ShaderNodeBsdfTransparent'); mx=n.new('ShaderNodeMixShader'); mx.inputs[0].default_value=.55; l.new(tr.outputs[0],mx.inputs[1]); l.new(em.outputs[0],mx.inputs[2]); l.new(mx.outputs[0],n['Material Output'].inputs[0])
sm=bpy.data.meshes.new('spray'); so=obj('spray',sm,water); so.visible_shadow=False
def set_spray(t,pos,speed,amount):
    vs=[];fs=[]
    for a,g,b,c in spray:
        life=.42+.25*b; age=((a+t/life)%1)*life
        if c>amount: continue
        for wx,wy in ((0,-.98),) if b<.35 else ((-.56 if g<0 else .56,.86),):
            out_=(1 if g>0 else -1)*(.5+abs(g)*1.0); up=1.1+2.1*b*(1-min(1,abs(g)*.35)); y=pos.y+wy+speed*age*(.35+.5*c)+.1
            x=pos.x+wx+out_*age*1.35; z=.03+up*age-4.9*age*age
            if z<0: continue
            r=.0022+.0055*c*(1-age/life); vz=up-9.8*age; vx=out_*1.35; vy=speed*(.35+.5*c); q=Vector((x,y,z)); d=Vector((vx,vy*.35,vz))*.016; w=Vector((d.y,-d.x,0)); w=w.normalized()*r if w.length>1e-6 else Vector((r,0,0)); i=len(vs)
            vs+=[q-d-w,q-d+w,q+d+w,q+d-w]; fs.append((i,i+1,i+2,i+3)); i=len(vs); w=Vector((0,0,r)); vs+=[q-d-w,q-d+w,q+d+w,q+d-w]; fs.append((i,i+1,i+2,i+3))
    sm.clear_geometry(); sm.from_pydata(vs,[],fs); sm.update()

cd=bpy.data.cameras.new('c'); cam=bpy.data.objects.new('c',cd); col.objects.link(cam); S.camera=cam; cd.dof.use_dof=True; cd.sensor_width=36
def look(at,to,roll=0):
    cam.location=at; q=(Vector(to)-Vector(at)).to_track_quat('-Z','Y'); cam.rotation_euler=(q.to_matrix()@Matrix.Rotation(roll,3,'Z')).to_euler()
def smooth(u): u=max(0,min(1,u)); return u*u*(3-2*u)
def pose(f,rainy=True):
    t=f/FPS
    shake=lambda k,a:a*(math.sin(t*k*6.1+1)+.6*math.sin(t*k*11.3+2))
    if f<A[1]:
        u=f/A[1]; sp=8.2; y=25-sp*t; R.location=(.55*math.sin(t*1.7)-.2,y,.0+abs(math.sin(t*17))*.012); R.rotation_euler=(0,shake(1.4,.006),.06*math.cos(t*1.7)); at=Vector((-.75,-6.2-.5*u,.62)); to=Vector((.15,14,1.35)); cd.lens=62; look(at,to,shake(.5,.002)); cd.dof.focus_distance=max(2,(Vector(R.location)-at).length-1); cd.dof.aperture_fstop=2.2; rng=(-4,22); L.energy=1500; amt=.7
    elif f<B[1]:
        u=(f-B[0])/(B[1]-B[0]); sp=8.6; y=40-sp*(f-B[0])/FPS; R.location=(.3,y,abs(math.sin(t*19))*.014); R.rotation_euler=(0,shake(1.6,.008),.02); at=Vector((-3.5+.5*u,y-2.9+1.3*u,.34+.1*u)); to=Vector((.1,y-.2+.25*u,.86)); cd.lens=33; look(at,to,shake(.7,.004)); cd.dof.focus_distance=(Vector((-.1,y-.6,.6))-at).length; cd.dof.aperture_fstop=2.8; rng=(y-7,y+14); L.energy=2200; amt=1
    else:
        u=(f-C[0])/(C[1]-C[0]); sp=7.6; y=8+sp*(f-C[0])/FPS; R.location=(.25+.5*math.sin(u*2.4),y,abs(math.sin(t*16))*.01); R.rotation_euler=(0,shake(1.2,.005),math.pi-.09*math.cos(u*2.4)); at=Vector((-.5+.4*u,y-5.2-4.6*smooth(u),1.2+2.0*smooth(u))); to=Vector((.2,y+3+5*smooth(u),1.2+.35*smooth(u))); cd.lens=30; look(at,to); cd.dof.focus_distance=(Vector(R.location)-at).length; cd.dof.aperture_fstop=4; rng=(y-7,y+18); L.energy=2600; amt=.6
    for E in wheels: E.rotation_euler=((-1 if f>=C[0] else 1)*t*sp/.22,0,0)
    if not rainy: return
    fwd=cam.matrix_world.to_3x3()@Vector((0,0,-1)) if False else (cam.rotation_euler.to_matrix()@Vector((0,0,-1)))
    set_rain(t,cam.location,fwd); set_crown(t,*rng)
    if f<C[0]: so.rotation_euler=(0,0,0); so.location=(0,0,0); set_spray(t,R.location,sp,amt)
    else: # it drives the other way: the same water, turned round
        so.location=(2*R.location.x,2*R.location.y,0); so.rotation_euler=(0,0,math.pi); set_spray(t,R.location,sp,amt)
fs=[int(x) for x in fr.split(',')] if ',' in fr or '-' not in fr else list(range(*[int(x) for x in fr.split('-')]))
import os
for f in fs:
    fn=f'{out}/{f:04d}.png'
    if os.path.exists(fn): continue
    t0=time.time()
    for o in (cam,R,*wheels): o.animation_data_clear()
    last=f+1 if f+1 not in (A[1],B[1],C[1]) else f
    for g in ((f,f+1) if last>f else (f,)):
        pose(g,False)
        for o in (cam,R,*wheels): o.keyframe_insert('location',frame=g); o.keyframe_insert('rotation_euler',frame=g)
    pose(f); S.frame_set(f); S.render.filepath=fn; bpy.ops.render.render(write_still=True); print(f'FRAME {f} {time.time()-t0:.1f}s',flush=True)
