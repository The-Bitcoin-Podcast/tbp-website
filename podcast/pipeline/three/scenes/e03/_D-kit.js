// Ep 3, family D: the terminal and the mailing list. CRT monitors with canvas-drawn phosphor screens,
// a keyboard, a desk in a dark war room, and small text helpers for drawing on the tube.
import { THREE, clamp, rnd, makeStage } from "../stage.js";

export const COL = { g: "#7fe3a0", o: "#f7931a", p: "#f5f3ee", m: "#9b978d", r: "#ff5a4a", ink: "#0f0f0f", bg: "#030805" };
const std = (color, roughness = 0.75, metalness = 0.05) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
export { std };

/** Stage with the war room's own backdrop: near-black with a faint phosphor wash. */
export function room({ fov = 30, bloom = [0.5, 0.6, 0.6], gx = 0.5, gy = 0.4, glow = "127,227,160", amb = 1.15, key = 2.0 } = {}) {
  const st = makeStage({ fov, shift: 0, bloom });
  const c = document.createElement("canvas"); c.width = 960; c.height = 540;
  const g = c.getContext("2d");
  g.fillStyle = "#0a0b0a"; g.fillRect(0, 0, 960, 540);
  let r = g.createRadialGradient(960 * gx, 540 * gy, 0, 960 * gx, 540 * gy, 620);
  r.addColorStop(0, `rgba(${glow},0.11)`); r.addColorStop(1, `rgba(${glow},0)`);
  g.fillStyle = r; g.fillRect(0, 0, 960, 540);
  r = g.createRadialGradient(960, 0, 0, 960, 0, 520);
  r.addColorStop(0, "rgba(247,147,26,0.05)"); r.addColorStop(1, "rgba(247,147,26,0)");
  g.fillStyle = r; g.fillRect(0, 0, 960, 540);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  st.scene.background = tex;
  st.scene.add(new THREE.HemisphereLight("#9aa69e", "#0a0a0a", amb));
  const k = new THREE.DirectionalLight("#ffb766", key); k.position.set(7, 10, 8); st.scene.add(k);
  return st;
}

export function desk(scene, y, color = "#1a1917") {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(120, 60), std(color, 0.5, 0.15));
  m.rotation.x = -Math.PI / 2; m.position.set(0, y, 0); scene.add(m);
  return m;
}

function rr(p, x, y, w, h, r) {
  p.moveTo(x + r, y); p.lineTo(x + w - r, y); p.quadraticCurveTo(x + w, y, x + w, y + r);
  p.lineTo(x + w, y + h - r); p.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  p.lineTo(x + r, y + h); p.quadraticCurveTo(x, y + h, x, y + h - r);
  p.lineTo(x, y + r); p.quadraticCurveTo(x, y, x + r, y);
}

const VERT = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const FRAG = `
uniform sampler2D map; uniform float time, power, lines, hl, mask; uniform vec3 base; uniform vec2 res;
varying vec2 vUv;
void main(){
  vec2 uv = vUv; vec2 px = 1.0 / res;
  vec3 c = texture2D(map, uv).rgb;
  vec3 g = texture2D(map, uv + px * vec2(4.,0.)).rgb + texture2D(map, uv + px * vec2(-4.,0.)).rgb
         + texture2D(map, uv + px * vec2(0.,4.)).rgb + texture2D(map, uv + px * vec2(0.,-4.)).rgb
         + texture2D(map, uv + px * vec2(3.,3.)).rgb + texture2D(map, uv + px * vec2(-3.,3.)).rgb
         + texture2D(map, uv + px * vec2(3.,-3.)).rgb + texture2D(map, uv + px * vec2(-3.,-3.)).rgb;
  c += g * 0.05;
  float fw = fwidth(uv.y * lines);
  float sa = 0.2 * clamp(1.0 - fw * 1.3, 0.0, 1.0);
  c *= 1.0 - sa * (0.5 + 0.5 * sin(uv.y * lines * 6.2831853));
  if (mask > 0.0) {
    vec2 q = uv * res / mask;
    float k = clamp(1.0 - fwidth(q.x) * 1.3, 0.0, 1.0);
    c *= mix(1.0, 0.62 + 0.38 * (0.5 + 0.5 * sin(q.x * 6.2831853)), k);
  }
  float band = fract(uv.y * 0.6 + time * 0.07);
  c *= 1.0 + 0.12 * smoothstep(0.0, 0.08, band) * smoothstep(0.3, 0.08, band);
  vec2 d = uv - 0.5; float vig = clamp(1.0 - dot(d, d) * 0.9, 0.0, 1.0);
  c = c * vig + base * (0.35 + 0.65 * vig) * (1.0 + 0.5 * smoothstep(0.0, 0.08, band) * smoothstep(0.3, 0.08, band));
  float hx = uv.x * 0.8 + uv.y * 0.5 - hl;
  c += vec3(0.03, 0.035, 0.035) * smoothstep(0.1, 0.0, abs(hx - 0.35)) * smoothstep(0.2, 0.95, uv.y);
  c *= 0.975 + 0.025 * sin(time * 41.0);
  gl_FragColor = vec4(c * power, 1.0);
}`;

/** A CRT: curved glass with a canvas screen, bezel, tapered case, stand, and the glow it throws. */
export function monitor(o = {}) {
  const { w = 8, h = 6, cw = 1440, ch = 1080, bulge = 0.2, m = 0.55, depth = 4.5, body = "#3d3a34",
    glow = COL.g, glowI = 70, lines = ch / 4, stand = true, mask = 0, baseK = 0.03 } = o;
  const group = new THREE.Group();
  const canvas = document.createElement("canvas"); canvas.width = cw; canvas.height = ch;
  const ctx = canvas.getContext("2d");
  const tex = new THREE.CanvasTexture(canvas); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const geo = new THREE.PlaneGeometry(w, h, 32, 24), p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i) / (w / 2), y = p.getY(i) / (h / 2); p.setZ(i, -bulge * (x * x + y * y) / 2); }
  const mat = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: {
    map: { value: tex }, time: { value: 0 }, power: { value: 1 }, lines: { value: lines }, hl: { value: 0 }, mask: { value: mask },
    base: { value: new THREE.Color(glow).multiplyScalar(baseK) }, res: { value: new THREE.Vector2(cw, ch) } } });
  group.add(new THREE.Mesh(geo, mat));
  const bm = std(body, 0.7);
  const sh = new THREE.Shape(); rr(sh, -w / 2 - m, -h / 2 - m, w + 2 * m, h + 2 * m, Math.min(0.5, m));
  const hole = new THREE.Path(); rr(hole, -w / 2 + 0.1, -h / 2 + 0.1, w - 0.2, h - 0.2, 0.4); sh.holes.push(hole);
  const bez = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.45, bevelEnabled: true, bevelSize: 0.07, bevelThickness: 0.07, bevelSegments: 2, curveSegments: 8 }), bm);
  bez.position.z = -0.3; group.add(bez);
  const bg = new THREE.BoxGeometry(w + 2 * m, h + 2 * m, depth), bp = bg.attributes.position;
  for (let i = 0; i < bp.count; i++) if (bp.getZ(i) < 0) { bp.setX(i, bp.getX(i) * 0.72); bp.setY(i, bp.getY(i) * 0.78); }
  bg.computeVertexNormals();
  const back = new THREE.Mesh(bg, bm); back.position.z = -0.3 - depth / 2; group.add(back);
  let deskY = -h / 2 - m;
  if (stand) {
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.16, w * 0.2, 0.5, 20), bm); neck.position.set(0, -h / 2 - m - 0.25, -1.4); group.add(neck);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(w * 0.62, 0.28, 3.4), bm); foot.position.set(0, -h / 2 - m - 0.64, -1.3); group.add(foot);
    deskY = -h / 2 - m - 0.78;
  }
  const led = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), new THREE.MeshBasicMaterial({ color: COL.o }));
  led.position.set(w / 2 - 0.2, -h / 2 - m * 0.5, 0.24); group.add(led);
  const light = new THREE.PointLight(glow, glowI, 40, 2); light.position.set(0, -0.6, 4); group.add(light);
  const mon = { group, canvas, ctx, tex, mat, light, w, h, m, deskY, cw, ch };
  mon.update = (t, power = 1) => { tex.needsUpdate = true; mat.uniforms.time.value = t; mat.uniforms.power.value = power; light.intensity = glowI * power; };
  mon.clear = (bg = COL.bg) => { ctx.globalAlpha = 1; ctx.fillStyle = bg; ctx.fillRect(0, 0, cw, ch); };
  return mon;
}

/** A keyboard: slab and tapered keycaps; press(fn) pushes key i down by fn(i) in 0..1. */
export function keyboard({ cols = 14, rows = 5, k = 0.46, gap = 0.09, slab = "#262521", cap = "#45423c" } = {}) {
  const group = new THREE.Group(), pitch = k + gap;
  const W = cols * pitch + 0.6, D = rows * pitch + 0.5;
  const base = new THREE.Mesh(new THREE.BoxGeometry(W, 0.35, D), std(slab)); base.position.y = 0.175; group.add(base);
  const geo = new THREE.BoxGeometry(k, 0.2, k), p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) { p.setX(i, p.getX(i) * 0.78); p.setZ(i, p.getZ(i) * 0.78); }
  geo.computeVertexNormals();
  const inst = new THREE.InstancedMesh(geo, std(cap, 0.55), rows * cols); group.add(inst);
  const keys = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++)
    keys.push({ r, c, x: (c - (cols - 1) / 2) * pitch + ((r % 2) - 0.5) * 0.14, z: (r - (rows - 1) / 2) * pitch });
  const M = new THREE.Matrix4();
  const press = (fn) => { keys.forEach((q, i) => { M.makeTranslation(q.x, 0.43 - 0.1 * fn(i, q), q.z); inst.setMatrixAt(i, M); }); inst.instanceMatrix.needsUpdate = true; };
  press(() => 0);
  group.rotation.x = 0.09;
  return { group, keys, press, W, D };
}

// ---- drawing on the tube ----
export const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%]+$/g, "");

export function T(g, s, x, y, font, color, alpha = 1, align = "left") {
  g.font = font; g.fillStyle = color; g.globalAlpha = alpha; g.textAlign = align; g.textBaseline = "alphabetic";
  g.fillText(s, x, y); g.globalAlpha = 1; g.textAlign = "left";
}

/** Word-wrap `text` into lines no wider than maxW. Returns { items:[{w,hot,x,line,width,i}], lines, widths }. */
export function layout(g, text, hot, font, maxW) {
  g.font = font;
  const hs = new Set((hot || []).map(norm));
  const sp = g.measureText("a b").width - g.measureText("ab").width;
  const items = []; let x = 0, line = 0; const widths = [];
  text.split(/\s+/).filter(Boolean).forEach((w, i) => {
    const width = g.measureText(w).width;
    if (x > 0 && x + width > maxW) { widths.push(x - sp); x = 0; line++; }
    items.push({ w, hot: hs.has(norm(w)), x, line, width, i });
    x += width + sp;
  });
  widths.push(x - sp);
  return { items, lines: line + 1, widths, font };
}

/** Draw a layout at (x0, y0 = first baseline), line height lh. alpha(item) gives each word's brightness. */
export function drawLayout(g, L, x0, y0, lh, color, hotColor, alpha = () => 1) {
  g.font = L.font; g.textBaseline = "alphabetic"; g.textAlign = "left";
  for (const it of L.items) {
    const a = alpha(it); if (a <= 0) continue;
    g.globalAlpha = a; g.fillStyle = it.hot ? hotColor : color;
    g.fillText(it.w, x0 + it.x, y0 + it.line * lh);
  }
  g.globalAlpha = 1;
}

/** A greeked line: a run of little bars standing in for words nobody needs to read. */
export function greek(g, x, y, h, seed, maxW, color, alpha = 0.3) {
  g.fillStyle = color; g.globalAlpha = alpha;
  let cx = x + Math.floor(rnd(seed, 1) * 3) * h * 1.6, n = 0;
  const end = x + maxW * (0.35 + 0.65 * rnd(seed, 2));
  while (cx < end && n < 14) { const w = h * (1.2 + 4.5 * rnd(seed, 10 + n)); g.fillRect(cx, y - h, Math.min(w, end - cx), h); cx += w + h * 0.9; n++; }
  g.globalAlpha = 1;
}

export const blink = (t, hz = 1.6) => (Math.floor(t * hz * 2) % 2 === 0 ? 1 : 0);
export { clamp };
