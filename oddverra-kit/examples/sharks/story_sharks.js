// [SK-story] "Sharks are older than trees" timeline (frames from sk_beats.js, generated from work/words.json).
// Sets: sk_sets.js (sea / shore / forest / hall / space / park) through setAt. Pattern: story_velcro.js (slow push per shot, zoom-through
// whips on cuts, screen-pinned boards / bursts / stamps, punch-ins on beats). A deep-time journey: sharks cruise an Ordovician sea while
// the land is bare rock and moss (the signpost says TREES: COMING SOON), the first forests arrive ~60 million years later, the museum
// timeline lights up shark -> tree -> dinosaur, Saturn's (debated) young rings, the extinctions, and today's oak; the last shot dives
// back into the sea so the rewatch loops ("...remember:" -> "Sharks are older than trees.").
// Host: SHARKY, a cartoon shark (sk_cast.js). The early sharks in the sea are 3D (sk_sets.js setSharks).
import * as S from './story.js';
import { B, NF as NF0 } from './sk_beats.js';
import { tlx, TL } from './sk_sets.js';
const { sm, eo, back, add3, dist, q, person } = S;

// [f0, f1, camera id, set mood, actors/world id (defaults to the camera id)]. A new angle every ~1.2-2.8 s, punch-ins / moves in between.
const SH = [
  [0, B.sci, 'hook', 'seaHook'],                    // Sharks are older than trees.
  [B.sci, B.around, 'scales', 'seaHook'],           // Scientists think shark-like scales show up
  [B.around, B.ancient, 'mya', 'seaDeep'],          // around four hundred fifty million years ago,
  [B.ancient, B.on, 'surface', 'seaHook'],          // in ancient seas.
  [B.on, B.no, 'land', 'shore'],                    // On land? Just tiny moss-like plants.
  [B.no, B.earths, 'sign', 'shore'],                // No forests. No shade.
  [B.earths, B.only, 'trees', 'forest'],            // Earth's first true trees
  [B.only, B.thats, 'trees2', 'forest'],            // only grew around three hundred ninety million years ago.
  [B.thats, B.sharks2, 'head', 'hall'],             // That's a sixty-million-year head start.
  [B.sharks2, B.over, 'dino', 'hall'],              // Sharks also beat the dinosaurs
  [B.over, B.and, 'dino2', 'hall'],                 // by over two hundred million years.
  [B.and, B.cassini, 'saturn', 'space'],            // And if Saturn's rings are as young as some
  [B.cassini, B.sharks3, 'probe', 'space'],         // Cassini data suggests,
  [B.sharks3, B.theyve, 'bowl', 'space'],           // sharks are older than those too.
  [B.theyve, B.four2, 'doom', 'seaDoom'],           // They've survived at least
  [B.four2, B.and2, 'doom2', 'seaDoom'],            // four mass extinctions,
  [B.and2, B.so, 'still', 'seaHook'],               // and they're still here.
  [B.so, B.remember, 'park', 'park'],               // So next time you climb a tree,
  [B.remember, NF0, 'hook2', 'seaHook', 'hook'],    // remember: (loops back to frame 0)
];
export const NF = NF0;
const segAt = (f) => SH.find((s) => f >= s[0] && f < s[1]) || SH[SH.length - 1];
const actOf = (s) => s[4] || s[2];
export function shotAt(f) { const s = segAt(f); return { id: SH.indexOf(s) + 1, f0: s[0], f1: s[1], light: 'day', kind: actOf(s) }; }
export const roomAt = () => null;
export const lightFor = () => S.LIGHTS_.office;
export const TALKER = {};
export const setAt = (f) => ['sk', segAt(f)[3]];
export const SHOTS = SH;

// ---------- places (set-local -> world)
const O = { sea: [-174000, 0, 0], shore: [-174000, 0, 800], forest: [-174000, 0, 1600], hall: [-176500, 0, 0], space: [-176500, 0, 800], park: [-176500, 0, 1600] };
const at = (o) => (x, y, z) => [x + o[0], y + o[1], z + o[2]];
const SEa = at(O.sea), SHa = at(O.shore), FOa = at(O.forest), HLa = at(O.hall), SPa = at(O.space), PKa = at(O.park);
const lerp3 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
/* [SK] the loop: the last shot (hook2) plays the hook's pre-roll, so its last frame runs straight into frame 0 */
const hg = (f) => (f >= B.remember ? f - NF0 : f);
const HU = (g) => sm(-40, B.sci + 10, g); // hook travel 0..1 across pre-roll + hook

// ---------- cameras
const C = (p, l, fov, cInf, fp) => ({ p, l, fov, cInf, fp: fp || l });
const V = {
  hook: C(SEa(0.1, 1.3, 3.6), SEa(0.2, 1.15, -0.6), 48, 1.4, SEa(0.25, 1.1, 0.4)),
  scales: C(SEa(-0.6, 1.2, 2.9), SEa(0.2, 1.1, -1.2), 46, 1.4, SEa(0.0, 1.1, -0.9)),
  mya: C(SEa(0.0, 0.7, 6.4), SEa(0.0, 2.2, -4), 56, 1.0, SEa(0, 1.6, -1)),
  surface: C(SEa(0.2, 1.4, 3.2), SEa(0.0, 6.0, -3.5), 58, 1.2, SEa(0.2, 2.5, -1)),
  land: C(SHa(-0.6, 0.9, 4.6), SHa(0.2, 0.8, -3), 48, 1.0, SHa(0, 0.6, -1)),
  sign: C(SHa(-0.5, 0.6, 4.6), SHa(0.45, 1.3, -0.6), 48, 1.2, SHa(0.5, 1.4, -0.6)),
  trees: C(FOa(0.2, 0.5, 3.6), FOa(0.0, 4.2, -3), 58, 1.0, FOa(0, 2.4, -2)),
  trees2: C(FOa(-1.2, 1.7, 6.2), FOa(0.4, 2.6, -4), 50, 1.0, FOa(0, 2, -2)),
  head: C(HLa(-4.9, 2.0, 0.9), HLa(-4.65, 2.15, -4), 50, 1.2, HLa(-4.65, 2.3, -4)),
  dino: C(HLa(4.6, 1.55, 5.8), HLa(4.55, 1.3, -1.8), 58, 1.0, HLa(4.4, 1.4, -1.6)),
  dino2: C(HLa(-2.6, 2.0, 5.0), HLa(-2.6, 2.1, -4), 62, 1.0, HLa(-2.6, 2, -4)),
  saturn: C(SPa(-1.5, 1.2, 6.5), SPa(1.0, 3.0, -26), 46, 1.0, SPa(0, 1.5, 0)),
  probe: C(SPa(-1.9, 2.1, -3.4), SPa(-4.0, 2.5, -8), 50, 1.4, SPa(-4.0, 2.4, -8)),
  bowl: C(SPa(0.2, 1.4, 3.4), SPa(0.6, 2.0, -8), 50, 1.2, SPa(0.3, 1.4, 0.6)),
  doom: C(SEa(0.3, 0.8, 4.2), SEa(0.4, 4.5, -5), 56, 1.0, SEa(0.3, 1.6, -1)),
  doom2: C(SEa(-0.6, 1.4, 2.8), SEa(0.5, 1.4, -1.0), 50, 1.4, SEa(0.3, 1.2, 0)),
  still: C(SEa(0.6, 1.2, 3.4), SEa(0.2, 1.3, -1), 48, 1.4, SEa(0.3, 1.2, 0.2)),
  park: C(PKa(2.5, 1.4, 5.2), PKa(1.7, 1.55, -1.3), 52, 1.2, PKa(1.8, 1.4, -0.6)),
};
const push = (v, k, f0, f1, f) => { const t = sm(f0, f1, f); const d = [v.l[0] - v.p[0], v.l[1] - v.p[1], v.l[2] - v.p[2]], L = Math.hypot(...d), kk = Math.sign(k) * Math.min(Math.abs(k) * L, 1.6) / L; return { ...v, p: add3(v.p, d.map((x) => x * kk * t)) }; };
const PUSH = { scales: 0.1, mya: 0.08, surface: 0.06, land: 0.0, sign: 0.1, trees: 0.0, trees2: 0.12, head: 0.1, dino: 0.1, dino2: 0.0, saturn: 0.06, probe: 0.12, bowl: 0.1, doom: 0.06, doom2: 0.12, still: 0.1, park: 0.1 };
function cam(k, f) {
  const s = segAt(f); let c = k === 'hook' || k === 'hook2' ? { ...V.hook } : push(V[k], PUSH[k] ?? 0.08, s[0], s[1], f);
  const punch = (f0, f1, a) => { const t = eo(f0, f1, f); c = { ...c, fov: c.fov * (1 - a * t) }; };
  const kick = (f0, a) => { const t = Math.sin(Math.PI * Math.min(1, Math.max(0, (f - f0) / 6))) * a; c = { ...c, l: add3(c.l, [0, t, 0]) }; };
  const shake = (f0, f1, a) => { if (f < f0 || f > f1) return; const k2 = a * (1 - (f - f0) / (f1 - f0)); c = { ...c, l: add3(c.l, [Math.sin(f * 2.3) * k2, Math.cos(f * 3.1) * k2, 0]) }; };
  const look = (d, f0, f1, fd) => { const t = sm(f0, f1, f); c = { ...c, l: add3(c.l, d.map((x) => x * t)), fp: add3(c.fp, (fd || d).map((x) => x * t)) }; };
  const move = (p, l, f0, f1, fov, fp) => { const t = sm(f0, f1, f); c = { ...c, p: lerp3(c.p, p, t), l: lerp3(c.l, l, t), fp: lerp3(c.fp, fp || l, t), fov: fov ? c.fov + (fov - c.fov) * t : c.fov }; };
  if (k === 'hook' || k === 'hook2') { const g = hg(f), u = HU(g); c = { ...c, p: add3(c.p, [0.35 * u, -0.08 * u, -0.9 * u]), l: add3(c.l, [0.25 * u, 0, 0]), fp: add3(c.fp, [0.3 * u, 0, 0]) };
    if (k === 'hook') { punch(B.older, B.older + 6, 0.05); punch(B.trees, B.trees + 6, 0.1); kick(B.trees, 0.05); } }
  if (k === 'scales') { const t = sm(s[0], s[1], f); c = { ...c, p: add3(c.p, [0.9 * t, 0, 0]), l: add3(c.l, [0.9 * t, 0, 0]), fp: add3(c.fp, [0.9 * t, 0, 0]) }; punch(B.scales, B.scales + 6, 0.1); }
  if (k === 'mya') { move(SEa(0.6, 2.4, 5.2), SEa(0.0, 1.8, -4), s[0], s[1], 54); punch(B.fifty, B.fifty + 6, 0.08); punch(B.ago, B.ago + 6, 0.06); }
  if (k === 'surface') { move(SEa(0.2, 3.6, 2.2), SEa(0.0, 9.0, -3.5), s[0], s[1] + 6); }
  if (k === 'land') { move(SHa(-1.6, 0.55, 1.6), SHa(-0.6, 0.0, -1.2), B.tiny - 6, B.plants, 38, SHa(-0.8, 0.05, -0.3)); punch(B.land, B.land + 6, 0.06); punch(B.moss, B.moss + 6, 0.08); }
  if (k === 'sign') { punch(B.forests, B.forests + 6, 0.08); look([0.25, -0.2, 0], B.no2 - 4, B.no2 + 8, [0.3, -0.5, 1.5]); punch(B.shade, B.shade + 6, 0.12); kick(B.shade, 0.04); }
  if (k === 'trees') { move(FOa(0.2, 2.2, 3.0), FOa(0.0, 5.0, -3), s[0], s[1] + 4); punch(B.first, B.first + 6, 0.05); punch(B.trees2, B.trees2 + 6, 0.1); }
  if (k === 'trees2') { const t = sm(s[0], s[1], f); c = { ...c, p: add3(c.p, [1.6 * t, 0.3 * t, -1.2 * t]) }; punch(B.three, B.three + 6, 0.05); punch(B.ninety, B.ninety + 6, 0.08); punch(B.ago2, B.ago2 + 6, 0.06); }
  if (k === 'head') { c = { ...c, p: add3(c.p, [0.5 * sm(s[0], s[1], f), 0, 0]) }; punch(B.sixty, B.sixty + 6, 0.06); punch(B.head, B.head + 6, 0.1); kick(B.start, 0.04); }
  if (k === 'dino') { punch(B.beat, B.beat + 6, 0.06); punch(B.dinos, B.dinos + 6, 0.12); kick(B.dinos, 0.05); }
  if (k === 'dino2') { punch(B.two, B.two + 6, 0.06); punch(B.years3, B.years3 + 6, 0.08); }
  if (k === 'saturn') { c = { ...c, roll: 0.05 * Math.sin(f * 0.03) }; punch(B.saturn, B.saturn + 6, 0.06); punch(B.rings, B.rings + 6, 0.08); punch(B.young, B.young + 6, 0.06); }
  if (k === 'probe') { c = { ...c, roll: -0.06 }; punch(B.cassini, B.cassini + 6, 0.08); }
  if (k === 'bowl') { c = { ...c, roll: 0.04 * Math.sin(f * 0.05) }; punch(B.older3, B.older3 + 6, 0.08); punch(B.too, B.too + 6, 0.12); kick(B.too, 0.05); }
  if (k === 'doom') { shake(B.survived, B.survived + 12, 0.05); shake(B.least, B.least + 10, 0.05); look([0, -1.6, 0], s[0], s[1], [0, -0.4, 0]); }
  if (k === 'doom2') { punch(B.four2, B.four2 + 6, 0.08); shake(B.four2, B.four2 + 12, 0.05); shake(B.ext, B.ext + 14, 0.06); punch(B.ext, B.ext + 6, 0.08); }
  if (k === 'still') { punch(B.still, B.still + 6, 0.08); punch(B.here, B.here + 6, 0.12); kick(B.here, 0.05); }
  if (k === 'park') { punch(B.climb, B.climb + 6, 0.06); look([0, 0.4, 0], B.climb, B.tree, [0, 0.3, 0]); punch(B.tree, B.tree + 6, 0.08); }
  return c;
}
const HARD = new Set([B.sci, B.ancient, B.no, B.only, B.over, B.cassini, B.sharks3, B.four2]);  /* same-set angle changes: hard cuts */
const CUTS = SH.slice(1).map((s) => s[0]).filter((g) => !HARD.has(g));
export function camAt(f) {
  const s = segAt(f), c = { ...cam(s[2], f) };
  for (const g of CUTS) { const d = f - g; if (d >= -4 && d < 4) { const k = d < 0 ? (d + 5) / 5 : (4 - d) / 5; c.fov *= d < 0 ? 1 - 0.3 * k * k : 1 + 0.26 * k * k; c.whip = true; } }
  c.fp = c.fp || c.l; c.focus = dist(c.p, c.fp); c.shadowAt = c.fp; return c;
}
export function gradeAt(f) {
  // no long white flashes: a 2-frame pop on the big beats only
  let flash = 0;
  for (const [c, a] of [[B.trees, 0.16], [B.shade, 0.12], [B.dinos, 0.12], [B.too, 0.12], [B.here, 0.12]]) if (f >= c && f < c + 2) flash = Math.max(flash, a * (1 - (f - c) / 2));
  return { flash, look: 'office' };
}

// ---------- world state
// early sharks: [x, y, z, heading, scale, wag phase, pitch] in sea-local coords; heading 0 swims toward +x
const cruise = (g, x0, v, y, z, s, ph, dir = 1) => [x0 + dir * v * g / 30, y + 0.12 * Math.sin(g * 0.05 + ph), z, dir > 0 ? 0 : Math.PI, s, ph, 0.04 * Math.sin(g * 0.04 + ph)];
function seaSharks(k, f) { const g = hg(f);
  if (k === 'hook') return [cruise(g, -3.2, 0.5, 2.3, -3.5, 1.4, 0), cruise(g, 3.6, 0.4, 3.1, -6, 1.8, 2, -1), cruise(g, -5, 0.6, 1.6, -7.5, 2.0, 4), cruise(g, 4.8, 0.35, 4.0, -10, 2.4, 1, -1), cruise(g, -1.2, 0.45, 4.6, -12, 2.6, 3)];
  if (k === 'scales') { const t = (f - B.sci) / 30; return [[-1.6 + 0.7 * t, 1.2, -1.2, 0, 1.6, 0, 0.02], cruise(f, -4, 0.5, 2.6, -5, 1.6, 3), cruise(f, 2, 0.4, 3.4, -8, 2.0, 5, -1)]; }
  if (k === 'mya' || k === 'surface') { const L = []; for (let i = 0; i < 9; i++) L.push(cruise(f - B.around, -6 + (i % 3) * 1.2 + i * 0.3, 0.7 + 0.05 * i, 1.6 + (i % 4) * 0.7 + (k === 'surface' ? 1.2 : 0), -2.5 - i * 0.9, 1.1 + 0.15 * (i % 3), i * 1.3)); return L; }
  if (k === 'doom' || k === 'doom2') { const L = []; for (let i = 0; i < 7; i++) { const p = cruise(f - B.theyve, -4 + i * 1.3, 0.9, 3.0 - 0.06 * (f - B.theyve) / 3 * (i % 2 ? 1 : 0.6), -3 - i * 1.1, 1.3, i * 1.7, i % 2 ? 1 : -1); p[1] = Math.max(0.8, p[1]); p[6] = -0.25; L.push(p); } return L; }
  if (k === 'still') return [cruise(f - B.and2, -2.6, 0.6, 2.0, -2.5, 1.5, 0), cruise(f - B.and2, 3.2, 0.5, 2.8, -4.5, 1.9, 2, -1), cruise(f - B.and2, -4, 0.7, 3.6, -7, 2.2, 4), cruise(f - B.and2, 2, 0.4, 1.4, -8.5, 2.4, 1)];
  return []; }
const s1 = (f) => segAt(f)[1];
export function worldAt(f, w) {
  const k = actOf(segAt(f));
  for (const n of ['road', 'stadium', 'office', 'car']) if (w[n]) w[n].visible = false;
  w.dc.visible = false; w.curRoom = null; w.rooms.show(w, null);
  const K2 = w.sk; if (!K2) return;
  K2.setSharks(seaSharks(k, f), f);
  K2.setLens(k === 'scales' ? 0.9 * back(B.scales - 4, B.scales + 8, f) : 0, [0.35 + 0.3 * sm(B.scales, s1(f), f), 1.75, -0.5]);
  // hall timeline markers: shark lit, then the tree on "sixty", dinosaur on "dinosaurs"; dino2 shows shark + dinosaur
  if (k === 'head') K2.setMarks({ shark: 1, tree: sm(B.sixty - 6, B.sixty + 4, f) });
  else if (k === 'dino') K2.setMarks({ shark: 0.6, tree: 0.3, dino: sm(B.dinos - 6, B.dinos + 2, f) });
  else if (k === 'dino2') K2.setMarks({ shark: 1, tree: 0.3, dino: 1 });
  else K2.setMarks({});
  // extinctions: four surface flashes (one per counted extinction)
  const FL = [B.survived, B.least, B.four2, B.ext].map((x) => (f >= x && f < x + 10 ? 1 - (f - x) / 10 : 0)); K2.setDoom(k === 'doom' || k === 'doom2' ? Math.max(0.15, ...FL) : 0);
}

// ---------- actors
const P = (f, o, seed, pos, opts = {}, extra = {}) => person(f, o, seed, pos, opts, extra);
const SHARKY = (f, pos, opts = {}, extra = {}) => person(f, 'SHARKY', 7, pos, { t: f, pose: 'swim', expr: 'smile', ...opts }, { s: 0.9, ...extra });
const wav = (f, i = 0, a = 0.4) => q(0.55 + a * Math.sin(f * 0.42 + i), 0.1);
export function actorsAt(f) {
  const s = segAt(f), k = actOf(s), A = [];
  if (k === 'hook') { const g = hg(f), u = HU(g);
    A.push(SHARKY(f, SEa(-0.15 + 0.55 * u, 0.45 + 0.05 * Math.sin(g * 0.1), 0.2), { expr: g < B.older ? 'smile' : g < B.trees ? 'smug' : 'happy', pose: g < B.trees ? 'swim' : 'wave' }, { s: 0.95 })); }
  if (k === 'scales') A.push(SHARKY(f, SEa(-0.3 + 0.9 * sm(s[0], s[1], f), 0.3, 1.0), { expr: f < B.scales ? 'smile' : 'proud', pose: f < B.scales ? 'swim' : 'point' }, { s: 0.6 }));
  if (k === 'mya') A.push(SHARKY(f, SEa(-0.6 + 1.0 * sm(s[0], s[1], f), 0.9, 1.6), { expr: f < B.fifty ? 'smile' : 'shock', pose: 'swim' }, { s: 0.75 }));
  if (k === 'surface') A.push(SHARKY(f, SEa(-0.2 + 0.4 * sm(s[0], s[1], f), 2.2 + 1.6 * sm(s[0], s[1] + 6, f), -0.2), { expr: 'happy', pose: 'swim' }, { s: 0.8, roll: 0.35 }));
  if (k === 'sign') A.push(SHARKY(f, SHa(0.0, -0.06, 2.6), { expr: f < B.no2 ? 'worried' : 'cool', pose: f < B.no2 ? 'shrug' : 'wave', shades: f >= B.no2, sweat: true, flip: true }, { s: 0.62 }));
  if (k === 'head') A.push(SHARKY(f, HLa(-4.3, 1.15, -1.8), { expr: f < B.sixty ? 'smile' : f < B.head ? 'smug' : 'laugh', pose: f < B.head ? 'swim' : 'cheer', flip: true }, { s: 0.55 }));
  if (k === 'dino') A.push(SHARKY(f, HLa(4.0, 0.3, 2.0), { expr: f < B.dinos ? 'smile' : 'smug', pose: f < B.dinos ? 'swim' : 'point' }, { s: 0.55 }));
  if (k === 'dino2') A.push(SHARKY(f, HLa(-2.4, 0.6, -1.0), { expr: f < B.two ? 'smug' : 'laugh', pose: f < B.two ? 'point' : 'cheer' }, { s: 0.6 }));
  if (k === 'bowl') A.push(SHARKY(f, SPa(0.35, 0.65 + 0.06 * Math.sin(f * 0.08), 0.6), { expr: f < B.older3 ? 'smile' : f < B.too ? 'smug' : 'cool', pose: f < B.too ? 'swim' : 'wave', helmet: 1, shades: f >= B.too }, { s: 0.62, roll: 0.12 * Math.sin(f * 0.05) }));
  if (k === 'doom2') A.push(SHARKY(f, SEa(0.25 - 0.3 * sm(s[0], s[1], f), 0.55, 0.15), { expr: f < B.ext ? 'worried' : 'shock', pose: 'swim', sweat: true, flip: true }, { s: 0.7 }));
  if (k === 'still') A.push(SHARKY(f, SEa(0.05, 0.5, 0.2), { expr: f < B.still ? 'smile' : 'cool', pose: f < B.here ? 'swim' : 'cheer', shades: f >= B.still }, { s: 0.85 }));
  if (k === 'park') { A.push(P(f, 'SK_KID', 61, PKa(1.56, 1.62, -1.52), { expr: f < B.tree ? 'excited' : 'laugh', view: '34L', cheer: f >= B.climb ? wav(f, 0) : undefined }));
    A.push(SHARKY(f, PKa(2.35, -0.12, 1.7), { expr: f < B.tree ? 'smile' : 'smug', pose: 'wave', shades: true, flip: true }, { s: 0.6 })); }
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
  const s = segAt(f), k = actOf(s), F2 = []; CURF = f; CURK = s[2];
  /* frame 0 already shows the twist card (full size at frame 0); hook2 replays it so the loop is seamless */
  if (k === 'hook') { const g = hg(f); F2.push({ fx: 'board', lines: ['SHARKS ARE', 'OLDER THAN TREES'], pos: SB(0, 0.0, 0.64, 2), size: SWD(0, 0.62, 2) });
    sburst(g, B.trees, 'hook', 0.1, -0.1, 2, 0.5, F2); }
  if (k === 'scales') { sboard(f, s[0] + 2, ['SCIENTISTS THINK...'], 'scales', 0.0, 0.66, 2.4, 0.5, F2, B.scales - 2); stamp(f, B.scales, ['SHARK-LIKE', 'SCALES'], 'scales', 0.0, 0.62, 2.4, 0.46, F2); }
  if (k === 'mya') { stamp(f, B.fifty, ['450 MILLION', 'YEARS AGO'], 'mya', 0.0, 0.62, 3, 0.56, F2); sburst(f, B.fifty, 'mya', 0.0, 0.62, 3, 0.6, F2); sboard(f, B.ago, ['(ORDOVICIAN PERIOD)'], 'mya', 0.0, 0.36, 3, 0.4, F2); }
  if (k === 'surface') { sboard(f, s[0] + 1, ['ANCIENT SEAS'], 'surface', 0.0, 0.64, 2.4, 0.44, F2); }
  if (k === 'land') { stamp(f, B.land, ['ON LAND?'], 'land', 0.0, 0.64, 2.4, 0.4, F2, B.tiny - 2); sboard(f, B.tiny - 2, ['JUST TINY', 'MOSS-LIKE PLANTS'], 'land', 0.0, 0.64, 2.4, 0.54, F2); }
  if (k === 'sign') { stamp(f, B.forests, ['NO FORESTS'], 'sign', 0.0, 0.64, 2.4, 0.44, F2, B.no2 - 2); stamp(f, B.shade, ['NO SHADE!'], 'sign', 0.0, 0.64, 2.4, 0.42, F2); sburst(f, B.shade, 'sign', 0.2, -0.2, 2.4, 0.4, F2, '#fff0a0'); }
  if (k === 'trees') { stamp(f, B.trees2, ['THE FIRST', 'TRUE TREES'], 'trees', 0.0, 0.62, 2.4, 0.5, F2); }
  if (k === 'trees2') { stamp(f, B.ninety, ['~390 MILLION', 'YEARS AGO'], 'trees2', 0.0, 0.62, 2.4, 0.56, F2); sburst(f, B.ninety, 'trees2', 0.0, 0.62, 2.4, 0.6, F2); sboard(f, B.ago2, ['(DEVONIAN PERIOD)'], 'trees2', 0.0, 0.36, 2.4, 0.4, F2); }
  if (k === 'head') { stamp(f, B.sixty, ['60 MILLION', 'YEAR HEAD START'], 'head', 0.0, 0.64, 2.4, 0.56, F2); sburst(f, B.head, 'head', 0.0, 0.64, 2.4, 0.6, F2); }
  if (k === 'dino') { stamp(f, B.dinos, ['DINOSAURS:', '~230 MILLION YEARS AGO'], 'dino', 0.0, 0.64, 2.4, 0.6, F2); }
  if (k === 'dino2') { stamp(f, B.two, ['200+ MILLION', 'YEARS EARLIER'], 'dino2', 0.0, 0.64, 2.4, 0.56, F2); stars(f, B.years3, 'dino2', 0.0, 0.64, 2.4, 0.5, F2, 24); }
  if (k === 'saturn') { sboard(f, s[0] + 1, ["IF SATURN'S RINGS", 'ARE YOUNG...'], 'saturn', 0.0, 0.64, 2.4, 0.56, F2); }
  if (k === 'probe') { sboard(f, s[0] + 1, ['CASSINI DATA:', '~10-100 MILLION YEARS?'], 'probe', 0.0, 0.64, 2.4, 0.6, F2); sboard(f, B.suggests, ['(STILL DEBATED)'], 'probe', 0.0, 0.38, 2.4, 0.38, F2); }
  if (k === 'bowl') { stamp(f, B.too, ['OLDER THAN', 'THE RINGS TOO?'], 'bowl', 0.0, 0.64, 2.4, 0.56, F2); sburst(f, B.too, 'bowl', 0.0, 0.1, 2.4, 0.5, F2, '#d8e8ff'); }
  if (k === 'doom') { sboard(f, s[0] + 1, ['MASS EXTINCTIONS'], 'doom', 0.0, 0.66, 2.4, 0.5, F2); stamp(f, B.survived, ['#1'], 'doom', -0.32, 0.3, 2.4, 0.26, F2); stamp(f, B.least, ['#2'], 'doom', 0.32, 0.3, 2.4, 0.26, F2); }
  if (k === 'doom2') { stamp(f, B.four2, ['AT LEAST 4!'], 'doom2', 0.0, 0.64, 2.4, 0.5, F2); sburst(f, B.ext, 'doom2', 0.0, 0.2, 2.4, 0.6, F2, '#ffb080'); }
  if (k === 'still') { stamp(f, B.still, ['STILL HERE!'], 'still', 0.0, 0.64, 2.4, 0.46, F2); sburst(f, B.here, 'still', 0.0, 0.1, 2.4, 0.55, F2); }
  if (k === 'park') { sboard(f, s[0] + 1, ['NEXT TIME YOU', 'CLIMB A TREE...'], 'park', 0.0, 0.64, 2.4, 0.56, F2); }
  return F2;
}
