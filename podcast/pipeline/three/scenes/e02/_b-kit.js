// Family B (plumbing and water) helpers for Ep 2: copper, glass, liquid lit from inside, overlay text.
import { THREE, W, H, clamp, ease, easeOut, easeIn, rnd, makeStage, pin, ready } from "../stage.js";
export { THREE, W, H, clamp, ease, easeOut, easeIn, rnd, pin, ready };
export const lerp = (a, b, p) => a + (b - a) * p;
export const VOLT = "#6fb7ff", ORANGE = "#f7931a", PAPER = "#f5f3ee";

const style = document.createElement("style");
style.textContent = `
.t { position: absolute; color: #f5f3ee; opacity: 0; white-space: nowrap; text-shadow: 0 2px 22px rgba(0,0,0,.85), 0 0 4px rgba(0,0,0,.6); }
.disp { font-family: TBPTwelve, InterTight, sans-serif; line-height: 1; }
.cut { font-family: TBPTwelveCut, TBPTwelve, InterTight, sans-serif; line-height: 1; }
.sans { font-family: InterTight, sans-serif; font-weight: 700; line-height: 1.12; }
.mono { font: 500 26px/1.3 JetBrainsMono, monospace; letter-spacing: .06em; text-transform: uppercase; }
.hot { color: #f7931a; } .mut { color: #9b978d; } .volt { color: #6fb7ff; }
.t span.c { display: inline-block; white-space: pre; }
`;
document.head.appendChild(style);

/** Stage with the night-café backdrop (cool pool of light low, warm lamp high) and a small studio for copper to reflect. */
export function stageB({ fov = 36, bloom = [0.55, 0.5, 0.5], warm = [0.18, -0.15], cool = [0.6, 1.1], coolA = 0.16, warmA = 0.12 } = {}) {
  const st = makeStage({ fov, shift: 0, bloom });
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d");
  g.fillStyle = "#0b0c0e"; g.fillRect(0, 0, W, H);
  let r = g.createRadialGradient(W * cool[0], H * cool[1], 0, W * cool[0], H * cool[1], 1250);
  r.addColorStop(0, `rgba(111,183,255,${coolA})`); r.addColorStop(1, "rgba(111,183,255,0)");
  g.fillStyle = r; g.fillRect(0, 0, W, H);
  r = g.createRadialGradient(W * warm[0], H * warm[1], 0, W * warm[0], H * warm[1], 1000);
  r.addColorStop(0, `rgba(247,147,26,${warmA})`); r.addColorStop(1, "rgba(247,147,26,0)");
  g.fillStyle = r; g.fillRect(0, 0, W, H);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  st.scene.background = tex;

  const es = new THREE.Scene(); es.background = new THREE.Color("#040506");
  const panel = (col, k, w, h, x, y, z) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); es.add(m);
  };
  panel("#ffb469", 5, 14, 5, 2, 10, 4); panel("#6fb7ff", 3, 4, 12, -11, 1, 3); panel("#fff2dc", 7, 3, 3, 9, 4, 8);
  panel("#ff9a3c", 2, 10, 2, 0, -8, 6); panel("#6fb7ff", 1.5, 8, 3, 6, 2, -10);
  const pm = new THREE.PMREMGenerator(st.renderer);
  st.scene.environment = pm.fromScene(es, 0.03).texture;
  st.scene.add(new THREE.AmbientLight("#8090a0", 0.25));
  const key = new THREE.DirectionalLight("#ffd2a0", 1.6); key.position.set(4, 8, 6); st.scene.add(key);
  return st;
}

export const copper = (o = {}) => new THREE.MeshStandardMaterial({ color: "#c0733a", metalness: 1, roughness: 0.34, envMapIntensity: 1.25, ...o });
export const iron = (o = {}) => new THREE.MeshStandardMaterial({ color: "#2b2a28", metalness: 0.8, roughness: 0.55, ...o });

/** Thin glass: only the rim catches light. */
export function glassMat({ color = "#cfe6ff", base = 0.03, rim = 0.55, pow = 2.4 } = {}) {
  return new THREE.ShaderMaterial({
    uniforms: { uCol: { value: new THREE.Color(color) }, uBase: { value: base }, uRim: { value: rim }, uPow: { value: pow } },
    vertexShader: `varying vec3 vN; varying vec3 vV;
      void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`,
    fragmentShader: `uniform vec3 uCol; uniform float uBase, uRim, uPow; varying vec3 vN; varying vec3 vV;
      void main(){ float f = pow(1.-abs(dot(normalize(vN),normalize(vV))), uPow); gl_FragColor = vec4(uCol*(uBase+f*uRim), 1.); }`,
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
  });
}

const waters = [];
/** Liquid lit from inside. Call tick(t) each frame. `flow` scrolls streaks along object-space y. */
export function waterMat({ color = VOLT, deep = "#0b2a55", gain = 1, alpha = 0.92, freq = 3, flow = 0, add = false, tube = false } = {}) {
  const m = new THREE.ShaderMaterial({
    uniforms: { uT: { value: 0 }, uCol: { value: new THREE.Color(color) }, uDeep: { value: new THREE.Color(deep) },
      uGain: { value: gain }, uAlpha: { value: alpha }, uF: { value: freq }, uFlow: { value: flow }, uTube: { value: tube ? 1 : 0 }, uCut: { value: 2 } },
    vertexShader: `varying vec3 vN; varying vec3 vV; varying vec3 vW; varying vec3 vO; varying vec2 vUv;
      void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz);
        vW = (modelMatrix*vec4(position,1.)).xyz; vO = position; vUv = uv; gl_Position = projectionMatrix*mv; }`,
    fragmentShader: `uniform float uT, uGain, uAlpha, uF, uFlow, uTube, uCut; uniform vec3 uCol, uDeep;
      varying vec3 vN; varying vec3 vV; varying vec3 vW; varying vec3 vO; varying vec2 vUv;
      void main(){
        float n = sin(vW.x*uF+uT*1.1)*sin(vW.y*uF*1.3-uT*1.6) + .6*sin(vW.z*uF*.8+vW.x*2.+uT*.7);
        vec2 q = uTube > .5 ? vec2(vUv.y, 1.-vUv.x) : vUv;
        if (uTube > .5 && vUv.x > uCut) discard;
        float s = uFlow > 0. ? (.5+.5*sin(q.x*40.+sin(q.y*9.+uT*uFlow)*2.))*(.5+.5*sin(q.y*14.+uT*uFlow*2.+q.x*6.)) : 0.;
        float f = pow(1.-abs(dot(normalize(vN),normalize(vV))), 2.);
        vec3 c = mix(uDeep, uCol, clamp(.42+.2*n+.5*s, 0., 1.)) * (.65+.55*(1.-f)) + vec3(.9,.95,1.)*f*.12 + vec3(1.)*s*.18;
        gl_FragColor = vec4(c*uGain, uAlpha);
      }`,
    transparent: true, depthWrite: !add, side: THREE.DoubleSide, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending,
  });
  waters.push(m); return m;
}
export const tick = (t) => { for (const m of waters) m.uniforms.uT.value = t; };

/** Cylinder between two points. */
export function cyl(a, b, r, mat, seg = 28, open = false, r2 = r) {
  const d = new THREE.Vector3().subVectors(b, a), len = d.length();
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r2, r, len, seg, 1, open), mat);
  m.position.copy(a).addScaledVector(d, 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return m;
}
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
/** A flange: fat ring with bolts, axis along +y (rotate the group as needed). */
export function flange(r, mat, w = 0.16, bolts = 8) {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(new THREE.CylinderGeometry(r * 1.22, r * 1.22, w, 36, 1, false), mat));
  for (let i = 0; i < bolts; i++) {
    const a = (i / bolts) * Math.PI * 2;
    const b = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.06, r * 0.06, w * 1.5, 6), mat);
    b.position.set(Math.cos(a) * r * 1.1, 0, Math.sin(a) * r * 1.1); g.add(b);
  }
  return g;
}
/** A handwheel valve, wheel axis along +y. */
export function wheel(r, mat) {
  const g = new THREE.Group();
  const rim = new THREE.Mesh(new THREE.TorusGeometry(r, r * 0.09, 10, 40), mat); rim.rotation.x = Math.PI / 2; g.add(rim);
  for (let i = 0; i < 4; i++) { const s = cyl(V(0, 0, 0), V(Math.cos(i * 1.5708) * r, 0, Math.sin(i * 1.5708) * r), r * 0.06, mat, 8); g.add(s); }
  g.add(new THREE.Mesh(new THREE.SphereGeometry(r * 0.2, 12, 8), mat));
  return g;
}

/** Overlay text element. */
export function el(cls, html = "", css = "") {
  const e = document.createElement("div"); e.className = "t " + cls; e.innerHTML = html; e.style.cssText += css;
  document.body.appendChild(e); return e;
}
/** Shrink font-size until the element is no wider than maxW. */
export function fit(e, maxW) {
  let s = parseFloat(getComputedStyle(e).fontSize);
  for (let i = 0; i < 40 && e.scrollWidth > maxW; i++) { s *= 0.96; e.style.fontSize = s + "px"; }
  return s;
}
/** Split text into per-character spans (hot words orange). Returns the spans. */
export function chars(e, text, hot = []) {
  e.innerHTML = "";
  const out = [];
  for (const w of text.split(" ")) {
    const ws = document.createElement("span"); ws.style.whiteSpace = "nowrap"; ws.style.display = "inline-block";
    if (hot.includes(w)) ws.className = "hot";
    for (const ch of w) { const s = document.createElement("span"); s.className = "c"; s.textContent = ch; ws.appendChild(s); out.push(s); }
    e.appendChild(ws); e.appendChild(document.createTextNode(" "));
  }
  return out;
}
const _v = new THREE.Vector3();
export function proj(camera, p) { _v.copy(p).project(camera); return { x: (_v.x * 0.5 + 0.5) * W, y: (-_v.y * 0.5 + 0.5) * H }; }
export function at(e, x, y, a = 1) { e.style.left = x + "px"; e.style.top = y + "px"; e.style.opacity = a; }
export const fmt = (v, d = 0) => v.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
export const HEAD = `<script type="importmap">{ "imports": { "three": "/podcast/pipeline/three/node_modules/three/build/three.module.js", "three/addons/": "/podcast/pipeline/three/node_modules/three/examples/jsm/" } }<\/script>`;
