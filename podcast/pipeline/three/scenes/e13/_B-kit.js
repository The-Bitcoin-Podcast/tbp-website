// Ep 13, family B "the props table": the table under the lamp, footlight backdrop, floating motes,
// materials, and the paper tags tied to props with string (DOM tags, SVG strings).
import { THREE, clamp, ease, easeOut, easeIn, rnd, makeStage, ready, W, H } from "../stage.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
export { THREE, clamp, ease, easeOut, easeIn, rnd, ready, W, H };

export const ROSE = "#ff7aa8", ORANGE = "#f7931a", PAPER = "#f5f3ee", INK = "#0f0f0f", MUTED = "#9b978d";

const css = `
#strings{position:absolute;inset:0;width:1920px;height:1080px;pointer-events:none}
#strings path{fill:none;stroke:#d6d0c2;stroke-width:2.5;stroke-linecap:round}
.ptag{position:absolute;left:0;top:0;opacity:0;white-space:nowrap;color:#0f0f0f;font-family:TBPTwelve;
  filter:drop-shadow(0 10px 16px rgba(0,0,0,.6))}
.ptag>.in{position:relative;background:#f5f3ee;padding:20px 36px 22px 70px;
  clip-path:polygon(30px 0,100% 0,100% 100%,30px 100%,0 calc(100% - 30px),0 30px)}
.ptag>.in::before{content:"";position:absolute;left:24px;top:50%;width:18px;height:18px;margin-top:-9px;
  border-radius:50%;background:#0f0f0f;box-shadow:0 0 0 4px #cfc9bb}
.ptag.rt>.in{padding:20px 70px 22px 36px;
  clip-path:polygon(0 0,calc(100% - 30px) 0,100% 30px,100% calc(100% - 30px),calc(100% - 30px) 100%,0 100%)}
.ptag.rt>.in::before{left:auto;right:24px}
.ptag.top>.in{padding:58px 32px 24px;text-align:center;
  clip-path:polygon(34px 0,calc(100% - 34px) 0,100% 34px,100% 100%,0 100%,0 34px)}
.ptag.top>.in::before{left:50%;top:22px;margin:0 0 0 -9px}
.pcard{position:absolute;left:0;top:0;opacity:0;background:rgba(21,14,17,.95);border:2px solid #ff7aa8;
  border-radius:6px;color:#f5f3ee;box-shadow:0 14px 30px rgba(0,0,0,.6)}
.mono{font:500 26px JetBrainsMono;letter-spacing:.06em;text-transform:uppercase}
.rose{color:#ff7aa8}.org{color:#f7931a}.mut{color:#9b978d}
`;
const styleEl = document.createElement("style"); styleEl.textContent = css; document.head.appendChild(styleEl);

/** The props table: stage + footlight backdrop + lamp, rose rim light, a dark table top. */
export function table({ fov = 34, bloom = [0.34, 0.5, 0.82], glowX = 0.5, size = [34, 14], zc = 0, top = "#20141a",
  shadows = true, key = [2, 14, 8], env = 0.3 } = {}) {
  const st = makeStage({ fov, shift: 0, bloom });
  const { renderer, scene } = st;
  // backdrop: house curtain in the dark, footlights glowing up from below
  const c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d");
  g.fillStyle = "#0c0a0b"; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 46; i++) {
    const x = rnd(i, 71) * W, w = 30 + rnd(i, 72) * 90;
    const lg = g.createLinearGradient(x, 0, x + w, 0);
    lg.addColorStop(0, "rgba(255,122,168,0)"); lg.addColorStop(0.5, `rgba(255,150,180,${0.018 + 0.03 * rnd(i, 73)})`); lg.addColorStop(1, "rgba(255,122,168,0)");
    g.fillStyle = lg; g.fillRect(x, 0, w, H);
  }
  let r = g.createRadialGradient(W * glowX, H * 1.12, 0, W * glowX, H * 1.12, 1050);
  r.addColorStop(0, "rgba(255,122,168,0.26)"); r.addColorStop(1, "rgba(255,122,168,0)");
  g.fillStyle = r; g.fillRect(0, 0, W, H);
  r = g.createRadialGradient(W * (1 - glowX) * 0.6 + W * 0.2, -H * 0.2, 0, W * 0.5, -H * 0.2, 1000);
  r.addColorStop(0, "rgba(247,147,26,0.09)"); r.addColorStop(1, "rgba(247,147,26,0)");
  g.fillStyle = r; g.fillRect(0, 0, W, H);
  const lg = g.createLinearGradient(0, 0, 0, H * 0.3);
  lg.addColorStop(0, "rgba(0,0,0,.55)"); lg.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = lg; g.fillRect(0, 0, W, H * 0.3);
  const bt = new THREE.CanvasTexture(c); bt.colorSpace = THREE.SRGBColorSpace; scene.background = bt;

  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = env;
  renderer.shadowMap.enabled = shadows; renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  scene.add(new THREE.HemisphereLight("#ffe9d2", "#2a1018", 0.35));
  const lamp = new THREE.SpotLight("#ffe6c8", 2.5, 0, 0.7, 0.75, 0);
  lamp.position.set(...key); lamp.target.position.set(0, 0, zc); lamp.castShadow = shadows;
  lamp.shadow.mapSize.set(2048, 2048); lamp.shadow.bias = -0.0006; lamp.shadow.camera.near = 2; lamp.shadow.camera.far = 60;
  scene.add(lamp, lamp.target);
  const rim = new THREE.DirectionalLight(ROSE, 1.5); rim.position.set(-7, 3.5, -9); scene.add(rim);

  // table top: dark cloth with a faint nap, rose piping on the front edge
  const tc = document.createElement("canvas"); tc.width = tc.height = 512; const tg = tc.getContext("2d");
  tg.fillStyle = top; tg.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 5000; i++) { tg.fillStyle = `rgba(255,${150 + rnd(i, 5) * 80},200,${0.012 + 0.03 * rnd(i, 6)})`; tg.fillRect(rnd(i, 7) * 512, rnd(i, 8) * 512, 1.5, 1.5); }
  const tt = new THREE.CanvasTexture(tc); tt.colorSpace = THREE.SRGBColorSpace; tt.wrapS = tt.wrapT = THREE.RepeatWrapping; tt.repeat.set(size[0] / 5, size[1] / 5);
  const slab = new THREE.Mesh(new THREE.BoxGeometry(size[0], 0.5, size[1]),
    new THREE.MeshStandardMaterial({ map: tt, roughness: 0.95, metalness: 0, envMapIntensity: 0.15 }));
  slab.position.set(0, -0.25, zc); slab.receiveShadow = true; scene.add(slab);
  const pipe = new THREE.Mesh(new THREE.BoxGeometry(size[0], 0.07, 0.07), glow(ROSE, 0.9));
  pipe.position.set(0, -0.03, zc + size[1] / 2 + 0.02); scene.add(pipe);
  const skirt = new THREE.Mesh(new THREE.BoxGeometry(size[0], 8, 0.2), new THREE.MeshStandardMaterial({ color: "#120b0e", roughness: 1 }));
  skirt.position.set(0, -4.3, zc + size[1] / 2 - 0.1); scene.add(skirt);
  return { ...st, lamp, rim, slab };
}

export const steel = (c = "#cfd2d8", rough = 0.2) => new THREE.MeshStandardMaterial({ color: c, metalness: 1, roughness: rough, envMapIntensity: 1.7 });
export const satin = (c = "#161316", rough = 0.42) => new THREE.MeshStandardMaterial({ color: c, metalness: 0.15, roughness: rough, envMapIntensity: 2.2, side: THREE.DoubleSide });
export const silk = (c, k = 0.3) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: k, roughness: 0.55, metalness: 0, side: THREE.DoubleSide });
export function glow(c, k = 1.2) { return new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: k, roughness: 0.4 }); }
export const sh = (m, cast = true, recv = true) => { m.traverse((o) => { if (o.isMesh) { o.castShadow = cast; o.receiveShadow = recv; } }); return m; };

/** Motes of dust in the lamp light, always drifting. Returns update(t). */
export function motes(scene, n = 130, box = [22, 9, 10], centre = [0, 4, 0], color = "#ffd0de") {
  const pos = new Float32Array(n * 3), geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const mc = document.createElement("canvas"); mc.width = mc.height = 32; const mg = mc.getContext("2d");
  const rg = mg.createRadialGradient(16, 16, 0, 16, 16, 16); rg.addColorStop(0, "rgba(255,255,255,1)"); rg.addColorStop(1, "rgba(255,255,255,0)");
  mg.fillStyle = rg; mg.fillRect(0, 0, 32, 32);
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color, size: 0.09, map: new THREE.CanvasTexture(mc), transparent: true, opacity: 0.5, depthWrite: false }));
  pts.frustumCulled = false; scene.add(pts);
  return (t) => {
    for (let i = 0; i < n; i++) {
      const sp = 0.08 + 0.16 * rnd(i, 11);
      let y = (rnd(i, 12) * box[1] + t * sp) % box[1];
      pos[i * 3] = centre[0] + (rnd(i, 13) - 0.5) * box[0] + 0.35 * Math.sin(t * (0.3 + rnd(i, 14)) + i);
      pos[i * 3 + 1] = centre[1] - box[1] / 2 + y;
      pos[i * 3 + 2] = centre[2] + (rnd(i, 15) - 0.5) * box[2] + 0.3 * Math.cos(t * 0.4 + i * 1.7);
    }
    geo.attributes.position.needsUpdate = true;
  };
}

const _v = new THREE.Vector3();
/** Screen position (px) of a world point. */
export function scr(camera, p) { _v.copy(p).project(camera); return [(_v.x * 0.5 + 0.5) * W, (-_v.y * 0.5 + 0.5) * H]; }
export const V = (x, y, z) => new THREE.Vector3(x, y, z);

/** n string paths in an SVG overlay (under the tags). */
export function strings(n) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"); svg.id = "strings";
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  document.body.insertBefore(svg, document.body.children[1] || null);
  return Array.from({ length: n }, () => { const p = document.createElementNS("http://www.w3.org/2000/svg", "path"); svg.appendChild(p); return p; });
}
export function tie(path, x0, y0, x1, y1, sag = 0, a = 1) {
  path.setAttribute("d", `M${x0.toFixed(1)} ${y0.toFixed(1)} Q${((x0 + x1) / 2).toFixed(1)} ${((y0 + y1) / 2 + sag).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`);
  path.style.opacity = a;
}
/** Hang a tag so its punched hole sits at (hx, hy), swung `deg` about the hole. */
export function hang(el, hx, hy, deg = 0, a = 1, extra = "") {
  const w = el.offsetWidth, h = el.offsetHeight;
  const ox = el.classList.contains("top") ? w / 2 : el.classList.contains("rt") ? w - 33 : 33;
  const oy = el.classList.contains("top") ? 31 : h / 2;
  el.style.transformOrigin = `${ox}px ${oy}px`;
  el.style.transform = `translate(${(hx - ox).toFixed(2)}px,${(hy - oy).toFixed(2)}px) rotate(${deg.toFixed(3)}deg) ${extra}`;
  el.style.opacity = a;
}
/** Put any element with its (ox, oy) point (fractions of its box) at screen (x, y). */
export function put(el, x, y, { ox = 0.5, oy = 0.5, deg = 0, s = 1, a = 1, extra = "" } = {}) {
  const w = el.offsetWidth, h = el.offsetHeight;
  el.style.transformOrigin = `${w * ox}px ${h * oy}px`;
  el.style.transform = `translate(${(x - w * ox).toFixed(2)}px,${(y - h * oy).toFixed(2)}px) rotate(${deg.toFixed(3)}deg) scale(${s.toFixed(4)}) ${extra}`;
  el.style.opacity = a;
}
/** Shrink an element's font until it is no wider than maxW. */
export function fit(el, maxW, px) {
  el.style.fontSize = px + "px";
  while (el.offsetWidth > maxW && px > 30) { px -= 2; el.style.fontSize = px + "px"; }
  return px;
}
/** Damped swing (degrees) of something released at time 0. */
export const swing = (k, amp = 14, f = 5, d = 1.3) => (k > 0 ? amp * Math.exp(-d * k) * Math.sin(f * k) : 0);
