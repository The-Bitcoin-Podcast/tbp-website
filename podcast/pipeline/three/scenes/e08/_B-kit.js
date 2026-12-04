// Ep 8, family B: chips and the rake. Felt under a low lamp, clay chips, a brass slot.
import { THREE, clamp, rnd, makeStage, W, H } from "../stage.js";
export { W, H };

export const P = { ink: "#0f0f0f", paper: "#f5f3ee", orange: "#f7931a", lime: "#c6f432", muted: "#9b978d",
  line: "#2a2a28", red: "#ff5a4a", clay: "#e4ddcd", coal: "#232321", brass: "#c79a45", felt: "#123226" };
export const TH = 0.17;                       // chip thickness for radius 1
export const DISPLAY = "TBPTwelve, InterTight";

const mk = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
const texOf = (c) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };

/** The card room: dark backdrop, felt table, one warm lamp overhead with shadows. */
export function room({ fov = 34, bloom = [0.28, 0.5, 0.9], felt = P.felt, lampAt = [0, 14, 0], lampTo = [0, 0, 0],
  angle = 0.7, power = 5, amb = 0.4, fog = [34, 110], rim = 0.9 } = {}) {
  const st = makeStage({ fov, shift: 0, bloom });
  const { scene, renderer } = st;
  const b = mk(8, 64), g = b.getContext("2d"), gr = g.createLinearGradient(0, 0, 0, 64);
  gr.addColorStop(0, "#050605"); gr.addColorStop(1, "#0b0e0c"); g.fillStyle = gr; g.fillRect(0, 0, 8, 64);
  scene.background = texOf(b);
  scene.fog = new THREE.Fog("#070908", fog[0], fog[1]);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const fc = mk(512, 512), fg = fc.getContext("2d");
  fg.fillStyle = felt; fg.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 26000; i++) {
    fg.fillStyle = rnd(i, 7) > 0.5 ? "rgba(255,255,255,0.045)" : "rgba(0,0,0,0.09)";
    fg.fillRect(rnd(i, 8) * 512, rnd(i, 9) * 512, 1 + rnd(i, 10) * 2, 1);
  }
  const ft = texOf(fc); ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(26, 26);
  const table = new THREE.Mesh(new THREE.PlaneGeometry(240, 240),
    new THREE.MeshStandardMaterial({ map: ft, roughness: 1, metalness: 0 }));
  table.rotation.x = -Math.PI / 2; table.receiveShadow = true; scene.add(table);

  const lamp = new THREE.SpotLight("#ffe0b0", power, 0, angle, 0.85, 0);
  lamp.position.set(...lampAt); lamp.target.position.set(...lampTo);
  lamp.castShadow = true; lamp.shadow.mapSize.set(2048, 2048); lamp.shadow.bias = -0.0004; lamp.shadow.radius = 5;
  lamp.shadow.camera.near = 1; lamp.shadow.camera.far = 80;
  scene.add(lamp, lamp.target);
  scene.add(new THREE.HemisphereLight("#9fb3a8", "#0a0c0b", amb));
  const back = new THREE.DirectionalLight("#f7931a", rim); back.position.set(-6, 5, -12); scene.add(back);
  return { ...st, table, lamp, back };
}

/** Top face of a clay chip: edge inserts, moulded ring, optional inlay. */
export function faceTex(col, { inserts = 6, insertCol = P.clay, inlay = null, size = 256 } = {}) {
  const c = mk(size, size), g = c.getContext("2d"), R = size / 2;
  g.fillStyle = col; g.fillRect(0, 0, size, size);
  for (let k = 0; k < inserts; k++) {
    g.save(); g.translate(R, R); g.rotate((k / inserts) * Math.PI * 2);
    g.fillStyle = insertCol; g.fillRect(-R * 0.13, -R, R * 0.26, R * 0.19); g.restore();
  }
  g.strokeStyle = "rgba(0,0,0,0.3)"; g.lineWidth = size * 0.014;
  g.beginPath(); g.arc(R, R, R * 0.78, 0, 7); g.stroke();
  g.strokeStyle = "rgba(255,255,255,0.12)"; g.lineWidth = size * 0.006;
  g.beginPath(); g.arc(R, R, R * 0.74, 0, 7); g.stroke();
  for (let k = 0; k < 36; k++) {
    const a = (k / 36) * Math.PI * 2; g.fillStyle = "rgba(0,0,0,0.22)";
    g.beginPath(); g.arc(R + Math.cos(a) * R * 0.88, R + Math.sin(a) * R * 0.88, size * 0.008, 0, 7); g.fill();
  }
  if (inlay) { g.fillStyle = inlay; g.beginPath(); g.arc(R, R, R * 0.6, 0, 7); g.fill(); }
  return texOf(c);
}
export function sideTex(col, { inserts = 6, insertCol = P.clay, rows = 1 } = {}) {
  const c = mk(512, 32), g = c.getContext("2d");
  g.fillStyle = col; g.fillRect(0, 0, 512, 32);
  for (let k = 0; k < inserts; k++) { g.fillStyle = insertCol; g.fillRect((k + 0.5) / inserts * 512 - 21, 0, 42, 32); }
  g.fillStyle = "rgba(0,0,0,0.5)"; g.fillRect(0, 0, 512, 3); g.fillRect(0, 29, 512, 3);
  const t = texOf(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, rows); return t;
}
export function chipMats(col, o = {}) {
  const top = new THREE.MeshStandardMaterial({ map: faceTex(col, o), roughness: 0.72 });
  return [new THREE.MeshStandardMaterial({ map: sideTex(col, o), roughness: 0.68 }), top, top];
}
const GEO = {};
export const chipGeo = (seg = 40) => (GEO[seg] ||= new THREE.CylinderGeometry(1, 1, TH, seg));

/** n instanced chips of one colour. put(i, x, y, z, rx, ry, rz, scale) then done(). y is the chip's centre. */
export function chipSet(scene, n, col, o = {}) {
  const m = new THREE.InstancedMesh(chipGeo(o.seg || 40), chipMats(col, o), n);
  m.castShadow = m.receiveShadow = true; m.frustumCulled = false; scene.add(m);
  const d = new THREE.Object3D();
  m.put = (i, x, y, z, rx = 0, ry = 0, rz = 0, s = 1) => {
    d.position.set(x, y, z); d.rotation.set(rx, ry, rz); d.scale.setScalar(s); d.updateMatrix(); m.setMatrixAt(i, d.matrix);
  };
  const qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0);
  // a chip on edge (tilt = PI/2) or toppling: turned to `heading`, leaned by `tilt`, spun about its own axis
  m.roll = (i, x, y, z, heading, tilt, spin, s = 1) => {
    d.position.set(x, y, z); d.scale.setScalar(s);
    d.quaternion.setFromAxisAngle(Y, heading).multiply(qa.setFromAxisAngle(X, tilt)).multiply(qb.setFromAxisAngle(Y, spin));
    d.updateMatrix(); m.setMatrixAt(i, d.matrix);
  };
  m.hide = (i) => m.put(i, 0, -50, 0, 0, 0, 0, 0.001);
  m.done = () => { m.instanceMatrix.needsUpdate = true; };
  for (let i = 0; i < n; i++) m.hide(i);
  return m;
}

/** One hero chip (a group you can move/tilt), radius r. */
export function heroChip(scene, col, r = 1, o = {}) {
  const m = new THREE.Mesh(chipGeo(72), chipMats(col, { size: 512, ...o }));
  m.castShadow = m.receiveShadow = true; m.scale.setScalar(r);
  const g = new THREE.Group(); g.add(m); scene.add(g); g.body = m;
  return g;
}

/** A flat print on the felt (or anywhere): a transparent canvas, drawn once. */
export function decal(scene, w, h, pw, ph, draw, { x = 0, y = 0.014, z = 0, gain = 1.12, lit = false } = {}) {
  const c = mk(pw, ph); draw(c.getContext("2d"), pw, ph);
  const mat = lit ? new THREE.MeshStandardMaterial({ map: texOf(c), transparent: true, depthWrite: false, roughness: 1 })
    : new THREE.MeshBasicMaterial({ map: texOf(c), transparent: true, depthWrite: false });
  if (!lit) mat.color.setScalar(gain);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.renderOrder = 2; scene.add(m);
  return m;
}

/** The slot in the felt where the house takes its cut: brass plate, dark slit. Slit runs along local x. */
export function slot(scene, { x = 0, z = 0, w = 2.7, d = 0.46, ry = 0, pad = 0.75 } = {}) {
  const g = new THREE.Group();
  const brass = new THREE.MeshStandardMaterial({ color: P.brass, metalness: 0.55, roughness: 0.36, emissive: "#3a2a0c", emissiveIntensity: 0.5 });
  const plate = new THREE.Mesh(new THREE.BoxGeometry(w + pad * 2, 0.07, d + pad * 2), brass);
  plate.position.y = 0.035; plate.receiveShadow = true; plate.castShadow = true; g.add(plate);
  const lip = new THREE.Mesh(new THREE.BoxGeometry(w + 0.22, 0.1, d + 0.22), new THREE.MeshStandardMaterial({ color: "#8a6a2a", metalness: 0.5, roughness: 0.5 }));
  lip.position.y = 0.045; g.add(lip);
  const hole = new THREE.Mesh(new THREE.BoxGeometry(w, 0.11, d), new THREE.MeshBasicMaterial({ color: "#000000" }));
  hole.position.y = 0.05; g.add(hole);
  for (let i = 0; i < 4; i++) {
    const s = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.05, 12), new THREE.MeshStandardMaterial({ color: "#6d5320", metalness: 0.6, roughness: 0.4 }));
    s.position.set((i % 2 ? 1 : -1) * (w / 2 + pad - 0.25), 0.075, (i < 2 ? 1 : -1) * (d / 2 + pad - 0.25)); g.add(s);
  }
  g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g);
  return g;
}

/** The low lamp itself: an enamel shade with a glowing inside, on a cord. */
export function shade(scene, { x = 0, y = 10, z = 0, r = 3, h = 1.5 } = {}) {
  const g = new THREE.Group();
  const geo = new THREE.ConeGeometry(r, h, 56, 1, true);
  g.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: "#0f2a20", roughness: 0.4, metalness: 0.2, side: THREE.FrontSide })));
  const inner = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: "#ffd9a0", side: THREE.BackSide })); inner.material.color.multiplyScalar(1.6); g.add(inner);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(r * 0.16, 16, 12), new THREE.MeshBasicMaterial({ color: "#fff1d6" })); bulb.material.color.multiplyScalar(2.2);
  bulb.position.y = -h * 0.22; g.add(bulb);
  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 60, 6), new THREE.MeshBasicMaterial({ color: "#1c1c1a" })); cord.position.y = h / 2 + 30; g.add(cord);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.12, r * 0.2, h * 0.3, 20), new THREE.MeshStandardMaterial({ color: P.brass, metalness: 0.5, roughness: 0.4 })); cap.position.y = h / 2 + h * 0.1; g.add(cap);
  g.position.set(x, y, z); scene.add(g);
  return g;
}

/** Dust in the lamp beam; call the returned function with t every frame. */
export function motes(scene, { n = 240, at = [0, 0, 0], r = 9, h = 9, size = 0.055, opacity = 0.3 } = {}) {
  const pos = new Float32Array(n * 3), geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: "#ffe6bd", size, transparent: true, opacity, depthWrite: false }));
  pts.frustumCulled = false; scene.add(pts);
  return (t) => {
    for (let i = 0; i < n; i++) {
      const a = rnd(i, 21) * 6.283 + t * (0.05 + 0.08 * rnd(i, 22)), rr = Math.sqrt(rnd(i, 23)) * r;
      const y = (((rnd(i, 24) * h - t * (0.08 + 0.16 * rnd(i, 25))) % h) + h) % h;
      pos[i * 3] = at[0] + Math.cos(a) * rr + 0.25 * Math.sin(t * 0.7 + i);
      pos[i * 3 + 1] = at[1] + 0.2 + y; pos[i * 3 + 2] = at[2] + Math.sin(a) * rr;
    }
    geo.attributes.position.needsUpdate = true;
  };
}

/** Screen position (px) of a world point. */
const _v = new THREE.Vector3();
export function px(camera, x, y, z) { _v.set(x, y, z).project(camera); return [(_v.x * 0.5 + 0.5) * W, (-_v.y * 0.5 + 0.5) * H]; }

/** Fit a font size so `text` is at most `maxW` px wide in ctx (font string built by `f(size)`). */
export function fit(g, text, maxW, size, f) {
  g.font = f(size); const w = g.measureText(text).width;
  if (w > maxW) { size = Math.floor(size * maxW / w); g.font = f(size); }
  return size;
}
export const lerp = (a, b, p) => a + (b - a) * p;
export const sat = clamp;
