/* A white model town, and one day in it: morning at the bakery, sunset and night at the lake. Everything is placed by s, how far along the street you are.
   What is said there is in js/pages/town.js, the words in blocks in signs.js. */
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
  mergeGeometries,
} from "../vendor/three.js";
import { gl, texOf } from "../x0/head.js";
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
  W = { ...G, S, C, C2: new PerspectiveCamera(WHOLE.fov, 1, 1, 400) };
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

  /* street lamps, from the bakery down to the pier: only their light, after dark */
  const LAMPS = 46;
  W.lamps = new InstancedMesh(new SphereGeometry(0.075, 10, 8), new MeshBasicMaterial({ toneMapped: false, fog: false }), LAMPS);
  W.lamps.frustumCulled = false;
  for (let i = 0; i < LAMPS; i++) {
    const u = i / (LAMPS - 1),
      p = u < 0.62 ? P.getPointAt(0.14 + (u / 0.62) * 0.86) : V(17 + ((u - 0.62) / 0.38) * 17, 0, 0.2 + ((u - 0.62) / 0.38) * 2.2 + Math.sin(((u - 0.62) / 0.38) * Math.PI) * 1.1);
    W.lamps.setMatrixAt(i, new Matrix4().setPosition(p.x, 0.62, p.z + (i % 2 ? 0.95 : -0.95)));
  }
  S.add(W.lamps);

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
  sx.fillText("Bakery", 520, 72);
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
  /* the cake in its box, tied with a black ribbon: on the van, then on the pier */
  const parcel = (k) => {
    const m = new Mesh(
      merge([
        box(0.5, 0.34, 0.5, 0, 0, 0, 1),
        box(0.08, 0.346, 0.508, 0, 0, 0, 0.006),
        box(0.508, 0.346, 0.08, 0, 0, 0, 0.006),
        ball(0.055, -0.05, 0.37, 0, 0.006),
        ball(0.055, 0.05, 0.37, 0, 0.006),
      ]),
      mat,
    );
    m.scale.setScalar(k);
    m.castShadow = m.receiveShadow = true;
    return m;
  };
  const load = parcel(0.92);
  load.position.set(-0.2, 0.6, 0);
  van.add(load);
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
  /* the table for two: it lands in front of the hotel */
  const chair = (x, k) => [
      box(0.3, 0.04, 0.3, x, 0.27, 0, 0.02),
      box(0.04, 0.34, 0.3, x + k * 0.14, 0.29, 0, 0.02),
      ...[-0.12, 0.12].flatMap((a) => [-0.12, 0.12].map((b) => box(0.03, 0.27, 0.03, x + a, 0, b, 0.02))),
    ],
    laid = (top) => [cyl(0.34, 0.4, 0.4, 0, 0.06, 0, 1, 32), cyl(0.36, 0.36, 0.03, 0, 0.46, 0, 0.97, 32), ...top];
  W.table = new Mesh(
    merge(laid([cyl(0.1, 0.1, 0.015, -0.2, 0.49, 0, 0.75), cyl(0.1, 0.1, 0.015, 0.2, 0.49, 0, 0.75), cyl(0.012, 0.012, 0.2, 0, 0.49, 0, 0.02, 8), ball(0.03, 0, 0.71, 0, 0.02)])),
    mat,
  );
  W.seats = [-1, 1].map((k) => new Mesh(merge(chair(k * 0.62, k)), mat));
  for (const m of [W.table, ...W.seats]) {
    m.castShadow = m.receiveShadow = true;
    S.add(m);
  }
  /* what the confirmation says, 8:00, built out of blocks. One of them should not be there: without it the wall says 9:00 */
  const cell = 0.47,
    TIME = "800",
    FIRST = [1, 7, 11]; // the column each digit starts in; the colon stands in column 5
  W.cells = [];
  for (let r = 0; r < 7; r++)
    for (let c = 0; c < 15; c++) {
      const n = FIRST.findIndex((a) => c >= a && c < a + 3),
        on = n < 0 ? c === 5 && (r === 2 || r === 4) : r > 0 && r < 6 && DIGIT[TIME[n]][(r - 1) * 3 + c - FIRST[n]] === "1";
      W.cells.push({ x: 28.8 + (c - 7) * cell, y: (6 - r) * cell + cell / 2, c, r, on, bad: r === 4 && c === 1 });
    }
  const cg = tint(new BoxGeometry(cell * 0.94, cell * 0.94, cell * 0.94), 1),
    cm = new MeshLambertMaterial({ toneMapped: false });
  W.wall = new InstancedMesh(cg, cm, W.cells.length + 1);
  W.wall.castShadow = W.wall.receiveShadow = true;
  W.wall.frustumCulled = false;
  [...W.cells, { on: false }].forEach((q, j) => W.wall.setColorAt(j, new Color().setScalar(q.on ? 0.004 : 1)));
  S.add(W.wall);
  /* the lake, and the table at the end of its pier: Mia waits there, and you come down the pier to her */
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
  const pier = [box(5.4, 0.1, 1.2, 2.7, 0.28, 0, 0.97)];
  for (let i = 0; i < 6; i++) for (const s of [-0.5, 0.5]) pier.push(cyl(0.05, 0.05, 0.34, 0.3 + i * 1, 0, s, 0.8, 8));
  W.pier = add(merge(pier), 34.4, 2.4, 43);
  /* by night whatever stands by the candles catches their light; you are dark, so you get an edge of it */
  W.moon = mat.clone();
  W.edge = mat.clone();
  const pawn = (h, c) => merge([cyl(0.085, 0.2, h, 0, 0, 0, c), ball(0.15, 0, h + 0.09, 0, c)]),
    by = (g, x, y = 0.38, k = 1, of = W.moon) => {
      const m = new Mesh(g, of);
      m.position.set(x, y, 2.4);
      m.scale.setScalar(k);
      m.castShadow = m.receiveShadow = true;
      S.add(m);
      return m;
    };
  const K = 1.3, // how much bigger than the town they are, so a phone shows them
    x0 = 38.3,
    top = 0.38 + 0.451 * K;
  W.dinner = [by(merge(laid([])), x0, 0.38, 0.92 * K), by(pawn(0.5, 0.94), x0 + 0.75 * K, 0.38, K), (W.you = by(pawn(0.56, 0.006), 34.8, 0.38, K, W.edge))];
  W.youTo = x0 - 0.7 * K;
  W.parcel = parcel(0.72 * K);
  W.parcel.position.set(x0, top, 2.4);
  S.add(W.parcel);
  W.cake = by(
    merge([
      cyl(0.25, 0.25, 0.02, 0, 0, 0, 0.6, 32),
      cyl(0.21, 0.21, 0.15, 0, 0.02, 0, 1, 32),
      cyl(0.212, 0.212, 0.025, 0, 0.08, 0, 0.02, 32),
      cyl(0.13, 0.13, 0.12, 0, 0.17, 0, 1, 32),
      ...[-0.075, 0, 0.075].map((x) => cyl(0.011, 0.011, 0.13, x, 0.29, 0, 0.9, 8)),
    ]),
    x0,
    top,
  );
  W.big = K;
  W.flames = [-0.075, 0, 0.075].map((x) => {
    const m = new Mesh(new SphereGeometry(0.03, 12, 10), new MeshBasicMaterial({ color: 0xffffff, fog: false, toneMapped: false }));
    m.position.set(x0 + x * K, top + 0.455 * K, 2.4);
    S.add(m);
    return m;
  });
  W.signs = buildSigns(S);
  /* the fireworks: every spark and the short tail behind it */
  W.sparks = new InstancedMesh(
    new CircleGeometry(1, 8),
    new MeshBasicMaterial({ transparent: true, blending: 2, fog: false, toneMapped: false, depthWrite: false }),
    SHOW.length * SPARKS * TAIL,
  );
  W.sparks.frustumCulled = false;
  W.sparks.setColorAt(0, new Color(1, 1, 1));
  S.add(W.sparks);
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
  const glow = (size) => {
    const m = new Mesh(new PlaneGeometry(size, size), new MeshBasicMaterial({ map: new CanvasTexture(h), transparent: true, fog: false, toneMapped: false, depthWrite: false }));
    S.add(m);
    return m;
  };
  W.halo = glow(44);
  W.shine = glow(2.9);
  W.shine.position.set(38.3, 1.5, 2.3);
  const rl = (W.rim = new DirectionalLight(0xffffff, 0));
  rl.position.set(6, 9, -12);
  S.add(rl);
  return W;
}

/* where the light that reads along the wall has got to */
const scanAt = (s) => seg(s, 3.16, 3.44) * 18 - 1.5;
/* The ride past the blocks. Each stop: how far along, what it looks at, from which side, and how much must fit across and up, so no window cuts a word off. room: how much more than that, to leave the ground free for words. [s, look, side, across, up, across on a tall window, look on a tall window] */
const RIDE = [
  [1.04, [-1.1, 2.5, 0], [-0.05, 0.13, 1], 12.5, 8, 8.6],
  [1.4, [-1.05, 2.3, 0.2], [-0.03, 0.1, 1], 9.6, 6.5, 7.5],
  [1.72, [7.4, 1.6, 0], [-0.04, 0.24, 1], 11, 7, 9],
  [2.12, [19.1, 2.85, -1.2], [-0.09, 0.12, 1], 10.6, 8.7, 8.6, [18.9, 2.75, -1.2]],
  [2.87, [19.4, 3, -1.2], [-0.03, 0.1, 1], 10, 8.8, 8.5, [19.25, 2.7, -1.2]],
  [3.16, [28.6, 2, -4.6], [-0.08, 0.1, 1], 10.6, 6.6, 8.2, [28.8, 2, -4.6]],
  [3.84, [28.9, 1.85, -4.6], [0.06, 0.08, 1], 10, 6.1, 7.8, [28.8, 1.85, -4.6]],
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
/* The whole street in one picture: what it looks at, from which side, how much must fit across, and how high above the middle it stands. On a tall window you look along the street instead. */
const WHOLE = { look: [20.4, 0, -4.4], side: [-0.1, 0.5, 1], across: 64, fov: 18 },
  ALONG = { look: [17.5, 0, -2.6], side: [-1, 0.62, 0.3], across: 24.5, fov: 30 };
const M = new Matrix4(),
  Q = new Quaternion(),
  E = new Euler(),
  P3 = new Vector3(),
  S3 = new Vector3(),
  CO = new Color(),
  LOOK = new Vector3(),
  LOOK2 = new Vector3();

/* The fireworks. Each: when it goes up, where it opens (across and up the window, -1 to 1; then the same on a tall one) and how big. The round starts again after ROUND seconds. */
const SHOW = [
    [0, -0.46, 0.52, -0.35, 0.5, 1],
    [0.55, 0.42, 0.6, 0.42, 0.66, 1.15],
    [1.25, -0.04, 0.66, -0.05, 0.38, 0.85],
    [1.7, -0.76, 0.6, -0.5, 0.74, 0.75],
    [2.6, 0.74, 0.54, 0.55, 0.42, 0.9],
    [3.3, -0.2, 0.56, 0.05, 0.6, 1.25],
    [4.3, 0.34, 0.5, -0.45, 0.4, 0.9],
  ],
  ROUND = 5.6,
  RISE = 0.7, // seconds on the way up
  LIFE = 1.9, // and seconds open
  SPARKS = 58,
  TAIL = 5,
  FAR = -12, // how far back they are: behind the blocks, in front of the towers
  BACK = -24; // in the picture of the whole street: behind the towers too
/* where a point of the window lies on that plane */
const through = (C, x, y, far = FAR) => {
  P3.set(x, y, 0.5).unproject(C).sub(C.position);
  const k = (far - C.position.z) / P3.z;
  return [C.position.x + P3.x * k, C.position.y + P3.y * k];
};
/** p: seconds since the first went up; returns how much light they throw on the town just now, 0 to 1 */
/* sky: [across, up, how wide, how high, how big], the piece of the window they get; without it, all of it */
function fireworks(C, asp, p, sky) {
  let n = 0,
    flash = 0;
  const far = sky ? BACK : FAR,
    mid = through(C, 0, sky ? sky[1] - 1 : 0, far),
    half = (through(C, 0, 1, far)[1] - through(C, 0, 0, far)[1]) * (sky ? sky[4] : 1),
    tall = !sky && asp < 1.05,
    dot = (x, y, r, light) => {
      M.makeScale(r, r, 1).setPosition(x, y, far);
      W.sparks.setMatrixAt(n, M);
      W.sparks.setColorAt(n++, CO.setScalar(light));
    };
  SHOW.forEach(([start, x, y, tx, ty, big], j) => {
    if (p < start) return;
    const a = (p - start) % ROUND,
      [X, Y] = sky ? through(C, sky[0] + x * sky[2], sky[1] + (y - 0.56) * sky[3], far) : through(C, tall ? tx : x, tall ? ty : y),
      R = half * Math.min(0.42, asp * 0.42) * big,
      dotR = half * (sky ? 0.012 : tall ? 0.0062 : 0.0082);
    if (a < RISE) {
      /* up from behind the houses, slower and slower */
      for (let k = 0; k < TAIL * 3; k++) {
        const u = a / RISE - k * 0.022;
        if (u > 0) dot(X + Math.sin(u * 9 + j) * half * 0.008, mix(mid[1] - half * 0.1, Y, 1 - (1 - u) * (1 - u)), dotR * (1 - k * 0.05), 0.9 * (1 - k / (TAIL * 3)));
      }
      return;
    }
    const b = a - RISE;
    if (b > LIFE) return;
    flash += Math.exp(-b * 5) * big;
    for (let i = 0; i < SPARKS; i++) {
      /* evenly over a ball, seen from the front */
      const h = 1 - (2 * (i + 0.5)) / SPARKS,
        w = Math.sqrt(1 - h * h),
        g = i * 2.39996 + j,
        far = 0.88 + 0.12 * Math.sin(i * 12.9 + j * 3.1),
        dies = LIFE * (0.72 + 0.28 * Math.abs(Math.sin(i * 7.7 + j)));
      for (let k = 0; k < TAIL; k++) {
        const c = b - k * 0.05;
        if (c <= 0) break;
        const out = (1 - Math.exp(-3.1 * c)) * R * far,
          left = cl(1 - b / dies),
          glint = b > dies * 0.55 ? 0.55 + 0.45 * Math.sin(b * 34 + i * 2.4) : 1;
        if (left > 0) dot(X + Math.cos(g) * w * out, Y + h * out - c * c * R * 0.17, dotR * (1 - k * 0.15) * (0.55 + 0.45 * left), Math.pow(left, 0.7) * glint * (1 - k / TAIL));
      }
    }
  });
  W.sparks.count = n;
  W.sparks.instanceMatrix.needsUpdate = W.sparks.instanceColor.needsUpdate = true;
  return Math.min(1, flash);
}

/* the sun goes down just past the end of the blocks, whatever the window */
const sunBehind = (C, asp, sy) => {
  const p = C.position,
    tall = asp < 1.05,
    tx = tall ? 44.9 : 47.6,
    ty = (tall ? 3.3 : 2.5) + sy * 0.16,
    k = (-62 - p.z) / (-5.2 - p.z);
  return [p.x + (tx - p.x) * k, p.y + (ty - p.y) * k];
};
/* s: how far along the street; o: { t: seconds, rise: 0..1 how far the town has come up, signs, room and lift: how the picture leaves the ground free for words,
   say: 0..1 X0 is speaking and the windows move with it, glow: 0..1 how many of all the windows are lit, party: seconds of fireworks } */
export function frame(cv, s, o) {
  const W_ = build();
  if (!W_) return false;
  const { R, S, C } = W,
    w = cv.width,
    h = cv.height,
    t = o.t,
    asp = w / h,
    tall = asp < 0.8,
    say = o.say || 0,
    glow = o.glow || 0,
    all = !!o.whole, // the whole street is in the picture too: nothing may be missing from it
    far = 1.2 * cl(1.5 / asp, 1, 1.75);
  /* night */
  const n = ss(4.2, 4.95, s),
    dusk = ss(4.12, 4.62, s),
    bg = s < 4.12 ? 1 : mix(1, 0.045, Math.pow(ss(4.12, 4.95, s), 0.8));
  W.S.background = null;
  CO.setRGB(bg, bg, bg * 1.005, "srgb");
  R.setClearColor(CO, 1);
  S.fog.color.copy(CO);
  const deep = asp < 1.3 ? 1 + (1.3 - asp) * 1.1 : 1;
  S.fog.near = 25 * far * deep;
  S.fog.far = (52 + n * 12) * far * deep;
  W.moon.color.setScalar(1 + n * (1.6 + glow * 3.4));
  W.edge.emissive.setScalar(n * (0.05 + glow * 0.03));
  W.hemi.intensity = mix(2.35, 0.2, Math.pow(n, 0.7));
  W.sun.intensity = mix(1.9, 0.0, ss(4.3, 4.8, s));
  W.rim.intensity = n * 0.5;
  W.floor.material.opacity = 0.2 * (1 - n);
  W.roadMat.color.setScalar(mix(0.73, 0.12, n));
  W.water.material.color.setScalar(mix(0.78, 0.012, Math.pow(n, 0.6)));
  /* 1: the clock comes round to nine, the road draws itself, the van goes */
  const min = 500 + 40 * ez(seg(s, 1.08, 1.4));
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
  /* the camera */
  rideAt(s, asp, P3, LOOK, o.room || 1);
  C.aspect = asp;
  C.position.copy(P3);
  C.lookAt(LOOK);
  C.setViewOffset(w, h, 0, -h * (o.lift ?? 0), w, h);
  C.updateProjectionMatrix();
  C.updateMatrixWorld();
  W.sparks.visible = o.party > 0 && s > 4.9;
  if (W.sparks.visible) {
    const f = fireworks(C, asp, o.party);
    W.hemi.intensity += f * 0.2;
    W.water.material.color.addScalar(f * 0.035);
  }
  W.sun.target.position.set(LOOK.x, 0, LOOK.z);
  const low = ss(4.08, 4.6, s);
  W.sun.position.set(LOOK.x + mix(-7, 17, low), mix(15, 3.2, low), LOOK.z + mix(9, -10, low));
  /* the town comes up out of the page */
  const reach = Math.min(mix(-3, 62, o.rise ?? 1), all ? 62 : mix(26, 62, ss(1.35, 4, s))),
    near0 = 1;
  W.grow.forEach((m) => {
    const d = m.userData,
      q = d.late !== undefined && !all ? back(seg(s, 4.74 + d.late, 4.96 + d.late)) : back((reach - d.born) / 3.2) * near0;
    m.visible = q > 0.002;
    const z = d.k * mix(0.7, 1, cl(q));
    m.scale.set(z, Math.max(0.0001, q * d.k), z);
  });
  W.road.material.opacity = 1;
  W.road.visible = W.van.visible = W.line.visible = all || s < 4.6;
  W.road.geometry.setDrawRange(0, Math.floor(160 * cl((o.rise ?? 1) * 1.4)) * 6);
  /* windows: glass by day, lamps by night, a voice you can see, and in the end every lamp in town */
  const lamp = 1 - (all ? 0.12 : 0.42) * ss(0, 1.8, o.party || 0); // they give way to the fireworks
  W.lamps.visible = n > 0.02;
  W.lamps.material.color.setScalar(mix(0.05, 1, n));
  W.win.forEach((q, j) => {
    q.m.updateMatrixWorld();
    M.multiplyMatrices(q.m.matrixWorld, q.l);
    if (!q.m.visible) M.makeScale(0, 0, 0);
    W.wins.setMatrixAt(j, M);
    let c = 0.62;
    if (n > 0) {
      let on = q.lit && q.at < 0.5 && n > 0.35 + q.at ? 1 : 0;
      if (q.eq && say > 0) {
        const v = Math.abs(Math.sin(t * 5.2 + q.col * 0.42) * 0.75 + Math.sin(t * 8.3 + q.col * 0.19) * 0.45) * Math.sin(Math.PI * cl(q.col / 76)) * 5.2 + 0.6;
        on = mix(on, q.y < v ? 1 : 0, say);
      }
      if (q.at < glow * 1.02) on = 1;
      c = mix(c, on ? lamp : 0.035, n);
    }
    CO.setRGB(c, c, c, "srgb");
    W.wins.setColorAt(j, CO);
  });
  W.wins.instanceMatrix.needsUpdate = W.wins.instanceColor.needsUpdate = true;
  /* the problem in blocks, and the answer on their other side */
  for (const id in W.signs) poseSign(W.signs[id], o.signs?.[id]);
  W.signs.roof.mat.emissiveIntensity = n * 0.92;
  /* 2: the letter, then the table and its two chairs */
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
  [W.table, ...W.seats].forEach((m, j) => {
    const q = seg(s, 2.47 + j * 0.035, 2.6 + j * 0.035),
      land = q < 1 ? (1 - q * q) * 5 : 0;
    m.visible = q > 0 && (all || s < 3.14);
    m.position.set(21.75, land, 0.75);
    m.rotation.y = 0.18 + (1 - q) * 0.8;
    m.scale.setScalar(1.55);
  });
  /* 3: read along the time, find the one block that is wrong, take it out */
  const up = all ? cl((o.rise ?? 1) * 1.6 - 0.6) : seg(s, 2.86, 3.14),
    scan = scanAt(s),
    pull = ez(seg(s, 3.57, 3.67)),
    fall = seg(s, 3.67, 3.73),
    fix = back(seg(s, 3.7, 3.8)),
    hid = !all && s > 4.3;
  W.cells.forEach((q, j) => {
    const a = back(cl(up * 2.2 - (q.c + q.r) * 0.055)),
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
      Q.identity();
      M.compose(P3.set(q.x, q.y, -4.6), Q, S3.setScalar(hid ? 0 : Math.max(0, fix * (pull > 0.5 ? 1 : 0))));
      W.wall.setMatrixAt(W.cells.length, M);
    }
  });
  W.wall.instanceMatrix.needsUpdate = true;
  /* 4 and 5: the sun goes down over the water; ripples cross it, faster while X0 speaks */
  const sy = mix(11, -7, ss(4.1, 4.72, s));
  W.disc.visible = W.halo.visible = s > 3.9 && s < 4.95;
  const sun = sunBehind(C, asp, sy);
  W.disc.position.set(sun[0], sun[1], -62);
  W.halo.position.set(sun[0], sun[1], -61.5);
  W.disc.quaternion.copy(C.quaternion);
  W.halo.quaternion.copy(C.quaternion);
  W.halo.material.opacity = dusk * (1 - ss(4.6, 4.9, s));
  W.lake.visible = all || s > 3.2;
  W.lake.scale.setScalar(Math.max(0.001, all ? ss(0.2, 1, o.rise ?? 1) : ss(3.3, 3.95, s)));
  W.flow = ((W.flow || 0) + cl(t - (W.was ?? t), 0, 0.1) * (0.09 + say * 0.22)) % 1;
  W.was = t;
  W.rings.forEach((m, j) => {
    const q = (W.flow + j / 5) % 1;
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

  /* the table on the pier: the box is there before you are; after dark it is open, and there are candles to light */
  const out = all ? (o.rise ?? 1) > 0.8 : s > 3.6,
    open = back(seg(s, 4.86, 5));
  for (const m of W.dinner) m.visible = out;
  W.you.position.x = mix(34.8, W.youTo, ss(4.5, 5.4, s));
  W.you.position.y = 0.38 + Math.abs(Math.sin(ss(4.5, 5.4, s) * 26)) * 0.05;
  W.parcel.visible = out && open < 0.5;
  W.cake.visible = open >= 0.5;
  W.cake.scale.setScalar(Math.max(0.001, open) * W.big);
  W.flames.forEach((m, j) => {
    const f = W.big * back(cl(glow * 9 - j)) * (1 + Math.sin(t * 9 + j * 2.1) * 0.13);
    m.visible = f > 0.01 && s > 4.9;
    m.scale.set(f, f * 1.7, f);
  });
  W.shine.visible = glow > 0 && s > 4.9;
  W.shine.quaternion.copy(C.quaternion);
  W.shine.material.opacity = cl(glow * 4) * (0.34 + Math.sin(t * 7) * 0.015);

  shoot(cv, C);
  const eye = all ? wholeStreet(o.whole, s, o, { n, dusk, sy, bg }) : null;
  return { dark: bg < 0.47, bg, eye };
}
/* one camera's picture, onto one canvas */
function shoot(cv, C) {
  const { R, S } = W,
    w = cv.width,
    h = cv.height,
    sz = R.getSize(new LOOK.constructor());
  if (sz.x < w || sz.y < h) R.setSize(Math.max(sz.x, w), Math.max(sz.y, h), false);
  const D = R.domElement.height;
  R.shadowMap.enabled = true;
  R.setViewport(0, D - h, w, h);
  R.setScissor(0, D - h, w, h);
  R.setScissorTest(true);
  R.clear();
  R.render(S, C);
  cv.getContext("2d").drawImage(R.domElement, 0, 0, w, h, 0, 0, w, h);
}
const CORNER = [
  [-1, 1],
  [1, 1],
  [1, -1],
  [-1, -1],
];
/* The whole street at once, on a canvas of its own: { cv, lift, sky }. Returns where in it the first camera is looking: four corners, 0 to 1 across and down. */
function wholeStreet(whole, s, o, { n, dusk, sy, bg }) {
  const { S, C, C2 } = W,
    { cv, lift = 0, sky } = whole,
    w = cv.width,
    h = cv.height,
    asp = w / h,
    v = asp < 1.05 ? ALONG : WHOLE,
    T = 2 * Math.tan((v.fov * Math.PI) / 360),
    dist = v.across / (T * asp),
    k = dist / Math.hypot(...v.side);
  C2.fov = v.fov;
  C2.aspect = asp;
  LOOK2.set(...v.look);
  C2.position
    .set(...v.side)
    .multiplyScalar(k)
    .add(LOOK2);
  C2.lookAt(LOOK2);
  C2.setViewOffset(w, h, 0, -h * lift, w, h);
  C2.updateProjectionMatrix();
  C2.updateMatrixWorld();
  /* what the first camera sees, at the distance it looks at */
  const d = C.position.distanceTo(LOOK),
    hh = Math.tan((C.fov * Math.PI) / 360) * d,
    eye = CORNER.map(([x, y]) => {
      P3.set(x * hh * C.aspect, y * hh, -d).applyMatrix4(C.matrixWorld);
      /* the foot of its picture is the ground nearer to it */
      if (P3.y < 0) P3.lerp(C.position, Math.min(0.45, P3.y / (P3.y - C.position.y)));
      P3.project(C2);
      return [(P3.x + 1) / 2, (1 - P3.y) / 2];
    });
  if (whole.skip) return eye;
  /* a longer look: no mist over the far end, light over all of it, and a sun of its own */
  const near = S.fog.near,
    far = S.fog.far,
    c = W.sun.shadow.camera,
    at = W.sun.position.clone(),
    to = W.sun.target.position.clone();
  S.fog.near = dist * 1.12;
  S.fog.far = dist * 1.12 + 46;
  W.sun.position.set(at.x - to.x + 20, at.y, at.z);
  W.sun.position
    .sub(P3.set(20, 0, to.z))
    .multiplyScalar(2.4)
    .add(P3);
  W.sun.target.position.set(20, 0, to.z);
  const was = [c.left, c.right, c.bottom, c.top, c.far];
  c.left = c.bottom = -40;
  c.right = c.top = 40;
  c.far = 130;
  c.updateProjectionMatrix();
  /* the sun goes down behind the far end of the street */
  const down = dusk * (1 - ss(4.6, 4.9, s));
  W.disc.visible = W.halo.visible = down > 0.01;
  W.disc.position.set(v === ALONG ? 86 : 51, sy * 0.9 + 1, v === ALONG ? -34 : -40);
  W.halo.position.copy(W.disc.position);
  W.disc.scale.setScalar(0.8);
  W.disc.quaternion.copy(C2.quaternion);
  W.halo.quaternion.copy(C2.quaternion);
  W.halo.material.opacity = down * 0.9;
  const tone = W.roadMat.color.r;
  W.roadMat.color.setScalar(mix(0.5, 0.2, n));
  const day = W.hemi.intensity;
  W.hemi.intensity = day * mix(0.84, 1, n);
  W.shine.quaternion.copy(C2.quaternion);
  if (W.sparks.visible) fireworks(C2, asp, o.party, sky);
  shoot(cv, C2);
  [c.left, c.right, c.bottom, c.top, c.far] = was;
  c.updateProjectionMatrix();
  W.sun.position.copy(at);
  W.sun.target.position.copy(to);
  W.roadMat.color.setScalar(tone);
  W.hemi.intensity = day;
  W.disc.scale.setScalar(1);
  S.fog.near = near;
  S.fog.far = far;
  return eye;
}
