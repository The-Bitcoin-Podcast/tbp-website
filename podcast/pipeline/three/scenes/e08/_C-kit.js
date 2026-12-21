// Ep 8, family C "the eye in the sky": shared bits for the surveillance / pit-floor scenes.
import { THREE, W, H, rnd, clamp } from "../stage.js";

export const LIME = "#c6f432", ORANGE = "#f7931a", PAPER = "#f5f3ee", INK = "#0f0f0f",
  MUTED = "#9b978d", LINE = "#2a2a28", RED = "#ff5a4a";


export async function fonts() {
  for (const f of ["64px TBPTwelve", "64px TBPTwelveCut", "500 26px JetBrainsMono", "800 64px InterTight",
    "700 64px InterTight", "600 32px Inter"]) await document.fonts.load(f);
}

/** Room backdrop: near-black with soft pools of light. glows: [x(0..1), y(0..1), radius px, "r,g,b", alpha] */
export function backdrop(scene, glows = [[0.5, -0.05, 900, "247,147,26", 0.12]], base = "#0a0b0a") {
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d");
  g.fillStyle = base; g.fillRect(0, 0, W, H);
  for (const [x, y, r, rgb, a] of glows) {
    const gr = g.createRadialGradient(W * x, H * y, 0, W * x, H * y, r);
    gr.addColorStop(0, `rgba(${rgb},${a})`); gr.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
  }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  scene.background = tex;
}

/** Push the picture up so its centre sits in the middle of the caption-safe area. */
export function aim(camera, dy = 170, dx = 0) { camera.setViewOffset(W, H, -dx, dy, W, H); }

export function canvasTex(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d");
  if (draw) draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  t.userData = { c, g };
  return t;
}

/** Card-room felt: almost black, a breath of green, speckled. */
export function feltTex(tint = [13, 21, 16]) {
  const t = canvasTex(512, 512, (g) => {
    g.fillStyle = `rgb(${tint.join(",")})`; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 9000; i++) {
      const v = rnd(i, 7);
      g.fillStyle = v > 0.5 ? `rgba(255,255,255,${0.02 + 0.03 * rnd(i, 8)})` : `rgba(0,0,0,${0.1 + 0.15 * rnd(i, 9)})`;
      g.fillRect(rnd(i, 1) * 512, rnd(i, 2) * 512, 1.5, 1.5);
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

export function feltFloor(scene, y = 0, size = 80, rep = 16, tint) {
  const tex = feltTex(tint); tex.repeat.set(rep, rep);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size),
    new THREE.MeshStandardMaterial({ map: tex, roughness: 1, metalness: 0 }));
  m.rotation.x = -Math.PI / 2; m.position.y = y; scene.add(m);
  return m;
}

/** A soft additive disc of light (lamp pool), lying flat by default. */
export function pool(scene, r = 6, rgb = "247,147,26", a = 0.5) {
  const tex = canvasTex(256, 256, (g) => {
    const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    gr.addColorStop(0, `rgba(${rgb},${a})`); gr.addColorStop(0.55, `rgba(${rgb},${a * 0.35})`); gr.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(r * 2, r * 2),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; scene.add(m);
  return m;
}

export const brass = () => new THREE.MeshStandardMaterial({ color: "#b98432", metalness: 0.55, roughness: 0.38 });
export const dark = (c = "#161615") => new THREE.MeshStandardMaterial({ color: c, metalness: 0.2, roughness: 0.7 });

/** A brass stanchion standing on y=0, top ball at height h. */
export function stanchion(h = 1.05, mat = brass()) {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.23, 0.05, 28), mat); base.position.y = 0.025;
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat);
  dome.scale.y = 0.25; dome.position.y = 0.05;
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, h - 0.1, 14), mat); post.position.y = h / 2;
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.07, 16), mat); collar.position.y = h - 0.09;
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.07, 18, 14), mat); ball.position.y = h;
  g.add(base, dome, post, collar, ball);
  return g;
}

/** Points along a hanging rope from a to b with the given sag. */
export function ropePoints(a, b, sag = 0.25, n = 24) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    const p = new THREE.Vector3().lerpVectors(a, b, u);
    p.y -= sag * 4 * u * (1 - u);
    pts.push(p);
  }
  return pts;
}
export function ropeGeo(pts, r = 0.04, seg = 40) {
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), seg, r, 8, false);
}
export const velvet = () => new THREE.MeshStandardMaterial({ color: "#7a231d", roughness: 0.9, metalness: 0 });

/** A person reduced to a peg: body capsule and head. Stands on y=0. */
export function figure(color = PAPER, h = 0.95) {
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.75, metalness: 0 });
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, h * 0.42, 6, 14), mat); body.position.y = h * 0.21 + 0.16;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.115, 16, 12), mat); head.position.y = h - 0.1;
  g.add(body, head); g.userData.mat = mat;
  return g;
}

/** Dust in the lamp light; returns update(t). */
export function motes(scene, n = 260, box = [10, 5, 6], centre = [0, 0, 0], color = "#8f8a7c", size = 0.035) {
  const pos = new Float32Array(n * 3);
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color, size, transparent: true, opacity: 0.7, depthWrite: false }));
  scene.add(pts);
  return (t) => {
    for (let i = 0; i < n; i++) {
      const x = (rnd(i, 1) - 0.5) * box[0] + 0.35 * Math.sin(t * (0.2 + rnd(i, 4) * 0.3) + i);
      let y = (rnd(i, 2) + t * (0.015 + 0.02 * rnd(i, 5))) % 1; y = (y - 0.5) * box[1];
      const z = (rnd(i, 3) - 0.5) * box[2] + 0.3 * Math.cos(t * (0.15 + rnd(i, 6) * 0.25) + i * 2);
      pos.set([centre[0] + x, centre[1] + y, centre[2] + z], i * 3);
    }
    geo.attributes.position.needsUpdate = true;
  };
}

/** Fit a font size so `text` is no wider than maxW. font(size) returns the css font string. */
export function fit(g, text, maxW, size, font) {
  g.font = font(size);
  const w = g.measureText(text).width;
  if (w > maxW) { size = Math.floor(size * maxW / w); g.font = font(size); }
  return size;
}
export const fmt = (n) => Math.round(n).toLocaleString("en-US");
export { clamp };
