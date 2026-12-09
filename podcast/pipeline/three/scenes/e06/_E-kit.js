// Ep 6, family E (the arena): small shared helpers. Canvas textures, haze beams, crowd silhouettes, phone lights.
import { THREE, rnd } from "../stage.js";

export const HEX = { ink: "#0f0f0f", paper: "#f5f3ee", orange: "#f7931a", crimson: "#ff3b5c", muted: "#9b978d", line: "#2a2a28" };
export const col = (h) => new THREE.Color(h);

export async function loadFonts() {
  const list = ["64px TBPTwelve", "64px TBPTwelveCut", "800 64px InterTight", "700 64px InterTight",
    "600 64px InterTight", "500 26px JetBrainsMono", "600 32px Inter"];
  await Promise.all(list.map((f) => document.fonts.load(f)));
}

/** Canvas texture drawn once (or redrawn by the caller through tex.image + needsUpdate). */
export function tex(w, h, draw, { mip = true } = {}) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d"); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (!mip) { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; }
  return t;
}

/** Vertical-gradient backdrop with optional extra painting. */
export function backdrop(scene, stops, extra) {
  scene.background = tex(1920, 1080, (g, w, h) => {
    const l = g.createLinearGradient(0, 0, 0, h);
    stops.forEach(([p, c]) => l.addColorStop(p, c));
    g.fillStyle = l; g.fillRect(0, 0, w, h);
    if (extra) extra(g, w, h);
  }, { mip: false });
}

/** Shrink a font until `text` fits maxW. Returns the size used; leaves g.font set. */
export function fit(g, text, family, weight, size, maxW) {
  for (let s = size; s > 8; s -= 2) { g.font = `${weight} ${s}px ${family}`; if (g.measureText(text).width <= maxW) return s; }
  return 8;
}

/** Greedy word wrap with the current g.font. */
export function wrap(g, text, maxW) {
  const out = []; let cur = "";
  for (const w of text.split(" ")) {
    const nxt = cur ? cur + " " + w : w;
    if (cur && g.measureText(nxt).width > maxW) { out.push(cur); cur = w; } else cur = nxt;
  }
  if (cur) out.push(cur);
  return out;
}

let _glow;
export function glowTex() {
  if (_glow) return _glow;
  _glow = tex(128, 128, (g) => {
    const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    for (let i = 0; i <= 16; i++) { const p = i / 16; r.addColorStop(p, `rgba(255,255,255,${(Math.exp(-p * p * 5.5) * (1 - p)).toFixed(4)})`); }
    g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  });
  return _glow;
}
export function glow(hex, size, opacity = 1) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: hex, transparent: true, opacity,
    blending: THREE.AdditiveBlending, depthWrite: false }));
  s.scale.setScalar(size);
  return s;
}

/** A cone of lit haze. Apex at the mesh origin, opening along +Z to radius 1 at z = 1; aim() places it. */
export function beam(hex, { r0 = 0.05, power = 1.6, far = 0.45, end = 0 } = {}) {
  const geo = new THREE.CylinderGeometry(r0, 1, 1, 56, 1, true);
  geo.translate(0, -0.5, 0); geo.rotateX(-Math.PI / 2);
  const mat = new THREE.ShaderMaterial({
    uniforms: { uCol: { value: col(hex) }, uOp: { value: 0.2 }, uT: { value: 0 }, uPow: { value: power }, uFar: { value: far }, uEnd: { value: end } },
    vertexShader: `varying vec3 vN; varying vec3 vV; varying float vL; varying vec3 vP;
      void main(){ vL = 1.0 - uv.y; vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vP = position; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform vec3 uCol; uniform float uOp; uniform float uT; uniform float uPow; uniform float uFar; uniform float uEnd;
      varying vec3 vN; varying vec3 vV; varying float vL; varying vec3 vP;
      void main(){ float e = pow(abs(dot(normalize(vN), normalize(vV))), uPow);
        float a0 = atan(vP.y, vP.x);
        float n = 0.8 + 0.2 * sin(vL * 9.0 - uT * 0.9 + a0 * 3.0) * sin(vL * 23.0 + uT * 0.6 - a0 * 2.0);
        float a = uOp * e * mix(1.0, uFar, vL) * n * smoothstep(0.0, 0.05, vL) * mix(1.0, smoothstep(1.0, 0.62, vL), uEnd);
        gl_FragColor = vec4(uCol * a, 1.0); }`,
    transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
  });
  const m = new THREE.Mesh(geo, mat); m.frustumCulled = false;
  return m;
}
export function aim(mesh, from, to, radius) {
  mesh.position.copy(from); mesh.lookAt(to); mesh.scale.set(radius, radius, from.distanceTo(to));
}

let _sil;
function silTex() {
  if (_sil) return _sil;
  _sil = tex(64, 96, (g) => {
    g.fillStyle = "#fff";
    g.beginPath(); g.arc(32, 26, 17, 0, 7); g.fill();
    g.beginPath(); g.ellipse(32, 86, 30, 40, 0, Math.PI, 0); g.fill();
    g.fillRect(2, 84, 60, 12);
  });
  return _sil;
}
/** Head-and-shoulders silhouettes as instanced cards. place(i) -> {x, y, z, s, ry}. */
export function people(n, place, hex = "#070707") {
  const m = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1.5),
    new THREE.MeshBasicMaterial({ color: hex, map: silTex(), alphaTest: 0.5, side: THREE.DoubleSide }), n);
  const o = new THREE.Object3D();
  for (let i = 0; i < n; i++) {
    const p = place(i);
    o.position.set(p.x, p.y, p.z); o.rotation.set(0, p.ry || 0, 0); o.scale.set(p.s || 1, p.s || 1, 1);
    o.updateMatrix(); m.setMatrixAt(i, o.matrix);
  }
  m.instanceMatrix.needsUpdate = true; m.frustumCulled = false;
  return m;
}

/** Small twinkling lights (phones held up). place(i) -> {x, y, z, c: THREE.Color, k: brightness}. */
export function lights(n, place, size = 10) {
  const pos = new Float32Array(n * 3), cc = new Float32Array(n * 3), ph = new Float32Array(n), kk = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const p = place(i);
    pos.set([p.x, p.y, p.z], i * 3); cc.set([p.c.r, p.c.g, p.c.b], i * 3); ph[i] = rnd(i, 77); kk[i] = p.k ?? 1;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("aCol", new THREE.BufferAttribute(cc, 3));
  geo.setAttribute("aPh", new THREE.BufferAttribute(ph, 1));
  geo.setAttribute("aK", new THREE.BufferAttribute(kk, 1));
  const mat = new THREE.ShaderMaterial({
    uniforms: { uT: { value: 0 }, uSize: { value: size }, uI: { value: 1 } },
    vertexShader: `attribute vec3 aCol; attribute float aPh; attribute float aK; uniform float uT; uniform float uSize; uniform float uI;
      varying vec3 vC;
      void main(){ float tw = 0.6 + 0.4 * sin(uT * (1.3 + aPh * 2.4) + aPh * 40.0);
        vC = aCol * aK * tw * uI;
        vec3 p = position + vec3(0.05 * sin(uT * 1.1 + aPh * 20.0), 0.04 * sin(uT * 1.6 + aPh * 31.0), 0.0);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); gl_PointSize = uSize * (0.6 + 0.4 * aK); }`,
    fragmentShader: `varying vec3 vC;
      void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d); a = a * a * 1.6;
        gl_FragColor = vec4(vC * a, 1.0); }`,
    transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
  });
  const pts = new THREE.Points(geo, mat); pts.frustumCulled = false;
  return pts;
}

export const HEAD = `<meta charset="utf-8">`;
