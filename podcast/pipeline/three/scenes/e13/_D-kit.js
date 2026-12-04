// Ep 13, the playbill family: printed sheets, paste and footlight. Shared bits for designer D's scenes:
// the house backdrop, paper stock with printed type, plaster and plank surfaces, lamps and drifting motes.
import { THREE, W, H, clamp, rnd, makeStage } from "../stage.js";

export const K = { ink: "#0f0f0f", paper: "#f5f3ee", orange: "#f7931a", rose: "#ff7aa8", muted: "#9b978d", line: "#2a2a28", red: "#ff5a4a" };
export const F = { d: "TBPTwelve", c: "TBPTwelveCut", s: "InterTight", m: "JetBrainsMono" };
export const DUR = 8.5;

/** Renderer and camera, with the picture lifted `lift` px so the subject sits above the caption zone. */
export function playhouse({ fov = 30, lift = 150, bloom = [0.16, 0.5, 0.92], rose = 0.16, warm = 0.07, shadows = false } = {}) {
  const st = makeStage({ fov, shift: 0, bloom });
  st.camera.setViewOffset(W, H, 0, lift, W, H);
  const c = document.createElement("canvas"); c.width = 960; c.height = 540;
  const g = c.getContext("2d");
  g.fillStyle = "#0c0b0b"; g.fillRect(0, 0, 960, 540);
  let r = g.createRadialGradient(480, 640, 0, 480, 640, 620);
  r.addColorStop(0, `rgba(255,122,168,${rose})`); r.addColorStop(1, "rgba(255,122,168,0)");
  g.fillStyle = r; g.fillRect(0, 0, 960, 540);
  r = g.createRadialGradient(140, -60, 0, 140, -60, 520);
  r.addColorStop(0, `rgba(247,147,26,${warm})`); r.addColorStop(1, "rgba(247,147,26,0)");
  g.fillStyle = r; g.fillRect(0, 0, 960, 540);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  st.scene.background = t;
  if (shadows) { st.renderer.shadowMap.enabled = true; st.renderer.shadowMap.type = THREE.PCFSoftShadowMap; }
  return st;
}

/** A never-resting 0..1 progress for camera moves: eases out but keeps a steady crawl to the end. */
export const glide = (t, k = 0.55) => { const p = clamp(t / DUR); return k * (1 - Math.pow(1 - p, 3)) + (1 - k) * p; };
export const mix = (a, b, p) => a + (b - a) * p;
export const flicker = (t, k = 0) => 1 + 0.035 * Math.sin(t * 9.1 + k) + 0.03 * Math.sin(t * 23.7 + k * 2.1) + 0.02 * Math.sin(t * 3.3 + k * 5);
export const backOut = (p) => { p = clamp(p); const s = 1.4; return 1 + (s + 1) * Math.pow(p - 1, 3) + s * Math.pow(p - 1, 2); };
export const bounce = (p) => { p = clamp(p); if (p < 0.62) return (p / 0.62) ** 2; const q = (p - 0.62) / 0.38; return 1 - 0.16 * Math.sin(q * Math.PI) * (1 - q); };

const lum = (hex) => { const c = new THREE.Color(hex); return 0.3 * c.r + 0.6 * c.g + 0.1 * c.b; };

/** A sheet of stock (canvas), with fibre, stains and worn edges, then whatever `draw` prints on it. */
export function sheet(w, h, draw, { stock = K.paper, seed = 1, wear = 1, edge = true } = {}) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d");
  g.fillStyle = stock; g.fillRect(0, 0, w, h);
  const dark = lum(stock) < 0.3;
  const n = Math.min(9000, (w * h) / 700) * wear;
  for (let i = 0; i < n; i++) {
    const x = rnd(i, seed) * w, y = rnd(i, seed + 7) * h, s = 1 + rnd(i, seed + 3) * 3;
    g.fillStyle = dark ? `rgba(245,243,238,${0.015 + 0.04 * rnd(i, seed + 5)})` : `rgba(70,48,14,${0.03 + 0.06 * rnd(i, seed + 5)})`;
    g.fillRect(x, y, s * (1 + 3 * rnd(i, seed + 9)), s * 0.6);
  }
  for (let i = 0; i < 9 * wear; i++) {
    const x = rnd(i, seed + 11) * w, y = rnd(i, seed + 13) * h, r = (0.08 + 0.22 * rnd(i, seed + 15)) * Math.max(w, h);
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, dark ? "rgba(245,243,238,0.035)" : "rgba(120,84,30,0.085)"); gr.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  }
  if (draw) draw(g, w, h);
  if (edge) {
    const e = Math.min(w, h) * 0.05;
    for (const [x0, y0, x1, y1] of [[0, 0, e, 0], [w, 0, w - e, 0], [0, 0, 0, e], [0, h, 0, h - e]]) {
      const gr = g.createLinearGradient(x0, y0, x1, y1);
      gr.addColorStop(0, dark ? "rgba(0,0,0,0.5)" : "rgba(80,52,16,0.26)"); gr.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
    }
  }
  return c;
}

export function tex(c) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }

/** A flat leaf of paper `width` world units wide carrying canvas `c`. */
export function leaf(c, width, { rough = 0.93, side = THREE.FrontSide, basic = false, shadow = false } = {}) {
  const h = (width * c.height) / c.width;
  const mat = basic ? new THREE.MeshBasicMaterial({ map: tex(c), side }) : new THREE.MeshStandardMaterial({ map: tex(c), roughness: rough, metalness: 0, side });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(width, h), mat);
  m.userData.w = width; m.userData.h = h;
  if (shadow) { m.castShadow = true; m.receiveShadow = true; }
  return m;
}

// ---- type on canvas ----
const weight = (fam, wt) => wt || (fam === F.s ? 800 : fam === F.m ? 500 : 400);
export function setFont(g, fam, px, wt) { g.font = `${weight(fam, wt)} ${px}px ${fam}`; }
/** One line. `maxW` shrinks it to fit. Returns the size used. */
export function put(g, text, x, y, { fam = F.d, px = 100, wt, color = K.ink, align = "left", maxW = 0, track = 0, base = "alphabetic" } = {}) {
  g.letterSpacing = `${track}px`;
  setFont(g, fam, px, wt);
  if (maxW) { const w = g.measureText(text).width; if (w > maxW) { px = (px * maxW) / w; g.letterSpacing = `${(track * maxW) / w}px`; setFont(g, fam, px, wt); } }
  g.fillStyle = color; g.textAlign = align; g.textBaseline = base;
  g.fillText(text, x, y);
  g.letterSpacing = "0px";
  return px;
}
export function widthOf(g, text, fam, px, wt, track = 0) { g.letterSpacing = `${track}px`; setFont(g, fam, px, wt); const w = g.measureText(text).width; g.letterSpacing = "0px"; return w; }
const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%:]+$/g, "");
/** Wrapped text, word by word, `hot` words in `hotColor`. Returns the y of the line after the last. */
export function para(g, text, x, y, maxW, { fam = F.s, px = 56, wt, color = K.ink, lh = 1.2, align = "left", hot = [], hotColor = K.orange, track = 0 } = {}) {
  g.letterSpacing = `${track}px`;
  setFont(g, fam, px, wt); g.textBaseline = "alphabetic"; g.textAlign = "left";
  const hs = new Set(hot.map(norm)), sp = g.measureText(" ").width;
  const lines = []; let cur = [], cw = 0;
  for (const w of text.split(/\s+/).filter(Boolean)) {
    const ww = g.measureText(w).width;
    if (cur.length && cw + sp + ww > maxW) { lines.push([cur, cw]); cur = []; cw = 0; }
    cw += (cur.length ? sp : 0) + ww; cur.push([w, ww]);
  }
  if (cur.length) lines.push([cur, cw]);
  for (const [ws, lw] of lines) {
    let cx = align === "center" ? x - lw / 2 : align === "right" ? x - lw : x;
    for (const [w, ww] of ws) { g.fillStyle = hs.has(norm(w)) ? hotColor : color; g.fillText(w, cx, y); cx += ww + sp; }
    y += px * lh;
  }
  g.letterSpacing = "0px";
  return y;
}
/** Printer's rules: a thick-and-thin pair across. */
export function rule(g, x, y, w, color = K.ink, t = 10) { g.fillStyle = color; g.fillRect(x, y, w, t); g.fillRect(x, y + t * 1.7, w, Math.max(2, t * 0.25)); }
/** A small printer's star. */
export function star(g, x, y, r, color = K.ink) {
  g.fillStyle = color; g.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.42 : r; g.lineTo(x + rr * Math.cos(a), y + rr * Math.sin(a)); }
  g.closePath(); g.fill();
}

// ---- surfaces ----
/** Old plaster with damp, hairline cracks and the ghosts of earlier bills. */
export function plaster(w = 2048, h = 1280, { base = "#5e554b", seed = 3, ghosts = 5 } = {}) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d");
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 70; i++) {
    const x = rnd(i, seed) * w, y = rnd(i, seed + 1) * h, r = (0.05 + 0.25 * rnd(i, seed + 2)) * w;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, rnd(i, seed + 3) > 0.5 ? "rgba(255,240,220,0.035)" : "rgba(0,0,0,0.16)"); gr.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  }
  for (let i = 0; i < 6000; i++) { g.fillStyle = `rgba(245,240,230,${0.012 + 0.03 * rnd(i, seed + 4)})`; g.fillRect(rnd(i, seed + 5) * w, rnd(i, seed + 6) * h, 2 + 3 * rnd(i, seed + 7), 1.5); }
  g.strokeStyle = "rgba(0,0,0,0.3)"; g.lineWidth = 1;
  for (let i = 0; i < 7; i++) {
    let x = rnd(i, seed + 8) * w, y = rnd(i, seed + 9) * h; g.beginPath(); g.moveTo(x, y);
    for (let k = 0; k < 22; k++) { x += (rnd(i * 31 + k, seed + 10) - 0.5) * 22; y += 6 + rnd(i * 31 + k, seed + 11) * 16; g.lineTo(x, y); }
    g.stroke();
  }
  for (let i = 0; i < ghosts; i++) {   // pale rectangles where old bills were torn down
    const x = rnd(i, seed + 12) * w, y = rnd(i, seed + 13) * h, ww = 160 + rnd(i, seed + 14) * 260, hh = 120 + rnd(i, seed + 15) * 240;
    g.save(); g.translate(x, y); g.rotate((rnd(i, seed + 16) - 0.5) * 0.2);
    g.fillStyle = "rgba(245,243,238,0.07)"; g.fillRect(-ww / 2, -hh / 2, ww, hh);
    g.fillStyle = "rgba(245,243,238,0.1)"; g.fillRect(-ww / 2, -hh / 2, ww, 14 + rnd(i, seed + 17) * 40);
    g.restore();
  }
  return c;
}
/** Planking (floor or hoarding): boards along x. */
export function planks(w = 2048, h = 1024, { rows = 8, base = "#201a14", seed = 5 } = {}) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d"); const bh = h / rows;
  for (let r = 0; r < rows; r++) {
    const k = 0.82 + 0.36 * rnd(r, seed); const col = new THREE.Color(base).multiplyScalar(k);
    g.fillStyle = `#${col.getHexString()}`; g.fillRect(0, r * bh, w, bh);
    for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(0,0,0,${0.05 + 0.12 * rnd(r * 100 + i, seed + 1)})`; g.fillRect(rnd(r * 100 + i, seed + 2) * w, r * bh + rnd(r * 100 + i, seed + 3) * bh, 80 + 500 * rnd(r * 100 + i, seed + 4), 1.5); }
    g.fillStyle = "rgba(0,0,0,0.75)"; g.fillRect(0, r * bh, w, 3);
    const jx = rnd(r, seed + 5) * w; g.fillRect(jx, r * bh, 3, bh);
  }
  return c;
}
export function slab(c, w, h, { repeat = [1, 1], rough = 1, color = "#ffffff", shadow = false } = {}) {
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: rough, metalness: 0, color }));
  if (shadow) m.receiveShadow = true;
  return m;
}

// ---- light ----
/** A spot with no falloff over distance, so intensity reads the same wherever it stands. */
export function spot(scene, { at = [0, 6, 8], to = [0, 0, 0], color = "#ffd9a8", power = 3.4, angle = 0.5, soft = 0.7, shadow = false } = {}) {
  const l = new THREE.SpotLight(color, power, 0, angle, soft, 0);
  l.position.set(...at); l.target.position.set(...to); scene.add(l, l.target);
  if (shadow) { l.castShadow = true; l.shadow.mapSize.set(2048, 2048); l.shadow.bias = -0.0005; l.shadow.radius = 5; l.shadow.camera.near = 1; l.shadow.camera.far = 60; }
  return l;
}
/** A soft round glow (additive sprite): a lamp or a footlight out of focus. */
let _glowTex;
export function glow(color = K.rose, size = 2, opacity = 0.6) {
  if (!_glowTex) {
    const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d");
    const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.35, "rgba(255,255,255,0.45)"); r.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = r; g.fillRect(0, 0, 128, 128); _glowTex = new THREE.CanvasTexture(c);
  }
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: _glowTex, color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false }));
  s.scale.set(size, size, 1);
  return s;
}
/** Dust in the lamp light: returns update(t). Box = [cx, cy, cz, sx, sy, sz]. */
export function motes(scene, n = 260, box = [0, 0, 3, 16, 9, 5], { color = "#ffe2c0", size = 0.035, opacity = 0.3, speed = 1 } = {}) {
  const pos = new Float32Array(n * 3), geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color, size, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending }));
  scene.add(pts);
  const [cx, cy, cz, sx, sy, sz] = box;
  return (t) => {
    for (let i = 0; i < n; i++) {
      const a = rnd(i, 21), b = rnd(i, 22), d = rnd(i, 23), ph = rnd(i, 24) * 6.283;
      const y = ((b + t * speed * (0.012 + 0.02 * rnd(i, 25))) % 1) - 0.5;
      pos[i * 3] = cx + (a - 0.5) * sx + 0.35 * Math.sin(t * 0.5 * speed + ph);
      pos[i * 3 + 1] = cy + y * sy + 0.12 * Math.sin(t * 0.9 * speed + ph * 2);
      pos[i * 3 + 2] = cz + (d - 0.5) * sz + 0.3 * Math.cos(t * 0.4 * speed + ph);
    }
    geo.attributes.position.needsUpdate = true;
  };
}
/** Wait for every face before any type is drawn into a canvas. */
export async function faces() {
  for (const f of ["800 84px InterTight", "700 84px InterTight", "500 26px JetBrainsMono", "64px TBPTwelve", "64px TBPTwelveCut"]) await document.fonts.load(f);
}
