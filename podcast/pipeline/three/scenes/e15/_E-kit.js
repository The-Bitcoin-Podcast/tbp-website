// Ep 15, family E (the emptied house): shared bits for designer E's scenes only.
import { THREE, W, H, clamp, ease, easeOut, rnd, makeStage } from "../stage.js";
export { THREE, W, H, clamp, ease, easeOut, rnd };
export const GREEN = "#57d98a", ORANGE = "#f7931a", PAPER = "#f5f3ee", INK = "#0f0f0f", MUTED = "#9b978d";
export const lerp = (a, b, p) => a + (b - a) * p;

/** Stage with the house at night as backdrop; `voff` lifts the look-at point above the caption zone.
    Draws straight to the canvas (one pass per frame). */
export function stage({ fov = 38, voff = 150, bg = "#070807", fog = [22, 75] } = {}) {
  const s = makeStage({ fov, shift: 0, bloom: [0.1, 0.4, 0.95] });
  s.scene.background = new THREE.Color(bg);
  if (fog) s.scene.fog = new THREE.Fog(bg, fog[0], fog[1]);
  s.camera.setViewOffset(W, H, 0, voff, W, H);
  s.composer = { render: () => s.renderer.render(s.scene, s.camera) };
  return s;
}

export function aim(camera, pos, look, roll = 0) {
  camera.position.set(pos[0], pos[1], pos[2]);
  camera.up.set(Math.sin(roll), Math.cos(roll), 0);
  camera.lookAt(look[0], look[1], look[2]);
  camera.updateMatrixWorld();
}

export function lamps(scene, { amb = 1.6, key = 2.6, pos = [-7, 10, 9], keyColor = "#eef7f0" } = {}) {
  const hemi = new THREE.HemisphereLight("#c3d6cb", "#2a2019", amb); scene.add(hemi);
  const dir = new THREE.DirectionalLight(keyColor, key); dir.position.set(pos[0], pos[1], pos[2]); scene.add(dir);
  return { hemi, dir };
}

export function cv(w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d", { willReadFrequently: true })]; }
export function ctex(w, h, draw) {
  const [c, g] = cv(w, h); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

/** Floorboards / crate boards: rows of planks with seams and grain. Tiles. */
export function boardsTex({ rows = 8, base = [70, 60, 50], vary = 12, size = 1024, seed = 1, nails = false } = {}) {
  const t = ctex(size, size, (g) => {
    const rh = size / rows;
    for (let r = 0; r < rows; r++) {
      const cut = Math.floor(rnd(r, seed + 1) * size);
      [[0, cut, 0], [cut, size, 1]].forEach(([x0, x1, k]) => {
        const u = (rnd(r * 2 + k, seed + 2) - 0.5) * 2 * vary;
        g.fillStyle = `rgb(${Math.round(base[0] + u)},${Math.round(base[1] + u)},${Math.round(base[2] + u)})`;
        g.fillRect(x0, r * rh, x1 - x0, rh);
      });
      for (let i = 0; i < 22; i++) {
        const y = r * rh + rnd(i, r + seed * 7) * rh;
        g.strokeStyle = rnd(i, r + 3) > 0.5 ? "rgba(255,255,255,0.035)" : "rgba(0,0,0,0.10)";
        g.lineWidth = 1 + rnd(i, r + 5) * 1.5;
        g.beginPath(); g.moveTo(0, y);
        for (let x = 0; x <= size; x += 64) g.lineTo(x, y + Math.sin(x * 0.01 + i) * 3);
        g.stroke();
      }
      g.fillStyle = "rgba(0,0,0,0.7)"; g.fillRect(0, r * rh, size, 3); g.fillRect(cut, r * rh, 3, rh);
      if (nails) { g.fillStyle = "rgba(0,0,0,0.55)"; [cut + 14, cut - 14 + size].forEach((x) => { g.beginPath(); g.arc(x % size, r * rh + rh * 0.3, 4, 0, 7); g.arc(x % size, r * rh + rh * 0.7, 4, 0, 7); g.fill(); }); }
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

/** Old plaster with a ghost of striped wallpaper. Tiles roughly. */
export function plasterTex({ base = [62, 68, 64], seed = 3 } = {}) {
  const t = ctex(512, 512, (g, w, h) => {
    g.fillStyle = `rgb(${base[0]},${base[1]},${base[2]})`; g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 64) { g.fillStyle = "rgba(255,255,255,0.03)"; g.fillRect(x + 8, 0, 18, h); g.fillStyle = "rgba(0,0,0,0.06)"; g.fillRect(x + 40, 0, 3, h); }
    for (let i = 0; i < 60; i++) {
      const x = rnd(i, seed) * w, y = rnd(i, seed + 1) * h, r = 20 + rnd(i, seed + 2) * 70;
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, rnd(i, seed + 3) > 0.5 ? "rgba(0,0,0,0.10)" : "rgba(255,255,255,0.03)"); gr.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r);
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

export function floor(scene, { w = 90, d = 60, y = 0, rep = [10, 7], color = "#ffffff", base } = {}) {
  const map = boardsTex({ base: base || [70, 60, 50] }); map.repeat.set(rep[0], rep[1]);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshLambertMaterial({ map, color }));
  m.rotation.x = -Math.PI / 2; m.position.y = y; scene.add(m);
  return m;
}

export function wall(scene, { z = 0, w = 90, h = 20, rep = [9, 2], color = "#ffffff", skirting = true } = {}) {
  const map = plasterTex(); map.repeat.set(rep[0], rep[1]);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshLambertMaterial({ map, color }));
  m.position.set(0, h / 2, z); scene.add(m);
  if (skirting) {
    const s = box(w, 0.46, 0.12, "#4a524b"); s.position.set(0, 0.23, z + 0.06); scene.add(s);
    const s2 = box(w, 0.06, 0.16, "#5a635b"); s2.position.set(0, 0.49, z + 0.08); scene.add(s2);
  }
  return m;
}

export function box(w, h, d, color, opts = {}) {
  return new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshLambertMaterial({ color, ...opts }));
}

/** A soft pool of light (additive). */
export function glow(w, h, color = GREEN, opacity = 0.4) {
  const map = ctex(256, 256, (g) => {
    const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.5, "rgba(255,255,255,0.35)"); gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  });
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, color, transparent: true, opacity,
    blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false }));
}

/** Light through a shuttered window: n soft bars, optionally leaning (shear). Additive. */
export function slatLight(w, h, { n = 9, color = "#9fe8bd", opacity = 0.3, shear = 0.4 } = {}) {
  const map = ctex(512, 512, (g, cw, ch) => {
    const bh = ch / n;
    for (let i = 0; i < n; i++) {
      const y = i * bh, gr = g.createLinearGradient(0, y, 0, y + bh);
      gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(0.2, "rgba(255,255,255,1)");
      gr.addColorStop(0.58, "rgba(255,255,255,1)"); gr.addColorStop(0.8, "rgba(255,255,255,0)"); gr.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = gr; g.fillRect(0, y, cw, bh);
    }
    g.globalCompositeOperation = "destination-in";
    let e = g.createLinearGradient(0, 0, cw, 0);
    e.addColorStop(0, "rgba(0,0,0,0)"); e.addColorStop(0.14, "#000"); e.addColorStop(0.86, "#000"); e.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = e; g.fillRect(0, 0, cw, ch);
    e = g.createLinearGradient(0, 0, 0, ch);
    e.addColorStop(0, "rgba(0,0,0,0)"); e.addColorStop(0.1, "#000"); e.addColorStop(0.9, "#000"); e.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = e; g.fillRect(0, 0, cw, ch);
  });
  const geo = new THREE.PlaneGeometry(w, h, 1, 1);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) + shear * p.getY(i));
  return new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map, color, transparent: true, opacity,
    blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false }));
}

/** Dust hanging in the lamp light. Returns update(t). */
export function motes(scene, n, c, s, color = "#bfeed2", size = 0.045) {
  const pos = new Float32Array(n * 3);
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color, size, transparent: true, opacity: 0.5,
    blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
  scene.add(pts);
  return (t) => {
    for (let i = 0; i < n; i++) {
      const fy = (rnd(i, 2) + t * 0.012 * (0.4 + rnd(i, 4))) % 1;
      pos[i * 3] = c[0] + (rnd(i, 1) - 0.5) * s[0] + 0.35 * Math.sin(t * 0.31 + i * 1.7);
      pos[i * 3 + 1] = c[1] + (0.5 - fy) * s[1];
      pos[i * 3 + 2] = c[2] + (rnd(i, 3) - 0.5) * s[2] + 0.25 * Math.cos(t * 0.27 + i * 2.3);
    }
    geo.attributes.position.needsUpdate = true;
  };
}

/** A dust sheet thrown over furniture: boxes = [{x, z, a, c, h}] (centre, half-extents, height). */
export function drape(boxes, { n = 44, color = "#8d9089", seed = 1, folds = 9, opts = {} } = {}) {
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
  const reach = (h) => 0.45 + 0.14 * h;
  for (const b of boxes) { const r = reach(b.h) + 0.5; x0 = Math.min(x0, b.x - b.a - r); x1 = Math.max(x1, b.x + b.a + r); z0 = Math.min(z0, b.z - b.c - r); z1 = Math.max(z1, b.z + b.c + r); }
  const geo = new THREE.PlaneGeometry(x1 - x0, z1 - z0, n, n); geo.rotateX(-Math.PI / 2);
  const p = geo.attributes.position, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) + cx, z = p.getZ(i) + cz;
    let y = 0.03 + 0.02 * Math.sin(x * 5 + seed) * Math.cos(z * 4);
    for (const b of boxes) {
      const dx = Math.abs(x - b.x) - b.a, dz = Math.abs(z - b.z) - b.c;
      const d = Math.max(dx, dz, 0), th = Math.atan2(z - b.z, x - b.x);
      const r = reach(b.h) * (1 + 0.3 * Math.sin(th * folds + seed * 1.7) + 0.12 * Math.sin(th * folds * 2.3 + seed));
      const q = clamp(d / r), fall = 1 - q * q * (3 - 2 * q);
      const sag = d === 0 ? 0.05 * b.h * Math.max(0, 1 - 6 * Math.min(-dx / b.a, -dz / b.c)) : 0;
      y = Math.max(y, b.h * Math.pow(fall, 0.8) - (d === 0 ? 0.1 - sag : 0) + (d === 0 ? 0.1 : 0));
    }
    p.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  return new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color, side: THREE.DoubleSide, ...opts }));
}

/** A flat piece of lettering in the scene (kept crisp: not tone-mapped). */
export function textPlane(wu, pw, ph, draw, opts = {}) {
  const map = ctex(pw, ph, draw);
  return new THREE.Mesh(new THREE.PlaneGeometry(wu, wu * ph / pw),
    new THREE.MeshBasicMaterial({ map, transparent: true, toneMapped: false, depthWrite: false, fog: false, ...opts }));
}

/** Set g.font from a template ("% TBPTwelve" -> "120px TBPTwelve"), shrinking px until `text` fits maxW. */
export function fit(g, text, tpl, px, maxW) {
  g.font = tpl.replace("%", px + "px");
  const w = g.measureText(text).width;
  if (w > maxW) { px = Math.floor(px * maxW / w); g.font = tpl.replace("%", px + "px"); }
  return px;
}
export function wrap(g, text, maxW) {
  const out = []; let cur = "";
  for (const w of text.split(/\s+/)) {
    const nx = cur ? cur + " " + w : w;
    if (g.measureText(nx).width > maxW && cur) { out.push(cur); cur = w; } else cur = nx;
  }
  if (cur) out.push(cur);
  return out;
}

/** Put an HTML label at a 3D point (call after aim()). */
const _v = new THREE.Vector3();
export function place(el, camera, p, a = 1, dx = 0, dy = 0) {
  _v.set(p[0], p[1], p[2]).project(camera);
  el.style.left = `${(_v.x * 0.5 + 0.5) * W + dx}px`;
  el.style.top = `${(-_v.y * 0.5 + 0.5) * H + dy}px`;
  el.style.opacity = a;
}
