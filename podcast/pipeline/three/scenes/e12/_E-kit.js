// Ep 12, family E: the racks. Shared parts for the rack scenes: the hall's light, a mining unit with
// its two fan openings, shelving bars, indicator lights, printed plates and a big fan.
import { THREE, clamp, rnd, makeStage } from "../stage.js";

export const HEX = { ink: "#0f0f0f", paper: "#f5f3ee", orange: "#f7931a", verd: "#7fd1ae", muted: "#9b978d", line: "#2a2a28", red: "#ff5a4a" };
export const K = { paper: new THREE.Color(HEX.paper), orange: new THREE.Color(HEX.orange), verd: new THREE.Color(HEX.verd), muted: new THREE.Color(HEX.muted) };
export const lerp = (a, b, p) => a + (b - a) * p;
export const seg = (t, a, b) => clamp((t - a) / (b - a));
export const backOut = (p) => { p = clamp(p); const c = 1.70158; return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2); };
export const num = (v, d = 0) => Number(v).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

export async function fonts() {
  await Promise.all(["64px TBPTwelve", "64px TBPTwelveCut", "800 64px InterTight", "700 64px InterTight", "600 64px InterTight",
    "500 26px JetBrainsMono", "600 26px JetBrainsMono"].map((f) => document.fonts.load(f)));
}
export const F = {
  d: (px) => `${px}px TBPTwelve`, cut: (px) => `${px}px TBPTwelveCut`,
  it: (px, w = 700) => `${w} ${px}px InterTight`, mono: (px, w = 500) => `${w} ${px}px JetBrainsMono`,
};

/** The hall: stage with its own cold backdrop, haze, and plain light (no tone curve, so palette colours stay true). */
export function hall({ fov = 34, bloom = [0.3, 0.5, 0.8], bg = "#0b0c0c", haze = 0.06, fog = 0.03, hemi = 1.2, sun = 2.4, sunPos = [4, 9, 7] } = {}) {
  const st = makeStage({ fov, shift: 0, bloom });
  st.renderer.toneMapping = THREE.NoToneMapping;
  const [c, g] = cv(960, 540);
  g.fillStyle = bg; g.fillRect(0, 0, 960, 540);
  const r = g.createRadialGradient(480, 620, 0, 480, 620, 640);
  r.addColorStop(0, `rgba(127,209,174,${haze})`); r.addColorStop(1, "rgba(127,209,174,0)");
  g.fillStyle = r; g.fillRect(0, 0, 960, 540);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  st.scene.background = tex;
  if (fog) st.scene.fog = new THREE.FogExp2(new THREE.Color(bg), fog);
  st.scene.add(new THREE.HemisphereLight(0xdff3ea, 0x16110c, hemi));
  const d = new THREE.DirectionalLight(0xfff0dc, sun); d.position.set(...sunPos); st.scene.add(d);
  st.sun = d;
  return st;
}

export function cv(w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")]; }
export function texOf(c) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }

/** A printed plate: a plane `worldW` wide carrying a canvas. userData.draw(fn) repaints it. */
export function plate(wpx, hpx, worldW, draw, { opaque = false, side = THREE.FrontSide, fog = false } = {}) {
  const [c, g] = cv(wpx, hpx);
  if (draw) draw(g, wpx, hpx);
  const tex = texOf(c);
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: !opaque, depthWrite: opaque, side, fog });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(worldW, worldW * hpx / wpx), mat);
  m.userData = { c, g, tex, w: wpx, h: hpx, draw(fn) { g.clearRect(0, 0, wpx, hpx); fn(g, wpx, hpx); tex.needsUpdate = true; } };
  return m;
}

export function txt(g, s, x, y, font, color, { align = "left", ls = 0 } = {}) {
  g.font = font; g.fillStyle = color; g.textAlign = align; g.textBaseline = "alphabetic"; g.letterSpacing = `${ls}px`;
  g.fillText(s, x, y);
  const w = g.measureText(s).width; g.letterSpacing = "0px";
  return w;
}
/** Largest size <= px at which `text` fits maxW. */
export function fit(g, text, mk, px, maxW) {
  g.letterSpacing = "0px"; g.font = mk(px);
  const w = g.measureText(text).width;
  return w > maxW ? Math.floor(px * maxW / w) : px;
}
export const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%]+$/g, "");
/** Which words belong to a hot phrase (matched as runs of words, so "small pools" doesn't light every "pools"). */
export function hotFlags(words, hot = []) {
  const n = words.map(norm), f = words.map(() => false);
  for (const ph of hot) {
    const p = ph.split(/\s+/).map(norm).filter(Boolean);
    for (let i = 0; i + p.length <= n.length; i++) if (p.every((w, k) => n[i + k] === w)) for (let k = 0; k < p.length; k++) f[i + k] = true;
  }
  return f;
}
/** Greedy wrap into lines of at most `max` characters; returns [{words, flags}]. */
export function wrap(text, hot, max) {
  const words = text.split(/\s+/).filter(Boolean), flags = hotFlags(words, hot), lines = [];
  let cur = { words: [], flags: [] }, len = 0;
  words.forEach((w, i) => {
    if (cur.words.length && len + 1 + w.length > max) { lines.push(cur); cur = { words: [], flags: [] }; len = 0; }
    cur.words.push(w); cur.flags.push(flags[i]); len += (cur.words.length > 1 ? 1 : 0) + w.length;
  });
  if (cur.words.length) lines.push(cur);
  return lines;
}
/** Draw one wrapped line word by word, hot words in orange. */
export function hotLine(g, line, x, y, font, { color = HEX.paper, hotColor = HEX.orange } = {}) {
  g.font = font; g.textAlign = "left"; g.textBaseline = "alphabetic"; g.letterSpacing = "0px";
  const sp = g.measureText(" ").width;
  let cx = x;
  line.words.forEach((w, i) => { g.fillStyle = line.flags[i] ? hotColor : color; g.fillText(w, cx, y); cx += g.measureText(w).width + sp; });
  return cx - sp - x;
}

// ---- the mining unit: a plain box, two fan openings on its front (+z) ----
export const UW = 0.5, UH = 0.3, UD = 0.7;
export const FANX = 0.1156, FANR = 0.103;
export function faceTex({ grille = true } = {}) {
  const [c, g] = cv(320, 192);
  g.fillStyle = "#1b1c1c"; g.fillRect(0, 0, 320, 192);
  g.strokeStyle = "#383938"; g.lineWidth = 4; g.strokeRect(3, 3, 314, 186);
  for (const cx of [86, 234]) {
    const cy = 96, R = 66;
    g.fillStyle = "#060707"; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
    g.strokeStyle = "#444543"; g.lineWidth = 5; g.beginPath(); g.arc(cx, cy, R + 2, 0, 7); g.stroke();
    if (grille) {
      g.strokeStyle = "#50514f"; g.lineWidth = 3;
      for (const r of [18, 34, 50]) { g.beginPath(); g.arc(cx, cy, r, 0, 7); g.stroke(); }
      for (let k = 0; k < 4; k++) { const a = k * Math.PI / 4 + 0.39; g.beginPath(); g.moveTo(cx - R * Math.cos(a), cy - R * Math.sin(a)); g.lineTo(cx + R * Math.cos(a), cy + R * Math.sin(a)); g.stroke(); }
      g.fillStyle = "#2f302f"; g.beginPath(); g.arc(cx, cy, 11, 0, 7); g.fill();
    }
  }
  g.fillStyle = "#2c2d2c";
  for (const [x, y] of [[12, 12], [308, 12], [12, 180], [308, 180], [160, 14], [160, 178]]) { g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); }
  return texOf(c);
}
export function units(n, { grille = true } = {}) {
  const side = new THREE.MeshStandardMaterial({ color: "#1e1f1f", roughness: 0.7, metalness: 0.1 });
  const top = new THREE.MeshStandardMaterial({ color: "#2a2b2b", roughness: 0.6, metalness: 0.1 });
  const front = new THREE.MeshStandardMaterial({ map: faceTex({ grille }), roughness: 0.6, metalness: 0.1 });
  const m = new THREE.InstancedMesh(new THREE.BoxGeometry(UW, UH, UD), [side, side, top, side, front, side], n);
  m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  m.frustumCulled = false;
  return m;
}
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3();
export function place(mesh, i, x, y, z, ry = 0, s = 1) {
  _e.set(0, ry, 0); _q.setFromEuler(_e);
  _m.compose(_p.set(x, y, z), _q, _s.set(s, s, s)); mesh.setMatrixAt(i, _m);
}

/** Small spinning rotors for unit fronts (a flat seven-blade disc each). */
export function rotors(n) {
  const [c, g] = cv(128, 128);
  g.translate(64, 64);
  for (let k = 0; k < 7; k++) {
    g.save(); g.rotate(k * Math.PI * 2 / 7);
    g.fillStyle = k === 0 ? "#6a6c69" : "#414341";
    g.beginPath(); g.moveTo(10, -4); g.quadraticCurveTo(36, -34, 60, -20); g.lineTo(61, 8); g.quadraticCurveTo(34, 2, 10, 8); g.closePath(); g.fill();
    g.restore();
  }
  g.fillStyle = "#565856"; g.beginPath(); g.arc(0, 0, 13, 0, 7); g.fill();
  const m = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: texOf(c), transparent: true, alphaTest: 0.4 }), n);
  m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  m.frustumCulled = false;
  return m;
}
export function spin(mesh, i, x, y, z, r, ang) {
  _e.set(0, 0, ang); _q.setFromEuler(_e);
  _m.compose(_p.set(x, y, z), _q, _s.set(r * 2, r * 2, 1)); mesh.setMatrixAt(i, _m);
}

/** Indicator lights: square points with a colour each. */
export function leds(n, size = 0.05) {
  const pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size, vertexColors: true, sizeAttenuation: true }));
  pts.frustumCulled = false;
  return {
    pts, pos, col, geo,
    at(i, x, y, z) { pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z; },
    set(i, c, k = 1) { col[i * 3] = c.r * k; col[i * 3 + 1] = c.g * k; col[i * 3 + 2] = c.b * k; },
    flush() { geo.attributes.color.needsUpdate = true; geo.attributes.position.needsUpdate = true; },
  };
}
/** A light's on/off level at time t: each light has its own rate. */
export const blink = (i, t, rate = 6) => (rnd(i * 1.37 + Math.floor(t * rate * (0.5 + rnd(i, 7)) + rnd(i, 9) * 10) * 0.731, 3) > 0.42 ? 1 : 0.1);

/** Shelving, rails and beams: a batch of boxes [x, y, z, sx, sy, sz]. */
export function bars(list, color = "#2c2d2c", { rough = 0.6, basic = false } = {}) {
  const mat = basic ? new THREE.MeshBasicMaterial({ color }) : new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0.1 });
  const m = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat, list.length);
  list.forEach(([x, y, z, sx, sy, sz], i) => { _m.compose(_p.set(x, y, z), _q.identity(), _s.set(sx, sy, sz)); m.setMatrixAt(i, _m); });
  m.frustumCulled = false;
  return m;
}

export function floor(scene, { y = 0, size = 90, color = "#161716", rough = 0.75 } = {}) {
  const [c, g] = cv(512, 512);
  g.fillStyle = "#808080"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2600; i++) { const v = 105 + Math.floor(rnd(i, 21) * 50); g.fillStyle = `rgba(${v},${v},${v},0.5)`; g.fillRect(rnd(i, 22) * 512, rnd(i, 23) * 512, 1 + rnd(i, 24) * 3, 1 + rnd(i, 25) * 2); }
  g.strokeStyle = "rgba(40,40,40,0.8)"; g.lineWidth = 2; g.strokeRect(0, 0, 512, 512);
  const tex = texOf(c); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(size / 4, size / 4);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshStandardMaterial({ color, map: tex, roughness: rough, metalness: 0 }));
  m.rotation.x = -Math.PI / 2; m.position.y = y; scene.add(m);
  return m;
}

/** A far wall of rack lights behind the subject, blinking. */
export function farLights(scene, { n = 700, z = -16, w = 46, h = 12, y0 = -4, size = 0.09, dim = 0.5 } = {}) {
  const L = leds(n, size);
  const cols = Math.ceil(Math.sqrt(n * w / h)), rows = Math.ceil(n / cols);
  for (let i = 0; i < n; i++) {
    const cx = i % cols, cy = Math.floor(i / cols);
    L.at(i, (cx / cols - 0.5) * w + (cx % 6 === 5 ? 0.3 : 0), y0 + (cy / rows) * h, z - rnd(i, 31) * 0.4);
  }
  scene.add(L.pts);
  L.update = (t) => { for (let i = 0; i < n; i++) L.set(i, rnd(i, 33) > 0.85 ? K.orange : K.verd, dim * blink(i + 500, t, 3)); L.flush(); };
  return L;
}

/** A big fan: seven pitched blades on a hub; returns { group, rotor }. One blade tip can carry an orange mark. */
export function bigFan(R, { mark = true } = {}) {
  const group = new THREE.Group(), rotor = new THREE.Group(); group.add(rotor);
  const sh = new THREE.Shape();
  sh.moveTo(0.18 * R, -0.06 * R); sh.quadraticCurveTo(0.6 * R, -0.46 * R, 0.93 * R, -0.3 * R);
  sh.lineTo(0.95 * R, 0.14 * R); sh.quadraticCurveTo(0.55 * R, 0.08 * R, 0.18 * R, 0.12 * R); sh.closePath();
  const geo = new THREE.ShapeGeometry(sh, 10);
  const mat = new THREE.MeshStandardMaterial({ color: "#3a3c3b", roughness: 0.5, metalness: 0.1, side: THREE.DoubleSide });
  for (let k = 0; k < 7; k++) {
    const piv = new THREE.Group(); piv.rotation.z = k * Math.PI * 2 / 7;
    const b = new THREE.Mesh(geo, mat); b.rotation.x = 0.5; piv.add(b);
    if (mark && k === 0) {
      const ms = new THREE.Shape();
      ms.moveTo(0.8 * R, -0.37 * R); ms.lineTo(0.93 * R, -0.3 * R); ms.lineTo(0.95 * R, 0.14 * R); ms.lineTo(0.82 * R, 0.115 * R); ms.closePath();
      const mm = new THREE.Mesh(new THREE.ShapeGeometry(ms), new THREE.MeshBasicMaterial({ color: HEX.orange, side: THREE.DoubleSide }));
      mm.rotation.x = 0.5; mm.position.z = 0.012 * R; piv.add(mm);
    }
    rotor.add(piv);
  }
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.2 * R, 0.2 * R, 0.16 * R, 40), new THREE.MeshStandardMaterial({ color: "#454746", roughness: 0.5, metalness: 0.1 }));
  hub.rotation.x = Math.PI / 2; rotor.add(hub);
  return { group, rotor };
}
