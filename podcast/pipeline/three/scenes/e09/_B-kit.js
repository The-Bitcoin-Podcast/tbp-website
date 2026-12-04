// Ep 9, family B "the site": an empty lot at night on dark drafting paper. Stakes, string, chalk, boards.
import { THREE, C, W, H, clamp, ease, easeOut, easeIn, rnd, makeStage, show, pin, ready } from "../stage.js";
export { THREE, C, W, H, clamp, ease, easeOut, easeIn, rnd, show, pin };

export const CY = "#5ee7ff", OR = "#f7931a", PAPER = "#f5f3ee", INK = "#0f0f0f", MUTED = "#9b978d";
export const TW = (px) => `${px}px TBPTwelve`;
export const MONO = (px, w = 500) => `${w} ${px}px JetBrainsMono`;
export const IT = (px, w = 800) => `${w} ${px}px InterTight`;
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const back = (p) => { p = clamp(p); const c = 1.70158; return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2); };

/** Fonts are loaded before build() runs, so canvas textures may use them. build returns renderAt. */
export function start(build) { let r; ready((t) => { if (!r) r = build(); r(t); }); }

export function tex(w, h, draw) {
  const c = document.createElement("canvas"); c.width = Math.round(w); c.height = Math.round(h);
  const g = c.getContext("2d"); draw(g, c.width, c.height);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

/** Shrink a font until the widest of `lines` fits `max` px. Returns the px size. */
export function fit(g, lines, font, size, max) {
  for (; size > 20; size -= 2) { g.font = font(size); if (Math.max(...lines.map((l) => g.measureText(l).width)) <= max) break; }
  return size;
}

/** The lot: drafting-paper sky, bare ground, a low warm work light and cool fill. */
export function site(o = {}) {
  const { fov = 36, sx = 0, sy = 0, bloom = [0.4, 0.5, 0.62], sky = "#0b1013", fog = [24, 70], key = [-9, 11, 7],
    keyI = 2.6, hemi = 0.85, shadows = true, grid = 0.055, earth = "#4a4238", span = 14 } = o;
  const st = makeStage({ fov, shift: 0, bloom });
  const { scene, camera, renderer } = st;
  camera.setViewOffset(W, H, -W * sx, H * sy, W, H);
  scene.background = tex(W, H, (g) => {
    g.fillStyle = sky; g.fillRect(0, 0, W, H);
    for (let x = 0; x <= W; x += 48) { g.fillStyle = `rgba(94,231,255,${x % 240 === 0 ? grid * 1.9 : grid})`; g.fillRect(x, 0, 1, H); }
    for (let y = 0; y <= H; y += 48) { g.fillStyle = `rgba(94,231,255,${y % 240 === 0 ? grid * 1.9 : grid})`; g.fillRect(0, y, W, 1); }
    const v = g.createRadialGradient(W / 2, H / 2, 500, W / 2, H / 2, 1250);
    v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,.55)");
    g.fillStyle = v; g.fillRect(0, 0, W, H);
  });
  scene.fog = new THREE.Fog(sky, fog[0], fog[1]);
  renderer.shadowMap.enabled = shadows; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  scene.add(new THREE.HemisphereLight("#9fc4d6", "#2c2219", hemi));
  const sun = new THREE.DirectionalLight("#ffd9a8", keyI);
  sun.position.set(...key); sun.castShadow = shadows;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -span, right: span, top: span, bottom: -span, near: 0.5, far: 60 });
  sun.shadow.bias = -0.0006;
  scene.add(sun);
  const gt = tex(1024, 1024, (g) => {
    g.fillStyle = earth; g.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 9000; i++) {
      const s = 1 + rnd(i, 3) * 3.5;
      g.fillStyle = rnd(i, 4) > 0.5 ? `rgba(255,240,215,${0.03 + rnd(i, 5) * 0.07})` : `rgba(0,0,0,${0.05 + rnd(i, 6) * 0.16})`;
      g.fillRect(rnd(i, 1) * 1024, rnd(i, 2) * 1024, s, s * (0.6 + rnd(i, 7)));
    }
    for (let i = 0; i < 26; i++) {
      const r = 40 + rnd(i, 11) * 120, x = rnd(i, 12) * 1024, y = rnd(i, 13) * 1024;
      const q = g.createRadialGradient(x, y, 0, x, y, r);
      q.addColorStop(0, "rgba(0,0,0,.2)"); q.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2);
    }
  });
  gt.wrapS = gt.wrapT = THREE.RepeatWrapping; gt.repeat.set(14, 14);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(220, 220), new THREE.MeshStandardMaterial({ map: gt, roughness: 1 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true;
  scene.add(ground);
  return { ...st, sun, ground };
}

export const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.85, ...o });
export const flat = (color, o = {}) => new THREE.MeshBasicMaterial({ color, ...o });
export function box(w, h, d, m, sh = true) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.castShadow = sh; b.receiveShadow = sh; return b; }
export function cyl(r, h, m, seg = 16) { const b = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), m); b.castShadow = true; return b; }

const WOOD = "#cdb88f";
/** A surveyor's stake standing on the ground at the group's origin, with a painted band near the top. */
export function stake({ h = 1.3, w = 0.085, band = OR, glow = 0.5 } = {}) {
  const g = new THREE.Group();
  const body = box(w, h, w, std(WOOD)); body.position.y = h / 2; g.add(body);
  if (band) {
    const b = box(w * 1.08, 0.15, w * 1.08, std(band, { emissive: band, emissiveIntensity: glow })); b.position.y = h - 0.11; g.add(b);
    g.userData.band = b;
  }
  return g;
}

/** A string: a unit strand you stretch between two points with span(). */
const _up = new THREE.Vector3(0, 1, 0), _d = new THREE.Vector3();
export function strand(color = CY, r = 0.014, o = {}) {
  const geo = new THREE.CylinderGeometry(r, r, 1, 6, 1, true); geo.translate(0, 0.5, 0);
  return new THREE.Mesh(geo, flat(color, o));
}
export function span(m, a, b, p = 1) {
  _d.subVectors(b, a); const L = _d.length() * clamp(p);
  m.visible = L > 1e-4; if (!m.visible) return;
  m.position.copy(a); m.quaternion.setFromUnitVectors(_up, _d.normalize()); m.scale.set(1, L, 1);
}

/** A flat plate carrying a canvas drawing; wu x hu world units at ppu canvas px per unit. */
export function plate(wu, hu, ppu, draw, { lit = false, glow = 0.5, alpha = false, double = false } = {}) {
  const t = tex(wu * ppu, hu * ppu, draw);
  const side = double ? THREE.DoubleSide : THREE.FrontSide;
  const m = lit ? new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: "#ffffff", emissiveIntensity: glow, roughness: 0.85, transparent: alpha, side })
    : new THREE.MeshBasicMaterial({ map: t, transparent: alpha, side });
  return new THREE.Mesh(new THREE.PlaneGeometry(wu, hu), m);
}

/** Dry weed tufts over the lot. keep(x,z) -> false leaves a spot bare. */
export function tufts(scene, n = 500, R = 24, seed = 1, keep = () => true) {
  const m = new THREE.InstancedMesh(new THREE.ConeGeometry(0.04, 0.42, 4), std("#565a4c"), n);
  const o = new THREE.Object3D();
  for (let i = 0; i < n; i++) {
    const x = (rnd(i, seed) - 0.5) * 2 * R, z = (rnd(i, seed + 1) - 0.5) * 2 * R, s = 0.5 + rnd(i, seed + 2) * 1.1;
    o.position.set(x, 0.2 * s, z); o.rotation.set((rnd(i, seed + 3) - 0.5) * 0.5, rnd(i, seed + 4) * 6, (rnd(i, seed + 5) - 0.5) * 0.5);
    o.scale.setScalar(keep(x, z) ? s : 0); o.updateMatrix(); m.setMatrixAt(i, o.matrix);
  }
  scene.add(m); return m;
}
export function pebbles(scene, n = 300, R = 20, seed = 40) {
  const m = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.06, 0), std("#6a6358"), n);
  const o = new THREE.Object3D();
  for (let i = 0; i < n; i++) {
    o.position.set((rnd(i, seed) - 0.5) * 2 * R, 0.02, (rnd(i, seed + 1) - 0.5) * 2 * R);
    o.rotation.set(rnd(i, seed + 2) * 6, rnd(i, seed + 3) * 6, 0); o.scale.setScalar(0.4 + rnd(i, seed + 4) * 1.3);
    o.updateMatrix(); m.setMatrixAt(i, o.matrix);
  }
  m.castShadow = true; scene.add(m); return m;
}

/** A strip of flagging tape or a pin flag: a plane hinged on its left edge that you flutter with wave(). */
export function flag(w = 0.5, h = 0.3, color = OR) {
  const geo = new THREE.PlaneGeometry(w, h, 10, 1); geo.translate(w / 2, 0, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.45, side: THREE.DoubleSide, roughness: 0.8 }));
  m.userData.w = w; return m;
}
export function wave(m, t, ph = 0, amp = 0.09) {
  const p = m.geometry.attributes.position, w = m.userData.w;
  for (let i = 0; i < p.count; i++) { const u = p.getX(i) / w; p.setZ(i, amp * u * Math.sin(u * 5.5 - t * 5.2 + ph) + amp * 0.4 * u * Math.sin(u * 11 - t * 8.3 + ph * 2)); }
  p.needsUpdate = true;
}
export function pinFlag(color = OR, h = 1) {
  const g = new THREE.Group();
  const wire = cyl(0.012, h, std("#b9b6ad"), 5); wire.position.y = h / 2; g.add(wire);
  const f = flag(0.5, 0.3, color); f.position.set(0, h - 0.16, 0); g.add(f);
  g.userData.flag = f; return g;
}

export function look(camera, p, q, roll = 0) {
  camera.up.set(Math.sin(roll), Math.cos(roll), 0);
  camera.position.set(p[0], p[1], p[2]); camera.lookAt(q[0], q[1], q[2]);
}
export const $ = (id) => document.getElementById(id);
