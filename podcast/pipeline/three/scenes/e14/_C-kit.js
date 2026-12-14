// Family C, the register: a genealogist's desk under one warm lamp, a heavy bound register of births with
// cobalt-ruled columns, and the tools of entry (dip pen, date stamp, rocker blotter, index drawer, seal).
// Every word is lettered onto paper in the world; hot words are orange ink with a dark edge.
import { THREE, clamp, rnd, makeStage } from "../stage.js";

export const INK = "#0f0f0f", PAPER = "#f5f3ee", ORANGE = "#f7931a", COBALT = "#6f8cff", MUTED = "#9b978d";
export const PAGE = "#ebe4d3", WINK = "#16171d";

export async function fonts() {
  for (const f of ["64px TBPTwelve", "64px TBPTwelveCut", "800 64px InterTight", "700 64px InterTight",
    "500 26px JetBrainsMono", "700 26px JetBrainsMono"]) await document.fonts.load(f);
}

export const canvas = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")]; };
export const tex = (c, rx = 1, ry = 1) => {
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16;
  if (rx !== 1 || ry !== 1) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); }
  return t;
};
export const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%]+$/g, "");

/** Aged register paper: base tone, fibres, a few foxing spots, toned edges. */
export function paper(g, w, h, seed = 1, base = PAGE, edge = 0.26) {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  const n = Math.round(w * h / 3000);
  for (let i = 0; i < n; i++) {
    g.fillStyle = `rgba(120,92,55,${0.02 + 0.05 * rnd(i, seed)})`;
    g.fillRect(rnd(i, seed + 1) * w, rnd(i, seed + 2) * h, 1 + 2.5 * rnd(i, seed + 3), 1 + 1.5 * rnd(i, seed + 4));
  }
  for (let i = 0; i < 9; i++) {
    const x = rnd(i, seed + 5) * w, y = rnd(i, seed + 6) * h, r = 6 + 30 * rnd(i, seed + 7);
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, "rgba(150,105,50,0.10)"); gr.addColorStop(1, "rgba(150,105,50,0)");
    g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  const R = g.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.3, w / 2, h / 2, Math.hypot(w, h) * 0.56);
  R.addColorStop(0, "rgba(120,85,40,0)"); R.addColorStop(1, `rgba(120,85,40,${edge})`);
  g.fillStyle = R; g.fillRect(0, 0, w, h);
}

/** Horizontal cobalt rules between y0 and y1. */
export function rules(g, x0, x1, y0, y1, step, a = 0.32, lw = 2, color = "111,140,255") {
  g.strokeStyle = `rgba(${color},${a})`; g.lineWidth = lw;
  for (let y = y0; y <= y1 + 0.5; y += step) { g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); }
}
export function vrule(g, x, y0, y1, a = 0.5, lw = 2, color = "111,140,255") {
  g.strokeStyle = `rgba(${color},${a})`; g.lineWidth = lw; g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y1); g.stroke();
}

/** Illegible old entries: wavy pen scribbles that read as handwriting at a distance (no letters). */
export function scribble(g, x, y, w, seed, a = 0.45, lw = 2.4) {
  g.strokeStyle = `rgba(30,32,45,${a})`; g.lineWidth = lw; g.lineCap = "round";
  let cx = x; let k = 0;
  while (cx < x + w) {
    const wl = 30 + 80 * rnd(seed, k++);
    g.beginPath(); g.moveTo(cx, y);
    for (let s = 0; s <= wl; s += 5) {
      const yy = y - 9 * Math.abs(Math.sin((s + seed * 7) * 0.33)) * (0.6 + 0.6 * rnd(seed + s, k)) + 2 * Math.sin(s * 0.9);
      g.lineTo(cx + s, yy);
    }
    g.stroke(); cx += wl + 14 + 10 * rnd(seed, k + 50);
  }
}

/** Lay out words to a width. Returns lines of items {w,x,width,hot}; line.y is the baseline offset. */
export function layout(g, text, font, maxW, lineH, hot = []) {
  g.font = font;
  const hs = new Set(hot.map(norm)), sp = g.measureText(" ").width, lines = [];
  let line = [], x = 0;
  for (const w of text.split(/\s+/).filter(Boolean)) {
    const ww = g.measureText(w).width;
    if (line.length && x + ww > maxW) { lines.push({ items: line, width: x - sp }); line = []; x = 0; }
    line.push({ w, x, width: ww, hot: hs.has(norm(w)) }); x += ww + sp;
  }
  if (line.length) lines.push({ items: line, width: x - sp });
  lines.forEach((L, i) => { L.y = i * lineH; });
  return { lines, font, lineH, height: lines.length * lineH, width: Math.max(...lines.map((l) => l.width)), total: lines.reduce((s, l) => s + l.width, 0) };
}

/** Draw a layout at (ox, oy = first baseline). reveal = px of running text shown (writing order).
 *  Returns the pen head {x,y} at the reveal point. align: "left" | "center". */
export function drawLayout(g, L, ox, oy, o = {}) {
  const { ink = WINK, hot = ORANGE, edge = "rgba(20,14,8,0.9)", reveal = 1e9, align = "left", alpha = 1, blur = 0 } = o;
  g.save(); g.font = L.font; g.textBaseline = "alphabetic"; g.globalAlpha = alpha;
  let left = reveal, head = { x: ox, y: oy };
  for (const ln of L.lines) {
    if (left <= 0) break;
    const lx = align === "center" ? ox - ln.width / 2 : ox, ly = oy + ln.y;
    const show = Math.min(ln.width, left);
    g.save(); g.beginPath(); g.rect(lx - 20, ly - L.lineH, show + 20, L.lineH * 1.4); g.clip();
    for (const it of ln.items) {
      if (blur) { g.shadowColor = it.hot ? hot : ink; g.shadowBlur = blur; }
      if (it.hot) { g.lineWidth = Math.max(3, L.lineH * 0.05); g.strokeStyle = edge; g.lineJoin = "round"; g.strokeText(it.w, lx + it.x, ly); g.fillStyle = hot; }
      else g.fillStyle = ink;
      g.fillText(it.w, lx + it.x, ly);
    }
    g.restore();
    head = { x: lx + show, y: ly }; left -= ln.width;
  }
  g.restore();
  return head;
}

/** Single run of text, optional letterspacing. */
export function label(g, text, x, y, font, color, align = "left", ls = 0) {
  g.save(); g.font = font; g.fillStyle = color; g.textAlign = align; g.textBaseline = "alphabetic";
  if (ls) g.letterSpacing = `${ls}px`; g.fillText(text, x, y); g.restore();
}

/** Dark walnut desk top. */
export function deskTex() {
  const [c, g] = canvas(1024, 1024);
  g.fillStyle = "#1a120d"; g.fillRect(0, 0, 1024, 1024);
  for (let k = 0; k < 160; k++) {
    const y = rnd(k, 3) * 1024, a = 0.03 + rnd(k, 4) * 0.07;
    g.strokeStyle = rnd(k, 5) > 0.5 ? `rgba(255,200,150,${a})` : `rgba(0,0,0,${a * 2})`;
    g.lineWidth = 1 + rnd(k, 6) * 3; g.beginPath(); g.moveTo(0, y);
    for (let x = 0; x <= 1024; x += 32) g.lineTo(x, y + 6 * Math.sin(x * 0.006 + k) + 3 * Math.sin(x * 0.02 + k * 2));
    g.stroke();
  }
  return tex(c, 4, 4);
}

/** The study: lamp, desk, cool rim, slow motes in the lamp light. tick(t) keeps the air alive. */
export function study({ fov = 32, bloom = [0.18, 0.4, 0.94], lamp = [-8, 16, 7], target = [0, 0, 0], lampI = 2.2, amb = 0.75,
  rim = 0.35, shadows = true, desk = true } = {}) {
  const st = makeStage({ fov, shift: 0, bloom });
  const { scene, renderer } = st;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.shadowMap.enabled = shadows; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  scene.background = new THREE.Color("#0c0a09");
  scene.add(new THREE.HemisphereLight("#d9cdb9", "#1a130e", amb));
  const L = new THREE.SpotLight("#ffe3c0", lampI, 0, 0.75, 0.85, 0);
  L.position.set(...lamp); L.target.position.set(...target);
  L.castShadow = shadows; L.shadow.mapSize.set(2048, 2048); L.shadow.bias = -0.0004; L.shadow.normalBias = 0.02; L.shadow.radius = 6;
  L.shadow.camera.near = 2; L.shadow.camera.far = 60;
  scene.add(L, L.target);
  const R = new THREE.DirectionalLight(COBALT, rim); R.position.set(10, 6, -8); scene.add(R);
  if (desk) {
    const d = new THREE.Mesh(new THREE.PlaneGeometry(140, 140), new THREE.MeshStandardMaterial({ map: deskTex(), roughness: 0.62, metalness: 0.0 }));
    d.rotation.x = -Math.PI / 2; d.receiveShadow = true; scene.add(d);
  }
  const N = 220, mp = new Float32Array(N * 3), mg = new THREE.BufferGeometry();
  mg.setAttribute("position", new THREE.BufferAttribute(mp, 3));
  const motes = new THREE.Points(mg, new THREE.PointsMaterial({ color: "#ffd9a8", size: 0.035, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false }));
  scene.add(motes);
  function tick(t) {
    for (let i = 0; i < N; i++) {
      const sp = 0.08 + rnd(i, 3) * 0.16;
      mp[i * 3] = target[0] + (rnd(i, 1) - 0.5) * 22 + 0.5 * Math.sin(t * 0.35 + i);
      mp[i * 3 + 1] = 1 + (rnd(i, 2) * 9 + t * sp) % 9;
      mp[i * 3 + 2] = target[2] + (rnd(i, 4) - 0.5) * 16 + 0.4 * Math.cos(t * 0.3 + i * 2);
    }
    mg.attributes.position.needsUpdate = true;
    L.intensity = lampI * (0.97 + 0.03 * Math.sin(t * 1.7));
  }
  return { ...st, lamp: L, rim: R, tick };
}

export const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.7, metalness: 0, ...o });
export const leather = (color = "#3b1d16") => mat(color, { roughness: 0.55 });
export const steel = () => mat("#b9bdc4", { roughness: 0.28, metalness: 0.85 });
export const wood = (color = "#5a3a24") => mat(color, { roughness: 0.5 });

export function box(w, h, d, m, x = 0, y = 0, z = 0) {
  const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  b.position.set(x, y, z); b.castShadow = true; b.receiveShadow = true; return b;
}

/** Fore-edge texture: fine page lines. */
export function edgeTex(vertical = false) {
  const [c, g] = canvas(256, 256);
  g.fillStyle = "#d9cfb9"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 256; i += 2) {
    g.fillStyle = `rgba(90,70,40,${0.08 + 0.12 * rnd(i, 2)})`;
    vertical ? g.fillRect(i, 0, 1, 256) : g.fillRect(0, i, 256, 1);
  }
  return tex(c);
}

/** A page surface lying in XZ with its spine edge at x=0, bending up off the spine.
 *  side +1: page extends to +x (right page); -1: to -x. Top of canvas lies at -z (far). */
export function pageGeo(w, d, side = 1, lift = 0.32, seg = 48) {
  const g = new THREE.PlaneGeometry(w, d, seg, 2);
  g.rotateX(-Math.PI / 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), u = (x + w / 2) / w, s = side > 0 ? u : 1 - u;
    const y = lift * Math.sin(Math.min(1, s * 2.4) * Math.PI / 2) - 0.03 * s;
    p.setX(i, x + side * w / 2); p.setY(i, y);
  }
  g.computeVertexNormals();
  return g;
}

/** A heavy register lying open at the origin. Returns group with .left/.right page meshes and .top (page height). */
export function register({ w = 7, d = 9.6, thick = 0.9, cover = "#3a1d16", texL, texR, lift = 0.32 } = {}) {
  const G = new THREE.Group();
  const cm = leather(cover);
  G.add(box(2 * w + 0.7, 0.16, d + 0.5, cm, 0, 0.08, 0));
  const em = mat("#d9cfb9", { map: edgeTex(), roughness: 0.9 });
  const bh = thick;
  G.add(box(w - 0.1, bh, d - 0.05, em, -w / 2 - 0.05, 0.16 + bh / 2, 0));
  G.add(box(w - 0.1, bh, d - 0.05, em, w / 2 + 0.05, 0.16 + bh / 2, 0));
  const top = 0.16 + bh;
  const pm = (t) => new THREE.MeshStandardMaterial({ map: t, roughness: 0.92, metalness: 0, side: THREE.DoubleSide });
  const L = new THREE.Mesh(pageGeo(w, d, -1, lift), pm(texL)); L.position.y = top - 0.02;
  const R = new THREE.Mesh(pageGeo(w, d, 1, lift), pm(texR)); R.position.y = top - 0.02;
  L.receiveShadow = R.receiveShadow = true; L.castShadow = R.castShadow = true;
  G.add(L, R);
  G.left = L; G.right = R; G.top = top + lift - 0.05;
  G.w = w; G.d = d; G.base = top - 0.02; G.lift = lift;
  return G;
}

/** World point on a register page at canvas pixel (px, py) of a cw x ch page canvas. */
export function pagePoint(book, side, px, py, cw, ch) {
  const s = side > 0 ? px / cw : 1 - px / cw;
  const v = new THREE.Vector3(side * s * book.w, book.base + book.lift * Math.sin(Math.min(1, s * 2.4) * Math.PI / 2) - 0.03 * s, (py / ch - 0.5) * book.d);
  book.updateMatrixWorld(); return book.localToWorld(v);
}

/** Flat sheet of paper (a loose leaf) in XZ, slight cockle. */
export function sheet(w, d, t, o = {}) {
  const g = new THREE.PlaneGeometry(w, d, 24, 24); g.rotateX(-Math.PI / 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setY(i, 0.015 * Math.sin(p.getX(i) * 1.3 + p.getZ(i) * 0.7) * (o.cockle ?? 1));
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: t, roughness: 0.9, side: THREE.DoubleSide, ...(o.mat || {}) }));
  m.castShadow = true; m.receiveShadow = true; return m;
}

/** Dip pen: tip at origin, holder up +Y. */
export function dipPen() {
  const G = new THREE.Group();
  const nib = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.62, 16, 1, true), steel());
  nib.rotation.x = Math.PI; nib.scale.z = 0.45; nib.position.y = 0.31; G.add(nib);
  const fer = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.125, 0.42, 20), steel()); fer.position.y = 0.82; G.add(fer);
  const hold = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.135, 3.4, 20), mat("#1b1411", { roughness: 0.35 })); hold.position.y = 2.73; G.add(hold);
  const end = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 10), mat("#1b1411", { roughness: 0.35 })); end.position.y = 4.43; G.add(end);
  G.traverse((m) => { if (m.isMesh) m.castShadow = true; });
  return G;
}

/** Map a canvas pixel on a flat page mesh (w x d world, canvas cw x ch) to a local point. */
export const pageXZ = (px, py, w, d, cw, ch) => [(px / cw - 0.5) * w, -(0.5 - py / ch) * d];
