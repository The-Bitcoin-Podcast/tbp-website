// Family A (movable type) helpers for Ep 10: metal sorts with raised letters, the shop's light, the stone.
import { THREE, clamp, ease, rnd, makeStage } from "../stage.js";
import { TTFLoader } from "three/addons/loaders/TTFLoader.js";
import { Font } from "three/addons/loaders/FontLoader.js";
import { TextGeometry } from "three/addons/geometries/TextGeometry.js";

export const TEAL = "#2dd4bf", ORANGE = "#f7931a", PAPER = "#f5f3ee", MUTED = "#9b978d";

export async function loadType() {
  const data = await new TTFLoader().loadAsync("/podcast/pipeline/three/fonts/TBPTwelve-Solid.ttf");
  return new Font(data);
}

function canvasTex(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

/** The shop: renderer + soft shadows, a dark backdrop with a teal wash, reflections for the metal, the stone. */
export function shop({ fov = 30, bloom = [0.16, 0.5, 0.92], key = [5, 13, 7], stone = true, env = 0.6 } = {}) {
  const st = makeStage({ fov, shift: 0, bloom });
  const { renderer, scene } = st;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  scene.background = canvasTex(960, 540, (g, w, h) => {
    g.fillStyle = "#0c0c0c"; g.fillRect(0, 0, w, h);
    let r = g.createRadialGradient(w * 0.12, h * 1.05, 0, w * 0.12, h * 1.05, w * 0.7);
    r.addColorStop(0, "rgba(45,212,191,0.13)"); r.addColorStop(1, "rgba(45,212,191,0)");
    g.fillStyle = r; g.fillRect(0, 0, w, h);
    r = g.createRadialGradient(w * 0.7, -h * 0.2, 0, w * 0.7, -h * 0.2, w * 0.6);
    r.addColorStop(0, "rgba(245,243,238,0.07)"); r.addColorStop(1, "rgba(245,243,238,0)");
    g.fillStyle = r; g.fillRect(0, 0, w, h);
  });
  const room = new THREE.Scene(); room.background = new THREE.Color("#040404");
  const panel = (col, w, h, pos, k) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(...pos); m.lookAt(0, 0, 0); room.add(m);
  };
  panel("#fff2dd", 16, 7, [2, 13, 3], 4.5);
  panel("#f7931a", 3, 10, [-15, 4, 2], 4);
  panel("#2dd4bf", 3, 10, [15, 5, -4], 4);
  panel("#ffffff", 22, 2.5, [0, 5, 17], 1.6);
  panel("#ffffff", 22, 2, [0, 6, -17], 1.0);
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(room, 0.03).texture;
  scene.environmentIntensity = env;
  const keyL = new THREE.DirectionalLight("#fff0da", 2.4); keyL.position.set(...key); keyL.castShadow = true;
  keyL.shadow.mapSize.set(2048, 2048); keyL.shadow.bias = -0.0004; keyL.shadow.normalBias = 0.02;
  Object.assign(keyL.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 60 });
  keyL.shadow.radius = 5;
  scene.add(keyL, keyL.target, new THREE.HemisphereLight("#d6ece8", "#1a130b", 0.3));
  const lamp = new THREE.PointLight("#ffe2b8", 110, 40, 1.5); lamp.position.set(-1, 9.5, 3); scene.add(lamp);
  scene.fog = new THREE.Fog("#0c0c0c", 34, 78);
  let bed = null;
  if (stone) {
    const map = canvasTex(512, 512, (g, w, h) => {
      g.fillStyle = "#6f6f6c"; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 2600; i++) { const v = 90 + rnd(i, 7) * 60; g.fillStyle = `rgba(${v},${v},${v - 4},0.35)`;
        g.fillRect(rnd(i, 8) * w, rnd(i, 9) * h, 1 + rnd(i, 10) * 2, 1 + rnd(i, 11) * 2); }
      g.strokeStyle = "rgba(170,170,165,0.25)"; g.lineWidth = 1;
      for (let i = 0; i < 26; i++) { g.beginPath(); const x = rnd(i, 12) * w, y = rnd(i, 13) * h;
        g.moveTo(x, y); g.lineTo(x + (rnd(i, 14) - 0.5) * 220, y + (rnd(i, 15) - 0.5) * 60); g.stroke(); }
    });
    map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(7, 7);
    bed = new THREE.Mesh(new THREE.PlaneGeometry(160, 160),
      new THREE.MeshStandardMaterial({ color: "#2a2a29", map, roughness: 0.58, metalness: 0.35 }));
    bed.rotation.x = -Math.PI / 2; bed.receiveShadow = true; scene.add(bed);
  }
  return { ...st, keyL, bed, lamp };
}

export const M = {
  lead: () => new THREE.MeshStandardMaterial({ color: "#6d6a65", metalness: 0.9, roughness: 0.5 }),
  dull: () => new THREE.MeshStandardMaterial({ color: "#4a4946", metalness: 0.85, roughness: 0.55 }),
  iron: () => new THREE.MeshStandardMaterial({ color: "#2c2c2b", metalness: 0.75, roughness: 0.48 }),
  wood: () => new THREE.MeshStandardMaterial({ color: "#372e26", metalness: 0.0, roughness: 0.82 }),
  ink: (col = PAPER, k = 0.42) => new THREE.MeshStandardMaterial({ color: col === ORANGE ? "#b45200" : col === PAPER ? "#cfcdc8" : col, emissive: col === ORANGE ? "#f7841a" : col, emissiveIntensity: k, metalness: 0, roughness: 0.9 }),
};

export function box(w, h, d, mat, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z);
  m.castShadow = true; m.receiveShadow = true; return m;
}
/** Thin teal outline on a mesh's hard edges. */
export function edged(mesh, color = TEAL, opacity = 0.6) {
  const l = new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry, 30),
    new THREE.LineBasicMaterial({ color, transparent: true, opacity }));
  mesh.add(l); return mesh;
}

const cache = new Map();
/** One raised letter lying on the bed (x right, top of letter toward -z, raised toward +y), size 1. */
export function glyphGeo(font, ch, depth = 0.1) {
  const k = ch + depth;
  if (!cache.has(k)) {
    const g = new TextGeometry(ch, { font, size: 1, depth, curveSegments: 3, bevelEnabled: true,
      bevelThickness: 0.014, bevelSize: 0.012, bevelOffset: -0.012, bevelSegments: 1 });
    g.rotateX(-Math.PI / 2); cache.set(k, g);
  }
  return cache.get(k);
}
export const adv = (font, ch) => (font.data.glyphs[ch] || font.data.glyphs["?"]).ha / font.data.resolution;
export function capH(font) { const g = glyphGeo(font, "H"); g.computeBoundingBox(); return -g.boundingBox.min.z; }
export const width = (font, text, size = 1, track = 0) => [...text].reduce((a, ch) => a + adv(font, ch) * size + track, 0);

/**
 * A line of sorts: each character its own metal body (top at y=0) with the raised letter on it.
 * Returns a Group (origin = centre of the line, shoulder height) with .sorts [{g, x, w, ch, word, glyph}], .w, .d.
 * hot(wordIndex, word) -> true lights that word orange. body: height of the metal.
 */
export function setLine(font, text, { size = 1, body = 0.9, track = 0.02, face, hotFace, side, metal, hot = () => false,
  depth = 0.1, quad = 0.16, em = 1.34, own = false } = {}) {
  face = face || M.ink(PAPER); hotFace = hotFace || M.ink(ORANGE, 0.6); side = side || M.lead(); metal = metal || M.lead();
  const low = M.dull();
  const grp = new THREE.Group(), sorts = [], ch = capH(font), d = size * em;
  const total = width(font, text, size, track * size);
  let x = -total / 2, word = 0; const wordStr = text.split(" ");
  for (const c of [...text]) {
    const w = adv(font, c) * size + track * size, g = new THREE.Group();
    g.position.x = x + w / 2;
    if (c === " ") {
      g.add(box(w - 0.012 * size, body - quad * size, d, low, 0, -(body + quad * size) / 2, 0));
      word++; sorts.push({ g, x: g.position.x, w, ch: c, word: -1 });
    } else {
      g.add(box(w - 0.012 * size, body, d, metal, 0, -body / 2, 0));
      g.add(box(w - 0.012 * size, 0.05 * size, 0.02 * size, low, 0, -body * 0.7, d / 2));
      const isHot = hot(word, wordStr[word]);
      const mat = own ? (isHot ? hotFace : face).clone() : (isHot ? hotFace : face);
      const m = new THREE.Mesh(glyphGeo(font, c, depth), [mat, side]);
      m.scale.setScalar(size); m.position.set(-w / 2 + track * size / 2, 0, ch * size / 2); m.castShadow = true;
      g.add(m); sorts.push({ g, x: g.position.x, w, ch: c, word, glyph: m, hot: isHot, mat });
    }
    grp.add(g); x += w;
  }
  grp.sorts = sorts; grp.w = total; grp.d = d; grp.body = body;
  return grp;
}

/** A composing stick for a line `L` long and `D` deep: plate, back wall, fixed end, sliding knee. Origin as setLine. */
export function stick(L, D, body, { knee = 0 } = {}) {
  const g = new THREE.Group(), iron = M.iron(), t = 0.14;
  g.add(edged(box(L + 1.4, t, D + 0.5, iron, 0.2, -body - t / 2, 0)));
  g.add(edged(box(L + 1.4, body * 0.72, t, iron, 0.2, -body + body * 0.36, -D / 2 - t / 2 - 0.01)));
  g.add(edged(box(t * 1.4, body * 0.72, D + 0.2, iron, -L / 2 - t * 0.7 - 0.01, -body + body * 0.36, 0)));
  const k = new THREE.Group();
  k.add(edged(box(t * 1.4, body * 0.72, D + 0.2, iron, 0, -body + body * 0.36, 0)));
  k.add(edged(box(0.5, body * 0.5, 0.34, iron, 0.2, -body + body * 0.25, -D / 2 + 0.1)));
  k.position.x = L / 2 + t * 0.7 + 0.01 + knee; g.add(k); g.knee = k; g.kneeX = L / 2 + t * 0.7 + 0.01;
  return g;
}

/** An iron chase: a frame around an inner opening w x d, top a little under type-high (y=0). */
export function chase(w, d, body, th = 0.55) {
  const g = new THREE.Group(), iron = M.iron(), h = body * 0.86, y = -body + h / 2;
  g.add(edged(box(w + 2 * th, h, th, iron, 0, y, -d / 2 - th / 2)));
  g.add(edged(box(w + 2 * th, h, th, iron, 0, y, d / 2 + th / 2)));
  g.add(edged(box(th, h, d, iron, -w / 2 - th / 2, y, 0)));
  g.add(edged(box(th, h, d, iron, w / 2 + th / 2, y, 0)));
  return g;
}
/** Wooden furniture: a block filling x0..x1, z0..z1, sitting under type-high. */
export function wood(x0, x1, z0, z1, body, mat) {
  const h = body * 0.7, m = box(Math.max(x1 - x0 - 0.04, 0.02), h, Math.max(z1 - z0 - 0.04, 0.02), mat || M.wood(), (x0 + x1) / 2, -body + h / 2, (z0 + z1) / 2);
  return m;
}

/** Slow motes in the lamp light. Returns update(t). */
export function motes(scene, n = 240, span = [22, 9, 14], y0 = 0.4) {
  const pos = new Float32Array(n * 3), geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: "#c9c2b2", size: 0.045, transparent: true, opacity: 0.55, depthWrite: false }));
  pts.frustumCulled = false; scene.add(pts);
  return (t) => {
    for (let i = 0; i < n; i++) {
      pos[i * 3] = (rnd(i, 21) - 0.5) * span[0] + 0.5 * Math.sin(t * 0.21 + i);
      pos[i * 3 + 1] = y0 + ((rnd(i, 22) * span[1] + t * (0.05 + 0.08 * rnd(i, 24))) % span[1]);
      pos[i * 3 + 2] = (rnd(i, 23) - 0.5) * span[2] + 0.4 * Math.cos(t * 0.17 + i * 1.7);
    }
    geo.attributes.position.needsUpdate = true;
  };
}

/** Small overlay text. Styles shared by the family; each scene positions its own. */
export function overlays() {
  const s = document.createElement("style");
  s.textContent = `
  .a { position: absolute; opacity: 0; color: ${PAPER}; text-shadow: 0 2px 14px rgba(0,0,0,.9), 0 0 4px rgba(0,0,0,.95); white-space: nowrap; }
  .a.k { font: 500 26px JetBrainsMono; letter-spacing: .08em; text-transform: uppercase; color: ${TEAL}; }
  .a.d { font: 500 28px JetBrainsMono; letter-spacing: .05em; text-transform: uppercase; color: ${PAPER}; }
  .a.s { font: 600 36px/1.25 InterTight; color: ${PAPER}; white-space: normal; }
  .a.m { font: 500 26px JetBrainsMono; letter-spacing: .05em; text-transform: uppercase; color: ${MUTED}; }
  .a .o { color: ${ORANGE}; } .a .t { color: ${TEAL}; }`;
  document.head.append(s);
}
export const $ = (id) => document.getElementById(id);
export function fade(el, a, dx = 0, dy = 0) { a = clamp(a); el.style.opacity = a; el.style.transform = `translate(${(1 - a) * dx}px, ${(1 - a) * dy}px)`; }
/** A decaying wobble after something lands at t0. */
export const thud = (t, t0, amp = 1, f = 26, k = 7) => t < t0 ? 0 : amp * Math.exp(-k * (t - t0)) * Math.sin(f * (t - t0));
export { ease, clamp, rnd, THREE };
