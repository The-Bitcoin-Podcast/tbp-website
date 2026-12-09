// Ep 8, family D "the cage and the split": the cashier's window, its brass grille, chips, racks and trays.
// Shared building blocks only; every scene composes and moves them its own way.
import { THREE, makeStage, rnd } from "../stage.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export const HEX = { ink: "#0f0f0f", paper: "#f5f3ee", orange: "#f7931a", lime: "#c6f432", muted: "#9b978d",
  line: "#2a2a28", red: "#ff5a4a", bone: "#e9e2d2", grey: "#7d7a72", dark: "#2b2925", brass: "#b98a34" };

function canvas(w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")]; }
function tex(c, repeat) {
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat); }
  return t;
}

/** The room after midnight: near-black, one warm haze where the lamp hangs. */
export function bgTex(gx = 0.5, gy = 0.0, a = 0.2) {
  const [c, g] = canvas(960, 540);
  g.fillStyle = "#0b0c0b"; g.fillRect(0, 0, 960, 540);
  const r = g.createRadialGradient(960 * gx, 540 * gy, 0, 960 * gx, 540 * gy, 620);
  r.addColorStop(0, `rgba(247,170,80,${a})`); r.addColorStop(0.5, `rgba(120,90,40,${a * 0.25})`); r.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = r; g.fillRect(0, 0, 960, 540);
  return tex(c);
}

function napTex() {
  const [c, g] = canvas(256, 256);
  const d = g.createImageData(256, 256);
  for (let i = 0; i < 256 * 256; i++) { const v = 205 + Math.floor(rnd(i, 7) * 50); d.data.set([v, v, v, 255], i * 4); }
  g.putImageData(d, 0, 0);
  return tex(c, 60);
}

/** Stage + lamp + felt. Returns the stage plus { spot, table, env, brass(), lacquer() }. */
export function setup({ fov = 34, shift = 0, bloom = [0.3, 0.5, 0.85], lamp = [0, 10, 2], aim = [0, 0, 0], power = 420,
  cone = 0.62, env = 0.22, felt = "#17291f", glow = [0.5, 0, 0.2], shadow = true, fill = 0.22, fog = [16, 46] } = {}) {
  const stage = makeStage({ fov, shift, bloom });
  const { renderer, scene } = stage;
  scene.background = bgTex(...glow);
  if (fog) scene.fog = new THREE.Fog("#0b0c0b", fog[0], fog[1]);
  const envTex = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex; scene.environmentIntensity = env;
  // ready()'s own renderAt(0) draws nothing; the renderer asks for frame 0 again and that call draws it
  let calls = 0;
  const draw = stage.composer.render.bind(stage.composer);
  stage.composer.render = (...a) => (calls++ === 0 && !window.ready ? undefined : draw(...a));
  const useEnv = (m) => { m.envMap = envTex; return m; };
  renderer.shadowMap.enabled = shadow; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const spot = new THREE.SpotLight("#ffdcae", power, 0, cone, 0.8, 2);
  spot.position.set(...lamp); spot.target.position.set(...aim); scene.add(spot, spot.target);
  spot.castShadow = shadow; spot.shadow.mapSize.set(2048, 2048); spot.shadow.bias = -0.0005; spot.shadow.radius = 5;
  spot.shadow.camera.near = 1; spot.shadow.camera.far = 60;
  scene.add(new THREE.HemisphereLight("#9aa59a", "#060606", fill));
  let table = null;
  if (felt) {
    table = new THREE.Mesh(new THREE.PlaneGeometry(90, 90),
      new THREE.MeshStandardMaterial({ color: felt, roughness: 1, metalness: 0, map: napTex() }));
    table.rotation.x = -Math.PI / 2; table.receiveShadow = true; scene.add(table);
  }
  const brass = (rough = 0.3, color = HEX.brass) => useEnv(new THREE.MeshStandardMaterial({ color, metalness: 0.72, roughness: rough, envMapIntensity: 0.9 }));
  const lacquer = (color = "#17130f", rough = 0.38) => useEnv(new THREE.MeshStandardMaterial({ color, metalness: 0.15, roughness: rough, envMapIntensity: 0.5 }));
  return { ...stage, spot, table, useEnv, brass, lacquer };
}

function chipSideTex() {
  const [c, g] = canvas(512, 16);
  g.fillStyle = "#a8a8a8"; g.fillRect(0, 0, 512, 16);
  g.fillStyle = "#ffffff"; for (let i = 0; i < 8; i++) g.fillRect(i * 64 + 6, 0, 22, 16);
  g.fillStyle = "rgba(0,0,0,.28)"; g.fillRect(0, 0, 512, 2); g.fillRect(0, 14, 512, 2);
  return tex(c);
}
function chipFaceTex() {
  const [c, g] = canvas(256, 256);
  g.fillStyle = "#a8a8a8"; g.fillRect(0, 0, 256, 256);
  g.translate(128, 128);
  g.fillStyle = "#ffffff";
  for (let i = 0; i < 8; i++) { g.save(); g.rotate((i / 8) * Math.PI * 2 + 0.2); g.fillRect(-13, -128, 26, 30); g.restore(); }
  g.strokeStyle = "rgba(0,0,0,.35)"; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 96, 0, 7); g.stroke();
  g.fillStyle = "#cfcfcf"; g.beginPath(); g.arc(0, 0, 66, 0, 7); g.fill();
  g.strokeStyle = "rgba(0,0,0,.3)"; g.lineWidth = 2; g.beginPath(); g.arc(0, 0, 66, 0, 7); g.stroke();
  g.setLineDash([5, 7]); g.beginPath(); g.arc(0, 0, 54, 0, 7); g.stroke();
  return tex(c);
}

/** n instanced chips. put(i, x, y, z, ry, colour, rx, rz, scale); y is the chip's centre. Call flush() after. */
export function chips(n, { r = 0.5, h = 0.11, seg = 36, rough = 0.5 } = {}) {
  const geo = new THREE.CylinderGeometry(r, r, h, seg, 1);
  const side = new THREE.MeshStandardMaterial({ map: chipSideTex(), roughness: rough });
  const face = new THREE.MeshStandardMaterial({ map: chipFaceTex(), roughness: rough + 0.08 });
  const mesh = new THREE.InstancedMesh(geo, [side, face, face], n);
  mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false;
  const d = new THREE.Object3D(), col = new THREE.Color();
  const put = (i, x, y, z, ry = 0, c = HEX.bone, rx = 0, rz = 0, s = 1) => {
    d.position.set(x, y, z); d.rotation.set(rx, ry, rz); d.scale.setScalar(Math.max(s, 1e-4)); d.updateMatrix();
    mesh.setMatrixAt(i, d.matrix); mesh.setColorAt(i, col.set(c));
  };
  const flush = () => { mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true; };
  for (let i = 0; i < n; i++) put(i, 0, -50, 0);
  return { mesh, put, flush, r, h };
}

/** The cashier's brass grille: upright bars between rails, standing on the x axis, facing +z. */
export function grille(mat, { w = 8, h = 5, n = 17, r = 0.06, y0 = 0.6, mid = [0.62], rail = 0.1 } = {}) {
  const g = new THREE.Group(); g.bars = [];
  const bg = new THREE.CylinderGeometry(r, r, h - y0, 14, 1);
  for (let i = 0; i < n; i++) {
    const b = new THREE.Mesh(bg, mat); b.position.set((i / (n - 1) - 0.5) * (w - 0.3), (h + y0) / 2, 0);
    b.castShadow = true; g.add(b); g.bars.push(b);
  }
  const rg = new THREE.BoxGeometry(w, rail, rail * 1.3);
  for (const f of [0, ...mid, 1]) { const m = new THREE.Mesh(rg, mat); m.position.y = y0 + (h - y0) * f; m.castShadow = true; g.add(m); }
  return g;
}

/** The dark surround of the window: two posts and a header. */
export function surround(mat, { w = 8, h = 5, t = 0.7, d = 0.7 } = {}) {
  const g = new THREE.Group();
  for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(t, h + t, d), mat); p.position.set(s * (w / 2 + t / 2), (h + t) / 2, 0); p.castShadow = p.receiveShadow = true; g.add(p); }
  const hd = new THREE.Mesh(new THREE.BoxGeometry(w + 2 * t, t, d), mat); hd.position.y = h + t / 2; hd.castShadow = true; g.add(hd);
  return g;
}

/** A shallow tray with a rim, origin at the centre of its floor. */
export function tray(mat, w = 3, d = 2, { rim = 0.1, hh = 0.16, inner = null } = {}) {
  const g = new THREE.Group();
  const add = (bw, bh, bd, x, y, z, m = mat) => { const b = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; g.add(b); return b; };
  add(w, 0.05, d, 0, 0.025, 0, inner || mat);
  add(w + rim * 2, hh, rim, 0, hh / 2, d / 2 + rim / 2); add(w + rim * 2, hh, rim, 0, hh / 2, -d / 2 - rim / 2);
  add(rim, hh, d, w / 2 + rim / 2, hh / 2, 0); add(rim, hh, d, -w / 2 - rim / 2, hh / 2, 0);
  return g;
}

export function box(mat, w, h, d, x = 0, y = 0, z = 0) {
  const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; return b;
}
export const glowMat = (c = HEX.lime, o = 1) => new THREE.MeshBasicMaterial({ color: c, transparent: o < 1, opacity: o, toneMapped: false });

/** Split text into word spans; words in `hot` get class "hot". */
const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$~]+|[^a-z0-9%]+$/g, "");
export function words(el, text, hot = []) {
  const set = new Set(hot.map(norm));
  el.innerHTML = text.split(/\s+/).filter(Boolean).map((w) => `<span class="w${set.has(norm(w)) ? " hot" : ""}">${w}</span>`).join(" ");
  return [...el.children];
}
/** Shrink an element's font size until it is no wider than maxW px (call after fonts have loaded). */
export function fit(el, maxW) {
  let s = parseFloat(getComputedStyle(el).fontSize);
  while (el.scrollWidth > maxW && s > 20) { s -= 1; el.style.fontSize = s + "px"; }
  return s;
}
/** A canvas texture you draw text into (fonts must be loaded): draw(g, w, h). */
export function drawTex(w, h, draw) { const [c, g] = canvas(w, h); draw(g, w, h); return tex(c); }
