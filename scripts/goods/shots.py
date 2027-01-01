"""photographs for the Studio page: lamps | powder | jug | cut"""
import bpy,sys,math,random
from mathutils import Vector
what,out,spp=sys.argv[1],sys.argv[2],int(sys.argv[3]); random.seed(4)
bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene; C=S.collection; T=math.tau
def mat(n,c,rough=.6,metal=0,bump=0,scale=40,var=.0,coat=0,emit=0,sss=0,trans=0):
    m=bpy.data.materials.new(n); m.use_nodes=True; t=m.node_tree; b=t.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal; b.inputs['Coat Weight'].default_value=coat; b.inputs['Transmission Weight'].default_value=trans
    if sss: b.inputs['Subsurface Weight'].default_value=sss; b.inputs['Subsurface Radius'].default_value=(.02,.01,.006); b.inputs['Subsurface Scale'].default_value=1
    if emit: b.inputs['Emission Color'].default_value=(*c,1); b.inputs['Emission Strength'].default_value=emit
    if bump or var:
        o=t.nodes.new('ShaderNodeTexCoord'); x=t.nodes.new('ShaderNodeTexNoise'); x.inputs['Scale'].default_value=scale; x.inputs['Detail'].default_value=6; t.links.new(o.outputs['Object'],x.inputs['Vector'])
        if bump: q=t.nodes.new('ShaderNodeBump'); q.inputs['Strength'].default_value=bump; q.inputs['Distance'].default_value=.01; t.links.new(x.outputs['Fac'],q.inputs['Height']); t.links.new(q.outputs[0],b.inputs['Normal'])
        if var: k=t.nodes.new('ShaderNodeMixRGB'); k.inputs[1].default_value=(*[v*(1-var) for v in c],1); k.inputs[2].default_value=(*[min(1,v*(1+var)) for v in c],1); t.links.new(x.outputs['Fac'],k.inputs[0]); t.links.new(k.outputs[0],b.inputs['Base Color'])
    return m
def add(me,m,loc=(0,0,0),rot=(0,0,0),k=1,sub=0):
    o=bpy.data.objects.new('o',me); o.location=loc; o.rotation_euler=rot; o.scale=(k,k,k) if not isinstance(k,tuple) else k; C.objects.link(o)
    if m: me.materials.clear(); me.materials.append(m)
    if sub: s=o.modifiers.new('s','SUBSURF'); s.levels=s.render_levels=sub
    return o
def lathe(p,n=96,pinch=0,wob=0,raw=0):
    """a profile (r,z) turned round; pinch pulls a lip out at the front, wob is the hand that made it"""
    v,f=[],[]
    if len(p)>3 and not raw:
        q=[p[0]]
        for k in range(len(p)-1):
            a,b,c,d=p[max(0,k-1)],p[k],p[k+1],p[min(len(p)-1,k+2)]
            sharp=math.dist(b,c)<.05
            for u in ((1,) if sharp else (.2,.4,.6,.8,1)): q.append(tuple(max(.001 if i==0 else -9,b[i]+.5*u*((c[i]-a[i])*.8+u*(2*a[i]-5*b[i]+4*c[i]-d[i]+.2*(c[i]-a[i])+u*(3*(b[i]-c[i])+d[i]-a[i])))) if u<1 else c[i] for i in(0,1)))
        p=q
    for j,(r,z) in enumerate(p):
        for i in range(n):
            a=T*i/n; q=r*(1+wob*math.sin(a*3+z*19)+wob*.6*math.sin(a*5+1)); e=pinch*max(0,math.cos(a))**14*(z/max(1e-6,p[-1][1])) if pinch else 0; v.append(((q+e)*math.cos(a),q*math.sin(a),z))
    for j in range(len(p)-1):
        for i in range(n): a,b=j*n+i,j*n+(i+1)%n; f.append((a,b,b+n,a+n))
    me=bpy.data.meshes.new('l'); me.from_pydata(v,[],f); me.polygons.foreach_set('use_smooth',[True]*len(f)); me.update(); return me
def box(x,y,z,bev=.01):
    import bmesh; b=bmesh.new(); bmesh.ops.create_cube(b,size=1); bmesh.ops.scale(b,vec=(x,y,z),verts=b.verts); bmesh.ops.bevel(b,geom=b.edges[:],offset=bev,segments=3,affect='EDGES'); me=bpy.data.meshes.new('b'); b.to_mesh(me); me.polygons.foreach_set('use_smooth',[True]*len(me.polygons)); return me
def tube(pts,r):
    c=bpy.data.curves.new('c','CURVE'); c.dimensions='3D'; c.bevel_depth=1; c.bevel_resolution=8; s=c.splines.new('NURBS'); s.points.add(len(pts)-1); s.order_u=4; s.use_endpoint_u=True; c.resolution_u=20
    for q,(p,w) in zip(s.points,pts): q.co=(*p,1); q.radius=w*r
    return c
def area(loc,to,size,e,c=(1,1,1),sy=None):
    l=bpy.data.lights.new('a','AREA'); l.energy=e; l.size=size; l.color=c
    if sy: l.shape='RECTANGLE'; l.size_y=sy
    o=bpy.data.objects.new('a',l); o.location=loc; o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); C.objects.link(o); return o
def cam(loc,to,mm,focus,f):
    c=bpy.data.cameras.new('c'); c.lens=mm; c.dof.use_dof=True; c.dof.focus_distance=(Vector(focus)-Vector(loc)).length; c.dof.aperture_fstop=f; o=bpy.data.objects.new('c',c); o.location=loc; o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); C.objects.link(o); S.camera=o
W=bpy.data.worlds.new('w'); S.world=W; W.use_nodes=True; bg=W.node_tree.nodes['Background']
def sky(c,e): bg.inputs[0].default_value=(*c,1); bg.inputs[1].default_value=e
if what in('lamps','powder'):
    S.render.resolution_x,S.render.resolution_y=800,1000
    clay=mat('clay',(.42,.145,.06),.82,bump=.35,scale=55,var=.28); floor=mat('floor',(.012,.011,.011),.34,bump=.06,scale=9,var=.3); add(box(300,300,.1,.001),floor,(0,0,-.05))
    bowl=[(.001,0),(.2,.0),(.3,.03),(.42,.12),(.5,.235),(.515,.262),(.5,.274),(.47,.25),(.38,.15),(.2,.075),(.001,.06)]
    spots=[(0,0,1,.1),(-1.18,.95,.92,-.5),(1.12,1.0,.95,.7),(-.1,2.1,.9,.2),(-2.2,2.3,.9,.9),(1.95,2.45,.92,-.3),(-1.0,3.5,.9,.4),(.95,3.7,.9,0),(2.9,4.2,.9,.1),(-2.9,4.5,.9,.2),(0,5.2,.9,.5)]
    hue=[(.85,.02,.11),(.95,.42,.0),(.0,.34,.75),(.75,.0,.42),(.05,.5,.14),(.95,.62,.0),(.3,.04,.6),(.9,.05,.12),(.0,.45,.6),(.95,.3,.0),(.7,.0,.4)]
    oil=mat('oil',(.5,.23,.03),.06,coat=1,trans=.35); wick=mat('wick',(.05,.04,.035),.9)
    for i,(x,y,k,a) in enumerate(spots):
        add(lathe(bowl,pinch=.13 if 1 else 0,wob=.012),clay,(x,y,0),(0,0,a-1.57),k)
        if what=='lamps':
            add(lathe([(.001,.17),(.405,.17)]),oil,(x,y,0),(0,0,0),k); tip=(x+math.cos(a-1.57)*.5*k,y+math.sin(a-1.57)*.5*k,.285*k)
            add(tube([((x,y,.17*k),.9),((x+(tip[0]-x)*.6,y+(tip[1]-y)*.6,.19*k),1),((tip[0],tip[1],.25*k),1),((tip[0],tip[1],.34*k),.7)],.022),wick)
            h=.46*k*random.uniform(.86,1.1); ln=random.uniform(-.05,.05); pr=[(.001,0),(.05,.03),(.082,.1),(.08,.18),(.055,.29),(.024,.4),(.001,.5)]
            me=lathe([(r,z*h/.5) for r,z in pr],32); [setattr(v.co,'x',v.co.x+ln*(v.co.z/h)**2) for v in me.vertices]
            m=bpy.data.materials.new('fl'); m.use_nodes=True; t=m.node_tree; t.nodes.clear(); o=t.nodes.new('ShaderNodeOutputMaterial'); e=t.nodes.new('ShaderNodeEmission'); co=t.nodes.new('ShaderNodeTexCoord'); s=t.nodes.new('ShaderNodeSeparateXYZ'); r=t.nodes.new('ShaderNodeValToRGB'); mr=t.nodes.new('ShaderNodeMath'); mr.operation='DIVIDE'; mr.inputs[1].default_value=h
            t.links.new(co.outputs['Object'],s.inputs[0]); t.links.new(s.outputs[2],mr.inputs[0]); t.links.new(mr.outputs[0],r.inputs[0]); el=r.color_ramp.elements; el[0].color=(.35,.16,.1,1); el[1].color=(1,.3,.03,1); q=el.new(.28); q.color=(1,.62,.24,1); q=el.new(.62); q.color=(1,.5,.12,1); t.links.new(r.outputs[0],e.inputs[0]); e.inputs[1].default_value=15; t.links.new(e.outputs[0],o.inputs[0])
            add(me,m,(tip[0],tip[1],.3*k)); l=bpy.data.lights.new('p','POINT'); l.energy=9*k; l.color=(1,.56,.22); l.shadow_soft_size=.07; o=bpy.data.objects.new('p',l); o.location=(tip[0],tip[1],.62*k); C.objects.link(o)
        else:
            c=hue[i]; pw=mat('pw%d'%i,c,1,bump=1,scale=30,var=.35); p=[(.455,.2),(.44,.27),(.37,.36),(.27,.46),(.15,.55),(.06,.6),(.001,.615)]; me=lathe(p,96,wob=.03); [setattr(v,'co',v.co+Vector([random.gauss(0,.0045) for _ in range(3)])) for v in me.vertices]; add(me,pw,(x,y,0),(0,0,i),k)
            import bmesh; gb=bmesh.new(); bmesh.ops.create_icosphere(gb,subdivisions=1,radius=1); gm=bpy.data.meshes.new('g'); gb.to_mesh(gm); gm.materials.append(pw)
            for _ in range(240 if y<3 else 90):
                an=random.uniform(0,T); rr=.5*k+abs(random.gauss(0,.2)); o=bpy.data.objects.new('g',gm); o.location=(x+math.cos(an)*rr,y+math.sin(an)*rr,.004); s=random.choice([.004,.006,.009,.014]); o.scale=(s,s,s*.7); C.objects.link(o)
    if what=='lamps': sky((.05,.06,.11),.35); area((-3,-2,5),(0,1,0),4,22,(.6,.7,1))
    else: sky((.5,.55,.7),.05); area((-3.2,1.5,4.6),(0,1.2,0),2.2,360,(1,.95,.88)); area((4,-1,3),(0,1.5,0),3,60,(.75,.85,1))
    bg.inputs[1].default_value*=1; cam((0,-5.6,2.9),(0,1.12,.42),62,(0,-.35,.3),1.1)
else:
    S.render.resolution_x,S.render.resolution_y=1040,700
    jar=mat('jar',(.66,.3,.16),.5,bump=.22,scale=26,var=.2,coat=.18); glaze=mat('glaze',(.86,.83,.76),.2,bump=.05,scale=12,var=.06,coat=.7)
    p=[(.001,0),(.36,.0),(.4,.02),(.5,.2),(.56,.42),(.545,.64),(.45,.86),(.33,1.03),(.275,1.16),(.285,1.3),(.335,1.4),(.345,1.415),(.325,1.42),(.262,1.3),(.25,1.16),(.3,1.02),(.4,.86)]
    J=[]
    me=lathe(p,128,pinch=.11,wob=.006); me.materials.append(jar); me.materials.append(glaze); o=add(me,None,(0,0,0),(0,0,-.5)); J.append(o)
    for f in me.polygons:
        a=math.atan2(f.center.y,f.center.x); edge=.64; f.material_index=1 if f.center.z>edge else 0
    a=-.5+math.pi; u=(math.cos(a),math.sin(a)); pts=[((u[0]*.27,u[1]*.27,1.24),1.15),((u[0]*.52,u[1]*.52,1.36),1),((u[0]*.83,u[1]*.83,1.22),.95),((u[0]*.84,u[1]*.84,.9),.95),((u[0]*.66,u[1]*.66,.66),1),((u[0]*.5,u[1]*.5,.6),1.3)]
    J.append(add(tube(pts,.055),glaze))
    wood=mat('wood',(.3,.17,.085),.5,bump=.25,scale=6,var=.45); wood.node_tree.nodes['Noise Texture'].inputs['Scale'].default_value=3
    mp=wood.node_tree.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(1,14,14); nt=wood.node_tree; tx=nt.nodes['Texture Coordinate']; no=nt.nodes['Noise Texture']; nt.links.new(tx.outputs['Object'],mp.inputs[0]); nt.links.new(mp.outputs[0],no.inputs['Vector'])
    R=[]
    for i in range(7): R.append(add(box(14,.78,.12,.012),wood,(random.uniform(-2,2),-2.1+i*.8,-.06)))
    wall=mat('wall',(.55,.53,.49),.95,bump=.3,scale=5,var=.12); R.append(add(box(20,.2,9,.01),wall,(0,4.4,3)))
    def put(p,m,x,y,k=1,**q): R.append(add(lathe(p,64,**q),m,(x,y,0),(0,0,random.random()*6),k))
    bot=[(.001,0),(.2,0),(.22,.03),(.22,.7),(.19,.82),(.08,.95),(.07,1.2),(.085,1.22),(.085,1.27),(.001,1.27)]; gl=mat('gl',(.05,.16,.07),.05,trans=.85); am=mat('am',(.3,.1,.02),.06,trans=.8); put(bot,gl,-1.55,1.5,1.35); put(bot,am,-2.05,2.2,1.2); put(bot,gl,2.6,2.7,1.5)
    cup=[(.001,0),(.2,0),(.25,.05),(.28,.3),(.29,.46),(.275,.46),(.262,.3),(.2,.07),(.001,.06)]
    for x,y,c in((1.35,.95,(.05,.14,.3)),(1.75,1.5,(.72,.14,.06)),(-1.0,2.3,(.8,.72,.5)),(.9,2.5,(.08,.2,.14))): put(cup,mat('c%s'%x,c,.25,coat=.6),x,y)
    bowl=[(.001,0),(.25,0),(.3,.04),(.55,.3),(.62,.45),(.6,.455),(.52,.32),(.27,.07),(.001,.06)]; put(bowl,mat('bw',(.75,.74,.7),.25,coat=.5),-1.5,.55,.95); lem=mat('lem',(.86,.56,.03),.45,bump=.3,scale=40)
    for x,y,z in((-1.62,.5,.3),(-1.35,.62,.32),(-1.5,.36,.34),(-1.48,.6,.52)): R.append(add(lathe([(.001,0),(.06,.01),(.14,.07),(.165,.16),(.14,.25),(.06,.31),(.001,.34)],32),lem,(x,y,z-.02),(random.random()*2,1.4,random.random()*3)))
    for i,(c,t,y,a) in enumerate(((( .55,.05,.04),.16,1.35,.1),((.07,.1,.2),.13,1.35,-.08),((.7,.62,.45),.19,1.33,.2))): R.append(add(box(1.1,.8,t,.015),mat('bk%d'%i,c,.7),(2.6,y,.08+sum((.16,.13,.19)[:i])),(0,0,a)))
    cl=mat('cl',(.62,.09,.07),.95,bump=.4,scale=90); g=[]; n=46
    for j in range(n):
        for i in range(n): x,y=(i/(n-1)-.5)*1.5,(j/(n-1)-.5)*1.1; g.append((x,y,.018+.045*abs(math.sin(x*5+y*3))*abs(math.sin(y*6-x))+.02*math.sin(x*11+y*7)**2))
    me=bpy.data.meshes.new('cl'); me.from_pydata(g,[],[(j*n+i,j*n+i+1,j*n+n+i+1,j*n+n+i) for j in range(n-1) for i in range(n-1)]); me.polygons.foreach_set('use_smooth',[True]*len(me.polygons)); o=add(me,cl,(1.25,-.25,0),(0,0,.35),sub=1); R.append(o)
    sky((.7,.8,1),.22); area((-4.6,-.6,3.6),(0,.3,.5),2.6,420,(1,.94,.86),2.2); area((3.4,-3,3),(0,0,.6),3,55,(.8,.88,1))
    cam((0,-6.3,1.75),(.0,0,.72),62,(0,-.3,.8),1.3)
    if what=='cut':
        S.render.film_transparent=True
        for o in R: o.visible_camera=False
S.render.engine='CYCLES'; c=S.cycles; c.samples=spp; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.max_bounces=8; c.caustics_reflective=c.caustics_refractive=False; S.render.threads_mode='FIXED'; S.render.threads=3
S.view_settings.view_transform='AgX'; S.view_settings.look='AgX - Medium High Contrast' if what!='cut' and what!='jug' else 'AgX - Base Contrast'; S.view_settings.exposure=.25 if what in('jug','cut') else .1
S.render.image_settings.file_format='PNG'; S.render.image_settings.color_mode='RGBA' if what=='cut' else 'RGB'; S.render.filepath=out; bpy.ops.render.render(write_still=True)
