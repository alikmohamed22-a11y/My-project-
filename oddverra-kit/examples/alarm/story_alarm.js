// [AL-story] "The first American alarm clock could only ring at 4 AM" timeline, retimed to the 35-40 s format (104 words, ~36 s, loop ending). Word timings come from al_words.js (generated from
// work/words.json), so every beat is anchored on the word that triggers it. Sets: al_sets.js (town / bedroom / shop / works / paris)
// through setAt. Pattern: story_bigben.js (slow push per shot, zoom-through whips on cuts, screen-pinned boards / bursts / stamps,
// punch-ins on beats). The motif is the 4 AM bell: the hook rings it on the dial, the cutaway pin trips it, it ruins ROOSTY's
// sleep-in, Redier's red setting hand finally moves it, and the payoff rings it once more over Concord at sunrise. Sidekick: ROOSTY,
// a rooster who is out of a job because the clock beats the sun by hours.
import * as S from './story.js';
import { CAB } from './al_sets.js';
import { WF, NF as NFW } from './al_words.js';
const { sm, eo, back, add3, dist, q, person } = S;

// ---------- word anchors: w('four', 0) = first frame of the first word starting with 'four'
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9']/g, '');
const w = (k, n = 0, end = false) => { const hits = WF.filter((x) => norm(x[0]).startsWith(k)); const h = n < 0 ? hits[hits.length + n] : hits[Math.min(n, hits.length - 1)]; if (!h) throw new Error('word ' + k); return end ? h[2] : h[1]; };
export const NF = NFW;
// [AL-35s] 35-40 s format: 104-word script, loop ending ("Because back then," -> "America's first alarm clock could only ring at one time.")
const B = {
  ring: w('ring', 0), one: w('one', 0), four: w('four', 0), it: w('it', 0), seventeen: w('seventeen', 0), concord: w('concord', 0), clockmaker: w('clockmaker', 0), levi: w('levi', 0), sun: w('sun', 0), every: w('every', 0), day: w('day', 0),
  so: w('so', 0), own: w('own', 0), pine: w('pine', 0), inside: w('inside', 0), extra: w('extra', 0), four2: w('four', 1), morning: w('morning', 0),
  want: w('want', 1), toobad: w('too', 0), want2: w('want', 2), five: w('five', 0), impossible: w('impossible', 0),
  levi2: w('levi', 1), patented: w('patented', 0), he: w('built', 1) - 3, himself: w('himself', 0),
  about: w('about', 0), sixty: w('sixty', 0), french: w('french', 0), antoine: w('antoine', 0), redier: w('redier', 0), patented2: w('patented', 1), set: w('set', 0),
  but: w('but', 0), levis: w('levi', 2), no: w('no', 0), snooze: w('snooze', 0), settings: w('settings', 0), because: w('because', 0), then: w('then', 0),
};
// [f0, f1, id, set]  ~1.2-2 s per shot, strong camera moves inside the longer ones
const SH = [
  [0, B.ring - 3, 'hook', 'bedNight'],              // America's first alarm clock could only
  [B.ring - 3, B.four - 4, 'hook2', 'bedNight'],    // ring at one time.
  [B.four - 4, B.it - 3, 'wake', 'bedNight'],       // Four A.M.
  [B.it - 3, B.clockmaker - 3, 'town', 'townNight'], // It was seventeen eighty-seven, in Concord, New Hampshire.
  [B.clockmaker - 3, B.every - 3, 'levi', 'townNight'], // Clockmaker Levi Hutchins wanted to be up before the sun.
  [B.every - 3, B.so - 3, 'levi2', 'townNight'],    // Every single day.
  [B.so - 3, B.pine - 4, 'build', 'shop'],          // So he built his own clock, in a
  [B.pine - 4, B.inside - 3, 'build2', 'shop'],     // pine cabinet.
  [B.inside - 3, B.four2 - 3, 'gear', 'works'],     // Inside, one extra gear rang a bell at
  [B.four2 - 3, B.want - 3, 'gear2', 'works'],      // four o'clock. Every morning.
  [B.want - 3, B.want2 - 3, 'toobad', 'bedNight'],  // Want to sleep in? Too bad.
  [B.want2 - 3, B.levi2 - 3, 'five', 'bedNight'],   // Want to wake up at five? Impossible.
  [B.levi2 - 3, B.he, 'nopatent', 'shop'],          // Levi never patented it.
  [B.he, B.about - 3, 'himself', 'shop'],           // He built it just for himself.
  [B.about - 3, B.french - 6, 'years', 'paris'],    // About sixty years later, a
  [B.french - 6, B.patented2 - 3, 'redier', 'paris'], // French clockmaker, Antoine Redier,
  [B.patented2 - 3, B.but - 3, 'patent', 'paris'],  // patented an alarm you could actually set.
  [B.but - 3, B.no - 3, 'payoff', 'bedDawn'],       // But Levi's clock?
  [B.no - 3, B.because - 3, 'payoff2', 'townDawn'], // No snooze. No settings.
  [B.because - 3, NF, 'loop', 'bedNight'],          // Because back then,  (lands on frame 0's picture)
];
const segAt = (f) => SH.find((s) => f >= s[0] && f < s[1]) || SH[SH.length - 1];
export function shotAt(f) { const s = segAt(f); return { id: SH.indexOf(s) + 1, f0: s[0], f1: s[1], light: 'day', kind: s[2] }; }
export const roomAt = () => null;
export const lightFor = () => S.LIGHTS_.office;
export const TALKER = {};
export const setAt = (f) => ['al', segAt(f)[3]];
export const SHOTS_AL = SH;

// ---------- places (set-local -> world)
const O = { town: [-180000, 0, 0], bedroom: [-180000, 0, 800], shop: [-182500, 0, 0], works: [-182500, 0, 800], paris: [-182500, 0, 1600] };
const at = (o) => (x, y, z) => [x + o[0], y + o[1], z + o[2]];
const TNa = at(O.town), BDa = at(O.bedroom), SPa = at(O.shop), WKa = at(O.works), PRa = at(O.paris);
const CX = CAB.x, CY = CAB.y + 0.6, CZ = CAB.z + 0.12;  // bedroom clock dial centre
const RINGS = { wake: [B.four], gear2: [B.four2, B.morning + 30], toobad: [B.toobad], five: [B.impossible], payoff2: [B.settings] };
const lastRing = (f, k) => (RINGS[k] || []).filter((s) => s <= f).pop() ?? -1;
const rng = (f, s0, n = 26) => (s0 >= 0 && f >= s0 && f < s0 + n ? 1 - (f - s0) / n : 0);
const chatter = (f, r0) => (r0 >= 0 && f >= r0 && f < r0 + 24 ? 0.5 + 0.5 * Math.sin((f - r0) * 2.2) : 0);

// ---------- cameras
const C = (p, l, fov, cInf, fp) => ({ p, l, fov, cInf, fp: fp || l });
const V = {
  hook: C(BDa(CX + 0.05, CY + 0.02, CZ + 0.62), BDa(CX, CY, CZ), 40, 2.6, BDa(CX, CY, CZ + 0.02)),
  hook2: C(BDa(CX - 0.55, CY - 0.35, CZ + 1.25), BDa(CX, CY + 0.08, CZ), 42, 1.8, BDa(CX, CY, CZ)),
  wake: C(BDa(0.0, 1.5, 2.4), BDa(-1.9, 1.0, -1.7), 50, 1.2, BDa(-2.3, 1.0, -1.9)),
  town: C(TNa(-0.6, 5.5, 12), TNa(0.6, 3.6, -12), 50, 0.6, TNa(1, 2.5, -4)),
  levi: C(TNa(0.9, 1.35, 4.0), TNa(3.7, 1.8, -2.4), 48, 1.2, TNa(3.6, 1.5, -2.6)),
  levi2: C(TNa(2.1, 1.1, 0.9), TNa(3.7, 1.7, -2.8), 44, 1.4, TNa(3.6, 1.5, -3.0)),
  build: C(SPa(-0.2, 1.55, 3.0), SPa(-0.2, 1.3, -2.4), 46, 1.4, SPa(-0.2, 1.3, -2.0)),
  build2: C(SPa(0.35, 1.45, 0.9), SPa(0.2, 1.35, -2.6), 44, 1.4, SPa(0.2, 1.35, -2.4)),
  gear: C(WKa(0.6, 3.4, 10.5), WKa(0.4, 3.6, 0), 50, 1.2, WKa(0, 3.2, 0)),
  gear2: C(WKa(0.3, 4.5, 4.6), WKa(0.2, 4.6, 0), 46, 1.2, WKa(0, 4.8, 0.3)),
  toobad: C(BDa(-0.4, 1.45, 2.2), BDa(-2.1, 1.05, -1.8), 50, 1.4, BDa(-2.3, 0.95, -1.9)),
  five: C(BDa(CX + 0.2, CY - 0.02, CZ + 1.0), BDa(CX, CY - 0.02, CZ), 42, 2.2, BDa(CX, CY, CZ + 0.02)),
  nopatent: C(SPa(-0.1, 1.6, 3.0), SPa(-0.05, 1.35, -2.4), 48, 1.4, SPa(-0.3, 1.35, -2.0)),
  himself: C(SPa(-0.3, 1.5, 1.4), SPa(-0.25, 1.35, -2.4), 48, 1.4, SPa(-0.3, 1.35, -2.0)),
  years: C(PRa(0.3, 1.5, 2.6), PRa(-0.1, 1.3, -1.6), 50, 1.4, PRa(-0.2, 1.3, -1.4)),
  redier: C(PRa(0.5, 1.45, 0.4), PRa(-0.5, 1.35, -1.9), 42, 1.6, PRa(-0.55, 1.35, -1.9)),
  patent: C(PRa(1.2, 2.1, 0.2), PRa(0.95, 2.25, -3.1), 44, 1.6, PRa(0.95, 2.3, -3.1)),
  payoff: C(BDa(CX - 0.4, CY - 0.1, CZ + 1.6), BDa(CX, CY, CZ), 44, 1.6, BDa(CX, CY, CZ)),
  payoff2: C(TNa(-0.9, 1.3, 3.6), TNa(0.3, 1.7, -1.6), 46, 1.2, TNa(0.3, 1.2, -1.0)),
  loop: C(BDa(CX + 0.05, CY + 0.02, CZ + 0.62), BDa(CX, CY, CZ), 40, 2.6, BDa(CX, CY, CZ + 0.02)),
};
const push = (v, k, f0, f1, f) => { const t = sm(f0, f1, f); const d = [v.l[0] - v.p[0], v.l[1] - v.p[1], v.l[2] - v.p[2]], L = Math.hypot(...d), kk = Math.sign(k) * Math.min(Math.abs(k) * L, 1.6) / L; return { ...v, p: add3(v.p, d.map((x) => x * kk * t)) }; };
const PUSH = { hook: 0.0, hook2: 0.18, wake: 0.1, town: 0.1, levi: 0.12, levi2: 0.18, build: 0.14, build2: 0.18, gear: 0.08, gear2: 0.0, toobad: 0.14, five: 0.2, nopatent: 0.16, himself: 0.16, years: 0.16, redier: 0.16, patent: 0.12, payoff: 0.22, payoff2: 0.1, loop: 0.0 };
const lerp3 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
// hook pull-back path; the loop shot runs it backwards so the last frame lands exactly on frame 0
const hookPath = (c, t) => ({ ...c, p: lerp3(c.p, BDa(CX + 0.35, CY - 0.05, CZ + 1.7), t * t), l: lerp3(c.l, BDa(CX, CY - 0.12, CZ), t), fp: lerp3(c.fp, BDa(CX, CY - 0.1, CZ + 0.05), t), cInf: c.cInf - 0.8 * t });
function cam(k, f) {
  const s = segAt(f); let c = push(V[k] || V.hook, PUSH[k] ?? 0.1, s[0], s[1], f);
  const punch = (f0, f1, a) => { const t = eo(f0, f1, f); c = { ...c, fov: c.fov * (1 - a * t) }; };
  const kick = (f0, a) => { const t = Math.sin(Math.PI * Math.min(1, Math.max(0, (f - f0) / 6))) * a; c = { ...c, l: add3(c.l, [0, t, 0]) }; };
  const shake = (f0, f1, a) => { if (f < f0 || f > f1) return; const k2 = a * (1 - (f - f0) / (f1 - f0)); c = { ...c, l: add3(c.l, [Math.sin(f * 2.3) * k2, Math.cos(f * 3.1) * k2, 0]) }; };
  const to = (p, l, fp, f0, f1, fov) => { const t = sm(f0, f1, f); c = { ...c, p: lerp3(c.p, p, t), l: lerp3(c.l, l, t), fp: lerp3(c.fp, fp || l, t), fov: fov ? c.fov + (fov - c.fov) * t : c.fov }; };
  if (k === 'hook') c = hookPath(c, sm(0, s[1] + 4, f));
  if (k === 'loop') c = hookPath(c, 1 - sm(s[0] - 2, NF - 1, f));
  if (k === 'hook2') { punch(B.one, B.one + 6, 0.08); kick(B.one, 0.03); }
  if (k === 'wake') { shake(B.four, B.four + 18, 0.08); punch(B.four, B.four + 6, 0.12); kick(B.four, 0.08); }
  if (k === 'town') { const t = sm(s[0], B.concord, f); c = { ...c, p: lerp3(c.p, TNa(-0.6, 1.8, 10), t), l: lerp3(c.l, TNa(0.6, 3.0, -12), t) }; punch(B.seventeen, B.seventeen + 6, 0.06); punch(B.concord, B.concord + 6, 0.06);
    to(TNa(0.6, 1.9, 6.4), TNa(2.6, 2.4, -6), TNa(3.0, 2.0, -3.5), B.concord + 6, s[1] + 2); }
  if (k === 'levi') { punch(B.levi, B.levi + 6, 0.08); to(TNa(1.2, 0.9, 3.4), TNa(3.6, 2.6, -2.6), TNa(3.6, 1.5, -2.6), B.sun - 24, B.sun - 2); }
  if (k === 'levi2') { punch(B.every, B.every + 5, 0.05); punch(B.day, B.day + 6, 0.1); kick(B.day, 0.05); }
  if (k === 'build') { punch(B.own, B.own + 6, 0.07); }
  if (k === 'build2') { punch(B.pine, B.pine + 6, 0.08); }
  if (k === 'gear') { to(WKa(0.3, 4.5, 4.6), WKa(0.2, 4.6, 0), WKa(0, 4.8, 0.3), B.extra - 8, s[1] + 2, 46); punch(B.extra, B.extra + 6, 0.05); }
  if (k === 'gear2') { punch(B.four2, B.four2 + 6, 0.1); shake(B.four2, B.four2 + 16, 0.06); to(WKa(0.6, 3.6, 9.5), WKa(0.4, 3.6, 0), WKa(0, 3.2, 0), B.morning - 8, B.morning + 12, 50); }
  if (k === 'toobad') { punch(B.toobad, B.toobad + 6, 0.12); shake(B.toobad, B.toobad + 16, 0.08); }
  if (k === 'five') { c = { ...c, roll: 0.1 * sm(s[0], B.five, f) - 0.22 * sm(B.impossible, B.impossible + 6, f) }; punch(B.impossible, B.impossible + 6, 0.12); shake(B.impossible, B.impossible + 14, 0.02); }
  if (k === 'nopatent') { punch(B.patented, B.patented + 6, 0.08); }
  if (k === 'himself') { punch(B.himself, B.himself + 6, 0.08); }
  if (k === 'years') { punch(B.sixty, B.sixty + 6, 0.06); }
  if (k === 'redier') { punch(B.antoine, B.antoine + 6, 0.06); punch(B.redier, B.redier + 6, 0.06); }
  if (k === 'patent') { punch(B.patented2, B.patented2 + 6, 0.08); kick(B.patented2, 0.05); to(PRa(0.5, 1.25, 0.1), PRa(0.1, 1.1, -0.85), PRa(0.1, 1.1, -0.85), B.set - 16, B.set + 4, 42); }
  if (k === 'payoff') { punch(B.levis, B.levis + 6, 0.06); }
  if (k === 'payoff2') { punch(B.snooze, B.snooze + 6, 0.07); punch(B.settings, B.settings + 6, 0.09); shake(B.settings, B.settings + 12, 0.05); }
  return c;
}
const HARD = new Set([SH[3][0], SH[14][0], SH[17][0]]);  // time jumps: 1787 town, Paris ~60 years later, back to Levi's clock (hard cut + 2-frame flash)
const CUTS = SH.slice(1).map((s) => s[0]).filter((g) => !HARD.has(g));
export function camAt(f) {
  const s = segAt(f), c = { ...cam(s[2], f) };
  for (const g of CUTS) { const d = f - g; if (d >= -5 && d < 5) { const k = d < 0 ? (d + 6) / 6 : (5 - d) / 6; c.fov *= d < 0 ? 1 - 0.3 * k * k : 1 + 0.26 * k * k; c.whip = true; } }
  c.fp = c.fp || c.l; c.focus = dist(c.p, c.fp); c.shadowAt = c.fp; return c;
}
export function gradeAt(f) {
  let flash = 0; const F = [[B.four, 0.35, 3], [SH[3][0], 0.4, 3], [SH[14][0], 0.4, 3], [SH[17][0], 0.3, 2], [B.impossible, 0.2, 2], [B.settings, 0.2, 2]];
  for (const [c, a, n] of F) if (f >= c && f < c + n) flash = Math.max(flash, a * (1 - (f - c) / n));
  return { flash, look: 'office' };
}

// ---------- world state
export function worldAt(f, wo) {
  const k = segAt(f)[2];
  for (const n of ['road', 'stadium', 'office', 'car']) if (wo[n]) wo[n].visible = false;
  wo.dc.visible = false; wo.curRoom = null; wo.rooms.show(wo, null);
  const A = wo.al; if (!A) return;
  const r0 = lastRing(f, k), ch = chatter(f, r0), sk = r0 >= 0 ? Math.max(0, 1 - (f - r0) / 22) : 0;
  A.setRing(r0, sk);
  // bedroom clock: 3:59 ticking to 4:00 on 'four'; rings; in 'five' the minute hand is pushed toward five and snaps back; the loop
  // shot is back at 3:59 so the last frame matches frame 0
  if (['hook', 'hook2', 'wake', 'toobad', 'five', 'payoff', 'loop'].includes(k)) { let min = k === 'hook' || k === 'hook2' ? 239 + 0.9 * sm(0, B.four - 6, f) : k === 'loop' ? 239 : k === 'payoff' ? 240.5 : 240 + Math.max(0, f - B.four) / 1800;
    if (k === 'five') { const p5 = sm(B.five - 14, B.five + 4, f) * (1 - sm(B.impossible, B.impossible + 4, f)); min = 241 + 58 * p5; }
    A.setBedCab({ min, door: 0, strike: ch, shake: sk, f }); }
  if (k === 'town') A.setWindow(f > B.concord ? sm(B.concord, B.concord + 4, f) : 0, 0);
  if (k === 'levi' || k === 'levi2') A.setWindow(1, f > B.levi ? 1 : 0);
  if (k === 'payoff2') A.setWindow(1, 1);
  if (k === 'build' || k === 'build2') { A.setShopCab({ min: 600 + (f - SH[6][0]) / 30, door: 0.75 * (1 - sm(B.inside - 16, B.inside - 4, f)), strike: 0 }); A.setLabels(f >= B.pine ? 1 : 0); }
  if (k === 'nopatent' || k === 'himself') { A.setShopCab({ min: 1200 + (f - SH[12][0]) / 30, door: 0, strike: 0 }); A.setLabels(0); }
  if (k === 'gear' || k === 'gear2') { const h = 3.4 + 0.6 * sm(SH[8][0], B.four2, f) + 12 * sm(B.morning - 4, B.morning + 30, f); const dd = Math.abs((((h - 4) % 12) + 18) % 12 - 6); const pinNear = Math.max(0, 1 - dd * 4);
    A.setWorks({ hour: h, trip: Math.min(1, pinNear * 1.2), strike: ch, shake: sk, f, labels: f >= B.four2 ? 3 : f >= B.extra ? 2 : 0 }); }
  if (k === 'years' || k === 'redier' || k === 'patent') A.setBedside({ alarm: 5 + 1.5 * sm(B.set - 10, B.set + 10, f), min: 300 + (f - SH[14][0]) / 30, shake: 0 });
}

// ---------- actors
const P = (f, o, seed, pos, opts = {}, extra = {}) => person(f, o, seed, pos, opts, extra);
const ROO = (f, pos, opts = {}, extra = {}) => person(f, 'ROOSTY', 9, pos, { t: f, pose: 'stand', ...opts }, { s: 0.36, ...extra });
const wav = (f, i = 0, a = 0.4) => q(0.55 + a * Math.sin(f * 0.42 + i), 0.1);
export function actorsAt(f) {
  const s = segAt(f), k = s[2], A = []; const r0 = lastRing(f, k);
  if (k === 'wake') { const up = f >= B.four + 2;
    A.push(P(f, 'AL_LEVIN', 11, BDa(-2.4, 0.42, -2.0), { mode: 'sit', expr: up ? (f < B.four + 14 ? 'excited' : 'happy') : 'happy', sleep: !up, cheer: up && f > B.four + 8 ? wav(f, 0) : undefined, view: '34L' }, { blob: false }));
    A.push(ROO(f, BDa(-1.6, 0.74, -0.2), { expr: f < B.four ? 'sleep' : 'shock', pose: f < B.four ? 'stand' : 'ears', ring: rng(f, r0) }, { s: 0.22 })); }
  if (k === 'levi' || k === 'levi2') { A.push(P(f, 'AL_LEVIC', 21, TNa(3.6, 0, -3.2), { expr: f < B.levi ? 'smile' : f < B.sun ? 'happy' : f < B.every ? 'determined' : 'excited', prop: 'lantern', view: '34L', point: f > B.sun - 6 && f < B.every ? 1 : undefined }));
    A.push(ROO(f, TNa(3.9, 0.62, -1.0), { expr: f < B.every ? 'sleep' : f < B.day ? 'sly' : 'shock', zz: f < B.every ? 1 : 0, flip: true }, { s: 0.3 })); }
  if (k === 'build' || k === 'build2') { A.push(P(f, 'AL_LEVI', 31, SPa(-0.75, 0, -1.9), { expr: f < B.own ? 'determined' : f < B.pine ? 'smile' : 'proud', prop: f < B.pine - 6 ? 'mallet' : undefined, view: '34R', point: f >= B.pine ? 1 : undefined }));
    A.push(ROO(f, SPa(0.75, 1.0, -2.5), { expr: f < B.pine ? 'smile' : 'love', pose: f < B.pine ? 'stand' : 'flap', flip: true }, { s: 0.22 })); }
  if (k === 'toobad') A.push(ROO(f, BDa(-2.4, 0.74, -1.9), { expr: f < B.toobad ? 'sleep' : 'dazed', pose: f < B.toobad ? 'stand' : 'ears', ring: rng(f, r0), zz: f < B.toobad ? 1 : 0 }, { s: 0.3 }));
  if (k === 'nopatent' || k === 'himself') { A.push(P(f, 'AL_LEVI', 31, SPa(-0.75, 0, -1.9), { expr: f < B.patented ? 'smile' : f < B.himself ? 'calm' : 'love', view: '34R', prop: f < B.himself - 4 ? 'candle' : undefined, hip: f >= B.himself ? 1 : undefined }));
    A.push(ROO(f, SPa(0.5, 1.0, -2.5), { expr: f < B.he ? 'smile' : f < B.himself ? 'sly' : 'love', flip: true }, { s: 0.22 })); }
  if (k === 'years' || k === 'redier') { A.push(P(f, 'AL_REDIER', 41, PRa(-0.55, 0, -1.9), { expr: f < B.french ? 'smile' : f < B.redier ? 'proud' : 'smug', view: '34R', prop: f >= B.redier ? 'bclock' : undefined, point: f < B.redier && f > B.french ? 1 : undefined }));
    A.push(ROO(f, PRa(0.5, 0.94, -0.75), { expr: f < B.redier ? 'smile' : 'love', pose: f < B.redier ? 'stand' : 'flap', flip: true }, { s: 0.2 })); }
  if (k === 'payoff2') { const up = f >= B.settings;
    A.push(P(f, 'AL_LEVIC', 21, TNa(0.45, 0, -1.0), { expr: f < B.snooze ? 'happy' : up ? 'laugh' : 'smug', view: '34L', prop: 'lantern', cheer: up ? wav(f, 1) : undefined }));
    A.push(ROO(f, TNa(-0.3, 0, -0.7), { expr: f < B.snooze ? 'dazed' : f < B.settings ? 'sad' : 'dazed', pose: f < B.settings ? 'stand' : 'ears', ring: rng(f, r0) }, { s: 0.3 })); }
  return A;
}

// ---------- effects
const ASP = 1080 / 1920; let CURF = 0;
function SB(k, x, y, z) { const c = cam(k, CURF), n = (v) => { const l = Math.hypot(...v); return v.map((u) => u / l); }, fw = n([c.l[0] - c.p[0], c.l[1] - c.p[1], c.l[2] - c.p[2]]), r = n([-fw[2], 0, fw[0]]), u = [r[1] * fw[2] - r[2] * fw[1], r[2] * fw[0] - r[0] * fw[2], r[0] * fw[1] - r[1] * fw[0]], t = Math.tan(c.fov * Math.PI / 360);
  return [0, 1, 2].map((i) => c.p[i] + fw[i] * z + r[i] * x * t * ASP * z + u[i] * y * t * z); }
const SWD = (k, wd, z) => 2 * wd * z * Math.tan(cam(k, CURF).fov * Math.PI / 360) * ASP;
const board = (f, f0, lines, pos, size, F2, f1 = 1e9) => { if (f > f0 && f < f1) F2.push({ fx: 'board', lines, pos, size: size * back(f0, f0 + 12, f) }); };
const sboard = (f, f0, lines, k, x, y, z, wd, F2, f1) => board(f, f0, lines, SB(k, x, y, z), SWD(k, wd, z), F2, f1);
const sburst = (f, f0, k, x, y, z, wd, F2, col = '#fff3b0', n = 12) => { if (f >= f0 && f < f0 + n) F2.push({ fx: 'burst', t: (f - f0) / n, pos: SB(k, x, y, z * 1.1), size: SWD(k, wd, z * 1.1), col, rays: 10 }); };
const stars = (f, f0, k, x, y, z, wd, F2, per = 30) => { if (f >= f0) F2.push({ fx: 'stars', t: ((f - f0) / per) % 1, pos: SB(k, x, y, z), size: SWD(k, wd, z) * back(f0, f0 + 10, f) }); };
const qmark = (f, f0, k, x, y, z, wd, F2) => { if (f >= f0) F2.push({ fx: 'qmark', pos: SB(k, x, y, z), size: SWD(k, wd, z) * back(f0, f0 + 8, f) }); };
const stamp = (f, f0, lines, k, x, y, z, wd, F2, f1 = 1e9) => { if (f > f0 && f < f1) { const t = Math.min(1, (f - f0) / 5); F2.push({ fx: 'rstamp', lines, pos: SB(k, x, y, z), size: SWD(k, wd, z) * (1.6 - 0.6 * t * t), op: Math.min(1, t * 2) }); } };
const bubble = (f, f0, lines, k, x, y, z, wd, tail, F2, f1 = 1e9) => { if (f > f0 && f < f1) F2.push({ fx: 'bubble', lines, tail, pos: SB(k, x, y, z), size: SWD(k, wd, z) * back(f0, f0 + 8, f) }); };
export function fxAt(f) {
  const s = segAt(f), k = s[2], F2 = []; CURF = f;
  const Z = { hook: 0.36, loop: 0.36, hook2: 0.7, five: 0.55, payoff: 0.9, wake: 2.0, levi: 2.2, levi2: 1.6, build: 1.4, build2: 1.0, toobad: 2.0, nopatent: 1.8, himself: 1.2, years: 1.8, redier: 1.2, patent: 1.4 }[k] || 2.4;
  const HOOK = ['IT ONLY RANG', 'AT 4 A.M.'];  // frame-0 twist card (sound off); the loop shot rebuilds it so the last frame matches frame 0
  if (k === 'hook') sboard(f, -14, HOOK, 'hook', 0.0, 0.6, Z, 0.62, F2);
  if (k === 'loop') sboard(f, B.then - 6, HOOK, 'loop', 0.0, 0.6, Z, 0.62, F2);
  if (k === 'hook2') { sboard(f, s[0] + 1, ["AMERICA'S FIRST", 'ALARM CLOCK'], 'hook2', 0.0, 0.64, Z, 0.52, F2, B.one - 2); stamp(f, B.one, ['ONE TIME ONLY'], 'hook2', 0.0, 0.62, Z, 0.52, F2); }
  if (k === 'wake') { stamp(f, B.four, ['4:00 A.M.!'], 'wake', 0.0, 0.62, Z, 0.48, F2); sburst(f, B.four, 'wake', 0.25, 0.25, Z, 0.5, F2); }
  if (k === 'town') { stamp(f, B.seventeen, ['1787'], 'town', 0.0, 0.62, 3, 0.36, F2, B.concord - 2); sboard(f, B.concord, ['CONCORD,', 'NEW HAMPSHIRE'], 'town', 0.0, 0.64, 3, 0.52, F2); }
  if (k === 'levi') { sboard(f, s[0] + 2, ['LEVI HUTCHINS', 'CLOCKMAKER'], 'levi', 0.0, 0.64, Z, 0.52, F2, B.sun - 6); stamp(f, B.sun - 4, ['BEFORE THE SUN'], 'levi', 0.0, 0.62, Z, 0.54, F2); }
  if (k === 'levi2') { sboard(f, B.every - 2, ['EVERY.', 'SINGLE. DAY.'], 'levi2', 0.0, 0.64, Z, 0.48, F2); sburst(f, B.day, 'levi2', 0.0, 0.6, Z, 0.5, F2); }
  if (k === 'build') sboard(f, B.own - 6, ['HE BUILT', 'HIS OWN'], 'build', 0.0, 0.64, Z, 0.44, F2);
  if (k === 'build2') { stamp(f, B.pine, ['PINE CABINET'], 'build2', 0.0, 0.62, Z, 0.52, F2); stars(f, B.pine + 2, 'build2', 0.18, 0.08, Z, 0.25, F2, 24); }
  if (k === 'gear') { sboard(f, s[0] + 2, ['INSIDE...'], 'gear', 0.0, 0.66, 3, 0.32, F2, B.extra - 2); stamp(f, B.extra, ['ONE EXTRA GEAR'], 'gear', 0.0, 0.62, 3, 0.52, F2); }
  if (k === 'gear2') { stamp(f, B.four2, ['RING AT 4!'], 'gear2', 0.0, 0.62, 3, 0.44, F2, B.morning - 2); sburst(f, B.four2, 'gear2', 0.3, 0.3, 3, 0.5, F2); sboard(f, B.morning, ['EVERY', 'MORNING'], 'gear2', 0.0, 0.64, 3, 0.42, F2); }
  if (k === 'toobad') { sboard(f, s[0] + 1, ['SLEEP IN?'], 'toobad', 0.0, 0.66, Z, 0.38, F2, B.toobad - 1); stamp(f, B.toobad, ['TOO BAD!'], 'toobad', 0.0, 0.62, Z, 0.46, F2); sburst(f, B.toobad, 'toobad', 0.3, 0.2, Z, 0.5, F2); }
  if (k === 'five') { sboard(f, s[0] + 1, ['WAKE AT 5?'], 'five', 0.0, 0.66, Z, 0.42, F2, B.impossible - 1); stamp(f, B.impossible, ['IMPOSSIBLE'], 'five', 0.0, 0.62, Z, 0.5, F2); }
  if (k === 'nopatent') stamp(f, B.patented, ['NO PATENT'], 'nopatent', 0.0, 0.62, Z, 0.44, F2);
  if (k === 'himself') { sboard(f, B.himself - 6, ['JUST FOR', 'HIMSELF'], 'himself', 0.0, 0.64, Z, 0.42, F2); stars(f, B.himself, 'himself', 0.0, 0.1, Z, 0.4, F2, 24); }
  if (k === 'years') sboard(f, B.sixty - 4, ['~60 YEARS', 'LATER...'], 'years', 0.0, 0.64, Z, 0.46, F2);
  if (k === 'redier') { sboard(f, s[0] + 1, ['PARIS'], 'redier', 0.0, 0.66, Z, 0.32, F2, B.antoine - 2); sboard(f, B.antoine, ['ANTOINE', 'REDIER'], 'redier', 0.0, 0.64, Z, 0.44, F2); }
  if (k === 'patent') { stamp(f, B.patented2, ['PATENTED!'], 'patent', 0.0, 0.62, Z, 0.44, F2, B.set - 4); sburst(f, B.patented2, 'patent', 0.0, 0.1, Z, 0.5, F2); sboard(f, B.set - 2, ['AN ALARM', 'YOU CAN SET'], 'patent', 0.0, 0.64, Z, 0.48, F2); }
  if (k === 'payoff') sboard(f, B.levis - 4, ["BUT LEVI'S", 'CLOCK?'], 'payoff', 0.0, 0.64, Z, 0.44, F2);
  if (k === 'payoff2') { stamp(f, B.snooze, ['NO SNOOZE'], 'payoff2', 0.0, 0.62, 3, 0.44, F2, B.settings - 1); stamp(f, B.settings, ['NO SETTINGS'], 'payoff2', 0.0, 0.62, 3, 0.48, F2); sburst(f, B.settings, 'payoff2', 0.0, 0.6, 3, 0.5, F2); }
  return F2;
}
