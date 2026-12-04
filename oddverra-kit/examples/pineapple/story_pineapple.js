// [PN-story] "People used to RENT pineapples" timeline (frames from pn_beats.js, generated from work/words.json).
// Sets: pn_sets.js (party / pinery / shop / dunmore) through setAt. Pattern: story_velcro.js (slow push per shot, zoom-through whips on
// set changes, hard cuts on same-set angle changes, screen-pinned boards / bursts / stamps, punch-ins on beats). The hero object is the
// rented pineapple (3D on the epergne and under the shop dome, the 'pine' hand prop when carried); PINEY, a little living pineapple
// with a black bow, is the sidekick who reacts. Frame 0 = the payoff (the pineapple crowning a Georgian dinner table + the twist card);
// the last shot ("remember:") cuts back to that framing so the rewatch loops into "People used to rent pineapples."
import * as S from './story.js';
import { B, NF as NF0 } from './pn_beats.js';
import { PN_SPOT } from './pn_sets.js';
const { sm, eo, back, add3, dist, q, person } = S;

// [f0, f1, camera id, set mood, actors/world id (defaults to the camera id)]
const SH = [
  [0, B.in, 'hook', 'party'],                          // People used to rent pineapples.
  [B.in, B.a1, 'britain', 'party'],                    // In eighteenth-century Britain,
  [B.a1, B.ultimate, 'flex', 'party'],                 // a pineapple was the
  [B.ultimate, B.they, 'flex2', 'party'],              // ultimate flex.
  [B.they, B.glasshouses, 'pinery', 'pineryDay'],      // They grew in pineries,
  [B.glasshouses, B.furnaces, 'pits', 'pineryDay'],    // glasshouses kept tropical by
  [B.furnaces, B.one1, 'furnace', 'pineryNight'],      // furnaces stoked day and night.
  [B.one1, B.thousands, 'cost', 'shop'],               // One fruit reportedly cost
  [B.thousands, B.so1, 'cost2', 'shop'],               // thousands in today's money.
  [B.so1, B.you2, 'broke', 'shop'],                    // So if you couldn't buy one,
  [B.you2, B.rep2, 'hire', 'shop'],                    // you hired one,
  [B.rep2, B.youd, 'evening', 'shop'],                 // reportedly for a single evening.
  [B.youd, B.or, 'carry', 'party'],                    // You'd carry it around the party,
  [B.or, B.nobody, 'crown', 'party'],                  // or crown your table with it.
  [B.nobody, B.next, 'noeat', 'party'],                // Nobody ate it.
  [B.next, B.rented, 'morning', 'shopMorning'],        // Next morning, back it went,
  [B.rented, B.and2, 'again', 'shopMorning'],          // rented out again,
  [B.and2, B.who, 'richer', 'feast'],                  // and reportedly sold to someone richer,
  [B.who, B.one3, 'eat', 'feast'],                     // who finally ate it.
  [B.one3, B.giant, 'earl', 'dunmoreGold'],            // One Scottish earl even built a
  [B.giant, B.dunmore - 6, 'stone', 'dunmoreGold'],    // giant stone one: the
  [B.dunmore - 6, B.so2, 'dunmore', 'dunmoreGold'],    // Dunmore Pineapple.
  [B.so2, B.pine3, 'gate', 'dunmoreDay'],              // So next time you see a
  [B.pine3, B.remember, 'gate2', 'dunmoreDay', 'gate'], // pineapple on a gatepost,
  [B.remember, NF0, 'hook2', 'party', 'hook'],         // remember: (loops back to frame 0)
];
export const NF = NF0;
const segAt = (f) => SH.find((s) => f >= s[0] && f < s[1]) || SH[SH.length - 1];
const actOf = (s) => s[4] || s[2];
export function shotAt(f) { const s = segAt(f); return { id: SH.indexOf(s) + 1, f0: s[0], f1: s[1], light: 'day', kind: actOf(s) }; }
export const roomAt = () => null;
export const lightFor = () => S.LIGHTS_.office;
export const TALKER = {};
export const setAt = (f) => ['pn', segAt(f)[3]];
export const SHOTS = SH;

// ---------- places (set-local -> world)
const O = { party: [-200000, 0, 0], pinery: [-200000, 0, 800], shop: [-200000, 0, 1600], dunmore: [-202500, 0, 0] };
const at = (o) => (x, y, z) => [x + o[0], y + o[1], z + o[2]];
const PA = at(O.party), PI = at(O.pinery), SP = at(O.shop), DU = at(O.dunmore);
const [CX, CY, CZ] = PN_SPOT.center, TY = 0.78;

// ---------- cameras
const C = (p, l, fov, cInf, fp) => ({ p, l, fov, cInf, fp: fp || l });
const V = {
  hook: C(PA(0.55, 1.62, 2.55), PA(0.05, 1.22, -0.75), 44, 1.4, PA(0, 1.3, -0.55)),
  britain: C(PA(3.4, 2.4, 4.8), PA(-0.6, 1.5, -2.4), 54, 0.9, PA(0, 1.2, -0.6)),
  flex: C(PA(0.28, 1.12, 0.45), PA(0, 1.32, -0.55), 40, 2.0, PA(0, 1.25, -0.55)),
  flex2: C(PA(1.25, 1.5, 0.9), PA(0.0, 1.5, -2.1), 48, 1.4, PA(0.3, 1.45, -2.0)),
  pinery: C(PI(3.8, 2.3, 8.5), PI(-0.4, 1.4, -1.2), 50, 0.9, PI(0, 1.2, 0)),
  pits: C(PI(3.0, 1.25, 2.1), PI(-1.6, 0.95, -1.4), 50, 1.3, PI(0, 1.0, -0.4)),
  furnace: C(PI(-3.4, 1.3, 1.6), PI(-5.4, 0.8, -2.4), 48, 1.5, PI(-5.4, 0.8, -2.0)),
    cost2: C(SP(-0.55, 1.3, -0.15), SP(-1.05, 1.02, -1.05), 42, 2.2, SP(-1.05, 1.05, -1.05)),
  broke: C(SP(1.6, 1.55, 2.5), SP(-0.1, 1.3, -1.0), 46, 1.2, SP(-0.2, 1.2, -0.3)),
  hire: C(SP(-1.4, 1.55, 2.6), SP(0.2, 1.35, -1.2), 46, 1.2, SP(0, 1.3, -0.8)),
  evening: C(SP(-2.1, 1.7, 0.9), SP(-4.6, 1.72, -1.6), 46, 1.4, SP(-4.5, 1.72, -1.6)),
  carry: C(PA(0, 1.5, 3.2), PA(0, 1.35, -0.2), 50, 1.2, PA(0, 1.3, 0.6)),
  crown: C(PA(0.9, 1.5, 2.5), PA(-0.3, 1.22, -0.5), 48, 1.4, PA(-0.25, 1.2, -0.3)),
  noeat: C(PA(0.15, 1.5, 2.6), PA(-0.1, 1.2, -0.8), 48, 1.4, PA(-0.2, 1.2, -0.3)),
  morning: C(SP(2.0, 1.55, 2.8), SP(-0.5, 1.3, -1.0), 46, 1.2, SP(-0.2, 1.25, -0.6)),
  again: C(SP(-1.5, 1.5, 2.5), SP(0.4, 1.32, -0.7), 48, 1.2, SP(0.2, 1.3, 0)),
  richer: C(PA(0.55, 1.5, 1.7), PA(0.35, 1.38, -1.3), 46, 1.4, PA(0.3, 1.35, -1.2)),
  eat: C(PA(2.0, 1.5, 1.0), PA(1.55, 1.35, -1.9), 42, 1.6, PA(1.6, 1.4, -1.6)),
  earl: C(DU(2.8, 1.3, 7.8), DU(0.2, 3.6, -4), 50, 0.9, DU(1.2, 1.4, 3)),
  stone: C(DU(0.9, 2.2, 4.2), DU(0, 6.4, -7), 48, 0.8, DU(0, 6.5, -6.9)),
  dunmore: C(DU(0, 1.0, 21), DU(0, 6.8, -7), 40, 0.6, DU(0, 6.5, -7)),
  gate: C(DU(4.8, 2.1, 14.8), DU(2.5, 3.1, 9), 44, 1.1, DU(2.2, 3.8, 9)),
  gate2: C(DU(3.2, 3.7, 11.2), DU(2.2, 3.85, 9), 40, 1.8, DU(2.2, 3.85, 9)),
};
V.cost = C(SP(1.9, 1.38, 0.75), SP(1.0, 1.2, -1.2), 40, 1.8, SP(1.15, 1.2, -1.1));
V.hook2 = V.hook;
const push = (v, k, f0, f1, f) => { const t = sm(f0, f1, f); const d = [v.l[0] - v.p[0], v.l[1] - v.p[1], v.l[2] - v.p[2]], L = Math.hypot(...d), kk = Math.sign(k) * Math.min(Math.abs(k) * L, 1.6) / L; return { ...v, p: add3(v.p, d.map((x) => x * kk * t)) }; };
const PUSH = { hook: 0.08, hook2: 0, britain: 0.1, flex: 0.12, flex2: 0.08, pinery: 0.14, pits: 0.06, furnace: 0.1, cost: 0.1, cost2: 0.14, broke: 0.08, hire: 0.1, evening: 0.12, carry: 0, crown: 0.1, noeat: 0.1, morning: 0.08, again: 0.06, richer: 0.1, eat: 0.1, earl: 0.08, stone: 0, dunmore: 0.12, gate: 0.12, gate2: 0.1 };
const lerp3 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const CARRYX = (f) => -2.6 + 3.2 * sm(B.youd - 4, B.or + 2, f);   // the renter parades along the front of the table
function cam(k, f) {
  const s = segAt(f); let c = push(V[k] || V.hook, PUSH[k] ?? 0.08, s[0], s[1], f);
  const punch = (f0, f1, a) => { const t = eo(f0, f1, f); c = { ...c, fov: c.fov * (1 - a * t) }; };
  const kick = (f0, a) => { const t = Math.sin(Math.PI * Math.min(1, Math.max(0, (f - f0) / 6))) * a; c = { ...c, l: add3(c.l, [0, t, 0]) }; };
  const shake = (f0, f1, a) => { if (f < f0 || f > f1) return; const k2 = a * (1 - (f - f0) / (f1 - f0)); c = { ...c, l: add3(c.l, [Math.sin(f * 2.3) * k2, Math.cos(f * 3.1) * k2, 0]) }; };
  const look = (d, f0, f1, fd) => { const t = sm(f0, f1, f); c = { ...c, l: add3(c.l, d.map((x) => x * t)), fp: add3(c.fp, (fd || d).map((x) => x * t)) }; };
  const orbit = (a, f0, f1) => { const t = sm(f0, f1, f) - 0.5, ang = a * t, dx = c.p[0] - c.l[0], dz = c.p[2] - c.l[2]; c = { ...c, p: [c.l[0] + dx * Math.cos(ang) - dz * Math.sin(ang), c.p[1], c.l[2] + dx * Math.sin(ang) + dz * Math.cos(ang)] }; };
  if (k === 'hook') { orbit(0.22, s[0], s[1]); punch(B.rent, B.rent + 6, 0.12); kick(B.rent, 0.04); punch(B.pineapples + 4, B.pineapples + 10, 0.06); }
  if (k === 'hook2') { const t = sm(s[0], s[1] - 2, f); orbit(0.22, 1e9, 2e9); c = { ...c, fov: c.fov * (0.78 + 0.22 * t) }; }
  if (k === 'britain') { orbit(-0.25, s[0], s[1]); punch(B.century, B.century + 6, 0.06); punch(B.britain, B.britain + 6, 0.08); }
  if (k === 'flex') { const t = sm(s[0], s[1], f); c = { ...c, p: add3(c.p, [0.25 * t, 0.08 * t, 0]) }; punch(B.a1, B.a1 + 6, 0.06); }
  if (k === 'flex2') { punch(B.ultimate, B.ultimate + 6, 0.06); punch(B.flex, B.flex + 6, 0.14); kick(B.flex, 0.05); shake(B.flex + 2, B.flex + 12, 0.025); }
  if (k === 'pinery') { punch(B.pineries, B.pineries + 8, 0.1); }
  if (k === 'pits') { const t = sm(s[0], s[1], f); c = { ...c, p: add3(c.p, [-1.4 * t, 0, 0]), l: add3(c.l, [-1.0 * t, 0, 0]) }; punch(B.tropical, B.tropical + 6, 0.08); }
  if (k === 'furnace') { punch(B.stoked, B.stoked + 6, 0.08); shake(B.stoked + 2, B.stoked + 10, 0.03); punch(B.day, B.day + 6, 0.05); punch(B.night, B.night + 6, 0.08); }
  if (k === 'cost') { punch(B.rep1, B.rep1 + 6, 0.05); punch(B.cost, B.cost + 6, 0.08); }
  if (k === 'cost2') { punch(B.thousands, B.thousands + 6, 0.14); kick(B.thousands, 0.04); shake(B.thousands + 2, B.thousands + 12, 0.02); punch(B.money, B.money + 6, 0.06); }
  if (k === 'broke') { punch(B.couldnt, B.couldnt + 6, 0.06); punch(B.buy, B.buy + 6, 0.08); }
  if (k === 'hire') { punch(B.hired, B.hired + 6, 0.12); kick(B.hired, 0.04); }
  if (k === 'evening') { punch(B.single, B.single + 6, 0.06); punch(B.evening, B.evening + 6, 0.1); }
  if (k === 'carry') { const x = CARRYX(f); c = { ...c, p: add3(c.p, [x * 0.85, 0, 0]), l: add3(c.l, [x * 0.9, 0, 0]), fp: add3(c.fp, [x, 0, 0]) }; punch(B.party, B.party + 6, 0.08); }
  if (k === 'crown') { punch(B.crown, B.crown + 6, 0.08); punch(B.table, B.table + 6, 0.12); kick(B.table, 0.04); }
  if (k === 'noeat') { punch(B.nobody, B.nobody + 6, 0.06); punch(B.ate1, B.ate1 + 6, 0.14); shake(B.ate1 + 2, B.ate1 + 12, 0.03); }
  if (k === 'morning') { punch(B.morning, B.morning + 6, 0.06); punch(B.back, B.back + 6, 0.1); }
  if (k === 'again') { orbit(0.3, s[0], s[1]); punch(B.rented, B.rented + 6, 0.08); punch(B.again, B.again + 6, 0.1); }
  if (k === 'richer') { punch(B.sold, B.sold + 6, 0.08); punch(B.richer, B.richer + 6, 0.12); }
  if (k === 'eat') { punch(B.finally, B.finally + 6, 0.06); punch(B.ate2, B.ate2 + 6, 0.16); kick(B.ate2, 0.05); }
  if (k === 'earl') { punch(B.scottish, B.scottish + 6, 0.06); punch(B.earl, B.earl + 6, 0.08); look([0, 1.1, 0], B.built - 4, B.giant, [0, 1.4, 0]); }
  if (k === 'stone') { const t = eo(s[0], s[1] + 10, f); c = { ...c, p: lerp3(c.p, DU(0.9, 10.5, 5.2), t), l: lerp3(c.l, DU(0, 11.5, -7), t), fp: lerp3(c.fp, DU(0, 11, -6.9), t) }; punch(B.stone, B.stone + 6, 0.08); }
  if (k === 'dunmore') { c = { ...c, p: add3(c.p, [0, 0.5 * sm(s[0], s[1], f), 0]) }; punch(B.dunmore, B.dunmore + 8, 0.08); punch(B.pine2, B.pine2 + 8, 0.12); kick(B.pine2, 0.06); }
  if (k === 'gate') { punch(B.see, B.see + 6, 0.06); }
  if (k === 'gate2') { punch(B.gatepost, B.gatepost + 6, 0.1); }
  return c;
}
const HARD = new Set([B.ultimate, B.glasshouses, B.thousands, B.you2, B.rep2, B.or, B.nobody, B.rented, B.who, B.giant, B.dunmore - 6, B.pine3]);  /* same-set angle changes: hard cuts */
const CUTS = SH.slice(1).map((s) => s[0]).filter((g) => !HARD.has(g));
export function camAt(f) {
  const s = segAt(f), c = { ...cam(s[2], f) };
  for (const g of CUTS) { const d = f - g; if (d >= -4 && d < 4) { const k = d < 0 ? (d + 5) / 5 : (4 - d) / 5; c.fov *= d < 0 ? 1 - 0.3 * k * k : 1 + 0.26 * k * k; c.whip = true; } }
  c.fp = c.fp || c.l; c.focus = dist(c.p, c.fp); c.shadowAt = c.fp; return c;
}
export function gradeAt(f) {
  // no long white flashes: a 2-frame pop on the four big beats only
  let flash = 0;
  for (const [c, a] of [[B.rent, 0.14], [B.flex, 0.14], [B.thousands, 0.12], [B.pine2, 0.12]]) if (f >= c && f < c + 2) flash = Math.max(flash, a * (1 - (f - c) / 2));
  return { flash, look: 'office' };
}

// ---------- world state
export function worldAt(f, w) {
  const s = segAt(f), k = actOf(s);
  for (const n of ['road', 'stadium', 'office', 'car']) if (w[n]) w[n].visible = false;
  w.dc.visible = false; w.curRoom = null; w.rooms.show(w, null);
  const P = w.pn; if (!P) return;
  // the centrepiece: on the stand except while it is out at the shop / being carried in / placed
  if (k === 'carry') P.setCenter(0);
  else if (k === 'crown') { const t = sm(B.crown - 2, B.table, f); P.setCenter(f >= B.crown - 2 ? 1 : 0, 0.35 * (1 - t)); }
  else if (k === 'eat') P.setCenter(f >= B.finally - 2 ? 2 : 1);
  else P.setCenter(1);
  P.setFire(k === 'furnace' ? 0.75 + 0.25 * sm(B.stoked - 2, B.stoked + 4, f) : 0.5);
  P.setCoins(k === 'cost2' ? 0.15 + 0.85 * eo(s[0], B.thousands + 10, f) : k === 'cost' ? 0 : 0.35);
  P.setDome(k === 'hire' ? (f < B.hired + 2 ? 2 : 0) : k === 'evening' || k === 'again' ? 0 : k === 'morning' ? (f >= B.back + 10 ? 1 : 0) : 2);
  P.setHour(k === 'morning' || k === 'again' ? 8 : 16);
}

// ---------- actors
const PX = { proud: 'smug', hopeful: 'excited' };   /* person faces: map sidekick-only expressions */
const P = (f, o, seed, pos, opts = {}, extra = {}) => person(f, o, seed, pos, { ...opts, expr: PX[opts.expr] || opts.expr }, extra);
const PINEY = (f, pos, opts = {}, extra = {}) => person(f, 'PINEY', 5, pos, { t: f, pose: 'stand', expr: 'smile', ...opts }, { s: 0.2, ...extra });
const wav = (f, i = 0, a = 0.4) => q(0.55 + a * Math.sin(f * 0.42 + i), 0.1);
export function actorsAt(f) {
  const s = segAt(f), k = actOf(s), A = [];
  const party = (ex1, ex2, exh, lean = 0) => { A.push(P(f, 'PN_HOST', 31, PA(-0.75, 0, -2.05), { expr: exh, view: '34R' }, { roll: lean }));
    A.push(P(f, 'PN_GUEST1', 32, PA(0.55, 0, -2.2), { expr: ex1, view: '34L' }, { roll: -lean }));
    A.push(P(f, 'PN_GUEST2', 33, PA(1.75, 0, -1.95), { expr: ex2, view: '34L' })); };
  if (k === 'hook') { const g = f >= B.remember ? f - NF0 : f;
    party(g < B.rent ? 'surprised' : 'shock', 'excited', g < B.pineapples ? 'smile' : 'proud', 0.04);
    A.push(P(f, 'PN_RENTER', 34, PA(1.3, 0, 0.55), { expr: 'proud', view: '34L', point: 1 }));
    A.push(PINEY(f, PA(-0.5, TY, -0.15), { expr: g < B.rent ? 'smug' : 'proud', pose: g < B.rent + 4 ? 'stand' : 'point', flip: false })); }
  if (k === 'britain') { party('smile', 'laugh', 'happy');
    A.push(P(f, 'PN_RENTER', 34, PA(2.6, 0, 0.9), { expr: 'smile', view: '34L', cheer: wav(f, 2) }));
    A.push(P(f, 'PN_GARDENER', 37, PA(-3.2, 0, 1.2), { expr: 'smile', view: '34R' }));
    A.push(PINEY(f, PA(-0.5, TY, -0.15), { expr: 'happy', pose: 'wave' })); }
  if (k === 'flex') { A.push(PINEY(f, PA(-0.22, TY, -0.32), { expr: 'proud', pose: f < B.ultimate - 8 ? 'stand' : 'point' }, { s: 0.18 })); }
  if (k === 'flex2') { const lean = 0.06 * sm(B.ultimate, B.flex, f); party(f < B.flex ? 'surprised' : 'love', f < B.flex ? 'surprised' : 'shock', f < B.flex ? 'smile' : 'proud', lean); }
  if (k === 'pinery') { A.push(P(f, 'PN_GARDENER', 37, PI(0.8, 0, 2.4), { expr: 'proud', view: '34R', prop: 'basket' })); A.push(P(f, 'PN_BOY', 38, PI(-2.6, 0, 2.3), { expr: 'smile', view: '34R', prop: 'shovel' }, { s: 0.82 })); }
  if (k === 'pits') { A.push(P(f, 'PN_GARDENER', 37, PI(0.9, 0, 2.2), { expr: f < B.tropical ? 'smile' : 'pained', view: '34L' }, { roll: 0.02 * Math.sin(f * 0.2) }));
    A.push(PINEY(f, PI(-0.4, 0.6, 0.4), { expr: f < B.tropical ? 'happy' : 'love', pose: f < B.tropical ? 'wave' : 'cheer' }, { s: 0.2 })); }
  if (k === 'furnace') { const st = Math.sin(f * 0.32); A.push(P(f, 'PN_BOY', 38, PI(-5.0 + 0.1 * st, 0, -1.5), { expr: f < B.night ? 'determined' : 'pained', view: '34L', prop: 'shovel' }, { s: 0.82, roll: 0.05 * st })); }
  if (k === 'cost') { A.push(P(f, 'PN_GROCER', 41, SP(-0.25, 0, -2.05), { expr: 'proud', view: '34R' })); A.push(PINEY(f, SP(0.62, 0.97, -0.95), { expr: f < B.cost ? 'smile' : 'shock', pose: f < B.cost ? 'stand' : 'shrug' }, { s: 0.14 })); }
  if (k === 'cost2') { A.push(PINEY(f, SP(-0.6, 0.97, -0.85), { expr: f < B.thousands ? 'shock' : f < B.money ? 'dazed' : 'shock', pose: 'shrug' }, { s: 0.13 })); }
  if (k === 'broke') { A.push(P(f, 'PN_GROCER', 41, SP(-0.25, 0, -2.05), { expr: f < B.buy ? 'smile' : 'smug', view: '34R' }));
    A.push(P(f, 'PN_RENTER', 34, SP(-0.4, 0, -0.15), { expr: f < B.buy ? 'nervous' : 'sad', view: '34R', prop: 'purse', slump: f >= B.buy + 4 ? 1 : 0 })); }
  if (k === 'hire') { const got = f >= B.hired + 2; A.push(P(f, 'PN_GROCER', 41, SP(-0.1, 0, -2.0), { expr: got ? 'laugh' : 'smile', view: '34L', prop: got ? undefined : 'pine', raise: got ? undefined : 1 }));
    A.push(P(f, 'PN_RENTER', 34, SP(-0.5, 0, -0.25), { expr: got ? 'excited' : 'hopeful', view: '34R', prop: got ? 'pine' : undefined, raise: got ? 1 : undefined })); }
  if (k === 'evening') { A.push(PINEY(f, SP(-3.6, 0, 0.3), { expr: f < B.evening ? 'smile' : 'worried', pose: 'point', flip: true }, { s: 0.3 })); }
  if (k === 'carry') { const x = CARRYX(f); party(f < B.party ? 'surprised' : 'love', 'shock', 'surprised');
    A.push(P(f, 'PN_RENTER', 34, PA(x, 0, 0.75), { expr: 'proud', view: '34L', prop: 'pine', raise: 1 }));
    A.push(PINEY(f, PA(-0.5, TY, -0.15), { expr: 'love', pose: 'cheer' })); }
  if (k === 'crown') { const placed = f >= B.crown - 2; party('excited', 'surprised', placed ? 'proud' : 'smile');
    A.push(P(f, 'PN_RENTER', 34, PA(-0.6, 0, 0.35), { expr: placed ? 'proud' : 'excited', view: '34R', prop: placed ? undefined : 'pine', raise: placed ? undefined : 1, point: placed ? 1 : undefined })); }
  if (k === 'noeat') { const slap = f >= B.ate1 - 2; A.push(P(f, 'PN_GUEST2', 33, PA(-0.5, 0, 0.5), { expr: slap ? 'shock' : 'excited', view: '34R', prop: 'fork', point: slap ? undefined : 1 }, { roll: slap ? -0.06 : 0.03 }));
    A.push(P(f, 'PN_HOST', 31, PA(0.45, 0, -1.6), { expr: slap ? 'angry' : 'surprised', view: '34L', palm: slap ? 1 : undefined }));
    A.push(PINEY(f, PA(0.32, TY, -0.05), { expr: slap ? 'angry' : 'shock', pose: slap ? 'point' : 'shrug', flip: true })); }
  if (k === 'morning') { const back2 = f >= B.back + 10; A.push(P(f, 'PN_GROCER', 41, SP(-0.1, 0, -2.0), { expr: back2 ? 'happy' : 'smile', view: '34L' }));
    A.push(P(f, 'PN_RENTER', 34, SP(-0.45 + 0.25 * sm(B.next, B.back, f), 0, -0.2), { expr: back2 ? 'sad' : 'smile', view: '34R', prop: back2 ? undefined : 'pine', raise: back2 ? undefined : 1 }));
    A.push(PINEY(f, SP(0.55, 0.97, -0.95), { expr: back2 ? 'happy' : 'smile', pose: back2 ? 'wave' : 'stand', flip: true }, { s: 0.14 })); }
  if (k === 'again') { A.push(P(f, 'PN_GROCER', 41, SP(-0.1, 0, -2.0), { expr: 'laugh', view: '34L', prop: 'purse' }));
    A.push(P(f, 'PN_GUEST2', 33, SP(-0.6 + 0.9 * sm(B.rented, B.and2 + 6, f), 0, 0.1), { expr: 'proud', view: '34R', prop: 'pine', raise: 1 })); }
  if (k === 'richer') { A.push(P(f, 'PN_DUKE', 51, PA(0.35, 0, -1.95), { expr: f < B.richer ? 'smile' : 'excited', view: '34L', prop: 'knife', point: f >= B.richer ? 1 : undefined }));
    A.push(PINEY(f, PA(0.95, TY, -0.35), { expr: f < B.richer ? 'worried' : 'shock', pose: 'shrug', flip: true })); }
  if (k === 'eat') { const ate = f >= B.ate2 - 2; A.push(P(f, 'PN_DUKE', 51, PA(1.6, 0, -1.95), { expr: ate ? 'laugh' : 'excited', view: '34L', prop: 'slice' }, { roll: ate ? 0.03 * Math.sin(f * 0.6) : 0 }));
    A.push(PINEY(f, PA(2.05, TY, -0.55), { expr: ate ? 'dazed' : 'shock', pose: ate ? 'faint' : 'shrug', fall: sm(B.ate2 - 2, B.ate2 + 6, f), flip: true }, { s: 0.16 })); }
  if (k === 'earl') { A.push(P(f, 'PN_EARL', 61, DU(1.0, 0, 3.0), { expr: f < B.built ? 'proud' : 'excited', view: '34L', point: f >= B.earl ? 1 : undefined }));
    A.push(PINEY(f, DU(1.9, 0, 3.6), { expr: f < B.built ? 'smile' : 'surprised', pose: 'stand', flip: true }, { s: 0.3 })); }
  if (k === 'stone') { A.push(P(f, 'PN_EARL', 61, DU(1.0, 0, 3.0), { expr: 'proud', view: '34L', point: 1 })); }
  if (k === 'dunmore') { A.push(P(f, 'PN_EARL', 61, DU(-0.9, 0, 13.6), { expr: f < B.pine2 ? 'proud' : 'laugh', view: '34L', cheer: f >= B.pine2 + 2 ? wav(f, 1) : undefined }));
    A.push(PINEY(f, DU(0.5, 0, 14.2), { expr: f < B.pine2 ? 'happy' : 'love', pose: f < B.pine2 ? 'wave' : 'cheer', flip: true }, { s: 0.32 })); }
  if (k === 'gate') { A.push(PINEY(f, DU(3.1, 1.2, 9.05), { expr: s[2] === 'gate' ? 'smile' : 'smug', pose: s[2] === 'gate' ? 'point' : 'stand', flip: true }, { s: 0.3 })); }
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
  const s = segAt(f), k = actOf(s), c = s[2], F2 = []; CURF = f; CURK = c;
  /* frame 0 already shows the twist card at full size; hook2 replays it so the loop is seamless */
  if (k === 'hook') { const g = f >= B.remember ? f - NF0 : f; F2.push({ fx: 'board', lines: ['PEOPLE USED TO', 'RENT PINEAPPLES'], pos: SB(0, 0.0, 0.64, 2), size: SWD(0, 0.66, 2) });
    sburst(g, B.rent, 'hook', 0.0, 0.05, 2, 0.5, F2); stars(g, B.pineapples, 'hook', 0.0, 0.0, 2, 0.5, F2, 24); }
  if (k === 'britain') { sboard(f, B.century - 2, ['18TH-CENTURY', 'BRITAIN'], 'britain', 0.0, 0.66, 3, 0.5, F2); }
  if (k === 'flex') { sboard(f, s[0], ['A PINEAPPLE WAS...'], 'flex', 0.0, 0.66, 1, 0.54, F2); stars(f, s[0] + 4, 'flex', 0.0, 0.05, 1, 0.5, F2, 26); }
  if (k === 'flex2') { stamp(f, B.flex, ['THE ULTIMATE', 'FLEX!'], 'flex2', 0.0, 0.62, 2.4, 0.56, F2); sburst(f, B.flex, 'flex2', 0.0, 0.2, 2.4, 0.6, F2); sboard(f, s[0], ['THE ULTIMATE...'], 'flex2', 0.0, 0.66, 2.4, 0.5, F2, B.flex - 1); }
  if (k === 'pinery') { sboard(f, B.pineries - 2, ['"PINERIES"'], 'pinery', 0.0, 0.66, 3, 0.44, F2); }
  if (k === 'pits') { sboard(f, s[0], ['HEATED', 'GLASSHOUSES'], 'pits', 0.0, 0.66, 2.4, 0.5, F2, B.tropical - 2); stamp(f, B.tropical, ['KEPT TROPICAL'], 'pits', 0.0, 0.62, 2.4, 0.56, F2); }
  if (k === 'furnace') { stamp(f, s[0] + 2, ['FURNACES'], 'furnace', 0.0, 0.62, 2.4, 0.44, F2, B.stoked - 2); sboard(f, B.stoked - 2, ['STOKED', 'DAY & NIGHT'], 'furnace', 0.0, 0.66, 2.4, 0.5, F2);
    for (const f0 of [B.stoked, B.day + 4, B.night]) { sburst(f, f0, 'furnace', -0.25, -0.2, 2.4, 0.35, F2, '#ffb060', 10); wpuff(f, f0, PI(-5.8, 0.9, -2.2), 0.6, F2, 18, '#ffb070'); } }
  if (k === 'cost') { sboard(f, s[0], ['ONE FRUIT', 'REPORTEDLY COST...'], 'cost', 0.0, 0.66, 1, 0.56, F2); }
  if (k === 'cost2') { stamp(f, B.thousands, ['THOUSANDS'], 'cost2', 0.0, 0.62, 1, 0.56, F2, B.money - 1); sboard(f, B.money - 1, ["IN TODAY'S MONEY", '(REPORTEDLY)'], 'cost2', 0.0, 0.66, 1, 0.58, F2);
    sburst(f, B.thousands, 'cost2', 0.0, -0.1, 1, 0.6, F2, '#ffe080'); stars(f, B.thousands + 2, 'cost2', 0.0, -0.1, 1, 0.5, F2, 22); }
  if (k === 'broke') { sboard(f, s[0], ["CAN'T AFFORD ONE?"], 'broke', 0.0, 0.66, 2.4, 0.56, F2); }
  if (k === 'hire') { stamp(f, B.hired, ['HIRE ONE!'], 'hire', 0.0, 0.62, 2.4, 0.46, F2); sburst(f, B.hired, 'hire', 0.0, 0.1, 2.4, 0.5, F2); }
  if (k === 'evening') { sboard(f, s[0], ['REPORTEDLY:', 'FOR ONE EVENING'], 'evening', 0.0, 0.66, 1.4, 0.56, F2); }
  if (k === 'carry') { sboard(f, s[0] + 2, ['CARRY IT AROUND'], 'carry', 0.0, 0.66, 3, 0.52, F2); stars(f, B.party, 'carry', 0.0, 0.1, 3, 0.4, F2, 24); }
  if (k === 'crown') { sboard(f, s[0], ['...OR CROWN', 'THE TABLE'], 'crown', 0.0, 0.66, 2.4, 0.5, F2, B.table - 1); stamp(f, B.table, ['CENTREPIECE!'], 'crown', 0.0, 0.62, 2.4, 0.5, F2); sburst(f, B.table, 'crown', 0.0, 0.0, 2.4, 0.5, F2); }
  if (k === 'noeat') { stamp(f, B.nobody, ['NOBODY', 'ATE IT!'], 'noeat', 0.0, 0.62, 2.4, 0.5, F2); sburst(f, B.ate1, 'noeat', -0.1, -0.05, 2.4, 0.4, F2, '#ffd0d0'); }
  if (k === 'morning') { sboard(f, s[0], ['NEXT MORNING...'], 'morning', 0.0, 0.66, 2.4, 0.5, F2, B.back + 4); stamp(f, B.back + 4, ['RETURNED!'], 'morning', 0.0, 0.62, 2.4, 0.44, F2); }
  if (k === 'again') { stamp(f, B.rented, ['RENTED', 'AGAIN!'], 'again', 0.0, 0.62, 2.4, 0.44, F2); }
  if (k === 'richer') { sboard(f, s[0] + 2, ['REPORTEDLY SOLD TO', 'SOMEONE RICHER'], 'richer', 0.0, 0.66, 2.4, 0.6, F2); }
  if (k === 'eat') { stamp(f, B.ate2, ['FINALLY', 'EATEN!'], 'eat', 0.0, 0.62, 1.4, 0.46, F2); sburst(f, B.ate2, 'eat', 0.35, 0.3, 1.4, 0.4, F2, '#fff0a0'); }
  if (k === 'earl') { sboard(f, B.scottish - 2, ['A SCOTTISH EARL'], 'earl', 0.0, 0.66, 3, 0.52, F2); }
  if (k === 'stone') { stamp(f, s[0], ['GIANT.'], 'stone', 0.0, 0.62, 3, 0.36, F2, B.stone - 1); stamp(f, B.stone, ['STONE.'], 'stone', 0.0, 0.62, 3, 0.36, F2); }
  if (k === 'dunmore') { sboard(f, B.dunmore - 2, ['THE DUNMORE', 'PINEAPPLE'], 'dunmore', 0.0, 0.66, 3, 0.52, F2); sboard(f, B.pine2 + 4, ['SCOTLAND'], 'dunmore', 0.0, -0.55, 3, 0.34, F2); sburst(f, B.pine2, 'dunmore', 0.0, 0.15, 3, 0.5, F2); stars(f, B.pine2 + 2, 'dunmore', 0.0, 0.15, 3, 0.5, F2, 26); }
  if (k === 'gate') { sboard(f, B.next2 - 2, ['NEXT TIME YOU SEE ONE', 'ON A GATEPOST...'], c, 0.0, 0.66, 2.4, 0.62, F2); }
  return F2;
}
