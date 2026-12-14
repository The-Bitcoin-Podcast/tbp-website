// Designer C kit (Ep 3, "signals and counting"): text set as WebGL planes, lamp fields, backdrops.
import { THREE, W, H, clamp } from "../stage.js";

export const G = "#7fe3a0", O = "#f7931a", P = "#f5f3ee", M = "#9b978d", INK = "#0f0f0f";
export const col = (h) => new THREE.Color(h);
export const sstep = (a, b, x) => { const p = clamp((x - a) / (b - a)); return p * p * (3 - 2 * p); };
export const mix = (a, b, p) => a + (b - a) * p;

export async function fonts() {
  await Promise.all(["800 84px InterTight", "600 32px Inter", "500 26px JetBrainsMono", "64px TBPTwelve", "64px TBPTwelveCut"]
    .map((f) => document.fonts.load(f)));
}

export function cv(w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; }
export function ctex(c) {
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

/** Own backdrop: near-black with soft glows [[x,y (0..1), radius px, "r,g,b", alpha], ...]. */
export function backdrop(scene, { base = "#0b0d0c", glows = [[0.5, 1.15, 1100, "127,227,160", 0.1]] } = {}) {
  const c = cv(W, H), g = c.getContext("2d");
  g.fillStyle = base; g.fillRect(0, 0, W, H);
  for (const [x, y, r, rgb, a] of glows) {
    const gr = g.createRadialGradient(W * x, H * y, 0, W * x, H * y, r);
    gr.addColorStop(0, `rgba(${rgb},${a})`); gr.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
  }
  scene.background = ctex(c);
}

/** A speckled wall/metal texture. */
export function grit(base = "#151716", { n = 5000, seams = 0, size = 1024, light = 255, a = 0.05 } = {}) {
  const c = cv(size, size), g = c.getContext("2d");
  g.fillStyle = base; g.fillRect(0, 0, size, size);
  let s = 7;
  const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  for (let i = 0; i < n; i++) {
    const v = r() > 0.5 ? light : 0;
    g.fillStyle = `rgba(${v},${v},${v},${a * r()})`;
    const w = 1 + r() * 5; g.fillRect(r() * size, r() * size, w, 1 + r() * 3);
  }
  for (let i = 1; i <= seams; i++) { g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(0, (i / (seams + 1)) * size, size, 3); }
  const t = ctex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}

/** Soft round glow sprite texture. */
export function glowTex() {
  const c = cv(128, 128), g = c.getContext("2d");
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.25, "rgba(255,255,255,.45)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  return ctex(c);
}

/**
 * Set text as planes. size = world height of the font's em; split: "word" | "char" | "line" | "block".
 * "\n" forces a line break. Returns { group, parts[{mesh, home, hot, line, i, x, w}], w, h, step, lines }.
 * Origin: left edge (or centre/right by align) at the vertical middle of the first line.
 */
export function words(text, o = {}) {
  const { font = "TBPTwelve", weight = "", px = 160, size = 1, maxW = Infinity, fitW = 0, lineH = 1.1, align = "left",
    hot = [], color = P, hotColor = O, split = "word", track = 0, upper = false } = o;
  let k = size / px;
  const f = `${weight} ${px}px ${font}`.trim();
  const m = cv(8, 8).getContext("2d");
  const setup = (g) => { g.font = f; if (track) g.letterSpacing = `${track * px}px`; g.textBaseline = "middle"; };
  setup(m);
  const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%]+$/g, "");
  const hotSet = new Set(hot.map(norm));
  const sp = m.measureText(" ").width;
  const lines = [];
  for (const para of (upper ? text.toUpperCase() : text).split("\n")) {
    let cur = [], cw = 0;
    for (const tok of para.split(/\s+/).filter(Boolean)) {
      const w = m.measureText(tok).width;
      if (cur.length && (cw + sp + w) * k > maxW) { lines.push({ toks: cur, w: cw }); cur = []; cw = 0; }
      const x = cur.length ? cw + sp : 0;
      cur.push({ tok, w, x, hot: hotSet.has(norm(tok)) }); cw = x + w;
    }
    lines.push({ toks: cur, w: cw });
  }
  const maxLine = Math.max(...lines.map((l) => l.w));
  if (fitW && maxLine * k > fitW) k = fitW / maxLine;
  const group = new THREE.Group(), parts = [];
  const pad = Math.ceil(px * 0.2), ch = Math.ceil(px * 1.5), step = lineH * px;
  const x0 = (l) => (align === "center" ? -l.w / 2 : align === "right" ? -l.w : 0);
  const add = (c, leftPx, yPx, meta) => {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(c.width * k, c.height * k),
      new THREE.MeshBasicMaterial({ map: ctex(c), transparent: true, depthWrite: false }));
    mesh.position.set((leftPx - pad + c.width / 2) * k, -yPx * k, 0); mesh.renderOrder = 10;
    group.add(mesh);
    const part = Object.assign({ mesh, home: mesh.position.clone(), i: parts.length, x: leftPx * k, canvas: c }, meta);
    parts.push(part); return part;
  };
  if (split === "block") {
    const c = cv(Math.ceil(maxLine) + pad * 2, Math.ceil(step * (lines.length - 1) + ch)), g = c.getContext("2d"); setup(g);
    const off = align === "center" ? maxLine / 2 : align === "right" ? maxLine : 0;
    lines.forEach((l, li) => l.toks.forEach((t) => { g.fillStyle = t.hot ? hotColor : color; g.fillText(t.tok, pad + off + x0(l) + t.x, ch / 2 + li * step); }));
    add(c, -off, step * (lines.length - 1) / 2, { w: maxLine * k, line: 0, hot: false });
  } else lines.forEach((l, li) => {
    const draw = (str, left, w, hotFlag, toks) => {
      const c = cv(Math.ceil(w) + pad * 2, ch), g = c.getContext("2d"); setup(g);
      if (toks) toks.forEach((t) => { g.fillStyle = t.hot ? hotColor : color; g.fillText(t.tok, pad + t.x, ch / 2); });
      else { g.fillStyle = hotFlag ? hotColor : color; g.fillText(str, pad, ch / 2); }
      add(c, x0(l) + left, li * step, { w: w * k, line: li, hot: hotFlag, str });
    };
    if (split === "line") draw("", 0, l.w, false, l.toks);
    else for (const t of l.toks) {
      if (split === "word") draw(t.tok, t.x, t.w, t.hot);
      else for (let i = 0; i < t.tok.length; i++) {
        const a = m.measureText(t.tok.slice(0, i)).width, b = m.measureText(t.tok.slice(0, i + 1)).width;
        draw(t.tok[i], t.x + a, b - a, t.hot);
      }
    }
  });
  return { group, parts, w: maxLine * k, h: (step * (lines.length - 1) + px) * k, step: step * k, lines: lines.length, k };
}

/** Small mono label (uppercase, tracked). */
export function mono(text, o = {}) {
  return words(text, Object.assign({ font: "JetBrainsMono", weight: "500", px: 72, size: 0.29, track: 0.06, upper: true, color: O, split: "line" }, o));
}

/** A field of n lamps (instanced spheres): put(i,x,y,z,s), tint(i, THREE.Color, brightness), commit(). */
export function lampField(n, { r = 0.06, seg = 10 } = {}) {
  const mesh = new THREE.InstancedMesh(new THREE.SphereGeometry(r, seg, Math.max(6, seg >> 1)), new THREE.MeshBasicMaterial(), n);
  mesh.frustumCulled = false;
  const d = new THREE.Object3D(), c = new THREE.Color();
  for (let i = 0; i < n; i++) mesh.setColorAt(i, c.set("#111"));
  return {
    mesh, n,
    put(i, x, y, z, s = 1) { d.position.set(x, y, z); d.scale.setScalar(s); d.updateMatrix(); mesh.setMatrixAt(i, d.matrix); },
    tint(i, color, b = 1, off = 0.05) { c.copy(color).multiplyScalar(Math.max(b, off)); mesh.setColorAt(i, c); },
    commit() { mesh.instanceMatrix.needsUpdate = true; mesh.instanceColor.needsUpdate = true; },
  };
}

export const std = (color, rough = 0.7, metal = 0.2, extra = {}) =>
  new THREE.MeshStandardMaterial(Object.assign({ color, roughness: rough, metalness: metal }, extra));
export const box = (w, h, d, mat) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
export const cyl = (r, h, mat, seg = 20) => new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), mat);
