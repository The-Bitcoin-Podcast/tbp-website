// Family E kit (Ep 4): what got built and what was abandoned. Streets, hoardings, scaffolds, signs.
// Helpers only: dawn sky, canvas textures, sign panels, scaffold tubes, weeds, motes, text fitting.
import { THREE, clamp, ease, easeOut, easeIn, rnd, makeStage, ready } from "../stage.js";
export { THREE, clamp, ease, easeOut, easeIn, rnd, ready };

export const P = { ink: "#0f0f0f", paper: "#f5f3ee", orange: "#f7931a", magenta: "#ff6fb5", muted: "#9b978d", line: "#2a2a28", red: "#ff5a4a" };
export const lerp = (a, b, p) => a + (b - a) * p;
export const TW = (px) => `${px}px TBPTwelve`;
export const CUT = (px) => `${px}px TBPTwelveCut`;
export const MONO = (px, w = 500) => `${w} ${px}px JetBrainsMono`;
export const INT = (px, w = 800) => `${w} ${px}px InterTight`;
export const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%]+$/g, "");

export async function fonts() {
  await Promise.all(["64px TBPTwelve", "64px TBPTwelveCut", "800 64px InterTight", "700 64px InterTight", "500 26px JetBrainsMono", "700 26px JetBrainsMono"]
    .map((f) => document.fonts.load(f)));
}

/** Pre-dawn sky: ink above, a low band of magenta with an orange core at the horizon. */
export function skyTex({ hy = 0.62, gx = 0.7, k = 1, glow = "255,111,181", core = "247,147,26", stars = 90 } = {}) {
  const w = 960, h = 540, c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d");
  g.fillStyle = "#0c0c0d"; g.fillRect(0, 0, w, h);
  let r = g.createLinearGradient(0, 0, 0, h);
  r.addColorStop(0, `rgba(${glow},0)`); r.addColorStop(Math.max(0, hy - 0.42), `rgba(${glow},0)`);
  r.addColorStop(hy, `rgba(${glow},${0.2 * k})`); r.addColorStop(Math.min(1, hy + 0.12), `rgba(${glow},${0.05 * k})`); r.addColorStop(1, `rgba(${glow},0)`);
  g.fillStyle = r; g.fillRect(0, 0, w, h);
  r = g.createRadialGradient(w * gx, h * hy, 0, w * gx, h * hy, w * 0.42);
  r.addColorStop(0, `rgba(${core},${0.3 * k})`); r.addColorStop(1, `rgba(${core},0)`);
  g.save(); g.translate(0, h * hy); g.scale(1, 0.45); g.translate(0, -h * hy); g.fillStyle = r; g.fillRect(0, -h, w, h * 4); g.restore();
  for (let i = 0; i < stars; i++) { const y = rnd(i, 71) * h * (hy - 0.15); g.fillStyle = `rgba(245,243,238,${0.15 + 0.35 * rnd(i, 72)})`; g.fillRect(rnd(i, 70) * w, y, 1.2, 1.2); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function stage({ fov = 35, bloom = [0.35, 0.5, 0.8], sky = {}, fog = null, shadows = false } = {}) {
  const s = makeStage({ fov, shift: 0, bloom });
  s.renderer.toneMapping = THREE.NeutralToneMapping;
  s.scene.background = skyTex(sky);
  if (fog) s.scene.fog = new THREE.Fog("#0e0e0f", fog[0], fog[1]);
  if (shadows) { s.renderer.shadowMap.enabled = true; s.renderer.shadowMap.type = THREE.PCFSoftShadowMap; }
  return s;
}

export function lights(scene, { amb = 0.55, sky = "#8a8494", gnd = "#2a221c", key = [6, 12, 10], keyI = 1.3, keyColor = "#ffd9b0", shadow = 0 } = {}) {
  scene.add(new THREE.HemisphereLight(sky, gnd, amb));
  const d = new THREE.DirectionalLight(keyColor, keyI); d.position.set(...key); scene.add(d); scene.add(d.target);
  if (shadow) {
    d.castShadow = true; d.shadow.mapSize.set(2048, 2048);
    const c = d.shadow.camera; c.left = -shadow; c.right = shadow; c.top = shadow; c.bottom = -shadow; c.near = 0.5; c.far = 80; d.shadow.bias = -0.0015;
  }
  return d;
}

export function tex(w, h, draw, { aniso = 8 } = {}) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d"); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso;
  t.userData = { c, g, redraw(fn) { fn(g, w, h); t.needsUpdate = true; } };
  return t;
}

export function fitPx(g, text, font, maxW, maxPx) {
  g.font = font(maxPx); const w = g.measureText(text).width;
  return w > maxW ? Math.floor(maxPx * maxW / w) : maxPx;
}
/** Draw one line word by word (hot words lit). Returns its width. align: left | center | right. */
export function line(g, text, x, y, font, px, { color = P.paper, hot = [], hotColor = P.orange, align = "left", ls = 0 } = {}) {
  g.font = font(px); g.letterSpacing = `${ls}px`; g.textBaseline = "alphabetic"; g.textAlign = "left";
  const hs = new Set(hot.map(norm)), words = text.split(" "), sp = g.measureText(" ").width;
  const ws = words.map((w) => g.measureText(w).width), total = ws.reduce((a, b) => a + b, 0) + sp * (words.length - 1);
  let cx = align === "center" ? x - total / 2 : align === "right" ? x - total : x;
  words.forEach((w, i) => { g.fillStyle = hs.has(norm(w)) ? hotColor : color; g.fillText(w, cx, y); cx += ws[i] + sp; });
  g.letterSpacing = "0px";
  return total;
}

/** Speckle and streak grime over a painted surface. */
export function grime(g, w, h, n = 900, a = 0.08, k = 0) {
  for (let i = 0; i < n; i++) {
    g.fillStyle = rnd(i, k + 1) > 0.5 ? `rgba(0,0,0,${a * (0.5 + rnd(i, k + 2))})` : `rgba(255,255,255,${a * 0.5 * rnd(i, k + 3)})`;
    const s = 1 + rnd(i, k + 4) * 5; g.fillRect(rnd(i, k + 5) * w, rnd(i, k + 6) * h, s, s * (1 + rnd(i, k + 7) * 8));
  }
}
export function plywood(g, w, h, base = "#3a3128", k = 0, sheets = 3) {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) {
    g.strokeStyle = `rgba(${rnd(i, k + 9) > 0.5 ? "0,0,0" : "255,220,170"},${0.03 + 0.06 * rnd(i, k + 10)})`; g.lineWidth = 1 + rnd(i, k + 11) * 3;
    const y = rnd(i, k + 12) * h, x = rnd(i, k + 13) * w, l = 80 + rnd(i, k + 14) * w * 0.4;
    g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + l * 0.3, y + 6 * (rnd(i, k + 15) - 0.5), x + l * 0.6, y + 10 * (rnd(i, k + 16) - 0.5), x + l, y + 4 * (rnd(i, k + 17) - 0.5)); g.stroke();
  }
  g.fillStyle = "rgba(0,0,0,.5)"; for (let i = 1; i < sheets; i++) g.fillRect(i * w / sheets - 2, 0, 4, h);
  grime(g, w, h, 500, 0.06, k + 20);
}
export function shutterTex(base = "#2b2b2a", k = 0, slats = 22) {
  return tex(512, 512, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let i = 0; i < slats; i++) {
      const y = i * h / slats, sh = h / slats, r = g.createLinearGradient(0, y, 0, y + sh);
      r.addColorStop(0, "rgba(255,255,255,.10)"); r.addColorStop(0.45, "rgba(255,255,255,0)"); r.addColorStop(0.8, "rgba(0,0,0,.28)"); r.addColorStop(1, "rgba(0,0,0,.6)");
      g.fillStyle = r; g.fillRect(0, y, w, sh);
    }
    grime(g, w, h, 500, 0.07, k);
  });
}
export function pavingTex(k = 0, base = "#1b1a19", n = 8) {
  const t = tex(1024, 1024, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    const s = w / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const v = 18 + Math.floor(rnd(i * n + j, k) * 14); g.fillStyle = `rgb(${v + 4},${v + 2},${v})`;
      g.fillRect(i * s + 2 + (j % 2) * s * 0.5 - (j % 2 ? s : 0) * 0, j * s + 2, s - 4, s - 4);
    }
    grime(g, w, h, 1400, 0.09, k + 3);
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}

export const signMat = (map, glow = 0.55, extra = {}) => new THREE.MeshStandardMaterial({ map, emissive: "#ffffff", emissiveMap: map, emissiveIntensity: glow, roughness: 0.85, metalness: 0, ...extra });
/** A board with a printed front face (+z). */
export function panel(w, h, map, { d = 0.1, edge = "#171716", glow = 0.55, back = null } = {}) {
  const e = new THREE.MeshStandardMaterial({ color: edge, roughness: 0.9 });
  const front = map.isMaterial ? map : signMat(map, glow);
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [e, e, e, e, front, back || e]);
  return m;
}
export function box(w, h, d, color = "#1a1a19", opts = {}) {
  return new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color, roughness: 0.9, ...opts }));
}
export function ground(scene, { size = 240, color = "#151413", map = null, rep = 30, y = 0 } = {}) {
  if (map) map.repeat.set(rep, rep);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshStandardMaterial({ color: map ? "#ffffff" : color, map, roughness: 1 }));
  m.rotation.x = -Math.PI / 2; m.position.y = y; m.receiveShadow = true; scene.add(m); return m;
}

/** Tubes between point pairs as one instanced mesh (scaffold poles, posts, cables). */
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _up = new THREE.Vector3(0, 1, 0), _s = new THREE.Vector3(), _d = new THREE.Vector3();
export function tubes(pairs, { r = 0.05, color = "#6d6a64", metal = 0.5, seg = 6 } = {}) {
  const mesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 1, seg), new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: metal }), pairs.length);
  pairs.forEach((p, i) => {
    _a.set(...p[0]); _b.set(...p[1]); _d.subVectors(_b, _a); const l = _d.length();
    _q.setFromUnitVectors(_up, _d.normalize()); const rr = p[2] || r;
    _m.compose(_a.clone().add(_b).multiplyScalar(0.5), _q, _s.set(rr, l, rr)); mesh.setMatrixAt(i, _m);
  });
  mesh.instanceMatrix.needsUpdate = true; return mesh;
}
/** Tube-and-fitting scaffold: bays along x, lifts up y, one bay deep in z. Origin at the front-left foot. */
export function scaffoldPairs({ bays = 3, lifts = 4, bw = 2.2, lh = 2, depth = 1.2, braces = true, k = 0 } = {}) {
  const out = [], H = lifts * lh + 0.6;
  for (let i = 0; i <= bays; i++) for (const z of [0, -depth]) out.push([[i * bw, 0, z], [i * bw, H, z]]);
  for (let j = 1; j <= lifts; j++) {
    for (const z of [0, -depth]) out.push([[-0.25, j * lh, z], [bays * bw + 0.25, j * lh, z]]);
    for (let i = 0; i <= bays; i++) out.push([[i * bw, j * lh, 0.2], [i * bw, j * lh, -depth - 0.2]]);
  }
  if (braces) for (let j = 0; j < lifts; j++) for (let i = 0; i < bays; i++) if (rnd(i * 7 + j, k + 31) > 0.45)
    out.push((i + j) % 2 ? [[i * bw, j * lh, 0.06], [(i + 1) * bw, (j + 1) * lh, 0.06]] : [[(i + 1) * bw, j * lh, 0.06], [i * bw, (j + 1) * lh, 0.06]]);
  return out;
}

/** Weeds: clumps of thin blades that sway. spots = [[x, z, count, height, spread]]. Returns update(t). */
export function weeds(scene, spots, { y = 0, color = "#55603f", color2 = "#7a7550" } = {}) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array([-0.5, 0, 0, 0.5, 0, 0, 0.1, 0.55, 0, -0.5, 0, 0, 0.1, 0.55, 0, 0, 1, 0]), 3));
  geo.computeVertexNormals();
  const items = [];
  spots.forEach(([x, z, n, h = 0.6, sp = 0.3], si) => { for (let i = 0; i < n; i++) items.push({ x: x + (rnd(i, si * 13 + 1) - 0.5) * sp * 2, z: z + (rnd(i, si * 13 + 2) - 0.5) * sp, h: h * (0.45 + 0.75 * rnd(i, si * 13 + 3)), a: (rnd(i, si * 13 + 4) - 0.5) * 0.9, ph: rnd(i, si * 13 + 5) * 6.28, ry: (rnd(i, si * 13 + 6) - 0.5) * 1.2 }); });
  const mesh = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 1, side: THREE.DoubleSide }), items.length);
  const c1 = new THREE.Color(color), c2 = new THREE.Color(color2), e = new THREE.Euler();
  items.forEach((it, i) => mesh.setColorAt(i, c1.clone().lerp(c2, rnd(i, 99))));
  scene.add(mesh);
  return (t) => {
    items.forEach((it, i) => {
      e.set(0, it.ry, it.a + 0.12 * Math.sin(t * 1.3 + it.ph) + 0.05 * Math.sin(t * 2.9 + it.ph * 2));
      _m.compose(_a.set(it.x, y, it.z), _q.setFromEuler(e), _s.set(0.07 + it.h * 0.06, it.h, 1)); mesh.setMatrixAt(i, _m);
    });
    mesh.instanceMatrix.needsUpdate = true;
  };
}

/** Drifting dust in a box around `at`. Returns update(t). */
export function motes(scene, { n = 260, box: bx = [26, 12, 14], at = [0, 5, 0], size = 0.06, color = "#b9ab95", opacity = 0.55, wind = [0.25, 0.05, 0] } = {}) {
  const pos = new Float32Array(n * 3), geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color, size, transparent: true, opacity, depthWrite: false })); pts.frustumCulled = false; scene.add(pts);
  const wrap = (v, s) => ((v % s) + s) % s - s / 2;
  return (t) => {
    for (let i = 0; i < n; i++) {
      pos[i * 3] = at[0] + wrap(rnd(i, 41) * bx[0] + t * (wind[0] + 0.2 * rnd(i, 44)) + 0.3 * Math.sin(t * 0.7 + i), bx[0]);
      pos[i * 3 + 1] = at[1] + wrap(rnd(i, 42) * bx[1] + t * (wind[1] + 0.08 * rnd(i, 45)) + 0.2 * Math.sin(t * 0.9 + i * 1.7), bx[1]);
      pos[i * 3 + 2] = at[2] + wrap(rnd(i, 43) * bx[2] + t * wind[2], bx[2]);
    }
    geo.attributes.position.needsUpdate = true;
  };
}

/** Small HTML label (kicker / attribution) fixed on screen. */
export function label(text, { x = 120, y = 96, px = 26, color = P.orange, font = "JetBrainsMono", weight = 500, right = false } = {}) {
  const el = document.createElement("div"); el.textContent = text;
  el.style.cssText = `position:absolute;${right ? "right" : "left"}:${x}px;top:${y}px;font:${weight} ${px}px ${font};letter-spacing:.06em;text-transform:uppercase;color:${color};opacity:0;text-shadow:0 2px 14px rgba(0,0,0,.9);white-space:nowrap`;
  document.body.appendChild(el); return el;
}

/** Deterministic lamp flicker settling to 1 between t0 and t1. */
export function flicker(t, t0, t1) {
  if (t <= t0) return 0; if (t >= t1) return 1;
  const p = (t - t0) / (t1 - t0), n = Math.floor(t * 24);
  return rnd(n, 5) < p * 0.9 + 0.1 ? 0.55 + 0.45 * p : 0.08;
}
export function look(camera, pos, at, roll = 0) { camera.position.set(...pos); camera.up.set(Math.sin(roll), Math.cos(roll), 0); camera.lookAt(...at); }
