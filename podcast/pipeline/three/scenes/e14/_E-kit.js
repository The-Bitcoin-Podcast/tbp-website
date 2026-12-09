// Ep 14, designer E: the house. Shared night backdrop, timber/brick textures, house-frame builders and text helpers.
import { THREE, makeStage, rnd, clamp } from "../stage.js";

export const P = { ink: "#0f0f0f", paper: "#f5f3ee", orange: "#f7931a", cobalt: "#6f8cff", muted: "#9b978d", line: "#2a2a28", red: "#ff5a4a" };
export const COB = new THREE.Color(P.cobalt), ORA = new THREE.Color(P.orange), PAP = new THREE.Color(P.paper);
export const fract = (x) => x - Math.floor(x);
/** A lamp coming on with two stutters: 0..1. */
export const flick = (t, t0) => { const x = t - t0; return x < 0 ? 0 : x < 0.05 ? 1 : x < 0.1 ? 0.2 : x < 0.14 ? 0.9 : x < 0.2 ? 0.35 : 1; };

export function canvasTex(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d"); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

/** Stage with the house's night backdrop: a vertical wash plus soft glows [xFrac, yFrac, radiusFrac, "r,g,b", alpha]. */
export function night({ fov = 34, shift = 0, bloom = [0.55, 0.5, 0.82], top = "#0b0e1a", bottom = "#100e0c", glows = [], stars = 0 } = {}) {
  const s = makeStage({ fov, shift, bloom });
  s.scene.background = canvasTex(960, 540, (g, w, h) => {
    const lg = g.createLinearGradient(0, 0, 0, h); lg.addColorStop(0, top); lg.addColorStop(1, bottom);
    g.fillStyle = lg; g.fillRect(0, 0, w, h);
    for (const [x, y, r, col, a] of glows) {
      const gr = g.createRadialGradient(x * w, y * h, 0, x * w, y * h, r * w);
      gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(1, `rgba(${col},0)`);
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
    }
    for (let i = 0; i < stars; i++) { g.fillStyle = `rgba(200,210,255,${0.15 + rnd(i, 41) * 0.35})`; g.fillRect(rnd(i, 42) * w, rnd(i, 43) * h * 0.55, 1, 1); }
  });
  return s;
}

/** Dim sky fill and a cool moon key, so solid walls read. */
export function moon(scene, { hemi = 0.55, key = 0.8, at = [-8, 12, 10] } = {}) {
  scene.add(new THREE.HemisphereLight("#55618a", "#16120e", hemi));
  const d = new THREE.DirectionalLight("#9fb0ff", key); d.position.set(...at); scene.add(d);
  return d;
}

const rgb = (c, k = 1) => `rgb(${Math.round(c[0] * k)},${Math.round(c[1] * k)},${Math.round(c[2] * k)})`;
/** Brick courses with mortar. */
export function brickTex({ base = [74, 48, 40], seed = 1, w = 1024, h = 1024, rows = 24, cols = 8 } = {}) {
  const t = canvasTex(w, h, (g) => {
    g.fillStyle = "#1b1714"; g.fillRect(0, 0, w, h);
    const bh = h / rows, bw = w / cols;
    for (let r = 0; r < rows; r++) for (let c = -1; c <= cols; c++) {
      const x = c * bw + (r % 2 ? bw / 2 : 0), k = 0.7 + rnd(r * 31 + c, seed) * 0.5;
      g.fillStyle = rgb(base, k); g.fillRect(x + 3, r * bh + 3, bw - 6, bh - 6);
      for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(0,0,0,${0.05 + rnd(i + r * 7 + c * 3, seed + 2) * 0.12})`;
        g.fillRect(x + 3 + rnd(i, r + c + seed) * (bw - 20), r * bh + 3 + rnd(i, r * c + seed + 1) * (bh - 10), 6 + rnd(i, seed + 3) * 18, 2 + rnd(i, seed + 4) * 4); }
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
/** Painted timber, grain along x. */
export function woodTex(seed = 1, base = [52, 40, 30], w = 512, h = 128) {
  const t = canvasTex(w, h, (g) => {
    g.fillStyle = rgb(base); g.fillRect(0, 0, w, h);
    for (let i = 0; i < 80; i++) {
      const y = rnd(i, seed) * h, a = 0.05 + rnd(i, seed + 1) * 0.14;
      g.strokeStyle = rnd(i, seed + 2) < 0.55 ? `rgba(0,0,0,${a})` : `rgba(230,190,140,${a * 0.5})`; g.lineWidth = 0.5 + rnd(i, seed + 3) * 2;
      g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= w; x += 32) g.lineTo(x, y + 2 * Math.sin(x * 0.02 + rnd(i, seed + 4) * 6)); g.stroke();
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}

/** A stick from a to b (a timber or a rod): a box of thickness r. */
const _up = new THREE.Vector3(0, 1, 0);
export function stick(a, b, r, mat) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A);
  const m = new THREE.Mesh(new THREE.BoxGeometry(r, d.length(), r), mat);
  m.position.copy(A).add(B).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(_up, d.normalize());
  return m;
}
/** Line segments from a flat list of [x,y,z, x,y,z] pairs. */
export function segs(list, color, opacity = 1) {
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(list.flat(), 3));
  return new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color, transparent: opacity < 1, opacity }));
}
/** The timber members of a small gabled house frame (w wide on x, d deep on z, walls h, ridge rh above). */
export function frameMembers(w, d, h, rh) {
  const x0 = -w / 2, x1 = w / 2, z0 = -d / 2, z1 = d / 2, M = [];
  for (const z of [z0, z1]) {
    M.push([[x0, 0, z], [x1, 0, z]], [[x0, h, z], [x1, h, z]], [[x0, 0, z], [x0, h, z]], [[x1, 0, z], [x1, h, z]],
      [[x0, h, z], [0, h + rh, z]], [[x1, h, z], [0, h + rh, z]], [[0, 0, z], [0, h, z]]);
  }
  for (const x of [x0, x1]) M.push([[x, 0, z0], [x, 0, z1]], [[x, h, z0], [x, h, z1]]);
  M.push([[0, h + rh, z0], [0, h + rh, z1]]);
  return M;
}

/** Wrap each word of `text` in a span (hot words get class "hot"). */
export function wordSpans(el, text, hot = []) {
  const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%]+$/g, "");
  const H = new Set(hot.map(norm));
  el.innerHTML = text.split(/\s+/).filter(Boolean).map((w) => `<span class="${H.has(norm(w)) || hot.includes(w) ? "hot" : ""}">${w}</span>`).join(" ");
  return [...el.children];
}
