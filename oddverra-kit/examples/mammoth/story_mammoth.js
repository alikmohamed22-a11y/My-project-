// [MM-story 38s] "Woolly mammoths were still alive when the Great Pyramid was being built" -- 35-40 s loop format (Dec 2026 rework).
// Beats are keyed to spoken words through mm_words.js (generated from work/words.json by work/mkwords.py), so a new voice take only
// needs a regenerated word table. Frame 0 = payoff image (Tusky in front of the pyramid works) + the twist card; the last shot
// ("...ancient history, remember:") dollies back into the exact frame-0 pose with the same card, so the rewatch loops seamlessly.
// A new shot or strong move every 1.2-2 s; zoom-through whips / hard punch cuts instead of white flashes (max 3-frame flash).
import * as S from './story.js';
import { WORDS } from './mm_words.js';
import { MAPT, islH, gzH } from './mm_sets.js';
const { sm, eo, back, add3, dist, q, person } = S;

// ---------- word clock
const wf = (w, k = 0) => { let n = 0; for (const r of WORDS) if (r[0] === w && n++ === k) return r[1]; throw new Error('word ' + w + ' #' + k); };
const we = (w, k = 0) => { let n = 0; for (const r of WORDS) if (r[0] === w && n++ === k) return r[2]; throw new Error('word ' + w + ' #' + k); };
const gap = (w, k = 0) => { let n = 0; for (let i = 0; i < WORDS.length; i++) if (WORDS[i][0] === w && n++ === k) return i ? Math.round((WORDS[i - 1][2] + WORDS[i][1]) / 2) : 0; throw new Error('gap ' + w); };
export const NF = WORDS[WORDS.length - 1][2] + 15;
// cut points sit in the pause before the first word of each shot
const B = { when: gap('when'), not: gap('not'), on: gap('on'), about: gap('about'), rising: gap('rising'), strand: gap('stranding'), sci: gap('scientists'), no: gap('no'), whl: gap('while'),
  this: gap('this'), about2: gap('about', 1), then: gap('then'), they: gap('they'), hunt: gap('hunters'), people: gap('people'), a2: gap('a', 1), one: gap('one'), rain: gap('rain'),
  could: gap('could'), so: gap('so'), anc: gap('ancient') };
const SH = [
  [0, B.when, 'hook', 'gizaGold'],          // Woolly mammoths were still alive
  [B.when, B.not, 'hookB', 'gizaGold'],     // when the Great Pyramid was being built.
  [B.not, B.on, 'egypt', 'gizaGold'],       // Not in Egypt.
  [B.on, B.about, 'where', 'map'],          // On Wrangel Island, in the Arctic.
  [B.about, B.rising, 'strand', 'map'],     // About ten thousand years ago,
  [B.rising, B.strand, 'strandB', 'map'],   // rising seas cut it off from Siberia,
  [B.strand, B.sci, 'few', 'islandDay'],    // stranding a few mammoths.
  [B.sci, B.no, 'eight', 'islandDay'],      // Scientists think the herd started with
  [B.no, B.whl, 'eightB', 'islandDay'],     // no more than eight.
  [B.whl, B.this, 'mainland', 'map'],       // While mainland mammoths died out,
  [B.this, B.about2, 'grow', 'islandGold'], // this herd held on
  [B.about2, B.then, 'growB', 'islandDay'], // for about six thousand years.
  [B.then, B.they, 'vanish', 'islandDusk'], // Then, around four thousand years ago,
  [B.they, B.hunt, 'vanishB', 'islandDusk'],// they vanished. Fast.
  [B.hunt, B.people, 'hunt', 'islandDawn'], // Hunters? Nope.
  [B.people, B.a2, 'huntB', 'islandDawn'],  // People reportedly showed up centuries too late.
  [B.a2, B.one, 'storm', 'islandNight'],    // A small island has no backup.
  [B.one, B.rain, 'stormB', 'islandNight'], // One disaster, maybe disease, or
  [B.rain, B.could, 'stormC', 'islandNight'],// rain that froze their food under ice,
  [B.could, B.so, 'stormD', 'islandNight'], // could take out everyone.
  [B.so, B.anc, 'loop1', 'gizaGold'],       // So next time someone calls mammoths
  [B.anc, NF, 'loop2', 'gizaGold'],         // ancient history, remember: -> (loops to frame 0)
];
const segAt = (f) => SH.find((s) => f >= s[0] && f < s[1]) || SH[SH.length - 1];
export function shotAt(f) { const s = segAt(f); return { id: SH.indexOf(s) + 1, f0: s[0], f1: s[1], light: 'day', kind: s[2] }; }
export const roomAt = () => null;
export const lightFor = () => S.LIGHTS_.office;
export const TALKER = {};
export const setAt = (f) => ['mm', segAt(f)[3]];
export const SHOTS_MM = SH; export const WORD_AT = { wf, we, B };

// ---------- places (set-local -> world); island and giza actors stand on the terrain
const O = { island: [-174000, 0, 0], giza: [-174000, 0, 800], lab: [-176500, 0, 0], map: [-176500, 0, 800] };
const at = (o) => (x, y, z) => [x + o[0], y + o[1], z + o[2]];
const IS = at(O.island), GZ = at(O.giza), MP = at(O.map);
const ISg = (x, z) => IS(x, islH(x, z), z), GZg = (x, z) => GZ(x, gzH(x, z), z);
const Y = MAPT.Y;
// trumpet beats of Tusky (the motif)
let TRUMP = null; export const trumps = () => TRUMP || (TRUMP = { hook: [3], grow: [wf('held')], loop: [wf('remember') - 4] });

// ---------- cameras
const C = (p, l, fov, cInf, fp) => ({ p, l, fov, cInf, fp: fp || l });
const V = {
  hook: C(GZ(1.2, 1.3, 14.5), GZ(0.2, 6.5, -60), 50, 0.6, GZ(0.4, 1.8, 3)),
  hookB: C(GZ(-1.8, 0.8, 9.5), GZ(0.4, 5.5, -60), 48, 0.8, GZ(0.2, 1.6, 3)),
  egypt: C(GZ(2.4, 1.7, 13.6), GZ(1.0, 2.0, 2), 44, 1.2, GZ(0.8, 1.8, 3)),
  where: C(MP(0.1, Y + 1.7, 1.5), MP(0.2, Y, -0.45), 46, 1.4, MP(0.3, Y, -0.3)),
  strand: C(MP(0.8, Y + 1.05, 0.6), MP(0.72, Y, -0.22), 44, 2.0, MP(0.72, Y, -0.15)),
  strandB: C(MP(0.5, Y + 1.3, 0.95), MP(0.8, Y, -0.1), 46, 2.0, MP(0.85, Y, -0.05)),
  few: C(IS(1.8, 1.5, 11.5), IS(-0.4, 1.7, -2), 44, 1.0, IS(0.3, 1.5, 1.5)),
  eight: C(IS(0.4, 2.3, 19), IS(-0.4, 1.9, -2), 46, 1.0, IS(0, 1.6, 0)),
  eightB: C(IS(-0.6, 1.6, 10), IS(0.3, 1.9, 0), 40, 1.0, IS(0.3, 1.6, 2.5)),
  mainland: C(MP(-0.15, Y + 1.5, 0.75), MP(-0.1, Y, -0.7), 46, 1.8, MP(-0.2, Y, -0.8)),
  grow: C(IS(0.6, 2.0, 15), IS(-0.6, 2.1, -4), 48, 1.0, IS(0, 1.6, 2)),
  growB: C(IS(-2, 7, 26), IS(-8, 0.5, -30), 50, 0.6, IS(-6, 0.5, -20)),
  vanish: C(IS(1.6, 1.9, 15), IS(-3, 2.2, -22), 46, 0.8, IS(0.8, 1.4, 4)),
  vanishB: C(IS(2.2, 1.5, 11), IS(0.6, 1.7, 1), 42, 1.0, IS(0.9, 1.4, 4)),
  hunt: C(IS(11.0, 1.55, 6.0), IS(16.6, 1.1, -3.4), 46, 1.2, IS(15.6, 1.0, -2.6)),
  huntB: C(IS(13.2, 1.3, 3.0), IS(16.2, 1.25, -2.8), 42, 1.2, IS(15.8, 1.0, -2.6)),
  storm: C(IS(2.5, 8.5, 25), IS(0, 0.4, -5), 50, 0.6, IS(0.3, 1.0, 1.6)),
  stormB: C(IS(2.4, 1.6, 11.5), IS(-0.2, 1.7, 1.2), 42, 1.0, IS(0.3, 1.4, 1.6)),
  stormC: C(IS(-1.2, 0.8, 7.5), IS(0.4, 0.9, 1.2), 46, 1.0, IS(0.3, 0.8, 1.6)),
  stormD: C(IS(1.2, 1.55, 13), IS(0.9, 1.4, -3), 48, 1.2, IS(0.9, 1.2, 1.6)),
  loop1: C(GZ(2.6, 1.6, 20), GZ(0, 11, -90), 54, 0.5, GZ(0, 8, -80)),
};
{ const h = V.hook, d = h.l.map((v, i) => v - h.p[i]), L = Math.hypot(...d); V.loop2 = C(h.p.map((v, i) => v - d[i] / L * 1.4), h.l, 54, h.cInf, h.fp); }
const push = (v, k, f0, f1, f) => { const t = sm(f0, f1, f); const d = [v.l[0] - v.p[0], v.l[1] - v.p[1], v.l[2] - v.p[2]], L = Math.hypot(...d), kk = Math.sign(k) * Math.min(Math.abs(k) * L, 1.6) / L; return { ...v, p: add3(v.p, d.map((x) => x * kk * t)) }; };
const PUSH = { hook: 0.05, hookB: 0, egypt: 0.12, where: 0, strand: 0.12, strandB: 0, few: 0.1, eight: 0.08, eightB: 0.08, mainland: 0.12, grow: 0.1, growB: 0.1, vanish: 0.08, vanishB: 0, hunt: 0.1, huntB: 0.1, storm: 0.1, stormB: 0.1, stormC: 0.08, stormD: -0.12, loop1: 0, loop2: 0 };
let H0 = null; /* the exact frame-0 camera: the loop tail lands on it */
const lerp3 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
function cam(k, f) {
  const s = segAt(f), w = wf; let c = push(V[k] || V.hook, PUSH[k] ?? 0.08, s[0], s[1], f);
  const punch = (f0, f1, a) => { const t = eo(f0, f1, f); c = { ...c, fov: c.fov * (1 - a * t) }; };
  const kick = (f0, a) => { const t = Math.sin(Math.PI * Math.min(1, Math.max(0, (f - f0) / 6))) * a; c = { ...c, l: add3(c.l, [0, t, 0]) }; };
  const shake = (f0, f1, a) => { if (f < f0 || f > f1) return; const k2 = a * (1 - (f - f0) / (f1 - f0)); c = { ...c, l: add3(c.l, [Math.sin(f * 2.3) * k2, Math.cos(f * 3.1) * k2, 0]) }; };
  const move = (P, L2, FP, f0, f1, fov) => { const t = sm(f0, f1, f); c = { ...c, p: lerp3(c.p, P, t), l: lerp3(c.l, L2, t), fp: lerp3(c.fp, FP || L2, t), fov: fov ? c.fov + (fov - c.fov) * t : c.fov }; };
  const arc = (a) => { const t = sm(s[0], s[1], f) - 0.5; c = { ...c, p: add3(c.p, [a * t, 0, 0]) }; };
  if (k === 'hook') { shake(1, 14, 0.18); punch(w('mammoths'), w('mammoths') + 6, 0.05); punch(w('alive'), w('alive') + 6, 0.06); arc(0.8); }
  if (k === 'hookB') { move(GZ(2.6, 1.6, 20), GZ(0, 11, -90), GZ(0, 8, -80), s[0], w('built') + 4, 54); punch(w('pyramid'), w('pyramid') + 6, 0.04); kick(w('built'), 0.3); }
  if (k === 'egypt') { punch(w('not'), w('not') + 5, 0.14); shake(w('not'), w('not') + 12, 0.06); arc(-0.6); }
  if (k === 'where') { move(MP(1.05, Y + 0.8, 0.95), MP(0.95, Y, 0.02), MP(0.95, Y + 0.02, 0.05), s[0], w('wrangel') + 6, 42); punch(w('wrangel'), w('wrangel') + 6, 0.06); punch(w('arctic'), w('arctic') + 6, 0.06); }
  if (k === 'strand') { punch(w('ten'), w('ten') + 6, 0.06); arc(0.25); }
  if (k === 'strandB') { move(MP(1.2, Y + 0.45, 0.62), MP(0.95, Y + 0.02, 0.02), MP(0.95, Y + 0.02, 0.05), s[0], w('siberia') + 6, 40); }
  if (k === 'few') { punch(w('stranding'), w('stranding') + 6, 0.08); arc(-1.2); }
  if (k === 'eight') { arc(1.4); }
  if (k === 'eightB') { punch(w('eight'), w('eight') + 6, 0.12); kick(w('eight'), 0.05); arc(-0.8); }
  if (k === 'mainland') { punch(w('died'), w('died') + 6, 0.08); arc(0.2); }
  if (k === 'grow') { punch(w('held'), w('held') + 6, 0.06); arc(1.0); }
  if (k === 'growB') { move(IS(-4, 13, 36), IS(-10, 0.5, -34), IS(-10, 0.5, -30), s[0], s[1], 54); punch(w('six'), w('six') + 6, 0.05); }
  if (k === 'vanish') { punch(w('four'), w('four') + 6, 0.05); arc(-1.0); }
  if (k === 'vanishB') { punch(w('vanished'), w('vanished') + 6, 0.08); punch(w('fast'), w('fast') + 4, 0.12); move(IS(1.8, 1.5, 11.5), IS(1.6, 0.8, -3), IS(2.2, 0.4, -4.2), w('fast') + 2, s[1] + 4, 40); }
  if (k === 'hunt') { punch(w('hunters'), w('hunters') + 5, 0.06); punch(w('nope'), w('nope') + 5, 0.12); kick(w('nope'), 0.06); }
  if (k === 'huntB') { arc(-0.8); punch(w('centuries'), w('centuries') + 6, 0.06); punch(w('late'), w('late') + 6, 0.06); }
  if (k === 'storm') { punch(w('backup'), w('backup') + 6, 0.1); arc(2.0); }
  if (k === 'stormB') { punch(w('disaster'), w('disaster') + 6, 0.08); punch(w('disease'), w('disease') + 6, 0.06); arc(0.8); }
  if (k === 'stormC') { punch(w('froze'), w('froze') + 6, 0.06); punch(w('ice'), w('ice') + 6, 0.06); arc(-0.8); }
  if (k === 'stormD') { shake(w('everyone'), w('everyone') + 16, 0.12); punch(w('everyone'), w('everyone') + 6, 0.1); arc(1.0); }
  if (k === 'loop1') { move(GZ(1.7, 1.45, 17), GZ(0.2, 7.5, -60), GZ(0.3, 2, 3), s[0], s[1] + 4, 52); punch(w('mammoths', 3), w('mammoths', 3) + 6, 0.04); }
  if (k === 'loop2') { const t = sm(s[0] - 10, NF - 1, f), h = H0 || (H0 = cam('hook', 0)); c = { ...c, p: lerp3(V.loop2.p, h.p, t), l: lerp3(V.loop2.l, h.l, t), fp: h.fp, fov: 54 + (h.fov - 54) * t }; }
  return c;
}
let CUTS = null, HARD = null;
export function camAt(f) {
  if (!CUTS) { HARD = new Set([B.not, B.no, B.they, B.one, B.anc]); CUTS = SH.slice(1).map((s) => s[0]).filter((g) => !HARD.has(g)); }
  const s = segAt(f), c = { ...cam(s[2], f) };
  for (const g of CUTS) { const d = f - g; if (d >= -6 && d < 6) { const k = d < 0 ? (d + 7) / 7 : (6 - d) / 7; c.fov *= d < 0 ? 1 - 0.3 * k * k : 1 + 0.26 * k * k; c.whip = true; } }
  c.fp = c.fp || c.l; c.focus = dist(c.p, c.fp); c.shadowAt = c.fp; return c;
}
let FL = null;
export function gradeAt(f) {
  const w = wf; /* at most a 3-frame flash: only on the three hardest hits */
  if (!FL) FL = [[w('fast'), 0.28, 3], [w('nope'), 0.18, 2], [w('everyone'), 0.28, 3]];
  let flash = 0; for (const [c, a, n] of FL) if (f >= c && f < c + n) flash = Math.max(flash, a * (1 - (f - c) / n));
  return { flash, look: 'office' };
}

// ---------- world state
export function worldAt(f, wd) {
  const k = segAt(f)[2], w = wf;
  for (const n of ['road', 'stadium', 'office', 'car']) if (wd[n]) wd[n].visible = false;
  wd.dc.visible = false; wd.curRoom = null; wd.rooms.show(wd, null);
  const M = wd.mm; if (!M) return;
  const relic = M.parts.il.relic;
  M.setGone(0); M.setHerd(0); M.setIce(0); M.setRain(0); M.setRelic(0); M.setBoat(-1); M.setFlash(0); relic.rotation.y = 0; relic.position.set(2.2, islH(2.2, -4.2), -4.2);
  if (k === 'grow') M.setHerd(8 + 120 * sm(w('held'), B.about2, f));
  if (k === 'growB') M.setHerd(128 + 172 * sm(B.about2, w('years', 1), f));
  if (k === 'vanish') M.setHerd(300);
  if (k === 'vanishB') { M.setHerd(300); M.setGone(sm(w('vanished'), we('fast') + 2, f)); M.setRelic(f >= w('fast') + 8); }
  if (k === 'hunt' || k === 'huntB') { M.setBoat(k === 'hunt' ? sm(B.hunt - 20, w('nope'), f) : 1); M.setRelic(1); relic.position.set(13.2, islH(13.2, -1.4), -1.4); relic.rotation.y = -0.6; }
  if (k === 'storm') M.setHerd(14);
  if (k === 'stormB') { M.setHerd(14); M.setFlash([w('disaster'), w('disease')].some((x) => f >= x && f < x + 3) ? 1 : 0); }
  if (k === 'stormC') { M.setHerd(14); M.setRain(sm(B.rain - 6, w('rain') + 4, f)); M.setIce(sm(w('froze') - 2, w('ice') + 6, f)); }
  if (k === 'stormD') { M.setHerd(14 * (1 - sm(w('take'), we('everyone'), f))); M.setRain(1); M.setIce(1); M.setFlash(f >= w('everyone') && f < w('everyone') + 3 ? 1 : 0); }
  const giza = k === 'hook' || k === 'hookB' || k === 'egypt' || k === 'loop1' || k === 'loop2';
  M.setPyr(0); M.setConst(0); M.setWeed(0);
  M.setDrag(!giza ? 0 : k === 'loop1' || k === 'loop2' ? 0 : sm(0, B.on + 40, f));
  M.setSea(k === 'strandB' ? sm(w('rising') - 2, w('siberia') + 8, f) : k === 'mainland' ? 1 : 0);
  M.setMainland(k === 'mainland' ? 1 - sm(w('mainland'), we('out') + 4, f) : 1);
}

// ---------- actors
const P = (f, o, seed, pos, opts = {}, extra = {}) => person(f, o, seed, pos, opts, extra);
const TUSK = (f, seed, pos, opts = {}, extra = {}) => person(f, 'TUSKY', seed, pos, { t: f, ...opts }, { s: 2.3, k: 1.5, ...extra });
const tr = (f, k) => { for (const t0 of trumps()[k] || []) if (f >= t0 - 4 && f < t0 + 30) return q(Math.min(1, (f - t0 + 4) / 6) * (f > t0 + 22 ? 1 - (f - t0 - 22) / 8 : 1), 0.1); return 0; };
const walkPh = (f, sp = 0.032) => q((((f * sp) % 1) + 1) % 1, 0.02);
const HERD8 = [[-3.6, -2.4, 1, 1, 0], [3.4, -3.0, 2, 0, 1], [-1.8, -6.5, 3, 1, 0], [2.2, -8.0, 4, 0, 1], [-5.8, -7.6, 5, 0, 0], [5.6, -6.2, 1, 1, 1], [0.4, -11, 2, 1, 0]];
// Giza cast: frame 0 and the loop tail share one pose (Tusky walks into x = -0.1 at NF, the frame-0 position)
function gizaCast(f, k, A) {
  const w = wf, loop = k === 'loop1' || k === 'loop2';
  const x = loop ? -0.1 - 0.011 * (NF - f) : -0.1 + 0.011 * Math.min(f, B.on), ph = loop ? walkPh(f - NF) : walkPh(f);
  A.push(TUSK(f, 7, GZg(x, 3), { expr: k === 'egypt' ? 'shock' : k === 'loop2' ? 'happy' : f < 30 || loop ? 'happy' : 'smile', walk: k === 'egypt' ? undefined : ph, trunk: tr(f, loop ? 'loop' : 'hook'), look: k === 'egypt' ? -1 : 0 }, { s: 1.9 }));
  const sh = k === 'egypt' || (k === 'hookB' && f >= w('built') - 4);
  A.push(P(f, 'MM_EGW1', 21, GZg(-0.8, -4.6), { expr: sh ? 'shock' : 'determined', view: '34L', prop: sh ? undefined : 'rope' }, { roll: sh ? 0 : -0.07 }));
  A.push(P(f, 'MM_EGW2', 22, GZg(0.6, -5.4), { expr: sh ? 'surprised' : 'determined', view: '34L', prop: sh ? undefined : 'rope' }, { roll: sh ? 0 : -0.07 }));
  A.push(P(f, 'MM_EGW3', 23, GZg(-6.4, -3.0), { expr: sh ? 'shock' : 'smile', view: '34R', point: sh ? 1 : undefined }));
  A.push(P(f, 'MM_BOSS', 24, GZg(5.4, -2.6), { expr: k === 'egypt' ? 'nervous' : sh ? 'shock' : 'proud', view: '34L', prop: 'rod', point: k === 'egypt' ? 1 : undefined }, { s: 1.05 }));
}
export function actorsAt(f) {
  const s = segAt(f), k = s[2], A = [], w = wf;
  if (k === 'hook' || k === 'hookB' || k === 'egypt' || k === 'loop1' || k === 'loop2') gizaCast(f, k, A);
  if (k === 'few') { A.push(TUSK(f, 7, ISg(0.3, 2.5), { expr: f < w('few') ? 'worried' : 'surprised', look: Math.sin(f * 0.12) > 0 ? 1 : -1 }));
    A.push(TUSK(f, 31, ISg(-3.0, -1.4), { herd: 2, kid: true, flip: true, expr: 'worried' }, { s: 2.2 })); A.push(TUSK(f, 30, ISg(3.4, -3.0), { herd: 1, expr: 'surprised' }, { s: 2.2 })); }
  if (k === 'eight' || k === 'eightB') { const n = k === 'eightB' ? 8 : Math.min(8, 1 + Math.floor(Math.max(0, f - w('herd')) / 3));
    A.push(TUSK(f, 7, ISg(0.3, 2.5), { expr: f < w('eight') ? 'smile' : 'proud', chew: f < w('herd') ? 1 : 0 }));
    HERD8.forEach(([x, z, hv, fl, kid], i) => { if (i + 2 > n) return; A.push(TUSK(f, 30 + i, ISg(x, z), { herd: hv, flip: !!fl, kid: !!kid, expr: f >= w('eight') && i % 2 ? 'happy' : 'smile', chew: i % 3 === 0 ? 1 : 0 }, { s: 2.2 })); }); }
  if (k === 'grow') { A.push(TUSK(f, 7, ISg(-1.2, 4.5), { expr: f < w('held') ? 'determined' : 'proud', trunk: tr(f, 'grow') }));
    A.push(TUSK(f, 31, ISg(-3.2, 1.2), { herd: 2, kid: true, flip: true, expr: 'happy' }, { s: 2.2 })); }
  if (k === 'vanish') A.push(TUSK(f, 7, ISg(0.9, 4.0), { expr: 'smile' }));
  if (k === 'vanishB') { const g0 = w('fast'), fd = sm(g0 - 4, g0 + 8, f);
    if (fd < 1) A.push(TUSK(f, 7, ISg(0.9, 4.0), { expr: f < w('vanished') ? 'smile' : 'worried', look: f > w('vanished') ? (Math.sin(f * 0.15) > 0 ? 1 : -1) : 0, fade: q(fd, 0.1) })); }
  if (k === 'hunt' || k === 'huntB') { const land = w('hunters') + 4, wk = (i) => sm(land + i * 6, land + 40 + i * 6, f);
    A.push(P(f, 'MM_HUNT1', 41, ISg(18.4 - 2.0 * wk(0), -2.0), { expr: f < w('nope') ? 'surprised' : f < w('late') ? 'thoughtful' : 'sad', view: '34R', prop: 'spear' }));
    A.push(P(f, 'MM_HUNT2', 42, ISg(18.9 - 1.8 * wk(1), -4.0), { expr: f < w('nope') ? 'smile' : 'shock', view: '34R', point: f > w('people') ? 1 : undefined })); }
  if (k === 'storm' || k === 'stormB' || k === 'stormC' || k === 'stormD') { const cold = f >= w('froze'), gone = k === 'stormD' ? sm(w('take'), we('everyone') + 4, f) : 0;
    A.push(TUSK(f, 7, ISg(0.3, 1.6), { expr: f < w('backup') ? 'worried' : f < w('rain') ? 'sad' : 'cold', snow: 0.6, ice: cold ? q(sm(w('froze'), w('ice') + 8, f), 0.1) : 0, stomp: cold && f < w('could') ? q(Math.max(0, Math.sin((f - w('froze')) * 0.35)), 0.1) : 0, fade: q(gone, 0.1) }));
    if (gone < 0.6) { A.push(TUSK(f, 33, ISg(-3.8, -2.4), { herd: 3, flip: true, expr: f < w('rain') ? 'worried' : 'cold', snow: 0.8, ice: cold ? 0.7 : 0, fade: q(gone, 0.1) }, { s: 2.2 }));
      A.push(TUSK(f, 34, ISg(3.6, -4.4), { herd: 4, kid: true, expr: 'worried', snow: 0.5, ice: cold ? 0.7 : 0, fade: q(gone, 0.1) }, { s: 2.2 })); } }
  return A;
}

// ---------- effects
const ASP = 1080 / 1920; let CURF = 0;
function SB(k, x, y, z) { const c = cam(k, CURF), n = (v) => { const l = Math.hypot(...v); return v.map((u) => u / l); }, fw = n([c.l[0] - c.p[0], c.l[1] - c.p[1], c.l[2] - c.p[2]]), r = n([-fw[2], 0, fw[0]]), u = [r[1] * fw[2] - r[2] * fw[1], r[2] * fw[0] - r[0] * fw[2], r[0] * fw[1] - r[1] * fw[0]], t = Math.tan(c.fov * Math.PI / 360);
  return [0, 1, 2].map((i) => c.p[i] + fw[i] * z + r[i] * x * t * ASP * z + u[i] * y * t * z); }
const SWD = (k, w, z) => 2 * w * z * Math.tan(cam(k, CURF).fov * Math.PI / 360) * ASP;
const board = (f, f0, lines, pos, size, F2, f1 = 1e9) => { if (f > f0 && f < f1) F2.push({ fx: 'board', lines, pos, size: size * back(f0, f0 + 12, f) }); };
const sboard = (f, f0, lines, k, x, y, z, w, F2, f1) => board(f, f0, lines, SB(k, x, y, z), SWD(k, w, z), F2, f1);
const sburst = (f, f0, k, x, y, z, w, F2, col = '#fff3b0', n = 12) => { if (f >= f0 && f < f0 + n) F2.push({ fx: 'burst', t: (f - f0) / n, pos: SB(k, x, y, z * 1.1), size: SWD(k, w, z * 1.1), col, rays: 10 }); };
const stars = (f, f0, k, x, y, z, w, F2, per = 30) => { if (f >= f0) F2.push({ fx: 'stars', t: ((f - f0) / per) % 1, pos: SB(k, x, y, z), size: SWD(k, w, z) * back(f0, f0 + 10, f) }); };
const qmark = (f, f0, k, x, y, z, w, F2, f1 = 1e9) => { if (f >= f0 && f < f1) F2.push({ fx: 'qmark', pos: SB(k, x, y, z), size: SWD(k, w, z) * back(f0, f0 + 8, f) }); };
const stamp = (f, f0, lines, k, x, y, z, w, F2, f1 = 1e9) => { if (f > f0 && f < f1) { const t = Math.min(1, (f - f0) / 5); F2.push({ fx: 'rstamp', lines, pos: SB(k, x, y, z), size: SWD(k, w, z) * (1.6 - 0.6 * t * t), op: Math.min(1, t * 2) }); } };
const wpuff = (f, f0, pos, size, F2, n = 16, tint) => { if (f >= f0 && f < f0 + n) F2.push({ fx: 'puff', t: (f - f0) / n, pos, size, tint }); };
// the twist card: fully up on frame 0 (readable with the sound off) and back, identical, on the loop's last frames
const CARD = ['MAMMOTHS WERE', 'STILL ALIVE WHEN', 'THIS WAS BUILT'];
const card = (f, f0, k, F2) => { if (f > f0) F2.push({ fx: 'hookcard', lines: CARD, hi: 1, pos: SB(k, 0.0, 0.5, 1.2), size: SWD(k, 0.88, 1.2) * back(f0, f0 + 10, f) }); };
export function fxAt(f) {
  const s = segAt(f), k = s[2], F2 = []; CURF = f; const w = wf;
  if (k === 'hook') { card(f, -20, 'hook', F2); sburst(f, w('alive'), 'hook', 0.0, 0.1, 3, 0.5, F2); }
  if (k === 'hookB') { sboard(f, w('great') - 2, ['THE GREAT', 'PYRAMID'], 'hookB', 0.0, 0.66, 3, 0.44, F2, w('built') - 2); stamp(f, w('built'), ['BEING BUILT!'], 'hookB', 0.0, 0.62, 3, 0.5, F2); }
  if (k === 'egypt') { stamp(f, w('not'), ['NOT IN EGYPT!'], 'egypt', 0.0, 0.62, 2.4, 0.5, F2); sburst(f, w('not'), 'egypt', 0.0, 0.1, 2.4, 0.5, F2); qmark(f, w('not') + 4, 'egypt', 0.35, 0.28, 2.4, 0.1, F2); }
  if (k === 'where') { stamp(f, w('wrangel'), ['WRANGEL ISLAND'], 'where', 0.0, 0.62, 0.6, 0.56, F2, w('arctic') - 1); sburst(f, w('wrangel'), 'where', 0.2, -0.1, 0.6, 0.5, F2);
    sboard(f, w('arctic'), ['IN THE ARCTIC'], 'where', 0.0, 0.66, 0.6, 0.5, F2); }
  if (k === 'strand') sboard(f, s[0] + 1, ['~10,000', 'YEARS AGO'], 'strand', 0.0, 0.66, 0.6, 0.42, F2);
  if (k === 'strandB') sboard(f, s[0] + 1, ['RISING SEAS', 'CUT IT OFF'], 'strandB', 0.0, 0.66, 0.6, 0.46, F2);
  if (k === 'few') { stamp(f, w('stranding'), ['STRANDED!'], 'few', 0.0, 0.62, 3, 0.44, F2); sburst(f, w('stranding'), 'few', 0.1, -0.1, 3, 0.45, F2); }
  if (k === 'eight') { sboard(f, s[0] + 1, ['THE WHOLE HERD', 'STARTED WITH...'], 'eight', 0.0, 0.66, 3, 0.52, F2);
    if (f >= w('herd')) { const n = Math.min(8, 1 + Math.floor((f - w('herd')) / 3)); F2.push({ fx: 'rstamp', lines: [String(n)], pos: SB('eight', 0.0, 0.3, 3), size: SWD('eight', 0.3, 3), op: 1 }); } }
  if (k === 'eightB') { stamp(f, w('eight') - 2, ['8 OR FEWER'], 'eightB', 0.0, 0.62, 3, 0.48, F2); sburst(f, w('eight'), 'eightB', 0.0, 0.62, 3, 0.4, F2); }
  if (k === 'mainland') { sboard(f, s[0] + 1, ['EVERYWHERE', 'ELSE...'], 'mainland', 0.0, 0.66, 0.6, 0.5, F2, w('died') - 1); stamp(f, w('died'), ['DIED OUT'], 'mainland', 0.0, 0.62, 0.6, 0.42, F2); }
  if (k === 'grow') { sboard(f, s[0] + 1, ['THIS HERD', 'HELD ON'], 'grow', 0.0, 0.66, 3, 0.46, F2); stars(f, w('held'), 'grow', 0.25, 0.25, 3, 0.4, F2, 24); }
  if (k === 'growB') { stamp(f, w('six') - 2, ['~6,000 YEARS'], 'growB', 0.0, 0.62, 3, 0.5, F2); sburst(f, w('six'), 'growB', 0.0, 0.62, 3, 0.45, F2); }
  if (k === 'vanish') sboard(f, s[0] + 1, ['~4,000', 'YEARS AGO'], 'vanish', 0.0, 0.66, 3, 0.4, F2);
  if (k === 'vanishB') { stamp(f, w('vanished'), ['VANISHED'], 'vanishB', 0.0, 0.62, 3, 0.44, F2, w('fast') - 1); stamp(f, w('fast'), ['FAST.'], 'vanishB', 0.0, 0.62, 3, 0.34, F2);
    for (const [d, x] of [[0, -0.3], [3, 0.2], [6, 0.0]]) wpuff(f, w('fast') - 4 + d, IS(0.9 + x * 4, 1.4, 4.0), 3.6, F2, 18, '#c8b8d8'); }
  if (k === 'hunt') { sboard(f, s[0] + 1, ['HUNTERS?'], 'hunt', 0.0, 0.68, 3, 0.36, F2, w('nope') - 1); stamp(f, w('nope'), ['NOPE'], 'hunt', 0.0, 0.62, 3, 0.32, F2); }
  if (k === 'huntB') { sboard(f, s[0] + 1, ['PEOPLE ARRIVED', 'CENTURIES LATER'], 'huntB', 0.0, 0.66, 3, 0.52, F2); qmark(f, w('late'), 'huntB', -0.3, 0.2, 3, 0.1, F2); }
  if (k === 'storm') { sboard(f, s[0] + 1, ['A SMALL ISLAND...'], 'storm', 0.0, 0.68, 3, 0.46, F2, w('backup') - 1); stamp(f, w('backup'), ['NO BACKUP'], 'storm', 0.0, 0.62, 3, 0.44, F2); }
  if (k === 'stormB') { stamp(f, w('disaster'), ['ONE DISASTER'], 'stormB', 0.0, 0.62, 2.4, 0.48, F2, w('disease') - 1); sboard(f, w('disease'), ['DISEASE?'], 'stormB', 0.0, 0.66, 2.4, 0.36, F2); }
  if (k === 'stormC') sboard(f, w('rain') - 1, ['FOOD FROZEN', 'UNDER ICE'], 'stormC', 0.0, 0.66, 2.4, 0.46, F2);
  if (k === 'stormD') stamp(f, w('everyone'), ['EVERYONE. GONE.'], 'stormD', 0.0, 0.62, 2.4, 0.54, F2);
  if (k === 'loop1') sboard(f, s[0] + 1, ['NEXT TIME', 'SOMEONE SAYS...'], 'loop1', 0.0, 0.66, 3, 0.46, F2);
  if (k === 'loop2') { stamp(f, s[0], ['"ANCIENT HISTORY"?'], 'loop2', 0.0, 0.62, 3, 0.56, F2, w('remember') - 1); card(f, w('remember') - 1, 'loop2', F2); }
  return F2;
}
