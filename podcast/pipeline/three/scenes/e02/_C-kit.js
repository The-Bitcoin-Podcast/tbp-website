// Designer C's helpers (electricity family) for Ep 2 scenes: night backdrop, jagged bolts, camera-facing
// ribbons, glow sprites, instanced beams, soft points and a few overlay helpers.
import { THREE, rnd } from "../stage.js";

export const VOLT = new THREE.Color("#6fb7ff");
export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const $ = (id) => document.getElementById(id);
export const frac = (x) => x - Math.floor(x);
const _t = new THREE.Vector3(), _c = new THREE.Vector3(), _s = new THREE.Vector3();

/** Night backdrop: near-black with soft colour pools. glows: [x, y, radius, "r,g,b", alpha] in screen px. */
export function night(scene, glows = [], base = "#0b0c0f") {
  const c = document.createElement("canvas"); c.width = 1920; c.height = 1080;
  const g = c.getContext("2d"); g.fillStyle = base; g.fillRect(0, 0, 1920, 1080);
  for (const [x, y, r, rgb, a] of glows) {
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, `rgba(${rgb},${a})`); gr.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = gr; g.fillRect(0, 0, 1920, 1080);
  }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  scene.background = tex;
  return tex;
}

/** Jagged path from a to b by midpoint displacement (deterministic in seed). */
export function boltPath(a, b, seed, jag = 0.18, depth = 4, zj = 0.3) {
  let pts = [a.clone(), b.clone()];
  let amp = a.distanceTo(b) * jag, k = 0;
  for (let d = 0; d < depth; d++) {
    const out = [pts[0]];
    for (let i = 0; i < pts.length - 1; i++) {
      const m = pts[i].clone().add(pts[i + 1]).multiplyScalar(0.5);
      m.x += (rnd(seed, k++) - 0.5) * amp; m.y += (rnd(seed, k++) - 0.5) * amp; m.z += (rnd(seed, k++) - 0.5) * amp * zj;
      out.push(m, pts[i + 1]);
    }
    pts = out; amp *= 0.55;
  }
  return pts;
}

/** A polyline drawn as a camera-facing strip of quads, so it has real width (and can bloom). */
export class Ribbon {
  constructor(scene, maxPts, color, opacity = 1, additive = true) {
    this.max = maxPts;
    this.pos = new Float32Array(maxPts * 6);
    const idx = [];
    for (let i = 0; i < maxPts - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    this.geo = new THREE.BufferGeometry();
    this.geo.setAttribute("position", new THREE.BufferAttribute(this.pos, 3));
    this.geo.setIndex(idx);
    this.mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity, side: THREE.DoubleSide, depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending, fog: false });
    this.mesh = new THREE.Mesh(this.geo, this.mat); this.mesh.frustumCulled = false;
    scene.add(this.mesh);
  }
  set(pts, width, camera, taper = 0) {
    const n = Math.min(pts.length, this.max);
    if (n < 2) { this.geo.setDrawRange(0, 0); return; }
    const cp = camera.position, pos = this.pos;
    for (let i = 0; i < n; i++) {
      const p = pts[i], q = pts[Math.min(i + 1, n - 1)], o = pts[Math.max(i - 1, 0)];
      _t.subVectors(q, o); _c.subVectors(cp, p); _s.crossVectors(_t, _c);
      const l = _s.length() || 1; const w = width * 0.5 * (1 - taper * i / (n - 1)) / l;
      pos[i * 6] = p.x + _s.x * w; pos[i * 6 + 1] = p.y + _s.y * w; pos[i * 6 + 2] = p.z + _s.z * w;
      pos[i * 6 + 3] = p.x - _s.x * w; pos[i * 6 + 4] = p.y - _s.y * w; pos[i * 6 + 5] = p.z - _s.z * w;
    }
    this.geo.setDrawRange(0, (n - 1) * 6);
    this.geo.attributes.position.needsUpdate = true;
  }
}

/** An electric arc: a white-hot core with a volt-blue halo. */
export class Bolt {
  constructor(scene, max = 40, tint = VOLT) {
    this.halo = new Ribbon(scene, max, tint.clone(), 0.3);
    this.core = new Ribbon(scene, max, new THREE.Color(1.9, 2.3, 2.8), 1);
  }
  set(pts, w, camera, a = 1, taper = 0) {
    const vis = a > 0.01 && pts.length > 1;
    this.halo.mesh.visible = this.core.mesh.visible = vis;
    if (!vis) return;
    this.halo.set(pts, w * 4.5, camera, taper); this.core.set(pts, w, camera, taper);
    this.halo.mat.opacity = 0.32 * a; this.core.mat.opacity = a;
  }
}

let _gt;
export function glowTex() {
  if (_gt) return _gt;
  const c = document.createElement("canvas"); c.width = c.height = 128;
  const g = c.getContext("2d"), r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.22, "rgba(255,255,255,.5)");
  r.addColorStop(0.55, "rgba(255,255,255,.12)"); r.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  _gt = new THREE.CanvasTexture(c);
  return _gt;
}
/** Soft round additive glow sprite. */
export function glow(scene, color, size = 1, additive = true, depthTest = true) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color, transparent: true, depthWrite: false, depthTest,
    blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending, fog: false }));
  s.scale.setScalar(size); scene.add(s);
  return s;
}

/** Soft additive points with per-point colour. Returns { pos, col, geo, pts }. */
export function softPoints(scene, n, size, attenuate = true) {
  const pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ map: glowTex(), size, sizeAttenuation: attenuate, vertexColors: true,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
  pts.frustumCulled = false; scene.add(pts);
  return { pos, col, geo, pts, flush() { geo.attributes.position.needsUpdate = true; geo.attributes.color.needsUpdate = true; } };
}

/** Many thin box "beams" between pairs of points, as one instanced mesh. */
export class Beams {
  constructor(scene, max, mat) {
    this.m = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat, max);
    this.n = 0; this.m.count = 0; this.m.frustumCulled = false; scene.add(this.m);
  }
  add(a, b, th = 0.08, th2 = th) {
    const d = new THREE.Vector3().subVectors(b, a), len = d.length();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    const M = new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(0.5), q, new THREE.Vector3(th, len, th2));
    this.m.setMatrixAt(this.n++, M); this.m.count = this.n; this.m.instanceMatrix.needsUpdate = true;
  }
}

/** World point on the plane z = z0 under screen pixel (sx, sy). */
const _ray = new THREE.Raycaster();
export function atScreen(camera, sx, sy, z0 = 0) {
  camera.updateMatrixWorld();
  _ray.setFromCamera(new THREE.Vector2(sx / 960 - 1, 1 - sy / 540), camera);
  const o = _ray.ray.origin, d = _ray.ray.direction, k = (z0 - o.z) / d.z;
  return new THREE.Vector3(o.x + d.x * k, o.y + d.y * k, z0);
}
/** Screen pixel of a world point. */
export function toScreen(camera, p) {
  camera.updateMatrixWorld();
  _t.copy(p).project(camera);
  return [(_t.x * 0.5 + 0.5) * 1920, (-_t.y * 0.5 + 0.5) * 1080];
}

/** Shrink an element's font until it is no wider than maxW px. */
export function fit(el, maxW) {
  let s = parseFloat(getComputedStyle(el).fontSize);
  while (el.getBoundingClientRect().width > maxW && s > 24) { s -= 2; el.style.fontSize = s + "px"; }
  return s;
}

/** Point at distance d along a polyline (array of Vector3) with precomputed cumulative lengths. */
export function polyLen(poly) { const L = [0]; for (let i = 1; i < poly.length; i++) L.push(L[i - 1] + poly[i].distanceTo(poly[i - 1])); return L; }
export function along(poly, L, d, out = new THREE.Vector3()) {
  d = Math.min(Math.max(d, 0), L[L.length - 1]);
  let i = 1; while (i < L.length - 1 && L[i] < d) i++;
  const f = (d - L[i - 1]) / Math.max(L[i] - L[i - 1], 1e-6);
  return out.copy(poly[i - 1]).lerp(poly[i], f);
}

/** Fluorescent-style strike: 0 before t0, stutters for `dur`, then 1. */
export function strike(t, t0, dur = 0.45, seed = 1, dim = 0.12) {
  const dt = t - t0;
  if (dt < 0) return 0;
  if (dt > dur) return 1;
  return rnd(Math.floor(dt * 30), seed) > 0.8 - dt / dur ? 1 : dim;
}
