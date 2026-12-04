// [FA-story] "Fanta was invented because Coca-Cola syrup couldn't get into wartime Germany" timeline (frames from fa_beats.js,
// generated from work/words.json). Sets: fa_sets.js (studio / hall / office / dock / lab / italy) through setAt. Pattern: story_velcro.js
// (slow push per shot, zoom-through whips on cuts, screen-pinned boards / bursts / stamps, punch-ins on beats).
// Tone: a neutral business-history story. No flags, insignia or uniforms; generic unbranded bottles; brands only as plain words.
// Sidekick: FIZZY, a living soda bubble (cola-brown before the embargo, pale for the leftovers drink, orange in 1955 Italy).
// Loop: frame 0 = the payoff tabletop (orange bottle + whey + apple pomace) with the title card; the last shot pulls back into that exact
// framing ("...traces back to one fact:" -> "Fanta was invented because...").
import * as S from './story.js';
import { B, NF as NF0 } from './fa_beats.js';
import { PED, BELT, BENCH } from './fa_sets.js';
const { sm, eo, back, add3, dist, q, person } = S;

// [f0, f1, camera id, set, actors/world id (defaults to the camera id)]
const SH = [
  [0, B.couldnt, 'hook', 'studio'],                  // Fanta was invented because Coke syrup
  [B.couldnt, B.max, 'blocked', 'dock'],             // couldn't get into wartime Germany.
  [B.max, B.business, 'keith', 'office'],            // Max Keith ran Coca-Cola's German
  [B.business, B.then, 'biz', 'hallDay'],            // business.
  [B.then, B.cut, 'embargo', 'dock'],                // Then a trade embargo
  [B.cut, B.no, 'cutoff', 'dock'],                   // cut off the syrup.
  [B.no, B.no2, 'gauge', 'hallDim'],                 // No syrup,
  [B.no2, B.so, 'nocoke', 'hallDim'],                // no Coke.
  [B.so, B.leftovers, 'lab1', 'lab'],                // So he built a new drink from
  [B.leftovers, B.whey, 'lab2', 'lab', 'lab1'],      // leftovers:
  [B.whey, B.apple, 'whey', 'lab'],                  // whey from cheese-making,
  [B.apple, B.fibre, 'press', 'lab'],                // and apple pomace,
  [B.fibre, B.he2, 'pomace', 'lab'],                 // the fibre left after pressing cider.
  [B.he2, B.imagination, 'team', 'office'],          // He told his team to use their
  [B.imagination, B.in, 'imagine', 'office', 'team'], // imagination.
  [B.in, B.salesman, 'board', 'office'],             // In German, Fantasie.
  [B.salesman, B.fanta2, 'sales', 'office', 'team'], // A salesman reportedly blurted out:
  [B.fanta2, B.after, 'fanta', 'office', 'board'],   // Fanta!
  [B.after, B.cocacola, 'postwar', 'hallBack'],      // After the war,
  [B.cocacola, B.then2, 'plant', 'hallBack', 'postwar'], // Coca-Cola got its German plant back.
  [B.then2, B.fanta3, 'y1955', 'italy'],             // Then in 1955,
  [B.fanta3, B.made, 'italy', 'italy', 'y1955'],     // Fanta was relaunched in Italy,
  [B.made, B.so2, 'oranges', 'italy', 'y1955'],      // made with oranges.
  [B.so2, B.one, 'payoff', 'studio', 'hook'],        // So every orange Fanta traces back to
  [B.one, NF0, 'hook2', 'studio', 'hook'],           // one fact: (loops back to frame 0)
];
export const NF = NF0;
const segAt = (f) => SH.find((s) => f >= s[0] && f < s[1]) || SH[SH.length - 1];
const actOf = (s) => s[4] || s[2];
export function shotAt(f) { const s = segAt(f); return { id: SH.indexOf(s) + 1, f0: s[0], f1: s[1], light: 'day', kind: actOf(s) }; }
export const roomAt = () => null;
export const lightFor = () => S.LIGHTS_.office;
export const TALKER = {};
export const setAt = (f) => ['fa', segAt(f)[3]];
export const SHOTS = SH;

// ---------- places (set-local -> world)
const O = { studio: [-200000, 0, 0], hall: [-200000, 0, 800], office: [-200000, 0, 1600], dock: [-202500, 0, 0], lab: [-202500, 0, 800], italy: [-202500, 0, 1600] };
const at = (o) => (x, y, z) => [x + o[0], y + o[1], z + o[2]];
const SDa = at(O.studio), HLa = at(O.hall), OFa = at(O.office), DKa = at(O.dock), LBa = at(O.lab), ITa = at(O.italy);
const T = PED.TOP, BY = BENCH.Y;

// ---------- cameras
const C = (p, l, fov, cInf, fp) => ({ p, l, fov, cInf, fp: fp || l });
const V = {
  hook: C(SDa(0.0, 1.27, 1.68), SDa(0, 1.03, 0), 40, 1.5, SDa(0, 1.1, 0)),
  payoff: C(SDa(0.12, 1.2, 1.05), SDa(0, 1.1, 0), 38, 1.6, SDa(0, 1.12, 0)),
  blocked: C(DKa(4.6, 1.35, 5.0), DKa(1.4, 1.0, -0.2), 46, 1.2, DKa(2.2, 1.0, 0.8)),
  keith: C(OFa(0.5, 1.45, 1.6), OFa(-0.75, 1.2, -1.6), 46, 1.4, OFa(-0.7, 1.3, -1.9)),
  biz: C(HLa(-3.2, 1.35, 1.2), HLa(1.0, 1.0, -0.8), 50, 1.3, HLa(-1.4, 1.0, -0.6)),
  embargo: C(DKa(1.4, 1.55, 5.2), DKa(1.6, 1.1, -0.2), 48, 1.2, DKa(2.0, 1.0, 1.6)),
  cutoff: C(DKa(2.6, 1.45, 3.3), DKa(1.5, 1.1, -0.2), 44, 1.5, DKa(1.8, 1.1, 0.6)),
  gauge: C(HLa(3.15, 1.35, 0.15), HLa(2.8, 1.25, -1.63), 40, 2.0, HLa(2.8, 1.25, -1.63)),
  nocoke: C(HLa(0.8, 1.5, 3.2), HLa(-0.6, 1.0, -0.8), 48, 1.3, HLa(0, 1.0, 0)),
  lab1: C(LBa(0.4, 1.55, 2.6), LBa(0, 1.15, -1.2), 48, 1.3, LBa(0, 1.1, -1.2)),
  whey: C(LBa(-1.38, 1.36, 1.05), LBa(-1.38, 1.06, -0.95), 42, 1.8, LBa(-1.38, 1.05, -0.95)),
  press: C(LBa(2.7, 1.5, 1.4), LBa(2.9, 0.82, -0.6), 44, 1.6, LBa(2.9, 0.8, -0.6)),
  pomace: C(LBa(1.1, 1.35, 0.45), LBa(1.4, 1.05, -0.9), 42, 2.0, LBa(1.35, 1.05, -0.9)),
  team: C(OFa(1.6, 1.6, 3.7), OFa(1.6, 1.4, -1.5), 52, 1.2, OFa(1.6, 1.2, -0.6)),
  board: C(OFa(1.55, 1.75, 0.9), OFa(1.8, 1.85, -2.9), 46, 1.4, OFa(1.8, 1.85, -2.9)),
  sales: C(OFa(0.2, 1.5, 2.6), OFa(2.6, 1.3, -0.6), 46, 1.4, OFa(2.7, 1.3, -0.2)),
  fanta: C(OFa(2.2, 1.7, 1.2), OFa(1.6, 1.8, -2.9), 44, 1.4, OFa(1.6, 1.8, -2.9)),
  postwar: C(HLa(2.6, 1.6, 3.8), HLa(-1.0, 1.15, -1.0), 50, 1.2, HLa(0, 1.0, -0.6)),
  plant: C(HLa(0.6, 1.4, 1.9), HLa(2.8, 1.5, -2.2), 50, 1.3, HLa(1.6, 1.2, -0.6)),
  y1955: C(ITa(0.4, 1.75, 4.0), ITa(-0.2, 1.5, -3.0), 50, 1.0, ITa(0, 1.2, -1.6)),
  italy: C(ITa(-0.9, 1.45, 2.4), ITa(0.2, 1.15, -1.4), 46, 1.3, ITa(0, 1.1, -1.3)),
  oranges: C(ITa(-2.4, 1.3, 1.0), ITa(-0.8, 1.0, -1.2), 46, 1.5, ITa(-1.6, 0.9, -0.9)),
};
const push = (v, k, f0, f1, f) => { const t = sm(f0, f1, f); const d = [v.l[0] - v.p[0], v.l[1] - v.p[1], v.l[2] - v.p[2]], L = Math.hypot(...d), kk = Math.sign(k) * Math.min(Math.abs(k) * L, 1.6) / L; return { ...v, p: add3(v.p, d.map((x) => x * kk * t)) }; };
const PUSH = { hook: 0.05, payoff: 0.1, blocked: 0.12, keith: 0.1, biz: 0.06, embargo: 0.1, cutoff: 0.14, gauge: 0.12, nocoke: 0.1, lab1: 0.1, whey: 0.14, press: 0.1, pomace: 0.14, team: 0.1, board: 0.12, sales: 0.1, fanta: 0.14, postwar: 0.08, plant: 0.1, y1955: 0.1, italy: 0.1, oranges: 0.14 };
const lerp3 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const lerpC = (a, b, t) => ({ ...a, p: lerp3(a.p, b.p, t), l: lerp3(a.l, b.l, t), fp: lerp3(a.fp, b.fp, t), fov: a.fov + (b.fov - a.fov) * t });
/* the loop: hook2 plays the hook's pre-roll; g = frame relative to the loop point (negative in hook2) */
const hg = (f) => (f >= B.one ? f - NF0 : f);
const LOOPIN = NF0 - B.one;
function cam(k, f) {
  const s = segAt(f); let c;
  if (k === 'hook' || k === 'hook2') { const g = hg(f); c = V.hook;
    if (g < 0) c = lerpC(V.payoff, V.hook, sm(-LOOPIN, -4, g)); else c = push(V.hook, PUSH.hook, 0, B.couldnt, g);
    if (g >= 0) { const t = eo(B.fanta, B.fanta + 6, g) - eo(B.fanta + 6, B.fanta + 20, g); c = { ...c, fov: c.fov * (1 - 0.04 * t) }; }
    c = { ...c, p: add3(c.p, [0.18 * Math.sin((g + 40) * 0.012) - 0.18 * Math.sin(40 * 0.012), 0, 0]) };
    return c; }
  c = push(V[k] || V.hook, PUSH[k] ?? 0.08, s[0], s[1], f);
  const punch = (f0, f1, a) => { const t = eo(f0, f1, f); c = { ...c, fov: c.fov * (1 - a * t) }; };
  const kick = (f0, a) => { const t = Math.sin(Math.PI * Math.min(1, Math.max(0, (f - f0) / 6))) * a; c = { ...c, l: add3(c.l, [0, t, 0]) }; };
  const shake = (f0, f1, a) => { if (f < f0 || f > f1) return; const k2 = a * (1 - (f - f0) / (f1 - f0)); c = { ...c, l: add3(c.l, [Math.sin(f * 2.3) * k2, Math.cos(f * 3.1) * k2, 0]) }; };
  const look = (d, f0, f1, fd) => { const t = sm(f0, f1, f); c = { ...c, l: add3(c.l, d.map((x) => x * t)), fp: add3(c.fp, (fd || d).map((x) => x * t)) }; };
  const truck = (d, f0, f1) => { const t = sm(f0, f1, f); c = { ...c, p: add3(c.p, d.map((x) => x * t)), l: add3(c.l, d.map((x) => x * t)), fp: add3(c.fp, d.map((x) => x * t)) }; };
  if (k === 'payoff') { truck([-0.1, 0, 0], s[0], s[1]); punch(B.orange, B.orange + 6, 0.05); punch(B.fanta4, B.fanta4 + 6, 0.06); }
  if (k === 'blocked') { truck([-0.8, 0, 0], s[0], s[1]); punch(B.wartime, B.wartime + 6, 0.06); punch(B.germany, B.germany + 6, 0.1); kick(B.germany, 0.05); }
  if (k === 'keith') { punch(B.keith, B.keith + 6, 0.05); look([0.25, 0.05, 0], B.ran, B.cocacolas + 6, [0.2, 0, 0]); punch(B.cocacolas, B.cocacolas + 6, 0.06); }
  if (k === 'biz') { truck([1.6, 0, 0], s[0], s[1] + 6); }
  if (k === 'embargo') { punch(B.trade, B.trade + 6, 0.05); punch(B.embargo, B.embargo + 6, 0.12); kick(B.embargo + 2, 0.06); shake(B.embargo + 4, B.embargo + 16, 0.05); }
  if (k === 'cutoff') { punch(B.cut, B.cut + 6, 0.06); look([-0.3, -0.05, 0], B.cut + 6, B.syrup2, [-0.3, 0, 0]); punch(B.syrup2, B.syrup2 + 6, 0.1); }
  if (k === 'gauge') { punch(B.syrup3, B.syrup3 + 6, 0.12); shake(B.syrup3 + 4, B.syrup3 + 10, 0.006); }
  if (k === 'nocoke') { punch(B.coke2, B.coke2 + 6, 0.1); kick(B.coke2, 0.05); }
  if (k === 'lab1') { punch(B.built, B.built + 6, 0.05); punch(B.drink, B.drink + 6, 0.06); if (s[2] === 'lab2') {} }
  if (s[2] === 'lab2') { c = push(V.lab1, 0.35, s[0] - 20, s[1], f); punch(B.leftovers, B.leftovers + 6, 0.12); kick(B.leftovers, 0.05); }
  if (k === 'whey') { punch(B.whey, B.whey + 6, 0.06); look([0.06, -0.02, 0], B.whey + 6, B.cheese + 6, [0.05, 0, 0]); punch(B.cheese, B.cheese + 6, 0.06); }
  if (k === 'press') { punch(B.apple, B.apple + 6, 0.05); punch(B.pomace, B.pomace + 6, 0.12); shake(B.pomace + 4, B.pomace + 12, 0.008); }
  if (k === 'pomace') { punch(B.fibre, B.fibre + 6, 0.06); look([0.3, 0, 0], B.pressing - 6, B.cider + 6, [0.2, 0, 0]); punch(B.cider, B.cider + 6, 0.08); }
  if (s[2] === 'team') { punch(B.told, B.told + 6, 0.05); punch(B.team, B.team + 6, 0.06); }
  if (s[2] === 'imagine') { c = push(V.team, 0.3, s[0] - 10, s[1], f); punch(B.imagination, B.imagination + 6, 0.08); kick(B.imagination + 4, 0.05); }
  if (k === 'board') { punch(B.german2, B.german2 + 6, 0.05); punch(B.fantasie, B.fantasie + 6, 0.14); kick(B.fantasie, 0.05); }
  if (k === 'sales') { punch(B.reportedly, B.reportedly + 6, 0.05); punch(B.blurted, B.blurted + 6, 0.1); }
  if (k === 'fanta') { const t = sm(s[0], s[0] + 6, f); c = { ...c, fov: c.fov * (1.3 - 0.3 * t) }; kick(B.fanta2 + 2, 0.08); shake(B.fanta2 + 3, B.fanta2 + 15, 0.04); }
  if (k === 'postwar') { truck([-1.0, 0, 0], s[0], s[1]); punch(B.war, B.war + 6, 0.06); }
  if (k === 'plant') { punch(B.plant, B.plant + 6, 0.06); punch(B.back, B.back + 6, 0.1); kick(B.back, 0.04); }
  if (k === 'y1955') { look([0, -0.3, 0], s[0], B.y1955 + 10, [0, 0, 0]); punch(B.y1955, B.y1955 + 6, 0.1); kick(B.y1955, 0.05); }
  if (k === 'italy') { truck([0.6, 0, 0], s[0], s[1]); punch(B.relaunched, B.relaunched + 6, 0.05); punch(B.italy, B.italy + 6, 0.08); }
  if (k === 'oranges') { punch(B.oranges, B.oranges + 6, 0.12); kick(B.oranges, 0.05); }
  return c;
}
const HARD = new Set([B.cut, B.no2, B.leftovers, B.imagination, B.cocacola, B.fanta3, B.made, B.one]);  /* same-set angle changes: hard cuts */
const CUTS = SH.slice(1).map((s) => s[0]).filter((g) => !HARD.has(g));
export function camAt(f) {
  const s = segAt(f), c = { ...cam(s[2], f) };
  for (const g of CUTS) { const d = f - g; if (d >= -4 && d < 4) { const k = d < 0 ? (d + 5) / 5 : (4 - d) / 5; c.fov *= d < 0 ? 1 - 0.3 * k * k : 1 + 0.26 * k * k; c.whip = true; } }
  c.fp = c.fp || c.l; c.focus = dist(c.p, c.fp); c.shadowAt = c.fp; return c;
}
export function gradeAt(f) {
  // no long white flashes: a 2-frame pop on three big beats only
  let flash = 0;
  for (const [c, a] of [[B.embargo, 0.14], [B.fanta2, 0.16], [B.y1955, 0.12]]) if (f >= c && f < c + 2) flash = Math.max(flash, a * (1 - (f - c) / 2));
  return { flash, look: 'office' };
}

// ---------- world state
export function worldAt(f, w) {
  const s = segAt(f), k = actOf(s);
  for (const n of ['road', 'stadium', 'office', 'car']) if (w[n]) w[n].visible = false;
  w.dc.visible = false; w.curRoom = null; w.rooms.show(w, null);
  const F = w.fa; if (!F) return;
  // hall: belt runs while busy / after the war, stops in the embargo; tank level
  const set = s[3];
  if (set === 'hallDay') F.setRun(0.035 * (f - B.business) + 2);
  else if (set === 'hallBack') F.setRun(0.04 * (f - B.after) * sm(B.after, B.after + 20, f) + 1);
  else if (set === 'hallDim') F.setRun(0.8 + 0.25 * (1 - sm(B.no, B.no + 18, f)));
  F.setSyrup(set === 'hallDim' ? (k === 'gauge' ? 0.55 * (1 - sm(B.no + 2, B.syrup3 + 10, f)) : 0) : set === 'hallBack' ? (k === 'plant' ? 0.2 + 0.8 * sm(B.plant - 8, B.back + 10, f) : 1) : 1);
  // dock: boom down for "couldn't get in", drops on "embargo"; stamp slams on
  F.setGate(k === 'blocked' ? sm(B.couldnt - 4, B.couldnt + 12, f) : k === 'embargo' ? sm(B.embargo - 6, B.embargo + 2, f) : 1);
  F.setStamp(k === 'embargo' ? (f >= B.embargo + 2 ? Math.min(1, (f - B.embargo - 2) / 5) : 0) : k === 'cutoff' ? 1 : 0);
  // office chalkboard
  const c2 = s[2]; F.setBoard(c2 === 'fanta' ? 2 : c2 === 'board' ? (f >= B.fantasie - 2 ? 1 : 0) : f >= B.fanta2 ? 2 : f >= B.fantasie ? 1 : 0);
  // lab: whey pour + fill, cider press
  if (k === 'whey') F.setPour(sm(B.whey - 2, B.cheese + 14, f) < 1 ? sm(B.whey - 2, B.whey + 6, f) * 0.5 : 1, sm(B.whey, B.apple, f));
  else F.setPour(0, k === 'lab1' ? 0 : 1);
  F.setPress(k === 'press' ? sm(B.apple + 4, B.pomace + 10, f) : k === 'pomace' ? 1 : 0.0);
  F.setTumble(k === 'y1955' ? ((f - s[0]) / 50) % 1 : 0);
}

// ---------- actors
const P = (f, o, seed, pos, opts = {}, extra = {}) => person(f, o, seed, pos, opts, extra);
const FIZ = (f, pos, opts = {}, extra = {}) => person(f, 'FIZZY', 5, pos, { t: f, pose: 'stand', expr: 'smile', ...opts }, { s: 0.3, ...extra });
const wav = (f, i = 0, a = 0.4) => q(0.55 + a * Math.sin(f * 0.42 + i), 0.1);
export function actorsAt(f) {
  const s = segAt(f), k = actOf(s), A = [];
  if (k === 'hook') { const g = hg(f), late = g < 0;
    A.push(FIZ(f, SDa(-0.12, T, 0.24), { tint: 'orange', expr: late ? 'happy' : g < B.invented ? 'happy' : g < B.coke ? 'star' : 'smug', pose: late ? 'wave' : g < B.invented ? 'wave' : g < B.coke ? 'cheer' : 'point', flip: false }, { s: 0.13 })); }
  if (k === 'blocked') { A.push(P(f, 'FA_WORKER', 31, DKa(2.4, 0, 1.6), { expr: f < B.germany ? 'worried' : 'shock', view: '34L', prop: 'emptybottle' }));
    const hit = f >= B.germany; A.push(FIZ(f, DKa(hit ? 1.45 - 0.12 * sm(B.germany, B.germany + 8, f) : 0.4 + 1.05 * sm(B.couldnt, B.germany, f), 0.5 + 0.08 * Math.sin(f * 0.25) + (hit ? 0.05 * Math.sin(f * 0.9) * (1 - sm(B.germany, B.germany + 14, f)) : 0), 1.4), { tint: 'cola', expr: hit ? 'dazed' : 'happy', pose: hit ? 'shrug' : 'wave' }, { s: 0.3 })); }
  if (k === 'keith') { A.push(P(f, 'FA_KEITH', 11, OFa(-0.7, 0, -2.0), { expr: f < B.ran ? 'smile' : 'proud', view: '34R', prop: f < B.cocacolas ? 'phone' : 'sodabottle', liq: 'cola' }));
    A.push(P(f, 'FA_CLERK', 14, OFa(0.6, 0, -1.6), { expr: 'smile', view: '34L', prop: 'ledger' }));
    A.push(FIZ(f, OFa(-0.15, 0.8, -1.0), { tint: 'cola', expr: 'happy', pose: f < B.cocacolas ? 'stand' : 'cheer' }, { s: 0.2 })); }
  if (k === 'biz') { A.push(P(f, 'FA_WORKER', 31, HLa(-1.3, 0, -1.25), { expr: 'happy', view: '34R' })); A.push(P(f, 'FA_WORKER2', 32, HLa(0.9, 0, -1.3), { expr: 'smile', view: '34L', prop: 'sodabottle', liq: 'cola' }));
    A.push(FIZ(f, HLa(-2.3 + 0.035 * (f - B.business), BELT.Y, -0.6), { tint: 'cola', expr: 'happy', pose: 'cheer' }, { s: 0.2 })); }
  if (k === 'embargo') { A.push(P(f, 'FA_KEITH', 11, DKa(1.75, 0, 2.8), { expr: f < B.embargo ? 'worried' : 'shock', view: '34L', prop: 'telegram' }));
    A.push(FIZ(f, DKa(0.95, 0.04, 2.6), { tint: 'cola', expr: f < B.embargo ? 'worried' : 'shock', pose: 'shrug' }, { s: 0.3 })); }
  if (k === 'cutoff') { A.push(P(f, 'FA_KEITH', 11, DKa(2.2, 0, 1.35), { expr: f < B.syrup2 ? 'shock' : 'pained', view: '34L', prop: 'telegram' })); }
  if (k === 'gauge') { A.push(FIZ(f, HLa(3.3, 0.55, -1.45), { tint: 'cola', expr: f < B.syrup3 + 6 ? 'worried' : 'shock', pose: 'stand' }, { s: 0.18 })); }
  if (k === 'nocoke') { const st = f >= B.coke2;
    A.push(P(f, 'FA_KEITH', 11, HLa(0.2, 0, 0.3), { expr: st ? 'pained' : 'worried', view: '34L', prop: 'emptybottle' })); A.push(P(f, 'FA_WORKER', 31, HLa(-1.6, 0, -1.3), { expr: 'sad', view: '34R' }));
    A.push(P(f, 'FA_WORKER2', 32, HLa(1.5, 0, -1.3), { expr: 'nervous', view: '34L' })); A.push(FIZ(f, HLa(-0.7, BELT.Y, -0.6), { tint: 'cola', expr: 'sad', pose: st ? 'droop' : 'stand' }, { s: 0.2 })); }
  if (k === 'lab1') { const lf = f >= B.leftovers;
    A.push(P(f, 'FA_KEITH', 11, LBa(-0.75, 0, -1.75), { expr: f < B.built ? 'determined' : lf ? 'excited' : 'thoughtful', view: '34R', point: f >= B.drink && f < B.leftovers ? 1 : undefined }));
    A.push(P(f, 'FA_CHEM', 12, LBa(0.75, 0, -1.75), { expr: f < B.drink ? 'thoughtful' : lf ? 'amused' : 'surprised', view: '34L', prop: 'beaker', liq: 'whey' }));
    A.push(FIZ(f, LBa(0.1, BY, -0.7), { tint: 'pale', expr: lf ? 'star' : 'smile', pose: lf ? 'cheer' : 'stand' }, { s: 0.18 })); }
  if (k === 'whey') { A.push(FIZ(f, LBa(-1.55, BY, -0.55), { tint: 'pale', expr: f < B.cheese ? 'smile' : 'happy', pose: f < B.cheese ? 'point' : 'cheer', flip: true }, { s: 0.14 })); }
  if (k === 'press') { A.push(P(f, 'FA_CHEM', 12, LBa(3.55, 0, -1.35), { expr: f < B.pomace ? 'determined' : 'happy', view: '34L' })); A.push(FIZ(f, LBa(2.72, 0.66, -0.3), { tint: 'pale', expr: f < B.pomace ? 'shock' : 'happy', pose: f < B.pomace ? 'stand' : 'cheer' }, { s: 0.14 })); }
  if (k === 'pomace') { A.push(FIZ(f, LBa(0.95, BY, -0.75), { tint: 'pale', expr: f < B.cider ? 'smile' : 'love', pose: f < B.pressing ? 'point' : 'cheer' }, { s: 0.14 })); }
  if (k === 'team') { const idea = f >= B.imagination + 4, sal = f >= B.blurted;
    A.push(P(f, 'FA_KEITH', 11, OFa(0.95, 0, -2.4), { expr: f < B.imagination ? 'excited' : 'happy', view: '34R', point: f >= B.told && f < B.salesman ? 1 : undefined, prop: 'chalk' }));
    A.push(P(f, 'FA_CHEM', 12, OFa(0.85, 0, 0.05), { expr: idea ? 'thoughtful' : 'smile', view: '34R' }));
    A.push(P(f, 'FA_CLERK', 14, OFa(2.45, 0, -1.1), { expr: idea ? 'thoughtful' : 'smile', view: '34L' }));
    A.push(P(f, 'FA_SALES', 13, OFa(2.35, 0, 0.15), { expr: sal ? 'excited' : f >= B.salesman ? 'surprised' : idea ? 'thoughtful' : 'smile', view: '34L', cheer: sal ? wav(f, 1) : undefined }, { roll: sal ? 0.04 * Math.sin(f * 0.5) : 0 }));
    A.push(FIZ(f, OFa(1.55, 0.78, -0.25), { tint: 'pale', expr: f < B.imagination ? 'smile' : 'star', pose: f < B.imagination ? 'stand' : 'cheer' }, { s: 0.18 })); }
  if (k === 'board') { const fa = k === 'board' && s[2] === 'fanta';
    if (fa) A.push(P(f, 'FA_KEITH', 11, OFa(0.75, 0, -2.3), { view: fa ? '34R' : '34L', expr: fa ? 'laugh' : f < B.fantasie ? 'thoughtful' : 'excited', prop: 'chalk', cheer: fa ? wav(f, 0) : undefined }));
    A.push(FIZ(f, fa ? OFa(2.9, 1.1, -2.6) : OFa(2.1, 1.08, -2.7), { tint: 'pale', expr: fa ? 'star' : f < B.fantasie ? 'smile' : 'happy', pose: fa ? 'cheer' : 'point', flip: !fa }, { s: fa ? 0.22 : 0.16 })); }
  if (k === 'postwar') { const pl = s[2] === 'plant';
    A.push(P(f, 'FA_WORKER', 31, HLa(-1.4, 0, -1.25), { expr: 'happy', view: '34R', cheer: pl ? undefined : wav(f, 0) })); A.push(P(f, 'FA_WORKER2', 32, HLa(0.6, 0, -1.3), { expr: 'laugh', view: '34L', prop: 'sodabottle', liq: 'cola' }));
    if (!pl) A.push(P(f, 'FA_CLERK', 14, HLa(1.9, 0, 0.2), { expr: 'smile', view: '34L', prop: 'ledger' })); A.push(FIZ(f, HLa(pl ? 1.6 : -0.4, BELT.Y, -0.6), { tint: 'cola', expr: 'happy', pose: 'cheer' }, { s: 0.2 })); }
  if (k === 'y1955') { const ys = s[2];
    A.push(P(f, 'FA_ITAL', 21, ITa(0.55, 0, -2.05), { expr: ys === 'oranges' ? 'laugh' : 'happy', view: '34R', prop: 'orange' }));
    A.push(P(f, 'FA_ITAL2', 22, ITa(-0.7, 0, -2.0), { expr: ys === 'italy' && f >= B.italy ? 'laugh' : 'smile', view: '34L', prop: 'sodabottle', liq: 'orange', cheer: ys === 'italy' && f >= B.italy ? wav(f, 1) : undefined }));
    A.push(FIZ(f, ys === 'oranges' ? ITa(-2.15, 0.7, -0.75) : ITa(0.9, 0.88, -1.1), { tint: 'orange', expr: ys === 'y1955' ? 'happy' : 'star', pose: 'cheer', flip: ys === 'oranges' }, { s: ys === 'oranges' ? 0.14 : 0.18 })); }
  return A;
}

// ---------- effects
const ASP = 1080 / 1920; let CURF = 0, CURK = 'hook';
function SB(k0, x, y, z) { const k = CURK, c = cam(k, CURF), n = (v) => { const l = Math.hypot(...v); return v.map((u) => u / l); }, fw = n([c.l[0] - c.p[0], c.l[1] - c.p[1], c.l[2] - c.p[2]]), r = n([-fw[2], 0, fw[0]]), u = [r[1] * fw[2] - r[2] * fw[1], r[2] * fw[0] - r[0] * fw[2], r[0] * fw[1] - r[1] * fw[0]], t = Math.tan(c.fov * Math.PI / 360);
  return [0, 1, 2].map((i) => c.p[i] + fw[i] * z + r[i] * x * t * ASP * z + u[i] * y * t * z); }
const SWD = (k, w, z) => 2 * w * z * Math.tan(cam(CURK, CURF).fov * Math.PI / 360) * ASP;
const board = (f, f0, lines, pos, size, F2, f1 = 1e9) => { if (f > f0 && f < f1) F2.push({ fx: 'board', lines, pos, size: size * back(f0, f0 + 12, f) }); };
const sboard = (f, f0, lines, x, y, z, w, F2, f1) => board(f, f0, lines, SB(0, x, y, z), SWD(0, w, z), F2, f1);
const sburst = (f, f0, x, y, z, w, F2, col = '#fff3b0', n = 12) => { if (f >= f0 && f < f0 + n) F2.push({ fx: 'burst', t: (f - f0) / n, pos: SB(0, x, y, z * 1.1), size: SWD(0, w, z * 1.1), col, rays: 10 }); };
const stars = (f, f0, x, y, z, w, F2, per = 30) => { if (f >= f0) F2.push({ fx: 'stars', t: ((f - f0) / per) % 1, pos: SB(0, x, y, z), size: SWD(0, w, z) * back(f0, f0 + 10, f) }); };
const stamp = (f, f0, lines, x, y, z, w, F2, f1 = 1e9) => { if (f > f0 && f < f1) { const t = Math.min(1, (f - f0) / 5); F2.push({ fx: 'rstamp', lines, pos: SB(0, x, y, z), size: SWD(0, w, z) * (1.6 - 0.6 * t * t), op: Math.min(1, t * 2) }); } };
const TITLE = ['THE FIRST FANTA', 'WAS MADE FROM', 'LEFTOVERS'];
export function fxAt(f) {
  const s = segAt(f), k = actOf(s), c = s[2], F2 = []; CURF = f; CURK = c;
  /* frame 0 already shows the twist card at full size; hook2 pops it back in so the loop is seamless */
  if (c === 'hook') F2.push({ fx: 'tcard', lines: TITLE, pos: SB(0, 0.0, 0.6, 2), size: SWD(0, 0.94, 2) });
  if (c === 'hook2') { if (f > B.one - 1) F2.push({ fx: 'tcard', lines: TITLE, pos: SB(0, 0.0, 0.6, 2), size: SWD(0, 0.94, 2) * back(B.one - 1, B.one + 11, f) }); sburst(f, B.fact, 0.0, 0.62, 2, 0.5, F2, '#ffd080'); }
  if (c === 'payoff') { sboard(f, B.every - 2, ['EVERY ORANGE FANTA...'], 0.0, 0.66, 0.7, 0.6, F2); }
  if (c === 'blocked') { sboard(f, B.couldnt, ['NO SYRUP GETS IN'], 0.0, 0.66, 2.4, 0.5, F2, B.wartime - 2); stamp(f, B.wartime - 2, ['WARTIME', 'GERMANY'], 0.0, 0.62, 2.4, 0.42, F2); sburst(f, B.germany, 0.1, -0.1, 2.4, 0.4, F2, '#ffd8a0'); }
  if (c === 'keith') { stamp(f, B.keith, ['MAX KEITH'], 0.0, 0.64, 2.4, 0.42, F2, B.cocacolas - 2); sboard(f, B.cocacolas - 2, ["RAN COCA-COLA'S", 'GERMAN BUSINESS'], 0.0, 0.66, 2.4, 0.56, F2); }
  if (c === 'biz') { sboard(f, s[0] - 1, ['THE BOTTLING PLANT'], 0.0, 0.66, 2.4, 0.5, F2); }
  if (c === 'embargo') { sboard(f, B.then, ['THEN...'], 0.0, 0.66, 2.4, 0.3, F2, B.embargo - 1); stamp(f, B.embargo, ['TRADE EMBARGO!'], 0.0, 0.62, 2.4, 0.52, F2); sburst(f, B.embargo, 0.0, 0.1, 2.4, 0.5, F2, '#ffb0a0'); }
  if (c === 'cutoff') { sboard(f, B.cut, ['SYRUP: CUT OFF'], 0.0, 0.66, 2.4, 0.5, F2); }
  if (c === 'gauge') { stamp(f, B.syrup3, ['NO SYRUP...'], 0.0, 0.62, 0.8, 0.46, F2); }
  if (c === 'nocoke') { stamp(f, B.coke2, ['...NO COKE'], 0.0, 0.62, 2.4, 0.46, F2); }
  if (c === 'lab1') { sboard(f, B.built - 2, ['A NEW DRINK...'], 0.0, 0.66, 2.4, 0.44, F2); }
  if (c === 'lab2') { stamp(f, B.leftovers, ['...FROM LEFTOVERS!'], 0.0, 0.62, 2.4, 0.56, F2); sburst(f, B.leftovers, 0.0, 0.0, 2.4, 0.5, F2); stars(f, B.leftovers + 4, 0.0, 0.0, 2.4, 0.4, F2, 24); }
  if (c === 'whey') { stamp(f, B.whey, ['WHEY'], 0.0, 0.64, 0.8, 0.3, F2, B.cheese - 2); sboard(f, B.cheese - 2, ['WHEY', '(FROM CHEESE-MAKING)'], 0.0, 0.66, 0.8, 0.56, F2); }
  if (c === 'press') { sboard(f, B.apple - 1, ['+ APPLE...'], 0.0, 0.66, 0.8, 0.36, F2, B.pomace - 2); stamp(f, B.pomace, ['APPLE POMACE'], 0.0, 0.62, 0.8, 0.5, F2); }
  if (c === 'pomace') { sboard(f, B.fibre - 1, ['THE FIBRE LEFT AFTER', 'PRESSING CIDER'], 0.0, 0.66, 0.8, 0.6, F2); }
  if (c === 'team') { sboard(f, B.told, ['"USE YOUR', 'IMAGINATION!"'], 0.0, 0.66, 2.4, 0.5, F2); }
  if (c === 'imagine') { sboard(f, s[0] - 1, ['"USE YOUR', 'IMAGINATION!"'], 0.0, 0.66, 2.4, 0.5, F2); stars(f, B.imagination + 4, 0.0, 0.36, 2.4, 0.5, F2, 24); sburst(f, B.imagination + 4, 0.0, 0.36, 2.4, 0.5, F2); }
  if (c === 'board') { sboard(f, B.in - 1, ['IN GERMAN...'], 0.0, 0.66, 2.4, 0.5, F2, B.fantasie - 2); sboard(f, B.fantasie - 2, ['IMAGINATION =', 'FANTASIE'], 0.0, 0.66, 2.4, 0.5, F2); }
  if (c === 'sales') { sboard(f, B.salesman - 1, ['A SALESMAN', '(REPORTEDLY) SAID...'], 0.0, 0.66, 2.4, 0.56, F2); }
  if (c === 'fanta') { stamp(f, B.fanta2, ['"FANTA!"'], 0.0, 0.62, 2.4, 0.46, F2); sburst(f, B.fanta2, 0.0, 0.2, 2.4, 0.6, F2, '#ffd080'); stars(f, B.fanta2 + 4, 0.0, 0.2, 2.4, 0.5, F2, 24); }
  if (c === 'postwar') { sboard(f, B.after - 1, ['AFTER THE WAR'], 0.0, 0.66, 2.4, 0.44, F2); }
  if (c === 'plant') { sboard(f, B.cocacola - 1, ['COCA-COLA GOT', 'ITS PLANT BACK'], 0.0, 0.66, 2.4, 0.52, F2); }
  if (c === 'y1955') { stamp(f, B.y1955, ['1955'], 0.0, 0.6, 2.4, 0.5, F2); sburst(f, B.y1955, 0.0, 0.3, 2.4, 0.5, F2, '#ffd080'); }
  if (c === 'italy') { sboard(f, B.fanta3, ['RELAUNCHED', 'IN ITALY'], 0.0, 0.66, 2.4, 0.46, F2); }
  if (c === 'oranges') { stamp(f, B.oranges, ['...WITH ORANGES!'], 0.0, 0.62, 2.4, 0.52, F2); sburst(f, B.oranges, 0.0, 0.0, 2.4, 0.5, F2, '#ffb040'); }
  return F2;
}
