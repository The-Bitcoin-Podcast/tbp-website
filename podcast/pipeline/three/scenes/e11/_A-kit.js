// Family A (the departure board) helpers for Ep 11: the station at night, a pixel-true camera rig,
// split-flap cells, a 5x7 dot font, enamel plates. World units are screen px / 100 on the z = 0 plane.
import { THREE, W, H, clamp, rnd, makeStage } from "../stage.js";

export const IVORY = "#ffe9b0", ORANGE = "#f7931a", PAPER = "#f5f3ee", MUTED = "#9b978d", INK = "#0f0f0f";
export const DISPLAY = "TBPTwelve", MONO = "JetBrainsMono", SANS = "InterTight";
export const rad = THREE.MathUtils.degToRad;
export const lerp = (a, b, p) => a + (b - a) * p;
export const back = (p, s = 1.6) => { p = clamp(p); const q = p - 1; return 1 + q * q * ((s + 1) * q + s); };
export const P = (x, y, z = 0) => new THREE.Vector3((x - 960) / 100, (540 - y) / 100, z);

export async function fonts() {
  for (const f of ["64px TBPTwelve", "64px TBPTwelveCut", "800 64px InterTight", "700 64px InterTight",
    "500 26px JetBrainsMono", "700 26px JetBrainsMono"]) await document.fonts.load(f);
}

export function tex(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d"); if (draw) draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.g = g; t.cv = c;
  return t;
}

/** The station at night: ink, a lamp-ivory wash, the faint ribs of a train shed. */
export function night({ fov = 30, bloom = [0.3, 0.5, 0.82], glow = [0.5, -0.08, 0.13], ember = [0.05, 1.1, 0.06], vault = [0.5, 0.46] } = {}) {
  const st = makeStage({ fov, shift: 0, bloom });
  st.scene.background = tex(W, H, (g) => {
    g.fillStyle = "#0a0a0b"; g.fillRect(0, 0, W, H);
    const blob = (x, y, r, c, a) => { const q = g.createRadialGradient(x, y, 0, x, y, r);
      q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(0, 0, W, H); };
    blob(W * glow[0], H * glow[1], 1250, "255,233,176", glow[2]);
    blob(W * ember[0], H * ember[1], 900, "247,147,26", ember[2]);
    if (vault) {
      const vx = W * vault[0], vy = H * vault[1]; g.lineWidth = 2;
      for (let i = 0; i < 9; i++) {
        const r = 150 * Math.pow(1.42, i); g.strokeStyle = `rgba(255,233,176,${0.022 + 0.004 * i})`;
        g.beginPath(); g.ellipse(vx, vy, r, r * 0.62, 0, Math.PI, 2 * Math.PI); g.stroke();
        g.beginPath(); g.moveTo(vx - r, vy); g.lineTo(vx - r, vy + r * 0.5); g.moveTo(vx + r, vy); g.lineTo(vx + r, vy + r * 0.5); g.stroke();
      }
      g.strokeStyle = "rgba(255,233,176,0.022)";
      for (let i = 1; i < 12; i++) { const a = Math.PI + (i / 12) * Math.PI; g.beginPath();
        g.moveTo(vx + 150 * Math.cos(a), vy + 93 * Math.sin(a)); g.lineTo(vx + 3200 * Math.cos(a), vy + 1984 * Math.sin(a)); g.stroke(); }
    }
  });
  return st;
}

/** Camera: look at screen point (x, y) on plane z from yaw/pitch degrees, k px per unit there, shown at (cx, cy). */
const _t = new THREE.Vector3();
export function rig(camera, o) {
  const { x = 960, y = 540, z = 0, yaw = 0, pitch = 0, k = 100, roll = 0 } = o; const cx = o.cx ?? x, cy = o.cy ?? y;
  const d = (H / k) / (2 * Math.tan(rad(camera.fov / 2)));
  _t.set((x - 960) / 100, (540 - y) / 100, z);
  const a = rad(yaw), b = rad(pitch);
  camera.position.set(_t.x + d * Math.sin(a) * Math.cos(b), _t.y + d * Math.sin(b), _t.z + d * Math.cos(a) * Math.cos(b));
  camera.up.set(Math.sin(rad(roll)), Math.cos(rad(roll)), 0);
  camera.lookAt(_t);
  camera.setViewOffset(W, H, 960 - cx, 540 - cy, W, H);
}

export function lights(scene, { amb = 0.55, key = [-5, 7, 9], keyI = 2.0, lamp = null } = {}) {
  scene.add(new THREE.AmbientLight("#fff3d6", amb));
  const d = new THREE.DirectionalLight("#fff0cf", keyI); d.position.set(...key); scene.add(d);
  let p = null;
  if (lamp) { p = new THREE.PointLight(IVORY, lamp[3] ?? 60, 60, 1.6); p.position.set(lamp[0], lamp[1], lamp[2]); scene.add(p); }
  return { key: d, lamp: p };
}
export const steel = (c = "#1c1c1b", r = 0.55, m = 0.3) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
export const glowMat = (c = IVORY, k = 1.8) => { const m = new THREE.MeshBasicMaterial({ color: c }); m.color.multiplyScalar(k); return m; };

/** Place a mesh by its top-left corner in screen px. */
export function at(mesh, x0, y0, wpx, hpx, z = 0) {
  mesh.position.set((x0 + wpx / 2 - 960) / 100, (540 - (y0 + hpx / 2)) / 100, z); return mesh;
}
export function face(texture, wpx, hpx, { x = 0, y = 0, z = 0, bright = 1, transparent = false, add = false, opacity = 1 } = {}) {
  const m = new THREE.MeshBasicMaterial({ map: texture, transparent: transparent || add, opacity, depthWrite: !add,
    blending: add ? THREE.AdditiveBlending : THREE.NormalBlending });
  m.color.setScalar(bright);
  const mesh = at(new THREE.Mesh(new THREE.PlaneGeometry(wpx / 100, hpx / 100), m), x, y, wpx, hpx, z);
  mesh.userData = { w: wpx, h: hpx }; return mesh;
}
export function box(x0, y0, wpx, hpx, depth, mat, z = 0) {
  return at(new THREE.Mesh(new THREE.BoxGeometry(wpx / 100, hpx / 100, depth), mat), x0, y0, wpx, hpx, z);
}
export function rod(x, y0, y1, r = 0.05, mat = steel("#222220"), z = 0) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, Math.abs(y1 - y0) / 100, 10), mat);
  m.position.set((x - 960) / 100, (540 - (y0 + y1) / 2) / 100, z); return m;
}

// ---- text into canvases -------------------------------------------------------------------------
const fstr = (s, font, weight) => `${weight || ""} ${s}px ${font}`.trim();
/** The display face has no tilde: draw one in its own cut-cornered monoline. */
function tilde(g, x, y, s) {
  g.save(); g.lineWidth = 0.12 * s; g.lineJoin = "bevel"; g.lineCap = "butt"; g.strokeStyle = g.fillStyle;
  g.beginPath(); g.moveTo(x + 0.06 * s, y - 0.27 * s); g.lineTo(x + 0.21 * s, y - 0.44 * s);
  g.lineTo(x + 0.43 * s, y - 0.28 * s); g.lineTo(x + 0.58 * s, y - 0.45 * s); g.stroke(); g.restore();
}
export function tw(g, text, s, { font = DISPLAY, weight = "", ls = 0 } = {}) {
  g.font = fstr(s, font, weight); g.letterSpacing = `${ls}px`;
  let w = 0; for (const part of String(text).split(/(~)/)) w += part === "~" && font === DISPLAY ? 0.66 * s : g.measureText(part).width;
  return w;
}
export function dt(g, text, x, y, s, { font = DISPLAY, weight = "", color = PAPER, ls = 0 } = {}) {
  g.font = fstr(s, font, weight); g.letterSpacing = `${ls}px`; g.fillStyle = color; g.textAlign = "left"; g.textBaseline = "alphabetic";
  for (const part of String(text).split(/(~)/)) {
    if (part === "~" && font === DISPLAY) { tilde(g, x, y, s); x += 0.66 * s; }
    else { g.fillText(part, x, y); x += g.measureText(part).width; }
  }
  return x;
}
/** segs: string or [[text, color], ...]. Draws left/centre aligned in [x, x+w], shrinking to fit. Returns size used. */
export function line(g, segs, x, y, w, s, { font = DISPLAY, weight = "", color = PAPER, ls = 0, align = "left" } = {}) {
  if (typeof segs === "string") segs = [[segs, color]];
  const all = segs.map((q) => q[0]).join("");
  let width = tw(g, all, s, { font, weight, ls });
  if (width > w) { s = s * w / width; width = w; }
  let cx = align === "center" ? x + (w - width) / 2 : align === "right" ? x + w - width : x;
  for (const [txt, col] of segs) cx = dt(g, txt, cx, y, s, { font, weight, color: col || color, ls });
  return s;
}

/**
 * An enamel plate with lines of lettering. lines: [{ t, s, font, weight, color, ls }], sizes in screen px.
 * Returns a Mesh sized w x h px (userData.w/h); place it with at().
 */
export function plate(lines, { w = null, padX = 26, padY = 16, gap = 10, bg = "#131312", border = "rgba(255,233,176,.32)",
  rivets = false, align = "left", ss = 2, bright = 1.15, lit = false } = {}) {
  const probe = document.createElement("canvas").getContext("2d");
  if (!w) w = Math.ceil(Math.max(...lines.map((l) => tw(probe, typeof l.t === "string" ? l.t : l.t.map((q) => q[0]).join(""), l.s, l))) + 2 * padX);
  const lh = (l) => l.s * (l.font === SANS ? 1.12 : 1.02);
  const h = Math.ceil(lines.reduce((a, l) => a + lh(l), 0) + gap * (lines.length - 1) + 2 * padY);
  const T = tex(w * ss, h * ss, (g) => {
    g.scale(ss, ss);
    if (bg) { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, "#191918"); q.addColorStop(1, bg);
      g.fillStyle = q; g.beginPath(); g.roundRect(0, 0, w, h, 5); g.fill(); } else g.clearRect(0, 0, w, h);
    if (border) { g.strokeStyle = border; g.lineWidth = 1.5; g.beginPath(); g.roundRect(5, 5, w - 10, h - 10, 3); g.stroke(); }
    if (rivets) { g.fillStyle = "rgba(255,233,176,.5)"; for (const [rx, ry] of [[14, 14], [w - 14, 14], [14, h - 14], [w - 14, h - 14]]) { g.beginPath(); g.arc(rx, ry, 3, 0, 7); g.fill(); } }
    let y = padY;
    for (const l of lines) { const asc = l.s * (l.font === SANS ? 0.86 : l.font === MONO ? 0.82 : 0.8);
      line(g, l.t, padX, y + asc, w - 2 * padX, l.s, { ...l, align: l.align || align }); y += lh(l) + gap; }
  });
  const mat = lit
    ? new THREE.MeshStandardMaterial({ map: T, emissiveMap: T, emissive: "#ffffff", emissiveIntensity: 0.62, roughness: 0.42, metalness: 0.1, transparent: !bg })
    : new THREE.MeshBasicMaterial({ map: T, transparent: !bg });
  if (!lit) mat.color.setScalar(bright);
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w / 100, h / 100), mat); mesh.userData = { w, h };
  return mesh;
}

// ---- split-flap cells drawn into a canvas --------------------------------------------------------
const ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
export class Flaps {
  constructor({ cw = 116, ch = 148, gap = 8, size = null, abc = ABC, dim = "#cfc9b8" } = {}) {
    Object.assign(this, { cw, ch, gap, abc, dim }); this.size = size || ch * 0.93; this.cells = []; this.sp = new Map();
  }
  sprite(c, col) {
    const key = c + col; let s = this.sp.get(key);
    if (!s) {
      s = document.createElement("canvas"); s.width = this.cw; s.height = this.ch; const g = s.getContext("2d");
      const q = g.createLinearGradient(0, 0, 0, this.ch);
      q.addColorStop(0, "#2c2c29"); q.addColorStop(0.5, "#232321"); q.addColorStop(0.5, "#1b1b19"); q.addColorStop(1, "#242422");
      g.fillStyle = q; g.beginPath(); g.roundRect(0, 0, this.cw, this.ch, 7); g.fill();
      if (c !== " ") { const w = tw(g, c, this.size), sc = Math.min(1, (this.cw - 12) / w);
        g.save(); g.translate(this.cw / 2, this.ch / 2 + 0.36 * this.size); g.scale(sc, 1); dt(g, c, -w / 2, 0, this.size, { color: col }); g.restore(); }
      this.sp.set(key, s);
    }
    return s;
  }
  /** A row of cells that clatter over to `text`; the cell at column i settles at T + i*stagger. */
  row(text, x, y, { T = 1, stagger = 0.04, n = 6, color = IVORY, hot = null, hotColor = ORANGE, fd = 0.07, cols = 0, jitter = 4 } = {}) {
    const out = [], L = Math.max(cols, text.length);
    for (let i = 0; i < L; i++) {
      const c = text[i] || " ", k = this.cells.length, cell = { x: x + i * (this.cw + this.gap), y, k, stages: [] };
      if (c !== " ") cell.stages.push({ ch: c, color: hot && hot(i, c) ? hotColor : color, T: T + i * stagger, n: n + Math.floor(rnd(k, 5) * jitter), fd });
      this.cells.push(cell); out.push(cell);
    }
    return out;
  }
  mid(c, s, k) { return this.abc[Math.floor(rnd(c.k * 13 + k, s.T * 7 + 3) * this.abc.length)]; }
  state(c, t) {
    let prev = " ", pc = this.dim;
    for (const s of c.stages) {
      const t0 = s.T - s.n * s.fd; if (t < t0) break;
      const u = (t - t0) / s.fd;
      if (u < s.n) { const k = Math.floor(u), last = k + 1 === s.n;
        return { a: k === 0 ? prev : this.mid(c, s, k), ca: k === 0 ? pc : this.dim, b: last ? s.ch : this.mid(c, s, k + 1), cb: last ? s.color : this.dim, p: u - k }; }
      prev = s.ch; pc = s.color;
    }
    return { a: prev, ca: pc, p: -1 };
  }
  draw(g, t) {
    const { cw, ch } = this, h2 = ch / 2;
    for (const c of this.cells) {
      const st = this.state(c, t), A = this.sprite(st.a, st.ca), { x, y } = c;
      if (st.p < 0) g.drawImage(A, x, y);
      else {
        const B = this.sprite(st.b, st.cb);
        g.drawImage(B, 0, 0, cw, h2, x, y, cw, h2); g.drawImage(A, 0, h2, cw, h2, x, y + h2, cw, h2);
        if (st.p < 0.5) { const s = Math.cos(st.p * Math.PI);
          g.drawImage(A, 0, 0, cw, h2, x, y + h2 * (1 - s), cw, h2 * s); g.fillStyle = `rgba(0,0,0,${0.55 * (1 - s)})`; g.fillRect(x, y + h2 * (1 - s), cw, h2 * s); }
        else { const s = -Math.cos(st.p * Math.PI);
          g.drawImage(B, 0, h2, cw, h2, x, y + h2, cw, h2 * s); g.fillStyle = `rgba(255,255,255,${0.1 * (1 - s)})`; g.fillRect(x, y + h2, cw, h2 * s); }
      }
      g.fillStyle = "#060606"; g.fillRect(x, y + h2 - 1.5, cw, 3);
    }
  }
}

// ---- 5x7 dot font ---------------------------------------------------------------------------------
const DOT = {
  A: "01110100011000111111100011000110001", B: "11110100011000111110100011000111110", C: "01110100011000010000100001000101110",
  D: "11110100011000110001100011000111110", E: "11111100001000011110100001000011111", F: "11111100001000011110100001000010000",
  G: "01110100011000010111100011000101111", H: "10001100011000111111100011000110001", I: "01110001000010000100001000010001110",
  J: "00111000100001000010000101001001100", K: "10001100101010011000101001001010001", L: "10000100001000010000100001000011111",
  M: "10001110111010110101100011000110001", N: "10001100011100110101100111000110001", O: "01110100011000110001100011000101110",
  P: "11110100011000111110100001000010000", Q: "01110100011000110001101011001001101", R: "11110100011000111110101001001010001",
  S: "01111100001000001110000010000111110", T: "11111001000010000100001000010000100", U: "10001100011000110001100011000101110",
  V: "10001100011000110001100010101000100", W: "10001100011000110101101011010101010", X: "10001100010101000100010101000110001",
  Y: "10001100011000101010001000010000100", Z: "11111000010001000100010001000011111",
  0: "01110100011001110101110011000101110", 1: "00100011000010000100001000010001110", 2: "01110100010000100010001000100011111",
  3: "11111000100010000010000011000101110", 4: "00010001100101010010111110001000010", 5: "11111100001111000001000011000101110",
  6: "00110010001000011110100011000101110", 7: "11111000010001000100010000100001000", 8: "01110100011000101110100011000101110",
  9: "01110100011000101111000010001001100", ":": "00000011000110000000011000110000000", ".": "00000000000000000000000000110001100",
  ",": "00000000000000000000011000010001000", "-": "00000000000000011111000000000000000", "'": "01100001000100000000000000000000000",
  " ": "00000000000000000000000000000000000",
};
/** text -> { bits: one 7-bit mask per dot column (a blank column between letters), own: letter index per column }. */
export function dots(text) {
  const bits = [], own = [];
  [...text.toUpperCase()].forEach((c, i) => {
    const gph = DOT[c] || DOT[" "];
    for (let x = 0; x < 5; x++) { let m = 0; for (let r = 0; r < 7; r++) if (gph[r * 5 + x] === "1") m |= 1 << r; bits.push(m); own.push(i); }
    bits.push(0); own.push(i);
  });
  bits.pop(); own.pop(); return { bits, own };
}

// ---- the night behind the board -------------------------------------------------------------------
/** Out-of-focus platform lamps far behind the subject; update(t) lets them breathe. */
export function bokeh(scene, { n = 40, seed = 1, size = 2.6, rows = true, dim = 0.42 } = {}) {
  const sprite = tex(64, 64, (g) => { const q = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    q.addColorStop(0, "rgba(255,255,255,1)"); q.addColorStop(0.55, "rgba(255,255,255,.5)"); q.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = q; g.fillRect(0, 0, 64, 64); });
  const pos = [], base = [], iv = new THREE.Color(IVORY), or = new THREE.Color(ORANGE);
  for (let i = 0; i < n; i++) { pos.push((rnd(i, seed) - 0.5) * 64, -5 + rnd(i, seed + 1) * 21, -24 - rnd(i, seed + 2) * 40);
    const c = rnd(i, seed + 3) < 0.28 ? or : iv; base.push(c.r, c.g, c.b); }
  if (rows) for (const s of [-1, 1]) for (let j = 0; j < 9; j++) { pos.push(s * (14 + j * 0.5), 8, -6 - j * 9); base.push(iv.r, iv.g, iv.b); }
  const N = pos.length / 3, col = new Float32Array(N * 3), geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(pos), 3)); geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size, map: sprite, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  scene.add(pts);
  return { pts, update(t) { for (let i = 0; i < N; i++) { const f = dim * (0.62 + 0.38 * Math.sin(t * (0.7 + rnd(i, 9) * 1.7) + rnd(i, 10) * 6.28));
    col[i * 3] = base[i * 3] * f; col[i * 3 + 1] = base[i * 3 + 1] * f; col[i * 3 + 2] = base[i * 3 + 2] * f; } geo.attributes.color.needsUpdate = true; } };
}
/** Dust drifting through the lamplight in front of the subject. */
export function motes(scene, { n = 200, size = 0.05, opacity = 0.5, speed = 1 } = {}) {
  const pos = new Float32Array(n * 3), geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: IVORY, size, transparent: true, opacity, depthWrite: false })); scene.add(pts);
  return { pts, update(t) { for (let i = 0; i < n; i++) {
    const y = ((rnd(i, 21) + t * 0.035 * speed * (0.4 + rnd(i, 22))) % 1) * 14 - 7;
    pos[i * 3] = (rnd(i, 23) - 0.5) * 26 + 0.5 * Math.sin(t * 0.3 * speed + i); pos[i * 3 + 1] = -y; pos[i * 3 + 2] = 1 + rnd(i, 24) * 9; }
    geo.attributes.position.needsUpdate = true; } };
}
/** A stutter between two states: 0 before t0, 1 after t0+dur, flickering in between. */
export function flicker(t, t0, dur, seed = 1) {
  if (t < t0) return 0; if (t > t0 + dur) return 1;
  const p = (t - t0) / dur; return rnd(Math.floor(t * 30), seed) < p * p * 1.1 ? 1 : 0;
}
