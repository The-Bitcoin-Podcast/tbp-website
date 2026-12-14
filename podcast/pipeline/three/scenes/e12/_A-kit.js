// Family A (the meter): shared pieces for designer A's scenes only.
// A utility's meter board: painted boards, bakelite, enamel plates, aluminium rotor discs and number drums.
// Camera convention: fov 30 at z = 20 gives about 100 px per world unit on the z = 0 plane; the picture is lifted
// `lift` px so that world y = 0 sits at screen y = 540 - lift, clear of the captions.
import { THREE, clamp, ease, easeOut, easeIn, rnd, makeStage, W, H } from "../stage.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
export { THREE, clamp, ease, easeOut, easeIn, rnd, W, H };
export { ready, params } from "../stage.js";

export const ORANGE = "#f7931a", VERD = "#7fd1ae", PAPER = "#f5f3ee", INK = "#0f0f0f", MUTED = "#9b978d", LINE = "#2a2a28", RED = "#ff5a4a";
export const lerp = (a, b, p) => a + (b - a) * p;
export const settle = (p) => { p = clamp(p); return 1 - Math.pow(1 - p, 3) * Math.cos(p * 7.5); };  // overshoot, swing home
export const backOut = (p) => { p = clamp(p); const s = 1.7; p -= 1; return p * p * ((s + 1) * p + s) + 1; };

const css = document.createElement("style");
css.textContent = `
  .sm { position: absolute; font: 500 26px JetBrainsMono; letter-spacing: .06em; text-transform: uppercase;
    color: #b9b4a8; opacity: 0; white-space: nowrap; text-shadow: 0 2px 14px rgba(0,0,0,.95), 0 0 4px rgba(0,0,0,.9); }
  .sm.k { color: #f7931a; }
  .sm.v { color: #7fd1ae; }
  .sm.c { transform: translateX(-50%); text-align: center; }
  .sm.r { transform: translateX(-100%); text-align: right; }
`;
document.head.appendChild(css);
export function sm(text, cls, x, y) {
  const el = document.createElement("div"); el.className = "sm " + cls; el.textContent = text;
  el.style.left = x + "px"; el.style.top = y + "px"; document.body.appendChild(el); return el;
}
export const fade = (el, a) => { el.style.opacity = clamp(a); };

/** The billing office after hours: near-black green-grey, a verdigris wash low left, a little warm lamp top right. */
export function office({ fov = 30, lift = 150, bloom = [0.16, 0.5, 0.9], env = 0.3, key = 2.4, hemi = 0.5 } = {}) {
  const st = makeStage({ fov, shift: 0, bloom });
  st.camera.setViewOffset(W, H, 0, lift, W, H);
  const c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d");
  g.fillStyle = "#0b0d0c"; g.fillRect(0, 0, W, H);
  let r = g.createRadialGradient(W * 0.1, H * 1.05, 0, W * 0.1, H * 1.05, 1200);
  r.addColorStop(0, "rgba(127,209,174,0.13)"); r.addColorStop(1, "rgba(127,209,174,0)"); g.fillStyle = r; g.fillRect(0, 0, W, H);
  r = g.createRadialGradient(W * 0.92, -H * 0.1, 0, W * 0.92, -H * 0.1, 1000);
  r.addColorStop(0, "rgba(247,147,26,0.07)"); r.addColorStop(1, "rgba(247,147,26,0)"); g.fillStyle = r; g.fillRect(0, 0, W, H);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; st.scene.background = tex;
  const pm = new THREE.PMREMGenerator(st.renderer);
  st.scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  st.scene.environmentIntensity = env;
  st.hemi = new THREE.HemisphereLight("#a9c4b8", "#0a0a0a", hemi); st.scene.add(st.hemi);
  st.key = new THREE.DirectionalLight("#ffe1bd", key); st.key.position.set(-6, 9, 14); st.scene.add(st.key);
  st.rim = new THREE.PointLight(VERD, 60, 60, 2); st.rim.position.set(-12, -6, 6); st.scene.add(st.rim);
  return st;
}

export function canvas(w, h) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d");
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  return { c, g, tex, w, h };
}
export const std = (color, rough = 0.5, metal = 0, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra });
export const flat = (color, opacity = 1, extra = {}) => new THREE.MeshBasicMaterial({ color, transparent: opacity < 1, opacity, ...extra });
export function mesh(geo, mat, x = 0, y = 0, z = 0, parent) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); if (parent) parent.add(m); return m; }

/** A flat plate wu x hu world units carrying a canvas drawing (res px per unit). draw(g, w, h, res).
    lit: takes the scene's light (objects); otherwise self-lit (lettering that must stay readable). */
export function plate(wu, hu, draw, { res = 150, lit = false, transparent = false, gain = 1.25, rough = 0.55 } = {}) {
  const cv = canvas(Math.round(wu * res), Math.round(hu * res));
  if (draw) draw(cv.g, cv.w, cv.h, res);
  const mat = lit ? new THREE.MeshStandardMaterial({ map: cv.tex, roughness: rough, metalness: 0, transparent })
    : new THREE.MeshBasicMaterial({ map: cv.tex, transparent, depthWrite: !transparent });
  if (!lit) mat.color.setScalar(gain);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(wu, hu), mat);
  m.userData.cv = cv;
  m.userData.redraw = (fn) => { cv.g.clearRect(0, 0, cv.w, cv.h); (fn || draw)(cv.g, cv.w, cv.h, res); cv.tex.needsUpdate = true; };
  return m;
}

/** Largest font size (<= size) at which `text` fits maxW. font(size) returns the CSS font string. */
export function fit(g, text, font, maxW, size) {
  g.font = font(size); const w = g.measureText(text).width;
  return w > maxW ? Math.floor(size * maxW / w) : size;
}
const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%]+$/g, "");
/** Which word indices of `text` are hot: hot entries may be single words or phrases. */
export function hotSet(text, hot = []) {
  const ws = text.split(/\s+/).filter(Boolean).map(norm), out = new Set();
  for (const h of hot) {
    const hw = h.split(/\s+/).filter(Boolean).map(norm);
    for (let i = 0; i + hw.length <= ws.length; i++) if (hw.every((x, k) => ws[i + k] === x)) hw.forEach((_, k) => out.add(i + k));
  }
  return out;
}
/** Break text into lines. Returns [{words:[{w,x,ww,hot,i}], width}]. */
export function wrap(g, text, maxW, font, { hot = [], hotFont = font, gap = 0.26 } = {}) {
  const hs = hotSet(text, hot), size = parseFloat(font.match(/(\d+(\.\d+)?)px/)[1]), sp = size * gap;
  const lines = [{ words: [], width: 0 }]; let x = 0;
  text.split(/\s+/).filter(Boolean).forEach((w, i) => {
    const h = hs.has(i); g.font = h ? hotFont : font; const ww = g.measureText(w).width;
    if (x > 0 && x + ww > maxW) { lines.push({ words: [], width: 0 }); x = 0; }
    const L = lines[lines.length - 1]; L.words.push({ w, x, ww, hot: h, i }); L.width = x + ww; x += ww + sp;
  });
  return lines;
}
/** Draw wrapped lines from (x, y) (y = first baseline). shown(word, line index) may return 0..1 alpha. */
export function drawLines(g, lines, x, y, lh, font, { color = PAPER, hotColor = ORANGE, hotFont = font, shown = null, align = "left", boxW = 0 } = {}) {
  g.textAlign = "left"; g.textBaseline = "alphabetic";
  lines.forEach((L, li) => {
    const ox = align === "center" ? x + (boxW - L.width) / 2 : x;
    for (const wd of L.words) {
      const a = shown ? shown(wd, li) : 1; if (a <= 0) continue;
      g.globalAlpha = a; g.font = wd.hot ? hotFont : font; g.fillStyle = wd.hot ? hotColor : color;
      g.fillText(wd.w, ox + wd.x, y + li * lh);
    }
  });
  g.globalAlpha = 1;
}

/** Painted board wall with vertical planks. */
export function board(wu, hu, { tone = "#161b19", plank = 2.2, res = 40, seed = 1 } = {}) {
  const m = plate(wu, hu, (g, w, h) => {
    g.fillStyle = tone; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) {
      const x = rnd(i, seed) * w, y = rnd(i, seed + 1) * h, len = 40 + rnd(i, seed + 2) * 260;
      g.fillStyle = rnd(i, seed + 3) > 0.5 ? "rgba(255,255,255,0.022)" : "rgba(0,0,0,0.10)"; g.fillRect(x, y, 1.5, len);
    }
    for (let x = 0; x < w; x += plank * res) { g.fillStyle = "rgba(0,0,0,0.55)"; g.fillRect(x, 0, 3, h); g.fillStyle = "rgba(255,255,255,0.035)"; g.fillRect(x + 3, 0, 2, h); }
  }, { res, lit: true, rough: 0.92 });
  return m;
}

/** Enamel plate ground with a hairline border and four screw heads. */
export function enamel(g, w, h, { bg = "#101412", border = "rgba(127,209,174,0.55)", screws = true, r = 14, inset = 12 } = {}) {
  g.fillStyle = bg; g.beginPath(); g.roundRect(0, 0, w, h, r); g.fill();
  g.strokeStyle = border; g.lineWidth = 2.5; g.beginPath(); g.roundRect(inset, inset, w - 2 * inset, h - 2 * inset, r * 0.6); g.stroke();
  if (screws) for (const [x, y] of [[30, 30], [w - 30, 30], [30, h - 30], [w - 30, h - 30]]) {
    g.fillStyle = "#8d8a80"; g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill();
    g.strokeStyle = "#1a1a1a"; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x - 5, y - 4); g.lineTo(x + 5, y + 4); g.stroke();
  }
}

/** Aluminium rotor disc lying in the XZ plane (spin with rotation.y): brushed top, one black flag mark, a few odd ticks. */
export function rotor(r, { thick = 0.07, mark = "#111", accent = ORANGE, res = 512 } = {}) {
  const cv = canvas(res, res), g = cv.g, c = res / 2;
  g.fillStyle = "#b9bcb8"; g.beginPath(); g.arc(c, c, c, 0, 7); g.fill();
  for (let i = 0; i < 70; i++) { g.strokeStyle = `rgba(${rnd(i, 4) > 0.5 ? "255,255,255" : "40,44,42"},${0.05 + rnd(i, 5) * 0.09})`; g.lineWidth = 1 + rnd(i, 6) * 2; g.beginPath(); g.arc(c, c, c * (0.12 + 0.86 * rnd(i, 7)), 0, 7); g.stroke(); }
  g.fillStyle = mark; g.beginPath(); g.moveTo(c, c); g.arc(c, c, c * 0.995, -0.2, 0.2); g.closePath(); g.fill();           // flag
  g.fillStyle = "#b9bcb8"; g.beginPath(); g.arc(c, c, c * 0.72, 0, 7); g.fill();
  for (let i = 0; i < 70; i++) { g.strokeStyle = `rgba(${rnd(i, 14) > 0.5 ? "255,255,255" : "40,44,42"},${0.05 + rnd(i, 15) * 0.09})`; g.lineWidth = 1 + rnd(i, 16) * 2; g.beginPath(); g.arc(c, c, c * 0.72 * rnd(i, 17), 0, 7); g.stroke(); }
  for (const a of [1.3, 2.9, 3.6, 5.1]) { g.strokeStyle = "#23262a"; g.lineWidth = 5; g.beginPath(); g.moveTo(c + Math.cos(a) * c * 0.88, c + Math.sin(a) * c * 0.88); g.lineTo(c + Math.cos(a) * c * 0.99, c + Math.sin(a) * c * 0.99); g.stroke(); }
  g.fillStyle = accent; g.beginPath(); g.arc(c + Math.cos(2.2) * c * 0.55, c + Math.sin(2.2) * c * 0.55, c * 0.035, 0, 7); g.fill();
  g.fillStyle = "#2a2d2c"; g.beginPath(); g.arc(c, c, c * 0.07, 0, 7); g.fill();
  const side = canvas(512, 8); side.g.fillStyle = "#a9aca8"; side.g.fillRect(0, 0, 512, 8); side.g.fillStyle = mark; side.g.fillRect(0, 0, 32, 8);
  for (const a of [1.3, 2.9, 3.6, 5.1]) side.g.fillRect((a / 6.2832) * 512, 0, 5, 8);
  const top = new THREE.MeshStandardMaterial({ map: cv.tex, roughness: 0.38, metalness: 0.75 });
  const edge = new THREE.MeshStandardMaterial({ map: side.tex, roughness: 0.4, metalness: 0.6 });
  const grp = new THREE.Group();
  grp.add(new THREE.Mesh(new THREE.CylinderGeometry(r, r, thick, 96), [edge, top, top]));
  grp.add(mesh(new THREE.CylinderGeometry(r * 0.035, r * 0.035, thick * 14, 12), std("#6f7270", 0.35, 0.8)));
  return grp;
}

/** Number drum, axis along X. glyphs: array of strings, one per face. Show face k with drum.rotation.x = drumAngle(k, n). */
export function drum(r, width, glyphs, { font = (s) => `${s}px TBPTwelve`, fg = PAPER, bg = "#0c0c0c", cell = 256, wpx = 256, scale = 0.8, seg = 72, tick = true, colors = null, glow = 0.55 } = {}) {
  const n = glyphs.length, cv = canvas(wpx, cell * n), g = cv.g;
  g.fillStyle = bg; g.fillRect(0, 0, cv.w, cv.h);
  glyphs.forEach((s, k) => {
    const cy = (k + 0.5) * cell;
    if (tick) { g.fillStyle = "rgba(255,255,255,0.16)"; g.fillRect(0, k * cell - 1, wpx, 2); }
    if (!s) return;
    let size = cell * scale; g.font = font(size); const mw = g.measureText(s).width; if (mw > wpx * 0.86) { size *= wpx * 0.86 / mw; g.font = font(size); }
    g.fillStyle = colors ? colors[k] : fg; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, wpx / 2, cy + size * 0.04);
  });
  const pos = [], uv = [], nor = [], idx = [];
  for (let i = 0; i <= seg; i++) {
    const a = (i / seg) * Math.PI * 2, y = r * Math.sin(a), z = r * Math.cos(a);
    pos.push(-width / 2, y, z, width / 2, y, z); nor.push(0, Math.sin(a), Math.cos(a), 0, Math.sin(a), Math.cos(a)); uv.push(0, i / seg, 1, i / seg);
    if (i < seg) { const b = i * 2; idx.push(b, b + 1, b + 3, b, b + 3, b + 2); }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx);
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: cv.tex, roughness: 0.55, metalness: 0.05, side: THREE.DoubleSide, emissive: "#ffffff", emissiveMap: cv.tex, emissiveIntensity: glow }));
  m.userData.n = n;
  return m;
}
/** rotation.x that brings face k (may be fractional) of an n-face drum to the front. */
export const drumAngle = (k, n) => Math.PI * 2 * (1 - (k + 0.5) / n);

/** A soft moving glint for a pane of glass: additive streak plane. */
export function glint(wu, hu, color = "#ffffff", opacity = 0.1) {
  const cv = canvas(256, 64), g = cv.g, gr = g.createLinearGradient(0, 0, 256, 0);
  gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(0.45, "rgba(255,255,255,0.9)"); gr.addColorStop(0.55, "rgba(255,255,255,0.5)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 64);
  return new THREE.Mesh(new THREE.PlaneGeometry(wu, hu), new THREE.MeshBasicMaterial({ map: cv.tex, color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false }));
}
/** A slotted screw head facing +z. */
export function screw(r = 0.09, rot = 0.6) {
  const g = new THREE.Group();
  mesh(new THREE.CylinderGeometry(r, r * 1.1, 0.05, 20), std("#9a968a", 0.35, 0.8), 0, 0, 0, g).rotation.x = Math.PI / 2;
  const s = mesh(new THREE.BoxGeometry(r * 1.7, r * 0.22, 0.02), flat("#141414"), 0, 0, 0.03, g); s.rotation.z = rot;
  return g;
}
