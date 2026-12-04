// Ep 15, designer B: "the obituary desk". Shared helpers for the desk scenes only: the night room and its lamp,
// dark machine materials, carbon sheets with struck type on canvas, and word layout.
import { THREE, clamp, ease, easeOut, easeIn, rnd, makeStage, ready } from "../stage.js";

export { THREE, clamp, ease, easeOut, easeIn, rnd, ready };
export const K = { ink: "#0f0f0f", paper: "#f5f3ee", orange: "#f7931a", green: "#57d98a", muted: "#9b978d",
  line: "#2a2a28", red: "#ff5a4a", carbon: "#1b1c1b" };
export const seg = (t, a, b) => clamp((t - a) / (b - a));
export const mix = (a, b, p) => a + (b - a) * p;
export const back = (p) => { p = clamp(p); const c = 1.70158; return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2); };
export const U = 0.01;                                         // world units per layout px
export const D0 = 540 / Math.tan((15 * Math.PI) / 180) * U;    // at fov 30 and this distance, 1 layout px = 1 screen px
export const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$#]+|[^a-z0-9%]+$/g, "");

export async function fonts() {
  const need = ["64px TBPTwelve", "64px TBPTwelveCut", "700 64px InterTight", "600 64px InterTight", "500 26px JetBrainsMono", "600 26px JetBrainsMono"];
  await Promise.all(need.map((f) => document.fonts.load(f)));
}
export function canvas(w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; }
export function tex(c) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; return t; }

/** The desk at night: ink room, a lamp-green haze from one side, one warm pool of lamplight, a green rim. */
export function room({ fov = 30, bloom = [0.16, 0.4, 0.9], glow = [0.14, 0.08], warm = [0.85, 1.05], shadows = true, exposure = 1,
  key = [2, 13, 5], target = [0, 0, 0], keyI = 3.4, keyAngle = 0.62, hemi = 0.5, rim = [-9, 5, -7], rimI = 1.1 } = {}) {
  const st = makeStage({ fov, shift: 0, bloom });
  const { renderer, scene } = st;
  renderer.toneMapping = THREE.NoToneMapping; renderer.toneMappingExposure = exposure;
  const c = canvas(960, 540), g = c.getContext("2d");
  g.fillStyle = "#0b0c0b"; g.fillRect(0, 0, 960, 540);
  let r = g.createRadialGradient(glow[0] * 960, glow[1] * 540, 0, glow[0] * 960, glow[1] * 540, 620);
  r.addColorStop(0, "rgba(87,217,138,0.13)"); r.addColorStop(1, "rgba(87,217,138,0)");
  g.fillStyle = r; g.fillRect(0, 0, 960, 540);
  r = g.createRadialGradient(warm[0] * 960, warm[1] * 540, 0, warm[0] * 960, warm[1] * 540, 520);
  r.addColorStop(0, "rgba(247,147,26,0.07)"); r.addColorStop(1, "rgba(247,147,26,0)");
  g.fillStyle = r; g.fillRect(0, 0, 960, 540);
  scene.background = tex(c);
  if (shadows) { renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; }
  scene.add(new THREE.HemisphereLight(0xe6efe9, 0x3a352c, hemi));
  const spot = new THREE.SpotLight(0xfff0d8, keyI, 0, keyAngle, 0.9, 0);
  spot.position.set(...key); spot.target.position.set(...target); scene.add(spot, spot.target);
  if (shadows) {
    spot.castShadow = true; spot.shadow.mapSize.set(2048, 2048); spot.shadow.bias = -0.0006; spot.shadow.normalBias = 0.03;
    spot.shadow.radius = 6; spot.shadow.camera.near = 1; spot.shadow.camera.far = 70;
  }
  const rimL = new THREE.DirectionalLight(0x57d98a, rimI); rimL.position.set(...rim); scene.add(rimL);
  return { ...st, spot, rim: rimL };
}

export const mat = {
  iron: (c = "#2c2e2d", o = {}) => new THREE.MeshStandardMaterial({ color: new THREE.Color(c).multiplyScalar(2.1), metalness: 0.35, roughness: 0.48, ...o }),
  steel: (c = "#a9aeac", o = {}) => new THREE.MeshStandardMaterial({ color: new THREE.Color(c).multiplyScalar(0.75), metalness: 0.5, roughness: 0.24, ...o }),
  rubber: (c = "#141414", o = {}) => new THREE.MeshStandardMaterial({ color: new THREE.Color(c).multiplyScalar(1.6), metalness: 0.1, roughness: 0.34, ...o }),
  glow: (c = K.green, i = 1, o = {}) => new THREE.MeshStandardMaterial({ color: "#0c0d0c", emissive: c, emissiveIntensity: i, roughness: 0.5, ...o }),
};

/** The desk top: dark, faintly grained, takes the lamp's pool and shadows. */
export function deskTop(scene, { y = 0, size = 140, tone = "#262320" } = {}) {
  const c = canvas(1024, 1024), g = c.getContext("2d");
  g.fillStyle = "#8f8a82"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 900; i++) {
    const yy = rnd(i, 31) * 1024, x = rnd(i, 32) * 1024, l = 60 + rnd(i, 33) * 380;
    g.strokeStyle = rnd(i, 34) > 0.5 ? "rgba(0,0,0,0.10)" : "rgba(255,255,255,0.05)"; g.lineWidth = 1 + rnd(i, 35) * 2;
    g.beginPath(); g.moveTo(x, yy); g.lineTo(x + l, yy + (rnd(i, 36) - 0.5) * 6); g.stroke();
  }
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(7, 7);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshStandardMaterial({ color: tone, map: t, roughness: 0.62, metalness: 0.1 }));
  m.rotation.x = -Math.PI / 2; m.position.y = y; m.receiveShadow = true; scene.add(m);
  return m;
}

/** Motes drifting in the lamplight: keeps every frame alive. Returns update(t). */
export function motes(scene, n = 260, box = [22, 10, 14], center = [0, 4, 0], color = "#d9d4c4") {
  const pos = new Float32Array(n * 3), geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color, size: 0.045, transparent: true, opacity: 0.32, depthWrite: false }));
  scene.add(pts);
  return (t) => {
    for (let i = 0; i < n; i++) {
      const sp = 0.05 + rnd(i, 44) * 0.09;
      const x = ((rnd(i, 41) + t * sp * 0.35 + 0.02 * Math.sin(t * 0.7 + i)) % 1 - 0.5) * box[0];
      const y = ((rnd(i, 42) + t * sp * 0.22) % 1 - 0.5) * box[1];
      const z = (rnd(i, 43) - 0.5) * box[2] + 0.25 * Math.sin(t * 0.5 + i * 1.7);
      pos[i * 3] = center[0] + x; pos[i * 3 + 1] = center[1] + y; pos[i * 3 + 2] = center[2] + z;
    }
    geo.attributes.position.needsUpdate = true;
  };
}

/** A carbon sheet: dark stock that shows struck letters pale. Layout in px (w x h), drawn at `s` x for sharpness.
 *  paint(fn) redraws base + fn(g) and uploads; mesh is w*U by h*U, facing +z, origin at its centre. */
export function sheet(w, h, { s = 1.5, segs = [1, 1], glow = 1.0, tone = "#131413", lit = "#34352f", edge = true, hole = null } = {}) {
  const c = canvas(Math.round(w * s), Math.round(h * s)), g = c.getContext("2d");
  const base = canvas(c.width, c.height), b = base.getContext("2d");
  b.scale(s, s);
  b.fillStyle = tone; b.fillRect(0, 0, w, h);
  const sh = b.createLinearGradient(0, 0, w, h);                 // a slow sheen across the carbon coat
  sh.addColorStop(0, "rgba(245,243,238,0.045)"); sh.addColorStop(0.45, "rgba(245,243,238,0.0)"); sh.addColorStop(1, "rgba(87,217,138,0.03)");
  b.fillStyle = sh; b.fillRect(0, 0, w, h);
  for (let i = 0; i < Math.min(2600, (w * h) / 260); i++) {            // fibres and specks
    b.fillStyle = rnd(i, 51) > 0.6 ? "rgba(245,243,238,0.05)" : "rgba(0,0,0,0.22)";
    b.fillRect(rnd(i, 52) * w, rnd(i, 53) * h, 1 + rnd(i, 54) * 2.4, 1);
  }
  if (edge) { b.strokeStyle = "rgba(245,243,238,0.34)"; b.lineWidth = 2; b.strokeRect(1, 1, w - 2, h - 2); }
  if (hole) { b.fillStyle = "#050505"; b.beginPath(); b.arc(hole[0], hole[1], 7, 0, 7); b.fill();
    b.strokeStyle = "rgba(245,243,238,0.3)"; b.lineWidth = 1.5; b.beginPath(); b.arc(hole[0], hole[1], 9, 0, 7); b.stroke(); }
  g.scale(s, s);
  const t = tex(c);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w * U, h * U, segs[0], segs[1]),
    new THREE.MeshStandardMaterial({ color: lit, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: glow, roughness: 0.5, metalness: 0.08, side: THREE.DoubleSide }));
  m.castShadow = true; m.receiveShadow = true;
  let last = null;
  function paint(fn, key) {
    if (key !== undefined && key === last) return; last = key;
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); g.drawImage(base, 0, 0); g.restore();
    if (fn) fn(g); t.needsUpdate = true;
  }
  paint(null);
  return { c, g, tex: t, mesh: m, w, h, s, paint, base };
}
/** Place an upright sheet so its layout rect sits at screen (x0, y0) when the camera is at (0, camY, D0) looking down -z. */
export function place(mesh, x0, y0, w, h, camY = 0) { mesh.position.set((x0 + w / 2 - 960) * U, (540 - (y0 + h / 2)) * U + camY, 0); }

/** Largest size (px) at which `text` fits `maxW` in one line. */
export function fit(g, text, font, size, maxW) {
  g.font = font.replace("%", size); const w = g.measureText(text).width;
  return w > maxW ? Math.floor(size * maxW / w) : size;
}
/** Break text into lines of words. `font` uses % for the size. Returns { words:[{t,x,y,w,hot,line,k0}], lines, n, bottom }.
 *  Pass `breaks` (array of word counts per line) to force the breaks. */
export function flow(g, text, { font, size, x = 0, y = 0, maxW = 1000, lh = 1.16, hot = [], breaks = null, align = "left" }) {
  g.font = font.replace("%", size);
  const hs = new Set(hot.map(norm)), sp = g.measureText(" ").width, raw = text.split(/\s+/).filter(Boolean);
  const words = []; let cx = 0, line = 0, k = 0, inLine = 0;
  raw.forEach((t) => {
    const w = g.measureText(t).width;
    const brk = breaks ? inLine >= breaks[line] : (cx + w > maxW && cx > 0);
    if (brk) { line++; cx = 0; inLine = 0; }
    words.push({ t, x: cx, y: y + line * size * lh, w, hot: hs.has(norm(t)), line, k0: k });
    cx += w + sp; k += t.length + 1; inLine++;
  });
  const lines = line + 1;
  for (let l = 0; l < lines; l++) {
    const ws = words.filter((q) => q.line === l), lw = ws[ws.length - 1].x + ws[ws.length - 1].w;
    const off = align === "center" ? x + (maxW - lw) / 2 : align === "right" ? x + maxW - lw : x;
    ws.forEach((q) => { q.x += off; q.lw = lw; });
  }
  return { words, lines, n: k, size, font: font.replace("%", size), bottom: y + (lines - 1) * size * lh };
}
/** Draw the first `n` characters of a flow (all when n is omitted). y is the baseline. */
export function type(g, f, { n = Infinity, color = K.paper, hotColor = K.orange, alpha = 1, jitter = 0 } = {}) {
  g.font = f.font; g.textBaseline = "alphabetic"; g.globalAlpha = alpha;
  for (const q of f.words) {
    if (q.k0 >= n) break;
    g.fillStyle = q.hot ? hotColor : color;
    const s = q.k0 + q.t.length <= n ? q.t : q.t.slice(0, Math.max(0, Math.floor(n - q.k0)));
    g.fillText(s, q.x, q.y + (jitter ? (rnd(q.k0, 7) - 0.5) * jitter : 0));
  }
  g.globalAlpha = 1;
}
/** Small mono label (kicker, date). */
export function label(g, text, x, y, { size = 26, color = K.orange, weight = 500, align = "left", track = 0.06, upper = true } = {}) {
  g.font = `${weight} ${size}px JetBrainsMono`; g.fillStyle = color; g.textAlign = align; g.textBaseline = "alphabetic";
  g.letterSpacing = `${size * track}px`; g.fillText(upper ? text.toUpperCase() : text, x, y); g.letterSpacing = "0px"; g.textAlign = "left";
}
/** Green linework on the edges of a mesh. */
export function edges(mesh, color = K.green, opacity = 0.55, angle = 30) {
  const l = new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry, angle), new THREE.LineBasicMaterial({ color, transparent: true, opacity }));
  mesh.add(l); return l;
}
/** Aim the camera with a roll (radians). */
export function aim(camera, pos, at, roll = 0) {
  camera.position.set(...pos); camera.up.set(Math.sin(roll), Math.cos(roll), 0); camera.lookAt(...at);
}
/** Camera straight above the desk (looking down -y), screen-up = -z, with a roll. */
export function aimDown(camera, pos, at, roll = 0) {
  camera.position.set(...pos); camera.up.set(Math.sin(roll), 0, -Math.cos(roll)); camera.lookAt(...at);
}
export const HEAD = `<script type="importmap">{ "imports": { "three": "/podcast/pipeline/three/node_modules/three/build/three.module.js", "three/addons/": "/podcast/pipeline/three/node_modules/three/examples/jsm/" } }</script>`;
