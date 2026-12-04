// [LS-story] "Lobster used to be poor people's food" timeline (frames from ls_beats.js, generated from work/words.json).
// Sets: ls_sets.js (jail / coast / hall / archive / rail / diner / cannery / bistro) through setAt. Pattern: story_velcro.js (slow push per
// shot, zoom-through whips on cuts, screen-pinned boards / bursts / stamps, punch-ins on beats). Motif: lobsters go from a heap nobody
// wants (gaol trencher, beach piles, fertilizer, bait, servants' plates) to one pricey claw; frame 0 and the last frame are the same
// gaol table, so "...remember:" loops into "Lobster was once food for prisoners."
// Sidekick: PINCH, a living (blue-green) lobster who is horrified by every red one.
import * as S from './story.js';
import { B, NF as NF0 } from './ls_beats.js';
import { LSP } from './ls_sets.js';
const { sm, eo, back, add3, dist, q, person } = S;

// [f0, f1, camera id, set mood, actors/world id (defaults to the camera id)]. A new angle every ~1.2-2 s, punch-ins / moves in between.
const SH = [
  [0, B.in, 'hook', 'jail'],                              // Lobster was once food for prisoners.
  [B.in, B.lobsters, 'coast', 'coastDawn'],               // In colonial New England,
  [B.lobsters, B.washed, 'surf', 'coastDawn'],            // lobsters were so plentiful, they reportedly
  [B.washed, B.piles, 'wash', 'coastDawn'],               // washed ashore
  [B.piles, B.farmers, 'pile', 'coastDawn'],              // in piles two feet high.
  [B.farmers, B.fishermen, 'field', 'coastDay'],          // Farmers spread them on fields as fertilizer.
  [B.fishermen, B.and, 'dock', 'coastDay'],               // Fishermen used them as bait.
  [B.and, B.apprentices, 'hall', 'hall'],                 // And they were fed to servants,
  [B.apprentices, B.prisoners2, 'appr', 'hall', 'hall'],  // apprentices,
  [B.prisoners2, B.legend, 'jail2', 'jail'],              // and prisoners.
  [B.legend, B.limiting, 'legend', 'hall'],               // Legend says servants even got contracts
  [B.limiting, B.but, 'contract', 'hall'],                // limiting lobster to twice a week...
  [B.but, B.find, 'archive', 'archive'],                  // but historians can't
  [B.find, B.then, 'folder', 'archive', 'archive'],       // find a single one.
  [B.then, B.served, 'train', 'prairie'],                 // Then, in the eighteen hundreds, railroads
  [B.served, B.whod, 'dining', 'diner'],                  // served it to inland travelers
  [B.whod, B.to3, 'travel', 'diner', 'dining'],           // who'd never heard its reputation.
  [B.to3, B.canneries, 'exotic', 'diner', 'dining'],      // To them, it was exotic.
  [B.canneries, B.made, 'cannery', 'cannery'],            // Canneries and overfishing
  [B.made, B.and3, 'scarce', 'coastDusk'],                // made lobsters scarce,
  [B.and3, B.so, 'price', 'cannery'],                     // and prices soared.
  [B.so, B.remember, 'bistro', 'bistro'],                 // So next time you crack a pricey claw,
  [B.remember, NF0, 'hook2', 'jail', 'hook'],             // remember: (loops back to frame 0)
];
export const NF = NF0;
const segAt = (f) => SH.find((s) => f >= s[0] && f < s[1]) || SH[SH.length - 1];
const actOf = (s) => s[4] || s[2];
export function shotAt(f) { const s = segAt(f); return { id: SH.indexOf(s) + 1, f0: s[0], f1: s[1], light: 'day', kind: actOf(s) }; }
export const roomAt = () => null;
export const lightFor = () => S.LIGHTS_.office;
export const TALKER = {};
export const setAt = (f) => ['ls', segAt(f)[3]];
export const SHOTS = SH;

// ---------- places (set-local -> world)
const O = { jail: [-210000, 0, 0], coast: [-210000, 0, 800], hall: [-210000, 0, 1600], archive: [-212500, 0, 0], rail: [-212500, 0, 800], diner: [-212500, 0, 1600], cannery: [-215000, 0, 0], bistro: [-215000, 0, 800] };
const at = (o) => (x, y, z) => [x + o[0], y + o[1], z + o[2]];
const JL = at(O.jail), CO = at(O.coast), HL = at(O.hall), AR = at(O.archive), RL = at(O.rail), DN = at(O.diner), CN = at(O.cannery), BS = at(O.bistro);
const D = LSP.TABLE, [FX, , FZ] = LSP.FIELD, [DX, , DZ] = LSP.DOCK;
/* the loop: the last shot (hook2) plays the hook's pre-roll, so its last frame runs straight into frame 0 */
const hg = (f) => (f >= B.remember ? f - NF0 : f);
const TRAIN = (f) => -26 + 36 * sm(B.then - 4, B.served + 4, f);

// ---------- cameras
const C = (p, l, fov, cInf, fp) => ({ p, l, fov, cInf, fp: fp || l });
const V = {
  hook: C(JL(0.3, 1.42, 1.05), JL(0.0, 1.12, -1.3), 44, 1.5, JL(0.0, 0.95, -1.2)),
  coast: C(CO(1.2, 1.7, 5.4), CO(-1.6, 1.0, -6), 50, 0.8, CO(-1, 0.8, -1)),
  surf: C(CO(1.6, 0.42, -1.1), CO(0.9, 0.3, -6.5), 46, 1.4, CO(0.6, 0.25, -3.6)),
  wash: C(CO(1.7, 0.85, 0.7), CO(0.0, 0.35, -3.2), 46, 1.5, CO(0.1, 0.3, -2.6)),
  pile: C(CO(1.7, 0.72, 0.45), CO(-0.25, 0.38, -2.6), 42, 1.6, CO(0, 0.35, -2.5)),
  field: C(CO(FX + 0.9, 1.55, FZ + 4.0), CO(FX + 0.2, 0.95, FZ - 1.0), 46, 1.3, CO(FX + 0.2, 0.9, FZ + 0.6)),
  dock: C(CO(DX + 2.6, 1.95, DZ + 2.4), CO(DX - 0.2, 1.55, DZ - 1.6), 46, 1.4, CO(DX - 0.3, 1.6, DZ - 1)),
  hall: C(HL(0.3, 1.5, 2.6), HL(0, 1.05, -1.4), 50, 1.3, HL(0, 1.0, -1.6)),
  appr: C(HL(0.05, 1.28, 0.1), HL(0.0, 1.06, -1.8), 38, 1.8, HL(0, 1.0, -1.8)),
  jail2: C(JL(-0.7, 1.42, 3.7), JL(0.05, 0.95, -1.4), 40, 1.6, JL(0.05, 1.0, -1.9)),
  legend: C(HL(-0.6, 1.45, 1.9), HL(-0.2, 1.2, -1.6), 46, 1.3, HL(-0.5, 1.1, -1.9)),
  contract: C(HL(0.03, 1.7, -0.25), HL(0.0, 0.78, -0.6), 46, 2.4, HL(0, 0.78, -0.6)),
  archive: C(AR(0.65, 1.5, 1.6), AR(0, 1.05, -1.4), 46, 1.4, AR(0.1, 1.0, -1.7)),
  folder: C(AR(0.06, 1.75, -0.3), AR(0.05, 0.78, -0.86), 44, 2.4, AR(0.05, 0.78, -0.86)),
  train: C(RL(7.5, 1.0, 4.4), RL(0, 2.0, -2), 46, 0.8, RL(0, 2, -2)),
  dining: C(DN(0.25, 1.4, 2.4), DN(0.1, 1.05, -1.0), 50, 1.2, DN(0.1, 1.0, -0.6)),
  travel: C(DN(-0.1, 1.3, 1.1), DN(-0.1, 1.1, -1.0), 44, 1.5, DN(-0.1, 1.05, -0.95)),
  exotic: C(DN(-0.45, 1.3, 0.9), DN(-0.5, 1.22, -1.0), 42, 1.6, DN(-0.55, 1.2, -0.95)),
  cannery: C(CN(0.3, 1.5, 2.4), CN(-0.4, 1.25, -1.8), 50, 1.2, CN(-0.5, 1.2, -1.9)),
  scarce: C(CO(0.05, 0.78, 0.7), CO(0.05, 0.38, -2.6), 42, 1.4, CO(0.2, 0.25, -2.3)),
  price: C(CN(-0.1, 2.0, 0.6), CN(-0.1, 2.0, -4), 40, 1.2, CN(-0.1, 2.12, -3.97)),
  bistro: C(BS(0.38, 1.38, 0.9), BS(0, 1.02, -1.0), 44, 1.6, BS(0, 0.85, -0.75)),
};
const push = (v, k, f0, f1, f) => { const t = sm(f0, f1, f); const d = [v.l[0] - v.p[0], v.l[1] - v.p[1], v.l[2] - v.p[2]], L = Math.hypot(...d), kk = Math.sign(k) * Math.min(Math.abs(k) * L, 1.6) / L; return { ...v, p: add3(v.p, d.map((x) => x * kk * t)) }; };
const PUSH = { hook: 0.08, hook2: 0, coast: 0.08, surf: 0.1, wash: 0.12, pile: 0.12, field: 0.1, dock: 0.1, hall: 0.1, appr: 0.08, jail2: 0.14, legend: 0.1, contract: 0.12, archive: 0.1, folder: 0.14, train: 0, dining: 0.08, travel: 0.1, exotic: 0.1, cannery: 0.1, scarce: 0.14, price: 0.12, bistro: 0.1 };
const lerp3 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
function cam(k, f) {
  const s = segAt(f); let c = push(V[k === 'hook2' ? 'hook' : k] || V.hook, PUSH[k] ?? 0.08, s[0], s[1], f);
  const punch = (f0, f1, a) => { const t = eo(f0, f1, f); c = { ...c, fov: c.fov * (1 - a * t) }; };
  const kick = (f0, a) => { const t = Math.sin(Math.PI * Math.min(1, Math.max(0, (f - f0) / 6))) * a; c = { ...c, l: add3(c.l, [0, t, 0]) }; };
  const shake = (f0, f1, a) => { if (f < f0 || f > f1) return; const k2 = a * (1 - (f - f0) / (f1 - f0)); c = { ...c, l: add3(c.l, [Math.sin(f * 2.3) * k2, Math.cos(f * 3.1) * k2, 0]) }; };
  const look = (d, f0, f1, fd) => { const t = sm(f0, f1, f); c = { ...c, l: add3(c.l, d.map((x) => x * t)), fp: add3(c.fp, (fd || d).map((x) => x * t)) }; };
  const move = (p, l, f0, f1, fov, fp) => { const t = sm(f0, f1, f); c = { ...c, p: lerp3(c.p, p, t), l: lerp3(c.l, l, t), fp: lerp3(c.fp, fp || l, t), fov: fov ? c.fov + (fov - c.fov) * t : c.fov }; };
  if (k === 'hook') { c = push(V.hook, 0.1, -40, B.in, f); punch(B.food, B.food + 6, 0.05); punch(B.prisoners, B.prisoners + 6, 0.12); kick(B.prisoners, 0.05); }
  if (k === 'hook2') { const g = hg(f); c = push(V.hook, 0.1, -40, B.in, g); const t = sm(s[0], s[1] - 1, f); c = { ...c, fov: c.fov * (1.22 - 0.22 * t), l: add3(c.l, [0.1 * (1 - t), 0.06 * (1 - t), 0]) }; }
  if (k === 'coast') { move(CO(0.6, 1.4, 4.4), CO(-1.4, 0.9, -6), s[0], s[1], 46); punch(B.england, B.england + 6, 0.06); }
  if (k === 'surf') { punch(B.plentiful, B.plentiful + 6, 0.08); look([0.4, -0.05, 2.2], B.reportedly - 6, B.washed, [0.2, 0, 1.4]); }
  if (k === 'wash') { punch(B.ashore, B.ashore + 6, 0.1); shake(B.ashore, B.ashore + 10, 0.02); }
  if (k === 'pile') { punch(B.two, B.two + 6, 0.08); look([-0.35, 0.12, 0], B.two, B.high - 2, [-0.3, 0.1, 0]); punch(B.high, B.high + 8, 0.16); kick(B.high, 0.04); }
  if (k === 'field') { punch(B.spread, B.spread + 6, 0.05); look([0.25, -0.2, 0], B.fields - 4, B.fertilizer, [0.2, -0.1, 0]); punch(B.fertilizer, B.fertilizer + 6, 0.14); kick(B.fertilizer, 0.05); }
  if (k === 'dock') { punch(B.bait, B.bait + 6, 0.14); kick(B.bait, 0.04); }
  if (k === 'hall') { punch(B.fed, B.fed + 6, 0.06); punch(B.servants, B.servants + 6, 0.1); }
  if (k === 'appr') { punch(B.apprentices + 3, B.apprentices + 9, 0.08); }
  if (k === 'jail2') { punch(B.prisoners2 + 3, B.prisoners2 + 9, 0.12); kick(B.prisoners2 + 3, 0.04); }
  if (k === 'legend') { punch(B.servants2, B.servants2 + 6, 0.05); punch(B.contracts, B.contracts + 6, 0.1); kick(B.contracts, 0.04); }
  if (k === 'contract') { punch(B.twice, B.twice + 6, 0.06); look([0, 0.0, 0.08], B.twice, B.week + 6, [0, 0, 0.08]); }
  if (k === 'archive') { punch(B.historians, B.historians + 6, 0.08); }
  if (k === 'folder') { punch(B.single, B.single + 6, 0.12); shake(B.single + 2, B.single + 12, 0.015); }
  if (k === 'train') { const x = TRAIN(f); c = { ...c, l: add3(c.l, [x + 1.5, 0, 0]), fp: add3(c.fp, [x + 1, 0, 0]), p: add3(c.p, [x * 0.25, 0, 0]) }; punch(B.eighteen, B.eighteen + 6, 0.06); punch(B.railroads, B.railroads + 6, 0.1); shake(B.railroads, B.railroads + 20, 0.02); }
  if (k === 'dining') { punch(B.served + 6, B.served + 12, 0.08); punch(B.inland, B.inland + 6, 0.06); }
  if (k === 'travel') { punch(B.never, B.never + 6, 0.06); punch(B.reputation, B.reputation + 6, 0.08); }
  if (k === 'exotic') { punch(B.exotic, B.exotic + 6, 0.14); kick(B.exotic, 0.05); }
  if (k === 'cannery') { punch(B.canneries, B.canneries + 6, 0.05); look([0.6, 0.1, 0], B.overfishing - 6, B.overfishing + 4, [0.5, 0.1, 0]); punch(B.overfishing, B.overfishing + 6, 0.1); }
  if (k === 'scarce') { punch(B.scarce, B.scarce + 6, 0.14); }
  if (k === 'price') { look([0.0, 0.3, 0], B.prices, B.endSoared, [0, 0.2, 0]); punch(B.soared, B.soared + 8, 0.14); kick(B.soared, 0.05); }
  if (k === 'bistro') { punch(B.next, B.next + 6, 0.04); punch(B.crack, B.crack + 6, 0.12); shake(B.crack + 1, B.crack + 10, 0.025); punch(B.pricey, B.pricey + 6, 0.06); look([0.25, -0.12, 0], B.pricey - 2, B.claw + 4, [0.2, -0.1, 0]); }
  return c;
}
const HARD = new Set([B.washed, B.piles, B.apprentices, B.limiting, B.find, B.whod, B.to3, B.remember]);  /* same-set angle changes: hard cuts */
const CUTS = SH.slice(1).map((s) => s[0]).filter((g) => !HARD.has(g));
export function camAt(f) {
  const s = segAt(f), c = { ...cam(s[2], f) };
  for (const g of CUTS) { const d = f - g; if (d >= -4 && d < 4) { const k = d < 0 ? (d + 5) / 5 : (4 - d) / 5; c.fov *= d < 0 ? 1 - 0.3 * k * k : 1 + 0.26 * k * k; c.whip = true; } }
  c.fp = c.fp || c.l; c.focus = dist(c.p, c.fp); c.shadowAt = c.fp; return c;
}
export function gradeAt(f) {
  // no long white flashes: a 2-frame pop on the four big beats only
  let flash = 0;
  for (const [c, a] of [[B.prisoners, 0.14], [B.high, 0.14], [B.exotic, 0.12], [B.crack, 0.12]]) if (f >= c && f < c + 2) flash = Math.max(flash, a * (1 - (f - c) / 2));
  return { flash, look: 'office' };
}

// ---------- world state
export function worldAt(f, w) {
  const s = segAt(f), k = actOf(s);
  for (const n of ['road', 'stadium', 'office', 'car']) if (w[n]) w[n].visible = false;
  w.dc.visible = false; w.curRoom = null; w.rooms.show(w, null);
  const L = w.ls; if (!L) return;
  // surf -> wash: the lobsters tumble in on the surf and land by the pile; coast establishing already has them landed
  L.setWash(k === 'surf' ? 0.05 + 0.75 * sm(s[0], s[1], f) : k === 'wash' ? 0.8 + 0.2 * sm(s[0], s[1] - 6, f) : k === 'coast' || k === 'pile' ? 1 : 0);
  L.setPile(k === 'scarce' ? 0 : k === 'surf' ? -1 : 1);
  L.setTrain(k === 'train' ? TRAIN(f) : -40, 0.6);
  L.setPrice(k === 'price' ? sm(B.and3 - 2, B.endSoared, f) : k === 'cannery' ? 0.15 : 0);
}

// ---------- actors
const P = (f, o, seed, pos, opts = {}, extra = {}) => person(f, o, seed, pos, opts, extra);
const PINCH = (f, pos, opts = {}, extra = {}) => person(f, 'PINCH', 7, pos, { t: f, pose: 'stand', expr: 'smile', ...opts }, { s: 0.22, ...extra });
const wav = (f, i = 0, a = 0.4) => q(0.55 + a * Math.sin(f * 0.42 + i), 0.1);
export function actorsAt(f) {
  const s = segAt(f), k = actOf(s), A = [];
  if (k === 'hook') { const g = hg(f);
    A.push(P(f, 'LS_PRISONER', 11, JL(0.05, 0, -1.95), { expr: g < B.prisoners ? 'pained' : 'sad', view: 'front', prop: 'lobster' }));
    A.push(PINCH(f, JL(-0.3, D, -0.8), { expr: g < B.prisoners ? 'shock' : 'worried', pose: g < B.food ? 'cover' : 'shrug' }, { s: 0.2 })); }
  if (k === 'coast') { const t = sm(s[0], s[1], f);
    A.push(P(f, 'LS_FARMER', 12, CO(-1.9 + 0.4 * t, 0, -0.9), { expr: 'surprised', view: '34R', point: 1 }));
    A.push(P(f, 'LS_SERVANT', 13, CO(-1.1 + 0.3 * t, 0, -0.4), { expr: 'shock', view: '34R' }));
    A.push(PINCH(f, CO(0.95, 0, -1.4), { expr: 'happy', pose: 'wave', flip: true }, { s: 0.28 })); }
  if (k === 'surf') { const t = sm(s[0], s[1], f);
    A.push(PINCH(f, CO(1.05, 0.03 + 0.1 * Math.sin(Math.PI * Math.min(1, t * 1.3)), -5.4 + 2.6 * t), { expr: t < 0.4 ? 'happy' : 'smile', pose: 'cheer' }, { s: 0.3, roll: 0.25 * Math.sin(f * 0.25) })); }
  if (k === 'wash') { A.push(PINCH(f, CO(-0.55, 0, -2.0), { expr: f < B.ashore ? 'smile' : 'shock', pose: f < B.ashore ? 'stand' : 'shrug' }, { s: 0.24 })); }
  if (k === 'pile') { A.push(P(f, 'LS_FISHER', 14, CO(-0.05, 0, -3.9), { expr: f < B.two ? 'surprised' : 'shock', view: 'front', point: f >= B.two ? 1 : undefined }));
    A.push(PINCH(f, CO(0.6, 0.48, -2.4), { expr: f < B.high ? 'proud' : 'happy', pose: f < B.high ? 'point' : 'cheer' }, { s: 0.2 })); }
  if (k === 'field') { A.push(P(f, 'LS_FARMER', 12, CO(FX + 0.05, 0, FZ + 0.4), { expr: f < B.fertilizer ? 'determined' : 'grin', view: '34R', prop: 'pitchfork' }));
    A.push(PINCH(f, CO(FX + 0.65, 0.05, FZ + 2.0), { expr: f < B.fertilizer ? 'worried' : 'shock', pose: f < B.fertilizer ? 'stand' : 'cover', flip: true }, { s: 0.22 })); }
  if (k === 'dock') { A.push(P(f, 'LS_FISHER', 14, CO(DX - 0.25, 0.85, DZ - 1.6), { expr: f < B.bait ? 'smile' : 'grin', view: '34L', prop: 'rod' }));
    A.push(PINCH(f, CO(DX + 0.55, 1.2, DZ - 1.05), { expr: f < B.bait ? 'worried' : 'shock', pose: f < B.bait ? 'stand' : 'cover' }, { s: 0.14 })); }
  if (k === 'hall') { const sad = f >= B.servants;
    A.push(P(f, 'LS_SERVANT', 13, HL(-0.62, 0, -1.95), { expr: sad ? 'pained' : 'bored', view: '34R' }));
    A.push(P(f, 'LS_SERVANT2', 15, HL(0.62, 0, -1.95), { expr: sad ? 'sad' : 'bored', view: '34L', prop: 'lobster' }));
    A.push(P(f, 'LS_APPRENTICE', 16, HL(0.05, 0, -1.8), { expr: f < B.apprentices ? 'worried' : 'sad', view: 'front' }, { s: 0.82 }));
    A.push(PINCH(f, HL(1.95, D, -0.6), { expr: 'shock', pose: 'cover', flip: true }, { s: 0.16 })); }
  if (k === 'jail2') { A.push(P(f, 'LS_PRISONER', 11, JL(0.05, 0, -1.95), { expr: 'sad', view: 'front', prop: 'lobster' }));
    A.push(PINCH(f, JL(-0.5, D, -0.86), { expr: 'sad', pose: 'stand' }, { s: 0.2 })); }
  if (k === 'legend') { const c = f >= B.contracts;
    A.push(P(f, 'LS_SERVANT', 13, HL(-0.7, 0, -1.9), { expr: c ? 'determined' : 'angry', view: '34R', prop: 'contract', raise: c ? 1 : undefined }));
    A.push(P(f, 'LS_SERVANT2', 15, HL(0.65, 0, -1.95), { expr: c ? 'excited' : 'angry', view: '34L', cheer: c ? wav(f, 1) : undefined }));
    A.push(P(f, 'LS_APPRENTICE', 16, HL(-0.05, 0, -1.75), { expr: c ? 'happy' : 'angry', view: 'front', cheer: c ? wav(f, 2) : undefined }, { s: 0.82 }));
    A.push(PINCH(f, HL(1.6, D, -0.7), { expr: c ? 'happy' : 'smile', pose: c ? 'cheer' : 'stand', flip: true }, { s: 0.16 })); }
  if (k === 'contract') { A.push(PINCH(f, HL(0.32, D, -0.46), { expr: f < B.twice ? 'smile' : 'love', pose: f < B.twice ? 'point' : 'cheer', flip: true }, { s: 0.11 })); }
  if (k === 'archive') { const fd = f >= B.find;
    A.push(P(f, 'LS_HISTORIAN', 17, AR(0.15, 0, -1.8), { expr: fd ? 'surprised' : 'thoughtful', view: 'front', prop: 'magnifier' }));
    A.push(PINCH(f, AR(-0.75, D + 0.36, -1.0), { expr: 'worried', pose: 'stand' }, { s: 0.14 })); }
  if (k === 'folder') { A.push(PINCH(f, AR(0.42, D, -0.74), { expr: f < B.single ? 'worried' : 'shock', pose: f < B.single ? 'stand' : 'shrug', flip: true }, { s: 0.11 })); }
  if (k === 'train') { /* the train itself is the actor */ }
  if (k === 'dining') { const up = sm(B.served + 2, B.served + 14, f), sh = f >= B.served + 10;
    A.push(P(f, 'LS_WAITER', 18, DN(0.62, 0, -0.05), { expr: 'smile', view: '34L', prop: 'cloche', lidUp: up }));
    A.push(P(f, 'LS_GENT', 19, DN(-0.55, 0, -0.95), { expr: sh ? (f >= B.to3 ? 'excited' : f >= B.whod ? 'thoughtful' : 'surprised') : 'smile', view: '34R', monoclePop: f >= B.exotic ? 1 : undefined }));
    A.push(P(f, 'LS_LADY', 20, DN(0.3, 0, -1.0), { expr: sh ? (f >= B.to3 ? 'love' : f >= B.whod ? 'thoughtful' : 'surprised') : 'smile', view: '34L', cheer: f >= B.exotic ? wav(f, 1) : undefined }));
    A.push(PINCH(f, DN(-2.4, 0.78, -0.65), { expr: f < B.to3 ? 'shock' : 'dazed', pose: f < B.to3 ? 'cover' : 'shrug' }, { s: 0.14 })); }
  if (k === 'cannery') { A.push(P(f, 'LS_CANNER', 21, CN(-1.3, 0, -2.0), { expr: f < B.overfishing ? 'smile' : 'worried', view: '34R', prop: 'tin' }));
    A.push(P(f, 'LS_CANNER', 22, CN(0.5, 0, -2.05), { expr: f < B.overfishing ? 'determined' : 'nervous', view: '34L', prop: 'lobster' }));
    A.push(PINCH(f, CN(0.9, 0.92, -0.9), { expr: 'shock', pose: 'cover', flip: true }, { s: 0.16 })); }
  if (k === 'scarce') { A.push(PINCH(f, CO(-0.32, 0, -1.85), { expr: 'sad', pose: f < B.scarce ? 'stand' : 'shrug' }, { s: 0.24 }));
    A.push(P(f, 'LS_FISHER', 14, CO(0.75, 0, -5.2), { expr: 'sad', view: '34L' })); }
  if (k === 'price') { A.push(P(f, 'LS_CANNER', 21, CN(-1.25, 0, -2.6), { expr: f < B.soared ? 'surprised' : 'shock', view: '34R', point: 1 })); }
  if (k === 'bistro') { const cr = f >= B.crack;
    A.push(P(f, 'LS_DINER', 23, BS(0.0, 0, -1.6), { expr: cr ? 'excited' : 'grin', view: 'front', prop: 'cracker' }));
    A.push(PINCH(f, BS(0.6, 0.77, -0.52), { expr: cr ? 'shock' : 'worried', pose: cr ? 'cover' : 'stand', flip: true }, { s: 0.13 })); }
  return A;
}

// ---------- effects
const ASP = 1080 / 1920; let CURF = 0, CURK = 'hook';
function SB(k0, x, y, z) { const k = CURK, c = cam(k, CURF), n = (v) => { const l = Math.hypot(...v); return v.map((u) => u / l); }, fw = n([c.l[0] - c.p[0], c.l[1] - c.p[1], c.l[2] - c.p[2]]), r = n([-fw[2], 0, fw[0]]), u = [r[1] * fw[2] - r[2] * fw[1], r[2] * fw[0] - r[0] * fw[2], r[0] * fw[1] - r[1] * fw[0]], t = Math.tan(c.fov * Math.PI / 360);
  return [0, 1, 2].map((i) => c.p[i] + fw[i] * z + r[i] * x * t * ASP * z + u[i] * y * t * z); }
const SWD = (k, w, z) => 2 * w * z * Math.tan(cam(CURK, CURF).fov * Math.PI / 360) * ASP;
const board = (f, f0, lines, pos, size, F2, f1 = 1e9) => { if (f > f0 && f < f1) F2.push({ fx: 'board', lines, pos, size: size * back(f0, f0 + 12, f) }); };
const sboard = (f, f0, lines, k, x, y, z, w, F2, f1) => board(f, f0, lines, SB(k, x, y, z), SWD(k, w, z), F2, f1);
const sburst = (f, f0, k, x, y, z, w, F2, col = '#ffc94a', n = 12) => { if (f >= f0 && f < f0 + n) F2.push({ fx: 'burst', t: (f - f0) / n, pos: SB(k, x, y, z * 1.1), size: SWD(k, w, z * 1.1), col, rays: 10 }); };
const stars = (f, f0, k, x, y, z, w, F2, per = 30) => { if (f >= f0) F2.push({ fx: 'stars', t: ((f - f0) / per) % 1, pos: SB(k, x, y, z), size: SWD(k, w, z) * back(f0, f0 + 10, f) }); };
const stamp = (f, f0, lines, k, x, y, z, w, F2, f1 = 1e9) => { if (f > f0 && f < f1) { const t = Math.min(1, (f - f0) / 5); F2.push({ fx: 'rstamp', lines, pos: SB(k, x, y, z), size: SWD(k, w, z) * (1.6 - 0.6 * t * t), op: Math.min(1, t * 2) }); } };
const wpuff = (f, f0, pos, size, F2, n = 16, tint) => { if (f >= f0 && f < f0 + n) F2.push({ fx: 'puff', t: (f - f0) / n, pos, size, tint }); };
export function fxAt(f) {
  const s = segAt(f), k = actOf(s), F2 = []; CURF = f; CURK = s[2];
  /* frame 0 already shows the twist card (full size at frame 0); hook2 replays it so the loop is seamless */
  if (k === 'hook') { const g = hg(f); F2.push({ fx: 'card', lines: ['LOBSTER WAS ONCE', 'FOOD FOR PRISONERS'], pos: SB(0, 0.0, 0.7, 2), size: SWD(0, 0.9, 2) });
    sburst(g, B.prisoners, 'hook', 0.0, -0.1, 2, 0.5, F2); }
  if (k === 'coast') { stamp(f, B.colonial, ['COLONIAL', 'NEW ENGLAND'], 'coast', 0.0, 0.62, 3, 0.5, F2); }
  if (k === 'surf') { sboard(f, B.lobsters + 2, ['SO PLENTIFUL...'], 'surf', 0.0, 0.66, 2, 0.5, F2); }
  if (k === 'wash') { stamp(f, B.ashore, ['WASHED ASHORE!'], 'wash', 0.0, 0.62, 2, 0.52, F2); for (const f0 of [B.washed + 4, B.ashore + 2]) wpuff(f, f0, CO(0.1, 0.25, -2.4), 0.9, F2, 16, '#f4f0e8'); }
  if (k === 'pile') { stamp(f, s[0], ['REPORTEDLY...'], 'pile', 0.0, 0.64, 2, 0.46, F2, B.two - 1); stamp(f, B.two, ['PILES', '2 FEET HIGH!'], 'pile', 0.0, 0.64, 2, 0.5, F2); sburst(f, B.high, 'pile', 0.0, 0.0, 2, 0.5, F2); }
  if (k === 'field') { sboard(f, s[0] + 2, ['FARMERS...'], 'field', 0.0, 0.66, 3, 0.4, F2, B.fertilizer - 2); stamp(f, B.fertilizer, ['FERTILIZER!'], 'field', 0.0, 0.62, 3, 0.48, F2); sburst(f, B.fertilizer, 'field', -0.1, -0.1, 3, 0.4, F2); }
  if (k === 'dock') { sboard(f, s[0] + 2, ['FISHERMEN...'], 'dock', 0.0, 0.66, 3, 0.42, F2, B.bait - 2); stamp(f, B.bait, ['BAIT!'], 'dock', 0.0, 0.62, 3, 0.32, F2); }
  if (k === 'hall') { if (s[2] === 'hall') { sboard(f, B.fed - 2, ['FED TO...'], 'hall', 0.0, 0.66, 3, 0.36, F2, B.servants - 2); stamp(f, B.servants, ['SERVANTS'], 'hall', 0.0, 0.62, 3, 0.42, F2); }
    else stamp(f, B.apprentices + 2, ['APPRENTICES'], 'appr', 0.0, 0.62, 2, 0.5, F2); }
  if (k === 'jail2') { stamp(f, B.prisoners2 + 2, ['PRISONERS'], 'jail2', 0.0, 0.62, 0.6, 0.46, F2); }
  if (k === 'legend') { sboard(f, B.legend, ['LEGEND SAYS...'], 'legend', 0.0, 0.66, 3, 0.46, F2, B.contracts - 1); stamp(f, B.contracts, ['A CONTRACT!'], 'legend', 0.0, 0.64, 3, 0.44, F2); }
  if (k === 'contract') { sboard(f, s[0] + 2, ['THE LEGEND:'], 'contract', 0.0, 0.66, 0.5, 0.4, F2); }
  if (k === 'archive') { if (s[2] === 'archive') sboard(f, B.historians - 2, ['HISTORIANS', 'SEARCHED...'], 'archive', 0.0, 0.66, 3, 0.46, F2);
    else { stamp(f, B.single, ['NONE FOUND'], 'folder', 0.0, 0.05, 0.5, 0.56, F2); sboard(f, B.endOne, ['LIKELY A MYTH'], 'folder', 0.0, 0.66, 0.5, 0.48, F2); } }
  if (k === 'train') { stamp(f, B.eighteen, ['1800s'], 'train', 0.0, 0.64, 3, 0.32, F2, B.railroads - 2); stamp(f, B.railroads, ['RAILROADS'], 'train', 0.0, 0.62, 3, 0.46, F2); }
  if (k === 'dining') { if (s[2] === 'dining') { sboard(f, B.served + 2, ['SERVED ON TRAINS'], 'dining', 0.0, 0.66, 3, 0.5, F2, B.inland - 2); sboard(f, B.inland - 2, ['TO INLAND', 'TRAVELERS'], 'dining', 0.0, 0.66, 3, 0.44, F2); sburst(f, B.served + 12, 'dining', 0.15, -0.1, 3, 0.4, F2); }
    else if (s[2] === 'travel') { sboard(f, B.never - 2, ["THEY DIDN'T KNOW", 'ITS REPUTATION'], 'travel', 0.0, 0.66, 3, 0.56, F2); }
    else { stamp(f, B.exotic, ['EXOTIC!'], 'exotic', 0.0, 0.62, 3, 0.4, F2); sburst(f, B.exotic, 'exotic', 0.0, 0.0, 3, 0.5, F2); stars(f, B.exotic + 2, 'exotic', 0.0, 0.05, 3, 0.45, F2, 24); } }
  if (k === 'cannery') { sboard(f, s[0] + 2, ['CANNERIES'], 'cannery', 0.0, 0.66, 3, 0.4, F2, B.overfishing - 2); stamp(f, B.overfishing, ['OVERFISHING'], 'cannery', 0.0, 0.62, 3, 0.5, F2); }
  if (k === 'price') { stamp(f, B.soared, ['PRICES', 'SOARED!'], 'price', 0.0, -0.45, 2.4, 0.46, F2); sburst(f, B.soared, 'price', 0.2, 0.25, 2.4, 0.4, F2, '#ffd0a0'); }
  if (k === 'scarce') { stamp(f, B.scarce, ['SCARCE'], 'scarce', 0.0, 0.62, 2, 0.4, F2); }
  if (k === 'bistro') { sboard(f, s[0] + 2, ['NEXT TIME...'], 'bistro', 0.0, 0.7, 2, 0.4, F2, B.crack - 2); stamp(f, B.crack, ['CRACK!'], 'bistro', 0.42, 0.3, 2, 0.32, F2, B.pricey - 1); stamp(f, B.pricey, ['$$$'], 'bistro', 0.42, 0.3, 2, 0.28, F2); sburst(f, B.crack, 'bistro', 0.0, -0.15, 2, 0.4, F2); }
  return F2;
}
