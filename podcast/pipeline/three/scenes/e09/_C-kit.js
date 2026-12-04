// Ep 9, family C: the scale-model studio. White card models on a dark baseboard, a low sun that moves,
// cyan linework for what is drawn but not built. Helpers only; every scene composes its own picture.
import { THREE, clamp, ease, easeOut, rnd, makeStage, W, H } from "../stage.js";
export { THREE, clamp, ease, easeOut, rnd, W, H };
export const CYAN = "#5ee7ff", ORANGE = "#f7931a", PAPER = "#f5f3ee", INK = "#0f0f0f", MUTED = "#9b978d";
export const lerp = (a, b, p) => a + (b - a) * p;
export const seg = (t, a, b) => clamp((t - a) / (b - a));
export const back = (p) => { p = clamp(p); const c = 1.70158; return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2); };
export async function fonts() {
  for (const f of ["64px TBPTwelve", "64px TBPTwelveCut", "800 64px InterTight", "700 64px InterTight", "600 64px InterTight", "500 26px JetBrainsMono"]) await document.fonts.load(f);
}

/** Studio: dark backdrop, table, hemisphere fill and a low shadow-casting sun. `look` shifts the subject (px). */
export function studio({ fov = 30, bloom = [0.2, 0.6, 0.92], look = [0, 140], tint = "94,231,255", glow = [0.5, 0.42],
                         sunColor = "#fff0dc", range = 16, tableY = -0.3, table = "#0d1113" } = {}) {
  const st = makeStage({ fov, shift: 0, bloom });
  const { renderer, scene, camera } = st;
  camera.setViewOffset(W, H, look[0], look[1], W, H);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d");
  const lg = g.createLinearGradient(0, 0, 0, H);
  lg.addColorStop(0, "#0a0d0f"); lg.addColorStop(0.55, "#10161a"); lg.addColorStop(1, "#0c0d0d");
  g.fillStyle = lg; g.fillRect(0, 0, W, H);
  const r = g.createRadialGradient(W * glow[0], H * glow[1], 0, W * glow[0], H * glow[1], 1100);
  r.addColorStop(0, `rgba(${tint},0.10)`); r.addColorStop(1, `rgba(${tint},0)`);
  g.fillStyle = r; g.fillRect(0, 0, W, H);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; scene.background = tex;
  const hemi = new THREE.HemisphereLight("#bcdbe8", "#1b1713", 0.6); scene.add(hemi);
  const sun = new THREE.DirectionalLight(sunColor, 3.2); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  const sc = sun.shadow.camera; sc.left = -range; sc.right = range; sc.top = range; sc.bottom = -range; sc.near = 1; sc.far = 110;
  sc.updateProjectionMatrix();
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.radius = 3;
  scene.add(sun); scene.add(sun.target);
  const setSun = (az, el, k = 3.2, tx = 0, tz = 0) => {
    const d = 50;
    sun.position.set(tx + d * Math.cos(el) * Math.cos(az), d * Math.sin(el), tz + d * Math.cos(el) * Math.sin(az));
    sun.target.position.set(tx, 0, tz); sun.target.updateMatrixWorld(); sun.intensity = k;
  };
  setSun(2.2, 0.4);
  const tab = new THREE.Mesh(new THREE.PlaneGeometry(500, 500), new THREE.MeshStandardMaterial({ color: table, roughness: 1 }));
  tab.rotation.x = -Math.PI / 2; tab.position.y = tableY; tab.receiveShadow = true; scene.add(tab);
  return { ...st, sun, hemi, setSun, table: tab };
}

export const mat = {
  white: new THREE.MeshStandardMaterial({ color: "#f6f4f0", roughness: 0.88 }),
  grey: new THREE.MeshStandardMaterial({ color: "#8d8a84", roughness: 0.9 }),
  dark: new THREE.MeshStandardMaterial({ color: "#1a2024", roughness: 0.95 }),
  orange: new THREE.MeshStandardMaterial({ color: ORANGE, roughness: 0.6, emissive: ORANGE, emissiveIntensity: 0.35 }),
  ply: new THREE.MeshStandardMaterial({ color: "#2e2c29", roughness: 0.9 }),
  cyan: new THREE.MeshBasicMaterial({ color: CYAN }),
  cyanDim: new THREE.MeshBasicMaterial({ color: CYAN, transparent: true, opacity: 0.45 }),
};

/** A card block standing on y. */
export function box(parent, w, h, d, x = 0, z = 0, y = 0, m = mat.white) {
  const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  b.position.set(x, y + h / 2, z); b.castShadow = true; b.receiveShadow = true; parent.add(b); return b;
}

/** Baseboard with its top at y=0: dark drafting surface with a faint cyan grid and plot outlines.
    plots: [{x,z,w,d,dash,fill}] in board-centred world units. */
export function baseboard(parent, w, d, { x = 0, z = 0, plots = [], grid = 1, tone = "#161c20", thick = 0.3, lines = 0.1, draw = null } = {}) {
  const k = Math.min(64, Math.floor(2048 / Math.max(w, d)));
  const cv = document.createElement("canvas"); cv.width = Math.round(w * k); cv.height = Math.round(d * k);
  const g = cv.getContext("2d");
  g.fillStyle = tone; g.fillRect(0, 0, cv.width, cv.height);
  g.strokeStyle = `rgba(94,231,255,${lines})`; g.lineWidth = 1;
  for (let a = 0; a <= w; a += grid) { g.beginPath(); g.moveTo(a * k, 0); g.lineTo(a * k, cv.height); g.stroke(); }
  for (let a = 0; a <= d; a += grid) { g.beginPath(); g.moveTo(0, a * k); g.lineTo(cv.width, a * k); g.stroke(); }
  for (const p of plots) {
    const px = (p.x - p.w / 2 + w / 2) * k, pz = (p.z - p.d / 2 + d / 2) * k;
    if (p.fill) { g.fillStyle = p.fill; g.fillRect(px, pz, p.w * k, p.d * k); }
    g.strokeStyle = p.color || "rgba(94,231,255,0.85)"; g.lineWidth = p.lw || 2.5; g.setLineDash(p.dash ? [k * 0.22, k * 0.14] : []);
    g.strokeRect(px, pz, p.w * k, p.d * k); g.setLineDash([]);
  }
  if (draw) draw(g, k, cv);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const top = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 });
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, thick, d), [mat.ply, mat.ply, top, mat.ply, mat.ply, mat.ply]);
  m.position.set(x, -thick / 2, z); m.receiveShadow = true; m.castShadow = true; parent.add(m); return m;
}

const _trunk = new THREE.CylinderGeometry(0.025, 0.03, 1, 6), _crown = new THREE.IcosahedronGeometry(1, 1);
export function tree(parent, x, z, s = 1, m = mat.white) {
  const g = new THREE.Group();
  const t = new THREE.Mesh(_trunk, m); t.scale.set(s, 0.4 * s, s); t.position.y = 0.2 * s;
  const c = new THREE.Mesh(_crown, m); c.scale.setScalar(0.24 * s); c.position.y = 0.55 * s;
  for (const o of [t, c]) { o.castShadow = true; o.receiveShadow = true; g.add(o); }
  g.position.set(x, 0, z); parent.add(g); return g;
}
const _body = new THREE.CylinderGeometry(0.03, 0.065, 0.3, 8), _head = new THREE.SphereGeometry(0.055, 10, 8);
export function figure(parent, x, z, s = 1, m = mat.white) {
  const g = new THREE.Group();
  const b = new THREE.Mesh(_body, m); b.position.y = 0.15;
  const h = new THREE.Mesh(_head, m); h.position.y = 0.36;
  for (const o of [b, h]) { o.castShadow = true; g.add(o); }
  g.scale.setScalar(s); g.position.set(x, 0, z); parent.add(g); return g;
}

/** Twelve thin bars: a drawn-not-built volume, base at y=0 of the returned group (scale.y to raise it). */
export function wireBox(parent, w, h, d, x = 0, z = 0, th = 0.035, m = mat.cyan) {
  const g = new THREE.Group();
  const bar = (bw, bh, bd, bx, by, bz) => { const b = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), m); b.position.set(bx, by, bz); g.add(b); };
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) bar(th, h, th, sx * w / 2, h / 2, sz * d / 2);
  for (const y of [0, h]) { for (const sz of [-1, 1]) bar(w, th, th, 0, y, sz * d / 2); for (const sx of [-1, 1]) bar(th, th, d, sx * w / 2, y, 0); }
  g.position.set(x, 0, z); parent.add(g); return g;
}
/** A thin rectangle outline lying on the ground. */
export function footprint(parent, w, d, x = 0, z = 0, th = 0.04, m = mat.cyan, y = 0.012) {
  const g = new THREE.Group();
  for (const sz of [-1, 1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w + th, 0.01, th), m); b.position.set(0, 0, sz * d / 2); g.add(b); }
  for (const sx of [-1, 1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(th, 0.01, d + th), m); b.position.set(sx * w / 2, 0, 0); g.add(b); }
  g.position.set(x, y, z); parent.add(g); return g;
}
/** A thin straight bar between two points. */
export function rod(parent, a, b, th = 0.03, m = mat.cyan) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), len = A.distanceTo(B);
  const r = new THREE.Mesh(new THREE.BoxGeometry(th, th, 1), m);
  r.position.copy(A).add(B).multiplyScalar(0.5); r.scale.z = len; r.lookAt(B); parent.add(r); return r;
}

const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$%]+|[^a-z0-9%]+$/g, "");
/** Which words are hot, matching whole phrases. */
export function hotMask(words, hot = []) {
  const n = words.map(norm), out = words.map(() => false);
  for (const ph of hot) {
    const p = ph.split(/\s+/).map(norm);
    for (let i = 0; i + p.length <= n.length; i++) if (p.every((q, j) => n[i + j] === q)) for (let j = 0; j < p.length; j++) out[i + j] = true;
  }
  return out;
}
/** Fill an element with one span per word (class "hot" on hot words); returns the spans. `lines` forces breaks. */
export function spans(el, lines, hot = []) {
  lines = Array.isArray(lines) ? lines : [lines];
  const all = lines.join(" ").split(/\s+/).filter(Boolean), mask = hotMask(all, hot); let i = 0;
  el.innerHTML = lines.map((ln) => `<div class="ln">${ln.split(/\s+/).filter(Boolean).map((w) => `<span class="w${mask[i++] ? " hot" : ""}">${w}</span>`).join(" ")}</div>`).join("");
  return [...el.querySelectorAll("span.w")];
}
/** Shrink an element's font until it is no wider than maxW. */
export function fit(el, maxW) {
  let fs = parseFloat(getComputedStyle(el).fontSize);
  const wide = () => Math.max(...[...el.querySelectorAll(".ln")].map((l) => l.lastElementChild.getBoundingClientRect().right - l.firstElementChild.getBoundingClientRect().left));
  while (wide() > maxW && fs > 20) { fs -= 1; el.style.fontSize = fs + "px"; }
  return fs;
}

/** Text printed on a card (canvas texture on a plane). `em` = world size of the font's em.
    anchor: "c" | "tl" | "bl" | "tc" | "bc". Returns the mesh; userData {w,h}. */
export function label(text, o = {}) {
  const { font = "TBPTwelve", weight = "", px = 110, color = PAPER, hot = [], hotColor = ORANGE, wrap = 0, lh = 1.12, align = "left",
          pad = 16, bg = null, em = 1, anchor = "c", boost = 1.15, lines = null, ls = 0, basic = true } = o;
  const cv = document.createElement("canvas"), g = cv.getContext("2d");
  const f = `${weight} ${px}px ${font}`.trim();
  g.font = f; if (ls) g.letterSpacing = ls + "px";
  const src = lines || [text];
  const all = src.join(" ").split(/\s+/).filter(Boolean), mask = hotMask(all, hot); let wi = 0;
  const sp = g.measureText(" ").width, rows = [];
  for (const ln of src) {
    let row = [], rw = 0;
    for (const w of ln.split(/\s+/).filter(Boolean)) {
      const ww = g.measureText(w).width;
      if (wrap && row.length && rw + sp + ww > wrap) { rows.push(row); row = []; rw = 0; }
      rw += (row.length ? sp : 0) + ww; row.push({ w, ww, hot: mask[wi++] });
    }
    rows.push(row);
  }
  const rowW = rows.map((r) => r.reduce((s, x) => s + x.ww, 0) + sp * (r.length - 1));
  const cw = Math.ceil(Math.max(...rowW) + pad * 2), ch = Math.ceil(rows.length * px * lh + pad * 2);
  cv.width = cw; cv.height = ch;
  if (bg) { g.fillStyle = bg; g.fillRect(0, 0, cw, ch); }
  g.font = f; if (ls) g.letterSpacing = ls + "px"; g.textBaseline = "alphabetic";
  rows.forEach((r, i) => {
    let x = pad + (align === "center" ? (cw - 2 * pad - rowW[i]) / 2 : align === "right" ? cw - 2 * pad - rowW[i] : 0);
    const y = pad + i * px * lh + px * 0.84;
    for (const it of r) { g.fillStyle = it.hot ? hotColor : color; g.fillText(it.w, x, y); x += it.ww + sp; }
  });
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const w = cw * em / px, h = ch * em / px;
  const geo = new THREE.PlaneGeometry(w, h);
  if (anchor === "tl") geo.translate(w / 2, -h / 2, 0);
  if (anchor === "bl") geo.translate(w / 2, h / 2, 0);
  if (anchor === "tc") geo.translate(0, -h / 2, 0);
  if (anchor === "bc") geo.translate(0, h / 2, 0);
  const m = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false });
  m.color.setScalar(boost);
  const mesh = new THREE.Mesh(geo, m); mesh.userData = { w, h, cw, ch }; mesh.renderOrder = 5;
  return mesh;
}

/** Project a world point to screen px. */
const _v = new THREE.Vector3();
export function toPx(camera, x, y, z) { _v.set(x, y, z).project(camera); return [(_v.x * 0.5 + 0.5) * W, (-_v.y * 0.5 + 0.5) * H]; }
/** Lay a thin div between two screen points. */
export function wire2d(el, x1, y1, x2, y2) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  el.style.left = x1 + "px"; el.style.top = y1 + "px"; el.style.width = len + "px";
  el.style.transform = `rotate(${Math.atan2(y2 - y1, x2 - x1)}rad)`;
}
