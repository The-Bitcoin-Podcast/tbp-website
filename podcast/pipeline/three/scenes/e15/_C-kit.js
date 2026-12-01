// Ep 15 family C kit: the wake. A dim hall, chairs, wreaths, ribbons, cards, candles, coats.
import { THREE, rnd, clamp, ease, easeOut, makeStage, W, H } from "../stage.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
export { THREE, rnd, clamp, ease, easeOut };

export const K = { green: "#57d98a", orange: "#f7931a", ink: "#0f0f0f", paper: "#f5f3ee", muted: "#9b978d", line: "#2a2a28",
  red: "#ff5a4a", cream: "#ece6d8", felt: "#101211", wood: "#2a1d15", brass: "#a8853f" };
export const cv = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
export function tex(c) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
export async function fonts() {
  for (const f of ["64px TBPTwelve", "64px TBPTwelveCut", "800 64px InterTight", "600 32px InterTight", "500 26px JetBrainsMono"]) await document.fonts.load(f);
}
export const mix = (a, b, p) => a + (b - a) * p;
export const V = (x, y, z) => new THREE.Vector3(x, y, z);

// ---- the hall
export function hall({ fov = 30, bg = "#060707", bloom = [0.5, 0.6, 0.85], amb = 0.55, key = 1.1, keyPos = [-5, 9, 8], rim = 0.35, fog = [14, 44], lift = 0 } = {}) {
  const st = makeStage({ fov, shift: 0, bloom });
  st.scene.background = new THREE.Color(bg);
  if (fog) st.scene.fog = new THREE.Fog(bg, fog[0], fog[1]);
  st.amb = new THREE.AmbientLight(0xffead2, amb);
  st.key = new THREE.DirectionalLight(0xffdcb4, key); st.key.position.set(...keyPos);
  st.rim = new THREE.DirectionalLight(0x57d98a, rim); st.rim.position.set(8, 4, -6);
  st.scene.add(st.amb, st.key, st.rim);
  if (lift) st.camera.setViewOffset(W, H, 0, lift, W, H);
  return st;
}
/** Camera on a sphere round `target`: distance, elevation and azimuth in degrees. */
export function orbit(cam, target, dist, elev, az, roll = 0) {
  const e = elev * Math.PI / 180, a = az * Math.PI / 180, r = roll * Math.PI / 180;
  cam.position.set(target[0] + dist * Math.cos(e) * Math.sin(a), target[1] + dist * Math.sin(e), target[2] + dist * Math.cos(e) * Math.cos(a));
  if (elev > 80) cam.up.set(Math.sin(r), 0, -Math.cos(r)); else cam.up.set(Math.sin(r), Math.cos(r), 0);
  cam.lookAt(target[0], target[1], target[2]);
}
export function boardsTex(rep = [4, 4], base = [30, 21, 15], planks = 8, seed = 0) {
  const S = 1024, c = cv(S, S), g = c.getContext("2d"), ph = S / planks;
  for (let p = 0; p < planks; p++) {
    const k = 0.75 + 0.5 * rnd(p, 11 + seed); g.fillStyle = `rgb(${base.map((v) => Math.round(v * k)).join(",")})`; g.fillRect(0, p * ph, S, ph);
    for (let i = 0; i < 50; i++) {
      const y0 = p * ph + rnd(i, p + 20 + seed) * ph, a = 3 * rnd(i, p + 21), f = 2 + 4 * rnd(i, p + 22);
      g.strokeStyle = rnd(i, p + 23) > 0.45 ? "rgba(0,0,0,.2)" : "rgba(255,220,180,.05)"; g.lineWidth = 1 + rnd(i, p + 24); g.beginPath();
      for (let x = 0; x <= S; x += 32) { const y = y0 + a * Math.sin(x / S * Math.PI * 2 * Math.round(f)); x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
    }
    g.fillStyle = "rgba(0,0,0,.65)"; g.fillRect(0, p * ph, S, 3);
    const jx = rnd(p, 31 + seed) * S; g.fillRect(jx, p * ph, 3, ph);
  }
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); return t;
}
/** Panelled wall: dark wainscot below, plaster above. */
export function wallTex(rep = [4, 1], panel = "#15110e", plaster = "#0f1110") {
  const S = 1024, c = cv(S, S), g = c.getContext("2d");
  g.fillStyle = plaster; g.fillRect(0, 0, S, S);
  for (let i = 0; i < 5000; i++) { g.fillStyle = rnd(i, 3) > 0.5 ? "rgba(0,0,0,.12)" : "rgba(255,255,255,.02)"; g.fillRect(rnd(i, 1) * S, rnd(i, 2) * S, 3, 3); }
  const y0 = S * 0.62; g.fillStyle = panel; g.fillRect(0, y0, S, S - y0);
  g.fillStyle = "#231b15"; g.fillRect(0, y0, S, 14);
  g.strokeStyle = "rgba(255,225,190,.07)"; g.lineWidth = 4; g.strokeRect(60, y0 + 60, S - 120, S - y0 - 110);
  g.strokeStyle = "rgba(0,0,0,.5)"; g.lineWidth = 3; g.strokeRect(66, y0 + 66, S - 132, S - y0 - 122);
  g.fillStyle = "rgba(0,0,0,.5)"; g.fillRect(0, y0, 4, S);
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); return t;
}
export function floor(scene, { w = 60, d = 60, rep = [10, 10], y = 0, color = "#ffffff", rough = 0.62, base } = {}) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map: boardsTex(rep, base), color, roughness: rough, metalness: 0.05 }));
  m.rotation.x = -Math.PI / 2; m.position.y = y; scene.add(m); return m;
}
export function wall(scene, { w = 48, h = 8, z = -8, rep = [8, 1], color = "#ffffff" } = {}) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: wallTex(rep), color, roughness: 0.9 }));
  m.position.set(0, h / 2, z); scene.add(m); return m;
}
export const std = (color, rough = 0.7, metal = 0, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra });
export const brass = () => std("#b08a45", 0.35, 0.85);
export function box(w, h, d, mat, x = 0, y = 0, z = 0) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); return m; }
/** A thin rod between two points. */
export function rod(a, b, r, mat, seg = 8) {
  const d = b.clone().sub(a), len = d.length();
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, seg), mat);
  m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return m;
}
/** Soft dark patch under an object. */
export function blob(w, d, alpha = 0.6) {
  const c = cv(256, 256), g = c.getContext("2d"), r = g.createRadialGradient(128, 128, 10, 128, 128, 128);
  r.addColorStop(0, `rgba(0,0,0,${alpha})`); r.addColorStop(0.55, `rgba(0,0,0,${alpha * 0.7})`); r.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = r; g.fillRect(0, 0, 256, 256);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; return m;
}
/** A soft round glow (additive sprite). */
let _glow;
export function glow(color = "#ffb45a", size = 1, opacity = 0.5) {
  if (!_glow) {
    const c = cv(256, 256), g = c.getContext("2d"), r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.25, "rgba(255,255,255,.45)"); r.addColorStop(0.6, "rgba(255,255,255,.1)"); r.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = r; g.fillRect(0, 0, 256, 256); _glow = tex(c);
  }
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: _glow, color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false }));
  s.scale.set(size, size, 1); return s;
}

// ---- candles
let _flame;
function flameTex() {
  if (_flame) return _flame;
  const c = cv(128, 256), g = c.getContext("2d");
  const r = g.createRadialGradient(64, 178, 4, 64, 150, 120);
  r.addColorStop(0, "rgba(255,255,240,1)"); r.addColorStop(0.22, "rgba(255,214,130,.95)"); r.addColorStop(0.5, "rgba(247,147,26,.55)"); r.addColorStop(1, "rgba(247,147,26,0)");
  g.fillStyle = r; g.beginPath(); g.moveTo(64, 6); g.bezierCurveTo(100, 90, 118, 150, 100, 200); g.bezierCurveTo(88, 240, 40, 240, 28, 200); g.bezierCurveTo(10, 150, 28, 90, 64, 6); g.fill();
  return (_flame = tex(c));
}
/** A candle: wax, wick, a flame that flickers (call flicker) and its light. */
export function candle({ r = 0.05, h = 0.6, color = "#e6dfcc", light = 1.4, dist = 7, flame = 1, glowSize = 0.9 } = {}) {
  const grp = new THREE.Group();
  const wax = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 24), std(color, 0.55, 0, { emissive: "#ff9a40", emissiveIntensity: 0.1 }));
  wax.position.y = h / 2; grp.add(wax);
  const wick = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.07, r * 0.07, r * 0.5, 5), std("#0a0a0a")); wick.position.y = h + r * 0.2; grp.add(wick);
  const fw = 0.085 * flame, fh = 0.22 * flame;
  const fl = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameTex(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  fl.center.set(0.5, 0.18); fl.position.y = h + r * 0.3; fl.scale.set(fw, fh, 1); grp.add(fl);
  const halo = glow("#ffad55", glowSize, 0.3); halo.position.y = h + fh * 0.5; grp.add(halo);
  let pl = null;
  if (light > 0) { pl = new THREE.PointLight(0xffb060, light, dist, 1.6); pl.position.y = h + fh * 0.6; grp.add(pl); }
  grp.userData = { wax, wick, fl, halo, pl, fw, fh, light, h };
  return grp;
}
export function flicker(c, t, seed = 0, lit = 1) {
  const u = c.userData, f = 0.86 + 0.08 * Math.sin(t * 11.3 + seed * 5.1) + 0.05 * Math.sin(t * 23.7 + seed * 9.3) + 0.05 * Math.sin(t * 5.3 + seed);
  u.fl.scale.set(u.fw * (0.92 + 0.1 * Math.sin(t * 17 + seed * 3)) * lit, u.fh * f * lit, 1);
  u.fl.position.x = 0.006 * Math.sin(t * 7.1 + seed * 2) * lit; u.fl.visible = lit > 0.01;
  u.halo.material.opacity = 0.3 * f * lit;
  if (u.pl) u.pl.intensity = u.light * f * lit;
  return f * lit;
}
/** Far candle flames as soft points, for depth. */
export function farFlames(scene, pts, size = 0.5) {
  const list = pts.map(([x, y, z], i) => { const s = glow(i % 4 === 3 ? "#57d98a" : "#ffad55", size, 0.5); s.position.set(x, y, z); scene.add(s); return s; });
  return (t) => list.forEach((s, i) => { const f = 0.8 + 0.12 * Math.sin(t * 9.1 + i * 4.3) + 0.08 * Math.sin(t * 19.7 + i * 2.1); s.material.opacity = 0.5 * f; s.scale.setScalar(size * (0.92 + 0.1 * f)); });
}

// ---- chairs
export function chairGeo() {
  const parts = [], b = (w, h, d, x, y, z) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(x, y, z); parts.push(g); };
  b(0.44, 0.04, 0.42, 0, 0.45, 0);
  for (const sx of [-1, 1]) { b(0.04, 0.45, 0.04, sx * 0.19, 0.225, 0.18); b(0.04, 0.95, 0.04, sx * 0.19, 0.475, -0.19); }
  b(0.44, 0.1, 0.03, 0, 0.9, -0.19); b(0.44, 0.05, 0.025, 0, 0.7, -0.19); b(0.4, 0.03, 0.03, 0, 0.2, 0.18);
  return mergeGeometries(parts);
}
/** Rows of chairs facing +z: list of [x, z, yaw]. */
export function chairs(scene, list, color = "#3a2a1f") {
  const m = new THREE.InstancedMesh(chairGeo(), std(color, 0.6), list.length), d = new THREE.Object3D();
  list.forEach(([x, z, yaw = 0], i) => { d.position.set(x, 0, z); d.rotation.set(0, yaw, 0); d.updateMatrix(); m.setMatrixAt(i, d.matrix); });
  scene.add(m); return m;
}

// ---- wreaths and greenery
const _leafGeo = () => { const g = new THREE.SphereGeometry(1, 6, 4); g.scale(0.34, 1, 0.1); return g; };
/** A wreath in the XY plane, facing +z. */
export function wreath({ R = 0.5, r = 0.13, leaves = 300, seed = 1, berries = 16, leaf = 0.13 } = {}) {
  const grp = new THREE.Group(), d = new THREE.Object3D(), col = new THREE.Color();
  grp.add(new THREE.Mesh(new THREE.TorusGeometry(R, r * 0.75, 8, 40), std("#0c1f15", 0.9)));
  const lm = new THREE.InstancedMesh(_leafGeo(), std("#ffffff", 0.65), leaves);
  for (let i = 0; i < leaves; i++) {
    const a = rnd(i, seed) * Math.PI * 2, b = (rnd(i, seed + 1) - 0.5) * Math.PI * 1.5, rr = r * (0.9 + 0.5 * rnd(i, seed + 2));
    d.position.set((R + rr * Math.sin(b)) * Math.cos(a), (R + rr * Math.sin(b)) * Math.sin(a), rr * Math.cos(b));
    d.rotation.set((rnd(i, seed + 3) - 0.5) * 1.1, (rnd(i, seed + 4) - 0.5) * 1.1 + Math.sin(b) * 0.6, a + (rnd(i, seed + 5) - 0.5) * 1.5);
    d.scale.setScalar(leaf * (0.7 + 0.6 * rnd(i, seed + 6))); d.updateMatrix(); lm.setMatrixAt(i, d.matrix);
    const q = rnd(i, seed + 7); col.set(q > 0.93 ? "#57d98a" : q > 0.6 ? "#1f5a3a" : q > 0.3 ? "#174530" : "#0f3021"); lm.setColorAt(i, col);
  }
  grp.add(lm);
  const bm = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), std("#f7931a", 0.4, 0, { emissive: "#f7931a", emissiveIntensity: 0.35 }), berries);
  for (let i = 0; i < berries; i++) {
    const a = rnd(i, seed + 20) * Math.PI * 2, rr = R + (rnd(i, seed + 21) - 0.5) * r * 1.3;
    d.position.set(rr * Math.cos(a), rr * Math.sin(a), r * 1.15); d.rotation.set(0, 0, 0); d.scale.setScalar(0.022 + 0.014 * rnd(i, seed + 22)); d.updateMatrix(); bm.setMatrixAt(i, d.matrix);
  }
  grp.add(bm);
  return grp;
}
/** Loose leaves scattered in a box, each leaning along `dir` (for sprays). */
export function leaves(n, place, seed = 1, size = 0.3, palette = null) {
  const lm = new THREE.InstancedMesh(_leafGeo(), std("#ffffff", 0.6), n), d = new THREE.Object3D(), col = new THREE.Color();
  for (let i = 0; i < n; i++) {
    place(i, d); d.scale.multiplyScalar(size); d.updateMatrix(); lm.setMatrixAt(i, d.matrix);
    const q = rnd(i, seed + 7); col.set(palette ? palette[Math.floor(q * palette.length)] : q > 0.92 ? "#57d98a" : q > 0.6 ? "#1f5a3a" : q > 0.3 ? "#174530" : "#0e2c1e"); lm.setColorAt(i, col);
  }
  return lm;
}
/** A three-legged stand; returns the group (apex at height h). */
export function tripod(h = 1.7, spread = 0.45, mat = std("#1a1512", 0.5, 0.3)) {
  const g = new THREE.Group(), top = V(0, h, -0.05);
  g.add(rod(top, V(-spread, 0, 0.12), 0.018, mat), rod(top, V(spread, 0, 0.12), 0.018, mat), rod(top, V(0, 0, -spread * 1.3), 0.018, mat));
  return g;
}

// ---- paper, type
export function paper(w, h, { tone = K.cream, seed = 1, border = 0, borderColor = "#0f0f0f", grain = 1 } = {}) {
  const c = cv(w, h), g = c.getContext("2d"); g.fillStyle = tone; g.fillRect(0, 0, w, h);
  const n = Math.round(w * h / 2200 * grain);
  for (let i = 0; i < n; i++) { g.fillStyle = rnd(i, seed + 3) > 0.5 ? "rgba(0,0,0,.03)" : "rgba(255,255,255,.05)"; g.fillRect(rnd(i, seed) * w, rnd(i, seed + 1) * h, 3 + rnd(i, seed + 2) * 14, 1); }
  if (border) { g.strokeStyle = borderColor; g.lineWidth = border; g.strokeRect(border * 1.5, border * 1.5, w - border * 3, h - border * 3); }
  return [c, g];
}
const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%]+$/g, "");
export function wrap(g, text, font, maxW) {
  g.font = font; const out = []; let cur = "";
  for (const w of text.split(/\s+/)) { const tr = cur ? cur + " " + w : w; if (g.measureText(tr).width > maxW && cur) { out.push(cur); cur = w; } else cur = tr; }
  if (cur) out.push(cur); return out;
}
/** Largest size (<= max) at which every line fits maxW. */
export function fit(g, lines, family, maxW, max, weight = "") {
  let s = max;
  for (; s > 20; s -= 2) { g.font = `${weight} ${s}px ${family}`.trim(); if (lines.every((l) => g.measureText(l).width <= maxW)) break; }
  return s;
}
/** Largest size at which the text wraps into at most maxLines within maxW. */
export function fitWrap(g, text, family, maxW, maxLines, max, weight = "") {
  for (let s = max; s > 20; s -= 2) { const f = `${weight} ${s}px ${family}`.trim(), lines = wrap(g, text, f, maxW); if (lines.length <= maxLines) return { size: s, lines }; }
  return { size: 20, lines: wrap(g, text, `${weight} 20px ${family}`.trim(), maxW) };
}
/** Set lines of type; hot words in orange (on an ink bar if hotBar is set). */
export function type(g, lines, { x, y, size, lh = 1.04, family = "TBPTwelve", hotFamily, weight = "", color = K.ink, hot = [], hotColor = K.orange, align = "left", hotBar = null }) {
  const Hs = new Set(hot.map(norm)); if (typeof lines === "string") lines = [lines];
  g.textBaseline = "alphabetic"; g.textAlign = "left"; g.letterSpacing = "0px";
  lines.forEach((ln, i) => {
    const f = `${weight} ${size}px ${family}`.trim(); g.font = f;
    const lw = g.measureText(ln).width; let cx = align === "center" ? x - lw / 2 : align === "right" ? x - lw : x; const by = y + i * size * lh;
    for (const w of ln.split(" ")) {
      const isHot = Hs.has(norm(w)); g.font = isHot && hotFamily ? `${weight} ${size}px ${hotFamily}`.trim() : f;
      if (isHot && hotBar) { g.fillStyle = hotBar; g.fillRect(cx - size * 0.12, by - size * 0.84, g.measureText(w).width + size * 0.24, size * 1.06); }
      g.fillStyle = isHot ? hotColor : color; g.fillText(w, cx, by);
      g.font = f; cx += g.measureText(w + " ").width;
    }
  });
}
/** Small mono label, upper case, letter-spaced. Returns its width. */
export function label(g, text, x, y, { size = 28, color = K.ink, align = "left", weight = 500, upper = true } = {}) {
  const s = upper ? text.toUpperCase() : text;
  g.font = `${weight} ${size}px JetBrainsMono`; g.letterSpacing = `${(size * 0.06).toFixed(1)}px`; g.textAlign = align; g.textBaseline = "alphabetic";
  g.fillStyle = color; g.fillText(s, x, y); const w = g.measureText(s).width; g.letterSpacing = "0px"; g.textAlign = "left"; return w;
}
/** A flat printed face: lit by the room and glowing a little of its own so type stays readable. */
export function face(w, h, canvas, { glow = 0.42, rough = 0.85, side = THREE.FrontSide, transparent = false } = {}) {
  const map = canvas.isTexture ? canvas : tex(canvas);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map, emissiveMap: map, emissive: 0xffffff, emissiveIntensity: glow, roughness: rough, side, transparent }));
  return m;
}
/** A card with a printed front and a plain back. */
export function card(w, h, canvas, { glow = 0.42, back = "#bfb8a8" } = {}) {
  const g = new THREE.Group(), f = face(w, h, canvas, { glow }), b = new THREE.Mesh(new THREE.PlaneGeometry(w, h), std(back, 0.9));
  b.rotation.y = Math.PI; b.position.z = -0.004; g.add(f, b); g.userData.front = f; return g;
}
// ---- cloth and ribbon: a subdivided sheet we can bend each frame
export function sheet(w, h, front, { sx = 24, sy = 12, glow = 0.4, back = "#1a1a1a", rough = 0.8 } = {}) {
  const geo = new THREE.PlaneGeometry(w, h, sx, sy), grp = new THREE.Group();
  const fm = front && (front.isTexture || front.getContext) ? (() => { const map = front.isTexture ? front : tex(front); return new THREE.MeshStandardMaterial({ map, emissiveMap: map, emissive: 0xffffff, emissiveIntensity: glow, roughness: rough, side: THREE.FrontSide }); })()
    : new THREE.MeshStandardMaterial({ color: front || "#111", roughness: rough, side: THREE.FrontSide });
  const bm = new THREE.MeshStandardMaterial({ color: back, roughness: rough, side: THREE.BackSide });
  grp.add(new THREE.Mesh(geo, fm), new THREE.Mesh(geo, bm));
  grp.userData = { geo, base: geo.attributes.position.array.slice(), w, h, fm, bm };
  return grp;
}
const _o = [0, 0, 0];
export function deform(s, fn) {
  const { geo, base } = s.userData, p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { fn(base[i * 3], base[i * 3 + 1], _o); p.setXYZ(i, _o[0], _o[1], _o[2]); }
  p.needsUpdate = true; geo.computeVertexNormals();
}
/** Dust motes drifting in the hall. */
export function motes(scene, n = 240, boxDim = [20, 8, 12], color = "#8f8a7c", size = 0.035, centre = [0, 2, 0]) {
  const pos = new Float32Array(n * 3), geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color, size, transparent: true, opacity: 0.6 })); scene.add(pts);
  const wr = (v, s) => ((v % s) + s) % s - s / 2;
  return (t, wind = [0.12, 0.05, 0.02]) => {
    for (let i = 0; i < n; i++) {
      pos[i * 3] = centre[0] + wr(rnd(i, 1) * boxDim[0] + t * wind[0] * (0.5 + rnd(i, 4)), boxDim[0]);
      pos[i * 3 + 1] = centre[1] + wr(rnd(i, 2) * boxDim[1] + t * wind[1] * (0.5 + rnd(i, 5)) + 0.15 * Math.sin(t * 0.7 + i), boxDim[1]);
      pos[i * 3 + 2] = centre[2] + wr(rnd(i, 3) * boxDim[2] + t * wind[2] * (0.5 + rnd(i, 6)), boxDim[2]);
    }
    geo.attributes.position.needsUpdate = true;
  };
}
/** Fade up from black at the head of the clip. */
let _fade;
export function fadeIn(t, d = 0.4) {
  if (!_fade) { _fade = document.createElement("div"); _fade.style.cssText = "position:absolute;inset:0;background:#060707;pointer-events:none;z-index:9"; document.body.appendChild(_fade); }
  _fade.style.opacity = 1 - ease(t / d);
}
