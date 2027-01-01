"""What stands in the studio for each product page: one thing that says what it is for, in black, white and grey.
python scenes.py <name> <out.png> [width] [samples]   (Blender's own Python module, bpy; TOY_FONTS: a folder of .ttf, TOY_ART: the pictures designs.html makes)"""
import sys
from studio import *
import mathutils

V = {}  # what the camera does in a scene, where it is not the usual
sin, cos = (lambda a: math.sin(math.radians(a))), (lambda a: math.cos(math.radians(a)))


# ---- the one small movement a picture has: V['move'] = swing, loop or tick, how many frames,
# what is done at each (0 as it stands, 1 at the far end), to what, and for a loop how many seconds it takes
def _slide(o, by, n=7): at = o.location.copy(); V['move'] = ('swing', n, lambda u: setattr(o, 'location', at + Vector(by) * u), [o])
def _turn_by(o, by, n=7, how='swing', secs=0): at = o.rotation_euler.copy(); V['move'] = (how, n, lambda u: setattr(o, 'rotation_euler', [a + math.radians(b) * u for a, b in zip(at, by)]), [o], secs)
def _both(*f): V['move'] = (f[0][0], f[0][1], lambda u: [g[2](u) for g in f], [o for g in f for o in g[3]])
def _swap(o, how, secs=0): o.hide_render = True; V['move'] = (how, 2, lambda u: setattr(o, 'hide_render', u < .5), [o], secs)  # a second picture over the first
def _said(f, *a, **k): f(*a, **k); return V.pop('move')


# ---- what more than one picture needs
def _moon(c, R):
    """a moon with its craters, lit by the studio"""
    ball(R, mat('moon', .82, .95, bump=.25, scale=6), c); random.seed(5)
    for a, e, r in ((-20, 20, .36), (22, 38, .2), (30, 2, .3), (-42, -14, .24), (-6, -30, .33), (52, -24, .18), (-52, 32, .17), (4, 62, .22), (8, 14, .1), (-22, -6, .1), (40, 62, .1), (24, -36, .12), (60, 20, .2), (-66, 4, .16)):
        n = (sin(a) * cos(e), -cos(a) * cos(e), sin(e)); rot = tuple(math.degrees(x) for x in mathutils.Vector(n).to_track_quat('Z', 'Y').to_euler()); k = R / 1.35
        ring(r * k, .03 * k, mat('rim', .86, .95), tuple(c[i] + n[i] * R * .985 for i in range(3)), rot); ball(r * .96 * k, mat('crater', .5, .95), tuple(c[i] + n[i] * (R - r * k * .05) for i in range(3)), (1, 1, .1), rot)


def _chair(w, at=(0, 0, 0), turn=0, k=1):
    """a plain wooden chair"""
    return group(*[can(.055, 1.15 if y < 0 else 2.75, w, (x, y, 0), bev=.015) for x in (-.62, .62) for y in (-.6, .6)], box(1.44, 1.42, .14, w, (0, 0, 1.18), bev=.05), *[box(1.24, .07, .2, w, (0, .6, z), bev=.03) for z in (1.75, 2.15, 2.55)], *[tube([(-.62, y, z), (.62, y, z)], .03, w) for z in (.45, .75) for y in (-.6, .6)], at=at, rot=(0, 0, turn), k=k)


def _rickshaw(at, turn, k):
    """the one Rani drives: it faces left"""
    b, w = black(), white(); wheel = lambda x, y: [can(.27, .15, rubber(), (x, y + .075, .27), (90, 0, 0), bev=.04), can(.13, .17, steel(), (x, y + .085, .27), (90, 0, 0), bev=.02)]
    group(box(1.35, .98, .5, b, (.28, 0, .55), bev=.12), box(.62, .7, .74, b, (-.66, 0, .66), (0, -12, 0), bev=.16), box(1.3, .06, .1, w, (.28, -.49, .56), bev=.02), box(.1, .9, .62, b, (.88, 0, 1.05), (0, -6, 0), bev=.04), box(.5, .84, .3, light(), (.58, 0, .9), bev=.1),
          *[tube([(-.62, y, .98), (-.42, y, 1.66)], .03, b) for y in (-.42, .42)], box(.03, .78, .56, glass(), (-.52, 0, 1.33), (0, 16, 0), bev=.01), *[tube([(.2, y, .8), (.2, y, 1.68)], .025, b) for y in (-.44, .44)],
          box(1.56, 1.06, .16, w, (.24, 0, 1.74), bev=.08), can(.12, .08, steel(), (-.96, 0, .78), (0, -90, 0), bev=.02), tube([(-.42, -.3, 1.02), (-.42, .3, 1.02)], .03, steel()), *wheel(-.72, 0), *wheel(.62, -.46), *wheel(.62, .46), at=at, rot=(0, 0, turn), k=k); return C.objects[-1]


# ---- with you
def talk():
    c, d = mat('chair', .6, .9, bump=.25, scale=90, sheen=.4), mat('chair2', .018, .9, bump=.25, scale=90, sheen=.3)
    def seat(at, turn, c): return group(box(2.5, 1.9, .62, c, (0, 0, .62), bev=.16), box(2.1, 1.7, .34, c, (0, -.1, 1.05), bev=.15), box(2.6, .55, 2.5, c, (0, .85, 1.55), (-8, 0, 0), bev=.24), *[box(.56, 1.95, 1.3, c, (s * 1.42, -.02, .95), bev=.24) for s in (-1, 1)], *[can(.07, .32, black(), (s * 1.3, y, 0), bev=.01) for s in (-1, 1) for y in (-.75, .75)], at=at, rot=(0, 0, turn))
    seat((-2.15, 0, 0), 40, c); o = seat((2.15, 0, 0), -40, d); _both(_said(_turn_by, o, (6, 0, 0)), _said(_slide, o, (.24, .08, .08)))
    can(.34, .05, black(), (0, -.1, 0)); can(.05, 1.1, black(), (0, -.1, 0), bev=.01); can(.62, .07, white(), (0, -.1, 1.1), bev=.02)
    for x, y, m in ((-.24, -.2, white()), (.26, .02, black())): turned([(.0001, 0), (.12, 0), (.15, .05), (.16, .26), (.14, .26), (.13, .06), (.0001, .05)], m, (x, y, 1.17))
    can(.42, .06, black(), (0, 1.5, 0)); can(.035, 3.7, black(), (0, 1.5, 0), bev=.01); turned([(.34, .7), (.64, 0), (.62, 0), (.32, .7)], white(), (0, 1.5, 3.4)); ball(.18, glow(), (0, 1.5, 3.62))


def video_call():
    for a in (90, 210, 330): tube([(0, 0, 1.7), (1.15 * cos(a), .9 * sin(a), 0)], .06, black())
    can(.3, .2, dark(), (0, 0, 1.6)); box(2.5, 1.0, 1.55, dark(), (0, 0, 2.55), bev=.14); box(2.52, 1.02, .5, rubber(), (0, 0, 2.45), bev=.14)
    can(.68, .55, black(), (-.15, -.45, 2.5), (90, 0, 0)); _slide(group(can(.56, .9, steel(), (-.15, -.5, 2.5), (90, 0, 0)), can(.48, .1, black(), (-.15, -1.34, 2.5), (90, 0, 0)), ball(.4, mat('lens', .01, .03, 1), (-.15, -1.3, 2.5), (1, .45, 1))), (0, -.5, 0))
    box(.5, .2, .26, glass(), (.85, -.48, 3.05), bev=.04); can(.16, .14, steel(), (-.85, 0, 3.32))


def memory():
    box(3.5, 1.5, 3.3, white(), (0, .4, 1.75), bev=.08); [can(.09, .12, black(), (x, y, 0), bev=.01) for x in (-1.5, 1.5) for y in (-.2, 1)]
    for i in range(3):
        for j in range(3):
            x, z = (i - 1) * 1.1, .72 + j * 1.04
            if (i, j) == (1, 1):
                box(1.0, .1, .94, white(), (x, -1.75, z), bev=.04); [box(.06, 1.5, .7, light(), (x + s * .45, -1.0, z - .08), bev=.01) for s in (-1, 1)]; box(.94, 1.5, .06, light(), (x, -1.0, z - .42), bev=.01); ball(.09, black(), (x, -1.85, z - .08)); box(1, .04, .94, black(), (x, -.36, z), bev=.01)
            else: box(1.0, .12, .94, white(), (x, -.38, z), bev=.04); ball(.09, black(), (x, -.5, z)); box(.44, .02, .16, paper(), (x, -.45, z + .25), bev=.005)
    c = []
    for i in range(7): up = (0, .02, .4, .0, .05, .0, .03)[i]; c += [group(slab(.82, .74, .025, [paper, light, paper][i % 3](), r=.04, bev=.005), slab(.26, .12, .025, [paper, light, paper][i % 3](), (-.24 + (i % 3) * .24, .4, 0), r=.03, bev=.005), *([words('6 AM', .24, black(), (0, .12, .016), (0, 0, 0), d=.004, bev=0)] if up == .4 else []), at=(0, -1.66 + i * .17, 1.8 + up), rot=(86, 0, 0))]
    _slide(c[2], (0, 0, .22))


def people():
    def pawn(x, y, k, m): return group(turned([(.0001, 0), (.62, 0), (.64, .05), (.62, .16), (.46, .24), (.3, .55), (.2, 1.05), (.19, 1.3), (.34, 1.38), (.34, 1.46), (.0001, 1.46)], m), ball(.44, m, (0, 0, 1.82)), at=(x, y, 0), k=k)
    pawn(-2.1, .5, 1.25, white()); pawn(-.95, .9, 1.55, dark()); pawn(2.1, .35, 1.0, dark()); pawn(1.05, .95, 1.4, white()); pawn(-1.35, -.9, .8, light()); pawn(1.45, -1.0, .72, white())
    _slide(pawn(.05, -.85, 1.05, black()), (0, 0, .34))


def your_own_helper():
    for x in (-1.85, 0, 1.85): can(.86, .9 if x == 0 else .45, white(), (x, 0, 0), bev=.06)
    group(can(.34, .46, white(), bev=.03, r2=.37), ring(.345, .015, light(), (0, 0, .08)), *[ball(.24, white(), (.22 * cos(i * 60), .22 * sin(i * 60), .55)) for i in range(6)], ball(.3, white(), (0, 0, .65)), at=(-1.85, 0, .46), rot=(0, -5, 0), k=1.5)
    _slide(group(can(.6, .06, black(), bev=.02), can(.36, .72, black(), (0, 0, .03), bev=.03, r2=.4), can(.368, .12, white(), (0, 0, .06), bev=.005), at=(0, 0, .9), k=1.25), (0, 0, .3))
    group(turned([(.52 * cos(a), .5 * sin(a)) for a in range(0, 91, 6)], light(), n=64), can(.56, .07, light(), bev=.03), slab(.86, .5, .05, light(), (0, -.5, .035), r=.24, bev=.02), *[box(.1, .94, .07, light(), (x, 0, .47 - abs(x) * .35), (0, x * 60, 0), bev=.03) for x in (-.2, 0, .2)], at=(1.85, .05, .46), rot=(0, 0, 24), k=1.3)


def the_wall():
    random.seed(3)
    for j in range(4):
        for i in range(5):
            x = (i - 2) * .98 + (.49 if j % 2 else 0) - .24
            if j == 3 and i in (0, 4): continue
            box(.93, .7, .5, random.choice([white, white, light, chalk])(), (x, .2 + random.uniform(-.03, .03), .27 + j * .55), bev=.05)
    def owl(at, k, m, t):
        group(ball(.5, m, (0, 0, .55), (1, .9, 1.15)), *[ball(.17, white(), (s * .19, -.4, .78), (1, .5, 1)) for s in (-1, 1)], *[ball(.085, black(), (s * .19, -.49, .78)) for s in (-1, 1)], turned([(.0001, .2), (.075, 0)], light(), (0, -.5, .64), (100, 0, 0)), *[turned([(.0001, .3), (.13, 0)], m, (s * .3, -.05, 1.02), (0, s * 18, 0)) for s in (-1, 1)], at=at, rot=(0, 0, t), k=k)
    owl((-1.15, .15, 2.18), 1.0, dark(), 14); owl((1.72, .15, 1.64), .8, white(), -18)
    group(can(.42, .05, black(), bev=.02), can(.26, .34, black(), bev=.03), at=(-1.15, .1, 3.3), rot=(0, 8, 0), k=.8)
    was = set(C.objects); m_frog(); _slide(group(*(set(C.objects) - was), at=(.42, .2, 2.16), rot=(0, 0, 14), k=.46), (0, 0, .3))


def astrology():
    can(1.1, .16, black()); can(.07, 1.3, steel(), (0, 0, .1)); ball(1.02, black(), (0, 0, 2.15))
    a, _, b = ring(1.72, .035, steel(), (0, 0, 2.15), (12, -14, 0)), ring(2.15, .03, steel(), (0, 0, 2.15), (22, 20, 0)), ring(1.95, .11, white(), (0, 0, 2.15), (9, -9, 0), (1, 1, .22))
    _both(_said(_turn_by, b, (9, 20, 0), 10), _said(_turn_by, a, (-16, 30, 0), 10))
    ball(.3, white(), (-1.62, -.95, 1.62)); ball(.18, dark(), (2.02, -.5, 2.95)); ball(.13, steel(), (1.3, -1.6, 1.42)); ball(.24, light(), (-1.15, 1.3, 3.05))
    o = [(.55 * cos(a), .55 * sin(a)) for a in range(60, 301, 6)]; i = [(.22 + .44 * cos(a), .44 * sin(a)) for a in range(290, 69, -6)]; flat(o + i, .12, white(), (-1.75, .6, 3.5), (90, 0, 200), bev=.03)


def share_your_plan():
    can(2.2, .07, white()); can(2.3, .05, dark())
    def wedge(a, m, r=1.75, at=0):
        p = [(0, 0)] + [(r * cos(x), r * sin(x)) for x in range(a + 1, a + 60, 3)]; dx, dy = at * cos(a + 30), at * sin(a + 30)
        flat(p, .42, white(), (dx, dy, .3), bev=.03); flat(p, .42, white(), (dx, dy, .8), bev=.03); flat([(.98 * u, .98 * v) for u, v in p], .1, black(), (dx, dy, .55), bev=.01); ball(.15, black(), (dx + 1.3 * cos(a + 30), dy + 1.3 * sin(a + 30), 1.12))
    for i in range(6):
        was = set(C.objects); wedge(i * 60 - 90 - 30, None, at=.95 if i == 1 else .03); a = i * 60 - 90
        if i == 1: _slide(group(*(set(C.objects) - was)), (.34 * cos(a), .34 * sin(a), 0))


def your_say():
    box(4.3, 2.7, .6, white(), (0, 0, .95), (38, 0, 0), bev=.14)
    g = lambda *o: group(*o, at=(-.9, 0, .95), rot=(38, 0, 0)); g(can(1.05, .2, black(), (0, 0, .3), bev=.05)); _slide(g(can(.86, .5, dark(), (0, 0, .4), bev=.1), words('Yes', .72, white(), (0, 0, .92), (0, 0, 0), d=.04)), (0, .2 * sin(38), -.2 * cos(38)))
    group(can(.5, .22, light(), (0, 0, .3), bev=.08), words('No', .32, black(), (0, 0, .53), (0, 0, 0), d=.03), at=(1.25, -.35, .7), rot=(38, 0, 0))


# ---- your day
def planning():
    box(3.1, .9, .22, black(), (0, .1, .12), bev=.06)
    for i in range(5): box(2.8, .03, 2.9, paper(), (0, .14 - i * .045, 1.72), (-7, 0, random.uniform(-.4, .4)), bev=.004)
    box(2.82, .06, .62, black(), (0, -.27 + .17, 2.86), (-7, 0, 0), bev=.01); p = sheet(2.8, 2.9, .86, (0, -.062 - .003, 1.72), (83, 0, 0), rough=.9); q = [v.co.copy() for v in p.data.vertices]
    def lift(u):
        for v, c in zip(p.data.vertices, q): e = max(0, (c.x / 2.8 + .5 + .5 - c.y / 2.9) - 1.3) / .7; v.co = (c.x - .55 * u * e * e, c.y + .55 * u * e * e, 1.1 * u * e * e)
        p.data.update()
    V['move'] = ('swing', 7, lift, [p]); words('JANUARY', .3, white(), (0, -.16, 2.86), (83, 0, 0), d=.01, bev=0); words('12', 1.75, black(), (0, -.27, 1.55), (83, 0, 0), d=.015, bev=0)
    for s in (-1, 1): ring(.2, .045, steel(), (s * .8, .05, 3.15), (0, 90, 0))


def reminders():
    can(1.42, .8, black(), (0, .4, 1.75), (90, 0, 0), bev=.12); can(1.26, .04, white(), (0, -.4, 1.75), (90, 0, 0), bev=.01)
    for i in range(12): a = i * 30; l = .2 if i % 3 == 0 else .1; box(.05, .03, l, black(), ((1.08 - l / 2) * sin(a), -.455, 1.75 + (1.08 - l / 2) * cos(a)), (0, a, 0), bev=.005)
    box(.09, .04, .68, black(), (-.26, -.47, 1.93), (0, -54, 0), bev=.01); box(.06, .04, .95, black(), (.3, -.49, 2.08), (0, 40, 0), bev=.01); can(.08, .1, steel(), (0, -.43, 1.75), (90, 0, 0), bev=.02); _turn_by(group(box(.03, .02, 1.25, mat('tick', .3, .5), (0, 0, .42), bev=.004), at=(0, -.475, 1.75), rot=(0, 180, 0)), (0, 360, 0), 12, 'tick', 12)
    for s in (-1, 1): can(.1, .55, steel(), (s * .85, .05, .55), (0, 180 - s * 24, 0), bev=.03); group(turned([(.62 * cos(a), .5 * sin(a)) for a in range(0, 91, 6)], steel(), n=64), can(.05, .4, black(), (0, 0, -.35)), at=(s * 1.12, .05, 3.0), rot=(0, s * 34, 0))
    tube([(-.52, .05, 3.22), (-.3, .05, 3.62), (.3, .05, 3.62), (.52, .05, 3.22)], .06, black()); can(.05, .42, steel(), (0, -.05, 3.05), bev=.01); can(.1, .34, black(), (-.17, -.05, 3.42), (0, 90, 0), bev=.03)


def bills():
    for x, y, n in ((-1.75, .1, 4), (-.55, .5, 8), (.75, .35, 13), (1.95, -.2, 6), (-1.0, -1.05, 2)):
        for i in range(n): can(.58, .145, [white, light, white, steel][i % 4](), (x + random.uniform(-.03, .03), y + random.uniform(-.03, .03), i * .15), bev=.03)
    _turn_by(group(can(.62, .15, white(), (0, 0, -.07), bev=.03), ring(.5, .02, steel(), (0, 0, .08)), *[box(.46, .065, .03, black(), (.0, y, .09), bev=.008) for y in (.27, .1)], tube([(-.2, .27, .09), (.02, .27, .09), (.13, .17, .09), (.12, .0, .09), (-.02, -.07, .09), (-.2, -.07, .09)], .034, black()), tube([(-.14, -.07, .09), (.02, -.19, .09), (.17, -.34, .09)], .034, black()), at=(.35, -1.15, .6), rot=(78, 0, 16)), (0, 0, -40))


def routines():
    for r in (1.85, 2.2): ring(r, .035, steel(), (0, 0, .15), k=(1, .85, 1))
    for i in range(28): a = i * 360 / 28; box(.62, .14, .08, dark(), (2.02 * cos(a), 2.02 * .85 * sin(a), .06), (0, 0, a), bev=.02)
    on = lambda a: (2.02 * cos(a), 1.72 * sin(a), 0); cars = []
    def car(a, l, m, *load): cars.append((a, a + 90, group(box(l, .72, .5, m, (0, 0, .57), bev=.08), *[can(.15, .1, black(), (x, -.4, .28), (90, 0, 0), bev=.02) for x in (-l / 3, l / 3)], *load, at=on(a), rot=(0, 0, a + 90))))
    car(-72, 1.35, black(), can(.3, .86, black(), (-.16, 0, 1.06), (0, 90, 0), bev=.05), can(.23, .05, steel(), (.69, 0, 1.06), (0, 90, 0), bev=.01), box(.5, .72, .95, black(), (-.42, 0, 1.25), bev=.05), box(.66, .86, .08, white(), (-.42, 0, 1.76), bev=.03), *[box(.26, .02, .28, white(), (-.42, s * .36, 1.42), bev=.005) for s in (-1, 1)], can(.09, .3, black(), (.44, 0, 1.28), bev=.01), can(.11, .14, black(), (.44, 0, 1.5), bev=.01, r2=.17), ball(.13, steel(), (.1, 0, 1.36)))
    car(-118, 1.05, white(), box(.5, .5, .5, white(), (0, 0, 1.0), (0, 0, 38), bev=.06)); car(-158, 1.0, light(), ball(.3, dark(), (0, 0, 1.0))); car(162, .95, white(), turned([(.0001, .6), (.32, 0)], black(), (0, 0, .82)))
    V['move'] = ('swing', 12, lambda u: [(setattr(o, 'location', on(a + 22 * u)), setattr(o, 'rotation_euler', (0, 0, math.radians(t + 22 * u)))) for a, t, o in cars], [o for _, _, o in cars])
    can(.5, .1, white(), (0, .3, 0)); can(.09, 1.9, black(), (0, .3, 0), bev=.01); box(1.5, .1, .42, white(), (.25, .22, 1.75), bev=.05); words('Every Friday', .2, black(), (.25, .15, 1.75), d=.01, bev=0)


def errands():
    b = lambda: mat('bag', .5, .95, bump=.15, scale=20)
    for s in (-1, 1): box(.05, 1.3, 2.1, b(), (s * 1.15, 0, 1.06), bev=.01)
    box(2.3, .05, 2.1, b(), (0, -.65, 1.06), bev=.01); box(2.3, .05, 2.1, b(), (0, .65, 1.06), bev=.01); box(2.3, 1.3, .05, b(), (0, 0, .03), bev=.01); box(2.2, 1.2, .05, b(), (0, 0, 1.3), bev=.01)
    tube([(-.5, -.69, 1.75), (-.5, -.72, 1.2), (0, -.74, .85), (.5, -.72, 1.2), (.5, -.69, 1.75)], .035, black())
    turned([(.0001, 0), (.17, .1), (.2, .6), (.2, 2.0), (.16, 2.4), (.0001, 2.5)], light(), (-.75, .1, 1.3), (8, -14, 0)); turned([(.0001, 0), (.24, 0), (.24, 1.3), (.1, 1.75), (.1, 2.1), (.0001, 2.1)], mat('bottle', .02, .08, 1), (.9, .25, 1.2), (0, 9, 0))
    for p in ((-1.75, -.55, .36), (1.75, -.7, .33)): ball(p[2], white(), p); tube([(p[0], p[1], p[2] * 1.9), (p[0] + .05, p[1], p[2] * 1.9 + .2)], .025, black())
    _slide(group(box(.78, .74, 1.45, white(), (0, 0, .72), bev=.02), flat([(-.39, 0), (.39, 0), (0, .36)], .72, white(), (0, 0, 1.44), (90, 0, 90), bev=.01), box(.78, .05, .2, white(), (0, 0, 1.86), bev=.01), box(.8, .76, .5, black(), (0, 0, .95), bev=.02), at=(.12, -.15, 1.3), rot=(4, 5, 24)), (0, 0, .42))
    for i, (x, y, r, t) in enumerate(((-.28, .38, 8, .2), (.42, .42, -12, .0), (.18, .5, 4, .3))): flat([(0, 0), (.2, .5), (.24, 1.0), (.12, 1.45), (0, 1.6), (-.12, 1.45), (-.24, 1.0), (-.2, .5)], .03, [light, dark, light][i](), (x, y, 1.9 + t), (80, r, 0), bev=.01)


def activity():
    can(1.75, .22, black(), bev=.07); can(1.5, .12, steel(), (0, 0, .2), bev=.05); turned([(1.5 * cos(a), .4 + 1.12 * sin(a)) for a in range(0, 91, 3)], steel()); _slide(group(can(.12, .3, steel(), (0, 0, 1.38)), can(.3, .09, black(), (0, 0, 1.64), bev=.04)), (0, 0, -.13), 5)


def family():
    def mug(x, y, k, m, s, c):
        group(turned([(.0001, 0), (.6, 0), (.66, .05), (.68, .2), (.68, 1.35), (.66, 1.4), (.62, 1.38), (.6, 1.3), (.58, .2), (.0001, .12)], m), tube([(.62, 0, 1.1), (1.05, 0, 1.05), (1.08, 0, .55), (.62, 0, .32)], .09, m), can(.59, .04, mat('tea', .05, .2, 1), (0, 0, 1.15), bev=.01), at=(x, y, 0), rot=(0, 0, -10 if x < 0 else -25), k=k)
        words(s, .34 * k, c, (x, y - .69 * k, .72 * k), d=.02, bev=.002)
    mug(-2.05, .2, 1.15, white(), 'Maa', black()); mug(2.05, .25, 1.05, dark(), 'Dev', white()); mug(.62, -1.45, .72, white(), 'Riya', black()); mug(-.72, -1.35, .66, black(), 'Kabir', white())
    p = light(); pot = group(turned([(.0001, 0), (.72, 0), (.84, .08), (1.1, .45), (1.16, .85), (1.0, 1.28), (.62, 1.52), (.0001, 1.54)], p, soft=6), can(.56, .07, p, (0, 0, 1.5), bev=.03), turned([(.54, 0), (.4, .16), (.12, .24), (.0001, .25)], p, (0, 0, 1.56), soft=4), ball(.14, black(), (0, 0, 1.92)), tube([(.95, 0, .5), (1.42, 0, .78), (1.66, 0, 1.3), (1.84, 0, 1.44)], .14, p), tube([(-.96, 0, 1.24), (-1.5, 0, 1.28), (-1.66, 0, .82), (-1.08, 0, .4)], .09, black()), at=(.0, 1.7, 0), rot=(0, 0, -6), k=1.62); _both(_said(_turn_by, pot, (0, 15, 0), 8), _said(_slide, pot, (0, 0, .34), 8))


def home_screen():
    card = group(slab(1.96, 1.16, .14, white(), r=.24, bev=.05), words('Who picks', .2, black(), (-.78, .32, .075), (0, 0, 0), d=.006, bev=0, align='LEFT'), words('up Kabir?', .2, black(), (-.78, .08, .075), (0, 0, 0), d=.006, bev=0, align='LEFT'), slab(.78, .28, .06, black(), (-.41, -.3, .09), r=.1), slab(.78, .28, .06, light(), (.43, -.3, .09), r=.1), words('I will', .13, white(), (-.41, -.3, .125), (0, 0, 0), d=.004, bev=0), words('Ask Dev', .13, black(), (.43, -.3, .125), (0, 0, 0), d=.004, bev=0), at=(.5, .18, .95), rot=(0, 0, 0), k=1.12); _slide(card, (.1, .05, .45))
    group(slab(2.3, 4.0, .24, black(), r=.36, bev=.06), sheet(2.12, 3.82, 'phone-home', (0, 0, .125), lit=True), card, at=(-.35, .5, 2.02), rot=(80, 0, 20))


# ---- out & about
def trips():
    s = lambda: mat('case', .09, .55, .1, bump=.1, scale=120)
    box(3.5, 2.1, .12, s(), (0, 0, .2), bev=.05)
    for y in (-1.02, 1.02): box(3.5, .1, .9, s(), (0, y, .55), bev=.04)
    for x in (-1.72, 1.72): box(.1, 2.1, .9, s(), (x, 0, .55), bev=.04)
    group(box(3.5, .5, 2.1, s(), (0, .28, 1.05), bev=.12), box(3.1, .06, 1.75, light(), (0, .03, 1.05), bev=.02), at=(0, 1.0, 1.0), rot=(-14, 0, 0))
    for x, y, r, m in ((-1.15, -.45, .3, white), (-1.15, .25, .3, light), (1.15, -.5, .28, light), (1.2, .2, .3, white)): can(r, .9, m(), (x - .45, y, .72), (0, 90, 0), bev=.08)
    box(.55, .1, .16, steel(), (-.8, -1.07, .9), bev=.03); box(.55, .1, .16, steel(), (.8, -1.07, .9), bev=.03); tube([(-.35, -1.08, .55), (-.3, -1.28, .55), (.3, -1.28, .55), (.35, -1.08, .55)], .06, black())
    box(1.25, 1.6, .26, paper(), (0, 0, .5), (0, 0, 3), bev=.1); box(1.2, 1.5, .24, dark(), (.02, 0, .76), (0, 0, -3), bev=.1)
    straw = mat('straw', .62, .9, bump=.5, scale=70); _slide(group(turned([(1.12, .05), (1.14, .07), (1.1, .09), (.62, .03), (.55, .1), (.5, .5), (.4, .62), (.0001, .58)], straw, soft=5), turned([(.575, .05), (.55, .24), (.57, .24), (.6, .05)], black()), at=(.05, .0, 1.06), rot=(11, -6, 0), k=.9), (0, 0, .36))


def places():
    random.seed(8)
    def blob(r, z, m, s, x, y): flat([((r + .18 * math.sin(3 * a + s) + .12 * math.sin(5 * a + s * 2)) * math.cos(a) * 1.25, (r + .18 * math.sin(3 * a + s) + .12 * math.sin(5 * a + s * 2)) * math.sin(a)) for a in [T * i / 90 for i in range(90)]], .2, m, (x, y, z), bev=.03)
    blob(1.95, .1, white(), 0, 0, .2); blob(1.45, .3, light(), .4, -.2, .35); blob(1.0, .5, white(), .8, -.35, .5); blob(.55, .7, light(), 1.2, -.45, .6)
    def pin(x, y, z, k, head=None):
        turned([(.0001, 0), (.08, .16), (.3, .8), (.46, 1.22)], black() if head is None else white(), (x, y, z), k=k)
        ball(.5 if head else .62, head or black(), (x, y, z + 1.46 * k), k)
    pin(1.75, -.35, .2, .85, white()); pin(-1.9, -.7, .2, .7, white()); was = set(C.objects); pin(-.3, .2, .8, 1.5); _slide(group(*(set(C.objects) - was)), (0, 0, .3), 7)


def your_sites():
    box(3.9, 1.3, .2, light(), (0, .2, .1), bev=.04); box(3.7, .12, 2.7, white(), (0, .8, 1.5), bev=.03)
    for s in (-1, 1): box(.14, 1.1, 2.7, white(), (s * 1.78, .25, 1.5), bev=.03)
    box(3.7, .5, .9, dark(), (0, -.2, .62), bev=.05); box(3.9, .66, .1, white(), (0, -.2, 1.1), bev=.03)
    for i in range(8):
        m = black() if i % 2 else white(); x = -1.68 + i * .48; box(.48, 1.3, .07, m, (x, -.35, 2.82), (24, 0, 0), bev=.005); can(.24, .07, m, (x, -.97, 2.42), (90, 0, 0), bev=.01); box(.48, .07, .18, m, (x, -.975, 2.5), bev=.005)
    box(3.9, .2, .5, black(), (0, .1, 3.3), bev=.06); [can(.08, .05, white(), (-1.65 + i * .26, -.0, 3.3), (90, 0, 0), bev=.01) for i in range(3)]
    slab(2.3, .26, .04, white(), (.55, -.02, 3.3), (90, 0, 0), r=.12)
    for x, h, m in ((-1.3, .55, white), (-.95, .4, light), (1.3, .5, white)): box(.3, .3, h, m(), (x, -.2, 1.15 + h / 2), bev=.03)
    group(box(.82, .42, .86, black(), (0, 0, .43), bev=.02), tube([(-.2, -.05, .86), (-.17, -.05, 1.12), (.17, -.05, 1.12), (.2, -.05, .86)], .025, black()), slab(.34, .34, .02, white(), (0, -.215, .45), (90, 0, 0), r=.17, bev=.004), at=(.25, -.25, 1.15), rot=(0, 0, 10)); _slide(C.objects[-1], (0, 0, .2))


# ---- writing
def dictation():
    can(.95, .14, black(), bev=.05); can(.07, 1.3, steel(), (0, 0, .1)); box(.9, .5, .22, black(), (0, 0, 1.38), bev=.06)
    p = [(.0001, 0), (.5, .04), (.72, .25), (.78, .6), (.78, 1.6), (.72, 2.0), (.5, 2.24), (.0001, 2.3)]; g = [turned(p, steel(), k=(1, .75, 1))]
    for i in range(7): g.append(ring(.795, .045, black(), (0, 0, .42 + i * .22), k=(1, .755, 1)))
    g.append(box(.16, .1, 2.0, steel(), (0, -.6, 1.15), bev=.04)); g.append(slab(.5, .26, .08, white(), (0, -.67, 1.12), (90, 0, 0), r=.08))
    _turn_by(group(*g, at=(0, 0, 1.45), rot=(0, 7, 0)), (0, -12, 0), 8)


def keyboard():
    L = ['QWERT', 'ASD G', 'ZXCVB']; g = [box(5.0, 3.15, .3, dark(), (0, 0, .15), bev=.14)]
    for j, row in enumerate(L):
        for i, ch in enumerate(row):
            x, y = (i - 2) * .94, (1 - j) * .94
            if ch == ' ': g.append(box(.84, .84, .62, black(), (x, y, .6), bev=.13)); bars = [box(.065, h, .03, white(), (x + (q - 2) * .125, y, .915), bev=.012) for q, h in enumerate((.16, .36, .54, .28, .14))]; g += bars; continue
            g.append(box(.84, .84, .46, white(), (x, y, .52), bev=.13)); g.append(words(ch, .36, black(), (x, y, .755), (0, 0, 0), d=.01, bev=0))
    group(*g, at=(0, .1, .92), rot=(34, 0, 0), k=.98); V['move'] = ('loop', 10, lambda u: [setattr(b, 'scale', (1, (1 + .55 * math.sin(T * (u + q * .23))) / (1 + .55 * math.sin(T * q * .23)) if u else 1, 1)) for q, b in enumerate(bars)], bars, 1.3)


def rewrite():
    n = 90; tube([(-2.5 + 2.9 * i / n, -1.1 + .34 * math.sin(i / n * 17) * (1 - i / n * .3), .03) for i in range(n + 1)], .045, black(), straight=True)
    g = [turned([(.0001, 0), (.05, .1), (.1, .25)], black(), n=6), turned([(.1, .25), (.34, .95)], light(), n=6), turned([(.34, .95), (.34, 3.7)], white(), n=6), turned([(.36, 3.7), (.36, 4.05)], steel()), turned([(.34, 4.05), (.34, 4.4), (.25, 4.55), (.0001, 4.58)], rubber())]
    _slide(group(*g, at=(.45, -1.2, 0), rot=(-16, 26, 0)), (.24, .02, .1), 7)
    box(1.0, .6, .45, white(), (-2.0, .3, .23), (0, 0, 24), bev=.1); box(.45, .62, .47, black(), (-2.28, .18, .23), (0, 0, 24), bev=.06)


def tones():
    g = [box(4.5, 3.1, .3, black(), bev=.12)]; knobs = []
    for i, h in enumerate((.55, -.5, .1, -.95, .85)):
        x = (i - 2) * .82; g.append(box(.08, 2.5, .02, white(), (x, 0, .155), bev=.005)); g += [box(.3, .03, .01, light(), (x, -1.1 + q * .44, .156), bev=.002) for q in range(6)]
        knobs.append(group(box(.5, .34, .3, white(), bev=.07), box(.5, .05, .02, black(), (0, 0, .16), bev=.002), at=(x, h, .3)))
    group(*g, *knobs, at=(0, .1, 1.12), rot=(44, 0, 0)); _both(*[_said(_slide, k, (0, d, 0), 9) for k, d in zip(knobs, (-1.0, .9, .7, .8, -1.3))])


def languages():
    can(.95, 1.5, white(), (.05, 1.0, 0), bev=.06); words('ع', 1.9, black(), (.05, 1.0, 2.28), (90, 0, 0), d=.36, bev=.04, font='Arab')
    words('अ', 2.7, white(), (-1.95, .7, 1.24), (90, 0, 10), d=.5, bev=.05, font='Hindi'); words('あ', 2.3, light(), (2.2, .9, 1.08), (90, 0, -10), d=.5, bev=.05, font='Jp')
    o = words('A', 1.35, black(), (-1.5, -1.15, .49), (90, 0, 12), d=.34, bev=.04); _both(_said(_turn_by, o, (0, -14, 0)), _said(_slide, o, (0, 0, .5))); words('ñ', 1.15, black(), (1.55, -1.5, .43), (90, 0, -12), d=.3, bev=.03)
    words('த', 1.5, black(), (.05, -.95, .62), (90, 0, 4), d=.4, bev=.04, font='Tamil')


def words_and_shortcuts():
    sheet(3.5, 2.4, 'stamped', (.15, -.35, .012), (0, 0, 8)); g = [box(1.7, .95, .3, dark(), (0, 0, .2), bev=.05), box(1.66, .9, .1, rubber(), (0, 0, .05), bev=.01), turned([(.0001, 1.75), (.3, 1.7), (.4, 1.45), (.3, 1.15), (.17, .8), (.2, .5), (.45, .35), (.5, .3)], white())]
    _slide(group(*g, at=(-1.35, .55, .75), rot=(0, -16, 12)), (.0, .0, .3), 7)


def history():
    can(.72, 2.7, white(), (-1.35, .9, 1.0), (0, 90, 0), bev=.02); can(.2, 3.2, black(), (-1.6, .9, 1.0), (0, 90, 0), bev=.04)
    for s in (-1.5, 1.5): box(.12, .9, 1.5, black(), (s, .9, .75), bev=.05)
    # the paper comes off the roll and runs toward us
    w = 2.6; pts = [(.18, 1.0 + .01), (.12, .7), (-.02, .35), (-.3, .1), (-.75, .02), (-1.6, .015), (-2.6, .015)]
    c = [pts[0]]
    for k in range(len(pts) - 1):
        a, b, d, e = pts[max(0, k - 1)], pts[k], pts[k + 1], pts[min(len(pts) - 1, k + 2)]
        for u in [i / 10 for i in range(1, 11)]: c.append(tuple(b[i] + .5 * u * ((d[i] - a[i]) + u * (2 * a[i] - 5 * b[i] + 4 * d[i] - e[i] + u * (3 * (b[i] - d[i]) + e[i] - a[i]))) for i in (0, 1)))
    L = [0]
    for p, q in zip(c, c[1:]): L.append(L[-1] + math.dist(p, q))
    o = sheet(1, 1, 'paper-lines', r=0); me = o.data; me.clear_geometry(); me.from_pydata([(x, y, z) for y, z in c for x in (-w / 2, w / 2)], [], [(2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1) for i in range(len(c) - 1)]); ul = me.uv_layers.new()
    for p in me.polygons:
        p.use_smooth = True
        for li in p.loop_indices: v = me.loops[li].vertex_index; ul.data[li].uv = (v % 2, 1 - L[v // 2] / L[-1])
    was = [tuple(d.uv) for d in ul.data]; V['move'] = ('swing', 9, lambda u: [setattr(d, 'uv', (x, y + .13 * u)) for d, (x, y) in zip(ul.data, was)], [o])


def learn_a_language():
    def block(ch, at, rot, m, c, f='Geist', s=1.15): group(box(s, s, s, m, (0, 0, s / 2), bev=.1), words(ch, s * .72, c, (0, -s / 2 - .01, s * .5), d=.04, font=f), words(ch, s * .72, c, (s / 2 + .01, 0, s * .5), (90, 0, 90), d=.04, font=f), at=at, rot=(0, 0, rot))
    block('ñ', (-1.35, 0, 0), 10, white(), black()); block('é', (-.05, -.1, 0), -6, black(), white()); block('あ', (1.3, .1, 0), 14, white(), black(), 'Jp'); block('ç', (-.72, .05, 1.16), -12, light(), black()); block('अ', (.68, .0, 1.16), 8, white(), black(), 'Hindi')
    group(can(.44, .34, black(), bev=.03), box(1.34, 1.34, .07, black(), (0, 0, .37), (0, 0, 45), bev=.02), can(.06, .05, white(), (0, 0, .4), bev=.01), tube([(0, 0, .43), (.5, -.35, .43), (.62, -.44, .25), (.63, -.45, -.1)], .018, white()), can(.05, .22, white(), (.63, -.45, -.3), bev=.01), at=(.0, 0, 2.31), rot=(4, -5, 8)); _slide(C.objects[-1], (0, 0, .2))


# ---- work
def mail():
    sh = [(-1.9, -1.2), (1.9, -1.2), (1.9, 1.15), (-1.9, 1.15)]
    group(slab(3.8, 2.4, .08, light(), (0, 0, 0), r=.1), flat([(-1.86, 1.16), (1.86, 1.16), (.14, 2.62), (-.14, 2.62)], .05, light(), (0, 0, 0), bev=.01), at=(0, .45, 1.28), rot=(84, 0, 0))
    _slide(group(slab(2.5, 3.0, .04, paper(), r=.03, bev=.008), words('Do you deliver', .3, black(), (-.95, 1.0, .025), (0, 0, 0), font='Serif', d=.004, bev=0, align='LEFT'), words('to Pune?', .3, black(), (-.95, .66, .025), (0, 0, 0), font='Serif', d=.004, bev=0, align='LEFT'), *[box(w, .03, .004, light(), (-.95 + w / 2, .3 - i * .17, .025), bev=0) for i, w in enumerate((1.9, 1.75, 1.84, 1.1))], at=(-.1, .1, 2.2), rot=(85, -4, 0)), (0, 0, .42), 8)
    group(flat([(-1.9, -1.2), (1.9, -1.2), (1.9, 1.15), (.1, -.12), (-.1, -.12), (-1.9, 1.15)], .1, white(), bev=.02), tube([(-1.85, -1.15, .06), (-.3, -.02, .08)], .012, light()), tube([(1.85, -1.15, .06), (.3, -.02, .08)], .012, light()), can(.3, .08, black(), (0, -.2, .05), bev=.035), ring(.2, .014, steel(), (0, -.2, .132)), at=(0, -.35, 1.28), rot=(84, 0, 0))


def meetings():
    can(2.05, .16, white(), (0, .1, 1.05), bev=.06); can(.18, 1.0, black(), (0, .1, .05)); can(.9, .08, black(), (0, .1, 0))
    for a in (200, 250, 290, 340, 60, 120): can(.4, .13, dark() if a % 20 else light(), (2.5 * cos(a), .1 + 2.1 * sin(a), .62), bev=.05); can(.06, .6, black(), (2.5 * cos(a), .1 + 2.1 * sin(a), 0), bev=.01)
    for a in (205, 335, 250): slab(.5, .66, .05, paper(), (1.45 * cos(a), .1 + 1.45 * sin(a), 1.25), (0, 0, a + 90), r=.03, bev=.01)
    for a in (180, 290, 20): turned([(.0001, 0), (.15, 0), (.17, .3), (.15, .3), (.14, .05), (.0001, .05)], black(), (1.4 * cos(a), .1 + 1.4 * sin(a), 1.21))
    can(.46, .2, black(), (0, .1, 1.21), bev=.07); ring(.3, .022, glow(), (0, .1, 1.412)); can(.09, .03, steel(), (0, .1, 1.4), bev=.01); g = bpy.data.materials['glow'].node_tree.nodes['Principled BSDF'].inputs['Emission Strength']; V['move'] = ('swing', 5, lambda u: setattr(g, 'default_value', 3.2 - 2.9 * u), [C.objects[-2]])


def documents():
    random.seed(5)
    for i in range(16): slab(2.7, 2.0, .09, [paper, paper, light, paper][i % 4](), (random.uniform(-.09, .09), .1 + random.uniform(-.09, .09), .06 + i * .098), (0, 0, random.uniform(-5, 5)), r=.03, bev=.01)
    sheet(2.66, 1.96, 'doc-land', (0, .1, 1.64), (0, 0, -4))
    _turn_by(group(can(.085, 1.5, black(), (0, 0, 0), (0, 90, 0), bev=.03), turned([(.08, 0), (.05, .2), (.0001, .34)], steel(), (1.5, 0, 0), (0, 90, 0)), can(.09, .07, steel(), (.55, 0, 0), (0, 90, 0), bev=.01), box(.5, .03, .03, steel(), (.3, 0, .1), bev=.01), at=(-.55, .1, 1.76), rot=(0, 0, 24)), (0, 0, -34), 8)
    group(slab(1.9, 2.5, .05, paper(), r=.03, bev=.01), sheet(1.86, 2.46, 'letter', (0, 0, .03)), at=(-1.8, -1.28, 1.22), rot=(76, 0, -14)); group(slab(1.5, 1.05, .05, paper(), r=.03, bev=.01), sheet(1.46, 1.02, 'sheet-sum', (0, 0, .03)), at=(1.95, -1.1, .54), rot=(74, 0, 20))


def research():
    for i, (w, d, h, m, a) in enumerate(((3.3, 2.1, .5, black, 3), (3.0, 1.95, .42, white, -5), (2.8, 1.9, .5, light, 6))):
        z = sum((.5, .42, .5)[:i]); box(w, d, h - .04, m(), (0, .3, z + h / 2), (0, 0, a), bev=.05); box(w - .04, d - .1, h - .14, paper(), (.06, .24, z + h / 2), (0, 0, a), bev=.01); 
    group(ring(.82, .09, black()), turned([(.0001, .1), (.3, .085), (.6, .045), (.78, 0), (.6, -.045), (.3, -.085), (.0001, -.1)], glass()), can(.1, 1.5, black(), (0, -.85, 0), (90, 0, 0), bev=.05), at=(.45, -1.55, 2.05), rot=(84, 24, 0)); _slide(C.objects[-1], (-.75, 0, .1), 9)


def connected_apps():
    can(1.05, .3, white(), (0, 0, 0), bev=.08); box(1.62, 1.5, 1.5, black(), (0, 0, 1.06), bev=.3, seg=10); words('X0', .68, white(), (0, -.76, 1.06), d=.03, bev=.004)
    face = {
        'cal': lambda c: [words('31', .46, c, (0, -.02, 0), (0, 0, 0), d=.03, bev=.003), box(.62, .1, .03, c, (0, .33, 0), bev=.01)],
        'doc': lambda c: [box(w, .07, .03, c, (-(.56 - w) / 2, .24 - i * .16, 0), bev=.01) for i, w in enumerate((.56, .56, .44, .3))],
        'tick': lambda c: [flat([(-.34, .02), (-.2, .16), (-.06, .02), (.26, .36), (.4, .22), (-.06, -.26)], .04, c, (-.02, -.05, 0), bev=.01, k=.9)],
        'sheet': lambda c: [box(.6, .035, .03, c, (0, y, 0), bev=.005) for y in (-.29, -.1, .1, .29)] + [box(.035, .6, .03, c, (x, 0, 0), bev=.005) for x in (-.29, -.02, .29)],
        'note': lambda c: [can(.24, .03, c, (0, 0, -.015), bev=.01), box(.07, .3, .05, c, (.2, -.22, 0), (0, 0, 45), bev=.01)],
        'talk': lambda c: [slab(.62, .42, .04, c, (0, .06, 0), r=.16, bev=.01), flat([(-.2, -.08), (0, -.08), (-.22, -.3)], .04, c, (0, 0, 0), bev=.005)],
    }
    for a, n, m, c in ((168, 'doc', white, black), (205, 'cal', black, white), (246, 'tick', white, black), (294, 'sheet', dark, white), (335, 'note', white, black), (12, 'talk', light, black)):
        x, y = 2.45 * cos(a), 2.1 * sin(a); t = a + 90 if 180 < a < 360 else (0 if a < 90 else 0); t = (t - 360) * .4 if t > 180 else t * .4
        tube([(.95 * cos(a), .95 * sin(a), .14), (1.5 * cos(a + 7), 1.4 * sin(a + 7), .05), (x * .86, y * .86, .1)], .05, black())
        o = group(box(1.0, 1.0, .4, m(), (0, 0, 0), bev=.16), group(*face[n](c()), at=(0, 0, .2)), at=(x, y, .52), rot=(56, 0, t))
        if n == 'tick': _slide(o, (0, 0, .34))


# ---- pictures & film
def pictures():
    def frame(w, h, t, m): return [box(w, .28, t, m, (0, 0, (h - t) / 2), bev=.09), box(w, .28, t, m, (0, 0, -(h - t) / 2), bev=.09), box(t, .28, h, m, ((w - t) / 2, 0, 0), bev=.09), box(t, .28, h, m, (-(w - t) / 2, 0, 0), bev=.09)]
    group(*frame(3.7, 3.5, .36, white()), *frame(3.05, 2.85, .1, steel()), box(3.2, .05, 3.0, mat('night', .004, .9), (0, .1, 0), bev=0), *[ball(.03, glow(), (x, .04, z)) for x, z in ((-1.1, .9), (-.7, 1.15), (.3, 1.2), (1.1, .5), (-1.25, .1), (.9, 1.0), (-1.0, -.7), (1.2, -.3))], at=(0, .55, 1.95), rot=(-6, 0, 0))
    was = set(C.objects); _moon((0, 0, 0), 1.12); _turn_by(group(*(set(C.objects) - was), at=(.15, -.1, 1.95)), (0, 0, 46), 9)
    tube([(-2.5, -.9, .1), (-1.3, -1.25, .13)], .09, white()); turned([(.0001, 0), (.1, .1), (.13, .3), (.09, .45)], black(), (-1.0, -1.34, .15), (0, -90, -16))


def posters():
    for x, a, t, z in ((-1.75, 'poster-sale', 10, 1.5), (1.8, 'poster-rain', -12, 1.4), (0, 'poster-raga', 0, 1.75)): group(slab(1.84, 2.3, .05, paper(), r=.02, bev=.01), sheet(1.82, 2.28, a, (0, 0, .03)), box(.5, .12, .2, black(), (0, 1.14, .02), bev=.03), at=(x, .5 if x else .9, z), rot=(90, 0, t)); hung = C.objects[-1]; tube([(x, .5 if x else .9, z + 1.2), (x, .5 if x else .9, 3.5)], .012, black())
    can(.17, 2.0, paper(), (-1.2, -.9, .17), (0, 90, 14), bev=.01); can(.178, .2, black(), (-.3, -.68, .17), (0, 90, 14), bev=.005)
    o = hung; at = o.location.copy(); V['move'] = ('swing', 7, lambda u: (setattr(o, 'rotation_euler', (math.radians(90), math.radians(5 * u), 0)), setattr(o, 'location', at + Vector((-1.95 * sin(5 * u), 0, 1.95 * (1 - cos(5 * u)))))), [o])


def photo_editing():
    group(slab(3.95, 2.72, .06, paper(), r=.05, bev=.01), sheet(3.7, 2.49, 'cutout', (0, 0, .035)), at=(-.35, .95, 1.5), rot=(80, -4, 6)); _slide(sheet(1.338, 1.526, 'jug', (1.3, -.55, .78), (86, 0, -7)), (-.3, 0, .28))
    for s in (-1, 1): group(ring(.3, .07, black(), (s * .32, -1.25, 0), k=(1, 1.25, 1)), flat([(s * .1, -.95), (-s * .12, 0), (-s * .2, 1.25), (s * .02, .1), (s * .22, -.85)], .05, steel(), bev=.01), at=(-.45, -1.3, .09), rot=(0, 0, -64 + s * 15), k=1.05)


def moving_pictures():
    """a ball that bounces: where it has been, paler the longer ago"""
    n, r = 10, .46; path = []
    for i in range(n):
        u = i / (n - 1); x = -2.9 + 5.8 * u; z = r + (2.7 * (1 - ((u - .18) / .36) ** 2) if u < .54 else 1.55 * (1 - ((u - .77) / .23) ** 2)); path.append((x, max(r, z)))
    o = [ball(r, black() if i == n - 1 else mat(f'then{i}', .78 - .6 * (i / n) ** 1.2, .5, .2), (x, (n - 1 - i) * .1, z)) for i, (x, z) in enumerate(path)]; _slide(o[-1], (0, 0, .7), 8)


def films():
    group(box(3.4, .18, 2.1, black(), (0, 0, 1.05), bev=.05), box(3.4, .2, .4, black(), (0, 0, 2.32), bev=.04), words('THE RAIN', .5, white(), (-.0, -.1, 1.45), d=.01, bev=0), words('SCENE 2     TAKE 3', .22, white(), (0, -.1, .9), d=.01, bev=0), box(3.0, .01, .02, white(), (0, -.095, 1.14), bev=0), box(3.0, .01, .02, white(), (0, -.095, .62), bev=0), words('DIRECTOR  YOU', .2, white(), (0, -.1, .38), d=.01, bev=0),
          *[flat([(-.2, -.2), (.1, -.2), (.3, .2), (0, .2)], .03, white(), (-1.35 + i * .62, -.1, 2.32), (90, 0, 0), bev=.002) for i in range(5)], at=(-.3, .0, .05), rot=(-5, 0, 8))
    _turn_by(group(box(3.4, .2, .4, black(), (1.7, 0, .2), bev=.04), *[flat([(-.0, -.2), (.3, -.2), (.1, .2), (-.2, .2)], .03, white(), (.35 + i * .62, -.1, .2), (90, 0, 0), bev=.002) for i in range(5)], at=(-2.0, -.2, 2.62), rot=(0, -17, 8)), (0, 17, 0), 8)
    disc = [(1.02 * cos(a), 1.02 * sin(a)) for a in range(0, 360, 4)]; holes = [[(.58 * cos(q * 72 + 18) + .24 * cos(a), .58 * sin(q * 72 + 18) + .24 * sin(a)) for a in range(0, 360, 12)] for q in range(5)]
    group(flat(disc, .06, steel(), (0, 0, .2), holes=holes, bev=.012), flat(disc, .06, steel(), (0, 0, -.2), holes=holes, bev=.012), can(.86, .32, black(), (0, 0, -.16), bev=.01), can(.16, .5, black(), (0, 0, -.25), bev=.02), at=(1.95, -.75, 1.03), rot=(84, 0, -24))


def characters():
    group(slab(2.9, 4.1, .07, white(), r=.16, bev=.015), slab(2.9, .95, .03, black(), (0, 1.58, .05), r=.16, bev=.005), words('RANI', .52, white(), (0, 1.62, .07), (0, 0, 0), d=.01, bev=0), words('Nº 1 OF YOUR CAST', .16, white(), (0, 1.25, .07), (0, 0, 0), d=.005, bev=0), words('Comes with her own voice', .15, black(), (0, -1.8, .04), (0, 0, 0), font='GeistM', d=.005, bev=0), slab(.5, .16, .1, light(), (0, 1.93, .03), r=.08), at=(0, .7, 2.12), rot=(84, 0, 0))
    _slide(_rickshaw((-.05, -.05, .44), -24, .98), (0, 0, .07), 4)
    for s in (-1, 1): box(.03, 1.3, 2.5, glass(), (s * 1.22, .0, 1.62), bev=.01)
    box(2.5, 1.3, .07, white(), (0, .0, .4), bev=.03); box(2.5, 1.3, .03, glass(), (0, 0, 2.86), bev=.01)


def video_editing():
    import os as _o
    def strip(n, x0_, a, arts):
        w = 1.25; L = n * w; hs = [[(hx + dx, s * .74 + dy) for dx, dy in ((-.07, -.06), (.07, -.06), (.07, .06), (-.07, .06))] for hx in [i * .25 + .125 for i in range(int(L / .25))] for s in (-1, 1)]
        o = [flat([(0, -.9), (L, -.9), (L, .9), (0, .9)], .05, black(), bev=.004, holes=hs)]
        for i, art in enumerate(arts): o.append(sheet(w - .1, 1.2, art, (i * w + w / 2, 0, .03)))
        return group(*o, at=x0_, rot=a)
    strip(2, (-2.75, .35, 1.25), (80, 0, 10), ['film-1', 'film-2']); strip(2, (.3, .85, 1.5), (80, -9, -6), ['film-3', 'film-4'])
    c = []
    for s in (-1, 1): c += [group(ring(.3, .07, steel(), (s * .32, -1.25, 0), k=(1, 1.25, 1)), flat([(s * .1, -.95), (-s * .12, 0), (-s * .2, 1.25), (s * .02, .1), (s * .22, -.85)], .05, steel(), bev=.01), at=(.55, -1.1, .1), rot=(0, 0, -62 + s * 14), k=1.25)]
    _both(_said(_turn_by, c[0], (0, 0, 9)), _said(_turn_by, c[1], (0, 0, -9)))


def subtitles():
    b = lambda: mat('tv', .68, .4, .4)
    box(3.9, 1.7, 2.75, b(), (0, .3, 1.75), bev=.3); [can(.09, .5, black(), (x, y, 0), bev=.02) for x in (-1.4, 1.4) for y in (-.2, .9)]
    slab(3.0, 2.3, .12, black(), (-.28, -.56, 1.78), (90, 0, 0), r=.34, bev=.05); sheet(2.72, 2.04, 'tv', (-.28, -.63, 1.78), (90, 0, 0), lit=True); _swap(sheet(2.72, 2.04, 'tv-hi', (-.28, -.632, 1.78), (90, 0, 0), lit=True), 'swing')
    for z in (2.5, 1.95): can(.17, .14, black(), (1.55, -.55, z), (90, 0, 0), bev=.03)
    for i in range(5): box(.36, .03, .04, black(), (1.55, -.56, 1.4 - i * .12), bev=.01)
    turned([(.42 * cos(a), .26 * sin(a)) for a in range(0, 91, 10)], black(), (.1, .3, 3.1)); [(tube([(.1, .3, 3.3), (.1 + x, .3, 3.3 + z)], .025, steel()), ball(.06, black(), (.1 + x, .3, 3.3 + z))) for x, z in ((-1.05, 1.1), (1.0, .95))]


def three_d():
    s = 1.35; c = (0, 0, 1.75); P = [(x, y, z) for x in (-s, s) for y in (-s, s) for z in (-s, s)]; g = []
    for p in P:
        g.append(box(.17, .17, .17, white(), p, bev=.02))
        for i in range(3):
            if p[i] < 0: q = list(p); q[i] = s; g.append(tube([p, tuple(q)], .022, black()))
    group(*g, at=c, rot=(0, 0, 28)); _turn_by(_chair(white(), (0, 0, .46), 28, .86), (0, 0, 360), 30, 'loop', 10)
    for d, r in (((1, 0, 0), (0, 90, 0)), ((0, -1, 0), (90, 0, 0)), ((0, 0, 1), (0, 0, 0))): o = Vector((-2.35, -1.2, .12)); e = o + Vector(d) * .8; tube([tuple(o), tuple(e)], .03, black()); turned([(.1, 0), (.0001, .26)], black(), tuple(e), r)


def make_it_again():
    """a tray of eggs, and the one that was made again"""
    box(5.5, 4.9, .3, light(), (0, .05, .18), bev=.13)
    for j in range(3):
        for i in range(3): x, y = (i - 1) * 1.66, 1.5 - j * 1.45; ring(.58, .11, light(), (x, y, .36)); o = ball(.64, black() if (i, j) == (1, 1) else white(), (x, y, .98), (1, 1, 1.28)); (i, j) == (1, 1) and _slide(o, (0, 0, .55), 8)
    V.update(high=32)


# ---- sound
def songs():
    box(4.1, 3.2, .5, white(), (0, .1, .42), bev=.12); [can(.18, .18, black(), (x, y, 0), bev=.04) for x in (-1.7, 1.7) for y in (-1.15, 1.35)]
    can(1.42, .08, steel(), (-.42, .1, .67), bev=.03); can(1.38, .06, rubber(), (-.42, .1, .75), bev=.015)
    for i in range(7): ring(.72 + i * .095, .008, black(), (-.42, .1, .812))
    _turn_by(group(can(.5, .02, white(), (0, 0, 0), bev=.005), can(.06, .05, steel(), (0, 0, .01), bev=.01), words('Gali Mein', .15, black(), (0, .22, .022), (0, 0, 0), d=.003, bev=0), *[box(w, .022, .004, black(), (0, y, .022), bev=0) for w, y in ((.5, -.2), (.34, -.28))], at=(-.42, .1, .81)), (0, 0, -360), 36, 'loop', 3); can(.3, .22, black(), (1.55, 1.1, .66), bev=.05); tube([(1.55, 1.1, .98), (1.5, .2, 1.0), (1.3, -.5, .96), (.72, -.75, .9)], .045, steel()); box(.2, .34, .12, black(), (.66, -.78, .88), (0, 0, -62), bev=.03)
    can(.13, .1, black(), (1.5, -1.05, .66), bev=.03); box(.12, .6, .05, black(), (1.75, -.35, .68), bev=.02);


def voices():
    p = [(.22, 0), (.24, .5), (.32, 1.1), (.52, 1.7), (.95, 2.25), (1.55, 2.62), (1.6, 2.6), (1.0, 2.18), (.58, 1.64), (.38, 1.06), (.28, .5), (.0001, .4)]
    _turn_by(group(turned(p, white()), ring(1.58, .05, black(), (0, 0, 2.62)), can(.27, .3, black(), (0, 0, -.1), bev=.05), at=(-.55, .1, 2.05), rot=(0, 78, -24)), (0, -5, 0), 6)
    can(.8, .12, black(), (.1, .2, 0), bev=.04); can(.07, 1.75, black(), (.1, .2, .05));


def clean_sound():
    can(.95, .12, black(), (0, .05, 0), bev=.04); can(.07, 3.05, steel(), (0, .05, .1), bev=.01); box(.62, .34, .14, black(), (0, .05, 3.13), (0, 0, -8), bev=.06)
    a = math.radians(-8); g = []
    tube_pts = [(1.42 * cos(t), 0, 1.5 * sin(t)) for t in range(-4, 185, 6)]; g.append(tube(tube_pts, .1, white())); g.append(tube([(1.33 * cos(t), 0, 1.41 * sin(t)) for t in range(30, 151, 6)], .09, black()))
    for s in (-1, 1): g += [can(.62, .34, white(), (s * 1.16, 0, -.08), (0, s * 90, 0), bev=.12), can(.56, .2, rubber(), (s * 1.02, 0, -.08), (0, s * 90, 0), bev=.08), can(.3, .04, black(), (s * 1.5, 0, -.08), (0, s * 90, 0), bev=.01)]
    _slide(group(*g, at=(0, .05, 1.72), rot=(0, 0, -18)), (0, 0, .16))


# ---- your computer
def _laptop(at, rot, k=1, art='laptop', hole=False):
    g = [slab(4.0, 2.6, .16, light(), (0, 0, .09), r=.2, bev=.05), slab(3.5, 1.2, .02, black(), (0, .42, .175), r=.06, bev=.004), slab(1.2, .7, .02, white(), (0, -.75, .175), r=.06, bev=.004)]
    g += [box(.25, .2, .03, dark(), (-1.55 + i * .282, .82 - j * .27, .19), bev=.012) for i in range(12) for j in range(4)]
    return group(*g, group(slab(4.0, 2.65, .1, light(), (0, 1.33, 0), r=.2, bev=.04), slab(3.86, 2.5, .03, black(), (0, 1.33, .045), r=.14, bev=.005), sheet(3.66, 2.3, art, (0, 1.33, .064), lit=True), at=(0, 1.28, .16), rot=(78, 0, 0)), at=at, rot=rot, k=k)


def computer():
    _laptop((-.1, .2, 0), (0, 0, 10)); _slide(group(*_cursor((0, 0, 0), .55, black()), at=(-1.55, -.75, 1.75)), (.62, 0, .3), 8)


def _cursor(at, k, m, rot=(90, 0, 0)):
    p = [(0, 0), (0, -2.0), (.48, -1.58), (.82, -2.3), (1.16, -2.14), (.84, -1.46), (1.46, -1.42)]; return [flat([(x * 1.0, y) for x, y in p], .3, m, at, rot, bev=.06, k=k)]


def files():
    d = lambda: mat('folder', .1, .6, bump=.08, scale=60)
    flat([(-1.9, -1.3), (1.9, -1.3), (1.9, 1.15), (.1, 1.15), (-.15, 1.5), (-1.75, 1.5), (-1.9, 1.35)], .1, d(), (0, .7, 1.36), (82, 0, 0), bev=.03)
    for i, (x, t) in enumerate(((-.9, 6), (.85, -5), (-.1, 2))): o = slab(2.3, 2.5, .03, paper(), (x * .7, .5 - i * .14, 1.75 + .05 * i), (84, t, 0), r=.04, bev=.006); i == 1 and _slide(o, (0, 0, .17))
    flat([(x, y) for x, y in ((-1.95, -1.25), (1.95, -1.25), (2.05, .95), (-2.05, .95))], .1, d(), (0, -.5, 1.22), (72, 0, 0), bev=.04); slab(1.1, .36, .03, white(), (-1.2, -.62, 1.75), (72, 0, 0), r=.05, bev=.005)


def on_your_screen():
    slab(3.3, 1.25, .5, white(), (-.45, .3, .72), (90, 0, 6), r=.4, bev=.12); words('Save', .62, black(), (-.5, .03, .74), (90, 0, 6), d=.03); r = ring(1.0, .06, black(), (-.45, -.05, .78), (90, 0, 6), (1.95, .86, 1), part=.998); V['move'] = ('swing', 12, lambda u: setattr(r.data, 'bevel_factor_end', 1 - .96 * u), [r])
    _cursor((.95, -.35, 2.95), 1.2, black(), (90, 8, 0))


def from_your_phone():
    _laptop((1.05, .95, 0), (0, 0, -16), .78); group(slab(1.5, 2.9, .2, black(), r=.28, bev=.05), sheet(1.36, 2.74, 'phone-ask', (0, 0, .105), lit=True), at=(-1.65, -.5, 1.48), rot=(82, 0, 16))
    _slide(C.objects[-1], (0, 0, .22)); tube([(-1.4, -.45, .12), (-.9, -1.3, .05), (.2, -1.5, .05), (.9, -1.1, .05), (.55, -.45, .05), (.9, .0, .08)], .045, black())


# ---- code
def fix_code():
    gl = [(.0001, 0), (1.1, 0), (1.22, .08), (1.25, .3), (1.25, 2.1), (1.12, 2.45), (.95, 2.6), (.95, 2.8), (.9, 2.8), (.9, 2.58), (1.06, 2.42), (1.19, 2.1), (1.19, .3), (1.14, .12), (.0001, .1)]
    group(turned(gl, glass(), soft=8), can(1.05, .34, steel(), (0, 0, 2.7), bev=.05), at=(-.85, .25, 0)); b = group(ball(.52, black(), (0, 0, .5), (1.25, .95, .8)), ball(.3, dark(), (.72, 0, .46)), tube([(-.5, 0, .88), (.5, 0, .9)], .012, light()), *[tube([(x, s * .35, .5), (x * 1.3, s * .72, .62), (x * 1.6, s * .95, .08)], .04, black()) for x in (-.35, 0.02, .38) for s in (-1, 1)], *[tube([(.9, s * .1, .6), (1.15, s * .2, .9), (1.3, s * .32, .95)], .022, black()) for s in (-1, 1)], at=(-.9, .2, .12), rot=(0, 0, -62), k=.84); _turn_by(b, (0, 0, 26), 8)
    w = [(-.16, -1.2), (.16, -1.2), (.16, .7), (.42, .95), (.42, 1.45), (.17, 1.2), (-.17, 1.2), (-.42, 1.45), (-.42, .95), (-.16, .7)]; flat(w, .14, steel(), (-.9, -1.6, .09), (0, 0, 78), bev=.03, k=.8)


def new_projects():
    for at, s, m in (((-1.3, .2, 0), 1.0, white), ((-.25, .2, 0), 1.0, light), ((.8, .2, 0), 1.0, white), ((-.78, .2, 1.02), 1.0, black), ((.28, .2, 1.02), 1.0, white)): box(s, s, s, m(), (at[0], at[1], at[2] + s / 2), (0, 0, random.uniform(-4, 4)), bev=.08)
    box(.2, .2, 4.3, black(), (2.15, .6, 2.15), bev=.02); box(1.0, 1.0, .2, black(), (2.15, .6, .1), bev=.04); box(3.9, .18, .18, black(), (.75, .6, 4.15), bev=.02); tube([(2.15, .6, 4.75), (-1.0, .6, 4.24)], .02, black()); tube([(2.15, .6, 4.75), (2.6, .6, 4.24)], .02, black()); box(.2, .2, .7, black(), (2.15, .6, 4.5), bev=.02)
    _turn_by(group(tube([(0, 0, 0), (0, 0, -.35)], .018, black()), ring(.1, .03, steel(), (0, 0, -.42), (90, 0, 0)), *[tube([(0, 0, -.5), (x, y, -.85)], .012, black()) for x in (-.4, .4) for y in (-.4, .4)], box(1, 1, .9, steel(), (0, 0, -1.3), (0, 0, 9), bev=.08), at=(-.25, .6, 4.1), rot=(0, 4, 0)), (0, -8, 0), 8)


def designs():
    for i, (art, z) in enumerate((('ui-wire', 0), ('ui-grey', 1), ('ui-final', 2))): o = group(slab(2.5, 3.2, .09, white(), r=.16, bev=.02), sheet(2.4, 3.1, art, (0, 0, .05)), at=(-1.25 + i * .95, .95 - i * .62, 1.75 + i * .08), rot=(84, 0, 34)); i == 1 and _slide(o, (0, 0, .2))


def pull_requests():
    m = black(); tube([(-2.6, .2, .9), (2.6, .2, .9)], .11, m); tube([(-1.7, .2, .9), (-1.2, .2, 1.2), (-1.0, .2, 2.4), (-.5, .2, 2.75), (.2, .2, 2.75), (.75, .2, 2.5), (1.0, .2, 1.6), (1.45, .2, .98)], .11, white())
    for x, z, c in ((-2.3, .9, m), (-1.7, .9, m), (-.15, .9, m), (-.75, 2.68, white())): ball(.27, c, (x, .2, z))
    for x in (-2.3, -.15, 1.55): can(.05, .9, steel(), (x, .2, 0), bev=.01); can(.3, .06, steel(), (x, .2, 0), bev=.02)
    ball(.44, black(), (1.6, .2, .96)); ball(.27, white(), (.1, .2, 2.77)); way = [(-1.45, 1.0), (-1.2, 1.2), (-1.08, 1.8), (-1.0, 2.4), (-.75, 2.68), (-.15, 2.77), (.1, 2.77)][::-1]; o = ball(.17, black(), (.1, -.14, 2.77)); V['move'] = ('swing', 9, lambda u: setattr(o, 'location', (lambda k, f: (way[k][0] * (1 - f) + way[min(k + 1, 6)][0] * f, -.14, way[k][1] * (1 - f) + way[min(k + 1, 6)][1] * f))(int(u * 6), u * 6 % 1)), [o])
    flat([(-.34, .02), (-.2, .16), (-.06, .02), (.26, .36), (.4, .22), (-.06, -.26)], .1, black(), (.1, -.1, 3.4), (90, 0, 0), bev=.02, k=1.1)


def standing_jobs():
    for s in (-1, 1): box(5.0, .14, .4, dark(), (0, s * .75 + .2, .78), bev=.06); [can(.07, .6, black(), (x, s * .75 + .2, 0), bev=.01) for x in (-2, 0, 2)]
    for i in range(13): can(.13, 1.36, steel(), (-2.3 + i * .385, .88, .82), (90, 0, 0), bev=.02)
    box(4.9, 1.2, .05, rubber(), (0, .2, .99), bev=.01)
    for x, m, c in ((-2.0, light, 0), (1.1, white, 1), (2.15, white, 1)):
        box(.74, .74, .74, m(), (x, .15, 1.4), bev=.07)
        if c: flat([(-.34, .02), (-.2, .16), (-.06, .02), (.26, .36), (.4, .22), (-.06, -.26)], .04, black(), (x - .02, -.235, 1.37), (90, 0, 0), bev=.01, k=.62)
    _slide(group(box(1.7, 1.9, 1.55, white(), (-.45, .2, 1.75), bev=.14), words('MON', .42, black(), (-.45, -.76, 1.85), d=.02)), (0, 0, .3))


def terminal():
    b = lambda: mat('crt', .62, .5, .3)
    box(3.3, 1.9, 2.6, b(), (-.35, .75, 1.75), (0, 0, 0), bev=.2); box(2.0, 1.6, .5, b(), (-.35, .75, .25), bev=.1); slab(2.75, 2.05, .1, black(), (-.35, -.21, 1.85), (90, 0, 0), r=.2, bev=.04); sheet(2.55, 1.86, 'crt', (-.35, -.27, 1.85), (90, 0, 0), lit=True); _swap(sheet(2.55, 1.86, 'crt-off', (-.35, -.272, 1.85), (90, 0, 0), lit=True), 'tick', 1.2)
    g = [box(3.3, 1.15, .2, b(), (0, 0, .12), bev=.06)] + [box(.23, .2, .12, black() if (i + j) % 5 == 0 else white(), (-1.42 + i * .258, .36 - j * .25, .27), bev=.035) for i in range(12) for j in range(3)] + [box(1.5, .2, .12, white(), (0, -.4, .27), bev=.035)]
    group(*g, at=(-.45, -1.25, 0), rot=(5, 0, 0))


def translate_your_app():
    for x, y, t, a in ((-1.75, .7, 16, 'hello-hi'), (0, 1.0, 0, 'hello-en'), (1.75, .7, -16, 'hello-ar')): group(slab(1.62, 3.1, .2, black(), r=.28, bev=.05), sheet(1.48, 2.94, a, (0, 0, .105), lit=True), at=(x, y, 1.62 if x else 2.0), rot=(84, 0, t)); x or _slide(C.objects[-1], (0, 0, .3))
    can(1.0, .38, white(), (0, 1.0, 0), bev=.06)


def small_apps():
    turned([(.0001, 0), (1.25, 0), (1.3, .08), (1.2, .3), (.95, 1.15), (1.0, 1.25), (.0001, 1.25)], black(), (-.55, .3, 0)); can(.34, .1, steel(), (-.55, -.8, .7), (76, 0, 0), bev=.03); _turn_by(box(.5, .12, .12, steel(), (-.55, -.92, .72), bev=.03), (0, 180, 0), 10, 'loop', 2.4)
    turned([(1.0, -1.02), (1.32, -.62), (1.46, 0), (1.32, .62), (1.0, 1.02), (.97, .99), (1.27, .6), (1.41, 0), (1.27, -.6), (.97, -.99)], glass(), (-.55, .3, 2.25), soft=10); can(1.06, .26, black(), (-.55, .3, 3.22), bev=.08); can(.16, .2, steel(), (-.55, .3, 3.46), bev=.05)
    random.seed(12)
    for i in range(46):
        a, r, z = random.uniform(0, 360), random.uniform(0, .92), 1.42 + random.uniform(0, 1.05); box(.4, .4, .4, [white, black, light, white, steel][i % 5](), (-.55 + r * cos(a), .3 + r * sin(a) * .9, z), (random.uniform(0, 90),) * 3, bev=.1)
    for x, y, m, r in ((.75, -1.3, white, 20), (-1.75, -1.15, black, 50)): box(.44, .44, .44, m(), (x, y, .23), (0, 0, r), bev=.1)


def your_servers():
    box(2.9, 1.7, 3.75, black(), (0, .5, 1.95), bev=.1); [can(.14, .1, steel(), (x, y, 0)) for x in (-1.2, 1.2) for y in (-.1, 1.1)]
    box(2.5, .04, 3.35, mat('hole', .002, .9), (0, -.35, 1.95), bev=.01)
    for z, o in ((.52, 0), (.98, 0), (2.75, 0), (3.21, 0)):
        box(2.42, .3, .38, dark(), (0, -.42, z), bev=.04); [ball(.035, glow(), (-1.05 + i * .14, -.575, z)) for i in range(3 if z < 3 else 2)]; [box(.05, .02, .22, black(), (.15 + i * .11, -.575, z), bev=.005) for i in range(9)]
    was = set(C.objects)
    box(2.36, 1.5, .1, steel(), (0, -1.0, 1.5), bev=.02); box(2.42, .1, .74, white(), (0, -1.78, 1.82), bev=.04); [tube([(s * 1.02, -1.83, 1.64), (s * 1.02, -2.0, 1.66), (s * 1.02, -2.0, 1.98), (s * 1.02, -1.83, 2.0)], .035, black()) for s in (-1, 1)]; [box(.06, .02, .4, black(), (-.5 + i * .11, -1.835, 1.82), bev=.005) for i in range(10)]
    [box(.05, 1.4, .5, steel(), (s * 1.15, -1.0, 1.72), bev=.01) for s in (-1, 1)]; [box(.34, .9, .34, black(), (-.75 + i * .5, -1.1, 1.74), bev=.04) for i in range(4)]
    _slide(group(*(set(C.objects) - was)), (0, .8, 0), 8)


# ---- the two creatures on the page about the Wall
def m_owl():
    f = mat('feather', .07, .95, bump=.5, scale=26, sheen=.5); g = mat('down', .55, .95, bump=.5, scale=30, sheen=.4)
    ball(1.25, f, (0, 0, 1.45), (1, .92, 1.12)); ball(1.0, g, (0, -.42, 1.2), (.82, .82, 1.0))
    for i in range(4):
        for j in range(5 - i % 2): a = (j - 2 + (i % 2) * .5) * 17; tube([(.95 * sin(a) - .1, -1.28 * cos(a) + .06 + abs(a) * .002, .78 + i * .3), (.95 * sin(a), -1.36 * cos(a) + .06, .7 + i * .3), (.95 * sin(a) + .1, -1.28 * cos(a) + .06, .78 + i * .3)], .022, dark())
    for x in (-1, 1):
        ball(.5, white(), (x * .46, -.93, 2.12), (1, .42, 1)); ball(.3, black(), (x * .44, -1.1, 2.08), (1, .35, 1)); ball(.07, white(), (x * .44 + .1, -1.2, 2.2)); box(.95, .2, .24, f, (x * .5, -1.06, 2.5), (0, x * 20, 0), bev=.1)
        ball(.75, f, (x * 1.12, .0, 1.35), (.34, .75, 1.15), (0, x * 12, 0)); turned([(.0001, .62), (.28, 0)], f, (x * .72, -.1, 2.42), (0, x * 22, 0))
        for d in (-.16, 0, .16): ball(.15, light(), (x * .5 + d, -1.05, .1), (.6, 1.2, .7))
    turned([(.0001, .42), (.17, .02), (.0001, 0)], light(), (0, -1.08, 1.95), (118, 0, 0))
    group(can(.72, .06, black(), bev=.02), can(.46, .62, black(), (0, 0, .03), bev=.04, r2=.5), can(.47, .13, white(), (0, 0, .07), bev=.005), at=(.05, .05, 2.78), rot=(-4, 7, 0))
    group(turned([(.0001, 0), (.3, 0), (.36, .1), (.38, .62), (.34, .62), (.32, .14), (.0001, .1)], white()), can(.33, .02, mat('tea', .05, .2, 1), (0, 0, .5), bev=.005), ring(.17, .045, white(), (.42, 0, .32), (90, 0, 0)), at=(1.75, -1.0, 0))


def m_frog():
    g = mat('frog', .62, .35, .5); d = mat('frog2', .8, .4, .4)
    ball(1.2, g, (0, 0, 1.0), (1.12, .95, .84)); ball(1.0, d, (0, -.4, .82), (.98, .75, .74))
    for x in (-1, 1):
        ball(.42, g, (x * .58, -.3, 1.95)); ball(.31, white(), (x * .6, -.48, 2.02)); ball(.18, black(), (x * .58, -.7, 2.04)); ball(.05, white(), (x * .58 + .07, -.86, 2.12))
        ball(.62, g, (x * 1.15, .1, .5), (.62, 1.15, .78), (0, 0, x * -14))
        for a in (-28, 0, 28): ball(.17, g, (x * .98 + .3 * sin(a), -.78 - .2 * cos(a), .08), (.7, 1.4, .5), (0, 0, -a))
    q = lambda a: 1.34 - .2 * cos(a * 1.15); tube([(1.2 * 1.12 * math.sqrt(max(0, 1 - ((q(a) - 1.0) / 1.008) ** 2)) * sin(a), -1.2 * .95 * math.sqrt(max(0, 1 - ((q(a) - 1.0) / 1.008) ** 2)) * cos(a), q(a)) for a in range(-62, 63, 4)], .035, black())
    for x in (-1, 1): flat([(0, 0), (x * .42, .2), (x * .42, -.2)], .1, black(), (0, -1.28, .45), (90, 0, 0), bev=.03)
    ball(.1, black(), (0, -1.32, .45))


# ---- pictures for the page about 3D, and the one about pictures
def _lamp():
    arch = [(.55, 0, z / 10) for z in range(1, 25, 3)] + [(-.05 + .6 * cos(q), 0, 2.45 + .6 * sin(q)) for q in range(0, 181, 15)] + [(-.65, 0, 2.3)]
    shade = turned([(.16, .62), (.34, .6), (.62, .47), (.86, .25), (1.0, 0), (.97, 0), (.83, .23), (.6, .44), (.33, .57), (.16, .59)], mat('shade', .012, .1, 1), soft=8)
    return [can(1.0, .13, steel(), bev=.05), can(.11, .1, steel(), (.55, 0, .12), bev=.03), tube(arch, .052, steel()), can(.19, .34, steel(), (-.65, 0, 2.06), bev=.05), group(shade, at=(-.65, 0, 1.52)), ball(.23, glow(), (-.65, 0, 1.72))]


def m_lamp():
    _lamp(); V.update(side=-8, high=11)


# ---- the morning of the day page: the lamp among everything else on the table, and the lamp alone; both from the same spot
def day_clean():
    _lamp(); V.update(side=-8, high=11, room=.58)


def day_table():
    was = set(C.objects); wood = mat('table', .10, .45, .3); wall = mat('wall', .30, .95)
    box(16, 7, .3, wood, (0, .6, -.16), bev=.03); [box(16, .012, .01, mat('gap', .01, .9), (0, y, -.008), bev=0) for y in (-2.1, -1.2, -.2, 1.0, 2.2)]; box(40, .2, 20, wall, (0, 4.3, 4), bev=0)
    for i, (x, y, z, c, r) in enumerate(((1.9, 1.35, .34, dark, 5), (1.75, 1.2, .26, paper, -7), (1.7, 1.15, .3, light, 9), (1.45, 1.05, .22, black, -3))): h = sum((.34, .26, .3, .22)[:i]); box(x, y, z, c(), (2.55, .9, h + z / 2), (0, 0, r), bev=.03); box(x - .06, y - .03, z - .07, paper(), (2.57, .87, h + z / 2), (0, 0, r), bev=.01)
    group(turned([(.0001, 0), (.3, 0), (.36, .1), (.38, .72), (.34, .72), (.32, .14), (.0001, .1)], white(), soft=4), can(.33, .02, mat('tea', .05, .2, 1), (0, 0, .6), bev=.005), ring(.19, .05, white(), (.44, 0, .38), (90, 0, 0)), at=(2.15, -.75, 0), rot=(0, 0, -30), k=1.15)
    group(box(1.7, 1.3, 1.25, light(), (0, 0, .63), bev=.02), flat([(-.85, -.3), (.85, -.3), (.85, .3), (-.85, .3)], .03, paper(), (0, -.95, 1.2), (28, 0, 0), bev=.005), box(.24, 1.32, 1.27, paper(), (0, 0, .635), bev=.01), words('LAMPS', .34, black(), (-.02, -.66, .5), d=.004, bev=0), at=(-2.75, 1.1, 0), rot=(0, 0, 16))
    tube([(-2.0, -1.5, .05), (-1.6, -1.1, .05), (-2.2, -.7, .05), (-3.0, -.9, .05), (-3.1, -1.5, .05), (-2.5, -1.9, .06), (-1.8, -1.6, .1), (-1.9, -1.0, .1), (-2.7, -.6, .08), (-3.4, -1.2, .05), (-4.6, -1.0, .05)], .04, black())
    group(ring(.3, .12, paper(), (0, 0, .1), k=(1, 1, 1.5)), ring(.24, .05, dark(), (0, 0, .1)), at=(1.45, -1.75, 0))
    group(ball(.42, paper(), (0, 0, .4), (1.2, .95, .85)), ball(.29, paper(), (-.3, 0, .85)), turned([(.0001, .2), (.12, 0)], dark(), (-.56, 0, .82), (0, -90, 0)), ball(.035, black(), (-.42, -.2, .94)), ball(.24, paper(), (.42, 0, .52), (1, .7, .7), (0, -30, 0)), at=(3.35, -1.2, 0), rot=(0, 0, 22))
    for i, r in enumerate((14, -9)): slab(1.1, 1.5, .012, white(), (-1.0 - i * .25, -1.75 + i * .2, .012 + i * .014), (0, 0, r), r=.01, bev=.002)
    for o in set(C.objects) - was: o['far'] = 1
    day_clean()


def m_title():
    words('MANGO', 1.5, steel(), (0, 0, .62), (90, 0, 0), d=.7, bev=.07); ball(.34, steel(), (1.9, -1.1, .34)); ball(.2, black(), (-1.8, -1.2, .2)); V.update(side=-16, high=12)


def m_bottle():
    box(1.9, .95, 2.1, glass(), (0, 0, 1.06), bev=.16); box(1.6, .68, 1.35, mat('scent', .03, .05, 1), (0, 0, .85), bev=.1); can(.28, .25, steel(), (0, 0, 2.1)); box(.8, .7, .8, black(), (0, 0, 2.72), bev=.07); slab(1.1, .55, .02, white(), (0, -.49, 1.0), (90, 0, 0), r=.03, bev=.004); words('No. 4', .26, black(), (0, -.505, 1.0), font='Serif', d=.005, bev=0); V.update(side=18)


def m_coins():
    random.seed(7)
    for i in range(60): r = abs(random.gauss(0, 1.05)); a = random.uniform(0, 360); can(.3, .07, [steel, white, steel][i % 3](), (r * cos(a), r * sin(a), max(.02, .75 - r * .45) * random.uniform(.2, 1)), (random.uniform(-28, 28), random.uniform(-28, 28), 0), bev=.02)
    for i in range(16): can(.3, .07, [steel, white, steel][i % 3](), (random.gauss(0, .3), random.gauss(0, .2), 1.1 + i * .22), (random.uniform(0, 180), random.uniform(0, 180), 0), bev=.02)
    pass


def p_cup():
    turned([(.0001, .0), (2.0, .0), (2.1, .06), (1.6, .12), (.9, .1), (.0001, .1)], white()); turned([(.0001, .1), (.7, .1), (.8, .18), (1.25, .8), (1.42, 1.5), (1.38, 1.52), (1.18, .84), (.0001, .6)], white()); can(1.33, .05, mat('tea2', .02, .05, 1), (0, 0, 1.3), bev=.01); tube([(1.3, 0, 1.3), (1.95, 0, 1.25), (1.9, 0, .7), (1.15, 0, .55)], .1, white())
    group(box(1.0, .8, .75, white(), (0, 0, .4), bev=.03), flat([(-.62, 0), (.62, 0), (0, .55)], .95, black(), (0, .0, .77), (90, 0, 0), bev=.02), box(.22, .03, .4, black(), (-.15, -.41, .24), bev=.01), box(.2, .03, .2, glow(), (.25, -.41, .42), bev=.01), box(.16, .16, .5, light(), (.3, .1, 1.15), bev=.02), box(1.5, 1.2, .1, light(), (0, 0, .02), bev=.04), at=(-.1, .05, 1.36), rot=(0, 3, 14))


def p_bulb():
    turned([(.42, 0), (.44, .5), (.62, .95), (1.1, 1.55), (1.3, 2.2), (1.15, 2.85), (.7, 3.3), (.0001, 3.48), (.0001, 3.44), (.68, 3.26), (1.11, 2.82), (1.26, 2.2), (1.06, 1.58), (.58, .97), (.4, .5), (.38, 0)], glass(), (0, 0, .62), soft=10)
    [ring(.43, .05, steel(), (0, 0, .2 + i * .13)) for i in range(4)]; can(.4, .66, steel(), (0, 0, 0), bev=.08)
    can(1.17, .02, mat('water', .8, .05), (0, 0, 3.12), bev=.005)
    b = black(); fin = mat('fin', .06, .5)
    group(ball(.4, b, (0, 0, 0), (1.35, .72, .95)), ball(.11, white(), (-.33, -.22, .12)), ball(.055, black(), (-.37, -.31, .12)),
          flat([(0, .06), (.3, .42), (.72, .5), (.55, .12), (.6, 0), (.55, -.12), (.72, -.5), (.3, -.42), (0, -.06)], .05, fin, (.48, 0, 0), (90, 0, 0), bev=.02),
          flat([(-.28, 0), (.3, 0), (.22, .22), (.02, .36)], .05, fin, (0, 0, .3), (90, 0, 0), bev=.02), flat([(-.05, 0), (.15, 0), (.28, -.28)], .05, fin, (-.02, -.1, -.3), (80, 0, 0), bev=.02), at=(-.2, -.1, 2.4), rot=(0, 8, 24), k=.92)
    for x, z, r in ((-.72, 2.66, .05), (-.66, 2.82, .035), (-.76, 2.95, .045)): ball(r, steel(), (x, -.3, z))


def p_moon():
    _chair(mat('wood', .02, .3, .5), (-1.3, 0, 0)); _moon((.95, -.1, 4.35), 1.35)
    tube([(.95, -.1, 3.02), (.9, -.16, 2.7), (.55, -.3, 2.2), (-.1, -.5, 1.55), (-.66, -.62, 1.15)], .014, black()); ring(.085, .02, black(), (-.68, -.6, 1.06), (0, 0, 0))


SCENES = {k.replace('_', '-'): v for k, v in list(globals().items()) if getattr(v, '__module__', '') == '__main__' and getattr(v, '__name__', '') == k and not k.startswith('_')}
SCENES['3d'] = SCENES.pop('three-d')
if __name__ == '__main__':
    if len(sys.argv) < 3: print(' '.join(SCENES)); sys.exit()
    name, out = sys.argv[1:3]; W = int(sys.argv[3]) if len(sys.argv) > 3 else 1200; spp = int(sys.argv[4]) if len(sys.argv) > 4 else 48
    random.seed(1); SCENES[name](); shoot(out, W, round(W * 5 / 6), spp, **V)
