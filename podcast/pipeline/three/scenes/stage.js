// Shared stage for three.js b-roll scenes: renderer, the cards' dark backdrop with its warm glow,
// camera, bloom, easing, deterministic randoms and overlay helpers. Scenes are pure functions of t.
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

export { THREE };
export const W = 1920, H = 1080;
export const C = {
  ink: new THREE.Color("#0f0f0f"), paper: new THREE.Color("#f5f3ee"), orange: new THREE.Color("#f7931a"),
  muted: new THREE.Color("#9b978d"), line: new THREE.Color("#2a2a28"), red: new THREE.Color("#ff5a4a"),
};
export const clamp = (x, a = 0, b = 1) => Math.min(Math.max(x, a), b);
export const ease = (p) => { p = clamp(p); return p * p * (3 - 2 * p); };
export const easeOut = (p) => 1 - Math.pow(1 - clamp(p), 3);
export const easeIn = (p) => Math.pow(clamp(p), 2.2);
export const rnd = (i, k = 0) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };

/** Scene parameters from the URL hash (JSON), over the scene's defaults. */
export function params(defaults) {
  const raw = decodeURIComponent(location.hash.slice(1) || "");
  return Object.assign({}, defaults, raw ? JSON.parse(raw) : {});
}

/** Renderer, scene with the cards' backdrop, camera (subject pushed right by `shift` of the width), bloom. */
export function makeStage({ fov = 38, shift = 0.2, bloom = [0.7, 0.45, 0.4] } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.setSize(W, H);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  document.body.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d");
  g.fillStyle = "#0f0f0f"; g.fillRect(0, 0, W, H);
  let r = g.createRadialGradient(W * 0.8, -H * 0.1, 0, W * 0.8, -H * 0.1, 1300);
  r.addColorStop(0, "rgba(247,147,26,0.16)"); r.addColorStop(1, "rgba(247,147,26,0)");
  g.fillStyle = r; g.fillRect(0, 0, W, H);
  r = g.createRadialGradient(0, H * 1.1, 0, 0, H * 1.1, 900);
  r.addColorStop(0, "rgba(247,147,26,0.07)"); r.addColorStop(1, "rgba(247,147,26,0)");
  g.fillStyle = r; g.fillRect(0, 0, W, H);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  scene.background = tex;

  const camera = new THREE.PerspectiveCamera(fov, W / H, 0.1, 400);
  camera.setViewOffset(W, H, -W * shift, 0, W, H);

  const composer = new EffectComposer(renderer);
  composer.setPixelRatio(1); composer.setSize(W, H);
  composer.addPass(new RenderPass(scene, camera));
  const bloomPass = new UnrealBloomPass(new THREE.Vector2(W, H), ...bloom);
  composer.addPass(bloomPass);
  composer.addPass(new OutputPass());
  return { renderer, scene, camera, composer, bloom: bloomPass };
}

/** Faint dust far around the scene. */
export function dust(scene, n = 1600, r0 = 25, r1 = 70) {
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const r = r0 + rnd(i, 1) * (r1 - r0), th = rnd(i, 2) * Math.PI * 2, ph = Math.acos(2 * rnd(i, 3) - 1);
    pos.set([r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph), r * Math.sin(ph) * Math.sin(th)], i * 3);
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: "#6b675f", size: 0.07 }));
  scene.add(pts);
  return pts;
}

/** Fade/slide an overlay element in: a = 0..1. */
export function show(el, a, dy = 24) {
  el.style.opacity = a;
  el.style.transform = `${el.classList.contains("tag") ? "translate(-50%, 0) " : ""}translateY(${(1 - a) * dy}px)`;
}

/** Pin an HTML tag to a 3D point (screen px), offset by (dx, dy). */
const _v = new THREE.Vector3();
export function pin(el, camera, point, dx = 0, dy = 0) {
  _v.copy(point).project(camera);
  el.style.left = `${(_v.x * 0.5 + 0.5) * W + dx}px`;
  el.style.top = `${(-_v.y * 0.5 + 0.5) * H + dy}px`;
}

/** Wait for fonts, draw frame 0 and tell the renderer we're ready. */
export async function ready(renderAt) {
  await document.fonts.load("800 84px InterTight");
  await document.fonts.load("600 32px Inter");
  await document.fonts.load("500 26px JetBrainsMono");
  await document.fonts.load("64px TBPTwelve");
  await document.fonts.load("64px TBPTwelveCut");
  window.renderAt = renderAt;
  renderAt(0);
  window.ready = true;
}
