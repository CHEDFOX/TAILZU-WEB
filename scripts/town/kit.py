"""What the town is made of: light, haze, materials, and one simple way to build thousands of small parts. Everything is in metres."""
import bpy, bmesh, math, random, itertools
import numpy as np
from mathutils import Vector, Matrix
from PIL import Image, ImageDraw, ImageFont
import os
HERE=os.path.dirname(os.path.abspath(__file__))
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene; COL=S.collection
TAU=math.pi*2

# ---------- numbers every material shares: change one here and the whole town follows
G=bpy.data.node_groups.new('now','ShaderNodeTree')
VAL={}
def shared(name,v):
    G.interface.new_socket(name=name,in_out='OUTPUT',socket_type='NodeSocketFloat'); n=G.nodes.new('ShaderNodeValue'); n.outputs[0].default_value=v; VAL[name]=n
_go=G.nodes.new('NodeGroupOutput')
for k,v in dict(hor=1.,zen=1.,glow=0.,tight=6.,sx=0.,sy=1.,sz=.1,haze0=0.,haze=.0,amb=1.,lit=0.,lamp=0.,wet=.0,desk=0.,fade0=-1e4,fade1=-2e4,page=1.).items(): shared(k,v)
for k,n in VAL.items(): G.links.new(n.outputs[0],_go.inputs[k])
def now(**k):
    for a,b in k.items(): VAL[a].outputs[0].default_value=b

class N:
    """a short hand for wiring nodes"""
    def __init__(s,tree): s.t=tree; s.n=tree.nodes; s.l=tree.links; s._g=None
    def new(s,k,**p):
        q=s.n.new('ShaderNode'+k); [setattr(q,a,b) for a,b in p.items()]; return q
    def put(s,sock,v):
        if isinstance(v,(int,float)): sock.default_value=v
        elif isinstance(v,tuple): sock.default_value=v
        else: s.l.new(v,sock)
    def m(s,op,*a,clamp=False):
        q=s.new('Math'); q.operation=op; q.use_clamp=clamp
        for i,v in enumerate(a): s.put(q.inputs[i],v)
        return q.outputs[0]
    def g(s,name):
        if not s._g: s._g=s.new('Group',node_tree=G)
        return s._g.outputs[name]
    def pos(s): return s.new('NewGeometry').outputs['Position']
    def xyz(s,v): q=s.new('SeparateXYZ'); s.l.new(v,q.inputs[0]); return q.outputs
    def vec(s,x,y,z): q=s.new('CombineXYZ'); [s.put(q.inputs[i],v) for i,v in enumerate((x,y,z))]; return q.outputs[0]
    def noise(s,v,scale,det=3,st=(1,1,1),rough=.5):
        mp=s.new('Mapping'); mp.inputs['Scale'].default_value=st; s.l.new(v,mp.inputs[0]); q=s.new('TexNoise'); q.inputs['Scale'].default_value=scale; q.inputs['Detail'].default_value=det; q.inputs['Roughness'].default_value=rough; s.l.new(mp.outputs[0],q.inputs['Vector']); return q.outputs[0]
    def range(s,v,a,b,c,d,smooth=False):
        q=s.new('MapRange'); q.interpolation_type='SMOOTHSTEP' if smooth else 'LINEAR'; s.put(q.inputs[0],v)
        for i,x in enumerate((a,b,c,d)): s.put(q.inputs[1+i],x)
        return q.outputs[0]
    def bump(s,h,dist,strength=1,normal=None):
        q=s.new('Bump'); q.inputs['Strength'].default_value=strength; s.put(q.inputs['Distance'],dist); s.l.new(h,q.inputs['Height'])
        if normal: s.l.new(normal,q.inputs['Normal'])
        return q.outputs[0]
    def dot(s,a,b): q=s.new('VectorMath',operation='DOT_PRODUCT'); s.l.new(a,q.inputs[0]); s.l.new(b,q.inputs[1]); return q.outputs['Value']
    def sky(s,d):
        """how bright the sky is in that direction"""
        z=s.xyz(d)[2]; base=s.range(z,0,.6,s.g('hor'),s.g('zen'),True)
        c=s.m('MAXIMUM',s.dot(d,s.vec(s.g('sx'),s.g('sy'),s.g('sz'))),0.0); return s.m('ADD',base,s.m('MULTIPLY',s.g('glow'),s.m('POWER',c,s.g('tight'))))
def hazed(m,shader):
    """far away everything turns into sky, and what comes too near melts into the page, so the words have somewhere to stand"""
    k=N(m.node_tree); cam=k.new('CameraData').outputs['View Distance']; ray=k.new('LightPath').outputs['Is Camera Ray']; inc=k.new('NewGeometry').outputs['Incoming']
    f=k.m('SUBTRACT',1.0,k.m('EXPONENT',k.m('MULTIPLY',k.m('MULTIPLY',k.m('MAXIMUM',k.m('SUBTRACT',cam,k.g('haze0')),0.0),k.g('haze')),-1.0)))
    neg=k.new('VectorMath',operation='SCALE'); neg.inputs['Scale'].default_value=-1; k.l.new(inc,neg.inputs[0]); x,y,z=k.xyz(neg.outputs[0]); flat=k.vec(x,y,k.m('MAXIMUM',z,0.0))
    e=k.new('Emission'); k.l.new(k.sky(flat),e.inputs['Strength']); mx=k.new('MixShader'); k.l.new(k.m('MULTIPLY',f,ray),mx.inputs[0]); k.l.new(shader,mx.inputs[1]); k.l.new(e.outputs[0],mx.inputs[2])
    n=k.range(k.xyz(k.pos())[1],k.g('fade0'),k.g('fade1'),0.0,1.0,True); e2=k.new('Emission'); k.l.new(k.g('page'),e2.inputs['Strength']); m2=k.new('MixShader'); k.l.new(k.m('MULTIPLY',n,ray),m2.inputs[0]); k.l.new(mx.outputs[0],m2.inputs[1]); k.l.new(e2.outputs[0],m2.inputs[2]); k.l.new(m2.outputs[0],k.n['Material Output'].inputs[0])
W=bpy.data.worlds.new('w'); S.world=W; W.use_nodes=True; _k=N(W.node_tree); _d=_k.new('TexCoord').outputs['Generated']; _r=_k.new('LightPath').outputs['Is Camera Ray']
W.node_tree.nodes['Background'].inputs['Color'].default_value=(1,1,1,1); _v=_k.sky(_d); _k.l.new(_k.m('MULTIPLY',_v,_k.m('ADD',_r,_k.m('MULTIPLY',_k.m('SUBTRACT',1.0,_r),_k.g('amb')))),W.node_tree.nodes['Background'].inputs['Strength'])

MAT={}
def M(name,c=.5,rough=.6,kind='',metal=0,coat=0,var=.12,emit=None,spec=.5,sheen=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; k=N(m.node_tree); p=k.n['Principled BSDF']; MAT[name]=m
    P=k.pos(); x,y,z=k.xyz(P); al=k.m('ADD',x,k.m('MULTIPLY',y,1.0)) # along a wall, whichever way it faces
    col=c; r=rough; nor=None
    big=k.noise(P,.35,4); fine=k.noise(P,9,4); streak=k.noise(P,1.0,4,(1.6,1.6,.16))
    grime=k.m('ADD',k.m('MULTIPLY',k.m('SUBTRACT',big,.5),var*2.2),k.m('ADD',k.m('MULTIPLY',k.m('SUBTRACT',streak,.5),var*2.4),k.m('MULTIPLY',k.m('SUBTRACT',fine,.5),var)))
    if kind=='plaster': col=k.m('MULTIPLY',c,k.m('ADD',1.0,grime)); nor=k.bump(k.noise(P,22,5),.006,.6)
    elif kind=='concrete': col=k.m('MULTIPLY',c,k.m('ADD',1.0,grime)); nor=k.bump(k.noise(P,30,5),.004,.5)
    elif kind=='brick':
        b=k.new('TexBrick'); b.inputs['Scale'].default_value=1; b.inputs['Brick Width'].default_value=.24; b.inputs['Row Height'].default_value=.078; b.inputs['Mortar Size'].default_value=.007; b.inputs['Bias'].default_value=0
        b.inputs['Color1'].default_value=(.72,)*3+(1,); b.inputs['Color2'].default_value=(1.22,)*3+(1,); b.inputs['Mortar'].default_value=(1.7,)*3+(1,); k.l.new(k.vec(al,z,0.0),b.inputs['Vector']); col=k.m('MULTIPLY',k.m('MULTIPLY',b.outputs[0],c),k.m('ADD',1.0,grime)); nor=k.bump(k.m('SUBTRACT',1.0,b.outputs[1]),.012,.7)
    elif kind=='tile': # rows of clay tiles: across by the wall, down by height
        row=k.m('DIVIDE',z,.21); f=k.m('FRACT',row); wob=k.m('MULTIPLY',k.m('FLOOR',row),.37); s_=k.m('ABSOLUTE',k.m('SINE',k.m('MULTIPLY',k.m('ADD',al,wob),TAU/.52))); wn=k.new('TexWhiteNoise',noise_dimensions='2D'); k.l.new(k.vec(k.m('FLOOR',k.m('DIVIDE',k.m('ADD',al,wob),.26)),k.m('FLOOR',row),0.0),wn.inputs['Vector'])
        h=k.m('ADD',k.m('MULTIPLY',s_,.6),k.m('MULTIPLY',f,-.7)); nor=k.bump(h,.07,1); col=k.m('MULTIPLY',k.m('MULTIPLY',c,k.m('ADD',.72,k.m('MULTIPLY',wn.outputs[0],.56))),k.m('MULTIPLY',k.m('ADD',1.0,grime),k.m('SUBTRACT',1.12,k.m('MULTIPLY',f,.5))))
    elif kind=='slate':
        row=k.m('DIVIDE',z,.24); wob=k.m('MULTIPLY',k.m('MODULO',k.m('FLOOR',row),2.0),.5); wn=k.new('TexWhiteNoise',noise_dimensions='2D'); u=k.m('ADD',k.m('DIVIDE',al,.36),wob); k.l.new(k.vec(k.m('FLOOR',u),k.m('FLOOR',row),0.0),wn.inputs['Vector'])
        e=k.m('MULTIPLY',k.m('GREATER_THAN',k.m('FRACT',u),.05),k.m('ADD',.3,k.m('MULTIPLY',k.m('FRACT',row),-.6))); nor=k.bump(e,.03,1); col=k.m('MULTIPLY',k.m('MULTIPLY',c,k.m('ADD',.65,k.m('MULTIPLY',wn.outputs[0],.7))),k.m('ADD',1.0,grime)); r=k.m('ADD',rough,k.m('MULTIPLY',wn.outputs[0],.15))
    elif kind=='asphalt':
        w=k.m('MULTIPLY',k.g('wet'),k.range(k.noise(P,.22,4,(.4,1,1)),.42,.6,0.0,1.0,True)); grain=k.noise(P,55,3); track=k.noise(P,.5,2,(.04,1.2,1)); col=k.m('MULTIPLY',k.m('MULTIPLY',c,k.m('ADD',k.m('ADD',.62,k.m('MULTIPLY',track,.55)),k.m('MULTIPLY',k.m('ADD',grime,k.m('MULTIPLY',k.m('SUBTRACT',grain,.5),1.1)),.8))),k.m('SUBTRACT',1.0,k.m('MULTIPLY',w,.55)))
        r=k.m('SUBTRACT',rough,k.m('MULTIPLY',w,rough-.06)); nor=k.bump(grain,.008,.8)
    elif kind=='paving':
        b=k.new('TexBrick'); b.inputs['Scale'].default_value=1; b.inputs['Brick Width'].default_value=.6; b.inputs['Row Height'].default_value=.4; b.inputs['Mortar Size'].default_value=.008; b.inputs['Color1'].default_value=(.8,)*3+(1,); b.inputs['Color2'].default_value=(1.18,)*3+(1,); b.inputs['Mortar'].default_value=(.45,)*3+(1,); k.l.new(P,b.inputs['Vector'])
        w=k.m('MULTIPLY',k.g('wet'),k.range(k.noise(P,.3,4),.45,.62,0.0,1.0,True)); col=k.m('MULTIPLY',k.m('MULTIPLY',k.m('MULTIPLY',b.outputs[0],c),k.m('ADD',1.0,grime)),k.m('SUBTRACT',1.0,k.m('MULTIPLY',w,.4))); r=k.m('SUBTRACT',rough,k.m('MULTIPLY',w,rough-.09)); nor=k.bump(k.m('SUBTRACT',1.0,b.outputs[1]),.01,.8)
    elif kind=='wood':
        g_=k.noise(P,3,5,(1,14,14)); col=k.m('MULTIPLY',c,k.m('ADD',.55,k.m('MULTIPLY',g_,.9))); nor=k.bump(g_,.004,.7)
    elif kind=='grass':
        g_=k.noise(P,12,6); b_=k.noise(P,.12,3); col=k.m('MULTIPLY',c,k.m('ADD',.3,k.m('ADD',k.m('MULTIPLY',g_,.9),k.m('MULTIPLY',b_,.5)))); nor=k.bump(g_,.08,1)
    elif kind=='corr': nor=k.bump(k.m('SINE',k.m('MULTIPLY',z,TAU/.085)),.012,.8)
    elif kind=='louvre': nor=k.bump(k.m('FRACT',k.m('MULTIPLY',z,14.0)),.02,1); col=k.m('MULTIPLY',c,k.m('ADD',1.0,grime))
    elif kind=='leaf':
        o=k.new('ObjectInfo').outputs['Random']; wn=k.noise(P,1.4,2); col=k.m('MULTIPLY',c,k.m('ADD',.45,k.m('ADD',k.m('MULTIPLY',o,.4),k.m('MULTIPLY',wn,.8))))
    elif var: col=k.m('MULTIPLY',c,k.m('ADD',1.0,k.m('MULTIPLY',grime,.6)))
    if not isinstance(col,(int,float)): q=k.new('CombineColor'); [k.l.new(col,q.inputs[i]) for i in range(3)]; k.l.new(q.outputs[0],p.inputs['Base Color'])
    else: p.inputs['Base Color'].default_value=(col,col,col,1)
    k.put(p.inputs['Roughness'],r); p.inputs['Metallic'].default_value=metal; p.inputs['Coat Weight'].default_value=coat; p.inputs['Coat Roughness'].default_value=.04; p.inputs['Specular IOR Level'].default_value=spec; p.inputs['Sheen Weight'].default_value=sheen
    if nor: k.l.new(nor,p.inputs['Normal'])
    out=p.outputs[0]
    if kind=='leaf': tr=k.new('BsdfTranslucent'); q=k.new('CombineColor'); [k.l.new(k.m('MULTIPLY',col,1.5),q.inputs[i]) for i in range(3)]; k.l.new(q.outputs[0],tr.inputs[0]); mx=k.new('MixShader'); mx.inputs[0].default_value=.35; k.l.new(out,mx.inputs[1]); k.l.new(tr.outputs[0],mx.inputs[2]); out=mx.outputs[0]
    if emit is not None:
        p.inputs['Emission Color'].default_value=(1,1,1,1); k.put(p.inputs['Emission Strength'],k.m('MULTIPLY',k.g(emit[0]),emit[1]))
    hazed(m,out); return m
def pane(name,c,at,e):
    """window glass: the sky in it by day; behind it somebody's lamp, once the town is `at` far into the evening"""
    m=bpy.data.materials.new(name); m.use_nodes=True; k=N(m.node_tree); p=k.n['Principled BSDF']; MAT[name]=m; P=k.pos(); x,y,z=k.xyz(P)
    fold=k.m('ADD',.75,k.m('MULTIPLY',k.m('SINE',k.m('MULTIPLY',k.m('ADD',x,y),38.0)),.25)); q=k.new('CombineColor'); [k.l.new(k.m('MULTIPLY',c,fold if c>.1 else 1.0),q.inputs[i]) for i in range(3)]; k.l.new(q.outputs[0],p.inputs['Base Color'])
    p.inputs['Roughness'].default_value=.5 if c>.1 else .04; p.inputs['Coat Weight'].default_value=1 if c>.1 else 0; p.inputs['Coat Roughness'].default_value=.02; p.inputs['Specular IOR Level'].default_value=.7; k.l.new(k.bump(k.noise(P,.9,1),.01,.35),p.inputs['Coat Normal' if c>.1 else 'Normal'])
    p.inputs['Emission Color'].default_value=(1,1,1,1); n1=k.noise(P,1.1,2); on=k.range(k.g('lit'),at,at+.02,0.0,1.0); k.put(p.inputs['Emission Strength'],k.m('MULTIPLY',k.m('MULTIPLY',on,e),k.m('MULTIPLY',k.m('ADD',.25,k.m('MULTIPLY',n1,1.5)),fold)))
    hazed(m,p.outputs[0]); return m

# ---------- parts: boxes in the plane of a wall. f=(x,y,z,ux,uy): where the wall starts, and which way it runs; u along it, v up, n out of it
BX={}; PL={}
def F(x,y,z=0,a=0): return (x,y,z,math.cos(a),math.sin(a))
def B(f,m,u0,u1,v0,v1,n0,n1): BX.setdefault(m,[]).append((*f,u0,u1,v0,v1,n0,n1))
def at(f,u,v,n): return (f[0]+u*f[3]+n*f[4],f[1]+u*f[4]-n*f[3],f[2]+v)
def turn(f,u,n,a=math.pi/2): p=at(f,u,0,n); c=math.atan2(f[4],f[3])+a; return (p[0],p[1],f[2],math.cos(c),math.sin(c))
def poly(m,vs,fs):
    q=PL.setdefault(m,[[],[]]); b=len(q[0]); q[0]+=vs; q[1]+=[tuple(i+b for i in x) for x in fs]
def hexa(f,m,p): poly(m,[at(f,*q) for q in p],[(0,1,2,3),(7,6,5,4),(0,4,5,1),(1,5,6,2),(2,6,7,3),(3,7,4,0)])
_C=list(itertools.product((0,1),repeat=3)); _F=np.array([(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)])
def put(me,m=None,loc=(0,0,0),rot=(0,0,0),k=1,name='o',par=None):
    o=bpy.data.objects.new(name,me); COL.objects.link(o); o.location=loc; o.rotation_euler=rot; o.scale=(k,k,k) if isinstance(k,(int,float)) else k
    if m and not me.materials: me.materials.append(MAT[m] if isinstance(m,str) else m)
    if par: o.parent=par
    return o
def flush():
    n=0
    for m,l in BX.items():
        a=np.array(l,np.float64); c=len(a); co=np.empty((c,8,3))
        for i,(p,q,r) in enumerate(_C):
            U,V_,Nn=a[:,5+p],a[:,7+q],a[:,9+r]; co[:,i,0]=a[:,0]+U*a[:,3]+Nn*a[:,4]; co[:,i,1]=a[:,1]+U*a[:,4]-Nn*a[:,3]; co[:,i,2]=a[:,2]+V_
        fc=(_F[None]+np.arange(c)[:,None,None]*8).reshape(-1); me=bpy.data.meshes.new(m); me.vertices.add(c*8); me.vertices.foreach_set('co',co.reshape(-1)); me.loops.add(c*24); me.loops.foreach_set('vertex_index',fc.astype(np.int32)); me.polygons.add(c*6); me.polygons.foreach_set('loop_start',np.arange(0,c*24,4,dtype=np.int32)); me.polygons.foreach_set('use_smooth',[False]*(c*6)); me.update(calc_edges=True); put(me,m,name=m); n+=c*6
    for m,(v,f) in PL.items(): me=bpy.data.meshes.new(m+'_p'); me.from_pydata(v,[],f); me.polygons.foreach_set('use_smooth',[False]*len(f)); me.update(); put(me,m,name=m+'_p'); n+=len(f)
    BX.clear(); PL.clear(); return n
def mesh(bm,smooth=True,name='m'):
    me=bpy.data.meshes.new(name); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free()
    if smooth: me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    return me
def baked(o,name):
    """the object with its modifiers applied, as plain geometry"""
    dg=bpy.context.evaluated_depsgraph_get(); me=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); me.name=name; bpy.data.objects.remove(o); return me
def lathe(prof,n=48,fold=0,amp=0,cap=True,name='l'):
    """a shape turned on a wheel: [(radius, height)...]; fold, amp: cloth that falls in folds, more towards the end of the list"""
    bm=bmesh.new(); R=[[bm.verts.new((r*(1+amp*(i/(len(prof)-1))**1.5*math.sin(fold*t+.6*math.sin(3*t)))*math.cos(t),r*(1+amp*(i/(len(prof)-1))**1.5*math.sin(fold*t+.6*math.sin(3*t)))*math.sin(t),z)) for t in [TAU*j/n for j in range(n)]] for i,(r,z) in enumerate(prof)]
    for a,b in zip(R,R[1:]): [bm.faces.new((a[j],a[(j+1)%n],b[(j+1)%n],b[j])) for j in range(n)]
    if cap: bm.faces.new(R[0]); bm.faces.new(R[-1])
    return mesh(bm,name=name)
def tube(pts,r,name='t',n=8,closed=False):
    c=bpy.data.curves.new(name,'CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=max(1,n//4); s=c.splines.new('POLY'); s.points.add(len(pts)-1); s.use_cyclic_u=closed
    for q,p in zip(s.points,pts): q.co=(*p,1)
    return c
def loft(secs,sub=2,name='s',crease=None):
    """a skin over cross sections: [x, [(y,z)...]]"""
    bm=bmesh.new(); rows=[[bm.verts.new((x,y,z)) for y,z in pts] for x,pts in secs]; k=len(rows[0])
    for a,b in zip(rows,rows[1:]): [bm.faces.new((a[i],a[(i+1)%k],b[(i+1)%k],b[i])) for i in range(k)]
    bm.faces.new(rows[0][::-1]); bm.faces.new(rows[-1]); o=put(mesh(bm),None); s=o.modifiers.new('s','SUBSURF'); s.levels=s.render_levels=sub; return baked(o,name)
def rbox(w,d,h,bev,name='rb',seg=3):
    """a box with soft edges, standing on the ground"""
    bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1,matrix=Matrix.Translation((0,0,h/2))@Matrix.Diagonal((w,d,h,1))); bmesh.ops.bevel(bm,geom=bm.edges[:],offset=bev,segments=seg,profile=.5,affect='EDGES'); return mesh(bm,name=name)
def wire(a,b,sag,r=.012,m='black',k=16):
    A,B_=Vector(a),Vector(b); pts=[]
    for i in range(k+1): u=i/k; q=A.lerp(B_,u); q.z-=sag*4*u*(1-u); pts.append(tuple(q))
    put(tube(pts,r),m); return pts
FONT=bpy.data.fonts.load(f'{HERE}/geist.ttf')
def words(t,size,loc,rot,m,ext=.01,par=None,al='CENTER'):
    c=bpy.data.curves.new('w','FONT'); c.body=t; c.font=FONT; c.size=size; c.align_x=al; c.align_y='CENTER'; c.extrude=ext; o=bpy.data.objects.new('w',c); COL.objects.link(o); o.location=loc; o.rotation_euler=rot; c.materials.append(MAT[m])
    if par: o.parent=par
    return o
