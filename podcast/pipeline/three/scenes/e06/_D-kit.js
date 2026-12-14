// Ep 6, family D "the corners": shared bits for the corner scenes (backdrop, hard ring light, ropes,
// canvas textures with printed words). Each scene builds its own objects and its own camera move.
import { THREE, clamp, rnd, W, H } from "../stage.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
export { RoundedBoxGeometry };

export const P = { ink: "#0f0f0f", paper: "#f5f3ee", orange: "#f7931a", crimson: "#ff3b5c", muted: "#9b978d", line: "#2a2a28" };

/** Arena darkness: a hard white pool from the ring light and a low crimson corner glow. Fractions of the frame. */
export function backdrop(scene, { pool = [0.5, -0.2, 0.75, 0.2], glow = [0.08, 1.05, 0.6, 0.14], base = "#0b0b0c" } = {}) {
  const c = document.createElement("canvas"); c.width = 960; c.height = 540;
  const g = c.getContext("2d");
  g.fillStyle = base; g.fillRect(0, 0, 960, 540);
  const blob = ([x, y, r, a], rgb) => {
    const q = g.createRadialGradient(x * 960, y * 540, 0, x * 960, y * 540, r * 960);
    q.addColorStop(0, `rgba(${rgb},${a})`); q.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = q; g.fillRect(0, 0, 960, 540);
  };
  blob(pool, "245,243,238"); blob(glow, "255,59,92");
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  scene.background = t;
  return t;
}

/** A canvas texture; draw(g, w, h, ...args). redraw(tex, ...args) repaints it. */
export function tex(w, h, draw, ...args) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d");
  draw(g, w, h, ...args);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  t.userData = { c, g, draw };
  return t;
}
export function redraw(t, ...args) {
  const { c, g, draw } = t.userData;
  g.clearRect(0, 0, c.width, c.height);
  draw(g, c.width, c.height, ...args);
  t.needsUpdate = true;
}
/** Largest px (<= start) at which `text` fits maxW; sets g.font. font: (px) => css font string. */
export function fit(g, text, font, maxW, start) {
  let px = start;
  for (; px > 18; px -= 2) { g.font = font(px); if (g.measureText(text).width <= maxW) break; }
  g.font = font(px);
  return px;
}
/** Material for something with words printed on it: lit by the ring light, but never too dark to read. */
export function printMat(t, { em = 0.55, rough = 0.85, transparent = false, side = THREE.FrontSide, metal = 0 } = {}) {
  return new THREE.MeshStandardMaterial({ map: t, emissive: "#ffffff", emissiveMap: t, emissiveIntensity: em,
    roughness: rough, metalness: metal, transparent, side, alphaTest: transparent ? 0.02 : 0 });
}
export const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.75, metalness: 0.05 }, o));

/** Hard white key from above, a crimson kicker from behind, a little fill. */
export function ringLight(scene, { key = [3, 16, 9], target = [0, 0, 0], k = 3.2, angle = 0.55, fill = 0.5,
  rim = [-9, 3, -7], rimK = 2.2, shadow = false, renderer = null } = {}) {
  scene.add(new THREE.HemisphereLight("#cfd3dc", "#1a1010", fill));
  const s = new THREE.SpotLight("#fffaf0", k, 0, angle, 0.45, 0);
  s.position.set(...key); s.target.position.set(...target); scene.add(s, s.target);
  if (shadow && renderer) {
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    s.castShadow = true; s.shadow.mapSize.set(2048, 2048); s.shadow.bias = -0.0015; s.shadow.radius = 3;
    s.shadow.camera.near = 2; s.shadow.camera.far = 60;
  }
  const r = new THREE.PointLight(P.crimson, rimK, 0, 0);
  r.position.set(...rim); scene.add(r);
  return { key: s, rim: r };
}

/** Visible shaft of the ring light: an open cone, additive, fading downward. */
export function beam(scene, { top = [0, 15, 0], r = 7, h = 24, a = 0.07, color = "#fff6e6" } = {}) {
  const t = tex(8, 256, (g, w, hh) => {
    const q = g.createLinearGradient(0, 0, 0, hh);
    q.addColorStop(0, "rgba(255,255,255,1)"); q.addColorStop(0.6, "rgba(255,255,255,.35)"); q.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = q; g.fillRect(0, 0, w, hh);
  });
  const m = new THREE.Mesh(new THREE.CylinderGeometry(0.4, r, h, 40, 1, true),
    new THREE.MeshBasicMaterial({ map: t, color, transparent: true, opacity: a, blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide, depthWrite: false }));
  m.position.set(top[0], top[1] - h / 2, top[2]);
  scene.add(m);
  return m;
}

/** Rosin dust hanging in the light. Returns update(t): the cloud drifts as one. */
export function motes(scene, n = 500, box = [20, 12, 10], center = [0, 1, 0], size = 0.05) {
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) pos.set([(rnd(i, 11) - 0.5) * box[0], (rnd(i, 12) - 0.5) * box[1], (rnd(i, 13) - 0.5) * box[2]], i * 3);
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const a = new THREE.Points(geo, new THREE.PointsMaterial({ color: "#b9b2a4", size, transparent: true, opacity: 0.55 }));
  const b = new THREE.Points(geo, new THREE.PointsMaterial({ color: "#8d867b", size: size * 0.7, transparent: true, opacity: 0.4 }));
  b.rotation.y = 2.1;
  scene.add(a, b);
  return (t) => {
    a.position.set(center[0] + 0.5 * Math.sin(t * 0.21), center[1] - 0.12 * t + 0.2 * Math.sin(t * 0.5), center[2]);
    b.position.set(center[0] - 0.4 * Math.cos(t * 0.17), center[1] + 0.3 - 0.07 * t, center[2] - 1);
    a.rotation.y = 0.02 * t; b.rotation.y = 2.1 - 0.03 * t;
  };
}

/** Ring canvas underfoot: a big lit plane with a faint weave. */
export function floor(scene, { y = 0, size = 80, color = "#3a3b3d", rough = 0.95, shadow = false, rep = 40 } = {}) {
  const t = tex(256, 256, (g, w, h) => {
    g.fillStyle = "#ffffff"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 3200; i++) {
      const v = 205 + Math.floor(rnd(i, 21) * 50);
      g.fillStyle = `rgb(${v},${v},${v})`;
      g.fillRect(rnd(i, 22) * w, rnd(i, 23) * h, 1 + rnd(i, 24) * 5, 1);
      g.fillRect(rnd(i, 25) * w, rnd(i, 26) * h, 1, 1 + rnd(i, 27) * 5);
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshStandardMaterial({ map: t, color, roughness: rough }));
  m.rotation.x = -Math.PI / 2; m.position.y = y; m.receiveShadow = shadow;
  scene.add(m);
  return m;
}

/** A rope through points (array of Vector3). Returns mesh with .set(points) to rebuild it when it moves. */
export function rope(scene, pts, { r = 0.1, color = P.paper, segs = 40, shadow = false, rough = 0.9 } = {}) {
  const m = new THREE.Mesh(new THREE.BufferGeometry(), mat(color, { roughness: rough }));
  m.castShadow = shadow;
  m.set = (p) => {
    m.geometry.dispose();
    m.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), segs, r, 7, false);
  };
  m.set(pts);
  scene.add(m);
  return m;
}
export const V = (x, y, z) => new THREE.Vector3(x, y, z);

/** Steel corner post with a cap. */
export function post(scene, x, z, y0, y1, r = 0.24, color = "#8a8d92") {
  const g = new THREE.Group();
  const p = new THREE.Mesh(new THREE.CylinderGeometry(r, r, y1 - y0, 20), mat(color, { roughness: 0.35, metalness: 0.8 }));
  p.position.y = (y0 + y1) / 2;
  const cap = new THREE.Mesh(new THREE.SphereGeometry(r * 1.25, 16, 10), mat("#b9bcc2", { roughness: 0.3, metalness: 0.8 }));
  cap.position.y = y1;
  g.add(p, cap); g.position.set(x, 0, z);
  scene.add(g);
  return g;
}

/** Screen px of a world point. */
const _v = new THREE.Vector3();
export function px(camera, p) {
  _v.copy(p).project(camera);
  return [(_v.x * 0.5 + 0.5) * W, (-_v.y * 0.5 + 0.5) * H];
}
/** Damped spring-ish settle: 1 → 0 wobble after t0. */
export const wob = (t, t0, f = 9, d = 3) => (t < t0 ? 0 : Math.exp(-d * (t - t0)) * Math.cos(f * (t - t0)));
/** Overshooting arrival 0 → 1. */
export const back = (p) => { p = clamp(p); const s = 1.6; const q = p - 1; return 1 + q * q * ((s + 1) * q + s); };
/** Format a count with thousands separators / decimals. */
export const fmt = (v, d = 0) => v.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
/** A thin straight strand (lace, string) between two points. */
export function strand(a, b, r = 0.03, color = P.paper) {
  const d = b.clone().sub(a);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 6), mat(color));
  m.position.copy(a).addScaledVector(d, 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
  return m;
}
