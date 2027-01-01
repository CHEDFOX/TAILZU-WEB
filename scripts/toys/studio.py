"""The studio every product picture is taken in: white light, and things in black, white and grey.
The pictures have no ground, only the shadow on it, so a page can put its own behind them. scenes.py says what stands in each one."""
import json, math, os, random, re
import bpy, bmesh
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
FONTS = os.environ.get('TOY_FONTS', '')
ART = os.environ.get('TOY_ART', '')
T = math.tau
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene
C = S.collection


# ---- what things are made of
def mat(name, c, rough=.5, coat=0., metal=0., bump=0., scale=60, emit=0., trans=0., sheen=0.):
    m = bpy.data.materials.get(name)
    if m: return m
    m = bpy.data.materials.new(name); m.use_nodes = True
    t = m.node_tree; b = t.nodes['Principled BSDF']; i = b.inputs
    c = (c, c, c) if not isinstance(c, tuple) else c
    i['Base Color'].default_value = (*c, 1); i['Roughness'].default_value = rough; i['Metallic'].default_value = metal
    i['Coat Weight'].default_value = coat; i['Coat Roughness'].default_value = .08; i['Transmission Weight'].default_value = trans; i['Sheen Weight'].default_value = sheen
    if emit: i['Emission Color'].default_value = (*c, 1); i['Emission Strength'].default_value = emit
    if bump:
        o = t.nodes.new('ShaderNodeTexCoord'); x = t.nodes.new('ShaderNodeTexNoise'); x.inputs['Scale'].default_value = scale; x.inputs['Detail'].default_value = 5
        q = t.nodes.new('ShaderNodeBump'); q.inputs['Strength'].default_value = bump; q.inputs['Distance'].default_value = .01
        t.links.new(o.outputs['Object'], x.inputs['Vector']); t.links.new(x.outputs['Fac'], q.inputs['Height']); t.links.new(q.outputs[0], i['Normal'])
    return m


white = lambda: mat('white', .82, .42, .25)
chalk = lambda: mat('chalk', .8, .85, bump=.12, scale=30)
paper = lambda: mat('paper', .86, .9)
light = lambda: mat('light', .5, .5, .15)
grey = lambda: mat('grey', .17, .5, .15)
dark = lambda: mat('dark', .035, .45, .25)
black = lambda: mat('black', .006, .3, .8)
rubber = lambda: mat('rubber', .012, .75)
steel = lambda: mat('steel', .62, .22, metal=1)
glass = lambda: mat('glass', .96, .02, trans=1)
glow = lambda: mat('glow', 1., emit=3.2)


def _put(me, m, loc, rot, k=1, smooth=True):
    o = bpy.data.objects.new('o', me); o.location = loc; o.rotation_euler = [math.radians(a) for a in rot]
    o.scale = (k, k, k) if not isinstance(k, tuple) else k
    C.objects.link(o)
    if m: me.materials.clear(); me.materials.append(m)
    if smooth and hasattr(me, 'polygons'): me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    return o


# ---- shapes
def box(x, y, z, m, at=(0, 0, 0), rot=(0, 0, 0), bev=.04, seg=4):
    b = bmesh.new(); bmesh.ops.create_cube(b, size=1); bmesh.ops.scale(b, vec=(x, y, z), verts=b.verts)
    if bev: bmesh.ops.bevel(b, geom=b.edges[:], offset=min(bev, x / 2.1, y / 2.1, z / 2.1), segments=seg, profile=.5, affect='EDGES')
    me = bpy.data.meshes.new('b'); b.to_mesh(me)
    o = _put(me, m, at, rot)
    w = o.modifiers.new('w', 'WEIGHTED_NORMAL'); w.keep_sharp = True
    return o


def turned(p, m, at=(0, 0, 0), rot=(0, 0, 0), k=1, n=96, soft=0):
    """a profile (radius, height) turned round; soft: how many points to put between two, so it bends instead of folding"""
    if soft:
        q = [p[0], *p, p[-1]]; c = lambda a, b, c_, d, t: .5 * (2 * b + (c_ - a) * t + (2 * a - 5 * b + 4 * c_ - d) * t * t + (3 * b - a - 3 * c_ + d) * t ** 3)
        p = [tuple(max(.0001, c(*(q[i + j][x] for j in range(4)), t / soft)) if x == 0 else c(*(q[i + j][x] for j in range(4)), t / soft) for x in (0, 1)) for i in range(len(q) - 3) for t in range(soft)] + [p[-1]]
    v, f = [], []
    for r, z in p:
        for i in range(n): a = T * i / n; v.append((r * math.cos(a), r * math.sin(a), z))
    for j in range(len(p) - 1):
        for i in range(n): a, b = j * n + i, j * n + (i + 1) % n; f.append((a, b, b + n, a + n))
    me = bpy.data.meshes.new('l'); me.from_pydata(v, [], f); me.update()
    o = _put(me, m, at, rot, k); e = o.modifiers.new('e', 'EDGE_SPLIT'); e.split_angle = math.radians(89 if soft else 38); return o


def can(r, h, m, at=(0, 0, 0), rot=(0, 0, 0), bev=.04, r2=None):
    """a cylinder with soft edges, standing on `at`"""
    q = r if r2 is None else r2; b = min(bev, h / 2.1, r * .9, q * .9)
    arc = lambda R, z, s: [(R - b + b * math.cos(a), z + s * b * math.sin(a)) for a in [T / 4 * i / 5 for i in range(6)]]
    low = [(x, h_) for x, h_ in reversed(arc(r, b, -1))]; top = arc(q, h - b, 1)
    return turned([(.0001, 0), *low, *top, (.0001, h)], m, at, rot)


def ball(r, m, at=(0, 0, 0), k=1, rot=(0, 0, 0)):
    b = bmesh.new(); bmesh.ops.create_uvsphere(b, u_segments=64, v_segments=32, radius=r); me = bpy.data.meshes.new('s'); b.to_mesh(me); return _put(me, m, at, rot, k)


def ring(r, t, m, at=(0, 0, 0), rot=(0, 0, 0), k=1, part=1):
    n = 128; return tube([(r * math.cos(T * part * i / n), r * math.sin(T * part * i / n), 0) for i in range(n if part == 1 else n + 1)], t, m, at, rot, k, loop=part == 1, straight=True)


def tube(pts, r, m, at=(0, 0, 0), rot=(0, 0, 0), k=1, loop=False, straight=False):
    c = bpy.data.curves.new('c', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = r; c.bevel_resolution = 10; c.use_fill_caps = True; c.resolution_u = 16
    if straight or len(pts) < 3:
        s = c.splines.new('POLY'); s.points.add(len(pts) - 1)
        for q, p in zip(s.points, pts): q.co = (*p, 1)
    else:
        s = c.splines.new('BEZIER'); s.bezier_points.add(len(pts) - 1)
        for q, p in zip(s.bezier_points, pts): q.co = p; q.handle_left_type = q.handle_right_type = 'AUTO'
    s.use_cyclic_u = loop; s.use_smooth = True
    return _put(c, m, at, rot, k, smooth=False)


def _round(w, h, r, n=10):
    r = min(r, w / 2 - 1e-4, h / 2 - 1e-4); p = []
    for cx, cy, a0 in ((w / 2 - r, h / 2 - r, 0), (-w / 2 + r, h / 2 - r, 1), (-w / 2 + r, -h / 2 + r, 2), (w / 2 - r, -h / 2 + r, 3)):
        for i in range(n + 1): a = T / 4 * (a0 + i / n); p.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    return p


def flat(outline, d, m, at=(0, 0, 0), rot=(0, 0, 0), bev=.02, holes=(), k=1):
    """a shape cut from a sheet `d` thick; it lies on the floor, face up, until it is turned"""
    c = bpy.data.curves.new('f', 'CURVE'); c.dimensions = '2D'; c.fill_mode = 'BOTH'; c.extrude = max(0, d / 2 - bev); c.bevel_depth = bev; c.bevel_resolution = 4; c.offset = -bev
    for pts in (outline, *holes):
        s = c.splines.new('POLY'); s.points.add(len(pts) - 1)
        for q, p in zip(s.points, pts): q.co = (p[0], p[1], 0, 1)
        s.use_cyclic_u = True
    return _put(c, m, at, rot, k, smooth=False)


def slab(w, h, d, m, at=(0, 0, 0), rot=(0, 0, 0), r=.1, bev=.02, hole=None, k=1):
    """a sheet with round corners; hole: (w, h, r, x, y)"""
    hs = [[(x + hole[3], y + hole[4]) for x, y in _round(*hole[:3])]] if hole else []
    return flat(_round(w, h, r), d, m, at, rot, bev, hs, k)


def words(s, size, m, at=(0, 0, 0), rot=(90, 0, 0), font='Geist', d=.05, bev=.008, align='CENTER', k=1):
    c = bpy.data.curves.new('t', 'FONT'); c.body = s; c.size = size; c.extrude = d / 2; c.bevel_depth = bev; c.bevel_resolution = 3; c.align_x = align; c.align_y = 'CENTER'
    c.font = bpy.data.fonts.load(os.path.join(FONTS, font + '.ttf'), check_existing=True)
    return _put(c, m, at, rot, k, smooth=False)


def sheet(w, h, art, at=(0, 0, 0), rot=(0, 0, 0), curl=0., r=.0, lit=False, rough=.6, bend=None):
    """a printed sheet: art is a picture in TOY_ART, or a shade of grey. curl lifts the lower right corner."""
    n = 40; v = []; uv = []; f = []
    for j in range(n + 1):
        for i in range(n + 1):
            u, q = i / n, j / n; x, y, z = (u - .5) * w, (q - .5) * h, 0
            if curl: e = max(0, (u + 1 - q) - 1.25) / .75; z = curl * e * e; x -= curl * .5 * e * e; y += curl * .5 * e * e
            if bend: z += bend * math.sin(u * math.pi)
            v.append((x, y, z)); uv.append((u, q))
    for j in range(n):
        for i in range(n): a = j * (n + 1) + i; f.append((a, a + 1, a + n + 2, a + n + 1))
    me = bpy.data.meshes.new('p'); me.from_pydata(v, [], f); l = me.uv_layers.new()
    for p in me.polygons:
        for li in p.loop_indices: l.data[li].uv = uv[me.loops[li].vertex_index]
    name = f'art-{art}-{lit}'; m = bpy.data.materials.get(name)
    if not m:
        m = bpy.data.materials.new(name); m.use_nodes = True; t = m.node_tree; b = t.nodes['Principled BSDF']; b.inputs['Roughness'].default_value = rough
        if isinstance(art, str):
            x = t.nodes.new('ShaderNodeTexImage'); x.image = bpy.data.images.load(os.path.join(ART, art + '.png')); t.links.new(x.outputs[0], b.inputs['Base Color'])
            if x.image.depth == 32: t.links.new(x.outputs[1], b.inputs['Alpha'])
            if lit: t.links.new(x.outputs[0], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = .9; b.inputs['Base Color'].default_value = (0, 0, 0, 1)
        else: b.inputs['Base Color'].default_value = (art, art, art, 1)
    return _put(me, m, at, rot)


def group(*things, at=(0, 0, 0), rot=(0, 0, 0), k=1):
    e = bpy.data.objects.new('g', None); C.objects.link(e)
    flat_ = []
    for t in things: flat_ += t if isinstance(t, (list, tuple)) else [t]
    for o in flat_:
        if o.parent is None: o.parent = e
    e.location = at; e.rotation_euler = [math.radians(a) for a in rot]; e.scale = (k, k, k); return e


# ---- the light, the camera, the picture
def _area(loc, to, size, e, sy=None):
    l = bpy.data.lights.new('a', 'AREA'); l.energy = e; l.size = size
    if sy: l.shape = 'RECTANGLE'; l.size_y = sy
    o = bpy.data.objects.new('a', l); o.location = loc; o.rotation_euler = (Vector(to) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); C.objects.link(o); return o


def _fit(high, side, W, H, mm, room):
    """stand back until everything is in the picture, and in the middle of it"""
    bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); P = []
    for q in C.objects:
        if q.type not in ('MESH', 'CURVE', 'FONT') or q.get('far'): continue  # far: what may run out of the picture
        e = q.evaluated_get(dg); m = e.to_mesh(); v = m.vertices; P += [e.matrix_world @ v[i].co for i in range(0, len(v), max(1, len(v) // 400))]; e.to_mesh_clear()
    a, e = math.radians(side), math.radians(high); back = Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e)))
    right = Vector((math.cos(a), math.sin(a), 0)); up = right.cross(-back); L = Vector((0, 0, 1.4)); d = 17
    for _ in range(12):
        c = L + back * d; f = mm / 36
        x = [f * (p - c).dot(right) / (p - c).dot(-back) for p in P]; y = [f * (p - c).dot(up) / (p - c).dot(-back) for p in P]
        L += right * (max(x) + min(x)) / 2 * d / f + up * (max(y) + min(y)) / 2 * d / f; d *= max((max(x) - min(x)), (max(y) - min(y)) * W / H) / room
    return L, L + back * d


def shoot(out, W=1200, H=1000, spp=64, high=15, side=0, mm=100, room=.86, move=None):
    w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; b = w.node_tree.nodes['Background']; b.inputs[0].default_value = (1, 1, 1, 1); b.inputs[1].default_value = .42
    # what is glossy sees a dark room with soft boxes in it, so black stays black
    lp = w.node_tree.nodes.new('ShaderNodeLightPath'); mx = w.node_tree.nodes.new('ShaderNodeMix'); mx.inputs[2].default_value = .42; mx.inputs[3].default_value = .07
    m2 = w.node_tree.nodes.new('ShaderNodeMix'); m2.inputs[3].default_value = .9; k = w.node_tree.links
    k.new(lp.outputs['Is Glossy Ray'], mx.inputs[0]); k.new(lp.outputs['Is Transmission Ray'], m2.inputs[0]); k.new(mx.outputs[0], m2.inputs[2]); k.new(m2.outputs[0], b.inputs[1])
    L, p = _fit(high, side, W, H, mm, room)
    _area((-5.5, -4.5, 8.5), (0, 0, 1), 4.5, 780); _area((7, -2, 5), (0, 0, 1.4), 2.2, 210, 6); _area((1.5, 7, 6), (0, 0, 1.2), 5, 260, 2)
    fl = box(200, 200, .1, mat('floor', .8, 1), (0, 0, -.05), bev=0); fl.is_shadow_catcher = True
    c = bpy.data.cameras.new('c'); c.lens = mm; o = bpy.data.objects.new('c', c); o.location = p; o.rotation_euler = (L - p).to_track_quat('-Z', 'Y').to_euler(); C.objects.link(o); S.camera = o
    S.render.resolution_x, S.render.resolution_y = W, H; S.render.film_transparent = True
    S.render.engine = 'CYCLES'; y = S.cycles; y.samples = spp; y.use_adaptive_sampling = True; y.adaptive_threshold = .03; y.use_denoising = True; y.denoiser = 'OPENIMAGEDENOISE'; y.max_bounces = 7; y.transparent_max_bounces = 8; y.caustics_reflective = y.caustics_refractive = False
    S.render.threads_mode = 'FIXED'; S.render.threads = int(os.environ.get('TOY_THREADS', '2'))
    S.view_settings.view_transform = 'Standard'; S.view_settings.look = 'None'; S.view_settings.exposure = float(os.environ.get('TOY_EXP', '0'))
    S.render.image_settings.file_format = 'PNG'; S.render.image_settings.color_mode = 'RGBA'; S.render.filepath = out
    if os.environ.get('TOY_MOVE') != 'only': bpy.ops.render.render(write_still=True)
    if move and os.environ.get('TOY_MOVE'): _frames(out, W, H, *move)


def _frames(out, W, H, how, n, go, things, turn=0):
    """the movement, frame by frame: <out>~0.png and on, each only the part of the picture where something changes"""
    from bpy_extras.object_utils import world_to_camera_view as seen
    def parts(o): return [o] + [p for c in o.children for p in parts(c)]
    def seen_at(u):
        go(u); bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); q = []
        for o in [p for t in things for p in parts(t) if p.type in ('MESH', 'CURVE', 'FONT')]: m = o.evaluated_get(dg); me = m.to_mesh(); k = max(1, len(me.vertices) // 300); q += [seen(S, S.camera, o.matrix_world @ v.co) for v in me.vertices[:][::k]]; m.to_mesh_clear()
        return q
    if how == 'swing' and n > 2: a, b = seen_at(0), seen_at(1); n = max(5, min(15, 1 + math.ceil(max(math.hypot((p.x - c.x) * 960, (p.y - c.y) * 800) for p, c in zip(a, b)) / 9))) if len(a) == len(b) else n  # no step is longer than 9 pixels
    at = [i / (n - 1) if how == 'swing' else i / n for i in range(n)]; q = [p for u in at for p in seen_at(u)]
    S.cycles.samples = max(8, S.cycles.samples // 3)  # a frame is seen for a blink
    r = S.render; r.use_persistent_data = True; r.use_border = True; r.use_crop_to_border = False; m = 26 / W  # and a little round it, for its shadow
    r.border_min_x, r.border_max_x = max(0, min(p.x for p in q) - m), min(1, max(p.x for p in q) + m); r.border_min_y, r.border_max_y = max(0, min(p.y for p in q) - m * W / H), min(1, max(p.y for p in q) + m * W / H)
    for i, u in enumerate(at): go(u); r.filepath = out.replace('.png', f'~{i}.png'); bpy.ops.render.render(write_still=True)
    json.dump([r.border_min_x, 1 - r.border_max_y, r.border_max_x, 1 - r.border_min_y, how, turn], open(out.replace('.png', '.json'), 'w'))
