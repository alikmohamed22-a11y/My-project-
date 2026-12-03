// [LD-story] "London Bridge is in the Arizona desert" timeline (frames from ld_beats.js, generated from work/words.json).
// Sets: ld_sets.js (thames / desert / office / yard / canal, mounted as world.vc) through setAt. Pattern: story_velcro.js (slow push per
// shot, zoom-through whips on cuts, screen-pinned boards / bursts / stamps, punch-ins on beats). Hero object: a granite facing block;
// sidekick STONEY is one of them, he gets his number painted, rides the ship and the truck, and waves from the Arizona bank in the hook.
import * as S from './story.js';
import { B, NF as NF0 } from './ld_beats.js';
import { BR } from './ld_sets.js';
const { sm, eo, back, add3, dist, person } = S;

// 35-40 s loop format: [f0, f1, camera id, set mood, actors/world id (defaults to the camera id)]. A new angle every 1.2-2 s, punch-ins /
// looks / whips in between. Frame 0 = the payoff (London Bridge over the Arizona channel + the title card); the last shot pushes back into
// that exact framing so the rewatch loops ("...and that's why" -> "London Bridge is in the Arizona desert.").
const SH = [
  [0, B.arizona, 'hook', 'desertDay'],              // London Bridge is in the
  [B.arizona, B.by, 'aerial', 'desertDay'],         // Arizona desert.
  [B.by, B.londons, 's60', 'thamesDay'],             // By the 1960s,
  [B.londons, B.reportedly, 'granite', 'thamesDay'], // London's 1831 granite bridge
  [B.reportedly, B.so, 'sinking', 'thamesDay'],      // was reportedly sinking into the Thames,
  [B.so, B.in68, 'sale', 'thamesGold'],              // so the city put it up for sale.
  [B.in68, B.american, 'in68', 'office'],            // In 1968,
  [B.american, B.paid, 'mcc', 'office'],             // American businessman Robert McCulloch
  [B.paid, B.million, 'cheque', 'office'],           // paid about $2.46
  [B.million, B.workers, 'deal', 'office'],          // million.
  [B.workers, B.shipped, 'numbered', 'yard'],        // Workers numbered every stone,
  [B.shipped, B.and1, 'canal', 'canal'],             // shipped them through the Panama Canal,
  [B.and1, B.lake, 'truck', 'desertDay'],            // and trucked them across the desert
  [B.lake, B.they, 'havasu', 'desertDay'],           // to Lake Havasu City.
  [B.they, B.then, 'dry', 'desertBuild'],            // They rebuilt it over dry land,
  [B.then, B.and2, 'dug', 'desertBuild'],            // then dug a channel underneath
  [B.and2, B.a, 'flood', 'desertDay'],               // and flooded it.
  [B.a, B.tower, 'myth', 'officeDusk'],              // A popular myth says he thought he was buying
  [B.tower, B.he3, 'tower', 'thamesBlue'],           // Tower Bridge.
  [B.he3, B.it3, 'denied', 'officeDusk', 'myth'],    // He denied it.
  [B.it3, B.y1971, 'opened', 'desertGold'],          // It reopened in October
  [B.y1971, B.and3, 'opened2', 'desertGold', 'opened'], // 1971,
  [B.and3, NF0, 'hook2', 'desertDay', 'hook'],      // and that's why... (loops back to frame 0)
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
const O = { thames: [-176000, 0, 0], desert: [-176000, 0, 3000], office: [-180000, 0, 0], yard: [-180000, 0, 3000], canal: [-184000, 0, 0] };
const at = (o) => (x, y, z) => [x + o[0], y + o[1], z + o[2]];
const Ta = at(O.thames), Da = at(O.desert), Oa = at(O.office), Ya = at(O.yard), Ca = at(O.canal);
const DT = BR.DT;
const lerp3 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

// ---------- cameras
const C = (p, l, fov, cInf, fp) => ({ p, l, fov, cInf, fp: fp || l });
const V = {
  hook: C(Da(19.5, 2.4, 17.5), Da(3.0, 3.7, 0), 46, 1.2, Da(4, 3.4, 0)),
  aerial: C(Da(-58, 30, 92), Da(2, 0, -40), 42, 0.5, Da(0, 2, 0)),
  s60: C(Ta(16, 6.5, 26), Ta(-3, 3.2, 0), 44, 0.9, Ta(-1, 4, 0)),
  granite: C(Ta(4.5, 1.4, 9.5), Ta(-1.5, 2.8, 0), 48, 1.2, Ta(0, 2.6, 2)),
  sinking: C(Ta(-8.6, 0.45, 8.5), Ta(-12.4, 1.9, 1.5), 46, 1.4, Ta(-12.75, 1.8, 2.4)),
  sale: C(Ta(1.0, 3.0, 17.5), Ta(0, 3.9, 0), 50, 1.0, Ta(0, 3.6, 2.3)),
  in68: C(Oa(2.8, 1.8, 3.4), Oa(-0.7, 1.25, -1.8), 50, 1.4, Oa(-0.2, 1.2, -1.2)),
  mcc: C(Oa(0.55, 1.6, 0.9), Oa(-0.05, 1.45, -2.2), 40, 1.8, Oa(0, 1.5, -1.9)),
  cheque: C(Oa(-1.75, 1.55, 3.0), Oa(-2.0, 1.4, -1.3), 46, 1.4, Oa(-2.0, 1.48, -1.28)),
  deal: C(Oa(1.9, 1.55, 2.4), Oa(-0.9, 1.3, -1.2), 48, 1.4, Oa(-0.6, 1.3, -0.8)),
  numbered: C(Ya(1.3, 1.25, 4.6), Ya(-0.1, 0.55, 1.4), 46, 1.6, Ya(0, 0.4, 2.1)),
  canal: C(Ca(3.4, 9.6, 15), Ca(0, 4.2, -40), 50, 0.9, Ca(1.1, 6.2, -1.6)),
  truck: C(Da(-36, 2.4, 68), Da(-32, 1.8, 59), 46, 1.2, Da(-31, 1.6, 59)),
  havasu: C(Da(4.0, 2.6, 71), Da(-3.0, 3.4, 55.6), 46, 1.0, Da(-3.8, 3.6, 55.6)),
  dry: C(Da(22, 7.5, 30), Da(-2, 2.2, 0), 46, 0.9, Da(0, 2.5, 0)),
  dug: C(Da(1.5, 5.0, 22), Da(0, 0.2, 0), 50, 1.0, Da(0, 0, 2)),
  flood: C(Da(-7, 2.2, 15), Da(0, 0.4, 0), 52, 1.1, Da(-1, 0, 3)),
  myth: C(Oa(0.9, 1.65, 1.5), Oa(-0.25, 1.55, -1.7), 42, 1.6, Oa(0, 1.5, -1.3)),
  tower: C(Ta(5, 5.5, 56), Ta(0, 13, 95), 48, 0.8, Ta(0, 12, 95)),
  denied: C(Oa(0.35, 1.6, 0.85), Oa(-0.1, 1.5, -2.0), 40, 1.8, Oa(0, 1.5, -1.6)),
  opened: C(Da(11, 6.8, 22), Da(-1, 4.6, 0), 44, 1.0, Da(0, 5, 0)),
  opened2: C(Da(3.2, 5.6, 7.4), Da(-0.6, 5.1, 0), 46, 1.4, Da(0, 5.2, 0.5)),
};
V.hook2 = V.hook;
const push = (v, k, f0, f1, f) => { const t = sm(f0, f1, f); const d = [v.l[0] - v.p[0], v.l[1] - v.p[1], v.l[2] - v.p[2]], L = Math.hypot(...d), kk = Math.sign(k) * Math.min(Math.abs(k) * L, 1.6) / L; return { ...v, p: add3(v.p, d.map((x) => x * kk * t)) }; };
const PUSH = { hook: 0.06, hook2: 0, aerial: 0.1, s60: 0.08, granite: 0.08, sinking: 0.06, sale: 0.1, in68: 0.08, mcc: 0.1, cheque: 0.1, deal: 0.08, numbered: 0, canal: 0.1, truck: 0, havasu: 0.06, dry: 0.08, dug: 0.1, flood: 0.08, myth: 0.1, tower: 0.1, denied: 0.08, opened: 0.08, opened2: 0.1 };
// truck travel along the highway (desert-local x)
const TRK = (f) => (f < B.lake ? -40 + 22 * sm(B.and1 - 6, B.lake + 4, f) : -16 + 26 * sm(B.lake - 4, B.they, f));
function cam(k, f) {
  const s = segAt(f); let c = push(V[k] || V.hook, PUSH[k] ?? 0.08, s[0], s[1], f);
  const punch = (f0, f1, a) => { const t = eo(f0, f1, f); c = { ...c, fov: c.fov * (1 - a * t) }; };
  const kick = (f0, a) => { const t = Math.sin(Math.PI * Math.min(1, Math.max(0, (f - f0) / 6))) * a; c = { ...c, l: add3(c.l, [0, t, 0]) }; };
  const shake = (f0, f1, a) => { if (f < f0 || f > f1) return; const k2 = a * (1 - (f - f0) / (f1 - f0)); c = { ...c, l: add3(c.l, [Math.sin(f * 2.3) * k2, Math.cos(f * 3.1) * k2, 0]) }; };
  const look = (d, f0, f1, fd) => { const t = sm(f0, f1, f); c = { ...c, l: add3(c.l, d.map((x) => x * t)), fp: add3(c.fp, (fd || d).map((x) => x * t)) }; };
  const move = (p, l, f0, f1, fov, fp) => { const t = sm(f0, f1, f); c = { ...c, p: lerp3(c.p, p, t), l: lerp3(c.l, l, t), fp: lerp3(c.fp, fp || l, t), fov: fov ? c.fov + (fov - c.fov) * t : c.fov }; };
  const slide = (d, f0, f1) => { const t = sm(f0, f1, f); c = { ...c, p: add3(c.p, d.map((x) => x * t)), l: add3(c.l, d.map((x) => x * t)), fp: add3(c.fp, d.map((x) => x * t)) }; };
  if (k === 'hook') { punch(B.bridge, B.bridge + 6, 0.06); slide([-1.2, 0.15, 0], 0, B.arizona); }
  if (k === 'hook2') { /* the loop: start slightly wide + left, settle exactly on the hook's frame-0 pose at the last frame */ const t = sm(s[0], s[1] - 1, f); c = { ...c, p: add3(c.p, [1.6 * (1 - t), 0.6 * (1 - t), 3.5 * (1 - t)]), fov: c.fov * (1 + 0.12 * (1 - t)) }; }
  if (k === 'aerial') { punch(B.desert, B.desert + 8, 0.14); kick(B.desert, 0.6); slide([6, -2, -4], s[0], s[1]); }
  if (k === 's60') { punch(B.s60, B.s60 + 6, 0.08); slide([-3, 0, 0], s[0], s[1]); }
  if (k === 'granite') { slide([-3.2, 0.4, 0], s[0], s[1]); punch(B.y1831, B.y1831 + 6, 0.08); punch(B.granite, B.granite + 6, 0.1); kick(B.granite, 0.08); }
  if (k === 'sinking') { punch(B.sinking, B.sinking + 8, 0.12); look([0, -0.35, 0], B.sinking, B.thames + 8, [0, -0.2, 0]); shake(B.sinking, B.sinking + 14, 0.03); punch(B.thames, B.thames + 6, 0.06); }
  if (k === 'sale') { punch(B.city, B.city + 6, 0.05); punch(B.sale, B.sale + 6, 0.14); kick(B.sale, 0.08); }
  if (k === 'in68') { punch(B.y1968, B.y1968 + 8, 0.1); look([0.3, 0.1, 0], B.y1968 + 8, s[1], [0.3, 0.1, 0]); }
  if (k === 'mcc') { punch(B.businessman, B.businessman + 6, 0.06); punch(B.mcc, B.mcc + 6, 0.12); kick(B.mcc, 0.03); }
  if (k === 'cheque') { punch(B.money, B.money + 8, 0.06); kick(B.money, 0.04); shake(B.money + 2, B.money + 12, 0.012); }
  if (k === 'deal') { punch(B.million, B.million + 6, 0.08); look([-0.4, 0.05, 0], B.million + 10, s[1], [-0.4, 0, 0]); }
  if (k === 'numbered') { move(Ya(3.2, 3.4, 9.5), Ya(0, 0.4, -2.0), B.numbered + 4, B.stone + 8, 48, Ya(0, 0.4, -1)); punch(B.every, B.every + 6, 0.06); punch(B.stone, B.stone + 6, 0.08); }
  if (k === 'canal') { slide([0, -0.6, -8], s[0], s[1]); punch(B.panama, B.panama + 6, 0.06); punch(B.canal, B.canal + 6, 0.1); }
  if (k === 'truck') { const x = TRK(f); c = { ...c, p: Da(x - 14, 4.4, 77), l: Da(x - 4, 2.6, 59), fp: Da(x - 4, 1.8, 59) }; punch(B.trucked, B.trucked + 6, 0.08); punch(B.desert2, B.desert2 + 6, 0.06); }
  if (k === 'havasu') { punch(B.havasu, B.havasu + 6, 0.1); kick(B.city2, 0.06); }
  if (k === 'dry') { slide([-4, -1, -3], s[0], s[1]); punch(B.dry, B.dry + 6, 0.1); punch(B.land, B.land + 6, 0.08); shake(B.land, B.land + 10, 0.05); }
  if (k === 'dug') { punch(B.dug, B.dug + 6, 0.08); shake(B.dug, B.underneath, 0.025); punch(B.channel, B.channel + 6, 0.08); }
  if (k === 'flood') { punch(B.flooded, B.flooded + 8, 0.14); kick(B.flooded, 0.2); shake(B.flooded + 2, B.flooded + 16, 0.06); }
  if (k === 'myth') { punch(B.myth, B.myth + 6, 0.1); punch(B.thought, B.thought + 6, 0.06); look([0.25, 0.15, 0], B.thought, B.buying + 6, [0.2, 0.1, 0]); }
  if (k === 'tower') { punch(B.tower, B.tower + 8, 0.1); punch(B.tower_e, B.tower_e + 6, 0.12); kick(B.tower_e, 0.3); }
  if (k === 'denied') { punch(B.denied, B.denied + 6, 0.14); shake(B.denied + 2, B.denied + 16, 0.04); }
  if (k === 'opened') { punch(B.reopened, B.reopened + 8, 0.1); slide([-2, 0.4, -2], s[0], s[1]); punch(B.october, B.october + 6, 0.06); }
  if (k === 'opened2') { punch(B.y1971, B.y1971 + 8, 0.14); kick(B.y1971, 0.1); shake(B.y1971 + 4, B.y1971 + 16, 0.03); }
  return c;
}
const HARD = new Set([B.arizona, B.reportedly, B.american, B.million, B.lake, B.and2, B.and3]);  /* same-set angle changes / big reveals: hard cuts */
const CUTS = SH.slice(1).map((s) => s[0]).filter((g) => !HARD.has(g));
export function camAt(f) {
  const s = segAt(f), c = { ...cam(s[2], f) };
  for (const g of CUTS) { const d = f - g; if (d >= -4 && d < 4) { const k = d < 0 ? (d + 5) / 5 : (4 - d) / 5; c.fov *= d < 0 ? 1 - 0.3 * k * k : 1 + 0.26 * k * k; c.whip = true; } }
  c.fp = c.fp || c.l; c.focus = dist(c.p, c.fp); c.shadowAt = c.fp; return c;
}
export function gradeAt(f) {
  // no long white flashes: a 2-frame pop on the big beats only
  let flash = 0;
  for (const [c, a] of [[B.desert, 0.14], [B.sale, 0.14], [B.money, 0.12], [B.flooded, 0.14], [B.y1971, 0.14]]) if (f >= c && f < c + 2) flash = Math.max(flash, a * (1 - (f - c) / 2));
  return { flash, look: 'office' };
}

// ---------- world state
export function worldAt(f, w) {
  const k = actOf(segAt(f));
  for (const n of ['road', 'stadium', 'office', 'car']) if (w[n]) w[n].visible = false;
  w.dc.visible = false; w.curRoom = null; w.rooms.show(w, null);
  const A = w.vc; if (!A || !A.setBuild) return;
  // thames: traffic crossing, sale banner, sink
  A.setTraffic(k === 's60' ? 2 + 12 * sm(B.by - 6, B.londons + 4, f) : k === 'granite' ? 14 + 4 * sm(B.londons, B.reportedly, f) : k === 'sale' ? 22 : 8);
  A.setSale(k === 'sale' ? back(B.put - 4, B.sale + 2, f) : 0);
  A.setSink(k === 'sinking' ? 0.32 * sm(B.sinking - 4, B.so, f) : 0);
  // desert: the payoff bridge is complete with water; dry = arches dropping in over sand; dug = fill removed; flood = water rises
  const full = ['hook', 'aerial', 'opened', 'havasu'].includes(k);
  A.setBuild(k === 'truck' ? 0.3 : k === 'dry' ? 0.45 + 0.55 * sm(B.they - 6, B.land + 6, f) : 1);
  A.setDug(full ? 1 : k === 'dry' || k === 'truck' ? 0 : k === 'dug' ? sm(B.dug - 2, B.underneath + 8, f) : 1);
  A.setWater(full ? 1 : k === 'flood' ? sm(B.and2 - 2, B.flooded_e + 2, f) : 0);
  A.setCrane(k === 'dry', f);
  A.setTruck(TRK(f));
  A.setParty(k === 'opened');
  // office: cheque rises with "paid", SOLD lands on "million"
  A.setCheque(k === 'cheque' ? back(B.paid - 2, B.money, f) : 1);
  A.setSold(k === 'deal' && f >= B.million + 2);
  // yard: numbers appear over "numbered every stone"
  A.setNum(k === 'numbered' ? sm(B.numbered - 4, B.stone + 10, f) : 1);
}

// ---------- actors
const P = (f, o, seed, pos, opts = {}, extra = {}) => person(f, o, seed, pos, opts, extra);
const STONEY = (f, pos, opts = {}, extra = {}) => person(f, 'STONEY', 5, pos, { t: f, pose: 'stand', expr: 'smile', num: '3-12-7', ...opts }, { s: 0.34, ...extra });
const wav = (f, i = 0, a = 0.4) => S.q(0.55 + a * Math.sin(f * 0.42 + i), 0.1);
const hg = (f) => (f >= B.and3 ? f - NF0 : f);
export function actorsAt(f) {
  const s = segAt(f), k = actOf(s), A = [];
  if (k === 'hook') { const g = hg(f); A.push(STONEY(f, Da(15.2, 0, 11.8), { expr: g < B.desert && g >= 0 ? 'happy' : 'proud', pose: 'wave', sun: 1, flip: true }, { s: 0.5 })); }
  if (k === 'aerial') { /* wide: nobody */ }
  if (k === 's60') { A.push(P(f, 'LD_CLERK', 11, Ta(-4.0 + 1.4 * sm(s[0], s[1], f), DT, 1.45), { expr: 'smile', prop: 'brolly', mode: 'walk', view: '34R' })); }
  if (k === 'granite') { A.push(STONEY(f, Ta(-1.4, 0.9, 2.9), { expr: f < B.granite ? 'smile' : 'proud', pose: f < B.granite ? 'wave' : 'point', num: '' }, { s: 0.3 })); }
  if (k === 'sinking') { const sk = 0.32 * sm(B.sinking - 4, B.so, f); A.push(STONEY(f, Ta(-12.75, 1.62 - sk, 2.85), { expr: f < B.sinking ? 'worried' : 'shock', pose: f < B.sinking ? 'stand' : 'sink', num: '' }, { s: 0.3 })); }
  if (k === 'sale') { A.push(P(f, 'LD_CLERK', 11, Ta(1.2, DT, 1.35), { expr: f < B.sale ? 'smile' : 'proud', prop: 'brolly', view: '34L', point: f >= B.sale + 2 ? 1 : undefined }));
    A.push(STONEY(f, Ta(-2.6, DT + 0.12, 1.55), { expr: f < B.sale ? 'smile' : 'shock', pose: f < B.sale ? 'stand' : 'shrug', num: '' }, { s: 0.26 })); }
  if (k === 'in68') { A.push(P(f, 'LD_MCC', 21, Oa(0.0, 0, -2.35), { expr: f < B.y1968 + 6 ? 'smile' : 'excited', view: 'front', wave: f >= B.y1968 + 6 ? wav(f) : undefined }));
    A.push(STONEY(f, Oa(1.0, 0.8, -1.25), { expr: 'happy', pose: 'wave', num: '' }, { s: 0.14 })); }
  if (k === 'mcc') { A.push(P(f, 'LD_MCC', 21, Oa(0.0, 0, -2.35), { expr: f < B.mcc ? 'smile' : 'proud', view: 'front' })); }
  if (k === 'cheque') { A.push(P(f, 'LD_MCC', 21, Oa(-1.0, 0, -0.9), { expr: f < B.money ? 'smile' : 'excited', view: '34L', point: 1, prop: 'pen2' })); }
  if (k === 'deal') { A.push(P(f, 'LD_MCC', 21, Oa(-0.2, 0, -0.6), { expr: f < B.million ? 'smile' : 'laugh', view: '34L', reach: 1 }));
    A.push(P(f, 'LD_CLERK', 11, Oa(-1.35, 0, -0.5), { expr: f < B.million ? 'smile' : 'happy', view: '34R', reach: 1 }));
    A.push(STONEY(f, Oa(0.6, 0.8, -1.2), { expr: f < B.million ? 'smile' : 'love', pose: f < B.million ? 'stand' : 'cheer', num: '' }, { s: 0.14 })); }
  if (k === 'numbered') { A.push(P(f, 'LD_WORKER', 31, Ya(-0.95, 0, 1.9), { expr: f < B.every ? 'determined' : 'happy', view: '34R', prop: 'brush' }));
    A.push(P(f, 'LD_WORKER2', 32, Ya(3.4, 0, -0.2), { expr: 'smile', view: '34L', prop: 'brush' }));
    A.push(STONEY(f, Ya(1.05, 0, 2.2), { expr: f < B.stone ? 'smile' : 'proud', pose: f < B.stone ? 'stand' : 'point', num: f >= B.every ? '3-12-7' : '' }, { s: 0.3 })); }
  if (k === 'canal') { A.push(STONEY(f, Ca(1.1, 3.2 + 2.95, -1.6), { expr: f < B.canal ? 'happy' : 'love', pose: f < B.canal ? 'wave' : 'cheer' }, { s: 0.42 })); }
  if (k === 'truck' || k === 'havasu') { const x = TRK(f); A.push(STONEY(f, Da(x - 4.6, 2.18, 59.3), { expr: 'happy', pose: 'cheer', sun: 1, flip: true }, { s: 0.36 })); }
  if (k === 'dry') { A.push(P(f, 'LD_WORKER', 31, Da(15.0, 0, 6.0), { expr: f < B.dry ? 'determined' : 'excited', view: '34L', point: f >= B.dry ? 1 : undefined }));
    A.push(STONEY(f, Da(13.8, 0, 7.2), { expr: f < B.dry ? 'smile' : 'shock', pose: f < B.dry ? 'stand' : 'shrug', sun: 1 }, { s: 0.36 })); }
  if (k === 'dug') { A.push(STONEY(f, Da(-3, -1.8 + 1.8 * (1 - sm(B.dug - 2, B.underneath + 8, f)), 6), { expr: 'dazed', pose: 'shrug', sun: 1 }, { s: 0.4 })); }
  if (k === 'flood') { A.push(STONEY(f, Da(-6.5, 0.05, 6.8), { expr: f < B.flooded ? 'worried' : 'shock', pose: f < B.flooded ? 'stand' : 'cheer', sun: 1 }, { s: 0.4 })); }
  if (k === 'myth') { const no = s[2] === 'denied';
    A.push(P(f, 'LD_MCC', 21, Oa(-0.2, 0, -1.6), { expr: no ? (f < B.denied ? 'smug' : 'laugh') : f < B.thought ? 'thoughtful' : 'surprised', view: no ? 'front' : '34R', headTilt: no ? 10 * Math.sin(f * 0.55) : 0 }));
    A.push(STONEY(f, Oa(0.75, 0.8, -1.2), { expr: no ? 'smug' : f < B.thought ? 'smile' : 'worried', pose: no ? 'nope' : 'shrug', num: '3-12-7' }, { s: 0.14 })); }
  if (k === 'tower') { /* empty river view */ }
  if (k === 'opened') { const two = s[2] === 'opened2';
    const CROWD = [['LD_TOUR1', 41, -3.2, 1.1, 'flag'], ['LD_TOUR2', 42, -1.9, 1.3], ['LD_MCC', 21, -0.6, 1.0], ['LD_TOUR3', 43, 0.5, 1.4], ['LD_TOUR4', 44, 1.6, 1.0, 'flag'], ['LD_CLERK', 11, 2.8, 1.2], ['LD_TOUR2', 45, 4.2, 1.0], ['LD_TOUR1', 46, -4.6, 0.9]];
    for (const [o, sd, x, z, pr] of CROWD) A.push(P(f, o, sd, Da(x, DT, z), { expr: f < B.y1971 ? 'happy' : 'excited', prop: pr, cheer: f >= B.reopened + (sd % 5) ? wav(f, sd) : undefined, flagCol: sd % 2 ? '#2a4ab8' : '#d8282a' }, { s: o === 'LD_TOUR3' ? 0.8 : 1 }));
    A.push(STONEY(f, Da(two ? 0.05 : -0.1, DT + 0.95, 1.86), { expr: 'love', pose: 'cheer', sun: 1 }, { s: 0.26 })); }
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
const wpuff = (f, f0, pos, size, F2, n = 16, tint) => { if (f >= f0 && f < f0 + n) F2.push({ fx: 'puff', t: (f - f0) / n, pos, size, tint }); };
const TITLE = ['LONDON BRIDGE', 'IS IN ARIZONA'];
export function fxAt(f) {
  const s = segAt(f), k = actOf(s), F2 = []; CURF = f; CURK = s[2];
  /* frame 0 already shows the twist card (full size at frame 0); hook2 brings it back so the loop is seamless */
  if (k === 'hook') { if (s[2] === 'hook') { F2.push({ fx: 'board', lines: TITLE, pos: SB(0, 0.0, 0.62, 2), size: SWD(0, 0.64, 2) }); sburst(f, B.bridge, 'hook', 0.0, 0.62, 2, 0.6, F2, '#fff3b0', 10); }
    else { if (f >= B.thats) F2.push({ fx: 'board', lines: TITLE, pos: SB(0, 0.0, 0.62, 2), size: SWD(0, 0.64, 2) * back(B.thats, B.thats + 10, f) }); } }
  if (k === 'aerial') { F2.push({ fx: 'board', lines: TITLE, pos: SB(0, 0.0, 0.62, 2), size: SWD(0, 0.64, 2) * (1 - sm(s[0], s[0] + 8, f) * 0.999) }); stamp(f, B.desert, ['ARIZONA DESERT'], 'aerial', 0.0, 0.58, 2, 0.56, F2); sburst(f, B.desert, 'aerial', 0.0, 0.1, 2, 0.6, F2); }
  if (k === 's60') { stamp(f, B.s60, ['LONDON, 1960s'], 's60', 0.0, 0.6, 2.4, 0.5, F2); }
  if (k === 'granite') { stamp(f, B.y1831, ['BUILT 1831'], 'granite', 0.0, 0.62, 2.4, 0.42, F2, B.granite - 2); sboard(f, B.granite - 2, ['SOLID GRANITE'], 'granite', 0.0, 0.64, 2.4, 0.46, F2); sburst(f, B.granite, 'granite', 0.1, 0.1, 2.4, 0.4, F2); }
  if (k === 'sinking') { sboard(f, s[0] + 2, ['REPORTEDLY...'], 'sinking', 0.0, 0.64, 2.4, 0.42, F2, B.sinking - 1); stamp(f, B.sinking, ['SINKING!'], 'sinking', 0.0, 0.62, 2.4, 0.4, F2); for (const f0 of [B.sinking + 2, B.sinking + 12, B.thames]) wpuff(f, f0, Ta(-12.75, 0.1, 3.1), 0.9, F2, 16, '#d8f0ff'); }
  if (k === 'sale') { stamp(f, B.sale, ['FOR SALE!'], 'sale', 0.0, 0.62, 2.4, 0.42, F2); sburst(f, B.sale, 'sale', 0.0, 0.0, 2.4, 0.6, F2); }
  if (k === 'in68') { stamp(f, B.y1968, ['1968'], 'in68', 0.0, 0.62, 2.4, 0.3, F2); }
  if (k === 'mcc') { sboard(f, B.american - 2, ['AMERICAN', 'BUSINESSMAN'], 'mcc', 0.0, 0.64, 2.4, 0.46, F2, B.mcc - 2); stamp(f, B.mcc, ['ROBERT P.', 'McCULLOCH'], 'mcc', 0.0, 0.6, 2.4, 0.46, F2); }
  if (k === 'cheque') { stamp(f, B.money, ['$2.46 MILLION'], 'cheque', 0.0, 0.62, 2.4, 0.5, F2); sburst(f, B.money, 'cheque', 0.0, -0.05, 2.4, 0.6, F2, '#c8ffb0'); stars(f, B.money + 4, 'cheque', 0.0, -0.05, 2.4, 0.5, F2, 24); }
  if (k === 'deal') { stamp(f, B.million + 2, ['SOLD!'], 'deal', 0.0, 0.62, 2.4, 0.32, F2); sburst(f, B.million + 2, 'deal', 0.0, 0.1, 2.4, 0.5, F2); }
  if (k === 'numbered') { sboard(f, B.numbered - 2, ['EVERY STONE', 'NUMBERED'], 'numbered', 0.0, 0.64, 2.4, 0.5, F2); sboard(f, B.stone + 4, ['SPAN · ROW · SPOT'], 'numbered', 0.0, -0.5, 2.4, 0.5, F2); }
  if (k === 'canal') { sboard(f, s[0] + 2, ['SHIPPED VIA'], 'canal', 0.0, 0.66, 2.4, 0.38, F2, B.panama - 1); stamp(f, B.panama, ['PANAMA CANAL'], 'canal', 0.0, 0.62, 2.4, 0.5, F2); }
  if (k === 'truck') { sboard(f, B.trucked, ['TRUCKED ACROSS', 'THE DESERT'], 'truck', 0.0, 0.64, 2.4, 0.5, F2); }
  if (k === 'havasu') { stamp(f, B.havasu, ['ARRIVED!'], 'havasu', 0.0, 0.64, 2.4, 0.34, F2); sburst(f, B.havasu, 'havasu', -0.05, 0.25, 2.4, 0.5, F2); }
  if (k === 'dry') { sboard(f, s[0] + 2, ['REBUILT...'], 'dry', 0.0, 0.66, 2.4, 0.36, F2, B.dry - 1); stamp(f, B.dry, ['OVER DRY LAND!'], 'dry', 0.0, 0.62, 2.4, 0.52, F2); for (const f0 of [B.they, B.rebuilt + 4, B.dry - 4]) wpuff(f, f0, Da(-4 + (f0 % 9), 0.3, 1.5), 3.0, F2, 18, '#f0d8b0'); }
  if (k === 'dug') { sboard(f, B.dug - 2, ['THEN THEY DUG', 'A CHANNEL...'], 'dug', 0.0, 0.64, 2.4, 0.5, F2); for (const f0 of [B.dug, B.dug + 10, B.channel, B.channel + 10]) wpuff(f, f0, Da(-3 + (f0 % 7), -0.6, 3), 3.2, F2, 18, '#e8c898'); }
  if (k === 'flood') { stamp(f, B.flooded, ['...AND FLOODED IT!'], 'flood', 0.0, 0.62, 2.4, 0.56, F2); sburst(f, B.flooded, 'flood', 0.0, -0.2, 2.4, 0.6, F2, '#c8f0ff'); for (const f0 of [B.and2, B.flooded - 4, B.flooded + 4]) wpuff(f, f0, Da(-2 + (f0 % 5), -0.4, 4), 3.4, F2, 16, '#e0f6ff'); }
  if (k === 'myth') { if (s[2] === 'myth') { sboard(f, s[0] + 2, ['A POPULAR MYTH:'], 'myth', 0.0, 0.66, 2.4, 0.46, F2); bubble(f, B.thought, ['TOWER', 'BRIDGE?'], 'myth', 0.32, 0.22, 2.4, 0.36, -1, F2); }
    else { stamp(f, B.denied, ['HE DENIED IT'], 'denied', 0.0, 0.62, 2.4, 0.48, F2); } }
  if (k === 'tower') { sboard(f, s[0] + 1, ['TOWER BRIDGE'], 'tower', 0.0, 0.66, 2.4, 0.46, F2); stamp(f, B.tower_e - 4, ['MYTH!'], 'tower', 0.0, -0.1, 2.4, 0.42, F2); }
  if (k === 'opened') { if (s[2] === 'opened') { sboard(f, B.reopened - 2, ['REOPENED'], 'opened', 0.0, 0.66, 2.4, 0.4, F2); for (const f0 of [B.reopened + 4, B.reopened + 14, B.october]) sburst(f, f0, 'opened', -0.4 + ((f0 * 7) % 9) / 10, 0.35, 2.4, 0.3, F2, ['#ffd0e0', '#d0e8ff', '#fff3b0'][f0 % 3], 14); }
    else { stamp(f, B.y1971, ['OCTOBER 1971'], 'opened2', 0.0, 0.62, 2.4, 0.52, F2); sburst(f, B.y1971, 'opened2', 0.0, 0.3, 2.4, 0.6, F2); stars(f, B.y1971 + 4, 'opened2', 0.0, 0.3, 2.4, 0.6, F2, 24); for (const f0 of [B.y1971 + 12, B.y1971 + 24]) sburst(f, f0, 'opened2', -0.3 + (f0 % 3) * 0.3, 0.45, 2.4, 0.3, F2, '#ffd0e0', 14); } }
  return F2;
}
