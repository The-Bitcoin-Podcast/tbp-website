// Designer E's kit (paper, press and archive): canvas paper, desk, light and type helpers shared by the u/ scenes
// tual, softfork-dies, etc-51, two-predictions, hygate, rapid-fire, claim-2, claim-3, claim-4, show-notes.
import { THREE, rnd } from "../stage.js";

export const $ = (id) => document.getElementById(id);
export const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%]+$/g, "");

export async function fonts() {
  for (const f of ["800 84px InterTight", "700 84px InterTight", "600 40px InterTight", "500 26px JetBrainsMono",
    "700 26px JetBrainsMono", "64px TBPTwelve", "64px TBPTwelveCut"]) await document.fonts.load(f);
}

/** Paper look: untone-mapped colours, soft shadows. */
export function setup(renderer, bloom, strength = 0.12, threshold = 0.9) {
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  if (bloom) { bloom.strength = strength; bloom.threshold = threshold; bloom.radius = 0.4; bloom.enabled = strength > 0; }
}

export function canvas(w, h) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  return [c, c.getContext("2d")];
}
export function ctex(c) {
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

/** Paper stock: base colour, fibres, flecks and an aged edge. Returns a canvas to drawImage from. */
export function stock(w, h, { base = "#ece7db", seed = 1, age = 0.2, fleck = 1, tint = "120,92,46" } = {}) {
  const [c, g] = canvas(w, h);
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  const n = Math.floor((w * h) / 700 * fleck);
  for (let i = 0; i < n; i++) {
    const x = rnd(i, seed) * w, y = rnd(i, seed + 1) * h, a = rnd(i, seed + 2);
    g.fillStyle = a < 0.6 ? `rgba(60,50,30,${0.025 + 0.05 * a})` : `rgba(255,255,250,${0.12 * a})`;
    g.fillRect(x, y, 1 + 3 * rnd(i, seed + 3), 1 + rnd(i, seed + 4));
  }
  const r = g.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.hypot(w, h) * 0.55);
  r.addColorStop(0, `rgba(${tint},0)`); r.addColorStop(1, `rgba(${tint},${age})`);
  g.fillStyle = r; g.fillRect(0, 0, w, h);
  return c;
}

/** Greeked body copy: grey bars in rows, word gaps from rnd. */
export function greek(g, x, y, w, h, lh, seed = 1, color = "rgba(40,38,34,0.28)", bar = 0.42) {
  g.fillStyle = color;
  let row = 0;
  for (let yy = y; yy + lh * bar <= y + h; yy += lh, row++) {
    let xx = x; const end = x + w * (rnd(row, seed) < 0.12 ? 0.55 + 0.3 * rnd(row, seed + 5) : 1);
    let k = 0;
    while (xx < end) {
      const ww = lh * (0.8 + 3.2 * rnd(row * 31 + k, seed + 2));
      g.fillRect(xx, yy, Math.min(ww, end - xx), lh * bar);
      xx += ww + lh * 0.45; k++;
    }
  }
}

/** Break text into lines that fit maxW with the current font. */
export function wrap(g, text, maxW) {
  const words = text.split(/\s+/).filter(Boolean), lines = [];
  let cur = "";
  for (const w of words) {
    const test = cur ? cur + " " + w : w;
    if (cur && g.measureText(test).width > maxW) { lines.push(cur); cur = w; } else cur = test;
  }
  if (cur) lines.push(cur);
  return lines;
}

/** Lay out text as words with positions: [{w, x, y, width, hot}] (alphabetic baseline). */
export function layout(g, text, x, y, maxW, lh, hot = []) {
  const hs = new Set((hot || []).map(norm)), out = [];
  const sp = g.measureText(" ").width;
  wrap(g, text, maxW).forEach((line, li) => {
    let xx = x;
    for (const w of line.split(" ")) {
      const width = g.measureText(w).width;
      out.push({ w, x: xx, y: y + li * lh, width, hot: hs.has(norm(w)), line: li });
      xx += width + sp;
    }
  });
  return out;
}

export function lights(scene, { pos = [-8, 14, 10], i = 2.6, hemi = 1.1, size = 16, target = [0, 0, 0], map = 2048, warm = "#fff1dc" } = {}) {
  scene.add(new THREE.HemisphereLight("#fff6ea", "#2a2620", hemi));
  const d = new THREE.DirectionalLight(warm, i);
  d.position.set(...pos); d.target.position.set(...target);
  d.castShadow = true;
  d.shadow.mapSize.set(map, map);
  Object.assign(d.shadow.camera, { left: -size, right: size, top: size, bottom: -size, near: 0.5, far: 80 });
  d.shadow.bias = -0.0004; d.shadow.normalBias = 0.02; d.shadow.radius = 4;
  scene.add(d, d.target);
  return d;
}

/** Dark desk top: a wide plane with wood grain, lying in xz at height y. */
export function desk(scene, { y = 0, size = 140, seed = 3, base = [30, 27, 23], grainAmt = 1 } = {}) {
  const [c, g] = canvas(1024, 1024);
  g.fillStyle = `rgb(${base})`; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 260 * grainAmt; i++) {
    const yy = rnd(i, seed) * 1024, a = 0.02 + 0.06 * rnd(i, seed + 1), lw = 1 + 5 * rnd(i, seed + 2);
    g.strokeStyle = rnd(i, seed + 3) < 0.5 ? `rgba(0,0,0,${a})` : `rgba(120,96,64,${a * 0.6})`;
    g.lineWidth = lw; g.beginPath();
    for (let x = 0; x <= 1024; x += 32) g.lineTo(x, yy + 9 * Math.sin(x * 0.006 + i) + 4 * Math.sin(x * 0.02 + i * 2));
    g.stroke();
  }
  const t = ctex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(size / 24, size / 24);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshStandardMaterial({ map: t, roughness: 0.85, metalness: 0 }));
  m.rotation.x = -Math.PI / 2; m.position.y = y; m.receiveShadow = true;
  scene.add(m);
  return m;
}

/** A sheet: plane with a canvas map, double sided, casting and receiving shadow. */
export function sheet(w, h, tex, { segX = 1, segY = 1, rough = 0.92, transparent = false, alphaTest = 0 } = {}) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h, segX, segY),
    new THREE.MeshStandardMaterial({ map: tex, roughness: rough, metalness: 0, side: THREE.DoubleSide, transparent, alphaTest }));
  m.castShadow = true; m.receiveShadow = true;
  return m;
}

export const std = (color, rough = 0.6, metal = 0, extra = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra });

/** Rounded rect path. */
export function rrect(g, x, y, w, h, r) {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}

/** Letter-spaced text (canvas letterSpacing where supported). */
export function spaced(g, text, x, y, ls, align = "left") {
  g.letterSpacing = `${ls}px`;
  if (align === "right") { g.textAlign = "right"; g.fillText(text, x + ls, y); g.textAlign = "left"; }
  else g.fillText(text, x, y);
  g.letterSpacing = "0px";
}
