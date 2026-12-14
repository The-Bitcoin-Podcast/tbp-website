// Ep 14, family B "the album": a photograph album in a genealogist's study at night.
// Black album pages with captions in white ink, corner mounts, group portraits whose figures are plain
// silhouettes, prints that develop, tear, drop, flip and turn. Every texture is drawn on a canvas.
import { THREE, clamp, ease, easeOut, easeIn, rnd, makeStage, ready, W, H } from "../stage.js";
export { THREE, clamp, ease, easeOut, easeIn, rnd, ready, W, H };

export const ORANGE = "#f7931a", COBALT = "#6f8cff", PAPER = "#f5f3ee", MUTED = "#9b978d";
export const INKW = "#f3efe6", PAGE = "#121110", DARKINK = "#1c1a17", SIL = "#221f1b";

export async function fonts() {
  await Promise.all(["64px TBPTwelve", "64px TBPTwelveCut", "800 64px InterTight", "700 64px InterTight",
    "600 64px InterTight", "500 26px JetBrainsMono"].map((f) => document.fonts.load(f)));
}
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export function cv(w, h) { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")]; }
let ANISO = 8;
export function ctex(c) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = ANISO; return t; }
export const smooth = (a, b, x) => ease((x - a) / (b - a));
export const lerp = (a, b, k) => a + (b - a) * k;
export const fmt = (n) => Math.round(n).toLocaleString("en-US");

/** The study: warm lamp pool in the dark, a cobalt cool at the edge, a walnut desk, lamp + rim light. */
export function study({ fov = 30, bloom = [0.28, 0.5, 0.9], pool = [0.5, 0.42], key = [-7, 20, 9], keyI = 2.4,
  hemiI = 0.5, desk = true, shadows = true } = {}) {
  const st = makeStage({ fov, shift: 0, bloom });
  const { renderer, scene } = st;
  ANISO = renderer.capabilities.getMaxAnisotropy();
  const [c, g] = cv(W, H);
  g.fillStyle = "#0b0a09"; g.fillRect(0, 0, W, H);
  let r = g.createRadialGradient(W * pool[0], H * pool[1], 0, W * pool[0], H * pool[1], 1150);
  r.addColorStop(0, "rgba(255,205,150,0.09)"); r.addColorStop(1, "rgba(255,205,150,0)");
  g.fillStyle = r; g.fillRect(0, 0, W, H);
  r = g.createRadialGradient(-W * 0.05, -H * 0.1, 0, -W * 0.05, -H * 0.1, 1000);
  r.addColorStop(0, "rgba(111,140,255,0.07)"); r.addColorStop(1, "rgba(111,140,255,0)");
  g.fillStyle = r; g.fillRect(0, 0, W, H);
  scene.background = ctex(c);

  renderer.shadowMap.enabled = shadows; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const hemi = new THREE.HemisphereLight("#fff0da", "#0a0c14", hemiI); scene.add(hemi);
  const lamp = new THREE.SpotLight("#ffe4bd", keyI, 0, 0.62, 0.75, 0);
  lamp.position.set(...key); lamp.castShadow = shadows;
  lamp.shadow.mapSize.set(2048, 2048); lamp.shadow.bias = -0.0005; lamp.shadow.camera.near = 4; lamp.shadow.camera.far = 80;
  scene.add(lamp, lamp.target);
  const rim = new THREE.DirectionalLight(COBALT, 0.45); rim.position.set(9, 5, -10); scene.add(rim);

  let deskMesh = null;
  if (desk) {
    const [dc, dg] = cv(1024, 1024);
    dg.fillStyle = "#140f0b"; dg.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 340; i++) {
      const y0 = rnd(i, 1) * 1024, a = 0.02 + 0.05 * rnd(i, 2), wv = 2 + 6 * rnd(i, 3);
      dg.strokeStyle = rnd(i, 4) > 0.5 ? `rgba(120,78,46,${a})` : `rgba(0,0,0,${a * 2})`;
      dg.lineWidth = 1 + 3 * rnd(i, 5); dg.beginPath();
      for (let x = 0; x <= 1024; x += 32) dg.lineTo(x, y0 + wv * Math.sin(x * 0.006 + i));
      dg.stroke();
    }
    const dt = ctex(dc); dt.wrapS = dt.wrapT = THREE.RepeatWrapping; dt.repeat.set(5, 5);
    deskMesh = new THREE.Mesh(new THREE.PlaneGeometry(140, 140),
      new THREE.MeshStandardMaterial({ map: dt, roughness: 0.62, metalness: 0 }));
    deskMesh.rotation.x = -Math.PI / 2; deskMesh.position.y = -0.02; deskMesh.receiveShadow = true; scene.add(deskMesh);
  }
  return { ...st, lamp, rim, hemi, desk: deskMesh };
}

/** Motes of dust drifting in the lamp light. Returns update(t). */
export function motes(scene, { n = 140, box = [24, 8, 14], centre = [0, 4, 0], color = "#ffe2bf", size = 0.08, opacity = 0.45 } = {}) {
  const pos = new Float32Array(n * 3), geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const [mc, mg] = cv(32, 32);
  const rg = mg.createRadialGradient(16, 16, 0, 16, 16, 16); rg.addColorStop(0, "rgba(255,255,255,1)"); rg.addColorStop(1, "rgba(255,255,255,0)");
  mg.fillStyle = rg; mg.fillRect(0, 0, 32, 32);
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color, size, map: new THREE.CanvasTexture(mc), transparent: true, opacity, depthWrite: false }));
  pts.frustumCulled = false; scene.add(pts);
  return (t) => {
    for (let i = 0; i < n; i++) {
      const sp = 0.06 + 0.14 * rnd(i, 11);
      const y = (rnd(i, 12) * box[1] + t * sp) % box[1];
      pos[i * 3] = centre[0] + (rnd(i, 13) - 0.5) * box[0] + 0.4 * Math.sin(t * (0.3 + rnd(i, 14)) + i);
      pos[i * 3 + 1] = centre[1] - box[1] / 2 + y;
      pos[i * 3 + 2] = centre[2] + (rnd(i, 15) - 0.5) * box[2] + 0.3 * Math.cos(t * 0.4 + i * 1.7);
    }
    geo.attributes.position.needsUpdate = true;
  };
}

/** A drawable album page (or any flat paper) of wu x hu world units at ppu canvas px per unit.
 *  Layout coordinates on it: px from the top-left. */
export function sheet(wu, hu, ppu = 150, { base = PAGE, fibre = 1, light = false } = {}) {
  const pw = Math.round(wu * ppu), ph = Math.round(hu * ppu);
  const [bc, bg] = cv(pw, ph);
  bg.fillStyle = base; bg.fillRect(0, 0, pw, ph);
  const n = Math.round((pw * ph) / 700 * fibre);
  for (let i = 0; i < n; i++) {
    const l = rnd(i, 3) > 0.45;
    bg.fillStyle = light ? (l ? `rgba(255,255,255,${0.1 + 0.2 * rnd(i, 4)})` : `rgba(90,70,40,${0.04 + 0.06 * rnd(i, 5)})`)
      : (l ? `rgba(255,246,230,${0.018 + 0.035 * rnd(i, 4)})` : `rgba(0,0,0,${0.12 + 0.2 * rnd(i, 5)})`);
    bg.save(); bg.translate(rnd(i, 6) * pw, rnd(i, 7) * ph); bg.rotate(rnd(i, 8) * Math.PI);
    bg.fillRect(0, 0, 2 + 9 * rnd(i, 9), 1.3); bg.restore();
  }
  const vg = bg.createRadialGradient(pw / 2, ph / 2, Math.min(pw, ph) * 0.35, pw / 2, ph / 2, Math.max(pw, ph) * 0.75);
  vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, light ? "rgba(80,60,30,0.18)" : "rgba(0,0,0,0.35)");
  bg.fillStyle = vg; bg.fillRect(0, 0, pw, ph);
  const [c, g] = cv(pw, ph); const tex = ctex(c);
  const s = {
    c, g, tex, pw, ph, ppu, wu, hu, base: bc,
    clear() { g.globalAlpha = 1; g.globalCompositeOperation = "source-over"; g.drawImage(bc, 0, 0); return s; },
    up() { tex.needsUpdate = true; },
    // world-flat coords (x right, z down, origin at the sheet's centre) -> canvas px
    X: (x) => (x / wu + 0.5) * pw, Z: (z) => (z / hu + 0.5) * ph, U: (u) => u * ppu,
  };
  s.clear();
  return s;
}
/** Page material: lit paper whose ink also carries a little of its own light, so captions stay legible. */
export function pageMat(tex, { glow = 0.32, rough = 0.88, side = THREE.FrontSide } = {}) {
  return new THREE.MeshStandardMaterial({ map: tex, roughness: rough, metalness: 0, emissive: "#ffffff", emissiveMap: tex, emissiveIntensity: glow, side });
}
/** A flat plane lying on the XZ plane (texture top towards -z). */
export function flat(wu, hu, mat, sx = 1, sz = 1) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(wu, hu, sx, sz), mat);
  m.rotation.x = -Math.PI / 2; m.receiveShadow = true; return m;
}

// ---------- text on canvases ----------
export function setF(g, { fam = "TBPTwelve", px = 64, w = "", ls = 0 } = {}) {
  g.font = `${w ? w + " " : ""}${px}px ${fam}`; g.letterSpacing = `${ls}px`;
}
export function tw(g, s, o) { setF(g, o); return g.measureText(s).width; }
export function fitPx(g, s, o, maxW) { let px = o.px; while (px > 12 && tw(g, s, { ...o, px }) > maxW) px -= 2; return px; }
export function put(g, s, x, y, o = {}) {
  setF(g, o); g.fillStyle = o.color || INKW; g.globalAlpha = o.a ?? 1;
  g.textAlign = o.align || "left"; g.textBaseline = "alphabetic"; g.fillText(s, x, y); g.globalAlpha = 1;
}
const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%]+$/g, "");
/** Word-wrap `text` to maxW. Returns lines [{words:[{s,x,w,hot}], w}]. "\n" forces a break. */
export function wrap(g, text, o, maxW, hot = []) {
  const hs = new Set(hot.map(norm)); setF(g, o);
  const sp = g.measureText(" ").width, lines = [];
  for (const para of text.split("\n")) {
    let line = [], x = 0;
    for (const s of para.split(/\s+/).filter(Boolean)) {
      const w = g.measureText(s).width;
      if (line.length && x + w > maxW) { lines.push(line); line = []; x = 0; }
      line.push({ s, x, w, hot: hs.has(norm(s)) }); x += w + sp;
    }
    lines.push(line);
  }
  return lines.map((l) => ({ words: l, w: l.length ? l[l.length - 1].x + l[l.length - 1].w : 0 }));
}
/** Draw wrapped lines at (x, y0) baseline with line height lh. reveal(lineIdx, wordIdx) -> alpha (optional). */
export function drawLines(g, lines, x, y0, lh, o, { color = INKW, hotColor = ORANGE, align = "left", reveal = null } = {}) {
  setF(g, o); g.textAlign = "left"; g.textBaseline = "alphabetic";
  lines.forEach((ln, i) => {
    const ox = align === "center" ? x - ln.w / 2 : align === "right" ? x - ln.w : x;
    ln.words.forEach((wd, j) => {
      const a = reveal ? reveal(i, j) : 1; if (a <= 0) return;
      g.globalAlpha = a; g.fillStyle = wd.hot ? hotColor : color; g.fillText(wd.s, ox + wd.x, y0 + i * lh);
    });
  });
  g.globalAlpha = 1;
}

// ---------- prints ----------
/** One plain silhouette, half length: head and shoulders down to the bottom edge. */
export function figure(g, cx, base, h, wd) {
  const r = h * 0.12, hy = base - h + r;
  g.beginPath(); g.ellipse(cx, hy, r * 0.86, r, 0, 0, Math.PI * 2); g.fill();
  g.beginPath();
  g.moveTo(cx - r * 0.38, hy + r * 0.8); g.lineTo(cx + r * 0.38, hy + r * 0.8);
  g.lineTo(cx + r * 0.42, hy + r * 1.3);
  g.bezierCurveTo(cx + wd * 0.28, hy + r * 1.35, cx + wd * 0.47, hy + r * 1.6, cx + wd * 0.5, hy + r * 2.6);
  g.lineTo(cx + wd * 0.54, base + 4); g.lineTo(cx - wd * 0.54, base + 4); g.lineTo(cx - wd * 0.5, hy + r * 2.6);
  g.bezierCurveTo(cx - wd * 0.47, hy + r * 1.6, cx - wd * 0.28, hy + r * 1.35, cx - r * 0.42, hy + r * 1.3);
  g.closePath(); g.fill();
}
/** Positions for a group of n figures: back row standing, front row between them. gap splits it in two clusters. */
export function group(n, seed = 1, { gap = 0, splitAt = null } = {}) {
  const back = Math.ceil(n / 2), front = n - back, out = [];
  const span = (k, i) => (k === 1 ? 0.5 : 0.12 + (0.76 * i) / (k - 1));
  for (let i = 0; i < back; i++) out.push({ x: span(back, i), row: 0, s: 0.92 + 0.14 * rnd(i + seed, 21) });
  for (let i = 0; i < front; i++) out.push({ x: front === 1 ? 0.5 : 0.2 + (0.6 * i) / (front - 1) + (0.6 / (front - 1 || 1)) * 0.0, row: 1, s: 0.84 + 0.14 * rnd(i + seed, 22) });
  if (gap) {
    const cut = splitAt ?? 0.5;
    for (const f of out) { const side = f.x < cut ? -1 : 1; f.x = cut + (f.x - cut) * (1 - gap) + side * gap * 0.5; }
  }
  return out;
}
/** A silver-print group portrait with a paper border. foot = thicker bottom border (fraction of height). */
export function portrait(pw, ph, { n = 6, seed = 1, border = 0.05, foot = null, figs = null, tone = 0, pram = false } = {}) {
  const [c, g] = cv(pw, ph);
  const b = Math.round(Math.min(pw, ph) * border), fb = foot != null ? Math.round(ph * foot) : b;
  g.fillStyle = "#ebe4d4"; g.fillRect(0, 0, pw, ph);
  const ix = b, iy = b, iw = pw - 2 * b, ih = ph - b - fb;
  g.save(); g.beginPath(); g.rect(ix, iy, iw, ih); g.clip();
  const lg = g.createLinearGradient(0, iy, 0, iy + ih);
  const t0 = ["#b4ab99", "#a9a69c", "#b9a88e"][tone % 3];
  lg.addColorStop(0, t0); lg.addColorStop(0.6, "#8b8273"); lg.addColorStop(1, "#5a5349");
  g.fillStyle = lg; g.fillRect(ix, iy, iw, ih);
  const hl = g.createRadialGradient(ix + iw * (0.4 + 0.2 * rnd(seed, 1)), iy + ih * 0.32, 0, ix + iw * 0.5, iy + ih * 0.4, Math.max(iw, ih) * 0.6);
  hl.addColorStop(0, "rgba(255,246,225,0.32)"); hl.addColorStop(1, "rgba(255,246,225,0)");
  g.fillStyle = hl; g.fillRect(ix, iy, iw, ih);
  g.fillStyle = SIL;
  if (pram) drawPram(g, ix + iw * 0.5, iy + ih * 0.86, ih * 0.62);
  else {
    const list = figs || group(n, seed);
    const hb = Math.min(ih * 0.8, iw * 0.9 / Math.max(2, Math.ceil(list.length / 2)) * 1.5);
    for (const f of list.filter((f) => f.row === 0)) figure(g, ix + iw * f.x, iy + ih * 1.02, hb * f.s, hb * 0.62 * f.s);
    for (const f of list.filter((f) => f.row === 1)) figure(g, ix + iw * f.x, iy + ih * 1.06, hb * 0.8 * f.s, hb * 0.6 * f.s);
  }
  const vg = g.createRadialGradient(ix + iw / 2, iy + ih / 2, Math.min(iw, ih) * 0.3, ix + iw / 2, iy + ih / 2, Math.max(iw, ih) * 0.72);
  vg.addColorStop(0, "rgba(30,22,12,0)"); vg.addColorStop(1, "rgba(30,22,12,0.45)");
  g.fillStyle = vg; g.fillRect(ix, iy, iw, ih);
  for (let i = 0; i < iw * ih / 260; i++) { g.fillStyle = `rgba(${rnd(i, 31) > 0.5 ? "255,250,240" : "0,0,0"},${0.03 + 0.05 * rnd(i, 32)})`; g.fillRect(ix + rnd(i, 33) * iw, iy + rnd(i, 34) * ih, 1.6, 1.6); }
  g.fillStyle = "rgba(160,120,60,0.10)"; g.fillRect(ix, iy, iw, ih);   // a little sepia age
  g.restore();
  g.strokeStyle = "rgba(0,0,0,0.12)"; g.lineWidth = 2; g.strokeRect(ix, iy, iw, ih);
  return c;
}
/** A carriage pram, in silhouette. (cx, base) = where the wheels touch, h = overall height. */
export function drawPram(g, cx, base, h) {
  const w = h * 1.25, wr = h * 0.16, bodyTop = base - h * 0.62, bodyBot = base - h * 0.3;
  g.beginPath(); g.moveTo(cx - w * 0.42, bodyTop);
  g.bezierCurveTo(cx - w * 0.42, bodyBot + h * 0.05, cx + w * 0.38, bodyBot + h * 0.05, cx + w * 0.38, bodyTop);
  g.closePath(); g.fill();
  g.beginPath(); g.moveTo(cx - w * 0.42, bodyTop + 2);                         // hood
  g.arc(cx - w * 0.12, bodyTop + 2, w * 0.3, Math.PI, Math.PI * 1.62); g.lineTo(cx - w * 0.12, bodyTop + 2); g.closePath(); g.fill();
  g.lineWidth = h * 0.035; g.strokeStyle = SIL; g.lineCap = "round";
  g.beginPath(); g.moveTo(cx + w * 0.3, bodyTop + h * 0.02); g.lineTo(cx + w * 0.55, bodyTop - h * 0.22); g.lineTo(cx + w * 0.66, bodyTop - h * 0.2); g.stroke();
  g.beginPath(); g.moveTo(cx - w * 0.2, bodyBot); g.lineTo(cx + w * 0.22, base - wr); g.moveTo(cx + w * 0.2, bodyBot); g.lineTo(cx - w * 0.24, base - wr); g.stroke();
  g.lineWidth = h * 0.025;
  for (const wx of [cx - w * 0.27, cx + w * 0.25]) {
    g.beginPath(); g.arc(wx, base - wr, wr, 0, Math.PI * 2); g.stroke();
    for (let k = 0; k < 6; k++) { const a = (k * Math.PI) / 3; g.beginPath(); g.moveTo(wx, base - wr); g.lineTo(wx + wr * Math.cos(a), base - wr + wr * Math.sin(a)); g.stroke(); }
  }
}

// ---------- 3D paper things ----------
const MOUNT = () => new THREE.MeshStandardMaterial({ color: "#45423d", roughness: 0.3, metalness: 0.08, side: THREE.DoubleSide });
/** Four corner mounts holding a w x h print (centred at 0, lying on XZ), raised by y. */
export function mounts(w, h, s = 0.5, y = 0.03, mat = MOUNT()) {
  const grp = new THREE.Group(), o = 0.05;
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const cx = sx * (w / 2 + o), cz = sz * (h / 2 + o);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute([cx, y, cz, cx - sx * s, y, cz, cx, y, cz - sz * s], 3));
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, mat); m.castShadow = true; grp.add(m);
  }
  return grp;
}
/** A print: thin card, front texture on top (+y), optional back texture underneath (-y). */
export function printMesh(front, w, h, { back = null, th = 0.03, glow = 0.1, backGlow = 0.1 } = {}) {
  const ft = front.isTexture ? front : ctex(front);
  const fm = new THREE.MeshStandardMaterial({ map: ft, roughness: 0.45, metalness: 0, emissive: "#ffffff", emissiveMap: ft, emissiveIntensity: glow });
  const edge = new THREE.MeshStandardMaterial({ color: "#e2dbcc", roughness: 0.8 });
  let bm;
  if (back) { const bt = back.isTexture ? back : ctex(back); bm = new THREE.MeshStandardMaterial({ map: bt, roughness: 0.85, emissive: "#ffffff", emissiveMap: bt, emissiveIntensity: backGlow }); }
  else bm = new THREE.MeshStandardMaterial({ color: "#d9d1c0", roughness: 0.85 });
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, th, h), [edge, edge, fm, bm, edge, edge]);
  m.castShadow = true; m.receiveShadow = true; m.userData.tex = ft;
  return m;
}
/** A leaf hinged along its left edge (local x = 0), lying on XZ out to x = w. set(theta) turns it
 *  over the hinge (0 flat to the right, PI flat to the left) with the free end lagging in a curl. */
export function leaf(w, h, frontMat, backMat = null, segs = 40) {
  const mk = (flipU) => {
    const geo = new THREE.PlaneGeometry(w, h, segs, 1);
    const uv = geo.attributes.uv; if (flipU) for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i));
    return geo;
  };
  const gf = mk(false), gb = mk(true);
  const grp = new THREE.Group();
  const mf = new THREE.Mesh(gf, frontMat); mf.castShadow = true; mf.receiveShadow = true;
  frontMat.side = THREE.FrontSide; grp.add(mf);
  let mb = null;
  if (backMat) { backMat.side = THREE.BackSide; mb = new THREE.Mesh(gb, backMat); mb.castShadow = true; mb.receiveShadow = true; grp.add(mb); }
  const cols = segs + 1, xs = new Float32Array(cols), ys = new Float32Array(cols);
  function set(theta, bend = 0.9, lift = 0) {
    let x = 0, y = 0; const ds = w / segs; xs[0] = 0; ys[0] = 0;
    for (let i = 1; i < cols; i++) {
      const s = (i - 0.5) / segs, a = theta - bend * Math.sin(theta) * Math.pow(s, 1.4);
      x += Math.cos(a) * ds; y += Math.sin(a) * ds; xs[i] = x; ys[i] = y + lift * Math.sin(theta) * s;
    }
    for (const geo of [gf, gb]) {
      const p = geo.attributes.position;
      for (let r = 0; r < 2; r++) for (let i = 0; i < cols; i++) {
        const k = r * cols + i; p.setXYZ(k, xs[i], ys[i], r === 0 ? -h / 2 : h / 2);
      }
      p.needsUpdate = true; geo.computeVertexNormals(); geo.computeBoundingSphere();
    }
  }
  // PlaneGeometry vertices lie in XY with row 0 at +y (texture top). We write them as (x, y=height, z):
  // row 0 -> z = -h/2 (far = texture top). Normals then point up for the front face.
  set(0);
  return { group: grp, set, front: mf, back: mb };
}
/** Soft blotchy noise (two scales) as a texture, for developing prints and ink. */
export function noiseTex(w, h, seed = 1) {
  const [oc, og] = cv(w, h);
  og.fillStyle = "#000"; og.fillRect(0, 0, w, h);
  for (const [nx, ny, wt, k] of [[Math.ceil(w / 60), Math.ceil(h / 60), 0.6, 1], [Math.ceil(w / 18), Math.ceil(h / 18), 0.4, 2]]) {
    const [sc, sg] = cv(nx, ny), id = sg.createImageData(nx, ny);
    for (let i = 0; i < nx * ny; i++) { const v = 255 * rnd(i + seed * 97, k); id.data.set([v, v, v, 255], i * 4); }
    sg.putImageData(id, 0, 0);
    og.globalCompositeOperation = "lighter"; og.globalAlpha = wt; og.imageSmoothingEnabled = true; og.imageSmoothingQuality = "high";
    og.drawImage(sc, 0, 0, w, h);
  }
  og.globalAlpha = 1; og.globalCompositeOperation = "source-over";
  const t = new THREE.CanvasTexture(oc); t.colorSpace = THREE.NoColorSpace; return t;
}
/** Unlit layer that "develops": each texel appears when prog passes its noise value. */
export function developMat(tex, nz, gain = 1) {
  return new THREE.ShaderMaterial({
    uniforms: { map: { value: tex }, nz: { value: nz }, prog: { value: 0 }, gain: { value: gain } },
    transparent: true, depthWrite: false,
    vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
    fragmentShader: `uniform sampler2D map; uniform sampler2D nz; uniform float prog; uniform float gain; varying vec2 vUv;
      void main(){ vec4 c = texture2D(map, vUv); float n = texture2D(nz, vUv).r;
        float k = clamp((prog * 1.25 - n * 0.55) / 0.35, 0.0, 1.0);
        gl_FragColor = vec4(c.rgb * gain, c.a * k);
        #include <colorspace_fragment>
      }`,
  });
}
export function look(camera, p, q, up = null) {
  camera.position.copy(p); if (up) camera.up.copy(up); camera.lookAt(q);
}
