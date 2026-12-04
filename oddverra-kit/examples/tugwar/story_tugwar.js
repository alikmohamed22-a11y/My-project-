// [TW-story] "Tug-of-war was an Olympic sport" timeline (frames from tw_beats.js, generated from work/words.json).
// Sets: tw_sets.js (stadium London 1908 / park Paris 1900) through setAt. Pattern: story_velcro.js (slow push per shot, zoom-through whips
// on cuts, screen-pinned boards / stamps / bursts, punch-ins on beats). Motif: the rope and its red centre rag. Frame 0 = the payoff (two
// police teams straining in the stadium + the title card); the last shot replays the hook's pre-roll so the rewatch loops
// ("So now you know..." -> "Tug-of-war was an Olympic sport.").
import * as S from './story.js';
import { B, NF as NF0 } from './tw_beats.js';
import { ROPE_Y, PODIUM, BOOT } from './tw_sets.js';
const { sm, eo, back, add3, dist, q, person } = S;

// [f0, f1, camera id, set mood, actors/world id (defaults to the camera id)]
const SH = [
  [0, B.real, 'hook', 'stadiumDay'],                      // Tug-of-war was an Olympic sport.
  [B.real, B.from, 'medal', 'stadiumGold'],               // For real!
  [B.from, B.teams, 'years', 'stadiumDay', 'hook'],       // From 1900 to 1920,
  [B.teams, B.first, 'teams', 'stadiumDay', 'hook'],      // teams pulled a rope for gold.
  [B.first, B.were, 'paris', 'park'],                     // The first champions, in Paris,
  [B.were, B.swedes, 'scan', 'park', 'paris'],            // were a mixed team
  [B.swedes, B.teams2, 'scan2', 'park', 'paris'],         // of Swedes and Danes.
  [B.teams2, B.police, 'clubs', 'stadiumDay'],            // Teams were often clubs,
  [B.police, B.at, 'bobby', 'stadiumDay'],                // or police.
  [B.at, B.police2, 'london', 'stadiumDay', 'hook'],      // At London, 1908,
  [B.police2, B.wildest, 'podium', 'stadiumDay'],         // police won all three medals.
  [B.wildest, B.liverpool, 'wild', 'stadiumGold', 'usa'], // The wildest pull?
  [B.liverpool, B.against, 'liv', 'stadiumGold', 'usa'],  // Liverpool Police
  [B.against, B.liverpool2, 'yank', 'stadiumGold', 'usa'],// against America.
  [B.liverpool2, B.americans, 'first', 'stadiumGold', 'usa'], // Liverpool won the first pull fast.
  [B.americans, B.reportedly, 'protest', 'stadiumGold'],  // The Americans protested their boots,
  [B.reportedly, B.barely, 'boot', 'stadiumGold'],        // reportedly so heavy
  [B.barely, B.protest, 'feet', 'stadiumGold'],           // they could barely lift their feet.
  [B.protest, B.and, 'reject', 'stadiumGold', 'protest'], // The protest was rejected
  [B.and, B.then, 'quit', 'stadiumGold'],                 // and the Americans quit.
  [B.then, B.beat, 'final', 'stadiumGold'],               // Then the City of London Police
  [B.beat, B.after, 'win', 'stadiumGold', 'final'],       // beat Liverpool for gold.
  [B.after, B.so, 'dusk', 'stadiumDusk'],                 // After 1920, it was dropped.
  [B.so, NF0, 'hook2', 'stadiumDay', 'hook'],             // So now you know... (loops back to frame 0)
];
export const NF = NF0;
const segAt = (f) => SH.find((s) => f >= s[0] && f < s[1]) || SH[SH.length - 1];
const actOf = (s) => s[4] || s[2];
export function shotAt(f) { const s = segAt(f); return { id: SH.indexOf(s) + 1, f0: s[0], f1: s[1], light: 'day', kind: actOf(s) }; }
export const roomAt = () => null;
export const lightFor = () => S.LIGHTS_.office;
export const TALKER = {};
export const setAt = (f) => ['tw', segAt(f)[3]];
export const SHOTS = SH;

// ---------- places (set-local -> world)
const O = { stadium: [-182000, 0, 0], park: [-182000, 0, 800] };
const at = (o) => (x, y, z) => [x + o[0], y + o[1], z + o[2]];
const SD = at(O.stadium), PK = at(O.park);
const setOf = (k) => (['paris', 'scan', 'scan2'].includes(k) ? 'park' : 'stadium');
const lerp3 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
/* the loop: the last shot plays the hook's pre-roll, so its last frame runs straight into frame 0 */
const hg = (f) => (f >= B.so ? f - NF0 : f);

// ---------- rope state per shot: [shift (x of the rag), slack, dropped]
const sway = (f, a = 0.05) => a * Math.sin(f * 0.21) + 0.5 * a * Math.sin(f * 0.53 + 1);
function rope(f) { const k = actOf(segAt(f));
  if (k === 'hook') return [0.12 + sway(hg(f)), 0, 0];
  if (k === 'paris') return [-0.1 + sway(f) - 0.5 * sm(B.danes, B.teams2, f), 0, 0];
  if (k === 'usa') { const y = eo(B.liverpool2 + 6, B.fast + 4, f); return [-0.05 + sway(f, 0.04) * (1 - y) - 2.4 * y, 0, 0]; }
  if (k === 'protest') return [-2.4, 0.35, 0];
  if (k === 'quit') return [-2.4, 0.35 + 0.65 * sm(B.americans2 - 4, B.americans2 + 6, f), sm(B.americans2 - 2, B.quit, f)];
  if (k === 'final') { const y = eo(B.beat + 4, B.gold2, f); return [0.05 + sway(f, 0.05) * (1 - y) - 2.0 * y, 0, 0]; }
  if (k === 'dusk') return [0, 0.5, 1];
  return [0, 0, 0]; }

// ---------- cameras
const C = (p, l, fov, cInf, fp) => ({ p, l, fov, cInf, fp: fp || l });
const V = {
  hook: C(SD(0.6, 1.2, 5.0), SD(0.25, 1.2, 0), 50, 1.2, SD(0.1, 1.0, 0)),
  medal: C(SD(PODIUM[0] + 0.3, 1.8, 2.6), SD(PODIUM[0], 1.72, 0), 38, 1.6, SD(PODIUM[0], 1.72, 0)),
  years: C(SD(-0.4, 1.0, 3.8), SD(-2.6, 1.05, 0), 46, 1.4, SD(-2.2, 1.0, 0)),
  teams: C(SD(3.4, 0.45, 4.0), SD(0.6, 1.3, 0), 52, 1.0, SD(1.4, 0.9, 0)),
  paris: C(PK(2.2, 2.6, 7.4), PK(0, 1.3, -1.5), 48, 0.8, PK(0, 1, 0)),
  scan: C(PK(-0.8, 1.2, 4.4), PK(-2.6, 1.0, 0), 44, 1.2, PK(-2.4, 1.0, 0)),
  scan2: C(PK(-2.6, 1.4, 3.3), PK(-2.3, 1.25, 0), 42, 1.5, PK(-2.3, 1.2, 0)),
  clubs: C(SD(-12, 1.35, 4.6), SD(-12, 1.15, 0), 44, 1.2, SD(-12, 1.1, 0)),
  bobby: C(SD(12, 1.5, 4.2), SD(12, 1.3, 0), 42, 1.4, SD(12, 1.3, 0)),
  london: C(SD(6, 6.5, 15), SD(0, 2.2, -8), 50, 0.6, SD(0, 1, 0)),
  podium: C(SD(PODIUM[0] + 0.4, 1.7, 7.8), SD(PODIUM[0], 1.4, 0), 46, 1.0, SD(PODIUM[0], 1.3, 0)),
  wild: C(SD(0.25, 0.45, 2.7), SD(0, 1.1, 0), 60, 1.4, SD(0, 1.0, 0)),
  liv: C(SD(-0.6, 1.35, 4.4), SD(-2.4, 1.15, 0), 44, 1.4, SD(-2.0, 1.1, 0)),
  yank: C(SD(0.6, 1.35, 4.4), SD(2.4, 1.15, 0), 44, 1.4, SD(2.0, 1.1, 0)),
  first: C(SD(0.4, 2.0, 8.0), SD(-0.8, 1.05, 0), 46, 0.8, SD(-0.8, 1.0, 0)),
  protest: C(SD(0.35, 1.35, 5.6), SD(-0.4, 1.05, 0.5), 46, 1.2, SD(-0.3, 1.0, 0.8)),
  boot: C(SD(BOOT[0] + 1.1, 0.7, 2.2), SD(BOOT[0], 0.38, 0), 40, 1.6, SD(BOOT[0], 0.38, 0)),
  feet: C(SD(-1.9, 0.4, 3.8), SD(-3.4, 0.75, 0), 44, 1.4, SD(-3.3, 0.5, 0)),
  quit: C(SD(2.0, 1.6, 7.4), SD(2.4, 1.1, 0), 48, 1.0, SD(2.4, 1.0, 0)),
  final: C(SD(-1.6, 1.5, 7.2), SD(0.6, 1.2, 0), 46, 0.9, SD(0, 1.0, 0)),
  win: C(SD(-4.6, 1.2, 3.4), SD(-3.2, 1.35, 0), 44, 1.3, SD(-3.4, 1.2, 0)),
  dusk: C(SD(2.6, 0.75, 3.4), SD(-2.5, 0.45, -1.0), 50, 0.8, SD(0, 0.1, 0)),
};
const push = (v, k, f0, f1, f) => { const t = sm(f0, f1, f); const d = [v.l[0] - v.p[0], v.l[1] - v.p[1], v.l[2] - v.p[2]], L = Math.hypot(...d), kk = Math.sign(k) * Math.min(Math.abs(k) * L, 1.6) / L; return { ...v, p: add3(v.p, d.map((x) => x * kk * t)) }; };
const PUSH = { hook: 0.08, hook2: 0, medal: 0.15, years: 0, teams: 0.12, paris: 0.18, scan: 0.1, scan2: 0.12, clubs: 0.12, bobby: 0.1, london: 0.2, podium: 0.1, wild: 0.2, liv: 0.12, yank: 0.12, first: 0.08, protest: 0.12, boot: 0.14, feet: 0.1, quit: 0.08, final: 0.1, win: 0.1, dusk: 0.2 };
function cam(k, f) {
  const s = segAt(f); let c = push(V[k] || V.hook, PUSH[k] ?? 0.08, s[0], s[1], f);
  const punch = (f0, f1, a) => { const t = eo(f0, f1, f); c = { ...c, fov: c.fov * (1 - a * t) }; };
  const kick = (f0, a) => { const t = Math.sin(Math.PI * Math.min(1, Math.max(0, (f - f0) / 6))) * a; c = { ...c, l: add3(c.l, [0, t, 0]) }; };
  const shake = (f0, f1, a) => { if (f < f0 || f > f1) return; const k2 = a * (1 - (f - f0) / (f1 - f0)); c = { ...c, l: add3(c.l, [Math.sin(f * 2.3) * k2, Math.cos(f * 3.1) * k2, 0]) }; };
  const look = (d, f0, f1, fd) => { const t = sm(f0, f1, f); c = { ...c, l: add3(c.l, d.map((x) => x * t)), fp: add3(c.fp, (fd || d).map((x) => x * t)) }; };
  const truck = (d, f0, f1, ff = f) => { const t = sm(f0, f1, ff); c = { ...c, p: add3(c.p, d.map((x) => x * t)), l: add3(c.l, d.map((x) => x * t)), fp: add3(c.fp, d.map((x) => x * t)) }; };
  if (k === 'hook') { const g = hg(f); c = push(V.hook, 0.08, -50, B.real, g); truck([-0.5, 0, 0], -50, B.real, g, g); const t = eo(B.olympic, B.olympic + 6, g); c = { ...c, fov: c.fov * (1 - 0.08 * t) }; shake(B.sport, B.sport + 10, 0.02); }
  if (k === 'hook2') { const g = hg(f); c = push(V.hook, 0.08, -50, B.real, g); truck([-0.5, 0, 0], -50, B.real, g, g); }
  if (k === 'medal') { c = { ...c, roll: 0.06 * Math.sin(f * 0.12) }; punch(B.real2, B.real2 + 6, 0.12); kick(B.real2, 0.03); }
  if (k === 'years') { truck([3.2, 0.1, 0], s[0], s[1]); punch(B.n1900, B.n1900 + 6, 0.08); punch(B.n1920, B.n1920 + 6, 0.1); kick(B.n1920, 0.04); }
  if (k === 'teams') { look([0, 0.35, 0], s[0], B.gold, [0, 0.2, 0]); punch(B.pulled, B.pulled + 6, 0.06); punch(B.gold, B.gold + 6, 0.12); shake(B.pulled, B.pulled + 12, 0.03); }
  if (k === 'paris') { punch(B.champions, B.champions + 6, 0.06); punch(B.paris, B.paris + 6, 0.12); }
  if (k === 'scan') { truck([0.9, 0, 0], s[0], s[1]); punch(B.mixed, B.mixed + 6, 0.08); }
  if (k === 'scan2') { truck([1.4, 0, 0], s[0], s[1]); punch(B.swedes, B.swedes + 6, 0.08); punch(B.danes, B.danes + 6, 0.1); kick(B.danes, 0.03); }
  if (k === 'clubs') { punch(B.clubs, B.clubs + 6, 0.12); kick(B.clubs, 0.04); }
  if (k === 'bobby') { punch(B.police1, B.police1 + 6, 0.14); kick(B.police1, 0.04); }
  if (k === 'london') { punch(B.london, B.london + 6, 0.06); punch(B.n1908, B.n1908 + 6, 0.1); }
  if (k === 'podium') { punch(B.all, B.all + 6, 0.06); punch(B.three, B.three + 6, 0.06); punch(B.medals, B.medals + 6, 0.1); kick(B.medals, 0.04); }
  if (k === 'wild') { punch(B.pull, B.pull + 6, 0.12); shake(B.pull, B.pull + 14, 0.04); }
  if (k === 'liv') { punch(B.liverpool + 4, B.liverpool + 10, 0.08); }
  if (k === 'yank') { punch(B.america, B.america + 6, 0.1); }
  if (k === 'first') { truck([-1.6, 0, 0], B.liverpool2 + 6, B.fast + 6); punch(B.pull2, B.pull2 + 6, 0.06); punch(B.fast, B.fast + 6, 0.12); shake(B.fast, B.fast + 14, 0.05); }
  if (k === 'protest') { punch(B.protested, B.protested + 6, 0.08); look([-0.6, -0.5, 0], B.boots - 6, B.boots + 4, [-0.4, -0.4, 0]); punch(B.boots, B.boots + 6, 0.12); }
  if (k === 'boot') { punch(B.heavy, B.heavy + 6, 0.12); kick(B.heavy + 10, -0.05); shake(B.heavy + 10, B.heavy + 20, 0.03); }
  if (k === 'feet') { truck([0.5, 0, 0], s[0], s[1]); punch(B.lift, B.lift + 6, 0.06); punch(B.feet, B.feet + 6, 0.08); }
  if (k === 'reject') { punch(B.rejected, B.rejected + 6, 0.14); kick(B.rejected, 0.05); shake(B.rejected + 2, B.rejected + 12, 0.03); }
  if (k === 'quit') { truck([1.2, 0, 0], B.americans2, s[1]); punch(B.quit, B.quit + 6, 0.1); }
  if (k === 'final') { punch(B.city, B.city + 6, 0.06); }
  if (k === 'win') { truck([-0.6, 0, 0], B.beat + 4, B.gold2); punch(B.beat, B.beat + 6, 0.08); punch(B.gold2, B.gold2 + 6, 0.12); kick(B.gold2, 0.05); }
  if (k === 'dusk') { punch(B.n1920b, B.n1920b + 6, 0.06); punch(B.dropped, B.dropped + 6, 0.12); kick(B.dropped, -0.04); }
  return c;
}
const HARD = new Set([B.were, B.swedes, B.liverpool, B.against, B.reportedly, B.barely, B.and, B.beat, B.so]);  /* same-set angle changes / match cuts: hard cuts */
const CUTS = SH.slice(1).map((s) => s[0]).filter((g) => !HARD.has(g));
export function camAt(f) {
  const s = segAt(f), c = { ...cam(s[2], f) };
  for (const g of CUTS) { const d = f - g; if (d >= -4 && d < 4) { const k = d < 0 ? (d + 5) / 5 : (4 - d) / 5; c.fov *= d < 0 ? 1 - 0.3 * k * k : 1 + 0.26 * k * k; c.whip = true; } }
  c.fp = c.fp || c.l; c.focus = dist(c.p, c.fp); c.shadowAt = c.fp; return c;
}
export function gradeAt(f) {
  // no long white flashes: a 2-frame pop on the big beats only
  let flash = 0;
  for (const [c, a] of [[B.sport, 0.14], [B.fast, 0.16], [B.rejected, 0.14], [B.gold2, 0.16]]) if (f >= c && f < c + 2) flash = Math.max(flash, a * (1 - (f - c) / 2));
  return { flash, look: 'day' };
}

// ---------- world state
export function worldAt(f, w) {
  const s = segAt(f), k = actOf(s);
  for (const n of ['road', 'stadium', 'office', 'car']) if (w[n]) w[n].visible = false;
  w.dc.visible = false; w.curRoom = null; w.rooms.show(w, null);
  const T = w.tw; if (!T) return;
  const [sh, sl, dr] = rope(f), set = setOf(k);
  T.setRope(set, sh, sl, dr, -7.5, 7.5, !['medal', 'clubs', 'bobby', 'podium', 'boot'].includes(k));
  const P = PODIUM;
  if (k === 'medal') { const t = f - B.real; T.setMedals([[0, P[0], 1.72 + 0.02 * Math.sin(f * 0.2), 0, 0.5 * Math.sin(f * 0.09) + Math.PI * 2 * eo(s[0], B.real2 + 8, f), 1.6]]); }
  else if (k === 'podium') { const L = []; const drop = (i, f0, x, y) => { if (f >= f0 - 6) L.push([i, x, y + 0.9 * (1 - back(f0 - 6, f0 + 4, f)), 0.32, 0.3 * Math.sin(f * 0.1 + i), 0.75]); };
    drop(0, B.all, P[0], 0.9 + 0.98); drop(1, B.three, P[0] - 1.15, 0.6 + 0.98); drop(2, B.medals, P[0] + 1.15, 0.36 + 0.98); T.setMedals(L); }
  else T.setMedals([]);
  if (k === 'boot') { const u = f - B.reportedly, up = 0.05 * sm(0, 14, u) * (1 - sm(B.heavy + 4, B.heavy + 10, f)) + 0.004 * Math.sin(f * 2.1) * (f < B.heavy + 8 ? 1 : 0); T.setBoot(up, 0.06 * sm(0, 14, u) * (1 - sm(B.heavy + 4, B.heavy + 10, f))); } else T.setBoot(0, 0);
}

// ---------- actors
const P = (f, o, seed, pos, opts = {}, extra = {}) => person(f, o, seed, pos, opts, extra);
const PS = 0.95; // puller scale
// a team on the rope: side -1 (left, faces +x) / +1 (right, faces -x); x offsets follow the rope shift
function team(A, f, AT, key, side, n, shift, lean, expr, extra = {}) {
  for (let i = 0; i < n; i++) { const x = side * (0.55 + i * 0.8) + shift, z = i % 2 ? 0.16 : -0.16, wob = 0.025 * Math.sin(f * 0.23 + i * 1.7);
    const ex = typeof expr === 'function' ? expr(i) : expr, ln = typeof lean === 'function' ? lean(i) : lean;
    A.push(P(f, key + (i % 6), 30 + i + (side > 0 ? 10 : 0), AT(x, 0, z), { expr: ex, view: side < 0 ? 'sideR' : 'sideL', tug: 1, ...extra }, { s: PS, roll: (side < 0 ? 1 : -1) * (ln + wob) })); } }
const wav = (f, i = 0, a = 0.4) => q(0.55 + a * Math.sin(f * 0.42 + i), 0.1);
export function actorsAt(f) {
  const s = segAt(f), k = actOf(s), A = [], [sh] = rope(f);
  if (k === 'hook') { const g = hg(f); team(A, g, SD, 'TW_CITY', -1, 6, sh, 0.36, (i) => (i % 2 ? 'determined' : 'pained')); team(A, g, SD, 'TW_LIV', 1, 6, sh, 0.34, (i) => (i % 3 ? 'pained' : 'determined'));
    }
  if (k === 'medal') { /* the medal alone */ }
  if (k === 'paris') { const won = f >= B.danes + 6; team(A, f, PK, 'TW_SCAN', -1, 6, sh, won ? 0.22 : 0.34, won ? 'excited' : 'determined'); team(A, f, PK, 'TW_FRA', 1, 6, sh, won ? 0.08 : 0.32, won ? 'shock' : 'pained');
    A.push(P(f, 'TW_JUDGE', 61, PK(0.1, 0, -1.5), { expr: 'smile', view: 'front' }, { s: 0.92 })); }
  if (k === 'clubs') for (let i = 0; i < 5; i++) A.push(P(f, 'TW_CLUB' + i, 70 + i, SD(-13.6 + i * 0.8, 0, (i % 2) * -0.3), { expr: f < B.clubs ? 'smile' : i % 2 ? 'laugh' : 'proud', view: 'front', cross: f < B.clubs + 4 ? 1 : undefined, cheer: f >= B.clubs + 4 ? wav(f, i) : undefined }, { s: 0.95 }));
  if (k === 'bobby') { A.push(P(f, 'TW_BOBBY', 80, SD(11.55, 0, 0), { expr: f < B.police1 ? 'neutral' : 'proud', view: '34R', cross: 1 }, { s: 1 })); A.push(P(f, 'TW_BOBBY2', 81, SD(12.5, 0, -0.35), { expr: f < B.police1 ? 'smile' : 'proud', view: '34L', point: f >= B.police1 + 2 ? 1 : undefined }, { s: 1 })); }
  if (k === 'podium') { const p = PODIUM; A.push(P(f, 'TW_CITY0', 90, SD(p[0], 0.9, 0), { expr: f >= B.all ? 'excited' : 'proud', view: 'front', cheer: f >= B.all + 3 ? wav(f, 0) : undefined }, { s: 0.92 }));
    A.push(P(f, 'TW_LIV1', 91, SD(p[0] - 1.15, 0.6, 0), { expr: f >= B.three ? 'happy' : 'smile', view: 'front', cheer: f >= B.three + 3 ? wav(f, 1) : undefined }, { s: 0.92 }));
    A.push(P(f, 'TW_BOBBY2', 92, SD(p[0] + 1.15, 0.36, 0), { expr: f >= B.medals ? 'laugh' : 'smile', view: 'front', cheer: f >= B.medals + 3 ? wav(f, 2) : undefined }, { s: 0.92 })); }
  if (k === 'usa') { const won = f >= B.fast; team(A, f, SD, 'TW_LIV', -1, 6, sh, won ? 0.2 : 0.36, won ? (i) => (i % 2 ? 'laugh' : 'excited') : (i) => (i % 2 ? 'determined' : 'pained'));
    const y = eo(B.liverpool2 + 6, B.fast + 4, f); team(A, f, SD, 'TW_USA', 1, 6, sh, (i) => 0.34 - 0.5 * y + 0.08 * y * Math.sin(i * 2.1), y > 0.3 ? 'shock' : 'pained'); }
  if (k === 'protest') { A.push(P(f, 'TW_USMGR', 100, SD(0.35, 0, 1.3), { expr: f < B.boots ? 'angry' : 'mean', view: '34L', point: 1 }, { s: 0.95 }));
    A.push(P(f, 'TW_JUDGE', 60, SD(-0.35, 0, -0.5), { expr: f < B.protested ? 'thoughtful' : 'surprised', view: '34R' }, { s: 0.95 }));
    for (let i = 0; i < 3; i++) A.push(P(f, 'TW_LIV' + i, 40 + i, SD(-1.1 - i * 0.8, 0, 0.3 - 0.3 * (i % 2)), { expr: i === 1 ? 'smug' : 'surprised', view: i ? '34R' : 'front', cross: i === 0 ? 1 : undefined }, { s: 0.95 })); }
  if (k === 'boot') { /* the boot alone */ }
  if (k === 'feet') { const strain = Math.abs(Math.sin((f - B.barely) * 0.25)); for (let i = 0; i < 3; i++) A.push(P(f, 'TW_LIV' + (i + 2), 44 + i, SD(-3.0 - i * 0.85, 0.05 * strain * (i === 0 ? 1 : 0.3), (i % 2) * 0.25), { expr: i ? 'determined' : 'pained', view: 'sideR', tug: 1, mode: 'march', phase: q(0.5 + 0.12 * Math.sin((f - B.barely) * 0.18 + i), 0.02) }, { s: PS, roll: 0.2 + 0.03 * Math.sin(f * 0.3 + i) })); }
  if (k === 'quit') { const w = sm(B.americans2 + 2, B.endQuit + 8, f); for (let i = 0; i < 4; i++) { const ph = (f * 0.07 + i * 0.3) % 1, walking = w > 0.02;
      A.push(P(f, 'TW_USA' + i, 50 + i, SD(1.3 + i * 0.8 + 3.2 * w, walking ? 0.05 * Math.abs(Math.sin(ph * Math.PI * 2)) : 0, i % 2 ? 0.16 : -0.16), { expr: 'angry', view: walking ? 'sideR' : 'sideL', mode: walking ? 'march' : 'stand', phase: q(ph, 0.05), cross: walking ? undefined : 1, tug: walking ? undefined : undefined }, { s: PS })); }
    A.push(P(f, 'TW_USMGR', 100, SD(1.8 + 3.0 * w, 0, 1.0), { expr: 'mean', view: w > 0.02 ? 'sideR' : 'front', cross: 1 }, { s: 0.95 }));
    for (let i = 0; i < 3; i++) A.push(P(f, 'TW_LIV' + i, 40 + i, SD(-1.4 - i * 0.8, 0, i % 2 ? 0.16 : -0.16), { expr: f < B.quit ? 'surprised' : 'laugh', view: '34R', cheer: f >= B.quit + 2 ? wav(f, i) : undefined }, { s: PS })); }
  if (k === 'final') { const y = eo(B.beat + 4, B.gold2, f); team(A, f, SD, 'TW_CITY', -1, 6, sh, y > 0.5 ? 0.18 : 0.38, y > 0.5 ? (i) => (i % 2 ? 'laugh' : 'excited') : (i) => (i % 2 ? 'determined' : 'pained'));
    team(A, f, SD, 'TW_LIV', 1, 6, sh, (i) => 0.36 - 0.48 * y + 0.06 * y * Math.sin(i * 1.7), y > 0.3 ? 'shock' : 'pained');
    A.push(P(f, 'TW_JUDGE', 60, SD(0.4, 0, -1.6), { expr: y > 0.6 ? 'excited' : 'surprised', view: 'front', point: y > 0.6 ? undefined : 1, cheer: y > 0.6 ? wav(f, 3) : undefined }, { s: 0.92 })); }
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
const wpuff = (f, f0, pos, size, F2, n = 16, tint) => { if (f >= f0 && f < f0 + n) F2.push({ fx: 'puff', t: (f - f0) / n, pos, size, tint }); };
export function fxAt(f) {
  const s = segAt(f), k = actOf(s), c2 = s[2], F2 = []; CURF = f; CURK = c2;
  /* frame 0 already shows the twist card (full size at frame 0); hook2 replays it so the loop is seamless */
  if (k === 'hook' && (c2 === 'hook' || c2 === 'hook2')) { F2.push({ fx: 'board', lines: ['TUG-OF-WAR WAS', 'AN OLYMPIC SPORT'], pos: SB(0, 0.0, 0.64, 2), size: SWD(0, 0.64, 2) }); sburst(f, B.sport, 'hook', 0.0, -0.1, 2, 0.5, F2); }
  if (c2 === 'medal') { stamp(f, B.real2, ['FOR REAL!'], 'medal', 0.0, 0.62, 1, 0.4, F2); sburst(f, B.real2, 'medal', 0.0, 0.0, 1, 0.6, F2); stars(f, B.real2 + 2, 'medal', 0, 0, 1, 0.5, F2, 24); }
  if (c2 === 'years') { stamp(f, B.n1900, ['1900'], 'years', 0.0, 0.62, 1, 0.3, F2, B.n1920 - 1); stamp(f, B.n1920, ['1920'], 'years', 0.0, 0.62, 1, 0.3, F2); }
  if (c2 === 'teams') { sboard(f, B.gold - 2, ['PULLING FOR GOLD'], 'teams', 0.0, 0.64, 1, 0.5, F2); sburst(f, B.gold, 'teams', 0.0, 0.3, 1, 0.4, F2); }
  if (c2 === 'paris') { stamp(f, B.paris, ['PARIS 1900'], 'paris', 0.0, 0.62, 1, 0.42, F2); sboard(f, B.champions, ['THE FIRST CHAMPIONS'], 'paris', 0.0, 0.42, 1, 0.52, F2, B.paris - 1); }
  if (c2 === 'scan') { sboard(f, B.mixed - 2, ['A MIXED TEAM'], 'scan', 0.0, 0.64, 1, 0.44, F2); }
  if (c2 === 'scan2') { stamp(f, B.swedes, ['SWEDES'], 'scan2', -0.4, 0.62, 1, 0.3, F2); stamp(f, B.danes, ['+ DANES'], 'scan2', 0.35, 0.5, 1, 0.3, F2); sburst(f, B.danes + 6, 'scan2', 0, 0.2, 1, 0.5, F2); }
  if (c2 === 'clubs') { stamp(f, B.clubs, ['CLUBS'], 'clubs', 0.0, 0.62, 1, 0.3, F2); }
  if (c2 === 'bobby') { stamp(f, B.police1, ['POLICE'], 'bobby', 0.0, 0.62, 1, 0.32, F2); }
  if (c2 === 'london') { sboard(f, B.london - 2, ['LONDON'], 'london', 0.0, 0.64, 1, 0.38, F2, B.n1908 - 1); stamp(f, B.n1908, ['LONDON 1908'], 'london', 0.0, 0.62, 1, 0.46, F2); }
  if (c2 === 'podium') { sboard(f, s[0] + 2, ['POLICE WON'], 'podium', 0.0, 0.66, 1, 0.42, F2, B.medals - 1); stamp(f, B.medals, ['ALL THREE', 'MEDALS!'], 'podium', 0.0, 0.62, 1, 0.42, F2); for (const f0 of [B.all, B.three, B.medals]) sburst(f, f0, 'podium', (f0 === B.all ? 0 : f0 === B.three ? -0.4 : 0.4), 0.0, 1, 0.3, F2); }
  if (c2 === 'wild') { sboard(f, s[0] + 2, ['THE WILDEST PULL'], 'wild', 0.0, 0.64, 1, 0.5, F2); }
  if (c2 === 'liv') { stamp(f, B.liverpool + 4, ['LIVERPOOL', 'POLICE'], 'liv', 0.0, 0.62, 1, 0.42, F2); }
  if (c2 === 'yank') { stamp(f, B.america, ['USA'], 'yank', 0.0, 0.62, 1, 0.26, F2); }
  if (c2 === 'first') { sboard(f, s[0] + 2, ['FIRST PULL'], 'first', 0.0, 0.66, 1, 0.38, F2, B.fast); stamp(f, B.fast, ['LIVERPOOL!'], 'first', 0.0, 0.62, 1, 0.4, F2); sburst(f, B.fast, 'first', 0.1, -0.1, 1, 0.5, F2);
    for (const f0 of [B.fast - 2, B.fast + 4]) wpuff(f, f0, SD(1.4 + 0.3 * (f0 % 2), 0.15, 0.3), 0.8, F2, 18, '#d8c8a0'); }
  if (c2 === 'protest') { stamp(f, B.protested, ['PROTEST!'], 'protest', 0.0, 0.62, 1, 0.34, F2, B.boots - 1); sboard(f, B.boots - 1, ['"THEIR BOOTS!"'], 'protest', 0.0, 0.64, 1, 0.44, F2); }
  if (c2 === 'boot') { sboard(f, s[0] + 1, ['REPORTEDLY...'], 'boot', 0.0, 0.66, 1, 0.42, F2, B.heavy - 1); stamp(f, B.heavy, ['SO HEAVY'], 'boot', 0.0, 0.62, 1, 0.38, F2); wpuff(f, B.heavy + 8, SD(BOOT[0], 0.05, 0.2), 0.7, F2, 16, '#d8c8a0'); }
  if (c2 === 'feet') { sboard(f, s[0] + 1, ['...THEY COULD BARELY', 'LIFT THEIR FEET'], 'feet', 0.0, 0.64, 1, 0.56, F2); }
  if (c2 === 'reject') { stamp(f, B.rejected, ['REJECTED'], 'reject', 0.0, 0.3, 1, 0.42, F2); sburst(f, B.rejected, 'reject', 0, 0.3, 1, 0.4, F2, '#ffb0a0'); }
  if (c2 === 'quit') { stamp(f, B.quit, ['USA QUITS'], 'quit', 0.0, 0.62, 1, 0.4, F2); }
  if (c2 === 'final') { sboard(f, s[0] + 2, ['THE FINAL'], 'final', 0.0, 0.66, 1, 0.34, F2, B.city - 1); sboard(f, B.city - 1, ['CITY OF LONDON POLICE', 'vs LIVERPOOL POLICE'], 'final', 0.0, 0.64, 1, 0.6, F2); }
  if (c2 === 'win') { stamp(f, B.gold2, ['GOLD!'], 'win', 0.0, 0.62, 1, 0.3, F2); sburst(f, B.gold2, 'win', 0.05, 0.1, 1, 0.6, F2); stars(f, B.gold2 + 3, 'win', 0.05, 0.1, 1, 0.5, F2, 24); }
  if (c2 === 'dusk') { stamp(f, B.n1920b, ['1920'], 'dusk', 0.0, 0.62, 1, 0.26, F2, B.dropped - 1); stamp(f, B.dropped, ['DROPPED'], 'dusk', 0.0, 0.62, 1, 0.4, F2); }
  return F2;
}
