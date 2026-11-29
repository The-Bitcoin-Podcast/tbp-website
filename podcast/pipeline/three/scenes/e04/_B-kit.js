// Ep 4, family B (the fairground at full tilt): night-fair stage, marquee bulbs, sign painting and crowd helpers.
import { THREE, clamp, ease, easeOut, easeIn, rnd, makeStage, ready } from "../stage.js";
export { THREE, clamp, ease, easeOut, easeIn, rnd };
export const W = 1920, H = 1080;
export const P = { ink: "#0f0f0f", paper: "#f5f3ee", orange: "#f7931a", mag: "#ff6fb5", muted: "#9b978d",
  line: "#2a2a28", red: "#ff5a4a", stock: "#d8d0bd", wood: "#3a2a22", night: "#0b0a10" };
export const K = { orange: new THREE.Color(P.orange), mag: new THREE.Color(P.mag), paper: new THREE.Color(P.paper),
  red: new THREE.Color(P.red), warm: new THREE.Color("#ffd9a0"), muted: new THREE.Color(P.muted) };
export const TW = (px) => `${px}px TBPTwelve`;
export const TC = (px) => `${px}px TBPTwelveCut`;
export const IT = (px, w = 800) => `${w} ${px}px InterTight`;
export const MONO = (px, w = 500) => `${w} ${px}px JetBrainsMono`;

/** Load the fonts, build the scene (so canvas text can use them), then hand renderAt to the stage. */
export async function start(build) {
  await Promise.all(["64px TBPTwelve", "64px TBPTwelveCut", "800 64px InterTight", "700 64px InterTight",
    "500 26px JetBrainsMono", "700 26px JetBrainsMono"].map((f) => document.fonts.load(f)));
  ready(build());
}

/** The night fair: ink sky with coloured glows low on the horizon and far strings of lights. `up` lifts the subject (px). */
export function fair({ fov = 32, up = 0, bloom = [0.55, 0.55, 0.9], glows = null, seed = 1, far = 5, amb = 0.9, sun = 1.5 } = {}) {
  const s = makeStage({ fov, shift: 0, bloom });
  s.camera.setViewOffset(W, H, 0, up, W, H);
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d");
  g.fillStyle = P.night; g.fillRect(0, 0, W, H);
  for (const [x, y, r, col, a] of glows || [[0.2, 0.75, 900, "255,111,181", 0.2], [0.85, 0.6, 800, "247,147,26", 0.14]]) {
    const q = g.createRadialGradient(W * x, H * y, 0, W * x, H * y, r);
    q.addColorStop(0, `rgba(${col},${a})`); q.addColorStop(1, `rgba(${col},0)`);
    g.fillStyle = q; g.fillRect(0, 0, W, H);
  }
  for (let i = 0; i < 90; i++) {  // a few stars
    g.fillStyle = `rgba(245,243,238,${0.08 + rnd(i, seed) * 0.25})`;
    g.fillRect(rnd(i, seed + 1) * W, rnd(i, seed + 2) * H * 0.6, 2, 2);
  }
  for (let k = 0; k < far; k++) {  // far festoons, out of focus
    const x0 = rnd(k, seed + 3) * W * 0.8 - 100, x1 = x0 + 500 + rnd(k, seed + 4) * 700, y0 = 60 + rnd(k, seed + 5) * 420, sag = 40 + rnd(k, seed + 6) * 70;
    for (let i = 0; i <= 26; i++) {
      const u = i / 26, x = x0 + (x1 - x0) * u, y = y0 + sag * 4 * u * (1 - u) + (rnd(k, seed + 7) - 0.5) * 120 * u;
      g.fillStyle = (i + k) % 3 ? "rgba(255,217,160,.20)" : "rgba(255,111,181,.24)";
      g.beginPath(); g.arc(x, y, 3.2, 0, 7); g.fill();
    }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  s.scene.background = t;
  s.scene.add(new THREE.HemisphereLight("#c9b6d6", "#1c1410", amb));
  const d = new THREE.DirectionalLight("#ffe6c8", sun); d.position.set(4, 9, 8); s.scene.add(d);
  s.sun = d;
  return s;
}

export function cam(camera, p, l, roll = 0) {
  camera.position.set(p[0], p[1], p[2]);
  camera.up.set(Math.sin(roll), Math.cos(roll), 0);
  camera.lookAt(l[0], l[1], l[2]);
}

export function tex(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d"); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  t.redraw = (fn) => { g.clearRect(0, 0, w, h); fn(g, w, h); t.needsUpdate = true; };
  return t;
}

/** A flat sign: canvas w x h px painted by draw, `ww` world units wide. */
export function board(w, h, ww, draw, { seg = 1, opacity = 1, side = THREE.FrontSide } = {}) {
  const t = tex(w, h, draw);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(ww, ww * h / w, seg, 1),
    new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity, side }));
  m.userData = { tex: t, w: ww, h: ww * h / w };
  return m;
}

const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$~]+|[^a-z0-9%+]+$/g, "");
/** Draw a line of words, the hot ones in orange. align: left | center | right about x. Returns the width. */
export function words(g, text, hot, x, y, { font, color = P.paper, hotColor = P.orange, align = "left", gap = 0.3, hotFont = null } = {}) {
  const hs = new Set((hot || []).map(norm));
  const ws = text.split(/\s+/).filter(Boolean);
  g.textBaseline = "alphabetic"; g.textAlign = "left";
  g.font = font;
  const sp = g.measureText("n").width * gap * 2.2;
  const wd = ws.map((w) => { g.font = hs.has(norm(w)) && hotFont ? hotFont : font; return g.measureText(w).width; });
  const total = wd.reduce((a, b) => a + b, 0) + sp * (ws.length - 1);
  let cx = align === "center" ? x - total / 2 : align === "right" ? x - total : x;
  ws.forEach((w, i) => {
    const h = hs.has(norm(w));
    g.font = h && hotFont ? hotFont : font;
    g.fillStyle = h ? hotColor : color; g.fillText(w, cx, y); cx += wd[i] + sp;
  });
  return total;
}
/** Largest size (px) at which `text` fits `maxW` in the font made by mk(px). */
export function fit(g, text, mk, maxW, size) {
  for (let s = size; s > 20; s -= 2) { g.font = mk(s); if (g.measureText(text).width <= maxW) return s; }
  return 20;
}

/** Marquee bulbs at the given points; light them per frame with lit(). */
export function bulbs(pts, r = 0.07) {
  const m = new THREE.InstancedMesh(new THREE.SphereGeometry(r, 10, 8), new THREE.MeshBasicMaterial(), pts.length);
  const M = new THREE.Matrix4(), c = new THREE.Color(1, 1, 1);
  pts.forEach((p, i) => { M.makeTranslation(p[0], p[1], p[2]); m.setMatrixAt(i, M); m.setColorAt(i, c); });
  m.userData.pts = pts;
  return m;
}
const _c = new THREE.Color();
/** fn(i) -> [THREE.Color, intensity]; intensity above 1 blooms. */
export function lit(m, fn) {
  for (let i = 0; i < m.count; i++) { const [c, k] = fn(i); _c.copy(c).multiplyScalar(k); m.setColorAt(i, _c); }
  m.instanceColor.needsUpdate = true;
}
/** A smooth chase: one bulb in every `n` bright, travelling at `speed` bulbs a second. */
export const chase = (i, t, n = 3, speed = 5) => { const p = ((i - t * speed) % n + n) % n; return 0.18 + 2.6 * Math.pow(Math.max(0, 1 - Math.min(p, n - p)), 2); };
/** Points round a rectangle (centre cx,cy at depth z), about `step` apart. */
export function rectPts(cx, cy, w, h, step, z = 0) {
  const out = [], nx = Math.round(w / step), ny = Math.round(h / step);
  for (let i = 0; i < nx; i++) out.push([cx - w / 2 + (i / nx) * w, cy + h / 2, z]);
  for (let i = 0; i < ny; i++) out.push([cx + w / 2, cy + h / 2 - (i / ny) * h, z]);
  for (let i = 0; i < nx; i++) out.push([cx + w / 2 - (i / nx) * w, cy - h / 2, z]);
  for (let i = 0; i < ny; i++) out.push([cx - w / 2, cy - h / 2 + (i / ny) * h, z]);
  return out;
}
/** Points along a sagging string between a and b. */
export function festoon(a, b, n, sag = 0.5) {
  const out = [];
  for (let i = 0; i <= n; i++) { const u = i / n; out.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - sag * 4 * u * (1 - u), a[2] + (b[2] - a[2]) * u]); }
  return out;
}

export const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.8, metalness: 0.05, ...o });
export function box(w, h, d, color, x = 0, y = 0, z = 0, o = {}) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color, o)); m.position.set(x, y, z); return m;
}
export function cyl(r, h, color, x = 0, y = 0, z = 0, seg = 20, o = {}) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), mat(color, o)); m.position.set(x, y, z); return m;
}
/** Fairground ground: dark trodden earth with faint scuffs. */
export function ground(scene, y = 0, color = "#16130f", size = 120) {
  const t = tex(512, 512, (g, w, h) => {
    g.fillStyle = color; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd(i, 71) > 0.5 ? "255,220,180" : "0,0,0"},${0.02 + rnd(i, 72) * 0.05})`; g.fillRect(rnd(i, 73) * w, rnd(i, 74) * h, 2 + rnd(i, 75) * 10, 1 + rnd(i, 76) * 3); }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(size / 8, size / 8);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshStandardMaterial({ map: t, roughness: 1 }));
  m.rotation.x = -Math.PI / 2; m.position.y = y; scene.add(m);
  return m;
}

/** Peg people (a body and a head), instanced. place(i, x, y, z, s, lean) per frame. */
export function pegs(n, colorOf) {
  const body = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.13, 0.2, 0.62, 12), mat("#ffffff"), n);
  const head = new THREE.InstancedMesh(new THREE.SphereGeometry(0.15, 12, 10), mat("#ffffff"), n);
  const c = new THREE.Color();
  for (let i = 0; i < n; i++) { c.set(colorOf(i)); body.setColorAt(i, c); head.setColorAt(i, c.clone().lerp(new THREE.Color("#e9d9c4"), 0.75)); }
  body.frustumCulled = head.frustumCulled = false;
  const g = new THREE.Group(); g.add(body, head);
  const M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), sc = new THREE.Vector3();
  g.place = (i, x, y, z, s = 1, lean = 0) => {
    e.set(0, 0, lean); q.setFromEuler(e); sc.set(s, s, s);
    M.compose(v.set(x, y + 0.31 * s, z), q, sc); body.setMatrixAt(i, M);
    M.compose(v.set(x - Math.sin(lean) * 0.78 * s, y + (0.31 + Math.cos(lean) * 0.47) * s, z), q, sc); head.setMatrixAt(i, M);
  };
  g.done = () => { body.instanceMatrix.needsUpdate = true; head.instanceMatrix.needsUpdate = true; };
  return g;
}

/** Confetti: n paper flecks thrown from `from` at time t0, falling for the rest of the scene. */
export function confetti(n, seed = 5) {
  const m = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.11, 0.06), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), n);
  const cols = [K.orange, K.mag, K.paper, K.orange, K.mag], M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1), zero = new THREE.Vector3(0, 0, 0);
  for (let i = 0; i < n; i++) m.setColorAt(i, cols[i % 5]);
  m.frustumCulled = false;
  m.throwAt = (t, t0, from, { spread = 3, lift = 3, fall = 1, size = 1 } = {}) => {
    one.set(size, size, size);
    for (let i = 0; i < n; i++) {
      const dt = t - t0 - rnd(i, seed) * 0.3;
      if (dt < 0) { M.compose(v.set(0, -999, 0), q.identity(), zero); m.setMatrixAt(i, M); continue; }
      const a = rnd(i, seed + 1) * Math.PI * 2, r = spread * (0.15 + rnd(i, seed + 2)), vy = lift * (0.3 + rnd(i, seed + 3) * 0.9);
      const k = 1 - Math.exp(-dt * 1.8);  // air drag on the burst, then a slow flutter down
      v.set(from[0] + Math.cos(a) * r * k + Math.sin(dt * 2.1 + i) * 0.16, from[1] + vy * k * 0.5 - fall * (0.55 + rnd(i, seed + 4) * 0.75) * dt, from[2] + Math.sin(a) * r * k * 0.35);
      e.set(dt * (2 + rnd(i, seed + 5) * 4) + i, dt * (1 + rnd(i, seed + 6) * 3), i); q.setFromEuler(e);
      M.compose(v, q, one); m.setMatrixAt(i, M);
    }
    m.instanceMatrix.needsUpdate = true;
  };
  return m;
}

/** Reveal a board left-to-right (dir 1) or right-to-left (dir -1) by p, keeping its paint in place. */
export function wipe(m, p, dir = 1) {
  p = clamp(p, 0.0001, 1);
  const { tex: t, w } = m.userData;
  if (m.userData.x0 === undefined) m.userData.x0 = m.position.x;
  m.scale.x = p; t.repeat.x = p;
  t.offset.x = dir > 0 ? 0 : 1 - p;
  m.position.x = m.userData.x0 + dir * (-w / 2 + (w * p) / 2);
}

/** Small HTML caption helper for kicker / attribution chips that sit on the picture. */
export function chip(text, css) {
  const d = document.createElement("div"); d.textContent = text;
  d.style.cssText = `position:absolute;opacity:0;white-space:nowrap;font:500 26px JetBrainsMono;letter-spacing:.06em;text-transform:uppercase;color:${P.orange};text-shadow:0 2px 14px rgba(0,0,0,.9);${css || ""}`;
  document.body.appendChild(d); return d;
}
