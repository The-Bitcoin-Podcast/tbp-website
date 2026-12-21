// Ep 3, family A: the war-room table. A dark room, one hanging lamp, a campaign chart on a table,
// model pieces, flags, pins and string. Scenes build on this; nothing here is shared with other families.
import { THREE, C, clamp, ease, easeOut, easeIn, rnd, makeStage, show, pin, ready } from "../stage.js";
export { THREE, C, clamp, ease, easeOut, easeIn, rnd, show, pin, ready };

export const HEX = { ink: "#0f0f0f", paper: "#f5f3ee", orange: "#f7931a", green: "#7fe3a0", muted: "#9b978d", line: "#2a2a28", red: "#ff5a4a" };
export const PIECE = { paper: "#d9d4c6", orange: "#f7931a", green: "#7fe3a0", muted: "#7d7a72", ink: "#2b2a27" };
export const mix = (a, b, p) => a + (b - a) * p;
export const bounce = (p) => { p = clamp(p); return 1 - Math.pow(1 - p, 3) * Math.cos(p * Math.PI * 2.2); };

export async function fonts() {
  await Promise.all(["800 84px InterTight", "600 32px Inter", "500 26px JetBrainsMono", "64px TBPTwelve", "64px TBPTwelveCut"]
    .map((f) => document.fonts.load(f)));
}

const css = document.createElement("style");
css.textContent = `
#vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 46%,rgba(0,0,0,0) 48%,rgba(0,0,0,.6) 100%)}
.k{position:absolute;left:120px;top:84px;font:500 26px JetBrainsMono;letter-spacing:.08em;text-transform:uppercase;color:#f7931a;opacity:0;white-space:nowrap;text-shadow:0 2px 14px #000}
.t12{font-family:TBPTwelve;color:#f5f3ee;text-shadow:0 3px 26px rgba(0,0,0,.85)}
.hot{color:#f7931a}
.abs{position:absolute;white-space:nowrap}
`;
document.head.appendChild(css);

/** Canvas + texture pair. */
export function canvasTex(w, h) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d");
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  return { c, g, tex };
}
/** Set the largest font (<= max px) at which `text` fits `maxW`; returns the size. */
export function fit(g, text, family, weight, maxW, max) {
  g.font = `${weight} ${max}px ${family}`;
  const w = g.measureText(text).width;
  const s = w > maxW ? Math.floor(max * maxW / w) : max;
  g.font = `${weight} ${s}px ${family}`;
  return s;
}
/** Draw words left to right from x, colouring hot ones; returns end x. (font already set) */
export function words(g, text, x, y, hot = [], base = HEX.paper, hotc = HEX.orange) {
  const sp = g.measureText(" ").width;
  for (const w of text.split(" ")) {
    g.fillStyle = hot.includes(w) ? hotc : base;
    g.fillText(w, x, y); x += g.measureText(w).width + sp;
  }
  return x;
}
/** A closed wobbly outline: n points of radius multipliers around 1. */
export function blob(seed, n = 72, wob = 0.16) {
  const a = [];
  for (let i = 0; i < n; i++) {
    const th = i / n * Math.PI * 2;
    a.push(1 + wob * Math.sin(3 * th + rnd(seed, 1) * 6.28) + wob * 0.6 * Math.sin(5 * th + rnd(seed, 2) * 6.28)
      + wob * 0.3 * Math.sin(8 * th + rnd(seed, 3) * 6.28));
  }
  return a;
}

function drawMap(g, S, seed) {
  g.fillStyle = "#1a211c"; g.fillRect(0, 0, S, S);
  for (let i = 0; i < 700; i++) {
    const x = rnd(i, seed) * S, y = rnd(i, seed + 1) * S, r = 20 + rnd(i, seed + 2) * 130;
    g.fillStyle = rnd(i, seed + 3) > 0.5 ? "rgba(255,255,255,0.016)" : "rgba(0,0,0,0.03)";
    g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  }
  const cell = S / 24;
  g.strokeStyle = "rgba(127,227,160,0.11)"; g.lineWidth = 1.5; g.beginPath();
  for (let k = 0; k <= 24; k++) { g.moveTo(k * cell, 0); g.lineTo(k * cell, S); g.moveTo(0, k * cell); g.lineTo(S, k * cell); }
  g.stroke();
  g.strokeStyle = "rgba(127,227,160,0.2)"; g.lineWidth = 2.5; g.beginPath();
  for (let k = 0; k <= 24; k += 4) { g.moveTo(k * cell, 0); g.lineTo(k * cell, S); g.moveTo(0, k * cell); g.lineTo(S, k * cell); }
  g.stroke();
  // contour rings
  for (let c = 0; c < 10; c++) {
    const cx = rnd(c, seed + 5) * S, cy = rnd(c, seed + 6) * S, R0 = S * (0.07 + 0.11 * rnd(c, seed + 7)), b = blob(c * 7 + seed, 90, 0.14);
    for (let l = 0; l < 5; l++) {
      g.strokeStyle = `rgba(245,243,238,${0.17 - l * 0.02})`; g.lineWidth = 2; g.beginPath();
      for (let i = 0; i <= 90; i++) {
        const th = i / 90 * Math.PI * 2, r = R0 * (1 - l * 0.19) * b[i % 90];
        g[i ? "lineTo" : "moveTo"](cx + r * Math.cos(th), cy + r * Math.sin(th));
      }
      g.stroke();
    }
  }
  // dashed routes
  g.setLineDash([18, 14]); g.strokeStyle = "rgba(247,147,26,0.22)"; g.lineWidth = 3;
  for (let c = 0; c < 4; c++) {
    g.beginPath(); let x = rnd(c, seed + 9) * S, y = 0;
    g.moveTo(x, y);
    for (let i = 1; i <= 12; i++) { x += (rnd(c * 13 + i, seed + 10) - 0.5) * S * 0.16; y = i / 12 * S; g.lineTo(x, y); }
    g.stroke();
  }
  g.setLineDash([]);
  // frame and ticks
  g.strokeStyle = "rgba(127,227,160,0.55)"; g.lineWidth = 6; g.strokeRect(36, 36, S - 72, S - 72);
  g.lineWidth = 2; g.strokeRect(58, 58, S - 116, S - 116);
  g.beginPath();
  for (let k = 0; k <= 96; k++) {
    const p = 58 + k / 96 * (S - 116), L = k % 4 ? 10 : 22;
    g.moveTo(p, 58); g.lineTo(p, 58 + L); g.moveTo(p, S - 58); g.lineTo(p, S - 58 - L);
    g.moveTo(58, p); g.lineTo(58 + L, p); g.moveTo(S - 58, p); g.lineTo(S - 58 - L, p);
  }
  g.stroke();
}

/** The room: stage, dark backdrop, table, chart, hanging lamp (spot + shade), floating motes. */
export function warRoom({ fov = 38, bloom = [0.3, 0.5, 0.7], mapSize = 24, mapRes = 2048, mapSeed = 1, mapDraw = null,
  lamp = [0, 10, 0], power = 1, angle = 0.62, penumbra = 0.8, ambient = 0.5, shade = true, fog = [22, 70], motes = 260 } = {}) {
  const st = makeStage({ fov, shift: 0, bloom });
  const { renderer, scene, camera } = st;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const bg = canvasTex(64, 512);
  const gr = bg.g.createLinearGradient(0, 0, 0, 512);
  gr.addColorStop(0, "#070807"); gr.addColorStop(0.55, "#0c0f0d"); gr.addColorStop(1, "#090a09");
  bg.g.fillStyle = gr; bg.g.fillRect(0, 0, 64, 512);
  scene.background = bg.tex;
  scene.fog = new THREE.Fog(0x0a0c0b, fog[0], fog[1]);
  const vig = document.createElement("div"); vig.id = "vig"; renderer.domElement.after(vig);

  const table = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), new THREE.MeshStandardMaterial({ color: "#191511", roughness: 0.75 }));
  table.rotation.x = -Math.PI / 2; table.position.y = -0.02; table.receiveShadow = true; scene.add(table);
  const mt = canvasTex(mapRes, mapRes);
  drawMap(mt.g, mapRes, mapSeed);
  if (mapDraw) mapDraw(mt.g, mapRes, (x) => (x / mapSize + 0.5) * mapRes, mapRes / mapSize);
  const map = new THREE.Mesh(new THREE.PlaneGeometry(mapSize, mapSize), new THREE.MeshStandardMaterial({ map: mt.tex, roughness: 0.92 }));
  map.rotation.x = -Math.PI / 2; map.receiveShadow = true; scene.add(map);

  scene.add(new THREE.HemisphereLight("#b9d8c4", "#2a2016", ambient));
  const d = lamp[1];
  const light = new THREE.SpotLight("#ffe3bd", 3.3 * d * d * power, 0, angle, penumbra, 2);
  light.position.set(...lamp); light.target.position.set(lamp[0], 0, lamp[2]);
  light.castShadow = true; light.shadow.mapSize.set(1536, 1536); light.shadow.bias = -0.0006; light.shadow.radius = 5;
  scene.add(light, light.target);
  const sh = new THREE.Group();
  const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 1.25, 0.85, 40, 1, true),
    new THREE.MeshStandardMaterial({ color: "#23302a", roughness: 0.5, metalness: 0.6, side: THREE.DoubleSide, emissive: "#ffcf96", emissiveIntensity: 0.12 }));
  cone.position.y = 0.3;
  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 30, 6), new THREE.MeshBasicMaterial({ color: "#050505" }));
  cord.position.y = 15.7;
  sh.add(cone, cord); sh.position.set(...lamp); sh.visible = shade; scene.add(sh);
  const base = d * d * 3.3 * power;
  const lampApi = {
    light, shade: sh,
    /** Move the lamp (x,z) and where it points (tx,tz); k scales brightness. */
    set(x, z, tx = x, tz = z, k = 1) {
      light.position.set(x, d, z); light.target.position.set(tx, 0, tz); sh.position.set(x, d, z);
      sh.rotation.z = Math.atan2(tx - x, d) * -1; sh.rotation.x = Math.atan2(tz - z, d);
      light.intensity = base * k;
    },
  };

  // motes drifting in the lamp light
  const N = motes, mp = new Float32Array(N * 3), mg = new THREE.BufferGeometry();
  mg.setAttribute("position", new THREE.BufferAttribute(mp, 3));
  const mc = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { const b = Math.pow(1 - rnd(i, 21) * 0.92, 2) * (0.35 + 0.65 * rnd(i, 26)); mc.set([b, b * 0.9, b * 0.75], i * 3); }
  mg.setAttribute("color", new THREE.BufferAttribute(mc, 3));
  const mpts = new THREE.Points(mg, new THREE.PointsMaterial({ vertexColors: true, size: 0.04, transparent: true, opacity: 0.5,
    blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  mpts.frustumCulled = false; scene.add(mpts);
  function update(t) {
    const lx = light.target.position.x, lz = light.target.position.z;
    for (let i = 0; i < N; i++) {
      const r = 0.4 + rnd(i, 21) * 5, a = rnd(i, 22) * 6.283 + t * (0.05 + 0.1 * rnd(i, 23));
      const y = ((rnd(i, 24) * 5 + t * (0.05 + 0.12 * rnd(i, 25))) % 5) + 0.2;
      mp[i * 3] = lx + r * Math.cos(a) + 0.2 * Math.sin(t * 0.7 + i);
      mp[i * 3 + 1] = y; mp[i * 3 + 2] = lz + r * Math.sin(a);
    }
    mg.attributes.position.needsUpdate = true;
  }
  return { ...st, table, map, lamp: lampApi, update };
}

/** Camera straight down over (x,z) from height h; roll turns the picture. */
export function topDown(camera, x, h, z, roll = 0) {
  camera.position.set(x, h, z); camera.up.set(Math.sin(roll), 0, -Math.cos(roll)); camera.lookAt(x, 0, z);
}

/** Turned wooden model pieces. */
export function pieceGeo(kind = "pawn") {
  const p = kind === "pawn"
    ? [[0, 0], [0.3, 0], [0.32, 0.05], [0.26, 0.1], [0.14, 0.18], [0.1, 0.42], [0.16, 0.5], [0.1, 0.54], [0.17, 0.62], [0.2, 0.72], [0.17, 0.82], [0.1, 0.89], [0, 0.92]]
    : [[0, 0], [0.42, 0], [0.45, 0.07], [0.36, 0.15], [0.2, 0.28], [0.14, 0.9], [0.24, 1.0], [0.16, 1.06], [0.2, 1.15], [0.3, 1.45], [0.26, 1.52], [0.12, 1.58], [0.1, 1.7], [0.17, 1.8], [0.1, 1.9], [0, 1.93]];
  return new THREE.LatheGeometry(p.map((q) => new THREE.Vector2(q[0], q[1])), kind === "pawn" ? 24 : 48);
}
export function army(scene, n, color, { geo = pieceGeo(), rough = 0.42 } = {}) {
  const m = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: rough, metalness: 0.05 }), n);
  m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false;
  const d = new THREE.Object3D(), col = new THREE.Color(color);
  for (let i = 0; i < n; i++) m.setColorAt(i, col);
  m.tint = (i, c) => { m.setColorAt(i, col.set(c)); m.instanceColor.needsUpdate = true; };
  m.put = (i, x, z, { y = 0, s = 1, ry = 0, rz = 0, rx = 0 } = {}) => {
    d.position.set(x, y, z); d.rotation.set(rx, ry, rz); d.scale.setScalar(s); d.updateMatrix(); m.setMatrixAt(i, d.matrix);
  };
  m.done = () => { m.instanceMatrix.needsUpdate = true; };
  scene.add(m);
  return m;
}

/** A thin rod (string, rule, pole) you can span between two points. */
export function rod(scene, color, r = 0.02, glow = 0) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 8),
    new THREE.MeshStandardMaterial({ color, roughness: 0.6, emissive: color, emissiveIntensity: glow }));
  m.castShadow = true; scene.add(m);
  const a = new THREE.Vector3(), b = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), dir = new THREE.Vector3();
  m.span = (p, q) => {
    a.set(...p); b.set(...q); dir.subVectors(b, a); const L = Math.max(dir.length(), 1e-4);
    m.position.addVectors(a, b).multiplyScalar(0.5); m.scale.set(1, L, 1); m.quaternion.setFromUnitVectors(up, dir.normalize());
  };
  return m;
}
/** A map pin: needle and round head. */
export function mapPin(scene, color = HEX.red, s = 1) {
  const g = new THREE.Group();
  const n = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.004, 0.55, 6), new THREE.MeshStandardMaterial({ color: "#8d8d8d", metalness: 0.8, roughness: 0.3 }));
  n.position.y = 0.275;
  const h = new THREE.Mesh(new THREE.SphereGeometry(0.1, 20, 14), new THREE.MeshStandardMaterial({ color, roughness: 0.3, emissive: color, emissiveIntensity: 0.15 }));
  h.position.y = 0.58; h.castShadow = true; n.castShadow = true;
  g.add(n, h); g.scale.setScalar(s); scene.add(g);
  return g;
}
/** A flag on a pole; cloth flies toward +x. wave(t, unfurl) each frame. */
export function flag(scene, { h = 4, w = 3, ht = 1.6, tex = null, color = "#ffffff", amp = 0.1 } = {}) {
  const g = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, h, 10), new THREE.MeshStandardMaterial({ color: "#4a4033", roughness: 0.6 }));
  pole.position.y = h / 2; pole.castShadow = true;
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 12), new THREE.MeshStandardMaterial({ color: "#b89a5a", metalness: 0.7, roughness: 0.35 }));
  knob.position.y = h + 0.05;
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.36, 0.1, 24), new THREE.MeshStandardMaterial({ color: "#3a3329", roughness: 0.6 }));
  foot.position.y = 0.05; foot.castShadow = true;
  const geo = new THREE.PlaneGeometry(w, ht, 20, 6); geo.translate(w / 2, 0, 0);
  const cloth = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, color, side: THREE.DoubleSide, roughness: 0.95,
    emissive: "#ffffff", emissiveMap: tex, emissiveIntensity: tex ? 0.12 : 0 }));
  cloth.position.set(0.05, h - ht / 2 - 0.06, 0); cloth.castShadow = true;
  const base = geo.attributes.position.array.slice();
  g.add(pole, knob, foot, cloth); scene.add(g);
  g.cloth = cloth;
  g.wave = (t, unfurl = 1, ph = 0) => {
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = base[i * 3], y = base[i * 3 + 1], u = x / w;
      p.setXYZ(i, x * unfurl, y - 0.05 * u * u * w * (1 - unfurl * 0.6), amp * u * Math.sin(x * 2.3 - t * 2.6 + y * 0.9 + ph) + 0.05 * u * Math.sin(x * 5 - t * 4.1 + ph));
    }
    p.needsUpdate = true; geo.computeVertexNormals();
  };
  return g;
}
/** A flat sheet lying on the table (w along x, d along z), top of the texture toward -z. */
export function sheet(scene, w, d, tex, { y = 0.03, transparent = false, emissive = 0.1, color = "#ffffff" } = {}) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map: tex, color, roughness: 0.9, transparent,
    emissive: "#ffffff", emissiveMap: tex, emissiveIntensity: emissive }));
  m.rotation.x = -Math.PI / 2; m.position.y = y; m.receiveShadow = true; scene.add(m);
  return m;
}
/** Wipe an overlay element in from the left (a = 0..1). */
export function wipe(el, a) { el.style.opacity = a > 0 ? 1 : 0; el.style.clipPath = `inset(-20% ${(1 - clamp(a)) * 100}% -20% -5%)`; }
