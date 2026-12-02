// [ML-story] "Boston once drowned in a tidal wave of molasses" (15 Jan 1919) timeline; frames from ml_beats.js (work/beats.py <- words.json).
// Sets: ml_sets.js (street: North End waterfront + the tank + the molasses wave; court) through setAt. Pattern: story_velcro.js (slow push per
// shot, zoom-through whips on cuts, screen-pinned boards / stamps, punch-ins on the beats). Frame 0 = the payoff (the brown wave towering over
// the street + the title card); the last shot ("all because...") replays the hook's pre-roll so the loop is seamless.
// Sidekick: DRIP, a living drop of molasses. Hero object: the tank.
import * as S from './story.js';
import { B, NF as NF0 } from './ml_beats.js';
import { TANK } from './ml_sets.js';
const { sm, eo, back, add3, dist, person, runner } = S;

// [f0, f1, camera id, mood, actors/world id (defaults to the camera id)]: a new angle every 1-2 s
const SH = [
  [0, B.wave, 'hook', 'streetDay'],                       // Boston once drowned in a tidal
  [B.wave, B.january, 'crest', 'streetDay'],              // wave of molasses.
  [B.january, B.nineteen, 'date', 'streetDay'],           // January fifteenth,
  [B.nineteen, B.giant, 'crane', 'streetDay'],            // nineteen nineteen. A
  [B.giant, B.held, 'tank', 'streetDay'],                 // giant tank in the North End
  [B.held, B.gallons, 'climb', 'streetDay'],              // held over two million
  [B.gallons, B.it2, 'top', 'streetDay'],                 // gallons of it.
  [B.it2, B.company, 'leak', 'streetDay'],                // It leaked so badly, the
  [B.company, B.hide, 'paint', 'streetDay'],              // company painted it brown
  [B.hide, B.then, 'boss', 'streetDay'],                  // to hide the drips.
  [B.then, B.it4, 'clock', 'streetDay'],                  // Then, just after noon,
  [B.it4, B.wave2, 'burst', 'streetDay'],                 // it burst.
  [B.wave2, B.twentyfive, 'rise', 'streetDay'],           // A wave, reportedly up to
  [B.twentyfive, B.tore, 'height', 'streetDay'],          // twenty-five feet high,
  [B.tore, B.miles, 'chase', 'streetDay'],                // tore through the streets at thirty-five
  [B.miles, B.it5, 'run', 'streetDay', 'chase'],          // miles an hour.
  [B.it5, B.swallowed, 'smash', 'streetDay'],             // It smashed buildings,
  [B.swallowed, B.killed, 'horse', 'streetDay'],          // swallowed horses, and
  [B.killed, B.company2, 'quiet', 'streetFlood'],         // killed twenty-one people.
  [B.company2, B.but, 'blame', 'court'],                  // The company blamed anarchists.
  [B.but, B.itself, 'judge', 'court'],                    // But a court found the tank
  [B.itself, B.and2, 'unsafe', 'court'],                  // itself was unsafe.
  [B.and2, B.locals, 'decades', 'streetSummer'],          // And for decades,
  [B.locals, B.sweet, 'sniff', 'streetSummer'],           // locals said the North End smelled
  [B.sweet, B.all, 'scent', 'streetSummer'],              // sweet on hot days...
  [B.all, NF0, 'hook2', 'streetDay', 'hook'],             // all because... (loops back to frame 0)
];
export const NF = NF0;
const segAt = (f) => SH.find((s) => f >= s[0] && f < s[1]) || SH[SH.length - 1];
const actOf = (s) => s[4] || s[2];
export function shotAt(f) { const s = segAt(f); return { id: SH.indexOf(s) + 1, f0: s[0], f1: s[1], light: 'day', kind: actOf(s) }; }
export const roomAt = () => null;
export const lightFor = () => S.LIGHTS_.office;
export const TALKER = {};
export const setAt = (f) => ['ml', segAt(f)[3]];
export const SHOTS = SH;

// ---------- places (set-local -> world)
const O = { street: [-194000, 0, 0], court: [-194000, 0, 1600] };
const at = (o) => (x, y, z) => [x + o[0], y + o[1], z + o[2]];
const SA = at(O.street), CT = at(O.court);
const lerp3 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
/* the loop: the last shot (hook2) plays the hook's pre-roll, so its last frame runs straight into frame 0 */
const hg = (f) => (f >= B.all ? f - NF0 : f);
// wave front x (street local) per shot
const XH = (g) => -28 - 0.16 * g;                                // hook: slow-motion approach toward the camera
const XC = (f) => -6 - 0.42 * (f - B.tore);                      // chase/run: 35 mph feel
const XS = (f) => 6 - 0.45 * (f - B.it5);                        // smash: through the engine house
const XR = (f) => -1 - 0.2 * (f - B.wave2);                      // rise
// the painter's spot on the scaffold and the tank-wall point behind it
const TH = -0.32, TW = [TANK.C[0] + Math.sin(TH) * TANK.R, 0, TANK.C[2] + Math.cos(TH) * TANK.R];
const PAINT0 = (Math.PI - 0.7) / (2 * Math.PI), PAINT1 = (Math.PI - 0.12) / (2 * Math.PI);

// ---------- cameras
const C = (p, l, fov, cInf, fp) => ({ p, l, fov, cInf, fp: fp || l });
const V = {
  hook: C(SA(-45, 0.9, 5.4), SA(-31, 5.2, -2.4), 52, 1.0, SA(-33, 3, 0)),
  crest: C(SA(-43.5, 0.5, 1.2), SA(-35.5, 8.6, -0.6), 60, 1.1, SA(-36, 7.5, 0)),
  date: C(SA(-31, 1.7, 4.4), SA(-12, 2.6, -2.8), 46, 1.0, SA(-23, 1.2, 3.5)),
  crane: C(SA(-21, 1.8, 3.2), SA(0, 3.4, -6), 50, 0.8, SA(-6, 3, -4)),
  tank: C(SA(2, 1.2, 4.5), SA(22, 9, -18), 58, 0.8, SA(16, 6, -10)),
  climb: C(SA(6, 1.5, 0.5), SA(16.6, 3.2, -9.5), 60, 1.0, SA(16.6, 3.2, -9.5)),
  top: C(SA(19.5, 20.5, -11.5), SA(4, 0, 3), 56, 0.8, SA(16.6, 15, -8.4)),
  leak: C(SA(15.2, 2.4, -1.2), SA(19.8, 5.2, -7.2), 50, 1.0, SA(19.8, 4.6, -7.1)),
  paint: C(SA(16.2, 5.9, -1.4), SA(19.4, 6.0, -6.8), 58, 1.4, SA(19.3, 5.8, -5.8)),
  boss: C(SA(14.2, 1.3, 0.8), SA(19, 4.4, -6.6), 58, 1.2, SA(17.3, 1.4, -4.6)),
  clock: C(SA(-33, 8, 3), SA(-41, 28.6, -21.8), 36, 0.8, SA(-41, 29, -21.8)),
  burst: C(SA(-4, 4.5, 6.2), SA(22, 7, -16), 60, 0.8, SA(18, 6, -10)),
  rise: C(SA(-24, 1.4, 4.6), SA(-8, 3.6, -1), 56, 1.0, SA(-15, 1.6, 1.5)),
  height: C(SA(-16, 0.5, 5.6), SA(-8, 8.4, 0.5), 64, 0.8, SA(-9, 6, 0)),
  chase: C(SA(0, 2.0, 6.0), SA(0, 3.5, -1), 60, 1.0, SA(0, 2, 2)),
  run: C(SA(0, 1.5, 0.6), SA(0, 3.2, 0), 56, 1.0, SA(0, 1.5, 0)),
  smash: C(SA(-15, 10, 6.5), SA(-1, 2, -10), 56, 0.8, SA(-2, 3, -9)),
  horse: C(SA(-9, 1.3, 6.2), SA(-14, 1.1, 2.4), 50, 1.4, SA(-13.6, 1.2, 2.6)),
  quiet: C(SA(-27, 2.4, 5.2), SA(-6, 1.2, -2), 46, 1.0, SA(-18, 1, 1)),
  blame: C(CT(-0.4, 1.6, 2.6), CT(-3.6, 1.7, -3.2), 48, 1.2, CT(-2.2, 1.6, -2)),
  judge: C(CT(0.4, 1.6, -2.0), CT(0, 2.0, -6.2), 46, 1.4, CT(0, 2.0, -6.2)),
  unsafe: C(CT(2.7, 1.7, -0.7), CT(4.5, 1.8, -3.3), 42, 1.4, CT(4.5, 1.8, -3.3)),
  decades: C(SA(-22, 3.6, 6.2), SA(22, 1.5, -18), 50, 0.8, SA(-6, 2, -6)),
  sniff: C(SA(-16.6, 1.4, 3.0), SA(-19, 1.2, -6.2), 44, 1.4, SA(-18.6, 1.2, -6.1)),
  scent: C(SA(-11.2, 1.3, 4.2), SA(-12.6, 2.0, -3), 54, 1.0, SA(-13, 1.2, -1)),
};
const push = (v, k, f0, f1, f) => { const t = sm(f0, f1, f); const d = [v.l[0] - v.p[0], v.l[1] - v.p[1], v.l[2] - v.p[2]], L = Math.hypot(...d), kk = Math.sign(k) * Math.min(Math.abs(k) * L, 1.6) / L; return { ...v, p: add3(v.p, d.map((x) => x * kk * t)) }; };
const PUSH = { hook: 0, hook2: 0, crest: 0.08, date: 0.1, crane: 0, tank: 0.08, climb: 0, top: 0.06, leak: 0.12, paint: 0.1, boss: 0.08, clock: 0.12, burst: 0.06, rise: 0.08, height: 0.06, chase: 0, run: 0, smash: 0.06, horse: 0.1, quiet: 0.1, blame: 0.1, judge: 0.12, unsafe: 0.14, decades: 0.08, sniff: 0.12, scent: 0.1 };
function cam(k, f) {
  const s = segAt(f); let c = push(V[k === 'hook2' ? 'hook' : k] || V.hook, PUSH[k] ?? 0.08, s[0], s[1], f);
  const punch = (f0, f1, a) => { const t = eo(f0, f1, f); c = { ...c, fov: c.fov * (1 - a * t) }; };
  const kick = (f0, a) => { const t = Math.sin(Math.PI * Math.min(1, Math.max(0, (f - f0) / 6))) * a; c = { ...c, l: add3(c.l, [0, t, 0]) }; };
  const shake = (f0, f1, a) => { if (f < f0 || f > f1) return; const k2 = a * (1 - (f - f0) / (f1 - f0)); c = { ...c, l: add3(c.l, [Math.sin(f * 2.3) * k2, Math.cos(f * 3.1) * k2, 0]) }; };
  const move = (p, l, f0, f1, fov, fp) => { const t = sm(f0, f1, f); c = { ...c, p: lerp3(c.p, p, t), l: lerp3(c.l, l, t), fp: lerp3(c.fp, fp || l, t), fov: fov ? c.fov + (fov - c.fov) * t : c.fov }; };
  if (k === 'hook' || k === 'hook2') { const g = hg(f); const rumble = 0.05 * sm(-60, 40, g); c = { ...c, l: add3(c.l, [Math.sin(f * 2.1) * rumble, Math.cos(f * 2.9) * rumble + 0.6 * sm(-54, 58, g), 0]), fov: c.fov * (1 - 0.06 * sm(-54, 58, g)) };
    if (k === 'hook') { punch(B.drowned, B.drowned + 6, 0.06); kick(B.drowned, 0.08); } }
  if (k === 'crest') { punch(B.molasses, B.molasses + 6, 0.12); kick(B.molasses, 0.1); shake(B.molasses, B.molasses + 14, 0.08); }
  if (k === 'date') { punch(B.fifteenth, B.fifteenth + 6, 0.06); }
  if (k === 'crane') move(SA(-9, 8.5, 6.5), SA(20, 8.5, -18), s[0], s[1] + 4, 48, SA(16, 8, -12));
  if (k === 'tank') { punch(B.tank, B.tank + 8, 0.1); kick(B.tank, 0.12); punch(B.north, B.north + 6, 0.05); }
  if (k === 'climb') { const t = sm(s[0], s[1] + 2, f); c = { ...c, p: add3(c.p, [0, 12.5 * t, 0]), l: add3(c.l, [0, 13 * t, 0]), fp: add3(c.fp, [0, 13 * t, 0]) }; punch(B.million, B.million + 6, 0.08); }
  if (k === 'top') { punch(B.gallons, B.gallons + 6, 0.05); c = { ...c, roll: 0.04 * Math.sin(f * 0.05) }; }
  if (k === 'leak') { punch(B.leaked, B.leaked + 6, 0.08); punch(B.badly, B.badly + 6, 0.12); kick(B.badly, 0.05); }
  if (k === 'paint') { punch(B.painted, B.painted + 6, 0.06); punch(B.brown, B.brown + 6, 0.1); }
  if (k === 'boss') { punch(B.hide, B.hide + 6, 0.06); punch(B.drips, B.drips + 6, 0.1); }
  if (k === 'clock') { punch(B.noon, B.noon + 8, 0.16); kick(B.noon, 0.1); }
  if (k === 'burst') { punch(B.burst, B.burst + 5, 0.16); shake(B.burst, B.burst + 20, 0.25); }
  if (k === 'rise') { c = { ...c, l: add3(c.l, [0, 1.2 * sm(s[0], s[1], f), 0]) }; punch(B.reportedly, B.reportedly + 6, 0.05); shake(s[0], s[1], 0.04); }
  if (k === 'height') { punch(B.feet, B.feet + 6, 0.08); kick(B.feet, 0.12); }
  if (k === 'chase') { const x = XC(f); c = { ...c, p: add3(c.p, [x - 12, 0, 0]), l: add3(c.l, [x + 1, 0, 0]), fp: add3(c.fp, [x - 3, 0, 0]) }; punch(B.thirtyfive, B.thirtyfive + 6, 0.12); shake(B.thirtyfive, B.thirtyfive + 14, 0.08); }
  if (k === 'run') { const x = XC(f); c = { ...c, p: add3(c.p, [x - 13, 0, 0]), l: add3(c.l, [x, 0, 0]), fp: add3(c.fp, [x - 5, 0, 0]) }; punch(B.hour, B.hour + 6, 0.08); shake(s[0], s[1], 0.05); }
  if (k === 'smash') { punch(B.smashed + 4, B.smashed + 10, 0.12); shake(B.smashed + 4, B.smashed + 22, 0.2); punch(B.buildings, B.buildings + 6, 0.06); }
  if (k === 'horse') { punch(B.horses, B.horses + 6, 0.1); }
  if (k === 'quiet') { punch(B.twentyone, B.twentyone + 10, 0.06); }
  if (k === 'blame') { punch(B.blamed, B.blamed + 6, 0.06); punch(B.anarchists, B.anarchists + 6, 0.12); kick(B.anarchists, 0.05); }
  if (k === 'judge') { punch(B.court, B.court + 6, 0.06); punch(B.found, B.found + 6, 0.1); kick(B.found, 0.06); }
  if (k === 'unsafe') { punch(B.unsafe, B.unsafe + 6, 0.16); kick(B.unsafe, 0.05); }
  if (k === 'decades') { punch(B.decades, B.decades + 8, 0.08); }
  if (k === 'sniff') { punch(B.smelled, B.smelled + 6, 0.1); }
  if (k === 'scent') { punch(B.sweet, B.sweet + 6, 0.06); punch(B.hot, B.hot + 6, 0.08); c = { ...c, l: add3(c.l, [0, 0.5 * sm(s[0], s[1], f), 0]) }; }
  return c;
}
const HARD = new Set([B.wave, B.it2, B.hide, B.miles, B.swallowed, B.itself, B.sweet]);  /* same-place angle changes: hard cuts */
const CUTS = SH.slice(1).map((s) => s[0]).filter((g) => !HARD.has(g));
export function camAt(f) {
  const s = segAt(f), c = { ...cam(s[2], f) };
  for (const g of CUTS) { const d = f - g; if (d >= -4 && d < 4) { const k = d < 0 ? (d + 5) / 5 : (4 - d) / 5; c.fov *= d < 0 ? 1 - 0.3 * k * k : 1 + 0.26 * k * k; c.whip = true; } }
  c.fp = c.fp || c.l; c.focus = dist(c.p, c.fp); c.shadowAt = c.fp; return c;
}
export function gradeAt(f) {
  // no long white flashes: a 2-frame pop on the three big beats only
  let flash = 0;
  for (const [c, a] of [[B.burst, 0.2], [B.smashed + 4, 0.14], [B.unsafe, 0.12]]) if (f >= c && f < c + 2) flash = Math.max(flash, a * (1 - (f - c) / 2));
  return { flash, look: 'office' };
}

// ---------- world state
export function worldAt(f, w) {
  const s = segAt(f), k = actOf(s);
  for (const n of ['road', 'stadium', 'office', 'car']) if (w[n]) w[n].visible = false;
  w.dc.visible = false; w.curRoom = null; w.rooms.show(w, null);
  const M = w.ml; if (!M) return;
  const before = ['date', 'crane', 'tank', 'climb', 'top', 'leak'].includes(k);
  M.setPaint(before ? 0 : k === 'paint' ? PAINT0 + (PAINT1 - PAINT0) * sm(s[0] - 2, s[1] + 2, f) : k === 'boss' ? PAINT1 + (0.56 - PAINT1) * sm(s[0], s[1], f) : 1);
  M.setScaf(k === 'paint' || k === 'boss');
  M.setDrips(k === 'leak' || k === 'climb' ? 1 : k === 'paint' || k === 'boss' ? 0.5 : 0, f);
  M.setBurst(k === 'burst' ? sm(B.burst - 3, B.burst + 22, f) : ['rise', 'height', 'chase', 'smash', 'horse', 'quiet', 'hook', 'crest'].includes(k) ? 1 : 0, f);
  M.setClock(k === 'clock' ? (f < B.noon ? 12.29 : 12.3) : 12.3);
  M.setSmash(k === 'smash' ? sm(B.smashed + 2, B.smashed + 18, f) : k === 'horse' || k === 'quiet' ? 1 : 0);
  M.setCart(['date', 'crane', 'horse', 'quiet'].includes(k));
  M.setScent(k === 'scent' ? sm(s[0], s[0] + 10, f) : k === 'sniff' ? 0.6 * sm(B.smelled - 6, B.smelled + 8, f) : 0, f);
  let wave = null, flood = 0, front = -90;
  if (k === 'hook') wave = { on: 1, x: XH(hg(f)), H: 8.2, t: f, lip: 1.15 };
  if (k === 'crest') wave = { on: 1, x: -33.6 - 0.04 * (f - s[0]), H: 7.8, t: f, lip: 1.25 };
  if (k === 'rise') wave = { on: 1, x: XR(f), H: 3.5 + 4.1 * sm(s[0] - 6, s[1], f), t: f, lip: 0.6 + 0.5 * sm(s[0], s[1], f) };
  if (k === 'height') wave = { on: 1, x: -6.8 - 0.05 * (f - s[0]), H: 7.6, t: f, lip: 1.1 };
  if (k === 'chase') wave = { on: 1, x: XC(f), H: 6.4, t: f, lip: 1.0 };
  if (k === 'smash') wave = { on: 1, x: XS(f), H: 5.6, t: f, lip: 0.9 };
  if (k === 'burst') { const t = sm(B.burst + 4, s[1] + 6, f); if (t > 0) wave = { on: 1, x: 10.5 - 6 * t, H: 1 + 5 * t, t: f, lip: 0.5 }; }
  if (k === 'horse') { flood = 0.25 + 0.7 * sm(s[0] - 4, B.killed, f); }
  if (k === 'quiet') flood = 0.55;
  M.setWave(wave); M.setFlood(flood, front, f);
}

// ---------- actors
const P = (f, o, seed, pos, opts = {}, extra = {}) => person(f, o, seed, pos, opts, extra);
const DRIP = (f, pos, opts = {}, extra = {}) => person(f, 'DRIP', 5, pos, { t: f, pose: 'stand', expr: 'smile', ...opts }, { s: 0.3, ...extra });
const HORSE = (f, pos, expr, extra = {}) => ({ o: 'HORSE', pos, roll: 0, s: 0.95, opts: { expr, tap: 0, blink: 0, headTilt: Math.round(4 * Math.sin(f * 0.3)), tail: Math.round(Math.sin(f * 0.2) * 10) / 10, look: 0, bob: 0 }, ...extra });
const RUN = (f, o, seed, pos, expr, sp = 0.09) => runner(f, o, seed, pos, expr, sp);
export function actorsAt(f) {
  const s = segAt(f), k = actOf(s), A = [];
  if (k === 'hook') { const g = hg(f), x = XH(g);
    A.push(RUN(f, 'ML_WORKER', 31, SA(x - 5.5 - 0.06 * (g + 60), 0, -1.2), 'shock')); A.push(RUN(f, 'ML_NEWSBOY', 33, SA(x - 7.5 - 0.07 * (g + 60), 0, 1.0), 'shock', 0.11));
    A.push(DRIP(f, SA(x + 1.1, 8.5, 0.4), { expr: 'shock', pose: 'cheer' }, { s: 0.42 })); }
  if (k === 'crest') { const x = -33.6 - 0.04 * (f - s[0]); A.push(DRIP(f, SA(x + 1.0, 8.05, 0.2), { expr: f < B.molasses ? 'shock' : 'dazed', pose: 'cheer' }, { s: 0.5 })); }
  if (k === 'date') { A.push(P(f, 'ML_NEWSBOY', 33, SA(-24.5, 0.16, 4.0), { expr: f < B.fifteenth ? 'grin' : 'smile', prop: 'newspaper', view: '34R' }, { s: 0.8 }));
    A.push(P(f, 'ML_WORKER', 31, SA(-18.5, 0.16, -5.6), { expr: 'smile', view: '34L' })); A.push(HORSE(f, SA(-13.3, 0, 2.6), 'smug')); }
  if (k === 'tank') A.push(P(f, 'ML_BOSS', 41, SA(9.5, 0.16, -5.6), { expr: 'smug', view: '34L' }));
  if (k === 'top') A.push(DRIP(f, SA(16.6, 15.0, -8.3), { expr: f < B.gallons + 10 ? 'smile' : 'proud', pose: 'wave' }, { s: 0.3 }));
  if (k === 'leak') A.push(DRIP(f, SA(19.3, 0.2, -5.6), { expr: f < B.badly ? 'worried' : 'shock', pose: f < B.badly ? 'point' : 'cover' }, { s: 0.36 }));
  if (k === 'paint' || k === 'boss') { A.push(P(f, 'ML_PAINTER', 51, SA(19.3, 4.88, -5.8), { expr: k === 'paint' ? 'determined' : 'nervous', prop: 'brush', view: '34L' }, { roll: 0.05 * Math.sin(f * 0.4) }));
    if (k === 'boss') { A.push(P(f, 'ML_BOSS', 41, SA(17.1, 0.16, -4.4), { expr: f < B.drips ? 'smug' : 'grin', view: '34L' })); A.push(DRIP(f, SA(18.6, 0.16, -5.2), { expr: 'worried', pose: 'cover' }, { s: 0.3 })); } }
  if (k === 'burst') A.push(DRIP(f, SA(5.2, 0.16, 2.4), { expr: f < B.burst ? 'worried' : 'shock', pose: f < B.burst ? 'stand' : 'cheer' }, { s: 0.34 }));
  if (k === 'rise') { A.push(P(f, 'ML_WORKER', 31, SA(-14.5, 0, 0.8), { expr: 'shock', view: '34L' })); A.push(P(f, 'ML_NEWSBOY', 33, SA(-16.5, 0, 2.6), { expr: 'shock', prop: 'newspaper', view: '34L' }, { s: 0.8 })); }
  if (k === 'chase') { const x = XC(f); A.push(RUN(f, 'ML_WORKER', 31, SA(x - (s[2] === 'run' ? 4.2 : 3.4), 0, s[2] === 'run' ? 0.2 : 1.4), 'shock', 0.12)); }
  if (k === 'horse') A.push(HORSE(f, SA(-13.3, 0, 2.6), 'wide')), A.push(DRIP(f, SA(-15.6, 1.45, 3.3), { expr: 'shock', pose: 'cover' }, { s: 0.28 }));
  if (k === 'quiet') { A.push(P(f, 'ML_SAILOR', 61, SA(-17, 0, 1.2), { expr: 'sad', view: '34L' })); A.push(P(f, 'ML_WORKER', 31, SA(-19.5, 0, -2.2), { expr: 'sad', view: '34R' })); }
  if (k === 'blame') { A.push(P(f, 'ML_LAWYER', 71, CT(-2.2, 0, -2.1), { expr: f < B.anarchists ? 'determined' : 'angry', view: '34L', point: f >= B.blamed - 4 ? 1 : undefined }));
    A.push(P(f, 'ML_BOSS', 41, CT(-1.6, 0, -0.4), { expr: 'smug', view: '34L' })); }
  if (k === 'judge') A.push(P(f, 'ML_JUDGE', 81, CT(0, 0.6, -6.2), { expr: f < B.found ? 'thoughtful' : 'determined', prop: 'mallet' }));
  if (k === 'unsafe') A.push(P(f, 'ML_JUDGE', 81, CT(3.3, 0, -3.0), { expr: f < B.unsafe ? 'thoughtful' : 'determined', view: '34R', point: f >= B.unsafe - 6 ? 1 : undefined }));
  if (k === 'decades') A.push(P(f, 'ML_LOCAL', 91, SA(-24, 0.16, -5.8), { expr: 'smile', prop: 'fan', view: '34R' }));
  if (k === 'sniff') { A.push(P(f, 'ML_NONNA', 93, SA(-19.6, 0.16, -6.2), { expr: f < B.smelled ? 'smile' : 'dreamy', view: '34R' })); A.push(P(f, 'ML_LOCAL', 91, SA(-17.8, 0.16, -5.9), { expr: f < B.smelled ? 'smile' : 'amused', prop: 'fan', view: '34L' })); }
  if (k === 'scent') A.push(DRIP(f, SA(-13, 0.02, -0.8), { expr: 'love', pose: 'cheer' }, { s: 0.34 }));
  return A;
}

// ---------- effects (screen-pinned boards / stamps / bursts)
const ASP = 1080 / 1920; let CURF = 0, CURK = 'hook';
function SB(k0, x, y, z) { const k = CURK, c = cam(k, CURF), n = (v) => { const l = Math.hypot(...v); return v.map((u) => u / l); }, fw = n([c.l[0] - c.p[0], c.l[1] - c.p[1], c.l[2] - c.p[2]]), r = n([-fw[2], 0, fw[0]]), u = [r[1] * fw[2] - r[2] * fw[1], r[2] * fw[0] - r[0] * fw[2], r[0] * fw[1] - r[1] * fw[0]], t = Math.tan(c.fov * Math.PI / 360);
  return [0, 1, 2].map((i) => c.p[i] + fw[i] * z + r[i] * x * t * ASP * z + u[i] * y * t * z); }
const SWD = (k, w, z) => 2 * w * z * Math.tan(cam(CURK, CURF).fov * Math.PI / 360) * ASP;
const board = (f, f0, lines, pos, size, F2, f1 = 1e9) => { if (f > f0 && f < f1) F2.push({ fx: 'board', lines, pos, size: size * back(f0, f0 + 12, f) }); };
const sboard = (f, f0, lines, x, y, z, w, F2, f1) => board(f, f0, lines, SB(0, x, y, z), SWD(0, w, z), F2, f1);
const sburst = (f, f0, x, y, z, w, F2, col = '#ffd080', n = 12) => { if (f >= f0 && f < f0 + n) F2.push({ fx: 'burst', t: (f - f0) / n, pos: SB(0, x, y, z * 1.1), size: SWD(0, w, z * 1.1), col, rays: 10 }); };
const stars = (f, f0, x, y, z, w, F2, per = 30) => { if (f >= f0) F2.push({ fx: 'stars', t: ((f - f0) / per) % 1, pos: SB(0, x, y, z), size: SWD(0, w, z) * back(f0, f0 + 10, f) }); };
const stamp = (f, f0, lines, x, y, z, w, F2, f1 = 1e9) => { if (f > f0 && f < f1) { const t = Math.min(1, (f - f0) / 5); F2.push({ fx: 'rstamp', lines, pos: SB(0, x, y, z), size: SWD(0, w, z) * (1.6 - 0.6 * t * t), op: Math.min(1, t * 2) }); } };
export function fxAt(f) {
  const s = segAt(f), k = actOf(s), F2 = []; CURF = f; CURK = s[2];
  /* frame 0 already shows the twist card (full size at frame 0); hook2 replays it so the loop is seamless */
  if (k === 'hook') F2.push({ fx: 'board', lines: ['BOSTON DROWNED', 'IN MOLASSES'], pos: SB(0, 0.0, 0.64, 2), size: SWD(0, 0.62, 2) });
  if (k === 'crest') { stamp(f, B.molasses, ['MOLASSES!'], 0.0, 0.64, 2.4, 0.44, F2); sburst(f, B.molasses, 0.0, 0.3, 2.4, 0.5, F2); }
  if (k === 'date') stamp(f, B.january + 2, ['JAN 15, 1919'], 0.0, 0.62, 3, 0.48, F2);
  if (k === 'crane') sboard(f, B.nineteen2 + 4, ['BOSTON', 'NORTH END'], 0.0, 0.66, 3, 0.44, F2);
  if (k === 'tank') { sboard(f, B.giant, ['A GIANT TANK'], 0.0, 0.66, 3, 0.46, F2, B.north - 2); sboard(f, B.north - 2, ['50 FT TALL', '90 FT WIDE'], 0.0, 0.66, 3, 0.44, F2); }
  if (k === 'climb') stamp(f, B.million, ['2.3 MILLION', 'GALLONS'], 0.0, 0.62, 3, 0.5, F2);
  if (k === 'top') sboard(f, s[0] + 2, ['...OF MOLASSES'], 0.0, 0.66, 3, 0.44, F2);
  if (k === 'leak') stamp(f, B.leaked + 2, ['LEAKING!'], 0.0, 0.62, 2.4, 0.42, F2);
  if (k === 'paint') stamp(f, B.brown, ['PAINTED BROWN'], 0.0, 0.62, 2.4, 0.5, F2);
  if (k === 'boss') sboard(f, B.hide, ['...TO HIDE', 'THE LEAKS'], 0.0, 0.66, 2.4, 0.44, F2);
  if (k === 'clock') { sboard(f, s[0] + 2, ['JUST AFTER', 'NOON'], 0.0, -0.5, 3, 0.4, F2); }
  if (k === 'burst') { stamp(f, B.burst, ['BURST!'], 0.0, 0.62, 3, 0.4, F2); sburst(f, B.burst, 0.1, 0.1, 3, 0.7, F2, '#ffb060', 14); }
  if (k === 'rise') sboard(f, B.reportedly - 2, ['REPORTEDLY'], 0.0, 0.66, 3, 0.4, F2);
  if (k === 'height') { stamp(f, B.twentyfive, ['UP TO 25 FT'], 0.0, 0.62, 3, 0.48, F2); }
  if (k === 'chase') { if (s[2] === 'chase') { stamp(f, B.thirtyfive, ['35 MPH!'], 0.0, 0.62, 3, 0.4, F2); sburst(f, B.thirtyfive, 0.0, 0.25, 3, 0.45, F2); } else sboard(f, s[0], ['35 MPH'], 0.0, 0.66, 3, 0.36, F2); }
  if (k === 'smash') stamp(f, B.smashed + 4, ['SMASHED!'], 0.0, 0.62, 3, 0.44, F2);
  if (k === 'horse') stamp(f, B.horses, ['STUCK!'], 0.0, 0.62, 3, 0.34, F2);
  if (k === 'quiet') { sboard(f, B.twentyone - 2, ['21 PEOPLE KILLED', '~150 INJURED'], 0.0, 0.64, 3, 0.56, F2); }
  if (k === 'blame') stamp(f, B.anarchists, ['"ANARCHISTS!"'], 0.0, 0.62, 2.4, 0.5, F2);
  if (k === 'judge') sboard(f, B.court - 2, ['THE COURT\'S', 'AUDITOR'], 0.0, 0.66, 2.4, 0.44, F2);
  if (k === 'unsafe') { stamp(f, B.unsafe, ['TANK UNSAFE'], 0.0, 0.0, 2.4, 0.5, F2); sburst(f, B.unsafe, 0.0, 0.0, 2.4, 0.5, F2, '#ff8a6a'); }
  if (k === 'decades') sboard(f, B.decades - 2, ['DECADES LATER...'], 0.0, 0.66, 3, 0.5, F2);
  if (k === 'sniff') { sboard(f, B.smelled - 2, ['LOCALS SAID...'], 0.0, 0.66, 2.4, 0.42, F2); stars(f, B.smelled + 2, 0.0, 0.15, 2.4, 0.4, F2, 26); }
  if (k === 'scent') { stamp(f, B.sweet, ['IT STILL', 'SMELLED SWEET'], 0.0, 0.62, 3, 0.5, F2, B.hot - 1); sboard(f, B.hot - 1, ['ON HOT DAYS'], 0.0, 0.66, 3, 0.4, F2); stars(f, B.sweet + 2, -0.35, -0.1, 3, 0.35, F2, 24); stars(f, B.sweet + 10, 0.35, 0.15, 3, 0.3, F2, 28); }
  return F2;
}
