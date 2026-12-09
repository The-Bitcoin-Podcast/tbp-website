// Ep 11, family E: track and rolling stock. Night yard backdrop, rails, sleepers, wagons, lamp glows.
import { THREE, W, H, clamp, ease, rnd, makeStage } from "../stage.js";

export const IVORY = "#ffe9b0", ORANGE = "#f7931a", PAPER = "#f5f3ee", INK = "#0f0f0f", MUTED = "#9b978d", RED = "#ff5a4a";
export const mix = (a, b, p) => a + (b - a) * p;
export const V = (x, y, z) => new THREE.Vector3(x, y, z);

/** Stage with a night sky: faint lamp haze on the horizon, a few stars, fog, a dim sky light. */
export function night({ fov = 38, shift = 0, bloom = [0.5, 0.6, 0.6], horizon = 0.5, glowX = 0.5, glowA = 0.12, glowR = 760,
  glowCol = "255,233,176", fog = [40, 170], amb = 0.55, stars = 170 } = {}) {
  const st = makeStage({ fov, shift, bloom });
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d"), hy = H * horizon;
  const gr = g.createLinearGradient(0, 0, 0, H);
  gr.addColorStop(0, "#090a0c"); gr.addColorStop(clamp(horizon - 0.01, 0.01, 0.98), "#15130f");
  gr.addColorStop(clamp(horizon, 0.02, 0.99), "#0c0c0d"); gr.addColorStop(1, "#0c0c0d");
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (let i = 0; i < stars; i++) {
    g.fillStyle = `rgba(255,233,176,${0.08 + 0.3 * rnd(i, 41)})`;
    const s = 1 + rnd(i, 42) * 1.6;
    g.fillRect(rnd(i, 43) * W, rnd(i, 44) * rnd(i, 45) * hy * 0.95, s, s);
  }
  const r = g.createRadialGradient(W * glowX, hy, 0, W * glowX, hy, glowR);
  r.addColorStop(0, `rgba(${glowCol},${glowA})`); r.addColorStop(1, `rgba(${glowCol},0)`);
  g.fillStyle = r; g.fillRect(0, 0, W, hy);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  st.scene.background = tex;
  st.scene.fog = new THREE.Fog("#0c0c0d", fog[0], fog[1]);
  st.scene.add(new THREE.HemisphereLight("#aeb4c4", "#1a1510", amb));
  return st;
}

/** Dark ballast ground with a gravel speckle. */
export function ground(scene, { size = 900, col = "#191713", rep = 110, y = 0 } = {}) {
  const c = document.createElement("canvas"); c.width = c.height = 256;
  const g = c.getContext("2d"); g.fillStyle = col; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2600; i++) {
    const v = rnd(i, 51);
    g.fillStyle = v > 0.5 ? `rgba(255,240,210,${0.03 + 0.09 * rnd(i, 52)})` : `rgba(0,0,0,${0.15 + 0.3 * rnd(i, 53)})`;
    const s = 1 + rnd(i, 54) * 2.4; g.fillRect(rnd(i, 55) * 256, rnd(i, 56) * 256, s, s);
  }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(rep, rep); tex.anisotropy = 8;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshLambertMaterial({ map: tex }));
  m.rotation.x = -Math.PI / 2; m.position.y = y; scene.add(m);
  return m;
}

/** Points of a straight run, and of any centreline given as f(u) -> [x, z]. */
export const run = (f, n = 120) => Array.from({ length: n + 1 }, (_, i) => { const p = f(i / n); return V(p[0], 0, p[1]); });

/** A track along a polyline (y = 0 plane): two rails with a shining head, and sleepers. */
export function makeTrack(scene, pts, { gauge = 1.435, every = 0.65, head = IVORY, headOp = 0.5, bodyCol = "#2c2a26",
  sleeperCol = "#1c1814", sleepers = true, headW = 0.075, y = 0 } = {}) {
  const n = pts.length, hp = [], bp = [];
  const nrm = pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    const tx = b.x - a.x, tz = b.z - a.z, l = Math.hypot(tx, tz) || 1; return [-tz / l, tx / l];
  });
  const quad = (arr, a, b, c2, d) => arr.push(...a, ...b, ...c2, ...a, ...c2, ...d);
  const y0 = y + 0.14, y1 = y + 0.3;
  for (const s of [-1, 1]) for (let i = 0; i < n - 1; i++) {
    const P = (j, off, yy) => [pts[j].x + nrm[j][0] * off, yy, pts[j].z + nrm[j][1] * off];
    const a = s * gauge / 2 - headW / 2, b = s * gauge / 2 + headW / 2;
    quad(hp, P(i, a, y1), P(i + 1, a, y1), P(i + 1, b, y1), P(i, b, y1));
    quad(bp, P(i, a, y0), P(i + 1, a, y0), P(i + 1, a, y1), P(i, a, y1));
    quad(bp, P(i, b, y0), P(i + 1, b, y0), P(i + 1, b, y1), P(i, b, y1));
  }
  const group = new THREE.Group();
  const hg = new THREE.BufferGeometry(); hg.setAttribute("position", new THREE.Float32BufferAttribute(hp, 3));
  const headMesh = new THREE.Mesh(hg, new THREE.MeshBasicMaterial({ color: head, transparent: true, opacity: headOp, side: THREE.DoubleSide }));
  const bg = new THREE.BufferGeometry(); bg.setAttribute("position", new THREE.Float32BufferAttribute(bp, 3)); bg.computeVertexNormals();
  const body = new THREE.Mesh(bg, new THREE.MeshLambertMaterial({ color: bodyCol, side: THREE.DoubleSide }));
  group.add(headMesh, body);
  // arc length table
  const cum = [0]; for (let i = 1; i < n; i++) cum.push(cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z));
  const len = cum[n - 1];
  const at = (d) => {
    d = clamp(d, 0, len); let i = 1; while (i < n - 1 && cum[i] < d) i++;
    const f = (d - cum[i - 1]) / ((cum[i] - cum[i - 1]) || 1), a = pts[i - 1], b = pts[i];
    const tx = b.x - a.x, tz = b.z - a.z;
    return { x: mix(a.x, b.x, f), z: mix(a.z, b.z, f), ang: Math.atan2(-tz, tx), tx, tz };
  };
  let sl = null;
  if (sleepers) {
    const k = Math.floor(len / every);
    sl = new THREE.InstancedMesh(new THREE.BoxGeometry(2.5, 0.14, 0.26), new THREE.MeshLambertMaterial({ color: sleeperCol }), k);
    const o = new THREE.Object3D();
    for (let i = 0; i < k; i++) {
      const p = at((i + 0.5) * every); o.position.set(p.x, y + 0.07, p.z);
      o.rotation.y = Math.atan2(-p.tx, -p.tz); o.updateMatrix(); sl.setMatrixAt(i, o.matrix);
    }
    group.add(sl);
  }
  scene.add(group);
  return { group, head: headMesh, body, sl, len, at };
}

/** A canvas texture drawn by `draw(g, w, h)`. */
export function textTex(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d"); draw(g, w, h);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  return tex;
}

/** Vertical planking for a wagon side, drawn into a canvas context. */
export function planks(g, w, h, { base = "#231f1a", gap = 46, seed = 1 } = {}) {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let x = 0, i = 0; x < w; x += gap, i++) {
    g.fillStyle = `rgba(255,240,215,${0.015 + 0.035 * rnd(i, seed)})`; g.fillRect(x + 2, 0, gap - 3, h);
    g.fillStyle = "rgba(0,0,0,.55)"; g.fillRect(x, 0, 2, h);
  }
  g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(0, 0, w, 10); g.fillRect(0, h - 12, w, 12);
}

/** A simple wagon. Local X runs along the track; y = 0 is the rail top. Textured faces are self-lit. */
export function makeWagon({ len = 8, wid = 2.7, h = 2.3, floor = 1.05, col = "#211e1a", roofCol = "#16140f", side = null,
  roof = null, frameCol = "#12110f", buffers = true, wheelCol = "#0d0d0c" } = {}) {
  const g = new THREE.Group();
  const lam = (c) => new THREE.MeshLambertMaterial({ color: c });
  const bas = (t) => new THREE.MeshBasicMaterial({ map: t });
  const mats = [lam(col), lam(col), roof ? bas(roof) : lam(roofCol), lam(frameCol), side ? bas(side) : lam(col), side ? bas(side) : lam(col)];
  const body = new THREE.Mesh(new THREE.BoxGeometry(len, h, wid), mats); body.position.y = floor + h / 2; g.add(body);
  const frame = new THREE.Mesh(new THREE.BoxGeometry(len + 0.1, 0.26, wid - 0.25), lam(frameCol)); frame.position.y = floor - 0.13; g.add(frame);
  const wg = new THREE.CylinderGeometry(0.46, 0.46, 0.13, 20); wg.rotateX(Math.PI / 2);
  const wheels = [];
  for (const x of [-len * 0.3, len * 0.3]) for (const z of [-0.72, 0.72]) {
    const w = new THREE.Mesh(wg, lam(wheelCol)); w.position.set(x, 0.46, z); g.add(w); wheels.push(w);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.022, 6, 24), new THREE.MeshBasicMaterial({ color: "#5c574d" }));
    rim.position.set(x, 0.46, z + Math.sign(z) * 0.07); g.add(rim);
  }
  if (buffers) {
    const sg = new THREE.CylinderGeometry(0.07, 0.07, 0.42, 10); sg.rotateZ(Math.PI / 2);
    const hg = new THREE.CylinderGeometry(0.22, 0.22, 0.06, 18); hg.rotateZ(Math.PI / 2);
    for (const e of [-1, 1]) for (const z of [-0.86, 0.86]) {
      const s = new THREE.Mesh(sg, lam("#2a2824")); s.position.set(e * (len / 2 + 0.21), floor - 0.08, z); g.add(s);
      const hd = new THREE.Mesh(hg, lam("#3a3732")); hd.position.set(e * (len / 2 + 0.45), floor - 0.08, z); g.add(hd);
    }
  }
  g.userData = { body, wheels, len, wid, h, floor };
  return g;
}

let _gt;
/** A soft lamp glow (additive sprite). */
export function glow(color = IVORY, size = 2, opacity = 1) {
  if (!_gt) {
    const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d");
    const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.12, "rgba(255,255,255,.75)");
    r.addColorStop(0.4, "rgba(255,255,255,.16)"); r.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = r; g.fillRect(0, 0, 128, 128); _gt = new THREE.CanvasTexture(c);
  }
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: _gt, color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  s.scale.setScalar(size);
  return s;
}

/** Drifting motes (caught in lamplight): call the returned function with t. */
export function motes(scene, { n = 500, box = [20, 6, 30], centre = [0, 3, 0], col = IVORY, size = 2.4, op = 0.5, speed = 0.25 } = {}) {
  const pos = new Float32Array(n * 3), geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: col, size, sizeAttenuation: false, transparent: true, opacity: op, depthWrite: false }));
  scene.add(pts);
  return (t) => {
    for (let i = 0; i < n; i++) {
      const fall = (rnd(i, 61) + t * speed * (0.03 + 0.05 * rnd(i, 62))) % 1;
      pos[i * 3] = centre[0] + (rnd(i, 63) - 0.5) * box[0] + 0.3 * Math.sin(t * 0.7 + i);
      pos[i * 3 + 1] = centre[1] + (0.5 - fall) * box[1];
      pos[i * 3 + 2] = centre[2] + (rnd(i, 64) - 0.5) * box[2] + 0.25 * Math.cos(t * 0.5 + i * 1.7);
    }
    geo.attributes.position.needsUpdate = true;
  };
}

/** Split text into word spans; words in `hot` get the class "hot". */
export function wordSpans(el, text, hot = []) {
  const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%]+$/g, "");
  const hs = new Set(hot.map(norm));
  el.innerHTML = text.split(/\s+/).filter(Boolean).map((w) => `<span class="${hs.has(norm(w)) ? "hot" : ""}">${w}</span>`).join(" ");
  return [...el.children];
}

let _spill;
/** A coach as seen from above: a roof, and window light spilling onto the ballast either side. X runs along the track. */
export function topCoach({ len = 8.4, wid = 2.8, h = 3.4, col = "#35322c", spill = 2.6, lampCol = IVORY } = {}) {
  if (!_spill) {
    const c = document.createElement("canvas"); c.width = 8; c.height = 64; const g = c.getContext("2d");
    const gr = g.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(1, "rgba(255,255,255,.85)");
    g.fillStyle = gr; g.fillRect(0, 0, 8, 64); _spill = new THREE.CanvasTexture(c);
  }
  const g = new THREE.Group();
  const roof = new THREE.Mesh(new THREE.BoxGeometry(len, h, wid), new THREE.MeshLambertMaterial({ color: col })); roof.position.y = h / 2 + 0.3; g.add(roof);
  const ridge = new THREE.Mesh(new THREE.BoxGeometry(len - 0.8, 0.1, 0.5), new THREE.MeshLambertMaterial({ color: "#1b1a17" })); ridge.position.y = h + 0.36; g.add(ridge);
  const spills = [-1, 1].map((s) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(len - 0.6, spill), new THREE.MeshBasicMaterial({ map: _spill, color: lampCol, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; m.rotation.z = s > 0 ? Math.PI : 0; m.position.set(0, 0.34, s * (wid / 2 + spill / 2)); g.add(m); return m;
  });
  const base = new THREE.Color(col);
  g.userData.lit = (k) => { spills.forEach((m) => { m.material.opacity = k; }); roof.material.color.copy(base).multiplyScalar(0.45 + 0.55 * k); };
  return g;
}
