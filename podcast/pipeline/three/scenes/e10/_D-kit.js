// Ep 10 family D (the type cases): wood, brass, type blocks, drawers, compartment cases, lights.
import { THREE, rnd, W, H } from "../stage.js";
export { W, H };
export const K = { teal: "#2dd4bf", orange: "#f7931a", paper: "#f5f3ee", ink: "#0f0f0f", muted: "#9b978d", line: "#2a2a28", red: "#ff5a4a" };

export async function loadFonts() {
  await Promise.all(["64px TBPTwelve", "64px TBPTwelveCut", "800 64px InterTight", "700 64px InterTight", "600 64px InterTight", "500 26px JetBrainsMono"]
    .map((f) => document.fonts.load(f)));
}

/** Own backdrop: ink with a low teal wash and a faint warm lamp. */
export function backdrop(scene, { gx = 0.15, gy = 0.2, a = 0.13, wx = 0.85, wy = 0.0, wa = 0.07 } = {}) {
  const c = document.createElement("canvas"); c.width = 960; c.height = 540;
  const g = c.getContext("2d");
  g.fillStyle = "#0c0c0c"; g.fillRect(0, 0, 960, 540);
  let r = g.createRadialGradient(960 * gx, 540 * gy, 0, 960 * gx, 540 * gy, 620);
  r.addColorStop(0, `rgba(45,212,191,${a})`); r.addColorStop(1, "rgba(45,212,191,0)");
  g.fillStyle = r; g.fillRect(0, 0, 960, 540);
  r = g.createRadialGradient(960 * wx, 540 * wy, 0, 960 * wx, 540 * wy, 520);
  r.addColorStop(0, `rgba(247,147,26,${wa})`); r.addColorStop(1, "rgba(247,147,26,0)");
  g.fillStyle = r; g.fillRect(0, 0, 960, 540);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  scene.background = tex;
}

function grain(g, w, h, seed, n, vertical = false, strength = 1) {
  for (let i = 0; i < n; i++) {
    const p = rnd(i, seed) * (vertical ? w : h), lw = 0.6 + rnd(i, seed + 1) * 2.4;
    const dark = rnd(i, seed + 2) < 0.62;
    g.strokeStyle = dark ? `rgba(0,0,0,${(0.05 + rnd(i, seed + 3) * 0.16) * strength})` : `rgba(255,220,170,${(0.015 + rnd(i, seed + 3) * 0.04) * strength})`;
    g.lineWidth = lw; g.beginPath();
    const L = vertical ? h : w;
    const amp = 0.8 + rnd(i, seed + 4) * 2.6, ph = rnd(i, seed + 5) * 6.28, fr = (Math.PI * 2 / L) * Math.round(1 + rnd(i, seed + 6) * 3);
    for (let s = 0; s <= L; s += 16) {
      const o = p + amp * Math.sin(s * fr + ph);
      if (vertical) (s ? g.lineTo(o, s) : g.moveTo(o, s)); else (s ? g.lineTo(s, o) : g.moveTo(s, o));
    }
    g.stroke();
  }
}

export function woodCanvas(seed, { base = "#4a3423", w = 512, h = 512, n = 240, vertical = false, strength = 1 } = {}) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d");
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  grain(g, w, h, seed, n, vertical, strength);
  return c;
}
export function woodMat(seed, base = "#4a3423", { repeat = [1, 1], rough = 0.8, vertical = false, strength = 1 } = {}) {
  const t = new THREE.CanvasTexture(woodCanvas(seed, { base, vertical, strength }));
  t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat);
  return new THREE.MeshStandardMaterial({ map: t, roughness: rough, metalness: 0 });
}
export const brassMat = () => new THREE.MeshStandardMaterial({ color: "#c49a4a", roughness: 0.38, metalness: 0.55, emissive: "#3a2a08", emissiveIntensity: 0.5 });
export const steelMat = (c = "#3a3c3d") => new THREE.MeshStandardMaterial({ color: c, roughness: 0.5, metalness: 0.5 });
export const leadMat = (c = "#7b7d7e") => new THREE.MeshStandardMaterial({ color: c, roughness: 0.55, metalness: 0.35 });
export const flatMat = (c, rough = 0.9) => new THREE.MeshStandardMaterial({ color: c, roughness: rough });

export function box(w, h, d, mat, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  return m;
}

/** Text on a canvas, caps centred vertically. Returns the canvas; canvas.em = px per em. */
export function textCanvas(text, { font = "TBPTwelve", weight = "", px = 180, color = K.paper, bg = null, padX = 0.1, padY = 0.16,
  seed = 0, wood = false, ls = 0, wear = 0, minW = 0 } = {}) {
  const f = `${weight} ${px}px ${font}`.trim();
  let c = document.createElement("canvas"), g = c.getContext("2d");
  g.font = f; if (ls) g.letterSpacing = `${ls * px}px`;
  const m = g.measureText(text);
  const tw = Math.max(m.width, minW * px);
  c.width = Math.max(8, Math.ceil(tw + 2 * padX * px)); c.height = Math.ceil(px * (1 + 2 * padY));
  g = c.getContext("2d");
  if (bg) { g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height); }
  if (wood) {
    grain(g, c.width, c.height, seed + 3, 26, false, 0.9);
    g.strokeStyle = "rgba(255,225,180,.16)"; g.lineWidth = 5; g.strokeRect(2.5, 2.5, c.width - 5, c.height - 5);
  }
  g.font = f; if (ls) g.letterSpacing = `${ls * px}px`;
  const cap = g.measureText("H").actualBoundingBoxAscent;
  g.fillStyle = color; g.textBaseline = "alphabetic";
  g.fillText(text, (c.width - m.width) / 2, c.height / 2 + cap / 2);
  if (wear && bg) {      // a little worn ink
    g.fillStyle = bg;
    for (let i = 0; i < wear; i++) g.fillRect(rnd(i, seed + 9) * c.width, rnd(i, seed + 10) * c.height, 1 + rnd(i, seed + 11) * 5, 1 + rnd(i, seed + 12) * 2.5);
  }
  c.em = px;
  return c;
}
export function tex(c) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }

/** Flat text plane, `h` world units per em. */
export function textPlane(text, h, opts = {}) {
  const c = textCanvas(text, opts), w = (c.width / c.em) * h, hh = (c.height / c.em) * h;
  const mat = opts.lit
    ? new THREE.MeshStandardMaterial({ map: tex(c), roughness: 0.85, transparent: !opts.bg })
    : new THREE.MeshBasicMaterial({ map: tex(c), transparent: !opts.bg });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, hh), mat);
  m.userData.w = w; m.userData.h = hh; m.receiveShadow = !!opts.lit;
  return m;
}

/** A piece of type: body + a printed face toward +Z. `h` world units per em. */
export function typeBlock(text, { h = 1, depth = 0.5, color = K.paper, face = "#241a13", bodyMat, glow = 0.7, seed = 1, ...o } = {}) {
  const c = textCanvas(text, { color, bg: face, wood: true, seed, wear: 14, ...o });
  const w = (c.width / c.em) * h, hh = (c.height / c.em) * h;
  const g = new THREE.Group();
  const body = box(w, hh, depth, bodyMat, 0, 0, -depth / 2);
  const t = tex(c);
  const fm = new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: "#ffffff", emissiveIntensity: glow, roughness: 0.75 });
  const f = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.985, hh * 0.985), fm);
  f.position.z = 0.004; f.receiveShadow = true;
  g.add(body, f);
  g.userData = { w, h: hh, face: fm, depth };
  return g;
}

/** A line of type, one block per character (or per word). Centred on x; returns {group, items, width}. */
export function setLine(text, { h = 1, depth = 0.5, perWord = false, space = 0.34, gap = 0.0, hot = () => false, color = K.paper, hotColor = "#f08208",
  mats, seed = 1, ...o } = {}) {
  const group = new THREE.Group(), items = [];
  const words = text.split(" ");
  let x = 0, n = 0;
  words.forEach((word, wi) => {
    const units = perWord ? [word] : [...word];
    units.forEach((u, ui) => {
      const isHot = hot(wi, word);
      const b = typeBlock(u, { h, depth, color: isHot ? hotColor : color, bodyMat: mats[n % mats.length], seed: seed * 31 + n, padX: perWord ? 0.14 : 0.07, ...o });
      b.position.x = x + b.userData.w / 2;
      items.push({ mesh: b, x: b.position.x, w: b.userData.w, word: wi, char: ui, hot: isHot, n });
      x += b.userData.w + gap * h; n++; group.add(b);
    });
    if (wi < words.length - 1) x += space * h;
  });
  const width = x - gap * h;
  items.forEach((it) => { it.x -= width / 2; it.mesh.position.x = it.x; });
  return { group, items, width };
}

/** Warm key with shadows, cool fill, teal rim. */
export function lights(stage, { key = 2.6, hemi = 0.55, rim = 0.8, pos = [-7, 13, 7], r = 12, target = [0, 0, 0], keyColor = "#ffdcb0" } = {}) {
  const { scene, renderer } = stage;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const h = new THREE.HemisphereLight("#c8dcd8", "#1c130c", hemi); scene.add(h);
  const k = new THREE.DirectionalLight(keyColor, key); k.position.set(...pos); k.target.position.set(...target);
  k.castShadow = true; k.shadow.mapSize.set(1536, 1536); k.shadow.bias = -0.0006; k.shadow.normalBias = 0.02;
  Object.assign(k.shadow.camera, { left: -r, right: r, top: r, bottom: -r, near: 0.5, far: 60 }); k.shadow.radius = 5;
  scene.add(k, k.target);
  const rl = new THREE.DirectionalLight(K.teal, rim); rl.position.set(8, 5, -9); scene.add(rl);
  return { hemi: h, key: k, rim: rl };
}

/** Camera on a sphere around a target. pitch = angle above the horizon, yaw = around Y from +Z. */
const _t = new THREE.Vector3();
export function orbit(camera, target, dist, pitch, yaw = 0, roll = 0) {
  _t.set(...target);
  camera.position.set(_t.x + dist * Math.cos(pitch) * Math.sin(yaw), _t.y + dist * Math.sin(pitch), _t.z + dist * Math.cos(pitch) * Math.cos(yaw));
  camera.up.set(0, 1, 0); camera.lookAt(_t);
  if (roll) camera.rotateZ(roll);
}
/** Push the picture up by dy px (so the subject sits above the caption zone). */
export function lift(camera, dy = 150, dx = 0) { camera.setViewOffset(W, H, dx, dy, W, H); camera.updateProjectionMatrix(); }

/** An open compartment case lying in XZ, floor at y=0. xs/zs: divider positions as fractions 0..1. */
export function caseGrid({ w = 10, d = 6, xs = [], zs = [], wallH = 0.45, t = 0.07, frame = 0.16, mat, floorMat }) {
  const g = new THREE.Group();
  g.add(box(w, 0.1, d, floorMat || mat, 0, -0.05, 0));
  g.add(box(w + frame * 2, wallH + 0.1, frame, mat, 0, wallH / 2 - 0.05, -d / 2 - frame / 2), box(w + frame * 2, wallH + 0.1, frame, mat, 0, wallH / 2 - 0.05, d / 2 + frame / 2));
  g.add(box(frame, wallH + 0.1, d, mat, -w / 2 - frame / 2, wallH / 2 - 0.05, 0), box(frame, wallH + 0.1, d, mat, w / 2 + frame / 2, wallH / 2 - 0.05, 0));
  xs.forEach((f) => g.add(box(t, wallH * 0.92, d, mat, (f - 0.5) * w, wallH * 0.46, 0)));
  zs.forEach((f) => g.add(box(w, wallH * 0.92, t, mat, 0, wallH * 0.46, (f - 0.5) * d)));
  return g;
}

/** A jumble of small metal sorts scattered over w x d (centred), resting near y=0. */
export function sorts(n, w, d, { seed = 1, size = 0.3, y = 0.06, colors = ["#5b5d5f", "#4a4c4e", "#6c6e70", "#3e4042"] } = {}) {
  const geo = new THREE.BoxGeometry(size * 0.3, size * 0.3, size);
  const m = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ roughness: 0.5, metalness: 0.4 }), n);
  const o = new THREE.Object3D(), col = new THREE.Color();
  for (let i = 0; i < n; i++) {
    o.position.set((rnd(i, seed) - 0.5) * w, y + rnd(i, seed + 1) * size * 0.5, (rnd(i, seed + 2) - 0.5) * d);
    o.rotation.set((rnd(i, seed + 3) - 0.5) * 0.7, rnd(i, seed + 4) * 6.28, (rnd(i, seed + 5) - 0.5) * 0.7);
    o.updateMatrix(); m.setMatrixAt(i, o.matrix);
    m.setColorAt(i, col.set(colors[Math.floor(rnd(i, seed + 6) * colors.length)]));
  }
  m.castShadow = true; m.receiveShadow = true;
  return m;
}

/** A shallow drawer. Origin: centre of the front face's bottom edge; body runs back along -Z. */
export function drawer({ w = 6, d = 4, h = 0.6, t = 0.12, mat, frontMat, floorMat, pull = true, brass }) {
  const g = new THREE.Group();
  g.add(box(w, h, t, frontMat || mat, 0, h / 2, -t / 2));
  g.add(box(w - 0.1, h * 0.8, t, mat, 0, h * 0.4, -d + t / 2));
  g.add(box(t, h * 0.8, d - t, mat, -w / 2 + 0.05 + t / 2, h * 0.4, -d / 2 - t / 2), box(t, h * 0.8, d - t, mat, w / 2 - 0.05 - t / 2, h * 0.4, -d / 2 - t / 2));
  g.add(box(w - 0.1, 0.06, d, floorMat || mat, 0, 0.03, -d / 2));
  if (pull) {
    const b = brass || brassMat();
    const p = new THREE.Mesh(new THREE.TorusGeometry(h * 0.2, h * 0.045, 10, 24, Math.PI), b);
    p.rotation.set(Math.PI / 2, 0, 0); p.position.set(0, h * 0.36, 0.0); p.scale.set(1.5, 1, 1); p.castShadow = true;
    g.add(p);
  }
  return g;
}

/** A brass label holder (frame) with a paper card; returns {group, card}. Faces +Z. */
export function labelHolder(text, { h = 0.3, brass, ink = "#16130f", paper = "#e9e3d2", ...o } = {}) {
  const g = new THREE.Group();
  const card = textPlane(text, h, { color: ink, bg: paper, padX: 0.3, padY: 0.28, lit: true, ...o });
  const w = card.userData.w, hh = card.userData.h, b = brass || brassMat(), fr = h * 0.12;
  card.position.z = 0.012;
  g.add(card, box(w + fr * 2, fr, 0.04, b, 0, -hh / 2 - fr / 2, 0.02), box(fr, hh + fr, 0.04, b, -w / 2 - fr / 2, -fr / 2, 0.02), box(fr, hh + fr, 0.04, b, w / 2 + fr / 2, -fr / 2, 0.02));
  g.userData = { w: w + fr * 2, h: hh, card };
  return { group: g, card };
}

/** Camera distance at which `width` world units span `frac` of the frame (fov in degrees). */
export const fit = (width, frac = 0.78, fov = 30) => width / frac / (2 * Math.tan((fov * Math.PI) / 360) * (16 / 9));
/** Simple opacity fade for an overlay element. */
export const fade = (el, a) => { el.style.opacity = Math.min(Math.max(a, 0), 1); };
