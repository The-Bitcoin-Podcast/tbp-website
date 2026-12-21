// Designer A's kit (physical objects & architecture): lit-geometry helpers shared by the u/ scenes
// no-board, code-is-law, found-hole, refund-rate, flat-refund, securities, breaker, hatches, brake, in-law.
import { THREE, C, rnd, clamp } from "../stage.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

/** Soft studio reflections so metals read without an HDR. */
export function env(renderer, scene, k = 0.3) {
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = k;
}

export const $ = (id) => document.getElementById(id);
export const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%]+$/g, "");

/** Split text into word spans; words in `hot` get class "hot". */
export function spans(el, text, hot = [], cls = "w") {
  const h = new Set((hot || []).map(norm));
  el.innerHTML = text.split(/\s+/).filter(Boolean)
    .map((w) => `<span class="${cls}${h.has(norm(w)) ? " hot" : ""}">${w}</span>`).join(" ");
  return [...el.querySelectorAll("span")];
}

export function shadows(renderer, soft = true) {
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = soft ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
}

export const std = (color, rough = 0.6, metal = 0.2, extra = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra });

/** Deterministic grain texture (stone, steel, paper). */
export function grain(seed, { size = 256, base = [60, 58, 54], amp = 26, blot = 40, rep = 1 } = {}) {
  const c = document.createElement("canvas"); c.width = c.height = size;
  const g = c.getContext("2d");
  const im = g.createImageData(size, size);
  for (let i = 0; i < size * size; i++) {
    const n = (rnd(i + seed * 7.3, 1) - 0.5) * amp;
    im.data[i * 4] = base[0] + n; im.data[i * 4 + 1] = base[1] + n; im.data[i * 4 + 2] = base[2] + n; im.data[i * 4 + 3] = 255;
  }
  g.putImageData(im, 0, 0);
  for (let i = 0; i < blot; i++) {
    const x = rnd(seed, i * 3) * size, y = rnd(seed, i * 3 + 1) * size, r = 6 + rnd(seed, i * 3 + 2) * size * 0.18;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    const d = rnd(seed, i + 99) < 0.5 ? "0,0,0" : "255,255,255";
    gr.addColorStop(0, `rgba(${d},0.07)`); gr.addColorStop(1, `rgba(${d},0)`);
    g.fillStyle = gr; g.fillRect(0, 0, size, size);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep);
  return t;
}

/** A large shadow-catching floor that fades into the backdrop via fog. */
export function floor(scene, { y = 0, size = 120, color = "#1a1917", rough = 0.92, map = null } = {}) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), std(color, rough, 0.05, map ? { map } : {}));
  m.rotation.x = -Math.PI / 2; m.position.y = y; m.receiveShadow = true;
  scene.add(m); return m;
}

export function fog(scene, near, far) { scene.fog = new THREE.Fog(0x0f0f0f, near, far); }

/** Smooth pseudo-noise in [-1,1] for handheld drift. */
export const wob = (t, k = 0) => (Math.sin(t * 1.13 + k * 1.7) * 0.5 + Math.sin(t * 0.71 + k * 3.1) * 0.35 + Math.sin(t * 2.07 + k * 0.4) * 0.15);

/** Damped oscillation after time t0. */
export const ring = (t, t0, f = 3, d = 3) => (t < t0 ? 0 : Math.exp(-(t - t0) * d) * Math.sin((t - t0) * f * Math.PI * 2));

/** Bounce-out easing (for things that land). */
export function bounce(p) {
  p = clamp(p);
  const n = 7.5625, d = 2.75;
  if (p < 1 / d) return n * p * p;
  if (p < 2 / d) return n * (p -= 1.5 / d) * p + 0.75;
  if (p < 2.5 / d) return n * (p -= 2.25 / d) * p + 0.9375;
  return n * (p -= 2.625 / d) * p + 0.984375;
}

export { C };
