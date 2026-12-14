// Family B (Ep 6): fight posters and the tale of the tape. Paper, brick, hard light.
// Technique helpers only: every scene builds its own composition.
import { THREE, rnd, W, H, makeStage } from "../stage.js";

export const P = { ink: "#0f0f0f", paper: "#f5f3ee", orange: "#f7931a", crimson: "#ff3b5c", muted: "#9b978d", line: "#2a2a28" };
export const U = 200;                       // texture px per world unit
export const MONO = "JetBrainsMono", DISP = "TBPTwelve", SANS = "InterTight";

/** Stage with the picture lifted (so the subject sits above the caption zone) and a night-black backdrop. */
export function stageB({ fov = 38, lift = 0.15, bloom = [0.12, 0.5, 0.9], bg = "#060606" } = {}) {
  const s = makeStage({ fov, shift: 0, bloom });
  s.camera.setViewOffset(W, H, 0, H * lift, W, H);
  s.scene.background = new THREE.Color(bg);
  s.renderer.localClippingEnabled = true;
  return s;
}

export function canvasTex(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d"); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

/** A night brick wall (tiling texture, also used as its own bump). */
export function brickWall(scene, { w = 48, h = 28, z = 0, seed = 1, tint = 1, brick = 0.6, y = 0 } = {}) {
  const cw = 2016, ch = 1024, bw = 96, bh = 32;
  const map = canvasTex(cw, ch, (g) => {
    g.fillStyle = "#060505"; g.fillRect(0, 0, cw, ch);
    for (let row = 0; row < ch / bh; row++) {
      const off = (row % 2) * bw / 2;
      for (let x = -off; x < cw; x += bw) {
        const k = (Math.round((x + off) / bw) % 21) + row * 31;
        const a = rnd(k, seed), b = rnd(k, seed + 5), c = rnd(k, seed + 9);
        const L = (30 + a * 22) * tint, warm = b > 0.8 ? 18 : b > 0.5 ? 8 : 2;
        g.fillStyle = `rgb(${(L + warm + 6) | 0},${L | 0},${(L - 3) | 0})`;
        g.fillRect(x + 2, row * bh + 2, bw - 4, bh - 4);
        g.fillStyle = `rgba(0,0,0,${0.10 + 0.22 * c})`; g.fillRect(x + 2, row * bh + bh * 0.55, bw - 4, bh * 0.45 - 2);
        g.fillStyle = `rgba(255,240,220,${0.03 + 0.05 * c})`; g.fillRect(x + 2, row * bh + 2, bw - 4, 2);
      }
    }
    for (let i = 0; i < 5000; i++) {
      g.fillStyle = `rgba(0,0,0,${0.18 * rnd(i, seed + 20)})`;
      g.fillRect(rnd(i, seed + 21) * cw, rnd(i, seed + 22) * ch, 2 + rnd(i, seed + 23) * 4, 1 + rnd(i, seed + 24) * 2);
    }
  });
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(w / (21 * brick), h / (32 * brick / 3));
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
    new THREE.MeshStandardMaterial({ map, bumpMap: map, bumpScale: 1.6, roughness: 0.96, metalness: 0 }));
  mesh.position.set(0, y, z);
  scene.add(mesh);
  return mesh;
}

/** Paper stock (or dark stock) fill with fibres, foxed edges and fold lines. */
export function paper(g, w, h, { base = P.paper, seed = 3, age = 0.4, dark = false, folds = 2 } = {}) {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  const n = Math.min(7000, (w * h / 420) | 0);
  for (let i = 0; i < n; i++) {
    g.fillStyle = dark ? `rgba(255,240,220,${0.015 + 0.03 * rnd(i, seed)})` : `rgba(70,55,35,${0.03 + 0.06 * rnd(i, seed)})`;
    g.fillRect(rnd(i, seed + 1) * w, rnd(i, seed + 2) * h, 1 + rnd(i, seed + 3) * 3, 1);
  }
  const m = Math.min(w, h), gr = g.createRadialGradient(w / 2, h / 2, m * 0.3, w / 2, h / 2, Math.hypot(w, h) / 2);
  gr.addColorStop(0, "rgba(0,0,0,0)");
  gr.addColorStop(1, dark ? `rgba(0,0,0,${0.5 * age})` : `rgba(95,62,28,${0.38 * age})`);
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < folds; i++) {
    const yy = h * ((i + 1) / (folds + 1) + 0.04 * (rnd(i, seed + 8) - 0.5));
    g.strokeStyle = dark ? "rgba(255,255,255,0.05)" : "rgba(60,45,30,0.10)"; g.lineWidth = 2;
    g.beginPath(); g.moveTo(0, yy); g.lineTo(w, yy + (rnd(i, seed + 9) - 0.5) * 16); g.stroke();
  }
}

/** Break up printed ink with specks of the stock colour (a worn impression). */
export function distress(g, w, h, color = P.paper, n = 1400, seed = 11) {
  g.fillStyle = color;
  for (let i = 0; i < n; i++) {
    g.globalAlpha = 0.25 + 0.5 * rnd(i, seed);
    g.fillRect(rnd(i, seed + 1) * w, rnd(i, seed + 2) * h, 1 + rnd(i, seed + 3) * 2.5, 1 + rnd(i, seed + 4) * 1.5);
  }
  g.globalAlpha = 1;
}

export const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%]+$/g, "");
const fontStr = (weight, size, font) => `${weight} ${size}px ${font}, InterTight`.trim();

/** Largest size (<= max) at which every given line fits maxW. */
export function fitSize(g, lines, { font = DISP, weight = "", maxW = 1000, max = 200, track = 0 } = {}) {
  g.font = fontStr(weight, 100, font); g.letterSpacing = `${track * 100 / max}px`;
  let widest = 1;
  for (const l of [].concat(lines)) widest = Math.max(widest, g.measureText(l).width);
  g.letterSpacing = "0px";
  return Math.min(max, Math.floor(100 * maxW / widest));
}

/** Wrap (or honour \n) and draw words; hot words in orange, or as ink on an orange bar. Returns word boxes. */
export function typeset(g, text, o = {}) {
  const { x = 0, y = 0, maxW = 1e5, size = 100, font = DISP, weight = "", lh = 1.08, align = "left", hot = [],
    measure = false, track = 0 } = o;
  const f = fontStr(weight, size, font);
  g.font = f; g.letterSpacing = `${track}px`; g.textBaseline = "alphabetic"; g.textAlign = "left";
  const hs = new Set(hot.map(norm));
  const sp = g.measureText(" ").width;
  const toks = text.replace(/\n/g, " \n ").split(/ +/).filter(Boolean);
  const lines = [[]]; let cur = 0;
  for (const t of toks) {
    if (t === "\n") { lines.push([]); cur = 0; continue; }
    const wd = { t, w: g.measureText(t).width, hot: hs.has(norm(t)) };
    const L = lines[lines.length - 1], add = (L.length ? sp : 0) + wd.w;
    if (L.length && cur + add > maxW) { lines.push([wd]); cur = wd.w; } else { L.push(wd); cur += add; }
  }
  const boxes = []; let yy = y + size * 0.8, widest = 0;
  lines.forEach((L, li) => {
    const lw = L.reduce((a, wd) => a + wd.w, 0) + sp * Math.max(0, L.length - 1); widest = Math.max(widest, lw);
    let xx = align === "center" ? x + (maxW - lw) / 2 : align === "right" ? x + maxW - lw : x;
    for (const wd of L) { boxes.push({ ...wd, x: xx, y: yy, line: li, size, font: f, track }); xx += wd.w + sp; }
    yy += size * lh;
  });
  const out = { boxes, lines: lines.length, bottom: y + size * lh * (lines.length - 1) + size, widest };
  if (!measure) boxes.forEach((b) => drawWord(g, b, o));
  g.letterSpacing = "0px";
  return out;
}
export function drawWord(g, b, { color = P.ink, hotColor = P.orange, bar = false, barInk = P.ink } = {}) {
  g.font = b.font; g.letterSpacing = `${b.track || 0}px`; g.textBaseline = "alphabetic"; g.textAlign = "left";
  if (b.hot && bar) {
    g.fillStyle = hotColor; g.fillRect(b.x - b.size * 0.07, b.y - b.size * 0.82, b.w + b.size * 0.14, b.size * 1.0);
    g.fillStyle = barInk;
  } else g.fillStyle = b.hot ? hotColor : color;
  g.fillText(b.t, b.x, b.y);
  g.letterSpacing = "0px";
}
/** One small-caps mono label. */
export function label(g, text, x, y, { size = 38, color = P.muted, align = "left", weight = "500", track = 2, font = MONO } = {}) {
  g.font = fontStr(weight, size, font); g.letterSpacing = `${track}px`; g.textBaseline = "alphabetic";
  g.textAlign = align; g.fillStyle = color; g.fillText(text.toUpperCase(), x, y);
  const w = g.measureText(text.toUpperCase()).width;
  g.letterSpacing = "0px"; g.textAlign = "left";
  return w;
}

/** A jagged outline path (torn sheet) inset by `m`; call g.clip() or g.fill() after. */
export function tornPath(g, w, h, { m = 6, amp = 7, step = 26, seed = 5, sides = "tblr" } = {}) {
  const j = (i, k) => (rnd(i, seed + k) - 0.5) * 2 * amp;
  g.beginPath();
  const T = sides.includes("t"), B = sides.includes("b"), Lf = sides.includes("l"), R = sides.includes("r");
  g.moveTo(m, m);
  for (let x = m; x <= w - m; x += step) g.lineTo(x, m + (T ? j(x, 1) : 0));
  g.lineTo(w - m, m);
  for (let y = m; y <= h - m; y += step) g.lineTo(w - m + (R ? j(y, 2) : 0), y);
  g.lineTo(w - m, h - m);
  for (let x = w - m; x >= m; x -= step) g.lineTo(x, h - m + (B ? j(x, 3) : 0));
  g.lineTo(m, h - m);
  for (let y = h - m; y >= m; y -= step) g.lineTo(m + (Lf ? j(y, 4) : 0), y);
  g.closePath();
}

/** A sheet of printed stock: a lit plane whose canvas you draw. mesh.redraw(fn) repaints it. */
export function bill(wu, hu, draw, { res = U, alpha = false, rough = 0.93, seg = 1 } = {}) {
  const cw = Math.round(wu * res), ch = Math.round(hu * res);
  const c = document.createElement("canvas"); c.width = cw; c.height = ch;
  const g = c.getContext("2d"); draw(g, cw, ch);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: rough, metalness: 0, side: THREE.DoubleSide,
    transparent: false, alphaTest: alpha ? 0.5 : 0 });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(wu, hu, seg, seg), mat);
  mesh.redraw = (fn) => { fn(g, cw, ch); tex.needsUpdate = true; };
  return mesh;
}

/** Hard key light plus a little fill. */
export function rig(scene, { amb = 0.5, pos = [0, 8, 9], at = [0, 0, 0], power = 5, angle = 0.6, pen = 0.6, color = "#fff3e0" } = {}) {
  const a = new THREE.AmbientLight("#ffffff", amb); scene.add(a);
  const s = new THREE.SpotLight(color, power, 0, angle, pen, 0);
  s.position.set(...pos); s.target.position.set(...at); scene.add(s, s.target);
  return { amb: a, spot: s };
}

/** A visible shaft of light: apex at `from`, pointing at `to`. Returns the mesh (use aim() to move it). */
export function haze(scene, len = 12, radius = 3, opacity = 0.06, color = "#fff1dc") {
  const geo = new THREE.ConeGeometry(radius, len, 40, 1, true);
  geo.translate(0, -len / 2, 0); geo.rotateX(-Math.PI / 2);
  const alpha = canvasTex(8, 128, (g) => {
    const gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, "#fff"); gr.addColorStop(1, "#000");
    g.fillStyle = gr; g.fillRect(0, 0, 8, 128);
  });
  const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity, alphaMap: alpha,
    blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  mesh.aim = (from, to) => { mesh.position.copy(from); mesh.lookAt(to); };
  scene.add(mesh);
  return mesh;
}

export const std = (color, rough = 0.7, metal = 0) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });
export const box = (w, h, d, mat) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
export const rod = (r, len, mat, seg = 16) => new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, seg), mat);
