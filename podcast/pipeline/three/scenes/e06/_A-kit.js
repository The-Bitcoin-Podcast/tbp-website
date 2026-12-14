// Ep 6, designer A: the ring. Canvas, ropes, posts, pads, light pools and cones, painted words.
// Everything is lit by one small shader fed from shared "pool" uniforms (lamps hanging over the canvas).
import { THREE, clamp, rnd, makeStage, W, H } from "../stage.js";

export const COL = { ink: "#0f0f0f", paper: "#f5f3ee", orange: "#f7931a", crimson: "#ff3b5c", muted: "#9b978d", line: "#2a2a28" };
const NP = 6;

/** Shared lamp state: pools of light on the canvas (x, z, radius, intensity), their colour and edge softness. */
export const L = {
  uPool: { value: Array.from({ length: NP }, () => new THREE.Vector4(0, 0, 1, 0)) },
  uPoolCol: { value: Array.from({ length: NP }, () => new THREE.Color("#ffffff")) },
  uPoolSoft: { value: Array.from({ length: NP }, () => 0.35) },
  uAmb: { value: new THREE.Color("#101012") },
  uLampH: { value: 9 },
  uBar: { value: new THREE.Vector4(1, 0, 1e4, 0.3) },      // a travelling bar of light: dir x,z, offset, width
  uBarCol: { value: new THREE.Color("#000000") },
};
export function pool(i, x, z, r, I, col, soft) {
  L.uPool.value[i].set(x, z, r, I);
  if (col !== undefined) L.uPoolCol.value[i].set(col);
  if (soft !== undefined) L.uPoolSoft.value[i] = soft;
}
export function poolsOff() { for (let i = 0; i < NP; i++) L.uPool.value[i].w = 0; }

const VERT = `
varying vec3 vW; varying vec3 vN; varying vec2 vUv;
uniform vec4 uVib;
void main(){
  vUv = uv; vec3 p = position;
  p += uVib.xyz * sin(3.14159265 * uv.y * uVib.w);
  vec4 w = modelMatrix * vec4(p, 1.0); vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * w;
}`;
const FRAG = `
varying vec3 vW; varying vec3 vN; varying vec2 vUv;
uniform vec3 uColor; uniform sampler2D uMap; uniform float uUseMap; uniform vec2 uMapRep;
uniform sampler2D uPaint; uniform float uUsePaint; uniform float uPaintMin; uniform float uPaintGain; uniform float uLightOnly;
uniform vec3 uEmis; uniform float uOpacity; uniform float uDecal; uniform vec4 uWipe;
uniform vec4 uPool[${NP}]; uniform vec3 uPoolCol[${NP}]; uniform float uPoolSoft[${NP}];
uniform vec3 uAmb; uniform float uLampH; uniform vec4 uBar; uniform vec3 uBarCol;
void main(){
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
  vec3 light = uAmb * (0.55 + 0.45 * max(n.y, 0.0));
  float white = 0.0;
  for (int i = 0; i < ${NP}; i++) {
    vec3 lp = vec3(uPool[i].x, uLampH, uPool[i].y);
    float r = uPool[i].z * clamp(1.0 - vW.y / uLampH, 0.0, 1.3);
    float d = distance(vW.xz, lp.xz);
    float m = 1.0 - smoothstep(r * (1.0 - uPoolSoft[i]), r, d);
    float nd = 0.3 + 0.7 * max(dot(n, normalize(lp - vW)), 0.0);
    light += uPoolCol[i] * (uPool[i].w * m * nd);
    white += uPool[i].w * m;
  }
  float bd = (dot(vW.xz, uBar.xy) - uBar.z) / uBar.w;
  light += uBarCol * exp(-bd * bd);
  vec3 base = uColor; if (uUseMap > 0.5) base *= texture2D(uMap, vUv * uMapRep).rgb;
  vec3 col = base * light; float a = uOpacity;
  if (uUsePaint > 0.5) {
    vec4 pt = texture2D(uPaint, vUv);
    float wipe = 1.0 - smoothstep(uWipe.z - uWipe.w, uWipe.z, dot(vW.xz, uWipe.xy));
    float pa = pt.a * wipe;
    vec3 pl = max(light, vec3(uPaintMin)) * uPaintGain;
    if (uLightOnly > 0.5) pl = (vec3(uPaintMin) + light) * uPaintGain;
    if (uDecal > 0.5) { col = pt.rgb * pl; a = pa * uOpacity; }
    else col = mix(col, pt.rgb * pl, pa);
  }
  gl_FragColor = vec4(col + uEmis, a);
}`;

/** The ring's one material. o: color, map, paint (CanvasTexture), paintMin, paintGain, decal, emissive, opacity. */
export function lit(o = {}) {
  const m = new THREE.ShaderMaterial({
    vertexShader: VERT, fragmentShader: FRAG, side: o.side ?? THREE.FrontSide,
    transparent: !!o.decal || (o.opacity ?? 1) < 1 || !!o.transparent, depthWrite: !o.decal,
    uniforms: {
      ...L,
      uColor: { value: new THREE.Color(o.color ?? "#888888") }, uMap: { value: o.map ?? null }, uUseMap: { value: o.map ? 1 : 0 },
      uMapRep: { value: new THREE.Vector2(...(o.rep ?? [1, 1])) },
      uPaint: { value: o.paint ?? null }, uUsePaint: { value: o.paint ? 1 : 0 }, uPaintMin: { value: o.paintMin ?? 0.9 },
      uPaintGain: { value: o.paintGain ?? 1 }, uLightOnly: { value: o.lightOnly ? 1 : 0 },
      uEmis: { value: new THREE.Color(o.emissive ?? "#000000") }, uOpacity: { value: o.opacity ?? 1 },
      uDecal: { value: o.decal ? 1 : 0 }, uVib: { value: new THREE.Vector4(0, 0, 0, 1) },
      uWipe: { value: new THREE.Vector4(1, 0, 1e4, 0.3) },
    },
  });
  if (o.decal) { m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -2; }
  return m;
}

/** Stage with the arena's own dark backdrop (no Ep 1 glow). glow: [[x,y,r,css], ...] */
export function ringStage(o = {}) {
  const st = makeStage({ fov: o.fov ?? 30, shift: 0, bloom: o.bloom ?? [0.4, 0.5, 0.8] });
  st.camera.clearViewOffset();
  const c = document.createElement("canvas"); c.width = 960; c.height = 540;
  const g = c.getContext("2d");
  g.fillStyle = o.bg ?? "#070708"; g.fillRect(0, 0, 960, 540);
  for (const [x, y, r, css] of (o.glow ?? [[0.5, -0.1, 0.9, "rgba(245,243,238,0.07)"]])) {
    const gr = g.createRadialGradient(x * 960, y * 540, 0, x * 960, y * 540, r * 960);
    gr.addColorStop(0, css); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(0, 0, 960, 540);
  }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  st.scene.background = tex;
  return st;
}

/** A canvas-backed texture you can draw on. */
export function board(w, h) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d");
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter;
  return { c, g, tex, w, h };
}

/** Worn ring canvas: weave speckle, scuffs, seams. */
export function weaveTex(seed = 1, size = 1024) {
  const b = board(size, size), g = b.g;
  g.fillStyle = "#e6e2d8"; g.fillRect(0, 0, size, size);
  for (let i = 0; i < 9000; i++) {
    const v = 190 + Math.floor(rnd(i, seed) * 60);
    g.fillStyle = `rgba(${v},${v},${v - 6},0.35)`;
    g.fillRect(rnd(i, seed + 1) * size, rnd(i, seed + 2) * size, 1 + rnd(i, seed + 3) * 2.5, 1 + rnd(i, seed + 4) * 2.5);
  }
  for (let i = 0; i < 70; i++) {            // scuffs and drag marks
    const x = rnd(i, seed + 5) * size, y = rnd(i, seed + 6) * size, a = rnd(i, seed + 7) * 6.28, l = 20 + rnd(i, seed + 8) * 120;
    g.strokeStyle = `rgba(60,58,54,${0.05 + rnd(i, seed + 9) * 0.12})`; g.lineWidth = 2 + rnd(i, seed + 10) * 10; g.lineCap = "round";
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + 12, y + Math.sin(a) * l * 0.5 - 9, x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
  }
  g.strokeStyle = "rgba(40,38,36,0.22)"; g.lineWidth = 2;   // seams of the canvas panels
  for (const f of [0.25, 0.5, 0.75]) { g.beginPath(); g.moveTo(f * size, 0); g.lineTo(f * size, size); g.stroke(); }
  b.tex.needsUpdate = true;
  return b.tex;
}

/** Twisted rope surface. */
export function ropeTex() {
  const b = board(64, 256), g = b.g;
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, 64, 256);
  g.strokeStyle = "rgba(0,0,0,0.33)"; g.lineWidth = 5;
  for (let y = -64; y < 320; y += 16) { g.beginPath(); g.moveTo(0, y); g.lineTo(64, y + 40); g.stroke(); }
  b.tex.wrapS = b.tex.wrapT = THREE.RepeatWrapping; b.tex.needsUpdate = true;
  return b.tex;
}

const _y = new THREE.Vector3(0, 1, 0), _q = new THREE.Quaternion();
/** A rope from a to b. rope.vib(worldVec, mode) bows it (sag or a twang). */
export function rope(a, b, o = {}) {
  const dir = new THREE.Vector3().subVectors(b, a), len = dir.length();
  const geo = new THREE.CylinderGeometry(o.r ?? 0.03, o.r ?? 0.03, len, o.sides ?? 10, o.segs ?? 40, true);
  const mat = lit({ color: o.color ?? "#d8d4ca", map: o.map, rep: [1, len * 2.2], emissive: o.emissive });
  const m = new THREE.Mesh(geo, mat);
  m.position.copy(a).addScaledVector(dir, 0.5);
  m.quaternion.setFromUnitVectors(_y, dir.clone().normalize());
  const inv = m.quaternion.clone().invert(), v = new THREE.Vector3();
  m.vib = (wx, wy, wz, mode = 1) => { v.set(wx, wy, wz).applyQuaternion(inv); mat.uniforms.uVib.value.set(v.x, v.y, v.z, mode); };
  m.frustumCulled = false;
  return m;
}

/** The whole ring, canvas top at y=0, centred on the origin. Red corner is (-x, -z) by default. */
export function buildRing(scene, o = {}) {
  const S = o.size ?? 6.1, M = o.margin ?? 0.6, PH = o.platform ?? 1.0, T = S + 2 * M, h = S / 2;
  const heights = o.heights ?? [0.45, 0.78, 1.11, 1.44];
  const g = new THREE.Group(); scene.add(g);
  const canvasCol = o.canvas ?? "#4a4740";
  const mat = new THREE.Mesh(new THREE.PlaneGeometry(T, T).rotateX(-Math.PI / 2), lit({ color: canvasCol, map: weaveTex(o.seed ?? 1) }));
  g.add(mat);
  // apron skirt
  const skirtMat = lit({ color: o.apron ?? "#19191b" });
  const aprons = [];
  for (let k = 0; k < 4; k++) {
    const s = new THREE.Mesh(new THREE.PlaneGeometry(T, PH), skirtMat);
    s.position.set(0, -PH / 2, T / 2); const piv = new THREE.Group(); piv.add(s); piv.rotation.y = k * Math.PI / 2; g.add(piv); aprons.push(s);
    const trim = new THREE.Mesh(new THREE.PlaneGeometry(T, 0.05), lit({ color: "#000000", emissive: k % 2 ? "#3a0d15" : "#3a0d15" }));
    trim.position.set(0, -0.04, T / 2 + 0.003); piv.add(trim);
  }
  // arena floor
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(90, 90).rotateX(-Math.PI / 2), lit({ color: o.floor ?? "#16161a" }));
  floor.position.y = -PH; g.add(floor);
  // posts, turnbuckles, pads, ropes
  const P = h + 0.34, rt = ropeTex();
  const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  const padCols = o.pads ?? [COL.crimson, "#3b3a37", "#e9e6de", "#3b3a37"];   // red, neutral, the other corner, neutral
  const posts = [], pads = [], ropes = [];
  const steel = lit({ color: "#6c6a66", emissive: o.postEmis });
  corners.forEach(([sx, sz], ci) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.62 + PH, 16), steel);
    post.position.set(sx * P, (1.62 - PH) / 2, sz * P); g.add(post); posts.push(post);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.085, 16, 10), steel); cap.position.set(sx * P, 1.62, sz * P); g.add(cap);
    heights.forEach((y) => {
      const tb = rope(new THREE.Vector3(sx * P, y, sz * P), new THREE.Vector3(sx * h, y, sz * h), { r: 0.018, color: "#8d8a85", segs: 1 });
      g.add(tb);
      const pad = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.2, 0.13), lit({ color: padCols[ci], emissive: o.padEmis ? new THREE.Color(padCols[ci]).multiplyScalar(o.padEmis) : undefined }));
      pad.position.set(sx * (h + 0.05), y, sz * (h + 0.05)); pad.rotation.y = Math.atan2(sx, sz) + Math.PI; g.add(pad); pads.push(pad);
    });
  });
  for (let k = 0; k < 4; k++) {
    const [ax, az] = corners[k], [bx, bz] = corners[(k + 1) % 4];
    const side = heights.map((y, li) => {
      const r = rope(new THREE.Vector3(ax * h, y, az * h), new THREE.Vector3(bx * h, y, bz * h),
        { map: rt, color: (o.ropeCols ?? ["#d8d4ca", "#d8d4ca", "#d8d4ca", "#d8d4ca"])[li], r: o.ropeR ?? 0.03, emissive: o.ropeEmis });
      r.vib(0, -0.03, 0, 1); g.add(r); return r;
    });
    ropes.push(side);   // 0: far (z=-h), 1: right (x=+h), 2: near (z=+h), 3: left (x=-h)
  }
  return { group: g, mat, aprons, floor, posts, pads, ropes, S, T, PH, h, heights, P };
}

/** A decal lying on the canvas: w x d metres centred at (x, z), turned by rot about Y, painted from a board. */
export function decal(scene, bd, w, d, x, z, o = {}) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2),
    lit({ decal: true, paint: bd.tex, paintMin: o.paintMin ?? 0.9, paintGain: o.gain ?? 1, lightOnly: o.lightOnly, opacity: o.opacity ?? 1 }));
  m.position.set(x, o.y ?? 0.004, z); m.rotation.y = o.rot ?? 0; m.renderOrder = o.order ?? 2;
  scene.add(m); return m;
}

/** A visible cone of light from a lamp at height hgt down to a pool. Returns mesh with .put(x, z, r, I, col, topX, topZ). */
export function cone(scene, o = {}) {
  const hgt = o.h ?? 9;
  const geo = new THREE.CylinderGeometry(o.top ?? 0.05, 1, 1, 128, 1, true); geo.translate(0, 0.5, 0);
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { uCol: { value: new THREE.Color(o.color ?? "#ffffff") }, uI: { value: 0 }, uPow: { value: o.pow ?? 2.2 } },
    vertexShader: `varying vec3 vN; varying vec3 vV; varying vec2 vUv;
      void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `varying vec3 vN; varying vec3 vV; varying vec2 vUv; uniform vec3 uCol; uniform float uI; uniform float uPow;
      void main(){ float f = pow(clamp(abs(dot(normalize(vN), normalize(vV))), 0.0001, 1.0), uPow); float g = 0.12 + 0.88 * pow(clamp(vUv.y, 0.0, 1.0), 1.6);
        gl_FragColor = vec4(uCol * uI * f * g, 1.0); }`,
  });
  const m = new THREE.Mesh(geo, mat); m.frustumCulled = false; m.renderOrder = 5;
  m.put = (x, z, r, I, col) => { m.position.set(x, 0, z); m.scale.set(r, hgt, r); mat.uniforms.uI.value = I; if (col !== undefined) mat.uniforms.uCol.value.set(col); };
  scene.add(m); return m;
}

/** Dust drifting in the light. Returns a tick(t). */
export function motes(scene, o = {}) {
  const n = o.n ?? 500, box = o.box ?? [9, 6, 9], c0 = o.center ?? [0, 2.5, 0];
  const pos = new Float32Array(n * 3);
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ map: dotTex(), color: o.color ?? "#cfcabf", size: (o.size ?? 0.03) * 1.6, transparent: true, opacity: o.opacity ?? 0.3,
    blending: THREE.AdditiveBlending, depthWrite: false }));
  pts.frustumCulled = false; scene.add(pts);
  return (t) => {
    for (let i = 0; i < n; i++) {
      const sp = 0.03 + rnd(i, 14) * 0.06;
      let y = (rnd(i, 12) + t * sp) % 1;
      pos[i * 3] = c0[0] + (rnd(i, 11) - 0.5) * box[0] + Math.sin(t * 0.3 + i) * 0.15;
      pos[i * 3 + 1] = c0[1] + (0.5 - y) * box[1];
      pos[i * 3 + 2] = c0[2] + (rnd(i, 13) - 0.5) * box[2] + Math.cos(t * 0.25 + i * 1.7) * 0.15;
    }
    geo.attributes.position.needsUpdate = true;
  };
}

/** The crowd in darkness: faint points on raked tiers with the odd camera flash. Returns tick(t). */
export function crowd(scene, o = {}) {
  const n = o.n ?? 700, r0 = o.r0 ?? 11, pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const a = rnd(i, 21) * Math.PI * 2, r = r0 + rnd(i, 22) * 16;
    pos.set([Math.cos(a) * r, -0.6 + (r - r0) * 0.28 + rnd(i, 23) * 0.3, Math.sin(a) * r], i * 3);
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ map: dotTex(), size: (o.size ?? 0.11) * 1.5, vertexColors: true, transparent: true, depthWrite: false }));
  pts.frustumCulled = false; scene.add(pts);
  return (t) => {
    for (let i = 0; i < n; i++) {
      const ph = rnd(i, 24) * 9, per = 5 + rnd(i, 25) * 9;
      const f = Math.max(0, 1 - Math.abs(((t + ph) % per) - 0.2) * 9);      // a brief flash now and then
      const b = 0.05 + 0.03 * Math.sin(t * 0.8 + i) + f * 0.9;
      col[i * 3] = b; col[i * 3 + 1] = b * 0.97; col[i * 3 + 2] = b * 0.92;
    }
    geo.attributes.color.needsUpdate = true;
  };
}

let _dot;
function dotTex() {
  if (_dot) return _dot;
  const c = document.createElement("canvas"); c.width = c.height = 32; const g = c.getContext("2d");
  const r = g.createRadialGradient(16, 16, 0, 16, 16, 16); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.45, "rgba(255,255,255,0.8)"); r.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = r; g.fillRect(0, 0, 32, 32); _dot = new THREE.CanvasTexture(c); return _dot;
}
const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%]+$/g, "");
/** Is this word one of the spec's hot words? */
export function hotTest(hot) { const s = new Set((hot || []).map(norm)); return (w) => s.has(norm(w)); }

/** Lay words out in lines (explicit line breaks with "|", else wrapped to maxW). Returns {lines, w, h}. */
export function layout(g, text, o) {
  const size = o.size, lh = (o.lh ?? 1.1) * size;
  g.font = `${o.weight ?? ""} ${size}px ${o.font ?? "TBPTwelve"}`.trim();
  const sp = g.measureText(" ").width * (o.space ?? 1);
  const isHot = hotTest(o.hot);
  const rows = text.includes("|") ? text.split("|").map((r) => r.trim().split(/\s+/)) : null;
  const lines = []; let idx = 0;
  const push = (ws) => { let x = 0; const L2 = ws.map((w) => { const wd = g.measureText(w).width; const it = { w, x, wd, hot: isHot(w), i: idx++ }; x += wd + sp; return it; }); lines.push({ words: L2, w: x - sp }); };
  if (rows) rows.forEach(push);
  else { let cur = [], cw = 0; for (const w of text.split(/\s+/)) { const wd = g.measureText(w).width; if (cur.length && cw + wd > o.maxW) { push(cur); cur = []; cw = 0; } cur.push(w); cw += wd + sp; } if (cur.length) push(cur); }
  return { lines, w: Math.max(...lines.map((l) => l.w)), h: lines.length * lh, lh, font: g.font, n: idx };
}
/** Draw a layout at (x, y = top). o: align, color, hotColor, alpha(i) per word, each(word, x, y) hook. */
export function drawWords(g, lay, x, y, o = {}) {
  g.font = lay.font; g.textBaseline = "alphabetic";
  lay.lines.forEach((ln, li) => {
    const ox = o.align === "center" ? x - ln.w / 2 : o.align === "right" ? x - ln.w : x;
    const by = y + li * lay.lh + lay.lh * 0.8;
    for (const wd of ln.words) {
      const a = o.alpha ? o.alpha(wd.i) : 1; if (a <= 0) continue;
      g.globalAlpha = a; g.fillStyle = wd.hot ? (o.hotColor ?? COL.orange) : (o.color ?? COL.paper);
      if (o.each) o.each(wd, ox + wd.x, by, a); else g.fillText(wd.w, ox + wd.x, by);
    }
  });
  g.globalAlpha = 1;
}
export { W, H };

/** Break the spec's own words into lines of the given word counts: "a b|c d e". */
export function lines(text, counts, upper = true) {
  const ws = (upper ? text.toUpperCase() : text).split(/\s+/).filter(Boolean); const out = []; let k = 0;
  for (const n of counts) { out.push(ws.slice(k, k + n).join(" ")); k += n; }
  if (k < ws.length) out.push(ws.slice(k).join(" "));
  return out.filter(Boolean).join("|");
}

/** The crowd as seen from the rig: square rows of seats around the ring, mostly dark, the odd camera flash. */
export function seats(scene, o = {}) {
  const P = [], r0 = o.r0 ?? 6.2, rows = o.rows ?? 13, gap = o.gap ?? 0.95, step = o.step ?? 0.6;
  for (let k = 0; k < rows; k++) {
    const R = r0 + k * gap, n = Math.floor(2 * R / step);
    for (let s = 0; s < 4; s++) for (let j = 0; j <= n; j++) {
      if (Math.abs(j - n / 2) < 1.2 && k < 20) continue;            // aisles
      const u = -R + j * step + (rnd(j, k) - 0.5) * 0.12, y = -0.85 + k * (o.rake ?? 0.22);
      const pt = s === 0 ? [u, y, -R] : s === 1 ? [R, y, u] : s === 2 ? [u, y, R] : [-R, y, u];
      if (pt[2] <= (o.maxZ ?? 1e9)) P.push(pt);
    }
  }
  const n = P.length, pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
  P.forEach((p, i) => pos.set(p, i * 3));
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ map: dotTex(), size: (o.size ?? 0.2) * 1.5, vertexColors: true, transparent: true, depthWrite: false }));
  pts.frustumCulled = false; scene.add(pts);
  return (t) => {
    for (let i = 0; i < n; i++) {
      const ph = rnd(i, 24) * 30, per = 9 + rnd(i, 25) * 21;
      const f = Math.max(0, 1 - Math.abs(((t + ph) % per) - 0.15) * 8);
      const d = Math.max(Math.abs(pos[i * 3]), Math.abs(pos[i * 3 + 2]));
      const b = (o.dim ?? 0.16) * (0.55 + 0.45 * rnd(i, 26)) * Math.max(0.25, 1.5 - d / 12) * (1 + 0.12 * Math.sin(t * 1.3 + i)) + f * 1.2;
      col[i * 3] = b; col[i * 3 + 1] = b * 0.96; col[i * 3 + 2] = b * 0.9;
    }
    geo.attributes.color.needsUpdate = true;
  };
}
