// Ep 4, family D (cash itself): the counting table under one lamp, generic notes, bundles, coins and sacks.
import { THREE, clamp, ease, easeOut, easeIn, rnd, makeStage, ready } from "../stage.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
export { THREE, clamp, ease, easeOut, easeIn, rnd };
export const W = 1920, H = 1080;
export const P = { ink: "#0f0f0f", paper: "#f5f3ee", orange: "#f7931a", mag: "#ff6fb5", muted: "#9b978d",
  line: "#2a2a28", red: "#ff5a4a", note: "#e4dfcf", gold: "#e3a03a", felt: "#1b1917" };

/** Load fonts, build the scene, hand renderAt to the stage. */
export async function start(build) {
  await Promise.all(["64px TBPTwelve", "64px TBPTwelveCut", "800 64px InterTight", "700 64px InterTight",
    "500 26px JetBrainsMono", "700 26px JetBrainsMono"].map((f) => document.fonts.load(f)));
  ready(build());
}

function cnv(w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")]; }
function tex(c, repeat) {
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
  return t;
}

/** The counting room: ink backdrop with low coloured glows, a soft studio environment, warm key and magenta rim. */
export function cashStage({ fov = 34, up = 0, side = 0, bloom = [0.3, 0.5, 0.82], glows = null, env = 0.5, key = 1.7, rim = 1.3 } = {}) {
  const s = makeStage({ fov, shift: 0, bloom });
  s.camera.setViewOffset(W, H, side, up, W, H);
  const [c, g] = cnv(W / 2, H / 2);
  g.fillStyle = "#0c0b0b"; g.fillRect(0, 0, W, H);
  for (const [x, y, r, col, a] of glows || [[0.12, 0.55, 520, "255,111,181", 0.13], [0.9, 0.3, 480, "247,147,26", 0.1]]) {
    const q = g.createRadialGradient(W / 2 * x, H / 2 * y, 0, W / 2 * x, H / 2 * y, r);
    q.addColorStop(0, `rgba(${col},${a})`); q.addColorStop(1, `rgba(${col},0)`);
    g.fillStyle = q; g.fillRect(0, 0, W, H);
  }
  s.scene.background = tex(c);
  const pm = new THREE.PMREMGenerator(s.renderer);
  s.scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  s.scene.environmentIntensity = env;
  s.scene.add(new THREE.HemisphereLight("#fff0dc", "#150f10", 0.55));
  const k = new THREE.DirectionalLight("#ffdcae", key); k.position.set(5, 9, 6); s.scene.add(k);
  const r = new THREE.DirectionalLight(P.mag, rim); r.position.set(-7, 3, -5); s.scene.add(r);
  s.key = k; s.rim = r;
  return s;
}

/** The table: dark felt with a pool of lamplight, fading out to nothing at its edges. */
export function table(scene, { size = 60, x = 0, z = 0, y = 0, pool = "#3a312b", base = "#181614", seed = 3, poolAt = [0.5, 0.5] } = {}) {
  const [c, g] = cnv(1024, 1024);
  g.fillStyle = base; g.fillRect(0, 0, 1024, 1024);
  const q = g.createRadialGradient(1024 * poolAt[0], 1024 * poolAt[1], 0, 1024 * poolAt[0], 1024 * poolAt[1], 330);
  q.addColorStop(0, pool); q.addColorStop(1, base); g.fillStyle = q; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 9000; i++) {
    g.fillStyle = `rgba(245,243,238,${0.012 + rnd(i, seed) * 0.035})`;
    g.fillRect(rnd(i, seed + 1) * 1024, rnd(i, seed + 2) * 1024, 1 + rnd(i, seed + 3) * 2, 1);
  }
  const [a, ga] = cnv(256, 256);
  const qa = ga.createRadialGradient(128, 128, 30, 128, 128, 128);
  qa.addColorStop(0, "#fff"); qa.addColorStop(0.75, "#666"); qa.addColorStop(1, "#000");
  ga.fillStyle = qa; ga.fillRect(0, 0, 256, 256);
  const at = new THREE.CanvasTexture(a);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size),
    new THREE.MeshBasicMaterial({ map: tex(c), alphaMap: at, transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.renderOrder = -2; scene.add(m);
  return m;
}

/** Soft contact shadow on the table. */
let _blobTex = null;
export function blob(scene, x, z, rx, rz = rx, op = 0.6, y = 0.012) {
  if (!_blobTex) {
    const [c, g] = cnv(128, 128);
    const q = g.createRadialGradient(64, 64, 4, 64, 64, 64);
    q.addColorStop(0, "rgba(0,0,0,1)"); q.addColorStop(0.55, "rgba(0,0,0,.55)"); q.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = q; g.fillRect(0, 0, 128, 128); _blobTex = new THREE.CanvasTexture(c);
  }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2),
    new THREE.MeshBasicMaterial({ map: _blobTex, transparent: true, opacity: op, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.scale.set(rx, rz, 1); m.renderOrder = -1; scene.add(m);
  return m;
}

/** A generic banknote face: frame, rosettes and an empty oval. No denomination, no real design. */
export function noteTex(accent = P.orange, seed = 1, paper = P.note) {
  const [c, g] = cnv(520, 220);
  g.fillStyle = paper; g.fillRect(0, 0, 520, 220);
  g.strokeStyle = "rgba(60,58,52,.75)"; g.lineWidth = 5; g.strokeRect(12, 12, 496, 196);
  g.lineWidth = 1.5; g.strokeRect(22, 22, 476, 176);
  g.strokeStyle = "rgba(60,58,52,.28)"; g.lineWidth = 1;
  for (let i = 0; i < 26; i++) {  // guilloche bands
    g.beginPath();
    for (let x = 30; x <= 490; x += 6) {
      const y = 110 + Math.sin(x * 0.03 + i * 0.5 + seed) * (18 + i * 2.4) * Math.cos(x * 0.011 + seed);
      x === 30 ? g.moveTo(x, y) : g.lineTo(x, y);
    }
    g.stroke();
  }
  g.fillStyle = paper; g.beginPath(); g.ellipse(260, 110, 74, 62, 0, 0, 6.3); g.fill();
  g.strokeStyle = "rgba(60,58,52,.8)"; g.lineWidth = 3; g.beginPath(); g.ellipse(260, 110, 74, 62, 0, 0, 6.3); g.stroke();
  g.lineWidth = 1; g.beginPath(); g.ellipse(260, 110, 64, 52, 0, 0, 6.3); g.stroke();
  g.fillStyle = accent; g.globalAlpha = 0.85;
  g.beginPath(); g.moveTo(260, 76); g.lineTo(286, 110); g.lineTo(260, 144); g.lineTo(234, 110); g.closePath(); g.fill();
  g.globalAlpha = 1;
  for (const x of [70, 450]) {  // rosettes
    g.strokeStyle = accent; g.lineWidth = 1.2;
    for (let k = 0; k < 12; k++) { g.beginPath(); g.ellipse(x, 110, 34, 12, k * Math.PI / 12, 0, 6.3); g.stroke(); }
    g.fillStyle = paper; g.beginPath(); g.arc(x, 110, 10, 0, 6.3); g.fill();
  }
  g.fillStyle = "rgba(60,58,52,.6)";
  for (let k = 0; k < 9; k++) g.fillRect(120 + k * 9, 40, 5, 5), g.fillRect(325 + k * 9, 175, 5, 5);
  return tex(c);
}

/** The cut edge of a stack of notes. */
export function edgeTex(n = 28, paper = P.note) {
  const [c, g] = cnv(64, 128);
  g.fillStyle = paper; g.fillRect(0, 0, 64, 128);
  for (let i = 0; i < n; i++) { g.fillStyle = `rgba(40,38,34,${0.18 + rnd(i, 5) * 0.3})`; g.fillRect(0, i * 128 / n, 64, 1.2); }
  return tex(c);
}

export const NOTE = { w: 2.6, d: 1.1 };
/** Materials for a box of notes: [±x ends, ±y faces, ±z sides]. */
export function bundleMats(accent = P.orange, seed = 1, tint = "#d2ccbc") {
  const face = new THREE.MeshStandardMaterial({ map: noteTex(accent, seed), roughness: 0.85, metalness: 0, color: tint });
  const edge = new THREE.MeshStandardMaterial({ map: edgeTex(), roughness: 0.9, metalness: 0, color: tint });
  return [edge, edge, face, face, edge, edge];
}
export function bundleGeo(h = 0.34) { return new THREE.BoxGeometry(NOTE.w, h, NOTE.d); }
export function bandGeo(h = 0.34, w = 0.46) { return new THREE.BoxGeometry(w, h + 0.02, NOTE.d + 0.02); }
export function bandMat(color = P.paper) { return new THREE.MeshStandardMaterial({ color, roughness: 0.7, metalness: 0 }); }
/** One banded bundle as a group. */
export function bundle({ accent = P.orange, band = P.mag, h = 0.34, seed = 1, mats = null } = {}) {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(bundleGeo(h), mats || bundleMats(accent, seed)));
  g.add(new THREE.Mesh(bandGeo(h), bandMat(band)));
  return g;
}
/** A single loose note (thin, two-sided). */
export function noteMesh(map, tint = "#d2ccbc", flat = false) {
  const geo = new THREE.PlaneGeometry(NOTE.w, NOTE.d, 6, 1);
  if (flat) geo.rotateX(-Math.PI / 2);
  return new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map, roughness: 0.9, metalness: 0, side: THREE.DoubleSide, color: tint }));
}
/** Shared <head> boilerplate can't be imported, but the metal used by machines can. */
export function metal(color = "#2a2826", rough = 0.5, met = 0.6) { return new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: met }); }
export function box(w, h, d, mat, x = 0, y = 0, z = 0) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); return m; }

/** A generic coin face: rim, ring of dots and a plain centre mark. */
export function coinTex(base = P.gold, dark = "#8a5a14", mark = "ring") {
  const [c, g] = cnv(256, 256);
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  const q = g.createRadialGradient(100, 90, 10, 128, 128, 128);
  q.addColorStop(0, "rgba(255,255,255,.35)"); q.addColorStop(1, "rgba(0,0,0,.18)");
  g.fillStyle = q; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = dark; g.lineWidth = 7; g.beginPath(); g.arc(128, 128, 112, 0, 6.3); g.stroke();
  g.lineWidth = 2; g.beginPath(); g.arc(128, 128, 96, 0, 6.3); g.stroke();
  g.fillStyle = dark;
  for (let k = 0; k < 28; k++) { const a = k / 28 * 6.2832; g.beginPath(); g.arc(128 + Math.cos(a) * 84, 128 + Math.sin(a) * 84, 3.2, 0, 6.3); g.fill(); }
  if (mark === "ring") { g.lineWidth = 9; g.beginPath(); g.arc(128, 128, 40, 0, 6.3); g.stroke(); g.beginPath(); g.arc(128, 128, 10, 0, 6.3); g.fill(); }
  if (mark === "bars") { for (let k = -2; k <= 2; k++) g.fillRect(128 - 44 + Math.abs(k) * 8, 124 + k * 18, 88 - Math.abs(k) * 16, 8); }
  if (mark === "cross") { g.lineWidth = 12; g.beginPath(); g.moveTo(92, 92); g.lineTo(164, 164); g.moveTo(164, 92); g.lineTo(92, 164); g.stroke(); }
  if (mark === "blank") { g.lineWidth = 3; g.beginPath(); g.arc(128, 128, 50, 0, 6.3); g.stroke(); }
  return tex(c);
}
export const COIN = { r: 0.5, h: 0.085 };
export function coinGeo(seg = 36, r = COIN.r, h = COIN.h) { return new THREE.CylinderGeometry(r, r, h, seg, 1); }
/** Coin materials [side, top, bottom]. */
export function coinMats({ base = P.gold, dark = "#8a5a14", top = "ring", bottom = "bars", metal = 0.75, rough = 0.38 } = {}) {
  const side = new THREE.MeshStandardMaterial({ color: base, metalness: metal, roughness: rough + 0.1 });
  const a = new THREE.MeshStandardMaterial({ map: coinTex(base, dark, top), metalness: metal, roughness: rough });
  const b = new THREE.MeshStandardMaterial({ map: coinTex(base, dark, bottom), metalness: metal, roughness: rough });
  return [side, a, b];
}

/** A tied money sack (lathe), unit about 1 wide and 1.9 tall. */
export function sackGeo(seg = 14) {
  const pts = [[0, 0], [0.62, 0.0], [0.9, 0.16], [1.0, 0.5], [0.97, 0.85], [0.8, 1.2], [0.5, 1.46], [0.27, 1.58], [0.25, 1.66], [0.36, 1.78], [0.52, 1.92], [0.3, 1.9], [0, 1.86]]
    .map(([x, y]) => new THREE.Vector2(x, y));
  return new THREE.LatheGeometry(pts, seg);
}
export function sackMat(color = "#b89f78") {
  const [c, g] = cnv(128, 128);
  g.fillStyle = color; g.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 64; i++) {
    g.fillStyle = `rgba(0,0,0,${0.05 + rnd(i, 2) * 0.12})`; g.fillRect(0, i * 2, 128, 1);
    g.fillStyle = `rgba(255,255,255,${0.03 + rnd(i, 3) * 0.07})`; g.fillRect(i * 2, 0, 1, 128);
  }
  return new THREE.MeshStandardMaterial({ map: tex(c, [4, 3]), roughness: 1, metalness: 0 });
}
export function tieGeo() { const g = new THREE.TorusGeometry(0.27, 0.045, 6, 14); g.rotateX(Math.PI / 2); g.translate(0, 1.62, 0); return g; }

/** Canvas text as a texture (fonts must be loaded: call inside build()). */
export function textTex(text, font, color, w, h, { align = "center", bg = null, ls = "0px" } = {}) {
  const [c, g] = cnv(w, h);
  if (bg) { g.fillStyle = bg; g.fillRect(0, 0, w, h); }
  g.font = font; g.fillStyle = color; g.textAlign = align; g.textBaseline = "middle";
  try { g.letterSpacing = ls; } catch (e) { /* older canvas */ }
  g.fillText(text, align === "center" ? w / 2 : align === "left" ? 8 : w - 8, h / 2 + 2);
  return tex(c);
}

/** Set overlay element opacity and an arbitrary transform. */
export function put(el, a, tf = "") { el.style.opacity = clamp(a); el.style.transform = tf; }
export const $ = (id) => document.getElementById(id);
export const fmt = (v, d = 0) => v.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
export const lerp = (a, b, p) => a + (b - a) * p;
