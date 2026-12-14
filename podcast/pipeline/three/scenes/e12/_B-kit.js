// Ep 12, designer B: "the bill". Helpers for the bill scenes only: the billing desk and its light,
// tractor-feed paper stock drawn on canvas (sprocket holes, green bars, perforations, print), and sheet bending.
// World: the desk is the XY plane, the camera looks down -z. Head-on from z = 20, one unit is 100 px.
import { THREE, clamp, ease, easeOut, easeIn, rnd, makeStage, ready, W, H } from "../stage.js";

export { THREE, clamp, ease, easeOut, easeIn, rnd, ready, W, H };
export const INK = "#0f0f0f", PAPER = "#f5f3ee", OR = "#f7931a", VG = "#7fd1ae", MUTED = "#9b978d", LINE = "#2a2a28", RED = "#ff5a4a";
export const PRINT = "#1a1917";          // printed ink on stock
export const STOCK = "#efece2";          // statement paper
export const S = 160;                    // texture px per world unit
export const seg = (t, a, b) => clamp((t - a) / (b - a));
export const lerp = (a, b, p) => a + (b - a) * p;
export const back = (p) => { p = clamp(p); const c = 1.70158; return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2); };
/** A damped wobble that starts at t0 (0 before it). */
export const ring = (t, t0, amp = 1, freq = 16, damp = 4) => (t < t0 ? 0 : amp * Math.exp(-(t - t0) * damp) * Math.sin((t - t0) * freq));

export async function fonts() {
  const need = ["64px TBPTwelve", "64px TBPTwelveCut", "700 64px InterTight", "500 64px JetBrainsMono"];
  await Promise.all(need.map((f) => document.fonts.load(f)));
  const g = document.createElement("canvas").getContext("2d"), w = (f) => { g.font = f; return g.measureText("Mi@#W gj").width; };
  for (const fam of ["JetBrainsMono", "InterTight", "TBPTwelve"])
    if (w(`600 100px ${fam}`) === w("600 100px b-bill-no-such-font")) console.error(`font ${fam} did not load`);
}

export function tex(c) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16;
  return t;
}

/** The billing desk: a dark blotter under one warm lamp pool, a verdigris edge light, soft shadows. */
export function office({ bloom = [0.05, 0.5, 0.98], key = 4.4, fill = 0.95, desk = "#161512", lightAt = [-7, 10, 24], lightTo = [0, 0.8, 0],
  angle = 0.5, rim = 0.6 } = {}) {
  const st = makeStage({ fov: 30.2, shift: 0, bloom });
  const { scene, renderer } = st;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  scene.background = new THREE.Color("#0b0b0a");
  const c = document.createElement("canvas"); c.width = c.height = 512;
  const g = c.getContext("2d");
  g.fillStyle = desk; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 5200; i++) {
    g.fillStyle = rnd(i, 1) > 0.5 ? "rgba(255,255,255,.035)" : "rgba(0,0,0,.14)";
    g.fillRect(rnd(i, 2) * 512, rnd(i, 3) * 512, 1 + rnd(i, 4) * 2, 1 + rnd(i, 5) * 2);
  }
  const dt = tex(c); dt.wrapS = dt.wrapT = THREE.RepeatWrapping; dt.repeat.set(16, 11);
  const deskMesh = new THREE.Mesh(new THREE.PlaneGeometry(140, 96), new THREE.MeshStandardMaterial({ map: dt, roughness: 0.84, metalness: 0 }));
  deskMesh.receiveShadow = true; deskMesh.position.z = -0.02; scene.add(deskMesh);
  const hemi = new THREE.HemisphereLight("#e6efe9", "#1c1812", fill); hemi.position.set(0, 0, 1); scene.add(hemi);
  const spot = new THREE.SpotLight("#fff0dc", key, 0, angle, 1, 0);
  spot.position.set(...lightAt); spot.target.position.set(...lightTo); scene.add(spot, spot.target);
  spot.castShadow = true; spot.shadow.mapSize.set(2048, 2048); spot.shadow.camera.near = 6; spot.shadow.camera.far = 70;
  spot.shadow.bias = -0.0012; spot.shadow.normalBias = 0.03; spot.shadow.radius = 5;
  const rimL = new THREE.DirectionalLight(VG, rim); rimL.position.set(10, -7, 3); scene.add(rimL);
  return { ...st, desk: deskMesh, spot, hemi, rim: rimL, key };
}

/** Place the camera: position, target (on the desk), roll in radians. */
export function aim(camera, px, py, pz, tx = 0, ty = 0, tz = 0, roll = 0) {
  camera.position.set(px, py, pz); camera.up.set(Math.sin(roll), Math.cos(roll), 0); camera.lookAt(tx, ty, tz);
}

export const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%]+$/g, "");
/** Which words of a text belong to a `hot` word or phrase. */
export function hotFlags(words, hot = []) {
  const nw = words.map(norm), f = words.map(() => false);
  for (const h of hot) {
    const hs = h.split(/\s+/).map(norm).filter(Boolean);
    if (!hs.length) continue;
    for (let i = 0; i + hs.length <= nw.length; i++)
      if (hs.every((x, k) => nw[i + k] === x)) for (let k = 0; k < hs.length; k++) f[i + k] = true;
  }
  return f;
}

/** A canvas in world units (origin top-left, y down). `base` null leaves it transparent. */
export function sheet(wU, hU, { base = STOCK, s = S, grain = true } = {}) {
  const c = document.createElement("canvas"); c.width = Math.round(wU * s); c.height = Math.round(hU * s);
  const g = c.getContext("2d");
  if (base) {
    g.fillStyle = base; g.fillRect(0, 0, c.width, c.height);
    if (grain) {
      const n = Math.min(9000, (c.width * c.height) / 1500);
      for (let i = 0; i < n; i++) {
        g.fillStyle = rnd(i, 7) > 0.5 ? "rgba(0,0,0,.03)" : "rgba(255,255,255,.06)";
        g.fillRect(rnd(i, 8) * c.width, rnd(i, 9) * c.height, 1 + rnd(i, 10) * 3, 1 + rnd(i, 11) * 1.5);
      }
    }
  }
  const P = {
    c, g, s, w: wU, h: hU,
    rect(x, y, w, h, fill) { g.fillStyle = fill; g.fillRect(x * s, y * s, w * s, h * s); return P; },
    line(x1, y1, x2, y2, stroke = "rgba(0,0,0,.3)", lw = 0.012, dash = null) {
      g.strokeStyle = stroke; g.lineWidth = lw * s; g.setLineDash(dash ? dash.map((d) => d * s) : []);
      g.beginPath(); g.moveTo(x1 * s, y1 * s); g.lineTo(x2 * s, y2 * s); g.stroke(); g.setLineDash([]); return P;
    },
    box(x, y, w, h, stroke = PRINT, lw = 0.02) { g.strokeStyle = stroke; g.lineWidth = lw * s; g.strokeRect(x * s, y * s, w * s, h * s); return P; },
    font(o) { g.font = `${o.weight ?? 700} ${(o.size ?? 0.5) * s}px ${o.font ?? "InterTight"}`; g.letterSpacing = `${(o.ls ?? 0) * (o.size ?? 0.5) * s}px`; },
    measure(str, o = {}) { P.font(o); const w = g.measureText(str).width / s; g.letterSpacing = "0px"; return w; },
    /** One line of print, baseline at y. `maxW` shrinks it to fit. Returns { w, size }. */
    text(str, x, y, o = {}) {
      o = { font: "InterTight", weight: 700, size: 0.5, color: PRINT, align: "left", ls: 0, ...o };
      if (o.upper) str = str.toUpperCase();
      let w = P.measure(str, o);
      if (o.maxW && w > o.maxW) { o.size *= o.maxW / w; w = P.measure(str, o); }
      P.font(o); g.fillStyle = o.color; g.textAlign = o.align; g.textBaseline = "alphabetic";
      g.fillText(str, x * s, y * s); g.letterSpacing = "0px"; g.textAlign = "left";
      return { w, size: o.size };
    },
    /** Wrapped print; hot words are orange knocked out of an ink block ("box") or plain orange ("ink"). */
    para(text, x, y, maxW, o = {}) {
      o = { font: "InterTight", weight: 700, size: 0.66, lh: 1.2, color: PRINT, hot: [], hotMode: "box", hotColor: OR, boxColor: INK, align: "left", ls: 0, draw: true, ...o };
      const words = text.split(/\s+/).filter(Boolean), flags = hotFlags(words, o.hot);
      const sp = P.measure("n n", o) - P.measure("nn", o);
      const ws = words.map((w) => P.measure(w, o));
      const lines = []; let cur = [], cw = 0;
      words.forEach((w, i) => {
        if (cur.length && cw + sp + ws[i] > maxW) { lines.push({ idx: cur, w: cw }); cur = []; cw = 0; }
        cw += (cur.length ? sp : 0) + ws[i]; cur.push(i);
      });
      if (cur.length) lines.push({ idx: cur, w: cw });
      const runs = [], place = [];
      lines.forEach((ln, li) => {
        const yy = y + li * o.size * o.lh;
        let xx = o.align === "center" ? x - ln.w / 2 : o.align === "right" ? x - ln.w : x, run = null;
        ln.idx.forEach((i) => {
          place[i] = { x: xx, y: yy, w: ws[i], line: li };
          if (flags[i]) { if (!run) { run = { x: xx, y: yy, w: 0, line: li }; runs.push(run); } run.w = xx + ws[i] - run.x; } else run = null;
          xx += ws[i] + sp;
        });
      });
      const pad = o.size * 0.16;
      if (o.draw && o.hotMode === "box") runs.forEach((r) => P.rect(r.x - pad, r.y - o.size * 0.86, r.w + pad * 2, o.size * 1.12, o.boxColor));
      if (o.draw) words.forEach((w, i) => P.text(w, place[i].x, place[i].y, { ...o, align: "left", maxW: 0, color: flags[i] ? o.hotColor : o.color }));
      return { n: lines.length, bottom: y + (lines.length - 1) * o.size * o.lh, runs, place, flags, words, lines, width: Math.max(...lines.map((l) => l.w)) };
    },
    /** A reversed band: small mono capitals knocked out of ink. y is the band's top. Returns its width. */
    band(str, x, y, o = {}) {
      o = { font: "JetBrainsMono", weight: 500, size: 0.27, ls: 0.06, color: OR, bg: INK, padX: 0.2, h: 0.5, upper: true, align: "left", ...o };
      if (o.upper) str = str.toUpperCase();
      let w = P.measure(str, o);
      if (o.maxW && w + o.padX * 2 > o.maxW) { o.size *= (o.maxW - o.padX * 2) / w; w = P.measure(str, o); }
      const bw = w + o.padX * 2, x0 = o.align === "right" ? x - bw : x;
      P.rect(x0, y, bw, o.h, o.bg);
      P.text(str, x0 + o.padX, y + o.h / 2 + o.size * 0.36, { ...o, upper: false, align: "left", maxW: 0 });
      return bw;
    },
    /** Punch a round hole right through the stock. */
    hole(x, y, r) {
      g.globalCompositeOperation = "destination-out"; g.fillStyle = "#000"; g.beginPath(); g.arc(x * s, y * s, r * s, 0, Math.PI * 2); g.fill();
      g.globalCompositeOperation = "source-over"; return P;
    },
    /** A tractor-feed margin running down the sheet at x (its left edge), with its tear line on the `inner` side. */
    feedV(x, y0 = 0, y1 = hU, o = {}) {
      o = { w: 0.46, pitch: 0.5, r: 0.095, inner: "right", ...o };
      const xe = o.inner === "right" ? x + o.w : x;
      P.line(xe, y0, xe, y1, "rgba(0,0,0,.28)", 0.012, [0.05, 0.05]);
      for (let yy = y0 + o.pitch / 2; yy < y1; yy += o.pitch) P.hole(x + o.w / 2, yy, o.r);
      return P;
    },
    /** The same margin running across the sheet at y (its top edge). */
    feedH(y, x0 = 0, x1 = wU, o = {}) {
      o = { w: 0.46, pitch: 0.5, r: 0.095, inner: "bottom", ...o };
      const ye = o.inner === "bottom" ? y + o.w : y;
      P.line(x0, ye, x1, ye, "rgba(0,0,0,.28)", 0.012, [0.05, 0.05]);
      for (let xx = x0 + o.pitch / 2; xx < x1; xx += o.pitch) P.hole(xx, y + o.w / 2, o.r);
      return P;
    },
    /** Green-bar bands. */
    bars(x, y, w, h, n, color = "rgba(127,209,174,.26)") { for (let i = 0; i < n; i += 2) P.rect(x, y + (i * h) / n, w, h / n, color); return P; },
    /** Rows of unreadable itemised lines with amounts at the right. */
    greek(x, y, w, rows, pitch, seed = 1, o = {}) {
      o = { color: "rgba(26,25,23,.2)", th: 0.1, amount: true, ...o };
      for (let i = 0; i < rows; i++) {
        let xx = x; const yy = y + i * pitch, end = x + w * (o.amount ? 0.7 : 1) * (0.45 + 0.55 * rnd(i, seed));
        for (let k = 0; xx < end; k++) { const l = 0.3 + rnd(i * 13 + k, seed + 1) * 1.1; P.rect(xx, yy, Math.min(l, end - xx), o.th, o.color); xx += l + 0.14; }
        if (o.amount) { const l = 0.5 + rnd(i, seed + 2) * 0.7; P.rect(x + w - l, yy, l, o.th, o.color); }
      }
      return P;
    },
    /** A perforation: a row of tiny slits. */
    perf(x1, y1, x2, y2, o = {}) { return P.line(x1, y1, x2, y2, o.color ?? "rgba(0,0,0,.42)", o.lw ?? 0.02, o.dash ?? [0.09, 0.07]); },
    /** A soft crease shadow along a horizontal fold at y. */
    crease(y, x0 = 0, x1 = wU, d = 0.12, a = 0.16) {
      const gr = g.createLinearGradient(0, (y - d) * s, 0, (y + d) * s);
      gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(0.5, `rgba(0,0,0,${a})`); gr.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = gr; g.fillRect(x0 * s, (y - d) * s, (x1 - x0) * s, d * 2 * s); return P;
    },
    /** A security tint: fine verdigris cross-hatch, as inside an envelope or on the back of a form. */
    tint(x, y, w, h, o = {}) {
      o = { color: "rgba(127,209,174,.55)", pitch: 0.12, lw: 0.022, ...o };
      g.save(); g.beginPath(); g.rect(x * s, y * s, w * s, h * s); g.clip();
      g.strokeStyle = o.color; g.lineWidth = o.lw * s; g.beginPath();
      for (let d = -h; d < w + h; d += o.pitch) { g.moveTo((x + d) * s, y * s); g.lineTo((x + d + h) * s, (y + h) * s); g.moveTo((x + d + h) * s, y * s); g.lineTo((x + d) * s, (y + h) * s); }
      g.stroke(); g.restore(); return P;
    },
    clear() { g.clearRect(0, 0, c.width, c.height); return P; },
  };
  return P;
}

/** A leaf of paper from a drawn sheet: front (and optional back), lit, casting shadow. `cut` honours punched holes. */
export function leaf(P, { back = null, segs = [1, 1], cut = false, rough = 0.9, w = P.w, h = P.h } = {}) {
  const geo = new THREE.PlaneGeometry(w, h, segs[0], segs[1]);
  const map = tex(P.c);
  const m = new THREE.MeshStandardMaterial({ map, roughness: rough, metalness: 0, side: back ? THREE.FrontSide : THREE.DoubleSide, alphaTest: cut ? 0.5 : 0, shadowSide: THREE.DoubleSide });
  const mesh = new THREE.Mesh(geo, m); mesh.castShadow = mesh.receiveShadow = true;
  if (cut) mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map, alphaTest: 0.5, side: THREE.DoubleSide });
  if (back) {
    const bm = new THREE.MeshStandardMaterial({ map: tex(back.c), roughness: rough, metalness: 0, side: THREE.BackSide, alphaTest: cut ? 0.5 : 0, shadowSide: THREE.DoubleSide });
    const b = new THREE.Mesh(geo, bm); b.receiveShadow = true; mesh.add(b);
  }
  mesh.userData.P = P; mesh.userData.map = map;
  return mesh;
}

/** Print laid over a leaf: a transparent sheet (draw on its P, then call refresh()). */
export function overlay(wU, hU, { s = S, lift = 0.006 } = {}) {
  const P = sheet(wU, hU, { base: null, s });
  const map = tex(P.c);
  const m = new THREE.MeshStandardMaterial({ map, transparent: true, roughness: 0.9, metalness: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(wU, hU), m); mesh.position.z = lift; mesh.receiveShadow = true;
  return { mesh, P, map, refresh() { map.needsUpdate = true; } };
}

/** A strip of print that is wiped on: draw on .P, add .group where the strip's centre goes, then .wipe(0..1, fromRight). */
export function strip(wU, hU, o = {}) {
  const ov = overlay(wU, hU, o), group = new THREE.Group(); group.add(ov.mesh);
  return { ...ov, group,
    wipe(f, fromRight = false) {
      f = clamp(f, 0, 1); ov.mesh.visible = f > 0.002; const k = Math.max(f, 0.002);
      ov.mesh.scale.x = k; ov.mesh.position.x = (fromRight ? 1 : -1) * wU * (1 - k) / 2; ov.map.repeat.x = k; ov.map.offset.x = fromRight ? 1 - k : 0;
    } };
}

/** Remember a mesh's flat shape so it can be bent each frame. */
export function bendable(mesh) { mesh.userData.base = mesh.geometry.attributes.position.array.slice(); return mesh; }
export function deform(mesh, fn) {
  const p = mesh.geometry.attributes.position, b = mesh.userData.base, o = [0, 0, 0];
  for (let i = 0; i < p.count; i++) { fn(b[i * 3], b[i * 3 + 1], o); p.setXYZ(i, o[0], o[1], o[2]); }
  p.needsUpdate = true; mesh.geometry.computeVertexNormals();
}
/** Page curl: everything past the line u·p = d rolls up over a cylinder of radius R and lies back. */
export function curlFn(ux, uy, d, R) {
  return (x, y, o) => {
    const sd = x * ux + y * uy - d;
    if (sd <= 0) { o[0] = x; o[1] = y; o[2] = 0; return; }
    const a = sd / R; let du, z;
    if (a < Math.PI) { du = R * Math.sin(a); z = R * (1 - Math.cos(a)); } else { du = -(sd - Math.PI * R); z = 2 * R; }
    o[0] = x + (du - sd) * ux; o[1] = y + (du - sd) * uy; o[2] = z;
  };
}

export const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.6, metalness: 0.1, ...o });
export function solid(geo, material, x = 0, y = 0, z = 0, parent = null) {
  const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true;
  if (parent) parent.add(m);
  return m;
}
