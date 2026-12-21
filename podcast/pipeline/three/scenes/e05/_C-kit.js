// Family C (Ep 5): the timekeeper and the feed. Shared bench, lamp, materials and text helpers.
import { THREE, W, H, clamp, ease, rnd, makeStage } from "../stage.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export const BRASS = "#f2c84b", ORANGE = "#f7931a", PAPER = "#f5f3ee", INK = "#0f0f0f", MUTED = "#9b978d";

/** Night workbench under one work lamp. glow = where the lamp's haze sits on the backdrop (0..1 of the frame). */
export function bench({ fov = 35, bloom = [0.4, 0.5, 0.8], glow = [0.2, -0.05], lamp = [-5, 11, 7], aim = [0, 0, 0],
  floorY = 0, power = 1, env = 0.35, floor = true, shadow = 2048, spotAngle = 0.6, fog = [26, 78], rim: rimK = 1 } = {}) {
  const st = makeStage({ fov, shift: 0, bloom });
  const { renderer, scene } = st;
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d");
  g.fillStyle = "#0c0c0b"; g.fillRect(0, 0, W, H);
  let r = g.createRadialGradient(W * glow[0], H * glow[1], 0, W * glow[0], H * glow[1], 1250);
  r.addColorStop(0, "rgba(242,200,75,0.15)"); r.addColorStop(0.5, "rgba(242,200,75,0.04)"); r.addColorStop(1, "rgba(242,200,75,0)");
  g.fillStyle = r; g.fillRect(0, 0, W, H);
  r = g.createRadialGradient(W * (1 - glow[0]), H * 1.15, 0, W * (1 - glow[0]), H * 1.15, 800);
  r.addColorStop(0, "rgba(247,147,26,0.06)"); r.addColorStop(1, "rgba(247,147,26,0)");
  g.fillStyle = r; g.fillRect(0, 0, W, H);
  const bg = new THREE.CanvasTexture(c); bg.colorSpace = THREE.SRGBColorSpace;
  scene.background = bg; scene.fog = new THREE.Fog("#0d0c0a", fog[0], fog[1]);

  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = env;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  scene.add(new THREE.HemisphereLight("#77705f", "#0a0908", 0.4));
  const spot = new THREE.SpotLight("#ffdf9c", 520 * power, 80, spotAngle, 0.75, 1.5);
  spot.position.set(...lamp); spot.target.position.set(...aim);
  spot.castShadow = true; spot.shadow.mapSize.set(shadow, shadow); spot.shadow.bias = -0.0006; spot.shadow.radius = 4;
  scene.add(spot, spot.target);
  const rim = new THREE.PointLight(ORANGE, 60 * power * rimK, 40, 1.6); rim.position.set(-lamp[0] * 1.2, 3 + floorY, -6);
  scene.add(rim);

  let floorMesh = null;
  if (floor) {
    floorMesh = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), new THREE.MeshStandardMaterial({ map: grain(), color: "#3a352e", roughness: 0.82, metalness: 0.05 }));
    floorMesh.rotation.x = -Math.PI / 2; floorMesh.position.y = floorY; floorMesh.receiveShadow = true;
    scene.add(floorMesh);
  }
  // motes drifting in the lamp light
  const N = 260, pos = new Float32Array(N * 3), geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const motes = new THREE.Points(geo, new THREE.PointsMaterial({ color: BRASS, size: 0.05, transparent: true, opacity: 0.55, depthWrite: false }));
  scene.add(motes);
  const base = spot.intensity;
  function tick(t) {
    spot.intensity = base * (1 + 0.035 * Math.sin(t * 2.3) + 0.02 * Math.sin(t * 5.3 + 1));
    spot.target.position.x = aim[0] + 0.3 * Math.sin(t * 0.55);
    for (let i = 0; i < N; i++) {
      const sp = 0.12 + 0.25 * rnd(i, 4), hgt = 12;
      pos[i * 3] = aim[0] + (rnd(i, 1) - 0.5) * 26 + 0.5 * Math.sin(t * 0.4 + i);
      pos[i * 3 + 1] = floorY + ((rnd(i, 2) * hgt + t * sp) % hgt);
      pos[i * 3 + 2] = aim[2] + (rnd(i, 3) - 0.5) * 16 + 0.4 * Math.cos(t * 0.33 + i * 1.7);
    }
    geo.attributes.position.needsUpdate = true;
  }
  return { ...st, spot, rim, floorMesh, tick };
}

/** Dark scratched bench top. */
export function grain(rep = 14, tone = 1) {
  const c = document.createElement("canvas"); c.width = c.height = 512;
  const g = c.getContext("2d");
  g.fillStyle = "#8a8378"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 900; i++) {
    const y = rnd(i, 11) * 512, x = rnd(i, 12) * 512, l = 30 + rnd(i, 13) * 240, v = 90 + rnd(i, 14) * 90 * tone;
    g.strokeStyle = `rgba(${v},${v * 0.95},${v * 0.86},${0.10 + 0.25 * rnd(i, 15)})`; g.lineWidth = 0.6 + rnd(i, 16) * 1.6;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y + (rnd(i, 17) - 0.5) * 5); g.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); t.anisotropy = 8;
  return t;
}

export const brass = (o = {}) => new THREE.MeshStandardMaterial({ color: "#d9ac3c", metalness: 0.92, roughness: 0.3, ...o });
export const steel = (o = {}) => new THREE.MeshStandardMaterial({ color: "#8d8a84", metalness: 0.9, roughness: 0.38, ...o });
export const wood = (o = {}) => new THREE.MeshStandardMaterial({ color: "#2b211a", metalness: 0.05, roughness: 0.6, ...o });
export const paperMat = (o = {}) => new THREE.MeshStandardMaterial({ color: "#d8d2c4", metalness: 0, roughness: 0.9, side: THREE.DoubleSide, ...o });
export const glowMat = (color = ORANGE, k = 2.2) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), toneMapped: false });

export function mesh(geo, mat, x = 0, y = 0, z = 0, sh = true) {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = sh; m.receiveShadow = true; return m;
}

/** A canvas texture drawn by fn(g, w, h). */
export function tex(w, h, fn) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  fn(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

const _v = new THREE.Vector3(), _u = new THREE.Vector3();
/** Screen px of a world point. */
export function toScreen(camera, x, y, z) {
  _v.set(x, y, z).project(camera);
  return [(_v.x * 0.5 + 0.5) * W, (-_v.y * 0.5 + 0.5) * H];
}
/** Fix an element's centre to a world point and scale it so `px` design pixels span `world` units there. */
export function plate(el, camera, p, world, px, extra = "") {
  const a = toScreen(camera, p[0], p[1], p[2]);
  _u.set(1, 0, 0).applyQuaternion(camera.quaternion).multiplyScalar(world).add(_v.set(p[0], p[1], p[2])).project(camera);
  const bx = (_u.x * 0.5 + 0.5) * W, by = (-_u.y * 0.5 + 0.5) * H;
  const s = Math.hypot(bx - a[0], by - a[1]) / px;
  el.style.left = `${a[0]}px`; el.style.top = `${a[1]}px`;
  el.style.transform = `translate(-50%,-50%) scale(${s}) ${extra}`;
  return s;
}

export const $ = (id) => document.getElementById(id);
const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%+]+$/g, "");
/** Words as spans (class "hot" for the lit ones). */
export function words(el, text, hot = []) {
  const set = new Set(hot.map(norm));
  el.innerHTML = text.split(/\s+/).filter(Boolean).map((w) => `<span class="w${set.has(norm(w)) ? " hot" : ""}">${w}</span>`).join(" ");
  return [...el.querySelectorAll(".w")];
}
/** Characters as spans (spaces kept as text). */
export function chars(el, text, hot = []) {
  const set = new Set(hot.map(norm));
  el.innerHTML = text.split(/\s+/).filter(Boolean).map((w) =>
    `<span class="w${set.has(norm(w)) ? " hot" : ""}">${[...w].map((ch) => `<span class="c">${ch}</span>`).join("")}</span>`).join(" ");
  return [...el.querySelectorAll(".c")];
}
/** A decaying wobble after a hit at time 0: 1 at s=0, rings out. */
export const ring = (s, f = 9, d = 4) => (s < 0 ? 0 : Math.exp(-d * s) * Math.cos(f * s));
/** Overshooting settle 0 -> 1. */
export const snap = (p) => { p = clamp(p); return 1 - Math.exp(-6 * p) * Math.cos(9 * p) * (1 - p); };
export { THREE, W, H, clamp, ease, rnd };
