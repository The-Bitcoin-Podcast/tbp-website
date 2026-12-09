// Family B (crates, bricks and building) helpers for Ep 3: a dark loading yard, wood / brick / steel
// materials made from canvas textures, crates, a bike shed, printed text planes and pinned overlay text.
import { THREE, clamp, rnd, makeStage, W, H } from "../stage.js";

export const P = { ink: "#0f0f0f", paper: "#f5f3ee", orange: "#f7931a", green: "#7fe3a0", muted: "#9b978d", line: "#2a2a28", red: "#ff5a4a" };

export async function fonts() {
  await Promise.all(["64px TBPTwelve", "64px TBPTwelveCut", "800 64px InterTight", "500 26px JetBrainsMono"].map((f) => document.fonts.load(f)));
}

const css = document.createElement("style");
css.textContent = `
  .b { position: absolute; white-space: nowrap; color: #f5f3ee; opacity: 0; text-shadow: 0 2px 16px rgba(0,0,0,.85), 0 0 3px rgba(0,0,0,.6); }
  .b.c { transform: translate(-50%, -50%); }
  .b.r { transform: translate(-100%, -50%); }
  .b.l { transform: translate(0, -50%); }
  .kick { font: 500 26px JetBrainsMono; letter-spacing: .08em; text-transform: uppercase; color: #7fe3a0; }
  .small { font: 500 26px JetBrainsMono; letter-spacing: .05em; text-transform: uppercase; color: #9b978d; }
  .t12 { font-family: TBPTwelve; font-weight: 400; line-height: 1.05; }
  .hot { color: #f7931a; }`;
document.head.prepend(css);

export function el(html, cls = "", style = "") {
  const d = document.createElement("div");
  d.className = "b " + cls; d.style.cssText = style; d.innerHTML = html;
  document.body.appendChild(d);
  return d;
}
const _v = new THREE.Vector3();
/** Pin an overlay element to a world point (call after rendering the frame). Returns screen [x, y]. */
export function at(elm, camera, x, y, z, dx = 0, dy = 0) {
  _v.set(x, y, z).project(camera);
  const sx = (_v.x * 0.5 + 0.5) * W + dx, sy = (-_v.y * 0.5 + 0.5) * H + dy;
  if (elm) { elm.style.left = sx + "px"; elm.style.top = sy + "px"; }
  return [sx, sy];
}
export const mix = (a, b, p) => a + (b - a) * p;

export function tex(w, h, draw, repeat) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
  return t;
}
export function speckle(g, w, h, n, seed, a = 0.08) {
  for (let i = 0; i < n; i++) {
    g.fillStyle = rnd(i, seed) > 0.5 ? `rgba(255,255,255,${a * rnd(i, seed + 1)})` : `rgba(0,0,0,${a * 2.2 * rnd(i, seed + 2)})`;
    g.fillRect(rnd(i, seed + 3) * w, rnd(i, seed + 4) * h, 1 + rnd(i, seed + 5) * 3, 1 + rnd(i, seed + 6) * 3);
  }
}
export function concreteTex(seed = 3, repeat = [40, 40], base = "#55534e") {
  return tex(512, 512, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    speckle(g, w, h, 7000, seed, 0.09);
    for (let i = 0; i < 14; i++) {
      g.fillStyle = `rgba(0,0,0,${0.05 + 0.08 * rnd(i, seed + 20)})`;
      g.beginPath(); g.ellipse(rnd(i, seed + 21) * w, rnd(i, seed + 22) * h, 30 + 80 * rnd(i, seed + 23), 20 + 50 * rnd(i, seed + 24), rnd(i, seed + 25) * 3, 0, 7); g.fill();
    }
    g.fillStyle = "rgba(0,0,0,.55)"; g.fillRect(0, 0, w, 3); g.fillRect(0, 0, 3, h);
  }, repeat);
}
const _wood = new Map();
export function woodTex(seed = 1, base = [150, 110, 68], planks = 6) {
  const key = seed + "|" + base.join() + "|" + planks;
  if (_wood.has(key)) return _wood.get(key);
  const t = tex(512, 512, (g, w, h) => {
    const ph = h / planks;
    for (let p = 0; p < planks; p++) {
      const k = 0.78 + 0.34 * rnd(p, seed);
      g.fillStyle = `rgb(${base.map((v) => Math.round(v * k)).join(",")})`;
      g.fillRect(0, p * ph, w, ph);
      for (let i = 0; i < 46; i++) {
        const y = p * ph + rnd(i, seed + p * 7) * ph;
        g.strokeStyle = `rgba(40,22,8,${0.05 + 0.16 * rnd(i, seed + p * 13)})`;
        g.lineWidth = 0.6 + 1.6 * rnd(i, seed + p * 3);
        g.beginPath(); g.moveTo(0, y);
        g.bezierCurveTo(w * 0.3, y + (rnd(i, p + 1) - 0.5) * 9, w * 0.7, y + (rnd(i, p + 2) - 0.5) * 9, w, y + (rnd(i, p + 3) - 0.5) * 5);
        g.stroke();
      }
      if (planks > 1) {
        g.fillStyle = "rgba(12,7,3,.85)"; g.fillRect(0, p * ph, w, 4);
        g.fillStyle = "rgba(20,14,10,.8)";
        for (const x of [24, w - 24]) { g.beginPath(); g.arc(x, p * ph + ph / 2, 4, 0, 7); g.fill(); }
      }
    }
  });
  _wood.set(key, t);
  return t;
}
export function corrTex(color = [47, 63, 58], ribs = 24, seed = 5) {
  return tex(1024, 256, (g, w, h) => {
    for (let x = 0; x < w; x++) {
      const k = 0.62 + 0.38 * Math.pow(0.5 + 0.5 * Math.sin((x / w) * ribs * Math.PI * 2), 0.7);
      g.fillStyle = `rgb(${color.map((v) => Math.round(v * k)).join(",")})`; g.fillRect(x, 0, 1, h);
    }
    speckle(g, w, h, 2500, seed, 0.07);
    for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(70,40,20,${0.1 * rnd(i, seed + 40)})`; g.fillRect(rnd(i, seed + 41) * w, 0, 3 + 8 * rnd(i, seed + 42), h * rnd(i, seed + 43)); }
  });
}
export const steel = (color = 0x3a3f3d, rough = 0.5) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0.7 });

/** A dark loading yard: stage, own backdrop, fog, concrete floor, one warm key spot with shadows. */
export function yard({ fov = 34, bloom = [0.22, 0.45, 0.82], lift = 0, shiftX = 0, floor = true, fog = [35, 110], glow = "127,227,160", glowAt = [0.5, 0.0], glowA = 0.07, hemi = 1.3, key = 9 } = {}) {
  const st = makeStage({ fov, shift: 0, bloom });
  const { scene, camera, renderer } = st;
  camera.far = 700; camera.setViewOffset(W, H, shiftX, lift, W, H); camera.updateProjectionMatrix();
  scene.background = tex(W, H, (g) => {
    g.fillStyle = "#0d0d0c"; g.fillRect(0, 0, W, H);
    const r = g.createRadialGradient(W * glowAt[0], H * glowAt[1], 0, W * glowAt[0], H * glowAt[1], 1200);
    r.addColorStop(0, `rgba(${glow},${glowA})`); r.addColorStop(1, `rgba(${glow},0)`);
    g.fillStyle = r; g.fillRect(0, 0, W, H);
  });
  scene.fog = new THREE.Fog(0x0d0d0c, fog[0], fog[1]);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const hemiL = new THREE.HemisphereLight(0xa39d90, 0x0b0b0a, hemi); scene.add(hemiL);
  const spot = new THREE.SpotLight(0xffdfb0, key, 0, 0.62, 0.75, 0);
  spot.position.set(4, 18, 11); spot.castShadow = true; spot.shadow.mapSize.set(2048, 2048);
  spot.shadow.bias = -0.0005; spot.shadow.camera.near = 2; spot.shadow.camera.far = 90;
  scene.add(spot, spot.target);
  let ground = null;
  if (floor) {
    ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ map: concreteTex(), roughness: 0.96 }));
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  }
  return { ...st, spot, hemi: hemiL, ground };
}
export function look(camera, px, py, pz, lx, ly, lz) { camera.position.set(px, py, pz); camera.lookAt(lx, ly, lz); }

/** Slow dust motes in the lamp light; returns update(t). */
export function motes(scene, n = 400, box = [30, 12, 16], center = [0, 6, 2], color = 0x9b978d, size = 0.06) {
  const pos = new Float32Array(n * 3);
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color, size, transparent: true, opacity: 0.7, depthWrite: false }));
  scene.add(pts);
  return (t) => {
    for (let i = 0; i < n; i++) {
      const y = (rnd(i, 2) * box[1] + t * (0.05 + 0.12 * rnd(i, 5))) % box[1];
      pos[i * 3] = center[0] + (rnd(i, 1) - 0.5) * box[0] + 0.5 * Math.sin(t * 0.3 + i);
      pos[i * 3 + 1] = center[1] - box[1] / 2 + y;
      pos[i * 3 + 2] = center[2] + (rnd(i, 3) - 0.5) * box[2] + 0.4 * Math.cos(t * 0.23 + i * 1.7);
    }
    geo.attributes.position.needsUpdate = true;
  };
}

export function box(parent, mat, sx, sy, sz, x = 0, y = 0, z = 0, shadow = true) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), mat);
  m.position.set(x, y, z); m.castShadow = m.receiveShadow = shadow; parent.add(m);
  return m;
}
const UP = new THREE.Vector3(0, 1, 0);
export function tube(parent, mat, a, b, r = 0.02, seg = 8) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = new THREE.Vector3().subVectors(B, A);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), seg), mat);
  m.position.copy(A).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(UP, d.clone().normalize());
  m.castShadow = true; parent.add(m);
  return m;
}

/** A wooden shipping crate, origin at the centre of its base. */
export function crate(w, h, d, { seed = 1, base = [150, 110, 68], frame = true, planks = 6 } = {}) {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ map: woodTex(seed, base, planks), roughness: 0.86 });
  const body = box(g, mat, w, h, d, 0, h / 2, 0);
  if (frame) {
    const b = Math.min(w, h, d) * 0.085, e = b * 0.3;
    const fm = new THREE.MeshStandardMaterial({ map: woodTex(seed + 5, base.map((v) => v * 0.7), 1), roughness: 0.9 });
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(g, fm, b, h + e, b, sx * (w / 2 - b / 2 + e), (h + e) / 2, sz * (d / 2 - b / 2 + e));
    for (const y of [b / 2, h - b / 2 + e]) {
      for (const sz of [-1, 1]) box(g, fm, w - 2 * b + 2 * e, b, b, 0, y, sz * (d / 2 - b / 2 + e));
      for (const sx of [-1, 1]) box(g, fm, b, b, d - 2 * b + 2 * e, sx * (w / 2 - b / 2 + e), y, 0);
    }
  }
  g.userData = { w, h, d, body, mat };
  return g;
}

/** Text printed on a transparent plane (unlit). `height` is the plane's height in world units. */
export function textPlane(text, { font = "TBPTwelve", px = 200, color = "#f5f3ee", height = 1, weight = "", opacity = 1, worn = 0, seed = 1 } = {}) {
  const c = document.createElement("canvas"); let g = c.getContext("2d");
  const f = `${weight} ${px}px ${font}`.trim();
  g.font = f; const pad = px * 0.18;
  c.width = Math.ceil(g.measureText(text).width + pad * 2); c.height = Math.ceil(px * 1.3);
  g = c.getContext("2d"); g.font = f; g.fillStyle = color; g.textBaseline = "middle"; g.fillText(text, pad, c.height * 0.52);
  if (worn) {
    g.globalCompositeOperation = "destination-out";
    for (let i = 0; i < worn; i++) { g.fillStyle = `rgba(0,0,0,${0.5 * rnd(i, seed)})`; g.fillRect(rnd(i, seed + 1) * c.width, rnd(i, seed + 2) * c.height, 2 + 14 * rnd(i, seed + 3), 1 + 3 * rnd(i, seed + 4)); }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const aspect = c.width / c.height;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(height * aspect, height), new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity, depthWrite: false }));
  m.userData.w = height * aspect;
  return m;
}

/** Instanced bricks with fired-clay tones. */
export function brickTone(i, col, k = 1) { const a = rnd(i, 9); return col.setRGB((0.36 + 0.2 * a) * k, (0.16 + 0.08 * rnd(i, 4)) * k, (0.1 + 0.05 * rnd(i, 5)) * k); }
export function bricks(n, size = [0.6, 0.2, 0.3], k = 1) {
  const m = new THREE.InstancedMesh(new THREE.BoxGeometry(size[0] * 0.965, size[1] * 0.9, size[2] * 0.965), new THREE.MeshStandardMaterial({ roughness: 0.93 }), n);
  m.castShadow = m.receiveShadow = true;
  const col = new THREE.Color();
  for (let i = 0; i < n; i++) m.setColorAt(i, brickTone(i, col, k));
  m.instanceColor.needsUpdate = true;
  return m;
}

/** A bicycle seen side-on (in the XY plane), wheels on the ground at y = 0. */
export function bike(color = 0x9b978d) {
  const g = new THREE.Group();
  const fr = new THREE.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0.6 });
  const ty = new THREE.MeshStandardMaterial({ color: 0x1c1c1b, roughness: 0.9 });
  const wheels = [];
  for (const x of [-0.52, 0.52]) {
    const wg = new THREE.Group(); wg.position.set(x, 0.34, 0);
    const tyre = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.03, 8, 28), ty); tyre.castShadow = true; wg.add(tyre);
    for (let s = 0; s < 6; s++) { const a = (s / 6) * Math.PI; tube(wg, fr, [Math.cos(a) * 0.3, Math.sin(a) * 0.3, 0], [-Math.cos(a) * 0.3, -Math.sin(a) * 0.3, 0], 0.006, 4); }
    g.add(wg); wheels.push(wg);
  }
  const R = [-0.52, 0.34, 0], B = [-0.08, 0.3, 0], S = [-0.2, 0.86, 0], Hd = [0.36, 0.86, 0], F = [0.52, 0.34, 0];
  for (const [a, b] of [[R, B], [B, S], [S, Hd], [B, Hd], [R, S], [Hd, F]]) tube(g, fr, a, b, 0.022);
  tube(g, fr, S, [-0.23, 1.0, 0], 0.018); box(g, ty, 0.26, 0.05, 0.12, -0.24, 1.02, 0);
  tube(g, fr, Hd, [0.33, 1.04, 0], 0.018); tube(g, ty, [0.33, 1.04, -0.24], [0.33, 1.04, 0.24], 0.02);
  g.userData.wheels = wheels;
  return g;
}

/** A small timber bike shed with a corrugated mono-pitch roof and bikes parked side-on. Origin: centre of its floor. */
export function shed({ w = 6, d = 2.2, hf = 2.5, hb = 2.0, nb = 3 } = {}) {
  const g = new THREE.Group();
  const wood = new THREE.MeshStandardMaterial({ map: woodTex(11, [128, 94, 60], 1), roughness: 0.9 });
  for (const sx of [-1, 0, 1]) { box(g, wood, 0.14, hf, 0.14, sx * (w / 2 - 0.07), hf / 2, d / 2 - 0.07); box(g, wood, 0.14, hb, 0.14, sx * (w / 2 - 0.07), hb / 2, -d / 2 + 0.07); }
  const n = Math.round(w / 0.3);
  for (let i = 0; i < n; i++) box(g, wood, 0.24, hb - 0.2, 0.04, -w / 2 + (i + 0.5) * (w / n), (hb - 0.2) / 2 + 0.1, -d / 2 + 0.02);
  for (const sx of [-1, 1]) for (let j = 0; j < 6; j++) box(g, wood, 0.04, hb - 0.3, 0.22, sx * (w / 2 - 0.02), (hb - 0.3) / 2 + 0.1, -d / 2 + 0.3 + j * ((d - 0.5) / 5));
  box(g, wood, w, 0.12, 0.1, 0, hf - 0.06, d / 2 - 0.05);
  const run = Math.hypot(d + 0.8, hf - hb);
  const rg = new THREE.PlaneGeometry(w + 0.7, run, 90, 1); rg.rotateX(-Math.PI / 2);
  const p = rg.attributes.position;
  for (let i = 0; i < p.count; i++) p.setY(i, 0.035 * Math.sin(p.getX(i) * 26));
  rg.computeVertexNormals();
  const roof = new THREE.Mesh(rg, new THREE.MeshStandardMaterial({ color: 0x5d6b63, roughness: 0.5, metalness: 0.55, side: THREE.DoubleSide }));
  roof.position.set(0, (hf + hb) / 2 + 0.12, 0); roof.rotation.x = -Math.atan2(hf - hb, d + 0.8);
  roof.castShadow = roof.receiveShadow = true; g.add(roof);
  box(g, steel(0x2c2f2e), w - 0.6, 0.05, 0.05, 0, 0.72, -0.25);
  const bikesList = [];
  for (let b = 0; b < nb; b++) {
    const k = bike([0x9b978d, 0x7fe3a0, 0xb8b3a8, 0x6f6b63][b % 4]);
    k.position.set(-w / 2 + (b + 0.5) * (w / nb), 0, -0.15 + (b % 2) * 0.4); k.rotation.x = -0.1;
    g.add(k); bikesList.push(k);
  }
  g.userData = { w, d, hf, hb, bikes: bikesList };
  return g;
}

export { THREE, clamp, rnd, W, H };
