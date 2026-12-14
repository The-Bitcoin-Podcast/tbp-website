// Ep 9, family A: the drafting table. Dark drafting paper, cyan linework that draws itself,
// lettering that lives on the sheet (canvas text in the world), and a few drawing instruments.
// Everything is a pure function of t: strokes carry their own start/finish times.
import { THREE, clamp, rnd, params, makeStage } from "../stage.js";

export const HEX = { cy: "#5ee7ff", or: "#f7931a", pa: "#f5f3ee", mu: "#9b978d", red: "#ff5a4a", ink: "#0f0f0f" };
export const COL = Object.fromEntries(Object.entries(HEX).map(([k, v]) => [k, new THREE.Color(v)]));

export async function loadFonts() {
  for (const f of ["64px TBPTwelve", "64px TBPTwelveCut", "800 64px InterTight", "700 64px InterTight",
    "600 32px Inter", "500 26px JetBrainsMono", "700 26px JetBrainsMono"]) await document.fonts.load(f);
}

/** The table and a sheet of dark drafting paper lying on it (in the XY plane, z = 0). */
export function drafting({ fov = 30, bloom = [0.32, 0.5, 0.6], sheet = [30, 19], at = [0, 0], grid = 0.5,
  paper = "#0e1a21", glow = [0, 1], border = true } = {}) {
  const st = makeStage({ fov, shift: 0, bloom });
  st.camera.near = 1; st.camera.far = 300; st.camera.updateProjectionMatrix();
  st.scene.background = new THREE.Color("#060708");

  // table top: near-black with a little grain
  let c = document.createElement("canvas"); c.width = c.height = 512;
  let g = c.getContext("2d"); g.fillStyle = "#0a0b0c"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(255,255,255,${0.012 + 0.03 * rnd(i, 7)})`; g.fillRect(rnd(i, 1) * 512, rnd(i, 2) * 512, 1 + rnd(i, 3) * 28, 1); }
  let tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(10, 7);
  const table = new THREE.Mesh(new THREE.PlaneGeometry(160, 110), new THREE.MeshBasicMaterial({ map: tex }));
  table.position.set(at[0], at[1], -0.06); st.scene.add(table);

  // the sheet
  const [sw, sh] = sheet, ppu = Math.min(96, 4096 / sw);
  c = document.createElement("canvas"); c.width = Math.round(sw * ppu); c.height = Math.round(sh * ppu);
  g = c.getContext("2d"); g.fillStyle = paper; g.fillRect(0, 0, c.width, c.height);
  const gx = (0.5 + glow[0] / sw) * c.width, gy = (0.5 - glow[1] / sh) * c.height;
  const rg = g.createRadialGradient(gx, gy, 0, gx, gy, c.width * 0.5);
  rg.addColorStop(0, "rgba(94,231,255,0.085)"); rg.addColorStop(1, "rgba(0,0,0,0.28)");
  g.fillStyle = rg; g.fillRect(0, 0, c.width, c.height);
  if (grid) {
    for (let k = 0, x = 0; x <= sw; x += grid, k++) { g.fillStyle = `rgba(94,231,255,${k % 5 ? 0.045 : 0.1})`; g.fillRect(Math.round(x * ppu), 0, 1, c.height); }
    for (let k = 0, y = 0; y <= sh; y += grid, k++) { g.fillStyle = `rgba(94,231,255,${k % 5 ? 0.045 : 0.1})`; g.fillRect(0, Math.round(y * ppu), c.width, 1); }
  }
  for (let i = 0; i < 5000; i++) { g.fillStyle = `rgba(255,255,255,${0.02 + 0.03 * rnd(i, 9)})`; g.fillRect(rnd(i, 4) * c.width, rnd(i, 5) * c.height, 1.5, 1.5); }
  if (border) {
    g.strokeStyle = "rgba(94,231,255,0.5)"; g.lineWidth = 2; g.strokeRect(0.45 * ppu, 0.45 * ppu, c.width - 0.9 * ppu, c.height - 0.9 * ppu);
    g.strokeStyle = "rgba(94,231,255,0.22)"; g.lineWidth = 1; g.strokeRect(0.6 * ppu, 0.6 * ppu, c.width - 1.2 * ppu, c.height - 1.2 * ppu);
  }
  g.strokeStyle = "rgba(255,255,255,0.16)"; g.lineWidth = 2; g.strokeRect(1, 1, c.width - 2, c.height - 2);
  tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const sheetMesh = new THREE.Mesh(new THREE.PlaneGeometry(sw, sh), new THREE.MeshBasicMaterial({ map: tex }));
  sheetMesh.position.set(at[0], at[1], 0); st.scene.add(sheetMesh);
  const sshadow = new THREE.Mesh(new THREE.PlaneGeometry(sw, sh), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.55 }));
  sshadow.position.set(at[0] + 0.12, at[1] - 0.14, -0.03); st.scene.add(sshadow);

  st.scene.add(new THREE.AmbientLight(0xffffff, 1.1));
  const d = new THREE.DirectionalLight(0xfff0dc, 2.4); d.position.set(-7, 9, 14); st.scene.add(d);

  if (params({}).guide) {   // safe-zone guide for stills
    const e = document.createElement("div");
    e.style.cssText = "position:absolute;left:110px;top:0;width:1700px;height:730px;border:1px dashed #ff00ff;box-sizing:border-box;z-index:9";
    document.body.appendChild(e);
  }
  return { ...st, sheet: sheetMesh, sheetShadow: sshadow, table };
}

/** Orbit-style camera: looks at (tx,ty,0) from distance d; pitch tips the camera toward the viewer's
 *  side of the table, yaw swings it to the right, roll turns the picture. Angles in degrees. */
export function cam(camera, { tx = 0, ty = 0, tz = 0, d = 20.15, pitch = 0, yaw = 0, roll = 0 } = {}) {
  const p = pitch * Math.PI / 180, y = yaw * Math.PI / 180, r = roll * Math.PI / 180;
  camera.position.set(tx + d * Math.sin(y) * Math.cos(p), ty - d * Math.sin(p), tz + d * Math.cos(y) * Math.cos(p));
  camera.up.set(Math.sin(r), Math.cos(r), 0);
  camera.lookAt(tx, ty, tz);
}

// ───────────────────────── ink: strokes that draw themselves ─────────────────────────
const INK_V = `attribute float aT; attribute float aS; attribute vec4 aC; attribute vec2 aD; attribute float aE;
varying float vT; varying float vS; varying vec4 vC; varying vec2 vD; varying float vE;
void main(){ vT=aT; vS=aS; vC=aC; vD=aD; vE=aE; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`;
const INK_F = `uniform float uT; uniform float uGain;
varying float vT; varying float vS; varying vec4 vC; varying vec2 vD; varying float vE;
void main(){ if (vT > uT) discard; if (uT > vE) discard;
  if (vD.x > 0. && fract((vS - uT*vD.y)/vD.x) > 0.5) discard;
  gl_FragColor = vec4(vC.rgb*uGain, vC.a); }`;

export class Ink {
  constructor(scene, z = 0.012, gain = 1.15) {
    this.scene = scene; this.z = z; this.p = []; this.t = []; this.s = []; this.c = []; this.d = []; this.e = []; this.idx = [];
    this.mat = new THREE.ShaderMaterial({ vertexShader: INK_V, fragmentShader: INK_F, transparent: true, depthWrite: false,
      side: THREE.DoubleSide, uniforms: { uT: { value: 0 }, uGain: { value: gain } } });
  }
  /** A polyline. o: t0 (start, s), dur, w (width), color, alpha, dash (period), march (dash speed), end (erase time), z */
  poly(pts, o = {}) {
    const { t0 = 0, dur = 0.6, w = 0.035, color = COL.cy, alpha = 1, dash = 0, march = 0, end = 1e6, z = this.z } = o;
    let len = 0; for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    let s = 0;
    for (let i = 1; i < pts.length; i++) {
      const [x1, y1] = pts[i - 1], [x2, y2] = pts[i], L = Math.hypot(x2 - x1, y2 - y1); if (L < 1e-6) continue;
      const dx = (x2 - x1) / L, dy = (y2 - y1) / L, nx = -dy * w / 2, ny = dx * w / 2, ex = dash ? 0 : dx * w / 2, ey = dash ? 0 : dy * w / 2;
      const ta = t0 + dur * (s / len), tb = t0 + dur * ((s + L) / len), b = this.p.length / 3;
      this.p.push(x1 - ex + nx, y1 - ey + ny, z, x1 - ex - nx, y1 - ey - ny, z, x2 + ex + nx, y2 + ey + ny, z, x2 + ex - nx, y2 + ey - ny, z);
      this.t.push(ta, ta, tb, tb); this.s.push(s, s, s + L, s + L);
      for (let k = 0; k < 4; k++) { this.c.push(color.r, color.g, color.b, alpha); this.d.push(dash, march); this.e.push(end); }
      this.idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
      s += L;
    }
    return len;
  }
  line(x1, y1, x2, y2, o) { return this.poly([[x1, y1], [x2, y2]], o); }
  rect(x, y, w, h, o) { return this.poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], o); }
  arc(cx, cy, r, a0, a1, o, n = 0) {
    n = n || Math.max(8, Math.ceil(Math.abs(a1 - a0) * 28)); const pts = [];
    for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
    return this.poly(pts, o);
  }
  /** Dimension line with architect's slashes at both ends. */
  dim(x1, y1, x2, y2, o = {}) {
    const k = o.tick || 0.14, t1 = (o.t0 || 0) + (o.dur ?? 0.6);
    this.line(x1, y1, x2, y2, o);
    this.line(x1 - k, y1 - k, x1 + k, y1 + k, { ...o, dur: 0.12, dash: 0 });
    this.line(x2 - k, y2 - k, x2 + k, y2 + k, { ...o, t0: t1, dur: 0.12, dash: 0 });
  }
  /** 45° hatching inside a rectangle; each line starts `stagger` after the last. */
  hatch(x, y, w, h, gap, o = {}) {
    const { stagger = 0.05, t0 = 0 } = o; let i = 0;
    for (let c = gap; c < w + h; c += gap, i++) {
      const xa = Math.max(0, c - h), ya = c - xa, xb = Math.min(w, c), yb = c - xb;
      this.line(x + xa, y + ya, x + xb, y + yb, { ...o, t0: t0 + i * stagger });
    }
    return i;
  }
  cross(x, y, r, o) { this.line(x - r, y, x + r, y, o); this.line(x, y - r, x, y + r, o); }
  build() {
    const g = new THREE.BufferGeometry(), f = (a, n) => new THREE.BufferAttribute(new Float32Array(a), n);
    g.setAttribute("position", f(this.p, 3)); g.setAttribute("aT", f(this.t, 1)); g.setAttribute("aS", f(this.s, 1));
    g.setAttribute("aC", f(this.c, 4)); g.setAttribute("aD", f(this.d, 2)); g.setAttribute("aE", f(this.e, 1));
    g.setIndex(this.idx);
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.scene.add(this.mesh);
    return this;
  }
  set(t) { this.mat.uniforms.uT.value = t; }
}

// ───────────────────────── lettering on the sheet ─────────────────────────
const TXT_V = `varying vec2 vUv; varying vec2 vW;
void main(){ vUv=uv; vec4 w = modelMatrix*vec4(position,1.); vW = w.xy; gl_Position = projectionMatrix*viewMatrix*w; }`;
const TXT_F = `uniform sampler2D map; uniform float uAlpha; uniform vec3 uLin; uniform vec3 uRad; uniform float uSoft; uniform float uGain;
varying vec2 vUv; varying vec2 vW;
void main(){ vec4 c = texture2D(map, vUv); float a = c.a*uAlpha;
  a *= smoothstep(0., uSoft, uLin.z - dot(uLin.xy, vW));
  if (uRad.z >= 0.) a *= smoothstep(0., uSoft, uRad.z - distance(vW, uRad.xy));
  if (a < 0.004) discard; gl_FragColor = vec4(c.rgb*uGain, a); }`;

const mctx = document.createElement("canvas").getContext("2d");
const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$#]+|[^a-z0-9%]+$/g, "");

/** Mark which words of `str` are hot. `hot` entries may be single words or phrases. */
export function markHot(str, hot = []) {
  const words = str.split(/\s+/).filter(Boolean), flag = words.map(() => false);
  for (const h of hot) {
    const hs = h.split(/\s+/).map(norm).filter(Boolean);
    for (let i = 0; i + hs.length <= words.length; i++)
      if (hs.every((x, k) => norm(words[i + k]) === x)) for (let k = 0; k < hs.length; k++) flag[i + k] = true;
  }
  return words.map((t, i) => ({ t, hot: flag[i] }));
}

/** Break marked words into lines no wider than maxW (world units). */
export function wrap(words, { size = 0.64, font = "TBPTwelve", weight = "", maxW = 12, track = 0 }) {
  const P = 100; mctx.font = `${weight} ${size * P}px ${font}`; mctx.letterSpacing = `${track * size * P}px`;
  const sp = mctx.measureText(" ").width / P; const lines = [[]]; let x = 0;
  for (const w of words) {
    const ww = mctx.measureText(w.t).width / P;
    if (x > 0 && x + ww > maxW) { lines.push([]); x = 0; }
    lines[lines.length - 1].push(w); x += ww + sp;
  }
  return lines;
}

/**
 * Lettering on a plane. o.lines: array of lines; a line is a string or an array of words {t, hot|c}.
 * (x, y) is the top-left corner (align left), top-centre (center) or top-right (right).
 * Returns { mesh, w, h, u (uniforms), lines: [{x0,x1,top,base,words:[{x0,x1,t}]}] } in world units (unrotated).
 */
export function text(parent, o) {
  const { size = 0.64, font = "TBPTwelve", weight = "", color = HEX.pa, hotColor = HEX.or, align = "left", lh = 1.14,
    x = 0, y = 0, z = 0.02, track = 0, ppu = 170, gain = 1.2, stroke = 0, upper = false } = o;
  const P = size * ppu, pad = Math.ceil(P * 0.3);
  const lines = (o.lines || [o.t]).map((l) => (typeof l === "string" ? [{ t: l }] : l));
  const fontStr = `${weight} ${P}px ${font}`;
  mctx.font = fontStr; mctx.letterSpacing = `${track * P}px`;
  const sp = mctx.measureText(" ").width;
  const meas = lines.map((l) => { let cx = 0; const ws = l.map((w) => { const t = upper ? w.t.toUpperCase() : w.t; const ww = mctx.measureText(t).width; const r = { ...w, t, x: cx, w: ww }; cx += ww + sp; return r; }); return { ws, w: Math.max(cx - sp, 1) }; });
  const maxW = Math.max(...meas.map((m) => m.w));
  const cv = document.createElement("canvas"); cv.width = Math.ceil(maxW + pad * 2); cv.height = Math.ceil(lines.length * lh * P + pad * 2);
  const g = cv.getContext("2d"); g.font = fontStr; g.letterSpacing = `${track * P}px`; g.textBaseline = "alphabetic";
  const out = [];
  meas.forEach((m, i) => {
    const ox = pad + (align === "center" ? (maxW - m.w) / 2 : align === "right" ? maxW - m.w : 0), base = pad + i * lh * P + P * 0.82;
    for (const w of m.ws) {
      const colr = w.c || (w.hot ? hotColor : color);
      if (stroke) { g.strokeStyle = colr; g.lineWidth = stroke * ppu; g.lineJoin = "round"; g.strokeText(w.t, ox + w.x, base); }
      else { g.fillStyle = colr; g.fillText(w.t, ox + w.x, base); }
    }
    out.push({ ox, base, m });
  });
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const u = { map: { value: tex }, uAlpha: { value: 1 }, uLin: { value: new THREE.Vector3(0, 0, 1e4) }, uRad: { value: new THREE.Vector3(0, 0, -1) }, uSoft: { value: 0.12 }, uGain: { value: gain } };
  const mat = new THREE.ShaderMaterial({ vertexShader: TXT_V, fragmentShader: TXT_F, uniforms: u, transparent: true, depthWrite: false, side: THREE.DoubleSide });
  const W = cv.width / ppu, Hh = cv.height / ppu, wU = maxW / ppu, padU = pad / ppu;
  const geo = new THREE.PlaneGeometry(W, Hh);
  const left = align === "center" ? x - wU / 2 : align === "right" ? x - wU : x;   // world x of text-left
  geo.translate(W / 2 - padU, -(Hh / 2 - padU), 0);     // geometry origin = top-left of the text block
  const mesh = new THREE.Mesh(geo, mat); mesh.position.set(left, y, z); mesh.frustumCulled = false; parent.add(mesh);
  const info = out.map(({ ox, base, m }, i) => ({
    x0: left + (ox - pad) / ppu, x1: left + (ox - pad + m.w) / ppu, top: y - i * lh * size, base: y - (base - pad) / ppu,
    words: m.ws.map((w) => ({ t: w.t, hot: w.hot, x0: left + (ox - pad + w.x) / ppu, x1: left + (ox - pad + w.x + w.w) / ppu })),
  }));
  // redraw(str): replace a single-line text in place (right-aligned to the original width), for counters
  const redraw = (str, c = color) => { g.clearRect(0, 0, cv.width, cv.height); g.fillStyle = c; g.textAlign = "right"; g.fillText(str, pad + maxW, pad + P * 0.82); g.textAlign = "left"; tex.needsUpdate = true; };
  return { mesh, w: wU, h: lines.length * lh * size, left, right: left + wU, top: y, bottom: y - lines.length * lh * size, u, lines: info, redraw };
}

/** A wrapped paragraph with hot words. */
export function para(parent, o) {
  const words = markHot(o.text, o.hot || []);
  return text(parent, { ...o, lines: wrap(words, o) });
}

// ───────────────────────── instruments ─────────────────────────
const acrylic = () => new THREE.MeshBasicMaterial({ color: "#9fd9e6", transparent: true, opacity: 0.055, depthWrite: false, side: THREE.DoubleSide });
const steel = () => new THREE.MeshStandardMaterial({ color: "#c9d1d4", roughness: 0.35, metalness: 0.7 });
function edged(mesh, color = "#d8f6fb", opacity = 0.75) {
  const e = new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry, 20), new THREE.LineBasicMaterial({ color, transparent: true, opacity }));
  mesh.add(e); return mesh;
}
function shadowOf(w, h, op = 0.35) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: op, depthWrite: false }));
  return m;
}

/** A pencil whose point is the group's origin, leaning toward `dir`. */
export function pencil(scene, { dir = [0.5, 0.42, 0.78], len = 3.4, color = "#f7931a" } = {}) {
  const g = new THREE.Group(), inner = new THREE.Group(); g.add(inner);
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, len, 6), new THREE.MeshStandardMaterial({ color, roughness: 0.55, flatShading: true }));
  body.position.y = 0.42 + len / 2; inner.add(body);
  const wood = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.34, 6), new THREE.MeshStandardMaterial({ color: "#e8d3ae", roughness: 0.8, flatShading: true }));
  wood.rotation.x = Math.PI; wood.position.y = 0.25; inner.add(wood);
  const lead = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.1, 6), new THREE.MeshStandardMaterial({ color: "#2b2d2f" }));
  lead.rotation.x = Math.PI; lead.position.y = 0.05; inner.add(lead);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.3, 12), steel()); cap.position.y = 0.42 + len + 0.1; inner.add(cap);
  inner.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...dir).normalize());
  const sh = shadowOf(len * 0.75, 0.16, 0.4); sh.position.set(len * 0.34, -len * 0.12, 0.004); sh.rotation.z = Math.atan2(dir[1] - 0.55, dir[0] + 0.2); g.add(sh);
  scene.add(g); return g;
}

/** T-square: blade along +x from the head; origin at the head's inner edge, blade's top edge at y = 0. */
export function tsquare(scene, { len = 22, bw = 0.9 } = {}) {
  const g = new THREE.Group();
  const blade = edged(new THREE.Mesh(new THREE.BoxGeometry(len, bw, 0.07), acrylic())); blade.position.set(len / 2, -bw / 2, 0.1); g.add(blade);
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.7, 3.6, 0.22), new THREE.MeshStandardMaterial({ color: "#d9c9a8", roughness: 0.7 }));
  head.position.set(-0.35, -bw / 2, 0.11); edged(head, "#fff3d8", 0.5); g.add(head);
  const sh = shadowOf(len, bw, 0.3); sh.position.set(len / 2 + 0.1, -bw / 2 - 0.12, 0.006); g.add(sh);
  scene.add(g); return g;
}

/** Set square (right angle at the origin, legs along +x and +y), clear with an open centre. */
export function setsquare(scene, { a = 4.2, b = 7 } = {}) {
  const s = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(a, 0), new THREE.Vector2(0, b)]);
  const k = 0.3, hx = a * k, hy = b * k;
  s.holes.push(new THREE.Path([new THREE.Vector2(a * 0.2, b * 0.2), new THREE.Vector2(a * 0.2, b * 0.2 + hy), new THREE.Vector2(a * 0.2 + hx, b * 0.2)]));
  const g = new THREE.Group();
  const m = edged(new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.07, bevelEnabled: false }), acrylic())); m.position.z = 0.19; g.add(m);
  const shs = new THREE.Mesh(new THREE.ShapeGeometry(s), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.28, depthWrite: false }));
  shs.position.set(0.1, -0.12, 0.007); g.add(shs);
  scene.add(g); return g;
}

/** A compass. Call .place(px,py,qx,qy) each frame: needle at P, pencil point at Q. */
export function compass(scene, { h = 4.6 } = {}) {
  const g = new THREE.Group(), Y = new THREE.Vector3(0, 1, 0);
  const mk = (r, mat) => new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.6, 1, 10), mat);
  const legA = mk(0.075, steel()), legB = mk(0.075, steel());
  const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.24, 20), new THREE.MeshStandardMaterial({ color: "#f7931a", roughness: 0.4, metalness: 0.3 }));
  const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.9, 10), steel());
  const leadM = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.3, 8), new THREE.MeshStandardMaterial({ color: "#5ee7ff", emissive: "#5ee7ff", emissiveIntensity: 0.5 }));
  const shA = shadowOf(1, 0.1, 0.35), shB = shadowOf(1, 0.1, 0.35);
  g.add(legA, legB, hinge, knob, leadM, shA, shB); scene.add(g);
  const put = (m, a, b) => { const d = b.clone().sub(a), L = d.length(); m.position.copy(a).addScaledVector(d, 0.5); m.scale.set(1, L, 1); m.quaternion.setFromUnitVectors(Y, d.normalize()); };
  const putSh = (m, ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay; m.position.set((ax + bx) / 2, (ay + by) / 2, 0.005); m.scale.set(Math.hypot(dx, dy), 1, 1); m.rotation.z = Math.atan2(dy, dx); };
  g.place = (px, py, qx, qy) => {
    const P = new THREE.Vector3(px, py, 0), Q = new THREE.Vector3(qx, qy, 0.28), top = new THREE.Vector3((px + qx) / 2, (py + qy) / 2, h);
    put(legA, top, P); put(legB, top, Q);
    hinge.position.copy(top); hinge.rotation.set(0, 0, Math.atan2(qy - py, qx - px));
    knob.position.set(top.x, top.y, h + 0.5); knob.rotation.set(Math.PI / 2, 0, 0);
    leadM.position.set(qx, qy, 0.15); leadM.rotation.set(-Math.PI / 2, 0, 0);
    const ox = h * 0.22, oy = -h * 0.2;
    putSh(shA, px, py, top.x + ox, top.y + oy); putSh(shB, qx, qy, top.x + ox, top.y + oy);
  };
  return g;
}

/** A white scale rule along +x (origin at its left end, lower edge), with engraved divisions. */
export function rule(scene, { len = 16, wid = 0.85, step = 0.25 } = {}) {
  const g = new THREE.Group(), ppu = 80;
  const c = document.createElement("canvas"); c.width = Math.round(len * ppu); c.height = Math.round(wid * ppu);
  const x = c.getContext("2d"); x.fillStyle = "#ece8df"; x.fillRect(0, 0, c.width, c.height);
  x.fillStyle = "#1a1c1e";
  for (let i = 0, p = 0; p <= len + 1e-6; p += step, i++) { const hh = (i % 4 === 0 ? 0.42 : i % 2 === 0 ? 0.3 : 0.18) * wid * ppu; x.fillRect(Math.round(p * ppu) - 1, 0, 2, hh); }
  x.fillStyle = "rgba(0,0,0,0.12)"; x.fillRect(0, c.height * 0.62, c.width, 2);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const body = new THREE.Mesh(new THREE.BoxGeometry(len, wid, 0.12), new THREE.MeshStandardMaterial({ color: "#cfcabf", roughness: 0.6 })); body.position.set(len / 2, wid / 2, 0.07);
  const top = new THREE.Mesh(new THREE.PlaneGeometry(len, wid), new THREE.MeshBasicMaterial({ map: tex, color: "#a9a69f" })); top.position.set(len / 2, wid / 2, 0.135);
  const sh = shadowOf(len, wid, 0.4); sh.position.set(len / 2 + 0.1, wid / 2 - 0.13, 0.006);
  g.add(body, top, sh); scene.add(g); return g;
}

export { clamp };
