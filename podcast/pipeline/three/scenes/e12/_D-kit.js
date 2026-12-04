// Ep 12, family D "the yard": night sky dome, gravel ground, fat verdigris linework, lettered plates,
// lattice pylons, lamps and steam. Scenes stay pure functions of t; everything random comes from rnd().
import { THREE, W, H, clamp, rnd, makeStage } from "../stage.js";
import { LineSegments2 } from "three/addons/lines/LineSegments2.js";
import { LineSegmentsGeometry } from "three/addons/lines/LineSegmentsGeometry.js";
import { LineMaterial } from "three/addons/lines/LineMaterial.js";

export const K = { ink: "#0f0f0f", paper: "#f5f3ee", orange: "#f7931a", verd: "#7fd1ae", muted: "#9b978d",
  line: "#2a2a28", red: "#ff5a4a", steel: "#161a19", fog: "#121a18" };

export async function fonts() {
  for (const f of ["800 84px InterTight", "700 40px InterTight", "500 26px JetBrainsMono", "64px TBPTwelve", "64px TBPTwelveCut"])
    await document.fonts.load(f);
}

/** Stage for the yard: sky dome with a low verdigris horizon, stars, gravel, fog. Call st.tick() before render. */
export function yard({ fov = 36, bloom = [0.3, 0.5, 0.7], fog = [60, 260], ground = true, stars = true, gravel = 70 } = {}) {
  const st = makeStage({ fov, shift: 0, bloom });
  const { scene, camera, renderer } = st;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.localClippingEnabled = true;
  camera.far = 1200; camera.updateProjectionMatrix();
  scene.background = new THREE.Color(K.ink);
  scene.fog = new THREE.Fog(K.fog, fog[0], fog[1]);

  const c = document.createElement("canvas"); c.width = 4; c.height = 512;
  const g = c.getContext("2d"), gr = g.createLinearGradient(0, 0, 0, 512);
  [[0, "#0b0c0c"], [0.3, "#0d100f"], [0.44, "#121a18"], [0.495, "#1b2c27"], [0.5, "#20362f"], [0.505, K.fog], [1, K.fog]]
    .forEach(([p, col]) => gr.addColorStop(p, col));
  g.fillStyle = gr; g.fillRect(0, 0, 4, 512);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const dome = new THREE.Group();
  dome.add(new THREE.Mesh(new THREE.SphereGeometry(900, 24, 24),
    new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false, depthWrite: false })));
  if (stars) {
    const n = 500, pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const th = rnd(i, 71) * Math.PI * 2, y = 0.08 + rnd(i, 72) * 0.9, r = Math.sqrt(1 - y * y);
      pos.set([850 * r * Math.cos(th), 850 * y, 850 * r * Math.sin(th)], i * 3);
    }
    const sg = new THREE.BufferGeometry(); sg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    dome.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: "#6f7a75", size: 1.7, sizeAttenuation: false, fog: false, depthWrite: false })));
  }
  dome.renderOrder = -10; scene.add(dome);

  if (ground) {
    const gc = document.createElement("canvas"); gc.width = gc.height = 512;
    const gg = gc.getContext("2d"); gg.fillStyle = "#111413"; gg.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 2600; i++) {
      const v = rnd(i, 81); gg.fillStyle = v > 0.92 ? "rgba(127,209,174,.22)" : v > 0.5 ? "rgba(155,151,141,.13)" : "rgba(0,0,0,.35)";
      const s = 1 + rnd(i, 82) * 2.2; gg.fillRect(rnd(i, 83) * 512, rnd(i, 84) * 512, s, s);
    }
    const gt = new THREE.CanvasTexture(gc); gt.colorSpace = THREE.SRGBColorSpace;
    gt.wrapS = gt.wrapT = THREE.RepeatWrapping; gt.repeat.set(gravel, gravel); gt.anisotropy = 8;
    const gm = new THREE.Mesh(new THREE.PlaneGeometry(1400, 1400), new THREE.MeshBasicMaterial({ map: gt }));
    gm.rotation.x = -Math.PI / 2; scene.add(gm); st.ground = gm;
  }
  scene.add(new THREE.HemisphereLight("#9fc9b9", "#0f0f0f", 1.1));
  const sun = new THREE.DirectionalLight("#dfe9e4", 1.6); sun.position.set(-6, 9, 8); scene.add(sun); st.sun = sun;
  st.dome = dome;
  st.tick = () => { dome.position.copy(camera.position); };
  return st;
}

/** Fat line segments (flat array of xyz pairs), width in px. */
export function fat(arr, color = K.verd, width = 2, { opacity = 1, fog = true, clip = null } = {}) {
  const g = new LineSegmentsGeometry(); g.setPositions(arr instanceof Float32Array ? arr : new Float32Array(arr));
  const m = new LineMaterial({ color, linewidth: width, transparent: opacity < 1, opacity });
  m.resolution.set(W, H); m.fog = fog;
  if (clip) m.clippingPlanes = clip;
  return new LineSegments2(g, m);
}
export const edges = (geo, color = K.verd, width = 1.6, angle = 20, o = {}) =>
  fat(new THREE.EdgesGeometry(geo, angle).attributes.position.array, color, width, o);

/** Dark solid with optional verdigris edges; origin at the middle of its base. */
export function block(w, h, d, { color = K.steel, edge = K.verd, ew = 1.6, eo = 1, basic = false } = {}) {
  const geo = new THREE.BoxGeometry(w, h, d); geo.translate(0, h / 2, 0);
  const grp = new THREE.Group();
  grp.add(new THREE.Mesh(geo, basic ? new THREE.MeshBasicMaterial({ color }) : new THREE.MeshLambertMaterial({ color })));
  if (edge) grp.add(edges(geo, edge, ew, 20, { opacity: eo }));
  return grp;
}
export const solid = (geo, color = K.steel) => new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color }));

/** A lettered plate: plane wu x hu world units carrying a canvas (ppu px per unit). draw(g, w, h, ...args). */
export function sign(wu, hu, ppu, draw, { opaque = false, fog = false } = {}) {
  const c = document.createElement("canvas"); c.width = Math.round(wu * ppu); c.height = Math.round(hu * ppu);
  const g = c.getContext("2d");
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(wu, hu),
    new THREE.MeshBasicMaterial({ map: tex, transparent: !opaque, fog, side: THREE.DoubleSide }));
  m.userData.redraw = (...a) => { g.clearRect(0, 0, c.width, c.height); draw(g, c.width, c.height, ...a); tex.needsUpdate = true; };
  m.userData.tex = tex; m.userData.g = g; m.userData.c = c;
  m.userData.redraw();
  return m;
}

/** Draw a run of coloured parts on a 2D canvas. parts: string or [[str, colour], ...]. Returns the width. */
export function text(g, parts, x, y, { size = 64, font = "TBPTwelve", weight = "", align = "left", color = K.paper, ls = 0 } = {}) {
  if (typeof parts === "string") parts = [[parts, color]];
  g.font = `${weight} ${size}px ${font}`.trim(); g.letterSpacing = `${ls}px`; g.textBaseline = "alphabetic"; g.textAlign = "left";
  const ws = parts.map((p) => g.measureText(p[0]).width), tot = ws.reduce((a, b) => a + b, 0);
  let x0 = align === "center" ? x - tot / 2 : align === "right" ? x - tot : x;
  parts.forEach((p, i) => { g.fillStyle = p[1] || color; g.fillText(p[0], x0, y); x0 += ws[i]; });
  return tot;
}
export function width(g, str, size, font = "TBPTwelve", weight = "", ls = 0) {
  g.font = `${weight} ${size}px ${font}`.trim(); g.letterSpacing = `${ls}px`; return g.measureText(str).width;
}
/** Largest size (<= max) at which str fits in maxW. */
export function fit(g, str, maxW, max, font = "TBPTwelve", weight = "", ls = 0) {
  const w = width(g, str, max, font, weight, ls); return w <= maxW ? max : Math.floor(max * maxW / w);
}
/** Plate background: dark sheet, thin border, corner bolts. */
export function sheet(g, w, h, { fill = "#131716", stroke = K.verd, lw = 4, bolts = true, alpha = 1 } = {}) {
  g.globalAlpha = alpha; g.fillStyle = fill; g.fillRect(0, 0, w, h); g.globalAlpha = 1;
  g.strokeStyle = stroke; g.lineWidth = lw; g.strokeRect(lw * 2, lw * 2, w - lw * 4, h - lw * 4);
  if (bolts) { g.fillStyle = stroke; for (const [x, y] of [[26, 26], [w - 26, 26], [26, h - 26], [w - 26, h - 26]]) { g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); } }
}

/** Soft additive glow (a lamp). */
const _glow = {};
export function glowTex(soft = 1) {
  if (_glow[soft]) return _glow[soft];
  const c = document.createElement("canvas"); c.width = c.height = 128;
  const g = c.getContext("2d"), r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.18 * soft, "rgba(255,255,255,.55)"); r.addColorStop(0.5, "rgba(255,255,255,.12)"); r.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  return (_glow[soft] = new THREE.CanvasTexture(c));
}
export function lamp(color = K.orange, size = 2, { fog = false } = {}) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog }));
  s.scale.set(size, size, 1); return s;
}
/** Pool of light lying on the ground. */
export function pool(color = K.orange, size = 10, opacity = 0.35) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size),
    new THREE.MeshBasicMaterial({ map: glowTex(), color, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity, fog: false }));
  m.rotation.x = -Math.PI / 2; m.position.y = 0.03; return m;
}
/** Soft drifting particles (steam, dust): returns Points with a Float32Array you move each frame. */
export function puffs(n, color = "#9fb5ad", size = 2.4, opacity = 0.16) {
  const pos = new Float32Array(n * 3), geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const p = new THREE.Points(geo, new THREE.PointsMaterial({ map: glowTex(2), color, size, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
  p.frustumCulled = false; p.userData.pos = pos; return p;
}

/** Hanging wire between two points, as segment pairs appended to out. */
export function catenary(out, a, b, sag = 1, n = 18) {
  let px = a[0], py = a[1], pz = a[2];
  for (let i = 1; i <= n; i++) {
    const u = i / n, x = a[0] + (b[0] - a[0]) * u, z = a[2] + (b[2] - a[2]) * u, y = a[1] + (b[1] - a[1]) * u - sag * 4 * u * (1 - u);
    out.push(px, py, pz, x, y, z); px = x; py = y; pz = z;
  }
  return out;
}

/** Lattice transmission tower of height h standing at the origin: segment array + crossarm tips. */
export function pylon(h, { arms = 3, spread = 1 } = {}) {
  const s = h / 20, P = [], L = (a, b) => P.push(a[0], a[1], a[2], b[0], b[1], b[2]);
  const bw = 2.3 * s, wy = h * 0.6, ww = 0.62 * s, tw = 0.34 * s, ty = h * 0.94;
  const half = (y) => (y <= wy ? bw + (ww - bw) * Math.pow(y / wy, 0.8) : ww + (tw - ww) * ((y - wy) / (ty - wy)));
  const ys = [0]; let y = 0, step = h * 0.15;
  while (y + step < ty - 0.2 * s) { y += step; ys.push(y); step = Math.max(step * 0.86, 0.9 * s); }
  ys.push(ty);
  const ring = (yy) => { const a = half(yy); return [[-a, yy, a], [a, yy, a], [a, yy, -a], [-a, yy, -a]]; };
  for (let i = 0; i < ys.length - 1; i++) {
    const A = ring(ys[i]), B = ring(ys[i + 1]);
    for (let k = 0; k < 4; k++) {
      const n = (k + 1) % 4;
      L(A[k], B[k]); L(B[k], B[n]); L(A[k], B[n]); L(A[n], B[k]);
    }
  }
  const T = ring(ty); for (let k = 0; k < 4; k++) L(T[k], [0, h, 0]);
  const tips = [];
  for (let a = 0; a < arms; a++) {
    const ay = h * (0.66 + 0.105 * a), span = (4.3 - 0.75 * a) * s * spread, hw = half(ay), d = 0.75 * s;
    for (const sx of [-1, 1]) {
      const tip = [sx * span, ay + 0.1 * s, 0];
      for (const sz of [-1, 1]) { L([sx * hw, ay + d * 0.5, sz * hw], tip); L([sx * half(ay - d), ay - d, sz * half(ay - d)], tip); }
      L([sx * hw, ay + d * 0.5, hw], [sx * hw, ay + d * 0.5, -hw]);
      L(tip, [tip[0], tip[1] - 0.7 * s, 0]);
      tips.push([tip[0], tip[1] - 0.7 * s, 0]);
    }
  }
  return { arr: P, tips, s };
}

/** Chain-link mesh texture (tiling). */
export function linkTex(color = "rgba(127,209,174,.5)") {
  const c = document.createElement("canvas"); c.width = c.height = 64;
  const g = c.getContext("2d"); g.strokeStyle = color; g.lineWidth = 2.2;
  g.beginPath(); g.moveTo(0, 32); g.lineTo(32, 0); g.lineTo(64, 32); g.lineTo(32, 64); g.closePath(); g.stroke();
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}
export function mesh(w, h, per = 0.42, opacity = 0.55) {
  const t = linkTex(); t.repeat.set(w / per, h / per);
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity, side: THREE.DoubleSide, depthWrite: false }));
}
export const lerp = (a, b, p) => a + (b - a) * p;
export { clamp };
