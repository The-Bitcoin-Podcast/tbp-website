// Ep 10, family E (the bindery and the shop front): shared bits for designer E's scenes only.
import { THREE, W, H, clamp, ease, easeOut, easeIn, rnd, makeStage, ready as stageReady } from "../stage.js";
export { THREE, W, H, clamp, ease, easeOut, easeIn, rnd };
/** stage.js's ready(), but the warm-up call it makes itself is not drawn: on a busy machine the first draw
    (shader compile) can outlast the renderer's 60 s wait for window.ready. Every frame the renderer asks for is drawn. */
let _S = null;
export function ready(renderAt) {
  performance.mark("E:built");
  let warm = true;
  return stageReady((t) => {
    if (!warm) return renderAt(t);
    performance.mark("E:warm"); warm = false;                       // the warm-up call draws nothing; frame 0 is drawn when the renderer asks for it
  });
}

export const P = { ink: "#0f0f0f", paper: "#f5f3ee", orange: "#f7931a", teal: "#2dd4bf", muted: "#9b978d",
  line: "#2a2a28", red: "#ff5a4a", cream: "#ece5d3", kraft: "#c39a63", dark: "#151513" };
export const lerp = (a, b, p) => a + (b - a) * p;

export async function fonts() {
  await Promise.all(["64px TBPTwelve", "64px TBPTwelveCut", "800 64px InterTight", "600 64px InterTight",
    "600 32px Inter", "500 26px JetBrainsMono"].map((f) => document.fonts.load(f, "Aa0→·“”")));
  performance.mark("E:fonts");
}

// willReadFrequently keeps these canvases on the CPU: thousands of small fills through a GPU-backed 2D canvas
// crawl when the GPU process is shared with many other renders.
export function cv(w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d", { willReadFrequently: true })]; }
export function tx(c) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }

/** Stage with this family's backdrop; `up` lifts the look-at point above the caption zone. */
export function stage({ fov = 30, up = 140, bloom = [0.16, 0.5, 0.93] } = {}) {
  performance.mark("E:stage0");
  const s = makeStage({ fov, shift: 0, bloom });
  performance.mark("E:stage1");
  s.camera.setViewOffset(W, H, 0, up, W, H);
  const [c, g] = cv(W, H);
  g.fillStyle = "#0c0c0b"; g.fillRect(0, 0, W, H);
  let r = g.createRadialGradient(W * 0.1, H * 1.05, 0, W * 0.1, H * 1.05, 1000);
  r.addColorStop(0, "rgba(45,212,191,0.10)"); r.addColorStop(1, "rgba(45,212,191,0)");
  g.fillStyle = r; g.fillRect(0, 0, W, H);
  r = g.createRadialGradient(W * 0.9, 0, 0, W * 0.9, 0, 900);
  r.addColorStop(0, "rgba(247,147,26,0.07)"); r.addColorStop(1, "rgba(247,147,26,0)");
  g.fillStyle = r; g.fillRect(0, 0, W, H);
  s.scene.background = tx(c);
  s.renderer.shadowMap.enabled = true;
  s.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  _S = s;
  // Draw straight to the canvas (tone-mapped, multisampled) instead of through the bloom chain: these scenes carry
  // almost no bloom, and one pass per frame instead of fourteen matters when the GPU is shared with many renders.
  s.composer = { render: () => s.renderer.render(s.scene, s.camera) };
  return s;
}

export function lights(scene, { key = [-5, 9, 12], keyI = 2.6, amb = 1.0, span = 14, warm = "#ffe6c2", target = [0, 0, 0] } = {}) {
  const hemi = new THREE.HemisphereLight("#d5ebe6", "#1c1611", amb); scene.add(hemi);
  const d = new THREE.DirectionalLight(warm, keyI); d.position.set(...key); d.target.position.set(...target);
  d.castShadow = true; d.shadow.mapSize.set(2048, 2048);
  const sc = d.shadow.camera; sc.left = -span; sc.right = span; sc.top = span; sc.bottom = -span; sc.near = 0.5; sc.far = 70;
  d.shadow.bias = -0.0006; d.shadow.normalBias = 0.03;
  scene.add(d); scene.add(d.target);
  return { hemi, key: d };
}

/** A canvas filled with a base colour, speckled, optionally with long grain streaks (wood, kraft, cloth). */
export function surface(w, h, base, { seed = 1, n = 6000, streaks = 0, a = 0.07, vertical = false } = {}) {
  const [c, g] = cv(w, h);
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < n; i++) {
    g.fillStyle = `rgba(${rnd(i, seed) > 0.5 ? "0,0,0" : "255,255,255"},${a * rnd(i, seed + 1)})`;
    g.fillRect(rnd(i, seed + 2) * w, rnd(i, seed + 3) * h, 1 + rnd(i, seed + 4) * 3, 1 + rnd(i, seed + 5) * 3);
  }
  for (let i = 0; i < streaks; i++) {
    g.fillStyle = `rgba(${rnd(i, seed + 6) > 0.6 ? "255,255,255" : "0,0,0"},${0.02 + 0.07 * rnd(i, seed + 7)})`;
    const len = (0.15 + 0.6 * rnd(i, seed + 8)) * (vertical ? h : w), th = 1 + rnd(i, seed + 9) * 3;
    if (vertical) g.fillRect(rnd(i, seed + 10) * w, rnd(i, seed + 11) * h - len / 2, th, len);
    else g.fillRect(rnd(i, seed + 10) * w - len / 2, rnd(i, seed + 11) * h, len, th);
  }
  return [c, g];
}

const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%]+$/g, "");
/** Wrap text to maxW at `font`; returns lines of words with x offsets and hot flags. */
export function wrap(g, text, font, maxW, hot = []) {
  g.font = font;
  const H = new Set(hot.map(norm)), sp = g.measureText(" ").width, lines = [];
  let cur = [], x = 0;
  for (const t of text.split(/\s+/).filter(Boolean)) {
    const w = g.measureText(t).width;
    if (cur.length && x + w > maxW) { lines.push(cur); cur = []; x = 0; }
    cur.push({ t, x, w, hot: H.has(norm(t)) }); x += w + sp;
  }
  if (cur.length) lines.push(cur);
  return lines.map((l) => ({ words: l, w: l[l.length - 1].x + l[l.length - 1].w }));
}
/** Largest size (from px down) at which text wraps into maxLines. */
export function fit(g, text, fam, maxW, maxLines, px, hot = [], weight = "") {
  for (; px > 20; px -= 2) {
    const font = `${weight} ${px}px ${fam}`.trim(), lines = wrap(g, text, font, maxW, hot);
    if (lines.length <= maxLines && lines.every((l) => l.w <= maxW)) return { lines, px, font, w: Math.max(...lines.map((l) => l.w)) };
  }
  throw new Error("text does not fit: " + text);
}
/** Draw a fitted block; y is the first baseline. hotBlock paints a bar behind hot words (for light paper). */
export function drawText(g, lay, x, y, lh, { color = P.paper, hotColor = P.orange, hotBlock = null, only = -1, align = "left", boxW = 0 } = {}) {
  g.font = lay.font; g.textBaseline = "alphabetic"; g.textAlign = "left";
  lay.lines.forEach((l, i) => {
    if (only >= 0 && i !== only) return;
    const ox = align === "center" ? x + (boxW - l.w) / 2 : x, by = y + i * lh;
    for (const wd of l.words) {
      if (wd.hot && hotBlock) {
        g.fillStyle = hotBlock; g.fillRect(ox + wd.x - lay.px * 0.09, by - lay.px * 0.86, wd.w + lay.px * 0.18, lay.px * 1.06);
        g.fillStyle = hotColor;
      } else g.fillStyle = wd.hot ? hotColor : color;
      g.fillText(wd.t, ox + wd.x, by);
    }
  });
}

// Every lit material carries a map and an emissive map (a white pixel when it has none of its own), so a scene
// compiles one standard shader program instead of one per combination.
let _white = null;
const white = () => { if (!_white) { const [c, g] = cv(2, 2); g.fillStyle = "#fff"; g.fillRect(0, 0, 2, 2); _white = tx(c); } return _white; };
export function std(color, o = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.86, metalness: 0, map: white(), emissive: "#000000", emissiveMap: white(), ...o });
}
/** Material for a surface that carries words: lit, with a little self-light so it always reads. */
export function face(tex, o = {}) {
  return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85, emissive: "#ffffff", emissiveMap: tex, emissiveIntensity: 0.22, ...o });
}
export function box(parent, w, h, d, m, x = 0, y = 0, z = 0) {
  const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  b.position.set(x, y, z); b.castShadow = true; b.receiveShadow = true; parent.add(b); return b;
}
/** Box whose one face (idx: 4 = front +z, 2 = top +y) carries its own material. */
export function faced(parent, w, h, d, side, front, x = 0, y = 0, z = 0, idx = 4) {
  const mats = [side, side, side, side, side, side]; mats[idx] = front;
  return box(parent, w, h, d, mats, x, y, z);
}
const _up = new THREE.Vector3(0, 1, 0), _d = new THREE.Vector3();
/** A thin rod (twine, chain, needle) between two points; call .span(a, b) to move it. */
export function rod(parent, a, b, r, m, seg = 8) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, seg), m);
  mesh.castShadow = true;
  mesh.span = (p, q) => {
    _d.subVectors(q, p); const len = _d.length() || 1e-4;
    mesh.position.copy(p).addScaledVector(_d, 0.5); mesh.scale.set(1, len, 1);
    mesh.quaternion.setFromUnitVectors(_up, _d.normalize());
  };
  mesh.span(a, b); parent.add(mesh); return mesh;
}
export const V = (x, y, z) => new THREE.Vector3(x, y, z);

export function wall(scene, z = -1, base = "#141412", { w = 60, h = 34, seed = 5, streaks = 240, y = 0 } = {}) {
  const [c] = surface(1024, 1024, base, { seed, n: 5000, streaks, a: 0.05 });
  const t = tx(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 2);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), std("#ffffff", { map: t, roughness: 0.95 }));
  m.position.set(0, y, z); m.receiveShadow = true; scene.add(m); return m;
}

/** Slow paper dust in the air in front of the subject; returns update(t). */
export function motes(scene, n = 140, sx = 24, sy = 13, z0 = 1, z1 = 8, color = "#b9b2a2") {
  const pos = new Float32Array(n * 3), geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color, size: 0.055, transparent: true, opacity: 0.55, depthWrite: false }));
  scene.add(pts);
  return (t) => {
    for (let i = 0; i < n; i++) {
      const y = (rnd(i, 21) * sy + t * (0.06 + 0.12 * rnd(i, 22))) % sy - sy / 2;
      pos[i * 3] = (rnd(i, 23) - 0.5) * sx + 0.35 * Math.sin(t * 0.4 + i);
      pos[i * 3 + 1] = y; pos[i * 3 + 2] = z0 + rnd(i, 24) * (z1 - z0);
    }
    geo.attributes.position.needsUpdate = true;
  };
}
