// Designer D's kit for Ep 14 (the heirlooms): a lamp-lit study at night, the materials heirlooms are made of
// (brass, silver, steel, walnut, leather, velvet, card), canvas-drawn engraving, and wipe masks.
import { THREE, C, clamp, ease, easeOut, easeIn, rnd, params, makeStage, show, pin, ready } from "../stage.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
export { THREE, C, clamp, ease, easeOut, easeIn, rnd, params, show, pin, ready };

export const ORANGE = "#f7931a", COBALT = "#6f8cff", PAPER = "#f5f3ee", MUTED = "#9b978d", INK = "#0f0f0f";
export const lerp = (a, b, p) => a + (b - a) * p;
export const $ = (id) => document.getElementById(id);

/** The study: dark walnut-black room, a warm lamp glow at (gx, gy) of the frame, a faint cobalt cast at (bx, by). */
export function study({ fov = 32, glow = [0.72, 0.18], cobalt = [0.08, 0.9], bloom = [0.32, 0.55, 0.72], env = 0.55 } = {}) {
  const st = makeStage({ fov, shift: 0, bloom });
  const { renderer, scene } = st;
  const W = 1920, H = 1080, c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d");
  g.fillStyle = "#0b0908"; g.fillRect(0, 0, W, H);
  let r = g.createRadialGradient(W * glow[0], H * glow[1], 0, W * glow[0], H * glow[1], 1250);
  r.addColorStop(0, "rgba(255,196,128,0.16)"); r.addColorStop(0.45, "rgba(170,100,40,0.06)"); r.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = r; g.fillRect(0, 0, W, H);
  r = g.createRadialGradient(W * cobalt[0], H * cobalt[1], 0, W * cobalt[0], H * cobalt[1], 900);
  r.addColorStop(0, "rgba(111,140,255,0.08)"); r.addColorStop(1, "rgba(111,140,255,0)");
  g.fillStyle = r; g.fillRect(0, 0, W, H);
  const v = g.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 1.05);
  v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,0.6)");
  g.fillStyle = v; g.fillRect(0, 0, W, H);
  const bg = new THREE.CanvasTexture(c); bg.colorSpace = THREE.SRGBColorSpace; scene.background = bg;
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = env;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMappingExposure = 1.05;
  return st;
}

/** A warm lamp (shadow-casting spot) plus a cool cobalt rim and a little fill. */
export function lamps(scene, { key = [6, 9, 7], at = [0, 0, 0], power = 900, angle = 0.55, rim = [-8, 4, -6], rimI = 60 } = {}) {
  const spot = new THREE.SpotLight("#ffd6a0", power, 0, angle, 0.65, 2);
  spot.position.set(...key); spot.target.position.set(...at);
  spot.castShadow = true; spot.shadow.mapSize.set(2048, 2048); spot.shadow.bias = -0.0004; spot.shadow.radius = 4;
  scene.add(spot, spot.target);
  const rimL = new THREE.PointLight(COBALT, rimI, 0, 2); rimL.position.set(...rim); scene.add(rimL);
  const amb = new THREE.HemisphereLight("#3a2c20", "#050403", 0.6); scene.add(amb);
  return { spot, rimL, amb };
}

export function canvasTex(w, h, draw, { srgb = true, aniso = 8 } = {}) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = aniso;
  return t;
}

function grain(g, w, h, base, streak, n, seed, vertical = false) {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < n; i++) {
    const y = rnd(i, seed) * (vertical ? w : h), a = 0.04 + 0.12 * rnd(i, seed + 1), lw = 0.5 + 3 * rnd(i, seed + 2);
    g.strokeStyle = streak.replace("A", a.toFixed(3)); g.lineWidth = lw; g.beginPath();
    const L = vertical ? h : w;
    for (let x = 0; x <= L; x += 16) {
      const yy = y + 6 * Math.sin(x * 0.004 + i) + 3 * Math.sin(x * 0.019 + i * 2);
      vertical ? (x ? g.lineTo(yy, x) : g.moveTo(yy, x)) : (x ? g.lineTo(x, yy) : g.moveTo(x, yy));
    }
    g.stroke();
  }
}
export function woodTex(seed = 1, base = "#2a1a10", vertical = false, w = 1024, h = 1024) {
  const t = canvasTex(w, h, (g) => grain(g, w, h, base, "rgba(8,4,2,A)", 260, seed, vertical));
  t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
export function noiseTex(seed = 1, base = "#3b2416", dot = "rgba(0,0,0,A)", n = 9000, size = 512) {
  const t = canvasTex(size, size, (g) => {
    g.fillStyle = base; g.fillRect(0, 0, size, size);
    for (let i = 0; i < n; i++) { g.fillStyle = dot.replace("A", (0.05 + 0.2 * rnd(i, seed)).toFixed(3)); g.fillRect(rnd(i, seed + 1) * size, rnd(i, seed + 2) * size, 1 + 2 * rnd(i, seed + 3), 1 + 2 * rnd(i, seed + 4)); }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}

export const M = {
  brass: (r = 0.3) => new THREE.MeshStandardMaterial({ color: "#d1a660", metalness: 1, roughness: r }),
  darkBrass: () => new THREE.MeshStandardMaterial({ color: "#8a6a38", metalness: 1, roughness: 0.42 }),
  silver: (r = 0.22) => new THREE.MeshStandardMaterial({ color: "#dcdad4", metalness: 1, roughness: r }),
  steel: (r = 0.18) => new THREE.MeshStandardMaterial({ color: "#b9bcc2", metalness: 1, roughness: r }),
  wood: (seed = 1, base = "#2a1a10", rep = [1, 1], vertical = false) => {
    const t = woodTex(seed, base, vertical); t.repeat.set(...rep);
    return new THREE.MeshStandardMaterial({ map: t, roughness: 0.62, metalness: 0 });
  },
  leather: (base = "#4a2617", seed = 3) => new THREE.MeshStandardMaterial({ map: noiseTex(seed, base), roughness: 0.7, metalness: 0 }),
  velvet: (base = "#2a0e10") => new THREE.MeshStandardMaterial({ map: noiseTex(9, base, "rgba(0,0,0,A)", 14000), roughness: 0.95, metalness: 0 }),
  card: (base = "#e9dfcb") => new THREE.MeshStandardMaterial({ map: noiseTex(5, base, "rgba(90,70,40,A)", 5000), roughness: 0.85, metalness: 0 }),
  flat: (color, opacity = 1) => new THREE.MeshBasicMaterial({ color, transparent: opacity < 1, opacity, depthWrite: opacity >= 1 }),
};

/** A soft left-to-right (or bottom-to-top) ramp, used as an alphaMap: move .offset to wipe something on. */
export function wipeMap(vertical = false, soft = 0.08) {
  const n = 512;
  const t = canvasTex(vertical ? 4 : n, vertical ? n : 4, (g, w, h) => {
    const gr = vertical ? g.createLinearGradient(0, h, 0, 0) : g.createLinearGradient(0, 0, w, 0);
    gr.addColorStop(0, "#fff"); gr.addColorStop(0.5 - soft / 2, "#fff"); gr.addColorStop(0.5 + soft / 2, "#000"); gr.addColorStop(1, "#000");
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  }, { srgb: false });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  t.repeat.set(0.5, 0.5);
  return t;
}
/** p 0..1 → how much of the object (from its left / bottom) the wipe has uncovered. */
export function setWipe(t, p, vertical = false) {
  const o = (1 - lerp(-0.1, 1.1, clamp(p))) / 2;
  if (vertical) t.offset.set(0, o); else t.offset.set(o, 0);
}

/** Text fitted to a width on a canvas. */
export function fitFont(g, text, maxW, size, face, weight = "") {
  let s = size;
  for (; s > 8; s -= 2) { g.font = `${weight} ${s}px ${face}`; if (g.measureText(text).width <= maxW) break; }
  return s;
}

/** Dust in the lamp light, a pure function of t. */
export function motes(scene, n = 220, box = [14, 8, 8], centre = [0, 1, 0], color = "#d9b98a", size = 0.03) {
  const pos = new Float32Array(n * 3), geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color, size, transparent: true, opacity: 0.55, depthWrite: false }));
  scene.add(pts);
  pts.userData.at = (t) => {
    for (let i = 0; i < n; i++) {
      const x = (rnd(i, 1) - 0.5) * box[0] + 0.35 * Math.sin(t * 0.25 + i), y = ((rnd(i, 2) + t * 0.012 * (0.5 + rnd(i, 4))) % 1 - 0.5) * box[1];
      const z = (rnd(i, 3) - 0.5) * box[2] + 0.3 * Math.cos(t * 0.2 + i * 1.7);
      pos.set([centre[0] + x, centre[1] + y, centre[2] + z], i * 3);
    }
    geo.attributes.position.needsUpdate = true;
  };
  return pts;
}

/** Split text into spans, lighting `hot` words orange. */
export function hotSpans(el, text, hot = [], cls = "") {
  const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%$]+$/g, "");
  const H = new Set(hot.map(norm)), raw = new Set(hot);
  el.innerHTML = text.split(/\s+/).filter(Boolean)
    .map((w) => `<span class="${cls} ${raw.has(w) || H.has(norm(w)) ? "hot" : ""}">${w}</span>`).join(" ");
  return [...el.children];
}
