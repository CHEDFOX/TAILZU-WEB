"""The studio every product picture is taken in: white light, black, white and grey toys, and X0 itself, whose visor is the only colour.
The pictures have no ground, only the shadow on it, so a page can put its own behind them. scenes.py says what stands in each one."""
import json, math, os, random, re
import bpy, bmesh
from mathutils import Euler, Vector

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


# ---- X0, from the same numbers the site draws it with (js/x0/shape.js)
_src = open(os.path.join(HERE, '..', '..', 'js', 'x0', 'shape.js')).read()
R = json.loads(re.sub(r',\s*\]', ']', re.search(r'R: (\[[^\]]*\])', _src).group(1)))
TINT = dict(re.findall(r'^  (\w+): "(#\w{6})"', _src, re.M))
_ant = {}
for side in ('aL', 'aR'):
    _ant[side] = json.loads(re.sub(r',\s*\]', ']', re.search(side + r': (\[.*?\n  \])', _src, re.S).group(1)))
DEPTH = .7


def _r(a):
    u = ((a + math.pi) % T) / T * len(R); i = int(u); f = u - i; return R[i % len(R)] * (1 - f) + R[(i + 1) % len(R)] * f


def _front(x, y):
    r = math.hypot(x, y) / _r(math.atan2(y, x)); return DEPTH * math.sqrt(max(0, 1 - r * r))


def _visor(lift, grow, open_=1):
    hw, top, side, bottom, rt, rx, ry = 520.5, 904 - 1109 - grow, 1108 - 1109, 1300 - 1109 + grow, 34 + grow + 26, 180 + grow, 192
    l, r = -hw - grow, hw + grow; P = []
    def arc(x, y, a, c, p, q):
        for i in range(25): k = p + (q - p) * i / 24; P.append((x + a * math.cos(k), y + c * math.sin(k)))
    arc(l + rt, top + rt, rt, rt, math.pi, 1.5 * math.pi); arc(r - rt, top + rt, rt, rt, 1.5 * math.pi, T); arc(r - rx, side, rx, bottom - side, 0, .5 * math.pi); arc(l + rx, side, rx, bottom - side, .5 * math.pi, math.pi)
    Q, P = P, []
    for i, p in enumerate(Q):
        q = Q[(i + 1) % len(Q)]; m = max(1, math.ceil(math.dist(p, q) / 14))
        for k in range(m): P.append((p[0] + (q[0] - p[0]) * k / m, p[1] + (q[1] - p[1]) * k / m))
    my = (top + bottom) / 2; P = [(x, my + (y - my) * open_) for x, y in P]; K, n = 22, len(P); v = [(0, -my / 1000, _front(0, -my / 1000) + lift)]; h = [0.5]; f = []
    for k in range(1, K + 1):
        for x, y in P:
            q = k / K; X, Y = x * q / 1000, -(my + (y - my) * q) / 1000; e = q ** 9; v.append((X, Y, _front(X, Y) + lift * (1 - e) - .012 * e))
    for i in range(n): f.append((0, 1 + (i + 1) % n, 1 + i))
    for k in range(K - 1):
        for i in range(n): a = 1 + k * n + i; c = 1 + k * n + (i + 1) % n; f.append((a, c, c + n, a + n))
    return v, f


EYES, HEADS = [], []  # every visor, and what it was made from; every head, and how it stands: so X0 can blink and look about
_lin = lambda h: tuple(((int(h[i:i + 2], 16) / 255 + .055) / 1.055) ** 2.4 for i in (1, 3, 5))


def x0(at=(0, 0, 0), turn=0, nod=0, tilt=0, k=1, hue='red', sleep=False, ghost=None):
    """turn: to its left or right; nod: down is positive; tilt: on one side. `at` is the middle of the head; it stands on the floor at z = .7 * k"""
    skin = mat('x0', .004, .26, 1) if ghost is None else mat(f'ghost{ghost}', ghost, .6, .2); g = []
    bl = lambda v: [(x, -z, y) for x, y, z in v]
    v, f = [(0, 0, DEPTH)], []; NA, NP = 64, 180
    for i in range(1, NA):
        a = i / NA * math.pi
        for j in range(NP): p = j / NP * T - math.pi; r = _r(p) * math.sin(a); v.append((r * math.cos(p), r * math.sin(p), DEPTH * math.cos(a)))
    v.append((0, 0, -DEPTH)); last = len(v) - 1
    for j in range(NP): f.append((0, 1 + j, 1 + (j + 1) % NP))
    for i in range(NA - 2):
        for j in range(NP): a = 1 + i * NP + j; b = 1 + i * NP + (j + 1) % NP; f.append((a, a + NP, b + NP, b))
    s = 1 + (NA - 2) * NP
    for j in range(NP): f.append((s + j, last, s + (j + 1) % NP))
    def mesh(v, f, m): me = bpy.data.meshes.new('x'); me.from_pydata(bl(v), [], f); me.update(); g.append(_put(me, m, (0, 0, 0), (0, 0, 0)))
    mesh(v, f, skin)
    for sx in (-1, 1): g.append(box(.34, .28, .35, skin, (sx * .672, 0, -.03), bev=.07))
    for side in ('aL', 'aR'):
        pts, _, kc, kr = _ant[side]; b = pts[0]; q = [(b[0] * .82, b[1] - .16), *pts]
        g.append(tube([(x, 0, y) for x, y in q], .027, skin)); g.append(ball(kr * 1.2, skin, (kc[0], 0, kc[1])))
    rim = mat('rim', .002, .25, 1) if ghost is None else skin; mesh(*_visor(.012, 16), rim)
    if ghost is None and not sleep: EYES.append((g[-1], .012, 16))
    if ghost is not None: mesh(*_visor(.03, 0), mat(f'ghostv{ghost}', ghost * .8, .35, .5)); return _pose(g, at, turn, nod, tilt, k)
    c = _lin(TINT[hue]); m = bpy.data.materials.get('v-' + hue) or bpy.data.materials.new('v-' + hue); m.use_nodes = True; t = m.node_tree; b = t.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*[x * .5 for x in c], 1); b.inputs['Roughness'].default_value = .12; b.inputs['Coat Weight'].default_value = 1; b.inputs['Coat Roughness'].default_value = .03
    # darker at the brow, brightest along the bottom
    co = t.nodes.new('ShaderNodeTexCoord'); sp = t.nodes.new('ShaderNodeSeparateXYZ'); rp = t.nodes.new('ShaderNodeValToRGB'); el = rp.color_ramp.elements
    t.links.new(co.outputs['Generated'], sp.inputs[0]); t.links.new(sp.outputs[2], rp.inputs[0]); el[0].color = (*c, 1); el[1].color = (*[x * .32 for x in c], 1); t.links.new(rp.outputs[0], b.inputs['Emission Color'])
    b.inputs['Emission Strength'].default_value = .1 if sleep else .8
    mesh(*_visor(.026, 0), m)
    if not sleep: EYES.append((g[-1], .026, 0))
    return _pose(g, at, turn, nod, tilt, k)


def _pose(g, at, turn, nod, tilt, k):
    e = bpy.data.objects.new('X0', None); C.objects.link(e)
    for o in g: o.parent = e
    _turn(e, turn, nod, tilt); e.location = at; e.scale = (k, k, k)
    if any(o is g[-1] for o, *_ in EYES): HEADS.append((e, turn, nod, tilt))
    return e


def _turn(e, turn, nod, tilt):
    e.rotation_euler = (Euler((0, 0, math.radians(turn))).to_matrix() @ Euler((math.radians(nod), 0, 0)).to_matrix() @ Euler((0, math.radians(tilt), 0)).to_matrix()).to_euler()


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


def shoot(out, W=1200, H=1000, spp=64, high=15, side=0, mm=100, room=.86):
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
    if os.environ.get('TOY_LOOK'): return _look(out, W, H)
    bpy.ops.render.render(write_still=True)


LOOKS = 4  # so many turns to each side of how it stands; then the eyes half closed, and closed


def _look(out, W, H):
    """only X0 again, looking from one side to the other and blinking: <out>~0.png and on, each the part of the picture X0 is in"""
    from bpy_extras.object_utils import world_to_camera_view as seen
    def looking(i):
        for e, turn, nod, tilt in HEADS:
            lo, hi, u = min(-32, turn - 10), max(32, turn + 10), i / LOOKS - 1  # from one side of the picture to the other
            _turn(e, turn + (u * (turn - lo) if u < 0 else u * (hi - turn)), nod, tilt)
        bpy.context.view_layer.update()
    def eyes(k):
        for o, lift, grow in EYES:
            v, _ = _visor(lift, grow, k); o.data.vertices.foreach_set('co', [c for x, y, z in v for c in (x, -z, y)]); o.data.update()
    q = []
    for i in range(2 * LOOKS + 1):
        looking(i); dg = bpy.context.evaluated_depsgraph_get()
        for e, *_ in HEADS:
            for o in e.children: m = o.evaluated_get(dg); me = m.to_mesh(); q += [seen(S, S.camera, o.matrix_world @ v.co) for v in me.vertices[:][::7]]; m.to_mesh_clear()
    if not q: return
    r = S.render; r.use_persistent_data = True; r.use_border = True; r.use_crop_to_border = False; m = 16 / W
    r.border_min_x, r.border_max_x = max(0, min(p.x for p in q) - m), min(1, max(p.x for p in q) + m); r.border_min_y, r.border_max_y = max(0, min(p.y for p in q) - m * W / H), min(1, max(p.y for p in q) + m * W / H)
    still = os.environ['TOY_LOOK'] == 'still'  # it wears something: it only blinks
    for i in range(2 * LOOKS + 3):
        if still and i < 2 * LOOKS + 1 and i != LOOKS: continue
        looking(i if i <= 2 * LOOKS else LOOKS); eyes({2 * LOOKS + 1: .5, 2 * LOOKS + 2: .1}.get(i, 1))
        r.filepath = out.replace('.png', f'~{i}.png'); bpy.ops.render.render(write_still=True)
    json.dump([r.border_min_x, 1 - r.border_max_y, r.border_max_x, 1 - r.border_min_y], open(out.replace('.png', '.json'), 'w'))
