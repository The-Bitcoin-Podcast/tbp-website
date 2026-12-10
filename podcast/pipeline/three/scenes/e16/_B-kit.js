// Ep 16, kit B: lettering and drawing for the saleroom's canvases. Type helpers (lines that fit, sentences
// that arrive a word at a time; measure only after fonts() has resolved), the hung display board, ink stamps, and the show's own stand-ins for the
// goods on sale: an original cat mark, a plain rock, a collage of coloured tiles. No real artwork or logos.
import { K, clamp, ease, easeOut, rnd, mk, lerp } from "./_A-kit.js";

const M = mk(4, 4).getContext("2d");
export function setFont(g, size, fam = "InterTight", weight = 800, ls = 0) { g.font = `${weight} ${size}px ${fam}`; g.letterSpacing = `${ls}px`; }
export function width(s, size, fam = "InterTight", weight = 800, ls = 0) { setFont(M, size, fam, weight, ls); return M.measureText(s).width; }

/** One line of text. o.maxW shrinks it to fit. Returns its drawn width. */
export function txt(g, s, x, y, o = {}) {
  const { size = 40, fam = "InterTight", weight = 700, color = K.paper, align = "left", ls = 0, a = 1, maxW = 0 } = o;
  if (a <= 0.001 || !s) return 0;
  let k = 1; if (maxW) { const w = width(s, size, fam, weight, ls); if (w > maxW) k = maxW / w; }
  g.save(); setFont(g, size * k, fam, weight, ls * k);
  g.globalAlpha *= clamp(a); g.fillStyle = color; g.textAlign = align; g.textBaseline = "alphabetic"; g.fillText(s, x, y);
  const w = g.measureText(s).width; g.restore(); return w;
}
/** The small orange line above everything: mono capitals. */
export const kicker = (g, s, x, y, o = {}) => txt(g, s.toUpperCase(), x, y, { size: 26, fam: "JetBrainsMono", weight: 500, color: K.orange, ls: 1.6, ...o });
/** The grey mono line under things. */
export const note = (g, s, x, y, o = {}) => txt(g, s.toUpperCase(), x, y, { size: 24, fam: "JetBrainsMono", weight: 500, color: K.muted, ls: 1.2, ...o });

const norm = (w) => w.toLowerCase().replace(/^[^a-z0-9$_]+|[^a-z0-9%_]+$/g, "");
/** Break a sentence into lines no wider than maxW. hot words are marked. */
export function lay(text, { size = 72, fam = "InterTight", weight = 800, maxW = 1200, lh = 1.12, hot = [], ls = null } = {}) {
  const sp = ls === null ? (fam === "InterTight" ? -0.015 * size : 0) : ls;
  setFont(M, size, fam, weight, sp);
  const H = new Set(hot.map(norm)), space = M.measureText(" ").width, lines = [{ words: [], w: 0 }];
  let x = 0, n = 0;
  for (const w of text.split(/\s+/).filter(Boolean)) {
    const ww = M.measureText(w).width;
    if (x + ww > maxW && lines[lines.length - 1].words.length) { lines.push({ words: [], w: 0 }); x = 0; }
    const L = lines[lines.length - 1];
    L.words.push({ w, x, hot: H.has(norm(w)), i: n++ }); L.w = x + ww; x += ww + space;
  }
  return { lines, size, fam, weight, ls: sp, lhpx: size * lh, h: size * lh * lines.length, n, w: Math.max(...lines.map((l) => l.w)) };
}
/** The largest setting (from o.size down to min) that keeps the sentence within maxLines. */
export function fitLay(text, o, maxLines = 3, min = 44) {
  let size = o.size || 72;
  for (;;) { const L = lay(text, { ...o, size }); if (L.lines.length <= maxLines || size <= min) return L; size -= 2; }
}
/** Draw a laid-out sentence, top at y. p (0..1) brings the words in one after another. Returns the bottom y. */
export function drawLay(g, L, x, y, { p = 1, color = K.paper, hotColor = K.orange, align = "left", a = 1, rise = 10 } = {}) {
  if (a <= 0.001) return y + L.h;
  g.save(); setFont(g, L.size, L.fam, L.weight, L.ls); g.textBaseline = "alphabetic"; g.textAlign = "left";
  L.lines.forEach((ln, i) => {
    const ox = align === "center" ? -ln.w / 2 : align === "right" ? -ln.w : 0;
    for (const wd of ln.words) {
      const wa = clamp((p * (L.n + 3) - wd.i) / 3);
      if (wa <= 0) continue;
      g.globalAlpha = clamp(a) * wa; g.fillStyle = wd.hot ? hotColor : color;
      g.fillText(wd.w, x + ox + wd.x, y + L.size * 0.82 + i * L.lhpx + rise * (1 - ease(wa)));
    }
  });
  g.restore(); return y + L.h;
}

export function rr(g, x, y, w, h, r = 8) { g.beginPath(); g.roundRect(x, y, w, h, r); }
/** A display board hung from the picture rail on two wires: dark panel, brass edge. */
export function board(g, x, y, w, h, { a = 1, wires = true, fill = K.board } = {}) {
  g.save(); g.globalAlpha *= a;
  if (wires) {
    g.strokeStyle = "rgba(201,163,90,0.5)"; g.lineWidth = 2;
    for (const f of [0.2, 0.8]) { g.beginPath(); g.moveTo(x + w * f, y); g.lineTo(x + w * f, 24); g.stroke(); }
  }
  g.fillStyle = "rgba(0,0,0,0.5)"; g.filter = "blur(14px)"; g.fillRect(x + 8, y + 16, w, h); g.filter = "none";
  g.fillStyle = fill; g.fillRect(x, y, w, h);
  g.strokeStyle = K.brass; g.globalAlpha *= 0.75; g.lineWidth = 3; g.strokeRect(x + 1.5, y + 1.5, w - 3, h - 3);
  g.globalAlpha *= 0.4; g.lineWidth = 1.5; g.strokeRect(x + 12, y + 12, w - 24, h - 24);
  g.restore();
}

/** Draw the first fraction p of a polyline. Returns the pen tip. */
export function ink(g, pts, p, { color = K.paper, width: lw = 4, a = 1, dash = null } = {}) {
  if (p <= 0) return pts[0].slice();
  const sg = []; let L = 0;
  for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); sg.push(l); L += l; }
  let rem = clamp(p) * L, tip = pts[0].slice();
  g.save(); g.globalAlpha *= a; g.strokeStyle = color; g.lineWidth = lw; g.lineCap = "round"; g.lineJoin = "round";
  if (dash) g.setLineDash(dash);
  g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length && rem > 0; i++) {
    const f = Math.min(1, rem / sg[i - 1]);
    tip = [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f];
    g.lineTo(tip[0], tip[1]); rem -= sg[i - 1];
  }
  g.stroke(); g.restore(); return tip;
}
/** A polyline drawn to fraction p with an arrow head at the pen tip. */
export function arrow(g, pts, p, o = {}) {
  if (p <= 0) return;
  const tip = ink(g, pts, p, o), q = ink(g, pts, Math.max(0, p - 0.04), { ...o, a: 0 });
  const an = Math.atan2(tip[1] - q[1], tip[0] - q[0]), s = (o.width || 4) * 3.4;
  g.save(); g.globalAlpha *= o.a === undefined ? 1 : o.a; g.fillStyle = o.color || K.paper; g.translate(tip[0], tip[1]); g.rotate(an);
  g.beginPath(); g.moveTo(s * 0.9, 0); g.lineTo(-s * 0.5, -s * 0.62); g.lineTo(-s * 0.5, s * 0.62); g.fill(); g.restore();
}
/** A point a fraction p along a polyline. */
export function along(pts, p) { return ink({ save() {}, restore() {}, beginPath() {}, moveTo() {}, lineTo() {}, stroke() {}, setLineDash() {} }, pts, Math.max(p, 1e-6)); }

const stamps = new Map();
/** An ink stamp: boxed capitals, a little worn, set at an angle. s scales it about its centre (for the slam). */
export function stampMark(g, text, cx, cy, { size = 150, rot = -0.07, color = K.red, a = 1, s = 1, seed = 1 } = {}) {
  if (a <= 0.001) return;
  const key = `${text}|${size}|${color}|${seed}`;
  if (!stamps.has(key)) {
    const tw = width(text, size, "TBPTwelve", "", size * 0.04), pad = size * 0.3, w = tw + 2 * pad, h = size * 1.34;
    const c = mk(w + 20, h + 20), q = c.getContext("2d"); q.translate(10, 10);
    q.strokeStyle = color; q.lineWidth = size * 0.07; rr(q, q.lineWidth / 2, q.lineWidth / 2, w - q.lineWidth, h - q.lineWidth, size * 0.1); q.stroke();
    q.lineWidth = size * 0.02; rr(q, size * 0.11, size * 0.11, w - size * 0.22, h - size * 0.22, size * 0.05); q.stroke();
    setFont(q, size, "TBPTwelve", "", size * 0.04); q.fillStyle = color; q.textBaseline = "alphabetic"; q.fillText(text, pad, h / 2 + size * 0.36);
    q.globalCompositeOperation = "destination-out";             // worn ink
    const k = size / 150;
    for (let i = 0; i < 380; i++) { q.globalAlpha = 0.25 + 0.6 * rnd(i, seed); q.beginPath(); q.arc(rnd(i, seed + 1) * w, rnd(i, seed + 2) * h, (0.6 + 2.6 * rnd(i, seed + 3)) * k, 0, 7); q.fill(); }
    for (let i = 0; i < 9; i++) { q.globalAlpha = 0.22; q.fillRect(0, rnd(i, seed + 4) * h, w, (1 + 2 * rnd(i, seed + 5)) * k); }
    stamps.set(key, c);
  }
  const c = stamps.get(key);
  g.save(); g.globalAlpha *= clamp(a); g.translate(cx, cy); g.rotate(rot); g.scale(s, s); g.drawImage(c, -c.width / 2, -c.height / 2); g.restore();
}
/** Scale of a stamp or a word that slams in at time T: big, then home in a tenth of a second. */
export const slam = (t, T) => (t < T ? 0 : 1 + 0.5 * Math.pow(1 - clamp((t - T) / 0.13), 2));

// ─── the goods ───────────────────────────────────────────────────────────────

/** The show's cat mark: a square head, two ears, two eyes. variant changes its markings so no two match. */
export function cat(g, cx, cy, s, { color = K.paper, fill = null, variant = 0, a = 1, lw = null, dead = false } = {}) {
  if (a <= 0.001) return;
  const u = s / 2, w = lw || Math.max(1.6, s * 0.07);
  g.save(); g.globalAlpha *= a; g.translate(cx, cy); g.lineJoin = "round"; g.lineCap = "round"; g.lineWidth = w; g.strokeStyle = color;
  g.beginPath();
  g.moveTo(-u * 0.82, -u * 0.25); g.lineTo(-u * 0.82, -u * 0.98); g.lineTo(-u * 0.3, -u * 0.52); g.lineTo(u * 0.3, -u * 0.52);
  g.lineTo(u * 0.82, -u * 0.98); g.lineTo(u * 0.82, -u * 0.25); g.lineTo(u * 0.82, u * 0.45); g.lineTo(u * 0.45, u * 0.85);
  g.lineTo(-u * 0.45, u * 0.85); g.lineTo(-u * 0.82, u * 0.45); g.closePath();
  if (fill) { g.fillStyle = fill; g.fill(); }
  g.stroke();
  if (s >= 22) {
    g.fillStyle = color;
    if (dead) { g.beginPath(); for (const ex of [-u * 0.36, u * 0.36]) { g.moveTo(ex - u * 0.12, -u * 0.14); g.lineTo(ex + u * 0.12, u * 0.1); g.moveTo(ex + u * 0.12, -u * 0.14); g.lineTo(ex - u * 0.12, u * 0.1); } g.stroke(); }
    else { g.beginPath(); g.arc(-u * 0.36, -u * 0.02, u * 0.1, 0, 7); g.arc(u * 0.36, -u * 0.02, u * 0.1, 0, 7); g.fill(); }
    g.beginPath(); g.moveTo(-u * 0.1, u * 0.3); g.lineTo(u * 0.1, u * 0.3); g.lineTo(0, u * 0.44); g.closePath(); g.fill();
    const v = variant % 4;
    g.lineWidth = w * 0.8;
    if (v === 1) { g.beginPath(); g.moveTo(-u * 0.2, -u * 0.5); g.lineTo(-u * 0.2, -u * 0.26); g.moveTo(0, -u * 0.5); g.lineTo(0, -u * 0.2); g.moveTo(u * 0.2, -u * 0.5); g.lineTo(u * 0.2, -u * 0.26); g.stroke(); }
    if (v === 2) { g.beginPath(); g.arc(u * 0.36, -u * 0.02, u * 0.26, 0, 7); g.stroke(); }
    if (v === 3) { g.beginPath(); g.moveTo(-u * 0.8, u * 0.2); g.lineTo(-u * 0.5, u * 0.2); g.moveTo(u * 0.5, u * 0.2); g.lineTo(u * 0.8, u * 0.2); g.stroke(); }
  }
  g.restore();
}
/** A plain rock: a lumpy outline with two facet lines. */
export function rock(g, cx, cy, s, { color = K.muted, fill = "#2b2a27", seed = 1, a = 1, lw = null } = {}) {
  if (a <= 0.001) return;
  const pts = [[-0.9, 0.5], [-0.78, -0.12], [-0.36, -0.62], [0.2, -0.72], [0.74, -0.3], [0.92, 0.5]].map(([x, y], i) =>
    [x * s / 2 + (rnd(i, seed) - 0.5) * s * 0.08, y * s / 2 + (rnd(i, seed + 3) - 0.5) * s * 0.08]);
  g.save(); g.globalAlpha *= a; g.translate(cx, cy); g.lineJoin = "round"; g.lineWidth = lw || Math.max(1.4, s * 0.055);
  g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath();
  g.fillStyle = fill; g.fill(); g.strokeStyle = color; g.stroke();
  if (s >= 34) { g.lineWidth *= 0.6; g.globalAlpha *= 0.7; g.beginPath(); g.moveTo(pts[2][0], pts[2][1]); g.lineTo(-s * 0.08, s * 0.05); g.lineTo(pts[5][0] * 0.6, pts[5][1]); g.moveTo(-s * 0.08, s * 0.05); g.lineTo(pts[0][0] * 0.5, pts[0][1]); g.stroke(); }
  g.restore();
}
const TILES = ["#f7931a", "#c9a35a", "#9b978d", "#f5f3ee", "#3f6a70", "#7a3340", "#2a2a28", "#55524b"];
/** A collage: a framed grid of plain coloured tiles. p fills the tiles in. */
export function collage(g, x, y, w, h, { nx = 8, ny = 6, seed = 1, p = 1, a = 1, frame = true } = {}) {
  if (a <= 0.001) return;
  g.save(); g.globalAlpha *= a;
  if (frame) { g.fillStyle = "#0b0b0a"; g.fillRect(x - 10, y - 10, w + 20, h + 20); g.strokeStyle = K.brass; g.lineWidth = 3; g.strokeRect(x - 10, y - 10, w + 20, h + 20); }
  const tw = w / nx, th = h / ny;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const k = j * nx + i, q = clamp(p * (nx * ny + 8) / 8 - (rnd(k, seed + 9) * nx * ny) / 8);
    if (q <= 0) continue;
    g.globalAlpha = a * q; g.fillStyle = TILES[Math.floor(rnd(k, seed) * TILES.length)];
    g.fillRect(x + i * tw + 0.5, y + j * th + 0.5, tw - 1, th - 1);
  }
  g.restore();
}
/** A wallet: a rounded pocket with a flap line and a clasp. label goes under it. */
export function wallet(g, cx, cy, s, { color = K.paper, a = 1, label = "", fill = "#15181a", hot = false } = {}) {
  if (a <= 0.001) return;
  g.save(); g.globalAlpha *= a; g.lineWidth = Math.max(2, s * 0.035); g.strokeStyle = hot ? K.orange : color; g.fillStyle = fill;
  rr(g, cx - s / 2, cy - s * 0.36, s, s * 0.72, s * 0.09); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(cx - s / 2, cy - s * 0.14); g.lineTo(cx + s / 2, cy - s * 0.14); g.stroke();
  g.beginPath(); g.arc(cx + s * 0.3, cy + s * 0.1, s * 0.055, 0, 7); g.stroke();
  g.restore();
  if (label) note(g, label, cx, cy + s * 0.36 + 34, { align: "center", a, color: hot ? K.orange : K.muted });
}
/** A coin: two rings. Every one is the same as the next. */
export function coin(g, cx, cy, r, { color = K.muted, a = 1, fill = "#1b1b19" } = {}) {
  if (a <= 0.001) return;
  g.save(); g.globalAlpha *= a; g.fillStyle = fill; g.strokeStyle = color; g.lineWidth = Math.max(1.5, r * 0.12);
  g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill(); g.stroke();
  g.lineWidth *= 0.5; g.beginPath(); g.arc(cx, cy, r * 0.62, 0, 7); g.stroke(); g.restore();
}
/** A sentence set as the grey mono note, wrapped to maxW. */
export const mono = (text, maxW, size = 24) => lay(text.toUpperCase(), { fam: "JetBrainsMono", weight: 500, size, ls: 1.2, lh: 1.5, maxW });
/**
 * The text column of a number scene: kicker, the number in the show's display face, label, note.
 * num is the string to show now (the scene counts it up). Returns the y under the note.
 */
export function statText(g, t, { kicker: k, num, unit = "", label, note: nt, x = 172, y = 176, size = 230, color = K.orange, maxW = 700, t0 = 0.15 }) {
  kicker(g, k, x, y, { a: clamp((t - 0.05) / 0.35), maxW: 1576 });
  const base = y + 56 + size * 0.72, a = clamp((t - t0) / 0.3);
  const w = txt(g, num, x - size * 0.04, base, { size, fam: "TBPTwelve", weight: "", color, a });
  if (unit) txt(g, unit, x + w + size * 0.08, base, { size: size * 0.36, weight: 800, color: K.paper, a });
  const L = lay(label, { size: 44, weight: 600, maxW, lh: 1.18 });
  let b = drawLay(g, L, x, base + 30, { p: clamp((t - t0 - 0.3) / 0.9) });
  if (nt) b = drawLay(g, mono(nt, maxW), x, b + 22, { color: K.muted, p: clamp((t - t0 - 1.0) / 1.0), rise: 0 });
  return b;
}
/** A number with thousands separators. */
export const fmt = (v, d = 0) => v.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
export { K, lerp, clamp, ease, easeOut, rnd };
