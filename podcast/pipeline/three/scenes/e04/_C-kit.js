// The orange grove (Ep 4, family C): dusk sky, soil, trees, fruit, timber and painted lettering.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { makeStage, clamp, ease, easeOut, easeIn, rnd, ready } from "../stage.js";
export { THREE, clamp, ease, easeOut, easeIn, rnd, ready };

export const P = { ink: "#0f0f0f", paper: "#f5f3ee", orange: "#f7931a", magenta: "#ff6fb5", muted: "#9b978d", line: "#2a2a28",
  red: "#ff5a4a", night: "#0d0c0f", haze: "#1b1416", soil: "#2a1f17", leaf: "#4d7036", leaf2: "#22361c", bark: "#4a3524",
  wood: "#8b6a45", stain: "#3b2a1d", peel: "#f28a14", flesh: "#ffb347", pith: "#f6e3bd" };
export const TW = (px) => `${px}px TBPTwelve`;
export const CUT = (px) => `${px}px TBPTwelveCut`;
export const IT = (px, w = 800) => `${w} ${px}px InterTight`;
export const MONO = (px, w = 500) => `${w} ${px}px JetBrainsMono`;
export const lerp = (a, b, p) => a + (b - a) * p;
export const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%]+$/g, "");
/** Damped settle: 1 at x=0 swinging to 0. */
export const swing = (x, f = 9, k = 4) => (x <= 0 ? 1 : Math.exp(-k * x) * Math.cos(f * x));
export async function fonts() {
  await Promise.all([TW(64), CUT(64), IT(64, 800), IT(64, 700), MONO(32, 500), MONO(32, 700)].map((f) => document.fonts.load(f)));
}

export function canvasTex(w, h, draw) {
  const c = document.createElement("canvas"); c.width = Math.round(w); c.height = Math.round(h);
  const g = c.getContext("2d"); draw(g, c.width, c.height);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

/** Stage with the grove's dusk: sky dome, haze, low warm sun from behind, cool fill from the camera side. */
export function stage({ fov = 30, bloom = [0.55, 0.5, 0.92], fog = [45, 160], sun = [-16, 11, -20], sunU = 0.71, shadow = 24, key = 2.6, fill = 1.5, hemi = 1.9, skyGlow = 0.85 } = {}) {
  const s = makeStage({ fov, shift: 0, bloom });
  const { scene, renderer } = s;
  scene.background = new THREE.Color(P.night);
  scene.fog = new THREE.Fog(P.haze, fog[0], fog[1]);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.localClippingEnabled = true;
  scene.add(new THREE.HemisphereLight("#7d6c8f", "#3a2616", hemi));
  const keyL = new THREE.DirectionalLight("#ffb877", key); keyL.position.set(...sun); keyL.castShadow = true;
  keyL.shadow.mapSize.set(2048, 2048); keyL.shadow.bias = -0.0006; keyL.shadow.normalBias = 0.03;
  Object.assign(keyL.shadow.camera, { left: -shadow, right: shadow, top: shadow, bottom: -shadow, near: 1, far: 90 });
  const fillL = new THREE.DirectionalLight("#cdbbe6", fill); fillL.position.set(7, 9, 22);
  scene.add(keyL, keyL.target, fillL);
  const tex = canvasTex(2048, 1024, (g, w, h) => {
    const hz = h / 2;
    g.fillStyle = P.night; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 420; i++) { g.fillStyle = `rgba(245,243,238,${0.08 + rnd(i, 91) * 0.3})`; g.fillRect(rnd(i, 92) * w, rnd(i, 93) * hz * 0.8, 1.6, 1.6); }
    const gr = g.createLinearGradient(0, hz, 0, hz - h * 0.17);
    gr.addColorStop(0, `rgba(84,40,22,${0.9 * skyGlow})`); gr.addColorStop(0.2, `rgba(58,26,38,${0.7 * skyGlow})`);
    gr.addColorStop(0.55, "rgba(26,17,30,.5)"); gr.addColorStop(1, "rgba(13,12,15,0)");
    g.fillStyle = gr; g.fillRect(0, hz - h * 0.17, w, h * 0.17);
    for (const dx of [-w, 0, w]) {
      const sx = sunU * w + dx, R = h * 0.3; g.save(); g.translate(sx, hz); g.scale(1, 0.42);
      const r = g.createRadialGradient(0, 0, 0, 0, 0, R);
      r.addColorStop(0, `rgba(255,170,70,${0.8 * skyGlow})`); r.addColorStop(0.25, `rgba(247,147,26,${0.38 * skyGlow})`);
      r.addColorStop(0.6, `rgba(255,111,181,${0.1 * skyGlow})`); r.addColorStop(1, "rgba(255,111,181,0)");
      g.fillStyle = r; g.fillRect(-R, -R, 2 * R, R); g.restore();
    }
    g.fillStyle = P.haze; g.fillRect(0, hz, w, hz);
  });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(300, 48, 24), new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false, depthWrite: false }));
  dome.renderOrder = -10; scene.add(dome);
  return { ...s, keyL, fillL, dome };
}

export function cam(camera, pos, look, roll = 0) {
  camera.position.set(...pos); camera.up.set(Math.sin(roll), Math.cos(roll), 0); camera.lookAt(...look);
}

export function ground(scene, { color = P.soil, size = 600, furrow = 0, seed = 1 } = {}) {
  const tex = canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = color; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) {
      g.fillStyle = rnd(i, seed) > 0.5 ? `rgba(0,0,0,${0.05 + rnd(i, seed + 1) * 0.16})` : `rgba(255,220,180,${0.02 + rnd(i, seed + 2) * 0.06})`;
      const s = 1 + rnd(i, seed + 3) * 5; g.fillRect(rnd(i, seed + 4) * w, rnd(i, seed + 5) * h, s * 1.6, s);
    }
    if (furrow) for (let k = 0; k < furrow; k++) {
      const x = (k + 0.5) * w / furrow, gr = g.createLinearGradient(x - w / furrow / 2, 0, x + w / furrow / 2, 0);
      gr.addColorStop(0, "rgba(0,0,0,.28)"); gr.addColorStop(0.5, "rgba(255,210,160,.07)"); gr.addColorStop(1, "rgba(0,0,0,.28)");
      g.fillStyle = gr; g.fillRect(x - w / furrow / 2, 0, w / furrow, h);
    }
  });
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(size / 9, size / 9);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshLambertMaterial({ map: tex }));
  m.rotation.x = -Math.PI / 2; m.receiveShadow = true; scene.add(m); return m;
}

// ---- timber ----
export function grain(g, w, h, base = P.wood, seed = 1) {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 90; i++) {
    const y = rnd(i, seed) * h, a = rnd(i, seed + 1);
    g.strokeStyle = a > 0.4 ? `rgba(0,0,0,${0.05 + rnd(i, seed + 2) * 0.14})` : `rgba(255,225,185,${0.04 + rnd(i, seed + 2) * 0.08})`;
    g.lineWidth = 1 + rnd(i, seed + 3) * 3; g.beginPath(); g.moveTo(0, y);
    for (let x = 0; x <= w; x += w / 8) g.lineTo(x, y + Math.sin(x * 0.006 + i) * 5 * rnd(i, seed + 4));
    g.stroke();
  }
  const e = g.createLinearGradient(0, 0, 0, h); e.addColorStop(0, "rgba(255,230,190,.10)"); e.addColorStop(0.12, "rgba(0,0,0,0)");
  e.addColorStop(0.85, "rgba(0,0,0,0)"); e.addColorStop(1, "rgba(0,0,0,.28)"); g.fillStyle = e; g.fillRect(0, 0, w, h);
}
const _wood = new Map();
export function woodMat(color = P.wood, seed = 1) {
  const k = color + seed;
  if (!_wood.has(k)) _wood.set(k, new THREE.MeshLambertMaterial({ map: canvasTex(512, 96, (g, w, h) => grain(g, w, h, color, seed * 13 + 3)) }));
  return _wood.get(k);
}
export const lam = (color, o = {}) => new THREE.MeshLambertMaterial({ color, ...o });
export function box(w, h, d, mat, pos = [0, 0, 0]) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof mat === "string" ? lam(mat) : mat);
  m.position.set(...pos); m.castShadow = true; m.receiveShadow = true; return m;
}
export const plank = (w, h, d, color = P.wood, seed = 1, pos) => box(w, h, d, woodMat(color, seed), pos);
export function rod(a, b, r, mat) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 8), typeof mat === "string" ? lam(mat) : mat);
  m.position.copy(A).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  m.castShadow = true; return m;
}
/** A flat unlit picture plane (lettering, labels). */
export function decal(w, h, tex, o = {}) {
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, ...o }));
}

// ---- lettering ----
/** Largest size at which `text` (or the given `breaks`) fits maxW x maxH in <= maxLines lines. */
export function layout(g, text, font, maxW, maxH, { maxLines = 3, lh = 1.1, max = 420, breaks = null } = {}) {
  const words = text.split(/\s+/).filter(Boolean);
  for (let px = max; px >= 12; px -= 2) {
    g.font = font(px); const sp = g.measureText(" ").width; let lines;
    if (breaks) lines = breaks.map((b) => b.split(/\s+/));
    else { lines = [[]]; let x = 0;
      for (const w of words) { const ww = g.measureText(w).width;
        if (lines.at(-1).length && x + sp + ww > maxW) { lines.push([w]); x = ww; } else { x += (lines.at(-1).length ? sp : 0) + ww; lines.at(-1).push(w); } } }
    const widths = lines.map((l) => g.measureText(l.join(" ")).width);
    if (lines.length <= maxLines && Math.max(...widths) <= maxW && px * (0.78 + lh * (lines.length - 1)) <= maxH) return { px, lines, widths, lh, font, sp };
  }
  return null;
}
/** Paint a layout with its top-left at (x, y); hot words in orange. Returns the block height. */
export function paint(g, L, x, y, { color = P.paper, hot = [], hotColor = P.orange, align = "left", boxW = 0, only = null } = {}) {
  const H = new Set(hot.map(norm)); g.font = L.font(L.px); g.textBaseline = "alphabetic"; g.textAlign = "left";
  L.lines.forEach((line, i) => {
    if (only !== null && only !== i) return;
    let cx = x + (align === "center" ? (boxW - L.widths[i]) / 2 : align === "right" ? boxW - L.widths[i] : 0);
    const by = y + L.px * 0.76 + i * L.px * L.lh;
    for (const w of line) { g.fillStyle = H.has(norm(w)) ? hotColor : color; g.fillText(w, cx, by); cx += g.measureText(w).width + L.sp; }
  });
  return L.px * (0.78 + L.lh * (L.lines.length - 1));
}
/** Knock flecks out of fresh paint so it looks brushed onto wood. */
export function wear(g, w, h, seed = 1, n = 900) {
  g.save(); g.globalCompositeOperation = "destination-out";
  for (let i = 0; i < n; i++) { g.fillStyle = `rgba(0,0,0,${0.15 + rnd(i, seed) * 0.5})`; g.fillRect(rnd(i, seed + 1) * w, rnd(i, seed + 2) * h, 3 + rnd(i, seed + 3) * 26, 1 + rnd(i, seed + 4) * 2.2); }
  g.restore();
}

// ---- trees and fruit ----
function blobs(seed, n, R, squash) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const a = rnd(i, seed + 1) * Math.PI * 2, rr = i ? R * 0.72 * Math.sqrt(rnd(i, seed + 2)) : 0;
    out.push({ x: Math.cos(a) * rr, y: i ? (rnd(i, seed + 3) - 0.42) * R * squash : 0.1 * R, z: Math.sin(a) * rr, r: R * (i ? 0.42 + 0.26 * rnd(i, seed) : 0.72) });
  }
  return out;
}
export function canopyGeo(seed = 1, { n = 8, R = 2.3, squash = 0.8 } = {}) {
  const a = new THREE.Color(P.leaf2), b = new THREE.Color(P.leaf), c = new THREE.Color();
  const parts = blobs(seed, n, R, squash).map((o, j) => {
    const geo = new THREE.IcosahedronGeometry(o.r, 1); geo.scale(1, 0.86, 1); geo.translate(o.x, o.y, o.z);
    const pos = geo.attributes.position, col = new Float32Array(pos.count * 3);
    for (let f = 0; f < pos.count; f += 3) {
      const ny = (pos.getY(f) + pos.getY(f + 1) + pos.getY(f + 2)) / 3 / R;
      c.copy(a).lerp(b, clamp(0.45 + ny * 0.6 + (rnd(f, seed + j) - 0.5) * 0.45));
      for (let k = 0; k < 3; k++) col.set([c.r, c.g, c.b], (f + k) * 3);
    }
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3)); return geo;
  });
  return mergeGeometries(parts);
}
export const leafMat = () => new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
export function fruitSpots(seed, count, { n = 8, R = 2.3, squash = 0.8, front = 0.75, gap = R * 0.3 } = {}) {
  const B = blobs(seed, n, R, squash), out = [];
  for (let i = 0; out.length < count && i < count * 40; i++) {
    const o = B[Math.floor(rnd(i, seed + 20) * B.length)], th = rnd(i, seed + 21) * Math.PI * 2, y = -0.75 + rnd(i, seed + 22) * 1.15, s = Math.sqrt(1 - y * y);
    let dz = Math.sin(th) * s; if (rnd(i, seed + 23) < front) dz = Math.abs(dz);
    const p = new THREE.Vector3(o.x + Math.cos(th) * s * o.r, o.y + y * o.r * 0.86, o.z + dz * o.r);
    // keep only fruit that shows: not buried inside a neighbouring clump of leaves
    if (B.every((b) => b === o || Math.hypot(p.x - b.x, (p.y - b.y) / 0.86, p.z - b.z) > b.r * 0.98) && out.every((q) => q.distanceTo(p) > gap)) out.push(p);
  }
  return out;
}
export const fruitMat = (glow = 0.5) => new THREE.MeshStandardMaterial({ color: P.peel, roughness: 0.55, emissive: "#c45a00", emissiveIntensity: glow });
/** One tree: trunk, canopy and fruit (tree.fruit is the list of orange meshes). Origin at the foot. */
export function tree({ seed = 1, h = 3.0, R = 2.4, n = 8, fruit = 16, fr = 0.2, glow = 0.55, squash = 0.8 } = {}) {
  const t = new THREE.Group(), bark = lam(P.bark);
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.17 * R / 2.4, 0.3 * R / 2.4, h + R * 0.3, 8), bark); trunk.position.y = (h + R * 0.3) / 2; trunk.castShadow = true; t.add(trunk);
  for (let i = 0; i < 3; i++) { const a = i * 2.1 + seed; t.add(rod([0, h * 0.72, 0], [Math.cos(a) * R * 0.5, h + R * 0.25, Math.sin(a) * R * 0.5], 0.07 * R / 2.4, bark)); }
  const top = new THREE.Group(); top.position.y = h + R * 0.55; t.add(top);
  const canopy = new THREE.Mesh(canopyGeo(seed, { n, R, squash }), leafMat()); canopy.castShadow = true; canopy.receiveShadow = true; top.add(canopy);
  const geo = new THREE.SphereGeometry(fr, 14, 10), mat = fruitMat(glow);
  t.fruit = fruitSpots(seed, fruit, { n, R, squash }).map((p) => { const m = new THREE.Mesh(geo, mat); m.position.copy(p); m.castShadow = true; top.add(m); return m; });
  t.top = top; t.fruitMat = mat; return t;
}
/** Many trees at once (instanced). spots: [{x, z, s, seed}]. Fruit is unlit so it reads as glowing at dusk; set brightness with glow(i, k). */
export function grove(scene, spots, { per = 12, R = 2.3, h = 2.6, fr = 0.2 } = {}) {
  const geo = canopyGeo(7, { R }), N = spots.length, M = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3(), sc = new THREE.Vector3();
  const can = new THREE.InstancedMesh(geo, leafMat(), N), tr = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.16, 0.3, h + 1, 7), lam(P.bark), N);
  const fruit = new THREE.InstancedMesh(new THREE.SphereGeometry(fr, 10, 8), new THREE.MeshBasicMaterial({ color: "#ffffff" }), N * per);
  const local = fruitSpots(7, per * 3, { R, front: 0 }), where = [];
  spots.forEach((s, i) => {
    const k = s.s || 1, rot = rnd(i, 51 + (s.seed || 0)) * Math.PI * 2; q.setFromAxisAngle(up, rot);
    M.compose(v.set(s.x, (h + R * 0.55) * k, s.z), q, sc.set(k, k * (0.9 + rnd(i, 52) * 0.2), k)); can.setMatrixAt(i, M);
    M.compose(v.set(s.x, (h + 1) / 2 * k, s.z), q, sc.set(k, k, k)); tr.setMatrixAt(i, M);
    for (let j = 0; j < per; j++) {
      const p = local[(i * 7 + j) % local.length].clone().multiplyScalar(k).applyQuaternion(q).add(v.set(s.x, (h + R * 0.55) * k, s.z));
      M.makeTranslation(p.x, p.y, p.z); fruit.setMatrixAt(i * per + j, M); where.push({ tree: i, p });
    }
  });
  can.castShadow = true; can.frustumCulled = tr.frustumCulled = fruit.frustumCulled = false; scene.add(can, tr, fruit);
  const dim = new THREE.Color(0.3, 0.11, 0.015), hot = new THREE.Color(1.75, 0.5, 0.04), c = new THREE.Color();
  const glow = (i, k) => fruit.setColorAt(i, c.copy(dim).lerp(hot, clamp(k)));
  for (let i = 0; i < N * per; i++) glow(i, 0.5);
  return { fruit, where, glow, count: N * per, per, flush: () => { fruit.instanceColor.needsUpdate = true; } };
}
/** A hero orange (unit radius by default) with a stem nub. */
export function orange(r = 1, { glow = 0.3, seg = 40 } = {}) {
  const o = new THREE.Group();
  const bump = canvasTex(256, 128, (g, w, h) => { g.fillStyle = "#808080"; g.fillRect(0, 0, w, h); for (let i = 0; i < 1400; i++) { g.fillStyle = `rgba(0,0,0,${0.1 + rnd(i, 3) * 0.3})`; g.beginPath(); g.arc(rnd(i, 4) * w, rnd(i, 5) * h, 0.8 + rnd(i, 6) * 1.2, 0, 7); g.fill(); } });
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.round(seg * 0.7)), new THREE.MeshStandardMaterial({ color: P.peel, roughness: 0.5, bumpMap: bump, bumpScale: 0.6, emissive: "#b85200", emissiveIntensity: glow }));
  m.scale.y = 0.94; m.castShadow = true; o.add(m);
  const nub = new THREE.Mesh(new THREE.CylinderGeometry(0.05 * r, 0.09 * r, 0.14 * r, 7), lam("#35401f")); nub.position.y = 0.95 * r; o.add(nub);
  o.body = m; return o;
}
export function leaf(len = 1, color = P.leaf) {
  const s = new THREE.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(len * 0.34, len * 0.3, 0, len); s.quadraticCurveTo(-len * 0.34, len * 0.3, 0, 0);
  const m = new THREE.Mesh(new THREE.ShapeGeometry(s, 6), new THREE.MeshLambertMaterial({ color, side: THREE.DoubleSide })); m.castShadow = true; return m;
}

// ---- living air ----
/** Fireflies: soft glowing points that wander. Returns update(t). */
export function motes(scene, { n = 80, box = [34, 9, 30], center = [0, 5, -4], color = P.orange, size = 0.28, seed = 1 } = {}) {
  const pos = new Float32Array(n * 3), geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const tex = canvasTex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.3, "rgba(255,255,255,.5)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color, size, map: tex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
  pts.frustumCulled = false; scene.add(pts);
  return (t) => {
    for (let i = 0; i < n; i++) {
      const a = rnd(i, seed) * 6.28, b = rnd(i, seed + 1) * 6.28, sp = 0.25 + rnd(i, seed + 2) * 0.5;
      pos[i * 3] = center[0] + (rnd(i, seed + 3) - 0.5) * box[0] + Math.sin(t * sp + a) * 1.3;
      pos[i * 3 + 1] = center[1] + (rnd(i, seed + 4) - 0.5) * box[1] + Math.sin(t * sp * 1.3 + b) * 0.7;
      pos[i * 3 + 2] = center[2] + (rnd(i, seed + 5) - 0.5) * box[2] + Math.cos(t * sp * 0.8 + b) * 1.3;
    }
    geo.attributes.position.needsUpdate = true;
  };
}
/** Leaves drifting down for the whole clip. Returns update(t). */
export function leafFall(scene, { n = 14, box = [20, 12, 10], center = [0, 6, 2], size = 0.5, seed = 5, fall = 1.1 } = {}) {
  const L = []; for (let i = 0; i < n; i++) { const m = leaf(size * (0.7 + rnd(i, seed) * 0.6), rnd(i, seed + 9) > 0.5 ? P.leaf : "#55702f"); scene.add(m); L.push(m); }
  return (t) => L.forEach((m, i) => {
    const per = box[1] / fall * (0.8 + rnd(i, seed + 1) * 0.5), ph = ((t + rnd(i, seed + 2) * per) % per) / per;
    m.position.set(center[0] + (rnd(i, seed + 3) - 0.5) * box[0] + Math.sin(t * 1.1 + i) * 0.7, center[1] + box[1] / 2 - ph * box[1], center[2] + (rnd(i, seed + 4) - 0.5) * box[2] + Math.cos(t * 0.9 + i * 2) * 0.5);
    m.rotation.set(t * (0.8 + rnd(i, seed + 5)) + i, t * 0.6 + i * 2, Math.sin(t * 1.4 + i) * 0.9);
  });
}

/** A picker's basket, open at the top. Origin at the base. */
export function basket(r = 1, h = 1.2) {
  const b = new THREE.Group();
  const tex = canvasTex(512, 128, (g) => { g.fillStyle = "#7a5a36"; g.fillRect(0, 0, 512, 128);
    for (let y = 0; y < 8; y++) for (let x = 0; x < 32; x++) { g.fillStyle = (x + y) % 2 ? "rgba(0,0,0,.3)" : "rgba(255,225,180,.12)"; g.fillRect(x * 16, y * 16, 15, 14); } });
  const side = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.74, h, 20, 1, true), new THREE.MeshLambertMaterial({ map: tex, side: THREE.DoubleSide }));
  side.position.y = h / 2; side.castShadow = true;
  const base = new THREE.Mesh(new THREE.CircleGeometry(r * 0.74, 20), lam("#2a1d12")); base.rotation.x = -Math.PI / 2; base.position.y = 0.04;
  const rim = new THREE.Mesh(new THREE.TorusGeometry(r, 0.07 * r, 8, 24), lam(P.wood)); rim.rotation.x = Math.PI / 2; rim.position.y = h;
  b.add(side, base, rim); return b;
}
