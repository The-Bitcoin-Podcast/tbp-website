// Ep 15, family A: the clippings file. Steel drawers, envelopes, cut paper, a green-shaded lamp at night.
import { THREE, W, H, clamp, ease, easeOut, easeIn, rnd, makeStage, ready } from "../stage.js";
export { THREE, W, H, clamp, ease, easeOut, easeIn, rnd, ready };

export const INK = "#0f0f0f", PAPER = "#f5f3ee", ORANGE = "#f7931a", GREEN = "#57d98a", MUTED = "#9b978d", LINE = "#2a2a28", RED = "#ff5a4a";
export const NEWS = "#e9e5d9", MANILA = "#cdc6b4", TYPE = "#161614";
export const DISP = "TBPTwelve", CUT = "TBPTwelveCut", MONO = "JetBrainsMono", SANS = "InterTight";
export const $ = (id) => document.getElementById(id);
export const lerp = (a, b, k) => a + (b - a) * k;
export const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%]+$/g, "");

export async function fonts() {
  await Promise.all(["64px TBPTwelve", "64px TBPTwelveCut", "800 64px InterTight", "700 64px InterTight", "600 64px InterTight",
    "500 26px JetBrainsMono", "700 26px JetBrainsMono"].map((f) => document.fonts.load(f)));
  const st = document.createElement("style");
  st.textContent = `.a{position:absolute;opacity:0;white-space:nowrap;text-shadow:0 2px 14px rgba(0,0,0,.85)}
    .k{left:120px;top:58px;font:500 26px JetBrainsMono;letter-spacing:.06em;color:${ORANGE};text-transform:uppercase}
    .m{font:500 26px JetBrainsMono;letter-spacing:.05em;color:${MUTED};text-transform:uppercase}
    .g{color:${GREEN}} .o{color:${ORANGE}} .p{color:${PAPER}}`;
  document.head.append(st);
}
export function fade(el, a, dx = 0, dy = 0) { el.style.opacity = a; el.style.transform = `translate(${(1 - a) * dx}px,${(1 - a) * dy}px)`; }

export function canvasTex(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16;
  return t;
}

/** The room at night: near-black, a pool of lamp green off to one side, one warm key with shadows. */
export function room({ fov = 30, bloom = [0.12, 0.5, 0.92], lift = 170, key = [5, 13, 7], keyI = 2.6, span = 14, env = 0.5,
  glow = [0.1, 1.0], fog = [42, 95], lampAt = [-8, 6, 4], lampI = 90 } = {}) {
  const st = makeStage({ fov, shift: 0, bloom });
  const { renderer, scene, camera } = st;
  camera.setViewOffset(W, H, 0, lift, W, H);       // the look-at point sits `lift` px above centre, clear of the captions
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  scene.background = canvasTex(960, 540, (g, w, h) => {
    g.fillStyle = "#0a0b0a"; g.fillRect(0, 0, w, h);
    let r = g.createRadialGradient(w * glow[0], h * glow[1], 0, w * glow[0], h * glow[1], w * 0.75);
    r.addColorStop(0, "rgba(87,217,138,0.15)"); r.addColorStop(1, "rgba(87,217,138,0)");
    g.fillStyle = r; g.fillRect(0, 0, w, h);
    r = g.createRadialGradient(w * 0.75, -h * 0.2, 0, w * 0.75, -h * 0.2, w * 0.6);
    r.addColorStop(0, "rgba(245,243,238,0.06)"); r.addColorStop(1, "rgba(245,243,238,0)");
    g.fillStyle = r; g.fillRect(0, 0, w, h);
  });
  const box = new THREE.Scene(); box.background = new THREE.Color("#030403");
  const panel = (col, w, h, pos, k) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(...pos); m.lookAt(0, 0, 0); box.add(m);
  };
  panel("#fff1dc", 14, 6, [3, 13, 2], 4.2);
  panel(GREEN, 3, 10, [-15, 4, 3], 3.4);
  panel(ORANGE, 2, 6, [15, 5, -5], 2.2);
  panel("#ffffff", 22, 2.4, [0, 5, 17], 1.3);
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(box, 0.03).texture;
  scene.environmentIntensity = env;
  const keyL = new THREE.DirectionalLight("#fff1dc", keyI); keyL.position.set(...key); keyL.castShadow = true;
  keyL.shadow.mapSize.set(2048, 2048); keyL.shadow.bias = -0.0004; keyL.shadow.normalBias = 0.02; keyL.shadow.radius = 5;
  Object.assign(keyL.shadow.camera, { left: -span, right: span, top: span, bottom: -span, near: 1, far: 70 });
  scene.add(keyL, keyL.target, new THREE.HemisphereLight("#dff3e6", "#120f0a", 0.28));
  const lamp = new THREE.PointLight("#8ff0b4", lampI, 45, 1.5); lamp.position.set(...lampAt); scene.add(lamp);
  scene.fog = new THREE.Fog("#0a0b0a", fog[0], fog[1]);
  return { ...st, keyL, lamp };
}

/** The desk top (or any big dark ground): `mat` draws a faint green cutting-mat grid on it. */
export function desk(scene, { size = 120, col = "#171917", mat = false, y = 0, rep = 10 } = {}) {
  const tex = canvasTex(1024, 1024, (g, w, h) => {
    g.fillStyle = col; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 5000; i++) { g.fillStyle = `rgba(${rnd(i, 3) > 0.5 ? "255,255,255" : "0,0,0"},${0.02 + 0.05 * rnd(i, 4)})`; g.fillRect(rnd(i, 1) * w, rnd(i, 2) * h, 1 + rnd(i, 5) * 2, 1 + rnd(i, 6) * 2); }
    if (mat) {
      g.strokeStyle = "rgba(87,217,138,0.20)"; g.lineWidth = 2;
      for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, h); g.moveTo(0, i * 128); g.lineTo(w, i * 128); g.stroke(); }
      g.strokeStyle = "rgba(87,217,138,0.07)"; g.lineWidth = 1;
      for (let i = 0; i <= 32; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32, h); g.moveTo(0, i * 32); g.lineTo(w, i * 32); g.stroke(); }
    }
  });
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(rep, rep);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.82, metalness: 0.05 }));
  m.rotation.x = -Math.PI / 2; m.position.y = y; m.receiveShadow = true; scene.add(m);
  return m;
}

export const steel = (col = "#3b423e", rough = 0.46, metal = 0.6) => new THREE.MeshStandardMaterial({ color: col, roughness: rough, metalness: metal });
export const matte = (col, rough = 0.85) => new THREE.MeshStandardMaterial({ color: col, roughness: rough, metalness: 0 });
export function box(w, h, d, mat, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; return m;
}
export function cyl(r0, r1, h, mat, x = 0, y = 0, z = 0, seg = 28) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, seg), mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; return m;
}

/** Paper ground with a little tooth. */
export function paper(g, w, h, col = NEWS, seed = 1) {
  g.fillStyle = col; g.fillRect(0, 0, w, h);
  const n = Math.min(2600, (w * h) / 500);
  for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${rnd(i, seed) > 0.5 ? "255,255,255" : "40,34,20"},${0.03 + 0.05 * rnd(i, seed + 4)})`; g.fillRect(rnd(i, seed + 1) * w, rnd(i, seed + 2) * h, 1 + rnd(i, seed + 3) * 2.4, 1 + rnd(i, seed + 5) * 2.4); }
}
/** Body text nobody can read: word-length bars standing in for the rest of a column. */
export function greek(g, x, y, w, rows, lh, seed = 1, col = "rgba(22,22,20,.30)", th = 0.34) {
  g.fillStyle = col;
  for (let r = 0; r < rows; r++) {
    let cx = x; const end = x + w * (r === rows - 1 ? 0.35 + 0.4 * rnd(r, seed) : 1);
    for (let k = 0; cx < end - lh * 0.5 && k < 60; k++) {
      const ww = Math.min(lh * (0.6 + 2.6 * rnd(r * 61 + k, seed + 1)), end - cx);
      g.fillRect(cx, y + r * lh, ww, lh * th); cx += ww + lh * 0.3;
    }
  }
}
export function wrap(g, text, maxW) {
  const out = []; let cur = "";
  for (const w of text.split(/\s+/)) { const tr = cur ? cur + " " + w : w; if (g.measureText(tr).width > maxW && cur) { out.push(cur); cur = w; } else cur = tr; }
  if (cur) out.push(cur); return out;
}
/** One line, word by word, `hot` words in another colour (or over a highlighter bar). Returns the line's width. */
export function words(g, s, x, y, { font, col = TYPE, hot = null, hotCol = ORANGE, bar = null, align = "left", ls = 0 } = {}) {
  g.font = font; g.textBaseline = "middle"; g.textAlign = "left"; g.letterSpacing = `${ls}px`;
  const ws = s.split(" "), sp = g.measureText(" ").width, wd = ws.map((w) => g.measureText(w).width);
  const total = wd.reduce((a, b) => a + b, 0) + sp * (ws.length - 1);
  let cx = align === "center" ? x - total / 2 : align === "right" ? x - total : x;
  const size = parseFloat(font.match(/(\d+(\.\d+)?)px/)[1]);
  ws.forEach((w, i) => {
    const h = hot && hot.has(norm(w));
    if (h && bar) { g.fillStyle = bar; g.fillRect(cx - sp * 0.52, y - size * 0.56, wd[i] + sp * 1.04, size * 1.1); }
    g.fillStyle = h && !bar ? hotCol : col; g.fillText(w, cx, y); cx += wd[i] + sp;
  });
  return total;
}
export function fitPx(g, s, fam, px, maxW, ls = 0) {
  g.letterSpacing = `${ls}px`;
  for (let p = px; p > 8; p -= 1) { g.font = fam.replace("#", p); if (g.measureText(s).width <= maxW) return p; }
  return 8;
}

/** A flat piece of paper (or card) w x h world units, drawn on a canvas `D` px per unit. Faces +Z. */
export function sheet(w, h, draw, { D = 160, emissive = 0.16, rough = 0.9, shadow = true, alpha = false } = {}) {
  const cw = Math.round(w * D), ch = Math.round(h * D);
  const c = document.createElement("canvas"); c.width = cw; c.height = ch; const g = c.getContext("2d");
  draw(g, cw, ch, D);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 16;
  const mat = new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: "#ffffff", emissiveIntensity: emissive, roughness: rough,
    metalness: 0, side: THREE.DoubleSide, transparent: alpha, alphaTest: alpha ? 0.02 : 0 });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.castShadow = shadow; m.receiveShadow = shadow;
  m.userData = { w, h, g, cw, ch, D, tex };
  m.redraw = (fn) => { fn(g, cw, ch, D); tex.needsUpdate = true; };
  return m;
}
/** A cut-out: rows of type on a strip of newsprint. rows: [{ s, fam: "#px TBPTwelve", size (units), col, ls }]. */
export function clip({ w, rows, pad = 0.2, gap = 0.1, bg = NEWS, ink = TYPE, hot = [], hotCol = ORANGE, bar = null, align = "left", seed = 1,
  emissive = 0.1, D = 160, rule = 0, lead = 1.16 }) {
  const hotSet = new Set(hot.map(norm));
  const h = pad * 2 + rows.reduce((a, r) => a + r.size * (r.lead || lead), 0) + gap * (rows.length - 1) + (rule ? 0.12 : 0);
  const m = sheet(w, h, (g, cw, ch) => {
    paper(g, cw, ch, bg, seed);
    let y = pad * D;
    if (rule) { g.fillStyle = ink; g.fillRect(pad * D, y, cw - 2 * pad * D, rule * D); y += 0.12 * D; }
    for (const r of rows) {
      const fam = r.fam || `#px ${DISP}`; const lsU = (r.ls || 0) * r.size * D;
      const px = fitPx(g, r.s, fam, Math.round(r.size * D), cw - 2 * pad * D, lsU);
      const rh = r.size * (r.lead || lead) * D;
      const x = align === "center" ? cw / 2 : pad * D;
      words(g, r.s, x, y + rh / 2, { font: fam.replace("#", px), col: r.col || ink, hot: hotSet, hotCol, bar, align, ls: lsU });
      y += rh + gap * D;
    }
  }, { emissive, D });
  return m;
}
/** Lay a sheet on the desk: top of the sheet points away from the camera (-z). Returns a group to move and turn. */
export function lay(m, x = 0, y = 0.03, z = 0, turn = 0) {
  const G = new THREE.Group(); m.rotation.x = -Math.PI / 2; G.add(m); G.position.set(x, y, z); G.rotation.y = turn; return G;
}
/** Drop a laid group in from above between t0 and t0+d, landing with a small settle. */
export function drop(G, t, t0, { d = 0.42, y = 0.03, from = 5, turn = 0, spin = 0.25, dx = 0, dz = 0, x = 0, z = 0 } = {}) {
  const k = easeOut((t - t0) / d), u = 1 - k;
  G.visible = t >= t0;
  G.position.set(x + dx * u, y + from * u * u, z + dz * u);
  G.rotation.y = turn + spin * u;
  G.rotation.z = 0.5 * u * (spin >= 0 ? 1 : -1);
}

/** Dust in the lamp light, always drifting. */
export function motes(scene, n = 220, span = [24, 9, 14], y0 = 0.3, size = 0.045) {
  const pos = new Float32Array(n * 3), geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: "#cfe8d6", size, transparent: true, opacity: 0.5, depthWrite: false }));
  pts.frustumCulled = false; scene.add(pts);
  return (t) => {
    for (let i = 0; i < n; i++) {
      pos[i * 3] = (rnd(i, 31) - 0.5) * span[0] + 0.5 * Math.sin(t * 0.23 + i);
      pos[i * 3 + 1] = y0 + ((rnd(i, 32) * span[1] + t * (0.05 + 0.09 * rnd(i, 34))) % span[1]);
      pos[i * 3 + 2] = (rnd(i, 33) - 0.5) * span[2] + 0.4 * Math.cos(t * 0.19 + i * 1.7);
    }
    geo.attributes.position.needsUpdate = true;
  };
}
/** The lamp is never quite still: a slow sway of the key so the shadows keep breathing. */
export function sway(keyL, t, base, amt = 0.8) {
  keyL.position.set(base[0] + amt * Math.sin(t * 0.5), base[1], base[2] + amt * 0.7 * Math.cos(t * 0.37));
}

/** An envelope standing up (faces +Z): body w x h with a tab on its top edge; `draw` paints the face. */
export function envelope(w, h, { tab = [0.1, 0.3], tabH = 0.34, col = MANILA, draw = null, D = 120, tabCol = null, emissive = 0.12, seed = 1 } = {}) {
  const G = new THREE.Group();
  const face = sheet(w, h + tabH, (g, cw, ch, d) => {
    g.clearRect(0, 0, cw, ch);
    const ty = tabH * d, x0 = tab[0] * cw, tw = tab[1] * cw;
    g.save(); g.beginPath();
    g.moveTo(0, ty); g.lineTo(x0, ty); g.lineTo(x0 + ty * 0.25, 0); g.lineTo(x0 + tw - ty * 0.25, 0); g.lineTo(x0 + tw, ty); g.lineTo(cw, ty); g.lineTo(cw, ch); g.lineTo(0, ch); g.closePath(); g.clip();
    paper(g, cw, ch, col, seed);
    if (tabCol) { g.fillStyle = tabCol; g.fillRect(x0, 0, tw, ty); }
    g.strokeStyle = "rgba(20,18,12,.22)"; g.lineWidth = 2; g.strokeRect(1, ty + 1, cw - 2, ch - ty - 2);
    if (draw) draw(g, cw, ch, d, { ty, x0, tw });
    g.restore();
  }, { D, alpha: true, emissive });
  face.position.y = (h + tabH) / 2;
  G.add(face); G.userData = { face, w, h, tabH };
  return G;
}
