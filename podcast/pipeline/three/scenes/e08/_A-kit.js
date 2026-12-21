// Ep 8, family A (the deck): burgundy felt under a low lamp, cards with printed faces, a lime-lattice back.
import { THREE, clamp, rnd, makeStage } from "../stage.js";

export const P = { ink: "#0f0f0f", paper: "#f5f3ee", orange: "#f7931a", lime: "#c6f432", muted: "#9b978d",
  line: "#2a2a28", red: "#ff5a4a", dark: "#171312", cream: "#b9b4aa", hotp: "#c96a00" };
export const DISP = "TBPTwelve, InterTight", SANS = "InterTight", MONO = "JetBrainsMono";

export async function fonts() {
  for (const f of ["800 84px InterTight", "700 40px InterTight", "600 32px InterTight", "500 26px JetBrainsMono",
    "64px TBPTwelve", "64px TBPTwelveCut"]) await document.fonts.load(f);
}

export function tex(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d"); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  t.userData = { c, g };
  return t;
}
export function redraw(t, draw) {
  const { c, g } = t.userData; g.clearRect(0, 0, c.width, c.height); draw(g, c.width, c.height); t.needsUpdate = true;
}

export function rr(g, x, y, w, h, r) {
  g.beginPath(); g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r);
  g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h); g.lineTo(x + r, y + h);
  g.quadraticCurveTo(x, y + h, x, y + h - r); g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath();
}
export function diamond(g, x, y, s) {
  g.beginPath(); g.moveTo(x, y - s); g.lineTo(x + s * 0.72, y); g.lineTo(x, y + s); g.lineTo(x - s * 0.72, y); g.closePath();
}

/** The deck's back: ink, a lime diamond lattice in a frame, an orange diamond at the centre. */
export function backArt(g, w, h) {
  const u = Math.min(w, h);
  g.fillStyle = "#161211"; g.fillRect(0, 0, w, h);
  const m = u * 0.075;
  g.save(); rr(g, m, m, w - 2 * m, h - 2 * m, u * 0.04); g.clip();
  g.strokeStyle = "rgba(198,244,50,.42)"; g.lineWidth = Math.max(1.2, u * 0.005);
  const s = u * 0.115;
  g.beginPath();
  for (let k = -h; k < w + h; k += s) { g.moveTo(k, 0); g.lineTo(k + h * 0.72, h); g.moveTo(k, 0); g.lineTo(k - h * 0.72, h); }
  g.stroke(); g.restore();
  g.strokeStyle = P.lime; g.lineWidth = Math.max(2, u * 0.01); rr(g, m, m, w - 2 * m, h - 2 * m, u * 0.04); g.stroke();
  g.fillStyle = "#161211"; diamond(g, w / 2, h / 2, u * 0.2); g.fill();
  g.strokeStyle = P.orange; g.lineWidth = Math.max(2, u * 0.012); g.stroke();
  g.fillStyle = P.orange; diamond(g, w / 2, h / 2, u * 0.085); g.fill();
}
/** A blank face: cream paper or ink, with a hairline frame. */
export function faceBase(g, w, h, dark = false) {
  const u = Math.min(w, h);
  g.fillStyle = dark ? P.dark : P.cream; g.fillRect(0, 0, w, h);
  g.strokeStyle = dark ? "rgba(198,244,50,.55)" : "rgba(15,15,15,.22)"; g.lineWidth = Math.max(1.5, u * 0.006);
  rr(g, u * 0.045, u * 0.045, w - u * 0.09, h - u * 0.09, u * 0.035); g.stroke();
}

const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%]+$/g, "");
/** Wrapped text with hot words; y is the first baseline. "\n" forces a break. */
export function rich(g, text, x, y, o = {}) {
  const { size = 64, family = DISP, weight = "", maxW = 1e9, lh = 1.12, color = P.paper, hot = [], hotColor = P.orange,
    hotFamily = null, hotWeight = "", align = "left", draw = true, spacing = "0px" } = o;
  const f0 = `${weight} ${size}px ${family}`.trim(), f1 = hotFamily ? `${hotWeight} ${size}px ${hotFamily}`.trim() : f0;
  g.textBaseline = "alphabetic"; g.textAlign = "left"; g.letterSpacing = spacing;
  const hs = new Set(hot.map(norm));
  g.font = f0; const sp = g.measureText(" ").width;
  const lines = [];
  for (const para of text.split("\n")) {
    let cur = [], cw = 0;
    for (const w of para.split(/\s+/).filter(Boolean)) {
      const isHot = hs.has(norm(w)); g.font = isHot ? f1 : f0;
      const ww = g.measureText(w).width;
      if (cur.length && cw + sp + ww > maxW) { lines.push({ ws: cur, w: cw }); cur = []; cw = 0; }
      cw += (cur.length ? sp : 0) + ww; cur.push({ w, ww, isHot });
    }
    lines.push({ ws: cur, w: cw });
  }
  if (draw) lines.forEach((L, i) => {
    let cx = align === "center" ? x - L.w / 2 : align === "right" ? x - L.w : x;
    for (const q of L.ws) {
      g.font = q.isHot ? f1 : f0; g.fillStyle = q.isHot ? hotColor : color;
      g.fillText(q.w, cx, y + i * size * lh); cx += q.ww + sp;
    }
  });
  g.letterSpacing = "0px";
  return { n: lines.length, bottom: y + (lines.length - 1) * size * lh, width: Math.max(...lines.map((l) => l.w)) };
}

/** The table: burgundy felt, a warm lamp pool from above, weak fill. Camera unshifted. */
export function table({ fov = 30, bloom = [0.32, 0.5, 0.8], lamp = [0, 12, -1.6], angle = 0.75, penumbra = 0.75,
  intensity = 3.0, ambient = 0.45, shadow = true } = {}) {
  const st = makeStage({ fov, shift: 0, bloom });
  const { scene, renderer } = st;
  scene.background = new THREE.Color("#060203");
  renderer.shadowMap.enabled = shadow; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const ft = tex(512, 512, (g) => {
    g.fillStyle = "#5c1527"; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 16000; i++) {
      const x = rnd(i, 1) * 512, y = rnd(i, 2) * 512, a = rnd(i, 3) * 6.283, l = 2 + rnd(i, 4) * 5;
      g.strokeStyle = rnd(i, 5) > 0.5 ? "rgba(120,40,60,.28)" : "rgba(30,4,10,.3)"; g.lineWidth = 1;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
    }
  });
  ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(16, 16);
  const felt = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), new THREE.MeshStandardMaterial({ map: ft, roughness: 1, metalness: 0 }));
  felt.rotation.x = -Math.PI / 2; felt.receiveShadow = true; scene.add(felt);
  const spot = new THREE.SpotLight(0xffe0b8, intensity, 0, angle, penumbra, 0);
  spot.position.set(...lamp); spot.target.position.set(lamp[0], 0, lamp[2]);
  spot.castShadow = shadow; spot.shadow.mapSize.set(2048, 2048); spot.shadow.camera.near = 2; spot.shadow.camera.far = 60;
  spot.shadow.bias = -0.0006; spot.shadow.normalBias = 0.02; spot.shadow.radius = 5;
  scene.add(spot, spot.target);
  scene.add(new THREE.AmbientLight(0xffc8b8, ambient));
  const lampAt = (x, z, tx = x, tz = z) => { spot.position.x = x; spot.position.z = z; spot.target.position.set(tx, 0, tz); spot.target.updateMatrixWorld(); };
  return { ...st, felt, spot, lampAt };
}

export function cardGeo(w, h, r = 0.14) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  const geo = new THREE.ShapeGeometry(s, 6);
  const p = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5);
  return geo;
}
export function faceMat(map, emissive = 0.2) {
  return new THREE.MeshStandardMaterial({ map, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: emissive, roughness: 0.6, metalness: 0 });
}
/** A card in its own XY plane, face toward +Z. Use pose() to lay it on the felt. */
export function makeCard({ w = 2.5, h = 3.5, r = 0.14, face, back, emissive = 0.2, geo = null }) {
  const grp = new THREE.Group(); geo = geo || cardGeo(w, h, r);
  const f = new THREE.Mesh(geo, faceMat(face, emissive)); f.position.z = 0.007;
  const b = new THREE.Mesh(cardGeo(w, h, r), faceMat(back, 0.35)); b.rotation.y = Math.PI; b.position.z = -0.007;
  f.castShadow = b.castShadow = true; f.receiveShadow = b.receiveShadow = true;
  grp.add(f, b); grp.userData = { f, b, w, h };
  return grp;
}
const _q = new THREE.Quaternion(), X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0);
/** Lay a card on the table: yaw about the vertical, flip (0 = face up, PI = face down) about its own axis. */
export function pose(c, { x = 0, y = 0.02, z = 0, yaw = 0, flip = 0, axis = "y", pitch = 0 } = {}) {
  c.position.set(x, y, z);
  c.quaternion.setFromAxisAngle(Y, yaw);
  _q.setFromAxisAngle(X, -Math.PI / 2 + pitch); c.quaternion.multiply(_q);
  if (flip) { _q.setFromAxisAngle(axis === "y" ? Y : X, flip); c.quaternion.multiply(_q); }
}

let _edge = null;
export function edgeTex() {
  return _edge || (_edge = tex(64, 256, (g) => {
    g.fillStyle = "#d9d4c8"; g.fillRect(0, 0, 64, 256);
    g.fillStyle = "rgba(40,30,28,.55)"; for (let y = 0; y < 256; y += 8) g.fillRect(0, y, 64, 2);
  }));
}
/** A squared-up deck: a block with striped card edges and the back art on top. */
export function deckBlock({ w = 2.5, d = 3.5, hgt = 0.5, top }) {
  const side = new THREE.MeshStandardMaterial({ map: edgeTex(), roughness: 0.8 });
  const topM = faceMat(top, 0.3);
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, hgt, d), [side, side, topM, side, side, side]);
  m.position.y = hgt / 2; m.castShadow = true; m.receiveShadow = true;
  return m;
}

/** Lettering printed on the felt: a transparent plane just above it. ppu = canvas px per world unit. */
export function feltPrint(scene, w, h, ppu, draw, { emissive = 0.4, y = 0.006 } = {}) {
  const t = tex(Math.round(w * ppu), Math.round(h * ppu), draw);
  const mat = new THREE.MeshStandardMaterial({ map: t, transparent: true, emissive: 0xffffff, emissiveMap: t,
    emissiveIntensity: emissive, roughness: 1, depthWrite: false });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  m.rotation.x = -Math.PI / 2; m.position.y = y; m.receiveShadow = true; m.userData.tex = t;
  scene.add(m);
  return m;
}

/** Slow motes hanging in the lamp light; returns update(t). */
export function motes(scene, n = 240, box = [20, 9, 12], centre = [0, 4, -1.6]) {
  const pos = new Float32Array(n * 3);
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: "#ffd9a8", size: 0.05, transparent: true, opacity: 0.55,
    blending: THREE.AdditiveBlending, depthWrite: false }));
  scene.add(pts);
  return (t) => {
    for (let i = 0; i < n; i++) {
      const y0 = rnd(i, 12) * box[1];
      pos[i * 3] = centre[0] + (rnd(i, 11) - 0.5) * box[0] + 0.5 * Math.sin(t * 0.23 + i);
      pos[i * 3 + 1] = centre[1] - box[1] / 2 + ((y0 + t * (0.06 + 0.08 * rnd(i, 14))) % box[1]);
      pos[i * 3 + 2] = centre[2] + (rnd(i, 13) - 0.5) * box[2] + 0.4 * Math.cos(t * 0.19 + i * 1.7);
    }
    geo.attributes.position.needsUpdate = true;
  };
}

/** Small-caps mono label helper for canvases. */
export function mono(g, text, x, y, size, color = P.orange, align = "left", weight = 500) {
  g.font = `${weight} ${size}px JetBrainsMono`; g.letterSpacing = `${size * 0.06}px`; g.fillStyle = color;
  g.textAlign = align; g.textBaseline = "alphabetic"; g.fillText(text.toUpperCase(), x, y); g.letterSpacing = "0px"; g.textAlign = "left";
}
export { clamp };
