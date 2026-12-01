// Ep 13, designer E: the wings. Shared stage, textures, rope and sandbag builders, and text meshes.
// World scale: camera at (0,0,DIST) with fov 30, so 1 unit = 100 px on the z=0 plane; sx/sy map screen px.
import { THREE, makeStage, rnd, clamp } from "../stage.js";

export const P = { ink: "#0f0f0f", paper: "#f5f3ee", orange: "#f7931a", rose: "#ff7aa8", muted: "#9b978d", line: "#2a2a28", red: "#ff5a4a" };
export const FOV = 30, DIST = 5.4 / Math.tan(Math.PI / 12);
export const sx = (px) => (px - 960) / 100, sy = (py) => (540 - py) / 100;
export const fract = (x) => x - Math.floor(x);
/** Damped swing: amp * e^(-damp x) * cos(freq x) after t0, `amp` before. */
export const swing = (t, t0, amp, freq = 7, damp = 2.2) => { const x = t - t0; return x < 0 ? amp : amp * Math.exp(-damp * x) * Math.cos(freq * x); };
/** A lamp or sign coming on with two stutters. */
export const flick = (t, t0) => { const x = t - t0; return x < 0 ? 0 : x < 0.05 ? 1 : x < 0.1 ? 0.15 : x < 0.14 ? 0.9 : x < 0.19 ? 0.3 : 1; };

export function canvasTex(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d"); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

/** Stage with the wings' own backdrop: near-black, with soft glows [xFrac, yFrac, radiusFrac, "r,g,b", alpha]. */
export function wings({ bloom = [0.2, 0.5, 0.92], glows = [], base = "#0a090b" } = {}) {
  const s = makeStage({ fov: FOV, shift: 0, bloom });
  s.scene.background = canvasTex(960, 540, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (const [x, y, r, col, a] of glows) {
      const gr = g.createRadialGradient(x * w, y * h, 0, x * w, y * h, r * w);
      gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(1, `rgba(${col},0)`);
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
    }
  });
  s.camera.position.set(0, 0, DIST); s.camera.lookAt(0, 0, 0);
  return s;
}

/** A warm work light from the fly floor, a dim fill, and optional rose spill from the stage side. */
export function lights(scene, { key = [-6, 9, 12], at = [0, 0, 0], keyColor = "#ffd9b0", keyI = 3, angle = 0.7, pen = 0.9, fill = 0.4,
  rose = null, roseI = 1.2, shadow = false } = {}) {
  const hemi = new THREE.HemisphereLight("#8f8a86", "#141012", fill); scene.add(hemi);
  const spot = new THREE.SpotLight(keyColor, keyI, 0, angle, pen, 0);
  spot.position.set(...key); spot.target.position.set(...at); scene.add(spot, spot.target);
  if (shadow) { spot.castShadow = true; spot.shadow.mapSize.set(1024, 1024); spot.shadow.bias = -0.0008; spot.shadow.normalBias = 0.03; spot.shadow.radius = 4;
    spot.shadow.camera.near = 2; spot.shadow.camera.far = 60; }
  let rl = null;
  if (rose) { rl = new THREE.PointLight(P.rose, roseI, 0, 0); rl.position.set(...rose); scene.add(rl); }
  return { hemi, spot, rose: rl };
}

// ---- textures ------------------------------------------------------------------------------------
const rgb = (c, k = 1) => `rgb(${Math.round(c[0] * k)},${Math.round(c[1] * k)},${Math.round(c[2] * k)})`;
/** Stage boards: planks running along x, with seams, butt joints, grain and scuffs. */
export function boardsTex({ planks = 8, base = [58, 44, 34], seed = 1, w = 1024, h = 1024 } = {}) {
  const t = canvasTex(w, h, (g) => {
    const ph = h / planks;
    for (let p = 0; p < planks; p++) {
      g.fillStyle = rgb(base, 0.8 + rnd(p, seed) * 0.4); g.fillRect(0, p * ph, w, ph);
      for (let i = 0; i < 70; i++) {
        const y = p * ph + rnd(i, seed + p * 7 + 1) * ph, a = 0.05 + rnd(i, seed + p + 2) * 0.14;
        g.strokeStyle = rnd(i, seed + p + 3) < 0.6 ? `rgba(0,0,0,${a})` : `rgba(190,150,110,${a * 0.5})`;
        g.lineWidth = 0.6 + rnd(i, seed + p + 4) * 1.8;
        g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= w; x += 64) g.lineTo(x, y + 2.5 * Math.sin(x * 0.01 + rnd(i, seed + p + 5) * 6)); g.stroke();
      }
      g.fillStyle = "rgba(0,0,0,0.75)"; g.fillRect(0, p * ph, w, 3);
      g.fillStyle = "rgba(255,220,180,0.06)"; g.fillRect(0, p * ph + 3, w, 2);
      const jx = rnd(p, seed + 9) * w; g.fillStyle = "rgba(0,0,0,0.7)"; g.fillRect(jx, p * ph, 3, ph);
      for (const dx of [-14, 14]) for (const dy of [0.25, 0.75]) { g.fillStyle = "rgba(0,0,0,0.6)"; g.beginPath(); g.arc(jx + dx, p * ph + ph * dy, 2.6, 0, 6.3); g.fill(); }
    }
    for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${rnd(i, seed + 20) < 0.5 ? "0,0,0" : "210,190,170"},${0.02 + rnd(i, seed + 21) * 0.05})`;
      g.fillRect(rnd(i, seed + 22) * w, rnd(i, seed + 23) * h, 4 + rnd(i, seed + 24) * 60, 1 + rnd(i, seed + 25) * 2); }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
/** Sawn timber, grain along x. */
export function woodTex(seed = 1, base = [70, 52, 38], w = 512, h = 128) {
  const t = canvasTex(w, h, (g) => {
    g.fillStyle = rgb(base); g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) {
      const y = rnd(i, seed) * h, a = 0.06 + rnd(i, seed + 1) * 0.16;
      g.strokeStyle = rnd(i, seed + 2) < 0.55 ? `rgba(0,0,0,${a})` : `rgba(230,190,140,${a * 0.6})`; g.lineWidth = 0.5 + rnd(i, seed + 3) * 2;
      g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= w; x += 32) g.lineTo(x, y + 2 * Math.sin(x * 0.02 + rnd(i, seed + 4) * 6)); g.stroke();
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
/** Hessian weave for sandbags and canvas backs. */
export function hessianTex(base = [120, 98, 68], cell = 6, s = 256) {
  const t = canvasTex(s, s, (g) => {
    g.fillStyle = rgb(base, 0.8); g.fillRect(0, 0, s, s);
    for (let y = 0; y < s; y += cell) for (let x = 0; x < s; x += cell) {
      const k = 0.7 + rnd(x * 0.37 + y, 3) * 0.5; g.fillStyle = rgb(base, ((x + y) / cell) % 2 ? k : k * 0.72); g.fillRect(x, y, cell - 1, cell - 1);
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
let _ropeTex = null;
export function ropeTex() {
  if (_ropeTex) return _ropeTex;
  _ropeTex = canvasTex(64, 64, (g) => {
    g.fillStyle = "#8f7a55"; g.fillRect(0, 0, 64, 64);
    for (let i = -4; i < 8; i++) { g.strokeStyle = i % 2 ? "#5d4d33" : "#c4ad80"; g.lineWidth = 7; g.beginPath(); g.moveTo(-8, i * 16); g.lineTo(72, i * 16 + 40); g.stroke(); }
  });
  _ropeTex.wrapS = _ropeTex.wrapT = THREE.RepeatWrapping; return _ropeTex;
}
/** Black-painted brick of a back wall. */
export function brickTex(seed = 1, base = [30, 27, 28]) {
  const t = canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = "#070607"; g.fillRect(0, 0, w, h);
    const bh = 32, bw = 96;
    for (let r = 0; r < h / bh; r++) for (let c = -1; c < w / bw + 1; c++) {
      const k = 0.7 + rnd(r * 13 + c, seed) * 0.6; g.fillStyle = rgb(base, k);
      g.fillRect(c * bw + (r % 2) * bw / 2 + 2, r * bh + 2, bw - 4, bh - 4);
    }
    for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(0,0,0,${0.05 + rnd(i, seed + 2) * 0.12})`; g.fillRect(rnd(i, seed + 3) * w, rnd(i, seed + 4) * h, 6 + rnd(i, seed + 5) * 50, 2 + rnd(i, seed + 6) * 10); }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}

// ---- builders ------------------------------------------------------------------------------------
export const std = (o) => new THREE.MeshStandardMaterial(Object.assign({ roughness: 0.9, metalness: 0 }, o));
export function woodMat(seed = 1, base = [70, 52, 38], rep = [1, 1]) { const t = woodTex(seed, base); t.repeat.set(...rep); return std({ map: t, roughness: 0.85 }); }
export function box(w, h, d, mat) { return new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); }
/** A straight rope hanging down from its origin. */
export function rope(len, { r = 0.05, tint = "#ffffff" } = {}) {
  const t = ropeTex().clone(); t.needsUpdate = true; t.repeat.set(1, len * 1.6);
  const geo = new THREE.CylinderGeometry(r, r, len, 8, 1, true); geo.translate(0, -len / 2, 0);
  return new THREE.Mesh(geo, std({ map: t, color: tint, roughness: 1 }));
}
/** A sandbag hanging from its origin (the tie at the top). About 1.7*s tall, 0.55*s in radius. */
let _hess = null;
export function sandbag(s = 1, tint = "#ffffff") {
  _hess = _hess || hessianTex();
  const pts = [[0.02, 0], [0.11, -0.03], [0.13, -0.16], [0.1, -0.24], [0.2, -0.36], [0.4, -0.62], [0.52, -0.98], [0.54, -1.3], [0.44, -1.55], [0.22, -1.68], [0.0, -1.7]]
    .map(([x, y]) => new THREE.Vector2(x * s, y * s));
  const t = _hess.clone(); t.needsUpdate = true; t.repeat.set(5, 4);
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.LatheGeometry(pts, 20), std({ map: t, color: tint, roughness: 1, side: THREE.DoubleSide }));
  const tie = new THREE.Mesh(new THREE.TorusGeometry(0.115 * s, 0.03 * s, 8, 16), std({ color: "#3a3028" })); tie.rotation.x = Math.PI / 2; tie.position.y = -0.2 * s;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.09 * s, 0.022 * s, 8, 16), std({ color: "#6b6660", metalness: 0.7, roughness: 0.4 })); ring.position.y = 0.07 * s;
  g.add(body, tie, ring); return g;
}
/** Dust in the work light: drifts and wraps deterministically. Call update(t) each frame. */
export function motes(scene, { n = 260, box = [20, 12, 8], center = [0, 0, 0], color = "#ffd9b0", size = 0.05, speed = 1, opacity = 0.5 } = {}) {
  const pos = new Float32Array(n * 3), geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const tex = canvasTex(32, 32, (g) => { const r = g.createRadialGradient(16, 16, 0, 16, 16, 16); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 32, 32); });
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color, size, map: tex, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending }));
  pts.frustumCulled = false; scene.add(pts);
  const update = (t) => {
    for (let i = 0; i < n; i++) {
      const x = fract(rnd(i, 1) + t * speed * 0.012 * (rnd(i, 4) - 0.4)) - 0.5, y = fract(rnd(i, 2) - t * speed * 0.01 * (0.4 + rnd(i, 5))) - 0.5, z = fract(rnd(i, 3) + t * speed * 0.008 * (rnd(i, 6) - 0.5)) - 0.5;
      pos[i * 3] = center[0] + x * box[0] + 0.12 * Math.sin(t * 0.9 + i); pos[i * 3 + 1] = center[1] + y * box[1]; pos[i * 3 + 2] = center[2] + z * box[2];
    }
    geo.attributes.position.needsUpdate = true;
  };
  return { pts, update };
}

// ---- text ----------------------------------------------------------------------------------------
const PPU = 2;
const mctx = document.createElement("canvas").getContext("2d");
const fontOf = (size, fam, weight) => `${weight} ${size}px ${fam}`.trim();
export function measure(text, size, fam = "TBPTwelve", weight = "", ls = 0) { mctx.font = fontOf(size, fam, weight); mctx.letterSpacing = `${ls}px`; return mctx.measureText(text).width; }
export const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%]+$/g, "");

/** One run of text as a plane whose origin is the left end of its baseline. Sizes are in screen px. */
export function textMesh(text, { size = 64, fam = "TBPTwelve", weight = "", color = P.paper, ls = 0, gain = 1, chalk = 0, opacity = 1 } = {}) {
  const w = measure(text, size, fam, weight, ls), pad = size * 0.3, hpx = size * 1.6, base = size * 1.15;
  const tex = canvasTex(Math.ceil((w + 2 * pad) * PPU), Math.ceil(hpx * PPU), (g, cw, ch) => {
    g.scale(PPU, PPU); g.font = fontOf(size, fam, weight); g.letterSpacing = `${ls}px`; g.fillStyle = color; g.textBaseline = "alphabetic";
    g.fillText(text, pad, base);
    if (chalk) {  // chalk: rubbed thin in specks and streaks
      g.globalCompositeOperation = "destination-out";
      const n = Math.round((w * size * chalk) / 14), seed = text.length * 3.1 + size;
      for (let i = 0; i < n; i++) { g.globalAlpha = 0.35 + rnd(i, seed) * 0.5; const d = 0.8 + rnd(i, seed + 3) * 1.8; g.fillRect(rnd(i, seed + 1) * (w + 2 * pad), rnd(i, seed + 2) * hpx, d * 2.2, d); }
      for (let i = 0; i < n / 30; i++) { g.globalAlpha = 0.25; g.fillRect(rnd(i, seed + 5) * (w + 2 * pad), rnd(i, seed + 6) * hpx, 30 + rnd(i, seed + 7) * 90, 1.2); }
    }
  });
  const W = Math.ceil((w + 2 * pad) * PPU) / PPU / 100, H = Math.ceil(hpx * PPU) / PPU / 100;
  const geo = new THREE.PlaneGeometry(W, H); geo.translate(W / 2 - pad / 100, H / 2 - (hpx - base) / 100, 0);
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, opacity });
  mat.color.setScalar(gain);
  const m = new THREE.Mesh(geo, mat);
  m.userData = { w: w / 100, wpx: w, size, pad: pad / 100, bx: 0, by: 0, gain };
  return m;
}
/** Put a text mesh at screen px (x, baseline y) on plane z, remembering its home. align: left | center | right. */
export function place(m, px, py, z = 0, align = "left") {
  const x = sx(px) - (align === "center" ? m.userData.w / 2 : align === "right" ? m.userData.w : 0);
  m.position.set(x, sy(py), z); m.userData.bx = x; m.userData.by = sy(py); return m;
}
/** Reveal the left fraction p of a text mesh (as if written). */
export function wipe(m, p) {
  p = clamp(p, 0.0001, 1); m.visible = p > 0.001;
  m.scale.x = p; m.material.map.repeat.x = p; m.position.x = m.userData.bx - m.userData.pad * (1 - p);
}
/** Lay text out as one mesh per word (or per character) in a group whose origin is the block's top-left.
    Returns { group, items, lines, w, h } with w/h in world units; each item mesh has userData.bx/by, line, n, hot. */
export function words(text, { size = 64, fam = "TBPTwelve", weight = "", color = P.paper, hot = [], hotColor = P.orange, hotFrom = 0, maxW = 1400, lh = 1.16,
  ls = 0, gain = 1, hotGain, chalk = 0, chars = false, align = "left" } = {}) {
  const hs = new Set(hot.map(norm)), sp = measure(" ", size, fam, weight, ls) || size * 0.28;
  const lines = []; let cur = [], x = 0, n = 0;
  for (const w of text.split(/\s+/).filter(Boolean)) {
    const ww = measure(w, size, fam, weight, ls);
    if (cur.length && x + ww > maxW) { lines.push({ ws: cur, w: x - sp }); cur = []; x = 0; }
    cur.push({ t: w, x, w: ww, hot: n >= hotFrom && hs.has(norm(w)), n: n++ }); x += ww + sp;
  }
  if (cur.length) lines.push({ ws: cur, w: x - sp });
  const group = new THREE.Group(), items = []; let wmax = 0, k = 0;
  lines.forEach((L, li) => {
    wmax = Math.max(wmax, L.w);
    const ox = align === "center" ? (maxW - L.w) / 2 : align === "right" ? maxW - L.w : 0, y = -(size + li * size * lh) / 100;
    for (const w of L.ws) {
      const parts = chars ? [...w.t].map((c, i) => ({ t: c, dx: measure(w.t.slice(0, i), size, fam, weight, ls) })) : [{ t: w.t, dx: 0 }];
      for (const p of parts) {
        const m = textMesh(p.t, { size, fam, weight, color: w.hot ? hotColor : color, ls, gain: w.hot ? (hotGain ?? gain) : gain, chalk });
        m.position.set((ox + w.x + p.dx) / 100, y, 0);
        Object.assign(m.userData, { bx: m.position.x, by: y, line: li, n: w.n, k: k++, hot: w.hot });
        group.add(m); items.push(m);
      }
    }
  });
  return { group, items, lines: lines.length, lineW: lines.map((L) => L.w / 100), w: wmax / 100, h: (lines.length * size * lh) / 100, size };
}
/** Largest size from `start` down to `min` at which text wraps into at most maxLines lines of maxW px. */
export function fit(text, maxW, maxLines, start, min = 44, { fam = "TBPTwelve", weight = "", ls = 0 } = {}) {
  const ws = text.split(/\s+/).filter(Boolean);
  for (let s = start; s >= min; s -= 2) {
    const sp = measure(" ", s, fam, weight, ls); let lines = 1, x = 0, ok = true;
    for (const w of ws) { const ww = measure(w, s, fam, weight, ls); if (ww > maxW) ok = false; if (x && x + ww > maxW) { lines++; x = 0; } x += ww + sp; }
    if (ok && lines <= maxLines) return s;
  }
  return min;
}
/** Load every face the scenes draw into canvases. Await this before building any text. */
export async function loadFonts() {
  await Promise.all(["64px TBPTwelve", "64px TBPTwelveCut", "800 64px InterTight", "700 64px InterTight", "600 64px InterTight", "500 26px JetBrainsMono", "700 26px JetBrainsMono"]
    .map((f) => document.fonts.load(f)));
}
/** Narrowest wrap width (px) that still keeps the text within `lines` lines at this size: evens out ragged lines. */
export function balance(text, maxW, size, { fam = "TBPTwelve", weight = "", ls = 0 } = {}) {
  const ws = text.split(/\s+/).filter(Boolean), sp = measure(" ", size, fam, weight, ls);
  const count = (W) => { let lines = 1, x = 0; for (const w of ws) { const ww = measure(w, size, fam, weight, ls); if (ww > W) return 99; if (x && x + ww > W) { lines++; x = 0; } x += ww + sp; } return lines; };
  const target = count(maxW); let W = maxW;
  while (W > maxW * 0.5 && count(W - 10) <= target) W -= 10;
  return W;
}
