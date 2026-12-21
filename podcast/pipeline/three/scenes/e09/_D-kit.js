// Ep 9, family D: the hearing room. Small builders shared by D's scenes (dark panels, cyan linework).
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { rnd, W, H } from "../stage.js";

export const CY = "#5ee7ff", OR = "#f7931a", PAPER = "#f5f3ee", INK = "#0f0f0f", MUTED = "#9b978d";

export async function fonts() {
  for (const f of ["800 84px InterTight", "700 64px InterTight", "600 40px InterTight", "500 26px JetBrainsMono",
    "64px TBPTwelve", "64px TBPTwelveCut"]) await document.fonts.load(f);
}

/** Dark drafting paper behind everything: faint cyan grid, one soft glow, vignette. No tone mapping. */
export function backdrop(stage, { gx = 0.5, gy = 0.35, glow = "94,231,255", ga = 0.09, gr = 1100, grid = 60 } = {}) {
  stage.renderer.toneMapping = THREE.NoToneMapping;
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d");
  g.fillStyle = "#0b0f12"; g.fillRect(0, 0, W, H);
  for (let i = 0, x = 0; x <= W; x += grid, i++) { g.fillStyle = `rgba(94,231,255,${i % 4 ? 0.022 : 0.05})`; g.fillRect(x, 0, 1, H); }
  for (let i = 0, y = 0; y <= H; y += grid, i++) { g.fillStyle = `rgba(94,231,255,${i % 4 ? 0.022 : 0.05})`; g.fillRect(0, y, W, 1); }
  let r = g.createRadialGradient(W * gx, H * gy, 0, W * gx, H * gy, gr);
  r.addColorStop(0, `rgba(${glow},${ga})`); r.addColorStop(1, `rgba(${glow},0)`);
  g.fillStyle = r; g.fillRect(0, 0, W, H);
  r = g.createRadialGradient(W / 2, H / 2, 500, W / 2, H / 2, 1250);
  r.addColorStop(0, "rgba(0,0,0,0)"); r.addColorStop(1, "rgba(0,0,0,0.6)");
  g.fillStyle = r; g.fillRect(0, 0, W, H);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  stage.scene.background = tex;
}

export function lights(scene, { key = 1.5, amb = 0.75, pos = [5, 12, 9] } = {}) {
  const h = new THREE.HemisphereLight("#bfefff", "#0b0f12", amb); scene.add(h);
  const d = new THREE.DirectionalLight("#ffffff", key); d.position.set(...pos); scene.add(d);
  return { h, d };
}

export function box(w, h, d, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const g = new THREE.BoxGeometry(w, h, d);
  if (rx || ry || rz) g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)));
  g.translate(x, y, z); return g;
}
export function cyl(r1, r2, h, x = 0, y = 0, z = 0, seg = 24, rx = 0, rz = 0) {
  const g = new THREE.CylinderGeometry(r1, r2, h, seg);
  if (rx || rz) g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, 0, rz)));
  g.translate(x, y, z); return g;
}

/** Dark solid with edge linework from a list of geometries. */
export function model(geos, { fill = "#121a1e", edge = CY, eo = 0.85, thresh = 25, rough = 0.9 } = {}) {
  const grp = new THREE.Group();
  const mesh = new THREE.Mesh(mergeGeometries(geos), new THREE.MeshStandardMaterial({
    color: fill, roughness: rough, metalness: 0, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }));
  const lines = new THREE.LineSegments(mergeGeometries(geos.map((g) => new THREE.EdgesGeometry(g, thresh))),
    new THREE.LineBasicMaterial({ color: edge, transparent: true, opacity: eo }));
  grp.add(mesh, lines); grp.fill = mesh; grp.lines = lines;
  return grp;
}

/** One chair's boxes; stands on y=0, sitter faces -z (the back rest is on the +z side). */
export function chairGeos(x = 0, z = 0, s = 1, ry = 0) {
  const parts = [box(1, 0.09, 1, 0, 0.95, 0), box(1, 1.05, 0.09, 0, 1.6, 0.46)];
  for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) parts.push(box(0.07, 0.95, 0.07, a * 0.44, 0.475, b * 0.44));
  const m = new THREE.Matrix4().compose(new THREE.Vector3(x, 0, z),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), new THREE.Vector3(s, s, s));
  parts.forEach((p) => p.applyMatrix4(m));
  return parts;
}
export function chairs(list, opts = {}) {
  const geos = [];
  for (const c of list) geos.push(...chairGeos(c.x, c.z, c.s || 1, c.ry || 0));
  return model(geos, Object.assign({ fill: "#10171b", eo: 0.55 }, opts));
}

/** Floor grid of lines on y. */
export function floorGrid(size = 80, step = 2, y = 0, color = CY, opacity = 0.12) {
  const p = [];
  for (let a = -size / 2; a <= size / 2 + 1e-6; a += step) { p.push(a, y, -size / 2, a, y, size / 2, -size / 2, y, a, size / 2, y, a); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
  return new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color, transparent: true, opacity }));
}

/** Soft additive pool of light (a disc in XY; rotate it yourself). */
export function pool(r = 5, color = "255,255,255", a = 0.5) {
  const c = document.createElement("canvas"); c.width = c.height = 256;
  const g = c.getContext("2d"), gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, `rgba(${color},${a})`); gr.addColorStop(0.55, `rgba(${color},${a * 0.35})`); gr.addColorStop(1, `rgba(${color},0)`);
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Mesh(new THREE.PlaneGeometry(2 * r, 2 * r), new THREE.MeshBasicMaterial({
    map: t, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
}

export function canvasTex(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d"); if (draw) draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.g = g; t.cv = c;
  return t;
}
export function plane(tex, w, h, { opacity = 1, add = false, anchorLeft = false } = {}) {
  const geo = new THREE.PlaneGeometry(w, h);
  if (anchorLeft) geo.translate(w / 2, 0, 0);
  return new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity, depthWrite: false,
    blending: add ? THREE.AdditiveBlending : THREE.NormalBlending, side: THREE.DoubleSide }));
}
/** Largest size (px) at which `text` fits maxW; font = (px) => css font string. Leaves g.font set. */
export function fit(g, text, font, maxW, px) {
  for (; px > 12; px -= 2) { g.font = font(px); if (g.measureText(text).width <= maxW) break; }
  g.font = font(px); return px;
}

/** Drifting motes; returns update(t). */
export function motes(scene, n = 260, size = [30, 16, 20], center = [0, 0, 0], color = CY, pt = 0.07, opacity = 0.45) {
  const pos = new Float32Array(n * 3), geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color, size: pt, transparent: true, opacity, depthWrite: false }));
  scene.add(pts);
  const upd = (t) => {
    for (let i = 0; i < n; i++) {
      const sp = 0.12 + 0.3 * rnd(i, 4);
      let y = (rnd(i, 2) + t * sp / size[1]) % 1;
      pos[i * 3] = center[0] + (rnd(i, 1) - 0.5) * size[0] + 0.5 * Math.sin(t * 0.5 + i);
      pos[i * 3 + 1] = center[1] + (y - 0.5) * size[1];
      pos[i * 3 + 2] = center[2] + (rnd(i, 3) - 0.5) * size[2] + 0.4 * Math.cos(t * 0.4 + i * 1.7);
    }
    geo.attributes.position.needsUpdate = true;
  };
  upd.points = pts;
  return upd;
}

/** A microphone head (capsule along Y, centre at origin) with a wire grille drawn as linework. */
export function mic({ r = 0.5, len = 1.2, fill = "#10181c", edge = CY, eo = 0.8, rings = 9, longs = 14 } = {}) {
  const grp = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(r * 0.985, len, 10, 28),
    new THREE.MeshStandardMaterial({ color: fill, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }));
  const prof = [];                                   // (rho, y) along the capsule from top to bottom
  const cs = 8;
  for (let i = 0; i <= cs; i++) { const a = (i / cs) * Math.PI / 2; prof.push([r * Math.sin(a), len / 2 + r * Math.cos(a)]); }
  for (let i = 1; i < rings; i++) prof.push([r, len / 2 - (i / rings) * len]);
  for (let i = 0; i <= cs; i++) { const a = Math.PI / 2 + (i / cs) * Math.PI / 2; prof.push([r * Math.sin(a), -len / 2 + r * Math.cos(a)]); }
  const p = [], seg = 40;
  for (const [rho, y] of prof) { if (rho < 0.02) continue;
    for (let k = 0; k < seg; k++) { const a = (k / seg) * Math.PI * 2, b = ((k + 1) / seg) * Math.PI * 2;
      p.push(rho * Math.cos(a), y, rho * Math.sin(a), rho * Math.cos(b), y, rho * Math.sin(b)); } }
  for (let k = 0; k < longs; k++) { const a = (k / longs) * Math.PI * 2;
    for (let i = 0; i < prof.length - 1; i++) p.push(prof[i][0] * Math.cos(a), prof[i][1], prof[i][0] * Math.sin(a),
      prof[i + 1][0] * Math.cos(a), prof[i + 1][1], prof[i + 1][0] * Math.sin(a)); }
  const lg = new THREE.BufferGeometry(); lg.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
  const lines = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: edge, transparent: true, opacity: eo }));
  const collar = model([cyl(r * 0.5, r * 0.42, r * 1.1, 0, -len / 2 - r * 1.45, 0), cyl(r * 0.62, r * 0.62, r * 0.18, 0, -len / 2 - r * 0.95, 0)], { fill, edge, eo });
  grp.add(body, lines, collar); grp.lines = lines; grp.body = body;
  return grp;
}
/** A bent tube through points ([x,y,z]...). */
export function tube(points, radius = 0.08, color = "#2c3d44") {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
  return new THREE.Mesh(new THREE.TubeGeometry(curve, 48, radius, 8), new THREE.MeshStandardMaterial({ color, roughness: 0.5 }));
}
/** Wall panelling: verticals and two rails, as lines in XY at z. */
export function panelling(w = 60, h = 20, n = 16, y0 = -6, z = 0, color = CY, opacity = 0.14) {
  const p = [];
  for (let i = 0; i <= n; i++) { const x = -w / 2 + (i / n) * w; p.push(x, y0, z, x, y0 + h, z); }
  for (const yy of [y0, y0 + h * 0.3, y0 + h * 0.34, y0 + h]) p.push(-w / 2, yy, z, w / 2, yy, z);
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
  return new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color, transparent: true, opacity }));
}
export const HEAD = `<script type="importmap">{ "imports": { "three": "/podcast/pipeline/three/node_modules/three/build/three.module.js", "three/addons/": "/podcast/pipeline/three/node_modules/three/examples/jsm/" } }<\/script>`;
