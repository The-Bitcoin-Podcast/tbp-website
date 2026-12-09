// Family D (locks, keys and time) kit for Ep 2: night-café backdrop, brass and steel, and the small props
// the nine scenes share parts of (padlock, key, rope, hourglass, coin). Everything is deterministic.
import { THREE, clamp, ease, rnd, W, H } from "../stage.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

export { RoundedBoxGeometry };
export const BLUE = new THREE.Color("#6fb7ff");
export const ORANGE = new THREE.Color("#f7931a");
export const PAPER = new THREE.Color("#f5f3ee");

/** Own backdrop: near-black with soft glows. glows = [[x, y, radius, "r,g,b", alpha], ...] in 0..1 screen units. */
export function backdrop(scene, glows, base = "#0b0c0f") {
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d");
  g.fillStyle = base; g.fillRect(0, 0, W, H);
  for (const [x, y, r, rgb, a] of glows) {
    const gr = g.createRadialGradient(x * W, y * H, 0, x * W, y * H, r * W);
    gr.addColorStop(0, `rgba(${rgb},${a})`); gr.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
  }
  // faint grain so flat areas are not banded
  for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(255,255,255,${0.004 + 0.007 * rnd(i, 7)})`; g.fillRect(rnd(i, 8) * W, rnd(i, 9) * H, 1.5, 1.5); }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  scene.background = tex;
}
export const WARM = "247,147,26", COOL = "111,183,255";

/** Reflections for metal, plus a warm key light and a blue rim. */
export function lightRig(renderer, scene, { env = 0.5, key = 2.2, rim = 1.6, amb = 0.35 } = {}) {
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = env;
  const k = new THREE.DirectionalLight("#ffd9a8", key); k.position.set(-4, 7, 9); scene.add(k);
  const r = new THREE.DirectionalLight("#6fb7ff", rim); r.position.set(7, 2, -6); scene.add(r);
  scene.add(new THREE.AmbientLight("#8a8f9c", amb));
  return { key: k, rim: r };
}
export const metal = (color, rough = 0.35, metalness = 0.9) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness });
export const matte = (color, rough = 0.85) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0 });
export const glow = (color, k = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), toneMapped: false });

/** Canvas texture drawn by `draw(g, w, h)`. Call after fonts are loaded. */
export function textTex(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d"); draw(g, w, h);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  return tex;
}

/** Padlock, origin at the body centre (body 2 x 1.7 x 0.7). userData.open(p): 0 shut .. 1 swung open. */
export function padlock({ body = "#b8873a", shackle = "#c9ccd1", hole = true } = {}) {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(new RoundedBoxGeometry(2, 1.7, 0.7, 4, 0.16), metal(body, 0.36)));
  const band = new THREE.Mesh(new RoundedBoxGeometry(2.04, 0.16, 0.74, 2, 0.05), metal("#7a5622", 0.5)); band.position.y = 0.52; g.add(band);
  if (hole) {
    const dark = new THREE.MeshBasicMaterial({ color: "#070707" });
    const c = new THREE.Mesh(new THREE.CircleGeometry(0.19, 24), dark); c.position.set(0, -0.05, 0.356);
    const s = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.46), dark); s.position.set(0, -0.3, 0.356);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.19, 0.27, 24), metal("#e8c98a", 0.25)); ring.position.set(0, -0.05, 0.355);
    g.add(ring, c, s);
  }
  const sh = new THREE.Group(); sh.position.set(0.6, 0.5, 0);
  const m = metal(shackle, 0.22);
  const arc = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.14, 12, 28, Math.PI), m); arc.position.set(-0.6, 0.75, 0);
  const l1 = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 1.3, 12), m); l1.position.set(0, 0.1, 0);
  const l2 = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.75, 12), m); l2.position.set(-1.2, 0.375, 0);
  sh.add(arc, l1, l2); g.add(sh);
  g.userData.shackle = sh;
  g.userData.open = (p) => { sh.position.y = 0.5 + 0.45 * ease(p / 0.45); sh.rotation.y = -1.15 * ease((p - 0.35) / 0.65); };
  return g;
}

/** Key lying along +x, origin where the bow meets the shaft; tip at x = len. Teeth point -y. */
export function key({ color = "#d2a548", len = 2.2, rough = 0.3 } = {}) {
  const g = new THREE.Group(), m = metal(color, rough);
  const bow = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.12, 10, 28), m); bow.position.x = -0.42; g.add(bow);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, len, 10), m); shaft.rotation.z = Math.PI / 2; shaft.position.x = len / 2; g.add(shaft);
  [[0.14, 0.4], [0.42, 0.26], [0.68, 0.34]].forEach(([dx, h]) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.2, h, 0.08), m); b.position.set(len - dx, -h / 2, 0); g.add(b);
  });
  return g;
}

/** A rope of n straight pieces; set(points) with n+1 Vector3s. */
export function rope(n, r, mat) {
  const group = new THREE.Group(), segs = [], up = new THREE.Vector3(0, 1, 0), d = new THREE.Vector3();
  const geo = new THREE.CylinderGeometry(r, r, 1, 6, 1, true);
  for (let i = 0; i < n; i++) { const m = new THREE.Mesh(geo, mat); group.add(m); segs.push(m); }
  const set = (pts) => {
    for (let i = 0; i < n; i++) {
      d.subVectors(pts[i + 1], pts[i]); const L = d.length() || 1e-4;
      segs[i].position.addVectors(pts[i], pts[i + 1]).multiplyScalar(0.5);
      segs[i].scale.set(1, L * 1.04, 1); segs[i].quaternion.setFromUnitVectors(up, d.divideScalar(L));
    }
  };
  return { group, set, n };
}
/** n+1 points from a to b with a sag (downward bow) and an optional sideways wobble. */
export function sagPts(a, b, n, sag = 0, wob = 0, ph = 0, out = []) {
  for (let i = 0; i <= n; i++) {
    const u = i / n, v = out[i] || (out[i] = new THREE.Vector3());
    v.lerpVectors(a, b, u); const k = 4 * u * (1 - u);
    v.y -= sag * k; v.x += wob * k * Math.sin(ph + u * 5); v.z += wob * k * Math.cos(ph * 0.8 + u * 4);
  }
  return out;
}

/** Hourglass about 3.1 tall, origin at the neck. userData.set(p, t): p = share of sand already fallen. */
export function hourglass({ frame = "#b8873a", sand = "#f7931a" } = {}) {
  const g = new THREE.Group(), fm = metal(frame, 0.35);
  [-1.5, 1.5].forEach((y) => { const d = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 0.16, 32), fm); d.position.y = y; g.add(d); });
  for (let i = 0; i < 3; i++) {
    const a = i * 2.094 + 0.5, p = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 3, 8), fm);
    p.position.set(0.88 * Math.cos(a), 0, 0.88 * Math.sin(a)); g.add(p);
  }
  const prof = [];
  for (let i = 0; i <= 28; i++) { const y = -1.42 + 2.84 * i / 28, s = Math.abs(y) / 1.42; prof.push(new THREE.Vector2(0.07 + 0.72 * Math.pow(Math.sin(Math.PI * Math.min(s, 1) * 0.62), 0.8), y)); }
  const glass = new THREE.Mesh(new THREE.LatheGeometry(prof, 32), new THREE.MeshStandardMaterial({
    color: "#9fcfff", transparent: true, opacity: 0.2, roughness: 0.05, metalness: 0.6, side: THREE.DoubleSide, depthWrite: false }));
  glass.renderOrder = 3; g.add(glass);
  const sm = new THREE.MeshStandardMaterial({ color: sand, emissive: sand, emissiveIntensity: 0.55, roughness: 0.9 });
  const top = new THREE.Mesh(new THREE.ConeGeometry(0.62, 1.0, 24), sm); top.rotation.x = Math.PI; g.add(top);   // apex down at the neck
  const pile = new THREE.Mesh(new THREE.ConeGeometry(0.66, 1.0, 24), sm); g.add(pile);
  const stream = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1, 6), glow(sand, 1.3)); g.add(stream);
  g.userData.set = (p, t = 0) => {
    const a = Math.cbrt(1 - clamp(p)), b = Math.cbrt(clamp(p, 0.001, 1));
    top.scale.set(a, a, a); top.position.y = 0.06 + 0.5 * a;
    pile.scale.set(b, 0.8 * b, b); pile.position.y = -1.42 + 0.4 * b;
    const yb = -1.42 + 0.8 * b; stream.visible = p < 0.995;
    stream.scale.set(1 + 0.3 * Math.sin(t * 31), 0.06 - yb, 1); stream.position.y = (0.06 + yb) / 2;
  };
  g.userData.set(0);
  return g;
}

/** A coin (disc on its edge facing +z). */
export function coin(r = 0.5, color = "#f7931a") {
  const g = new THREE.Group();
  const cm = metal(color, 0.3); cm.emissive = new THREE.Color(color); cm.emissiveIntensity = 0.3;
  const d = new THREE.Mesh(new THREE.CylinderGeometry(r, r, r * 0.16, 36), cm); d.rotation.x = Math.PI / 2; g.add(d);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(r * 0.93, r * 0.07, 8, 36), metal("#ffc46b", 0.25)); g.add(rim);
  return g;
}

/** Slow, soft motes of warm/blue light (out-of-focus dust in the counter light); returns update(t). */
export function motes(scene, n = 220, box = [22, 12, 10], seed = 1, size = 0.3) {
  n = Math.round(n * 0.45);
  const c = document.createElement("canvas"); c.width = c.height = 64; const g = c.getContext("2d");
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, "rgba(255,255,255,.9)"); gr.addColorStop(0.5, "rgba(255,255,255,.35)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  const pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const cc = rnd(i, seed + 5) < 0.3 ? BLUE : ORANGE, k = 0.08 + 0.2 * rnd(i, seed + 6); col.set([cc.r * k, cc.g * k, cc.b * k], i * 3); }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size, map: new THREE.CanvasTexture(c), vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  pts.frustumCulled = false; scene.add(pts);
  return (t) => {
    for (let i = 0; i < n; i++) {
      const x = (rnd(i, seed) - 0.5) * box[0] + 0.5 * Math.sin(t * 0.3 + i);
      const y = ((rnd(i, seed + 1) + t * (0.012 + 0.02 * rnd(i, seed + 3))) % 1 - 0.5) * box[1];
      const z = (rnd(i, seed + 2) - 0.5) * box[2] + 0.4 * Math.cos(t * 0.25 + i * 1.7);
      pos.set([x, y, z], i * 3);
    }
    geo.attributes.position.needsUpdate = true;
  };
}

/** Split text into word spans; words in `hot` get class "hot". Returns the spans. */
export function wordSpans(el, text, hot = []) {
  const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%]+$/g, "");
  const set = new Set(hot.map(norm));
  el.innerHTML = text.split(/\s+/).filter(Boolean).map((w) => `<span class="${set.has(norm(w)) ? "hot" : ""}">${w}</span>`).join(" ");
  return [...el.children];
}

/** Soft additive glow sprite. */
let _haloTex = null;
export function halo(color = "#6fb7ff", size = 2, k = 1) {
  if (!_haloTex) {
    const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d");
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.25, "rgba(255,255,255,.45)"); gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128); _haloTex = new THREE.CanvasTexture(c);
  }
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: _haloTex, color: new THREE.Color(color).multiplyScalar(k), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  s.scale.setScalar(size); return s;
}
/** A straight strut between two points. */
export function strut(a, b, r, mat) {
  const d = new THREE.Vector3().subVectors(b, a), L = d.length();
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 8), mat);
  m.position.addVectors(a, b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.divideScalar(L));
  return m;
}
export const HEAD = `<script type="importmap">{ "imports": { "three": "/podcast/pipeline/three/node_modules/three/build/three.module.js", "three/addons/": "/podcast/pipeline/three/node_modules/three/examples/jsm/" } }<\/script>`;
