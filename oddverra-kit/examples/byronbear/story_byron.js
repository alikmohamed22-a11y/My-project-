// [BY-story] "Lord Byron's college banned dogs, so he got a bear" timeline (frames from by_beats.js, generated from work/words.json).
// Sets: by_sets.js (room / court / hall / abbey) through setAt (main.js keeps the [VC-sets] world key 'vc').
// Pattern: story_carrots.js (slow push per shot, zoom-through whips on cuts, screen-pinned boards / bursts / stamps, punch-ins on beats).
// The cold open is the payoff: Byron's candlelit college room with the bear sitting in an armchair by the fire and the hook card
// "COLLEGE BANNED DOGS / SO HE GOT A BEAR". The loop ends back on the same framing ("And it all started because..." -> frame 0).
// Quotes on screen come word for word from Byron's letter to Elizabeth Pigot, 26 Oct 1807 ("the finest in the world", "should sit for a
// fellowship", "delighted them not"). Hedge on screen: REPORTEDLY. The bear's name is unknown, so it is never named.
import * as S from './story.js';
import { B, NF as NF0 } from './by_beats.js';
const { sm, eo, back, add3, dist, person } = S;

// 35-40 s loop format: [f0, f1, camera id, set, actors/world id (defaults to the camera id)]. A new angle every 0.9-2.5 s.
const SH = [
  [0, B.so0, 'hook', 'room'],                         // Lord Byron's college banned dogs,
  [B.so0, B.in1807, 'reveal', 'court'],               // so he got a bear.
  [B.in1807, B.byron, 'gate', 'court'],               // In 1807,
  [B.byron, B.trinity, 'student', 'court'],           // Byron was a student at
  [B.trinity, B.therules, 'trinity', 'court'],        // Trinity College, Cambridge.
  [B.therules, B.so1, 'rules', 'court'],              // The rules said no dogs.
  [B.so1, B.rules2, 'argue', 'hall'],                 // So Byron reportedly argued
  [B.rules2, B.kept, 'book', 'hall'],                 // the rules never mentioned bears,
  [B.kept, B.inletter, 'tame', 'court'],              // and kept a tame bear.
  [B.inletter, B.new, 'letter', 'room'],              // In a letter, he called it
  [B.new, B.finest, 'friend', 'room'],                // his new friend,
  [B.finest, B.asked, 'finest', 'room'],              // "the finest in the world."
  [B.asked, B.said, 'asked', 'hall'],                 // Asked what he meant to do with it,
  [B.said, B.fellowship, 'sit', 'hall'],              // he said it "should sit for
  [B.fellowship, B.that, 'fellow', 'hall'],           // a fellowship."
  [B.that, B.wrote, 'answer', 'hall'],                // That answer,
  [B.wrote, B.later, 'notamused', 'hall'],            // he wrote, "delighted them not."
  [B.later, B.newstead, 'later', 'abbey'],            // Later, the bear moved with him to
  [B.newstead, B.where, 'newstead', 'abbey'],         // Newstead Abbey,
  [B.where, B.got2, 'dog', 'abbey'],                  // where his dog, Boatswain,
  [B.got2, B.byrons2, 'monument', 'abbey'],           // got a monument bigger than
  [B.byrons2, B.andend, 'tomb', 'abbey'],             // Byron's own tomb.
  [B.andend, NF0, 'hook2', 'room', 'hook'],           // And it all started because... (loops back to frame 0)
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
const O = { room: [-168000, 0, 0], court: [-168000, 0, 800], hall: [-168000, 0, 1600], abbey: [-170500, 0, 0] };
const at = (o) => (x, y, z) => [x + o[0], y + o[1], z + o[2]];
const RM = at(O.room), CT = at(O.court), HL = at(O.hall), AB = at(O.abbey);
const lerp3 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
/* the loop: the last shot (hook2) plays the hook's pre-roll, so its last frame runs straight into frame 0 */
const hg = (f) => (f >= B.andend ? f - NF0 : f);

// ---------- cameras
const C = (p, l, fov, cInf, fp) => ({ p, l, fov, cInf, fp: fp || l });
const V = {
  hook: C(RM(0.45, 1.32, 2.3), RM(0.3, 1.12, -1.6), 50, 1.4, RM(0.3, 1.0, -1.5)),
  reveal: C(CT(3.0, 1.3, 3.4), CT(3.0, 1.15, -1.0), 50, 1.3, CT(3.0, 0.9, -1.0)),
  gate: C(CT(2.4, 1.0, 6.0), CT(0.0, 7.0, -28.0), 52, 0.7, CT(0.0, 5.0, -28.0)),
  student: C(CT(2.4, 1.45, -1.2), CT(0.8, 1.2, -5.2), 48, 1.3, CT(0.8, 1.1, -5.0)),
  trinity: C(CT(-3.2, 2.0, 2.5), CT(1.0, 5.0, -24.0), 50, 0.7, CT(2.0, 3.0, -12.0)),
  rules: C(CT(-0.85, 1.45, 2.4), CT(-1.0, 1.25, -2.37), 48, 1.4, CT(-1.0, 1.3, -2.0)),
  argue: C(HL(0.6, 1.6, 2.1), HL(-0.3, 1.2, -1.6), 50, 1.3, HL(-0.6, 1.2, -1.4)),
  book: C(HL(-1.25, 2.0, -0.55), HL(-1.3, 1.12, -1.6), 44, 2.4, HL(-1.3, 1.16, -1.58)),
  tame: C(CT(-0.4, 1.35, 5.2), CT(-0.5, 1.0, -0.6), 50, 1.2, CT(-0.5, 0.9, -0.5)),
  letter: C(RM(1.0, 1.35, 0.9), RM(1.55, 1.05, -1.4), 48, 1.8, RM(1.55, 1.0, -1.3)),
  friend: C(RM(0.45, 1.22, 0.8), RM(0.2, 1.1, -1.6), 46, 1.8, RM(0.2, 1.0, -1.5)),
  finest: C(RM(-0.5, 0.55, 0.6), RM(-0.05, 1.25, -1.7), 50, 1.8, RM(-0.05, 1.0, -1.7)),
  asked: C(HL(0.4, 1.55, 0.6), HL(0.2, 1.4, -2.9), 48, 1.5, HL(0.2, 1.3, -2.8)),
  sit: C(HL(0.7, 1.75, 2.6), HL(0.0, 1.45, -4.6), 50, 1.0, HL(0.0, 1.3, -4.6)),
  fellow: C(HL(0.1, 1.68, -2.2), HL(0.0, 1.62, -4.9), 46, 2.0, HL(0.0, 1.5, -4.9)),
  answer: C(HL(0.5, 1.6, -0.5), HL(0.4, 1.45, -2.8), 44, 1.8, HL(0.4, 1.4, -2.8)),
  notamused: C(HL(-0.9, 1.5, 0.9), HL(0.1, 1.45, -3.4), 50, 1.4, HL(0.2, 1.3, -2.8)),
  later: C(AB(-2.4, 0.9, 6.0), AB(0.0, 5.0, -15.0), 52, 0.8, AB(-1.0, 1.0, -4.0)),
  newstead: C(AB(1.0, 1.4, 2.0), AB(-0.4, 2.8, -12.0), 50, 1.2, AB(-0.4, 1.0, -1.6)),
  dog: C(AB(0.0, 1.05, 2.0), AB(-0.3, 0.95, -2.4), 44, 1.6, AB(-0.2, 0.6, -2.3)),
  monument: C(AB(1.2, 0.7, 0.4), AB(3.4, 2.2, -5.6), 50, 1.2, AB(3.4, 2.4, -5.6)),
  tomb: C(AB(-0.6, 1.0, 2.0), AB(2.8, 2.8, -5.6), 52, 1.0, AB(2.6, 1.6, -4.6)),
};
const push = (v, k, f0, f1, f) => { const t = sm(f0, f1, f); const d = [v.l[0] - v.p[0], v.l[1] - v.p[1], v.l[2] - v.p[2]], L = Math.hypot(...d), kk = Math.sign(k) * Math.min(Math.abs(k) * L, 1.6) / L; return { ...v, p: add3(v.p, d.map((x) => x * kk * t)) }; };
const PUSH = { reveal: 0.1, gate: 0.06, student: 0.06, trinity: 0.05, rules: 0.18, argue: 0.1, book: 0.12, tame: 0.08, letter: 0.1, friend: 0.1, finest: 0.08, asked: 0.1, sit: 0.08, fellow: 0.12, answer: 0.12, notamused: 0.08, later: 0.06, newstead: 0.08, dog: 0.1, monument: 0.06, tomb: 0.08 };
// hook shot (and its loop pre-roll): slow drift in toward the bear; frame 0 = t at g = 0
const hookCam = (g) => { const v = V.hook, t = (g + 62) / (B.so0 + 62); return { ...v, p: add3(v.p, [-0.22 * t, -0.04 * t, -0.42 * t]) }; };
function cam(k, f) {
  const s = segAt(f); let c = k === 'hook' || k === 'hook2' ? hookCam(hg(f)) : push(V[k] || V.hook, PUSH[k] ?? 0.08, s[0], s[1], f);
  const punch = (f0, f1, a) => { const t = eo(f0, f1, f); c = { ...c, fov: c.fov * (1 - a * t) }; };
  const kick = (f0, a) => { const t = Math.sin(Math.PI * Math.min(1, Math.max(0, (f - f0) / 6))) * a; c = { ...c, l: add3(c.l, [0, t, 0]) }; };
  const shake = (f0, f1, a) => { if (f < f0 || f > f1) return; const k2 = a * (1 - (f - f0) / (f1 - f0)); c = { ...c, l: add3(c.l, [Math.sin(f * 2.3) * k2, Math.cos(f * 3.1) * k2, 0]) }; };
  const look = (d, f0, f1, fd) => { const t = sm(f0, f1, f); c = { ...c, l: add3(c.l, d.map((x) => x * t)), fp: add3(c.fp, (fd || d).map((x) => x * t)) }; };
  const track = (d, f0, f1) => { const t = sm(f0, f1, f); c = { ...c, p: add3(c.p, d.map((x) => x * t)), l: add3(c.l, d.map((x) => x * t)), fp: add3(c.fp, d.map((x) => x * t)) }; };
  if (k === 'hook') { punch(B.banned, B.banned + 6, 0.05); punch(B.dogs0, B.dogs0 + 6, 0.08); kick(B.dogs0, 0.03); c = { ...c, roll: 0.015 * Math.sin(f * 0.05) }; }
  if (k === 'hook2') { const t = sm(s[0], s[1] - 2, f); c = { ...c, fov: c.fov * (0.86 + 0.14 * t), roll: 0.015 * Math.sin(f * 0.05) }; }
  if (k === 'reveal') { punch(B.got, B.got + 5, 0.05); punch(B.bear0, B.bear0 + 6, 0.16); kick(B.bear0, 0.04); shake(B.bear0 + 1, B.bear0 + 12, 0.025); }
  if (k === 'gate') { look([0, -2.5, 0], s[0], s[1]); punch(B.y1807, B.y1807 + 6, 0.06); }
  if (k === 'student') { track([0, 0, 1.0], s[0], s[1]); punch(B.student, B.student + 6, 0.06); }
  if (k === 'trinity') { track([1.2, 0, 0], s[0], s[1]); punch(B.trinity, B.trinity + 6, 0.05); punch(B.cambridge, B.cambridge + 6, 0.06); }
  if (k === 'rules') { punch(B.rules, B.rules + 6, 0.06); punch(B.no, B.no + 6, 0.16); punch(B.dogs1, B.dogs1 + 6, 0.1); kick(B.dogs1, 0.02); }
  if (k === 'argue') { punch(B.reportedly, B.reportedly + 6, 0.05); punch(B.argued, B.argued + 6, 0.08); }
  if (k === 'book') { punch(B.never, B.never + 6, 0.06); punch(B.bears, B.bears + 6, 0.14); kick(B.bears, 0.015); }
  if (k === 'tame') { track([0.9, 0, 0], s[0], s[1]); punch(B.tame, B.tame + 6, 0.08); punch(B.bear1, B.bear1 + 6, 0.06); }
  if (k === 'letter') { punch(B.letter, B.letter + 6, 0.08); look([0, -0.1, 0], s[0], s[1]); }
  if (k === 'friend') { punch(B.friend, B.friend + 6, 0.1); kick(B.friend, 0.02); }
  if (k === 'finest') { punch(B.finest, B.finest + 6, 0.08); punch(B.world, B.world + 6, 0.1); kick(B.world, 0.03); }
  if (k === 'asked') { punch(B.meant, B.meant + 6, 0.08); track([0.3, 0, 0], s[0], s[1]); }
  if (k === 'sit') { punch(B.should, B.should + 6, 0.05); punch(B.sit, B.sit + 6, 0.12); }
  if (k === 'fellow') { punch(B.fellowship, B.fellowship + 6, 0.12); kick(B.fellowship, 0.03); }
  if (k === 'answer') { punch(B.answer, B.answer + 6, 0.1); }
  if (k === 'notamused') { punch(B.delighted, B.delighted + 6, 0.08); punch(B.not, B.not + 6, 0.14); shake(B.not + 1, B.not + 12, 0.03); }
  if (k === 'later') { look([0, -2.6, 0], s[0], s[1], [0, 0, 0]); track([1.2, 0.4, 0], s[0], s[1]); }
  if (k === 'newstead') { punch(B.newstead, B.newstead + 6, 0.05); punch(B.abbey, B.abbey + 6, 0.08); }
  if (k === 'dog') { punch(B.dog, B.dog + 6, 0.06); punch(B.boatswain, B.boatswain + 6, 0.12); kick(B.boatswain, 0.02); }
  if (k === 'monument') { look([0, 1.6, 0], s[0], s[1], [0, 0.6, 0]); track([0, 0.5, 0], s[0], s[1]); punch(B.monument, B.monument + 6, 0.06); }
  if (k === 'tomb') { punch(B.bigger, B.bigger + 6, 0.05); punch(B.tomb, B.tomb + 6, 0.12); kick(B.tomb, 0.03); }
  return c;
}
const HARD = new Set([B.byron, B.trinity, B.therules, B.rules2, B.new, B.finest, B.said, B.fellowship, B.that, B.wrote, B.newstead, B.got2, B.byrons2]);  /* same-set angle changes: hard cuts */
const CUTS = SH.slice(1).map((s) => s[0]).filter((g) => !HARD.has(g));
export function camAt(f) {
  const s = segAt(f), c = { ...cam(s[2], f) };
  for (const g of CUTS) { const d = f - g; if (d >= -4 && d < 4) { const k = d < 0 ? (d + 5) / 5 : (4 - d) / 5; c.fov *= d < 0 ? 1 - 0.3 * k * k : 1 + 0.26 * k * k; c.whip = true; } }
  c.fp = c.fp || c.l; c.focus = dist(c.p, c.fp); c.shadowAt = c.fp; return c;
}
export function gradeAt(f) {
  // no long white flashes: 2-frame pops on the bear reveal and the fellowship stamp only
  let flash = 0;
  for (const [c, a] of [[B.bear0, 0.14], [B.fellowship, 0.1]]) if (f >= c && f < c + 2) flash = Math.max(flash, a * (1 - (f - c) / 2));
  return { flash, look: 'office' };
}

// ---------- world state
export function worldAt(f, w) {
  for (const n of ['road', 'stadium', 'office', 'car']) if (w[n]) w[n].visible = false;
  w.dc.visible = false; w.curRoom = null; w.rooms.show(w, null);
}

// ---------- actors
const P = (f, o, seed, pos, opts = {}, extra = {}) => person(f, o, seed, pos, opts, extra);
const BEAR = (f, pos, opts = {}, extra = {}) => person(f, 'NIBS', 5, pos, { t: f, pose: 'sit', expr: 'happy', ...opts }, { s: 1.0, ...extra });
const DOG = (f, pos, opts = {}, extra = {}) => person(f, 'VCDOG', 7, pos, { t: f, pose: 'stand', expr: 'happy', ...opts }, { s: 0.72, ...extra });
const lin = (a, b, f0, f1, f) => lerp3(a, b, Math.max(0, Math.min(1, (f - f0) / (f1 - f0))));
export function actorsAt(f) {
  const s = segAt(f), k = actOf(s), A = [];
  if (k === 'hook') { const g = hg(f);
    A.push(BEAR(f, RM(-0.1, 0, -1.75), { expr: g < B.dogs0 - 4 && g > -30 ? 'happy' : 'surprised', chair: 1, bow: 1 }, { s: 1.0 }));
    A.push(P(f, 'BY_BYRON', 21, RM(0.72, 0, -1.3), { expr: g < B.dogs0 && g > -30 ? 'smug' : 'grin', view: '34L', prop: 'quill' })); }
  if (k === 'reveal') { const u = back(B.bear0 - 4, B.bear0 + 6, f);
    A.push(P(f, 'BY_BYRON', 21, CT(3.5, 0, -1.0), { expr: f < B.bear0 ? 'smug' : 'grin', view: '34L', prop: 'leash' }));
    if (f >= B.bear0 - 4) A.push(BEAR(f, CT(2.45, 0, -1.25), { expr: 'happy', pose: 'sit', bow: 1 }, { s: 0.7 + 0.3 * u })); }
  if (k === 'student') { const m = lin([0.8, 0, -6.4], [0.8, 0, -4.4], s[0] - 10, s[1] + 10, f);
    A.push(P(f, 'BY_BYRON', 21, CT(...m), { expr: 'smile', prop: 'books', mode: 'run', gait: 'walk', view: '34R' })); }
  if (k === 'rules') {
    A.push(P(f, 'BY_PORTER', 31, CT(-0.45, 0, -1.75), { expr: f < B.no ? 'smug' : 'mean', view: '34L', point: f >= B.rules ? 1 : undefined }));
    A.push(DOG(f, CT(-1.55, 0, -1.55), { expr: f < B.dogs1 ? 'smile' : 'sad', pose: 'sit' }, { s: 0.55 })); }
  if (k === 'argue') {
    A.push(P(f, 'BY_BYRON', 21, HL(-0.55, 0, -1.05), { expr: f < B.argued ? 'sly' : 'smug', view: '34L', point: f >= B.argued ? 1 : undefined }));
    A.push(P(f, 'BY_DON', 41, HL(0.75, 0, -2.0), { expr: 'thoughtful', view: '34L' }));
    A.push(P(f, 'BY_DON2', 42, HL(1.55, 0, -2.5), { expr: f < B.argued ? 'bored' : 'worried', view: '34L', prop: 'statute' })); }
  if (k === 'tame') { const m = lin([-0.2, 0, -0.6], [0.7, 0, -0.6], s[0] - 6, s[1] + 6, f);
    A.push(P(f, 'BY_BYRON', 21, CT(...m), { expr: 'grin', prop: 'leash', mode: 'run', gait: 'walk', view: '34R' }));
    A.push(BEAR(f, CT(m[0] - 1.0, 0, m[2] + 0.35), { expr: 'happy', pose: 'walk', phase: (f * 0.05) % 1 }, { s: 0.85 }));
    A.push(P(f, 'BY_PORTER', 31, CT(1.15, 0, -2.3), { expr: f < B.tame ? 'surprised' : 'shock', view: '34L' })); }
  if (k === 'letter') {
    A.push(P(f, 'BY_BYRON', 21, RM(1.55, 0, -1.75), { expr: 'dreamy', view: 'front', prop: 'quill' }));
    A.push(BEAR(f, RM(0.35, 0, -2.1), { expr: 'happy', pose: 'sit', bow: 1 }, { s: 0.8 })); }
  if (k === 'friend') {
    A.push(BEAR(f, RM(-0.1, 0, -1.75), { expr: 'happy', chair: 1, bow: 1 }));
    A.push(P(f, 'BY_BYRON', 21, RM(0.75, 0, -1.3), { expr: f < B.friend ? 'smile' : 'love', view: '34L' })); }
  if (k === 'finest') { A.push(BEAR(f, RM(-0.1, 0, -1.75), { expr: f < B.world ? 'happy' : 'relieved', chair: 1, bow: 1 })); }
  if (k === 'asked' || k === 'answer' || k === 'notamused') { const ang = k !== 'asked';
    A.push(P(f, 'BY_DON', 41, HL(-0.2, 0, -2.85), { expr: k === 'asked' ? (f < B.meant ? 'thoughtful' : 'surprised') : k === 'answer' ? 'shock' : 'angry', view: '34R', point: k === 'asked' && f >= B.meant ? 1 : undefined }));
    A.push(P(f, 'BY_DON2', 42, HL(0.75, 0, -3.0), { expr: k === 'asked' ? 'worried' : k === 'answer' ? 'shock' : 'mean', view: '34L', prop: 'statute' }));
    if (ang && k === 'notamused') A.push(BEAR(f, HL(-0.9, 0.62, -4.95), { expr: 'happy', gown: 1 }, { s: 0.95 })); }
  if (k === 'sit' || k === 'fellow') { const u = k === 'sit' ? back(B.sit - 2, B.sit + 8, f) : 1;
    if (k === 'sit') A.push(P(f, 'BY_BYRON', 21, HL(-1.55, 0, -2.6), { expr: 'grin', view: '34L', point: 1 }));
    A.push(BEAR(f, HL(0.0, 0.62, -4.95), { expr: 'happy', gown: k === 'fellow' || f >= B.sit ? 1 : 0 }, { s: 0.75 + 0.2 * u })); }
  if (k === 'later') { const m = lin([-3.6, 0, -4.2], [0.2, 0, -4.2], s[0], s[1] + 10, f);
    A.push(BEAR(f, AB(...m), { expr: 'happy', pose: 'walk', phase: (f * 0.05) % 1 }, { s: 0.9 })); }
  if (k === 'newstead') {
    A.push(P(f, 'BY_BYRON', 21, AB(0.3, 0, -1.4), { expr: 'happy', view: '34L', wave: 1 }));
    A.push(BEAR(f, AB(-0.95, 0, -1.9), { expr: 'happy', pose: 'sit', bow: 1 }, { s: 0.85 })); }
  if (k === 'dog') { const m = lin([1.0, 0, -2.5], [-0.05, 0, -2.2], s[0] - 6, B.boatswain, f);
    A.push(DOG(f, AB(...m), { expr: 'happy', pose: f < B.boatswain ? 'walk' : 'stand', flip: true }));
    A.push(BEAR(f, AB(-1.0, 0, -3.4), { expr: 'surprised', pose: 'sit' }, { s: 0.75 })); }
  if (k === 'monument') { A.push(DOG(f, AB(2.0, 0, -3.9), { expr: 'smile', pose: 'sit', flip: true }, { s: 0.6 })); }
  if (k === 'tomb') {
    A.push(P(f, 'BY_BYRON', 21, AB(1.55, 0, -3.2), { expr: f < B.tomb ? 'surprised' : 'amused', view: '34R' }, { s: 0.95 }));
    A.push(DOG(f, AB(2.55, 0, -3.9), { expr: 'happy', pose: 'sit', flip: true }, { s: 0.55 }));
    A.push(BEAR(f, AB(0.9, 0, -3.9), { expr: 'happy', pose: 'sit' }, { s: 0.7 })); }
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
const HOOK_CARD = ['COLLEGE BANNED DOGS', 'SO HE GOT A BEAR'];
export function fxAt(f) {
  const s = segAt(f), k = actOf(s), F2 = []; CURF = f; CURK = s[2];
  /* frame 0 already shows the twist card (full size at frame 0); hook2 replays it so the loop is seamless */
  if (k === 'hook') { F2.push({ fx: 'hcard', lines: HOOK_CARD, pos: SB(0, 0.0, 0.6, 0.42), size: SWD(0, 0.92, 0.42) }); }
  if (k === 'reveal') { sburst(f, B.bear0, 'reveal', -0.25, -0.1, 2, 0.6, F2); stars(f, B.bear0 + 4, 'reveal', -0.25, 0.1, 2, 0.45, F2, 24); stamp(f, B.bear0, ['A BEAR!'], 'reveal', 0.0, 0.64, 2.5, 0.4, F2); }
  if (k === 'gate') { stamp(f, B.y1807, ['1807'], 'gate', 0.0, 0.62, 3, 0.32, F2); }
  if (k === 'student') { sboard(f, s[0], ['STUDENT, AGE 19'], 'student', 0.0, 0.66, 2.4, 0.56, F2); }
  if (k === 'trinity') { sboard(f, s[0], ['TRINITY COLLEGE', 'CAMBRIDGE'], 'trinity', 0.0, 0.64, 3, 0.56, F2); }
  if (k === 'rules') { stamp(f, B.no, ['NO DOGS!'], 'rules', 0.0, 0.64, 1.2, 0.44, F2); }
  if (k === 'argue') { sboard(f, s[0], ['REPORTEDLY:'], 'argue', 0.0, 0.66, 2.4, 0.44, F2); bubble(f, B.argued + 4, ['BEARS?'], 'argue', -0.3, 0.32, 2.4, 0.2, -1, F2); }
  if (k === 'book') { stamp(f, B.bears, ['BEARS?', 'NOT MENTIONED'], 'book', 0.0, 0.62, 0.7, 0.5, F2); }
  if (k === 'tame') { stamp(f, B.tame, ['A TAME BEAR'], 'tame', 0.0, 0.64, 3, 0.5, F2); }
  if (k === 'letter') { sboard(f, s[0] + 2, ['HIS LETTER, 1807'], 'letter', 0.0, 0.66, 1.6, 0.52, F2); }
  if (k === 'friend') { sboard(f, s[0], ['"A NEW FRIEND"'], 'friend', 0.0, 0.66, 1.8, 0.46, F2); }
  if (k === 'finest') { stamp(f, B.finest, ['"THE FINEST', 'IN THE WORLD"'], 'finest', 0.0, 0.6, 1.8, 0.56, F2); stars(f, B.world, 'finest', 0.0, 0.05, 1.8, 0.5, F2, 24); sburst(f, B.world, 'finest', 0.0, 0.05, 1.8, 0.5, F2, '#ffe8a0'); }
  if (k === 'asked') { bubble(f, B.meant - 4, ['?!'], 'asked', 0.3, 0.4, 2.6, 0.16, -1, F2); sboard(f, s[0] + 2, ['WHAT WAS IT FOR?'], 'asked', 0.0, 0.66, 2.6, 0.5, F2); }
  if (k === 'sit') { sboard(f, s[0] + 2, ['HIS ANSWER:'], 'sit', 0.0, 0.66, 3, 0.44, F2); }
  if (k === 'fellow') { stamp(f, B.fellowship, ['"SHOULD SIT FOR', 'A FELLOWSHIP"'], 'fellow', 0.0, 0.6, 1.6, 0.58, F2); sburst(f, B.fellowship, 'fellow', 0.0, 0.0, 1.6, 0.55, F2); stars(f, B.fellowship + 4, 'fellow', 0.0, 0.1, 1.6, 0.45, F2, 24); }
  if (k === 'notamused') { stamp(f, B.delighted, ['"DELIGHTED', 'THEM NOT."'], 'notamused', 0.0, 0.6, 2.6, 0.56, F2); }
  if (k === 'newstead') { sboard(f, s[0], ['NEWSTEAD ABBEY'], 'newstead', 0.0, 0.66, 3, 0.56, F2); }
  if (k === 'dog') { sboard(f, B.boatswain - 4, ['BOATSWAIN'], 'dog', 0.0, 0.66, 1.8, 0.5, F2); }
  if (k === 'monument') { sboard(f, s[0] + 2, ['HIS MONUMENT'], 'monument', 0.0, 0.66, 3, 0.5, F2); }
  if (k === 'tomb') { stamp(f, B.tomb, ['BIGGER THAN', 'BYRON\'S OWN TOMB'], 'tomb', 0.0, 0.62, 3, 0.58, F2); }
  return F2;
}
