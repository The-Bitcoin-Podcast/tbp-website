// Ep 16, kit A: the saleroom. A dark panelled auction room seen square-on, with a picture rail, a boarded
// floor and dust in the lamp light, or (mode "desk") the cashier's baize desk seen from above. Everything is
// laid out in the frame's own pixels: P(x, y, z) puts a point where design pixel (x, y) of the 1920x1080 frame
// sits at depth z, so the lettering painted on the wall and the props standing in front of it line up.
// Text stays above y = 750 (captions are burned in below); the floor, the crowd and the rostrum live there.
import { THREE, makeStage, clamp, ease, easeOut, easeIn, rnd } from "../stage.js";

export { THREE, clamp, ease, easeOut, easeIn, rnd };
export const K = { ink: "#0f0f0f", paper: "#f5f3ee", orange: "#f7931a", muted: "#9b978d", line: "#2a2a28", red: "#ff5a4a",
  card: "#ddd5c4", cardInk: "#16130f", brass: "#c9a35a", wall: "#121b1e", board: "#0a0d0f" };
export const U = 0.01, FOV = 30, D0 = 5.4 / Math.tan((FOV / 2) * Math.PI / 180), CY = 3.2, FLOOR = 860;
export const lerp = (a, b, p) => a + (b - a) * p;
/** 0..1 as t crosses [a, b]. */
export const seg = (t, a, b) => clamp((t - a) / (b - a));

export async function fonts() {
  for (const f of ["64px TBPTwelve", "64px TBPTwelveCut", "800 64px InterTight", "700 64px InterTight", "600 64px InterTight",
    "500 26px JetBrainsMono", "700 26px JetBrainsMono", "600 32px Inter"]) await document.fonts.load(f);
}

export const mk = (w, h) => { const c = document.createElement("canvas"); c.width = Math.round(w); c.height = Math.round(h); return c; };
/** World point that sits at design pixel (x, y) when seen from the reference camera, at depth z. */
export function P(x, y, z = 0) { const s = (D0 - z) / D0; return new THREE.Vector3((x - 960) * U * s, CY + (540 - y) * U * s, z); }
/** How much to shrink a thing at depth z so it keeps its design size. */
export const sc = (z) => (D0 - z) / D0;

/** A plane with a canvas on it, drawn in design pixels. begin() hands back the 2D context, end() uploads it. */
export class Panel {
  constructor(w, h, { res = 1.25, ox = 0, oy = 0, opaque = true, base = null } = {}) {
    Object.assign(this, { w, h, res, ox, oy, opaque, base });
    this.c = mk(w * res, h * res); this.g = this.c.getContext("2d");
    this.tex = new THREE.CanvasTexture(this.c); this.tex.colorSpace = THREE.SRGBColorSpace;
    this.tex.generateMipmaps = false; this.tex.minFilter = THREE.LinearFilter;   // re-uploaded every frame: no mip chain
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(w * U, h * U),
      new THREE.MeshBasicMaterial({ map: this.tex, transparent: !opaque, depthWrite: opaque }));
  }
  begin() {
    const g = this.g, r = this.res;
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = "source-over"; g.filter = "none";
    g.setLineDash([]); g.textAlign = "left"; g.textBaseline = "alphabetic"; g.letterSpacing = "0px"; g.shadowColor = "transparent";
    if (this.base) g.drawImage(this.base, 0, 0, this.c.width, this.c.height); else g.clearRect(0, 0, this.c.width, this.c.height);
    g.setTransform(r, 0, 0, r, this.ox * r, this.oy * r);
    return g;
  }
  end() { this.tex.needsUpdate = true; }
  /** Centre the panel on design pixel (x, y) at depth z, keeping its design size. */
  place(x, y, z = 0) { this.mesh.position.copy(P(x, y, z)); this.mesh.scale.setScalar(sc(z)); return this; }
}

function grain(g, x0, y0, w, h, n, seed) {
  for (let i = 0; i < n; i++) {
    g.fillStyle = `rgba(${rnd(i, seed) < 0.5 ? "255,255,255" : "0,0,0"},${0.008 + 0.014 * rnd(i, seed + 1)})`;
    g.fillRect(x0 + rnd(i, seed + 2) * w, y0, 1 + 3 * rnd(i, seed + 3), h);
  }
}
function pool(g, x0, y0, w, h, lx, ly, lr, dark = "#4f4c48") {
  g.globalCompositeOperation = "multiply";
  let r = g.createRadialGradient(lx, ly, lr * 0.1, lx, ly, lr);
  r.addColorStop(0, "#ffffff"); r.addColorStop(1, dark);
  g.fillStyle = r; g.fillRect(x0, y0, w, h);
  g.globalCompositeOperation = "lighter";
  r = g.createRadialGradient(lx, ly, 0, lx, ly, lr * 0.75);
  r.addColorStop(0, "rgba(46,36,22,0.5)"); r.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = r; g.fillRect(x0, y0, w, h);
  g.globalCompositeOperation = "source-over";
}

/** The saleroom wall: painted panels, a brass picture rail at y = 22, a dado at y = 772, skirting down to the floor. */
function wallBase(res, lamp) {
  const X0 = -160, Y0 = -90, Wd = 2240, Hd = 950, c = mk(Wd * res, Hd * res), g = c.getContext("2d");
  g.setTransform(res, 0, 0, res, -X0 * res, -Y0 * res);
  g.fillStyle = K.wall; g.fillRect(X0, Y0, Wd, Hd);
  grain(g, X0, Y0, Wd, Hd, 900, 3);
  for (let x = X0 + 20; x < X0 + Wd; x += 440) {            // tall panel mouldings
    g.lineWidth = 2; g.strokeStyle = "rgba(255,255,255,0.045)"; g.strokeRect(x, 66, 400, 680);
    g.strokeStyle = "rgba(0,0,0,0.3)"; g.strokeRect(x + 3, 69, 400, 680);
  }
  g.fillStyle = "#090d0f"; g.fillRect(X0, 12, Wd, 24);        // picture rail
  g.fillStyle = "rgba(201,163,90,0.6)"; g.fillRect(X0, 21, Wd, 3);
  g.fillStyle = "rgba(0,0,0,0.35)"; g.fillRect(X0, 36, Wd, 7);
  g.fillStyle = "#0c1215"; g.fillRect(X0, 772, Wd, 88);        // wainscot
  for (let x = X0 + 20; x < X0 + Wd; x += 220) { g.lineWidth = 2; g.strokeStyle = "rgba(255,255,255,0.035)"; g.strokeRect(x, 790, 190, 36); }
  g.fillStyle = "rgba(201,163,90,0.4)"; g.fillRect(X0, 771, Wd, 2);
  g.fillStyle = "#07090a"; g.fillRect(X0, 838, Wd, 22);        // skirting
  pool(g, X0, Y0, Wd, Hd, lamp[0], lamp[1], 1250);
  return c;
}
/** The cashier's desk from above: dark green baize inside a tooled brass line. */
function deskBase(res, lamp) {
  const X0 = -160, Y0 = -90, Wd = 2240, Hd = 1260, c = mk(Wd * res, Hd * res), g = c.getContext("2d");
  g.setTransform(res, 0, 0, res, -X0 * res, -Y0 * res);
  g.fillStyle = "#0f1d18"; g.fillRect(X0, Y0, Wd, Hd);
  for (let i = 0; i < 5200; i++) {
    g.fillStyle = `rgba(${rnd(i, 1) < 0.5 ? "190,230,205" : "0,0,0"},${0.02 + 0.035 * rnd(i, 2)})`;
    g.fillRect(X0 + rnd(i, 3) * Wd, Y0 + rnd(i, 4) * Hd, 2 + 3 * rnd(i, 5), 2 + 3 * rnd(i, 6));
  }
  g.lineWidth = 3; g.strokeStyle = "rgba(201,163,90,0.4)"; g.strokeRect(-70, -34, 2060, 1148);
  g.lineWidth = 1.5; g.strokeStyle = "rgba(201,163,90,0.25)"; g.strokeRect(-56, -20, 2032, 1120);
  pool(g, X0, Y0, Wd, Hd, lamp[0], lamp[1], 1450, "#45423e");
  return c;
}
function planksTex() {
  const c = mk(1024, 1024), g = c.getContext("2d");
  g.fillStyle = "#120d0a"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 8; i++) {
    const v = 26 + rnd(i, 5) * 16;
    g.fillStyle = `rgb(${v + 16},${v + 3},${v - 6})`; g.fillRect(i * 128 + 2, 0, 124, 1024);
    for (let k = 0; k < 22; k++) {
      g.strokeStyle = `rgba(${rnd(i * 31 + k, 6) > 0.5 ? "255,215,180" : "0,0,0"},${0.04 + rnd(i * 31 + k, 7) * 0.07})`;
      g.lineWidth = 1 + rnd(k, i) * 2;
      const x = i * 128 + 6 + rnd(i * 31 + k, 8) * 116;
      g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + 8, 340, x - 8, 680, x, 1024); g.stroke();
    }
    g.fillStyle = "rgba(0,0,0,0.6)"; g.fillRect(i * 128 + 2, rnd(i, 9) * 1024, 124, 3);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(9, 5); return t;
}

export const wood = (color = "#3b2416", o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.5, metalness: 0.05, ...o });
export const brass = () => new THREE.MeshStandardMaterial({ color: K.brass, roughness: 0.35, metalness: 0.35, emissive: "#3a2a10" });
export function box(w, h, d, mat, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; return m;
}
/** A square bar from point a to point b. */
export function beam(a, b, th, mat, depth = th) {
  const d = new THREE.Vector3().subVectors(b, a), L = d.length();
  const m = new THREE.Mesh(new THREE.BoxGeometry(th, L, depth), mat);
  m.position.copy(a).addScaledVector(d, 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  m.castShadow = true; return m;
}

/**
 * The room. mode "room": wall, floor, lamp. mode "desk": the baize from above.
 * Returns the stage plus wall (the Panel every scene paints on) and frame(t, o), which moves the camera
 * (a slow push in with a little sway, o.shake adds a knock) and stirs the dust.
 */
export function saleroom({ mode = "room", bloom = [0.2, 0.5, 0.9], lamp = [960, 330], res = 1.25, motes = 170 } = {}) {
  const st = makeStage({ fov: FOV, shift: 0, bloom });
  const { scene, renderer, camera } = st;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  scene.background = new THREE.Color("#060708");
  const desk = mode === "desk";
  const wall = new Panel(2240, desk ? 1260 : 950, { res, ox: 160, oy: 90, base: desk ? deskBase(res, lamp) : wallBase(res, lamp) });
  wall.mesh.position.set(0, CY + (540 - (desk ? 540 : 385)) * U, 0);
  scene.add(wall.mesh);
  scene.add(new THREE.HemisphereLight("#a9adb3", "#1c140e", desk ? 1.5 : 1.15));
  const key = new THREE.SpotLight("#ffe7c9", 2.4, 0, 0.75, 0.8, 0);
  key.position.set(-7, 15, 17); key.target.position.set(1, 0.5, 4);
  key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -0.0006; key.shadow.radius = 6;
  key.shadow.camera.near = 2; key.shadow.camera.far = 60;
  if (desk) { key.position.set(-5, CY + 7, 16); key.target.position.set(0, CY, 0); key.castShadow = false; }
  scene.add(key, key.target);
  if (!desk) {
    const f = new THREE.Mesh(new THREE.PlaneGeometry(70, 30), new THREE.MeshStandardMaterial({ map: planksTex(), roughness: 0.5, metalness: 0.05 }));
    f.rotation.x = -Math.PI / 2; f.position.set(0, 0, 15); f.receiveShadow = true; scene.add(f);
  }
  const N = motes, mp = new Float32Array(N * 3), mg = new THREE.BufferGeometry();
  mg.setAttribute("position", new THREE.BufferAttribute(mp, 3));
  scene.add(new THREE.Points(mg, new THREE.PointsMaterial({ color: "#ffcf9a", size: 0.045, transparent: true, opacity: 0.5,
    blending: THREE.AdditiveBlending, depthWrite: false })));

  function frame(t, { push = 0.9, sway = 0.35, shake = 0 } = {}) {
    for (let i = 0; i < N; i++) {
      const sp = 0.1 + rnd(i, 3) * 0.22;
      mp[i * 3] = (rnd(i, 1) - 0.5) * 24 + 0.5 * Math.sin(t * 0.4 + i);
      mp[i * 3 + 1] = (rnd(i, 2) * 11 + t * sp) % 11 - 1;
      mp[i * 3 + 2] = 1 + rnd(i, 4) * 12;
    }
    mg.attributes.position.needsUpdate = true;
    const e = easeOut(t / 2.6), sg = sway < 0 ? -1 : 1;
    const x = sway * (1 - e) + 0.016 * t * sg;
    camera.position.set(x + shake * Math.sin(t * 97), CY + 0.05 * (1 - e) + shake * Math.cos(t * 83), D0 - 0.18 + push * (1 - e) - 0.012 * t);
    camera.lookAt(x * 0.6, CY, 0);
  }
  return { ...st, wall, key, frame, mode };
}

/** A wooden easel standing in front of the wall, its ledge at design y = `ledge`. Returns the group. */
export function easel(scene, { cx = 960, top = 52, ledge = 706, z = 2.2, spread = 3.5 } = {}) {
  const g = new THREE.Group(), m = wood("#4a2e1b"), A = P(cx, top, z);
  g.add(beam(A, new THREE.Vector3(A.x - spread, 0, z + 0.7), 0.2, m), beam(A, new THREE.Vector3(A.x + spread, 0, z + 0.7), 0.2, m),
    beam(A, new THREE.Vector3(A.x, 0, z - 1.5), 0.18, m));
  const L = P(cx, ledge + 14, z + 0.72);
  g.add(box(9.6 * sc(z), 0.22, 0.6, wood("#553520"), L.x, L.y, L.z));
  const cl = P(cx, top + 34, z + 0.72); g.add(box(0.5, 0.36, 0.5, wood("#553520"), cl.x, cl.y, cl.z));
  scene.add(g); return g;
}

/**
 * The auctioneer's hammer on its block, on the rostrum at the lower right. One motif for every lot:
 * it lifts, comes down at T, bounces once and lies still. update(t) returns the knock (1 at the blow, dying away).
 */
export const HIT = 0.85;
export function hammerRig(scene, { x = 1585, y = 912, z = 7, T = HIT } = {}) {
  const B = P(x, y, z), dark = wood("#2a180f"), g = new THREE.Group(); scene.add(g);
  g.add(box(8.4, 0.26, 3.6, wood("#3a2315"), B.x + 1.4, B.y - 0.33, z), box(8.0, 5, 0.3, dark, B.x + 1.4, B.y - 2.96, z + 1.5),
    box(0.3, 5, 3.2, dark, B.x - 2.5, B.y - 2.96, z));
  const block = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.72, 0.2, 48), wood("#5a3a22")); block.position.set(B.x, B.y - 0.1, z);
  block.castShadow = true; block.receiveShadow = true; g.add(block);
  const piv = new THREE.Group(); piv.position.set(B.x + 3.5, B.y + 0.5, z); g.add(piv);
  const hw = wood("#6b4426", { roughness: 0.35 });
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.085, 3.9, 20), hw); handle.rotation.z = Math.PI / 2; handle.position.x = -1.75;
  const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.1, 0.9, 20), wood("#3a2315")); grip.rotation.z = Math.PI / 2; grip.position.x = -0.1;
  const head = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 1.0, 36), hw); head.position.x = -3.5;
  piv.add(handle, grip, head);
  for (const dy of [-0.34, 0.34]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.315, 0.315, 0.08, 36), brass()); b.position.set(-3.5, dy, 0); piv.add(b); }
  piv.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.7, 0.76, 64), new THREE.MeshBasicMaterial({ color: K.orange, transparent: true, opacity: 0,
    depthWrite: false, side: THREE.DoubleSide }));
  ring.rotation.x = -Math.PI / 2; ring.position.set(B.x, B.y + 0.02, z); g.add(ring);
  const flash = new THREE.PointLight(K.orange, 0, 9, 1); flash.position.set(B.x, B.y + 0.7, z + 0.8); g.add(flash);
  function update(t) {
    let a;
    if (t < T) { const u = t / T; a = u < 0.45 ? lerp(0.5, 1, easeOut(u / 0.45)) : 1 - easeIn((u - 0.45) / 0.55); }
    else { const d = t - T; a = 0.11 * Math.exp(-d * 8) * Math.abs(Math.sin(d * 15)); }
    piv.rotation.z = -0.8 * a;
    const k = t < T ? 0 : Math.exp(-(t - T) * 6), q = seg(t, T, T + 0.7);
    ring.scale.setScalar(1 + 3.2 * easeOut(q)); ring.material.opacity = t < T ? 0 : 0.9 * (1 - q);
    flash.intensity = 7 * k;
    return k;
  }
  return { update, T, group: g };
}

/** A bidder's paddle, raised from below the frame. label is painted on its face. up(p) raises it (0..1). */
export function paddle(scene, { x = 1640, y = 520, z = 6, label = "", r = 1.0, lean = -0.07 } = {}) {
  const C0 = P(x, y, z), piv = new THREE.Group(); piv.position.set(C0.x, C0.y - r - 2.6, z); scene.add(piv);
  const h = box(0.24, 6, 0.1, wood("#6b4426"), 0, -0.2, 0);
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.09, 64), wood("#4a2e1b")); disc.rotation.x = Math.PI / 2; disc.position.set(0, r + 2.6, 0);
  disc.castShadow = true;
  const c = mk(512, 512), g = c.getContext("2d");
  g.fillStyle = K.card; g.beginPath(); g.arc(256, 256, 250, 0, 7); g.fill();
  g.strokeStyle = K.cardInk; g.lineWidth = 6; g.beginPath(); g.arc(256, 256, 226, 0, 7); g.stroke();
  g.fillStyle = K.cardInk; g.textAlign = "center"; g.textBaseline = "middle";
  let px = 230; g.font = `${px}px TBPTwelve`; const w = g.measureText(label).width; if (w > 380) px *= 380 / w;
  g.font = `${px}px TBPTwelve`; g.fillText(label, 256, 256 + px * 0.04);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const face = new THREE.Mesh(new THREE.CircleGeometry(r * 0.94, 64), new THREE.MeshBasicMaterial({ map: t, color: "#e8e8e8" })); face.position.set(0, r + 2.6, 0.05);
  piv.add(h, disc, face);
  const up = (p, t2 = 0) => {
    const e = easeOut(p), o = Math.sin(clamp(p) * Math.PI) * 0.12;
    piv.position.y = C0.y - r - 2.6 - 5.5 * (1 - e);
    piv.rotation.z = lean + 0.9 * (1 - e) - o + 0.012 * Math.sin(t2 * 1.4);
  };
  up(0);
  return { up, group: piv };
}

/** The room, seen from the back row: dark heads along the bottom of the frame, under the captions. */
export function crowd(scene, { rows = [[10.2, 1010, 8, 11], [7.2, 950, 10, 21]], skip = [] } = {}) {
  const m = new THREE.MeshStandardMaterial({ color: "#0a0a0b", roughness: 1 }), g = new THREE.Group();
  rows.forEach(([z, y, n, seed], r) => {
    for (let i = 0; i < n; i++) {
      const x = 80 + (1760 * (i + 0.5 * (r % 2))) / n + (rnd(i, seed) - 0.5) * 40;
      if (skip.some(([a, b]) => x > a && x < b)) continue;
      const p = P(x, y + (rnd(i, seed + 1) - 0.5) * 36, z);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.3, 24, 18), m); head.scale.set(0.92, 1.1, 0.95); head.position.copy(p);
      const sh = new THREE.Mesh(new THREE.SphereGeometry(0.56, 24, 18), m); sh.scale.set(1.9, 0.72, 0.8); sh.position.set(p.x, p.y - 0.6, p.z);
      g.add(head, sh);
    }
  });
  const rim = new THREE.PointLight("#ffd9a8", 3, 16, 1.2); rim.position.set(0, 3.4, 3.2); scene.add(rim);
  scene.add(g); return g;
}

/** The cashier's rubber stamp, seen from above. at(t) brings it down on design (x, y) at T and takes it away. */
export function stampTool(scene, { x = 1470, y = 330, w = 5.2, h = 1.9, T = 0.9 } = {}) {
  const g = new THREE.Group(), C0 = P(x, y, 0); scene.add(g);
  g.add(box(w, h, 0.5, wood("#241510"), 0, 0, 0.25), box(w * 0.86, h * 0.7, 0.4, wood("#3a2315"), 0, 0, 0.7));
  const st = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 1.7, 28), wood("#6b4426", { roughness: 0.35 })); st.rotation.x = Math.PI / 2; st.position.z = 1.7;
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.72, 28, 20), wood("#7a4f2c", { roughness: 0.3 })); knob.position.z = 2.9;
  g.add(st, knob);
  const c = mk(256, 256), cg = c.getContext("2d"); cg.filter = "blur(22px)"; cg.fillStyle = "rgba(0,0,0,0.9)"; cg.fillRect(50, 60, 156, 136);
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(w * 1.5, h * 2.4), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }));
  scene.add(sh);
  function at(t) {
    const down = easeIn(seg(t, T - 0.5, T)), away = ease(seg(t, T + 0.14, T + 0.95));
    const zz = lerp(6.5, 0, down) + 8 * away;
    const dx = lerp(3.2, 0, ease(seg(t, T - 0.6, T - 0.05))) + 12 * away, dy = lerp(-2.4, 0, ease(seg(t, T - 0.6, T - 0.05))) - 7.5 * away;
    g.position.set(C0.x + dx, C0.y + dy, zz); g.rotation.z = -0.06 + 0.12 * away;
    sh.position.set(C0.x + dx + 0.12 * zz, C0.y + dy - 0.1 * zz, 0.03); sh.scale.setScalar(1 + zz * 0.06); sh.material.opacity = 0.75 / (1 + zz * 0.35);
    g.visible = sh.visible = away < 1;
    return t < T ? 0 : Math.exp(-(t - T) * 7);
  }
  return { at, T };
}
