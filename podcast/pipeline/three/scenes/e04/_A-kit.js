// Ep 4, family A (the evidence board and the investigator's desk): shared desk, lamp, paper and type helpers.
import { THREE, clamp, ease, easeOut, easeIn, rnd, makeStage, ready } from "../stage.js";
export { THREE, clamp, ease, easeOut, easeIn, rnd, ready };
export const W = 1920, H = 1080;
export const P = { ink: "#0f0f0f", paper: "#f5f3ee", orange: "#f7931a", magenta: "#ff6fb5", muted: "#9b978d",
  line: "#2a2a28", red: "#ff5a4a", manila: "#d6b06a", card: "#efe9d8", coal: "#1c1b19" };
export const TW = (px) => `${px}px TBPTwelve`;
export const TC = (px) => `${px}px TBPTwelveCut`;
export const IT = (px, w = 800) => `${w} ${px}px InterTight`;
export const MONO = (px, w = 600) => `${w} ${px}px JetBrainsMono`;

export async function fonts() {
  await Promise.all(["800 84px InterTight", "700 84px InterTight", "600 32px JetBrainsMono", "500 32px JetBrainsMono",
    "700 32px JetBrainsMono", "64px TBPTwelve", "64px TBPTwelveCut"].map((f) => document.fonts.load(f)));
}

/** Stage with the family's own look: near-black room, subject lifted clear of the caption zone, lamp vignette. */
export function stage({ fov = 30, up = 0.13, bloom = [0.15, 0.5, 0.92], bg = "#060504", vig = 0.8 } = {}) {
  const s = makeStage({ fov, shift: 0, bloom });
  s.camera.setViewOffset(W, H, 0, H * up, W, H);
  s.scene.background = new THREE.Color(bg);
  s.renderer.shadowMap.enabled = true; s.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const v = document.createElement("div");
  v.style.cssText = `position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 78% 88% at 50% 40%, rgba(0,0,0,0) 48%, rgba(0,0,0,${vig}) 100%)`;
  document.body.appendChild(v);
  return s;
}

export function cam(camera, p, l, roll = 0, top = false) {
  camera.position.set(p[0], p[1], p[2]);
  if (top) camera.up.set(Math.sin(roll), 0, -Math.cos(roll)); else camera.up.set(Math.sin(roll), Math.cos(roll), 0);
  camera.lookAt(l[0], l[1], l[2]);
}

export function canvasTex(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d"); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  t.redraw = (fn) => { fn(g, w, h); t.needsUpdate = true; };
  return t;
}

/** Paper / card stock fill with a little fibre and a soft edge. */
export function paper(g, w, h, color = P.card, k = 1, n = 500) {
  g.fillStyle = color; g.fillRect(0, 0, w, h);
  for (let i = 0; i < n; i++) {
    g.fillStyle = `rgba(${rnd(i, k) > 0.5 ? "0,0,0" : "255,255,255"},${0.02 + rnd(i, k + 1) * 0.04})`;
    g.fillRect(rnd(i, k + 2) * w, rnd(i, k + 3) * h, 1 + rnd(i, k + 4) * 4, 1 + rnd(i, k + 5) * 2);
  }
  g.strokeStyle = "rgba(0,0,0,.10)"; g.lineWidth = 6; g.strokeRect(0, 0, w, h);
}

/** The walnut desk top. */
export function desk(scene, { tone = "#47301d", size = 90 } = {}) {
  const t = canvasTex(1024, 1024, (g, w, h) => {
    g.fillStyle = tone; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 800; i++) {
      const y = rnd(i, 11) * h, x = rnd(i, 12) * w, l = 120 + rnd(i, 13) * 600;
      g.strokeStyle = rnd(i, 14) > 0.5 ? `rgba(0,0,0,${0.05 + rnd(i, 15) * 0.13})` : `rgba(255,200,140,${0.02 + rnd(i, 16) * 0.05})`;
      g.lineWidth = 1 + rnd(i, 17) * 3;
      for (const ox of [0, -w]) { g.beginPath(); g.moveTo(x + ox, y);
        g.bezierCurveTo(x + ox + l / 3, y + (rnd(i, 18) - 0.5) * 9, x + ox + 2 * l / 3, y + (rnd(i, 19) - 0.5) * 9, x + ox + l, y); g.stroke(); }
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 3);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshLambertMaterial({ map: t }));
  m.rotation.x = -Math.PI / 2; m.receiveShadow = true; scene.add(m);
  return m;
}

/** The one lamp: a warm spot with soft shadows, plus a little cool fill. */
export function lamp(scene, { pos = [-8, 15, -5], target = [0, 0, 0], color = "#ffdcae", intensity = 3.3, angle = 0.62,
  penumbra = 0.8, ambient = 0.75 } = {}) {
  const l = new THREE.SpotLight(color, intensity, 0, angle, penumbra, 0);
  l.position.set(...pos); l.target.position.set(...target); scene.add(l, l.target);
  l.castShadow = true; l.shadow.mapSize.set(2048, 2048); l.shadow.bias = -0.0006; l.shadow.normalBias = 0.03;
  l.shadow.radius = 5; l.shadow.camera.near = 2; l.shadow.camera.far = 70;
  const amb = new THREE.AmbientLight("#9a8fa6", ambient); scene.add(amb);
  return { light: l, amb };
}

/** Dust motes drifting through the lamp beam: returns update(t). */
export function motes(scene, { n = 240, box = [24, 9, 16], y0 = 0.4, c = [0, 0, 0], size = 0.042 } = {}) {
  const pos = new Float32Array(n * 3), geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: "#ffe2b8", size, transparent: true, opacity: 0.26, depthWrite: false }));
  pts.frustumCulled = false; scene.add(pts);
  return (t) => {
    for (let i = 0; i < n; i++) {
      pos[i * 3] = c[0] + (rnd(i, 1) - 0.5) * box[0] + Math.sin(t * 0.35 + i) * 0.5;
      pos[i * 3 + 1] = c[1] + y0 + ((rnd(i, 2) * box[1] + t * (0.1 + rnd(i, 4) * 0.14)) % box[1]);
      pos[i * 3 + 2] = c[2] + (rnd(i, 3) - 0.5) * box[2] + Math.cos(t * 0.28 + i * 1.7) * 0.5;
    }
    geo.attributes.position.needsUpdate = true;
  };
}

/** A thin slab lying on the desk (x by z), its top face carrying `tex` (image top = far edge). */
export function slab(w, d, tex, { h = 0.03, color = "#ffffff", edge = "#cdc5b2", basic = false } = {}) {
  const M = basic ? THREE.MeshBasicMaterial : THREE.MeshLambertMaterial;
  const top = new M({ map: tex || null, color }), side = new THREE.MeshLambertMaterial({ color: edge });
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [side, side, top, side, side, side]);
  m.castShadow = m.receiveShadow = true;
  return m;
}
/** An upright panel (x by y), its front (+z) face carrying `tex`. */
export function panel(w, h, tex, { d = 0.05, color = "#ffffff", edge = "#cdc5b2" } = {}) {
  const f = new THREE.MeshLambertMaterial({ map: tex || null, color }), side = new THREE.MeshLambertMaterial({ color: edge });
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [side, side, side, side, f, side]);
  m.castShadow = m.receiveShadow = true;
  return m;
}
export function box(w, h, d, color, { x = 0, y = 0, z = 0 } = {}) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshLambertMaterial({ color }));
  m.position.set(x, y, z); m.castShadow = m.receiveShadow = true;
  return m;
}
/** A cylinder between two points. */
export function rod(a, b, r, color) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 14), new THREE.MeshLambertMaterial({ color }));
  m.position.copy(A).addScaledVector(d, 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  m.castShadow = true;
  return m;
}
/** A pushpin; `axis` "y" stands on the desk, "z" sticks out of a board. */
export function pushpin(color = P.magenta, axis = "y") {
  const g = new THREE.Group();
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 12), new THREE.MeshLambertMaterial({ color, emissive: color, emissiveIntensity: 0.25 }));
  head.position.y = 0.3; head.castShadow = true;
  const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.3, 6), new THREE.MeshLambertMaterial({ color: "#bdbdbd" }));
  pin.position.y = 0.15;
  g.add(head, pin);
  if (axis === "z") g.rotation.x = Math.PI / 2;
  return g;
}
/** A length of string between points (through optional mid points); .grow(p) draws it on. */
export function string(pts, { color = P.magenta, r = 0.035, seg = 48 } = {}) {
  const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
  const geo = new THREE.TubeGeometry(curve, seg, r, 6, false);
  const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color, emissive: color, emissiveIntensity: 0.3 }));
  m.castShadow = true;
  m.grow = (p) => geo.setDrawRange(0, Math.floor(clamp(p) * seg) * 36);
  return m;
}
export function pencil(len = 6.5, color = P.orange) {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, len, 6), new THREE.MeshLambertMaterial({ color }));
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.5, 6), new THREE.MeshLambertMaterial({ color: "#e2c79c" }));
  tip.position.y = len / 2 + 0.25;
  const lead = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.17, 6), new THREE.MeshLambertMaterial({ color: "#222" }));
  lead.position.y = len / 2 + 0.42;
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.135, 0.35, 8), new THREE.MeshLambertMaterial({ color: P.magenta }));
  cap.position.y = -len / 2 - 0.17;
  g.add(b, tip, lead, cap); g.children.forEach((c) => (c.castShadow = true));
  const o = new THREE.Group(); g.rotation.z = Math.PI / 2; g.position.y = 0.13; o.add(g);
  return o;
}

// ---- type on canvas ----
export const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%]+$/g, "");
/** Break `text` into lines no wider than maxW at the canvas's current font. */
export function wrap(g, text, maxW) {
  const sp = g.measureText(" ").width, out = []; let cur = [], x = 0;
  for (const w of text.split(/\s+/).filter(Boolean)) {
    const wd = g.measureText(w).width;
    if (cur.length && x + wd > maxW) { out.push(cur); cur = []; x = 0; }
    cur.push({ w, x, wd }); x += wd + sp;
  }
  if (cur.length) out.push(cur);
  out.forEach((l) => (l.width = l[l.length - 1].x + l[l.length - 1].wd));
  return out;
}
/** Largest size at which `text` wraps into ≤ maxLines inside boxW x boxH. Returns { size, cap, step, L }. */
export function fitWrap(g, text, fontFn, boxW, boxH, maxLines = 3, start = 400, gap = 0.42) {
  for (let s = start; s > 12; s -= 2) {
    g.font = fontFn(s);
    const cap = g.measureText("H").actualBoundingBoxAscent, L = wrap(g, text, boxW);
    const wmax = Math.max(...L.map((l) => l.width));
    if (L.length <= maxLines && wmax <= boxW && L.length * cap + (L.length - 1) * cap * gap <= boxH)
      return { size: s, cap, step: cap * (1 + gap), L, font: fontFn(s) };
  }
  return null;
}
/** Draw fitted lines with the top of the first line's capitals at y0. Returns word boxes {w,x,y(baseline),wd,cap,hot}. */
export function drawFit(g, F, x0, y0, { color = P.ink, hot = [], hotColor = P.orange, align = "left", boxW = 0, chars = 1e9 } = {}) {
  const H = new Set(hot.map(norm)), out = []; let n = 0;
  g.font = F.font; g.textBaseline = "alphabetic"; g.textAlign = "left";
  F.L.forEach((l, i) => {
    const off = align === "center" ? (boxW - l.width) / 2 : 0, y = y0 + F.cap + i * F.step;
    for (const o of l) {
      const isHot = H.has(norm(o.w)), b = { w: o.w, x: x0 + off + o.x, y, wd: o.wd, cap: F.cap, hot: isHot };
      out.push(b);
      const k = Math.max(0, Math.min(o.w.length, chars - n)); n += o.w.length;
      if (k > 0) { g.fillStyle = isHot ? hotColor : color; g.fillText(o.w.slice(0, k), b.x, y); }
    }
  });
  return out;
}
