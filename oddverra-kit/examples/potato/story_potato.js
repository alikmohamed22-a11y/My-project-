// [PT-story] "How people were tricked into eating potatoes" timeline (frames from pt_beats.js, generated from work/words.json).
// Sets: pt_sets.js (field / village / palace / cell / dining) through setAt (main.js keeps the [VC-sets] world key 'vc').
// Pattern: story_velcro.js (slow push per shot, zoom-through whips on cuts, screen-pinned boards / bursts / stamps, punch-ins on beats).
// The motif is the guard who looks away: the cold open has a stern guard in front of a lantern-lit potato field while peasants sneak
// sacks out behind him; he winks on "fake". The legend (Prussia) and the story (Paris) replay it; the loop ends on the same guard.
// Sidekick: SPUDDY, a living potato. Hedges on screen: LEGEND SAYS / MYTH / REPORTEDLY / THE STORY GOES.
import * as S from './story.js';
import { B, NF as NF0 } from './pt_beats.js';
const { sm, eo, back, add3, dist, person } = S;

// 35-40 s loop format: [f0, f1, camera id, set mood, actors/world id (defaults to the camera id)]. A new angle every 1.1-2 s.
// Frame 0 = the payoff (the guarded field at night, sacks sneaking out behind the guard + the title card); the last shot pulls back
// into that exact framing so the rewatch loops ("...and that's how" -> "The potato became popular thanks to a fake security guard.").
const SH = [
  [0, B.fake, 'hook', 'fieldNight'],                  // The potato became popular thanks to a
  [B.fake, B.people, 'hook2', 'fieldNight'],          // fake security guard.
  [B.people, B.france, 'fear', 'village'],            // People feared potatoes.
  [B.france, B.y1748, 'ban', 'village'],              // France reportedly even banned growing them in
  [B.y1748, B.in56, 'ban2', 'village'],               // seventeen forty-eight.
  [B.in56, B.prussias, 'fred', 'palace'],             // In seventeen fifty-six,
  [B.prussias, B.ordered, 'fred2', 'palace'],         // Prussia's Frederick the Great
  [B.ordered, B.peasants, 'order', 'palace'],         // ordered officials to get
  [B.peasants, B.legend, 'plant', 'fieldDay'],        // peasants planting them.
  [B.legend, B.royal, 'legend', 'fieldDay'],          // Legend says he guarded a
  [B.royal, B.so, 'legend2', 'fieldDay'],             // royal potato field,
  [B.so, B.and, 'sneak', 'fieldNight'],               // so peasants decided it was valuable,
  [B.and, B.historians, 'steal', 'fieldNight'],       // and stole it.
  [B.historians, B.in2, 'myth', 'fieldNight'],        // Historians call that a myth.
  [B.in2, B.who, 'paris', 'parisDay'],                // In France, Antoine Parmentier,
  [B.who, B.reportedly2, 'cell', 'cell'],             // who ate potatoes as a prisoner in Prussia,
  [B.reportedly2, B.guards, 'trick', 'parisDay'],     // reportedly tried that trick:
  [B.guards, B.gone, 'day', 'parisDay'],              // guards on his field near Paris by day,
  [B.gone, B.goes, 'night', 'parisNight'],            // gone at night. The story
  [B.goes, B.he2, 'loot', 'parisNight'],              // goes, locals stole the crop.
  [B.he2, B.guests, 'dinner', 'dining'],              // He also hosted potato dinners for
  [B.guests, B.nothing, 'franklin', 'dining'],        // guests like Benjamin Franklin.
  [B.nothing, B.andthat, 'sells', 'fieldNight'],      // Nothing sells like a guard.
  [B.andthat, NF0, 'hook3', 'fieldNight', 'hook'],    // And that's how (loops back to frame 0)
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
const O = { field: [-168000, 0, 0], village: [-168000, 0, 800], palace: [-168000, 0, 1600], cell: [-170500, 0, 0], dining: [-170500, 0, 800] };
const at = (o) => (x, y, z) => [x + o[0], y + o[1], z + o[2]];
const FD = at(O.field), VG = at(O.village), PL = at(O.palace), CL = at(O.cell), DN = at(O.dining);
const lerp3 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
/* the loop: the last shot (hook3) plays the hook's pre-roll, so its last frame runs straight into frame 0 */
const hg = (f) => (f >= B.andthat ? f - NF0 : f);

// ---------- cameras
const C = (p, l, fov, cInf, fp) => ({ p, l, fov, cInf, fp: fp || l });
const V = {
  hook: C(FD(0.3, 1.45, 4.6), FD(0.1, 1.05, -1.2), 44, 1.4, FD(0.2, 1.1, 0.5)),
  hook2: C(FD(0.7, 1.7, 3.7), FD(0.2, 1.45, 0.3), 38, 1.6, FD(0.2, 1.5, 0.5)),
  fear: C(VG(0.85, 1.55, 4.9), VG(0.8, 1.0, -1.2), 50, 1.3, VG(0.8, 1.0, 0.5)),
  ban: C(VG(-0.8, 1.6, 2.0), VG(-1.7, 1.35, -2.6), 50, 1.3, VG(-1.6, 1.3, -2.2)),
  ban2: C(VG(-1.85, 1.55, -1.25), VG(-2.0, 1.5, -2.8), 40, 2.0, VG(-2.0, 1.5, -2.78)),
  fred: C(PL(0.6, 1.7, 3.6), PL(-0.1, 1.3, -2.6), 48, 1.2, PL(-0.4, 1.2, -2.6)),
  fred2: C(PL(-0.15, 1.72, -0.3), PL(-0.45, 1.6, -2.8), 38, 1.7, PL(-0.45, 1.6, -2.6)),
  order: C(PL(1.1, 1.6, 2.0), PL(0.1, 1.3, -2.2), 50, 1.3, PL(0.3, 1.3, -2.0)),
  plant: C(FD(0.1, 1.8, 5.0), FD(0.2, 0.8, -1.8), 50, 1.2, FD(0.2, 0.8, -1.3)),
  legend: C(FD(0.6, 2.5, 7.0), FD(0, 0.95, -2.2), 46, 1.0, FD(-0.8, 0.9, 0)),
  legend2: C(FD(1.4, 1.45, 4.4), FD(-0.2, 1.2, 0), 42, 1.4, FD(0.3, 1.2, 0.2)),
  sneak: C(FD(-0.6, 1.5, 5.8), FD(0.5, 1.0, -0.5), 48, 1.3, FD(-0.2, 1.0, 1.4)),
  steal: C(FD(0.9, 1.25, 4.8), FD(0.4, 0.9, -1.2), 48, 1.3, FD(0.6, 0.9, 0)),
  myth: C(FD(-0.2, 1.9, 6.0), FD(0.2, 0.9, -1.5), 46, 1.1, FD(0.4, 0.6, 2.2)),
  paris: C(FD(0.5, 1.55, 4.0), FD(-0.5, 1.2, -0.6), 46, 1.4, FD(-0.6, 1.2, 0.6)),
  cell: C(CL(-0.7, 1.45, 2.1), CL(0.5, 1.05, -1.2), 46, 1.6, CL(0.5, 1.1, -0.6)),
  trick: C(FD(0.0, 1.62, 2.3), FD(-0.6, 1.5, 0.4), 38, 1.7, FD(-0.6, 1.5, 0.6)),
  day: C(FD(-0.6, 1.6, 5.8), FD(0.2, 1.0, -1.0), 48, 1.2, FD(0.0, 1.0, 0.1)),
  night: C(FD(1.0, 1.5, 5.0), FD(0.6, 1.0, -1.0), 48, 1.2, FD(1.0, 1.0, 0.3)),
  loot: C(FD(-0.9, 1.25, 3.8), FD(0.4, 0.9, -1.6), 46, 1.4, FD(0.2, 0.9, -0.6)),
  dinner: C(DN(-0.2, 2.2, 4.4), DN(-0.25, 1.1, -2.0), 54, 1.1, DN(-0.3, 1.2, -2.3)),
  franklin: C(DN(0.45, 1.6, 0.2), DN(1.0, 1.45, -2.35), 38, 1.8, DN(1.0, 1.5, -2.35)),
  sells: C(FD(0.6, 1.6, 2.7), FD(0.2, 1.42, 0.3), 40, 1.6, FD(0.2, 1.5, 0.5)),
};
const push = (v, k, f0, f1, f) => { const t = sm(f0, f1, f); const d = [v.l[0] - v.p[0], v.l[1] - v.p[1], v.l[2] - v.p[2]], L = Math.hypot(...d), kk = Math.sign(k) * Math.min(Math.abs(k) * L, 1.6) / L; return { ...v, p: add3(v.p, d.map((x) => x * kk * t)) }; };
const PUSH = { hook: 0.06, hook2: 0.08, fear: 0.1, ban: 0.1, ban2: 0.12, fred: 0.08, fred2: 0.1, order: 0.08, plant: 0.08, legend: 0.06, legend2: 0.1, sneak: 0.1, steal: 0.06, myth: 0.08, paris: 0.08, cell: 0.1, trick: 0.1, day: 0.08, night: 0.06, loot: 0.08, dinner: 0.08, franklin: 0.1, sells: 0.1 };
// hook shot (and its loop pre-roll): the camera drifts in a slow arc; frame 0 = t at g = 0
const hookCam = (g) => { const v = V.hook, t = (g + 40) / (B.fake + 40); return { ...v, p: add3(v.p, [-0.25 * t, 0.04 * t, -0.35 * t]) }; };
function cam(k, f) {
  const s = segAt(f); let c = k === 'hook' || k === 'hook3' ? hookCam(hg(f)) : push(V[k] || V.hook, PUSH[k] ?? 0.08, s[0], s[1], f);
  const punch = (f0, f1, a) => { const t = eo(f0, f1, f); c = { ...c, fov: c.fov * (1 - a * t) }; };
  const kick = (f0, a) => { const t = Math.sin(Math.PI * Math.min(1, Math.max(0, (f - f0) / 6))) * a; c = { ...c, l: add3(c.l, [0, t, 0]) }; };
  const shake = (f0, f1, a) => { if (f < f0 || f > f1) return; const k2 = a * (1 - (f - f0) / (f1 - f0)); c = { ...c, l: add3(c.l, [Math.sin(f * 2.3) * k2, Math.cos(f * 3.1) * k2, 0]) }; };
  const look = (d, f0, f1, fd) => { const t = sm(f0, f1, f); c = { ...c, l: add3(c.l, d.map((x) => x * t)), fp: add3(c.fp, (fd || d).map((x) => x * t)) }; };
  const track = (d, f0, f1) => { const t = sm(f0, f1, f); c = { ...c, p: add3(c.p, d.map((x) => x * t)), l: add3(c.l, d.map((x) => x * t)), fp: add3(c.fp, d.map((x) => x * t)) }; };
  if (k === 'hook') { punch(B.popular, B.popular + 6, 0.05); }
  if (k === 'hook3') { const t = sm(s[0], s[1] - 2, f); c = { ...c, fov: c.fov * (0.82 + 0.18 * t) }; }
  if (k === 'hook2') { punch(B.fake, B.fake + 5, 0.08); punch(B.guard, B.guard + 6, 0.1); kick(B.guard, 0.04); }
  if (k === 'fear') { punch(B.feared, B.feared + 6, 0.08); punch(B.potatoes, B.potatoes + 6, 0.1); shake(B.potatoes, B.potatoes + 10, 0.03); }
  if (k === 'ban') { punch(B.france, B.france + 6, 0.06); punch(B.banned, B.banned + 6, 0.14); kick(B.banned, 0.05); }
  if (k === 'ban2') { punch(B.fortyeight, B.fortyeight + 6, 0.1); }
  if (k === 'fred') { punch(B.y1756, B.y1756 + 6, 0.06); track([-0.4, 0, 0], s[0], s[1]); }
  if (k === 'fred2') { punch(B.frederick, B.frederick + 6, 0.08); punch(B.great, B.great + 6, 0.1); kick(B.great, 0.04); }
  if (k === 'order') { punch(B.ordered, B.ordered + 6, 0.1); look([0.5, 0, 0], B.officials, B.officials + 14, [0.6, 0, 0]); }
  if (k === 'plant') { track([0.6, 0, 0], s[0], s[1]); punch(B.planting, B.planting + 6, 0.08); }
  if (k === 'legend') { punch(B.legend, B.legend + 6, 0.05); punch(B.guarded, B.guarded + 6, 0.1); }
  if (k === 'legend2') { track([-0.9, 0, 0], s[0], s[1]); punch(B.field, B.field + 6, 0.08); }
  if (k === 'sneak') { look([0.3, 0, 0], B.peasants2, B.valuable, [0.3, 0, 0]); punch(B.valuable, B.valuable + 6, 0.14); kick(B.valuable, 0.04); }
  if (k === 'steal') { look([1.0, 0.1, 0.6], s[0], s[1], [1.2, 0, 1.0]); punch(B.stole, B.stole + 6, 0.12); shake(B.stole, B.stole + 10, 0.03); }
  if (k === 'myth') { punch(B.historians, B.historians + 6, 0.05); punch(B.myth, B.myth + 6, 0.16); kick(B.myth, 0.05); shake(B.myth + 2, B.myth + 12, 0.03); }
  if (k === 'paris') { punch(B.france2, B.france2 + 6, 0.06); punch(B.parmentier, B.parmentier + 6, 0.12); }
  if (k === 'cell') { punch(B.ate, B.ate + 6, 0.08); punch(B.prisoner, B.prisoner + 6, 0.1); punch(B.prussia, B.prussia + 6, 0.06); }
  if (k === 'trick') { punch(B.trick, B.trick + 6, 0.14); kick(B.trick, 0.05); }
  if (k === 'day') { punch(B.guards, B.guards + 6, 0.06); punch(B.paris, B.paris + 6, 0.05); punch(B.day, B.day + 6, 0.08); }
  if (k === 'night') { punch(B.gone, B.gone + 6, 0.1); look([1.2, 0, 0], B.gone + 4, B.goes, [1.4, 0, 0]); }
  if (k === 'loot') { punch(B.locals, B.locals + 6, 0.06); punch(B.stole2, B.stole2 + 6, 0.1); punch(B.crop, B.crop + 6, 0.12); shake(B.crop, B.crop + 10, 0.03); }
  if (k === 'dinner') { punch(B.dinners, B.dinners + 6, 0.1); track([0.3, 0, 0], s[0], s[1]); }
  if (k === 'franklin') { punch(B.benjamin, B.benjamin + 6, 0.06); punch(B.franklin, B.franklin + 6, 0.12); kick(B.franklin, 0.04); }
  if (k === 'sells') { punch(B.sells, B.sells + 6, 0.08); punch(B.guard2, B.guard2 + 6, 0.12); kick(B.guard2, 0.04); }
  return c;
}
const HARD = new Set([B.fake, B.y1748, B.prussias, B.ordered, B.royal, B.and, B.historians, B.guards, B.guests]);  /* same-set angle changes: hard cuts */
const CUTS = SH.slice(1).map((s) => s[0]).filter((g) => !HARD.has(g));
export function camAt(f) {
  const s = segAt(f), c = { ...cam(s[2], f) };
  for (const g of CUTS) { const d = f - g; if (d >= -4 && d < 4) { const k = d < 0 ? (d + 5) / 5 : (4 - d) / 5; c.fov *= d < 0 ? 1 - 0.3 * k * k : 1 + 0.26 * k * k; c.whip = true; } }
  c.fp = c.fp || c.l; c.focus = dist(c.p, c.fp); c.shadowAt = c.fp; return c;
}
export function gradeAt(f) {
  // no long white flashes: a 2-frame pop on four big beats only
  let flash = 0;
  for (const [c, a] of [[B.banned, 0.15], [B.myth, 0.16], [B.trick, 0.14], [B.guard2, 0.12]]) if (f >= c && f < c + 2) flash = Math.max(flash, a * (1 - (f - c) / 2));
  return { flash, look: 'office' };
}

// ---------- world state
export function worldAt(f, w) {
  const k = actOf(segAt(f));
  for (const n of ['road', 'stadium', 'office', 'car']) if (w[n]) w[n].visible = false;
  w.dc.visible = false; w.curRoom = null; w.rooms.show(w, null);
  const V2 = w.vc; if (!V2) return;
  V2.setNotice(k === 'ban2' || (k === 'ban' && f >= B.banned - 2) ? 1 : 0);
  V2.setLanterns(k === 'night' ? 1 - 0.7 * sm(B.gone + 6, B.goes, f) : k === 'loot' ? 0.3 : 1);
}

// ---------- actors
const P = (f, o, seed, pos, opts = {}, extra = {}) => person(f, o, seed, pos, opts, extra);
const SPUD = (f, pos, opts = {}, extra = {}) => person(f, 'SPUDDY', 5, pos, { t: f, pose: 'stand', expr: 'smile', ...opts }, { s: 0.3, ...extra });
// a walker: from a to b over f0..f1 (eased), position only (main.js derives the gait from the motion)
const walk = (a, b, f0, f1, f) => lerp3(a, b, sm(f0, f1, f));
const lin = (a, b, f0, f1, f) => lerp3(a, b, Math.max(0, Math.min(1, (f - f0) / (f1 - f0))));
// the hook's sneaking peasants (field-local, g = loop-aware frame; positions continue across the loop seam)
const hookThieves = (g) => { const u = (g + 60) / 200; return [[-1.25 + 0.7 * u, 0, -1.9], [0.9 + 0.8 * u, 0, -2.7]]; };
export function actorsAt(f) {
  const s = segAt(f), k = actOf(s), A = [];
  if (k === 'hook') { const g = hg(f), th = hookThieves(g);
    A.push(P(f, 'PT_GUARD', 21, FD(0.2, 0, 0.5), { expr: g < B.fake ? 'determined' : 'sly', prop: 'musket', view: 'front' }));
    A.push(P(f, 'PT_PEAS1', 31, FD(...th[0]), { expr: 'sly', prop: 'sack', view: '34R' }));
    A.push(P(f, 'PT_PEAS2', 32, FD(...th[1]), { expr: 'excited', prop: 'sack', sackCol: '#a8844a', view: '34R' }));
    A.push(SPUD(f, FD(-1.4, 0, 1.1), { expr: g < B.fake - 6 ? 'sly' : 'happy', pose: g < B.fake - 6 ? 'hide' : 'point', flip: true }, { s: 0.26 })); }
  if (k === 'hook2') { const th = hookThieves(f);
    A.push(P(f, 'PT_GUARD', 21, FD(0.2, 0, 0.5), { expr: f < B.guard ? 'sly' : 'smug', prop: 'musket', view: 'front' }));
    A.push(P(f, 'PT_PEAS1', 31, FD(th[0][0] + 0.6, 0, th[0][2]), { expr: 'excited', prop: 'sack', view: '34R' })); }
  if (k === 'fear') { const rec = sm(B.feared - 4, B.feared + 6, f);
    A.push(P(f, 'PT_PEAS1', 31, VG(1.35 + 0.2 * rec, 0, 0.8 + 0.2 * rec), { expr: f < B.feared ? 'surprised' : 'shock', view: '34L' }));
    A.push(P(f, 'PT_PEAS2', 32, VG(0.4 - 0.2 * rec, 0, 0.7 + 0.2 * rec), { expr: f < B.feared ? 'worried' : 'shock', view: '34R' }));
    A.push(P(f, 'PT_PEAS3', 33, VG(1.75, 0, -2.4), { expr: 'mean', view: '34L' }));
    A.push(SPUD(f, VG(0.7, 0.95, -1.5), { expr: f < B.potatoes ? 'smile' : 'sad', pose: f < B.potatoes ? 'wave' : 'shrug' }, { s: 0.2 })); }
  if (k === 'ban' || k === 'ban2') {
    A.push(P(f, 'PT_OFFICIAL', 41, VG(-1.25, 0, -2.2), { expr: f < B.banned ? 'determined' : 'smug', view: '34L', point: f >= B.banned && f < B.y1748 ? 1 : undefined }));
    A.push(P(f, 'PT_PEAS2', 32, VG(-2.35, 0, -1.2), { expr: f < B.banned ? 'surprised' : 'shock', view: '34R' }));
    A.push(SPUD(f, VG(-1.75, 0, -1.9), { expr: f < B.banned ? 'worried' : 'shock', pose: 'shrug' }, { s: 0.2 })); }
  if (k === 'fred' || k === 'fred2' || k === 'order') {
    A.push(P(f, 'PT_FRED', 51, PL(-0.45, 0, -2.65), { expr: f < B.great ? 'determined' : f < B.ordered ? 'smug' : 'stern', view: k === 'order' ? '34R' : 'front', point: f >= B.ordered && f < B.peasants ? 1 : undefined }));
    A.push(P(f, 'PT_OFFICIAL', 41, PL(1.25, 0, -1.7), { expr: f < B.ordered ? 'smile' : 'nervous', view: '34L', prop: f >= B.officials ? 'scroll' : undefined }));
    A.push(SPUD(f, PL(0.17, 0.94, -1.72), { expr: f < B.ordered ? 'smile' : 'shock', pose: f < B.ordered ? 'wave' : 'shrug' }, { s: 0.11 })); }
  if (k === 'plant') {
    A.push(P(f, 'PT_PEAS1', 31, FD(-0.7, 0, -1.05), { expr: 'bored', prop: 'shovel', view: '34R' }));
    A.push(P(f, 'PT_PEAS3', 33, FD(0.3, 0, -1.9), { expr: 'sad', prop: 'basket', view: '34L' }));
    A.push(P(f, 'PT_PEAS2', 32, FD(1.0, 0, -1.2), { expr: 'worried', prop: 'potato', view: '34L' }));
    A.push(P(f, 'PT_OFFICIAL', 41, FD(-0.9, 0, 1.0), { expr: 'determined', prop: 'scroll', view: '34R' })); }
  if (k === 'legend' || k === 'legend2') { const m = k === 'legend' ? lin([1.6, 0, 0.05], [-0.6, 0, 0.05], B.legend, B.royal, f) : lin([1.9, 0, 0.25], [-1.0, 0, 0.25], B.royal, B.so, f);
    A.push(P(f, 'PT_GUARD', 21, FD(...m), { expr: 'determined', prop: 'musket', mode: 'march' }));
    A.push(P(f, 'PT_GUARD2', 22, FD(m[0] + 1.1, 0, m[2] - 0.3), { expr: 'smug', prop: 'musket', mode: 'march' }));
    if (k === 'legend') A.push(P(f, 'PT_FRED', 51, FD(-0.9, 0, 1.6), { expr: 'smug', view: '34R', point: f >= B.guarded ? 1 : undefined }));
    else A.push(SPUD(f, FD(-1.6, 0, 0.9), { expr: 'shock', pose: 'shrug' }, { s: 0.24 })); }
  if (k === 'sneak') { const cr = sm(B.peasants2, B.valuable, f);
    A.push(P(f, 'PT_GUARD', 21, FD(1.0, 0, 0.6), { expr: 'happy', prop: 'musket', view: '34L', sleep: 1 }));
    A.push(P(f, 'PT_PEAS1', 31, FD(-1.1 + 0.5 * cr, 0, 1.7 - 0.4 * cr), { expr: f < B.valuable ? 'thoughtful' : 'excited', view: '34R' }));
    A.push(P(f, 'PT_PEAS3', 33, FD(-0.3 + 0.4 * cr, 0, 2.1 - 0.3 * cr), { expr: f < B.valuable ? 'sly' : 'excited', view: '34R' }));
    A.push(SPUD(f, FD(0.6, 0, 1.4), { expr: 'sly', pose: 'hide' }, { s: 0.22 })); }
  if (k === 'steal') {
    A.push(P(f, 'PT_GUARD', 21, FD(1.0, 0, 0.6), { expr: f < B.stole ? 'happy' : 'sly', prop: 'musket', view: '34L', sleep: f < B.stole ? 1 : 0 }));
    A.push(P(f, 'PT_PEAS1', 31, FD(...walk([-0.8, 0, -1.6], [1.2, 0, 1.6], s[0], s[1] + 6, f)), { expr: 'excited', prop: 'sack' }));
    A.push(P(f, 'PT_PEAS3', 33, FD(...walk([0.3, 0, -2.4], [2.2, 0, 1.2], s[0] + 4, s[1] + 10, f)), { expr: 'laugh', prop: 'sack', sackCol: '#a8844a' }));
    A.push(P(f, 'PT_PEAS2', 32, FD(...walk([-1.8, 0, -2.0], [0.2, 0, 1.0], s[0] + 8, s[1] + 14, f)), { expr: 'excited', prop: 'potatoes' })); }
  if (k === 'myth') {
    A.push(P(f, 'PT_GUARD', 21, FD(0.7, 0, 0.5), { expr: f < B.myth ? 'smug' : 'surprised', prop: 'musket', view: '34L' }));
    A.push(SPUD(f, FD(-0.3, 0, 1.6), { expr: f < B.myth ? 'smile' : 'smug', pose: f < B.myth ? 'stand' : 'shrug' }, { s: 0.3 })); }
  if (k === 'paris' || k === 'trick') {
    A.push(P(f, 'PT_PARM', 61, FD(-0.6, 0, 0.6), { expr: k === 'paris' ? (f < B.parmentier ? 'smile' : 'proud') : f < B.trick ? 'thoughtful' : 'sly', view: '34R', prop: 'potato' }));
    A.push(SPUD(f, FD(0.6, 0, 1.0), { expr: f < B.trick && k === 'trick' ? 'smile' : 'happy', pose: k === 'trick' && f >= B.trick ? 'cheer' : 'wave', flip: true }, { s: 0.24 })); }
  if (k === 'cell') {
    A.push(P(f, 'PT_PARMIN', 62, CL(0.45, 0, -0.75), { expr: f < B.ate ? 'sad' : f < B.prisoner ? 'surprised' : 'happy', view: '34L', prop: 'potato' }));
    A.push(SPUD(f, CL(1.2, 0.5, -1.25), { expr: f < B.ate ? 'worried' : 'love', pose: f < B.ate ? 'stand' : 'cheer' }, { s: 0.12 })); }
  if (k === 'day') { const m = lin([-1.0, 0, 0.1], [1.0, 0, 0.1], s[0], s[1], f);
    A.push(P(f, 'PT_FGUARD', 71, FD(...m), { expr: 'determined', prop: 'musket', mode: 'march' }));
    A.push(P(f, 'PT_FGUARD2', 72, FD(m[0] - 1.3, 0, -0.2), { expr: 'stern', prop: 'musket', mode: 'march' }));
    A.push(P(f, 'PT_PARM', 61, FD(-3.0, 0, 0.9), { expr: 'sly', view: '34R' }));
    A.push(P(f, 'PT_LOCAL1', 81, FD(2.9, 0, 1.6), { expr: 'surprised', view: '34L' })); }
  if (k === 'night') { const m = walk([0.4, 0, 0.1], [4.6, 0, 0.6], B.gone, B.goes + 10, f);
    A.push(P(f, 'PT_FGUARD', 71, FD(...m), { expr: 'happy', prop: 'lamp' }));
    A.push(P(f, 'PT_FGUARD2', 72, FD(m[0] - 0.9, 0, m[2] - 0.3), { expr: 'smile', prop: 'musket' }));
    A.push(SPUD(f, FD(-0.6, 0, 1.2), { expr: f < B.night ? 'smile' : 'sly', pose: f < B.night ? 'wave' : 'hide' }, { s: 0.24 })); }
  if (k === 'loot') {
    A.push(P(f, 'PT_LOCAL1', 81, FD(...walk([-1.6, 0, 1.6], [-0.6, 0, -1.6], s[0], B.stole2, f).map((v, i) => v + (f > B.crop ? [1.6, 0, 3.0][i] * sm(B.crop, s[1] + 10, f) : 0))), { expr: f < B.crop ? 'sly' : 'excited', prop: f > B.crop - 6 ? 'sack' : undefined }));
    A.push(P(f, 'PT_LOCAL2', 82, FD(...walk([2.4, 0, 1.4], [0.8, 0, -2.0], s[0] + 4, B.stole2 + 4, f).map((v, i) => v + (f > B.crop ? [0.8, 0, 3.0][i] * sm(B.crop + 2, s[1] + 12, f) : 0))), { expr: f < B.crop ? 'sly' : 'laugh', prop: f > B.crop - 4 ? 'potatoes' : undefined }));
    A.push(P(f, 'PT_PEAS4', 83, FD(...walk([0.4, 0, 2.2], [0.1, 0, -0.9], s[0] + 6, s[1], f)), { expr: 'excited', prop: 'potato' }, { s: 0.78 })); }
  if (k === 'dinner' || k === 'franklin') {
    A.push(P(f, 'PT_PARM', 61, DN(-0.75, 0, -2.35), { expr: 'proud', view: 'front', prop: 'plate', cheer: k === 'dinner' && f >= B.dinners ? 0.6 : undefined }));
    A.push(P(f, 'PT_LADY', 91, DN(-1.6, 0, -2.4), { expr: 'happy', view: '34R', prop: 'fork' }));
    A.push(P(f, 'PT_FRANK', 92, DN(1.0, 0, -2.35), { expr: f < B.franklin ? 'smile' : 'laugh', view: '34L', prop: 'fork' }));
    A.push(SPUD(f, DN(0.65, 0.84, -1.38), { expr: f < B.dinners ? 'shock' : 'love', pose: f < B.dinners ? 'shrug' : 'cheer' }, { s: 0.1 })); }
  if (k === 'sells') {
    A.push(P(f, 'PT_GUARD', 21, FD(0.2, 0, 0.5), { expr: f < B.guard2 ? 'smug' : 'sly', prop: 'musket', view: 'front' }));
    A.push(P(f, 'PT_PEAS3', 33, FD(...lin([-1.6, 0, -1.6], [0.2, 0, -1.9], s[0], s[1], f)), { expr: 'excited', prop: 'sack' })); }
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
const HOOK_CARD = ['POTATOES GOT', 'POPULAR THANKS TO', 'A FAKE GUARD'];
export function fxAt(f) {
  const s = segAt(f), k = actOf(s), F2 = []; CURF = f; CURK = s[2];
  /* frame 0 already shows the twist card (full size at frame 0); hook3 replays it so the loop is seamless */
  if (k === 'hook') { F2.push({ fx: 'hcard', lines: HOOK_CARD, pos: SB(0, 0.0, 0.56, 2), size: SWD(0, 0.92, 2) }); }
  if (k === 'hook2') { stamp(f, B.fake, ['FAKE!'], 'hook2', 0.0, 0.64, 1, 0.3, F2, B.guard - 2); sboard(f, B.guard - 2, ['SECURITY GUARD'], 'hook2', 0.0, 0.66, 1, 0.5, F2); sburst(f, B.guard, 'hook2', 0.25, 0.35, 1, 0.3, F2); }
  if (k === 'fear') { sboard(f, s[0], ['PEOPLE FEARED', 'POTATOES'], 'fear', 0.0, 0.66, 3, 0.5, F2); bubble(f, B.potatoes + 2, ['EWW!'], 'fear', 0.45, 0.25, 3, 0.2, -1, F2); }
  if (k === 'ban') { stamp(f, B.france, ['FRANCE'], 'ban', 0.0, 0.64, 2.4, 0.34, F2, B.banned - 2); sboard(f, B.banned - 2, ['BANNED?', '(REPORTEDLY)'], 'ban', 0.0, 0.66, 2.4, 0.46, F2); sburst(f, B.banned, 'ban', -0.1, 0.1, 2.4, 0.4, F2, '#ffb0a0'); }
  if (k === 'ban2') { sboard(f, B.y1748, ['(REPORTEDLY)'], 'ban2', 0.0, 0.68, 1, 0.42, F2); sburst(f, B.fortyeight, 'ban2', 0.0, -0.3, 1, 0.5, F2, '#ffb0a0'); }
  if (k === 'fred') { stamp(f, B.y1756, ['1756'], 'fred', 0.0, 0.62, 3, 0.32, F2); }
  if (k === 'fred2') { sboard(f, B.frederick - 2, ['FREDERICK THE GREAT', 'KING OF PRUSSIA'], 'fred2', 0.0, 0.66, 1, 0.6, F2); sburst(f, B.great, 'fred2', 0.0, 0.45, 1, 0.4, F2); }
  if (k === 'order') { stamp(f, B.ordered, ['ORDERED!'], 'order', 0.0, 0.64, 2.4, 0.4, F2, B.officials + 4); sboard(f, B.officials + 4, ['THE "POTATO ORDER"'], 'order', 0.0, 0.66, 2.4, 0.56, F2); }
  if (k === 'plant') { sboard(f, s[0], ['PLANT THEM!'], 'plant', 0.0, 0.66, 3, 0.46, F2); }
  if (k === 'legend') { sboard(f, s[0], ['LEGEND SAYS...'], 'legend', 0.0, 0.66, 3, 0.5, F2); }
  if (k === 'legend2') { sboard(f, s[0], ['A GUARDED', 'ROYAL FIELD'], 'legend2', 0.0, 0.66, 3, 0.46, F2); }
  if (k === 'sneak') { sboard(f, s[0], ['LEGEND SAYS...'], 'sneak', 0.0, 0.66, 3, 0.44, F2, B.valuable - 2); bubble(f, B.valuable - 2, ['MUST BE', 'VALUABLE!'], 'sneak', -0.3, 0.3, 3, 0.36, 1, F2); }
  if (k === 'steal') { stamp(f, B.stole, ['STOLEN!'], 'steal', 0.0, 0.62, 3, 0.42, F2); sburst(f, B.stole, 'steal', 0.2, 0.0, 3, 0.4, F2); }
  if (k === 'myth') { sboard(f, B.historians - 2, ['HISTORIANS SAY:'], 'myth', 0.0, 0.66, 3, 0.46, F2); stamp(f, B.myth, ['MYTH!'], 'myth', 0.0, 0.3, 3, 0.5, F2); sburst(f, B.myth, 'myth', 0.0, 0.3, 3, 0.6, F2, '#ffb0a0'); }
  if (k === 'paris') { stamp(f, B.france2, ['FRANCE'], 'paris', 0.0, 0.64, 3, 0.34, F2, B.antoine - 2); sboard(f, B.antoine - 2, ['ANTOINE', 'PARMENTIER'], 'paris', 0.0, 0.66, 3, 0.46, F2); }
  if (k === 'cell') { sboard(f, B.prisoner - 4, ['A PRISONER', 'IN PRUSSIA'], 'cell', 0.0, 0.66, 2.4, 0.44, F2); stars(f, B.ate + 4, 'cell', 0.1, 0.0, 2.4, 0.3, F2, 24); }
  if (k === 'trick') { sboard(f, s[0], ['REPORTEDLY...'], 'trick', 0.0, 0.66, 1, 0.44, F2, B.trick - 2); stamp(f, B.trick, ['SAME TRICK!'], 'trick', 0.0, 0.64, 1, 0.46, F2); sburst(f, B.trick, 'trick', -0.25, 0.35, 1, 0.4, F2); stars(f, B.trick + 2, 'trick', -0.25, 0.35, 1, 0.3, F2, 24); }
  if (k === 'day') { sboard(f, s[0], ['BY DAY:', 'GUARDS'], 'day', 0.0, 0.66, 3, 0.4, F2); sboard(f, B.paris - 2, ['NEAR PARIS'], 'day', 0.0, 0.4, 3, 0.36, F2); }
  if (k === 'night') { stamp(f, B.gone, ['AT NIGHT:', 'GONE!'], 'night', 0.0, 0.62, 3, 0.42, F2); }
  if (k === 'loot') { sboard(f, s[0], ['THE STORY GOES...'], 'loot', 0.0, 0.66, 3, 0.5, F2, B.crop - 2); stamp(f, B.crop, ['SWIPED!'], 'loot', 0.0, 0.62, 3, 0.4, F2); sburst(f, B.crop, 'loot', 0.0, 0.0, 3, 0.4, F2); }
  if (k === 'dinner') { sboard(f, B.dinners - 4, ['POTATO DINNERS'], 'dinner', 0.0, 0.66, 3, 0.5, F2); stars(f, B.dinners, 'dinner', 0.0, 0.1, 3, 0.4, F2, 30); }
  if (k === 'franklin') { sboard(f, B.benjamin - 2, ['BENJAMIN', 'FRANKLIN'], 'franklin', 0.0, 0.66, 1, 0.42, F2); sburst(f, B.franklin, 'franklin', 0.0, 0.3, 1, 0.4, F2); }
  if (k === 'sells') { sboard(f, s[0], ['NOTHING SELLS', 'LIKE A GUARD'], 'sells', 0.0, 0.66, 1, 0.5, F2); sburst(f, B.guard2, 'sells', 0.25, 0.4, 1, 0.3, F2); }
  return F2;
}
