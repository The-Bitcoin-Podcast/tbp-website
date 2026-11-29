// Family A (the café counter at night): shared pieces for designer A's scenes only.
// A dark counter under warm practical light, bokeh lamps far behind, cups, steam, text-on-object textures.
import { THREE, C, clamp, ease, easeOut, easeIn, rnd, makeStage, W, H } from "../stage.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
export { THREE, C, clamp, ease, easeOut, easeIn, rnd, W, H };
export { show, pin, ready, params } from "../stage.js";

export const ORANGE = "#f7931a", VOLT = "#6fb7ff", PAPER = "#f5f3ee", INK = "#0f0f0f", MUTED = "#9b978d";
export const lerp = (a, b, p) => a + (b - a) * p;
export const backOut = (p) => { p = clamp(p); const s = 1.9; p -= 1; return p * p * ((s + 1) * p + s) + 1; };
export const bounce = (p) => {            // drop and settle with two small bounces
  p = clamp(p);
  if (p < 0.55) return (p / 0.55) ** 2;
  if (p < 0.82) { const q = (p - 0.685) / 0.135; return 1 - 0.16 * (1 - q * q); }
  const q = (p - 0.91) / 0.09; return 1 - 0.05 * (1 - q * q);
};

const css = document.createElement("style");
css.textContent = `
  .lab { position: absolute; font: 500 26px JetBrainsMono; letter-spacing: .08em; text-transform: uppercase;
    color: #f7931a; opacity: 0; white-space: nowrap; text-shadow: 0 2px 14px rgba(0,0,0,.85); }
  .lab.muted { color: #b5b0a5; }
  .lab.volt { color: #6fb7ff; }
  .disp { position: absolute; font-family: TBPTwelve; color: #f5f3ee; text-shadow: 0 3px 22px rgba(0,0,0,.8); }
  .hot { color: #f7931a; }
`;
document.head.appendChild(css);

export function softTex(size = 128, hard = 0) {
  const c = document.createElement("canvas"); c.width = c.height = size;
  const g = c.getContext("2d"), r = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(hard, "rgba(255,255,255,1)");
  r.addColorStop(Math.min(1, hard + (1 - hard) * 0.55), "rgba(255,255,255,.35)"); r.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = r; g.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

/** Stage with the café's own backdrop and light. glows: [x(0..1), y(0..1), "r,g,b", alpha, radius]. */
export function cafe({ fov = 30, bloom = [0.4, 0.6, 0.82], glows = [[0.78, 0.18, "247,147,26", 0.2, 900], [0.1, 0.3, "111,183,255", 0.09, 760]],
  top = "#15110d", bottom = "#090807", shadows = true, env = 0.07 } = {}) {
  const st = makeStage({ fov, shift: 0, bloom });
  st.camera.clearViewOffset();
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d");
  const lg = g.createLinearGradient(0, 0, 0, H); lg.addColorStop(0, top); lg.addColorStop(1, bottom);
  g.fillStyle = lg; g.fillRect(0, 0, W, H);
  for (const [x, y, rgb, a, rad] of glows) {
    const r = g.createRadialGradient(W * x, H * y, 0, W * x, H * y, rad);
    r.addColorStop(0, `rgba(${rgb},${a})`); r.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = r; g.fillRect(0, 0, W, H);
  }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  st.scene.background = tex;
  if (shadows) { st.renderer.shadowMap.enabled = true; st.renderer.shadowMap.type = THREE.PCFSoftShadowMap; }
  if (env) { const pm = new THREE.PMREMGenerator(st.renderer); st.scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; st.scene.environmentIntensity = env; }
  st.hemi = new THREE.HemisphereLight("#ffdcb0", "#1a120b", 0.55); st.scene.add(st.hemi);
  st.key = new THREE.DirectionalLight("#ffc98a", 2.6); st.key.position.set(5, 9, 6);
  if (shadows) {
    st.key.castShadow = true; st.key.shadow.mapSize.set(2048, 2048); st.key.shadow.radius = 6; st.key.shadow.bias = -0.0006;
    const s = st.key.shadow.camera; s.left = -12; s.right = 12; s.top = 12; s.bottom = -12; s.near = 0.5; s.far = 40;
  }
  st.scene.add(st.key); st.scene.add(st.key.target);
  st.rim = new THREE.DirectionalLight(VOLT, 1.1); st.rim.position.set(-7, 4, -6); st.scene.add(st.rim);
  return st;
}

export function shadow(o, cast = true, receive = true) { o.traverse((m) => { if (m.isMesh) { m.castShadow = cast; m.receiveShadow = receive; } }); return o; }

/** Dark wooden counter top at y = 0, with a canvas grain. */
export function counter(scene, { w = 70, d = 14, z = 0, tone = "#3a2415", rough = 0.42, seed = 1, edge = true } = {}) {
  const c = document.createElement("canvas"); c.width = 2048; c.height = 512;
  const g = c.getContext("2d");
  g.fillStyle = tone; g.fillRect(0, 0, 2048, 512);
  for (let i = 0; i < 520; i++) {
    const y = rnd(i, seed) * 512, a = 0.04 + rnd(i, seed + 1) * 0.1;
    g.strokeStyle = rnd(i, seed + 2) > 0.5 ? `rgba(0,0,0,${a})` : `rgba(255,190,120,${a * 0.5})`;
    g.lineWidth = 0.6 + rnd(i, seed + 3) * 2.2;
    g.beginPath(); g.moveTo(0, y);
    for (let x = 0; x <= 2048; x += 128) g.lineTo(x, y + Math.sin(x * 0.004 + i) * 5 * rnd(i, seed + 4));
    g.stroke();
  }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(w / 14, d / 7); tex.anisotropy = 8;
  const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: rough, metalness: 0.05 });
  const top = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
  top.rotation.x = -Math.PI / 2; top.position.set(0, 0, z); top.receiveShadow = true; scene.add(top);
  if (edge) {
    const lip = new THREE.Mesh(new THREE.BoxGeometry(w, 0.5, 0.12), new THREE.MeshStandardMaterial({ color: "#1c120b", roughness: 0.6 }));
    lip.position.set(0, -0.25, z + d / 2); scene.add(lip);
  }
  return top;
}

/** Out-of-focus lamps far behind the counter; they breathe and drift so the frame never freezes. */
export function bokeh(scene, { n = 26, z = -22, spread = [34, 9], y = 4.5, seed = 3, blue = 0.3, size = [0.8, 2.4], op = 0.5 } = {}) {
  const tex = softTex(128, 0.55), list = [];
  for (let i = 0; i < n; i++) {
    const isBlue = rnd(i, seed + 5) < blue;
    const m = new THREE.SpriteMaterial({ map: tex, color: isBlue ? VOLT : (rnd(i, seed + 6) > 0.5 ? "#f7931a" : "#ffc27a"),
      transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    const s = new THREE.Sprite(m);
    const sz = size[0] + rnd(i, seed) * (size[1] - size[0]);
    s.scale.set(sz, sz, 1);
    s.userData = { x: (rnd(i, seed + 1) - 0.5) * spread[0], y: y + (rnd(i, seed + 2) - 0.5) * spread[1], z: z - rnd(i, seed + 3) * 10,
      ph: rnd(i, seed + 4) * 6.28, o: (0.25 + rnd(i, seed + 7) * 0.75) * op };
    scene.add(s); list.push(s);
  }
  return (t) => { for (const s of list) { const u = s.userData;
    s.position.set(u.x + 0.35 * Math.sin(t * 0.3 + u.ph), u.y + 0.2 * Math.sin(t * 0.37 + u.ph * 2), u.z);
    s.material.opacity = u.o * (0.7 + 0.3 * Math.sin(t * 1.1 + u.ph * 3)); } };
}

/** Steam: soft sprites looping upward from a point. Returns update(t, amount). */
export function steam(scene, { n = 26, at = [0, 1, 0], height = 3.2, width = 0.5, speed = 0.22, size = 1.2, color = "#f1e7d8", op = 0.16, seed = 11 } = {}) {
  const tex = softTex(128, 0), list = [], g = new THREE.Group(); g.position.set(...at); scene.add(g);
  for (let i = 0; i < n; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color, transparent: true, opacity: 0, depthWrite: false }));
    g.add(s); list.push(s);
  }
  const update = (t, amount = 1) => { list.forEach((s, i) => {
    const p = (t * speed * (0.7 + 0.6 * rnd(i, seed)) + rnd(i, seed + 1)) % 1;
    const sway = Math.sin(p * 5 + rnd(i, seed + 2) * 6.28 + t * 0.6) * width * (0.3 + p);
    s.position.set((rnd(i, seed + 3) - 0.5) * width * 0.6 + sway, p * height, (rnd(i, seed + 4) - 0.5) * width * 0.6 + Math.cos(p * 4 + i) * width * 0.3 * p);
    const sc = size * (0.35 + 1.1 * p); s.scale.set(sc, sc * 1.25, 1);
    s.material.opacity = op * amount * Math.sin(Math.PI * Math.min(1, p * 1.05)) ** 1.3;
  }); };
  update.group = g;
  return update;
}

/** Ceramic cup (rim radius 1, height 1.3) on a saucer; group origin at the counter. */
export function cup({ color = "#ece6da", coffee = "#2a1509", saucer = true, handle = true, fill = 0.86 } = {}) {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.28, metalness: 0.0, side: THREE.DoubleSide });
  const prof = [[0, 0.02], [0.5, 0.02], [0.56, 0.06], [0.66, 0.3], [0.86, 0.9], [0.98, 1.27], [1.0, 1.3], [0.96, 1.3], [0.93, 1.25], [0.81, 0.9], [0.6, 0.3], [0.48, 0.14], [0, 0.12]]
    .map(([x, y]) => new THREE.Vector2(x, y));
  const body = new THREE.Mesh(new THREE.LatheGeometry(prof, 64), mat);
  const y0 = saucer ? 0.1 : 0; body.position.y = y0; g.add(body);
  if (handle) {
    const h = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.085, 14, 28, Math.PI * 1.15), mat);
    h.position.set(0.9, y0 + 0.72, 0); h.rotation.z = -Math.PI / 2 - 0.3; g.add(h);
  }
  const lvl = 0.14 + fill * 1.1, r = lerp(0.5, 0.94, fill) * 0.985;
  const liquid = new THREE.Mesh(new THREE.CircleGeometry(r, 48), new THREE.MeshStandardMaterial({ color: coffee, roughness: 0.12, metalness: 0.1 }));
  liquid.rotation.x = -Math.PI / 2; liquid.position.y = y0 + lvl; g.add(liquid); g.userData.liquid = liquid; g.userData.body = body;
  g.userData.setFill = (f, col) => { liquid.position.y = y0 + 0.14 + f * 1.1; liquid.scale.setScalar(lerp(0.5, 0.94, f) * 0.985 / r); if (col) liquid.material.color.set(col); };
  if (saucer) {
    const sp = [[0, 0.03], [0.7, 0.03], [1.45, 0.14], [1.6, 0.2], [1.6, 0.24], [1.4, 0.19], [0.7, 0.1], [0, 0.1]].map(([x, y]) => new THREE.Vector2(x, y));
    g.add(new THREE.Mesh(new THREE.LatheGeometry(sp, 64), mat));
  }
  return shadow(g);
}

/** A canvas texture you can redraw. draw(ctx, w, h) is called now and on .redraw(). */
export function textTex(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d"), tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 16;
  tex.redraw = (fn = draw) => { fn(g, w, h); tex.needsUpdate = true; };
  if (draw) tex.redraw();
  return tex;
}

/** Lay out words into centred or left lines on a canvas. Returns boxes [{w, x, y, width, hot}]. */
export function layoutWords(g, words, { font, x = 0, y = 0, maxW, lh, align = "left", gap = 0.28, size } = {}) {
  g.font = font;
  const sp = size * gap, lines = [[]]; let lw = 0;
  for (const w of words) {
    const ww = g.measureText(w).width;
    if (lines.at(-1).length && lw + sp + ww > maxW) { lines.push([]); lw = 0; }
    lines.at(-1).push({ w, width: ww }); lw += (lines.at(-1).length > 1 ? sp : 0) + ww;
  }
  const out = [];
  lines.forEach((ln, li) => {
    const tot = ln.reduce((s, o) => s + o.width, 0) + sp * (ln.length - 1);
    let cx = align === "center" ? x + (maxW - tot) / 2 : x;
    for (const o of ln) { out.push({ w: o.w, x: cx, y: y + li * lh, width: o.width, line: li }); cx += o.width + sp; }
  });
  out.lines = lines.length;
  return out;
}

export const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%]+$/g, "");

/** Await before drawing any canvas text. */
export const fonts = Promise.all(["64px TBPTwelve", "64px TBPTwelveCut", "800 64px InterTight", "500 26px JetBrainsMono"].map((f) => document.fonts.load(f)));
