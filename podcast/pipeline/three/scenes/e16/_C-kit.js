// Ep 16, kit C: the sale's recurring set pieces. Each takes the cue's copy (spec) and returns renderAt(t).
//   lotCard      the lot card dropped onto the easel, with a plate showing the goods
//   hammerScene  the hammer comes down on the block and the result lands on the board (one motif, six lots)
//   quoteScene   the catalogue entry read out to the room, a paddle going up for a host's call
//   settleScene  the cashier's ledger from above, the verdict stamped on the call
import { THREE, K, P, Panel, saleroom, easel, hammerRig, paddle, crowd, stampTool, fonts, mk, seg, clamp, ease, easeOut, rnd, lerp } from "./_A-kit.js";
import { txt, kicker, note, lay, fitLay, drawLay, board, rr, stampMark, slam, width, ink } from "./_B-kit.js";

function paperBase(w, h, res, tone = K.card, seed = 4) {
  const c = mk(w * res, h * res), g = c.getContext("2d"); g.scale(res, res);
  g.fillStyle = tone; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 1600; i++) {
    g.fillStyle = `rgba(${rnd(i, seed) < 0.5 ? "255,255,255" : "70,50,20"},${0.02 + 0.03 * rnd(i, seed + 1)})`;
    g.fillRect(rnd(i, seed + 2) * w, rnd(i, seed + 3) * h, 1 + 5 * rnd(i, seed + 4), 1 + 2 * rnd(i, seed + 5));
  }
  const r = g.createRadialGradient(w * 0.45, h * 0.4, h * 0.2, w * 0.5, h * 0.5, w * 0.75);
  r.addColorStop(0, "rgba(0,0,0,0)"); r.addColorStop(1, "rgba(40,28,10,0.2)"); g.fillStyle = r; g.fillRect(0, 0, w, h);
  return c;
}
export { paperBase };

/**
 * A lot card on the easel. spec: kicker ("Lot 1"), date, headline, sub. num is the sticker's number.
 * plate(g, x, y, s, p, t) draws the goods on the card's dark plate (a square of side s), p = 0..1 as it is drawn in.
 */
export async function lotCard(spec, plate, { num = "", sticker = "LOT" } = {}) {
  await fonts();
  const st = saleroom({ lamp: [960, 380], bloom: [0.16, 0.5, 0.93] });
  easel(st.scene, {});
  const CW = 1200, CH = 600, card = new Panel(CW, CH, { res: 1.5, base: paperBase(CW, CH, 1.5) });
  st.scene.add(card.mesh);
  const sub = fitLay(spec.sub, { size: 36, weight: 600, maxW: 610, lh: 1.2 }, 2, 28);
  let head, hs = 122;      // the largest headline that leaves room for the line under it
  do { head = fitLay(spec.headline, { size: hs, fam: "TBPTwelve", weight: "", maxW: 620, lh: 1.04, ls: 1 }, 3, 56); hs = head.size - 4; }
  while (head.h + sub.h + 22 > 352 && hs > 56);
  const PX = 726, PY = 92, PS = 416;
  return (t) => {
    st.frame(t, { push: 1.0, sway: 0.3 });
    const d = easeOut(seg(t, 0, 0.55)), settle = 0.012 * Math.exp(-Math.max(0, t - 0.55) * 7) * Math.sin((t - 0.55) * 22);
    card.place(960, 400 - 620 * (1 - d), 3.06); card.mesh.rotation.z = 0.03 * (1 - d) + (t > 0.55 ? settle : 0);
    let g = st.wall.begin();
    g.fillStyle = "rgba(0,0,0,0.42)"; g.filter = "blur(26px)"; g.globalAlpha = d; g.fillRect(380, 130, 1200, 600); g.filter = "none"; g.globalAlpha = 1;
    st.wall.end();
    g = card.begin();
    g.strokeStyle = K.cardInk; g.lineWidth = 3; g.strokeRect(20, 20, CW - 40, CH - 40); g.lineWidth = 1; g.strokeRect(29, 29, CW - 58, CH - 58);
    txt(g, spec.kicker.toUpperCase(), 66, 104, { size: 34, fam: "JetBrainsMono", weight: 700, color: K.cardInk, ls: 3 });
    g.fillStyle = K.cardInk; g.fillRect(66, 124, 600 * ease(seg(t, 0.4, 1.0)), 3);
    txt(g, spec.date.toUpperCase(), 66, 164, { size: 24, fam: "JetBrainsMono", weight: 500, color: "#5d564a", ls: 1.4, a: seg(t, 0.5, 0.9), maxW: 610 });
    const top = 198 + Math.max(0, (352 - head.h - sub.h - 22) * 0.3);
    const b = drawLay(g, head, 64, top, { color: K.cardInk, hotColor: K.cardInk, p: seg(t, 0.35, 1.2), rise: 0 });
    drawLay(g, sub, 66, b + 22, { color: "#3b352b", hotColor: "#3b352b", p: seg(t, 1.0, 2.0), rise: 6 });
    g.fillStyle = "#12100e"; g.fillRect(PX, PY, PS, PS);
    g.strokeStyle = "rgba(201,163,90,0.8)"; g.lineWidth = 2; g.strokeRect(PX + 9, PY + 9, PS - 18, PS - 18);
    g.save(); g.beginPath(); g.rect(PX + 10, PY + 10, PS - 20, PS - 20); g.clip();
    if (plate) plate(g, PX, PY, PS, seg(t, 0.6, 2.4), t);
    g.restore();
    const s = slam(t, 0.62);                                     // the lot sticker
    if (s) {
      g.save(); g.translate(PX + PS - 18, PY + PS + 16); g.scale(s, s); g.rotate(-0.1);
      g.fillStyle = K.orange; g.beginPath(); g.arc(0, 0, 70, 0, 7); g.fill();
      txt(g, sticker, 0, -26, { size: 20, fam: "JetBrainsMono", weight: 700, color: K.ink, align: "center", ls: 3 });
      txt(g, num, 0, 34, { size: num.length > 1 ? 60 : 72, fam: "TBPTwelve", weight: "", color: K.ink, align: "center" });
      g.restore();
    }
    card.end();
    st.composer.render();
  };
}

/**
 * The hammer. spec: kicker, date ("Sold"), headline, sub. The blow lands at rig.T; the result arrives with it.
 * paint(g, t, T, st) replaces the default headline board for the lots whose result is a chart or a quote.
 */
export async function hammerScene(spec, paint = null) {
  await fonts();
  const st = saleroom({ lamp: [820, 340] }), rig = hammerRig(st.scene), T = rig.T;
  const head = spec.headline ? fitLay(spec.headline, { size: 108, maxW: 1290 }, 2, 70) : null;
  const sub = spec.sub ? fitLay(spec.sub, { size: 42, weight: 600, maxW: 1300, lh: 1.24 }, 2, 32) : null;
  return (t) => {
    const k = rig.update(t);
    st.frame(t, { push: 0.8, sway: -0.3, shake: 0.05 * k * k });
    const g = st.wall.begin();
    board(g, 110, 84, 1700, 644);
    kicker(g, spec.kicker, 172, 176, { a: seg(t, 0.08, 0.4) });
    g.fillStyle = K.brass; g.globalAlpha = 0.6; g.fillRect(172, 200, 1576 * ease(seg(t, 0.1, 0.8)), 2); g.globalAlpha = 1;
    if (paint) paint(g, t, T, st);
    else {
      if (t >= T) {
        const z = 1 + 0.07 * Math.pow(1 - seg(t, T, T + 0.14), 2), cy = 262 + head.h / 2;
        g.save(); g.translate(172, cy); g.scale(z, z); g.translate(-172, -cy);
        drawLay(g, head, 172, 262, { rise: 0 }); g.restore();
      }
      if (spec.date) stampMark(g, spec.date.toUpperCase(), 1598, 316, { size: 82, color: K.orange, s: slam(t, T + 0.08), a: t >= T + 0.08 ? 1 : 0, rot: 0.06, seed: 3 });
      if (sub) drawLay(g, sub, 172, 262 + head.h + 36, { color: "#cdc8bb", p: seg(t, T + 0.55, T + 1.7) });
    }
    st.wall.end(); st.composer.render();
  };
}

/** An opening quotation mark: two slanted bars. */
function qmark(g, x, y, a, s = 1) {
  g.save(); g.globalAlpha *= a; g.fillStyle = K.orange;
  for (const dx of [0, 44]) { g.beginPath(); g.moveTo(x + (dx + 18) * s, y); g.lineTo(x + (dx + 46) * s, y); g.lineTo(x + (dx + 30) * s, y + 62 * s); g.lineTo(x + (dx + 2) * s, y + 62 * s); g.fill(); }
  g.restore();
}
export { qmark };

/**
 * A line said on the show, lettered on the saleroom wall above the room. spec: kicker, text, hot, who, when, mark.
 * o.paddle: a paddle goes up at the right with this on its face (the year of a host's call).
 * o.extra(g, t, y): draw something more under the attribution (y is where it may start).
 */
export async function quoteScene(spec, o = {}) {
  await fonts();
  const st = saleroom({ lamp: [760, 330] });
  crowd(st.scene, { skip: o.paddle ? [[1500, 1800]] : [] });
  const pd = o.paddle ? paddle(st.scene, { label: o.paddle, x: 1655, y: 505 }) : null;
  const maxW = pd ? 1290 : (o.maxW || 1560);
  const L = fitLay(spec.text, { size: o.size || 84, maxW, hot: spec.hot || [] }, o.lines || 3, 56);
  const read = clamp(L.n * 0.14, 1.3, 2.8);
  return (t) => {
    st.frame(t, { push: 0.8, sway: 0.3 });
    if (pd) pd.up(seg(t, 0.2, 1.0), t);
    const g = st.wall.begin();
    kicker(g, spec.kicker, 150, 150, { a: seg(t, 0.05, 0.4), maxW: 1620 });
    let y = 196;
    if (spec.mark) { qmark(g, 146, y, seg(t, 0.15, 0.5)); y += 86; }
    const b = drawLay(g, L, 150, y, { p: seg(t, 0.3, 0.3 + read) });
    const a = seg(t, 0.4 + read * 0.7, 0.9 + read * 0.7);
    if (spec.who) txt(g, spec.who.toUpperCase(), 150, b + 58, { size: 26, fam: "JetBrainsMono", weight: 500, color: "#d6d1c4", ls: 1.5, a, maxW });
    if (spec.when) note(g, spec.when, 150, b + (spec.who ? 98 : 58), { a, size: 24, maxW });
    if (o.extra) o.extra(g, t, b + (spec.who && spec.when ? 98 : 58));
    st.wall.end(); st.composer.render();
  };
}

// The six verdicts, as stamped in episode.yaml's settle-1 .. settle-6 cues. Earlier ones show on the tally.
export const VERDICTS = ["WRONG", "RIGHT", "16 MONTHS", "EARLY", "WRONG", "RIGHT"];
export const verdictColor = (v) => (v === "WRONG" ? K.red : v === "RIGHT" ? K.orange : K.paper);

/** The cashier's ledger page lying on the baize: dark paper, ruled, with a red margin line. */
export function ledgerSheet(g, { x = 84, y = 40, w = 1752, h = 1090 } = {}) {
  g.save();
  g.fillStyle = "rgba(0,0,0,0.6)"; g.filter = "blur(22px)"; g.fillRect(x + 10, y + 18, w, h); g.filter = "none";
  g.fillStyle = "#23211c"; g.fillRect(x, y, w, h);
  const r = g.createRadialGradient(x + w * 0.45, y + h * 0.3, 100, x + w * 0.5, y + h * 0.4, w * 0.75);
  r.addColorStop(0, "rgba(255,236,200,0.07)"); r.addColorStop(1, "rgba(0,0,0,0.25)"); g.fillStyle = r; g.fillRect(x, y, w, h);
  g.strokeStyle = "rgba(245,243,238,0.055)"; g.lineWidth = 1.5;
  for (let ly = y + 62; ly < y + h; ly += 62) { g.beginPath(); g.moveTo(x, ly); g.lineTo(x + w, ly); g.stroke(); }
  g.strokeStyle = "rgba(255,90,74,0.4)"; g.lineWidth = 2;
  for (const dx of [70, 78]) { g.beginPath(); g.moveTo(x + dx, y); g.lineTo(x + dx, y + h); g.stroke(); }
  g.restore();
}
/** The tally under the entry: six boxes, one per call. done(i) = 0..1 says how far box i's verdict is stamped (slam scale). */
export function tally(g, t, { y = 580, cur = -1, done = () => 0, a = 1, labels = null } = {}) {
  const X = 190, W = 248, GAP = 17, H = labels ? 150 : 124;
  for (let i = 0; i < 6; i++) {
    const x = X + i * (W + GAP), q = a * ease(seg(t, 0.15 + i * 0.07, 0.55 + i * 0.07));
    if (q <= 0) continue;
    g.save(); g.globalAlpha = q;
    g.fillStyle = i === cur ? "rgba(247,147,26,0.09)" : "rgba(0,0,0,0.22)"; g.fillRect(x, y, W, H);
    g.strokeStyle = i === cur ? K.orange : "rgba(245,243,238,0.28)"; g.lineWidth = i === cur ? 3 : 1.5; g.strokeRect(x, y, W, H);
    txt(g, `CALL ${i + 1}`, x + 14, y + 30, { size: 20, fam: "JetBrainsMono", weight: 500, color: i === cur ? K.orange : K.muted, ls: 1.5 });
    if (labels) txt(g, labels[i].toUpperCase(), x + 14, y + H - 16, { size: 18, fam: "JetBrainsMono", weight: 500, color: K.muted, ls: 1, maxW: W - 28 });
    g.restore();
    const s = done(i);
    if (s) {
      const v = VERDICTS[i], size = Math.min(52, 52 * 196 / width(v, 52, "TBPTwelve", "", 2));
      stampMark(g, v, x + W / 2, y + (labels ? 76 : 76), { size, color: verdictColor(v), s, rot: -0.05 + 0.03 * (i % 3), seed: 5 + i, a });
    }
  }
}

/**
 * One call settled. spec: kicker ("Call 1 · December 2017"), date (the call, in quotation marks),
 * headline (the verdict, stamped), sub. n is the call's number, 1..6.
 */
export async function settleScene(spec, n) {
  await fonts();
  const st = saleroom({ mode: "desk", lamp: [900, 360] });
  const v = spec.headline, size = Math.min(176, 176 * 520 / width(v, 176, "TBPTwelve", "", 7));
  const tw = width(v, size, "TBPTwelve", "", size * 0.04) + size * 0.6;
  const tool = stampTool(st.scene, { x: 1478, y: 322, w: tw / 100 + 0.3, h: size * 1.34 / 100 + 0.3 }), T = tool.T;
  const entry = fitLay(spec.date, { size: 78, maxW: 930 }, 3, 54);
  const sub = spec.sub ? fitLay(spec.sub, { size: 42, weight: 600, maxW: 930, lh: 1.22 }, 2, 32) : null;
  return (t) => {
    const k = tool.at(t);
    st.frame(t, { push: 0.7, sway: 0.25, shake: 0.045 * k * k });
    const g = st.wall.begin();
    ledgerSheet(g);
    kicker(g, spec.kicker, 190, 142, { a: seg(t, 0.05, 0.4) });
    const b = drawLay(g, entry, 190, 190, { p: seg(t, 0.15, 0.95) });
    if (t >= T) stampMark(g, v, 1478, 322, { size, color: verdictColor(v), s: 1, rot: -0.06, seed: n });
    if (sub) drawLay(g, sub, 190, Math.max(b + 30, 430), { color: "#cdc8bb", p: seg(t, T + 0.5, T + 1.6) });
    tally(g, t, { y: 592, cur: n - 1, done: (i) => (i < n - 1 ? 1 : i === n - 1 ? slam(t, T + 1.0) : 0) });
    st.wall.end(); st.composer.render();
  };
}

export { THREE, K, P, Panel, saleroom, fonts, seg, clamp, ease, easeOut, rnd, lerp, txt, kicker, note, lay, fitLay, drawLay, board, rr, stampMark, slam, width, ink };
