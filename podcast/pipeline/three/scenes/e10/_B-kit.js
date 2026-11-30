// Ep 10, designer B: "the press". Shared helpers for the press scenes only:
// the shop's backdrop and light, iron/steel/rubber materials, and paper stock with letterpress type on canvas.
import { THREE, clamp, ease, easeOut, easeIn, rnd, makeStage, ready } from "../stage.js";

export { THREE, clamp, ease, easeOut, easeIn, rnd, ready };
export const K = { ink: "#0f0f0f", paper: "#f5f3ee", orange: "#f7931a", teal: "#2dd4bf", muted: "#9b978d",
  line: "#2a2a28", red: "#ff5a4a", stock: "#e9e4d8", type: "#161514" };
export const seg = (t, a, b) => clamp((t - a) / (b - a));
export const mix = (a, b, p) => a + (b - a) * p;
export const back = (p) => { p = clamp(p); const c = 1.70158; return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2); };

export async function fonts() {
  const need = ["64px TBPTwelve", "64px TBPTwelveCut", "700 64px InterTight", "600 64px JetBrainsMono"];
  await Promise.all(need.map((f) => document.fonts.load(f)));
  const g = document.createElement("canvas").getContext("2d"), w = (f) => { g.font = f; return g.measureText("Mi@#W gj").width; };
  for (const fam of ["JetBrainsMono", "InterTight", "TBPTwelve"])
    if (w(`600 100px ${fam}`) === w("600 100px b-press-no-such-font")) console.error(`font ${fam} did not load`);
}

export function canvas(w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; }
export function tex(c, srgb = true) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 16;
  return t;
}

/** The shop: dark room, a cool haze to the left, a warm work light, soft shadows. */
export function shop({ fov = 38, bloom = [0.16, 0.5, 0.92], env = 0.55, shadows = true, exposure = 1, keyPos = [4, 10, 8], keyI = 2.4 } = {}) {
  const st = makeStage({ fov, shift: 0, bloom });
  const { renderer, scene } = st;
  renderer.toneMappingExposure = exposure;
  const c = canvas(960, 540), g = c.getContext("2d");
  g.fillStyle = "#0b0c0c"; g.fillRect(0, 0, 960, 540);
  let r = g.createRadialGradient(120, 90, 0, 120, 90, 640);
  r.addColorStop(0, "rgba(45,212,191,0.11)"); r.addColorStop(1, "rgba(45,212,191,0)");
  g.fillStyle = r; g.fillRect(0, 0, 960, 540);
  r = g.createRadialGradient(640, 640, 0, 640, 640, 560);
  r.addColorStop(0, "rgba(247,147,26,0.08)"); r.addColorStop(1, "rgba(247,147,26,0)");
  g.fillStyle = r; g.fillRect(0, 0, 960, 540);
  scene.background = tex(c);
  if (shadows) { renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; }
  const hemi = new THREE.HemisphereLight(0xdfe6e4, 0x4a4038, 2.1); scene.add(hemi);
  const key = new THREE.DirectionalLight(0xfff0dc, keyI * 1.3); key.position.set(...keyPos);
  if (shadows) {
    key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0005; key.shadow.normalBias = 0.02;
    const sc = key.shadow.camera; sc.left = -14; sc.right = 14; sc.top = 14; sc.bottom = -14; sc.near = 0.5; sc.far = 60;
    key.shadow.radius = 5;
  }
  scene.add(key); scene.add(key.target);
  const rim = new THREE.DirectionalLight(0x2dd4bf, 0.55); rim.position.set(-9, 4, -6); scene.add(rim);
  const fill = new THREE.DirectionalLight(0xc4d2d0, 1.1); fill.position.set(-7, 6, 9); scene.add(fill);
  return { ...st, key, rim, hemi };
}

export const mat = {
  iron: (c = "#343737", o = {}) => new THREE.MeshStandardMaterial({ color: new THREE.Color(c).multiplyScalar(2.3), metalness: 0.3, roughness: 0.5, ...o }),
  steel: (c = "#9aa09f", o = {}) => new THREE.MeshStandardMaterial({ color: new THREE.Color(c).multiplyScalar(0.7), metalness: 0.45, roughness: 0.26, ...o }),
  rubber: (c = "#101010", o = {}) => new THREE.MeshStandardMaterial({ color: c, metalness: 0.1, roughness: 0.28, ...o }),
  felt: (c = "#1a1917", o = {}) => new THREE.MeshStandardMaterial({ color: new THREE.Color(c).multiplyScalar(1.5), metalness: 0, roughness: 0.96, ...o }),
  wood: (c = "#5a3a22", o = {}) => new THREE.MeshStandardMaterial({ color: c, metalness: 0, roughness: 0.6, ...o }),
  glow: (c = K.teal, i = 0.9, o = {}) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: i, metalness: 0.2, roughness: 0.5, ...o }),
  paper: (map, o = {}) => new THREE.MeshStandardMaterial({ map, color: "#e4e4e4", metalness: 0, roughness: 0.93, side: THREE.DoubleSide, envMapIntensity: 0.25, ...o }),
};
const sh = (m, cast = true, recv = true) => { m.castShadow = cast; m.receiveShadow = recv; return m; };
export function box(parent, w, h, d, m, x = 0, y = 0, z = 0) {
  const o = sh(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m)); o.position.set(x, y, z); parent.add(o); return o;
}
/** Cylinder along `axis` ("x" | "y" | "z"). */
export function cyl(parent, r, len, m, axis = "y", x = 0, y = 0, z = 0, segs = 40) {
  const geo = new THREE.CylinderGeometry(r, r, len, segs, 1);
  if (axis === "x") geo.rotateZ(Math.PI / 2); else if (axis === "z") geo.rotateX(Math.PI / 2);
  const o = sh(new THREE.Mesh(geo, m)); o.position.set(x, y, z); parent.add(o); return o;
}
/** Flat sheet in the XZ plane (face up, top of the texture toward -z). */
export function flat(parent, w, d, m, x = 0, y = 0, z = 0, sx = 1, sz = 1) {
  const geo = new THREE.PlaneGeometry(w, d, sx, sz); geo.rotateX(-Math.PI / 2);
  const o = sh(new THREE.Mesh(geo, m), false, true); o.position.set(x, y, z); parent.add(o); return o;
}

// ---------- paper stock and type on canvas ----------
// Grain and salt are drawn once into small tiles and laid as patterns: thousands of separate canvas strokes per sheet
// made a scene slow to come up on a busy machine.
const tiles = {};
function tile(key, size, draw) {
  if (!tiles[key]) { const c = canvas(size, size); draw(c.getContext("2d"), size); tiles[key] = c; }
  return tiles[key];
}
function lay(g, t, w, h, ox, oy, alpha = 1) {
  g.save(); g.globalAlpha = alpha; g.fillStyle = g.createPattern(t, "repeat");
  g.translate(-ox, -oy); g.fillRect(ox, oy, w, h); g.restore();
}
export function paperBase(g, w, h, tone = K.stock, seed = 1, grain = 1) {
  g.fillStyle = tone; g.fillRect(0, 0, w, h);
  const t = tile("grain", 384, (q, n) => {
    for (let i = 0; i < 300; i++) {
      const x = rnd(i, 1) * n, y = rnd(i, 2) * n, l = 3 + rnd(i, 3) * 16, a = rnd(i, 4) * Math.PI;
      q.strokeStyle = rnd(i, 5) > 0.5 ? "rgba(255,255,255,0.10)" : "rgba(70,60,40,0.07)";
      q.lineWidth = 1; q.beginPath(); q.moveTo(x, y); q.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); q.stroke();
    }
  });
  lay(g, t, w, h, (seed * 97) % 384, (seed * 53) % 384, Math.min(1, grain));
  const v = g.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.3, w / 2, h / 2, Math.hypot(w, h) * 0.56);
  v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(40,30,15,0.16)");
  g.fillStyle = v; g.fillRect(0, 0, w, h);
}
const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$+#]+|[^a-z0-9%?+]+$/g, "");
const fontOf = (size, o) => `${o.weight || 400} ${size}px ${o.font || "TBPTwelve"}`;
export function measure(g, text, size, o = {}) {
  g.font = fontOf(size, o); g.letterSpacing = `${o.track || 0}px`;
  return g.measureText(text).width;
}
/** Largest size ≤ `size` at which `text` fits in maxW. */
export function fit(g, text, maxW, size, o = {}) {
  const w = measure(g, text, size, o);
  return w > maxW ? Math.floor(size * maxW / w) : size;
}
/**
 * Set a line of type. o: font, weight, color, hot (array of words), hotColor, align, track, bite (letterpress bite:
 * a pale lower lip as if pressed into the sheet), each(word, x, w) callback. Returns { x, w, rects }.
 */
export function type(g, text, x, y, size, o = {}) {
  g.save();
  g.font = fontOf(size, o); g.letterSpacing = `${o.track || 0}px`; g.textBaseline = "alphabetic"; g.textAlign = "left";
  const total = g.measureText(text).width;
  let x0 = x; if (o.align === "center") x0 = x - total / 2; else if (o.align === "right") x0 = x - total;
  const hot = new Set((o.hot || []).map(norm));
  const rects = [];
  if (o.bite) { g.shadowColor = o.biteColor || "rgba(255,255,255,0.7)"; g.shadowOffsetY = Math.max(1.5, size * 0.012); g.shadowBlur = 0; }
  let cx = x0;
  const words = text.split(" ");
  words.forEach((w, i) => {
    const ww = g.measureText(w).width, adv = g.measureText(w + (i < words.length - 1 ? " " : "")).width;
    const isHot = hot.has(norm(w));
    g.fillStyle = isHot ? (o.hotColor || K.orange) : (o.color || K.type);
    if (!o.skip || !o.skip(w, isHot)) g.fillText(w, cx, y);
    rects.push({ word: w, x: cx, w: ww, hot: isHot });
    cx += adv;
  });
  g.restore();
  return { x: x0, w: total, rects };
}
/** Salt: tiny flecks of bare stock in the ink, so the type looks printed rather than rendered. */
export function salt(g, w, h, n = 2500, color = "rgba(233,228,216,0.5)", seed = 7) {
  const per = Math.max(20, Math.min(260, Math.round(n * 320 * 320 / (w * h))));
  const t = tile(`salt${color}${per}`, 320, (q, m) => {
    q.fillStyle = color;
    for (let i = 0; i < per; i++) q.fillRect(rnd(i, 7) * m, rnd(i, 8) * m, 1 + rnd(i, 9) * 2.2, 1 + rnd(i, 10) * 2.2);
  });
  lay(g, t, w, h, (seed * 61) % 320, (seed * 29) % 320);
}
/** Registration mark: circle and cross. */
export function regMark(g, x, y, r, color = K.teal, lw = 3) {
  g.save(); g.strokeStyle = color; g.lineWidth = lw;
  g.beginPath(); g.arc(x, y, r * 0.6, 0, Math.PI * 2); g.stroke();
  g.beginPath(); g.moveTo(x - r, y); g.lineTo(x + r, y); g.moveTo(x, y - r); g.lineTo(x, y + r); g.stroke();
  g.restore();
}
/** Roller surface: a film of ink with streaks, so rotation reads. */
export function rollerTex(inkColor = K.orange, seed = 3) {
  const c = canvas(512, 512), g = c.getContext("2d");
  g.fillStyle = inkColor; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 70; i++) {
    const v = rnd(i, seed) * 512, h = 1 + rnd(i, seed + 4) * 3.5;
    g.globalAlpha = 0.07 + rnd(i, seed + 5) * 0.25; g.fillStyle = rnd(i, seed + 6) > 0.14 ? "#0c0c0c" : "#cfcfcf";
    if (rnd(i, seed + 7) > 0.5) g.fillRect(0, v, 512, h);                       // a streak right round
    else { const x = rnd(i, seed + 2) * 512, w = 80 + rnd(i, seed + 3) * 420; g.fillRect(x, v, w, h); g.fillRect(x - 512, v, w, h); }
  }
  for (let i = 0; i < 5; i++) {
    const v = rnd(i, seed + 10) * 512, x = rnd(i, seed + 11) * 512;
    g.globalAlpha = 0.4; g.fillStyle = "#131313"; g.beginPath(); g.ellipse(x, v, 30 + rnd(i, seed + 12) * 60, 3 + rnd(i, seed + 13) * 5, 0, 0, 7); g.fill();
  }
  g.globalAlpha = 1;
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
