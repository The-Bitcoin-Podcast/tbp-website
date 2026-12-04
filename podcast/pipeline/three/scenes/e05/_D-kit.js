// Family D (the controls) helpers for Ep 5: a clockmaker's bench at night under one work lamp.
import { THREE, clamp, rnd, makeStage, ready, W, H } from "../stage.js";
export * from "../stage.js";

export const P = { ink: "#0f0f0f", paper: "#f5f3ee", orange: "#f7931a", brass: "#f2c84b", muted: "#9b978d", line: "#2a2a28", red: "#ff5a4a" };

let _st = null;
function benchTexture() {
  const c = document.createElement("canvas"); c.width = c.height = 1024;
  const g = c.getContext("2d");
  g.fillStyle = "#33271d"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 1400; i++) {
    const y = rnd(i, 1) * 1024, x = rnd(i, 2) * 1024, w = 80 + rnd(i, 3) * 500, d = rnd(i, 4);
    g.strokeStyle = d > 0.5 ? `rgba(12,8,5,${0.10 + rnd(i, 5) * 0.25})` : `rgba(120,92,60,${0.04 + rnd(i, 6) * 0.10})`;
    g.lineWidth = 0.6 + rnd(i, 7) * 2.2;
    g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + w * 0.3, y + (rnd(i, 8) - 0.5) * 6, x + w * 0.7, y + (rnd(i, 9) - 0.5) * 6, x + w, y + (rnd(i, 10) - 0.5) * 4); g.stroke();
    if (x + w > 1024) { g.beginPath(); g.moveTo(x - 1024, y); g.lineTo(x + w - 1024, y); g.stroke(); }
  }
  for (let i = 0; i < 5; i++) { g.fillStyle = "rgba(8,6,4,0.55)"; g.fillRect(0, 204 * i + 40 * rnd(i, 20), 1024, 3); }  // board seams
  for (let i = 0; i < 60; i++) {  // nicks and scratches
    g.strokeStyle = `rgba(200,170,120,${0.05 + rnd(i, 31) * 0.08})`; g.lineWidth = 1;
    const x = rnd(i, 32) * 1024, y = rnd(i, 33) * 1024, a = rnd(i, 34) * 6.28, l = 6 + rnd(i, 35) * 40;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(5, 5); t.anisotropy = 8;
  return t;
}

/** The bench under the lamp: stage + backdrop + environment + lamp with shadows + bench top + drifting motes. */
export function workbench(o = {}) {
  const { fov = 30, shift = 0, bloom = [0.45, 0.6, 0.82], lamp = [-5, 11, 6], aim = [0, 0, 0], power = 700, cone = 0.6,
          glow = [0.3, 0.1], env = 0.45, fog = [22, 60], benchRot = 0.3, motesAt = [0, 3, 0] } = o;
  const st = makeStage({ fov, shift, bloom });
  const { renderer, scene } = st;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;

  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d");
  g.fillStyle = "#0d0c0b"; g.fillRect(0, 0, W, H);
  let r = g.createRadialGradient(W * glow[0], H * glow[1], 0, W * glow[0], H * glow[1], 1200);
  r.addColorStop(0, "rgba(242,200,75,0.15)"); r.addColorStop(0.5, "rgba(242,200,75,0.04)"); r.addColorStop(1, "rgba(242,200,75,0)");
  g.fillStyle = r; g.fillRect(0, 0, W, H);
  r = g.createRadialGradient(W * (1 - glow[0]), H * 1.15, 0, W * (1 - glow[0]), H * 1.15, 900);
  r.addColorStop(0, "rgba(247,147,26,0.06)"); r.addColorStop(1, "rgba(247,147,26,0)");
  g.fillStyle = r; g.fillRect(0, 0, W, H);
  const bg = new THREE.CanvasTexture(c); bg.colorSpace = THREE.SRGBColorSpace;
  scene.background = bg;
  scene.fog = new THREE.Fog("#0d0c0b", fog[0], fog[1]);

  // no reflection environment (its shaders take minutes to build on the busy render box): lamp + two fills instead
  scene.add(new THREE.HemisphereLight("#7a8296", "#2a1c10", 0.55 * env / 0.45));
  const fill = new THREE.DirectionalLight("#9fb0d0", 0.5); fill.position.set(-lamp[0] * 1.2, 5, 10); scene.add(fill);
  const top = new THREE.DirectionalLight("#ffe2a8", 0.35); top.position.set(lamp[0] * 0.3, 12, -4); scene.add(top);
  const spot = new THREE.SpotLight("#ffd27f", power, 80, cone, 0.7, 1.7);
  spot.position.set(...lamp); spot.target.position.set(...aim);
  spot.castShadow = true; spot.shadow.mapSize.set(2048, 2048); spot.shadow.bias = -0.0005; spot.shadow.radius = 5;
  spot.shadow.camera.near = 2; spot.shadow.camera.far = 50;
  scene.add(spot, spot.target);
  const rim = new THREE.DirectionalLight("#f7931a", 0.55); rim.position.set(7, 4, -9); scene.add(rim);

  const bench = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), new THREE.MeshStandardMaterial({ map: benchTexture(), roughness: 0.78, metalness: 0.0 }));
  bench.rotation.x = -Math.PI / 2; bench.rotation.z = benchRot; bench.receiveShadow = true; scene.add(bench);

  const N = 240, mp = new Float32Array(N * 3), mg = new THREE.BufferGeometry();
  mg.setAttribute("position", new THREE.BufferAttribute(mp, 3));
  const motes = new THREE.Points(mg, new THREE.PointsMaterial({ color: "#f2c84b", size: 0.045, transparent: true, opacity: 0.55, depthWrite: false }));
  motes.frustumCulled = false; scene.add(motes);
  function live(t) {
    for (let i = 0; i < N; i++) {
      const sp = 0.08 + rnd(i, 3) * 0.16;
      const y = ((rnd(i, 2) * 9 + t * sp) % 9);
      mp[i * 3] = motesAt[0] + (rnd(i, 1) - 0.5) * 16 + Math.sin(t * 0.4 + i) * 0.25;
      mp[i * 3 + 1] = motesAt[1] - 3 + y;
      mp[i * 3 + 2] = motesAt[2] + (rnd(i, 4) - 0.5) * 12 + Math.cos(t * 0.3 + i * 1.7) * 0.25;
    }
    mg.attributes.position.needsUpdate = true;
    spot.intensity = power * (1 + 0.03 * Math.sin(t * 2.3) + 0.015 * Math.sin(t * 6.1 + 1));
  }
  _st = st;
  return Object.assign(st, { spot, bench, live });
}

export function mats() {
  const S = (c, m, r, x = {}) => new THREE.MeshStandardMaterial({ color: c, metalness: m, roughness: r, ...x });
  return { brass: S("#c9a14a", 0.6, 0.34), steel: S("#a3a8ae", 0.55, 0.38), iron: S("#2d2e31", 0.4, 0.55), slate: S("#1c1d20", 0.1, 0.68),
    bakelite: S("#16120f", 0, 0.28), copper: S("#cf7c40", 0.6, 0.34), red: S("#cf241a", 0.1, 0.35), cloth: S("#3d2b1c", 0, 0.9),
    fibre: S("#8d8470", 0, 0.8), yellow: S("#b8922c", 0.3, 0.55) };
}
export const glow = (c, k = 0) => new THREE.MeshStandardMaterial({ color: "#0c0c0c", emissive: c, emissiveIntensity: k, roughness: 0.5 });

export function M(geo, mat, parent, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; if (parent) parent.add(m); return m;
}
export const box = (w, h, d, mat, p, x, y, z) => M(new THREE.BoxGeometry(w, h, d), mat, p, x, y, z);
export function cyl(r, h, mat, p, x, y, z, axis = "y", seg = 40, r2 = r) {
  const m = M(new THREE.CylinderGeometry(r2, r, h, seg), mat, p, x, y, z);
  if (axis === "x") m.rotation.z = Math.PI / 2; if (axis === "z") m.rotation.x = Math.PI / 2; return m;
}
export const ball = (r, mat, p, x, y, z) => M(new THREE.SphereGeometry(r, 36, 24), mat, p, x, y, z);
export const grp = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); if (p) p.add(g); return g; };

const _a = new THREE.Vector3(), _d = new THREE.Vector3(), _up = new THREE.Vector3(0, 1, 0);
export function setRod(m, a, b) {
  _a.set(a[0], a[1], a[2]); _d.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const L = _d.length();
  m.position.copy(_a).addScaledVector(_d, 0.5); m.scale.set(1, L, 1); m.quaternion.setFromUnitVectors(_up, _d.normalize());
}
export function rod(r, mat, p, a, b) { const m = M(new THREE.CylinderGeometry(r, r, 1, 16), mat, p); setRod(m, a, b); return m; }

/** A saw-toothed ratchet wheel in the XY plane, centred on the origin, extruded along z. */
export function ratchetGeo(teeth, r, depth, thick, hole = 0.2, spokes = 0, r1 = 0, r2 = 0) {
  const s = new THREE.Shape(), st = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * st, b = a + st * 0.96;
    if (i === 0) s.moveTo(r * Math.cos(a), r * Math.sin(a)); else s.lineTo(r * Math.cos(a), r * Math.sin(a));
    s.lineTo((r - depth) * Math.cos(b), (r - depth) * Math.sin(b));
  }
  s.closePath();
  const h = new THREE.Path(); h.absarc(0, 0, hole, 0, Math.PI * 2, true); s.holes.push(h);
  for (let i = 0; i < spokes; i++) {       // windows between the spokes
    const w = (Math.PI * 2) / spokes, a0 = i * w + 0.14, a1 = (i + 1) * w - 0.14, b0 = i * w + 0.14 * r1 / r2 + 0.02, b1 = (i + 1) * w - 0.14 * r1 / r2 - 0.02;
    const q = new THREE.Path();
    q.moveTo(r1 * Math.cos(a0), r1 * Math.sin(a0)); q.absarc(0, 0, r1, a0, a1, false);
    q.lineTo(r2 * Math.cos(b1), r2 * Math.sin(b1)); q.absarc(0, 0, r2, b1, b0, true); q.closePath();
    s.holes.push(q);
  }
  const g = new THREE.ExtrudeGeometry(s, { depth: thick, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 1, curveSegments: 24 });
  g.translate(0, 0, -thick / 2); return g;
}

/** Small glowing inlay marks (unlit colour per instance, blooms when bright). */
export function inlays(n, geo, parent) {
  const m = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ color: "#ffffff" }), n);
  m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.frustumCulled = false;
  for (let i = 0; i < n; i++) m.setColorAt(i, new THREE.Color("#222")); if (parent) parent.add(m); return m;
}
const _o = new THREE.Object3D();
export function place(m, i, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  _o.position.set(x, y, z); _o.rotation.set(rx, ry, rz); _o.scale.set(sx, sy, sz); _o.updateMatrix(); m.setMatrixAt(i, _o.matrix); m.instanceMatrix.needsUpdate = true;
}
const _c = new THREE.Color(), _c2 = new THREE.Color();
export function tint(m, i, dark, lit, a, gain = 1.6) {
  _c.set(dark); _c2.set(lit).multiplyScalar(gain); _c.lerp(_c2, clamp(a)); m.setColorAt(i, _c); m.instanceColor.needsUpdate = true;
}

export const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%]+$/g, "");
/** Split text into word spans; hot words get class "hot". */
export function words(el, text, hot = []) {
  const h = new Set(hot.map(norm));
  el.innerHTML = text.split(/\s+/).filter(Boolean).map((w) => `<span class="w${h.has(norm(w)) ? " hot" : ""}">${w}</span>`).join(" ");
  return [...el.children];
}
/** Split an element's text into per-character spans (words kept unbroken). */
export function chars(el) {
  const out = [];
  const walk = (node) => {
    for (const n of [...node.childNodes]) {
      if (n.nodeType === 3) {
        const f = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((tok) => {
          if (!tok) return;
          if (/^\s+$/.test(tok)) { f.appendChild(document.createTextNode(" ")); return; }
          const w = document.createElement("span"); w.style.display = "inline-block"; w.style.whiteSpace = "nowrap";
          for (const ch of tok) { const s = document.createElement("span"); s.textContent = ch; s.style.display = "inline-block"; w.appendChild(s); out.push(s); }
          f.appendChild(w);
        });
        node.replaceChild(f, n);
      } else walk(n);
    }
  };
  walk(el); return out;
}
/** Damped settle 0 -> 1 with a little bounce. */
export const settle = (p) => (p <= 0 ? 0 : 1 - Math.exp(-6 * p) * Math.cos(10 * p));
/** Screen position (px) of a world point. */
const _v = new THREE.Vector3();
export function screen(camera, x, y, z) { _v.set(x, y, z).project(camera); return [(_v.x * 0.5 + 0.5) * W, (-_v.y * 0.5 + 0.5) * H]; }

/** Build the scene only after the page has loaded: on the busy render box, opening the WebGL context and building
 *  shaders can take a long time, and that must not count against the page-load limit. */
let tLoad = 0;
export function whenLoaded(fn) {
  const go = () => { tLoad = performance.now(); setTimeout(fn, 0); };
  if (document.readyState === "complete") go(); else window.addEventListener("load", go);
}
/** Hand the scene to the renderer. Shaders are built in the background for as long as the ready limit allows; the
 *  warm-up call made by ready() is skipped, since the renderer calls renderAt(t) itself before every frame it captures. */
export function start(renderAt) {
  let warm = true;
  const draw = (t) => { if (warm) { warm = false; return; } renderAt(t); };
  (async () => {
    try {
      const { renderer, scene, camera, composer } = _st;
      camera.position.set(0, 6, 16); camera.lookAt(0, 1, 0); camera.updateMatrixWorld();
      renderer.setRenderTarget(composer.readBuffer);
      const p = renderer.compileAsync(scene, camera);
      renderer.setRenderTarget(null);
      const left = 40000 - (performance.now() - tLoad);
      if (left > 500) await Promise.race([p, new Promise((r) => setTimeout(r, left))]);
    } catch (e) { /* the first frame will build whatever is left */ }
    ready(draw);
  })();
}
