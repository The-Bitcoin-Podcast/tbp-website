// Ep 7, family D (the tracing lab): shared bits for designer D's scenes only.
import { THREE, C, W, H, clamp, ease, easeOut, easeIn, rnd, makeStage, show, pin, ready } from "../stage.js";
export { THREE, C, W, H, clamp, ease, easeOut, easeIn, rnd, show, pin, ready };

export const UV = new THREE.Color("#a78bfa");
export const lerp = (a, b, p) => a + (b - a) * p;
export const $ = (id) => document.getElementById(id);

/** Stage with the lab's own night backdrop: near-black with soft pools of light. glows: [x, y, radius px, "r,g,b", alpha]. */
export function labStage({ fov = 38, shift = 0, bloom = [0.6, 0.5, 0.35], glows = [[0.2, 1.05, 1000, "167,139,250", 0.13]] } = {}) {
  const st = makeStage({ fov, shift, bloom });
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d");
  g.fillStyle = "#0c0c0e"; g.fillRect(0, 0, W, H);
  for (const [x, y, r, rgb, a] of glows) {
    const gr = g.createRadialGradient(W * x, H * y, 0, W * x, H * y, r);
    gr.addColorStop(0, `rgba(${rgb},${a})`); gr.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
  }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  st.scene.background = tex;
  return st;
}

/** Canvas texture drawn by `draw(ctx, w, h)`. */
export function canvasTex(w, h, draw, srgb = true) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/** Soft round sprite for points. */
export function dotTex() {
  return canvasTex(64, 64, (g) => {
    const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.4, "rgba(255,255,255,.45)"); r.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = r; g.fillRect(0, 0, 64, 64);
  });
}

/** Rim-lit glass: bright at grazing angles, nearly clear face-on. Works for instanced meshes too. */
export function glass(color = UV, { power = 2.2, base = 0.03, gain = 0.9 } = {}) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { col: { value: new THREE.Color(color) }, pw: { value: power }, base: { value: base }, gain: { value: gain } },
    vertexShader: `varying vec3 n; varying vec3 v;
      void main(){
        vec4 p = vec4(position, 1.0); vec3 nn = normal;
        #ifdef USE_INSTANCING
          p = instanceMatrix * p; nn = mat3(instanceMatrix) * nn;
        #endif
        vec4 mv = modelViewMatrix * p; n = normalize(normalMatrix * nn); v = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform vec3 col; uniform float pw, base, gain; varying vec3 n; varying vec3 v;
      void main(){ float f = pow(clamp(1.0 - abs(dot(normalize(n), normalize(v))), 0.0, 1.0), pw); gl_FragColor = vec4(col * (base + gain * f), 1.0); }`,
  });
}

/** Words of `text` as spans (class "w", plus "hot" for the spec's hot words). Returns the spans. */
const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$']+|[^a-z0-9%']+$/g, "");
export function words(el, text, hot = []) {
  const set = new Set(hot.map(norm));
  el.innerHTML = text.split(/\s+/).filter(Boolean)
    .map((w) => `<span class="w${set.has(norm(w)) ? " hot" : ""}">${w}</span>`).join(" ");
  return [...el.children];
}
export const isHot = (w, hot) => new Set(hot.map(norm)).has(norm(w));

/** GLSL value noise (paste into a fragment shader). */
export const NOISE = `
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ return 0.5*vnoise(p) + 0.25*vnoise(p*2.03+7.1) + 0.125*vnoise(p*4.01+3.3) + 0.0625*vnoise(p*8.07); }
`;
export const VUV = `varying vec2 vUv; varying vec3 wp; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position,1.0); wp = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
