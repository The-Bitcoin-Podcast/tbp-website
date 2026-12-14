// Ep 10 family C kit: proofs and broadsides. Paper, type set on canvas, sheets that bend, shop surfaces.
import { THREE, rnd, clamp, ease, makeStage } from "../stage.js";
export const K = { teal: "#2dd4bf", orange: "#f7931a", ink: "#0f0f0f", paper: "#f5f3ee", muted: "#9b978d", line: "#2a2a28", red: "#ff5a4a",
  cream: "#efe9dc", stock: "#1b1a18" };
export const cv = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
export function tex(c, flip) {
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (flip === "x") { t.wrapS = THREE.RepeatWrapping; t.repeat.x = -1; t.offset.x = 1; }
  if (flip === "y") { t.wrapT = THREE.RepeatWrapping; t.repeat.y = -1; t.offset.y = 1; }
  return t;
}
export function shop({ fov = 30, bg = "#0b0a09", bloom = [0.1, 0.5, 0.92], amb = 1.5, key = 2.3, keyPos = [-6, 10, 12], rim = 0.5 } = {}) {
  const st = makeStage({ fov, shift: 0, bloom });
  st.scene.background = new THREE.Color(bg);
  st.amb = new THREE.AmbientLight(0xfff4e6, amb);
  st.key = new THREE.DirectionalLight(0xffe9cf, key); st.key.position.set(...keyPos);
  st.rim = new THREE.DirectionalLight(0x2dd4bf, rim); st.rim.position.set(9, 3, -6);
  st.scene.add(st.amb, st.key, st.rim);
  return st;
}
export function orbit(cam, target, dist, elev, az, roll = 0) {
  const e = elev * Math.PI / 180, a = az * Math.PI / 180, r = roll * Math.PI / 180;
  cam.position.set(target[0] + dist * Math.cos(e) * Math.sin(a), target[1] + dist * Math.sin(e), target[2] + dist * Math.cos(e) * Math.cos(a));
  if (elev > 80) cam.up.set(Math.sin(r), 0, -Math.cos(r)); else cam.up.set(Math.sin(r), Math.cos(r), 0);
  cam.lookAt(target[0], target[1], target[2]);
}
// ---- paper and type
export function paper(w, h, { tone = K.cream, seed = 1, edge = true } = {}) {
  const c = cv(w, h), g = c.getContext("2d"); g.fillStyle = tone; g.fillRect(0, 0, w, h);
  const n = Math.round(w * h / 1800);
  for (let i = 0; i < n; i++) {
    g.fillStyle = rnd(i, seed + 3) > 0.5 ? "rgba(0,0,0,.035)" : "rgba(255,255,255,.05)";
    g.fillRect(rnd(i, seed) * w, rnd(i, seed + 1) * h, 3 + rnd(i, seed + 2) * 14, 1);
  }
  if (edge) { g.strokeStyle = "rgba(0,0,0,.14)"; g.lineWidth = 5; g.strokeRect(0, 0, w, h); }
  return [c, g];
}
const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%]+$/g, "");
export function fit(g, lines, family, maxW, max, weight = "") {
  let s = max;
  for (; s > 24; s -= 2) { g.font = `${weight} ${s}px ${family}`.trim(); if (lines.every((l) => g.measureText(l).width <= maxW)) break; }
  return s;
}
export function wrap(g, text, font, maxW) {
  g.font = font; const out = []; let cur = "";
  for (const w of text.split(/\s+/)) { const tr = cur ? cur + " " + w : w; if (g.measureText(tr).width > maxW && cur) { out.push(cur); cur = w; } else cur = tr; }
  if (cur) out.push(cur); return out;
}
/** Set lines of type; hot words in orange. Returns a box per word (x, baseline y, width, size). */
export function type(g, lines, { x, y, size, lh = 1.02, family = "TBPTwelve", hotFamily, weight = "", color = K.ink, hot = [], hotColor = K.orange, align = "left" }) {
  const Hs = new Set(hot.map(norm)), boxes = []; if (typeof lines === "string") lines = [lines];
  g.textBaseline = "alphabetic"; g.textAlign = "left"; g.letterSpacing = "0px";
  lines.forEach((ln, i) => {
    const f = `${weight} ${size}px ${family}`.trim(); g.font = f;
    const lw = g.measureText(ln).width; let cx = align === "center" ? x - lw / 2 : align === "right" ? x - lw : x; const by = y + i * size * lh;
    for (const w of ln.split(" ")) {
      const isHot = Hs.has(norm(w)); g.font = isHot && hotFamily ? `${weight} ${size}px ${hotFamily}`.trim() : f;
      g.fillStyle = isHot ? hotColor : color; g.fillText(w, cx, by);
      boxes.push({ w, x: cx, y: by, width: g.measureText(w).width, size, hot: isHot, line: i });
      g.font = f; cx += g.measureText(w + " ").width;
    }
  });
  return boxes;
}
/** Small mono label, upper case, letter-spaced. */
export function label(g, text, x, y, { size = 28, color = K.ink, align = "left", weight = 500, upper = true } = {}) {
  const s = upper ? text.toUpperCase() : text;
  g.font = `${weight} ${size}px JetBrainsMono`; g.letterSpacing = `${(size * 0.06).toFixed(1)}px`; g.textAlign = align; g.textBaseline = "alphabetic";
  g.fillStyle = color; g.fillText(s, x, y); const w = g.measureText(s).width; g.letterSpacing = "0px"; g.textAlign = "left"; return w;
}
/** Letterpress salt: specks of bare paper through the ink. */
export function salt(g, w, h, tone = K.cream, seed = 7, n = 0) {
  n = n || Math.round(w * h / 260); g.fillStyle = tone; g.globalAlpha = 0.55;
  for (let i = 0; i < n; i++) g.fillRect(rnd(i, seed) * w, rnd(i, seed + 1) * h, 1 + rnd(i, seed + 2) * 1.6, 1 + rnd(i, seed + 3) * 1.6);
  g.globalAlpha = 1;
}
/** Greeked text: bars standing in for lines of type that we do not read. */
export function greek(g, x, y, w, rows, lh, color, seed = 1, thick = 8) {
  g.fillStyle = color;
  for (let r = 0; r < rows; r++) {
    let cx = x; const end = x + w * (r === rows - 1 ? 0.35 + 0.4 * rnd(r, seed) : 0.86 + 0.14 * rnd(r, seed + 5)); let k = 0;
    while (cx < end) { const len = Math.min(end - cx, thick * (2 + rnd(r * 31 + k, seed + 1) * 9)); g.fillRect(cx, y + r * lh, len, thick); cx += len + thick * 1.1; k++; }
  }
}
export function crop(g, w, h, m = 26, len = 22, color = K.teal) {
  g.strokeStyle = color; g.lineWidth = 2; g.beginPath();
  for (const [x, y, sx, sy] of [[m, m, 1, 1], [w - m, m, -1, 1], [m, h - m, 1, -1], [w - m, h - m, -1, -1]]) { g.moveTo(x, y); g.lineTo(x + sx * len, y); g.moveTo(x, y); g.lineTo(x, y + sy * len); }
  g.stroke();
}
// ---- surfaces
export function woodTex(rep = 3, base = [34, 25, 20], planks = 6) {
  const S = 1024, c = cv(S, S), g = c.getContext("2d"), ph = S / planks;
  for (let p = 0; p < planks; p++) {
    const k = 0.8 + 0.4 * rnd(p, 11); g.fillStyle = `rgb(${base.map((v) => Math.round(v * k)).join(",")})`; g.fillRect(0, p * ph, S, ph);
    for (let i = 0; i < 70; i++) {
      const y0 = p * ph + rnd(i, p + 20) * ph, a = 3 * rnd(i, p + 21), f = 2 + 4 * rnd(i, p + 22);
      g.strokeStyle = rnd(i, p + 23) > 0.45 ? "rgba(0,0,0,.16)" : "rgba(255,220,180,.05)"; g.lineWidth = 1 + rnd(i, p + 24); g.beginPath();
      for (let x = 0; x <= S; x += 32) { const y = y0 + a * Math.sin(x / S * Math.PI * 2 * Math.round(f)); x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
    }
    g.fillStyle = "rgba(0,0,0,.6)"; g.fillRect(0, p * ph, S, 3);
  }
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); return t;
}
export function stoneTex(rep = 2, base = [30, 31, 32]) {
  const S = 1024, c = cv(S, S), g = c.getContext("2d"); g.fillStyle = `rgb(${base.join(",")})`; g.fillRect(0, 0, S, S);
  for (let i = 0; i < 9000; i++) { g.fillStyle = rnd(i, 3) > 0.5 ? "rgba(0,0,0,.14)" : "rgba(255,255,255,.035)"; const r = 1 + rnd(i, 4) * 3; g.fillRect(rnd(i, 1) * S, rnd(i, 2) * S, r, r); }
  for (let i = 0; i < 40; i++) { g.strokeStyle = "rgba(255,255,255,.035)"; g.lineWidth = 1; g.beginPath(); const x = rnd(i, 8) * S, y = rnd(i, 9) * S; g.moveTo(x, y); g.lineTo(x + (rnd(i, 10) - 0.5) * 300, y + (rnd(i, 12) - 0.5) * 300); g.stroke(); }
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); return t;
}
export function brickTex(rep = [3, 3]) {
  const S = 1024, c = cv(S, S), g = c.getContext("2d"), cols = 6, rows = 16, bw = S / cols, bh = S / rows;
  g.fillStyle = "#0e0c0b"; g.fillRect(0, 0, S, S);
  const tones = [[58, 38, 30], [48, 33, 28], [66, 42, 32], [42, 30, 27], [54, 40, 34]];
  for (let r = 0; r < rows; r++) for (let k = -1; k < cols; k++) {
    const x = k * bw + (r % 2 ? bw / 2 : 0), y = r * bh, tn = tones[Math.floor(rnd(r * 17 + k, 5) * tones.length)], q = 0.75 + 0.5 * rnd(r * 13 + k, 6);
    g.fillStyle = `rgb(${tn.map((v) => Math.round(v * q)).join(",")})`; g.fillRect(x + 4, y + 4, bw - 8, bh - 8);
    if (x + bw > S) g.fillRect(x - S + 4, y + 4, bw - 8, bh - 8);
  }
  for (let i = 0; i < 14000; i++) { g.fillStyle = rnd(i, 3) > 0.5 ? "rgba(0,0,0,.18)" : "rgba(255,230,200,.04)"; g.fillRect(rnd(i, 1) * S, rnd(i, 2) * S, 2, 2); }
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); return t;
}
export function slab(map, w, d, { y = 0, wall = false, z = 0, color = "#ffffff" } = {}) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshLambertMaterial({ map, color }));
  if (!wall) m.rotation.x = -Math.PI / 2;
  m.position.set(0, y, z);
  return m;
}
export function blob(w, h, alpha = 0.6) {
  const c = cv(256, 256), g = c.getContext("2d"), r = g.createRadialGradient(128, 128, 20, 128, 128, 128);
  r.addColorStop(0, `rgba(0,0,0,${alpha})`); r.addColorStop(0.55, `rgba(0,0,0,${alpha * 0.75})`); r.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = r; g.fillRect(0, 0, 256, 256);
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false }));
}
// ---- sheets
export function makeSheet(w, h, front, back, { sx = 20, sy = 14, backColor = "#cfc8b8", color = "#ffffff" } = {}) {
  const geo = new THREE.PlaneGeometry(w, h, sx, sy), grp = new THREE.Group();
  const mf = new THREE.MeshLambertMaterial(front && front.isTexture ? { map: front, side: THREE.FrontSide, color } : { color: front || color, side: THREE.FrontSide });
  const mb = new THREE.MeshLambertMaterial(back && back.isTexture ? { map: back, side: THREE.BackSide, color } : { color: back || backColor, side: THREE.BackSide });
  grp.add(new THREE.Mesh(geo, mf), new THREE.Mesh(geo, mb));
  grp.userData = { geo, base: geo.attributes.position.array.slice(), w, h, mf, mb };
  return grp;
}
const _o = [0, 0, 0];
export function deform(sheet, fn) {
  const { geo, base } = sheet.userData, p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { fn(base[i * 3], base[i * 3 + 1], _o); p.setXYZ(i, _o[0], _o[1], _o[2]); }
  p.needsUpdate = true; geo.computeVertexNormals();
}
/** A sheet hanging from its top edge: swung by `theta` (radians, + toward camera) with a travelling ripple. */
export function hang(sheet, theta, t, rip = 0.04, ph = 0) {
  const h = sheet.userData.h;
  deform(sheet, (x, y, o) => {
    const v = h / 2 - y, q = v / h, a = theta * (0.5 + 0.5 * q) + rip * q * Math.sin(2.6 * v - 3.1 * t + x * 0.7 + ph);
    o[0] = x; o[1] = h / 2 - v * Math.cos(a); o[2] = v * Math.sin(a);
  });
}
export function motes(scene, n = 260, box = [22, 12, 14], color = "#8a8478", size = 0.05) {
  const pos = new Float32Array(n * 3), geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color, size, transparent: true, opacity: 0.7 })); scene.add(pts);
  const wrapf = (v, s) => ((v % s) + s) % s - s / 2;
  return (t, wind = [0.25, 0.05, 0]) => {
    for (let i = 0; i < n; i++) {
      pos[i * 3] = wrapf(rnd(i, 1) * box[0] + t * wind[0] * (0.5 + rnd(i, 4)), box[0]);
      pos[i * 3 + 1] = wrapf(rnd(i, 2) * box[1] + t * wind[1] * (0.5 + rnd(i, 5)) + 0.2 * Math.sin(t * 0.7 + i), box[1]);
      pos[i * 3 + 2] = wrapf(rnd(i, 3) * box[2] + t * wind[2] * (0.5 + rnd(i, 6)), box[2]) + 2;
    }
    geo.attributes.position.needsUpdate = true;
  };
}
export const fadeIn = (t, d = 0.45) => { document.getElementById("fade").style.opacity = 1 - ease(t / d); };
export { THREE, rnd, clamp, ease };
