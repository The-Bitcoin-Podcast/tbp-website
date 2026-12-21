// Ep 8, family E: the dealer's side of the table. Shared room (felt under one low lamp), cards and textures.
import { THREE, clamp, rnd, makeStage } from "../stage.js";

export const LIME = "#c6f432", ORANGE = "#f7931a", PAPER = "#f5f3ee", INK = "#0f0f0f", MUTED = "#9b978d", RED = "#ff5a4a";

export async function fonts() {
  await Promise.all(["800 84px InterTight", "700 40px InterTight", "600 32px InterTight", "500 26px JetBrainsMono",
    "64px TBPTwelve", "64px TBPTwelveCut"].map((f) => document.fonts.load(f)));
}

export function tex(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d"); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16;
  return t;
}

/** Largest font size (px) at which `text` fits maxW. */
export function fit(g, text, family, maxW, start, weight = "") {
  let s = start;
  for (; s > 10; s -= 2) { g.font = `${weight} ${s}px ${family}`; if (g.measureText(text).width <= maxW) break; }
  return s;
}

function feltTexture() {
  const t = tex(1024, 1024, (g, w, h) => {
    g.fillStyle = "#c9c9c9"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 52000; i++) {
      const x = rnd(i, 1) * w, y = rnd(i, 2) * h, a = rnd(i, 3) * Math.PI, l = 2 + rnd(i, 4) * 5;
      g.strokeStyle = rnd(i, 5) < 0.5 ? "rgba(255,255,255,0.16)" : "rgba(0,0,0,0.2)";
      g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(18, 18);
  return t;
}

/** The card room: dark felt table in the XZ plane, one warm lamp above it with soft shadows, darkness beyond. */
export function room({ fov = 30, bloom = [0.16, 0.6, 0.93], felt = "#2e7d5a", lampPos = [0, 10, 1.5], lampAt = [0, 0, 0],
  power = 380, angle = 0.55, fogNear = 16, fogFar = 46, amb = 0.3 } = {}) {
  const st = makeStage({ fov, shift: 0, bloom });
  const { scene, renderer } = st;
  scene.background = new THREE.Color("#050605");
  scene.fog = new THREE.Fog("#050605", fogNear, fogFar);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.localClippingEnabled = true;
  const table = new THREE.Mesh(new THREE.PlaneGeometry(120, 120),
    new THREE.MeshStandardMaterial({ color: felt, map: feltTexture(), roughness: 1, metalness: 0 }));
  table.rotation.x = -Math.PI / 2; table.receiveShadow = true; scene.add(table);
  const lamp = new THREE.SpotLight("#ffdcae", power, 0, angle, 0.9, 2);
  lamp.position.set(...lampPos); lamp.target.position.set(...lampAt); scene.add(lamp, lamp.target);
  lamp.castShadow = true; lamp.shadow.mapSize.set(2048, 2048); lamp.shadow.bias = -0.0005; lamp.shadow.radius = 5;
  lamp.shadow.camera.near = 1; lamp.shadow.camera.far = 40;
  const hemi = new THREE.HemisphereLight("#9fb3a8", "#0a0a0a", amb); scene.add(hemi);
  return { ...st, table, lamp, hemi, base: new THREE.Vector3(...lampPos) };
}

/** The lamp never hangs quite still. */
export function sway(R, t, k = 1) {
  R.lamp.position.set(R.base.x + 0.35 * k * Math.sin(t * 0.7), R.base.y, R.base.z + 0.25 * k * Math.sin(t * 0.53 + 1));
}

/** Dust in the lamp light; returns update(t). */
export function motes(scene, n = 110, sx = 12, sy = 6, sz = 9) {
  const pos = new Float32Array(n * 3);
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: "#ffe6bd", size: 0.024, transparent: true, opacity: 0.32,
    blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  scene.add(pts);
  return (t) => {
    for (let i = 0; i < n; i++) {
      const y = (rnd(i, 2) * sy + t * (0.05 + rnd(i, 4) * 0.08)) % sy;
      pos[i * 3] = (rnd(i, 1) - 0.5) * sx + 0.25 * Math.sin(t * 0.4 + i);
      pos[i * 3 + 1] = 0.2 + y;
      pos[i * 3 + 2] = (rnd(i, 3) - 0.5) * sz + 0.2 * Math.cos(t * 0.3 + i * 1.7);
    }
    geo.attributes.position.needsUpdate = true;
  };
}

function rr(w, h, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return s;
}
function capGeo(w, h, r) {
  const g = new THREE.ShapeGeometry(rr(w, h, r), 6), p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5);
  return g;
}

/** A card lying flat (face up = +Y, its top edge toward -Z). w along X, h along Z. Flip it with rotation.z or .x = PI. */
export function card({ w = 1.26, h = 1.76, r = 0.09, thick = 0.014, face = null, back = null, edge = "#b9b5aa",
  faceColor = "#cfcbc0", backColor = "#cfcbc0", rough = 0.62 } = {}) {
  const g = new THREE.Group(), inner = new THREE.Group(); inner.rotation.x = -Math.PI / 2; g.add(inner);
  const body = new THREE.Mesh(new THREE.ExtrudeGeometry(rr(w, h, r), { depth: thick, bevelEnabled: false, curveSegments: 6 }),
    new THREE.MeshStandardMaterial({ color: edge, roughness: 0.8 }));
  body.position.z = -thick / 2; body.castShadow = true; inner.add(body);
  const cg = capGeo(w, h, r);
  const f = new THREE.Mesh(cg, new THREE.MeshStandardMaterial({ map: face, color: faceColor, roughness: rough }));
  f.position.z = thick / 2 + 0.0006; f.receiveShadow = true; inner.add(f);
  const b = new THREE.Mesh(cg, new THREE.MeshStandardMaterial({ map: back, color: backColor, roughness: rough }));
  b.rotation.y = Math.PI; b.position.z = -thick / 2 - 0.0006; b.receiveShadow = true; inner.add(b);
  g.userData = { face: f, back: b, body };
  return g;
}

/** Card back: paper border, ink panel, a lattice of orange diamonds. `land` for a landscape card. */
export function backTex(land = false, tone = ORANGE, W0 = 0, H0 = 0) {
  const w = W0 || (land ? 1024 : 716), h = H0 || (land ? 716 : 1024);
  return tex(w, h, (g) => {
    g.fillStyle = "#ece8de"; g.fillRect(0, 0, w, h);
    const m = 46; g.fillStyle = "#17140f"; g.fillRect(m, m, w - 2 * m, h - 2 * m);
    g.save(); g.beginPath(); g.rect(m, m, w - 2 * m, h - 2 * m); g.clip();
    g.strokeStyle = tone; g.globalAlpha = 0.85; g.lineWidth = 3;
    for (let k = -h; k < w + h; k += 44) {
      g.beginPath(); g.moveTo(k, 0); g.lineTo(k + h, h); g.stroke();
      g.beginPath(); g.moveTo(k, h); g.lineTo(k + h, 0); g.stroke();
    }
    g.restore(); g.globalAlpha = 1;
    g.strokeStyle = "#17140f"; g.lineWidth = 4; g.strokeRect(m - 14, m - 14, w - 2 * m + 28, h - 2 * m + 28);
    g.fillStyle = "#17140f"; g.beginPath(); g.ellipse(w / 2, h / 2, 92, 92, 0, 0, 7); g.fill();
    g.strokeStyle = LIME; g.lineWidth = 5; g.beginPath(); g.ellipse(w / 2, h / 2, 70, 70, 0, 0, 7); g.stroke();
    g.beginPath(); g.moveTo(w / 2, h / 2 - 44); g.lineTo(w / 2 + 30, h / 2); g.lineTo(w / 2, h / 2 + 44); g.lineTo(w / 2 - 30, h / 2); g.closePath(); g.stroke();
  });
}

/** Linework / lettering printed on the felt: a lit, transparent plane lying just above the table. */
export function print(scene, w, h, tw, th, draw, { y = 0.004, basic = false } = {}) {
  const t = tex(tw, th, draw);
  const M = basic ? THREE.MeshBasicMaterial : THREE.MeshStandardMaterial;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new M({ map: t, transparent: true, depthWrite: false, ...(basic ? {} : { roughness: 1 }) }));
  m.rotation.x = -Math.PI / 2; m.position.y = y; m.receiveShadow = !basic; scene.add(m);
  m.userData.tex = t;
  return m;
}

export const $ = (id) => document.getElementById(id);
export { clamp };
