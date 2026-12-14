// Designer C's shared kit for kinetic/sculptural type scenes: TBPTwelve as real extruded geometry.
import { THREE, C } from "../stage.js";
import { TTFLoader } from "three/addons/loaders/TTFLoader.js";
import { Font } from "three/addons/loaders/FontLoader.js";
import { TextGeometry } from "three/addons/geometries/TextGeometry.js";

const FONTS = "/podcast/pipeline/three/fonts/";
export async function loadFonts() {
  const l = new TTFLoader();
  const [a, b] = await Promise.all([l.loadAsync(FONTS + "TBPTwelve-Solid.ttf"), l.loadAsync(FONTS + "TBPTwelve-Cut.ttf")]);
  return { solid: new Font(a), cut: new Font(b) };
}

/** Advance width of a string at `size`. */
export function advance(font, str, size, track = 0) {
  const d = font.data, s = size / d.resolution;
  let w = 0;
  for (const ch of str) { const g = d.glyphs[ch] || d.glyphs["?"]; w += (g ? g.ha : d.resolution * 0.5) * s + track * size; }
  return w - track * size;
}

const cache = new Map(), ids = new Map();
/** Geometry for one glyph, origin at its left baseline. Cached per font/char/size/depth. */
export function glyphGeo(font, ch, size, depth, bevel = 0.0) {
  if (!ids.has(font)) ids.set(font, ids.size + 1);
  const key = `${ids.get(font)}|${ch}|${size}|${depth}|${bevel}`;
  if (cache.has(key)) return cache.get(key);
  const geo = ch.trim() === "" ? null : new TextGeometry(ch, {
    font, size, depth, curveSegments: 5,
    bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel * 0.6, bevelSegments: 2,
  });
  if (geo) geo.translate(0, 0, -depth / 2);
  cache.set(key, geo);
  return geo;
}

/** Whole string as one geometry, centred on x (and on y around the cap height if `cy`). */
export function wordGeo(font, str, size, depth, { bevel = 0, cy = true } = {}) {
  const geo = new TextGeometry(str, { font, size, depth, curveSegments: 5,
    bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel * 0.6, bevelSegments: 2 });
  geo.computeBoundingBox();
  const b = geo.boundingBox;
  geo.translate(-(b.min.x + b.max.x) / 2, cy ? -(b.min.y + b.max.y) / 2 : 0, -depth / 2);
  geo.computeBoundingBox();
  return geo;
}

/** Per-letter layout: [{ch, geo, x, w}] with x the glyph's left edge, line centred on 0. */
export function letters(font, str, size, depth, { bevel = 0, track = 0 } = {}) {
  const d = font.data, s = size / d.resolution, out = [];
  const total = advance(font, str, size, track);
  let x = -total / 2;
  for (const ch of str) {
    const g = d.glyphs[ch] || d.glyphs["?"], w = (g ? g.ha : d.resolution * 0.5) * s;
    out.push({ ch, geo: glyphGeo(font, ch, size, depth, bevel), x, w });
    x += w + track * size;
  }
  return out;
}

/** Front/side material pairs (TextGeometry group 0 = caps, 1 = sides). */
export function mats(kind = "paper", glow = 0.22) {
  const face = { paper: "#f5f3ee", orange: "#f7931a", muted: "#9b978d", red: "#ff5a4a", ink: "#1a1918" }[kind] || kind;
  const side = { paper: "#3a3834", orange: "#7a4208", muted: "#3a3834", red: "#6a1d16", ink: "#0f0f0f" }[kind] || "#2a2a28";
  return [
    new THREE.MeshStandardMaterial({ color: face, roughness: 0.55, metalness: 0.0, emissive: face, emissiveIntensity: glow }),
    new THREE.MeshStandardMaterial({ color: side, roughness: 0.7, metalness: 0.1 }),
  ];
}

/** A soft key/fill/rim light rig. */
export function lightRig(scene, { key = [6, 8, 12], warm = 1.0 } = {}) {
  scene.add(new THREE.HemisphereLight("#d8d4cc", "#1a1612", 0.9));
  const k = new THREE.DirectionalLight("#fff6ea", 2.2); k.position.set(...key); scene.add(k);
  const r = new THREE.DirectionalLight("#f7931a", 1.4 * warm); r.position.set(-8, 4, -6); scene.add(r);
  return { key: k, rim: r };
}

/** Normalise a word for matching `hot`. */
export const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$“"]+|[^a-z0-9%]+$/g, "").replace(/^[“"]/, "");

/** Which characters of `str` belong to a hot word. */
export function hotMask(str, hot) {
  const set = new Set([...hot].map(norm)), out = [];
  str.split(" ").forEach((w) => { const h = set.has(norm(w)); for (const _ of w) out.push(h); out.push(false); });
  return out;
}

/** A line of per-letter meshes (left baseline origins), centred on x=0. */
export function textLine(font, str, size, depth, { hot = [], bevel = 0, track = 0, paper, orange } = {}) {
  paper = paper || mats("paper"); orange = orange || mats("orange");
  const L = letters(font, str, size, depth, { bevel, track }), mask = hotMask(str, hot);
  const group = new THREE.Group(), items = [];
  L.forEach((l, i) => {
    if (!l.geo) return;
    const m = new THREE.Mesh(l.geo, mask[i] ? orange : paper);
    m.position.x = l.x; group.add(m);
    items.push({ mesh: m, x: l.x, w: l.w, i, hot: mask[i], ch: l.ch });
  });
  return { group, items, width: advance(font, str, size, track) };
}

/** Damped spring 0 -> 1 with overshoot. */
export function spring(p, k = 7, z = 4.5) {
  if (p <= 0) return 0;
  return 1 - Math.exp(-z * p) * Math.cos(k * p);
}

export const CAP = 0.72, XH = 0.564;  // TBPTwelve cap height and small-cap height, in em
