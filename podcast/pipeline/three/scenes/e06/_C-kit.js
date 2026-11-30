// Ep 6, family C (the officials' table): shared bits for designer C's scenes only.
import { THREE, clamp, ease, easeOut, easeIn, rnd, makeStage, ready, pin, show, W, H } from "../stage.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
export { THREE, clamp, ease, easeOut, easeIn, rnd, ready, pin, show, W, H };

export const P = { ink: "#0f0f0f", paper: "#f5f3ee", orange: "#f7931a", crimson: "#ff3b5c", muted: "#9b978d", line: "#2a2a28", red: "#ff5a4a" };
export const lerp = (a, b, p) => a + (b - a) * p;
export const seg = (t, a, b) => clamp((t - a) / (b - a));
export const $ = (id) => document.getElementById(id);
export const back = (p) => { p = clamp(p); const c = 1.70158; return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2); };

export async function fonts() {
  await Promise.all(["64px TBPTwelve", "64px TBPTwelveCut", "800 64px InterTight", "700 64px InterTight", "600 32px Inter", "500 26px JetBrainsMono"].map((f) => document.fonts.load(f)));
}

export function canvasTex(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

/** Arena darkness: near-black with soft pools. glows: [x(0..1), y(0..1), radius px, "r,g,b", alpha] */
export function arena(glows = [[0.5, -0.1, 1100, "255,255,255", 0.16]], base = "#0b0b0c") {
  return canvasTex(W, H, (g) => {
    g.fillStyle = base; g.fillRect(0, 0, W, H);
    for (const [x, y, r, rgb, a] of glows) {
      const gr = g.createRadialGradient(W * x, H * y, 0, W * x, H * y, r);
      gr.addColorStop(0, `rgba(${rgb},${a})`); gr.addColorStop(1, `rgba(${rgb},0)`);
      g.fillStyle = gr; g.fillRect(0, 0, W, H);
    }
  });
}

export function stage({ fov = 34, bloom = [0.45, 0.5, 0.7], glows, base, env = 0.5 } = {}) {
  const s = makeStage({ fov, shift: 0, bloom });
  s.scene.background = arena(glows, base);
  if (env) {
    const pm = new THREE.PMREMGenerator(s.renderer);
    s.scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    s.scene.environmentIntensity = env;
  }
  return s;
}

/** Hard white key from above (no distance falloff), plus a low fill. */
export function keyLight(scene, { pos = [0, 12, 4], target = [0, 0, 0], intensity = 3.2, angle = 0.5, penumbra = 0.35, color = "#ffffff", ambient = 0.18 } = {}) {
  const l = new THREE.SpotLight(color, intensity, 0, angle, penumbra, 0);
  l.position.set(...pos); l.target.position.set(...target); scene.add(l, l.target);
  if (ambient) scene.add(new THREE.AmbientLight("#ffffff", ambient));
  return l;
}
export function rim(scene, pos = [-6, 3, -4], color = P.crimson, intensity = 2.2) {
  const l = new THREE.PointLight(color, intensity, 0, 0); l.position.set(...pos); scene.add(l); return l;
}

/** The table's dark baize: a big plane at height y with a faint weave. */
export function tableTop(scene, { y = 0, size = 80, color = "#1a1917", rough = 0.92 } = {}) {
  const tex = canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = "#808080"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) { const v = 100 + Math.floor(rnd(i, 71) * 70); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(rnd(i, 72) * w, rnd(i, 73) * h, 1 + rnd(i, 74) * 2, 1); }
  });
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(size / 4, size / 4); tex.colorSpace = THREE.NoColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0, map: tex }));
  m.rotation.x = -Math.PI / 2; m.position.y = y; scene.add(m);
  return m;
}

let _soft;
export function softTex() {
  return _soft || (_soft = canvasTex(128, 128, (g) => {
    const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.35, "rgba(255,255,255,.45)"); r.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  }));
}

/** A soft additive glow disc lying anywhere (sprite). */
export function glow(scene, { color = "#ffffff", size = 4, opacity = 0.5 } = {}) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex(), color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false }));
  s.scale.setScalar(size); scene.add(s); return s;
}

/** A shaft of hard light through haze: a soft-edged beam that always faces the camera, bright at the top, fading down. */
let _beam;
export function shaft(scene, { top = [0, 12, 0], rTop = 0.3, rBot = 3, height = 12, color = "#ffffff", opacity = 0.16 } = {}) {
  _beam = _beam || canvasTex(256, 512, (g) => {
    g.filter = "blur(14px)";
    const gr = g.createLinearGradient(0, 0, 0, 512);
    gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.45, "rgba(255,255,255,.4)"); gr.addColorStop(0.92, "rgba(255,255,255,0)");
    g.fillStyle = gr; g.beginPath(); g.moveTo(128 - 14, 0); g.lineTo(128 + 14, 0); g.lineTo(256 - 30, 512); g.lineTo(30, 512); g.closePath(); g.fill();
  });
  const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: _beam, color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false }));
  m.center.set(0.5, 1); m.scale.set(rBot * 2.6, height, 1); m.position.set(...top); scene.add(m);
  return m;
}

/** Dust drifting through the light. Returns update(t). */
export function motes(scene, { n = 260, box = [14, 8, 8], center = [0, 4, 0], size = 0.05, color = "#d8d4c8", opacity = 0.55, seed = 3, speed = 1 } = {}) {
  const pos = new Float32Array(n * 3);
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color, size, map: softTex(), transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending }));
  scene.add(pts);
  const wrap = (v, s) => ((v % s) + s) % s - s / 2;
  return (t) => {
    for (let i = 0; i < n; i++) {
      const x = wrap(rnd(i, seed) * box[0] + t * speed * (0.12 + 0.2 * rnd(i, seed + 5)) + 0.25 * Math.sin(t * 0.7 + i), box[0]);
      const y = wrap(rnd(i, seed + 1) * box[1] - t * speed * (0.05 + 0.12 * rnd(i, seed + 6)), box[1]);
      const z = wrap(rnd(i, seed + 2) * box[2] + 0.3 * Math.sin(t * 0.5 + i * 1.7), box[2]);
      pos.set([center[0] + x, center[1] + y, center[2] + z], i * 3);
    }
    geo.attributes.position.needsUpdate = true;
  };
}

/** The crowd in darkness: tiers of faint heads far back, with camera flashes popping. Returns update(t). */
export function crowd(scene, { n = 700, z = -34, width = 90, y0 = 1, rows = 9, rise = 1.5, depth = 2.4, flashes = 26, seed = 11, dim = 0.5 } = {}) {
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const r = Math.floor(rnd(i, seed) * rows);
    pos.set([(rnd(i, seed + 1) - 0.5) * width, y0 + r * rise + rnd(i, seed + 2) * 0.5, z - r * depth], i * 3);
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  scene.add(new THREE.Points(geo, new THREE.PointsMaterial({ color: new THREE.Color("#3a3833").multiplyScalar(dim * 2), size: 0.75, map: softTex(), transparent: true, opacity: 0.8, depthWrite: false })));
  const fl = [];
  for (let i = 0; i < flashes; i++) {
    const s = glow(scene, { color: "#ffffff", size: 1.6, opacity: 0 });
    const r = Math.floor(rnd(i, seed + 7) * rows);
    s.position.set((rnd(i, seed + 8) - 0.5) * width, y0 + r * rise + 0.4, z - r * depth + 0.2);
    fl.push(s);
  }
  return (t) => {
    fl.forEach((s, i) => {
      const period = 1.6 + rnd(i, seed + 9) * 2.6, ph = rnd(i, seed + 10) * period;
      const u = ((t + ph) % period) / 0.16;
      const a = u < 1 ? Math.pow(1 - u, 2) : 0;
      s.material.opacity = a * 0.9; s.scale.setScalar(1.2 + a * 2.2);
    });
  };
}

/** Words with per-word styles laid out on a canvas, wrapped. items: [{t, font, color}], returns bottom y. */
export function flow(g, items, x, y, maxW, lineH, { align = "left", gap = 0.26, draw = true } = {}) {
  const lines = [[]]; let w = 0;
  for (const it of items) {
    g.font = it.font; const ww = g.measureText(it.t).width, sp = parseFloat(it.font.match(/(\d+)px/)[1]) * gap;
    if (it.br || (w + ww > maxW && lines[lines.length - 1].length)) { lines.push([]); w = 0; }
    lines[lines.length - 1].push({ ...it, w: ww, sp }); w += ww + sp;
  }
  const boxes = [];
  lines.forEach((ln, li) => {
    const tw = ln.reduce((s, a) => s + a.w + a.sp, 0) - (ln.length ? ln[ln.length - 1].sp : 0);
    let cx = align === "center" ? x + (maxW - tw) / 2 : x;
    for (const it of ln) {
      g.font = it.font; g.fillStyle = it.color; g.textBaseline = "alphabetic"; g.textAlign = "left";
      if (draw) g.fillText(it.t, cx, y + li * lineH);
      boxes.push({ x: cx, y: y + li * lineH, w: it.w, line: li, it });
      cx += it.w + it.sp;
    }
  });
  return { bottom: y + (lines.length - 1) * lineH, lines: lines.length, boxes };
}

/** Rounded rectangle path on a 2D canvas. */
export function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }

export const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$(]+|[^a-z0-9%)]+$/g, "");
