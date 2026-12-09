// Family C, the cabinets: black-lacquer boxes on the boards of an old variety theatre, a breathing
// velvet curtain behind, rose footlights in front. Lettering is painted into the world on signs.
import { THREE, clamp, rnd, makeStage } from "../stage.js";

export const ROSE = "#ff7aa8", ORANGE = "#f7931a", PAPER = "#f5f3ee", INK = "#0f0f0f", MUTED = "#9b978d", RED = "#ff5a4a";

export async function fonts() {
  for (const f of ["64px TBPTwelve", "64px TBPTwelveCut", "800 64px InterTight", "700 64px InterTight",
    "500 26px JetBrainsMono", "700 26px JetBrainsMono"]) await document.fonts.load(f);
}

const canvas = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")]; };
const tex = (c, rx = 1, ry = 1) => {
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t;
};

/** Stage boards: planks running upstage, each its own tone, with grain and the odd butt joint. */
export function boardsTex(rx = 6, ry = 4) {
  const [c, g] = canvas(1024, 1024);
  g.fillStyle = "#17100e"; g.fillRect(0, 0, 1024, 1024);
  const n = 8, pw = 1024 / n;
  for (let i = 0; i < n; i++) {
    const v = 20 + rnd(i, 5) * 16;
    g.fillStyle = `rgb(${v + 14},${v + 2},${v - 3})`; g.fillRect(i * pw + 2, 0, pw - 4, 1024);
    for (let k = 0; k < 26; k++) {
      g.strokeStyle = `rgba(${rnd(i * 31 + k, 6) > 0.5 ? "255,210,180" : "0,0,0"},${0.04 + rnd(i * 31 + k, 7) * 0.07})`;
      g.lineWidth = 1 + rnd(k, i) * 2;
      const x = i * pw + 6 + rnd(i * 31 + k, 8) * (pw - 12);
      g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + 8, 340, x - 8, 680, x, 1024); g.stroke();
    }
    g.fillStyle = "rgba(0,0,0,.55)";
    const jy = rnd(i, 9) * 1024; g.fillRect(i * pw + 2, jy, pw - 4, 3);
    g.fillRect(i * pw, 0, 2.5, 1024);
  }
  return tex(c, rx, ry);
}

/** The theatre: stage, lights, curtain, boards and motes. Returns the stage plus tick(t) to keep it alive. */
export function theatre({ fov = 36, bloom = [0.35, 0.5, 0.88], curtain = true, floor = true, back = -9, shadows = true,
  key = [-5, 13, 10], foot = 1.3, amb = 0.5 } = {}) {
  const st = makeStage({ fov, shift: 0, bloom });
  const { scene, renderer } = st;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.shadowMap.enabled = shadows; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  scene.background = new THREE.Color("#0a0808");
  scene.add(new THREE.HemisphereLight("#7a666c", "#1c0e12", amb));
  const keyL = new THREE.SpotLight("#ffe6c8", 2.6, 0, 0.6, 0.7, 0);
  keyL.position.set(...key); keyL.target.position.set(0, 3, 0);
  keyL.castShadow = shadows; keyL.shadow.mapSize.set(1024, 1024); keyL.shadow.bias = -0.0006; keyL.shadow.radius = 5;
  keyL.shadow.camera.near = 2; keyL.shadow.camera.far = 50;
  scene.add(keyL, keyL.target);
  const footL = new THREE.PointLight(ROSE, foot, 0, 0); footL.position.set(0, 0.4, 8);
  scene.add(footL);

  let cur = null, base = null;
  if (curtain) {
    const geo = new THREE.PlaneGeometry(60, 26, 150, 1);
    base = geo.attributes.position.array.slice();
    cur = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: "#4a1420", roughness: 0.78, metalness: 0 }));
    cur.position.set(0, 11, back); scene.add(cur);
  }
  if (floor) {
    const f = new THREE.Mesh(new THREE.PlaneGeometry(60, 40), new THREE.MeshStandardMaterial({ map: boardsTex(14, 8), roughness: 0.55, metalness: 0.05 }));
    f.rotation.x = -Math.PI / 2; f.position.z = 4; f.receiveShadow = true; scene.add(f);
  }
  const N = 260, mp = new Float32Array(N * 3), mg = new THREE.BufferGeometry();
  mg.setAttribute("position", new THREE.BufferAttribute(mp, 3));
  const motes = new THREE.Points(mg, new THREE.PointsMaterial({ color: "#ffb9a0", size: 0.05, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }));
  scene.add(motes);

  function tick(t) {
    if (cur) {
      const p = cur.geometry.attributes.position.array;
      for (let i = 0; i < p.length; i += 3) {
        const x = base[i], top = (base[i + 1] + 13) / 26;
        p[i + 2] = 0.55 * Math.sin(x * 1.9 + 0.8 * Math.sin(x * 0.41)) + (1.15 - top) * 0.3 * Math.sin(x * 0.6 - t * 1.25) + 0.12 * Math.sin(x * 3.3 + t * 0.8);
      }
      cur.geometry.attributes.position.needsUpdate = true; cur.geometry.computeVertexNormals();
    }
    for (let i = 0; i < N; i++) {
      const sp = 0.12 + rnd(i, 3) * 0.25;
      mp[i * 3] = (rnd(i, 1) - 0.5) * 26 + 0.6 * Math.sin(t * 0.4 + i);
      mp[i * 3 + 1] = (rnd(i, 2) * 12 + t * sp) % 12;
      mp[i * 3 + 2] = (rnd(i, 4) - 0.3) * 14;
    }
    mg.attributes.position.needsUpdate = true;
    footL.intensity = foot * (0.9 + 0.1 * Math.sin(t * 2.3) + 0.05 * Math.sin(t * 5.1));
  }
  return { ...st, key: keyL, foot: footL, curtain: cur, tick };
}

export const lacq = (color = "#1a1114", o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.38, metalness: 0.15, ...o });
export const glow = (color = ORANGE, o = {}) => new THREE.MeshBasicMaterial({ color, ...o });

export function box(w, h, d, mat, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; return m;
}

/** A pinstripe rectangle (four thin bright strips) in the XY plane, centred. */
export function pinFrame(w, h, th = 0.04, color = ORANGE) {
  const g = new THREE.Group(), m = glow(color);
  for (const [sw, sh, x, y] of [[w, th, 0, h / 2], [w, th, 0, -h / 2], [th, h, -w / 2, 0], [th, h, w / 2, 0]]) {
    const s = new THREE.Mesh(new THREE.PlaneGeometry(sw, sh), m); s.position.set(x, y, 0); g.add(s);
  }
  return g;
}

/** Split a sentence into runs, the hot words in orange. */
const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$_]+|[^a-z0-9%_]+$/g, "");
export function runs(text, hot = [], base = PAPER, hotColor = ORANGE) {
  const H = new Set(hot.map(norm));
  return text.split(/\s+/).filter(Boolean).map((w) => [w + " ", H.has(norm(w)) ? hotColor : base]);
}
/** Wrap runs into rows no wider than maxPx at the given css font. */
export function wrap(rs, font, maxPx) {
  const [, g] = canvas(4, 4); g.font = font;
  const rows = [[]]; let x = 0;
  for (const r of rs) {
    const w = g.measureText(r[0]).width;
    if (x + w > maxPx && rows[rows.length - 1].length) { rows.push([]); x = 0; }
    rows[rows.length - 1].push(r); x += w;
  }
  return rows;
}

/**
 * Lettering painted on a plane. rows: strings or arrays of [text, colour] runs.
 * size = world height of one em; fitW = world width to fit instead. align l|c|r sets the anchor.
 * The returned mesh has .u (uniforms) and helpers op(a), wipeX(p, dir), wipeY(p, dir), gain(k).
 */
export function sign(rows, o = {}) {
  const { font = "TBPTwelve", weight = "", px = 128, color = PAPER, lh = 1.14, align = "l", ls = 0, size = 1, fitW = 0, pad = 0.3 } = o;
  rows = rows.map((r) => (typeof r === "string" ? [[r, color]] : r.map((x) => (typeof x === "string" ? [x, color] : x))));
  const f = `${weight} ${px}px ${font}`.trim();
  const [, m] = canvas(4, 4); m.font = f; m.letterSpacing = `${ls}px`;
  const widths = rows.map((r) => r.reduce((s, [t], i) => s + m.measureText(i === r.length - 1 ? t.trimEnd() : t).width, 0));
  const P = Math.ceil(px * pad), tw = Math.ceil(Math.max(...widths)), cw = tw + 2 * P, ch = Math.ceil(rows.length * px * lh) + 2 * P;
  if (cw > 4096) return sign(rows, { ...o, px: Math.floor(px * 4000 / cw), ls: ls * 4000 / cw });
  const [c, g] = canvas(cw, ch);
  const paint = (rs) => {
    g.clearRect(0, 0, cw, ch); g.font = f; g.letterSpacing = `${ls}px`; g.textBaseline = "middle";
    rs.forEach((r, i) => {
      const wd = r.reduce((s, [t], j) => s + g.measureText(j === r.length - 1 ? t.trimEnd() : t).width, 0);
      let x = align === "c" ? (cw - wd) / 2 : align === "r" ? cw - P - wd : P;
      const y = P + (i + 0.5) * px * lh;
      r.forEach(([t, col]) => { g.fillStyle = col || color; g.fillText(t, x, y); x += g.measureText(t).width; });
    });
  };
  paint(rows);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const k = fitW ? fitW / tw : size / px;
  const geo = new THREE.PlaneGeometry(cw * k, ch * k);
  geo.translate(align === "l" ? cw * k / 2 - P * k : align === "r" ? -cw * k / 2 + P * k : 0, 0, 0);
  const u = { map: { value: t }, opacity: { value: 1 }, gain: { value: 0.93 }, rx: { value: new THREE.Vector2(-1, 2) }, ry: { value: new THREE.Vector2(-1, 2) }, soft: { value: 0.02 } };
  const mat = new THREE.ShaderMaterial({
    uniforms: u, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: `uniform sampler2D map; uniform float opacity, gain, soft; uniform vec2 rx, ry; varying vec2 vUv;
      void main(){ vec4 c = texture2D(map, vUv);
        float m = smoothstep(rx.x - soft, rx.x, vUv.x) * (1.0 - smoothstep(rx.y, rx.y + soft, vUv.x))
                * smoothstep(ry.x - soft, ry.x, vUv.y) * (1.0 - smoothstep(ry.y, ry.y + soft, vUv.y));
        gl_FragColor = vec4(c.rgb * gain, c.a * opacity * m); }`,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.u = u; mesh.w = tw * k; mesh.h = (ch - 2 * P) * k; mesh.rows = rows.length; mesh.em = px * k;
  mesh.op = (a) => { u.opacity.value = clamp(a); mesh.visible = a > 0.001; return mesh; };
  // p 0..1; dir 1 = left to right (or bottom to top), -1 the other way
  mesh.wipeX = (p, dir = 1) => { p = clamp(p) * 1.06 - 0.03; dir > 0 ? u.rx.value.set(-1, p) : u.rx.value.set(1 - p, 2); return mesh; };
  mesh.wipeY = (p, dir = 1) => { p = clamp(p) * 1.06 - 0.03; dir > 0 ? u.ry.value.set(-1, p) : u.ry.value.set(1 - p, 2); return mesh; };
  let last = null;
  mesh.set = (txt, col) => { if (txt !== last) { last = txt; paint([[[txt, col || color]]]); t.needsUpdate = true; } return mesh; };
  mesh.gain = (k2) => { u.gain.value = k2; return mesh; };
  return mesh;
}

/** A flat painted panel texture (for lids, liners, labels): fill plus optional border. */
export function panelTex(w, h, fill, draw) {
  const [c, g] = canvas(w, h); g.fillStyle = fill; g.fillRect(0, 0, w, h); if (draw) draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
