// Family E, "the records": shared bits for the plan-chest / zoning-map / notice / index-card scenes of Ep 9.
// No bloom, no tone mapping: flat drafting colours, cyan linework on dark paper.
import { THREE, W, H, clamp, ease, easeOut, easeIn, rnd } from "../stage.js";
export { THREE, W, H, clamp, ease, easeOut, easeIn, rnd };

export const P = { ink: "#0f0f0f", paper: "#f5f3ee", orange: "#f7931a", cyan: "#5ee7ff", muted: "#9b978d",
  line: "#2a2a28", red: "#ff5a4a", sheet: "#10171a", wood: "#15191a", wood2: "#1b2022" };
export const DISPLAY = "TBPTwelve, InterTight";
export const lerp = (a, b, p) => a + (b - a) * p;
export const seg = (t, a, b) => clamp((t - a) / (b - a));

export async function fonts() {
  await document.fonts.load("800 84px InterTight");
  await document.fonts.load("500 26px JetBrainsMono");
  await document.fonts.load("64px TBPTwelve");
  await document.fonts.load("64px TBPTwelveCut");
}

/** Renderer + scene + camera. Backdrop: ink with a cool wash where the lamp of the records room would be. */
export function stageE({ fov = 35, wash = [0.5, 0.3, 0.09], fog = null } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setSize(W, H);
  document.body.prepend(renderer.domElement);
  const scene = new THREE.Scene();
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d");
  g.fillStyle = P.ink; g.fillRect(0, 0, W, H);
  const r = g.createRadialGradient(W * wash[0], H * wash[1], 0, W * wash[0], H * wash[1], 1250);
  r.addColorStop(0, `rgba(94,231,255,${wash[2]})`); r.addColorStop(1, "rgba(94,231,255,0)");
  g.fillStyle = r; g.fillRect(0, 0, W, H);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  scene.background = tex;
  if (fog) scene.fog = new THREE.Fog(P.ink, fog[0], fog[1]);
  scene.add(new THREE.AmbientLight("#ffffff", 1.5));
  const sun = new THREE.DirectionalLight("#ffffff", 2.2); sun.position.set(-6, 14, 10); scene.add(sun);
  const camera = new THREE.PerspectiveCamera(fov, W / H, 0.1, 400);
  return { renderer, scene, camera, render: () => renderer.render(scene, camera) };
}

/** A canvas-backed plane. size in world units, px = canvas pixels across. Returns { mesh, g, cw, ch, tex, touch() }. */
export function sheet(w, h, px, { transparent = false, basic = true, fog = true } = {}) {
  const c = document.createElement("canvas"); c.width = px; c.height = Math.round(px * h / w);
  const g = c.getContext("2d");
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 16;
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent, side: THREE.DoubleSide, fog });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  return { mesh, g, cw: c.width, ch: c.height, tex, mat, touch: () => { tex.needsUpdate = true; } };
}

/** Dark box with cyan edges; origin at its centre. */
export function crate(w, h, d, { fill = P.wood, edge = P.cyan, eo = 0.85, lit = true } = {}) {
  const grp = new THREE.Group();
  const geo = new THREE.BoxGeometry(w, h, d);
  const mat = lit ? new THREE.MeshLambertMaterial({ color: fill }) : new THREE.MeshBasicMaterial({ color: fill });
  mat.polygonOffset = true; mat.polygonOffsetFactor = 1; mat.polygonOffsetUnits = 1;
  grp.add(new THREE.Mesh(geo, mat));
  if (edge) {
    const ln = new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: edge, transparent: true, opacity: eo }));
    grp.add(ln); grp.userData.edges = ln;
  }
  grp.userData.fill = mat;
  return grp;
}

/** Flat rectangle of a single colour (for strings, pots, shading). */
export function flat(w, h, color, opacity = 1) {
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ color, transparent: opacity < 1 || true, opacity, side: THREE.DoubleSide, depthWrite: false }));
}

/** Drafting-table / floor plane on XZ with a faint cyan grid that fades into the ink through fog. */
export function table(scene, y = 0, size = 160, cell = 2, alpha = 0.13) {
  const c = document.createElement("canvas"); c.width = c.height = 512;
  const g = c.getContext("2d");
  g.fillStyle = "#0d1112"; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = `rgba(94,231,255,${alpha})`; g.lineWidth = 2;
  for (let i = 0; i <= 4; i++) { const p = i * 128; g.globalAlpha = i % 4 === 0 ? 1 : 0.45;
    g.beginPath(); g.moveTo(p, 0); g.lineTo(p, 512); g.moveTo(0, p); g.lineTo(512, p); g.stroke(); }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 16;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(size / (cell * 4), size / (cell * 4));
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshBasicMaterial({ map: tex }));
  m.rotation.x = -Math.PI / 2; m.position.y = y; scene.add(m);
  return m;
}

/** Split text into words and flag the ones inside any `hot` phrase. */
export function toks(text, hot = []) {
  const norm = (w) => w.toLowerCase().replace(/[^a-z0-9$%]+/g, "");
  const ws = text.split(/\s+/).filter(Boolean).map((t) => ({ t, n: norm(t), hot: false }));
  for (const ph of hot) {
    const pw = ph.split(/\s+/).map(norm).filter(Boolean);
    for (let i = 0; i + pw.length <= ws.length; i++)
      if (pw.every((p, j) => ws[i + j].n === p)) for (let j = 0; j < pw.length; j++) ws[i + j].hot = true;
  }
  return ws;
}

/** Greedy wrap: returns lines = [{ words: [{t, hot, x, w, i}], w }]. `brk` = word indexes that must start a line. */
export function wrap(g, ws, maxW, font, brk = []) {
  g.font = font;
  const sp = g.measureText(" ").width, lines = [];
  let cur = [], x = 0;
  ws.forEach((w, i) => {
    const ww = g.measureText(w.t).width;
    if (cur.length && (x + ww > maxW || brk.includes(i))) { lines.push({ words: cur, w: x - sp }); cur = []; x = 0; }
    cur.push({ ...w, x, w: ww, i }); x += ww + sp;
  });
  if (cur.length) lines.push({ words: cur, w: x - sp });
  return lines;
}

/** Camera on a boom: looks at `target` from distance d, pitched down by `pitch` and yawed by `yaw` (radians). */
export function boom(camera, target, d, pitch, yaw = 0, roll = 0) {
  camera.position.set(target.x + d * Math.cos(pitch) * Math.sin(yaw), target.y + d * Math.sin(pitch), target.z + d * Math.cos(pitch) * Math.cos(yaw));
  camera.up.set(0, 1, 0);
  if (Math.abs(pitch) > 1.5) camera.up.set(0, 0, -1);
  camera.lookAt(target.x, target.y, target.z);
  if (roll) camera.rotateZ(roll);
}

/** Fine dust motes (points) in a box, for air in the room. Drift them by moving the returned object. */
export function motes(scene, n, box, color = "#4d5a5e", size = 0.06) {
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) pos.set([(rnd(i, 1) - 0.5) * box[0], (rnd(i, 2) - 0.5) * box[1], (rnd(i, 3) - 0.5) * box[2]], i * 3);
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color, size, transparent: true, opacity: 0.8 }));
  scene.add(pts); return pts;
}

/** Corner ticks + border for a drawing sheet canvas. */
export function drawingFrame(g, cw, ch, m = 28, color = P.cyan, a = 0.55) {
  g.save(); g.strokeStyle = color; g.globalAlpha = a; g.lineWidth = 3;
  g.strokeRect(m, m, cw - 2 * m, ch - 2 * m);
  g.lineWidth = 2; g.globalAlpha = a * 0.6;
  for (const [x, y] of [[m, m], [cw - m, m], [m, ch - m], [cw - m, ch - m]]) {
    g.beginPath(); g.moveTo(x - 16, y); g.lineTo(x + 16, y); g.moveTo(x, y - 16); g.lineTo(x, y + 16); g.stroke(); }
  g.restore();
}

/** Faint grid on a sheet canvas. */
export function grid(g, cw, ch, step = 50, a = 0.07) {
  g.save(); g.strokeStyle = P.cyan; g.lineWidth = 1;
  for (let x = step; x < cw; x += step) { g.globalAlpha = (x / step) % 4 ? a : a * 2.2; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, ch); g.stroke(); }
  for (let y = step; y < ch; y += step) { g.globalAlpha = (y / step) % 4 ? a : a * 2.2; g.beginPath(); g.moveTo(0, y); g.lineTo(cw, y); g.stroke(); }
  g.restore();
}

export const HEAD = `<!doctype html>`;
