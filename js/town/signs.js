/* What is at stake, spelled in blocks that stand in the town. Every block has more than one face, so when the answer comes the blocks turn over and spell that instead.
   Faces go front, top, back, bottom: each quarter turn brings the next one round. "w" is a white block with a black letter, "k" a black one with a white letter. */
import { Group, Mesh, BoxGeometry, MeshLambertMaterial, CanvasTexture, SRGBColorSpace, LinearMipmapLinearFilter, LinearFilter, BufferAttribute, Color } from "../vendor/three.js";
const cl = (v) => Math.min(1, Math.max(0, v)),
  back = (k) => {
    k = cl(k);
    const c = 1.4;
    return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2);
  },
  ez = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(2 - 2 * k, 3) / 2);
const SIGNS = {
  roof: {
    at: [-0.1, 2.36, 0.1],
    ry: 0,
    cell: 0.56,
    cols: 8,
    faces: [
      ["BIRTHDAY", "TODAY.", "w"],
      ["12 HOURS", "LEFT.", "k"],
    ],
  },
  hotel: {
    at: [17.9, 4.6, -1.5],
    ry: 0,
    cell: 0.58,
    cols: 8,
    faces: [
      ["FULLY", "BOOKED.", "w"],
      ["TABLE", "FOR TWO.", "k"],
    ],
  },
  lake: {
    at: [42.6, 0.06, -5.4],
    ry: 0,
    cell: 0.76,
    cols: 9,
    faces: [
      ["WHEN DO I", "LEAVE?", "w"],
      ["LEAVE NOW", "22 MIN.", "k"],
      ["HOW DO I", "SAY IT?", "k"],
      ["TANTI", "AUGURI.", "w"],
    ],
  },
};
const T = 176;
export function buildSigns(scene) {
  const chars = [...new Set(Object.values(SIGNS).flatMap((s) => s.faces.flatMap(([a, b]) => [...(a + b)])))].filter((c) => c !== " "),
    N = 8,
    rows = Math.ceil((chars.length * 2 + 2) / N),
    cv = document.createElement("canvas");
  cv.width = N * T;
  cv.height = rows * T;
  const g = cv.getContext("2d");
  const slot = (ch, k) => (ch === " " ? (k === "w" ? 0 : 1) : 2 + chars.indexOf(ch) * 2 + (k === "w" ? 0 : 1));
  const draw = (i, bg, fg, ch) => {
    const x = (i % N) * T,
      y = Math.floor(i / N) * T;
    g.fillStyle = bg;
    g.fillRect(x, y, T, T);
    if (!ch) return;
    g.save();
    g.beginPath();
    g.rect(x, y, T, T);
    g.clip();
    g.fillStyle = fg;
    g.font = `700 ${T * 0.84}px Geist, system-ui, sans-serif`;
    g.textAlign = "center";
    g.textBaseline = "alphabetic";
    g.fillText(ch, x + T / 2, y + T * 0.8);
    g.restore();
  };
  draw(0, "#fff", "#fff");
  draw(1, "#0a0a0b", "#0a0a0b");
  chars.forEach((c, i) => {
    draw(2 + i * 2, "#fff", "#0a0a0b", c);
    draw(3 + i * 2, "#0a0a0b", "#fff", c);
  });
  const map = new CanvasTexture(cv);
  map.colorSpace = SRGBColorSpace;
  map.generateMipmaps = true;
  map.minFilter = LinearMipmapLinearFilter;
  map.magFilter = LinearFilter;
  map.anisotropy = 8;
  const mat = new MeshLambertMaterial({ map, emissiveMap: map, emissive: new Color(1, 1, 1), emissiveIntensity: 0, toneMapped: false }),
    post = new MeshLambertMaterial({ color: 0x77777a, toneMapped: false }),
    out = {};
  for (const [id, s] of Object.entries(SIGNS)) {
    const G = new Group(),
      c = s.cell,
      cubes = [];
    G.position.set(...s.at);
    G.rotation.y = s.ry;
    const low = id === "lake" ? 1 : 0.16; // over the water the blocks stand clear of the people on the pier
    for (const x of [-0.36, 0, 0.36]) {
      const p = new Mesh(new BoxGeometry(0.07, low, 0.07), post);
      p.position.set(x * s.cols * c, low / 2, 0);
      G.add(p);
    }
    const bar = new Mesh(new BoxGeometry(s.cols * c, 0.05, 0.1), post);
    bar.position.y = low - 0.02;
    G.add(bar);
    for (let r = 0; r < 2; r++)
      for (let q = 0; q < s.cols; q++) {
        const e = c * 0.955,
          geo = new BoxGeometry(e, e, e),
          uv = geo.attributes.uv,
          a = new Float32Array(uv.array.length),
          k0 = s.faces[0][2];
        /* the box's own faces: +x, -x, +y, -y, +z, -z */
        for (let f = 0; f < 6; f++) {
          const n = { 4: 0, 2: 1, 5: 2, 3: 3 }[f],
            F = n === undefined ? null : s.faces[n % s.faces.length],
            i = F ? slot(F[r][q] || " ", F[2]) : slot(" ", s.faces[Math.min(1, s.faces.length - 1)][2] === "k" ? "w" : k0),
            tx = i % N,
            ty = Math.floor(i / N),
            in_ = 0.012;
          for (let v = 0; v < 4; v++) {
            const j = f * 4 + v;
            let U = uv.getX(j),
              W = uv.getY(j);
            if (f === 5) {
              U = 1 - U;
              W = 1 - W;
            }
            U = in_ + U * (1 - 2 * in_);
            W = in_ + W * (1 - 2 * in_);
            a[j * 2] = (tx + U) / N;
            a[j * 2 + 1] = 1 - (ty + 1 - W) / rows;
          }
        }
        geo.setAttribute("uv", new BufferAttribute(a, 2));
        const m = new Mesh(geo, mat);
        m.castShadow = m.receiveShadow = true;
        m.userData = { q, r, x: (q - (s.cols - 1) / 2) * c, y: low + (1.5 - r) * c };
        G.add(m);
        cubes.push(m);
      }
    scene.add(G);
    out[id] = { G, cubes, s, mat };
  }
  return out;
}
/* st: { up: 0..1 how far it has been built, from, to: which faces, u: 0..1 how far the turn has got } */
export function poseSign(S, st) {
  S.G.visible = !!st && st.up > 0.001;
  if (!S.G.visible) return;
  const c = S.s.cell,
    n = S.s.cols;
  for (const m of S.cubes) {
    const d = m.userData,
      a = cl(st.up * 1.9 - (d.q * 0.5 + (1 - d.r) * 1.6) / n),
      drop = 1 - back(a),
      k = ez(cl(st.u * 2.1 - ((d.q + d.r * 1.5) / n) * 1.1));
    m.visible = a > 0.001;
    m.position.set(d.x, d.y + (a < 1 ? drop * 5 : 0), Math.sin(Math.PI * k) * c * 0.85);
    m.rotation.x = ((st.from + (st.to - st.from) * k) * Math.PI) / 2;
  }
}
