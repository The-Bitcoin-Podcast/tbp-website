// Designer E's helpers for Ep 2 (people, devices and places). Only used by E's own scenes.
import { THREE, W, H, rnd, clamp } from "../stage.js";

export const HEX = { ink: "#0f0f0f", paper: "#f5f3ee", orange: "#f7931a", volt: "#6fb7ff", muted: "#9b978d", line: "#2a2a28", red: "#ff5a4a" };
export const RGB = { orange: "247,147,26", volt: "111,183,255", paper: "245,243,238" };
export const VOLT = new THREE.Color(HEX.volt);

/** Replace the stage backdrop with a night one painted by `paint(g)` over near-black. */
export function backdrop(scene, paint, base = "#0b0b0c") {
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d"); g.fillStyle = base; g.fillRect(0, 0, W, H); paint(g);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  scene.background = tex; return tex;
}
export function glow(g, x, y, r, rgb, a) {
  const gr = g.createRadialGradient(x, y, 0, x, y, r);
  gr.addColorStop(0, `rgba(${rgb},${a})`); gr.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = gr; g.fillRect(0, 0, g.canvas.width, g.canvas.height);
}
export function canvasTex(w, h) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d");
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  return { c, g, tex };
}
export function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
export function rrShape(w, h, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return s;
}
/** Rounded slab centred on the origin, facing +z. */
export function slab(w, h, r, d, bevel = 0.04) {
  const geo = new THREE.ExtrudeGeometry(rrShape(w, h, r), { depth: d, bevelEnabled: bevel > 0, bevelSize: bevel,
    bevelThickness: bevel, bevelSegments: 2, curveSegments: 10 });
  geo.translate(0, 0, -d / 2); return geo;
}
/** Largest font size (<= start) at which every line fits maxW on a 2D context. font(size) -> css font. */
export function fitSize(g, lines, font, maxW, start, min = 10) {
  let s = start;
  for (; s > min; s -= 2) { g.font = font(s); if (Math.max(...lines.map((l) => g.measureText(l).width)) <= maxW) break; }
  return s;
}
/** Shrink an element's font-size until it is no wider than maxW (call after fonts load). */
export function fitEl(el, maxW, start, min = 30) {
  const r = document.createRange(); r.selectNodeContents(el);
  let s = start; el.style.fontSize = s + "px";
  while (s > min && r.getBoundingClientRect().width > maxW) { s -= 2; el.style.fontSize = s + "px"; }
  return s;
}
/** A generic QR-looking block (three finder squares, seeded modules). Not a real code. */
export function qr(g, x, y, size, n, seed, fg, bg, flick = 0) {
  const m = size / n; g.fillStyle = bg; g.fillRect(x - m, y - m, size + 2 * m, size + 2 * m); g.fillStyle = fg;
  const finder = (i, j) => (i < 7 && j < 7) || (i >= n - 7 && j < 7) || (i < 7 && j >= n - 7);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    if (finder(i, j)) continue;
    let on = rnd(i * n + j, seed) > 0.5;
    if (flick && rnd(i * n + j, seed + 7) > 0.9) on = rnd(i * n + j, seed + 11 + flick) > 0.5;
    if (on) g.fillRect(x + i * m, y + j * m, m + 0.5, m + 0.5);
  }
  for (const [i, j] of [[0, 0], [n - 7, 0], [0, n - 7]]) {
    g.fillStyle = fg; g.fillRect(x + i * m, y + j * m, 7 * m, 7 * m);
    g.fillStyle = bg; g.fillRect(x + (i + 1) * m, y + (j + 1) * m, 5 * m, 5 * m);
    g.fillStyle = fg; g.fillRect(x + (i + 2) * m, y + (j + 2) * m, 3 * m, 3 * m);
  }
}
/** Soft round sprite texture for lights and bokeh. */
export function discTex(soft = 0.5) {
  const { c, g, tex } = canvasTex(128, 128);
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(soft, "rgba(255,255,255,.85)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); tex.needsUpdate = true; return tex;
}
/** Out-of-focus café lights far behind the subject. Returns a function (t) that keeps them breathing. */
export function bokeh(scene, n, box, colors, size = 2.2, seed = 0, opacity = 0.16) {
  const pos = new Float32Array(n * 3), col = new Float32Array(n * 3), base = [];
  for (let i = 0; i < n; i++) {
    base.push([box.x[0] + rnd(i, seed + 1) * (box.x[1] - box.x[0]), box.y[0] + rnd(i, seed + 2) * (box.y[1] - box.y[0]), box.z[0] + rnd(i, seed + 3) * (box.z[1] - box.z[0])]);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size, map: discTex(0.7), vertexColors: true, transparent: true,
    opacity, depthWrite: false, blending: THREE.AdditiveBlending }));
  scene.add(pts);
  const cs = colors.map((c) => new THREE.Color(c));
  return (t) => {
    for (let i = 0; i < n; i++) {
      const b = base[i];
      pos.set([b[0] + 0.5 * Math.sin(t * 0.3 + i), b[1] + 0.3 * Math.sin(t * 0.23 + i * 1.7), b[2]], i * 3);
      const k = 0.55 + 0.45 * Math.sin(t * (0.6 + rnd(i, seed + 4)) + i * 2.1), c = cs[i % cs.length];
      col.set([c.r * k, c.g * k, c.b * k], i * 3);
    }
    geo.attributes.position.needsUpdate = true; geo.attributes.color.needsUpdate = true;
  };
}
/** Damped pendulum angle: holds a0 until `delay`, then swings to rest. */
export function swing(t, a0, k, w, delay = 0) {
  const tau = t - delay; return tau <= 0 ? a0 : a0 * Math.exp(-k * tau) * Math.cos(w * tau);
}
/** Neon tube switching on: a few stutters, then steady with a faint hum. */
export function flicker(t, start, seed = 0) {
  const tau = t - start; if (tau <= 0) return 0;
  if (tau < 0.55) return rnd(Math.floor(tau * 22), seed) > 0.45 ? 0.35 + 0.65 * rnd(Math.floor(tau * 22), seed + 1) : 0.05;
  return 0.94 + 0.06 * Math.sin(t * 9 + seed);
}
export const HEAD = `<script type="importmap">{ "imports": { "three": "/podcast/pipeline/three/node_modules/three/build/three.module.js", "three/addons/": "/podcast/pipeline/three/node_modules/three/examples/jsm/" } }<\/script>`;
