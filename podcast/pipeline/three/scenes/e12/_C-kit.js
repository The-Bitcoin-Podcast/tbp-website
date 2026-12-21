// Ep 12, family C: the switch room. Shared parts for C's scenes only: the room's backdrop and light,
// switchgear pieces (knife switch, insulator, pilot lamp, bolts) and text printed onto plates.
import { THREE, W, H, makeStage, rnd } from "../stage.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export const VERD = "#7fd1ae", ORANGE = "#f7931a", PAPER = "#f5f3ee", MUTED = "#9b978d", INK = "#0f0f0f", RED = "#ff5a4a";
export const D = 15.68;   // fov 38: at this distance 1 world unit on the z=0 plane is 100 px

/** Stage with the switch room's own backdrop (dark slate, verdigris and copper glows) and metal-friendly light. */
export function stage({ bloom = [0.22, 0.45, 0.9], base = "#0a0c0b", glows = [[0.2, 0.05, 1100, "127,209,174", 0.1], [0.9, 1.0, 900, "247,147,26", 0.07]], env = 0.4, key = [-6, 9, 12], keyI = 2.0, hemi = 0.55 } = {}) {
  const s = makeStage({ fov: 38, shift: 0, bloom });
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d");
  g.fillStyle = base; g.fillRect(0, 0, W, H);
  for (const [x, y, r, rgb, a] of glows) {
    const gr = g.createRadialGradient(W * x, H * y, 0, W * x, H * y, r);
    gr.addColorStop(0, `rgba(${rgb},${a})`); gr.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
  }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  s.scene.background = tex;
  const pm = new THREE.PMREMGenerator(s.renderer);
  s.scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  s.scene.environmentIntensity = env;
  s.hemi = new THREE.HemisphereLight("#cfe9df", "#1a1410", hemi); s.scene.add(s.hemi);
  s.key = new THREE.DirectionalLight("#ffe6c8", keyI); s.key.position.set(...key); s.scene.add(s.key);
  return s;
}

export const M = {
  copper: (o = {}) => new THREE.MeshStandardMaterial({ color: "#c9773a", metalness: 1, roughness: 0.36, ...o }),
  bronze: (o = {}) => new THREE.MeshStandardMaterial({ color: "#3a2a1e", metalness: 0.85, roughness: 0.55, ...o }),
  slate: (o = {}) => new THREE.MeshStandardMaterial({ color: "#1a1d1c", metalness: 0.1, roughness: 0.82, ...o }),
  steel: (o = {}) => new THREE.MeshStandardMaterial({ color: "#454b49", metalness: 0.85, roughness: 0.48, ...o }),
  porcelain: (o = {}) => new THREE.MeshStandardMaterial({ color: "#e6e1d4", metalness: 0, roughness: 0.28, ...o }),
  bakelite: (o = {}) => new THREE.MeshStandardMaterial({ color: "#101010", metalness: 0.25, roughness: 0.32, ...o }),
  glow: (hex, i = 1) => new THREE.MeshStandardMaterial({ color: "#0c0c0c", emissive: hex, emissiveIntensity: i, roughness: 0.4 }),
  flat: (hex, o = {}) => new THREE.MeshBasicMaterial({ color: hex, ...o }),
};

export const box = (w, h, d, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); return m; };
/** Cylinder along an axis ("x" | "y" | "z"). */
export const cyl = (r, len, mat, axis = "y", x = 0, y = 0, z = 0, seg = 20) => {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, seg), mat);
  if (axis === "x") m.rotation.z = Math.PI / 2; if (axis === "z") m.rotation.x = Math.PI / 2;
  m.position.set(x, y, z); return m;
};

/** A plate whose face is a canvas: draw(key, fn) repaints only when key changes; fn draws in px (100 px = 1 unit). */
export function plate(wu, hu, { px = 150, gain = 1.08, depthWrite = false } = {}) {
  const c = document.createElement("canvas"); c.width = Math.round(wu * px); c.height = Math.round(hu * px);
  const g = c.getContext("2d");
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.generateMipmaps = false; tex.minFilter = THREE.LinearFilter;
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite });
  mat.color.setScalar(gain);
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(wu, hu), mat);
  const p = { c, g, tex, mat, mesh, w: wu * 100, h: hu * 100, key: undefined,
    draw(key, fn) {
      if (key === p.key) return; p.key = key;
      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height);
      g.setTransform(px / 100, 0, 0, px / 100, 0, 0);
      fn(g, p.w, p.h); tex.needsUpdate = true;
    } };
  return p;
}

const norm = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, "");
/** Split text into words, flagging the ones inside any `hot` phrase. */
export function words(text, hot = []) {
  const ws = text.split(/\s+/).filter(Boolean).map((w, i) => ({ w, i, hot: false }));
  for (const h of hot) {
    const hs = h.split(/\s+/).map(norm).filter(Boolean);
    for (let i = 0; i + hs.length <= ws.length; i++)
      if (hs.every((x, k) => norm(ws[i + k].w) === x)) for (let k = 0; k < hs.length; k++) ws[i + k].hot = true;
  }
  return ws;
}
/** Word-wrap: sets x, y (line top), wd, line on each word; returns the lines (each with .w). */
export function wrap(g, ws, font, maxW, lineH, gap = 0.27) {
  g.font = font;
  const size = parseFloat(font.match(/([\d.]+)px/)[1]), sp = size * gap;
  let x = 0; const lines = [[]];
  for (const o of ws) {
    o.wd = g.measureText(o.w).width;
    if (x > 0 && x + o.wd > maxW) { x = 0; lines.push([]); }
    o.x = x; o.line = lines.length - 1; o.y = o.line * lineH; lines[o.line].push(o); x += o.wd + sp;
  }
  for (const ln of lines) { const l = ln[ln.length - 1]; ln.w = l.x + l.wd; }
  return lines;
}
/** Small spaced label (kicker, attribution) in JetBrainsMono, upper case. */
export function small(g, text, x, y, { size = 27, color = VERD, align = "left", weight = 500, ls = 1.6 } = {}) {
  g.font = `${weight} ${size}px JetBrainsMono`; g.fillStyle = color; g.textAlign = align; g.textBaseline = "alphabetic";
  try { g.letterSpacing = `${ls}px`; } catch (e) {}
  g.fillText(text.toUpperCase(), x, y);
  try { g.letterSpacing = "0px"; } catch (e) {}
  g.textAlign = "left";
}
export const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
/** Mix two hex colours (0 = a, 1 = b) into a css colour. */
export const mix = (a, b, k) => { const A = new THREE.Color(a), B = new THREE.Color(b); return "#" + A.lerp(B, k).getHexString(); };

/** Ribbed ceramic insulator standing on y, height h. */
export function insulator(h = 1, r = 0.22, ribs = 4, mat = M.porcelain()) {
  const V = (x, y) => new THREE.Vector2(x, y), pts = [V(0.001, 0), V(r * 0.62, 0)];
  for (let i = 0; i < ribs; i++) {
    const a = h * (i / ribs), b = h * ((i + 1) / ribs), d = b - a;
    pts.push(V(r * 0.62, a + d * 0.12), V(r, a + d * 0.42), V(r * 0.96, a + d * 0.58), V(r * 0.58, a + d * 0.8), V(r * 0.58, b));
  }
  pts.push(V(0.001, h));
  return new THREE.Mesh(new THREE.LatheGeometry(pts, 22), mat);
}

/** Pilot lamp (a jewel in a bezel) facing +z. lamp.set(0..1). */
export function lamp(r = 0.12, hex = VERD) {
  const g = new THREE.Group();
  g.add(cyl(r * 1.35, r * 0.5, M.steel(), "z", 0, 0, r * 0.25));
  const mat = new THREE.MeshStandardMaterial({ color: "#111", emissive: hex, emissiveIntensity: 0, roughness: 0.25 });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat);
  dome.rotation.x = Math.PI / 2; dome.position.z = r * 0.45; g.add(dome);
  g.set = (v) => { mat.emissiveIntensity = 0.06 + 2.4 * v; };
  g.mat = mat; g.set(0);
  return g;
}

/** Knife switch on a slate base, facing +z; blade hinged at the bottom. sw.open(0..1): 0 closed, 1 thrown open. */
export function knifeSwitch({ h = 2.2, poles = 1, pitch = 0.5, handle = true, copper = M.copper(), base = M.slate() } = {}) {
  const g = new THREE.Group(), span = (poles - 1) * pitch;
  g.add(box(span + pitch * 1.5, h * 1.42, 0.12, base, 0, 0, 0.06));
  const pivot = new THREE.Group(); pivot.position.set(0, -h / 2, 0.36); g.add(pivot);
  for (let i = 0; i < poles; i++) {
    const x = -span / 2 + i * pitch;
    for (const s of [-1, 1]) {
      g.add(box(0.05, 0.34, 0.42, copper, x + s * 0.075, -h / 2, 0.33));            // hinge clip
      g.add(box(0.05, 0.42, 0.42, copper, x + s * 0.075, h / 2 - 0.05, 0.33));      // jaw
    }
    g.add(box(0.3, 0.2, 0.1, copper, x, -h / 2 - 0.2, 0.17), box(0.3, 0.2, 0.1, copper, x, h / 2 + 0.22, 0.17));
    g.add(cyl(0.05, 0.06, M.steel(), "z", x, -h / 2 - 0.2, 0.24, 6), cyl(0.05, 0.06, M.steel(), "z", x, h / 2 + 0.22, 0.24, 6));
    pivot.add(box(0.07, h + 0.12, 0.24, copper, x, h / 2, 0));
    pivot.add(cyl(0.04, 0.26, M.steel(), "x", x, 0, 0, 10));
  }
  if (handle) {
    pivot.add(box(span + 0.16, 0.1, 0.12, M.bakelite(), 0, h * 0.86, 0.14));
    pivot.add(cyl(0.075, 0.62, M.bakelite(), "z", 0, h * 0.86, 0.45, 14));
    pivot.add(cyl(0.11, 0.1, M.bakelite(), "z", 0, h * 0.86, 0.78, 14));
  }
  g.pivot = pivot; g.open = (a) => { pivot.rotation.x = a * 1.02; };
  return g;
}

/** A row of bolt heads along x. */
export function bolts(n, x0, x1, y, z, r = 0.05, mat = M.steel()) {
  const g = new THREE.Group();
  for (let i = 0; i < n; i++) g.add(cyl(r, 0.05, mat, "z", x0 + (x1 - x0) * (n === 1 ? 0.5 : i / (n - 1)), y, z, 6));
  return g;
}

/** The switch-room wall: dark slate panels with seams, rivets and baked pools of verdigris and copper light. */
export function wall(w, h, { seams = 3.2, base = "#161a19", tints = [[0.18, 0.2, VERD, 0.13, 0.55], [0.86, 0.85, ORANGE, 0.1, 0.5]], x = 0, y = 0, z = -0.3, rows = 2 } = {}) {
  const c = document.createElement("canvas"); c.width = 2048; c.height = Math.round(2048 * h / w);
  const g = c.getContext("2d"), s = c.width / w;
  g.fillStyle = base; g.fillRect(0, 0, c.width, c.height);
  for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${rnd(i, 3) < 0.5 ? "255,255,255" : "0,0,0"},${0.02 + 0.03 * rnd(i, 4)})`; g.fillRect(rnd(i, 1) * c.width, rnd(i, 2) * c.height, 1 + 2 * rnd(i, 5), 1 + 2 * rnd(i, 6)); }
  for (const [tx, ty, hex, a, r] of tints) {
    const gr = g.createRadialGradient(c.width * tx, c.height * ty, 0, c.width * tx, c.height * ty, c.width * r);
    gr.addColorStop(0, rgba(hex, a)); gr.addColorStop(1, rgba(hex, 0)); g.fillStyle = gr; g.fillRect(0, 0, c.width, c.height);
  }
  const vg = g.createRadialGradient(c.width / 2, c.height / 2, c.height * 0.3, c.width / 2, c.height / 2, c.width * 0.62);
  vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,0.55)"); g.fillStyle = vg; g.fillRect(0, 0, c.width, c.height);
  if (seams) for (let u = (w / 2) % seams; u < w; u += seams) {
    g.fillStyle = "rgba(0,0,0,0.6)"; g.fillRect(u * s - 2, 0, 4, c.height); g.fillStyle = "rgba(255,255,255,0.05)"; g.fillRect(u * s + 2, 0, 2, c.height);
    for (let r = 0; r <= rows * 4; r++) for (const d of [-0.16, 0.16]) { g.fillStyle = "rgba(0,0,0,0.55)"; g.beginPath(); g.arc((u + d) * s, (r + 0.5) * c.height / (rows * 4 + 1), 5, 0, 7); g.fill();
      g.fillStyle = "rgba(255,255,255,0.09)"; g.beginPath(); g.arc((u + d) * s - 1, (r + 0.5) * c.height / (rows * 4 + 1) - 1, 3, 0, 7); g.fill(); }
  }
  for (let r = 1; r < rows; r++) { g.fillStyle = "rgba(0,0,0,0.5)"; g.fillRect(0, c.height * r / rows - 2, c.width, 4); }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.86, metalness: 0.1 }));
  m.position.set(x, y, z); return m;
}

/** Shrink a font string until `text` fits maxW. */
export function fit(g, text, font, maxW) {
  g.font = font; const wd = g.measureText(text).width; if (wd <= maxW) return font;
  return font.replace(/[\d.]+px/, `${Math.floor(parseFloat(font.match(/([\d.]+)px/)[1]) * maxW / wd)}px`);
}
/** Draw runs of [text, font, colour] left to right from x on baseline y; returns the end x. */
export function runs(g, list, x, y) {
  g.textAlign = "left"; g.textBaseline = "alphabetic";
  for (const [tx, font, col] of list) { g.font = font; g.fillStyle = col; g.fillText(tx, x, y); x += g.measureText(tx).width; }
  return x;
}
export const runsW = (g, list) => list.reduce((a, [tx, font]) => { g.font = font; return a + g.measureText(tx).width; }, 0);
