// Family A (the stage of an old variety theatre): shared pieces for designer A's scenes only.
// Velvet, bare boards, pools of light and painted cloth. Everything is unlit shader work: light is drawn as
// spherical "pools" in world space, so a wall, the floor and lettering on them are all lit by the same lamp.
import { THREE, clamp, ease, easeOut, easeIn, rnd, makeStage, W, H } from "../stage.js";
export { THREE, clamp, ease, easeOut, easeIn, rnd, W, H };
export { ready, params } from "../stage.js";

export const ORANGE = "#f7931a", ROSE = "#ff7aa8", PAPER = "#f5f3ee", INK = "#0f0f0f", MUTED = "#9b978d", RED = "#ff5a4a";
export const lerp = (a, b, p) => a + (b - a) * p;
export const backOut = (p) => { p = clamp(p); const s = 1.6; p -= 1; return p * p * ((s + 1) * p + s) + 1; };
export const settle = (p) => { p = clamp(p); return 1 - Math.pow(1 - p, 3) * Math.cos(p * 7.5); };   // overshoot and swing home

const css = document.createElement("style");
css.textContent = `
  .sm { position: absolute; font: 500 26px JetBrainsMono; letter-spacing: .06em; text-transform: uppercase;
    color: #b9b4a8; opacity: 0; white-space: nowrap; text-shadow: 0 2px 14px rgba(0,0,0,.95), 0 0 4px rgba(0,0,0,.9); }
  .sm.k { color: #f7931a; }
  .sm.rose { color: #ff7aa8; }
  .sm.c { transform: translateX(-50%); text-align: center; }
  .sm.r { transform: translateX(-100%); text-align: right; }
  .body { position: absolute; font: 600 32px/1.25 InterTight; color: #f5f3ee; opacity: 0;
    text-shadow: 0 2px 14px rgba(0,0,0,.95), 0 0 4px rgba(0,0,0,.9); }
  .body.c { transform: translateX(-50%); text-align: center; white-space: nowrap; }
`;
document.head.appendChild(css);

/** A small overlay line. cls: "sm k c" etc. Returns the element; fade it with fade(el, a). */
export function line(text, cls, x, y) {
  const el = document.createElement("div"); el.className = cls; el.textContent = text;
  el.style.left = x + "px"; el.style.top = y + "px"; document.body.appendChild(el); return el;
}
export const fade = (el, a) => { el.style.opacity = clamp(a); };

/** Stage: makeStage with the picture lifted `lift` px (so the subject sits above the captions) and a dark house. */
export function theatre({ fov = 30, lift = 150, bloom = [0.32, 0.5, 0.8], bg = "#0a090a" } = {}) {
  const st = makeStage({ fov, shift: 0, bloom });
  st.camera.setViewOffset(W, H, 0, lift, W, H);
  st.scene.background = new THREE.Color(bg);
  return st;
}

export function makeCanvas(w, h) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d");
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  return { c, g, tex, w, h };
}

const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%]+$/g, "");
/** Break text into lines of words. Hot words may use their own font. Returns [{words:[{w,x,ww,hot,i}], width}]. */
export function wrap(g, text, maxW, font, { hot = [], hotFont = font, gap = 0.27 } = {}) {
  const hs = new Set(hot.map(norm));
  const size = parseFloat(font.match(/(\d+(\.\d+)?)px/)[1]), sp = size * gap;
  const lines = [{ words: [], width: 0 }]; let x = 0;
  text.split(/\s+/).filter(Boolean).forEach((w, i) => {
    const h = hs.has(norm(w)); g.font = h ? hotFont : font;
    const ww = g.measureText(w).width;
    if (x > 0 && x + ww > maxW) { lines.push({ words: [], width: 0 }); x = 0; }
    const L = lines[lines.length - 1];
    L.words.push({ w, x, ww, hot: h, i }); L.width = x + ww; x += ww + sp;
  });
  return lines;
}
/** Draw wrapped lines. align "l" or "c" about x. alpha(word) may dim single words. */
export function drawLines(g, lines, x, y, lineH, font, { hotFont = font, color = PAPER, hotColor = ORANGE, align = "l", alpha = null } = {}) {
  g.textBaseline = "alphabetic"; g.textAlign = "left";
  lines.forEach((L, li) => {
    const x0 = align === "c" ? x - L.width / 2 : x;
    for (const wd of L.words) {
      g.font = wd.hot ? hotFont : font; g.fillStyle = wd.hot ? hotColor : color;
      g.globalAlpha = alpha ? alpha(wd) : 1;
      g.fillText(wd.w, x0 + wd.x, y + li * lineH);
    }
  });
  g.globalAlpha = 1;
}

// ---- light pools --------------------------------------------------------------------------------------------
const POOLS = 9;
/** Material lit by up to 6 world-space pools of light. pools are set through setPool(mat, i, x,y,z, radius, color, soft). */
export function litMat({ map = null, color = "#ffffff", amb = "#101012", transparent = false, opacity = 1, side = THREE.FrontSide, glow = 0, depthWrite = true, cut = 0 } = {}) {
  const m = new THREE.ShaderMaterial({
    transparent, side, depthWrite,
    uniforms: {
      uMap: { value: map }, uUse: { value: map ? 1 : 0 }, uColor: { value: new THREE.Color(color) },
      uAmb: { value: new THREE.Color(amb) }, uOpacity: { value: opacity }, uGlow: { value: glow }, uCut: { value: cut },
      uPos: { value: Array.from({ length: POOLS }, () => new THREE.Vector3()) },
      uRad: { value: new Array(POOLS).fill(0.0001) }, uSoft: { value: new Array(POOLS).fill(0.5) },
      uCol: { value: Array.from({ length: POOLS }, () => new THREE.Color(0, 0, 0)) },
    },
    vertexShader: `varying vec2 vUv; varying vec3 vW;
      void main(){ vUv = uv; vec4 lp = vec4(position,1.);
        #ifdef USE_INSTANCING
          lp = instanceMatrix * lp;
        #endif
        vec4 w = modelMatrix * lp; vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform sampler2D uMap; uniform float uUse, uOpacity, uGlow, uCut; uniform vec3 uColor, uAmb;
      uniform vec3 uPos[${POOLS}]; uniform float uRad[${POOLS}]; uniform float uSoft[${POOLS}]; uniform vec3 uCol[${POOLS}];
      varying vec2 vUv; varying vec3 vW;
      void main(){
        vec4 t = uUse > .5 ? texture2D(uMap, vUv) : vec4(1.);
        if (t.a < uCut) discard;
        vec3 L = uAmb;
        for (int i = 0; i < ${POOLS}; i++) { float d = distance(vW, uPos[i]); L += uCol[i] * (1. - smoothstep(uRad[i]*uSoft[i], uRad[i], d)); }
        gl_FragColor = vec4(t.rgb * uColor * (L + uGlow), t.a * uOpacity);
      }`,
  });
  return m;
}
export function setPool(mats, i, x, y, z, radius, color, k = 1, soft = 0.45) {
  for (const m of [].concat(mats)) {
    m.uniforms.uPos.value[i].set(x, y, z); m.uniforms.uRad.value[i] = Math.max(radius, 0.0001); m.uniforms.uSoft.value[i] = soft;
    m.uniforms.uCol.value[i].set(color).multiplyScalar(k);
  }
}

/** A visible shaft of light from a to b (THREE.Vector3), radius r0 at the lamp and r1 at the far end. */
export function beam(a, b, r0, r1, color = "#ffe2c0", strength = 0.22) {
  const len = a.distanceTo(b);
  const geo = new THREE.CylinderGeometry(r0, r1, len, 48, 1, true);
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    uniforms: { uColor: { value: new THREE.Color(color) }, uK: { value: strength } },
    vertexShader: `varying vec3 vN; varying vec3 vV; varying float vY;
      void main(){ vY = uv.y; vec4 mv = modelViewMatrix * vec4(position,1.); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform vec3 uColor; uniform float uK; varying vec3 vN; varying vec3 vV; varying float vY;
      void main(){ float f = pow(abs(dot(normalize(vN), normalize(vV))), 2.2); float along = mix(.35, 1., vY) * smoothstep(0., .08, vY) * smoothstep(0., .1, 1. - vY);
        gl_FragColor = vec4(uColor * uK * f * along, 1.); }`,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.userData.aim = (p, q) => {
    mesh.position.copy(p).add(q).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p.clone().sub(q).normalize());
    mesh.scale.y = p.distanceTo(q) / len;
  };
  mesh.userData.aim(a, b);
  return mesh;
}

// ---- boards, brick, cloth -----------------------------------------------------------------------------------
/** Stage boards running along x. Returns a repeating texture. */
export function boardsTex(seed = 1) {
  const { c, g, tex } = makeCanvas(1024, 1024);
  const n = 16, ph = 1024 / n;
  for (let i = 0; i < n; i++) {
    const v = 38 + rnd(i, seed) * 26;
    g.fillStyle = `rgb(${v + 10},${v + 2},${v - 4})`; g.fillRect(0, i * ph, 1024, ph);
    for (let k = 0; k < 26; k++) {          // grain
      g.fillStyle = `rgba(0,0,0,${0.05 + rnd(i * 31 + k, seed) * 0.1})`;
      g.fillRect(0, i * ph + rnd(i * 17 + k, seed + 1) * ph, 1024, 1 + rnd(k, i) * 2);
    }
    g.fillStyle = "rgba(0,0,0,.75)"; g.fillRect(0, i * ph, 1024, 3);
    const jx = rnd(i, seed + 5) * 1024; g.fillRect(jx, i * ph, 3, ph);                 // butt joint
    g.fillStyle = "rgba(255,235,220,.06)"; g.fillRect(0, i * ph + 3, 1024, 2);
  }
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.needsUpdate = true;
  return tex;
}
/** Bare brick back wall of a stage house. */
export function brickTex(seed = 3) {
  const { g, tex } = makeCanvas(1024, 1024);
  g.fillStyle = "#17110f"; g.fillRect(0, 0, 1024, 1024);
  const bh = 32, bw = 96;
  for (let r = 0; r < 32; r++) for (let k = -1; k < 11; k++) {
    const x = k * bw + (r % 2) * bw / 2, v = 44 + rnd(r * 13 + k, seed) * 30;
    g.fillStyle = `rgb(${v + 14},${v - 2},${v - 8})`; g.fillRect(x + 2, r * bh + 2, bw - 4, bh - 4);
  }
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.needsUpdate = true;
  return tex;
}
export function floorMesh(w, d, mat, rep = [w / 8, d / 8]) {
  const geo = new THREE.PlaneGeometry(w, d); geo.rotateX(-Math.PI / 2);
  // repeat is not applied by a raw shader: bake it into the uvs
  const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * rep[0], uv.getY(i) * rep[1]);
  return new THREE.Mesh(geo, mat);
}
export function wallMesh(w, h, mat, rep = [w / 8, h / 8]) {
  const geo = new THREE.PlaneGeometry(w, h);
  const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * rep[0], uv.getY(i) * rep[1]);
  return new THREE.Mesh(geo, mat);
}

/** Heavy velvet: a hanging cloth w wide, h tall, hung from its top edge at y=0, with `folds` pleats.
 *  uniforms: uT (sway), uGather (1 = spread flat-ish, small = bunched toward uAnchor), uLight, uLit (footlight wash from below). */
export function velvet(w, h, { folds = 14, color = "#3a0c1c", sheen = ROSE, hem = ORANGE, depth = 0.22, seg = 160 } = {}) {
  const geo = new THREE.PlaneGeometry(w, h, seg, 12); geo.translate(0, -h / 2, 0);
  const mat = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: { uT: { value: 0 }, uGather: { value: 1 }, uAnchor: { value: 0 }, uW: { value: w }, uH: { value: h }, uFolds: { value: folds },
      uDepth: { value: depth }, uColor: { value: new THREE.Color(color) }, uSheen: { value: new THREE.Color(sheen) }, uHem: { value: new THREE.Color(hem) },
      uLight: { value: 1 }, uLit: { value: 0.5 }, uSide: { value: 1 }, uMap: { value: null }, uUse: { value: 0 } },
    vertexShader: `uniform float uT, uGather, uAnchor, uW, uH, uFolds, uDepth; varying vec2 vUv; varying float vPh; varying float vBunch;
      void main(){ vUv = uv; vec3 p = position;
        float ph = uv.x * uFolds * 6.2832 + sin(uv.x * 9.0) * 1.3;
        float low = 1. - uv.y;                                   // 0 at the top edge, 1 at the hem
        float sway = sin(uT * .9 + uv.x * 5.) * .06 * low + sin(uT * 1.7 + uv.x * 13.) * .02 * low;
        vBunch = 1. - uGather;
        p.x = uAnchor + (p.x - uAnchor) * uGather + sway;
        p.z += sin(ph + sway * 6.) * uDepth * (0.55 + 0.45 * low) * (1. + vBunch * 1.6);
        vPh = ph + sway * 6.;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }`,
    fragmentShader: `uniform vec3 uColor, uSheen, uHem; uniform float uLight, uLit, uH, uSide; uniform sampler2D uMap; uniform float uUse; varying vec2 vUv; varying float vPh; varying float vBunch;
      void main(){ float s = .5 + .5 * cos(vPh - .9 * uSide);
        float low = 1. - vUv.y;
        vec3 c = uColor * (0.18 + 1.25 * s * s) ;
        c += uSheen * pow(s, 10.) * .22;
        c *= (0.55 + uLit * 1.1 * pow(low, 1.6));                 // warmer toward the footlights
        float hemBand = smoothstep(.2/uH, .12/uH, vUv.y) ;
        c = mix(c, uHem * (.35 + .65 * s), hemBand * .85);
        if (uUse > .5) { vec4 t = texture2D(uMap, vUv); c = mix(c, t.rgb * (.62 + .5 * s), t.a); }
        gl_FragColor = vec4(c * uLight, 1.); }`,
  });
  return new THREE.Mesh(geo, mat);
}

/** Motes drifting in the stage air (moves forever: keeps a held picture alive). box = [w,h,d] centred on `at`. */
export function motes(n, box, at = [0, 0, 0], { color = "#ffd9c0", size = 0.09, opacity = 0.5, fall = 0 } = {}) {
  const pos = new Float32Array(n * 3), sd = new Float32Array(n);
  for (let i = 0; i < n; i++) { pos.set([(rnd(i, 1) - .5) * box[0], (rnd(i, 2) - .5) * box[1], (rnd(i, 3) - .5) * box[2]], i * 3); sd[i] = rnd(i, 4); }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("seed", new THREE.BufferAttribute(sd, 1));
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uT: { value: 0 }, uColor: { value: new THREE.Color(color) }, uSize: { value: size }, uOp: { value: opacity }, uBox: { value: new THREE.Vector3(...box) }, uFall: { value: fall } },
    vertexShader: `attribute float seed; uniform float uT, uSize, uFall; uniform vec3 uBox; varying float vA;
      void main(){ vec3 p = position;
        p.y = mod(p.y + uBox.y * .5 - uT * (uFall + .12 + seed * .25), uBox.y) - uBox.y * .5;
        p.x += sin(uT * (.5 + seed) + seed * 40.) * .35; p.z += cos(uT * (.4 + seed * .7) + seed * 20.) * .3;
        vA = .45 + .55 * sin(uT * (1.5 + seed * 3.) + seed * 60.);
        vec4 mv = modelViewMatrix * vec4(p, 1.); gl_PointSize = uSize * (0.6 + seed) * 1080. / -mv.z; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform vec3 uColor; uniform float uOp; varying float vA;
      void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; gl_FragColor = vec4(uColor * uOp * vA * smoothstep(.5, .1, d), 1.); }`,
  });
  const pts = new THREE.Points(geo, mat); pts.position.set(...at); pts.frustumCulled = false;
  return pts;
}

/** Thin rose (or any colour) linework along a mesh's edges. */
export function edges(geo, color = ROSE, opacity = 0.8) {
  return new THREE.LineSegments(new THREE.EdgesGeometry(geo, 20), new THREE.LineBasicMaterial({ color, transparent: true, opacity }));
}
/** A flat unlit colour. k > 1 pushes it into the bloom. */
export const flat = (color, k = 1, opts = {}) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), ...opts });

/** A plain wooden chair about 1 unit wide and 2.1 tall, built from boxes sharing one material. Feet on y=0. */
export function chair(mat) {
  const g = new THREE.Group(), box = (w, h, d, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); g.add(m); return m; };
  box(1.0, 0.09, 1.0, 0, 1.0, 0);
  for (const [x, z] of [[-.44, .44], [.44, .44]]) box(0.09, 1.0, 0.09, x, 0.5, z);
  for (const [x, z] of [[-.44, -.44], [.44, -.44]]) box(0.09, 2.1, 0.09, x, 1.05, z);
  box(0.9, 0.16, 0.06, 0, 2.0, -.44); box(0.9, 0.12, 0.06, 0, 1.62, -.44);
  box(0.9, 0.05, 0.05, 0, 0.45, .44); box(0.05, 0.05, 0.9, -.44, 0.45, 0); box(0.05, 0.05, 0.9, .44, 0.45, 0);
  return g;
}

/** A soft round glow (additive), radius r. Set .material.uniforms.uK.value to fade it. */
export function glowDisc(r, color = ORANGE, k = 1) {
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uColor: { value: new THREE.Color(color) }, uK: { value: k } },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
    fragmentShader: `uniform vec3 uColor; uniform float uK; varying vec2 vUv;
      void main(){ float d = length(vUv - .5) * 2.; float a = pow(max(0., 1. - d), 2.2); gl_FragColor = vec4(uColor * uK * a, 1.); }` });
  return new THREE.Mesh(new THREE.PlaneGeometry(r * 2, r * 2), mat);
}
/** A text panel: draw(g, w, h) paints a transparent canvas w x h px, shown `width` world units wide. mat: "basic" or a litMat. */
export function panel(w, h, width, draw, mat = null) {
  const cv = makeCanvas(w, h); draw(cv.g, w, h); cv.tex.needsUpdate = true;
  const m = mat || new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false });
  if (m.uniforms) { m.uniforms.uMap.value = cv.tex; m.uniforms.uUse.value = 1; } else m.map = cv.tex;
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, width * h / w), m);
  mesh.userData.cv = cv; mesh.userData.redraw = (fn) => { cv.g.clearRect(0, 0, w, h); fn(cv.g, w, h); cv.tex.needsUpdate = true; };
  return mesh;
}
/** Centre a single line of text at x; returns its width. */
export function centre(g, text, x, y, font, color) { g.font = font; g.fillStyle = color; g.textAlign = "center"; g.fillText(text, x, y); const w = g.measureText(text).width; g.textAlign = "left"; return w; }
