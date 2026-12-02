// [GS-story] "The Great Stink of London, summer 1858" timeline (frames from gs_beats.js, generated from work/words.json).
// Sets: gs_sets.js (river / chamber / tunnel / works / office) through setAt. Pattern: story_velcro.js (slow push per shot, zoom-through whips on
// cuts, screen-pinned boards / bursts / stamps, punch-ins on beats). The motif is WHIFF, the living stink cloud: it rises off the cooking
// river, sneaks into Parliament past the soaked curtains, and gets flushed out by the tunnels that are still working today.
import * as S from './story.js';
import { B, NF as NF0 } from './gs_beats.js';
import { TUN } from './gs_sets.js';
const { sm, eo, back, add3, dist, person } = S;

// [GS-35s] 35-40 s loop format: [f0, f1, camera id, set mood, actors/world id (defaults to the camera id)]. A new angle every 1-2 s.
// Frame 0 = the payoff (Parliament + the stinking Thames + WHIFF + the title card); the last shot (hook2) moves back into that exact framing
// so the rewatch loops ("All because one hot summer..." -> "London smelled so bad...").
const SH = [
  [0, B.sewer, 'hook', 'riverHot'],                         // London smelled so bad, it got a
  [B.sewer, B.still, 'tease', 'tunnelNow'],                  // sewer system that's
  [B.still, B.summer, 'tease2', 'tunnelNow', 'tease'],       // still working today.
  [B.summer, B.thames, 'heat', 'riverHot'],                  // Summer, 1858.
  [B.thames, B.open, 'water', 'riverHot'],                   // The Thames was basically
  [B.open, B.heatwave, 'sewer', 'riverHot', 'water'],        // an open sewer,
  [B.heatwave, B.mps, 'cook', 'riverHot'],                   // and a heatwave cooked it.
  [B.mps, B.they, 'parl', 'riverHot'],                       // MPs sat right on the river.
  [B.they, B.chloride, 'curtain', 'chamber'],                // They reportedly soaked the curtains
  [B.chloride, B.didnt, 'lime', 'chamber'],                  // in chloride of lime.
  [B.didnt, B.they2, 'nohelp', 'chamber'],                   // Didn't help.
  [B.they2, B.moving, 'leave', 'riverDusk'],                 // They even talked about
  [B.moving, B.so2, 'leave2', 'riverDusk', 'leave'],         // moving out of London.
  [B.so2, B.parliament, 'fast', 'chamber'],                  // So, for once,
  [B.parliament, B.funding, 'fast2', 'chamber', 'fast'],     // Parliament moved fast:
  [B.funding, B.engineer, 'days', 'chamber'],                // funding passed in about eighteen days.
  [B.engineer, B.eightytwo, 'baz', 'works'],                 // Engineer Joseph Bazalgette built new embankments,
  [B.eightytwo, B.giant, 'map', 'office'],                   // eighty-two miles of
  [B.giant, B.over, 'giant', 'tunnelOld'],                   // giant intercepting sewers,
  [B.over, B.miles2, 'map2', 'office', 'map'],               // and over eleven hundred
  [B.miles2, B.he, 'map3', 'office', 'map'],                 // miles of street sewers.
  [B.he, B.bigger, 'big', 'tunnelOld'],                      // He reportedly made them
  [B.bigger, B.just, 'big2', 'tunnelOld', 'big'],            // bigger than needed,
  [B.just, B.good, 'case', 'tunnelOld', 'big'],              // just in case.
  [B.good, B.theyre, 'now', 'tunnelNow'],                    // Good call:
  [B.theyre, B.all, 'now2', 'tunnelNow', 'now'],             // they're still in use today.
  [B.all, NF0, 'hook2', 'riverHot', 'hook'],                 // All because one hot summer... (loops back to frame 0)
];
export const NF = NF0;
const segAt = (f) => SH.find((s) => f >= s[0] && f < s[1]) || SH[SH.length - 1];
const actOf = (s) => s[4] || s[2];
export function shotAt(f) { const s = segAt(f); return { id: SH.indexOf(s) + 1, f0: s[0], f1: s[1], light: 'day', kind: actOf(s) }; }
export const roomAt = () => null;
export const lightFor = () => S.LIGHTS_.office;
export const TALKER = {};
export const setAt = (f) => ['gs', segAt(f)[3]];
export const SHOTS = SH;

// ---------- places (set-local -> world)
const O = { river: [-176000, 0, 0], chamber: [-176000, 0, 800], tunnel: [-176000, 0, 1600], works: [-178500, 0, 0], office: [-178500, 0, 800] };
const at = (o) => (x, y, z) => [x + o[0], y + o[1], z + o[2]];
const RV = at(O.river), CH = at(O.chamber), TN = at(O.tunnel), WK = at(O.works), OF = at(O.office);
const FL = TUN.FLOOR;

// ---------- cameras
const C = (p, l, fov, cInf, fp) => ({ p, l, fov, cInf, fp: fp || l });
const V = {
  hook: C(RV(0.35, 1.5, 3.0), RV(2.5, 6.6, -60), 46, 1.3, RV(-0.4, 1.0, 0.6)),
  tease: C(TN(0.2, 1.3, 3.2), TN(-0.2, 1.4, -12), 56, 1.4, TN(0, 1.2, -3)),
  tease2: C(TN(-0.35, 0.75, 0.6), TN(0.1, 0.5, -10), 50, 1.6, TN(-0.3, 0.4, -2)),
  heat: C(RV(-1.2, 1.3, 2.9), RV(14, 13, -40), 48, 1.0, RV(1.6, 1.2, -2)),
  water: C(RV(-1.8, 0.75, 1.2), RV(1.5, 0.2, -6), 50, 1.6, RV(-0.5, 0.2, -3.4)),
  sewer: C(RV(2.4, 1.0, 0.2), RV(-0.8, 0.0, -4), 46, 1.7, RV(1.6, 0.1, -2.4)),
  cook: C(RV(0.2, 0.55, 0.6), RV(-0.5, 0.25, -4.5), 52, 1.6, RV(-0.3, 0.2, -3.0)),
  parl: C(RV(-3.2, 2.2, 3.2), RV(1, 6, -60), 42, 0.9, RV(-1, 2, -8)),
  curtain: C(CH(0.6, 1.5, -3.4), CH(-0.9, 2.5, -9), 56, 1.4, CH(-0.6, 1.4, -7.6)),
  lime: C(CH(-0.2, 1.4, -5.8), CH(-1.0, 1.2, -9), 52, 1.6, CH(-0.9, 0.6, -8.3)),
  nohelp: C(CH(0, 1.75, 3.4), CH(0, 1.45, -6), 50, 1.3, CH(0, 1.4, -0.8)),
  leave: C(RV(-5.5, 2.4, 9.5), RV(1, 2, 3), 44, 1.2, RV(-1.5, 2, 5.5)),
  leave2: C(RV(1.4, 2.6, 11.8), RV(2.4, 2.9, 4.2), 42, 1.4, RV(2.4, 3.0, 4.6)),
  fast: C(CH(1.8, 2.2, 2.4), CH(-0.6, 1.4, -6), 50, 1.3, CH(0, 1.4, -2.5)),
  fast2: C(CH(0.9, 1.4, 0.4), CH(0.15, 1.7, -6), 46, 1.5, CH(0.4, 1.5, -3.6)),
  days: C(CH(2.6, 2.1, -4.9), CH(3.8, 2.0, -9), 42, 1.6, CH(3.9, 2.0, -9)),
  baz: C(WK(2.4, 1.6, 9.8), WK(-0.6, 1.4, 0), 46, 1.2, WK(1.2, 1.4, 5.6)),
  map: C(OF(-1.2, 1.9, 0.7), OF(-1.2, 1.85, -3.4), 50, 1.6, OF(-1.2, 1.85, -3.4)),
  giant: C(TN(0.5, 0.9, 4.5), TN(-0.1, 2.0, -12), 58, 1.2, TN(0, 1.4, -4)),
  big: C(TN(0.35, 0.65, 1.2), TN(-0.1, 2.3, -6), 56, 1.5, TN(0, 1.5, -1.8)),
  big2: C(TN(0, 1.5, 8.5), TN(0, 1.6, -8), 52, 1.1, TN(0, 1.4, -1.8)),
  case: C(TN(0.15, 1.6, 0.4), TN(-0.1, 1.55, -2), 40, 2.0, TN(-0.05, 1.55, -1.8)),
  now: C(TN(-0.6, 1.0, 2.0), TN(0.5, 1.8, -10), 56, 1.3, TN(0, 1.2, -2.5)),
  now2: C(TN(-0.45, 1.7, 4.0), TN(0.1, 1.3, -14), 50, 1.2, TN(0, 1.2, -2)),
};
V.map2 = V.map; V.map3 = C(OF(0.7, 1.7, -0.6), OF(0.6, 1.8, -3.4), 46, 1.8, OF(0.6, 1.8, -3.4));
V.hook2 = C(RV(-1.4, 0.9, 1.9), RV(1, 4.5, -60), 54, 1.3, RV(-0.4, 1.0, 0.6));
const push = (v, k, f0, f1, f) => { const t = sm(f0, f1, f); const d = [v.l[0] - v.p[0], v.l[1] - v.p[1], v.l[2] - v.p[2]], L = Math.hypot(...d), kk = Math.sign(k) * Math.min(Math.abs(k) * L, 1.6) / L; return { ...v, p: add3(v.p, d.map((x) => x * kk * t)) }; };
const PUSH = { hook: 0.03, tease: 0.25, tease2: 0.12, heat: 0.04, water: 0.12, sewer: 0.1, cook: 0.1, parl: 0.03, curtain: 0.12, lime: 0.12, nohelp: 0.1, leave: 0.06, leave2: 0.1, fast: 0.1, fast2: 0.1, days: 0.1, baz: 0.06, map: 0.1, map2: 0.12, map3: 0.1, giant: 0.2, big: 0.08, big2: -0.1, case: 0.06, now: 0.15, now2: 0.15, hook2: 0 };
const lerp3 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
function cam(k, f) {
  const s = segAt(f); let c = push(V[k] || V.hook, PUSH[k] ?? 0.08, s[0], s[1], f);
  const punch = (f0, f1, a) => { const t = eo(f0, f1, f); c = { ...c, fov: c.fov * (1 - a * t) }; };
  const kick = (f0, a) => { const t = Math.sin(Math.PI * Math.min(1, Math.max(0, (f - f0) / 6))) * a; c = { ...c, l: add3(c.l, [0, t, 0]) }; };
  const shake = (f0, f1, a) => { if (f < f0 || f > f1) return; const k2 = a * (1 - (f - f0) / (f1 - f0)); c = { ...c, l: add3(c.l, [Math.sin(f * 2.3) * k2, Math.cos(f * 3.1) * k2, 0]) }; };
  const look = (d, f0, f1, fd) => { const t = sm(f0, f1, f); c = { ...c, l: add3(c.l, d.map((x) => x * t)), fp: add3(c.fp, (fd || d).map((x) => x * t)) }; };
  const move = (p, l, f0, f1, fov, fp) => { const t = sm(f0, f1, f); c = { ...c, p: lerp3(c.p, p, t), l: lerp3(c.l, l, t), fp: lerp3(c.fp, fp || l, t), fov: fov ? c.fov + (fov - c.fov) * t : c.fov }; };
  if (k === 'hook') { punch(B.smelled, B.smelled + 6, 0.05); punch(B.bad, B.bad + 6, 0.06); kick(B.bad, 0.1); shake(B.bad + 2, B.bad + 12, 0.06); }
  if (k === 'hook2') { const t = sm(s[0], s[1] - 3, f), h = V.hook; c = { ...c, p: lerp3(c.p, h.p, t), l: lerp3(c.l, h.l, t), fp: lerp3(c.fp, h.fp, t), fov: c.fov + (h.fov - c.fov) * t }; punch(B.hot, B.hot + 6, 0.04 * (1 - t)); }
  if (k === 'tease') { punch(B.system, B.system + 6, 0.06); c = { ...c, roll: 0.03 * Math.sin(f * 0.05) }; }
  if (k === 'tease2') { punch(B.working, B.working + 6, 0.06); punch(B.today, B.today + 6, 0.12); kick(B.today, 0.05); }
  if (k === 'heat') { look([0, 0, 0], s[0], s[1]); punch(B.eighteen, B.eighteen + 6, 0.06); punch(B.fifty, B.fifty + 6, 0.1); shake(B.fifty + 2, B.fifty + 12, 0.15); }
  if (k === 'water') { c = { ...c, roll: 0.03 * Math.sin(f * 0.06) }; punch(B.basically, B.basically + 6, 0.06); }
  if (k === 'sewer') { punch(B.sewer2, B.sewer2 + 6, 0.14); kick(B.sewer2, 0.06); }
  if (k === 'cook') { punch(B.cooked, B.cooked + 6, 0.12); shake(B.cooked + 2, B.cooked + 14, 0.05); }
  if (k === 'parl') { move(RV(-2.2, 2.6, 1.6), RV(1, 7, -60), s[0], s[1], 38, RV(-1, 2, -8)); punch(B.mps, B.mps + 6, 0.05); punch(B.river, B.river + 6, 0.08); }
  if (k === 'curtain') { punch(B.reportedly, B.reportedly + 6, 0.04); punch(B.soaked, B.soaked + 6, 0.08); look([0, 0.6, 0], B.soaked + 4, B.curtains + 4, [-0.4, 1.8, -0.8]); punch(B.curtains, B.curtains + 6, 0.08); }
  if (k === 'lime') { look([-0.2, 1.7, 0], B.lime - 2, B.didnt, [-0.2, 2.2, -0.4]); punch(B.lime, B.lime + 6, 0.12); kick(B.lime, 0.05); }
  if (k === 'nohelp') { punch(B.didnt, B.didnt + 6, 0.08); punch(B.help, B.help + 6, 0.14); shake(B.help + 2, B.help + 12, 0.06); }
  if (k === 'leave') { const x = -2.3 + 3.4 * sm(B.they2, B.so2, f); c = { ...c, p: RV(x + 0.9, 2.0, 10.6), l: RV(x, 1.9, 5.4), fp: RV(x, 1.9, 5.4) }; punch(B.talked, B.talked + 6, 0.06); }
  if (k === 'leave2') { punch(B.out, B.out + 6, 0.08); look([0, -0.45, 0], B.out, B.london2, [0, -0.45, 0]); punch(B.london2, B.london2 + 6, 0.12); kick(B.london2, 0.06); }
  if (k === 'fast') { punch(B.once, B.once + 6, 0.08); c = { ...c, roll: -0.02 * sm(s[0], s[1], f) }; }
  if (k === 'fast2') { punch(B.moved, B.moved + 5, 0.08); punch(B.fast, B.fast + 4, 0.2); kick(B.fast, 0.08); shake(B.fast + 2, B.fast + 12, 0.06); }
  if (k === 'days') { punch(B.passed, B.passed + 6, 0.05); punch(B.eighteen2, B.eighteen2 + 6, 0.1); punch(B.days, B.days + 6, 0.14); kick(B.days, 0.05); }
  if (k === 'baz') { punch(B.baz, B.baz + 6, 0.1); move(WK(3.6, 2.4, 11.5), WK(-0.5, 2.0, -2), B.built - 4, B.eightytwo, 48, WK(1.0, 1.6, 4)); punch(B.embank, B.embank + 6, 0.08); }
  if (k === 'map') { const t = sm(B.eightytwo - 4, B.giant - 2, f); c = { ...c, p: add3(c.p, [2.2 * t, 0, 0]), l: add3(c.l, [2.2 * t, 0, 0]), fp: add3(c.fp, [2.2 * t, 0, 0]) }; punch(B.eightytwo, B.eightytwo + 6, 0.1); }
  if (k === 'map2') { const t = sm(s[0], s[1], f); c = { ...c, p: add3(c.p, [1.4 * t, 0.15 * t, 0.6 * t]), l: add3(c.l, [1.4 * t, 0, 0]), fp: add3(c.fp, [1.4 * t, 0, 0]) }; punch(B.eleven, B.eleven + 6, 0.06); punch(B.hundred, B.hundred + 6, 0.1); }
  if (k === 'map3') { punch(B.street, B.street + 6, 0.08); punch(B.sewers2, B.sewers2 + 6, 0.1); }
  if (k === 'giant') { punch(B.intercepting, B.intercepting + 6, 0.06); punch(B.sewers, B.sewers + 6, 0.1); }
  if (k === 'big') { punch(B.reportedly2, B.reportedly2 + 6, 0.04); punch(B.made, B.made + 6, 0.06); }
  if (k === 'big2') { punch(B.bigger, B.bigger + 6, 0.06); punch(B.needed, B.needed + 6, 0.08); }
  if (k === 'case') { punch(B.just, B.just + 6, 0.06); punch(B.case, B.case + 6, 0.14); kick(B.case, 0.03); }
  if (k === 'now') { punch(B.good, B.good + 6, 0.06); punch(B.call, B.call + 6, 0.1); c = { ...c, roll: 0.03 * Math.sin(f * 0.07) }; }
  if (k === 'now2') { punch(B.still2, B.still2 + 6, 0.06); punch(B.use, B.use + 6, 0.06); punch(B.today2, B.today2 + 6, 0.12); kick(B.today2, 0.05); }
  return c;
}
const HARD = new Set([B.still, B.open, B.moving, B.parliament, B.bigger, B.just, B.theyre, B.miles2]);  /* same-set angle changes: hard cuts */
const CUTS = SH.slice(1).map((s) => s[0]).filter((g) => !HARD.has(g));
export function camAt(f) {
  const s = segAt(f), c = { ...cam(s[2], f) };
  for (const g of CUTS) { const d = f - g; if (d >= -4 && d < 4) { const k = d < 0 ? (d + 5) / 5 : (4 - d) / 5; c.fov *= d < 0 ? 1 - 0.3 * k * k : 1 + 0.26 * k * k; c.whip = true; } }
  c.fp = c.fp || c.l; c.focus = dist(c.p, c.fp); c.shadowAt = c.fp; return c;
}
export function gradeAt(f) {
  // no long white flashes: a 2-frame pop on the big beats only
  let flash = 0;
  for (const [c, a] of [[B.bad, 0.16], [B.today, 0.12], [B.fast, 0.14], [B.days, 0.12], [B.case, 0.12]]) if (f >= c && f < c + 2) flash = Math.max(flash, a * (1 - (f - c) / 2));
  return { flash, look: 'office' };
}

// ---------- world state
const hg = (f) => (f >= B.all ? f - NF0 : f);   // the last shot replays the hook's pre-roll: its last frame runs straight into frame 0
export function worldAt(f, w) {
  const s = segAt(f), k = actOf(s);
  for (const n of ['road', 'stadium', 'office', 'car']) if (w[n]) w[n].visible = false;
  w.dc.visible = false; w.curRoom = null; w.rooms.show(w, null);
  const G = w.gs; if (!G) return;
  // river: the fume level climbs with the heat; bubbles when it "cooks"
  if (k === 'hook') G.setFume(1), G.setBoil(0.7);
  else if (k === 'heat') G.setFume(0.4 + 0.4 * sm(s[0], s[1], f)), G.setBoil(0.2);
  else if (k === 'water') G.setFume(0.7), G.setBoil(0.3);
  else if (k === 'cook') G.setFume(0.8 + 0.2 * sm(B.cooked, s[1], f)), G.setBoil(0.4 + 0.6 * sm(B.heatwave, B.cooked + 4, f));
  else if (k === 'parl') G.setFume(1), G.setBoil(0.6);
  else if (k === 'leave') G.setFume(0.6), G.setBoil(0.2);
  else if (k === 'curtain' || k === 'lime' || k === 'nohelp') G.setFume(0, k === 'nohelp' ? 1 : 0.4 + 0.6 * sm(B.chloride, B.didnt, f));
  else if (k === 'fast' || k === 'days') G.setFume(0, 0.5);
  else G.setFume(0, 0);
  G.setWet(k === 'curtain' ? sm(B.soaked, B.curtains + 8, f) : k === 'lime' || k === 'nohelp' || k === 'fast' || k === 'days' ? 1 : 0);
  G.setDate(k === 'days' ? sm(B.passed, B.days + 2, f) : 0);
  G.setSign(k === 'leave' ? 1 : 0);
  G.setWall(k === 'baz' ? 0.25 + 0.75 * sm(B.built, B.embank + 14, f) : 0.6);
  G.setMap(k === 'map' && s[2] === 'map' ? 0.12 + 0.88 * sm(B.eightytwo - 4, B.giant - 2, f) : 1, s[2] === 'map2' ? 0.05 + 0.55 * sm(B.over, B.miles2, f) : s[2] === 'map3' ? 0.6 + 0.4 * sm(B.miles2, B.sewers2 + 4, f) : 0);
}

// ---------- actors
const P = (f, o, seed, pos, opts = {}, extra = {}) => person(f, o, seed, pos, opts, extra);
const WHIFF = (f, pos, opts = {}, extra = {}) => person(f, 'WHIFF', 5, pos, { t: f, pose: 'float', expr: 'smug', ...opts }, { s: 0.7, ...extra });
const wav = (f, i = 0, a = 0.4) => S.q(0.55 + a * Math.sin(f * 0.42 + i), 0.1);
export function actorsAt(f) {
  const s = segAt(f), k = actOf(s), A = [];
  if (k === 'hook') { const g = hg(f), bob = 0.05 * Math.sin(g * 0.08);
    A.push(WHIFF(f, RV(0.05, 0.2 + bob, 0.45), { expr: g < B.bad ? 'smug' : 'happy', pose: g < B.bad ? 'float' : 'cheer', puff: 0.3 + 0.3 * sm(B.bad - 4, B.bad + 4, g) }, { s: 0.9 })); }
  if (k === 'heat') A.push(WHIFF(f, RV(1.6, 0.6, -2.0), { expr: 'love', pose: 'cheer', puff: sm(s[0], s[1], f) }, { s: 0.8 + 0.3 * sm(s[0], s[1], f) }));
  if (k === 'water') { const rise = sm(B.basically - 6, B.sewer2, f); A.push(WHIFF(f, RV(-0.4, -0.9 + 1.0 * rise, -3.8), { expr: f < B.sewer2 ? 'sly' : 'smug', pose: f < B.sewer2 ? 'sneak' : 'cheer' }, { s: 0.75 })); }
  if (k === 'cook') A.push(WHIFF(f, RV(-0.2, 0.05, -3.8), { expr: f < B.cooked ? 'happy' : 'love', pose: 'cheer', puff: 0.2 + 0.8 * sm(B.heatwave, B.cooked + 6, f) }, { s: 0.65 + 0.25 * sm(B.heatwave, B.cooked + 6, f) }));
  if (k === 'parl') { const t = sm(s[0], s[1], f); A.push(WHIFF(f, RV(-2.4 + 2.2 * t, 0.9 + 0.5 * t, -1.5 - 6 * t), { expr: 'sly', pose: 'point', flip: false }, { s: 0.8 })); }
  if (k === 'curtain') { A.push(P(f, 'GS_CLERK', 31, CH(-0.45, 0, -7.6), { expr: f < B.curtains ? 'determined' : 'nervous', view: '34L', prop: 'bucket' }));
    A.push(P(f, 'GS_MP1', 41, CH(0.9, 0, -6.4), { expr: 'pained', view: '34L', prop: 'hanky', cheer: f >= B.soaked ? wav(f, 1, 0.3) : undefined })); }
  if (k === 'lime') { A.push(WHIFF(f, CH(-1.25, 1.7 + 0.5 * sm(B.lime - 4, B.didnt, f), -8.5), { expr: f < B.lime ? 'sly' : 'smug', pose: f < B.lime ? 'sneak' : 'shrug' }, { s: 0.5 })); }
  if (k === 'nohelp') { A.push(P(f, 'GS_MP1', 41, CH(-0.62, 0, -0.8), { expr: 'pained', view: '34R', prop: 'hanky', cheer: wav(f, 0, 0.35) }));
    A.push(P(f, 'GS_MP2', 42, CH(0.62, 0, -0.6), { expr: f < B.help ? 'shock' : 'dazed', view: '34L' }, { roll: f >= B.help ? 0.06 * sm(B.help, B.help + 10, f) : 0 }));
    A.push(P(f, 'GS_MP3', 43, CH(0.15, 0, -6.2), { expr: 'nervous', view: 'front', prop: 'hanky', hankyCol: '#f0e0a0' }));
    A.push(WHIFF(f, CH(-0.05, 1.2, -3.4), { expr: 'happy', pose: 'cheer' }, { s: 0.6 })); }
  if (k === 'leave') { const t = sm(B.they2, B.so2, f), walk = (x0) => RV(x0 + 3.4 * t, 1.2, 5.4);
    A.push(P(f, 'GS_MP1', 41, walk(-3.0), { expr: 'nervous', view: '34R', prop: 'ledger' }));
    A.push(P(f, 'GS_MP2', 42, walk(-2.3), { expr: 'worried', view: '34R', prop: 'hanky', cheer: wav(f, 2, 0.3) }));
    A.push(P(f, 'GS_MP3', 43, walk(-1.6), { expr: f < B.out ? 'thoughtful' : 'excited', view: '34R', point: f >= B.out ? 1 : undefined }));
    A.push(WHIFF(f, add3(walk(-3.9), [0, 0.3 + 0.05 * Math.sin(f * 0.1), -0.4]), { expr: 'smug', pose: 'float' }, { s: 0.6 })); }
  if (k === 'fast') { const ayes = f >= B.fast - 2;
    A.push(P(f, 'GS_MP1', 41, CH(-1.0, 0, -2.4), { expr: ayes ? 'excited' : 'determined', view: '34R', cheer: ayes ? wav(f, 0) : undefined, raise: !ayes && f >= B.parliament ? 1 : undefined }));
    A.push(P(f, 'GS_MP2', 42, CH(1.05, 0, -3.2), { expr: ayes ? 'excited' : 'surprised', view: '34L', cheer: ayes ? wav(f, 1) : undefined }));
    A.push(P(f, 'GS_MP3', 43, CH(-0.2, 0, -4.8), { expr: ayes ? 'laugh' : 'determined', view: 'front', cheer: ayes ? wav(f, 2) : undefined, raise: !ayes ? 1 : undefined })); }
  if (k === 'days') { A.push(WHIFF(f, CH(3.0, 1.0, -8.2), { expr: f < B.days ? 'worried' : 'shock', pose: 'shrug' }, { s: 0.45 })); }
  if (k === 'baz') { A.push(P(f, 'GS_BAZHAT', 21, WK(1.2, 0, 5.6), { expr: f < B.built ? 'determined' : 'excited', view: '34L', prop: 'plans', point: f >= B.built ? 1 : undefined }));
    A.push(P(f, 'GS_NAVVY', 51, WK(-1.4, 0, 3.2), { expr: 'determined', view: '34R', prop: 'pick' })); A.push(P(f, 'GS_NAVVY2', 52, WK(2.4, 0, 3.0), { expr: 'smile', view: '34L', prop: 'brick' })); }
  if (k === 'map') { A.push(P(f, 'GS_BAZ', 22, OF(s[2] === 'map3' ? -0.6 : 1.55, 0, -2.3), { expr: s[2] === 'map' ? 'determined' : 'excited', view: s[2] === 'map3' ? '34R' : '34L', point: 1 })); }
  if (k === 'giant') { const t = sm(s[0], s[1], f);
    A.push(P(f, 'GS_NAVVY', 51, TN(-0.35, FL, -3.5 + 0.6 * t), { expr: 'determined', view: '34R', prop: 'pick' }));
    A.push(P(f, 'GS_NAVVY2', 52, TN(0.4, FL, -7.5), { expr: 'smile', view: '34L', prop: 'brick' }));
    A.push(P(f, 'GS_NAVVY', 53, TN(-0.3, FL, -12), { expr: 'smile', view: 'front', prop: 'brick' })); }
  if (k === 'big') { const big2 = s[2] === 'big2', cs = s[2] === 'case';
    A.push(P(f, 'GS_BAZ', 22, TN(0, FL, -1.8), { expr: cs ? (f >= B.case ? 'smug' : 'whistle') : big2 ? 'excited' : 'thoughtful', view: 'front', handsUp: big2 ? 1 : undefined, prop: !big2 && !cs ? 'plans' : undefined }));
    A.push(P(f, 'GS_NAVVY', 51, TN(0.55, FL, -4.6), { expr: big2 ? 'shock' : 'bored', view: '34L', prop: 'pick' }));
    if (cs) A.push(WHIFF(f, TN(-0.55, 1.15, -2.6), { expr: f < B.case ? 'worried' : 'shock', pose: 'shrug' }, { s: 0.35 })); }
  if (k === 'now') { const t = sm(B.good, B.today2 + 6, f);
    A.push(WHIFF(f, TN(-0.3 - 0.4 * t, 1.0 + 0.6 * t, -2.5 - 7 * t), { expr: 'shock', pose: 'flee', flip: true, fade: 1 - 0.7 * sm(B.use, B.all, f) }, { s: 0.5 })); }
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
export function fxAt(f) {
  const s = segAt(f), k = actOf(s), id = s[2], F2 = []; CURF = f; CURK = id;
  /* frame 0 already shows the twist card (full size at frame 0); hook2 brings it back so the loop is seamless */
  if (id === 'hook') { F2.push({ fx: 'board', lines: ['LONDON STANK', 'SO BAD...'], pos: SB(0, 0.0, 0.62, 2), size: SWD(0, 0.62, 2) }); stamp(f, -10, ['IT GOT SEWERS', 'STILL USED TODAY'], 'hook', 0, 0.3, 2, 0.66, F2); stars(f, B.bad, 'hook', -0.3, -0.25, 2, 0.5, F2, 20); }
  if (id === 'hook2') { board(f, NF0 - 16, ['LONDON STANK', 'SO BAD...'], SB(0, 0.0, 0.62, 2), SWD(0, 0.62, 2), F2); stamp(f, NF0 - 8, ['IT GOT SEWERS', 'STILL USED TODAY'], 'hook2', 0, 0.3, 2, 0.66, F2); sboard(f, B.all + 2, ['ALL BECAUSE OF', 'ONE HOT SUMMER'], 'hook2', 0, -0.55, 2, 0.6, F2, NF0 - 16); }
  if (id === 'tease') sboard(f, s[0] + 1, ['A SEWER SYSTEM...'], 'tease', 0, 0.64, 2, 0.56, F2);
  if (id === 'tease2') { stamp(f, B.working, ['STILL WORKING', 'TODAY!'], 'tease2', 0, 0.6, 2, 0.6, F2); stars(f, B.today, 'tease2', 0, 0.1, 2, 0.5, F2, 20); }
  if (id === 'heat') { stamp(f, B.summer + 1, ['SUMMER'], 'heat', 0, 0.66, 2, 0.4, F2, B.eighteen); stamp(f, B.eighteen, ['1858'], 'heat', 0, 0.64, 2, 0.44, F2); stars(f, B.fifty, 'heat', 0.2, 0.3, 2, 0.6, F2, 20); }
  if (id === 'water') sboard(f, s[0] + 1, ['THE THAMES'], 'water', 0, 0.66, 2, 0.46, F2);
  if (id === 'sewer') { stamp(f, B.sewer2, ['AN OPEN SEWER'], 'sewer', 0, 0.64, 2, 0.6, F2); }
  if (id === 'cook') { sboard(f, s[0] + 1, ['+ A HEATWAVE'], 'cook', 0, 0.66, 2, 0.5, F2, B.cooked); stamp(f, B.cooked, ['COOKED!'], 'cook', 0, 0.64, 2, 0.44, F2); stars(f, B.cooked, 'cook', 0, 0.3, 2, 0.5, F2, 20); }
  if (id === 'parl') { sboard(f, s[0] + 1, ['PARLIAMENT', 'SAT RIGHT HERE'], 'parl', 0, 0.62, 2, 0.56, F2); }
  if (id === 'curtain') { sboard(f, s[0] + 1, ['REPORTEDLY...'], 'curtain', 0, 0.66, 2, 0.44, F2, B.soaked); stamp(f, B.soaked, ['SOAKED THE', 'CURTAINS'], 'curtain', 0, 0.64, 2, 0.5, F2); }
  if (id === 'lime') { stamp(f, B.chloride, ['CHLORIDE', 'OF LIME'], 'lime', 0, 0.64, 2, 0.46, F2); }
  if (id === 'nohelp') { stamp(f, B.didnt, ['DIDN\'T HELP'], 'nohelp', 0, 0.64, 2, 0.54, F2); stars(f, B.help, 'nohelp', 0, 0.05, 2, 0.5, F2, 20); }
  if (id === 'leave') sboard(f, s[0] + 2, ['PLAN B:'], 'leave', 0, 0.66, 2, 0.36, F2);
  if (id === 'leave2') { stamp(f, B.out, ['MOVE OUT', 'OF LONDON?'], 'leave2', 0, 0.62, 2, 0.5, F2); }
  if (id === 'fast') sboard(f, s[0] + 1, ['FOR ONCE...'], 'fast', 0, 0.66, 2, 0.44, F2);
  if (id === 'fast2') { stamp(f, B.fast, ['FAST!'], 'fast2', 0, 0.64, 2, 0.36, F2); stars(f, B.fast, 'fast2', 0, 0.2, 2, 0.6, F2, 20); stars(f, B.fast + 2, 'fast2', 0, 0.2, 2, 0.5, F2, 20); }
  if (id === 'days') { sboard(f, s[0] + 1, ['FUNDING PASSED IN...'], 'days', 0, 0.66, 2, 0.6, F2, B.days); stamp(f, B.days, ['ABOUT', '18 DAYS'], 'days', 0, 0.62, 2, 0.46, F2); stars(f, B.days, 'days', 0, 0.3, 2, 0.5, F2, 20); }
  if (id === 'baz') { sboard(f, B.joseph, ['JOSEPH BAZALGETTE', 'ENGINEER'], 'baz', 0, 0.64, 2, 0.62, F2, B.embank - 2); stamp(f, B.embank, ['NEW EMBANKMENTS'], 'baz', 0, 0.64, 2, 0.6, F2); }
  if (id === 'map') { stamp(f, B.eightytwo, ['82 MILES'], 'map', 0, 0.64, 2, 0.42, F2); stars(f, B.eightytwo, 'map', 0, 0.2, 2, 0.5, F2, 20); }
  if (id === 'giant') { stamp(f, B.giant, ['GIANT INTERCEPTING', 'SEWERS'], 'giant', 0, 0.62, 2, 0.62, F2); }
  if (id === 'map2') { stamp(f, B.eleven, ['1,100+ MILES'], 'map2', 0, 0.64, 2, 0.5, F2); }
  if (id === 'map3') { sboard(f, s[0] + 1, ['OF STREET SEWERS'], 'map3', 0, 0.66, 2, 0.56, F2); stars(f, B.sewers2, 'map3', 0, 0.0, 2, 0.5, F2, 20); }
  if (id === 'big') sboard(f, s[0] + 1, ['REPORTEDLY...'], 'big', 0, 0.66, 2, 0.44, F2);
  if (id === 'big2') { stamp(f, B.bigger, ['BIGGER THAN', 'NEEDED'], 'big2', 0, 0.64, 2, 0.5, F2); }
  if (id === 'case') { stamp(f, B.just, ['JUST IN CASE'], 'case', 0, 0.64, 2, 0.5, F2); stars(f, B.case, 'case', 0.45, 0.4, 2, 0.3, F2, 20); }
  if (id === 'now') sboard(f, s[0] + 1, ['GOOD CALL'], 'now', 0, 0.66, 2, 0.42, F2);
  if (id === 'now2') { stamp(f, B.still2, ['STILL IN USE', 'TODAY'], 'now2', 0, 0.62, 2, 0.52, F2); stars(f, B.today2, 'now2', 0, 0.1, 2, 0.5, F2, 20); }
  return F2;
}
