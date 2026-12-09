// Ep 7, family A (window blinds and frosted glass): small shared helpers. World units = px / 100 at z = 0.
import { THREE, W, H, rnd, clamp, makeStage } from "../stage.js";

export const UVC = "#a78bfa", OR = "#f7931a", PAPER = "#f5f3ee", INK = "#0f0f0f", MUTED = "#9b978d", LINE = "#2a2a28";

/** Stage with a camera placed so 1 world unit = 100 px on the z = 0 plane. No tone mapping (exact palette). */
export function stageA({ fov = 30, bloom = [0.45, 0.6, 0.8] } = {}) {
  const s = makeStage({ fov, shift: 0, bloom });
  s.renderer.toneMapping = THREE.NoToneMapping;
  s.dist = (H / 200) / Math.tan((fov * Math.PI) / 360);
  s.camera.position.set(0, 0, s.dist);
  return s;
}

/** Canvas texture from a draw function. */
export function cv(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d"); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

/** Night backdrop: ink with soft glows [x, y, r, "r,g,b", alpha] and optional out-of-focus city lights. */
export function night(scene, glows = [], bokeh = 0, seed = 1, base = "#0c0c10") {
  scene.background = cv(W, H, (g) => {
    g.fillStyle = base; g.fillRect(0, 0, W, H);
    for (const [x, y, r, col, a] of glows) {
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(1, `rgba(${col},0)`);
      g.fillStyle = gr; g.fillRect(0, 0, W, H);
    }
    for (let i = 0; i < bokeh; i++) {
      const x = rnd(i, seed) * W, y = rnd(i, seed + 1) * H * 0.8, r = 8 + rnd(i, seed + 2) * 26;
      const col = rnd(i, seed + 3) < 0.3 ? "167,139,250" : rnd(i, seed + 3) < 0.75 ? "247,147,26" : "245,243,238";
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      const a = 0.05 + rnd(i, seed + 4) * 0.12;
      gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(0.7, `rgba(${col},${a * 0.8})`); gr.addColorStop(1, `rgba(${col},0)`);
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    }
  });
}

const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%]+$/g, "");

/** Word-wrap and draw text; hot words in hotColor. Returns { lines, bottom, width }. y is the first baseline. */
export function wrap(g, text, o) {
  const { x = 0, y = 0, maxW = 1000, size = 64, lh = 1.12, font = "TBPTwelve", weight = "", hot = [], color = PAPER,
    hotColor = OR, align = "left", ls = "0px", draw = true } = o;
  g.font = `${weight} ${size}px ${font}`.trim(); g.letterSpacing = ls; g.textBaseline = "alphabetic"; g.textAlign = "left";
  const hs = new Set(hot.map(norm)), sp = g.measureText(" ").width;
  const lines = []; let cur = [], cw = 0;
  for (const w of text.split(/\s+/).filter(Boolean)) {
    const ww = g.measureText(w).width;
    if (cur.length && cw + sp + ww > maxW) { lines.push({ words: cur, width: cw }); cur = []; cw = 0; }
    cur.push({ w, ww, dx: cur.length ? cw + sp : 0, hot: hs.has(norm(w)) }); cw = cur.length > 1 ? cw + sp + ww : ww;
  }
  if (cur.length) lines.push({ words: cur, width: cw });
  let width = 0;
  lines.forEach((L, i) => {
    L.y = y + i * size * lh; L.x = align === "center" ? x - L.width / 2 : align === "right" ? x - L.width : x;
    width = Math.max(width, L.width);
    if (draw) for (const q of L.words) { g.fillStyle = q.hot ? hotColor : color; g.fillText(q.w, L.x + q.dx, L.y); }
  });
  return { lines, bottom: y + (lines.length - 1) * size * lh, width };
}

/** A textured plane placed by its top-left pixel and pixel size on the z plane. */
export function pxPlane(tex, x, y, w, h, z = 0, mat = {}) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w / 100, h / 100),
    new THREE.MeshBasicMaterial(Object.assign({ map: tex, transparent: true }, mat)));
  m.position.set((x + w / 2 - W / 2) / 100, (H / 2 - (y + h / 2)) / 100, z);
  m.renderOrder = Math.round(z * 1000);        // layers draw strictly back to front, whatever the camera angle
  return m;
}
export const px = (x, y, z = 0) => new THREE.Vector3((x - W / 2) / 100, (H / 2 - y) / 100, z);

/** A flat coloured box/bar placed by pixels. */
export function bar(x, y, w, h, color, z = 0, opacity = 1) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w / 100, h / 100),
    new THREE.MeshBasicMaterial({ color, transparent: opacity < 1, opacity }));
  m.position.set((x + w / 2 - W / 2) / 100, (H / 2 - (y + h / 2)) / 100, z);
  m.renderOrder = Math.round(z * 1000);
  return m;
}

/** A bank of horizontal slats over the pixel rect. With slice=true each slat carries its strip of `tex`. */
export function slatBank({ tex, x, y, w, h, n, z = 0, slice = true, gap = 0, side = THREE.DoubleSide }) {
  const group = new THREE.Group(), slats = [], sh = h / n;
  for (let i = 0; i < n; i++) {
    const geo = new THREE.PlaneGeometry(w / 100, (sh - gap) / 100);
    if (slice) { const uv = geo.attributes.uv; const v1 = 1 - i / n, v0 = 1 - (i + 1) / n;
      uv.setXY(0, 0, v1); uv.setXY(1, 1, v1); uv.setXY(2, 0, v0); uv.setXY(3, 1, v0); }
    const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, side, transparent: true }));
    m.position.set((x + w / 2 - W / 2) / 100, (H / 2 - (y + (i + 0.5) * sh)) / 100, z);
    m.userData.y0 = m.position.y; m.renderOrder = Math.round(z * 1000); group.add(m); slats.push(m);
  }
  return { group, slats, sh: sh / 100 };
}

/** Drifting motes (Points); call the returned fn(t) each frame. */
export function motes(scene, n, box, color = PAPER, size = 0.035, opacity = 0.5) {
  const pos = new Float32Array(n * 3), geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const p = new THREE.Points(geo, new THREE.PointsMaterial({ color, size, transparent: true, opacity, depthWrite: false }));
  scene.add(p);
  const [x0, x1, y0, y1, z0, z1] = box;
  return (t) => {
    for (let i = 0; i < n; i++) {
      const sx = rnd(i, 11), sy = rnd(i, 12), sz = rnd(i, 13), v = 0.03 + rnd(i, 14) * 0.06;
      const yy = (sy + t * v) % 1;
      pos[i * 3] = x0 + (x1 - x0) * sx + 0.15 * Math.sin(t * 0.6 + i);
      pos[i * 3 + 1] = y0 + (y1 - y0) * yy;
      pos[i * 3 + 2] = z0 + (z1 - z0) * sz;
    }
    geo.attributes.position.needsUpdate = true;
  };
}

/** Soft radial light texture with a smooth falloff (no visible rim). */
export function haloTex(col = "247,147,26", a = 0.3) {
  return cv(256, 256, (g) => { const r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    for (let i = 0; i <= 12; i++) r.addColorStop(i / 12, `rgba(${col},${Math.pow(1 - i / 12, 2.6)})`);
    g.fillStyle = r; g.fillRect(0, 0, 256, 256); });
}

/** A full-screen shader pane (for glass scenes). Returns the material; set uniforms each frame. */
export function fsQuad(scene, frag, uniforms) {
  const mat = new THREE.ShaderMaterial({ uniforms, fragmentShader: GLSL + frag, depthTest: false, depthWrite: false,
    vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy * 2.0, 0.0, 1.0); }" });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat); m.frustumCulled = false; scene.add(m);
  return mat;
}
const GLSL = `
varying vec2 vUv;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ return 0.5*noise(p) + 0.25*noise(p*2.03+7.1) + 0.125*noise(p*4.1+3.3) + 0.0625*noise(p*8.2+1.7); }
float seg(vec2 p, vec2 a, vec2 b){ vec2 pa = p-a, ba = b-a; float h = clamp(dot(pa,ba)/max(dot(ba,ba),1e-4), 0.0, 1.0); return length(pa-ba*h); }
`;

/** The city beyond the glass: night sky, a low skyline with lit windows, out-of-focus lights. Returns [sharp, blurred] textures. */
export function cityPair(seed = 3, blur = 30, n = 80) {
  const paint = (g, w, h) => {
    g.fillStyle = "#0a0a0f"; g.fillRect(0, 0, w, h);
    let r = g.createRadialGradient(w * 0.7, h * 1.05, 0, w * 0.7, h * 1.05, 1200); r.addColorStop(0, "rgba(167,139,250,.14)"); r.addColorStop(1, "rgba(167,139,250,0)"); g.fillStyle = r; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 16; i++) { const x = rnd(i, seed) * w, bw = 90 + rnd(i, seed + 1) * 190, bh = 220 + rnd(i, seed + 2) * 520;
      g.fillStyle = "#0e0e14"; g.fillRect(x, h - bh, bw, bh);
      for (let j = 0; j < 40; j++) if (rnd(i * 50 + j, seed + 3) < 0.3) { g.fillStyle = rnd(j, i) < 0.25 ? "rgba(167,139,250,.5)" : "rgba(247,160,60,.5)";
        g.fillRect(x + 12 + (j % 5) * (bw - 24) / 5, h - bh + 16 + Math.floor(j / 5) * 34, 10, 14); } }
    for (let i = 0; i < n; i++) { const x = rnd(i, seed + 5) * w, y = rnd(i, seed + 6) * h, rr = 10 + rnd(i, seed + 7) * 30;
      const col = rnd(i, seed + 8) < 0.3 ? "167,139,250" : rnd(i, seed + 8) < 0.8 ? "247,147,26" : "245,243,238", a = 0.1 + rnd(i, seed + 9) * 0.3;
      g.fillStyle = `rgba(${col},${a})`; g.beginPath(); g.arc(x, y, rr, 0, 7); g.fill(); }
  };
  const sharp = cv(W, H, (g, w, h) => { g.filter = "blur(3px)"; paint(g, w, h); });
  const soft = cv(W / 2, H / 2, (g, w, h) => { g.filter = `blur(${blur / 2}px)`; g.scale(0.5, 0.5); paint(g, W, H); });
  for (const t of [sharp, soft]) { t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; }
  return [sharp, soft];
}

export const HEAD = `<script type="importmap">{ "imports": { "three": "/podcast/pipeline/three/node_modules/three/build/three.module.js", "three/addons/": "/podcast/pipeline/three/node_modules/three/examples/jsm/" } }</script>`;
