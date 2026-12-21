// Family E (calendars, clocks, tolls and coins): shared room, lights, table, coin and canvas-text helpers.
import { THREE, W, H, rnd, makeStage } from "../stage.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export const K = { ink: "#0f0f0f", paper: "#f5f3ee", orange: "#f7931a", green: "#7fe3a0", muted: "#9b978d",
  line: "#2a2a28", red: "#ff5a4a", gold: "#c9963a", steel: "#55565a" };

export async function fonts() {
  for (const f of ["64px TBPTwelve", "64px TBPTwelveCut", "800 64px InterTight", "600 32px Inter", "500 26px JetBrainsMono"])
    await document.fonts.load(f);
}

/** Stage with the war room's own dark backdrop: `pools` = [[x, y, radiusPx, rgba], ...] soft pools of light. */
export function stageE({ fov = 36, bloom = [0.4, 0.5, 0.62], pools = [], env = 0.4, base = "#0b0c0b" } = {}) {
  const s = makeStage({ fov, shift: 0, bloom });
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d");
  g.fillStyle = base; g.fillRect(0, 0, W, H);
  for (const [x, y, r, col] of pools) {
    const gr = g.createRadialGradient(x * W, y * H, 0, x * W, y * H, r);
    gr.addColorStop(0, col); gr.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
  }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  s.scene.background = tex;
  const pm = new THREE.PMREMGenerator(s.renderer);
  s.scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  s.scene.environmentIntensity = env;
  return s;
}

export function lights(scene, { key = [5, 9, 7], keyCol = "#ffe1b5", keyI = 2.6, rim = [-7, 4, -8], rimCol = K.green, rimI = 0.9, hemi = 0.3 } = {}) {
  const k = new THREE.DirectionalLight(keyCol, keyI); k.position.set(...key); scene.add(k);
  const r = new THREE.DirectionalLight(rimCol, rimI); r.position.set(...rim); scene.add(r);
  const h = new THREE.HemisphereLight("#cfd6d0", "#0a0a0a", hemi); scene.add(h);
  return { key: k, rim: r, hemi: h };
}

export function canvasTex(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d");
  if (draw) draw(g, w, h);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  tex.userData = { c, g };
  return tex;
}

/** Radial falloff (white centre to black edge), for alpha maps and pools of light. */
export function radialTex(inner = 0.15, mid = 0.6) {
  return canvasTex(256, 256, (g) => {
    const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    gr.addColorStop(0, "#fff"); gr.addColorStop(inner, "#fff"); gr.addColorStop(mid, "#555"); gr.addColorStop(1, "#000");
    g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  });
}

/** The lit table top: a disc that fades into the dark room at its edge. */
export function table(scene, { y = 0, r = 26, color = "#2a2722", x = 0, z = 0, rough = 0.78, metal = 0.15 } = {}) {
  const m = new THREE.Mesh(new THREE.CircleGeometry(r, 64),
    new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, alphaMap: radialTex(), transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.renderOrder = -1; scene.add(m);
  return m;
}

/** Soft contact shadow under an object. */
export function blob(scene, x, y, z, r, o = 0.7) {
  const m = new THREE.Mesh(new THREE.CircleGeometry(r, 40),
    new THREE.MeshBasicMaterial({ color: "#000", alphaMap: radialTex(0.05, 0.5), transparent: true, opacity: o, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.set(x, y + 0.01, z); scene.add(m);
  return m;
}

/** A flat panel carrying a canvas texture. basic = unlit (glowing type); otherwise lit like paper/metal. */
export function panel(w, h, tex, { basic = true, rough = 0.8, metal = 0, transparent = true, color = "#fff" } = {}) {
  const mat = basic ? new THREE.MeshBasicMaterial({ map: tex, transparent, color })
    : new THREE.MeshStandardMaterial({ map: tex, transparent, roughness: rough, metalness: metal, color });
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
}

/** Coin face: rings and a beaded rim, no emblem. */
export function coinFace(tone = "#ffffff") {
  return canvasTex(256, 256, (g) => {
    g.fillStyle = tone; g.fillRect(0, 0, 256, 256);
    g.strokeStyle = "rgba(0,0,0,.32)"; g.lineWidth = 5;
    for (const r of [118, 96]) { g.beginPath(); g.arc(128, 128, r, 0, 7); g.stroke(); }
    g.fillStyle = "rgba(0,0,0,.28)";
    for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; g.beginPath(); g.arc(128 + 107 * Math.cos(a), 128 + 107 * Math.sin(a), 3.4, 0, 7); g.fill(); }
    g.lineWidth = 9; g.strokeStyle = "rgba(0,0,0,.2)";
    for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(128 + i * 20, 128 - 46 + Math.abs(i) * 9); g.lineTo(128 + i * 20, 128 + 46 - Math.abs(i) * 9); g.stroke(); }
  });
}
export function coinMats(color = K.gold, { rough = 0.34, metal = 0.92, emissive = "#000", ei = 0 } = {}) {
  const side = new THREE.MeshStandardMaterial({ color, roughness: rough + 0.1, metalness: metal, emissive, emissiveIntensity: ei });
  const face = new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, map: coinFace(), emissive, emissiveIntensity: ei });
  return [side, face, face];
}
export const coinGeo = (r = 1, th = 0.12, seg = 48) => new THREE.CylinderGeometry(r, r, th, seg);

/** Motes of dust hanging in the lamp light, drifting slowly (call the returned fn each frame). */
export function motes(scene, n = 260, box = [16, 9, 8], centre = [0, 3, 0], color = "#8f8a7c", size = 0.045) {
  const pos = new Float32Array(n * 3);
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color, size, transparent: true, opacity: 0.4 }));
  scene.add(pts);
  return (t) => {
    for (let i = 0; i < n; i++) {
      const sp = 0.05 + 0.12 * rnd(i, 4);
      const u = (rnd(i, 1) + t * sp * 0.2) % 1, v = (rnd(i, 2) + t * sp * 0.12) % 1;
      pos[i * 3] = centre[0] + (u - 0.5) * box[0] + 0.15 * Math.sin(t * 0.7 + i);
      pos[i * 3 + 1] = centre[1] + (v - 0.5) * box[1];
      pos[i * 3 + 2] = centre[2] + (rnd(i, 3) - 0.5) * box[2];
    }
    geo.attributes.position.needsUpdate = true;
  };
}

/** Shrink a canvas font until the text fits maxW; returns the size used. `font(px)` builds the font string. */
export function fitFont(g, text, font, px, maxW) {
  g.font = font(px);
  while (px > 10 && g.measureText(text).width > maxW) { px -= 2; g.font = font(px); }
  return px;
}

export const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%]+$/g, "");
export const std = (o) => new THREE.MeshStandardMaterial(o);
