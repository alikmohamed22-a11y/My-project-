// [IT-story] "This man shipped frozen pond ice to the tropics, and Boston laughed" (Frederic Tudor, the Ice King) timeline. Frames come
// from it_beats.js (generated from work/words.json). Sets: it_sets.js (tropic / pond / wharf / office / cell / hold / calcutta) via setAt.
// Pattern: story_fanta.js (slow push per shot, zoom-through whips on cuts, screen-pinned boards / bursts / stamps, punch-ins on beats).
// Sidekick: CUBY, a living ice cube (sweats in the tropics, melts on "melted", wears a crown for "the Ice King").
// Loop: frame 0 = the payoff image (an ice block on a crate on the blazing Martinique quay, CUBY sweating on top) with the hook card; the
// last shot ("All because...") pulls back into that exact framing and the card pops back -> "This man shipped frozen pond ice...".
import * as S from './story.js';
import { B, NF as NF0 } from './it_beats.js';
import { HERO, DESK } from './it_sets.js';
const { sm, eo, back, add3, dist, q, person } = S;

// [f0, f1, camera id, set, actors/world id (defaults to the camera id)]
const SH = [
  [0, B.ice, 'hook', 'tropic'],                         // This man shipped frozen pond ice
  [B.ice, B.and, 'sun', 'tropic', 'hook'],              // to the tropics,
  [B.and, B.in, 'laugh', 'wharf'],                      // and Boston laughed.
  [B.in, B.frederic, 'y1806', 'pond'],                  // In 1806,
  [B.frederic, B.new, 'tudor', 'pond', 'y1806'],        // Frederic Tudor loaded a brig
  [B.new, B.sailed, 'brig', 'wharf'],                   // with New England ice
  [B.sailed, B.aboston, 'sail', 'tropic'],              // and sailed it to Martinique.
  [B.aboston, B.slippery, 'paper', 'wharf'],            // A Boston paper joked it might prove a
  [B.slippery, B.most, 'slippery', 'wharf', 'paper'],   // slippery speculation.
  [B.most, B.he, 'melt', 'tropic'],                     // Most of the ice melted.
  [B.he, B.then, 'money', 'tropic', 'melt'],            // He lost money.
  [B.then, B.even, 'debts', 'office'],                  // Then came more debts,
  [B.even, B.but, 'prison', 'cell'],                    // and even debtors' prison.
  [B.but, B.sawdust, 'learn', 'pond'],                  // But he learned to pack ice in
  [B.sawdust, B.from, 'sawdust', 'hold'],               // sawdust, free
  [B.from, B.in2, 'sawmill', 'pond'],                   // waste from the sawmills.
  [B.in2, B.sailed2, 'y1833', 'office'],                // In 1833, his ice
  [B.sailed2, B.calcutta, 'route', 'office', 'y1833'],  // sailed four months to
  [B.calcutta, B.and180, 'calcutta', 'calcutta'],       // Calcutta. Of a hundred
  [B.and180, B.about, 'tons', 'hold'],                  // and eighty tons,
  [B.about, B.theB, 'survived', 'hold', 'tons'],        // about a hundred survived.
  [B.theB, B.his2, 'british', 'calcutta'],              // The British there were thrilled.
  [B.his2, B.and2, 'world', 'office'],                  // His ice went worldwide,
  [B.and2, B.the, 'rich', 'office'],                    // and he died rich:
  [B.the, B.all, 'king', 'office', 'rich'],             // the Ice King.
  [B.all, NF0, 'hook2', 'tropic', 'hook'],              // All because... (loops back to frame 0)
];
export const NF = NF0;
const segAt = (f) => SH.find((s) => f >= s[0] && f < s[1]) || SH[SH.length - 1];
const actOf = (s) => s[4] || s[2];
export function shotAt(f) { const s = segAt(f); return { id: SH.indexOf(s) + 1, f0: s[0], f1: s[1], light: 'day', kind: actOf(s) }; }
export const roomAt = () => null;
export const lightFor = () => S.LIGHTS_.office;
export const TALKER = {};
export const setAt = (f) => ['it', segAt(f)[3]];
export const SHOTS = SH;

// ---------- places (set-local -> world)
const O = { tropic: [-230000, 0, 0], pond: [-230000, 0, 800], wharf: [-230000, 0, 1600], office: [-232500, 0, 0], cell: [-232500, 0, 800], hold: [-232500, 0, 1600], calcutta: [-235000, 0, 0] };
const at = (o) => (x, y, z) => [x + o[0], y + o[1], z + o[2]];
const TRa = at(O.tropic), PDa = at(O.pond), WFa = at(O.wharf), OFa = at(O.office), CEa = at(O.cell), HOa = at(O.hold), CAa = at(O.calcutta);
const HT = HERO.TOP, HZ = HERO.Z, D = DESK.Y;

// ---------- cameras
const C = (p, l, fov, cInf, fp) => ({ p, l, fov, cInf, fp: fp || l });
const V = {
  hook: C(TRa(0.05, 1.5, 3.0), TRa(0, 1.12, HZ), 42, 1.0, TRa(0, 1.0, HZ)),
  payoff: C(TRa(1.4, 1.9, 4.2), TRa(0, 1.2, HZ), 46, 1.3, TRa(0, 1.0, HZ)),
  sun: C(TRa(0.7, 0.8, 1.9), TRa(-0.3, 1.9, -3.0), 50, 1.2, TRa(0, 1.0, HZ)),
  laugh: C(WFa(1.0, 1.5, 4.2), WFa(-0.4, 1.35, 0.6), 46, 1.3, WFa(-0.5, 1.3, 1.2)),
  y1806: C(PDa(0.6, 2.2, 6.2), PDa(0, 0.6, -2.5), 50, 1.0, PDa(0, 0.6, -0.6)),
  tudor: C(PDa(1.9, 1.5, 2.9), PDa(0.5, 1.35, 0.1), 44, 1.5, PDa(0.6, 1.4, 0.2)),
  brig: C(WFa(1.6, 1.25, 3.3), WFa(-0.6, 2.0, -2.4), 48, 1.2, WFa(-0.6, 1.8, -2.4)),
  sail: C(TRa(3.2, 1.6, 6.4), TRa(-2.2, 1.9, -3.5), 50, 1.0, TRa(0.6, 1.0, 0.6)),
  paper: C(WFa(1.5, 1.55, 3.7), WFa(-0.2, 1.4, 0.9), 44, 1.4, WFa(0.2, 1.5, 1.0)),
  slippery: C(WFa(-0.6, 1.45, 3.0), WFa(-0.5, 1.4, 1.0), 42, 1.6, WFa(-0.6, 1.4, 1.1)),
  melt: C(TRa(0.55, 1.05, 1.5), TRa(0, 0.8, HZ), 40, 1.8, TRa(0, 0.8, HZ)),
  money: C(TRa(2.9, 1.55, 4.0), TRa(0.4, 1.15, 0.5), 46, 1.3, TRa(1.1, 1.2, 0.8)),
  debts: C(OFa(0.6, 1.5, 1.1), OFa(-0.1, 1.05, -1.2), 46, 1.5, OFa(-0.1, 1.0, -1.3)),
  prison: C(CEa(0.3, 1.45, 3.1), CEa(-0.4, 1.1, -1.0), 44, 1.5, CEa(-0.4, 1.1, -0.8)),
  learn: C(PDa(-2.3, 1.45, -0.6), PDa(-4.3, 1.3, -4.2), 46, 1.4, PDa(-3.9, 1.2, -3.3)),
  sawdust: C(HOa(1.9, 1.95, 2.0), HOa(0.4, 1.2, -0.9), 46, 1.5, HOa(0.6, 1.3, -0.9)),
  sawmill: C(PDa(1.2, 1.5, 0.8), PDa(4.0, 1.0, -3.4), 46, 1.3, PDa(3.2, 1.0, -1.8)),
  y1833: C(OFa(-0.35, 1.95, 0.4), OFa(-0.35, 1.95, -2.9), 48, 1.2, OFa(-0.3, 1.95, -2.9)),
  route: C(OFa(0.25, 1.85, 0.6), OFa(0.25, 1.85, -2.9), 50, 1.2, OFa(0.25, 1.85, -2.9)),
  calcutta: C(CAa(0.6, 2.3, 8.6), CAa(0, 1.0, -4.0), 50, 1.0, CAa(0, 1.0, 1.0)),
  tons: C(HOa(0.2, 2.35, 4.6), HOa(0, 0.55, -0.9), 52, 1.0, HOa(0, 0.9, -0.6)),
  british: C(CAa(0.3, 1.6, 6.6), CAa(0.3, 1.2, 1.5), 48, 1.2, CAa(0.2, 1.3, 1.7)),
  world: C(OFa(0.2, 1.75, 1.9), OFa(0.0, 1.75, -2.9), 52, 1.2, OFa(0.0, 1.6, -1.6)),
  rich: C(OFa(-0.5, 1.4, 1.4), OFa(0.2, 1.1, -1.2), 46, 1.5, OFa(0.0, 1.1, -1.4)),
  king: C(OFa(0.5, 1.3, 0.95), OFa(0.15, 1.2, -1.2), 44, 1.4, OFa(0.15, 1.15, -1.1)),
};
const push = (v, k, f0, f1, f) => { const t = sm(f0, f1, f); const d = [v.l[0] - v.p[0], v.l[1] - v.p[1], v.l[2] - v.p[2]], L = Math.hypot(...d), kk = Math.sign(k) * Math.min(Math.abs(k) * L, 1.6) / L; return { ...v, p: add3(v.p, d.map((x) => x * kk * t)) }; };
const PUSH = { hook: 0.08, sun: 0.05, laugh: 0.1, y1806: 0.12, tudor: 0.12, brig: 0.1, sail: 0.12, paper: 0.12, slippery: 0.14, melt: 0.16, money: 0.12, debts: 0.14, prison: 0.12, learn: 0.12, sawdust: 0.14, sawmill: 0.12, y1833: 0.1, route: 0.05, calcutta: 0.12, tons: 0.12, british: 0.12, world: -0.18, rich: 0.12, king: 0.16 };
const lerp3 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const lerpC = (a, b, t) => ({ ...a, p: lerp3(a.p, b.p, t), l: lerp3(a.l, b.l, t), fp: lerp3(a.fp, b.fp, t), fov: a.fov + (b.fov - a.fov) * t });
/* the loop: hook2 plays the hook's pre-roll; g = frame relative to the loop point (negative in hook2) */
const hg = (f) => (f >= B.all ? f - NF0 : f);
const LOOPIN = NF0 - B.all;
function cam(k, f) {
  const s = segAt(f); let c;
  if (k === 'hook' || k === 'hook2') { const g = hg(f);
    if (g < 0) c = lerpC(V.payoff, V.hook, sm(-LOOPIN, -3, g)); else c = push(V.hook, PUSH.hook, 0, B.ice, g);
    if (g >= 0) { const t = eo(B.tropics - 4, B.tropics + 4, g) - eo(B.tropics + 4, B.tropics + 20, g); c = { ...c, fov: c.fov * (1 - 0.04 * t) }; }
    c = { ...c, p: add3(c.p, [0.16 * Math.sin((g + 40) * 0.014) - 0.16 * Math.sin(40 * 0.014), 0, 0]) };
    return c; }
  c = push(V[k] || V.hook, PUSH[k] ?? 0.08, s[0], s[1], f);
  const punch = (f0, f1, a) => { const t = eo(f0, f1, f); c = { ...c, fov: c.fov * (1 - a * t) }; };
  const kick = (f0, a) => { const t = Math.sin(Math.PI * Math.min(1, Math.max(0, (f - f0) / 6))) * a; c = { ...c, l: add3(c.l, [0, t, 0]) }; };
  const shake = (f0, f1, a) => { if (f < f0 || f > f1) return; const k2 = a * (1 - (f - f0) / (f1 - f0)); c = { ...c, l: add3(c.l, [Math.sin(f * 2.3) * k2, Math.cos(f * 3.1) * k2, 0]) }; };
  const look = (d, f0, f1, fd) => { const t = sm(f0, f1, f); c = { ...c, l: add3(c.l, d.map((x) => x * t)), fp: add3(c.fp, (fd || d).map((x) => x * t)) }; };
  const truck = (d, f0, f1) => { const t = sm(f0, f1, f); c = { ...c, p: add3(c.p, d.map((x) => x * t)), l: add3(c.l, d.map((x) => x * t)), fp: add3(c.fp, d.map((x) => x * t)) }; };
  if (k === 'sun') { look([0, 0.35, 0], s[0], s[1], [0, 0, 0]); truck([-0.5, 0.1, 0], s[0], s[1]); punch(B.tropics, B.tropics + 6, 0.08); }
  if (k === 'laugh') { truck([-0.6, 0, 0], s[0], s[1]); punch(B.boston, B.boston + 6, 0.05); punch(B.laughed, B.laughed + 6, 0.1); shake(B.laughed + 2, B.laughed + 16, 0.03); }
  if (k === 'y1806') { look([0, 0.15, 0], s[0], s[1]); punch(B.y1806, B.y1806 + 6, 0.08); kick(B.y1806, 0.05); }
  if (k === 'tudor') { truck([-0.4, 0, 0], s[0], s[1]); punch(B.tudor, B.tudor + 6, 0.06); punch(B.brig, B.brig + 6, 0.05); }
  if (k === 'brig') { look([0, 0.5, 0], s[0], s[1], [0, 0.3, 0]); punch(B.england, B.england + 6, 0.05); punch(B.ice2, B.ice2 + 6, 0.08); }
  if (k === 'sail') { truck([-1.2, 0, 0], s[0], s[1]); punch(B.martinique, B.martinique + 6, 0.1); kick(B.martinique, 0.05); }
  if (k === 'paper') { punch(B.paper, B.paper + 6, 0.06); punch(B.joked, B.joked + 6, 0.08); }
  if (k === 'slippery') { punch(B.slippery, B.slippery + 6, 0.1); shake(B.slippery + 3, B.slippery + 14, 0.03); punch(B.speculation, B.speculation + 6, 0.05); }
  if (k === 'melt') { look([0, -0.12, 0], s[0], s[1], [0, -0.1, 0]); punch(B.melted, B.melted + 6, 0.12); kick(B.melted, 0.04); }
  if (k === 'money') { truck([0.4, 0, 0], s[0], s[1]); punch(B.lost, B.lost + 6, 0.06); punch(B.money, B.money + 6, 0.1); }
  if (k === 'debts') { punch(B.debts, B.debts + 6, 0.12); shake(B.debts + 3, B.debts + 12, 0.02); }
  if (k === 'prison') { truck([0.3, 0, 0], s[0], s[1]); punch(B.debtors, B.debtors + 6, 0.06); punch(B.prison, B.prison + 6, 0.12); kick(B.prison, 0.04); }
  if (k === 'learn') { punch(B.learned, B.learned + 6, 0.05); punch(B.pack, B.pack + 6, 0.08); }
  if (k === 'sawdust') { punch(B.sawdust, B.sawdust + 6, 0.12); kick(B.sawdust, 0.05); punch(B.free, B.free + 6, 0.05); }
  if (k === 'sawmill') { truck([0.3, 0, 0], s[0], s[1]); punch(B.sawmills, B.sawmills + 6, 0.1); }
  if (k === 'y1833') { punch(B.y1833, B.y1833 + 6, 0.08); kick(B.y1833, 0.05); }
  if (k === 'route') { truck([0.55, -0.05, 0], s[0] - 10, s[1] + 4); punch(B.four, B.four + 6, 0.05); punch(B.months, B.months + 6, 0.06); }
  if (k === 'calcutta') { punch(B.calcutta, B.calcutta + 6, 0.1); kick(B.calcutta, 0.04); truck([-0.6, 0, 0], s[0], s[1]); }
  if (k === 'tons') { punch(B.eighty, B.eighty + 6, 0.06); punch(B.tons, B.tons + 6, 0.08); }
  if (s[2] === 'survived') { c = push(V.tons, 0.28, s[0] - 20, s[1], f); punch(B.hundred2, B.hundred2 + 6, 0.08); punch(B.survived, B.survived + 6, 0.1); kick(B.survived, 0.04); }
  if (k === 'british') { truck([0.5, 0, 0], s[0], s[1]); punch(B.british, B.british + 6, 0.05); punch(B.thrilled, B.thrilled + 6, 0.1); kick(B.thrilled, 0.05); }
  if (k === 'world') { punch(B.worldwide, B.worldwide + 6, 0.06); }
  if (k === 'rich') { punch(B.died, B.died + 6, 0.05); punch(B.rich, B.rich + 6, 0.12); kick(B.rich, 0.05); }
  if (s[2] === 'king') { c = push(V.king, 0.2, s[0], s[1], f); punch(B.icek, B.icek + 6, 0.06); punch(B.king, B.king + 6, 0.1); shake(B.king + 3, B.king + 14, 0.02); }
  return c;
}
const HARD = new Set([B.ice, B.slippery, B.he, B.sailed2, B.about, B.the, B.all]);  /* same-set angle changes: hard cuts */
const CUTS = SH.slice(1).map((s) => s[0]).filter((g) => !HARD.has(g));
export function camAt(f) {
  const s = segAt(f), c = { ...cam(s[2], f) };
  for (const g of CUTS) { const d = f - g; if (d >= -4 && d < 4) { const k = d < 0 ? (d + 5) / 5 : (4 - d) / 5; c.fov *= d < 0 ? 1 - 0.3 * k * k : 1 + 0.26 * k * k; c.whip = true; } }
  c.fp = c.fp || c.l; c.focus = dist(c.p, c.fp); c.shadowAt = c.fp; return c;
}
export function gradeAt(f) {
  // no long white flashes: a 2-frame pop on three big beats only
  let flash = 0;
  for (const [c, a] of [[B.laughed, 0.12], [B.sawdust, 0.12], [B.king, 0.16]]) if (f >= c && f < c + 2) flash = Math.max(flash, a * (1 - (f - c) / 2));
  return { flash, look: 'office' };
}

// ---------- world state
export function worldAt(f, w) {
  const s = segAt(f), k = actOf(s), c2 = s[2];
  for (const n of ['road', 'stadium', 'office', 'car']) if (w[n]) w[n].visible = false;
  w.dc.visible = false; w.curRoom = null; w.rooms.show(w, null);
  const F = w.it; if (!F) return;
  // tropic: block solid in the hook / arrival, melts on "melted", stays a slush for "lost money"
  F.setMelt(k === 'melt' ? (c2 === 'money' ? 0.85 + 0.05 * sm(s[0], s[1], f) : 0.85 * sm(B.most - 4, B.endMelted + 6, f)) : 0);
  F.setLoad(c2 === 'brig' ? sm(s[0] - 4, s[1] + 6, f) : 0.0);
  F.setHeap(c2 === 'sawmill' ? 0.9 + 0.12 * sm(B.from, B.sawmills + 8, f) : 1);
  F.setPour(c2 === 'sawdust' ? sm(B.sawdust - 6, B.from + 4, f) : 0);
  F.setStack(c2 === 'survived' ? 18 - 8 * sm(B.about + 2, B.survived + 6, f) : 18);
  F.setRoute(c2 === 'y1833' ? 0 : c2 === 'route' ? sm(B.sailed2 - 2, B.calcutta + 2, f) : (c2 === 'world' || c2 === 'rich' || c2 === 'king' ? 1 : 0));
  F.setWorld(c2 === 'world' ? sm(B.his2, B.worldwide + 12, f) : (c2 === 'rich' || c2 === 'king') ? 1 : 0);
  F.setCoins(c2 === 'rich' ? sm(B.died - 4, B.rich + 8, f) : c2 === 'king' ? 1 : 0);
}

// ---------- actors
const P = (f, o, seed, pos, opts = {}, extra = {}) => person(f, o, seed, pos, opts, extra);
const CUB = (f, pos, opts = {}, extra = {}) => person(f, 'CUBY', 5, pos, { t: f, pose: 'stand', expr: 'smile', ...opts }, { ...extra, s: 2.3 * (extra.s || 0.15) }); /* CUBY card scale: s 0.15 -> ~0.22 m wide cube */
const wav = (f, i = 0, a = 0.4) => q(0.55 + a * Math.sin(f * 0.42 + i), 0.1);
const blockTop = (melt) => HT + HERO.S * 0.8 * (1 - 0.7 * melt);
export function actorsAt(f) {
  const s = segAt(f), k = actOf(s), c2 = s[2], A = [];
  if (k === 'hook') { const g = hg(f), late = g < 0;
    A.push(CUB(f, TRa(0.0, blockTop(0) - 0.01, HZ + 0.05), { expr: late ? 'smug' : g < B.tothe ? 'worried' : 'shock', pose: late ? 'shrug' : g < B.tothe ? 'stand' : 'shrug', sweat: true, seed: 9 }, { s: 0.18 })); }
  if (k === 'laugh') { const lg = f >= B.laughed - 2;
    A.push(P(f, 'IT_GENT', 21, WFa(-1.2, 0, 1.0), { expr: lg ? 'laugh' : 'smug', view: '34R', cheer: lg ? wav(f, 0) : undefined }, { roll: lg ? 0.05 * Math.sin(f * 0.6) : 0 }));
    A.push(P(f, 'IT_GENT2', 22, WFa(0.1, 0, 1.3), { expr: lg ? 'laugh' : 'smug', view: '34L', prop: 'newspaper' }, { roll: lg ? 0.04 * Math.sin(f * 0.55 + 1) : 0 }));
    A.push(P(f, 'IT_SAILOR', 23, WFa(1.4, 0, -0.4), { expr: lg ? 'laugh' : 'smile', view: '34L' })); }
  if (k === 'y1806') { const td = c2 === 'tudor';
    A.push(P(f, 'IT_TUDOR', 11, PDa(0.6, 0, 0.2), { expr: td ? (f < B.brig ? 'proud' : 'excited') : 'determined', view: '34L', prop: 'icetongs', point: td && f >= B.loaded ? 1 : undefined }));
    A.push(P(f, 'IT_CUTTER', 12, PDa(-1.5, 0, -0.4), { expr: 'happy', view: '34R', prop: 'shovel' }));
    A.push(CUB(f, PDa(1.6, 0, 0.6), { expr: td ? 'happy' : 'smile', pose: td ? 'cheer' : 'wave' }, { s: 0.16 })); }
  if (k === 'brig') { A.push(P(f, 'IT_SAILOR', 23, WFa(0.4, 0, -0.9), { expr: 'determined', view: '34L', raise: 1 }));
    A.push(P(f, 'IT_TUDOR', 11, WFa(2.5, 0, 0.5), { expr: f < B.ice2 ? 'excited' : 'proud', view: '34L', point: 1 }));
    A.push(CUB(f, WFa(-2.6, 1.2, 0.75), { expr: 'happy', pose: 'cheer' }, { s: 0.14 })); }
  if (k === 'sail') { const arr = f >= B.martinique;
    A.push(P(f, 'IT_TUDOR', 11, TRa(1.4 - 0.4 * sm(s[0], B.martinique, f), 0, 0.9), { expr: arr ? 'happy' : 'excited', view: '34L', cheer: arr ? wav(f, 1) : undefined }));
    A.push(P(f, 'IT_MERCH', 31, TRa(-1.4, 0, 0.8), { expr: arr ? 'surprised' : 'smile', view: '34R' }));
    A.push(CUB(f, TRa(0.0, blockTop(0) - 0.01, HZ + 0.05), { expr: arr ? 'worried' : 'happy', pose: arr ? 'stand' : 'wave', sweat: arr }, { s: 0.14 })); }
  if (k === 'paper') { const sl = c2 === 'slippery';
    A.push(P(f, 'IT_GENT2', 22, WFa(0.3, 0, 1.0), { expr: sl ? 'laugh' : f < B.joked ? 'smug' : 'amused', view: '34L', prop: 'newspaper' }, { roll: sl ? 0.04 * Math.sin(f * 0.6) : 0 }));
    A.push(P(f, 'IT_GENT', 21, WFa(-0.9, 0, 1.15), { expr: sl ? 'laugh' : 'smile', view: '34R', cheer: sl ? wav(f, 0) : undefined }, { roll: sl ? 0.05 * Math.sin(f * 0.5) : 0 }));
    if (sl) { const sk = sm(B.slippery, B.speculation, f); A.push(CUB(f, WFa(-2.7 + 1.0 * sk, 1.2, 0.75), { expr: 'shock', pose: 'shrug' }, { s: 0.14, roll: 0.25 * Math.sin(sk * Math.PI) })); } }
  if (k === 'melt') { const ml = c2 === 'money' ? 0.9 : 0.85 * sm(B.most - 4, B.endMelted + 6, f);
    A.push(CUB(f, TRa(0.0, blockTop(ml) - 0.01, HZ + 0.05), { expr: c2 === 'money' ? 'tired' : f < B.melted ? 'worried' : 'shock', pose: c2 === 'money' ? 'droop' : 'shrug', melt: Math.round(ml * 10) / 10, sweat: true }, { s: 0.14 }));
    if (c2 === 'money') { A.push(P(f, 'IT_TUDOR', 11, TRa(1.15, 0, 0.75), { expr: f < B.money ? 'worried' : 'pained', view: '34L', prop: 'emptypurse' }));
      A.push(P(f, 'IT_MERCH', 31, TRa(-1.3, 0, 0.7), { expr: 'nervous', view: '34R' })); } }
  if (k === 'debts') { A.push(P(f, 'IT_TUDOR', 11, OFa(-0.15, 0, -1.9), { expr: f < B.debts ? 'worried' : 'shock', view: 'front', prop: 'bills' }));
    A.push(CUB(f, OFa(0.55, D, -0.8), { expr: 'worried', pose: 'shrug' }, { s: 0.11 })); }
  if (k === 'prison') { A.push(P(f, 'IT_TUDOR', 11, CEa(-0.5, 0, -0.9), { expr: f < B.prison ? 'sad' : 'pained', view: '34R', prop: 'bills' }));
    A.push(CUB(f, CEa(0.9, 0.48, -1.75), { expr: 'sad', pose: 'droop' }, { s: 0.1 })); }
  if (k === 'learn') { A.push(P(f, 'IT_TUDOR', 11, PDa(-3.7, 0, -3.1), { expr: f < B.pack ? 'thoughtful' : 'excited', view: '34L', prop: 'icetongs' }));
    A.push(CUB(f, PDa(-3.0, 0, -2.9), { expr: f < B.pack ? 'smile' : 'star', pose: f < B.pack ? 'point' : 'cheer' }, { s: 0.15 })); }
  if (k === 'sawdust') { A.push(P(f, 'IT_SAILOR', 23, HOa(1.9, 0, 0.5), { expr: 'happy', view: '34L', prop: 'shovel' }));
    A.push(CUB(f, HOa(-0.2, 1.36, -0.75), { expr: f < B.free ? 'happy' : 'star', pose: 'cheer' }, { s: 0.15 })); }
  if (k === 'sawmill') { A.push(P(f, 'IT_CUTTER', 12, PDa(4.7, 0, -2.3), { expr: 'happy', view: '34L', prop: 'shovel' }));
    A.push(P(f, 'IT_TUDOR', 11, PDa(2.9, 0, -1.5), { expr: f < B.sawmills ? 'smile' : 'laugh', view: '34R', point: 1 })); }
  if (k === 'y1833') { A.push(P(f, 'IT_TUDOR', 11, OFa(-1.1, 0, -2.3), { expr: c2 === 'route' ? 'excited' : 'determined', view: '34R', point: 1 }));
    A.push(CUB(f, OFa(1.0, D + 0.36, -1.1), { expr: c2 === 'route' ? 'star' : 'happy', pose: 'cheer' }, { s: 0.1 })); }
  if (k === 'calcutta') { A.push(P(f, 'IT_AGENT', 41, CAa(1.2, 0, 2.0), { expr: 'smile', view: '34L', cheer: f >= B.calcutta + 4 ? wav(f, 2) : undefined }));
    A.push(P(f, 'IT_SAILOR', 23, CAa(-0.8, 0, 1.4), { expr: 'happy', view: '34R', prop: 'icetongs' })); }
  if (k === 'tons') { const sv = c2 === 'survived';
    A.push(P(f, 'IT_SAILOR', 23, HOa(2.1, 0, 0.6), { expr: sv && f >= B.survived ? 'happy' : 'worried', view: '34L', prop: 'lantern', lit: 1 }));
    A.push(CUB(f, HOa(-1.9, 0, 0.6), { expr: sv && f >= B.survived ? 'star' : 'worried', pose: sv && f >= B.survived ? 'cheer' : 'stand', sweat: !(sv && f >= B.survived) }, { s: 0.16 })); }
  if (k === 'british') { const th = f >= B.thrilled;
    A.push(P(f, 'IT_BRIT', 51, CAa(-0.55, 0, 1.7), { expr: th ? 'laugh' : 'surprised', view: '34R', prop: 'iceglass', cheer: th ? wav(f, 0) : undefined }));
    A.push(P(f, 'IT_BRIT2', 52, CAa(0.35, 0, 2.0), { expr: th ? 'happy' : 'surprised', view: '34L' }));
    A.push(P(f, 'IT_AGENT', 41, CAa(1.2, 0, 1.5), { expr: 'happy', view: '34L', prop: 'icetongs' }));
    A.push(CUB(f, CAa(1.95, 1.24, 1.0), { expr: th ? 'star' : 'happy', pose: 'cheer' }, { s: 0.13 })); }
  if (k === 'world') { A.push(P(f, 'IT_TUDOR', 11, OFa(-1.3, 0, -1.9), { expr: 'excited', view: '34R', point: 1 })); }
  if (k === 'rich') { const kg = c2 === 'king';
    A.push(P(f, 'IT_TUDOR', 11, OFa(-0.1, 0, -1.85), { expr: kg ? 'laugh' : f < B.rich ? 'smile' : 'proud', view: 'front', prop: 'moneybag', cheer: kg ? wav(f, 0) : undefined }));
    A.push(CUB(f, OFa(0.38, D, -1.0), { expr: kg ? 'star' : 'happy', pose: 'cheer', crown: kg && f >= B.icek - 2 }, { s: 0.12 })); }
  return A;
}

// ---------- effects
const ASP = 1080 / 1920; let CURF = 0, CURK = 'hook';
function SB(k0, x, y, z) { const k = CURK, c = cam(k, CURF), n = (v) => { const l = Math.hypot(...v); return v.map((u) => u / l); }, fw = n([c.l[0] - c.p[0], c.l[1] - c.p[1], c.l[2] - c.p[2]]), r = n([-fw[2], 0, fw[0]]), u = [r[1] * fw[2] - r[2] * fw[1], r[2] * fw[0] - r[0] * fw[2], r[0] * fw[1] - r[1] * fw[0]], t = Math.tan(c.fov * Math.PI / 360);
  return [0, 1, 2].map((i) => c.p[i] + fw[i] * z + r[i] * x * t * ASP * z + u[i] * y * t * z); }
const SWD = (k, w, z) => 2 * w * z * Math.tan(cam(CURK, CURF).fov * Math.PI / 360) * ASP;
const board = (f, f0, lines, pos, size, F2, f1 = 1e9) => { if (f > f0 && f < f1) F2.push({ fx: 'board', lines, pos, size: size * back(f0, f0 + 12, f) }); };
const sboard = (f, f0, lines, x, y, z, w, F2, f1) => board(f, f0, lines, SB(0, x, y, z), SWD(0, w, z), F2, f1);
const sburst = (f, f0, x, y, z, w, F2, col = '#e8fbff', n = 12) => { if (f >= f0 && f < f0 + n) F2.push({ fx: 'burst', t: (f - f0) / n, pos: SB(0, x, y, z * 1.1), size: SWD(0, w, z * 1.1), col, rays: 10 }); };
const stars = (f, f0, x, y, z, w, F2, per = 30) => { if (f >= f0) F2.push({ fx: 'stars', t: ((f - f0) / per) % 1, pos: SB(0, x, y, z), size: SWD(0, w, z) * back(f0, f0 + 10, f) }); };
const stamp = (f, f0, lines, x, y, z, w, F2, f1 = 1e9) => { if (f > f0 && f < f1) { const t = Math.min(1, (f - f0) / 5); F2.push({ fx: 'rstamp', lines, pos: SB(0, x, y, z), size: SWD(0, w, z) * (1.6 - 0.6 * t * t), op: Math.min(1, t * 2) }); } };
const TITLE = ['HE SHIPPED ICE', 'TO THE TROPICS...', 'AND BOSTON LAUGHED'];
export function fxAt(f) {
  const s = segAt(f), c = s[2], F2 = []; CURF = f; CURK = c; const Z = 0.9;
  /* frame 0 already shows the twist card at full size; hook2 pops it back in so the loop is seamless */
  if (c === 'hook') F2.push({ fx: 'tcard', lines: TITLE, pos: SB(0, 0.0, 0.6, Z), size: SWD(0, 0.94, Z) });
  if (c === 'hook2') { if (f > B.because - 1) F2.push({ fx: 'tcard', lines: TITLE, pos: SB(0, 0.0, 0.6, Z), size: SWD(0, 0.94, Z) * back(B.because - 1, B.because + 11, f) }); }
  if (c === 'sun') { sburst(f, B.tropics, 0.0, 0.5, Z, 0.5, F2, '#fff0a0'); }
  if (c === 'laugh') { stamp(f, B.laughed - 1, ['HA! HA!'], 0.0, 0.62, Z, 0.4, F2); sburst(f, B.laughed, 0.0, 0.4, Z, 0.5, F2, '#ffe0a0'); }
  if (c === 'y1806') { stamp(f, B.y1806, ['1806'], 0.0, 0.62, Z, 0.42, F2); sburst(f, B.y1806, 0.0, 0.4, Z, 0.5, F2); }
  if (c === 'tudor') { sboard(f, B.frederic - 1, ['FREDERIC TUDOR'], 0.0, 0.66, Z, 0.6, F2); }
  if (c === 'brig') { sboard(f, B.new - 1, ['NEW ENGLAND', 'POND ICE'], 0.0, 0.66, Z, 0.5, F2); }
  if (c === 'sail') { sboard(f, B.sailed, ['BOSTON TO', 'MARTINIQUE'], 0.0, 0.66, Z, 0.5, F2); }
  if (c === 'paper') { sboard(f, B.aboston, ['A BOSTON PAPER', 'MOCKED IT...'], 0.0, 0.66, Z, 0.56, F2); }
  if (c === 'slippery') { stamp(f, B.slippery, ['"A SLIPPERY', 'SPECULATION"'], 0.0, 0.62, Z, 0.6, F2); }
  if (c === 'melt') { stamp(f, B.melted, ['MOST OF IT', 'MELTED'], 0.0, 0.62, Z, 0.5, F2); }
  if (c === 'money') { sboard(f, B.he - 1, ['HE LOST MONEY'], 0.0, 0.66, Z, 0.56, F2); }
  if (c === 'debts') { sboard(f, B.then, ['MORE DEBTS...'], 0.0, 0.66, Z, 0.5, F2); }
  if (c === 'prison') { stamp(f, B.debtors, ["DEBTORS'", 'PRISON'], 0.0, 0.62, Z, 0.5, F2); sboard(f, B.prison + 6, ['(1812-13)'], 0.0, 0.4, Z, 0.3, F2); }
  if (c === 'learn') { sboard(f, B.but - 1, ['THE TRICK:'], 0.0, 0.66, Z, 0.4, F2); }
  if (c === 'sawdust') { stamp(f, B.sawdust, ['SAWDUST!'], 0.0, 0.62, Z, 0.5, F2); sburst(f, B.sawdust, 0.0, 0.3, Z, 0.5, F2, '#ffd890'); stars(f, B.sawdust + 4, 0.0, 0.3, Z, 0.4, F2, 24); }
  if (c === 'sawmill') { sboard(f, B.from - 1, ['FREE WASTE', 'FROM SAWMILLS'], 0.0, 0.66, Z, 0.56, F2); }
  if (c === 'y1833') { stamp(f, B.y1833, ['1833'], 0.0, 0.62, Z, 0.42, F2); sburst(f, B.y1833, 0.0, 0.4, Z, 0.5, F2); }
  if (c === 'route') { sboard(f, B.four - 2, ['4 MONTHS', 'AT SEA'], 0.0, 0.66, Z, 0.44, F2); }
  if (c === 'calcutta') { stamp(f, B.calcutta, ['CALCUTTA'], 0.0, 0.62, Z, 0.5, F2); sburst(f, B.calcutta, 0.0, 0.4, Z, 0.5, F2, '#ffd890'); }
  if (c === 'tons') { sboard(f, B.and180 - 1, ['180 TONS', 'LOADED'], 0.0, 0.66, Z, 0.5, F2); }
  if (c === 'survived') { stamp(f, B.hundred2, ['~100 TONS', 'SURVIVED'], 0.0, 0.62, Z, 0.5, F2); stars(f, B.survived + 2, 0.0, 0.3, Z, 0.4, F2, 24); }
  if (c === 'british') { sboard(f, B.theB, ['THE BRITISH THERE', 'WERE THRILLED'], 0.0, 0.66, Z, 0.62, F2); sburst(f, B.thrilled, 0.0, 0.3, Z, 0.5, F2, '#fff0b0'); }
  if (c === 'world') { sboard(f, B.his2 - 1, ['ICE... WORLDWIDE'], 0.0, 0.66, Z, 0.6, F2); }
  if (c === 'rich') { sboard(f, B.died - 2, ['HE DIED RICH'], 0.0, 0.66, Z, 0.5, F2); }
  if (c === 'king') { stamp(f, B.icek - 1, ['THE ICE KING'], 0.0, 0.62, Z, 0.6, F2); sburst(f, B.king, 0.0, 0.62, Z, 0.7, F2, '#ffd080'); stars(f, B.king + 4, 0.0, 0.45, Z, 0.5, F2, 24); }
  return F2;
}
