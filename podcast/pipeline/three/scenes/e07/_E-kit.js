// Family E (the crowd) helpers for Ep 7: night backdrop, word spans, glow sprites, projection helpers.
import { THREE, W, H, clamp, makeStage } from "../stage.js";

export const UV = "#a78bfa", OR = "#f7931a", PAPER = "#f5f3ee", INK = "#0f0f0f", MUTED = "#9b978d";
export const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$]+|[^a-z0-9%]+$/g, "");

/** makeStage with this episode's own night backdrop; paint(g) draws extra haze on the 1920x1080 canvas. */
export function night(opts = {}, paint) {
  const st = makeStage(opts);
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d");
  g.fillStyle = "#0b0b0e"; g.fillRect(0, 0, W, H);
  if (paint) paint(g);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  st.scene.background = tex;
  return st;
}

/** Soft radial haze on a 2D canvas. rgb = "r,g,b". */
export function haze(g, x, y, r, rgb, a) {
  const k = g.createRadialGradient(x, y, 0, x, y, r);
  k.addColorStop(0, `rgba(${rgb},${a})`); k.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = k; g.fillRect(0, 0, g.canvas.width, g.canvas.height);
}

/** A soft round sprite texture (white, radial falloff). */
export function glowTex(size = 128, hard = 0.0) {
  const c = document.createElement("canvas"); c.width = c.height = size;
  const g = c.getContext("2d");
  const k = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  k.addColorStop(0, "rgba(255,255,255,1)"); k.addColorStop(Math.max(0.01, hard), "rgba(255,255,255,1)");
  k.addColorStop(0.45 + hard * 0.4, "rgba(255,255,255,0.28)"); k.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = k; g.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(c);
}

/** Canvas texture from a draw function. */
export function canvasTex(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  return tex;
}

/** Fill el with one span per word (class "hot" for hot words); "|" in text forces a line break. */
export function wordSpans(el, text, hot = []) {
  const hs = new Set(hot.map(norm));
  el.innerHTML = text.split(/\s+/).filter(Boolean).map((w) =>
    w === "|" ? "<br>" : `<span class="w${hs.has(norm(w)) ? " hot" : ""}">${w}</span>`).join(" ");
  return [...el.querySelectorAll("span.w")];
}

/** Shrink el's font-size until every child line fits maxW (call after fonts have loaded). */
export function fit(el, maxW, minPx = 40) {
  let px = parseFloat(getComputedStyle(el).fontSize);
  const wide = () => Math.max(el.scrollWidth, ...[...el.children].map((c) => c.scrollWidth || 0));
  while (px > minPx && wide() > maxW) { px -= 2; el.style.fontSize = px + "px"; }
  return px;
}

/** Screen position (px) of a world point. */
const _v = new THREE.Vector3();
export function toScreen(camera, x, y, z) {
  _v.set(x, y, z).project(camera);
  return [(_v.x * 0.5 + 0.5) * W, (-_v.y * 0.5 + 0.5) * H];
}

/** A stuttering switch-on: 0 before t0, flickers for ~0.35 s, then steady 1. */
export function flick(p) {
  if (p <= 0) return 0;
  if (p < 0.05) return 0.9; if (p < 0.11) return 0.1; if (p < 0.16) return 0.8;
  if (p < 0.26) return 0.25; if (p < 0.34) return 1; if (p < 0.38) return 0.55;
  return 1;
}
export { clamp };
