// Ep 7, family B: fog and searchlights. Night sky, drifting fog banks, volumetric beams, glows.
import { THREE, rnd, clamp, W, H } from "../stage.js";

export const UV = new THREE.Color("#a78bfa");
export const dark = (c = "#030305") => new THREE.MeshBasicMaterial({ color: c });

/** Night backdrop: vertical gradient plus soft glows [x, y, r, css colour] in 0..1 screen units. */
export function night(scene, { top = "#05050a", mid = "#0b0a12", low = "#110f18", glows = [] } = {}) {
  const w = 960, h = 540, c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d");
  const lg = g.createLinearGradient(0, 0, 0, h);
  lg.addColorStop(0, top); lg.addColorStop(0.6, mid); lg.addColorStop(1, low);
  g.fillStyle = lg; g.fillRect(0, 0, w, h);
  for (const [x, y, r, col] of glows) {
    const rg = g.createRadialGradient(x * w, y * h, 0, x * w, y * h, r * w);
    rg.addColorStop(0, col); rg.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = rg; g.fillRect(0, 0, w, h);
  }
  const im = g.getImageData(0, 0, w, h), d = im.data;       // dither against banding
  for (let i = 0; i < d.length; i += 4) { const n = (rnd(i, 7) - 0.5) * 3; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
  g.putImageData(im, 0, 0);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  scene.background = tex;
  return tex;
}

/** Soft cloud texture, tileable in x. */
export function cloudTex(seed = 1, { w = 1024, h = 512, n = 80, a = 0.1 } = {}) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d");
  for (let i = 0; i < n; i++) {
    const x = rnd(i, seed) * w, y = h * (0.5 + (rnd(i, seed + 1) - 0.5) * 0.55), r = h * (0.12 + 0.26 * rnd(i, seed + 2));
    const al = a * (0.4 + 0.6 * rnd(i, seed + 3));
    for (const dx of [-w, 0, w]) {
      const rg = g.createRadialGradient(x + dx, y, 0, x + dx, y, r);
      rg.addColorStop(0, `rgba(255,255,255,${al})`); rg.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = rg; g.fillRect(x + dx - r, y - r, 2 * r, 2 * r);
    }
  }
  const tex = new THREE.CanvasTexture(c); tex.wrapS = THREE.RepeatWrapping; tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** A drifting bank of fog: a big plane carrying the cloud texture. */
export function fog(scene, tex, { w = 60, h = 14, x = 0, y = 0, z = 0, color = "#3a3748", opacity = 0.5, rep = 1, speed = 0.01, add = false, rx = 0, off = 0 } = {}) {
  const map = tex.clone(); map.needsUpdate = true; map.repeat.set(rep, 1);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({
    map, color, transparent: true, opacity, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending }));
  m.position.set(x, y, z); m.rotation.x = rx; m.userData = { speed, off };
  scene.add(m);
  return m;
}
export const drift = (list, t) => list.forEach((m) => { m.material.map.offset.x = m.userData.off + t * m.userData.speed; });

/** Volumetric beam: an open cone from the origin along -Y, bright in its core, fading along its length. */
export function beam({ len = 30, r0 = 0.15, r1 = 3, color = "#f5f3ee", k = 1, edge = 1.6, fall = 1.2, seg = 72 } = {}) {
  const geo = new THREE.CylinderGeometry(r0, r1, len, seg, 1, true);
  geo.translate(0, -len / 2, 0);
  const p = geo.attributes.position, al = new Float32Array(p.count);
  for (let i = 0; i < p.count; i++) al[i] = -p.getY(i) / len;
  geo.setAttribute("along", new THREE.BufferAttribute(al, 1));
  const u = { col: { value: new THREE.Color(color) }, k: { value: k }, edge: { value: edge }, fall: { value: fall }, t: { value: 0 }, cut: { value: 1 } };
  const mat = new THREE.ShaderMaterial({
    uniforms: u, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    vertexShader: `attribute float along; varying vec3 vN; varying vec3 vV; varying float vA; varying vec3 vW;
      void main(){ vA = along; vec4 mv = modelViewMatrix * vec4(position,1.); vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz); vW = (modelMatrix * vec4(position,1.)).xyz; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform vec3 col; uniform float k, edge, fall, t, cut; varying vec3 vN; varying vec3 vV; varying float vA; varying vec3 vW;
      void main(){ float n = sin(vW.x*1.3 + t*.7) * sin(vW.y*1.9 - t*.5) * sin(vW.z*1.1 + vW.x*.6 + t*.4);
        float a = pow(abs(dot(normalize(vN), normalize(vV))), edge) * pow(max(1. - vA, 0.), fall) * k * (0.86 + 0.14*n);
        a *= 1. - smoothstep(cut - 0.06, cut, vA);
        gl_FragColor = vec4(col * a, a); }`,
  });
  const m = new THREE.Mesh(geo, mat); m.userData.u = u; m.frustumCulled = false;
  return m;
}
const _down = new THREE.Vector3(0, -1, 0), _d = new THREE.Vector3();
export function aim(m, x, y, z) { m.quaternion.setFromUnitVectors(_down, _d.set(x, y, z).normalize()); }

/** Round glow sprite (additive). */
let _gt;
export function glow(color = "#f5f3ee", size = 2, opacity = 1) {
  if (!_gt) {
    const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d");
    const rg = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    rg.addColorStop(0, "rgba(255,255,255,1)"); rg.addColorStop(0.18, "rgba(255,255,255,.55)"); rg.addColorStop(0.5, "rgba(255,255,255,.12)"); rg.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = rg; g.fillRect(0, 0, 128, 128); _gt = new THREE.CanvasTexture(c); _gt.colorSpace = THREE.SRGBColorSpace;
  }
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: _gt, color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending }));
  s.scale.set(size, size, 1);
  return s;
}
export const glowTex = () => { glow(); return _gt; };

/** Screen px of a world point. */
const _v = new THREE.Vector3();
export function px(camera, x, y, z) {
  _v.set(x, y, z).project(camera);
  return { x: (_v.x * 0.5 + 0.5) * W, y: (-_v.y * 0.5 + 0.5) * H };
}

/** A lamp stuttering on at t0: 0 before, flicker for ~0.4 s, then 1. */
export const flick = (t, t0, s = 1) => { const d = t - t0; if (d < 0) return 0; if (d > 0.42) return 1; return rnd(Math.floor(d * 30), s) > 0.45 ? 1 : 0.12; };

/** Dust motes hanging in the air (drift them by moving the returned Points). */
export function motes(scene, n = 500, box = [24, 12, 10], color = "#8c8799", size = 0.05) {
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) pos.set([(rnd(i, 11) - 0.5) * box[0], (rnd(i, 12) - 0.5) * box[1], (rnd(i, 13) - 0.5) * box[2]], i * 3);
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const p = new THREE.Points(g, new THREE.PointsMaterial({ color, size, transparent: true, opacity: 0.8, depthWrite: false }));
  scene.add(p);
  return p;
}
export const box = (w, h, d, mat) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
export { clamp };
