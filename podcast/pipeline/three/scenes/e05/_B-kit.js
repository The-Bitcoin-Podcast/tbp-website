// Family B, the balance: a clockmaker's bench at night under one work lamp, and the parts of a beam scale.
import { THREE, W, H, clamp, ease, easeOut, rnd, makeStage, ready } from "../stage.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
export { THREE, W, H, clamp, ease, easeOut, rnd, ready };

export const lerp = (a, b, p) => a + (b - a) * p;
export const fmt = (v, d = 0) => v.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
/** 0 before x=0, then rises to 1 with a damped ring. */
export const land = (x, f = 9, k = 4) => (x <= 0 ? 0 : 1 - Math.exp(-k * x) * Math.cos(f * x));

function benchTexture() {
  const c = document.createElement("canvas"); c.width = c.height = 1024; const g = c.getContext("2d");
  g.fillStyle = "#2a1f15"; g.fillRect(0, 0, 1024, 1024);
  for (let p = 0; p < 4; p++) {
    g.fillStyle = rnd(p, 41) > 0.5 ? `rgba(255,214,160,${0.02 + 0.04 * rnd(p, 42)})` : `rgba(0,0,0,${0.05 + 0.1 * rnd(p, 42)})`;
    g.fillRect(0, p * 256, 1024, 256);
    g.fillStyle = "rgba(0,0,0,.6)"; g.fillRect(0, p * 256, 1024, 3);
  }
  for (let i = 0; i < 1100; i++) {
    const y = rnd(i, 43) * 1024, x = rnd(i, 44) * 1024 - 200, l = 80 + rnd(i, 45) * 520;
    g.strokeStyle = rnd(i, 46) > 0.45 ? `rgba(0,0,0,${0.08 + 0.22 * rnd(i, 47)})` : `rgba(255,214,160,${0.02 + 0.05 * rnd(i, 47)})`;
    g.lineWidth = 0.6 + rnd(i, 48) * 1.6;
    g.beginPath(); g.moveTo(x, y);
    g.bezierCurveTo(x + l * 0.3, y + (rnd(i, 49) - 0.5) * 8, x + l * 0.6, y + (rnd(i, 50) - 0.5) * 8, x + l, y + (rnd(i, 51) - 0.5) * 5);
    g.stroke();
  }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(9, 9); tex.anisotropy = 8;
  return tex;
}

/** The bench: dark wood top, one warm work lamp with shadows, night all around. */
export function workbench({ fov = 34, shift = 0, bloom = [0.24, 0.6, 0.86], lamp = [4, 11, 6], aim = [0, 1, 0],
                            power = 1, angle = 0.6, fog = [20, 62] } = {}) {
  const st = makeStage({ fov, shift, bloom });
  const { renderer, scene } = st;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  scene.background = new THREE.Color("#090807");
  scene.fog = new THREE.Fog("#090807", fog[0], fog[1]);
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.3;
  const top = new THREE.Mesh(new THREE.PlaneGeometry(160, 160),
    new THREE.MeshStandardMaterial({ map: benchTexture(), roughness: 0.8, metalness: 0, envMapIntensity: 0.25 }));
  top.rotation.x = -Math.PI / 2; top.receiveShadow = true; scene.add(top);
  const spot = new THREE.SpotLight("#ffdc98", 1500 * power, 0, angle, 0.85, 2);
  spot.position.set(...lamp); spot.target.position.set(...aim); scene.add(spot, spot.target);
  spot.castShadow = true; spot.shadow.mapSize.set(2048, 2048); spot.shadow.bias = -0.0006; spot.shadow.radius = 5;
  spot.shadow.camera.near = 1; spot.shadow.camera.far = 60;
  scene.add(new THREE.HemisphereLight("#77747c", "#1a1208", 0.4));
  // Drawn straight to the canvas (no bloom chain): far fewer shader programs to build on a busy machine.
  return { ...st, composer: { render: () => renderer.render(scene, st.camera) }, spot, top };
}

export function mats() {
  return {
    brass: new THREE.MeshStandardMaterial({ color: "#d2a43a", metalness: 0.85, roughness: 0.34 }),
    iron: new THREE.MeshStandardMaterial({ color: "#2c2b29", metalness: 0.55, roughness: 0.58 }),
    steel: new THREE.MeshStandardMaterial({ color: "#96938b", metalness: 0.8, roughness: 0.38 }),
    orange: new THREE.MeshStandardMaterial({ color: "#f7931a", emissive: "#f7931a", emissiveIntensity: 0.55, metalness: 0.25, roughness: 0.45 }),
    cord: new THREE.MeshStandardMaterial({ color: "#9a8558", metalness: 0.2, roughness: 0.8 }),
    wood: new THREE.MeshStandardMaterial({ color: "#3b2818", metalness: 0, roughness: 0.7 }),
  };
}

export function shadows(o) { o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return o; }

/** Dust in the lamp light; returns an update(t). */
export function motes(scene, n = 240, box = [18, 9, 12], center = [0, 4.5, 0]) {
  const pos = new Float32Array(n * 3);
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: "#f2c84b", size: 0.055, transparent: true, opacity: 0.5, depthWrite: false }));
  pts.frustumCulled = false;
  scene.add(pts);
  return (t) => {
    for (let i = 0; i < n; i++) {
      const sp = 0.08 + 0.12 * rnd(i, 61);
      const y = ((rnd(i, 62) + t * sp / box[1]) % 1) * box[1];
      pos[i * 3] = center[0] + (rnd(i, 63) - 0.5) * box[0] + 0.25 * Math.sin(t * 0.5 + i);
      pos[i * 3 + 1] = center[1] - box[1] / 2 + y;
      pos[i * 3 + 2] = center[2] + (rnd(i, 64) - 0.5) * box[2] + 0.2 * Math.cos(t * 0.4 + i * 1.7);
    }
    geo.attributes.position.needsUpdate = true;
  };
}

/** An ingot-like block: a box with the top drawn in, base at y=0. */
export function ingot(w, h, d, taper = 0.8) {
  const g = new THREE.BoxGeometry(w, h, d); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) { p.setX(i, p.getX(i) * taper); p.setZ(i, p.getZ(i) * taper); }
  g.translate(0, h / 2, 0); g.computeVertexNormals();
  return g;
}

/** A turned weight with a knob, base at y=0. */
export function knobWeight(r, h, seg = 32) {
  const k = Math.min(r, h * 0.45);
  const pts = [[0, 0], [r * 0.96, 0], [r, 0.03], [r, h - k * 0.7], [r * 0.93, h - k * 0.62], [k * 0.42, h - k * 0.55], [k * 0.28, h - k * 0.4],
    [k * 0.42, h - k * 0.22], [k * 0.44, h - k * 0.08], [k * 0.3, h], [0, h]].map(([x, y]) => new THREE.Vector2(x, y));
  return new THREE.LatheGeometry(pts, seg);
}

/** A slotted disc weight (the kind that slides onto a hanger), base at y=0, slot towards +x. */
export function slottedDisc(r, th, s = 0.16) {
  const a0 = Math.asin(s / 2 / r), sh = new THREE.Shape();
  sh.moveTo(r * Math.cos(a0), r * Math.sin(a0));
  sh.absarc(0, 0, r, a0, Math.PI * 2 - a0, false);
  sh.lineTo(0, -s / 2);
  sh.absarc(0, 0, s / 2, -Math.PI / 2, Math.PI / 2, true);
  sh.closePath();
  const g = new THREE.ExtrudeGeometry(sh, { depth: th - 0.04, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 1, curveSegments: 40 });
  g.translate(0, 0, 0.02); g.rotateX(-Math.PI / 2);
  return g;
}

export function rod(a, b, r, mat, seg = 8) {
  const d = new THREE.Vector3().subVectors(b, a), len = d.length();
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, seg), mat);
  m.position.copy(a).addScaledVector(d, 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return m;
}

/** An equal-arm beam scale. setAngle(th): th > 0 lifts the +x end. Pans hang plumb; pan.userData.floor is the y to stand loads on. */
export function makeScale({ arm = 3.4, post = 4.6, panR = 1.1, drop = 1.9, M }) {
  const g = new THREE.Group();
  const add = (geo, mat, x, y, z, to = g) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); to.add(m); return m; };
  add(new THREE.CylinderGeometry(1.15, 1.3, 0.22, 48), M.iron, 0, 0.11, 0);
  add(new THREE.CylinderGeometry(0.42, 0.8, 0.26, 36), M.brass, 0, 0.35, 0);
  add(new THREE.CylinderGeometry(0.07, 0.13, post - 0.4, 20), M.brass, 0, 0.4 + (post - 0.4) / 2, 0);
  add(new THREE.SphereGeometry(0.16, 20, 14), M.brass, 0, post + 0.3, 0);
  const pivot = new THREE.Group(); pivot.position.y = post; g.add(pivot);
  const bg = new THREE.BoxGeometry(arm * 2 + 0.3, 0.2, 0.1, 24, 1, 1), bp = bg.attributes.position;
  for (let i = 0; i < bp.count; i++) bp.setY(i, bp.getY(i) * (1 - 0.55 * Math.abs(bp.getX(i)) / arm));
  bg.computeVertexNormals();
  add(bg, M.brass, 0, 0, 0, pivot);
  const boss = add(new THREE.CylinderGeometry(0.2, 0.2, 0.22, 24), M.steel, 0, 0, 0, pivot); boss.rotation.x = Math.PI / 2;
  const pans = [-1, 1].map(() => {
    const P = new THREE.Group();
    add(new THREE.TorusGeometry(0.09, 0.025, 8, 18), M.brass, 0, 0, 0, P);
    for (let k = 0; k < 3; k++) {
      const a = Math.PI / 2 + k * Math.PI * 2 / 3;
      P.add(rod(new THREE.Vector3(0, -0.08, 0), new THREE.Vector3(panR * 0.97 * Math.cos(a), -drop, panR * 0.97 * Math.sin(a)), 0.014, M.cord, 6));
    }
    const prof = [[0, 0], [panR * 0.55, 0.012], [panR * 0.85, 0.07], [panR, 0.18]].map(([x, y]) => new THREE.Vector2(x, y));
    const dm = M.brass.clone(); dm.side = THREE.DoubleSide;
    add(new THREE.LatheGeometry(prof, 48), dm, 0, -drop - 0.18, 0, P);
    add(new THREE.TorusGeometry(panR, 0.022, 8, 48), M.brass, 0, -drop, 0, P).rotation.x = Math.PI / 2;
    P.userData.floor = -drop - 0.17;
    g.add(P); return P;
  });
  const setAngle = (th) => {
    pivot.rotation.z = th;
    pans[0].position.set(-arm * Math.cos(th), post - arm * Math.sin(th) - 0.1, 0);
    pans[1].position.set(arm * Math.cos(th), post + arm * Math.sin(th) - 0.1, 0);
  };
  setAngle(0); shadows(g);
  return { g, pivot, pans, setAngle, arm, post };
}

const _v = new THREE.Vector3();
/** Screen position (px) of a world point; call after the frame is rendered. */
export function proj(camera, x, y, z) {
  _v.set(x, y, z).project(camera);
  return [(_v.x * 0.5 + 0.5) * W, (-_v.y * 0.5 + 0.5) * H];
}
export function orbit(camera, target, az, el, d) {
  camera.position.set(target[0] + d * Math.cos(el) * Math.sin(az), target[1] + d * Math.sin(el), target[2] + d * Math.cos(el) * Math.cos(az));
  camera.lookAt(target[0], target[1], target[2]);
}
export const $ = (id) => document.getElementById(id);
