// Designer E kit (Ep 5): the workshop wall and trays. Shared materials, canvas textures and text layout.
// World scale: with the camera at (0,0,DIST) and fov 30, 1 unit = 100 px on the z=0 plane.
import { THREE, makeStage, rnd } from "../stage.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export const P = { ink: "#0f0f0f", paper: "#f5f3ee", orange: "#f7931a", brass: "#f2c84b", muted: "#9b978d", line: "#2a2a28", red: "#ff5a4a" };
export const FOV = 30;
export const DIST = 5.4 / Math.tan(Math.PI / 12);
export const sx = (px) => (px - 960) / 100, sy = (py) => (540 - py) / 100;

export function stage({ bloom = [0.28, 0.6, 0.82], bg = "#0b0a09", shadows = true, env = 0.22 } = {}) {
  const s = makeStage({ fov: FOV, shift: 0, bloom });
  s.scene.background = new THREE.Color(bg);
  s.renderer.shadowMap.enabled = shadows; s.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const pm = new THREE.PMREMGenerator(s.renderer);
  s.scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  s.scene.environmentIntensity = env;
  s.camera.position.set(0, 0, DIST); s.camera.lookAt(0, 0, 0);
  return s;
}

/** The work lamp: a warm spot with soft shadow, plus a dim fill. */
export function workLamp(scene, { pos = [-4, 7, 11], target = [0, 0, 0], intensity = 3.4, angle = 0.62, penumbra = 0.85,
  color = "#ffdcae", fill = 0.55, shadow = true, map = 1536 } = {}) {
  const hemi = new THREE.HemisphereLight("#9a9284", "#17130f", fill); scene.add(hemi);
  const l = new THREE.SpotLight(color, intensity, 0, angle, penumbra, 0);
  l.position.set(...pos); l.target.position.set(...target); scene.add(l, l.target);
  if (shadow) { l.castShadow = true; l.shadow.mapSize.set(map, map); l.shadow.bias = -0.0006; l.shadow.normalBias = 0.02; l.shadow.radius = 5;
    l.shadow.camera.near = 2; l.shadow.camera.far = 60; }
  return { spot: l, hemi };
}

export function canvasTex(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d"); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

/** Stained wood: long grain streaks along x. */
export function woodTex(seed = 1, base = "#2a1d13", w = 1024, h = 512, light = "#5a3f26") {
  const t = canvasTex(w, h, (g) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 420; i++) {
      const y = rnd(i, seed) * h, a = 0.04 + rnd(i, seed + 1) * 0.12;
      g.strokeStyle = rnd(i, seed + 2) < 0.5 ? `rgba(0,0,0,${a * 1.6})` : light + Math.round(a * 255).toString(16).padStart(2, "0");
      g.lineWidth = 0.6 + rnd(i, seed + 3) * 2.4;
      g.beginPath(); g.moveTo(0, y);
      const amp = 2 + rnd(i, seed + 4) * 7, f = 0.004 + rnd(i, seed + 5) * 0.01, ph = rnd(i, seed + 6) * 6.28;
      for (let x = 0; x <= w; x += 32) g.lineTo(x, y + amp * Math.sin(x * f + ph));
      g.stroke();
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

/** Hardboard pegboard with a grid of holes: one hole every `cell` px of a 512 tile. */
export function pegTex(base = "#2b2118", cell = 64) {
  const t = canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(${rnd(i, 1) < 0.5 ? "0,0,0" : "120,95,70"},${0.03 + rnd(i, 2) * 0.05})`;
      g.fillRect(rnd(i, 3) * w, rnd(i, 4) * h, 1 + rnd(i, 5) * 3, 1 + rnd(i, 6) * 2); }
    for (let y = cell / 2; y < h; y += cell) for (let x = cell / 2; x < w; x += cell) {
      g.fillStyle = "rgba(255,220,170,0.10)"; g.beginPath(); g.arc(x, y + 1.6, 7.4, 0, 6.3); g.fill();
      g.fillStyle = "#050403"; g.beginPath(); g.arc(x, y, 6.6, 0, 6.3); g.fill();
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

export function pegWall(scene, { w = 44, h = 26, z = -0.6, base, cellUnits = 0.5 } = {}) {
  const t = pegTex(base); t.repeat.set(w / (cellUnits * 8), h / (cellUnits * 8));
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: 0.92, metalness: 0 }));
  m.position.z = z; m.receiveShadow = true; scene.add(m);
  return m;
}

/** A flat plate whose face is drawn with a canvas in screen-pixel units (100 px = 1 world unit). */
export function plate(wu, hu, draw, { ppu = 170, lit = true, glow = 0.3, rough = 0.85, alpha = false, metal = 0, soft = false } = {}) {
  const t = canvasTex(Math.round(wu * ppu), Math.round(hu * ppu), (g) => { g.scale(ppu / 100, ppu / 100); draw(g, wu * 100, hu * 100); });
  const mat = lit
    ? new THREE.MeshStandardMaterial({ map: t, roughness: rough, metalness: metal, emissive: "#ffffff", emissiveMap: t, emissiveIntensity: glow,
        transparent: false, alphaTest: alpha ? 0.5 : 0, side: THREE.DoubleSide })
    : new THREE.MeshBasicMaterial({ map: t, transparent: alpha || soft, alphaTest: alpha && !soft ? 0.5 : 0, side: THREE.DoubleSide, depthWrite: !soft });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(wu, hu), mat);
  m.userData.tex = t; m.userData.g = t.image.getContext("2d"); m.userData.ppu = ppu;
  return m;
}
/** Redraw a plate (for faces that change over time). */
export function redraw(m, draw) {
  const g = m.userData.g, c = m.userData.tex.image, k = m.userData.ppu / 100;
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); g.scale(k, k);
  draw(g, c.width / k, c.height / k); m.userData.tex.needsUpdate = true;
}

// ---- text layout -------------------------------------------------------------------------------
export const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%]+$/g, "");
export function font(g, size, fam = "TBPTwelve", weight = "") { g.font = `${weight} ${size}px ${fam}`.trim(); }
export function wrap(g, text, maxW, hotList = []) {
  const hot = new Set(hotList.map(norm)), sp = g.measureText(" ").width;
  const lines = []; let cur = [], x = 0, n = 0;
  for (const w of text.split(/\s+/).filter(Boolean)) {
    const ww = g.measureText(w).width;
    if (cur.length && x + ww > maxW) { lines.push({ words: cur, w: x - sp }); cur = []; x = 0; }
    cur.push({ t: w, x, w: ww, hot: hot.has(norm(w)), n: n++ }); x += ww + sp;
  }
  if (cur.length) lines.push({ words: cur, w: x - sp });
  return lines;
}
/** Largest size (from `start` down to `min`) at which `text` wraps into at most `maxLines` lines. */
export function fit(g, text, maxW, maxLines, start, min = 40, fam = "TBPTwelve", hot = [], weight = "") {
  for (let s = start; s >= min; s -= 2) {
    font(g, s, fam, weight); const lines = wrap(g, text, maxW, hot);
    if (lines.length <= maxLines && lines.every((l) => l.w <= maxW)) return { size: s, lines };
  }
  font(g, min, fam, weight); return { size: min, lines: wrap(g, text, maxW, hot) };
}
export function drawLines(g, lines, x, y, lh, { color = P.paper, hotColor = P.orange, align = "left", each } = {}) {
  g.textBaseline = "alphabetic"; g.textAlign = "left";
  lines.forEach((ln, i) => {
    const ox = align === "center" ? x - ln.w / 2 : align === "right" ? x - ln.w : x;
    for (const wd of ln.words) {
      g.fillStyle = wd.hot ? hotColor : color;
      if (each) each(wd, ox + wd.x, y + i * lh, i); else g.fillText(wd.t, ox + wd.x, y + i * lh);
    }
  });
}
/** Faint paper/card fibre noise over a rect. */
export function grain(g, w, h, n = 900, seed = 3, tone = "255,240,210", amax = 0.05) {
  for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${rnd(i, seed) < 0.5 ? "0,0,0" : tone},${rnd(i, seed + 1) * amax})`;
    g.fillRect(rnd(i, seed + 2) * w, rnd(i, seed + 3) * h, 2 + rnd(i, seed + 4) * 22, 1 + rnd(i, seed + 5) * 1.5); }
}
export function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }

// ---- materials and small parts -----------------------------------------------------------------
export const mats = () => ({
  brass: new THREE.MeshStandardMaterial({ color: "#d9ad3c", metalness: 0.85, roughness: 0.32, emissive: "#3a2a06", emissiveIntensity: 0.6 }),
  steel: new THREE.MeshStandardMaterial({ color: "#9a9890", metalness: 0.9, roughness: 0.36, emissive: "#1c1b19", emissiveIntensity: 0.5 }),
  iron: new THREE.MeshStandardMaterial({ color: "#2c2b29", metalness: 0.6, roughness: 0.55 }),
  orange: new THREE.MeshStandardMaterial({ color: "#f7931a", metalness: 0.2, roughness: 0.5, emissive: "#f7931a", emissiveIntensity: 0.35 }),
  string: new THREE.MeshStandardMaterial({ color: "#b9a988", roughness: 1 }),
  wood: (seed = 1, base, light) => new THREE.MeshStandardMaterial({ map: woodTex(seed, base, 1024, 512, light), roughness: 0.78 }),
});

export function gearGeo(r = 1, teeth = 12, depth = 0.2, hole = 0.28, tooth = 0.18) {
  const s = new THREE.Shape(), n = teeth * 4;
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2, k = i % 4, rr_ = k === 1 || k === 2 ? r : r - tooth * r;
    const x = Math.cos(a) * rr_, y = Math.sin(a) * rr_; if (i === 0) s.moveTo(x, y); else s.lineTo(x, y);
  }
  const h = new THREE.Path(); h.absarc(0, 0, hole * r, 0, Math.PI * 2, true); s.holes.push(h);
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: 0.012 * r, bevelThickness: 0.012 * r, bevelSegments: 1, curveSegments: 20 });
  g.translate(0, 0, -depth / 2); return g;
}
export function hexGeo(r = 0.5, depth = 0.3, hole = 0.5) {
  const s = new THREE.Shape();
  for (let i = 0; i <= 6; i++) { const a = (i / 6) * Math.PI * 2; i ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(r, 0); }
  if (hole) { const h = new THREE.Path(); h.absarc(0, 0, hole * r, 0, Math.PI * 2, true); s.holes.push(h); }
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: 0.03 * r, bevelThickness: 0.03 * r, bevelSegments: 1, curveSegments: 18 });
  g.translate(0, 0, -depth / 2); return g;
}
export function springGeo(r = 0.4, len = 1.6, turns = 7, wire = 0.05) {
  const pts = []; for (let i = 0; i <= turns * 16; i++) { const a = (i / 16) * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * r, -len * i / (turns * 16), Math.sin(a) * r)); }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), turns * 24, wire, 6);
}
/** A thin rod between two points (string, wire, peg). */
export function rod(a, b, r, mat) {
  const d = new THREE.Vector3().subVectors(b, a), m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 8), mat);
  m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return m;
}
export function shadowAll(o, cast = true, receive = true) { o.traverse((m) => { if (m.isMesh) { m.castShadow = cast; m.receiveShadow = receive; } }); return o; }
