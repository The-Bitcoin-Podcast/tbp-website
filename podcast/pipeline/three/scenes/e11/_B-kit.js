// Ep 11, family B (the platform at night): small shared pieces. Each scene builds its own picture from these.
import { THREE, rnd, clamp, makeStage } from "../stage.js";

export const P = { ink: "#0f0f0f", paper: "#f5f3ee", orange: "#f7931a", ivory: "#ffe9b0", muted: "#9b978d", line: "#2a2a28", red: "#ff5a4a" };
export const TW = "TBPTwelve", TC = "TBPTwelveCut", IT = "InterTight", MONO = "JetBrainsMono";

export async function fonts() {
  for (const f of [`64px ${TW}`, `64px ${TC}`, `800 64px ${IT}`, `600 64px ${IT}`, `500 26px ${MONO}`, `700 26px ${MONO}`]) await document.fonts.load(f);
}

/** Stage with a night-station backdrop (near-black with a low lamp haze) instead of the stock one. */
export function night({ fov = 32, bloom = [0.45, 0.5, 0.93], top = "#08090b", bottom = "#121110", haze = [], fog = null } = {}) {
  const st = makeStage({ fov, shift: 0, bloom });
  st.renderer.toneMapping = THREE.NoToneMapping;
  st.scene.background = tex(960, 540, (g, w, h) => {
    const l = g.createLinearGradient(0, 0, 0, h); l.addColorStop(0, top); l.addColorStop(1, bottom);
    g.fillStyle = l; g.fillRect(0, 0, w, h);
    for (const [x, y, r, col, a] of haze) {
      const rg = g.createRadialGradient(x * w, y * h, 0, x * w, y * h, r * w);
      rg.addColorStop(0, rgba(col, a)); rg.addColorStop(1, rgba(col, 0));
      g.fillStyle = rg; g.fillRect(0, 0, w, h);
    }
  });
  if (fog) st.scene.fog = new THREE.Fog(fog[0], fog[1], fog[2]);
  return st;
}

export function rgba(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

export function tex(w, h, draw, { repeat = null } = {}) {
  const c = document.createElement("canvas"); c.width = Math.round(w); c.height = Math.round(h);
  const g = c.getContext("2d"); draw(g, c.width, c.height);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
  return t;
}

/** Speckle a canvas area: n small dots, lighter or darker than the base. */
export function speckle(g, w, h, n, seed = 1, lo = 0.05, hi = 0.16, size = 2.2) {
  for (let i = 0; i < n; i++) {
    const a = lo + rnd(i, seed) * (hi - lo);
    g.fillStyle = rnd(i, seed + 1) > 0.45 ? `rgba(255,244,220,${a})` : `rgba(0,0,0,${a * 2})`;
    const s = 0.6 + rnd(i, seed + 2) * size;
    g.fillRect(rnd(i, seed + 3) * w, rnd(i, seed + 4) * h, s, s);
  }
}

/** Platform surface: asphalt with a painted edge line and coping at the far-u side. Tiles along v. */
export function platformTex({ base = "#3b3b3e", line = P.ivory, seed = 3, lineAt = 0.9, lineW = 0.022, coping = 0.955, studs = true } = {}) {
  return tex(1024, 1024, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    speckle(g, w, h, 9000, seed);
    g.fillStyle = "rgba(0,0,0,.25)";
    for (let i = 0; i < 4; i++) g.fillRect(0, (i + 0.5) * h / 4, w * coping, 2);          // slab joints
    g.fillStyle = "#4c4b48"; g.fillRect(w * coping, 0, w * (1 - coping), h);                 // coping stone
    g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(w * coping, 0, 3, h);
    for (let i = 0; i < 8; i++) g.fillRect(w * coping, i * h / 8, w, 2);
    g.fillStyle = line; g.globalAlpha = 0.92; g.fillRect(w * lineAt, 0, w * lineW, h); g.globalAlpha = 1;
    g.globalCompositeOperation = "destination-out";                                          // worn paint
    for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(0,0,0,${0.25 + rnd(i, 71) * 0.5})`; g.fillRect(w * lineAt + rnd(i, 72) * w * lineW, rnd(i, 73) * h, 1 + rnd(i, 74) * 3, 2 + rnd(i, 75) * 9); }
    g.globalCompositeOperation = "source-over";
    if (studs) { g.fillStyle = "rgba(255,233,176,.16)"; for (let i = 0; i < 32; i++) for (let k = 0; k < 2; k++) { g.beginPath(); g.arc(w * (lineAt - 0.035 - k * 0.022), (i + 0.5) * h / 32, 4, 0, 7); g.fill(); } }
  });
}

/** Dark boarded / panelled wall. */
export function wallTex({ base = "#2c2a28", seed = 5, boards = 14, dado = 0.38 } = {}) {
  return tex(1024, 1024, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    speckle(g, w, h, 5000, seed, 0.03, 0.1);
    for (let i = 0; i < boards; i++) {
      g.fillStyle = `rgba(0,0,0,${0.3 + rnd(i, seed) * 0.25})`; g.fillRect(i * w / boards, 0, 3, h);
      g.fillStyle = `rgba(255,240,210,${0.02 + rnd(i, seed + 9) * 0.04})`; g.fillRect(i * w / boards + 3, 0, w / boards - 3, h);
    }
    g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(0, h * (1 - dado), w, h * dado);
    g.fillStyle = "#3a3733"; g.fillRect(0, h * (1 - dado) - 10, w, 12);
  });
}

/** A flat sign: plane w x h (world units) with a canvas drawn at ppu px per unit. draw(g, u, W, H). */
export function sign(w, h, ppu, draw, { transparent = false, fog = true, lit = false } = {}) {
  const t = tex(w * ppu, h * ppu, (g, W, H) => draw(g, ppu, W, H));
  const mat = lit ? new THREE.MeshStandardMaterial({ map: t, transparent, roughness: 0.8 })
                  : new THREE.MeshBasicMaterial({ map: t, transparent, fog });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  m.userData.tex = t; m.userData.g = t.image.getContext("2d");
  return m;
}

/** Enamel plate ground: ink panel, lamp-ivory rim, four fixing bolts. */
export function enamel(g, W, H, u, { bg = "#151516", rim = P.ivory, r = 0.14, inset = 0.1, bolts = true, sheen = true } = {}) {
  g.clearRect(0, 0, W, H);
  rr(g, 0, 0, W, H, r * u); g.fillStyle = bg; g.fill();
  if (sheen) { const l = g.createLinearGradient(0, 0, 0, H); l.addColorStop(0, "rgba(255,233,176,.07)"); l.addColorStop(0.5, "rgba(255,233,176,0)"); g.fillStyle = l; g.fill(); }
  rr(g, inset * u, inset * u, W - 2 * inset * u, H - 2 * inset * u, (r - inset * 0.4) * u);
  g.strokeStyle = rim; g.lineWidth = Math.max(2, 0.028 * u); g.stroke();
  if (bolts) { g.fillStyle = rim; for (const [x, y] of [[0.26, 0.26], [W / u - 0.26, 0.26], [0.26, H / u - 0.26], [W / u - 0.26, H / u - 0.26]]) { g.beginPath(); g.arc(x * u, y * u, 0.045 * u, 0, 7); g.fill(); } }
}
export function rr(g, x, y, w, h, r) {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}

/** Largest font size <= size at which text fits maxW. Leaves g.font set. */
export function fit(g, text, family, size, maxW, weight = "") {
  let s = size;
  for (;;) { g.font = `${weight} ${s}px ${family}`.trim(); if (g.measureText(text).width <= maxW || s < 9) return s; s *= 0.98; }
}
export const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%]+$/g, "");
/** Draw a line word by word (hot words in hotCol) from x; returns end x. Uses current g.font. */
export function words(g, text, x, y, hot = [], base = P.paper, hotCol = P.orange) {
  const hs = new Set(hot.map(norm)); const sp = g.measureText(" ").width;
  for (const w of text.split(" ")) { g.fillStyle = hs.has(norm(w)) ? hotCol : base; g.fillText(w, x, y); x += g.measureText(w).width + sp; }
  return x;
}
export function mono(g, text, x, y, px, col, { weight = 500, ls = 0.08, align = "left" } = {}) {
  g.font = `${weight} ${px}px ${MONO}`; g.letterSpacing = `${px * ls}px`; g.fillStyle = col; g.textAlign = align;
  g.fillText(text.toUpperCase(), x, y); g.letterSpacing = "0px"; g.textAlign = "left";
}

let _glow;
/** Additive soft halo sprite. */
export function glow(color = P.ivory, size = 1, opacity = 1, fog = true) {
  _glow ||= tex(256, 256, (g, w) => {
    const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.12, "rgba(255,255,255,.55)");
    r.addColorStop(0.38, "rgba(255,255,255,.14)"); r.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = r; g.fillRect(0, 0, w, w);
  });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: _glow, color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, fog }));
  s.scale.set(size, size, 1);
  return s;
}
/** Soft additive pool of light lying on the ground (for far lamps that carry no real light). */
export function pool(color = P.ivory, r = 3, opacity = 0.25) {
  glow();
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2 * r, 2 * r), new THREE.MeshBasicMaterial({ map: _glow, color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false }));
  m.rotation.x = -Math.PI / 2;
  return m;
}

export const metal = () => new THREE.MeshStandardMaterial({ color: "#232326", roughness: 0.55, metalness: 0.5 });
export function box(w, h, d, mat) { return new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); }
export function cyl(r0, r1, h, mat, seg = 16) { return new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, seg), mat); }

/** Platform lamp: post, arm, shade, bulb with halo, optional real light. set(k) dims it 0..1. */
export function lamp({ h = 4.6, arm = 1.2, dir = 1, color = P.ivory, power = 110, dist = 22, light = true, halo = 2.8 } = {}) {
  const grp = new THREE.Group(), m = metal();
  const post = cyl(0.07, 0.1, h, m); post.position.y = h / 2; grp.add(post);
  const base = cyl(0.16, 0.2, 0.5, m); base.position.y = 0.25; grp.add(base);
  const a = cyl(0.04, 0.04, arm, m, 8); a.rotation.z = Math.PI / 2; a.position.set(dir * arm / 2, h - 0.05, 0); grp.add(a);
  const shade = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.26, 20, 1, true), new THREE.MeshStandardMaterial({ color: "#1b1b1d", roughness: 0.6, metalness: 0.4, side: THREE.DoubleSide }));
  shade.position.set(dir * arm, h - 0.15, 0); grp.add(shade);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 8), new THREE.MeshBasicMaterial({ color }));
  bulb.position.set(dir * arm, h - 0.3, 0); grp.add(bulb);
  const hl = glow(color, halo, 1); hl.position.copy(bulb.position); grp.add(hl);
  let pl = null;
  if (light) { pl = new THREE.PointLight(color, power, dist, 2); pl.position.set(dir * arm, h - 0.45, 0); grp.add(pl); }
  const c0 = new THREE.Color(color);
  grp.set = (k) => { bulb.material.color.copy(c0).multiplyScalar(0.08 + 0.92 * k); hl.material.opacity = k; if (pl) pl.intensity = power * k; };
  grp.head = bulb.position;
  return grp;
}

/** Moths and dust drifting in lamplight: n points wandering inside a box round c. update(t) moves them. */
export function motes(n, c, s, color = P.ivory, size = 0.05, speed = 1) {
  const pos = new Float32Array(n * 3), geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color, size, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }));
  pts.frustumCulled = false;
  pts.update = (t) => {
    for (let i = 0; i < n; i++) {
      const a = rnd(i, 11) * 6.28, b = rnd(i, 12) * 6.28, w = (0.3 + rnd(i, 13)) * speed;
      pos[i * 3] = c[0] + s[0] * (rnd(i, 14) - 0.5 + 0.22 * Math.sin(t * w + a));
      pos[i * 3 + 1] = c[1] + s[1] * (rnd(i, 15) - 0.5 + 0.2 * Math.sin(t * w * 0.8 + b));
      pos[i * 3 + 2] = c[2] + s[2] * (rnd(i, 16) - 0.5 + 0.22 * Math.cos(t * w * 1.1 + a));
    }
    geo.attributes.position.needsUpdate = true;
  };
  return pts;
}

/** Smooth, never-repeating flicker around 1 (for flames and tired lamps). */
export const flick = (t, k = 0, amt = 0.06) => 1 + amt * (Math.sin(t * 7.3 + k) * 0.5 + Math.sin(t * 13.1 + k * 2.1) * 0.3 + Math.sin(t * 23.7 + k * 0.7) * 0.2);
export { clamp };

/** Ground strip lying along x, `width` deep, with the texture's edge side (u = 1) toward +z (the camera). */
export function strip(width, length, map, { repeat = null, rough = 0.85 } = {}) {
  map.wrapT = THREE.RepeatWrapping; map.repeat.set(1, repeat ?? length / width);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(width, length), new THREE.MeshStandardMaterial({ map, roughness: rough }));
  m.rotation.set(-Math.PI / 2, 0, -Math.PI / 2);
  return m;
}
/** Shared GLSL value noise. */
export const NOISE = `
float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float n1(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x), mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float a=.5, s=0.; for(int i=0;i<5;i++){ s+=a*n1(p); p*=2.03; a*=.5; } return s; }
`;
