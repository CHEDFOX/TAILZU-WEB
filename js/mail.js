// The Mail page: the opening scene (an envelope, and Blip climbing out of it), and the contents of its two clips.
// Everything here is a pure function of time, like the clips' engine (js/clip.js): scene.seek(t) draws second t exactly.
import { createClip, el, pad } from "./clip.js";
import { loadBlip, GREY } from "./feature.js";
import { reduced } from "./util.js";

const TAU = Math.PI * 2;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const eo = (k) => 1 - Math.pow(1 - k, 3);
const ei = (k) => k * k;
const io = (k) => (k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
/** A value that moves between keyframes [[t, v], …], smoothly. */
function track(t, keys) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i][0]) { const [a, va] = keys[i - 1], [b, vb] = keys[i]; return lerp(va, vb, io(seg(t, a, b))); }
  }
  return keys[keys.length - 1][1];
}
const $ = (s, r = document) => r.querySelector(s);

/** Sets opacity and a move on an element, only when they changed (a still frame writes nothing). */
function put(e, o, y = 0, s = 1) {
  const key = o.toFixed(3) + "|" + y.toFixed(1) + "|" + s.toFixed(3);
  if (e._k === key) return;
  e._k = key;
  e.style.opacity = o;
  e.style.transform = y || s !== 1 ? "translateY(" + y + "px)" + (s !== 1 ? " scale(" + s + ")" : "") : "";
}
function typed(e, text, t, t0, cps) {
  const n = Math.floor(clamp((t - t0) * cps, 0, text.length));
  if (e._n !== n) { e._n = n; e.textContent = text.slice(0, n); }
}
function words(parent, text, cls) {
  const out = [];
  text.split(" ").forEach((w, i, all) => {
    const s = el("span", "w" + (cls && i === 0 ? " " + cls : ""), w);
    parent.appendChild(s);
    if (i < all.length - 1) parent.appendChild(document.createTextNode(" "));
    out.push(s);
  });
  return out;
}
function reveal(list, t, t0, rate) {
  list.forEach((s, i) => {
    const o = clamp((t - (t0 + i / rate)) / .18);
    if (s._o !== o) { s._o = o; s.style.opacity = o; }
  });
}
const tick = () => {
  const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  s.setAttribute("viewBox", "0 0 12 12"); s.setAttribute("class", "tick"); s.setAttribute("aria-hidden", "true");
  const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p.setAttribute("d", "M2 6.5L5 9.5L10 3"); s.appendChild(p);
  return s;
};

// =================================================================================================== the enrolling clip
const ENROLL = { duration: 16, rest: 15.3 };
const ENROLL_BEATS = [
  { at: 0, caption: "Name your business." },
  { at: 3.8, caption: "Add four records." },
  { at: 8.6, caption: "Teach it your voice." },
  { at: 12.8, caption: "Choose drafts or sends." },
];
const RECORDS = ["MX", "SPF", "DKIM", "DMARC"];
const VOICE = ["About: small-batch linen shirts, made in Jaipur.", "Voice: warm, brief, first names.", "Sign-off: \u2014 Anaya, Linen & Loom"];

function page(card, name) { const p = el("div", "pg " + name); card.appendChild(p); return p; }
function field(label) {
  const f = el("div", "f2"), l = el("span", "ml", label), box = el("div", "inp"), v = el("span", "v"), c = el("i", "car");
  box.append(v, c); f.append(l, box);
  return { f, v, c };
}

function buildEnroll(card) {
  const p1 = page(card, "p1");
  const name = field("Business name"), dom = field("Your domain");
  const go = el("span", "pl go", "Continue");
  p1.append(name.f, dom.f, go);

  const p2 = page(card, "p2");
  p2.appendChild(el("p", "ml", "Records for linenandloom.com"));
  const rows = RECORDS.map((r, i) => {
    const row = el("div", "rec"), bar = el("i", "bar b" + i), copy = el("span", "copy", "Copy"), st = el("span", "st");
    const chk = el("em", "chk"), ok = el("em", "ok");
    chk.appendChild(el("span", "pu", "Checking\u2026"));
    ok.append(tick(), document.createTextNode("Found"));
    st.append(chk, ok);
    row.append(el("b", "", r), bar, copy, st);
    p2.appendChild(row);
    return { chk, ok, row };
  });

  const p3 = page(card, "p3");
  p3.appendChild(el("p", "ml", "Company voice"));
  const fill = el("span", "pl fill", "Fill from my website");
  p3.appendChild(fill);
  const lines = VOICE.map((text) => { const d = el("p", "vl"); p3.appendChild(d); return words(d, text, "k"); });

  const p4 = page(card, "p4");
  p4.appendChild(el("p", "ml", "How X0 replies"));
  const opts = [["Drafts", "I approve each one"], ["Sends", "after a short wait"]].map(([a, b]) => {
    const o = el("div", "opt"), ring = el("i", "ring"), rad = el("i", "rad"), dot = el("i"), txt = el("span", "ot");
    rad.appendChild(dot);
    txt.append(el("b", "", a), document.createTextNode(" \u2014 " + b));
    o.append(rad, txt, ring);
    p4.appendChild(o);
    return { ring, dot };
  });
  return { pages: [p1, p2, p3, p4], name, dom, go, rows, fill, lines, opts };
}

function renderEnroll(t, P) {
  // each page: in over .45 s from its beat's start, out over .4 s before the next, the last out over the loop's end
  const starts = [0, 3.8, 8.6, 12.8], ends = [3.8, 8.6, 12.8, 16];
  P.pages.forEach((p, i) => {
    const a = i === 0 ? eo(seg(t, 0, .5)) : eo(seg(t, starts[i], starts[i] + .5));
    const b = i === 3 ? seg(t, 15.5, 16) : seg(t, ends[i] - .4, ends[i]);
    const o = a * (1 - b);
    put(p, o, (1 - a) * 10 - b * 6);
    p.style.visibility = o < .01 ? "hidden" : "visible";
  });
  // 1. the form
  typed(P.name.v, "Linen & Loom", t, .7, 11);
  typed(P.dom.v, "linenandloom.com", t, 1.9, 13);
  put(P.name.c, t > .6 && t < 1.9 ? 1 : 0);
  put(P.dom.c, t >= 1.9 && t < 3.3 ? 1 : 0);
  const ready = t > 3.2, press = t > 3.35 && t < 3.55;
  P.go.classList.toggle("on", ready);
  put(P.go, 1, 0, press ? .93 : 1);
  // 2. the records: each row's check ends in turn, a second apart
  P.rows.forEach((r, i) => {
    const done = seg(t, 5.0 + i * 1.0, 5.25 + i * 1.0);
    const lead = seg(t, 4.1 + i * .12, 4.5 + i * .12);
    put(r.row, lead, (1 - lead) * 8);
    put(r.chk, 1 - done);
    put(r.ok, done, (1 - done) * 4);
  });
  // 3. the voice: the button presses, three lines write themselves
  const pressed = t > 9.7;
  P.fill.classList.toggle("on", pressed);
  put(P.fill, 1, 0, t > 9.55 && t < 9.8 ? .94 : 1);
  P.lines.forEach((ws, i) => reveal(ws, t, 10.1 + i * 1.0, 6.5));
  // 4. the mode: drafts is chosen from the start; the choice moves to sends
  const move = eo(seg(t, 14.5, 14.9));
  P.opts[0].ring.style.opacity = 1 - move; P.opts[0].dot.style.opacity = 1 - move;
  P.opts[1].ring.style.opacity = move; P.opts[1].dot.style.opacity = move;
}

// ===================================================================================================== the reply clip
const FLOW = { duration: 15, rest: 14.2 };
const FLOW_BEATS = [
  { at: 0, caption: "A customer writes in." },
  { at: 3.0, caption: "X0 writes the reply." },
  { at: 7.0, caption: "It waits. You can stop it." },
  { at: 10.2, caption: "Then it sends." },
  { at: 11.8, caption: "The careful ones wait for you." },
];
const REPLY = "Hi Priya, of course. I\u2019ve switched order #4821 to size L. It ships tomorrow morning, and the tracking link will come by email.";

function mail(who, subject, cls) {
  const m = el("div", "mrow " + (cls || "")), av = el("i", "av", who ? who[0] : ""), tx = el("div", "mt");
  tx.append(el("span", "ml", who || "New"), el("p", "ms", subject));
  m.append(av, tx);
  return m;
}

function buildFlow(card) {
  const a = el("div", "pg fa");
  const m1 = mail("Priya Sharma", "Order #4821 \u2014 can I change the size?");
  const sheet = el("div", "rs");
  const dots = el("div", "dots3"); dots.append(el("i"), el("i"), el("i"));
  const label = el("span", "ml", "Reply to Priya"), body = el("p", "rb"), sign = el("p", "rsig", "\u2014 Anaya, Linen & Loom");
  const ws = words(body, REPLY);
  sheet.append(label, body, sign, dots);
  const act = el("div", "act"), status = el("p", "stat"), line = el("div", "wait"), fillL = el("i"), btns = el("div", "btns");
  line.appendChild(fillL);
  const stop = el("span", "pl", "Stop");
  btns.append(stop, el("span", "pl chip", "Shorter"), el("span", "pl chip", "Warmer"), el("span", "pl chip", "More formal"));
  const sline = el("div", "sl"); sline.append(status, line);
  act.append(sline, btns);
  a.append(m1, sheet, act);

  const b = el("div", "pg fb");
  const r1 = mail("Priya Sharma", "Order #4821 \u2014 can I change the size?", "past"), tag1 = el("span", "tag", "Sent \u00b7 09:16");
  r1.appendChild(tag1);
  const r2 = mail("", "Refund for order #4790?"), tag2 = el("span", "tag need", "Draft \u2014 needs you");
  r2.appendChild(tag2);
  b.append(r1, r2);
  card.append(a, b);
  return { a, b, m1, sheet, label, dots, ws, sign, status, fillL, btns, r1, r2, act, sent: null };
}

// the countdown runs as a film would: 2:00 to 0:00 across the beat, ending as the line fills
const wait = (t) => Math.ceil(120 * (1 - seg(t, 7.0, 10.1)));
function renderFlow(t, F) {
  // the first four beats share one composition; the fifth is the inbox
  const toB = seg(t, 11.55, 12.05), end = seg(t, 14.5, 15);
  put(F.a, (1 - toB), 0); F.a.style.visibility = toB > .99 ? "hidden" : "visible";
  put(F.b, toB * (1 - end), (1 - toB) * 8); F.b.style.visibility = toB < .01 || end > .99 ? "hidden" : "visible";
  const arr = eo(seg(t, .35, 1.0)), drafting = eo(seg(t, 3.0, 3.4));
  put(F.label, drafting); put(F.act, drafting);
  put(F.m1, arr, (1 - arr) * -14);
  // the thinking dots, then the reply writing itself word by word, then the signature
  const dots = seg(t, 3.15, 3.5) * (1 - seg(t, 4.1, 4.4));
  put(F.dots, dots);
  reveal(F.ws, t, 4.3, 8.6);
  put(F.sign, eo(seg(t, 6.95, 7.35)));
  // the bottom row: drafting, then the countdown, then sent
  const sentNow = t >= 10.2;
  let s;
  if (t < 7.0) s = t >= 4.3 ? "Drafting\u2026" : "";
  else if (!sentNow) { const w = wait(t); s = "Sends in " + Math.floor(w / 60) + ":" + pad(w % 60); }
  else s = "Sent \u00b7 09:16";
  if (F.status._s !== s) {
    F.status._s = s;
    F.status.textContent = s;
    if (sentNow) F.status.insertBefore(tick(), F.status.firstChild);
  }
  put(F.status, t >= 4.3 ? 1 : 0);   // (the row itself is in .act)
  F.fillL.style.transform = "scaleX(" + (t < 7 ? 0 : sentNow ? 1 : seg(t, 7.0, 10.1)) + ")";
  put(F.btns, eo(seg(t, 7.15, 7.6)) * (1 - seg(t, 10.2, 10.55)), 0);
  // the inbox: the first mail has been sent; the careful one lands and waits for you
  put(F.r1, 1, 0);
  const land = eo(seg(t, 12.5, 13.1));
  put(F.r2, land, (1 - land) * -16);
  put(F.r2.lastChild, eo(seg(t, 13.3, 13.8)));
  put(F.r1.lastChild, eo(seg(t, 12.1, 12.5)));
}

// ================================================================================= the eye, drawn crisp
// The performer dithers his whole body, eye included, into 46 cells from head to foot: at any size this page can afford the
// eye is a handful of cells and he reads as a dark blob. The peek (createBlip) draws its face solid over the dots, and that is
// what people know him by, so the full figure gets the same: his eye, lid and brow are drawn over the dithered head, at the
// head's own place in the figure (the renderer's numbers: head centre .3 H from the top, eye a little left and above it).
// g is the context the performer was drawn on, (x, y) its feet, p the pose it was given, now its clock.
function eyeOver(g, x, y, H, p, now) {
  const tt = (now + 5000) / 1000, sqx = p.sqx == null ? 1 : p.sqx, sqy = p.sqy == null ? 1 : p.sqy;
  const R = .16 * H, hy = .3 * H + (p.bob || 0) * H - (p.headLift || 0) * H;
  const er = .09 * H, ink = "#0F0D0B";
  const lid = p.lid == null ? .18 : p.lid, blink = p.eye === "shut" || lid > .94 || ((tt * 1000 + 300) % 3100) < 130;
  g.save();
  g.translate(x, y - (p.hop || 0) * H); g.scale(sqx, sqy);
  g.translate(0, hy + R - H); g.rotate(p.tilt || 0);
  const ex = -.005 * H, ey = -.012 * H - R;
  g.lineCap = "round";
  g.fillStyle = ink; g.beginPath(); g.arc(ex, ey, er + .016 * H, 0, TAU); g.fill();
  if (blink) {
    g.fillStyle = "#BDBDBD"; g.beginPath(); g.arc(ex, ey, er, 0, TAU); g.fill();
    g.strokeStyle = ink; g.lineWidth = Math.max(1.2, .014 * H); g.beginPath(); g.moveTo(ex - er * .8, ey + .01 * H); g.lineTo(ex + er * .8, ey + .01 * H); g.stroke();
  } else {
    g.fillStyle = "#F4F4F4"; g.beginPath(); g.arc(ex, ey, er, 0, TAU); g.fill();
    const look = p.look || [0, 0], pr = p.eye === "wide" ? .05 * H : p.eye === "tiny" ? .022 * H : .042 * H;
    const px = ex + look[0] * .034 * H * 1.15, py = ey + .004 * H + look[1] * .026 * H * 1.15;
    g.fillStyle = ink; g.beginPath(); g.arc(px, py, pr, 0, TAU); g.fill();
    g.fillStyle = "#F4F4F4"; g.beginPath(); g.arc(px - pr * .38, py - pr * .42, pr * .3, 0, TAU); g.fill();
    if (lid > .01) {
      g.save(); g.beginPath(); g.arc(ex, ey, er + .001 * H, 0, TAU); g.clip();
      const ly0 = ey - er + 2 * er * lid;
      g.fillStyle = "#3A3A3A"; g.fillRect(ex - er - 1, ey - er - 1, 2 * er + 2, ly0 - (ey - er) + 1);
      g.strokeStyle = ink; g.lineWidth = Math.max(1, .014 * H); g.beginPath(); g.moveTo(ex - er, ly0); g.lineTo(ex + er, ly0); g.stroke();
      g.restore();
    }
  }
  const br = p.brows == null ? .45 : p.brows, by = ey - er - .03 * H - br * .022 * H;
  g.strokeStyle = ink; g.lineWidth = Math.max(1.4, .022 * H);
  g.beginPath();
  if (br < -.2) { g.moveTo(ex - er * .95, by - .012 * H); g.quadraticCurveTo(ex, by + .02 * H, ex + er * .95, by - .012 * H); }
  else { g.moveTo(ex - er * .95, by + .01 * H); g.quadraticCurveTo(ex, by - .028 * H, ex + er * .95, by + .01 * H); }
  g.stroke();
  g.restore();
}

// ============================================================================================== the opening scene
// The envelope is drawn in the page (two SVGs and two canvases, front to back: the envelope's back and open flap, a canvas
// Blip peeks on, the envelope's front and the flap while it is closed, a canvas Blip hangs and falls on). In scene
// units (the view is 740 x 460, from 30,70): the envelope's body is 85..525 across and 250..510 down, the ground at 510.
const ENV = { x0: 85, x1: 525, top: 250, bot: 510, cx: 305, flap: 160 };
const OX = 30, OY = 70;     // the scene's top left, in scene units (the SVGs' viewBox starts there, and is 740 x 460)
const VW = 740;
const HB = 240;             // Blip's height, in scene units
const PEEK_X = 438;         // where he peeks over the open edge, and where his hands take hold of it
const LAND_X = 618;         // where he lands, beside the envelope
// Where his hands are in the figure, as a share of his height from the top, when his arms are up in a V (the renderer's arm
// is two links, a1 then a1 + a2 from straight down): so the feet can be put where the hands land on the edge.
const HANG = [2.3, .5];
const HAND_Y = .555 + Math.cos(HANG[0]) * .2 + Math.cos(HANG[0] + HANG[1]) * .18 + Math.cos(HANG[0] + HANG[1]) * .035;
const END = 7;              // the scene's length; after it he rests and idles

function startScene(B) {
  const scene = $("#scene"), cvIn = $("#cv-in"), cvOut = $("#cv-out");
  const flapFront = $("#flap-front"), flapBack = $("#flap-back");
  const words = $("#words"), lab = $(".lab", words), h1 = $("h1", words), sub = $(".sub", words);
  const cue = $("#cue"), again = $("#replay");
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const gIn = cvIn.getContext("2d"), gOut = cvOut.getContext("2d");
  let k = 1, W = 0, Ht = 0, hp = HB;

  let peek = null, perf = null;
  const S = { pose: null };
  if (B) {
    peek = B.createBlip({ height: HB, pale: GREY.pale, ink: GREY.ink });
    perf = B.createPerformer({ dpr, dot: GREY.dot, sticker: GREY.sticker, glow: GREY.glow });
    B.BLIP_GESTURES.scene = () => S.pose;
    perf.play("scene", { now: -5000 });
    B.POSES.scene = { rise: 0, tilt: 0, brows: 0, lid: .18, hands: 0, hop: 0, neck: 0 };
    peek.pose("scene");
  }
  const rest = (name, lt) => B.gesturePose(name, lt, 0);

  function fit() {
    W = scene.clientWidth; Ht = scene.clientHeight; k = W / VW; hp = HB * k;
    for (const c of [cvIn, cvOut]) { c.width = Math.round(W * dpr); c.height = Math.round(Ht * dpr); }
    if (peek) peek.size(hp);
    last = null;
  }
  let last = null;
  new ResizeObserver(() => { fit(); if (last != null) frame(last); }).observe(scene);

  // where he is looking in idle: at the pointer, eased
  const gaze = { x: 0, y: .1, tx: 0, ty: .1 };
  addEventListener("pointermove", (e) => {
    const r = cvOut.getBoundingClientRect(), fx = r.left + (LAND_X - OX) * k, fy = r.top + (ENV.bot - HB * .7 - OY) * k;
    gaze.tx = clamp((e.clientX - fx) / 260, -1, 1); gaze.ty = clamp((e.clientY - fy) / 260, -1, 1);
  }, { passive: true });

  // ---- his poses
  function hangPose(t) {
    const u = t - 4.1, sw = Math.sin(u * TAU * .8), ramp = eo(seg(u, 0, .5));
    return Object.assign(rest("rest", 0), {
      ra: [HANG[0], HANG[1]], la: [HANG[0], HANG[1]], mouth: "flat", eye: "wide", lid: .05, brows: .25, look: [.2, .6],
      tilt: -.03 + .05 * sw * ramp, legs: [{ th: .12 + .3 * sw * ramp, lift: 0 }, { th: -.1 + .3 * sw * ramp, lift: 0 }],
    });
  }
  function fallPose(u) {
    return Object.assign(rest("rest", 0), {
      ra: [2.35, .2], la: [2.35, .2], mouth: "o", eye: "wide", lid: 0, brows: .8, tilt: -.1 * Math.sin(Math.PI * u), look: [.4, .2],
      legs: [{ th: .4, lift: 0 }, { th: -.4, lift: 0 }],
    });
  }
  // standing: upright, arms down, the eye open (the renderer's "rest" crouches with its legs splayed)
  function upright(t) {
    return Object.assign(rest("rest", 0), { ra: [.2, .16], la: [.2, .16], legs: [{ th: .04, lift: 0 }, { th: -.04, lift: 0 }], lid: 0, eye: undefined, tilt: -.03, brows: .5, mouth: "smile", bob: Math.sin(t * TAU * .9) * .006, look: [0, .15] });
  }
  function standPose(t) {
    // done (a hop and a grin) from 5.6 s, easing to rest from 6.2 s, then idling
    const done = rest("done", Math.max(0, t - 5.6)), idle = upright(t);
    const p = t < 6.2 ? done : B.blendPose(done, idle, io(seg(t, 6.2, 6.7)));
    gaze.x += (gaze.tx - gaze.x) * .12; gaze.y += (gaze.ty - gaze.y) * .12;
    const look = reduced ? [0, .1] : [gaze.x, gaze.y], f = seg(t, 6.3, 6.8);
    p.look = [lerp(p.look[0], look[0], f), lerp(p.look[1], look[1], f)];
    return p;
  }

  function frame(t) {
    last = t;
    // the envelope: a small shake, then the flap lifts about its top edge
    const sh = seg(t, .25, .95), rot = Math.sin(TAU * 7 * (t - .25)) * Math.sin(Math.PI * sh) * (sh > 0 && sh < 1 ? 1 : 0);
    scene.style.transform = rot ? "rotate(" + (rot * 1.6).toFixed(3) + "deg)" : "";
    const th = Math.PI * io(seg(t, 1.0, 2.2)), c = Math.cos(th), apex = ENV.top + ENV.flap * c;
    flapFront.setAttribute("points", `${ENV.x0},${ENV.top} ${ENV.x1},${ENV.top} ${ENV.cx},${apex.toFixed(1)}`);
    flapBack.setAttribute("points", `${ENV.x0},${ENV.top} ${ENV.x1},${ENV.top} ${ENV.cx},${apex.toFixed(1)}`);
    flapFront.style.visibility = c >= 0 ? "visible" : "hidden";
    flapBack.style.visibility = c < 0 ? "visible" : "hidden";
    flapBack.classList.toggle("in", c < -.02);

    // the words
    put(lab, eo(seg(t, 6.15, 6.55)), (1 - eo(seg(t, 6.15, 6.55))) * 10);
    put(h1, eo(seg(t, 6.3, 6.95)), (1 - eo(seg(t, 6.3, 6.95))) * 14);
    put(sub, eo(seg(t, 6.5, 7.0)), (1 - eo(seg(t, 6.5, 7.0))) * 14);
    put(cue, eo(seg(t, 6.8, 7.2)));
    const done = t >= END;
    again.hidden = !done || reduced;

    for (const g of [gIn, gOut]) { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cvIn.width, cvIn.height); g.setTransform(dpr, 0, 0, dpr, -OX * k * dpr, -OY * k * dpr); }
    if (!peek) return;

    // 1. peeking over the open edge: he rises, looks left, then right, brows up; then he ducks to climb round
    const rise = t < 2.2 ? 0 : t < 3.85 ? eo(seg(t, 2.2, 2.9)) : 1 - ei(seg(t, 3.85, 4.08));
    if (rise > .005) {
      const neck = .5 * io(seg(t, 3.55, 3.85)), look = track(t, [[2.7, 0], [2.95, -1], [3.2, -1], [3.45, 1], [3.7, 1], [3.95, 0]]);
      const down = track(t, [[3.5, 0], [3.8, 1]]);
      Object.assign(B.POSES.scene, { rise, brows: .1 + .85 * seg(t, 2.55, 2.85) * (1 - seg(t, 3.7, 3.95)), neck, tilt: .04 - .12 * neck, lid: .1 });
      peek.snap();
      peek.lookAt([PEEK_X * k + look * 300 * k, ENV.top * k - 30 * k + down * 260 * k]);
      const cell = Math.max(1, Math.round(hp / 46 * dpr) / dpr);
      peek.draw(gIn, PEEK_X * k, ENV.top * k, t, 2 / cell);
    }

    // 2. hanging by his hands off the front edge (the first of him in front of the envelope), then the drop and the hop
    let x = 0, y = 0, p = null, a = 1, tilt = 0;
    if (t >= 4.1 && t < 5.0) {
      // the cut: on the frame his head is all the way down behind the edge, he is simply there, taking hold (no cross-fade)
      const e = eo(seg(t, 4.1, 4.4));
      x = PEEK_X; y = ENV.top + HB * (1 - HAND_Y) + (1 - e) * 16; p = hangPose(t);
      tilt = Math.sin((t - 4.1) * TAU * .8) * .1 * eo(seg(t, 4.1, 4.6));
    } else if (t >= 5.0 && t < 5.5) {
      const u = (t - 5.0) / .5, y0 = ENV.top + HB * (1 - HAND_Y);
      x = lerp(PEEK_X, LAND_X, eo(u)); y = y0 + (ENV.bot - y0) * ei(u) - 26 * Math.sin(Math.PI * u); p = fallPose(u);
    } else if (t >= 5.5) {
      x = LAND_X; y = ENV.bot; p = standPose(t);
      // the landing: squashed from the feet, springing back
      const u = t - 5.5;
      if (u < .8) { const q = .22 * Math.exp(-u * 9) * Math.cos(u * 24); p.sqy = 1 - q; p.sqx = 1 + q * .7; }
    }
    if (p) {
      S.pose = p;
      const px = x * k, py = y * k, hand = (ENV.top - 0) * k;
      gOut.save();
      gOut.globalAlpha = a;
      if (tilt) { gOut.translate(px, hand); gOut.rotate(tilt); gOut.translate(-px, -hand); }
      perf.draw(gOut, px, py, hp, t * 1000);
      eyeOver(gOut, px, py, hp, p, t * 1000);
      gOut.restore();
    }
  }

  // ---- the clock: plays once from the start, then idles (blinks, looks at the pointer) while the page is in view
  const st = { t: 0, from: 0, raf: 0, on: false, seen: true };
  function loop(ms) {
    st.raf = 0;
    if (!st.on) return;
    const t = (ms - st.from) / 1000;
    if (t < END) frame(t); else if (ms - (st.lastIdle || 0) > 40) { st.lastIdle = ms; frame(t); }
    st.raf = requestAnimationFrame(loop);
  }
  function play(at = 0) {
    st.on = true; st.from = performance.now() - at * 1000;
    if (!st.raf) st.raf = requestAnimationFrame(loop);
  }
  function stop() { st.on = false; if (st.raf) cancelAnimationFrame(st.raf); st.raf = 0; }
  function seek(t) { stop(); frame(t); }

  fit();
  const api = window.scene = { seek, play, replay() { again.hidden = true; play(0); }, get duration() { return END; } };
  again.addEventListener("click", () => api.replay());
  if (reduced) { frame(END + .5); }
  else {
    frame(0);
    const view = new IntersectionObserver(([e]) => {
      st.seen = e.isIntersecting;
      if (!st.seen) { if (st.on) { st.paused = performance.now(); stop(); } }
      else if (st.paused != null) { st.from += performance.now() - st.paused; st.paused = null; play(((performance.now() - st.from) / 1000)); }
    });
    view.observe(scene);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) { if (st.on) { st.paused = performance.now(); stop(); } }
      else if (st.paused != null && st.seen) { st.from += performance.now() - st.paused; st.paused = null; play((performance.now() - st.from) / 1000); }
    });
    play(0);
  }
}

// ================================================================================ Blip, small, peeking over the flow card
function startPeek(B, clip) {
  const cv = $("#cv-peek"), host = cv.parentElement;
  const dpr = Math.min(2, window.devicePixelRatio || 1), g = cv.getContext("2d");
  const peek = B.createBlip({ height: 90, pale: GREY.pale, ink: GREY.ink });
  B.POSES.watch = { rise: 0, tilt: 0, brows: 0, lid: .18, hands: 0, hop: 0, neck: 0 };
  peek.pose("watch");
  let Hp = 0, w = 0, h = 0;
  const fit = () => {
    const cw = host.clientWidth;
    Hp = clamp(cw * .17, 70, 118); w = cw; h = Math.round(Hp * .74);
    cv.style.width = w + "px"; cv.style.height = h + "px"; cv.style.top = -h + "px";
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    peek.size(Hp);
  };
  new ResizeObserver(fit).observe(host); fit();
  // called by the clip with its time: where he is, and what he is looking at
  return function draw(t, rect) {
    if (!cv.offsetParent) return;
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
    const up = t < 14.5 ? eo(seg(t, .5, 1.2)) : 1 - ei(seg(t, 14.5, 14.95));
    const nod = Math.sin(Math.PI * seg(t, 10.2, 10.65)) * .22;
    const brows = .15 + .7 * seg(t, .8, 1.2) * (1 - seg(t, 2.4, 3)) + .7 * seg(t, 12.4, 12.8) * (1 - seg(t, 13.6, 14));
    Object.assign(B.POSES.watch, { rise: up * 1.04 - nod, brows, tilt: .04 - .06 * nod / .22 * 0, lid: t > 4.2 && t < 7 ? .04 : .18 });
    peek.snap();
    // he reads the reply as it writes: across the card while the words come, then at the second mail
    const x = t < 4.3 ? .25 : t < 7 ? lerp(.15, .85, seg(t, 4.3, 7)) : t < 12.2 ? .6 : .5;
    const y = t < 3 ? 1.1 : t < 7 ? 1.6 : t < 12.2 ? 1.4 : 2.2;
    peek.lookAt([w * x, h + Hp * y * .3 + 20]);
    const cell = Math.max(1, Math.round(Hp / 46 * dpr) / dpr);
    peek.draw(g, w * .2, h, t, 2 / cell);
  };
}

// ================================================================================= Blip, standing, at the page's close
function startStand(B) {
  const cv = $("#cv-stand"), dpr = Math.min(2, window.devicePixelRatio || 1), g = cv.getContext("2d");
  const P = B.createPerformer({ dpr, dot: GREY.dot, sticker: GREY.sticker, glow: GREY.glow });
  const S = { pose: null };
  B.BLIP_GESTURES.stand = () => S.pose;
  P.play("stand", { now: -5000 });
  let w = 0, h = 0, seen = false, raf = 0, from = performance.now();
  const fit = () => { w = cv.clientWidth; h = cv.clientHeight; cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); draw(7.5); };
  function draw(t) {
    const p = S.pose = Object.assign(B.gesturePose("rest", 0, 0), { ra: [.2, .16], la: [.2, .16], legs: [{ th: .04, lift: 0 }, { th: -.04, lift: 0 }], lid: 0, tilt: -.03, brows: .5, bob: Math.sin(t * TAU * .9) * .006, look: [0, .15] });
    const H = Math.min(h - 10, w * 1.1);
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
    P.draw(g, w / 2, h - 4, H, t * 1000);
    eyeOver(g, w / 2, h - 4, H, p, t * 1000);
  }
  function loop(ms) { raf = 0; if (!seen) return; draw(7.5 + (ms - from) / 1000); raf = requestAnimationFrame(loop); }
  new ResizeObserver(fit).observe(cv);
  fit();
  if (reduced) return;
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !raf) raf = requestAnimationFrame(loop); }).observe(cv);
}

// ======================================================================================================== go
const enroll = $('[data-clip="enroll"]'), flow = $('[data-clip="flow"]');
let drawPeek = null;
createClip(enroll, { name: "enroll", ...ENROLL, beats: ENROLL_BEATS, build: buildEnroll, render: renderEnroll });
createClip(flow, {
  name: "flow", ...FLOW, beats: FLOW_BEATS, build: buildFlow,
  render: (t, F) => { renderFlow(t, F); if (drawPeek) drawPeek(t); },
});

const B = await loadBlip();
if (B) {
  const clip = window.clips.find((c) => c.name === "flow");
  drawPeek = startPeek(B, clip);
  clip.seek(clip.t);
  startStand(B);
}
startScene(B);
