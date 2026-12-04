// [UT-story] "Ancient Rome taxed pee" timeline (frames from ut_beats.js, generated from work/words.json).
// Sets: ut_sets.js (palace / street / fullery / modern) through setAt (main.js keeps the [VC-sets] world key 'vc').
// Pattern: story_carrots.js (slow push per shot, zoom-through whips on cuts, screen-pinned boards / bursts / stamps, punch-ins on beats).
// Motif: the gold coin. The cold open is Vespasian in his golden hall holding up a coin, with clay jars beside the treasure; the loop
// ends on the same framing. Sidekick: DENNY, a living gold coin. Family-friendly: jars, vats, a coin; nothing crude on screen.
// Hedge on screen: ACCORDING TO SUETONIUS. The only quote is Suetonius's ("Yet it comes from urine", Vespasian 23, Rolfe translation).
import * as S from './story.js';
import { B, NF as NF0 } from './ut_beats.js';
const { sm, eo, back, add3, dist, person } = S;

// 35-40 s loop format: [f0, f1, camera id, set, actors/world id (defaults to the camera id)]. A new angle every 0.9-2.2 s.
const SH = [
  [0, B.in0, 'hook', 'palace'],                 // Ancient Rome taxed pee.
  [B.in0, B.vespasian, 'century', 'street'],    // In the first century, Emperor
  [B.vespasian, B.urine0, 'vesp', 'palace'],    // Vespasian taxed the
  [B.urine0, B.why, 'urinals', 'street'],       // urine from Rome's public urinals.
  [B.why, B.urine1, 'why', 'fullery'],          // Why? Left standing,
  [B.urine1, B.so, 'ammonia', 'fullery'],       // urine turns into ammonia,
  [B.so, B.togas, 'fullers', 'fullery'],        // so fullers washed wool and
  [B.togas, B.tanners, 'togas', 'fullery'],     // togas with it, and
  [B.tanners, B.buyers, 'tanners', 'fullery'],  // tanners used it on leather.
  [B.buyers, B.paid, 'pots', 'street'],         // Buyers collected it in big pots, and
  [B.paid, B.according, 'tax', 'street'],       // paid the tax.
  [B.according, B.his, 'suet', 'palace'],       // According to the historian Suetonius,
  [B.his, B.so2, 'titus', 'palace'],            // his son Titus objected.
  [B.so2, B.coin, 'hold', 'palace'],            // So Vespasian held a
  [B.coin, B.nose, 'coin', 'palace'],           // coin from the first payment to his son's
  [B.nose, B.titus2, 'sniff', 'palace'],        // nose, and asked if it smelled.
  [B.titus2, B.yet, 'no', 'palace'],            // Titus said no.
  [B.yet, B.thats, 'yet', 'palace'],            // "Yet it comes from urine."
  [B.thats, B.stink, 'olet', 'palace'],         // That's where "money doesn't
  [B.stink, B.andF, 'stink', 'street'],         // stink" comes from.
  [B.andF, B.italy, 'france', 'modern'],        // And in France and
  [B.italy, B.named, 'italy', 'modern'],        // Italy, public urinals are still
  [B.named, B.all, 'named', 'modern'],          // named after him,
  [B.all, NF0, 'hook2', 'palace', 'hook'],      // all because... (loops back to frame 0)
];
export const NF = NF0;
const segAt = (f) => SH.find((s) => f >= s[0] && f < s[1]) || SH[SH.length - 1];
const actOf = (s) => s[4] || s[2];
export function shotAt(f) { const s = segAt(f); return { id: SH.indexOf(s) + 1, f0: s[0], f1: s[1], light: 'day', kind: actOf(s) }; }
export const roomAt = () => null;
export const lightFor = () => S.LIGHTS_.office;
export const TALKER = {};
export const setAt = (f) => ['vc', segAt(f)[3]];
export const SHOTS = SH;

// ---------- places (set-local -> world)
const O = { palace: [-168000, 0, 0], street: [-168000, 0, 800], fullery: [-168000, 0, 1600], modern: [-170500, 0, 0] };
const at = (o) => (x, y, z) => [x + o[0], y + o[1], z + o[2]];
const PA = at(O.palace), ST = at(O.street), FU = at(O.fullery), MO = at(O.modern);
const lerp3 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
/* the loop: the last shot (hook2) plays the hook's pre-roll, so its last frame runs straight into frame 0 */
const hg = (f) => (f >= B.all ? f - NF0 : f);

// ---------- cameras
const C = (p, l, fov, cInf, fp) => ({ p, l, fov, cInf, fp: fp || l });
const V = {
  hook: C(PA(0.0, 1.45, 2.3), PA(-0.05, 1.38, -1.2), 50, 1.4, PA(0.15, 1.4, -1.2)),
  century: C(ST(3.0, 3.4, 7.5), ST(0, 1.6, -3), 50, 0.7, ST(0, 1.4, -2.5)),
  vesp: C(PA(0.6, 1.6, 1.3), PA(0.1, 1.5, -1.1), 42, 1.8, PA(0.1, 1.55, -1.1)),
  urinals: C(ST(0.5, 1.75, 4.8), ST(0, 2.05, -3.1), 48, 1.3, ST(0, 1.2, -3.0)),
  why: C(FU(0.5, 1.2, 1.5), FU(0, 0.85, -1.35), 46, 2.0, FU(0, 0.85, -1.3)),
  ammonia: C(FU(-2.8, 1.25, -0.2), FU(-3.5, 0.55, -3.0), 44, 1.8, FU(-3.5, 0.5, -3.0)),
  fullers: C(FU(0.6, 1.8, 3.4), FU(0, 1.15, -1.8), 48, 1.1, FU(0, 1.1, -1.7)),
  togas: C(FU(-1.0, 1.7, 1.4), FU(-0.6, 1.6, -2.9), 50, 1.8, FU(-0.6, 1.9, -2.9)),
  tanners: C(FU(3.4, 1.5, 1.6), FU(4.6, 1.2, -2.2), 46, 1.3, FU(4.6, 1.2, -2.0)),
  pots: C(ST(1.0, 1.4, 2.5), ST(3.0, 0.9, -1.2), 46, 1.4, ST(3.0, 0.9, -1.0)),
  tax: C(ST(1.9, 1.45, 3.0), ST(1.85, 1.2, -0.65), 46, 1.7, ST(1.85, 1.3, -0.65)),
  suet: C(PA(7.5, 1.55, 1.2), PA(8.2, 1.2, -2.2), 44, 1.5, PA(8.3, 1.3, -2.4)),
  titus: C(PA(0.7, 1.6, 1.0), PA(-0.85, 1.5, -0.9), 42, 1.8, PA(-0.85, 1.5, -0.9)),
  hold: C(PA(0.35, 1.5, 1.7), PA(0.45, 1.45, -1.2), 44, 1.8, PA(0.4, 1.5, -1.2)),
  coin: C(PA(1.38, 1.3, 0.25), PA(1.25, 1.17, -0.35), 40, 3.0, PA(1.25, 1.17, -0.35)),
  sniff: C(PA(-0.05, 1.5, 2.3), PA(-0.05, 1.42, -1.1), 44, 1.6, PA(-0.05, 1.45, -1.1)),
  no: C(PA(-0.55, 1.55, 1.35), PA(-0.45, 1.45, -1.0), 42, 2.2, PA(-0.6, 1.55, -1.0)),
  yet: C(PA(0.35, 1.55, 1.4), PA(0.35, 1.45, -1.2), 42, 2.2, PA(0.3, 1.55, -1.2)),
  olet: C(PA(1.25, 1.24, 0.14), PA(1.25, 1.2, -0.35), 44, 3.0, PA(1.25, 1.2, -0.35)),
  stink: C(ST(0.4, 0.75, -1.3), ST(0.3, 0.68, -2.75), 46, 2.4, ST(0.3, 0.65, -2.75)),
  france: C(MO(1.7, 1.5, 3.4), MO(0, 1.6, -2.9), 46, 1.2, MO(0, 1.5, -2.9)),
  italy: C(MO(7.9, 1.4, 1.6), MO(9.0, 2.2, -4.3), 46, 1.4, MO(9.0, 2.2, -4.3)),
  named: C(MO(1.0, 1.45, 2.6), MO(0.25, 1.45, -2.2), 50, 1.4, MO(0.4, 1.0, -1.5)),
};
const push = (v, k, f0, f1, f) => { const t = sm(f0, f1, f); const d = [v.l[0] - v.p[0], v.l[1] - v.p[1], v.l[2] - v.p[2]], L = Math.hypot(...d), kk = Math.sign(k) * Math.min(Math.abs(k) * L, 1.6) / L; return { ...v, p: add3(v.p, d.map((x) => x * kk * t)) }; };
const PUSH = { century: 0.1, vesp: 0.12, urinals: 0.12, why: 0.12, ammonia: 0.14, fullers: 0.1, togas: 0.06, tanners: 0.1, pots: 0.1, tax: 0.12, suet: 0.1, titus: 0.1, hold: 0.12, coin: 0.25, sniff: 0.1, no: 0.12, yet: 0.14, olet: 0.2, stink: 0.14, france: 0.1, italy: 0.12, named: 0.12 };
// hook shot (and its loop pre-roll): slow arc around the emperor; frame 0 = t at g = 0
const hookCam = (g) => { const v = V.hook, t = (g + 49) / (B.in0 + 49); return { ...v, p: add3(v.p, [0.3 * t - 0.12, 0.03 * t, -0.2 * t]) }; };
function cam(k, f) {
  const s = segAt(f); let c = k === 'hook' || k === 'hook2' ? hookCam(hg(f)) : push(V[k] || V.hook, PUSH[k] ?? 0.08, s[0], s[1], f);
  const punch = (f0, f1, a) => { const t = eo(f0, f1, f); c = { ...c, fov: c.fov * (1 - a * t) }; };
  const kick = (f0, a) => { const t = Math.sin(Math.PI * Math.min(1, Math.max(0, (f - f0) / 6))) * a; c = { ...c, l: add3(c.l, [0, t, 0]) }; };
  const shake = (f0, f1, a) => { if (f < f0 || f > f1) return; const k2 = a * (1 - (f - f0) / (f1 - f0)); c = { ...c, l: add3(c.l, [Math.sin(f * 2.3) * k2, Math.cos(f * 3.1) * k2, 0]) }; };
  const track = (d, f0, f1) => { const t = sm(f0, f1, f); c = { ...c, p: add3(c.p, d.map((x) => x * t)), l: add3(c.l, d.map((x) => x * t)), fp: add3(c.fp, d.map((x) => x * t)) }; };
  const orbit = (d, f0, f1) => { const t = sm(f0, f1, f); c = { ...c, p: add3(c.p, d.map((x) => x * t)) }; };
  if (k === 'hook') { punch(B.taxed, B.taxed + 6, 0.05); punch(B.pee, B.pee + 6, 0.12); kick(B.pee, 0.03); c = { ...c, roll: 0.015 * Math.sin(f * 0.05) }; }
  if (k === 'hook2') { const t = sm(s[0], s[1] - 2, f); c = { ...c, fov: c.fov * (0.86 + 0.14 * t), roll: 0.015 * Math.sin(f * 0.05) }; }
  if (k === 'century') { punch(B.first, B.first + 6, 0.08); track([-1.2, -0.4, 0], s[0], s[1]); }
  if (k === 'vesp') { punch(B.vespasian, B.vespasian + 6, 0.08); punch(B.taxed2, B.taxed2 + 6, 0.12); kick(B.taxed2, 0.03); }
  if (k === 'urinals') { punch(B.public0, B.public0 + 6, 0.06); punch(B.urinals0, B.urinals0 + 6, 0.1); orbit([-0.8, 0, 0], s[0], s[1]); }
  if (k === 'why') { punch(B.why, B.why + 5, 0.14); kick(B.why, 0.03); }
  if (k === 'ammonia') { punch(B.ammonia, B.ammonia + 6, 0.16); shake(B.ammonia + 2, B.ammonia + 12, 0.02); }
  if (k === 'fullers') { punch(B.fullers, B.fullers + 6, 0.08); punch(B.wool, B.wool + 6, 0.06); track([0.6, 0, 0], s[0], s[1]); }
  if (k === 'togas') { track([1.4, 0, 0], s[0], s[1]); punch(B.togas, B.togas + 6, 0.08); }
  if (k === 'tanners') { punch(B.tanners, B.tanners + 6, 0.08); punch(B.leather, B.leather + 6, 0.12); }
  if (k === 'pots') { punch(B.big, B.big + 6, 0.06); punch(B.pots, B.pots + 6, 0.12); orbit([0.5, 0, 0], s[0], s[1]); }
  if (k === 'tax') { punch(B.tax, B.tax + 6, 0.14); kick(B.tax, 0.03); }
  if (k === 'suet') { punch(B.historian, B.historian + 6, 0.06); punch(B.suetonius, B.suetonius + 6, 0.12); }
  if (k === 'titus') { punch(B.titus, B.titus + 6, 0.08); punch(B.objected, B.objected + 6, 0.14); shake(B.objected + 2, B.objected + 12, 0.02); }
  if (k === 'hold') { punch(B.held, B.held + 6, 0.12); c = { ...c, l: add3(c.l, [0, 0.18 * sm(s[0], s[1], f), 0]) }; }
  if (k === 'coin') { punch(B.payment, B.payment + 6, 0.1); }
  if (k === 'sniff') { punch(B.nose, B.nose + 6, 0.1); punch(B.smelled, B.smelled + 6, 0.12); }
  if (k === 'no') { punch(B.no, B.no + 5, 0.14); }
  if (k === 'yet') { punch(B.yet, B.yet + 6, 0.06); punch(B.urine2, B.urine2 + 6, 0.14); kick(B.urine2, 0.02); }
  if (k === 'olet') { punch(B.money, B.money + 6, 0.08); punch(B.doesnt, B.doesnt + 6, 0.08); }
  if (k === 'stink') { punch(B.stink, B.stink + 6, 0.12); kick(B.stink, 0.02); }
  if (k === 'france') { punch(B.france, B.france + 6, 0.12); orbit([-0.8, 0, 0], s[0], s[1]); }
  if (k === 'italy') { punch(B.italy, B.italy + 6, 0.12); track([0.6, 0, 0], s[0], s[1]); }
  if (k === 'named') { punch(B.named, B.named + 6, 0.12); kick(B.named, 0.02); }
  return c;
}
const HARD = new Set([B.coin, B.nose, B.titus2, B.yet, B.togas, B.paid, B.so2, B.thats]);  /* same-set angle changes on a beat: hard cuts */
const CUTS = SH.slice(1).map((s) => s[0]).filter((g) => !HARD.has(g));
export function camAt(f) {
  const s = segAt(f), c = { ...cam(s[2], f) };
  for (const g of CUTS) { const d = f - g; if (d >= -4 && d < 4) { const k = d < 0 ? (d + 5) / 5 : (4 - d) / 5; c.fov *= d < 0 ? 1 - 0.3 * k * k : 1 + 0.26 * k * k; c.whip = true; } }
  c.fp = c.fp || c.l; c.focus = dist(c.p, c.fp); c.shadowAt = c.fp; return c;
}
export function gradeAt(f) {
  // no long white flashes: a 2-frame gold pop on "pee", the coin reveal and PECUNIA NON OLET only
  let flash = 0;
  for (const [c, a] of [[B.pee, 0.1], [B.coin, 0.12], [B.thats + 4, 0.1]]) if (f >= c && f < c + 2) flash = Math.max(flash, a * (1 - (f - c) / 2));
  return { flash, look: 'office' };
}

// ---------- world state: the hero coin rises and turns on the coin / olet shots
export function worldAt(f, w) {
  const k = actOf(segAt(f));
  for (const n of ['road', 'stadium', 'office', 'car']) if (w[n]) w[n].visible = false;
  w.dc.visible = false; w.curRoom = null; w.rooms.show(w, null);
  const V2 = w.vc; if (!V2) return;
  const coin = V2.parts.pa.coin;
  if (k === 'coin') { const u = sm(B.coin, B.coin + 18, f); V2.place(coin, [1.25, 1.14 + 0.06 * u, -0.35], [0, 0.5 * Math.sin(f * 0.04) * (1 - u) + 0.12 * Math.sin(f * 0.05), 0]); }
  else if (k === 'olet') { const u = sm(B.thats, B.stink, f); V2.place(coin, [1.25, 1.2, -0.35], [0, Math.PI * 2 * u + 0.1 * Math.sin(f * 0.07), 0.04 * Math.sin(f * 0.1)]); }
  else if (k === 'sniff') { const u = sm(B.nose - 6, B.nose + 8, f); V2.place(coin, lerp3([0.05, 1.3, -0.85], [-0.22, 1.46, -0.72], u), [0, 0.3 + 0.15 * Math.sin(f * 0.1), 0.1 * Math.sin(f * 0.13)]); }
  else V2.place(coin, [1.25, 1.14, -0.35], [0, 0.25 * Math.sin(f * 0.03), 0]);
  coin.scale.setScalar(k === 'sniff' ? 0.55 : 1);
}

// ---------- actors
const P = (f, o, seed, pos, opts = {}, extra = {}) => person(f, o, seed, pos, opts, extra);
const DENNY = (f, pos, opts = {}, extra = {}) => person(f, 'DENNY', 5, pos, { t: f, pose: 'stand', expr: 'smile', ...opts }, { s: 0.3, ...extra });
const lin = (a, b, f0, f1, f) => lerp3(a, b, Math.max(0, Math.min(1, (f - f0) / (f1 - f0))));
const tread = (f, i) => 0.05 * Math.abs(Math.sin(f * 0.22 + i));
export function actorsAt(f) {
  const s = segAt(f), k = actOf(s), A = [];
  if (k === 'hook') { const g = hg(f);
    A.push(P(f, 'UT_VESP', 11, PA(0.15, 0, -1.25), { expr: g < B.pee - 2 && g > -20 ? 'smug' : 'grin', prop: 'coin', point: 1, view: 'front' }));
    A.push(P(f, 'UT_TITUS', 12, PA(-0.75, 0, -0.95), { expr: g < B.pee && g > -20 ? 'thoughtful' : 'pained', view: '34R' }));
    A.push(DENNY(f, PA(1.25, 0.95, -0.45), { expr: 'happy', pose: 'wave' }, { s: 0.16 })); }
  if (k === 'century') {
    A.push(P(f, 'UT_BUYER', 31, ST(...lin([-2.4, 0, -0.6], [0.6, 0, -0.8], s[0] - 10, s[1] + 10, f)), { expr: 'happy', prop: 'jar', mode: 'run', gait: 'walk', view: '34R' }));
    A.push(P(f, 'UT_TAXMAN', 32, ST(1.6, 0, -2.2), { expr: 'smile', prop: 'tablet', view: '34L' })); }
  if (k === 'vesp') { A.push(P(f, 'UT_VESP', 11, PA(0.15, 0, -1.25), { expr: f < B.taxed2 ? 'determined' : 'smug', point: f >= B.taxed2 ? 1 : undefined, view: 'front' })); }
  if (k === 'urinals') {
    A.push(P(f, 'UT_TAXMAN', 32, ST(-1.9, 0, -2.4), { expr: f < B.urinals0 ? 'smile' : 'smug', prop: 'tablet', view: '34R' }));
    A.push(DENNY(f, ST(1.0, 0.42, -2.75), { expr: f < B.urinals0 ? 'smile' : 'shock', pose: f < B.urinals0 ? 'point' : 'shrug', flip: true }, { s: 0.2 })); }
  if (k === 'why') { A.push(DENNY(f, FU(0, 0.62, -1.32), { expr: 'worried', pose: 'shrug' }, { s: 0.2 }));
    A.push(P(f, 'UT_FULLER', 41, FU(1.6, 0.3 + tread(f, 1), -1.6), { expr: 'happy', view: '34L' })); }
  if (k === 'ammonia') { A.push(P(f, 'UT_FULLER', 42, FU(...lin([-2.0, 0, -1.6], [-2.8, 0, -2.3], s[0], s[1], f)), { expr: f < B.ammonia ? 'smile' : 'surprised', prop: 'jar', mode: 'run', gait: 'walk', view: '34L' })); }
  if (k === 'fullers' || k === 'togas') {
    A.push(P(f, 'UT_FULLER', 41, FU(0, 0.3 + tread(f, 0), -1.85), { expr: 'happy', view: 'front' }));
    A.push(P(f, 'UT_FULLER', 43, FU(-1.6, 0.3 + tread(f, 2), -1.65), { expr: 'excited', view: '34R' }, { s: 0.95 }));
    if (k === 'togas') A.push(P(f, 'UT_FULLER', 44, FU(...lin([-2.2, 0, -2.4], [-0.6, 0, -2.4], s[0] - 10, s[1], f)), { expr: 'smile', prop: 'toga', mode: 'run', gait: 'walk', view: '34R' }, { s: 0.92 })); }
  if (k === 'tanners') { A.push(P(f, 'UT_TANNER', 51, FU(4.9, 0, -1.6), { expr: f < B.leather ? 'smile' : 'grin', view: '34L', point: f >= B.leather ? 1 : undefined })); }
  if (k === 'pots') { const m = lin([2.0, 0, -0.1], [2.8, 0, -0.45], s[0], s[1], f);
    A.push(P(f, 'UT_BUYER', 31, ST(...m), { expr: 'excited', prop: 'jar', mode: 'run', gait: 'walk', view: '34R' }));
    A.push(P(f, 'UT_BUYER', 33, ST(3.9, 0, -0.25), { expr: 'happy', view: '34L' }, { s: 0.96 })); }
  if (k === 'tax') {
    A.push(P(f, 'UT_TAXMAN', 32, ST(1.35, 0, -0.65), { expr: f < B.tax ? 'smile' : 'smug', prop: 'tablet', view: '34R' }));
    A.push(P(f, 'UT_BUYER', 31, ST(2.35, 0, -0.7), { expr: f < B.tax ? 'nervous' : 'happy', prop: 'coin', point: 1, view: '34L' })); }
  if (k === 'suet') { A.push(P(f, 'UT_SUET', 61, PA(8.3, 0, -2.6), { expr: f < B.suetonius ? 'thoughtful' : 'smile', prop: 'scroll', view: 'front' })); }
  if (k === 'titus' || k === 'hold' || k === 'sniff' || k === 'no' || k === 'yet') {
    const near = k === 'sniff' || k === 'no' || k === 'yet';
    const tx = near ? -0.45 : -0.9, vexpr = k === 'titus' ? 'thoughtful' : k === 'hold' ? 'sly' : k === 'sniff' ? 'smug' : k === 'no' ? 'smug' : 'grin';
    const texpr = k === 'titus' ? (f < B.objected ? 'surprised' : 'angry') : k === 'hold' ? 'worried' : k === 'sniff' ? (f < B.asked ? 'nervous' : 'thoughtful') : k === 'no' ? 'surprised' : 'shock';
    A.push(P(f, 'UT_VESP', 11, PA(near ? 0.25 : 0.3, 0, -1.2), { expr: vexpr, prop: k === 'titus' || k === 'sniff' ? undefined : 'coin', point: k === 'titus' || k === 'sniff' ? undefined : 1, view: k === 'hold' || k === 'yet' ? 'front' : '34L' }));
    A.push(P(f, 'UT_TITUS', 12, PA(tx, 0, -0.95), { expr: texpr, view: '34R', point: k === 'titus' && f >= B.objected ? 1 : undefined }, { roll: k === 'no' && f >= B.no ? 0.05 * Math.sin(f * 0.6) : 0 })); }
  if (k === 'olet') { A.push(DENNY(f, PA(1.62, 0.95, -0.25), { expr: f < B.money ? 'smile' : 'proud', pose: 'point', flip: true }, { s: 0.12 })); }
  if (k === 'stink') { A.push(DENNY(f, ST(0.3, 0.42, -2.75), { expr: 'love', pose: 'sniff' }, { s: 0.2 })); }
  if (k === 'france') { const m = lin([2.2, 0.16, -1.4], [-1.4, 0.16, -1.6], s[0] - 10, s[1] + 20, f);
    A.push(P(f, 'UT_TOUR', 71, MO(...m), { expr: f < B.france ? 'smile' : 'surprised', mode: 'run', gait: 'walk', view: '34L' }));
    A.push(P(f, 'UT_KID', 72, MO(m[0] + 0.7, 0.16, m[2] + 0.3), { expr: 'excited', mode: 'run', gait: 'walk', view: '34L', point: f >= B.france ? 1 : undefined }, { s: 0.8 })); }
  if (k === 'italy') {
    A.push(P(f, 'UT_KID', 72, MO(8.6, 0.16, -3.2), { expr: f < B.italy ? 'excited' : 'laugh', view: '34R', point: 1 }, { s: 0.8 }));
    A.push(P(f, 'UT_TOUR', 71, MO(9.6, 0.16, -3.4), { expr: 'amused', view: '34L' })); }
  if (k === 'named') { A.push(DENNY(f, MO(0.55, 0.16, -1.2), { expr: f < B.named ? 'smile' : 'proud', pose: 'point', flip: true }, { s: 0.24 })); }
  return A;
}

// ---------- effects
const ASP = 1080 / 1920; let CURF = 0, CURK = 'hook';
function SB(k0, x, y, z) { const k = CURK, c = cam(k, CURF), n = (v) => { const l = Math.hypot(...v); return v.map((u) => u / l); }, fw = n([c.l[0] - c.p[0], c.l[1] - c.p[1], c.l[2] - c.p[2]]), r = n([-fw[2], 0, fw[0]]), u = [r[1] * fw[2] - r[2] * fw[1], r[2] * fw[0] - r[0] * fw[2], r[0] * fw[1] - r[1] * fw[0]], t = Math.tan(c.fov * Math.PI / 360);
  return [0, 1, 2].map((i) => c.p[i] + fw[i] * z + r[i] * x * t * ASP * z + u[i] * y * t * z); }
const SWD = (k, w, z) => 2 * w * z * Math.tan(cam(CURK, CURF).fov * Math.PI / 360) * ASP;
const board = (f, f0, lines, pos, size, F2, f1 = 1e9) => { if (f > f0 && f < f1) F2.push({ fx: 'board', lines, pos, size: size * back(f0, f0 + 12, f) }); };
const sboard = (f, f0, lines, k, x, y, z, w, F2, f1) => board(f, f0, lines, SB(k, x, y, z), SWD(k, w, z), F2, f1);
const sburst = (f, f0, k, x, y, z, w, F2, col = '#fff3b0', n = 12) => { if (f >= f0 && f < f0 + n) F2.push({ fx: 'burst', t: (f - f0) / n, pos: SB(k, x, y, z * 1.1), size: SWD(k, w, z * 1.1), col, rays: 10 }); };
const stars = (f, f0, k, x, y, z, w, F2, per = 30) => { if (f >= f0) F2.push({ fx: 'stars', t: ((f - f0) / per) % 1, pos: SB(k, x, y, z), size: SWD(k, w, z) * back(f0, f0 + 10, f) }); };
const stamp = (f, f0, lines, k, x, y, z, w, F2, f1 = 1e9) => { if (f > f0 && f < f1) { const t = Math.min(1, (f - f0) / 5); F2.push({ fx: 'rstamp', lines, pos: SB(k, x, y, z), size: SWD(k, w, z) * (1.6 - 0.6 * t * t), op: Math.min(1, t * 2) }); } };
const bubble = (f, f0, lines, k, x, y, z, w, tail, F2, f1 = 1e9) => { if (f > f0 && f < f1) F2.push({ fx: 'bubble', lines, tail, pos: SB(k, x, y, z), size: SWD(k, w, z) * back(f0, f0 + 8, f) }); };
const HOOK_CARD = ['ANCIENT ROME TAXED', 'PEE'];
export function fxAt(f) {
  const s = segAt(f), k = actOf(s), F2 = []; CURF = f; CURK = s[2];
  /* frame 0 already shows the twist card (full size at frame 0); hook2 replays it so the loop is seamless */
  if (k === 'hook') { F2.push({ fx: 'hcard', lines: HOOK_CARD, pos: SB(0, 0.0, 0.58, 0.42), size: SWD(0, 0.92, 0.42) }); if (hg(f) >= B.pee) sburst(f, B.pee, 'hook', 0.25, 0.05, 1, 0.4, F2, '#ffe080'); }
  if (k === 'century') { stamp(f, B.first, ['1st CENTURY AD'], 'century', 0.0, 0.64, 3, 0.5, F2); }
  if (k === 'vesp') { sboard(f, s[0], ['EMPEROR VESPASIAN'], 'vesp', 0.0, 0.66, 1, 0.56, F2, B.taxed2 - 2); stamp(f, B.taxed2, ['TAXED!'], 'vesp', 0.0, 0.64, 1, 0.36, F2); sburst(f, B.taxed2, 'vesp', 0.0, 0.1, 1, 0.5, F2, '#ffd890'); }
  if (k === 'urinals') { sboard(f, s[0], ['URINE FROM', 'PUBLIC URINALS'], 'urinals', 0.0, 0.66, 3, 0.52, F2); }
  if (k === 'why') { stamp(f, B.why, ['WHY?'], 'why', 0.0, 0.64, 1, 0.32, F2); }
  if (k === 'ammonia') { sboard(f, s[0], ['LEFT STANDING...'], 'ammonia', 0.0, 0.66, 1, 0.5, F2, B.ammonia - 2); stamp(f, B.ammonia, ['AMMONIA!'], 'ammonia', 0.0, 0.64, 1, 0.42, F2); sburst(f, B.ammonia, 'ammonia', 0.0, 0.35, 1, 0.4, F2, '#c8f0ff'); }
  if (k === 'fullers') { sboard(f, s[0], ['FULLERS WASHED', 'WOOL WITH IT'], 'fullers', 0.0, 0.66, 3, 0.5, F2); }
  if (k === 'togas') { stamp(f, B.togas, ['...AND TOGAS'], 'togas', 0.0, 0.64, 1, 0.44, F2); }
  if (k === 'tanners') { sboard(f, s[0], ['TANNERS:', 'LEATHER'], 'tanners', 0.0, 0.66, 3, 0.42, F2); sburst(f, B.leather, 'tanners', 0.1, 0.0, 3, 0.3, F2); }
  if (k === 'pots') { sboard(f, s[0], ['BUYERS HAULED', 'IT IN BIG POTS'], 'pots', 0.0, 0.66, 3, 0.5, F2); }
  if (k === 'tax') { stamp(f, B.tax, ['...AND PAID', 'THE TAX'], 'tax', 0.0, 0.64, 1, 0.44, F2); sburst(f, B.tax, 'tax', 0.12, 0.0, 1, 0.4, F2, '#ffe080'); stars(f, B.tax + 4, 'tax', 0.12, 0.0, 1, 0.3, F2, 24); }
  if (k === 'suet') { sboard(f, s[0], ['ACCORDING TO', 'SUETONIUS'], 'suet', 0.0, 0.66, 1, 0.5, F2); }
  if (k === 'titus') { sboard(f, s[0], ['HIS SON TITUS...'], 'titus', 0.0, 0.66, 1, 0.5, F2, B.objected - 2); stamp(f, B.objected, ['OBJECTED!'], 'titus', 0.0, 0.64, 1, 0.42, F2); }
  if (k === 'hold') { sburst(f, B.held, 'hold', 0.1, 0.15, 1, 0.4, F2, '#ffe080'); }
  if (k === 'coin') { sboard(f, s[0] + 2, ['A COIN FROM THE', 'FIRST PAYMENT'], 'coin', 0.0, 0.66, 0.4, 0.5, F2); }
  if (k === 'sniff') { bubble(f, B.asked - 2, ['DOES IT', 'SMELL?'], 'sniff', 0.22, 0.42, 1, 0.3, 1, F2); }
  if (k === 'no') { stamp(f, B.no, ['NO.'], 'no', 0.0, 0.64, 1, 0.3, F2); }
  if (k === 'yet') { sboard(f, s[0] + 2, ['"YET IT COMES', 'FROM URINE."'], 'yet', 0.0, 0.66, 1, 0.5, F2); sboard(f, s[0] + 8, ['SUETONIUS, VESPASIAN 23'], 'yet', 0.0, -0.78, 1, 0.42, F2); }
  if (k === 'olet') { stamp(f, B.thats + 4, ['PECUNIA', 'NON OLET'], 'olet', 0.0, 0.64, 0.4, 0.48, F2); }
  if (k === 'stink') { sboard(f, s[0], ['MONEY DOESN\'T', 'STINK'], 'stink', 0.0, 0.66, 1, 0.5, F2); sburst(f, B.stink, 'stink', 0.0, 0.0, 1, 0.4, F2, '#ffe080'); }
  if (k === 'france') { stamp(f, B.france, ['FRANCE:', 'VESPASIENNE'], 'france', 0.0, 0.64, 3, 0.5, F2); }
  if (k === 'italy') { stamp(f, B.italy, ['ITALY:', 'VESPASIANO'], 'italy', 0.0, 0.64, 3, 0.5, F2); }
  if (k === 'named') { sboard(f, s[0], ['NAMED AFTER', 'VESPASIAN'], 'named', 0.0, 0.66, 1, 0.5, F2); stars(f, B.named + 4, 'named', 0.1, -0.55, 1, 0.3, F2, 24); }
  return F2;
}
