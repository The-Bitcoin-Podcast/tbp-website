// Ep 11 family D (tickets and timetables): card, paper, brass and the ticket-office counter under a lamp.
import { THREE, rnd, clamp, ease, makeStage, W, H } from "../stage.js";
export { THREE, W, H };
export const K = { ink: "#0f0f0f", paper: "#f5f3ee", orange: "#f7931a", ivory: "#ffe9b0", muted: "#9b978d", line: "#2a2a28", red: "#ff5a4a",
  card: "#e6d8ae", dark: "#1a1713", print: "#17130e", pencil: "#3d3a35" };
export const TAU = Math.PI * 2, RAD = Math.PI / 180;
export const lerp = (a, b, p) => a + (b - a) * p;
export const mix3 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p), lerp(a[2], b[2], p)];

export async function fonts() {
  await Promise.all(["64px TBPTwelve", "64px TBPTwelveCut", "800 64px InterTight", "700 64px InterTight", "600 64px InterTight",
    "500 26px JetBrainsMono", "600 26px JetBrainsMono", "700 26px JetBrainsMono"].map((f) => document.fonts.load(f)));
}

export function cv(w, h) { const c = document.createElement("canvas"); c.width = Math.ceil(w); c.height = Math.ceil(h); return [c, c.getContext("2d")]; }
export function tex(c) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }

/** Stage with the night-station backdrop; the optical centre sits at y = 540 - dy so the picture clears the captions. */
export function stageD({ fov = 30, bloom = [0.25, 0.5, 0.9], dy = 145, glow = [0.5, 0.05, 0.13], warm = [0.92, 1.0, 0.05] } = {}) {
  const st = makeStage({ fov, shift: 0, bloom });
  st.camera.setViewOffset(W, H, 0, dy, W, H);
  const [c, g] = cv(960, 540);
  g.fillStyle = "#0b0a09"; g.fillRect(0, 0, 960, 540);
  let r = g.createRadialGradient(960 * glow[0], 540 * glow[1], 0, 960 * glow[0], 540 * glow[1], 600);
  r.addColorStop(0, `rgba(255,233,176,${glow[2]})`); r.addColorStop(1, "rgba(255,233,176,0)");
  g.fillStyle = r; g.fillRect(0, 0, 960, 540);
  r = g.createRadialGradient(960 * warm[0], 540 * warm[1], 0, 960 * warm[0], 540 * warm[1], 520);
  r.addColorStop(0, `rgba(247,147,26,${warm[2]})`); r.addColorStop(1, "rgba(247,147,26,0)");
  g.fillStyle = r; g.fillRect(0, 0, 960, 540);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; st.scene.background = t;
  st.renderer.shadowMap.enabled = true; st.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  return st;
}

/** The lamp over the counter: a soft-edged spot with shadows, a dim sky fill and a faint orange rim. */
export function lamp(scene, { pos = [-2, 11, 5], at = [0, 0, 0], key = 3.0, angle = 0.6, pen = 0.85, hemi = 0.45, color = "#ffe6b8", rim = 0.45, map = 2048 } = {}) {
  const h = new THREE.HemisphereLight("#cfd3da", "#1b140c", hemi); scene.add(h);
  const k = new THREE.SpotLight(color, key, 0, angle, pen, 0); k.position.set(...pos); k.target.position.set(...at);
  k.castShadow = true; k.shadow.mapSize.set(map, map); k.shadow.bias = -0.0004; k.shadow.normalBias = 0.02; k.shadow.radius = 6;
  k.shadow.camera.near = 1; k.shadow.camera.far = 70;
  scene.add(k, k.target);
  const r = new THREE.DirectionalLight(K.orange, rim); r.position.set(8, 4, -8); scene.add(r);
  const L = { key: k, hemi: h, rim: r, base: key, flick(t, m = 1) { k.intensity = L.base * m * (1 + 0.035 * Math.sin(t * 7.3) + 0.02 * Math.sin(t * 17.1 + 1)); } };
  return L;
}

export function wood(seed = 3, base = "#1a140e", rep = [4, 4], rough = 0.62) {
  const [c, g] = cv(1024, 1024);
  g.fillStyle = base; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 420; i++) {
    const yy = rnd(i, seed) * 1024;
    g.strokeStyle = rnd(i, seed + 1) < 0.6 ? `rgba(0,0,0,${0.08 + rnd(i, seed + 2) * 0.2})` : `rgba(255,220,160,${0.012 + rnd(i, seed + 2) * 0.04})`;
    g.lineWidth = 0.6 + rnd(i, seed + 3) * 2.2; g.beginPath();
    const ph = rnd(i, seed + 4) * 6.28, a = 1 + rnd(i, seed + 5) * 3;
    for (let x = 0; x <= 1024; x += 32) { const o = yy + a * Math.sin((x / 1024) * TAU * 2 + ph); if (x) g.lineTo(x, o); else g.moveTo(x, o); }
    g.stroke();
  }
  for (let k = 0; k < 4; k++) { g.fillStyle = "rgba(0,0,0,.5)"; g.fillRect(0, k * 256, 1024, 3); }
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep);
  return new THREE.MeshStandardMaterial({ map: t, roughness: rough, metalness: 0.05 });
}
export function counter(scene, { y = 0, w = 90, d = 60, seed = 3, base = "#1a140e", rep = [6, 4] } = {}) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), wood(seed, base, rep));
  m.rotation.x = -Math.PI / 2; m.position.y = y; m.receiveShadow = true; scene.add(m); return m;
}
/** Dark glazed station tiles. */
export function tileWall(scene, { w = 70, h = 36, z = 0, y = 4, base = "#111513", seed = 2, rep = [9, 9] } = {}) {
  const [c, g] = cv(512, 512);
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  for (let r = 0; r < 4; r++) for (let k = 0; k < 2; k++) {
    const x = ((k + (r % 2) * 0.5) % 2) * 256, y0 = r * 128, sh = rnd(r * 2 + k, seed);
    g.fillStyle = sh < 0.5 ? `rgba(255,233,176,${0.012 + sh * 0.03})` : `rgba(0,0,0,${(sh - 0.5) * 0.3})`;
    g.fillRect(x, y0, 256, 128); if (x + 256 > 512) g.fillRect(x - 512, y0, 256, 128);
    g.strokeStyle = "rgba(255,233,176,.075)"; g.lineWidth = 2;
    g.strokeRect(x + 1, y0 + 1, 254, 126); if (x + 256 > 512) g.strokeRect(x - 511, y0 + 1, 254, 126);
  }
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: 0.5, metalness: 0.05 }));
  m.position.set(0, y, z); m.receiveShadow = true; scene.add(m); return m;
}

/** Dust in the lamplight; returns update(t). */
export function motes(scene, { n = 220, box: bx = [16, 7, 10], at = [0, 3.5, 2], size = 0.035, seed = 11, op = 0.5 } = {}) {
  const pos = new Float32Array(n * 3), geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: K.ivory, size, transparent: true, opacity: op, depthWrite: false }));
  pts.frustumCulled = false; scene.add(pts);
  return (t) => {
    for (let i = 0; i < n; i++) {
      const sp = 0.05 + 0.12 * rnd(i, seed + 3), y = (rnd(i, seed + 1) + t * sp * 0.25) % 1;
      pos[i * 3] = at[0] + (rnd(i, seed) - 0.5) * bx[0] + 0.35 * Math.sin(t * 0.5 + i);
      pos[i * 3 + 1] = at[1] + (y - 0.5) * bx[1];
      pos[i * 3 + 2] = at[2] + (rnd(i, seed + 2) - 0.5) * bx[2] + 0.25 * Math.cos(t * 0.4 + i * 1.7);
    }
    geo.attributes.position.needsUpdate = true;
  };
}

/** Light from passing carriage windows: soft ivory bars sliding across a surface. mesh.userData.move(t). */
export function sweep(scene, { w = 40, h = 24, alpha = 0.07, bars = 4, seed = 5, speed = 0.06 } = {}) {
  const [c, g] = cv(1024, 64);
  g.fillStyle = "#000"; g.fillRect(0, 0, 1024, 64);
  for (let i = 0; i < bars; i++) {
    const x = 140 + rnd(i, seed) * 740, bw = 50 + rnd(i, seed + 1) * 70;
    const gr = g.createLinearGradient(x - bw, 0, x + bw, 0);
    gr.addColorStop(0, "rgba(255,233,176,0)"); gr.addColorStop(0.5, "rgba(255,233,176,1)"); gr.addColorStop(1, "rgba(255,233,176,0)");
    g.fillStyle = gr; g.fillRect(x - bw, 0, 2 * bw, 64);
  }
  const t = tex(c); t.wrapS = THREE.RepeatWrapping;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: alpha, blending: THREE.AdditiveBlending, depthWrite: false }));
  m.userData.move = (tt) => { t.offset.x = -tt * speed; };
  scene.add(m); return m;
}

/** Card or paper stock: fibres, specks and a slightly darker edge. */
export function paperTex(g, w, h, { base = K.card, seed = 1, speck = 900, edge = 0.22, dark = false } = {}) {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < speck; i++) {
    const a = 0.03 + rnd(i, seed + 2) * 0.07;
    g.fillStyle = dark ? `rgba(255,233,176,${a * 0.6})` : `rgba(70,45,10,${a})`;
    g.fillRect(rnd(i, seed) * w, rnd(i, seed + 1) * h, 1 + rnd(i, seed + 3) * 3, 1 + rnd(i, seed + 4) * 2);
  }
  for (let i = 0; i < 70; i++) {
    const x = rnd(i, seed + 5) * w, y = rnd(i, seed + 6) * h, l = 10 + rnd(i, seed + 7) * 40, an = rnd(i, seed + 8) * TAU;
    g.strokeStyle = dark ? "rgba(255,233,176,.05)" : "rgba(90,60,20,.09)"; g.lineWidth = 1;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(an) * l, y + Math.sin(an) * l); g.stroke();
  }
  if (edge) {
    const r = g.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.hypot(w, h) * 0.56);
    r.addColorStop(0, "rgba(0,0,0,0)"); r.addColorStop(1, `rgba(0,0,0,${edge})`);
    g.fillStyle = r; g.fillRect(0, 0, w, h);
  }
}

/** One line of text; shrinks to maxW. Returns the drawn width. */
export function T(g, s, x, y, { px = 64, font = "TBPTwelve", weight = "", color = K.print, align = "left", ls = 0, maxW = 0 } = {}) {
  let p = px;
  const set = () => { g.font = `${weight} ${p}px ${font}`.trim(); g.letterSpacing = `${ls * p}px`; };
  set();
  if (maxW) { const m = g.measureText(s).width; if (m > maxW) { p *= maxW / m; set(); } }
  g.textBaseline = "alphabetic"; g.textAlign = align; g.fillStyle = color; g.fillText(s, x, y);
  const wd = g.measureText(s).width; g.letterSpacing = "0px"; g.textAlign = "left";
  return wd;
}
const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%]+$/g, "");
/** Lines of words, the hot ones lit (or boxed with hotBg). All lines share one size, shrunk to maxW. */
export function para(g, lines, x, y, o = {}) {
  const { font = "InterTight", weight = "800", color = K.print, hot = [], hotColor = K.orange, hotFont = null, hotWeight = "", hotScale = 1,
    hotBg = null, maxW = 0, lh = 1.18, align = "left" } = o;
  let px = o.px || 64;
  const hs = new Set(hot.map(norm));
  const f = (p, h) => (h && hotFont ? `${hotWeight} ${p * hotScale}px ${hotFont}` : `${weight} ${p}px ${font}`).trim();
  const measure = (p) => lines.map((ln) => {
    const ws = ln.split(" ").map((w) => { const h = hs.has(norm(w)); g.font = f(p, h); return { w, h, wd: g.measureText(w).width }; });
    g.font = f(p, false); const sp = g.measureText(" ").width;
    return { ws, sp, total: ws.reduce((a, b) => a + b.wd, 0) + sp * (ws.length - 1) };
  });
  let L = measure(px); const widest = Math.max(...L.map((l) => l.total));
  if (maxW && widest > maxW) { px *= maxW / widest; L = measure(px); }
  g.textAlign = "left"; g.textBaseline = "alphabetic";
  L.forEach((l, i) => {
    let cx = align === "center" ? x - l.total / 2 : align === "right" ? x - l.total : x; const by = y + i * px * lh;
    l.ws.forEach((it) => {
      g.font = f(px, it.h);
      if (it.h && hotBg) { g.fillStyle = hotBg; g.fillRect(cx - px * 0.09, by - px * 0.86, it.wd + px * 0.18, px * 1.1); }
      g.fillStyle = it.h ? (hotBg ? color : hotColor) : color; g.fillText(it.w, cx, by); cx += it.wd + l.sp;
    });
  });
  return { px, w: Math.max(...L.map((l) => l.total)), h: lines.length * px * lh };
}
export function wrap(g, text, font, maxW) {
  g.font = font; const out = []; let cur = "";
  for (const w of text.split(" ")) { const tt = cur ? cur + " " + w : w; if (g.measureText(tt).width > maxW && cur) { out.push(cur); cur = w; } else cur = tt; }
  if (cur) out.push(cur); return out;
}
export function rule(g, x0, y0, x1, y1, color = K.print, lw = 3, dash = null) {
  g.save(); g.strokeStyle = color; g.lineWidth = lw; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.restore();
}

export function mat(c, { emis = 0.28, rough = 0.9, transparent = false, side = THREE.FrontSide } = {}) {
  const t = c.isTexture ? c : tex(c);
  return new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: "#ffffff", emissiveIntensity: emis, roughness: rough, transparent, side, shadowSide: THREE.DoubleSide });
}
/** A sheet of paper in the XY plane, printed side toward +Z. */
export function sheet(w, h, c, o = {}) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h, o.seg || 1, o.segY || 1), mat(c, o));
  m.castShadow = o.cast !== false; m.receiveShadow = true; m.userData = { w, h }; return m;
}
export function cardShape(w, h, { r = 0.07, notch = null, notchR = null } = {}) {
  const s = new THREE.Shape(), x0 = -w / 2, x1 = w / 2, y0 = -h / 2, y1 = h / 2;
  s.moveTo(x0 + r, y0);
  if (notch) { s.lineTo(notch.x - notch.w / 2, y0); s.lineTo(notch.x, y0 + notch.d); s.lineTo(notch.x + notch.w / 2, y0); }
  s.lineTo(x1 - r, y0); s.quadraticCurveTo(x1, y0, x1, y0 + r);
  if (notchR) { s.lineTo(x1, notchR.y - notchR.w / 2); s.lineTo(x1 - notchR.d, notchR.y); s.lineTo(x1, notchR.y + notchR.w / 2); }
  s.lineTo(x1, y1 - r); s.quadraticCurveTo(x1, y1, x1 - r, y1);
  s.lineTo(x0 + r, y1); s.quadraticCurveTo(x0, y1, x0, y1 - r); s.lineTo(x0, y0 + r); s.quadraticCurveTo(x0, y0, x0 + r, y0);
  return s;
}
/** A card ticket with thickness: printed face at z = 0 toward +Z, body behind it. `back` (canvas) gives a plain reverse. */
export function card(w, h, c, { thick = 0.05, edge = "#c9bb90", emis = 0.28, back = null, ...so } = {}) {
  const geo = new THREE.ExtrudeGeometry(cardShape(w, h, so), { depth: thick, bevelEnabled: false, curveSegments: 4 });
  geo.translate(0, 0, -thick);
  const p = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5);
  const m = new THREE.Mesh(geo, [mat(c, { emis }), new THREE.MeshStandardMaterial({ color: edge, roughness: 0.9 })]);
  m.castShadow = m.receiveShadow = true; m.userData = { w, h, thick };
  if (back) { const b = sheet(w * 0.992, h * 0.985, back, { emis, cast: false }); b.rotation.y = Math.PI; b.position.z = -thick - 0.002; m.add(b); }
  return m;
}
export const brass = (o = {}) => new THREE.MeshStandardMaterial({ color: "#b98a3c", roughness: 0.36, metalness: 0.55, emissive: "#3b2a0a", emissiveIntensity: 0.7, ...o });
export const iron = (c = "#26282a", o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.55, metalness: 0.45, ...o });
export const flat = (c, rough = 0.9, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: rough, ...o });
export function box(w, h, d, m, x = 0, y = 0, z = 0) {
  const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; return b;
}
export function cyl(r, len, m, x = 0, y = 0, z = 0, seg = 16) {
  const b = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, seg), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; return b;
}
/** A small brass-framed label with a dark insert. In the XY plane, facing +Z. */
export function plate(text, { hWorld = 0.44, px = 72, font = "JetBrainsMono", weight = "600", color = K.ivory, bg = "#14110d", ls = 0.05, upper = true, frame = true } = {}) {
  const s = upper ? text.toUpperCase() : text;
  let [c, g] = cv(8, 8); g.font = `${weight} ${px}px ${font}`; g.letterSpacing = `${ls * px}px`; const tw = g.measureText(s).width;
  [c, g] = cv(tw + px * 1.4, px * 1.9); g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height);
  T(g, s, px * 0.7, px * 1.28, { px, font, weight, color, ls });
  const w = (hWorld * c.width) / c.height, grp = new THREE.Group();
  const face = new THREE.Mesh(new THREE.PlaneGeometry(w, hWorld), mat(c, { emis: 0.55 })); face.position.z = 0.032; grp.add(face);
  if (frame) grp.add(box(w + 0.14, hWorld + 0.14, 0.06, brass()));
  grp.userData = { w, h: hWorld }; return grp;
}
/** Lay an XY-plane object flat on the counter, its top edge away from a camera on +Z. */
export function lay(m, x, y, z, yaw = 0) { m.rotation.set(-Math.PI / 2, 0, yaw); m.position.set(x, y, z); return m; }
export function look(camera, pos, at, roll = 0, up = [0, 1, 0]) {
  camera.up.set(...up); camera.position.set(...pos); camera.lookAt(...at); if (roll) camera.rotateZ(roll);
}
/** Camera on a sphere round `at`: elevation and azimuth in degrees. */
export function orbit(camera, at, d, elev, az, roll = 0) {
  const e = elev * RAD, a = az * RAD;
  look(camera, [at[0] + d * Math.cos(e) * Math.sin(a), at[1] + d * Math.sin(e), at[2] + d * Math.cos(e) * Math.cos(a)], at, roll);
}
/** Piecewise eased keyframes: [[t, v], ...]. */
export function keys(t, ks, fn = ease) {
  if (t <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) if (t <= ks[i][0]) { const [t0, v0] = ks[i - 1], [t1, v1] = ks[i]; return v0 + (v1 - v0) * fn((t - t0) / (t1 - t0)); }
  return ks[ks.length - 1][1];
}
