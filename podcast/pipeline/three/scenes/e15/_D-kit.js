// Ep 15 family D (the lots): estate lots on a long table, tied tags, green-shaded lamps, catalogue stock.
import { THREE, rnd, clamp, ease, easeOut, easeIn, makeStage, W, H } from "../stage.js";
export { THREE, rnd, clamp, ease, easeOut, easeIn, W, H };
export { ready } from "../stage.js";

export const K = { ink: "#0f0f0f", paper: "#f5f3ee", orange: "#f7931a", green: "#57d98a", muted: "#9b978d", line: "#2a2a28", red: "#ff5a4a",
  manila: "#e3d8bc", stock: "#171816", print: "#1a1815", kraft: "#7d6243", twine: "#cdbb93" };
/** At the reference distance D0 from a fov-30 camera, one world unit is PPU pixels. */
export const PPU = 200, FOCAL = 540 / Math.tan(Math.PI / 12), D0 = FOCAL / PPU;

export async function loadFonts() {
  await Promise.all(["64px TBPTwelve", "64px TBPTwelveCut", "800 64px InterTight", "700 64px InterTight", "600 64px InterTight", "500 26px JetBrainsMono"]
    .map((f) => document.fonts.load(f)));
}

/** Stage with this family's backdrop: ink, a lamp-green glow at `glow` (fractions of the frame), picture lifted `lift` px. */
export function stage({ fov = 30, lift = 150, bloom = [0.3, 0.6, 0.84], glow = [0.5, 0.0], glowA = 0.1, hemi = 0.2, fill = 0.7, shadows = true } = {}) {
  const s = makeStage({ fov, shift: 0, bloom });
  s.camera.setViewOffset(W, H, 0, lift, W, H); s.camera.updateProjectionMatrix();
  const c = document.createElement("canvas"); c.width = 960; c.height = 540;
  const g = c.getContext("2d");
  g.fillStyle = "#0b0c0b"; g.fillRect(0, 0, 960, 540);
  let r = g.createRadialGradient(960 * glow[0], 540 * glow[1], 0, 960 * glow[0], 540 * glow[1], 640);
  r.addColorStop(0, `rgba(87,217,138,${glowA})`); r.addColorStop(1, "rgba(87,217,138,0)");
  g.fillStyle = r; g.fillRect(0, 0, 960, 540);
  r = g.createRadialGradient(480, 270, 200, 480, 270, 620);
  r.addColorStop(0, "rgba(0,0,0,0)"); r.addColorStop(1, "rgba(0,0,0,0.55)");
  g.fillStyle = r; g.fillRect(0, 0, 960, 540);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  s.scene.background = tex;
  if (shadows) { s.renderer.shadowMap.enabled = true; s.renderer.shadowMap.type = THREE.PCFSoftShadowMap; }
  s.hemi = new THREE.HemisphereLight("#b9c7bd", "#17110b", hemi); s.scene.add(s.hemi);
  s.fill = new THREE.DirectionalLight("#ffe9cc", fill); s.fill.position.set(1.5, 3, 10); s.scene.add(s.fill);
  return s;
}

/** World (x, y) that lands on screen pixel (sx, sy) at depth z, for a level camera at (0, camY, D0). */
export function scr(sx, sy, z = 0, camY = 1, lift = 150) {
  const k = (D0 - z) / FOCAL;
  return [(sx - 960) * k, camY + (540 - lift - sy) * k];
}
export function look(camera, p, t, roll = 0) {
  camera.position.set(p[0], p[1], p[2]); camera.up.set(0, 1, 0); camera.lookAt(t[0], t[1], t[2]);
  if (roll) camera.rotateZ(roll);
}
export function orbit(camera, target, dist, pitch, yaw = 0, roll = 0) {
  look(camera, [target[0] + dist * Math.cos(pitch) * Math.sin(yaw), target[1] + dist * Math.sin(pitch), target[2] + dist * Math.cos(pitch) * Math.cos(yaw)], target, roll);
}
export function shade(o, cast = true, recv = true) { o.traverse((m) => { if (m.isMesh) { m.castShadow = cast; m.receiveShadow = recv; } }); return o; }
export function bx(w, h, d, mat, x = 0, y = 0, z = 0) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); return m; }
export const flat = (c, rough = 0.9, extra = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: rough, ...extra });

/* ---------- text on card ---------- */
/** Draw wrapped text; `hot` is a list of phrases to light (orange, or an orange block with ink type when block). Returns {h, w, n}. */
export function para(g, text, o) {
  const { x = 0, y = 0, maxW = 1000, size = 64, family = "TBPTwelve", weight = "", lh = 1.14, color = K.print, hot = [], hotColor = K.orange,
    block = false, blockInk = K.print, align = "left", dry = false } = o;
  g.font = `${weight} ${size}px ${family}`.trim(); g.textBaseline = "alphabetic"; g.textAlign = "left";
  const words = text.split(/\s+/).filter(Boolean), isHot = words.map(() => false);
  for (const ph of hot) { const pw = ph.split(/\s+/);
    for (let i = 0; i + pw.length <= words.length; i++) if (pw.every((p, j) => words[i + j] === p)) for (let j = 0; j < pw.length; j++) isHot[i + j] = true; }
  const sp = Math.max(g.measureText(" ").width, size * 0.24);
  const lines = []; let cur = [], cw = 0;
  words.forEach((t, i) => { const w = g.measureText(t).width;
    if (cur.length && cw + sp + w > maxW) { lines.push({ ws: cur, w: cw }); cur = []; cw = 0; }
    cur.push({ t, w, hot: isHot[i], x: cur.length ? cw + sp : 0 }); cw = cur.length > 1 ? cw + sp + w : w; });
  if (cur.length) lines.push({ ws: cur, w: cw });
  const res = { h: lines.length * size * lh, w: Math.max(...lines.map((l) => l.w)), n: lines.length, size };
  if (dry) return res;
  lines.forEach((l, li) => {
    const x0 = align === "center" ? x + (maxW - l.w) / 2 : align === "right" ? x + maxW - l.w : x, by = y + size * 0.84 + li * size * lh;
    if (block) { let a = null;
      l.ws.forEach((w, i) => { if (w.hot && a === null) a = i; if (a !== null && (!w.hot || i === l.ws.length - 1)) { const b = w.hot ? i : i - 1;
        g.fillStyle = hotColor; g.fillRect(x0 + l.ws[a].x - size * 0.14, by - size * 0.86, l.ws[b].x + l.ws[b].w - l.ws[a].x + size * 0.28, size * 1.08); a = null; } }); }
    l.ws.forEach((w) => { g.fillStyle = w.hot ? (block ? blockInk : hotColor) : color; g.fillText(w.t, x0 + w.x, by); });
  });
  return res;
}
/** para(), shrinking the type until it fits maxH (and no word overflows maxW). */
export function fit(g, text, o, maxH, min = 28) {
  let s = o.size;
  for (;;) { const r = para(g, text, { ...o, size: s, dry: true }); if ((r.h <= maxH && r.w <= o.maxW + 0.5) || s <= min) break; s -= 2; }
  return para(g, text, { ...o, size: s });
}
/** A small mono label (upper case, tracked). */
export function label(g, text, x, y, { size = 26, color = K.print, align = "left", weight = 500 } = {}) {
  g.font = `${weight} ${size}px JetBrainsMono`; g.letterSpacing = `${size * 0.06}px`; g.textBaseline = "alphabetic"; g.textAlign = align; g.fillStyle = color;
  g.fillText(text.toUpperCase(), x, y); const w = g.measureText(text.toUpperCase()).width; g.letterSpacing = "0px"; g.textAlign = "left"; return w;
}

function tagPath(g, w, h, shape, hole) {
  const ch = Math.min(h * 0.3, 80);
  g.beginPath();
  if (shape === "tag" && hole === "left") { g.moveTo(ch, 0); g.lineTo(w, 0); g.lineTo(w, h); g.lineTo(ch, h); g.lineTo(0, h - ch); g.lineTo(0, ch); }
  else if (shape === "tag" && hole === "right") { g.moveTo(0, 0); g.lineTo(w - ch, 0); g.lineTo(w, ch); g.lineTo(w, h - ch); g.lineTo(w - ch, h); g.lineTo(0, h); }
  else if (shape === "tag" && hole === "top") { const c2 = Math.min(w * 0.2, 80); g.moveTo(c2, 0); g.lineTo(w - c2, 0); g.lineTo(w, c2); g.lineTo(w, h); g.lineTo(0, h); g.lineTo(0, c2); }
  else g.roundRect(0, 0, w, h, shape === "round" ? Math.min(w, h) / 2 : 5);
  g.closePath();
}
/** A card or tied tag carrying text: a plane w x h design px (PPU px per unit), facing +z. draw(g, w, h) paints it.
    hole: "left" | "right" | "top" punches an eyelet (userData.eye = its local position). reveal: light crosses it (userData.rev.value 0..1.3). */
export function card({ w, h, res = 1.5, shape = "rect", hole = null, bg = K.manila, draw, glow = 0.45, back = false, reveal = false, seed = 1 }) {
  const c = document.createElement("canvas"); c.width = Math.round(w * res); c.height = Math.round(h * res);
  const g = c.getContext("2d"); g.scale(res, res);
  const dark = bg === K.stock || bg[1] < "4";
  let eye = null;
  const paint = () => {
  g.clearRect(0, 0, w, h);
  tagPath(g, w, h, shape, hole); g.fillStyle = bg; g.fill(); g.save(); g.clip();
  for (let i = 0; i < (w * h) / 900; i++) { g.fillStyle = dark ? `rgba(255,255,255,${0.012 + rnd(i, seed) * 0.03})` : `rgba(60,40,10,${0.02 + rnd(i, seed) * 0.05})`;
    g.fillRect(rnd(i, seed + 1) * w, rnd(i, seed + 2) * h, 1 + rnd(i, seed + 3) * 5, 1); }
  const eg = g.createLinearGradient(0, 0, 0, h); eg.addColorStop(0, "rgba(0,0,0,0)"); eg.addColorStop(1, dark ? "rgba(0,0,0,0.25)" : "rgba(70,45,10,0.16)");
  g.fillStyle = eg; g.fillRect(0, 0, w, h);
  if (draw) draw(g, w, h);
  g.restore();
  g.lineWidth = 2; g.strokeStyle = dark ? "rgba(245,243,238,0.16)" : "rgba(60,40,10,0.35)"; tagPath(g, w, h, shape, hole); g.stroke();
  if (hole) {
    const hx = hole === "left" ? 46 : hole === "right" ? w - 46 : w / 2, hy = hole === "top" ? 44 : h / 2;
    g.beginPath(); g.arc(hx, hy, 24, 0, 7); g.fillStyle = dark ? "#3b3c38" : "#bfae86"; g.fill();
    g.globalCompositeOperation = "destination-out"; g.beginPath(); g.arc(hx, hy, 10, 0, 7); g.fill(); g.globalCompositeOperation = "source-over";
    eye = new THREE.Vector3((hx - w / 2) / PPU, (h / 2 - hy) / PPU, 0);
  }
  };
  paint();
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.92, metalness: 0, emissive: "#ffffff", emissiveMap: tex, emissiveIntensity: glow,
    alphaTest: 0.5, side: back ? THREE.FrontSide : THREE.DoubleSide });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w / PPU, h / PPU), mat);
  mesh.userData = { w: w / PPU, h: h / PPU, eye, tex, glow, redraw: () => { paint(); tex.needsUpdate = true; }, lit: (a) => { mat.emissiveIntensity = glow * a; } };
  if (reveal) {
    const rev = { value: 0 }; mesh.userData.rev = rev;
    mat.onBeforeCompile = (sh) => { sh.uniforms.uRev = rev;
      sh.fragmentShader = sh.fragmentShader.replace("void main() {", "uniform float uRev;\nvoid main() {")
        .replace("#include <dithering_fragment>", "#include <dithering_fragment>\n gl_FragColor.rgb *= mix(1.0, 0.05, smoothstep(uRev - 0.22, uRev, vMapUv.x));"); };
  }
  if (back) { const b = card({ w, h, res: 0.5, shape, hole: hole === "left" ? "right" : hole === "right" ? "left" : hole, bg, glow: glow * 0.7, seed: seed + 9 });
    b.material.side = THREE.FrontSide; b.rotation.y = Math.PI; mesh.add(b); }
  return mesh;
}

/** Linework that gives its own light (dashed outlines, marks): a transparent plane w x h design px; draw(g, w, h). */
export function lines({ w, h, res = 1.5, draw, opacity = 1 }) {
  const c = document.createElement("canvas"); c.width = Math.round(w * res); c.height = Math.round(h * res);
  const g = c.getContext("2d"); g.scale(res, res); draw(g, w, h);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  return new THREE.Mesh(new THREE.PlaneGeometry(w / PPU, h / PPU), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide }));
}
/** A dashed lamp-green rectangle: the place where something is not. */
export function dashed(g, x, y, w, h, { color = K.green, lw = 4, dash = [18, 12] } = {}) {
  g.strokeStyle = color; g.lineWidth = lw; g.setLineDash(dash); g.strokeRect(x, y, w, h); g.setLineDash([]);
}

/* ---------- objects ---------- */
export function wood(seed = 1, base = "#2b1d12", repeat = [3, 1]) {
  const c = document.createElement("canvas"); c.width = 512; c.height = 512; const g = c.getContext("2d");
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 230; i++) { const y = rnd(i, seed) * 512, a = rnd(i, seed + 1) * 2.4 + 0.6, ph = rnd(i, seed + 2) * 6.28, f = (Math.PI * 2 / 512) * Math.round(1 + rnd(i, seed + 3) * 2);
    g.strokeStyle = rnd(i, seed + 4) < 0.6 ? `rgba(0,0,0,${0.06 + rnd(i, seed + 5) * 0.2})` : `rgba(255,214,160,${0.02 + rnd(i, seed + 5) * 0.05})`;
    g.lineWidth = 0.6 + rnd(i, seed + 6) * 2.2; g.beginPath(); for (let x = 0; x <= 512; x += 16) { const yy = y + a * Math.sin(x * f + ph); x ? g.lineTo(x, yy) : g.moveTo(x, yy); } g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat);
  return new THREE.MeshStandardMaterial({ map: t, roughness: 0.62, metalness: 0.05 });
}
/** A long table: top surface at y, front edge at z = front. */
export function table(scene, { w = 44, d = 7, y = 0, front = 0.4, apron = 0.75, seed = 3, base = "#2b1d12" } = {}) {
  const g = new THREE.Group(), m = wood(seed, base, [8, 2]), m2 = wood(seed + 5, "#22170e", [8, 1]);
  g.add(bx(w, 0.16, d, m, 0, y - 0.08, front - d / 2), bx(w - 0.6, apron, 0.12, m2, 0, y - 0.16 - apron / 2, front - 0.2));
  shade(g, false, true); scene.add(g); return g;
}
/** A lot: a lidded box tied with twine, origin at the centre of its base. */
export function lot({ w = 1, h = 0.7, d = 0.8, color = K.kraft, lid = 0.2, twine = true, open = false } = {}) {
  const g = new THREE.Group(), col = new THREE.Color(color);
  const body = flat(col, 0.95), top = flat(col.clone().multiplyScalar(0.8), 0.9);
  g.add(bx(w, h, d, body, 0, h / 2, 0));
  const L = new THREE.Group(); L.position.y = h;
  if (lid) L.add(bx(w + 0.06, lid, d + 0.06, top, 0, -lid / 2 + 0.02, 0));
  g.add(L); g.userData.lid = L;
  if (twine && !open) { const tm = flat(K.twine, 1, { emissive: K.twine, emissiveIntensity: 0.12 });
    g.add(bx(0.035, h + 0.05, d + 0.085, tm, w * 0.12, h / 2 + 0.01, 0), bx(w + 0.085, h + 0.05, 0.035, tm, 0, h / 2 + 0.01, d * 0.1)); }
  return shade(g);
}
const UP = new THREE.Vector3(0, 1, 0), _d = new THREE.Vector3();
/** A length of string; span(m, a, b) stretches it between two points (in its parent's space). */
export function cord(color = K.twine, r = 0.011) {
  return new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 6), flat(color, 1, { emissive: color, emissiveIntensity: 0.25 }));
}
export function span(m, a, b) { _d.subVectors(b, a); const L = _d.length(); m.position.copy(a).addScaledVector(_d, 0.5); m.scale.set(1, L, 1); m.quaternion.setFromUnitVectors(UP, _d.normalize()); return m; }

/** A hanging lamp with a lamp-green glass shade. level(a) dims everything together (0..1). */
export function lamp(scene, { x = 0, y = 3.2, z = 0, r = 0.8, target = null, angle = 0.62, power = 5, floor = 0, color = "#ffe1b0", cast = true, cone = 0.11, pool = 0.22, poolR = 0 } = {}) {
  const g = new THREE.Group(); g.position.set(x, y, z);
  const outer = new THREE.MeshStandardMaterial({ color: "#1c5c3c", roughness: 0.3, emissive: K.green, emissiveIntensity: 0.5, side: THREE.FrontSide });
  const inner = new THREE.MeshBasicMaterial({ color: "#fff1d0", side: THREE.BackSide });
  const sg = new THREE.CylinderGeometry(r * 0.3, r, r * 0.6, 48, 1, true);
  g.add(new THREE.Mesh(sg, outer), new THREE.Mesh(sg, inner));
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.12, r * 0.31, r * 0.16, 24), flat("#8c6f33", 0.4, { metalness: 0.5, emissive: "#3a2a08", emissiveIntensity: 0.6 })); cap.position.y = r * 0.37; g.add(cap);
  const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 12, 6), flat("#0a0a0a")); wire.position.y = 6 + r * 0.4; g.add(wire);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(r * 0.17, 20, 14), new THREE.MeshBasicMaterial({ color: "#fff6dd" })); bulb.position.y = -r * 0.18; g.add(bulb);
  const hgt = y - floor - r * 0.3, rb = r + hgt * Math.tan(angle * 0.8);
  const gc = document.createElement("canvas"); gc.width = 8; gc.height = 128; const gg = gc.getContext("2d");
  const gr = gg.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.5, "rgba(255,255,255,0.3)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  gg.fillStyle = gr; gg.fillRect(0, 0, 8, 128);
  const coneM = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(gc), color, transparent: true, opacity: cone, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const coneMesh = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.98, rb, hgt, 48, 1, true), coneM); coneMesh.position.y = -r * 0.3 - hgt / 2; g.add(coneMesh);
  const pc = document.createElement("canvas"); pc.width = pc.height = 256; const pg = pc.getContext("2d");
  const pr = pg.createRadialGradient(128, 128, 0, 128, 128, 128); pr.addColorStop(0, "rgba(255,255,255,1)"); pr.addColorStop(0.55, "rgba(255,255,255,0.35)"); pr.addColorStop(1, "rgba(255,255,255,0)");
  pg.fillStyle = pr; pg.fillRect(0, 0, 256, 256);
  const poolM = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(pc), color, transparent: true, opacity: pool, blending: THREE.AdditiveBlending, depthWrite: false });
  const poolMesh = new THREE.Mesh(new THREE.CircleGeometry(poolR || rb * 1.15, 48), poolM); poolMesh.rotation.x = -Math.PI / 2; poolMesh.position.y = floor - y + 0.006; g.add(poolMesh);
  const light = new THREE.SpotLight(color, power, 0, angle, 0.85, 0); light.position.set(0, -r * 0.1, 0);
  const tg = target || [x, floor, z]; light.target.position.set(tg[0] - x, tg[1] - y, tg[2] - z); g.add(light, light.target);
  if (cast) { light.castShadow = true; light.shadow.mapSize.set(1024, 1024); light.shadow.bias = -0.0008; light.shadow.normalBias = 0.02; light.shadow.camera.near = 0.4; light.shadow.camera.far = 30; light.shadow.radius = 5; }
  scene.add(g);
  const level = (a) => { light.intensity = power * a; coneM.opacity = cone * a; poolM.opacity = pool * a; outer.emissiveIntensity = 0.06 + 0.46 * a;
    inner.color.set("#fff1d0").multiplyScalar(0.08 + 0.92 * a); bulb.material.color.set("#fff6dd").multiplyScalar(0.1 + 0.9 * a); };
  return { group: g, light, level };
}
/** A lamp being switched on at t0: a short stutter, then steady with a faint breath. */
export const flick = (t, t0) => (t < t0 ? 0 : t < t0 + 0.07 ? 0.75 : t < t0 + 0.13 ? 0.12 : t < t0 + 0.2 ? 0.9 : t < t0 + 0.27 ? 0.45 : 1 + 0.025 * Math.sin(t * 5.3 + t0 * 9));

/** Dust motes drifting in the lamplight. Returns update(t). */
export function motes(scene, { n = 110, box = [-2, 0, -2, 2, 3, 1], color = "#e6d9b4", size = 0.03, opacity = 0.32 } = {}) {
  const pos = new Float32Array(n * 3), geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color, size, transparent: true, opacity, depthWrite: false })); scene.add(pts);
  const [x0, y0, z0, x1, y1, z1] = box;
  return (t) => { for (let i = 0; i < n; i++) { const sp = 0.05 + rnd(i, 4) * 0.09, yy = (rnd(i, 2) + t * sp / (y1 - y0)) % 1;
      pos[i * 3] = x0 + rnd(i, 1) * (x1 - x0) + 0.25 * Math.sin(t * 0.5 + i); pos[i * 3 + 1] = y0 + yy * (y1 - y0); pos[i * 3 + 2] = z0 + rnd(i, 3) * (z1 - z0) + 0.2 * Math.cos(t * 0.37 + i * 1.7); }
    geo.attributes.position.needsUpdate = true; };
}

/** Small on-screen kicker (mono, orange) with an optional second part in lamp green. Returns setter a => opacity. */
export function kicker(text, extra = "", { x = 120, y = 62, right = false } = {}) {
  const el = document.createElement("div");
  el.style.cssText = `position:absolute;${right ? "right" : "left"}:${x}px;top:${y}px;font:500 26px JetBrainsMono;letter-spacing:.06em;text-transform:uppercase;color:${K.orange};opacity:0;white-space:nowrap;text-shadow:0 2px 14px rgba(0,0,0,.9)`;
  el.innerHTML = `<span style="display:inline-block;width:14px;height:14px;background:${K.green};margin-right:16px;transform:translateY(-2px)"></span>${text}` +
    (extra ? `<span style="color:${K.green};margin-left:34px">${extra}</span>` : "");
  el.style.lineHeight = "40px";
  document.body.appendChild(el);
  return (a) => { el.style.opacity = a; el.style.transform = `translateX(${(1 - a) * -18}px)`; };
}
