// Ep 5, family A: "the mechanism opened up". A clockmaker's bench seen from above under one work lamp;
// brass wheels, steel parts and engraved plates lie on it (the bench is the XY plane, parts rise toward +Z).
import { THREE, clamp, ease, easeOut, easeIn, rnd, makeStage, ready, W, H } from "../stage.js";
export { THREE, clamp, ease, easeOut, easeIn, rnd, W, H };

export const K = { ink: "#0f0f0f", paper: "#f5f3ee", orange: "#f7931a", brass: "#f2c84b", muted: "#9b978d", line: "#2a2a28", red: "#ff5a4a" };
export const TAU = Math.PI * 2;
/** World units per screen pixel on the bench when the camera sits 20 units above it at fov 32. */
export const U = 0.01062;

/** Run a scene: `build()` is called once fonts are in and returns the frame function. */
export function run(build) { let f = null; ready((t) => { if (!f) f = build(); f(t); }); }

function benchTexture(tone) {
  const c = document.createElement("canvas"); c.width = 2048; c.height = 1024;
  const g = c.getContext("2d");
  g.fillStyle = tone; g.fillRect(0, 0, c.width, c.height);
  for (let i = 0; i < 2600; i++) {            // long grain
    const y = rnd(i, 11) * c.height, x = rnd(i, 12) * c.width, l = 60 + rnd(i, 13) * 340;
    g.strokeStyle = rnd(i, 14) > 0.5 ? `rgba(0,0,0,${0.05 + 0.16 * rnd(i, 15)})` : `rgba(255,225,170,${0.015 + 0.05 * rnd(i, 16)})`;
    g.lineWidth = 0.6 + rnd(i, 17) * 1.8;
    g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + l * 0.3, y + (rnd(i, 18) - 0.5) * 9, x + l * 0.7, y + (rnd(i, 19) - 0.5) * 9, x + l, y + (rnd(i, 20) - 0.5) * 6); g.stroke();
  }
  for (let i = 0; i < 90; i++) {              // nicks and scratches from years of work
    const x = rnd(i, 21) * c.width, y = rnd(i, 22) * c.height, a = rnd(i, 23) * TAU, l = 8 + rnd(i, 24) * 46;
    g.strokeStyle = `rgba(255,235,200,${0.04 + 0.07 * rnd(i, 25)})`; g.lineWidth = 0.8;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

/** The stage: bench plane, work lamp (shadow-casting spot), a small generated environment for the metal. */
export function bench({ fov = 32, bloom = [0.2, 0.5, 0.88], lamp = [-7, 8, 17], aim = [0, 0, 0], power = 3.4, cone = 0.52,
  tint = "#ffe1a3", tone = "#2e261f", ambient = 0.1, floor = true, envWarm = 1 } = {}) {
  const st = makeStage({ fov, shift: 0, bloom });
  const { renderer, scene } = st;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  scene.background = new THREE.Color("#070706");

  const es = new THREE.Scene(); es.background = new THREE.Color("#030303");
  const panel = (w, h, col, k, pos) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(...pos); m.lookAt(0, 0, 0); es.add(m);
  };
  panel(34, 34, "#a88a50", 0.55 * envWarm, [0, 0, 22]);      // the dim room above the bench
  panel(7, 7, "#ffdc96", 10, [lamp[0] * 1.2, lamp[1] * 1.2, 14]);   // the lamp head
  panel(26, 5, "#f7931a", 0.9, [16, -6, 5]);
  panel(26, 5, "#8f8a80", 0.7, [-16, 4, 4]);
  panel(30, 5, "#6d665a", 0.6, [0, 16, 3]);
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(es, 0.035).texture;

  let floorMesh = null;
  if (floor) {
    const bt = benchTexture(tone);
    floorMesh = new THREE.Mesh(new THREE.PlaneGeometry(96, 48), new THREE.MeshStandardMaterial({ map: bt, roughness: 0.93, metalness: 0, envMapIntensity: 0.12 }));
    floorMesh.receiveShadow = true; scene.add(floorMesh);
  }
  const spot = new THREE.SpotLight(tint, power, 0, cone, 0.95, 0);
  spot.position.set(...lamp); spot.target.position.set(...aim); scene.add(spot, spot.target);
  spot.castShadow = true; spot.shadow.mapSize.set(2048, 2048); spot.shadow.bias = -0.0006; spot.shadow.normalBias = 0.02;
  spot.shadow.radius = 5; spot.shadow.camera.near = 2; spot.shadow.camera.far = 70;
  scene.add(new THREE.AmbientLight("#fff3dd", ambient));
  return { ...st, spot, floor: floorMesh };
}

// ---------- metal ----------
let _brush = null;
function brush() {
  if (_brush) return _brush;
  const c = document.createElement("canvas"); c.width = c.height = 256; const g = c.getContext("2d");
  g.fillStyle = "#b0b0b0"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) { const v = 120 + Math.floor(rnd(i, 31) * 120); g.fillStyle = `rgba(${v},${v},${v},0.35)`; g.fillRect(rnd(i, 32) * 256, rnd(i, 33) * 256, 30 + rnd(i, 34) * 120, 1); }
  _brush = new THREE.CanvasTexture(c); _brush.wrapS = _brush.wrapT = THREE.RepeatWrapping; _brush.repeat.set(0.6, 0.6);
  return _brush;
}
export const brass = (o = {}) => new THREE.MeshStandardMaterial({ color: "#d1a543", metalness: 0.88, roughness: 0.5, roughnessMap: brush(), ...o });
export const oldBrass = (o = {}) => new THREE.MeshStandardMaterial({ color: "#8f7436", metalness: 0.8, roughness: 0.75, roughnessMap: brush(), ...o });
export const steel = (o = {}) => new THREE.MeshStandardMaterial({ color: "#9a9ea6", metalness: 0.95, roughness: 0.42, roughnessMap: brush(), ...o });
export const gun = (o = {}) => new THREE.MeshStandardMaterial({ color: "#34353a", metalness: 0.85, roughness: 0.55, roughnessMap: brush(), ...o });
export const hotMetal = (k = 0.9, col = K.orange, o = {}) => new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: k, metalness: 0.5, roughness: 0.45, ...o });

function sh(m) { m.castShadow = true; m.receiveShadow = true; return m; }
export { sh as shadowed };

/** A toothed wheel outline. Teeth sit at 0.2..0.7 of each step (see meshAngle). `saw` gives ratchet teeth. */
export function gearShape({ n = 24, r = 2, th = 0.3, hole = 0.2, spokes = 5, rim = 0.4, hub = 0.6, sw = 0.34, saw = 0, club = false } = {}) {
  const s = new THREE.Shape(), rr = r - th, st = TAU / n;
  const P = (rad, a) => [rad * Math.cos(a), rad * Math.sin(a)];
  for (let i = 0; i < n; i++) {
    const a = i * st;
    let pts;
    if (saw) pts = saw > 0 ? [[rr, a], [r, a + st * 0.06], [rr, a + st * 0.98]] : [[rr, a + st * 0.02], [r, a + st * 0.94], [rr, a + st]];
    else if (club) pts = [[rr, a], [rr, a + st * 0.3], [r, a + st * 0.62], [r, a + st * 0.74], [rr + th * 0.25, a + st * 0.6], [rr, a + st * 0.62]];
    else pts = [[rr, a], [rr, a + st * 0.2], [r, a + st * 0.31], [r, a + st * 0.59], [rr, a + st * 0.7]];
    pts.forEach(([rad, an], k) => { const [x, y] = P(rad, an); if (i === 0 && k === 0) s.moveTo(x, y); else s.lineTo(x, y); });
  }
  s.closePath();
  if (hole > 0) { const h = new THREE.Path(); h.absarc(0, 0, hole, 0, TAU, true); s.holes.push(h); }
  const ro = rr - rim;
  if (spokes > 0 && ro > hub + 0.1) {
    for (let k = 0; k < spokes; k++) {
      const a0 = k * TAU / spokes, a1 = (k + 1) * TAU / spokes;
      const go = Math.asin(Math.min(0.9, sw / 2 / ro)), gi = Math.asin(Math.min(0.9, sw / 2 / hub));
      if (a1 - gi <= a0 + gi) continue;
      const h = new THREE.Path();
      h.absarc(0, 0, ro, a0 + go, a1 - go, false);
      h.absarc(0, 0, hub, a1 - gi, a0 + gi, true);
      h.closePath(); s.holes.push(h);
    }
  }
  return s;
}
export function extrude(shape, depth = 0.3, bevel = 0.03, seg = 20) {
  const g = new THREE.ExtrudeGeometry(shape, { depth: depth - 2 * bevel, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 1, curveSegments: seg });
  g.translate(0, 0, bevel);
  return g;
}
export function gear(opts = {}, mat = brass()) {
  const m = sh(new THREE.Mesh(extrude(gearShape(opts), opts.depth ?? 0.3, opts.bevel ?? 0.03), mat));
  m.userData.n = opts.n ?? 24;
  return m;
}
/** Rotation of wheel 2 (n2 teeth) meshing with wheel 1 (n1 teeth, rotation th1); phi = direction from 1 to 2. */
export const meshAngle = (th1, n1, n2, phi) => phi + Math.PI - (TAU / n2) * (1.4 - (phi - th1) / (TAU / n1));
/** Pitch radius of a wheel made by gearShape. */
export const pitch = (r, th = 0.3) => r - th * 0.5;

export function cyl(r, h, mat, seg = 40) { const m = sh(new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), mat)); m.rotation.x = Math.PI / 2; return m; }
/** A slotted screw head, top at z = h. */
export function screw(r = 0.16, h = 0.1, mat = steel(), turn = 0.5) {
  const g = new THREE.Group(); const c = cyl(r, h, mat, 24); c.position.z = h / 2; g.add(c);
  const slot = new THREE.Mesh(new THREE.BoxGeometry(r * 1.8, r * 0.22, 0.02), new THREE.MeshBasicMaterial({ color: "#0b0b0b" }));
  slot.position.z = h + 0.005; slot.rotation.z = turn; g.add(slot); g.userData.slot = slot;
  return g;
}
/** A pivot post (arbor) standing on the bench. */
export function arbor(r = 0.12, h = 0.7, mat = steel()) { const c = cyl(r, h, mat, 20); c.position.z = h / 2; return c; }

// ---------- words on metal ----------
export const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%]+$/g, "");
export function layout(g, text, { size = 64, font = "TBPTwelve", weight = "", maxW = 1e9, track = 0 } = {}) {
  g.font = `${weight} ${size}px ${font}`.trim();
  g.letterSpacing = `${track}px`;
  const sp = g.measureText(" ").width + track * 0;
  const lines = []; let cur = { words: [], width: 0 };
  text.split(/\s+/).filter(Boolean).forEach((w, i) => {
    const ww = g.measureText(w).width;
    if (cur.words.length && cur.width + sp + ww > maxW) { lines.push(cur); cur = { words: [], width: 0 }; }
    const x = cur.words.length ? cur.width + sp : 0;
    cur.words.push({ w, x, width: ww, i }); cur.width = x + ww;
  });
  if (cur.words.length) lines.push(cur);
  return { lines, width: Math.max(...lines.map((l) => l.width)), sp };
}
/** Draw wrapped words as filled engraving. x,y = top-left (or top-centre / top-right by `align`). Returns {w,h,lines}. */
export function type(g, text, o = {}) {
  const { x = 0, y = 0, size = 64, lh = 1.1, color = K.paper, hot = [], hotColor = K.orange, align = "left", alpha = null, cut = null } = o;
  const L = layout(g, text, o);
  const hs = new Set(hot.map(norm));
  g.textBaseline = "alphabetic"; g.textAlign = "left";
  L.lines.forEach((ln, li) => {
    const by = y + size * 0.8 + li * size * lh;
    const x0 = align === "center" ? x - ln.width / 2 : align === "right" ? x - ln.width : x;
    ln.words.forEach((wd) => {
      const a = alpha ? clamp(alpha(wd.i, li)) : 1; if (a <= 0.002) return;
      const isHot = hs.has(norm(wd.w));
      g.font = `${o.weight || ""} ${size}px ${cut && isHot ? cut : (o.font || "TBPTwelve")}`.trim();
      g.globalAlpha = a * 0.85; g.fillStyle = "#000"; g.fillText(wd.w, x0 + wd.x - 1.5, by - 1.5);
      g.globalAlpha = a * 0.16; g.fillStyle = "#fff"; g.fillText(wd.w, x0 + wd.x + 1.2, by + 1.2);
      g.globalAlpha = a; g.fillStyle = o.colorFn ? o.colorFn(wd.i, isHot) : (isHot ? hotColor : color); g.fillText(wd.w, x0 + wd.x, by);
    });
  });
  g.globalAlpha = 1; g.letterSpacing = "0px";
  return { w: L.width, h: L.lines.length * size * lh, lines: L.lines };
}
/** Small mono label (kickers, dates, attributions). */
export function mono(g, text, { x = 0, y = 0, size = 28, color = K.orange, align = "left", track = 1.6, upper = true, alpha = 1, weight = 500 } = {}) {
  g.font = `${weight} ${size}px JetBrainsMono`; g.letterSpacing = `${track}px`; g.textAlign = align; g.textBaseline = "alphabetic";
  const s = upper ? text.toUpperCase() : text;
  g.globalAlpha = alpha * 0.8; g.fillStyle = "#000"; g.fillText(s, x - 1, y + size * 0.8 - 1);
  g.globalAlpha = alpha; g.fillStyle = color; g.fillText(s, x, y + size * 0.8);
  const w = g.measureText(s).width; g.globalAlpha = 1; g.letterSpacing = "0px"; g.textAlign = "left";
  return w;
}
export function plateBg(g, w, h, { base = "#17181a", edge = K.brass, screws = true, border = true, round = 0 } = {}) {
  g.clearRect(0, 0, w, h);
  g.fillStyle = base;
  if (round) { g.beginPath(); g.arc(w / 2, h / 2, w / 2, 0, TAU); g.fill(); } else g.fillRect(0, 0, w, h);
  g.save(); if (round) { g.beginPath(); g.arc(w / 2, h / 2, w / 2, 0, TAU); g.clip(); }
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(255,255,255,${0.008 + 0.03 * rnd(i, 41)})`; g.fillRect(0, rnd(i, 42) * h, w, 1); }
  g.restore();
  if (border) {
    g.strokeStyle = edge; g.globalAlpha = 0.6; g.lineWidth = 2;
    if (round) { g.beginPath(); g.arc(w / 2, h / 2, w / 2 - 10, 0, TAU); g.stroke(); } else g.strokeRect(10, 10, w - 20, h - 20);
    g.globalAlpha = 1;
  }
  if (screws && !round) for (const [sx, sy] of [[28, 28], [w - 28, 28], [28, h - 28], [w - 28, h - 28]]) {
    g.fillStyle = "#7d6a38"; g.beginPath(); g.arc(sx, sy, 8, 0, TAU); g.fill();
    g.strokeStyle = "#0d0d0d"; g.lineWidth = 2.4; const a = rnd(sx, sy) * 3;
    g.beginPath(); g.moveTo(sx - 7 * Math.cos(a), sy - 7 * Math.sin(a)); g.lineTo(sx + 7 * Math.cos(a), sy + 7 * Math.sin(a)); g.stroke();
  }
}
/**
 * An engraved plate: wpx x hpx "pixels" (1 px = `u` world units), lying face-up at z 0..depth.
 * draw(g, w, h) paints the words. plate.userData.redraw(fn) repaints (for counters and reveals).
 */
export function plate(wpx, hpx, draw, { u = U, depth = 0.14, base = "#17181a", edge = K.brass, screws = true, border = true, glow = 1.3, side = null, round = false, S = 2 } = {}) {
  const c = document.createElement("canvas"); c.width = wpx * S; c.height = hpx * S;
  const g = c.getContext("2d"); g.scale(S, S);
  const bg = { base, edge, screws, border, round: round ? 1 : 0 };
  plateBg(g, wpx, hpx, bg); if (draw) draw(g, wpx, hpx);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const face = new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: "#ffffff", emissiveIntensity: glow, metalness: 0.35, roughness: 0.6, envMapIntensity: 0.5, transparent: round });
  const sideMat = side || brass({ color: "#a5823a" });
  const grp = new THREE.Group();
  let body;
  if (round) {
    body = cyl(wpx * u / 2, depth, sideMat, 96); body.position.z = depth / 2;
    const top = new THREE.Mesh(new THREE.CircleGeometry(wpx * u / 2, 96), face); top.position.z = depth + 0.002; grp.add(top);
  } else {
    body = sh(new THREE.Mesh(new THREE.BoxGeometry(wpx * u, hpx * u, depth), [sideMat, sideMat, sideMat, sideMat, face, sideMat]));
    body.position.z = depth / 2;
  }
  grp.add(body);
  grp.userData = { g, tex, w: wpx * u, h: hpx * u, wpx, hpx, face,
    key: null,
    redraw(fn, key = null) { if (key !== null && key === grp.userData.key) return; grp.userData.key = key; plateBg(g, wpx, hpx, bg); fn(g, wpx, hpx); tex.needsUpdate = true; } };
  return grp;
}
/** px on a plate -> local world coords (origin at the plate's centre). */
export const px = (plateGrp, x, y) => new THREE.Vector3((x - plateGrp.userData.wpx / 2) * (plateGrp.userData.w / plateGrp.userData.wpx), (plateGrp.userData.hpx / 2 - y) * (plateGrp.userData.h / plateGrp.userData.hpx), 0);

/** Faint brass motes drifting in the lamp light (keeps the air alive). */
export function motes(scene, n = 260, box = [22, 12, 9]) {
  const pos = new Float32Array(n * 3); const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: "#f2c84b", size: 0.035, transparent: true, opacity: 0.55, depthWrite: false }));
  scene.add(pts);
  return (t) => {
    for (let i = 0; i < n; i++) {
      const x = (rnd(i, 51) - 0.5) * box[0] + 0.5 * Math.sin(t * 0.21 + i), y = ((rnd(i, 52) + t * (0.008 + 0.012 * rnd(i, 54))) % 1 - 0.5) * box[1], z = 0.6 + rnd(i, 53) * box[2] + 0.3 * Math.sin(t * 0.3 + i * 1.7);
      pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;
    }
    geo.attributes.position.needsUpdate = true;
  };
}

/** A scratch 2D context for measuring words before a plate is cut. */
export const MC = document.createElement("canvas").getContext("2d");
/** Width of `text` set on one line. */
export const widthOf = (text, o) => layout(MC, text, { ...o, maxW: 1e9 }).width;
/** Largest size (<= o.size) at which every line of `lines` fits in maxW. */
export function fit(lines, o, maxW) { let size = o.size; while (size > 20 && Math.max(...[].concat(lines).map((l) => widthOf(l, { ...o, size }))) > maxW) size -= 2; return size; }
/** 0 -> 1 with a small damped overshoot (a part settling on its screw). */
export const settle = (p) => p <= 0 ? 0 : 1 - Math.exp(-5.5 * p) * Math.cos(8 * p);
/** A thin rod between two points (cords, leader wires). */
export function rod(r, mat) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 10), mat); m.castShadow = true;
  const up = new THREE.Vector3(0, 1, 0), d = new THREE.Vector3();
  m.userData.set = (a, b) => { d.subVectors(b, a); const l = d.length(); m.scale.set(1, l, 1); m.position.addVectors(a, b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(up, d.normalize()); };
  return m;
}
/** Ring-sector wall (a housing wall with a cutaway), from angle a0 to a1. */
export function arcWall(r0, r1, a0, a1, depth, mat) {
  const s = new THREE.Shape(); s.absarc(0, 0, r1, a0, a1, false); s.absarc(0, 0, r0, a1, a0, true); s.closePath();
  return sh(new THREE.Mesh(extrude(s, depth, 0.02, 48), mat));
}
