// Ep 11, family C: the signal box. Shared builders for the lever frame, semaphores, lamps and the night backdrop.
import { THREE, clamp, ease, easeOut, easeIn, rnd, makeStage, pin, ready } from "../stage.js";
export { THREE, clamp, ease, easeOut, easeIn, rnd, pin, ready };
export const W = 1920, H = 1080;
export const IV = "#ffe9b0", OR = "#f7931a", RED = "#ff5a4a", PAPER = "#f5f3ee", MUT = "#9b978d", INK = "#0f0f0f", LINE = "#2a2a28";

const st = document.createElement("style");
st.textContent = `
 .t { position: absolute; margin: 0; color: #f5f3ee; white-space: nowrap; text-shadow: 0 2px 18px rgba(0,0,0,.75); }
 .kick { font: 500 26px JetBrainsMono; letter-spacing: .08em; text-transform: uppercase; color: #f7931a; }
 .date { font: 500 28px JetBrainsMono; letter-spacing: .04em; text-transform: uppercase; color: #ffe9b0; }
 .hl { font: 112px/1 TBPTwelve; letter-spacing: .01em; }
 .sub { font: 600 38px/1.25 InterTight; }
 .who { font: 500 26px JetBrainsMono; letter-spacing: .06em; text-transform: uppercase; color: #9b978d; }
 .hot { color: #f7931a; }
 .iv { color: #ffe9b0; }
 .w { display: inline-block; white-space: pre; }
`;
document.head.appendChild(st);

export const seg = (t, a, b) => clamp((t - a) / (b - a));
export const back = (p) => { p = clamp(p); const c = 1.9; return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2); };
export const mix = (a, b, p) => a + (b - a) * p;

export async function fonts() {
  await Promise.all(["64px TBPTwelve", "64px TBPTwelveCut", "800 64px InterTight", "700 64px InterTight", "500 26px JetBrainsMono"]
    .map((f) => document.fonts.load(f)));
}

/** An overlay text element. */
export function el(cls, html = "", css = {}, parent = document.body) {
  const d = document.createElement("div");
  d.className = "t " + cls; d.innerHTML = html;
  for (const k in css) d.style[k] = typeof css[k] === "number" ? css[k] + "px" : css[k];
  parent.appendChild(d);
  return d;
}
const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%]+$/g, "");
/** Words wrapped in spans (class w), the hot ones marked. */
export function words(text, hot = []) {
  const h = new Set(hot.map(norm));
  return text.split(/\s+/).filter(Boolean).map((w) => `<span class="w${h.has(norm(w)) ? " hot" : ""}">${w}</span>`).join(" ");
}

const rgba = (hex, a) => { const c = new THREE.Color(hex); return `rgba(${Math.round(c.r * 255)},${Math.round(c.g * 255)},${Math.round(c.b * 255)},${a})`; };

/** Stage with the station-at-night backdrop: near-black with soft pools of lamp light. glows: [x, y, r, colour, alpha] in 0..1 units. */
export function night({ fov = 36, shift = 0, bloom = [0.6, 0.6, 0.55], glows = [], base = ["#0a0b0c", "#141311"], amb = 0.5, keyI = 1.5 } = {}) {
  const s = makeStage({ fov, shift, bloom });
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d");
  const lg = g.createLinearGradient(0, 0, 0, H); lg.addColorStop(0, base[0]); lg.addColorStop(1, base[1]);
  g.fillStyle = lg; g.fillRect(0, 0, W, H);
  for (const [x, y, r, col, a] of glows) {
    const rg = g.createRadialGradient(x * W, y * H, 0, x * W, y * H, r * W);
    rg.addColorStop(0, rgba(col, a)); rg.addColorStop(0.5, rgba(col, a * 0.35)); rg.addColorStop(1, rgba(col, 0));
    g.fillStyle = rg; g.fillRect(0, 0, W, H);
  }
  const im = g.getImageData(0, 0, W, H), d = im.data;                // a little grain, so the dark doesn't band
  for (let i = 0; i < d.length; i += 4) { const n = (rnd(i, 7) - 0.5) * 5; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
  g.putImageData(im, 0, 0);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  s.scene.background = tex;
  s.scene.add(new THREE.AmbientLight(IV, amb));
  s.key = new THREE.DirectionalLight(IV, keyI); s.key.position.set(-3, 7, 6); s.scene.add(s.key);
  return s;
}

export const mat = {
  dark: (c = "#1b1b1a", r = 0.8) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: 0.15 }),
  paint: (c, r = 0.5) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: 0.05 }),
  steel: () => new THREE.MeshStandardMaterial({ color: "#d8d2c0", roughness: 0.28, metalness: 0.3 }),
  brass: () => new THREE.MeshStandardMaterial({ color: "#c79a45", roughness: 0.35, metalness: 0.3 }),
  glow: (c, k = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k) }),
};
export function box(w, h, d, m, x = 0, y = 0, z = 0, parent) {
  const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); if (parent) parent.add(o); return o;
}
export function cyl(r, h, m, x = 0, y = 0, z = 0, parent, r2 = r) {
  const o = new THREE.Mesh(new THREE.CylinderGeometry(r2, r, h, 24), m); o.position.set(x, y, z); if (parent) parent.add(o); return o;
}

let _gt;
function glowTex() {
  if (_gt) return _gt;
  const c = document.createElement("canvas"); c.width = c.height = 256;
  const g = c.getContext("2d"), r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.12, "rgba(255,255,255,.75)"); r.addColorStop(0.3, "rgba(255,255,255,.26)");
  r.addColorStop(0.6, "rgba(255,255,255,.07)"); r.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = r; g.fillRect(0, 0, 256, 256);
  _gt = new THREE.CanvasTexture(c);
  return _gt;
}
/** A soft additive glow. */
export function halo(color, size = 1, opacity = 1) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity }));
  s.scale.setScalar(size);
  return s;
}

/** Slow drifting motes of dust in the lamplight. Returns update(t). */
export function motes(scene, n = 500, sx = 16, sy = 9, sz = 10, size = 0.035, color = "#8f866c") {
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) pos.set([(rnd(i, 1) - 0.5) * sx, (rnd(i, 2) - 0.5) * sy, (rnd(i, 3) - 0.5) * sz], i * 3);
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const p = new THREE.Points(geo, new THREE.PointsMaterial({ color, size, transparent: true, opacity: 0.8, depthWrite: false }));
  scene.add(p);
  return (t) => { p.position.set(0.25 * Math.sin(t * 0.21) + 0.05 * t, 0.06 * t + 0.15 * Math.sin(t * 0.33), 0.2 * Math.cos(t * 0.17)); p.rotation.y = 0.012 * t; };
}

/** A canvas texture. */
export function ctex(w, h) {
  const canvas = document.createElement("canvas"); canvas.width = w; canvas.height = h;
  const tex = new THREE.CanvasTexture(canvas); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  return { canvas, g: canvas.getContext("2d"), tex };
}

/** A lower-quadrant semaphore: post, ladder, arm on a pivot with its spectacle, and the lamp behind it.
 *  set(theta, k): theta 0 = arm level (danger), CLEAR = arm dropped; k = lamp brightness. */
export const CLEAR = 0.75;
export function semaphore({ h = 6, arm = 2.3, ladder = true, lampSize = 2.2 } = {}) {
  const g = new THREE.Group(), dk = mat.dark("#45433e", 0.7);
  box(0.18, h, 0.18, dk, 0, h / 2, 0, g);
  box(0.6, 0.14, 0.6, dk, 0, 0.07, 0, g);
  const fin = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.42, 4), dk); fin.position.y = h + 0.21; fin.rotation.y = Math.PI / 4; g.add(fin);
  if (ladder) {
    box(0.03, h * 0.84, 0.03, dk, 0.2, h * 0.42, -0.36, g); box(0.03, h * 0.84, 0.03, dk, -0.2, h * 0.42, -0.36, g);
    for (let y = 0.3; y < h * 0.84; y += 0.32) box(0.4, 0.025, 0.025, dk, 0, y, -0.36, g);
  }
  const py = h - 0.75;
  const pv = new THREE.Group(); pv.position.set(0, py, 0.13); g.add(pv);
  box(arm, 0.36, 0.04, mat.paint(RED, 0.6), -arm / 2 + 0.25, 0, 0, pv);
  box(0.16, 0.365, 0.045, mat.paint(PAPER, 0.6), -arm + 0.75, 0, 0.002, pv);
  box(0.52, 0.8, 0.035, dk, 0.44, -0.17, 0, pv);
  const lr = new THREE.Mesh(new THREE.CircleGeometry(0.15, 28), mat.glow("#4a1814")); lr.position.set(0.5, 0, 0.02); pv.add(lr);
  const lc = new THREE.Mesh(new THREE.CircleGeometry(0.15, 28), mat.glow("#4a442f")); lc.position.set(0.5 * Math.cos(CLEAR), -0.5 * Math.sin(CLEAR), 0.02); pv.add(lc);
  cyl(0.05, 0.16, mat.steel(), 0, 0, 0.03, pv).rotation.x = Math.PI / 2;
  box(0.3, 0.34, 0.26, dk, 0.5, py, -0.08, g);                               // lamp case on the post
  const core = new THREE.Mesh(new THREE.CircleGeometry(0.13, 28), mat.glow(RED, 1.6)); core.position.set(0.5, py, 0.16); g.add(core);
  const lamp = halo(RED, lampSize); lamp.position.set(0.5, py, 0.3); g.add(lamp);
  const pl = new THREE.PointLight(RED, 14, 9, 1.6); pl.position.set(0.1, py + 0.1, 1.3); g.add(pl);
  const cr = new THREE.Color(RED), ci = new THREE.Color(IV), cc = new THREE.Color();
  const set = (theta, k = 1) => {
    pv.rotation.z = theta;
    cc.copy(cr).lerp(ci, ease(theta / CLEAR));
    lamp.material.color.copy(cc); lamp.material.opacity = Math.min(1, k); lamp.scale.setScalar(lampSize * (0.85 + 0.15 * k));
    core.material.color.copy(cc).multiplyScalar(1.6 * k); pl.color.copy(cc); pl.intensity = 14 * k;
  };
  set(0);
  return { g, pv, lamp, set, lampPos: new THREE.Vector3(0.5, py, 0.2) };
}

/** A signal lever: bar on a floor pivot, painted lower half, polished handle and catch. set(a): lean in radians (+ toward the signalman). */
export function lever({ h = 2.5, color = RED } = {}) {
  const g = new THREE.Group(), pv = new THREE.Group(); g.add(pv);
  box(0.11, h, 0.14, mat.steel(), 0, h / 2, 0, pv);
  box(0.13, h * 0.6, 0.16, mat.paint(color, 0.45), 0, h * 0.34, 0, pv);
  cyl(0.065, 0.5, mat.steel(), 0, h + 0.22, 0, pv, 0.05);
  box(0.03, 0.42, 0.03, mat.dark("#2a2a28"), 0, h - 0.05, 0.11, pv);
  box(0.03, 0.03, 0.1, mat.dark("#2a2a28"), 0, h - 0.24, 0.06, pv);
  const top = new THREE.Object3D(); top.position.set(0, h + 0.43, 0); pv.add(top);
  return { g, pv, top, set: (a) => { pv.rotation.x = a; } };
}
