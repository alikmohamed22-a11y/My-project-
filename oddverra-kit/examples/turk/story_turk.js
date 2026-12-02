// [TK-story] "The world's first chess robot was a man in a box" (the Mechanical Turk) timeline (frames from tk_beats.js, generated from
// work/words.json). Sets: tk_sets.js (hall / inner / map / stage / museum / modern) through setAt. Pattern: story_velcro.js (slow push per
// shot, zoom-through whips on cuts, screen-pinned boards / stamps, punch-ins on beats). The motif is THE CABINET: frame 0 shows it open
// with the hidden chess master inside by candlelight under the twist card; the doors open on "nothing but gears", the gears hide him,
// the stage and the museum fire use the same cabinet, and the last shot pulls back into the frame-0 framing so the rewatch loops
// ("...remember:" -> "The world's first chess robot was a man in a box.").
import * as S from './story.js';
import { B, NF as NF0 } from './tk_beats.js';
import { CAB, MAPY } from './tk_sets.js';
const { sm, eo, back, add3, dist, q, person } = S;

// [f0, f1, camera id, set mood, actors/world id (defaults to the camera id)]
const SH = [
  [0, B.man, 'hook', 'hallNight'],                       // The world's first chess robot
  [B.man, B.in1770, 'hookIn', 'hallNight', 'hook'],      // was a man in a box.
  [B.in1770, B.wolfgang, 'court', 'hallDay'],            // In 1770,
  [B.wolfgang, B.dazzle, 'kemp', 'hallDay', 'court'],    // Wolfgang von Kempelen built the Turk
  [B.dazzle, B.before, 'empress', 'hallDay', 'court'],   // to dazzle Empress Maria Theresa.
  [B.before, B.nothing, 'doors', 'hallDay', 'court'],    // Before each game, he opened its doors:
  [B.nothing, B.then, 'gears', 'inner'],                 // nothing but gears.
  [B.then, B.for, 'play', 'hallDay', 'court'],           // Then it played, and usually won.
  [B.for, B.toured, 'map', 'map'],                       // For about eighty-four years
  [B.toured, B.reportedly, 'map2', 'map', 'map'],        // it toured Europe and America,
  [B.reportedly, B.benjamin, 'nap', 'hallNight'],        // reportedly playing Napoleon
  [B.benjamin, B.the2, 'frank', 'hallNight'],            // and Benjamin Franklin.
  [B.the2, B.hidden, 'secret', 'inner'],                 // The secret? A chess master
  [B.hidden, B.gears2, 'slide', 'inner', 'secret'],      // hidden inside, sliding behind the gears,
  [B.gears2, B.later, 'candle', 'inner', 'secret'],      // playing by candlelight.
  [B.later, B.and2, 'stage', 'stage'],                   // Later, Johann Maelzel kept the show going,
  [B.and2, B.essay, 'poe', 'stage'],                     // and Edgar Allan Poe wrote
  [B.essay, B.in1854, 'essay', 'stage', 'poe'],          // an essay guessing the trick.
  [B.in1854, B.fire, 'museum', 'museum'],                // In 1854,
  [B.fire, B.so, 'fire', 'fire', 'museum'],              // a fire in Philadelphia destroyed it.
  [B.so, B.remember, 'modern', 'modern'],                // So next time a computer beats you at chess,
  [B.remember, NF0, 'hook2', 'hallNight', 'hook'],       // remember: (loops back to frame 0)
];
export const NF = NF0;
const segAt = (f) => SH.find((s) => f >= s[0] && f < s[1]) || SH[SH.length - 1];
const actOf = (s) => s[4] || s[2];
export function shotAt(f) { const s = segAt(f); return { id: SH.indexOf(s) + 1, f0: s[0], f1: s[1], light: 'day', kind: actOf(s) }; }
export const roomAt = () => null;
export const lightFor = () => S.LIGHTS_.office;
export const TALKER = {};
export const setAt = (f) => ['tk', segAt(f)[3]];
export const SHOTS = SH;

// ---------- places (set-local -> world)
const O = { hall: [-200000, 0, 0], inner: [-200000, 0, 800], map: [-200000, 0, 1600], stage: [-202500, 0, 0], museum: [-202500, 0, 800], modern: [-202500, 0, 1600] };
const at = (o) => (x, y, z) => [x + o[0], y + o[1], z + o[2]];
const HL = at(O.hall), IN = at(O.inner), MP = at(O.map), SG = at(O.stage), MU = at(O.museum), MO = at(O.modern);
const SGC = [0.6, 0.9, -0.6], MUC = [0, 0, -0.4];   // stage / museum cabinet origins

// ---------- cameras
const C = (p, l, fov, cInf, fp) => ({ p, l, fov, cInf, fp: fp || l });
const V = {
  hook: C(HL(0.12, 1.42, 3.9), HL(0.04, 1.18, 0), 44, 1.6, HL(0.1, 0.9, 0)),
  hookIn: C(HL(0.5, 0.78, 1.85), HL(0.34, 0.52, 0), 40, 1.8, HL(0.36, 0.5, -0.1)),
  court: C(HL(-1.6, 2.6, 7.6), HL(0, 1.2, -1), 46, 1.0, HL(0, 1.0, 0)),
  kemp: C(HL(-1.9, 1.35, 2.7), HL(-0.3, 1.15, -0.2), 42, 1.4, HL(-0.6, 1.1, 0)),
  empress: C(HL(-0.9, 1.5, 1.4), HL(2.6, 1.15, -2.2), 40, 1.3, HL(2.9, 1.1, -1.9)),
  doors: C(HL(0.25, 0.95, 2.45), HL(0, 0.62, 0), 44, 1.6, HL(0, 0.6, 0.3)),
  gears: C(IN(-0.6, 1.7, 1.6), IN(-1.4, 1.75, -2.2), 46, 1.6, IN(-1.4, 1.8, -2.2)),
  play: C(HL(1.6, 1.6, 2.9), HL(0.4, 1.1, -0.2), 42, 1.5, HL(0.4, 1.0, 0)),
  map: C(MP(1.4, MAPY + 1.9, 1.5), MP(1.0, MAPY, -0.4), 44, 1.2, MP(1.0, MAPY, -0.4)),
  map2: C(MP(0.6, MAPY + 1.8, 1.6), MP(0.2, MAPY, -0.3), 46, 1.2, MP(0, MAPY, -0.3)),
  nap: C(HL(1.7, 1.5, 3.3), HL(0.45, 1.1, -0.1), 44, 1.5, HL(0.6, 1.0, 0.3)),
  frank: C(HL(-1.7, 1.45, 3.3), HL(-0.45, 1.1, -0.1), 44, 1.5, HL(-0.6, 1.0, 0.3)),
  secret: C(IN(0.3, 1.7, 5.2), IN(0, 1.6, -1), 54, 1.2, IN(-0.8, 1.2, 0)),
  slide: C(IN(-1.2, 1.3, 3.4), IN(0, 1.2, -0.5), 50, 1.4, IN(0, 1.0, 0)),
  candle: C(IN(-1.4, 1.45, 2.7), IN(0.1, 1.75, -0.5), 48, 1.5, IN(-0.2, 1.4, 0.1)),
  stage: C(SG(0.9, 1.9, 6.4), SG(0.4, 1.9, -1), 46, 1.0, SG(0.5, 1.4, -0.5)),
  poe: C(SG(-3.2, 1.25, 5.6), SG(0.2, 1.6, -0.5), 44, 1.2, SG(-1.8, 1.0, 3.2)),
  essay: C(SG(-1.2, 1.65, 1.0), SG(-1.95, 1.15, 3.25), 44, 1.6, SG(-1.95, 1.1, 3.25)),
  museum: C(MU(0.3, 1.7, 5.4), MU(0, 1.3, -1), 46, 1.0, MU(0, 1.0, -0.4)),
  fire: C(MU(-0.8, 1.4, 3.4), MU(0, 1.25, -0.6), 46, 1.2, MU(0, 1.0, -0.4)),
  modern: C(MO(0.75, 1.35, 0.3), MO(-0.05, 1.05, -1.6), 44, 1.4, MO(0, 1.0, -1.5)),
};
const push = (v, k, f0, f1, f) => { const t = sm(f0, f1, f); const d = [v.l[0] - v.p[0], v.l[1] - v.p[1], v.l[2] - v.p[2]], L = Math.hypot(...d), kk = Math.sign(k) * Math.min(Math.abs(k) * L, 1.6) / L; return { ...v, p: add3(v.p, d.map((x) => x * kk * t)) }; };
const PUSH = { hook: 0.06, hookIn: 0.1, hook2: 0, court: 0.12, kemp: 0.1, empress: 0.1, doors: 0.12, gears: 0.14, play: 0.1, map: 0.1, map2: 0.08, nap: 0.1, frank: 0.12, secret: 0.1, slide: 0.06, candle: 0.12, stage: 0.08, poe: 0.1, essay: 0.14, museum: 0.1, fire: 0.12, modern: 0.12 };
const lerp3 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
function cam(k, f) {
  const s = segAt(f); let c = push(V[k] || V.hook, PUSH[k] ?? 0.08, s[0], s[1], f);
  const punch = (f0, f1, a) => { const t = eo(f0, f1, f); c = { ...c, fov: c.fov * (1 - a * t) }; };
  const kick = (f0, a) => { const t = Math.sin(Math.PI * Math.min(1, Math.max(0, (f - f0) / 6))) * a; c = { ...c, l: add3(c.l, [0, t, 0]) }; };
  const shake = (f0, f1, a) => { if (f < f0 || f > f1) return; const k2 = a * (1 - (f - f0) / (f1 - f0)); c = { ...c, l: add3(c.l, [Math.sin(f * 2.3) * k2, Math.cos(f * 3.1) * k2, 0]) }; };
  const look = (d, f0, f1, fd) => { const t = sm(f0, f1, f); c = { ...c, l: add3(c.l, d.map((x) => x * t)), fp: add3(c.fp, (fd || d).map((x) => x * t)) }; };
  const move = (p, l, f0, f1, fov, fp) => { const t = sm(f0, f1, f); c = { ...c, p: lerp3(c.p, p, t), l: lerp3(c.l, l, t), fp: lerp3(c.fp, fp || l, t), fov: fov ? c.fov + (fov - c.fov) * t : c.fov }; };
  if (k === 'hook') { punch(B.robot, B.robot + 6, 0.05); }
  if (k === 'hookIn') { punch(B.box, B.box + 6, 0.12); kick(B.box, 0.04); shake(B.box + 2, B.box + 12, 0.02); }
  if (k === 'hook2') { const t = sm(s[0], s[1] - 1, f); c = { p: lerp3(V.hookIn.p, V.hook.p, t), l: lerp3(V.hookIn.l, V.hook.l, t), fp: lerp3(V.hookIn.fp, V.hook.fp, t), fov: V.hookIn.fov + (V.hook.fov - V.hookIn.fov) * t, cInf: V.hook.cInf }; }
  if (k === 'court') { move(HL(-0.9, 1.9, 5.6), HL(0, 1.25, -0.6), s[0], s[1] + 10); punch(B.y1770, B.y1770 + 6, 0.08); }
  if (k === 'kemp') { punch(B.kempelen, B.kempelen + 6, 0.05); look([0.3, 0.12, 0], B.built - 4, B.turk, [0.3, 0, 0]); punch(B.turk, B.turk + 6, 0.12); kick(B.turk, 0.04); }
  if (k === 'empress') { punch(B.empress, B.empress + 6, 0.06); punch(B.theresa, B.theresa + 6, 0.08); }
  if (k === 'doors') { punch(B.game, B.game + 6, 0.05); move(HL(0.15, 0.85, 1.9), HL(-0.2, 0.55, 0), B.opened - 6, B.doors + 8); punch(B.doors, B.doors + 6, 0.08); }
  if (k === 'gears') { const t = sm(s[0], s[0] + 12, f); c = { ...c, fov: c.fov * (1.3 - 0.3 * t), roll: 0.05 * Math.sin(f * 0.05) }; punch(B.gears, B.gears + 6, 0.12); kick(B.gears, 0.04); }
  if (k === 'play') { punch(B.played, B.played + 6, 0.06); punch(B.won, B.won + 6, 0.14); kick(B.won, 0.05); shake(B.won + 2, B.won + 14, 0.03); }
  if (k === 'map') { move(MP(1.0, MAPY + 1.6, 1.3), MP(0.8, MAPY, -0.45), s[0], s[1] + 6); punch(B.eighty, B.eighty + 6, 0.08); }
  if (k === 'map2') { move(MP(-1.2, MAPY + 1.7, 1.5), MP(-1.55, MAPY, -0.2), s[0], s[1], 44); punch(B.america, B.america + 6, 0.08); }
  if (k === 'nap') { punch(B.napoleon, B.napoleon + 6, 0.12); kick(B.napoleon, 0.04); }
  if (k === 'frank') { punch(B.franklin, B.franklin + 6, 0.1); }
  if (k === 'secret') { punch(B.secret, B.secret + 6, 0.08); move(IN(-0.2, 1.45, 3.6), IN(-0.7, 1.3, -0.5), B.secret + 8, B.hidden, 50); punch(B.master, B.master + 6, 0.06); }
  if (k === 'slide') { const x = SEAT(f); c = { ...c, p: add3(c.p, [x * 0.7, 0, 0]), l: add3(c.l, [x * 0.9, 0, 0]), fp: add3(c.fp, [x, 0, 0]) }; punch(B.inside, B.inside + 6, 0.06); punch(B.sliding, B.sliding + 6, 0.06); punch(B.behind, B.behind + 6, 0.05); }
  if (k === 'candle') { punch(B.playing2, B.playing2 + 6, 0.06); look([-0.3, -0.35, 0.3], B.candle - 6, B.candle + 4, [-0.2, -0.2, 0.3]); punch(B.candle, B.candle + 8, 0.12); }
  if (k === 'stage') { punch(B.johann, B.johann + 6, 0.05); punch(B.maelzel, B.maelzel + 6, 0.1); kick(B.maelzel, 0.04); look([-0.7, 0, 0], B.show - 2, B.going + 8, [-0.6, 0, 0]); }
  if (k === 'poe') { punch(B.poe, B.poe + 6, 0.12); kick(B.poe, 0.04); }
  if (k === 'essay') { punch(B.guessing, B.guessing + 6, 0.1); punch(B.trick, B.trick + 6, 0.12); kick(B.trick, 0.04); }
  if (k === 'museum') { punch(B.y1854, B.y1854 + 6, 0.08); }
  if (k === 'fire') { punch(B.fire, B.fire + 6, 0.08); punch(B.philly, B.philly + 6, 0.06); punch(B.destroyed, B.destroyed + 6, 0.12); shake(B.destroyed, B.destroyed + 30, 0.05); }
  if (k === 'modern') { punch(B.computer, B.computer + 6, 0.06); punch(B.beats, B.beats + 6, 0.12); kick(B.beats, 0.05); shake(B.beats + 2, B.beats + 12, 0.03); punch(B.chess3, B.chess3 + 6, 0.06); }
  return c;
}
// inner: the seat travels from the open middle to behind the gear wall while he "slides behind the gears"
const SEAT = (f) => -0.9 + 2.6 * sm(B.sliding - 4, B.gears2 - 2, f);
const HARD = new Set([B.man, B.wolfgang, B.dazzle, B.before, B.toured, B.benjamin, B.hidden, B.gears2, B.essay, B.fire, B.remember]);  /* same-set angle changes: hard cuts */
const CUTS = SH.slice(1).map((s) => s[0]).filter((g) => !HARD.has(g));
export function camAt(f) {
  const s = segAt(f), c = { ...cam(s[2], f) };
  for (const g of CUTS) { const d = f - g; if (d >= -4 && d < 4) { const k = d < 0 ? (d + 5) / 5 : (4 - d) / 5; c.fov *= d < 0 ? 1 - 0.3 * k * k : 1 + 0.26 * k * k; c.whip = true; } }
  c.fp = c.fp || c.l; c.focus = dist(c.p, c.fp); c.shadowAt = c.fp; return c;
}
export function gradeAt(f) {
  // no long white flashes: a 2-frame pop on the big beats only
  let flash = 0;
  for (const [c, a] of [[B.box, 0.16], [B.won, 0.14], [B.secret, 0.12], [B.destroyed, 0.16], [B.beats, 0.12]]) if (f >= c && f < c + 2) flash = Math.max(flash, a * (1 - (f - c) / 2));
  return { flash, look: 'office' };
}

// ---------- world state
export function worldAt(f, w) {
  const s = segAt(f), k = actOf(s);
  for (const n of ['road', 'stadium', 'office', 'car']) if (w[n]) w[n].visible = false;
  w.dc.visible = false; w.curRoom = null; w.rooms.show(w, null);
  const T = w.tk; if (!T) return;
  // hall cabinet: open in the hook (the man inside), swinging open on "opened its doors", shut while it plays
  const doorsHall = k === 'hook' ? 1 : s[2] === 'doors' ? sm(B.opened - 2, B.doors + 10, f) : 0;
  T.setDoors('hall', doorsHall); T.setGlowIn('hall', k === 'hook' ? 1 : 0); T.setGears(k === 'gears' || s[2] === 'doors' ? 1.6 : 1);
  T.setMove('hall', s[2] === 'play' ? sm(B.played + 2, B.usually + 4, f) : s[2] === 'nap' ? sm(B.napoleon + 4, B.napoleon + 16, f) : 0);
  T.setDoors('stage', 0); T.setGlowIn('stage', 0); T.setDoors('museum', 0); T.setGlowIn('museum', 0);
  T.setRoute(k === 'map' ? (s[2] === 'map' ? 0.5 * sm(s[0], s[1], f) : 0.5 + 0.5 * sm(s[0] - 2, B.america + 14, f)) : 0);
  T.setSeat(k === 'gears' ? 2.4 : k === 'secret' ? (s[2] === 'secret' ? -0.9 : s[2] === 'slide' ? SEAT(f) : -0.2) : 0);
  T.setLever(s[2] === 'candle' ? 0.12 * Math.sin(f * 0.2) : 0);
  T.setFire(k === 'museum' ? (s[2] === 'museum' ? 0 : 0.3 + 0.7 * sm(s[0], B.destroyed + 6, f)) : 0);
  T.setScreen(k === 'modern' && f >= B.beats ? 1 : 0);
}

// ---------- actors
const P = (f, o, seed, pos, opts = {}, extra = {}) => person(f, o, seed, pos, opts, extra);
const wav = (f, i = 0, a = 0.4) => q(0.55 + a * Math.sin(f * 0.42 + i), 0.1);
// the automaton on a cabinet whose origin is base (set-world coords)
const TURK = (f, base, opts = {}, extra = {}) => person(f, 'TURK', 3, [base[0], base[1] + CAB.TOP - 0.1, base[2] + CAB.TURKZ], { t: f, expr: 'calm', ...opts }, { s: 0.72, blob: false, ...extra });
export function actorsAt(f) {
  const s = segAt(f), k = actOf(s), id = s[2], A = [];
  if (k === 'hook') { const g = id === 'hook2' ? f - B.remember : f, caught = id === 'hookIn' && f >= B.box;
    A.push(TURK(f, HL(0, 0, 0), { expr: caught ? 'shock' : 'smug', look: caught ? 0.6 : -0.4, glow: 0.6, nod: 0.3 }));
    A.push(P(f, 'TK_OPER', 7, HL(0.4, 0.18, -0.12), { mode: 'sit', expr: caught ? 'shock' : id === 'hook' && g > 20 ? 'nervous' : 'smile', prop: 'candle', t: f, view: '34L' }, { s: 0.42, blob: false })); }
  if (k === 'court') { const T0 = HL(0, 0, 0);
    A.push(TURK(f, T0, { expr: id === 'empress' && f >= B.theresa ? 'wink' : id === 'doors' ? 'calm' : f >= B.turk ? 'smug' : 'calm', look: id === 'empress' ? 0.8 : id === 'play' ? 0.3 : -0.3, reach: id === 'play' ? sm(B.played - 4, B.played + 6, f) * (1 - sm(B.usually + 4, B.won, f)) : 0, glow: id === 'play' && f >= B.won ? 1 : 0.2 }));
    if (id !== 'play') A.push(P(f, 'TK_KEMP', 11, HL(id === 'doors' ? -1.05 : -0.75, 0, 0.6), { expr: id === 'doors' ? (f < B.doors ? 'proud' : 'grin') : f < B.turk ? 'proud' : 'excited', view: '34R', point: (id === 'kemp' && f >= B.built) || (id === 'doors' && f < B.opened) ? 1 : undefined, reach: id === 'doors' && f >= B.opened ? 0.9 : undefined }));
    if (id === 'court' || id === 'empress') A.push(P(f, 'TK_EMPRESS', 12, HL(2.75, 0, -1.85), { expr: f >= B.theresa ? 'love' : f >= B.dazzle ? 'excited' : 'smile', prop: 'fan', view: '34L', cheer: f >= B.theresa + 4 ? wav(f, 1) : undefined }));
    if (id === 'court') for (const [o, sd, x, z] of [['TK_NOBLE', 13, -2.6, -2.2], ['TK_GUEST2', 14, -3.6, -1.2], ['TK_GUEST', 15, 2.0, -3.4]]) A.push(P(f, o, sd, HL(x, 0, z), { expr: 'surprised', view: x < 0 ? '34R' : '34L' }));
    if (id === 'empress') A.push(P(f, 'TK_NOBLE', 13, HL(1.6, 0, -2.6), { expr: f >= B.theresa ? 'laugh' : 'surprised', view: '34L' }));
    if (id === 'doors') A.push(P(f, 'TK_GUEST2', 14, HL(1.25, 0, -0.6), { expr: f >= B.nothing - 6 ? 'shock' : 'surprised', view: '34L' }));
    if (id === 'play') { const lost = f >= B.won; A.push(P(f, 'TK_NOBLE', 13, HL(1.2, 0, 0.0), { expr: lost ? 'shock' : f >= B.usually ? 'nervous' : 'thoughtful', view: '34L' }, { roll: lost ? 0.04 : 0 })); A.push(P(f, 'TK_KEMP', 11, HL(-1.2, 0, -0.2), { expr: lost ? 'laugh' : 'proud', view: '34R', cheer: lost ? wav(f, 2) : undefined })); } }
  if (k === 'nap' || k === 'frank') { const T0 = HL(0, 0, 0), nap = k === 'nap';
    A.push(TURK(f, T0, { expr: nap ? (f >= B.napoleon + 8 ? 'smug' : 'calm') : 'happy', look: nap ? 0.7 : -0.7, reach: nap ? sm(B.napoleon - 2, B.napoleon + 8, f) * (1 - sm(B.napoleon + 14, B.benjamin - 4, f)) : 0, glow: 0.5 }));
    if (nap) A.push(P(f, 'TK_NAP', 21, HL(0.95, 0, 0.35), { expr: f >= B.napoleon + 10 ? 'angry' : 'determined', view: '34L' }, { roll: f >= B.napoleon + 10 ? 0.03 : 0 }));
    else A.push(P(f, 'TK_FRANK', 22, HL(-0.95, 0, 0.35), { expr: f >= B.franklin ? 'amused' : 'thoughtful', view: '34R', prop: f >= B.franklin ? 'knight' : undefined })); }
  if (k === 'secret') { const x = id === 'secret' ? -0.9 : id === 'slide' ? SEAT(f) : -0.2;
    if (id === 'secret' && f < B.master - 4) { /* empty cabinet first: "The secret?" */ }
    else A.push(P(f, 'TK_OPER', 7, IN(x, 0.12, 0.05), { mode: 'sit', expr: id === 'candle' ? (f >= B.candle ? 'smug' : 'determined') : id === 'slide' ? 'nervous' : 'smile', view: id === 'candle' ? '34L' : '34R', prop: id === 'candle' ? 'candle' : undefined, t: f, point: id === 'candle' && f < B.candle ? 1 : undefined }, { s: 1.0, blob: false })); }
  if (k === 'stage') { const C0 = SG(...SGC);
    A.push(TURK(f, C0, { expr: f >= B.show ? 'smug' : 'calm', look: -0.5, glow: 0.4, nod: 0.4 }));
    A.push(P(f, 'TK_MAEL', 31, SG(-0.9, 0.9, -0.1), { expr: f >= B.maelzel ? 'grin' : 'excited', view: '34R', prop: 'cane', cheer: f >= B.show ? wav(f, 0) : undefined }));
    for (const [o, sd, x, z] of [['TK_GUEST', 32, -1.8, 3.2], ['TK_GUEST2', 33, 1.8, 3.2], ['TK_NOBLE', 34, 2.7, 4.4], ['TK_GUEST2', 35, -2.7, 4.4]]) A.push(P(f, o, sd, SG(x, 0.4, z), { mode: 'sit', expr: f >= B.show ? 'laugh' : 'surprised', view: 'back' }, { blob: false })); }
  if (k === 'poe') { const C0 = SG(...SGC), writing = id === 'essay';
    A.push(TURK(f, C0, { expr: writing && f >= B.trick ? 'shock' : 'smug', look: -0.8, glow: 0.4 }));
    A.push(P(f, 'TK_MAEL', 31, SG(-0.9, 0.9, -0.1), { expr: 'grin', view: '34R', prop: 'cane' }));
    A.push(P(f, 'TK_POE', 41, SG(-1.95, 0.4, 3.25), { mode: 'sit', expr: writing ? (f >= B.trick ? 'smug' : 'thoughtful') : f >= B.poe ? 'thoughtful' : 'bored', view: writing ? '34R' : '34L', prop: 'notepad' }, { blob: false }));
    A.push(P(f, 'TK_GUEST', 32, SG(-0.9, 0.4, 3.2), { mode: 'sit', expr: 'laugh', view: '34L' }, { blob: false })); }
  if (k === 'museum') { const C0 = MU(...MUC), burning = id === 'fire';
    A.push(TURK(f, C0, { expr: burning ? (f >= B.destroyed ? 'shock' : 'calm') : 'calm', look: burning ? 0.6 : 0, glow: burning ? 0.2 : 0.8, nod: 0 }, { roll: burning && f >= B.destroyed ? 0.05 * sm(B.destroyed, B.destroyed + 20, f) : 0 })); }
  if (k === 'modern') { const lost = f >= B.beats;
    A.push(P(f, 'TK_KID', 51, MO(0.05, 0, -0.95), { expr: lost ? 'shock' : 'determined', view: 'back' }, { s: 0.8 })); }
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
  const s = segAt(f), k = actOf(s), id = s[2], F2 = []; CURF = f; CURK = id;
  /* frame 0 already shows the twist card at full size; hook2 grows it back so the last frame matches frame 0 */
  if (k === 'hook') { const sz = id === 'hook2' ? back(B.remember, NF0 - 4, f) : 1;
    if (id !== 'hookIn') F2.push({ fx: 'board', lines: ['THE FIRST CHESS ROBOT', 'WAS A MAN IN A BOX'], pos: SB(0, 0.0, 0.66, 2), size: SWD(0, 0.64, 2) * sz });
    else { stamp(f, B.box, ['A MAN IN A BOX!'], 'hookIn', 0.0, 0.64, 1.2, 0.56, F2); sburst(f, B.box, 'hookIn', 0.2, -0.1, 1.2, 0.5, F2); } }
  if (id === 'court') stamp(f, B.y1770, ['1770'], 'court', 0.0, 0.62, 3, 0.3, F2);
  if (id === 'kemp') { sboard(f, B.wolfgang - 2, ['WOLFGANG', 'VON KEMPELEN'], 'kemp', 0.0, 0.66, 2.4, 0.5, F2, B.turk - 2); stamp(f, B.turk, ['"THE TURK"'], 'kemp', 0.0, 0.62, 2.4, 0.42, F2); sburst(f, B.turk, 'kemp', 0.25, 0.15, 2.4, 0.45, F2); }
  if (id === 'empress') { sboard(f, B.empress - 2, ['EMPRESS', 'MARIA THERESA'], 'empress', 0.0, 0.66, 2.4, 0.5, F2); stars(f, B.theresa, 'empress', 0.2, 0.2, 2.4, 0.4, F2, 24); }
  if (id === 'doors') { sboard(f, B.before - 2, ['BEFORE EACH GAME...'], 'doors', 0.0, 0.66, 1.0, 0.56, F2, B.doors - 2); stamp(f, B.doors, ['DOORS OPEN!'], 'doors', 0.0, 0.62, 1.0, 0.44, F2); }
  if (id === 'gears') { stamp(f, B.gears, ['NOTHING', 'BUT GEARS?'], 'gears', 0.0, 0.62, 2, 0.46, F2); sburst(f, B.gears, 'gears', 0.0, 0.1, 2, 0.5, F2); }
  if (id === 'play') { sboard(f, B.then, ['IT PLAYED...'], 'play', 0.0, 0.66, 2.2, 0.4, F2, B.usually - 2); sboard(f, B.usually - 2, ['...AND USUALLY WON'], 'play', 0.0, 0.66, 2.2, 0.56, F2, B.won); stamp(f, B.won, ['CHECKMATE!'], 'play', 0.0, 0.62, 2.2, 0.48, F2); sburst(f, B.won, 'play', 0.0, 0.0, 2.2, 0.55, F2); }
  if (id === 'map') { stamp(f, B.eighty, ['ABOUT', '84 YEARS'], 'map', 0.0, 0.62, 2.2, 0.38, F2); }
  if (id === 'map2') { sboard(f, B.toured - 2, ['EUROPE...'], 'map2', 0.0, 0.66, 2.2, 0.36, F2, B.america - 2); stamp(f, B.america, ['...AND AMERICA'], 'map2', 0.0, 0.62, 2.2, 0.5, F2); }
  if (id === 'nap') { sboard(f, B.reportedly - 2, ['REPORTEDLY', 'PLAYED...'], 'nap', 0.0, 0.66, 2.2, 0.42, F2, B.napoleon - 1); stamp(f, B.napoleon, ['NAPOLEON'], 'nap', 0.0, 0.62, 2.2, 0.42, F2); }
  if (id === 'frank') { stamp(f, B.benjamin, ['BENJAMIN', 'FRANKLIN'], 'frank', 0.0, 0.62, 2.2, 0.42, F2); }
  if (id === 'secret') { stamp(f, B.secret, ['THE SECRET?'], 'secret', 0.0, 0.62, 2.4, 0.46, F2, B.master - 2); sboard(f, B.master - 2, ['A HIDDEN', 'CHESS MASTER'], 'secret', 0.0, 0.66, 2.4, 0.5, F2); sburst(f, B.master, 'secret', 0.35, 0.3, 2.4, 0.4, F2, '#ffd8a0'); }
  if (id === 'slide') { sboard(f, B.sliding - 2, ['SLIDING', 'BEHIND THE GEARS'], 'slide', 0.0, 0.66, 2.2, 0.5, F2); }
  if (id === 'candle') { stamp(f, B.candle, ['BY CANDLELIGHT'], 'candle', 0.0, 0.62, 2.2, 0.5, F2); }
  if (id === 'stage') { sboard(f, B.johann - 2, ['JOHANN MAELZEL'], 'stage', 0.0, 0.66, 3, 0.5, F2, B.show - 2); stamp(f, B.show, ['THE SHOW', 'GOES ON!'], 'stage', 0.0, 0.62, 3, 0.42, F2); sburst(f, B.show, 'stage', 0.0, 0.1, 3, 0.5, F2); }
  if (id === 'poe') { sboard(f, B.edgar - 2, ['EDGAR ALLAN POE'], 'poe', 0.0, 0.66, 2.4, 0.52, F2); }
  if (id === 'essay') { sboard(f, B.essay - 1, ['HIS ESSAY:', 'A MAN INSIDE?'], 'essay', 0.0, 0.66, 0.9, 0.5, F2, B.trick); stamp(f, B.trick, ['GUESSED IT!'], 'essay', 0.0, 0.62, 0.9, 0.46, F2); sburst(f, B.trick, 'essay', 0.0, 0.0, 0.9, 0.5, F2); }
  if (id === 'museum') { stamp(f, B.y1854, ['1854'], 'museum', 0.0, 0.62, 3, 0.3, F2); }
  if (id === 'fire') { sboard(f, B.philly - 2, ['PHILADELPHIA'], 'fire', 0.0, 0.66, 2.4, 0.48, F2, B.destroyed - 1); stamp(f, B.destroyed, ['DESTROYED'], 'fire', 0.0, 0.62, 2.4, 0.46, F2);
    for (const f0 of [B.fire + 4, B.destroyed - 4, B.destroyed + 8]) wpuff(f, f0, MU(1.1, 0.9, -0.1), 0.9, F2, 18, '#2a2020'); }
  if (id === 'modern') { sboard(f, B.so + 2, ['NEXT TIME A COMPUTER', 'BEATS YOU AT CHESS...'], 'modern', 0.0, 0.66, 1.4, 0.6, F2); sburst(f, B.beats, 'modern', 0.0, -0.1, 1.4, 0.5, F2, '#a8c0ff'); }
  return F2;
}
