// Designer A's kit for Ep 14 (the tree chart): a cloth-backed family-tree sheet lying in a dark study,
// redrawn every frame (so ink can be laid down as time passes), plus ink helpers and camera framing.
import { THREE, makeStage, clamp, rnd } from "../stage.js";

export const K = { ink: "#0f0f0f", paper: "#f5f3ee", orange: "#f7931a", cobalt: "#6f8cff", muted: "#9b978d",
  line: "#2a2a28", red: "#ff5a4a" };

const mk = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };

/** Stage with no tone mapping (true palette), a dark study backdrop and a desk under the chart. */
export function studio({ fov = 38, bloom = [0.22, 0.5, 0.86] } = {}) {
  const st = makeStage({ fov, shift: 0, bloom });
  st.renderer.toneMapping = THREE.NoToneMapping;
  const c = mk(480, 270), g = c.getContext("2d");
  g.fillStyle = "#080706"; g.fillRect(0, 0, 480, 270);
  const r = g.createRadialGradient(240, 120, 0, 240, 120, 300);
  r.addColorStop(0, "rgba(46,40,32,0.6)"); r.addColorStop(1, "rgba(8,7,6,0)");
  g.fillStyle = r; g.fillRect(0, 0, 480, 270);
  const bt = new THREE.CanvasTexture(c); bt.colorSpace = THREE.SRGBColorSpace;
  st.scene.background = bt;
  // desk: dark wood grain
  const dc = mk(1024, 1024), dg = dc.getContext("2d");
  dg.fillStyle = "#15120f"; dg.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 220; i++) {
    const lt = rnd(i, 1) < 0.5;
    dg.strokeStyle = lt ? `rgba(44,36,28,${0.2 + 0.3 * rnd(i, 2)})` : `rgba(6,5,4,${0.25 + 0.3 * rnd(i, 2)})`;
    dg.lineWidth = 1 + 4 * rnd(i, 3);
    const y = rnd(i, 4) * 1024; dg.beginPath(); dg.moveTo(0, y);
    for (let x = 0; x <= 1024; x += 32) dg.lineTo(x, y + 9 * Math.sin(x * 0.006 + i) + 4 * Math.sin(x * 0.02 + i * 2));
    dg.stroke();
  }
  const dt = new THREE.CanvasTexture(dc); dt.colorSpace = THREE.SRGBColorSpace;
  dt.wrapS = dt.wrapT = THREE.RepeatWrapping; dt.repeat.set(4, 3);
  const desk = new THREE.Mesh(new THREE.PlaneGeometry(200, 130), new THREE.MeshBasicMaterial({ map: dt, color: "#9a9088" }));
  desk.position.z = -0.8; st.scene.add(desk);
  return st;
}

/** The chart's cloth-backed paper: warm dark sheet, linen weave, grain, foxing, folds and a printed double rule. */
export function chartBase(w, h, seed = 1, tone = [40, 37, 32]) {
  const c = mk(w, h), g = c.getContext("2d");
  const id = g.createImageData(w, h), d = id.data;
  for (let y = 0, i = 0; y < h; y++) {
    const wy = (y >> 1) & 1;
    for (let x = 0; x < w; x++, i += 4) {
      let n = Math.imul(x + 17, 374761393) ^ Math.imul(y + seed * 7919, 668265263);
      n = Math.imul(n ^ (n >>> 13), 1274126177); n = ((n ^ (n >>> 16)) >>> 0) & 255;
      const v = (n - 128) * 0.045 + ((((x >> 1) & 1) ^ wy) ? 1.5 : -1.5);
      d[i] = tone[0] + v; d[i + 1] = tone[1] + v; d[i + 2] = tone[2] + v * 0.9; d[i + 3] = 255;
    }
  }
  g.putImageData(id, 0, 0);
  for (let i = 0; i < 46; i++) {      // mottling
    const x = rnd(i, seed + 1) * w, y = rnd(i, seed + 2) * h, r = 120 + 420 * rnd(i, seed + 3);
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, rnd(i, seed + 4) < 0.5 ? "rgba(255,236,200,0.035)" : "rgba(0,0,0,0.06)");
    gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  for (let i = 0; i < 80; i++) {      // foxing
    const x = rnd(i, seed + 5) * w, y = rnd(i, seed + 6) * h, r = 2 + 9 * rnd(i, seed + 7);
    g.fillStyle = `rgba(110,74,40,${0.06 + 0.1 * rnd(i, seed + 8)})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  }
  const fold = (x0, y0, x1, y1) => {   // a fold crease: a light ridge beside a dark valley
    g.lineWidth = 3; g.strokeStyle = "rgba(255,240,215,0.05)"; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
    g.lineWidth = 2; g.strokeStyle = "rgba(0,0,0,0.22)"; g.beginPath(); g.moveTo(x0 + 3, y0 + 3); g.lineTo(x1 + 3, y1 + 3); g.stroke();
  };
  fold(w / 3, 0, w / 3, h); fold((2 * w) / 3, 0, (2 * w) / 3, h); fold(0, h / 2, w, h / 2);
  g.strokeStyle = "rgba(155,151,141,0.32)"; g.lineWidth = 3; g.strokeRect(46, 46, w - 92, h - 92);
  g.lineWidth = 1.5; g.strokeRect(60, 60, w - 120, h - 120);
  return c;
}

/** A chart sheet (canvas texture on a softly curled plane). P(x,y) maps canvas px to world. */
export class Sheet {
  constructor(scene, { w = 2560, h = 1440, units = 32, seed = 1, curl = 0.3, tone } = {}) {
    Object.assign(this, { w, h, k: units / w, seed });
    this.base = chartBase(w, h, seed, tone);
    this.c = mk(w, h); this.g = this.c.getContext("2d");
    this.tex = new THREE.CanvasTexture(this.c); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 4;
    this.tex.generateMipmaps = false; this.tex.minFilter = THREE.LinearFilter;   // re-uploaded every frame: no mip chain
    const W = units, H = h * this.k;
    this.W = W; this.H = H;
    const geo = new THREE.PlaneGeometry(W, H, 64, 36);
    const p = geo.attributes.position, col = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i) / (W / 2), y = p.getY(i) / (H / 2);
      const e = Math.max(Math.abs(x), Math.abs(y));
      const lift = Math.pow(Math.max(0, e - 0.86) / 0.14, 2) * curl * (0.6 + 0.4 * Math.sin(3 * x + 2 * y + seed));
      p.setZ(i, lift + 0.05 * Math.sin(x * 2.3 + seed) * Math.cos(y * 1.7));
      const s = 1 - 0.3 * (lift / Math.max(curl, 1e-3));
      col.set([s, s, s], i * 3);
    }
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    this.mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: this.tex, vertexColors: true }));
    scene.add(this.mesh);
    // soft shadow on the desk
    const sc = mk(512, 512), sg = sc.getContext("2d");
    sg.filter = "blur(26px)"; sg.fillStyle = "rgba(0,0,0,0.85)"; sg.fillRect(60, 60, 392, 392);
    const st = new THREE.CanvasTexture(sc);
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(W * 1.28, H * 1.32), new THREE.MeshBasicMaterial({ map: st, transparent: true, depthWrite: false }));
    sh.position.set(0.5, -0.6, -0.7); scene.add(sh);
  }
  P(x, y, z = 0) { return new THREE.Vector3((x - this.w / 2) * this.k, (this.h / 2 - y) * this.k, z); }
  /** Start a frame: paper plus a lamp pool centred at (lx, ly). Returns the 2D context. */
  begin(lx = this.w / 2, ly = this.h / 2, lr = this.w * 0.62) {
    const g = this.g;
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = "source-over"; g.filter = "none";
    g.setLineDash([]); g.textAlign = "left"; g.textBaseline = "alphabetic";
    g.drawImage(this.base, 0, 0);
    g.globalCompositeOperation = "multiply";
    let r = g.createRadialGradient(lx, ly, lr * 0.12, lx, ly, lr);
    r.addColorStop(0, "#ffffff"); r.addColorStop(1, "#5e5a54");
    g.fillStyle = r; g.fillRect(0, 0, this.w, this.h);
    g.globalCompositeOperation = "lighter";
    r = g.createRadialGradient(lx, ly, 0, lx, ly, lr * 0.7);
    r.addColorStop(0, "rgba(40,32,22,0.55)"); r.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = r; g.fillRect(0, 0, this.w, this.h);
    g.globalCompositeOperation = "source-over";
    return g;
  }
  end() { this.tex.needsUpdate = true; }
}

/** Draw the first fraction p of a polyline; returns the pen tip [x, y]. */
export function ink(g, pts, p, { color = K.cobalt, width = 4, alpha = 1, dash = null } = {}) {
  if (p <= 0) return pts[0].slice();
  const seg = []; let L = 0;
  for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; }
  let rem = clamp(p) * L, tip = pts[0].slice();
  g.save(); g.globalAlpha *= alpha; g.strokeStyle = color; g.lineWidth = width; g.lineCap = "round"; g.lineJoin = "round";
  if (dash) g.setLineDash(dash);
  g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length && rem > 0; i++) {
    const f = Math.min(1, rem / seg[i - 1]);
    tip = [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f];
    g.lineTo(tip[0], tip[1]); rem -= seg[i - 1];
  }
  g.stroke(); g.restore();
  return tip;
}
export const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
/** Tree-chart connector: down from (x1,y1), across, down to (x2,y2). */
export const elbow = (x1, y1, x2, y2, m = 0.5) => { const ym = y1 + (y2 - y1) * m; return [[x1, y1], [x1, ym], [x2, ym], [x2, y2]]; };
/** Sideways connector: across from (x1,y1), down/up, across to (x2,y2). */
export const elbowH = (x1, y1, x2, y2, m = 0.5) => { const xm = x1 + (x2 - x1) * m; return [[x1, y1], [xm, y1], [xm, y2], [x2, y2]]; };
export const arcPts = (cx, cy, r, a0, a1, n = 64) => Array.from({ length: n + 1 }, (_, i) => {
  const a = a0 + ((a1 - a0) * i) / n; return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; });

/** Illegible hand-written line (a name nobody needs to read): wavy strokes with pen lifts. */
export function scribble(g, x, y, w, seed, { color = K.muted, alpha = 0.45, width = 2.4, amp = 7 } = {}) {
  g.save(); g.globalAlpha *= alpha; g.strokeStyle = color; g.lineWidth = width; g.lineCap = "round";
  let cx = x, k = 0;
  while (cx < x + w - 20) {
    const ww = Math.min(40 + 90 * rnd(seed, k), x + w - cx);
    g.beginPath();
    for (let s = 0; s <= ww; s += 6) {
      const yy = y + amp * Math.sin(s * 0.32 + seed + k) * (0.5 + 0.5 * Math.sin(s * 0.07 + k)) - amp * 0.6 * rnd(seed, k + s);
      s === 0 ? g.moveTo(cx + s, yy) : g.lineTo(cx + s, yy);
    }
    g.stroke(); cx += ww + 18 + 10 * rnd(seed, k + 50); k++;
  }
  g.restore();
}
/** A faded entry on the chart: a box with two illegible lines. */
export function ghostBox(g, x, y, w, h, seed, { alpha = 0.4, color = K.muted, width = 2.5, lines = 2 } = {}) {
  g.save(); g.globalAlpha *= alpha; g.strokeStyle = color; g.lineWidth = width; g.strokeRect(x, y, w, h); g.restore();
  for (let i = 0; i < lines; i++) scribble(g, x + 18, y + (h * (i + 1)) / (lines + 1) + 4, w * (i ? 0.55 : 0.8) - 18, seed * 13 + i, { alpha: alpha * 0.9, color, width: 2 });
}
/** A run of faded entries joined by lines (a lineage) along a straight path. */
export function ghostChain(g, x0, y0, dx, dy, n, seed, { bw = 240, bh = 100, alpha = 0.35 } = {}) {
  for (let i = 0; i < n; i++) {
    const x = x0 + dx * i, y = y0 + dy * i;
    ghostBox(g, x - bw / 2, y - bh / 2, bw, bh, seed + i, { alpha });
    if (i < n - 1) {
      const vert = Math.abs(dy) > Math.abs(dx);
      const a = vert ? [x, y + Math.sign(dy) * bh / 2] : [x + Math.sign(dx) * bw / 2, y];
      const b = vert ? [x + dx, y + dy - Math.sign(dy) * bh / 2] : [x + dx - Math.sign(dx) * bw / 2, y + dy];
      ink(g, vert ? elbow(a[0], a[1], b[0], b[1]) : elbowH(a[0], a[1], b[0], b[1]), 1, { color: K.muted, width: 2.5, alpha: alpha * 0.9 });
    }
  }
}
/** The pen nib's wet glow. */
export function nib(g, x, y, a = 1, color = "247,147,26") {
  if (a <= 0) return;
  const r = g.createRadialGradient(x, y, 0, x, y, 26);
  r.addColorStop(0, `rgba(255,236,200,${0.9 * a})`); r.addColorStop(0.25, `rgba(${color},${0.6 * a})`); r.addColorStop(1, `rgba(${color},0)`);
  g.fillStyle = r; g.fillRect(x - 26, y - 26, 52, 52);
}
export const font = (size, fam = "TBPTwelve", weight = "") => `${weight} ${size}px ${fam}`.trim();
/** Largest size <= size at which text fits maxW. */
export function fit(g, text, size, maxW, fam = "TBPTwelve", weight = "") {
  g.font = font(size, fam, weight); const w = g.measureText(text).width;
  return w > maxW ? Math.floor((size * maxW) / w) : size;
}
/** Word-wrap text into lines; each word knows its x, width and whether it is hot (exact match). */
export function wrap(g, text, { size, fam = "TBPTwelve", weight = "", maxW = 1e9, lh = 1.12, hot = [] }) {
  g.font = font(size, fam, weight);
  const hs = new Set(hot), sp = g.measureText(" ").width, lines = [[]]; let x = 0;
  for (const w of text.split(/\s+/).filter(Boolean)) {
    const ww = g.measureText(w).width;
    if (x > 0 && x + ww > maxW) { lines.push([]); x = 0; }
    lines[lines.length - 1].push({ w, x, width: ww, hot: hs.has(w) }); x += ww + sp;
  }
  return { font: g.font, size, lh: size * lh,
    lines: lines.map((ws, i) => ({ words: ws, y: i * size * lh, width: ws.length ? ws[ws.length - 1].x + ws[ws.length - 1].width : 0 })) };
}
/** Draw wrapped words at (x, y) = first baseline. align: left | center | right per line. */
export function words(g, L, x, y, { color = K.paper, hotColor = K.orange, align = "left", alpha = 1 } = {}) {
  g.save(); g.font = L.font; g.globalAlpha *= alpha; g.textAlign = "left";
  for (const ln of L.lines) {
    const ox = align === "center" ? -ln.width / 2 : align === "right" ? -ln.width : 0;
    for (const w of ln.words) { g.fillStyle = w.hot ? hotColor : color; g.fillText(w.w, x + ox + w.x, y + ln.y); }
  }
  g.restore();
}
export function label(g, text, x, y, { size = 30, fam = "JetBrainsMono", weight = "500", color = K.muted, align = "left", alpha = 1, upper = true, track = 0.06 } = {}) {
  g.save(); g.font = font(size, fam, weight); g.fillStyle = color; g.globalAlpha *= alpha; g.textAlign = align;
  if ("letterSpacing" in g) g.letterSpacing = `${track * size}px`;
  g.fillText(upper ? text.toUpperCase() : text, x, y); g.restore();
}

/** Aim the camera at canvas point (cx, cy) of the sheet from distance d; yaw/pitch swing it, roll tilts the frame. */
export function frame(camera, sheet, cx, cy, d, { yaw = 0, pitch = 0, roll = 0 } = {}) {
  const t = sheet.P(cx, cy);
  camera.position.set(t.x + d * Math.sin(yaw) * Math.cos(pitch), t.y - d * Math.sin(pitch), d * Math.cos(yaw) * Math.cos(pitch));
  camera.up.set(Math.sin(roll), Math.cos(roll), 0);
  camera.lookAt(t);
}
