// [HV-story] "The first vending machine sold holy water" timeline (frames from hv_beats.js, generated from work/words.json).
// Sets: hv_sets.js (temple / alex / london / nyc / modern) through setAt. Pattern: story_velcro.js (slow push per shot, zoom-through
// whips on cuts, screen-pinned boards / stamps / bursts, punch-ins on beats). Hero object: Hero's bronze holy-water machine; the
// mechanism shots use the cutaway (front panel off): coin -> pan -> lever -> valve -> water, coin slides off, valve shuts.
// Frame 0 = the payoff (the machine pouring holy water into the basin + the twist card); the last shot pushes back into that exact
// framing so "...before snacks, before soda," loops into "The first vending machine sold holy water."
import * as S from './story.js';
import { B, NF as NF0 } from './hv_beats.js';
import { MACH } from './hv_sets.js';
const { sm, eo, back, add3, dist, q, person } = S;

// [f0, f1, camera id, set mood, actors/world id (defaults to the camera id)]
const SH = [
  [0, B.about, 'hook', 'temple'],                       // The first vending machine sold holy water.
  [B.about, B.around, 'ago', 'temple'],                 // About two thousand years ago.
  [B.around, B.hero, 'pharos', 'alex'],                 // Around the first century,
  [B.hero, B.greek, 'hero', 'alex'],                    // Hero of Alexandria,
  [B.greek, B.described, 'greek', 'alex', 'hero'],      // a Greek engineer in Roman Egypt,
  [B.described, B.drop, 'book', 'alex', 'hero'],        // described it in his book, Pneumatica.
  [B.drop, B.lands, 'drop', 'temple'],                  // Drop a coin in the slot.
  [B.lands, B.tiltsh, 'lands', 'templeCut'],            // It lands on a small pan.
  [B.tiltsh, B.valvesh, 'tilt', 'templeCut', 'lands'],  // The pan tilts a lever,
  [B.valvesh, B.pour, 'valve', 'templeCut', 'lands'],   // the lever opens a valve,
  [B.pour, B.measured, 'pour', 'temple'],               // and out pours
  [B.measured, B.then, 'splash', 'temple', 'pour'],     // a measured splash of water.
  [B.then, B.shut, 'slide', 'templeCut', 'lands'],      // Then the coin slides off,
  [B.shut, B.it2, 'shut', 'templeCut', 'lands'],        // and the valve shuts.
  [B.it2, B.we, 'temples', 'temple'],                   // It was reportedly meant for temples.
  [B.we, B.modern, 'desc', 'alex'],                     // We only have his description, not the machine.
  [B.modern, B.eighteen, 'time', 'alex'],               // Modern vending took
  [B.eighteen, B.postcards, 'time2', 'alex', 'time'],   // eighteen centuries more:
  [B.postcards, B.then2, 'london', 'london'],           // postcards in 1880s London,
  [B.then2, B.elevated, 'gum', 'nyc'],                  // then gum on New York's
  [B.elevated, B.y1888, 'el', 'nyc', 'gum'],            // elevated train platforms
  [B.y1888, B.before, 'y1888', 'nyc', 'gum'],           // in 1888,
  [B.before, B.before2, 'modern', 'modern'],            // before snacks,
  [B.before2, NF0, 'hook2', 'temple', 'hook'],          // before soda, (loops back to frame 0)
];
export const NF = NF0;
const segAt = (f) => SH.find((s) => f >= s[0] && f < s[1]) || SH[SH.length - 1];
const actOf = (s) => s[4] || s[2];
export function shotAt(f) { const s = segAt(f); return { id: SH.indexOf(s) + 1, f0: s[0], f1: s[1], light: 'day', kind: actOf(s) }; }
export const roomAt = () => null;
export const lightFor = () => S.LIGHTS_.office;
export const TALKER = {};
export const setAt = (f) => ['hv', segAt(f)[3]];
export const SHOTS = SH;

// ---------- places (set-local -> world)
const O = { temple: [-176000, 0, 0], alex: [-176000, 0, 800], london: [-178500, 0, 0], nyc: [-178500, 0, 800], modern: [-178500, 0, 1600] };
const at = (o) => (x, y, z) => [x + o[0], y + o[1], z + o[2]];
const TP = at(O.temple), AL = at(O.alex), LD = at(O.london), NY = at(O.nyc), MD = at(O.modern);

// ---------- cameras
const C = (p, l, fov, cInf, fp) => ({ p, l, fov, cInf, fp: fp || l });
const V = {
  hook: C(TP(1.45, 1.5, 3.9), TP(0.4, 1.12, 0), 40, 1.3, TP(0.4, 1.1, 0)),
  ago: C(TP(0.3, 4.3, 8.0), TP(0, 1.7, -3), 48, 0.8, TP(0, 1.2, 0)),
  pharos: C(AL(-2.0, 1.55, 1.8), AL(70, 18, -150), 44, 0.5, AL(0.6, 1.2, -2.3)),
  hero: C(AL(0.45, 1.6, 2.6), AL(0.05, 1.32, -1.4), 38, 1.4, AL(0.05, 1.3, -1.4)),
  greek: C(AL(-1.6, 1.6, 1.9), AL(-0.1, 1.32, -1.3), 40, 1.4, AL(0.0, 1.4, -1.4)),
  book: C(AL(0.3, 1.95, 0.75), AL(0.15, 0.9, -0.13), 40, 1.8, AL(0.15, 0.9, -0.13)),
  drop: C(TP(0.3, 2.12, 0.95), TP(-0.2, 1.74, 0), 38, 1.8, TP(-0.22, 1.78, 0)),
  lands: C(TP(-0.06, 1.78, 1.2), TP(-0.14, 1.44, 0), 40, 1.6, TP(-0.18, 1.5, 0)),
  tilt: C(TP(0.12, 1.36, 1.35), TP(0.0, 1.33, 0), 40, 1.6, TP(0.0, 1.4, 0)),
  valve: C(TP(0.36, 1.08, 1.05), TP(0.16, 1.02, 0), 40, 1.7, TP(0.13, 0.98, 0)),
  pour: C(TP(1.15, 1.02, 1.15), TP(0.52, 0.78, 0), 38, 1.6, TP(0.55, 0.75, 0)),
  splash: C(TP(1.05, 1.0, 1.05), TP(0.5, 0.7, 0), 36, 1.6, TP(0.56, 0.66, 0)),
  slide: C(TP(-0.05, 1.36, 1.35), TP(-0.15, 1.3, 0), 40, 1.6, TP(-0.2, 1.4, 0)),
  shut: C(TP(0.3, 1.25, 1.55), TP(0.12, 1.2, 0), 44, 1.5, TP(0.12, 1.2, 0)),
  temples: C(TP(-1.3, 1.65, 4.4), TP(1.1, 1.15, -0.8), 46, 1.0, TP(0.8, 1.0, -0.4)),
  desc: C(AL(0.75, 1.85, 1.0), AL(-0.05, 1.05, -0.45), 42, 1.5, AL(0.1, 0.95, -0.2)),
  time: C(AL(-2.1, 1.45, 2.2), AL(70, 18, -150), 46, 0.5, AL(0.6, 1.2, -2.3)),
  time2: C(AL(2.0, 1.7, 2.4), AL(-1.0, 1.3, -2.4), 46, 0.8, AL(0, 1, -0.6)),
  london: C(LD(-0.35, 1.5, 3.0), LD(-0.3, 1.2, -1.8), 42, 1.2, LD(-0.3, 1.1, -1.7)),
  gum: C(NY(1.55, 1.5, 3.4), NY(0.55, 1.28, 1.4), 38, 1.4, NY(0.55, 1.2, 1.4)),
  el: C(NY(3.2, 1.9, 5.4), NY(-1.0, 1.3, -2.6), 50, 0.8, NY(0.4, 1.1, 0.8)),
  y1888: C(NY(-0.5, 1.45, 3.9), NY(0.35, 1.25, 1.4), 40, 1.3, NY(0.3, 1.2, 1.5)),
  modern: C(MD(0.9, 1.35, 1.3), MD(-0.15, 1.1, -2.1), 44, 1.2, MD(-0.15, 1.1, -2.1)),
};
const push = (v, k, f0, f1, f) => { const t = sm(f0, f1, f); const d = [v.l[0] - v.p[0], v.l[1] - v.p[1], v.l[2] - v.p[2]], L = Math.hypot(...d), kk = Math.sign(k) * Math.min(Math.abs(k) * L, 1.6) / L; return { ...v, p: add3(v.p, d.map((x) => x * kk * t)) }; };
const PUSH = { hook: 0.1, hook2: 0, ago: 0.1, pharos: 0.06, hero: 0.1, greek: 0.12, book: 0.14, drop: 0.12, lands: 0.1, tilt: 0.1, valve: 0.12, pour: 0.1, splash: 0.12, slide: 0.1, shut: 0.1, temples: 0.1, desc: 0.12, time: 0.08, time2: 0.1, london: 0.1, gum: 0.1, el: 0.06, y1888: 0.12, modern: 0.12 };
const lerp3 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
function cam(k, f) {
  const s = segAt(f); let c = push(V[k] || V.hook, PUSH[k] ?? 0.08, s[0], s[1], f);
  const punch = (f0, f1, a) => { const t = eo(f0, f1, f); c = { ...c, fov: c.fov * (1 - a * t) }; };
  const kick = (f0, a) => { const t = Math.sin(Math.PI * Math.min(1, Math.max(0, (f - f0) / 6))) * a; c = { ...c, l: add3(c.l, [0, t, 0]) }; };
  const shake = (f0, f1, a) => { if (f < f0 || f > f1) return; const k2 = a * (1 - (f - f0) / (f1 - f0)); c = { ...c, l: add3(c.l, [Math.sin(f * 2.3) * k2, Math.cos(f * 3.1) * k2, 0]) }; };
  const look = (d, f0, f1, fd) => { const t = sm(f0, f1, f); c = { ...c, l: add3(c.l, d.map((x) => x * t)), fp: add3(c.fp, (fd || d).map((x) => x * t)) }; };
  const move = (p, l, f0, f1, fov, fp) => { const t = sm(f0, f1, f); c = { ...c, p: lerp3(c.p, p, t), l: lerp3(c.l, l, t), fp: lerp3(c.fp, fp || l, t), fov: fov ? c.fov + (fov - c.fov) * t : c.fov }; };
  if (k === 'hook') { punch(B.holy, B.holy + 6, 0.08); kick(B.holy, 0.03); punch(B.water0, B.water0 + 6, 0.06); }
  if (k === 'hook2') { /* push from a wider pre-roll into the exact frame-0 framing (V.hook, no push) on the last frame */ const t = sm(s[0], s[1] - 1, f); c = { ...V.hook, p: lerp3(add3(V.hook.p, [0.5, 0.35, 1.1]), V.hook.p, t), l: lerp3(add3(V.hook.l, [0.15, 0.1, 0]), V.hook.l, t), fov: V.hook.fov * (1.12 - 0.12 * t) }; punch(B.soda, B.soda + 6, 0.0); }
  if (k === 'ago') { move(TP(0.5, 2.1, 5.2), TP(0.2, 1.3, -1), s[0], s[1], 44, TP(0.2, 1.1, 0)); punch(B.two, B.two + 6, 0.06); punch(B.ago, B.ago + 6, 0.08); }
  if (k === 'pharos') { c = { ...c, p: add3(c.p, [0.5 * sm(s[0], s[1], f), 0.15 * sm(s[0], s[1], f), 0]) }; punch(B.century, B.century + 6, 0.1); kick(B.century, 0.6); }
  if (k === 'hero') { punch(B.hero, B.hero + 6, 0.06); punch(B.alexandria, B.alexandria + 6, 0.08); }
  if (k === 'greek') { c = { ...c, p: add3(c.p, [0.6 * sm(s[0], s[1], f), 0, -0.3 * sm(s[0], s[1], f)]) }; punch(B.engineer, B.engineer + 6, 0.06); look([0.5, 0.0, 0], B.roman - 4, B.egypt + 2, [0.5, 0, 0]); punch(B.egypt, B.egypt + 6, 0.08); }
  if (k === 'book') { punch(B.book, B.book + 6, 0.06); punch(B.pneumatica, B.pneumatica + 8, 0.14); kick(B.pneumatica, 0.02); }
  if (k === 'drop') { punch(B.coin, B.coin + 6, 0.06); punch(B.slot, B.slot + 6, 0.12); kick(B.slot + 2, 0.02); }
  if (k === 'lands') { punch(B.pan, B.pan + 5, 0.12); shake(B.pan, B.pan + 8, 0.006); }
  if (k === 'tilt') { punch(B.tilts, B.tilts + 6, 0.06); look([0.06, -0.02, 0], B.tilts, B.lever + 8, [0.06, -0.02, 0]); punch(B.lever, B.lever + 6, 0.06); }
  if (k === 'valve') { punch(B.opens, B.opens + 6, 0.08); punch(B.valve, B.valve + 6, 0.12); kick(B.valve, 0.01); }
  if (k === 'pour') { punch(B.pours, B.pours + 6, 0.1); look([0, -0.05, 0], B.pours, s[1], [0, -0.05, 0]); }
  if (k === 'splash') { punch(B.splash, B.splash + 6, 0.12); shake(B.splash + 2, B.splash + 10, 0.005); punch(B.water1, B.water1 + 6, 0.06); }
  if (k === 'slide') { punch(B.slides, B.slides + 6, 0.08); look([-0.02, -0.45, 0], B.off - 2, B.off + 12, [-0.02, -0.6, 0]); punch(B.off + 10, B.off + 16, 0.08); }
  if (k === 'shut') { punch(B.valve2, B.valve2 + 6, 0.08); punch(B.shuts, B.shuts + 5, 0.14); kick(B.shuts, 0.015); shake(B.shuts + 1, B.shuts + 8, 0.006); }
  if (k === 'temples') { c = { ...c, p: add3(c.p, [0.8 * sm(s[0], s[1], f), 0, 0]) }; punch(B.reportedly, B.reportedly + 6, 0.05); punch(B.temples, B.temples + 6, 0.1); }
  if (k === 'desc') { punch(B.description, B.description + 6, 0.08); punch(B.not, B.not + 6, 0.1); kick(B.machine2, 0.02); }
  if (k === 'time') { punch(B.took, B.took + 10, 0.08); }
  if (k === 'time2') { punch(B.centuries, B.centuries + 6, 0.06); punch(B.more, B.more + 6, 0.08); }
  if (k === 'london') { punch(B.eighties, B.eighties + 6, 0.06); punch(B.london, B.london + 6, 0.1); kick(B.london, 0.03); }
  if (k === 'gum') { punch(B.gum, B.gum + 6, 0.1); punch(B.new, B.new + 6, 0.06); }
  if (k === 'el') { shake(B.train, B.y1888, 0.02); punch(B.train, B.train + 6, 0.06); }
  if (k === 'y1888') { punch(B.y1888, B.y1888 + 6, 0.14); kick(B.y1888, 0.03); }
  if (k === 'modern') { punch(B.snacks, B.snacks + 6, 0.1); }
  return c;
}
const HARD = new Set([B.tiltsh, B.valvesh, B.measured, B.shut, B.eighteen, B.y1888, B.greek]);  /* same-set angle changes: hard cuts */
const CUTS = SH.slice(1).map((s) => s[0]).filter((g) => !HARD.has(g));
export function camAt(f) {
  const s = segAt(f), c = { ...cam(s[2], f) };
  for (const g of CUTS) { const d = f - g; if (d >= -4 && d < 4) { const k = d < 0 ? (d + 5) / 5 : (4 - d) / 5; c.fov *= d < 0 ? 1 - 0.3 * k * k : 1 + 0.26 * k * k; c.whip = true; } }
  c.fp = c.fp || c.l; c.focus = dist(c.p, c.fp); c.shadowAt = c.fp; return c;
}
export function gradeAt(f) {
  // no long white flashes: a 2-frame pop on the big beats only
  let flash = 0;
  for (const [c, a] of [[B.holy, 0.12], [B.pan, 0.1], [B.valve, 0.1], [B.shuts, 0.1], [B.y1888, 0.12]]) if (f >= c && f < c + 2) flash = Math.max(flash, a * (1 - (f - c) / 2));
  return { flash, look: 'office' };
}

// ---------- machine state per frame
function mech(f) { const k = actOf(segAt(f));
  if (k === 'hook') return { tilt: 1, head: 1, tail: 0, coin: null };
  if (k === 'drop') { const t = sm(B.coin - 6, B.slot + 6, f); return { tilt: 0, head: 0, tail: 0, coin: t < 1 ? { top: [MACH.SLOT[0], 1.92 - 0.12 * t * t] } : null }; }
  if (k === 'lands') { // lands / tilt / valve / slide / shut: one continuous mechanism timeline in the cutaway
    const fall = sm(B.lands + 2, B.pan - 1, f), bounce = f >= B.pan - 1 && f < B.pan + 6 ? 0.02 * Math.sin(Math.PI * (f - B.pan + 1) / 7) : 0;
    const tilt = Math.min(0.62 * sm(B.tilts - 3, B.lever + 4, f) + 0.38 * sm(B.opens - 2, B.valve + 4, f), 1 - sm(B.shut, B.valve2 + 6, f));
    const slide = sm(B.slides - 2, B.off + 12, f);
    const head = sm(B.valve + 2, B.valve + 10, f), tail = sm(B.shuts - 2, B.shuts + 10, f);
    const coin = f < B.lands + 2 ? null : f < B.then ? { fall: Math.max(0, fall - bounce * 4) } : { slide };
    return { cut: 1, tilt, coin, head, tail: f >= B.shut ? tail : 0, level: sm(B.valve, B.shuts, f) }; }
  if (k === 'pour') { const head = sm(B.pour + 1, B.pours + 8, f); return { tilt: 1, head, tail: 0, coin: null, fill: 0.2 + 0.8 * sm(B.pours, B.water1 + 10, f) }; }
  if (k === 'temples') return { tilt: 0, head: 0, tail: 0 };
  return { tilt: 0 };
}
export function worldAt(f, w) {
  const k = actOf(segAt(f));
  for (const n of ['road', 'stadium', 'office', 'car']) if (w[n]) w[n].visible = false;
  w.dc.visible = false; w.curRoom = null; w.rooms.show(w, null);
  const H = w.hv; if (!H) return;
  H.setMech(mech(f));
  H.setSky(k === 'time' && f >= B.took);
  H.setCard(k === 'london' ? sm(B.eighties, B.london + 4, f) : 0);
  H.setGum(k === 'gum' && f >= B.gum + 4 && f < B.y1888 ? sm(B.gum + 4, B.gum + 12, f) : 0);
  H.setTrain(k === 'gum' ? -46 + 70 * sm(B.elevated - 2, B.y1888 + 4, f) : -60);
}

// ---------- actors
const P = (f, o, seed, pos, opts = {}, extra = {}) => person(f, o, seed, pos, opts, extra);
const wav = (f, i = 0, a = 0.4) => q(0.55 + a * Math.sin(f * 0.42 + i), 0.1);
export function actorsAt(f) {
  const s = segAt(f), k = actOf(s), A = [];
  if (k === 'hook' || k === 'pour' || k === 'temples') { const late = k === 'temples';
    A.push(P(f, 'HV_W1', 31, TP(1.08, 0, 0.32), { expr: k === 'pour' && f < B.measured ? 'surprised' : 'happy', view: '34L', reach: late ? undefined : 1 }));
    A.push(P(f, 'HV_PRIEST', 32, TP(-0.95, 0, -0.55), { expr: 'calm', view: '34R' }));
    A.push(P(f, 'HV_W2', 33, TP(1.75, 0, -0.35), { expr: late ? 'smile' : 'excited', view: '34L', prop: 'coin' }));
    A.push(P(f, 'HV_W3', 34, TP(2.25, 0, -0.75), { expr: 'excited', view: '34L', cheer: late ? wav(f, 2) : undefined }, { s: 0.78 }));
    if (late) { A.push(P(f, 'HV_W1', 35, TP(2.75, 0, -1.2), { expr: 'smile', view: '34L', prop: 'bowl' })); A.push(P(f, 'HV_W2', 36, TP(3.3, 0, -1.7), { expr: 'happy', view: '34L' })); } }
  if (k === 'ago') { A.push(P(f, 'HV_PRIEST', 32, TP(-0.95, 0, -0.55), { expr: 'calm', view: '34R' })); A.push(P(f, 'HV_W1', 31, TP(1.08, 0, 0.32), { expr: 'happy', view: '34L' })); A.push(P(f, 'HV_W2', 33, TP(1.75, 0, -0.35), { expr: 'smile', view: '34L' })); }
  if (k === 'drop') A.push(P(f, 'HV_W2', 33, TP(0.25, 0, 0.62), { expr: 'excited', view: '34L' }, { s: 1.0 }));
  if (k === 'pharos') A.push(P(f, 'HV_HERO', 21, AL(-0.2, 0, -2.3), { expr: 'dreamy', view: 'back' }));
  if (k === 'hero') { A.push(P(f, 'HV_HERO', 21, AL(0.05, 0, -1.45), { expr: f < B.greek ? (f < B.alexandria ? 'smile' : 'proud') : f < B.described ? 'excited' : 'thoughtful', view: s[2] === 'greek' ? '34R' : 'front', prop: s[2] === 'book' ? 'scroll' : undefined, point: s[2] === 'greek' && f >= B.roman ? 1 : undefined })); }
  if (k === 'desc') A.push(P(f, 'HV_HERO', 21, AL(-0.5, 0, -1.35), { expr: f < B.not ? 'thoughtful' : 'nervous', view: '34R' }));
  if (k === 'time' && f < B.took) A.push(P(f, 'HV_HERO', 21, AL(-0.2, 0, -2.3), { expr: 'dreamy', view: 'back' }));
  if (k === 'london') { const t = sm(B.postcards - 6, B.eighties, f);
    A.push(P(f, 'HV_GENT', 41, LD(0.15 - 0.12 * t, 0, -1.7), { expr: f < B.london ? 'thoughtful' : 'excited', view: '34L', prop: f >= B.london + 6 ? 'postcard' : 'coin' }));
    A.push(P(f, 'HV_LADY', 42, LD(-3.9, 0.02, -2.0), { expr: 'smile', mode: 'sit' })); A.push(P(f, 'HV_NEWSKID', 43, LD(1.6, 0, -0.6), { expr: 'happy', view: '34L' }, { s: 0.8 })); }
  if (k === 'gum') { const sh = s[2];
    A.push(P(f, 'HV_NYMAN', 51, NY(0.05, 0, 1.55), { expr: f < B.gum + 4 ? 'smile' : 'excited', view: sh === 'y1888' ? '34R' : '34R', prop: f >= B.y1888 ? 'gumstick' : undefined, cheer: sh === 'y1888' && f >= B.y1888 + 6 ? wav(f, 0) : undefined }));
    A.push(P(f, 'HV_NEWSKID', 52, NY(1.35, 0, 1.75), { expr: f < B.elevated ? 'happy' : sh === 'el' ? 'surprised' : 'laugh', view: '34L' }, { s: 0.8 }));
    if (sh !== 'y1888') A.push(P(f, 'HV_LADY', 53, NY(-2.6, 0, 0.9), { expr: sh === 'el' ? 'surprised' : 'smile', view: '34R' })); }
  if (k === 'modern') A.push(P(f, 'HV_KID', 61, MD(0.75, 0, -1.4), { expr: f < B.snacks ? 'surprised' : 'excited', view: '34L' }, { s: 0.82 }));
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
const stamp = (f, f0, lines, k, x, y, z, w, F2, f1 = 1e9) => { if (f > f0 && f < f1) { const t = Math.min(1, (f - f0) / 5); F2.push({ fx: 'rstamp', lines, pos: SB(k, x, y, z), size: SWD(k, w, z) * (1.6 - 0.6 * t * t), op: Math.min(1, t * 2) }); } };
// the frame-0 twist card (also replayed at the end of the loop): board + red HOLY WATER stamp, full size at once
const hookCard = (F2) => { F2.push({ fx: 'board', lines: ['THE FIRST VENDING', 'MACHINE SOLD...'], pos: SB(0, 0.0, 0.66, 2), size: SWD(0, 0.64, 2) }); F2.push({ fx: 'rstamp', lines: ['HOLY WATER'], pos: SB(0, 0.0, 0.33, 2), size: SWD(0, 0.5, 2), op: 1 }); };
export function fxAt(f) {
  const s = segAt(f), k = s[2], F2 = []; CURF = f; CURK = k;
  if (k === 'hook') { if (f < B.about - 3) hookCard(F2); sburst(f, B.holy, 'hook', 0.1, -0.1, 2, 0.5, F2, '#bfe8ff'); }
  if (k === 'hook2') { if (f >= B.endSoda - 2) hookCard(F2); }
  if (k === 'ago') { stamp(f, B.two - 2, ['2,000 YEARS', 'AGO'], 'ago', 0.0, 0.62, 3, 0.5, F2); sburst(f, B.ago, 'ago', 0, 0.1, 3, 0.5, F2); }
  if (k === 'pharos') { stamp(f, B.century - 3, ['1st CENTURY AD'], 'pharos', 0.0, 0.64, 3, 0.56, F2); sboard(f, s[0] + 4, ['ALEXANDRIA'], 'pharos', 0.0, 0.3, 3, 0.4, F2); }
  if (k === 'hero') sboard(f, B.hero - 2, ['HERO OF', 'ALEXANDRIA'], 'hero', 0.0, 0.66, 2.4, 0.5, F2);
  if (k === 'greek') { sboard(f, B.greek, ['GREEK ENGINEER'], 'greek', 0.0, 0.66, 2.4, 0.5, F2, B.roman - 2); stamp(f, B.roman - 2, ['ROMAN EGYPT'], 'greek', 0.0, 0.64, 2.4, 0.5, F2); }
  if (k === 'book') { sboard(f, B.book - 2, ['HIS BOOK...'], 'book', 0.0, 0.66, 1.4, 0.4, F2, B.pneumatica - 1); stamp(f, B.pneumatica - 1, ['PNEUMATICA'], 'book', 0.0, 0.64, 1.4, 0.52, F2); sburst(f, B.pneumatica, 'book', 0, 0.1, 1.4, 0.5, F2); }
  if (k === 'drop') { sboard(f, B.drop, ['DROP A COIN'], 'drop', 0.0, 0.66, 0.6, 0.44, F2); sburst(f, B.slot + 2, 'drop', 0.0, -0.05, 1.2, 0.3, F2); }
  if (k === 'lands') { stamp(f, B.pan - 1, ['PAN'], 'lands', 0.0, 0.64, 0.6, 0.3, F2); sburst(f, B.pan, 'lands', 0.0, 0.0, 1.0, 0.3, F2); }
  if (k === 'tilt') { stamp(f, B.tilts, ['TILT!'], 'tilt', 0.0, 0.64, 0.6, 0.3, F2, B.lever - 1); sboard(f, B.lever - 1, ['LEVER'], 'tilt', 0.0, 0.66, 0.6, 0.32, F2); }
  if (k === 'valve') { stamp(f, B.valve - 1, ['VALVE OPENS'], 'valve', 0.0, 0.64, 0.6, 0.46, F2); sburst(f, B.valve, 'valve', 0.05, 0.0, 1.0, 0.3, F2, '#bfe8ff'); }
  if (k === 'pour') { stamp(f, B.pours - 2, ['SPLOOSH!'], 'pour', 0.0, 0.64, 1.4, 0.4, F2); }
  if (k === 'splash') { sboard(f, B.measured - 1, ['A MEASURED', 'SPLASH'], 'splash', 0.0, 0.66, 0.6, 0.46, F2); sburst(f, B.splash, 'splash', 0.0, -0.2, 1.0, 0.4, F2, '#bfe8ff'); }
  if (k === 'slide') { sboard(f, B.slides - 2, ['COIN SLIDES OFF'], 'slide', 0.0, 0.66, 0.6, 0.5, F2, B.off + 14); stamp(f, B.off + 14, ['CLINK!'], 'slide', 0.0, 0.64, 0.6, 0.32, F2); }
  if (k === 'shut') { stamp(f, B.shuts - 1, ['SHUT!'], 'shut', 0.0, 0.64, 0.6, 0.32, F2); }
  if (k === 'temples') { sboard(f, B.reportedly - 2, ['MEANT FOR TEMPLES', '(REPORTEDLY)'], 'temples', 0.0, 0.66, 3, 0.6, F2); }
  if (k === 'desc') { sboard(f, B.we, ['ONLY HIS', 'DESCRIPTION'], 'desc', 0.0, 0.66, 1.4, 0.5, F2, B.not - 2); stamp(f, B.not - 2, ['NO MACHINE', 'FOUND'], 'desc', 0.0, 0.64, 1.4, 0.48, F2); }
  if (k === 'time') { sboard(f, B.modern, ['MODERN VENDING?'], 'time', 0.0, 0.66, 3, 0.52, F2); }
  if (k === 'time2') { const n = Math.round(18 * sm(B.eighteen - 4, B.more - 2, f)) * 100; sboard(f, B.eighteen - 4, ['+' + n.toLocaleString('en-US') + ' YEARS'], 'time2', 0.0, 0.66, 3, 0.5, F2, B.more + 2); if (f >= B.more + 2) stamp(f, B.more + 2, ['18 CENTURIES', 'LATER'], 'time2', 0.0, 0.64, 3, 0.5, F2); }
  if (k === 'london') { sboard(f, B.postcards - 2, ['POSTCARDS'], 'london', 0.0, 0.66, 3, 0.42, F2, B.eighties); stamp(f, B.eighties, ['LONDON, 1880s'], 'london', 0.0, 0.64, 3, 0.5, F2); }
  if (k === 'gum') { sboard(f, B.gum - 2, ['GUM!'], 'gum', 0.0, 0.66, 1.8, 0.3, F2, B.new); stamp(f, B.new, ['NEW YORK'], 'gum', 0.0, 0.64, 1.8, 0.42, F2); }
  if (k === 'el') { sboard(f, B.elevated, ['ELEVATED TRAIN', 'PLATFORMS'], 'el', 0.0, 0.66, 3, 0.56, F2); }
  if (k === 'y1888') { stamp(f, B.y1888, ['1888'], 'y1888', 0.0, 0.64, 1.8, 0.36, F2); sburst(f, B.y1888, 'y1888', 0.0, 0.1, 1.8, 0.5, F2); }
  if (k === 'modern') { sboard(f, B.before, ['BEFORE SNACKS...'], 'modern', 0.0, 0.66, 2, 0.5, F2); }
  if (k === 'hook2') { if (f < B.endSoda - 2) sboard(f, B.before2, ['BEFORE SODA...'], 'hook2', 0.0, 0.66, 2, 0.5, F2); }
  return F2;
}
