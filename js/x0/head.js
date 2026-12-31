/* X0's own head, in 3D: the shape from the brand's model, lit like a glossy toy. */
import {
  WebGLRenderer,
  Scene,
  PerspectiveCamera,
  Group,
  Mesh,
  BufferGeometry,
  Float32BufferAttribute,
  MeshPhysicalMaterial,
  MeshBasicMaterial,
  SphereGeometry,
  TubeGeometry,
  CatmullRomCurve3,
  Vector3,
  PMREMGenerator,
  Color,
  BoxGeometry,
  PlaneGeometry,
  DirectionalLight,
  ACESFilmicToneMapping,
  SRGBColorSpace,
  CanvasTexture,
  ExtrudeGeometry,
  Shape,
  LinearFilter,
  PCFSoftShadowMap,
  BackSide,
  PointLight,
} from "../vendor/three.js";
import { SHAPE as G } from "./shape.js";

const TAU = Math.PI * 2,
  N = G.R.length,
  DEPTH = 0.7;
const Rs = (a) => {
  const u = (((((a + Math.PI) % TAU) + TAU) % TAU) / TAU) * N,
    i = Math.floor(u),
    f = u - i;
  return G.R[i % N] * (1 - f) + G.R[(i + 1) % N] * f;
};
const frontZ = (x, y) => {
  const r = Math.hypot(x, y) / Rs(Math.atan2(y, x));
  return DEPTH * Math.sqrt(Math.max(0, 1 - r * r));
};

function geom(v, f, uv) {
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(v, 3));
  if (uv) g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  g.setIndex(f);
  g.computeVertexNormals();
  return g;
}
function bodyGeo() {
  const NA = 64,
    NP = 180,
    v = [0, 0, DEPTH],
    f = [];
  for (let i = 1; i < NA; i++) {
    const a = (i / NA) * Math.PI;
    for (let j = 0; j < NP; j++) {
      const p = (j / NP) * TAU - Math.PI,
        r = Rs(p) * Math.sin(a);
      v.push(r * Math.cos(p), r * Math.sin(p), DEPTH * Math.cos(a));
    }
  }
  v.push(0, 0, -DEPTH);
  const last = v.length / 3 - 1;
  for (let j = 0; j < NP; j++) f.push(0, 1 + j, 1 + ((j + 1) % NP));
  for (let i = 0; i < NA - 2; i++)
    for (let j = 0; j < NP; j++) {
      const a = 1 + i * NP + j,
        b = 1 + i * NP + ((j + 1) % NP);
      f.push(a, a + NP, b + NP, a, b + NP, b);
    }
  const s = 1 + (NA - 2) * NP;
  for (let j = 0; j < NP; j++) f.push(s + j, last, s + ((j + 1) % NP));
  return geom(v, f);
}
/* The visor: the art's outline, laid on the face and lifted a little so its edge catches the light. */
function visorGeo(lift, grow) {
  const V = G.V,
    cx = V.cx - 1000.5,
    l = cx - V.hw - grow,
    r = cx + V.hw + grow,
    t = V.top - 1109 - grow,
    s = V.side - 1109,
    b = V.bottom - 1109 + grow,
    rt = V.rTop + grow + 26,
    rx = V.rx + grow,
    P = [];
  const arc = (x, y, a, c, p, q) => {
    for (let i = 0; i <= 24; i++) {
      const k = p + ((q - p) * i) / 24;
      P.push([x + a * Math.cos(k), y + c * Math.sin(k)]);
    }
  };
  arc(l + rt, t + rt, rt, rt, Math.PI, 1.5 * Math.PI);
  arc(r - rt, t + rt, rt, rt, 1.5 * Math.PI, TAU);
  arc(r - rx, s, rx, b - s, 0, 0.5 * Math.PI);
  arc(l + rx, s, rx, b - s, 0.5 * Math.PI, Math.PI);
  // a point every few units all the way round, so the long straight edges follow the curve of the face
  {
    const Q = P.splice(0);
    Q.forEach((p, i) => {
      const q = Q[(i + 1) % Q.length],
        m = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 14));
      for (let k = 0; k < m; k++) P.push([p[0] + ((q[0] - p[0]) * k) / m, p[1] + ((q[1] - p[1]) * k) / m]);
    });
  }
  const my = (t + b) / 2,
    K = 22,
    n = P.length,
    v = [cx / 1000, -my / 1000, 0],
    uv = [0.5, 0.5],
    f = [];
  v[2] = frontZ(v[0], v[1]) + lift;
  for (let k = 1; k <= K; k++)
    for (const [x, y] of P) {
      const q = k / K,
        X = (cx + (x - cx) * q) / 1000,
        Y = -(my + (y - my) * q) / 1000,
        edge = Math.pow(q, 9);
      v.push(X, Y, frontZ(X, Y) + lift * (1 - edge) - 0.012 * edge);
      uv.push((X * 1000 - l) / (r - l), 1 - (-Y * 1000 - t) / (b - t));
    }
  for (let i = 0; i < n; i++) f.push(0, 1 + ((i + 1) % n), 1 + i);
  for (let k = 0; k < K - 1; k++)
    for (let i = 0; i < n; i++) {
      const a = 1 + k * n + i,
        c = 1 + k * n + ((i + 1) % n);
      f.push(a, c, c + n, a, c + n, a + n);
    }
  return geom(v, f, uv);
}
function glassTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 200;
  const x = c.getContext("2d");
  const g = x.createLinearGradient(0, 0, 0, 200);
  g.addColorStop(0, "#6b6b6b");
  g.addColorStop(0.45, "#a8a8a8");
  g.addColorStop(1, "#fff");
  x.fillStyle = g;
  x.fillRect(0, 0, 512, 200);
  const e = x.createRadialGradient(256, 130, 40, 256, 110, 300);
  e.addColorStop(0, "rgba(0,0,0,0)");
  e.addColorStop(1, "rgba(0,0,0,.72)");
  x.fillStyle = e;
  x.fillRect(0, 0, 512, 200);
  x.globalCompositeOperation = "lighter";
  x.filter = "blur(3px)";
  for (const [a, w, k] of [
    [70, 46, 0.5],
    [140, 16, 0.34],
    [318, 10, 0.3],
  ]) {
    x.fillStyle = `rgba(255,255,255,${k})`;
    x.beginPath();
    x.moveTo(a + 62, 0);
    x.lineTo(a + 62 + w, 0);
    x.lineTo(a + w, 200);
    x.lineTo(a, 200);
    x.fill();
  }
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}
/* Soft boxes for the reflections: a studio, not a room. */
function studio(r) {
  const s = new Scene();
  s.add(new Mesh(new SphereGeometry(20, 32, 16), new MeshBasicMaterial({ color: 0x060607, side: BackSide })));
  const box = (w, h, x, y, z, k) => {
    const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(k, k, k), side: 2 }));
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    s.add(m);
  };
  box(9, 4.5, -5, 9, 4, 9);
  box(2.2, 11, 10, 2, -1, 11);
  box(1.6, 9, -11, 0, -3, 7);
  box(14, 2, 0, -8, 5, 1.5);
  box(5, 3, 5, 6, 9, 1.6);
  const p = new PMREMGenerator(r),
    t = p.fromScene(s, 0.025).texture;
  p.dispose();
  return t;
}

let R,
  S,
  C,
  rig,
  parts,
  ok = null;
const texs = new Map();
export function texOf(cv) {
  let t = texs.get(cv);
  if (!t) {
    t = new CanvasTexture(cv);
    t.colorSpace = SRGBColorSpace;
    t.generateMipmaps = false;
    t.minFilter = LinearFilter;
    t.anisotropy = 4;
    texs.set(cv, t);
  }
  return t;
}

function init() {
  if (ok !== null) return ok;
  try {
    R = new WebGLRenderer({ antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: "low-power" });
    R.toneMapping = ACESFilmicToneMapping;
    R.toneMappingExposure = 1.05;
    R.setClearColor(0, 0);
    R.shadowMap.enabled = true;
    R.shadowMap.type = PCFSoftShadowMap;
  } catch {
    return (ok = false);
  }
  S = new Scene();
  S.environment = studio(R);
  C = new PerspectiveCamera(22, 1, 0.1, 40);
  C.position.set(0, 0.13, 5.55);
  C.lookAt(0, 0.13, 0);
  const rim = new DirectionalLight(0xffffff, 4.2);
  rim.position.set(2.5, 3, -3);
  S.add(rim);
  const rim2 = new DirectionalLight(0xffffff, 3);
  rim2.position.set(-3, 1.2, -3);
  S.add(rim2);
  const key = new DirectionalLight(0xffffff, 0.8);
  key.position.set(-2, 3, 4);
  S.add(key);
  const b = buildHead(S.environment);
  rig = b.rig;
  parts = b.parts;
  parts.key = key;
  S.add(rig);
  return (ok = true);
}
export function buildHead(env) {
  const black = new MeshPhysicalMaterial({ color: 0x0c0c0d, roughness: 0.34, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.1, envMapIntensity: 1.15 });
  const rig = new Group(),
    parts = {};
  rig.add(new Mesh(bodyGeo(), black));
  // ears
  for (const sx of [-1, 1]) {
    const sh = new Shape(),
      w = 0.13,
      h = 0.135,
      q = 0.06;
    sh.moveTo(-w + q, -h);
    sh.lineTo(w - q, -h);
    sh.quadraticCurveTo(w, -h, w, -h + q);
    sh.lineTo(w, h - q);
    sh.quadraticCurveTo(w, h, w - q, h);
    sh.lineTo(-w + q, h);
    sh.quadraticCurveTo(-w, h, -w, h - q);
    sh.lineTo(-w, -h + q);
    sh.quadraticCurveTo(-w, -h, -w + q, -h);
    const g = new ExtrudeGeometry(sh, { depth: 0.2, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 5, curveSegments: 8 });
    g.translate(0, 0, -0.1);
    const m = new Mesh(g, black);
    m.position.set(sx * 0.672, -0.03, 0);
    rig.add(m);
  }
  // antennas, each on its own joint so it can sway
  parts.ant = [];
  parts.black = black;
  for (const s of ["L", "R"]) {
    const [pts, , kc, kr] = G["a" + s],
      b = pts[0],
      j = new Group();
    j.position.set(b[0], b[1], 0);
    const c = new CatmullRomCurve3([[b[0] * 0.82, b[1] - 0.16], ...pts].map(([x, y]) => new Vector3(x - b[0], y - b[1], 0)));
    j.add(new Mesh(new TubeGeometry(c, 48, 0.026, 14), black));
    const k = new Mesh(new SphereGeometry(kr * 1.18, 32, 20), black);
    k.position.set(kc[0] - b[0], kc[1] - b[1], 0);
    j.add(k);
    rig.add(j);
    parts.ant.push(j);
  }
  const map = null;
  parts.glass = new MeshPhysicalMaterial({
    color: 0x050505,
    emissive: 0xffffff,
    emissiveMap: map,
    emissiveIntensity: 1,
    roughness: 0.12,
    clearcoat: 1,
    clearcoatRoughness: 0.04,
    envMapIntensity: 1.3,
  });
  rig.add(new Mesh(visorGeo(0.012, 16), new MeshPhysicalMaterial({ color: 0x030303, roughness: 0.25, clearcoat: 1, envMapIntensity: 0.8 })));
  rig.add(new Mesh(visorGeo(0.026, 0), parts.glass));

  rig.traverse((m) => {
    if (m.material) {
      m.material.envMap = env;
      m.castShadow = true;
    }
  });
  black.envMapIntensity = 1.15;
  return { rig, parts };
}
export const gl = () => init() && { R, env: S.environment };
/* Draw one head into a 2D canvas. pose: yaw, pitch, roll, sway, tint, glow, squash */
export function drawHead(cv, o) {
  if (!init()) return false;
  parts.glass.emissiveMap = texOf(o.screen);
  if (o.screen.fresh) {
    o.screen.fresh = false;
    parts.glass.emissiveMap.needsUpdate = true;
  }
  parts.glass.toneMapped = false;
  const w = cv.width,
    h = cv.height;
  if (!w || !h) return true;
  const s = R.getSize(new C.position.constructor());
  if (s.x < w || s.y < h) R.setSize(Math.max(s.x, w), Math.max(s.y, h), false);
  const H = R.domElement.height;
  R.setViewport(0, H - h, w, h);
  R.setScissor(0, H - h, w, h);
  R.setScissorTest(true);
  C.aspect = w / h;
  if (o.unit) {
    const d = 0.62 + h / (2 * Math.tan((11 * Math.PI) / 180) * o.unit);
    C.position.set(0, 0, d);
    C.lookAt(0, 0, 0);
    C.setViewOffset(w, h, w / 2 - o.x, h / 2 - o.y, w, h);
  } else {
    C.clearViewOffset();
    C.position.set(0, 0.13, 5.55);
    C.lookAt(0, 0.13, 0);
  }
  C.updateProjectionMatrix();
  rig.rotation.set(o.pitch || 0, o.yaw || 0, o.roll || 0);
  const q = o.squash || 0;
  rig.scale.set(1 + q * 0.5, 1 - q, 1 + q * 0.5);
  rig.position.y = -0.02 - q * 0.7;
  parts.ant[0].rotation.z = (o.sway || 0) + (o.perk || 0) * -0.12;
  parts.ant[1].rotation.z = (o.sway || 0) * 0.8 + (o.perk || 0) * 0.12;
  parts.ant[0].rotation.x = parts.ant[1].rotation.x = o.nod || 0;
  parts.glass.emissive.set(o.tint || "#ffffff");
  parts.glow?.color.set(o.tint || "#ffffff");
  parts.glass.emissiveIntensity = o.glow ?? 1;
  R.shadowMap.enabled = false;
  R.setClearColor(0, 0);
  R.clear();
  R.render(S, C);
  const x = cv.getContext("2d");
  x.clearRect(0, 0, w, h);
  x.drawImage(R.domElement, 0, 0, w, h, 0, 0, w, h);
  return true;
}
