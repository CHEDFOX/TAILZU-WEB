/* A white model town, and one day in it. Everything is placed by s, how far down the page you are: whole numbers are the stops. */
import {
  Scene,
  PerspectiveCamera,
  Group,
  Mesh,
  InstancedMesh,
  BoxGeometry,
  CylinderGeometry,
  SphereGeometry,
  ConeGeometry,
  CircleGeometry,
  RingGeometry,
  PlaneGeometry,
  BufferGeometry,
  Float32BufferAttribute,
  MeshLambertMaterial,
  MeshBasicMaterial,
  ShadowMaterial,
  HemisphereLight,
  DirectionalLight,
  Color,
  Vector3,
  Matrix4,
  Quaternion,
  Euler,
  CatmullRomCurve3,
  Fog,
  CanvasTexture,
  TubeGeometry,
  mergeGeometries,
} from "../vendor/three.js";
import { buildHead, gl, texOf } from "../x0/head.js";
import { SHAPE } from "../x0/shape.js";
import { cl, seg, ez, DIGIT } from "../x0/screen.js";
import { buildSigns, poseSign } from "./signs.js";
const TAU = Math.PI * 2,
  V = (x, y, z) => new Vector3(x, y, z),
  ss = (a, b, v) => {
    v = cl((v - a) / (b - a));
    return v * v * (3 - 2 * v);
  },
  mix = (a, b, k) => a + (b - a) * k,
  back = (k) => {
    k = cl(k);
    const c = 1.7;
    return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2);
  };
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

const tint = (g, c, foot = 0) => {
  const p = g.attributes.position,
    a = [];
  for (let i = 0; i < p.count; i++) {
    const k = foot && p.getY(i) < 0.02 ? c * (1 - foot) : c;
    a.push(k, k, k);
  }
  g.setAttribute("color", new Float32BufferAttribute(a, 3));
  g.deleteAttribute("uv");
  return g.index ? g.toNonIndexed() : g;
};
const box = (w, h, d, x, y, z, c = 1, foot = 0) => {
  const g = new BoxGeometry(w, h, d);
  g.translate(x, y + h / 2, z);
  return tint(g, c, foot);
};
const cyl = (a, b, h, x, y, z, c = 1, n = 24) => {
  const g = new CylinderGeometry(a, b, h, n);
  g.translate(x, y + h / 2, z);
  return tint(g, c);
};
const ball = (r, x, y, z, c = 1) => {
  const g = new SphereGeometry(r, 20, 14);
  g.translate(x, y, z);
  return tint(g, c);
};
const gable = (w, h, d, y, c = 1) => {
  const a = w / 2,
    b = d / 2,
    P = [
      [-a, y, b],
      [a, y, b],
      [0, y + h, b],
      [-a, y, -b],
      [a, y, -b],
      [0, y + h, -b],
    ],
    F = [0, 1, 2, 4, 3, 5, 1, 4, 5, 1, 5, 2, 3, 0, 2, 3, 2, 5],
    v = [];
  F.forEach((i) => v.push(...P[i]));
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(v, 3));
  g.computeVertexNormals();
  return tint(g, c);
};
const merge = (l) => {
  l.forEach((g) => g.deleteAttribute("uv"));
  return mergeGeometries(l);
};

let W = null;
function build() {
  if (W !== null) return W;
  const G = gl();
  if (!G) return (W = false);
  const S = new Scene(),
    C = new PerspectiveCamera(24, 1, 0.1, 200);
  W = { ...G, S, C };
  const mat = new MeshLambertMaterial({ vertexColors: true, toneMapped: false }),
    flat = (c) => new MeshBasicMaterial({ color: new Color(c, c, c), toneMapped: false });
  W.mat = mat;
  S.fog = new Fog(0xffffff, 24, 60);
  W.hemi = new HemisphereLight(0xffffff, 0xd2d2d2, 2.35);
  S.add(W.hemi);
  const sun = (W.sun = new DirectionalLight(0xffffff, 1.9));
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.03;
  sun.shadow.radius = 5;
  const c = sun.shadow.camera;
  c.left = c.bottom = -15;
  c.right = c.top = 15;
  c.near = 1;
  c.far = 80;
  S.add(sun, sun.target);
  const floor = (W.floor = new Mesh(new PlaneGeometry(260, 160), new ShadowMaterial({ opacity: 0.2, toneMapped: false })));
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(20, 0, 0);
  floor.receiveShadow = true;
  S.add(floor);
  const add = (g, x, z, born, o = {}) => {
    const m = new Mesh(g, mat);
    m.position.set(x, 0, z);
    m.rotation.y = o.r || 0;
    m.castShadow = m.receiveShadow = true;
    m.userData = { born, k: o.k || 1 };
    S.add(m);
    W.grow.push(m);
    return m;
  };
  W.grow = [];
  W.win = [];
  const win = (m, x, y, z, r = 0, w = 0.2, h = 0.28, lamp = 1) =>
    W.win.push({ m, l: new Matrix4().compose(V(x, y, z), new Quaternion().setFromEuler(new Euler(0, r, 0)), V(w, h, 1)), y, col: 0, lit: rnd() < 0.6 * lamp, at: rnd() });

  /* the road from the bakery to the hotel */
  const P = (W.path = new CatmullRomCurve3(
    [
      [-9, 2.6],
      [-3, 2.3],
      [0.4, 2],
      [4, 2.5],
      [7.4, 3.6],
      [11, 2.7],
      [14.2, 0.9],
      [17, 0.2],
    ].map(([x, z]) => V(x, 0, z)),
    false,
    "centripetal",
  ));
  const ribbon = (a, b, w, y, n = 160) => {
    const v = [],
      f = [];
    for (let i = 0; i <= n; i++) {
      const u = a + ((b - a) * i) / n,
        p = P.getPointAt(u),
        t = P.getTangentAt(u);
      for (const s of [-1, 1]) v.push(p.x - (t.z * w * s) / 2, y, p.z + (t.x * w * s) / 2);
      if (i < n) f.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3);
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(v, 3));
    g.setAttribute(
      "normal",
      new Float32BufferAttribute(
        v.map((_, i) => (i % 3 === 1 ? 1 : 0)),
        3,
      ),
    );
    g.setIndex(f);
    return g;
  };
  W.roadMat = new MeshLambertMaterial({ color: 0xdedee0, toneMapped: false });
  W.road = new Mesh(ribbon(0, 1, 1.05, 0.012), W.roadMat);
  W.road.receiveShadow = true;
  S.add(W.road);
  W.u0 = 0.345;
  W.line = new Mesh(ribbon(W.u0, 1, 0.17, 0.03, 200), flat(0.004));
  W.line.material.side = 2;
  S.add(W.line);

  /* the bakery */
  const stripes = [];
  for (let i = 0; i < 9; i++)
    stripes.push(
      (() => {
        const g = new BoxGeometry(0.3, 0.05, 0.78);
        g.rotateX(0.42);
        g.translate(-1.2 + i * 0.3, 1.28, 1.42);
        return tint(g, i % 2 ? 0.006 : 1);
      })(),
    );
  const bak = (W.bakery = add(
    merge([
      box(2.9, 1.9, 2.2, 0, 0, 0, 1, 0.14),
      box(3.1, 0.16, 2.4, 0, 1.9, 0, 0.95),
      box(2.6, 0.3, 1.9, 0, 2.02, 0, 0.9),
      box(0.5, 0.85, 0.06, 0.95, 0, 1.1, 0.16),
      box(1.5, 0.72, 0.06, -0.4, 0.32, 1.1, 0.3),
      ...stripes,
    ]),
    0,
    0,
    0,
  ));
  win(bak, -0.4, 0.68, 1.145, 0, 1.4, 0.62);
  const sg = document.createElement("canvas");
  sg.width = 1040;
  sg.height = 150;
  const sx = sg.getContext("2d");
  sx.fillStyle = "#0a0a0b";
  sx.fillRect(0, 0, 1040, 150);
  sx.fillStyle = "#fff";
  sx.font = "650 104px Geist, system-ui, sans-serif";
  sx.textAlign = "center";
  sx.textBaseline = "middle";
  sx.letterSpacing = "-4px";
  sx.fillText("bakery", 520, 72);
  const sign = new Mesh(new PlaneGeometry(2.7, 0.39), new MeshBasicMaterial({ map: texOf(sg), toneMapped: false }));
  sign.position.set(0, 1.71, 1.215);
  bak.add(sign);
  /* the clock tower */
  const tw = add(
    merge([
      box(1.5, 4.5, 1.5, 0, 0, 0, 1, 0.14),
      box(1.75, 0.16, 1.75, 0, 4.5, 0, 0.92),
      box(1.75, 0.12, 1.75, 0, 3, 0, 0.94),
      (() => {
        const g = new ConeGeometry(1.2, 1.5, 4);
        g.rotateY(Math.PI / 4);
        g.translate(0, 5.4, 0);
        return tint(g, 0.9);
      })(),
      box(0.4, 0.8, 0.05, 0, 0, 0.75, 0.18),
    ]),
    -3.6,
    -0.9,
    0.1,
  );
  const face = new Group();
  face.position.set(0, 3.82, 0.77);
  tw.add(face);
  const disc = new Mesh(new CircleGeometry(0.6, 48), flat(0.004));
  face.add(disc);
  for (let i = 0; i < 12; i++) {
    const t = new Mesh(new PlaneGeometry(0.035, i % 3 ? 0.08 : 0.14), flat(1));
    t.position.set(Math.sin((i / 12) * TAU) * 0.5, Math.cos((i / 12) * TAU) * 0.5, 0.006);
    t.rotation.z = (-i / 12) * TAU;
    face.add(t);
  }
  const hand = (l, w) => {
    const g = new PlaneGeometry(w, l);
    g.translate(0, l / 2 - 0.04, 0);
    const m = new Mesh(g, flat(1));
    m.position.z = 0.012;
    face.add(m);
    return m;
  };
  W.hh = hand(0.3, 0.07);
  W.mh = hand(0.45, 0.045);
  /* the hotel */
  const cols = [];
  for (let i = 0; i < 6; i++) cols.push(cyl(0.09, 0.09, 1.15, -1.5 + i * 0.6, 0.12, 1.72, 1));
  const hot = (W.hotel = add(
    merge([
      box(4, 3.9, 2.6, 0, 0, 0, 1, 0.12),
      box(4.3, 0.18, 2.9, 0, 3.9, 0, 0.93),
      box(3.6, 0.5, 2.2, 0, 4.05, 0, 0.97),
      box(3.7, 0.14, 1, 0, 1.25, 1.55, 0.92),
      box(3.7, 0.12, 1.1, 0, 0, 1.55, 0.95),
      ...cols,
      box(0.7, 0.95, 0.06, 0, 0.1, 1.31, 0.12),
    ]),
    18,
    -2.4,
    13.5,
  ));
  W.flag = add(merge([cyl(0.025, 0.025, 1.3, 0, 4.5, 0, 0.3, 8), box(0.62, 0.36, 0.02, 0.32, 5.4, 0, 0.006)]), 18, -2.4, 13.6);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) win(hot, -1.6 + i * 0.64, 1.85 + r * 0.75, 1.306, 0, 0.3, 0.42);
  /* houses, blocks and trees, wherever there is room */
  const house = (w, h, d, r) =>
      merge([
        box(w, h, d, 0, 0, 0, 1, 0.16),
        gable(w + 0.16, r, d + 0.2, h, 0.93),
        box(0.18, 0.5, 0.18, w * 0.22, h + r * 0.3, -d * 0.2, 0.95),
        box(0.24, 0.46, 0.04, -w * 0.18, 0, d / 2, 0.25),
      ]),
    H = [house(1.3, 1, 1.4, 0.7), house(1.6, 1.3, 1.3, 0.85), house(1.1, 1.5, 1.2, 0.6), house(1.9, 0.95, 1.4, 0.8)],
    dims = [
      [1.3, 1, 1.4],
      [1.6, 1.3, 1.3],
      [1.1, 1.5, 1.2],
      [1.9, 0.95, 1.4],
    ];
  const tree = [
    merge([cyl(0.05, 0.06, 0.4, 0, 0, 0, 0.55, 8), ball(0.38, 0, 0.72, 0, 0.97), ball(0.27, 0.2, 0.95, 0.05, 0.97)]),
    merge([
      cyl(0.04, 0.05, 0.3, 0, 0, 0, 0.55, 8),
      (() => {
        const g = new ConeGeometry(0.34, 1.2, 14);
        g.translate(0, 0.85, 0);
        return tint(g, 0.95);
      })(),
    ]),
  ];
  const road = Array.from({ length: 80 }, (_, i) => P.getPointAt(i / 79)),
    clear = (x, z, r) =>
      road.every((p) => Math.hypot(p.x - x, p.z - z) > r + 0.75) &&
      Math.hypot(x, z) > 2.3 + r &&
      Math.hypot(x + 3.6, z + 0.9) > 1.5 + r &&
      Math.hypot(x, (z + 5.2) * 0.8) > 2.6 + r &&
      Math.hypot(x - 18, z + 2) > 3.4 + r &&
      Math.hypot(x - 13.4, z + 5) > 2.4 + r &&
      !(x > 15.5 && x < 21 && z > -0.5 && z < 6.5) &&
      !(x > 24.2 - r && x < 33.4 + r && z > -10.5) &&
      Math.hypot((x - 43) / 1.35, z + 1) > 7.6 + r,
    put = [];
  const front = (x) => {
      let q = road[0];
      road.forEach((p) => {
        if (Math.abs(p.x - x) < Math.abs(q.x - x)) q = p;
      });
      return x > 17 ? (x < 35 ? -5.6 : -8) : q.z;
    },
    spot = (x, z, r) => z < front(x) - 0.4 && clear(x, z, r) && put.every(([a, b, q]) => Math.hypot(a - x, b - z) > q + r) && put.push([x, z, r]);
  for (let i = 0; i < 900 && put.length < 74; i++) {
    const x = -13 + rnd() * 62,
      z = -14 + rnd() * 21,
      k = Math.floor(rnd() * 4),
      [w, h, d] = dims[k];
    if (!spot(x, z, 1.15)) continue;
    const r = ((Math.floor(rnd() * 4) * Math.PI) / 2) * (rnd() < 0.3 ? 1 : 0) + (rnd() - 0.5) * 0.16,
      m = add(H[k], x, z, Math.hypot(x, z * 1.2), { r });
    for (const s of [-1, 1]) win(m, s * w * 0.24 + (s < 0 ? 0 : 0.02), h * 0.66, d / 2 + 0.012);
    win(m, w / 2 + 0.012, h * 0.6, 0.1, Math.PI / 2);
  }
  const block = (w, h, d) => merge([box(w, h, d, 0, 0, 0, 0.99, 0.1), box(w + 0.1, 0.12, d + 0.1, 0, h, 0, 0.92), box(w * 0.3, 0.35, d * 0.3, w * 0.15, h, 0, 0.95)]);
  let col = 0;
  for (let i = 0; i < 19; i++) {
    const w = 1.7,
      h = 3.2 + rnd() * 4.6,
      x = 23.5 + i * 2.05,
      z = -15.5 - (i % 3) * 1.7 - rnd(),
      m = add(block(w, h, 1.6), x, z, Math.hypot(x, z * 1.2));
    if (x > 41) m.userData.late = (x - 41) * 0.014;
    for (let c = 0; c < 4; c++, col++)
      for (let y = 0.55; y < h - 0.25; y += 0.5) {
        win(m, -0.6 + c * 0.4, y, 0.812, 0, 0.24, 0.3);
        const q = W.win[W.win.length - 1];
        q.col = col;
        q.eq = true;
      }
  }
  for (let i = 0; i < 900 && put.length < 74 + 95; i++) {
    const x = -13 + rnd() * 66,
      z = -13 + rnd() * 21;
    if (spot(x, z, 0.42)) add(tree[rnd() < 0.6 ? 0 : 1], x, z, Math.hypot(x, z * 1.2) + 0.5, { k: 0.7 + rnd() * 0.6, r: rnd() * 6 });
  }
  W.wins = new InstancedMesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ toneMapped: false }), W.win.length);
  W.wins.frustumCulled = false;
  const c0 = new Color(1, 1, 1);
  W.win.forEach((_, i) => W.wins.setColorAt(i, c0));
  S.add(W.wins);

  /* the van */
  const van = (W.van = new Mesh(
    merge([
      box(1.02, 0.46, 0.5, -0.06, 0.14, 0, 0.006),
      box(0.32, 0.28, 0.46, 0.5, 0.14, 0, 0.006),
      box(0.02, 0.16, 0.36, 0.465, 0.4, 0, 0.9),
      box(0.16, 0.15, 0.51, 0.36, 0.4, 0, 0.85),
      box(0.5, 0.2, 0.505, -0.22, 0.27, 0, 0.95),
      ...[
        [-0.34, 0.24],
        [0.42, 0.24],
        [-0.34, -0.24],
        [0.42, -0.24],
      ].map(([x, z]) => {
        const g = new CylinderGeometry(0.13, 0.13, 0.08, 18);
        g.rotateX(Math.PI / 2);
        g.translate(x, 0.13, z);
        return tint(g, 0.22);
      }),
    ]),
    mat,
  ));
  van.castShadow = true;
  van.scale.setScalar(1.25);
  S.add(van);
  /* the letter, and the trail it leaves */
  W.letter = new Mesh(
    merge([
      box(1.25, 0.8, 0.05, 0, -0.4, 0, 1),
      ...[-1, 1].map((s) => {
        const g = new BoxGeometry(0.72, 0.035, 0.02);
        g.rotateZ(s * -0.56);
        g.translate(s * -0.3, 0.19, 0.035);
        return tint(g, 0.006);
      }),
      ...[-1, 1].map((s) => box(1.25, 0.035, 0.06, 0, s * 0.4 - 0.018, 0, 0.006)),
      ...[-1, 1].map((s) => box(0.035, 0.8, 0.06, s * 0.61, -0.4, 0, 0.006)),
    ]),
    mat,
  );
  W.letter.castShadow = true;
  S.add(W.letter);
  W.fly = new CatmullRomCurve3([V(1, 3, 0), V(6, 5, 1.6), V(11.5, 5.2, 2.2), V(14.8, 4.1, 1.6), V(16.6, 2.9, -0.3)]);
  W.dots = new InstancedMesh(new SphereGeometry(0.05, 8, 6), flat(0.004), 46);
  W.dots.frustumCulled = false;
  S.add(W.dots);
  /* forty boxes */
  W.boxes = new InstancedMesh(merge([box(0.5, 0.42, 0.5, 0, 0, 0, 1), box(0.09, 0.424, 0.506, 0, 0, 0, 0.006)]), mat, 40);
  W.boxes.castShadow = W.boxes.receiveShadow = true;
  W.boxes.frustumCulled = false;
  S.add(W.boxes);
  /* what the goat left: the fortieth box, open, on the pier, and its ribbon, chewed, outside the hotel. Only the story has them */
  W.left = new Group();
  W.left.position.set(38.32, 0.4, 2.34);
  const lid = box(0.36, 0.03, 0.36, 0, 0, 0, 1);
  lid.rotateZ(1.15);
  lid.translate(0.3, 0.17, 0.02);
  const open40 = new Mesh(
    merge([
      box(0.34, 0.24, 0.34, 0, 0, 0, 1),
      box(0.29, 0.012, 0.29, 0, 0.236, 0, 0.16),
      lid,
      ...[0, 1, 2, 3, 4, 5].map((i) => ball(0.017 + (i % 3) * 0.006, -0.26 - i * 0.075, 0.012, 0.12 - (i % 2) * 0.17, 0.04)),
    ]),
    mat,
  );
  open40.rotation.y = -0.35;
  open40.castShadow = open40.receiveShadow = true;
  W.left.add(open40);
  S.add(W.left);
  W.ribbon = new Mesh(
    new TubeGeometry(
      new CatmullRomCurve3([V(-0.62, 0.03, 0.1), V(-0.3, 0.16, -0.12), V(-0.05, 0.03, 0.1), V(0.2, 0.2, 0.02), V(0.3, 0.05, -0.16), V(0.62, 0.03, 0.06)]),
      60,
      0.035,
      6,
    ),
    flat(0.004),
  );
  W.ribbon.position.set(20, 0, 1.35);
  W.ribbon.castShadow = true;
  S.add(W.ribbon);
  /* a number, built out of blocks; one of them is wrong. [what it says, then which digit, row and column is wrong] */
  const cell = 0.47;
  W.cells = [];
  for (let r = 0; r < 7; r++)
    for (let c = 0; c < 13; c++) {
      const n = Math.floor((c - 1) / 4),
        i = (c - 1) % 4;
      W.cells.push({ x: 28.8 + (c - 6) * cell, y: (6 - r) * cell + cell / 2, n, i, c, r });
    }
  const cg = tint(new BoxGeometry(cell * 0.94, cell * 0.94, cell * 0.94), 1),
    cm = new MeshLambertMaterial({ toneMapped: false });
  W.wall = new InstancedMesh(cg, cm, W.cells.length + 1);
  W.wall.castShadow = W.wall.receiveShadow = true;
  W.wall.frustumCulled = false;
  const NUMBER = { sum: ["198", 2, 4, 0], door: ["008", 2, 3, 1] };
  W.spell = (id) => {
    if (W.spelt === id) return;
    W.spelt = id;
    const [text, n, r, i] = NUMBER[id];
    W.cells.forEach((q, j) => {
      const on = q.r > 0 && q.r < 6 && q.c > 0 && q.c < 12 && q.i < 3 && DIGIT[text[q.n]][(q.r - 1) * 3 + q.i] === "1";
      q.bad = q.n === n && q.r === r && q.i === i;
      W.wall.setColorAt(j, new Color().setScalar(on ? 0.004 : 1));
    });
    W.wall.setColorAt(W.cells.length, new Color(1, 1, 1));
    W.wall.instanceColor.needsUpdate = true;
  };
  W.spell("sum");
  S.add(W.wall);
  /* the lake, a pier, two people and a picnic */
  const lk = (W.lake = new Group());
  lk.position.set(43, 0, -1);
  S.add(lk);
  W.water = new Mesh(new CircleGeometry(7, 72), new MeshBasicMaterial({ color: 0xe6e6e8, toneMapped: false }));
  W.water.rotation.x = -Math.PI / 2;
  W.water.scale.set(1.35, 1, 1);
  W.water.position.y = 0.02;
  lk.add(W.water);
  W.rings = Array.from({ length: 5 }, () => {
    const m = new Mesh(new RingGeometry(0.985, 1, 96), new MeshBasicMaterial({ transparent: true, toneMapped: false, depthWrite: false }));
    m.rotation.x = -Math.PI / 2;
    m.position.y = 0.035;
    lk.add(m);
    return m;
  });
  W.glit = new InstancedMesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ transparent: true, toneMapped: false, depthWrite: false }), 22);
  W.glit.frustumCulled = false;
  S.add(W.glit);
  const pier = [box(5.4, 0.1, 0.85, 2.7, 0.28, 0, 0.97)];
  for (let i = 0; i < 6; i++) for (const s of [-0.34, 0.34]) pier.push(cyl(0.05, 0.05, 0.34, 0.3 + i * 1, 0, s, 0.8, 8));
  const pawn = (x, z, h) => [cyl(0.07, 0.16, h, x, 0.38, z, 0.006), ball(0.12, x, 0.38 + h + 0.07, z, 0.006)];
  pier.push(...pawn(4.5, -0.14, 0.42), ...pawn(4.95, 0.16, 0.36), box(0.5, 0.02, 0.5, 3.7, 0.38, 0, 0.2), box(0.24, 0.2, 0.18, 3.7, 0.4, 0, 0.75));
  W.pier = add(merge(pier), 34.4, 2.4, 43);
  /* the goat, beside the lunch somebody sat on */
  const leg = (x, z) => box(0.055, 0.25, 0.055, x, 0.38, z, 0.8),
    horn = (z) => {
      const g = new CylinderGeometry(0.012, 0.03, 0.24, 8);
      g.rotateZ(0.75);
      g.translate(0.27, 1.06, z);
      return tint(g, 0.03);
    };
  W.goat = add(
    merge([
      box(0.52, 0.25, 0.23, 0, 0.6, 0, 1, 0.1),
      leg(-0.2, -0.075),
      leg(-0.2, 0.075),
      leg(0.2, -0.075),
      leg(0.2, 0.075),
      (() => {
        const g = new BoxGeometry(0.14, 0.3, 0.15);
        g.rotateZ(-0.45);
        g.translate(0.29, 0.88, 0);
        return tint(g, 1);
      })(),
      box(0.25, 0.14, 0.14, 0.41, 0.93, 0, 1),
      box(0.03, 0.06, 0.1, 0.535, 0.95, 0, 0.1),
      box(0.05, 0.11, 0.04, 0.45, 0.83, 0, 0.55),
      horn(-0.045),
      horn(0.045),
      box(0.06, 0.1, 0.05, -0.28, 0.78, 0, 0.9),
      ...[-1, 1].map((s) => box(0.05, 0.035, 0.11, 0.32, 0.98, s * 0.12, 0.85)),
      ...[-1, 1].map((s) => box(0.022, 0.03, 0.01, 0.45, 1.0, s * 0.073, 0.01)),
    ]),
    37.05,
    2.42,
    43.2,
  );
  /* by night the goat and what is left of the cake stand in the moonlight */
  W.moon = mat.clone();
  W.goat.material = open40.material = W.moon;
  W.signs = buildSigns(S);
  /* the sun */
  W.disc = new Mesh(new CircleGeometry(5, 64), new MeshBasicMaterial({ color: 0xffffff, fog: false, toneMapped: false }));
  S.add(W.disc);
  const h = document.createElement("canvas");
  h.width = h.height = 128;
  const x = h.getContext("2d"),
    g = x.createRadialGradient(64, 64, 10, 64, 64, 64);
  g.addColorStop(0, "rgba(255,255,255,.85)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  x.fillStyle = g;
  x.fillRect(0, 0, 128, 128);
  W.halo = new Mesh(new PlaneGeometry(44, 44), new MeshBasicMaterial({ map: new CanvasTexture(h), transparent: true, fog: false, toneMapped: false, depthWrite: false }));
  S.add(W.halo);
  /* the bot, as big as a hill */
  const b = buildHead(G.env);
  W.rig = b.rig;
  W.parts = b.parts;
  b.parts.glass.toneMapped = false;
  S.add(b.rig);
  const rl = (W.rim = new DirectionalLight(0xffffff, 0));
  rl.position.set(6, 9, -12);
  S.add(rl);
  return W;
}

/* X0 is small here, about the size of the van, and goes where the work is. Each place: when the hop there starts and ends, the spot, which way X0 looks. */
const SIZE = 0.62,
  FOOT = SHAPE.R[Math.round(SHAPE.R.length * 0.25)] * SIZE * 0.985,
  scanAt = (s) => seg(s, 3.16, 3.44) * 16 - 1.5,
  wallX = (c) => 28.8 + (c - 6) * 0.47;
const PLACES = [
  [-2, -1, () => [0.35, 2.32, 0.25], (s) => mix(-0.1, -0.75, ss(1.04, 1.12, s)) + 0.75 * ss(1.36, 1.42, s)],
  [1.42, 1.5, () => [W.van.position.x - 0.22, W.van.position.y + 0.82, W.van.position.z], (s) => 1.0],
  [2, 2.1, () => [16.6, 1.39, -0.8], (s) => mix(-0.85, 0.1, ss(2.3, 2.46, s)) + 0.9 * ss(2.5, 2.6, s)],
  [2.8, 2.92, () => [21.98, 1.72, 0.57], () => -0.15],
  [2.97, 3.13, (s) => [wallX(cl(scanAt(s), 1, 9)), 3.29, -4.6], () => 0, 0.42],
  [3.47, 3.55, (s) => [31.6 + 0.5 * ez(seg(s, 3.57, 3.67)), 0, -2.75 + 0.7 * ez(seg(s, 3.57, 3.67))], (s) => mix(-0.9, -0.1, ss(3.76, 3.82, s))],
  [3.9, 4.08, () => [37.25, 0.38, 2.42], (s) => 0.75],
  [4.92, 5.07, () => [42.6, -0.16, -0.6], () => -0.12],
];
function place(s, t) {
  let i = 0;
  PLACES.forEach((p, k) => {
    if (s >= p[0]) i = k;
  });
  const p = PLACES[i],
    q = PLACES[Math.max(0, i - 1)],
    k = cl((s - p[0]) / (p[1] - p[0])),
    e = k * k * (3 - 2 * k),
    A = q[2](Math.min(s, p[0])),
    B = p[2](s),
    far = Math.hypot(A[0] - B[0], A[2] - B[2]),
    up = i ? Math.sin(Math.PI * k) * (1 + Math.min(1.9, far * 0.3)) : 0,
    d = s - p[1],
    sq = d > 0 && i ? Math.exp(-d * 34) * Math.sin(d * 62) * 0.34 : 0;
  const v = {
    x: mix(A[0], B[0], e),
    y: mix(A[1], B[1], e) + up,
    z: mix(A[2], B[2], e),
    yaw: mix(q[3](Math.min(s, p[0])), p[3](s), e) + (far > 5 ? e * TAU : 0),
    pitch: mix(q[4] || 0, p[4] || 0, e),
    sq,
    up: k > 0 && k < 1 ? Math.cos(Math.PI * k) : 0,
  };
  if (i === 5) {
    const g = seg(s, 3.55, 3.6) * (1 - seg(s, 3.68, 3.74));
    v.roll = -0.3 * g;
  }
  if (i === 7 && k === 1) v.y += Math.sin(t * 1.7) * 0.035;
  return v;
}
const CAM = [
  [0, [-3.4, 7.6, 25], [2.6, 3.7, -2]],
  [0.6, [-2.4, 6, 20], [0.8, 3, -1.5]],
  [1.04, [-1.6, 4.4, 15.5], [-1.1, 2.55, -1]],
  [1.4, [-1.1, 4, 13.6], [-0.7, 2.45, -1]],
  [1.72, [7, 5.4, 15.5], [7.6, 1.5, 0]],
  [2.04, [16.6, 4.4, 15.8], [18.3, 2.3, -1.5]],
  [2.8, [19.8, 4, 15.4], [20.7, 2.2, -1.5]],
  [3.12, [28, 3.8, 12.2], [29.2, 2.5, -5]],
  [3.84, [30.6, 3.4, 11], [29.5, 2.35, -5]],
  [4.1, [36, 3.1, 14.6], [41, 2.5, -4]],
  [4.86, [36.8, 2.6, 13.8], [41.4, 2.6, -4]],
  [5.12, [40.8, 3.3, 15.4], [42.6, 3.1, -5]],
  [5.9, [43, 2.8, 14.4], [42.8, 3.05, -5]],
];
/* The ride past the blocks. Each stop: how far along, what it looks at, from which side, and how much must fit across and up, so no window cuts a word off. room: how much more than that, to leave the ground free for words. [s, look, side, across, up, across on a tall window, look on a tall window] */
const RIDE = [
  [1.04, [-1.1, 2.5, 0], [-0.05, 0.13, 1], 12.5, 8, 8.6],
  [1.4, [-1.05, 2.3, 0.2], [-0.03, 0.1, 1], 9.6, 6.5, 7.5],
  [1.72, [7.4, 1.6, 0], [-0.04, 0.24, 1], 11, 7, 9],
  [2.12, [19.1, 2.85, -1.2], [-0.09, 0.12, 1], 10.6, 8.7, 8.6, [18.9, 2.75, -1.2]],
  [2.87, [19.4, 2.8, -1.2], [-0.03, 0.1, 1], 10, 8.5, 8.3, [19.0, 2.7, -1.2]],
  [3.16, [28.6, 2, -4.6], [-0.08, 0.1, 1], 9.6, 6.6, 7.3, [28.8, 2, -4.6]],
  [3.84, [29.1, 1.85, -4.6], [0.06, 0.08, 1], 9, 6.1, 6.8, [28.9, 1.85, -4.6]],
  [4.12, [41.3, 1.75, -4], [-0.1, 0.1, 1], 15.4, 8.2, 10.6, [41, 1.8, -4]],
  [4.7, [41.2, 1.7, -4], [-0.08, 0.09, 1], 14.6, 7.7, 10.4, [40.9, 1.7, -4]],
  [5.2, [40.4, 1.75, -3], [-0.12, 0.085, 1], 12.4, 6.9, 9.4, [40.2, 1.7, -3]],
  [5.9, [39.9, 1.55, -2.4], [-0.16, 0.075, 1], 10.8, 6, 8.6, [39.8, 1.5, -2.4]],
];
const rideAt = (s, asp, P, L, room) => {
  let a = RIDE[0],
    b = a,
    u = 0;
  for (let j = 0; j < RIDE.length; j++)
    if (s >= RIDE[j][0]) {
      a = RIDE[j];
      b = RIDE[Math.min(RIDE.length - 1, j + 1)];
    }
  if (a !== b) u = ss(a[0], b[0], s);
  const tall = 1 - cl((asp - 0.7) / 0.6),
    T = Math.tan((12 * Math.PI) / 180) * 2,
    of = (q, i) => mix(q[1][i], (q[6] || q[1])[i], tall),
    far = (q) => {
      const n = Math.hypot(...q[2]);
      return (room * mix(1.1, 1, tall) * Math.max(mix(q[3], q[5], tall) / (T * asp), q[4] / T)) / n;
    };
  const da = far(a),
    db = far(b);
  for (let i = 0; i < 3; i++) {
    const l = mix(of(a, i), of(b, i), u);
    L.setComponent(i, l);
    P.setComponent(i, l + mix(a[2][i] * da, b[2][i] * db, u));
  }
};
const M = new Matrix4(),
  Q = new Quaternion(),
  E = new Euler(),
  P3 = new Vector3(),
  S3 = new Vector3(),
  CO = new Color(),
  LOOK = new Vector3();

/* for the ride: the sun goes down just past the end of the blocks, whatever the window */
const sunBehind = (C, asp, sy) => {
  const p = C.position,
    tall = asp < 1.05,
    tx = tall ? 44.9 : 47.6,
    ty = (tall ? 3.3 : 2.5) + sy * 0.16,
    k = (-62 - p.z) / (-5.2 - p.z);
  return [p.x + (tx - p.x) * k, p.y + (ty - p.y) * k];
};
/* s: where you are; o: { w, h, unit, y } for the close-up, pose for the head, t seconds */
export function frame(cv, s, o) {
  const W_ = build();
  if (!W_) return false;
  const { R, S, C, rig, parts } = W,
    w = cv.width,
    h = cv.height,
    t = o.t,
    asp = w / h,
    tall = asp < 0.8,
    mail = tall ? ss(1.9, 2.1, s) * (1 - ss(2.8, 3.05, s)) : 0,
    far =
      (o.wide || 1.34) *
      cl(1.5 / asp, 1, 1.75) *
      (1 + mail * 0.2 + (tall ? 0.34 * ss(1, 1.1, s) * (1 - ss(1.46, 1.6, s)) + 0.42 * ss(2.88, 3.05, s) * (1 - ss(3.86, 4.02, s)) + 0.1 * ss(4, 4.1, s) : 0));
  /* night */
  const n = ss(4.2, 4.95, s),
    dusk = ss(4.12, 4.62, s),
    bg = s < 4.12 ? 1 : mix(1, 0.045, Math.pow(ss(4.12, 4.95, s), 0.8));
  W.S.background = null;
  CO.setRGB(bg, bg, bg * 1.005, "srgb");
  R.setClearColor(CO, 1);
  S.fog.color.copy(CO);
  const deep = o.signs && asp < 1.3 ? 1 + (1.3 - asp) * 1.1 : 1;
  S.fog.near = 25 * far * deep;
  S.fog.far = (52 + n * 12) * far * deep;
  W.moon.emissive.setScalar(n * 0.2);
  W.hemi.intensity = mix(2.35, 0.2, Math.pow(n, 0.7));
  W.sun.intensity = mix(1.9, 0.0, ss(4.3, 4.8, s));
  W.rim.intensity = n * 0.5;
  W.floor.material.opacity = 0.2 * (1 - n);
  W.roadMat.color.setScalar(mix(0.73, 0.12, n));
  W.water.material.color.setScalar(mix(0.78, 0.012, Math.pow(n, 0.6)));
  /* 1: the clock runs back to 10:20, the road draws itself, the van goes */
  const min = 660 - 40 * ez(seg(s, 1.08, 1.4));
  W.mh.rotation.z = (-(min % 60) / 60) * TAU;
  W.hh.rotation.z = -(min / 720) * TAU;
  const go = ss(1.52, 1.97, s),
    ln = seg(s, 1.3, 1.5);
  W.line.geometry.setDrawRange(0, Math.floor(200 * ln) * 6);
  const pu = mix(W.u0, 0.985, go),
    pt = W.path.getPointAt(pu),
    tg = W.path.getTangentAt(pu);
  W.van.position.set(pt.x, Math.abs(Math.sin(go * 60)) * 0.02 * (go > 0 && go < 1), pt.z);
  W.van.rotation.y = Math.atan2(-tg.z, tg.x);
  /* X0 */
  const p = o.pose,
    b0 = place(s, t),
    sq = (p.squash || 0) * 0.6 + b0.sq,
    drop = (1 - (o.rise ?? 1)) * 9;
  rig.visible = false;
  rig.position.set(b0.x, b0.y + FOOT * (1 - sq) + drop, b0.z);
  rig.scale.set(SIZE * (1 + sq * 0.5), SIZE * (1 - sq), SIZE * (1 + sq * 0.5));
  rig.rotation.set((p.pitch || 0) + b0.pitch, (p.yaw || 0) + b0.yaw, (p.roll || 0) + (b0.roll || 0));
  parts.ant.forEach((a) => {
    a.rotation.z = p.sway || 0;
    a.rotation.x = (p.nod || 0) + b0.up * 0.3;
  });
  if (!parts.glass.emissiveMap) parts.glass.emissiveMap = texOf(o.screen);
  parts.glass.emissive.set(o.tint || "#ffffff");
  parts.glass.emissiveIntensity = 1;
  parts.glass.envMapIntensity = 0.5;
  /* the camera */
  let a = CAM[0],
    b = CAM[0],
    u = 0;
  for (let j = 0; j < CAM.length; j++)
    if (s >= CAM[j][0]) {
      a = CAM[j];
      b = CAM[Math.min(CAM.length - 1, j + 1)];
    }
  if (a !== b) u = ss(a[0], b[0], s);
  P3.fromArray(a[1]).lerp(S3.fromArray(b[1]), u);
  LOOK.fromArray(a[2]).lerp(S3.fromArray(b[2]), u);
  if (o.cam) {
    const k = o.camK ?? 1;
    P3.lerp(S3.fromArray(o.cam[0]), k);
    LOOK.lerp(S3.fromArray(o.cam[1]), k);
  }
  P3.sub(LOOK).multiplyScalar(far).add(LOOK);
  {
    const m = o.cam
      ? 0
      : mail * 1.7 + (tall ? ss(1, 1.1, s) * (1 - ss(1.46, 1.6, s)) * 0.5 - 0.4 * ss(2.95, 3.05, s) * (1 - ss(3.86, 4, s)) + 1.5 * ss(4, 4.12, s) * (1 - ss(4.86, 5, s)) : 0);
    LOOK.x -= m;
    P3.x -= m;
  }
  if (o.signs) rideAt(s, asp, P3, LOOK, o.room || 1);
  C.aspect = asp;
  C.position.copy(P3);
  C.lookAt(LOOK);
  C.setViewOffset(w, h, -w * (o.shift || 0), -h * (o.lift ?? 0), w, h);
  C.updateProjectionMatrix();
  C.updateMatrixWorld();
  W.sun.target.position.set(LOOK.x, 0, LOOK.z);
  const low = ss(4.08, 4.6, s);
  W.sun.position.set(LOOK.x + mix(-7, 17, low), mix(15, 3.2, low), LOOK.z + mix(9, -10, low));
  /* the town comes up out of the page */
  const reach = Math.min(mix(-3, 62, o.rise ?? 1), mix(26, 62, ss(1.35, 4, s))),
    near0 = 1;
  W.grow.forEach((m) => {
    const d = m.userData,
      q = d.late !== undefined ? back(seg(s, 4.74 + d.late, 4.96 + d.late)) : back((reach - d.born) / 3.2) * near0;
    m.visible = q > 0.002;
    const z = d.k * mix(0.7, 1, cl(q));
    m.scale.set(z, Math.max(0.0001, q * d.k), z);
  });
  W.road.material.opacity = 1;
  W.road.visible = W.van.visible = W.line.visible = s < 4.6;
  W.road.geometry.setDrawRange(0, Math.floor(160 * cl((o.rise ?? 1) * 1.4)) * 6);
  /* windows: glass by day, lamps by night, and a voice you can see */
  const say = ss(5.12, 5.2, s) * (1 - ss(5.84, 5.92, s));
  W.win.forEach((q, j) => {
    q.m.updateMatrixWorld();
    M.multiplyMatrices(q.m.matrixWorld, q.l);
    if (!q.m.visible) M.makeScale(0, 0, 0);
    W.wins.setMatrixAt(j, M);
    let c = 0.62;
    if (n > 0) {
      let on = q.lit && n > 0.35 + q.at * 0.55 ? 1 : 0;
      if (q.eq && say > 0) {
        const v = Math.abs(Math.sin(t * 5.2 + q.col * 0.42) * 0.75 + Math.sin(t * 8.3 + q.col * 0.19) * 0.45) * Math.sin(Math.PI * cl(q.col / 76)) * 7.6 + 0.8;
        on = mix(on, q.y < v ? 1 : 0, say);
      }
      c = mix(c, on ? 1 : 0.035, n);
    }
    if (o.talk) {
      const wx = M.elements[12],
        wz = M.elements[14];
      if (wx > 14 && wx < 22 && wz > -5) {
        const g = Math.floor(t * 0.8),
          h = Math.abs(Math.sin(Math.round(wx * 3) * 12.9 + Math.round(M.elements[13] * 3) * 78.2 + g * 37.7) * 43758.5) % 1;
        c = h > 0.82 ? 0.06 : 0.72;
      }
    }
    CO.setRGB(c, c, c, "srgb");
    W.wins.setColorAt(j, CO);
  });
  W.wins.instanceMatrix.needsUpdate = W.wins.instanceColor.needsUpdate = true;
  /* the problem in blocks, and the answer on their other side */
  for (const id in W.signs) poseSign(W.signs[id], o.signs?.[id]);
  W.signs.roof.mat.emissiveIntensity = n * 0.92;
  if (o.signs) W.flag.visible = false;
  /* 2: the letter, then forty boxes */
  const f = ez(seg(s, 2.06, 2.46));
  W.letter.visible = f > 0 && s < 2.52;
  if (W.letter.visible) {
    const q = W.fly.getPointAt(f),
      d = W.fly.getTangentAt(Math.min(0.999, f));
    W.letter.position.copy(q);
    W.letter.rotation.set(Math.sin(f * 14) * 0.16, -0.25 + Math.sin(f * 9) * 0.3, d.y * 0.5);
    W.letter.scale.setScalar(1.15 * (1 - seg(f, 0.93, 1)));
  }
  for (let j = 0; j < 46; j++) {
    const q = (j + 1) / 47,
      v = q < f - 0.05 && s < 2.7 ? 1 - seg(s, 2.5, 2.68) : 0;
    W.fly.getPointAt(q, P3);
    M.makeScale(v, v, v).setPosition(P3);
    W.dots.setMatrixAt(j, M);
  }
  W.dots.instanceMatrix.needsUpdate = true;
  /* in the story one box never came */
  W.left.visible = !!o.signs && s > 3.6;
  W.ribbon.visible = !!o.signs && s > 2.72 && s < 3.6;
  W.ribbon.scale.setScalar(Math.max(0.001, back(seg(s, 2.74, 2.82))));
  W.spell(o.signs ? "door" : "sum");
  for (let j = 0; j < 40; j++) {
    const q = o.signs && j === 39 ? 0 : seg(s, 2.42 + j * 0.0085, 2.52 + j * 0.0085),
      y = Math.floor(j / 10),
      x = j % 5,
      z = Math.floor(j / 5) % 2,
      d = q < 1 ? (1 - q * q) * 5 : 0;
    Q.setFromEuler(E.set(0, (1 - q) * 1.2 + Math.sin(j * 7) * 0.05, 0));
    M.compose(P3.set(20.9 + x * 0.54, y * 0.43 + d - 2.2 * ss(3.02, 3.14, s), 0.3 + z * 0.54), Q, S3.setScalar(q > 0 ? 1 : 0));
    W.boxes.setMatrixAt(j, M);
  }
  W.boxes.instanceMatrix.needsUpdate = true;
  /* 3: look along the sum, find the one wrong block, take it out */
  const up = seg(s, 2.86, 3.14),
    scan = scanAt(s),
    pull = ez(seg(s, 3.57, 3.67)),
    fall = seg(s, 3.67, 3.73),
    fix = back(seg(s, 3.7, 3.8)),
    hid = s > 4.3;
  W.cells.forEach((q, j) => {
    const a = back(cl(up * 2.2 - (q.c + q.r) * 0.06)),
      wv = Math.exp(-Math.pow(q.c - scan, 2) * 0.9) * 0.42;
    let x = q.x,
      y = q.y,
      z = -4.6 + wv,
      r = 0;
    if (q.bad) {
      z += pull * 2.1;
      if (pull > 0 && pull < 1) x += Math.sin(t * 40) * 0.02;
      x += pull * 0.5;
      y = mix(y, 0.235, fall * fall);
      r = fall * 1.5;
      if (s > 3.36 && s < 3.57) z += 0.13;
    }
    Q.setFromEuler(E.set(r, r * 0.4, 0));
    M.compose(P3.set(x, y, z), Q, S3.setScalar(hid ? 0 : Math.max(0, a)));
    W.wall.setMatrixAt(j, M);
    if (q.bad) {
      (W.badAt ||= new Vector3()).set(x, y + 0.3, z);
      Q.identity();
      M.compose(P3.set(q.x, q.y, -4.6), Q, S3.setScalar(hid ? 0 : Math.max(0, fix * (pull > 0.5 ? 1 : 0))));
      W.wall.setMatrixAt(W.cells.length, M);
    }
  });
  W.wall.instanceMatrix.needsUpdate = true;
  /* 4 and 5: the sun goes down over the water; ripples go out from him, faster when he speaks */
  const sy = mix(11, -7, ss(4.1, 4.72, s));
  W.disc.visible = W.halo.visible = s > 3.9 && s < 4.95;
  const sun = o.signs ? sunBehind(C, asp, sy) : [tall ? 66 : 74, sy];
  W.disc.position.set(sun[0], sun[1], -62);
  W.halo.position.set(sun[0], sun[1], -61.5);
  W.disc.quaternion.copy(C.quaternion);
  W.halo.quaternion.copy(C.quaternion);
  W.halo.material.opacity = dusk * (1 - ss(4.6, 4.9, s));
  W.lake.visible = s > 3.2;
  W.lake.scale.setScalar(Math.max(0.001, ss(3.3, 3.95, s)));
  W.rings.forEach((m, j) => {
    const q = (t * (0.09 + say * 0.22) + j / 5) % 1;
    m.scale.setScalar(0.6 + q * 5.4);
    m.position.x = -0.4;
    m.position.z = 0.4;
    m.material.color.setScalar(n > 0.5 ? 1 : 0.25);
    m.material.opacity = (1 - q) * (n > 0.5 ? 0.5 : 0.3);
    m.visible = s > 5.03 && m.scale.x < 5.6;
  });
  for (let j = 0; j < 22; j++) {
    const q = j / 21,
      v = dusk * (1 - ss(4.62, 4.85, s));
    M.makeRotationX(-Math.PI / 2);
    M.scale(S3.set((1.7 - q * 0.7) * (0.6 + 0.4 * Math.sin(t * 2.4 + j * 1.9)), 0.06, 1));
    M.setPosition((tall ? 47 : 49.4) - q * (tall ? 3.4 : 5.4) + Math.sin(t * 1.3 + j) * 0.08, 0.04, -6.6 + q * 11);
    W.glit.setMatrixAt(j, M);
    W.glit.material.opacity = v;
  }
  W.glit.visible = dusk > 0 && s < 4.9;
  W.glit.instanceMatrix.needsUpdate = true;

  const sz = R.getSize(new LOOK.constructor());
  if (sz.x < w || sz.y < h) R.setSize(Math.max(sz.x, w), Math.max(sz.y, h), false);
  const D = R.domElement.height;
  R.shadowMap.enabled = true;
  R.setViewport(0, D - h, w, h);
  R.setScissor(0, D - h, w, h);
  R.setScissorTest(true);
  R.clear();
  R.render(S, C);
  cv.getContext("2d").drawImage(R.domElement, 0, 0, w, h, 0, 0, w, h);
  /* where a bubble may point: the things in town, not a face */
  const at = {};
  for (const [k, v] of [
    ["van", P3.copy(W.van.position).setY(0.98).toArray()],
    ["hotel", [18.1, 1.75, -0.4]],
    ["block", (W.badAt || P3).toArray()],
    ["sun", S3.set(0, -5.4, 0).applyQuaternion(C.quaternion).add(W.disc.position).toArray()],
    ["suntop", S3.set(0, 5.2, 0).applyQuaternion(C.quaternion).add(W.disc.position).toArray()],
    ["towers", [tall ? 43 : 45.5, 7.6, -15.6]],
    ["goat", [37.45, 1.3, 2.42]],
  ]) {
    P3.fromArray(v).project(C);
    at[k] = [(P3.x + 1) / 2, (1 - P3.y) / 2];
  }
  return { night: n, dark: bg < 0.47, bg, at };
}
