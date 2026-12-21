// Ep 7, family C (reflections and masks): shared bits for designer C's scenes only.
import { THREE, clamp, ease, easeOut, easeIn, rnd, makeStage, ready, pin, W, H } from "../stage.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
export { THREE, clamp, ease, easeOut, easeIn, rnd, ready, pin, W, H };

export const P = { ink: "#0f0f0f", paper: "#f5f3ee", orange: "#f7931a", uv: "#a78bfa", muted: "#9b978d", line: "#2a2a28", red: "#ff5a4a" };
export const lerp = (a, b, p) => a + (b - a) * p;
export const seg = (t, a, b) => clamp((t - a) / (b - a));
export const $ = (id) => document.getElementById(id);

export async function fonts() {
  await Promise.all(["64px TBPTwelve", "64px TBPTwelveCut", "800 64px InterTight", "600 32px Inter", "500 26px JetBrainsMono"].map((f) => document.fonts.load(f)));
}

export function canvasTex(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

/** Night backdrop: near-black with soft glows. glows: [x(0..1), y(0..1), radius px, "r,g,b", alpha] */
export function night(glows = [[0.8, 0.05, 1000, "167,139,250", 0.10], [0.1, 1.0, 900, "247,147,26", 0.05]], base = "#0a0a0d") {
  return canvasTex(W, H, (g) => {
    g.fillStyle = base; g.fillRect(0, 0, W, H);
    for (const [x, y, r, rgb, a] of glows) {
      const gr = g.createRadialGradient(W * x, H * y, 0, W * x, H * y, r);
      gr.addColorStop(0, `rgba(${rgb},${a})`); gr.addColorStop(1, `rgba(${rgb},0)`);
      g.fillStyle = gr; g.fillRect(0, 0, W, H);
    }
  });
}

export function stage({ fov = 34, bloom = [0.5, 0.5, 0.6], glows, base } = {}) {
  const s = makeStage({ fov, shift: 0, bloom });
  s.scene.background = night(glows, base);
  return s;
}

let _disc;
export function discTex() {
  return _disc || (_disc = canvasTex(128, 128, (g) => {
    const r = g.createRadialGradient(64, 64, 0, 64, 64, 62);
    r.addColorStop(0, "rgba(255,255,255,.55)"); r.addColorStop(0.72, "rgba(255,255,255,.5)");
    r.addColorStop(0.86, "rgba(255,255,255,.75)"); r.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  }));
}

/** Out-of-focus city lights. Returns update(t). */
export function bokeh(scene, { n = 90, box = [44, 16], y0 = 0, z = -22, size = 2.2, seed = 1, opacity = 0.5, speed = 0.25,
  colors = [P.orange, P.orange, P.uv, P.paper, P.uv] } = {}) {
  const pos = new Float32Array(n * 3), col = new Float32Array(n * 3), base = [];
  const c = new THREE.Color();
  for (let i = 0; i < n; i++) {
    base.push([(rnd(i, seed) - 0.5) * box[0], y0 + (rnd(i, seed + 1) - 0.5) * box[1], z - rnd(i, seed + 2) * 8, (rnd(i, seed + 4) - 0.5) * 2]);
    c.set(colors[Math.floor(rnd(i, seed + 3) * colors.length)]).multiplyScalar(0.35 + 0.65 * rnd(i, seed + 5));
    col.set([c.r, c.g, c.b], i * 3);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size, map: discTex(), vertexColors: true, transparent: true, opacity,
    depthWrite: false, blending: THREE.AdditiveBlending }));
  pts.frustumCulled = false; scene.add(pts);
  const up = (t) => {
    for (let i = 0; i < n; i++) {
      const b = base[i]; let x = b[0] + b[3] * speed * t;
      x = ((x + box[0] / 2) % box[0] + box[0]) % box[0] - box[0] / 2;
      pos.set([x, b[1] + 0.08 * Math.sin(t * 0.6 + i), b[2]], i * 3);
    }
    geo.attributes.position.needsUpdate = true;
  };
  up.points = pts;
  return up;
}

export const NOISE = `
float hash1(float n){ return fract(sin(n*127.1)*43758.5453); }
float hash2(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash2(i),hash2(i+vec2(1,0)),f.x), mix(hash2(i+vec2(0,1)),hash2(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float a=.5, s=0.; for(int i=0;i<4;i++){ s+=a*vnoise(p); p=p*2.03+vec2(17.,9.); a*=.5; } return s; }
float sdSeg(vec2 p, vec2 a, vec2 b){ vec2 pa=p-a, ba=b-a; float h=clamp(dot(pa,ba)/max(dot(ba,ba),1e-4),0.,1.); return length(pa-ba*h); }
`;

/** A full-frame shader layer. In `frag`, use `vec2 p = px();` for pixel coords (y down) and write gl_FragColor. */
export function screenQuad(frag, uniforms = {}, { blending = THREE.NormalBlending, order = 50 } = {}) {
  const m = new THREE.ShaderMaterial({
    uniforms: { t: { value: 0 }, ...uniforms }, transparent: true, depthTest: false, depthWrite: false, blending,
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,
    fragmentShader: `precision highp float; varying vec2 vUv; uniform float t;
      vec2 px(){ return vec2(vUv.x*1920., (1.-vUv.y)*1080.); }
      ${NOISE}
      ${frag}`,
  });
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); q.frustumCulled = false; q.renderOrder = order;
  return q;
}

/** Standing figure outline (front view), feet at y=0, height 1. */
export function standingShape() {
  const s = new THREE.Shape();
  const R = [[0.02, 0], [0.115, 0], [0.12, 0.05], [0.105, 0.26], [0.125, 0.44], [0.2, 0.45], [0.215, 0.5], [0.2, 0.66], [0.21, 0.79], [0.165, 0.835], [0.05, 0.86], [0.045, 0.885]];
  s.moveTo(0, 0.45); s.lineTo(R[0][0], R[0][1]);
  for (let i = 1; i < R.length; i++) s.lineTo(R[i][0], R[i][1]);
  s.absellipse(0, 0.94, 0.06, 0.068, -0.75, Math.PI + 0.75, false);
  for (let i = R.length - 1; i >= 0; i--) s.lineTo(-R[i][0], R[i][1]);
  s.closePath();
  return s;
}

/** Head-and-shoulders outline, base at y=0, about 1 wide and 0.95 tall. */
export function bustShape() {
  const s = new THREE.Shape();
  s.moveTo(-0.5, 0); s.lineTo(0.5, 0);
  s.bezierCurveTo(0.5, 0.26, 0.36, 0.33, 0.13, 0.38);
  s.lineTo(0.11, 0.47);
  s.absellipse(0, 0.68, 0.2, 0.26, -1.0, Math.PI + 1.0, false);
  s.lineTo(-0.13, 0.38);
  s.bezierCurveTo(-0.36, 0.33, -0.5, 0.26, -0.5, 0);
  return s;
}

/** The plain mask's surface: (px,py) in the unit disc -> [x,y,z]. */
export function maskPoint(px, py) {
  const r2 = Math.min(px * px + py * py, 1);
  const chin = 1 - 0.2 * clamp(-py) * clamp(-py);
  const x = px * 0.54 * chin, y = py * 0.74;
  let z = 0.36 * Math.sqrt(1 - 0.93 * r2);
  const edge = 1 - r2 * r2;
  z += edge * 0.17 * Math.exp(-((px / 0.12) ** 2)) * Math.exp(-(((py + 0.12) / 0.26) ** 2)) * (py < -0.12 ? Math.exp(-(((py + 0.12) / 0.12) ** 2)) * 1.0 + 0 : 1);
  z += edge * 0.035 * Math.exp(-(((py - 0.3) / 0.09) ** 2));
  z -= edge * 0.07 * Math.exp(-((((Math.abs(px) - 0.37) / 0.17) ** 2) + (((py - 0.17) / 0.085) ** 2)));
  z -= edge * 0.02 * Math.exp(-(((px) / 0.3) ** 2) - (((py + 0.47) / 0.035) ** 2));
  return [x, y, z];
}

export function maskGeo(rings = 20, segs = 48) {
  const pos = [0, 0, 0], idx = [];
  pos.splice(0, 3, ...maskPoint(0, 0));
  for (let r = 1; r <= rings; r++) for (let k = 0; k < segs; k++) {
    const a = (k / segs) * Math.PI * 2, rr = r / rings;
    pos.push(...maskPoint(rr * Math.cos(a), rr * Math.sin(a)));
  }
  for (let k = 0; k < segs; k++) idx.push(0, 1 + k, 1 + (k + 1) % segs);
  for (let r = 1; r < rings; r++) for (let k = 0; k < segs; k++) {
    const a = 1 + (r - 1) * segs + k, b = 1 + (r - 1) * segs + (k + 1) % segs, c = a + segs, d = b + segs;
    idx.push(a, c, b, b, c, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}

/** A plain mask (with dark eye slots). Unit: about 1.1 wide, 1.5 tall. */
export function mask({ color = "#d9d5cc", rough = 0.62 } = {}) {
  const g = new THREE.Group();
  const face = new THREE.Mesh(maskGeo(), new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0.05, side: THREE.DoubleSide }));
  g.add(face);
  const eyeM = new THREE.MeshBasicMaterial({ color: "#050505" });
  const es = new THREE.Shape(); es.absellipse(0, 0, 0.105, 0.036, 0, Math.PI * 2);
  const eg = new THREE.ShapeGeometry(es, 24);
  const eyes = [];
  for (const sx of [-1, 1]) {
    const [x, y, z] = maskPoint(0.37 * sx, 0.17);
    const e = new THREE.Mesh(eg, eyeM.clone()); e.position.set(x, y, z + 0.012); e.rotation.y = 0.42 * sx; g.add(e); eyes.push(e);
  }
  g.face = face; g.eyes = eyes;
  return g;
}

/** Split text into word spans; words in `hot` get class "hot". Returns the spans. */
export function words(el, text, hot = []) {
  const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%]+$/g, "");
  const H2 = new Set(hot.map(norm));
  el.innerHTML = text.split(/\s+/).filter(Boolean).map((w) => `<span class="w${H2.has(norm(w)) ? " hot" : ""}">${w}</span>`).join(" ");
  return [...el.querySelectorAll(".w")];
}

/** Shrink an element's font-size until it is no wider than maxW. */
export function fit(el, maxW) {
  let fs = parseFloat(getComputedStyle(el).fontSize);
  const r = document.createRange(); r.selectNodeContents(el);
  for (let i = 0; i < 60 && r.getBoundingClientRect().width > maxW; i++) { fs *= 0.97; el.style.fontSize = fs + "px"; }
  return fs;
}

export const fmt = (v, d = 0) => v.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

/** A shop mannequin from plain solids, merged into one mesh: featureless, on a round base. Feet at y=0, about 3.4 tall. */
export function mannequin(mat) {
  const parts = [], q = new THREE.Quaternion(), e = new THREE.Euler();
  const add = (geo, x, y, z, sx = 1, sy = 1, sz = 1, rz = 0) => {
    const g = geo.clone(); g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), q.setFromEuler(e.set(0, 0, rz)), new THREE.Vector3(sx, sy, sz))); parts.push(g);
  };
  add(new THREE.CylinderGeometry(0.5, 0.5, 0.05, 32), 0, 0.025, 0);
  const leg = new THREE.CylinderGeometry(0.135, 0.08, 1.6, 16);
  add(leg, -0.16, 0.85, 0); add(leg, 0.16, 0.85, 0);
  add(new THREE.SphereGeometry(0.3, 24, 16), 0, 1.68, 0, 1.12, 0.8, 0.72);
  const prof = [[0.0, 1.6], [0.26, 1.66], [0.22, 1.98], [0.29, 2.36], [0.33, 2.62], [0.2, 2.76], [0.09, 2.81], [0.08, 2.95], [0, 2.95]].map(([r, y]) => new THREE.Vector2(r, y));
  add(new THREE.LatheGeometry(prof, 28), 0, 0, 0, 1, 1, 0.6);
  const sh = new THREE.SphereGeometry(0.115, 16, 12);
  add(sh, -0.36, 2.62, 0); add(sh, 0.36, 2.62, 0);
  const arm = new THREE.CylinderGeometry(0.085, 0.055, 1.3, 12);
  add(arm, -0.43, 2.0, 0, 1, 1, 1, -0.07); add(arm, 0.43, 2.0, 0, 1, 1, 1, 0.07);
  add(new THREE.SphereGeometry(0.2, 28, 20), 0, 3.14, 0, 0.84, 1.12, 0.95);
  return new THREE.Mesh(mergeGeometries(parts), mat);
}
export { mergeGeometries };
