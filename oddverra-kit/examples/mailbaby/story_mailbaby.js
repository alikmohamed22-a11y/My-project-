// [MB-story] "This little girl got mailed. With stamps." (Parcel Post, Idaho, Feb 1914) timeline; frames from mb_beats.js (work/beats.py <- words.json).
// Sets: mb_sets.js (town + depot + train / post office / railway mail car / prairie line + Lewiston) through setAt. Pattern: story_molasses.js
// (slow push per shot, zoom-through whips on cuts, screen-pinned boards / stamps, punch-ins on the beats). Frame 0 = the payoff (May in
// her red coat with the stamps, beside the mail car, a smiling clerk + the title card); the last shot ("But not before...") replays the
// hook's pre-roll so the loop is seamless. May is always safe and happy, riding with the clerk: never in a box or a sack.
// Sidekick: STAMPY, a living postage stamp. Hero object: the stamps on her coat.
import * as S from './story.js';
import { B, NF as NF0 } from './mb_beats.js';
import { DEPOT } from './mb_sets.js';
const { sm, eo, back, add3, dist, person, runner } = S;

// [f0, f1, camera id, mood, actors/world id (defaults to the camera id)]: a new angle every 1-2 s
const SH = [
  [0, B.with, 'hook', 'townGold'],                         // This little girl got mailed.
  [B.with, B.on, 'stamps', 'townGold', 'hook'],            // With stamps.
  [B.on, B.y1913, 'cal', 'office'],                        // On January 1st,
  [B.y1913, B.parcel, 'street', 'townDay'],                // 1913,
  [B.parcel, B.and, 'counter', 'office'],                  // Parcel Post began,
  [B.and, B.couldnt, 'rules', 'office'],                   // and the rules never said you
  [B.couldnt, B.so, 'kid', 'office'],                      // couldn't mail a kid.
  [B.so, B.her, 'walk', 'townDay'],                        // So in February 1914,
  [B.her, B.postage, 'depot', 'townDay'],                  // her Idaho parents reportedly found
  [B.postage, B.fifty, 'scale', 'office'],                 // postage cheaper than a train ticket.
  [B.fifty, B.little2, 'lick', 'office'],                  // Fifty-three cents in stamps went right on
  [B.little2, B.she, 'name', 'office'],                    // little May Pierstorff's coat.
  [B.she, B.seventy, 'depart', 'townDay'],                 // She rode the mail train
  [B.seventy, B.looked, 'prairie', 'lineDay'],             // seventy-three miles to her grandparents,
  [B.looked, B.no, 'sort', 'railcar'],                     // looked after by a relative who was a mail clerk.
  [B.no, B.no2, 'nobox', 'railcar'],                       // No box.
  [B.no2, B.just, 'nosack', 'railcar'],                    // No sack.
  [B.just, B.the, 'window', 'railcar'],                    // Just a very small passenger.
  [B.the, B.seven, 'arrive', 'lineGold'],                  // The Postal Museum counts about
  [B.seven, B.then, 'seven', 'lineGold'],                  // seven kids mailed like this.
  [B.then, B.mailing, 'official', 'officeBan'],            // Then the Post Office banned
  [B.mailing, B.but, 'notice', 'officeBan'],               // mailing people.
  [B.but, NF0, 'hook2', 'townGold', 'hook'],               // But not before... (loops back to frame 0)
];
export const NF = NF0;
const segAt = (f) => SH.find((s) => f >= s[0] && f < s[1]) || SH[SH.length - 1];
const actOf = (s) => s[4] || s[2];
export function shotAt(f) { const s = segAt(f); return { id: SH.indexOf(s) + 1, f0: s[0], f1: s[1], light: 'day', kind: actOf(s) }; }
export const roomAt = () => null;
export const lightFor = () => S.LIGHTS_.office;
export const TALKER = {};
export const setAt = (f) => ['mb', segAt(f)[3]];
export const SHOTS = SH;

// ---------- places (set-local -> world)
const O = { town: [-218000, 0, 0], office: [-218000, 0, 1600], railcar: [-220500, 0, 0], line: [-220500, 0, 1600] };
const at = (o) => (x, y, z) => [x + o[0], y + o[1], z + o[2]];
const TW = at(O.town), OF = at(O.office), RC = at(O.railcar), LN = at(O.line);
const lerp3 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
/* the loop: the last shot (hook2) plays the hook's pre-roll, so its last frame runs straight into frame 0 */
const hg = (f) => (f >= B.but ? f - NF0 : f);
const PY = DEPOT.plat, DX = DEPOT.car[0] + 6;  // platform top, RPO door x (town local)
// departing train (town) and prairie run (line): train local origin x
const XD = (f) => 40 + 9 * sm(B.she, B.seventy + 16, f) * sm(B.she, B.seventy + 16, f);
const XP = (f) => -36 + 0.32 * (f - B.seventy);
const XA = (f) => 62 - 10 * (1 - sm(B.the - 30, B.the + 26, f));   // arriving at the Lewiston halt (door at x 68)
const MAYS = 0.82;

// ---------- cameras
const C = (p, l, fov, cInf, fp) => ({ p, l, fov, cInf, fp: fp || l });
const V = {
  hook: C(TW(DX - 0.1, 1.05, 3.5), TW(DX + 0.3, 1.3, 0.6), 38, 1.3, TW(DX, 1.1, 1.3)),
  stamps: C(TW(DX - 0.3, 1.15, 2.7), TW(DX - 0.05, 1.12, 1.3), 34, 1.6, TW(DX - 0.05, 1.05, 1.35)),
  cal: C(OF(-3.2, 2.45, 0.2), OF(-3.6, 2.6, -1.46), 40, 1.6, OF(-3.6, 2.6, -1.46)),
  street: C(TW(-17, 1.4, 5.5), TW(-1, 3.4, -8), 50, 1.0, TW(-4, 2, -6)),
  counter: C(OF(1.6, 1.5, 1.4), OF(-0.3, 1.25, -2.2), 50, 1.3, OF(-0.2, 1.3, -1.8)),
  rules: C(OF(0.55, 1.9, -0.6), OF(0.1, 1.2, -1.6), 44, 1.6, OF(0.1, 1.22, -1.6)),
  kid: C(OF(-1.6, 1.0, 1.5), OF(-0.6, 0.95, -1.0), 48, 1.4, OF(-0.7, 0.9, -0.7)),
  walk: C(TW(-29.5, 1.4, 6.8), TW(-25, 1.1, 1.6), 44, 1.2, TW(-25.6, 1, 1.7)),
  depot: C(TW(31.5, 1.6, 6.8), TW(32.8, 2.3, -3), 46, 1.2, TW(32.6, 1.5, 2.2)),
  scale: C(OF(1.6, 1.25, 2.6), OF(3.1, 1.0, -0.6), 46, 1.4, OF(3.2, 0.9, -0.3)),
  lick: C(OF(2.1, 1.25, 1.7), OF(3.45, 1.0, -0.5), 40, 1.5, OF(3.3, 0.95, -0.4)),
  name: C(OF(3.3, 1.0, 1.9), OF(3.2, 0.95, -0.3), 44, 1.4, OF(3.2, 0.9, -0.3)),
  depart: C(TW(41, 1.5, 6.8), TW(47.5, 1.7, 0.3), 46, 1.1, TW(46.5, 1.4, 0.5)),
  prairie: C(LN(-37, 1.0, 11.5), LN(-26, 2.6, 0), 50, 0.8, LN(-26, 2, 0)),
  sort: C(RC(1.9, 1.35, 1.1), RC(-0.2, 1.15, -0.9), 56, 1.3, RC(-0.1, 1.1, -0.6)),
  nobox: C(RC(0.7, 1.15, 1.3), RC(2.1, 0.75, -0.5), 54, 1.3, RC(1.9, 0.8, -0.4)),
  nosack: C(RC(2.1, 1.25, 1.25), RC(4.6, 1.2, -0.3), 54, 1.3, RC(4.2, 1.1, -0.1)),
  window: C(RC(-0.9, 0.95, 1.25), RC(0.3, 1.3, -1.45), 50, 1.2, RC(0.1, 0.9, -0.3)),
  arrive: C(LN(63.5, 1.7, 9.5), LN(68.5, 1.4, 2.6), 46, 1.2, LN(68.5, 1.3, 2.8)),
  seven: C(LN(57, 3.6, 12), LN(68.5, 1.4, 3), 46, 1.0, LN(68, 1.2, 2.8)),
  official: C(OF(-3.3, 1.6, 4.4), OF(-6.2, 2.0, 2.0), 46, 1.3, OF(-5.6, 1.8, 2.4)),
  notice: C(OF(-3.1, 2.3, 2.0), OF(-6.42, 2.4, 2.0), 42, 1.6, OF(-6.42, 2.4, 2.0)),
};
const push = (v, k, f0, f1, f) => { const t = sm(f0, f1, f); const d = [v.l[0] - v.p[0], v.l[1] - v.p[1], v.l[2] - v.p[2]], L = Math.hypot(...d), kk = Math.sign(k) * Math.min(Math.abs(k) * L, 1.6) / L; return { ...v, p: add3(v.p, d.map((x) => x * kk * t)) }; };
const PUSH = { hook: 0, hook2: 0, stamps: 0.12, cal: 0.14, street: 0.08, counter: 0.1, rules: 0.12, kid: 0.1, walk: 0, depot: 0.1, scale: 0.12, lick: 0.1, name: 0.14, depart: 0.04, prairie: 0, sort: 0.1, nobox: 0.12, nosack: 0.12, window: 0.12, arrive: 0.1, seven: 0.08, official: 0.1, notice: 0.08 };
function cam(k, f) {
  const s = segAt(f); let c = push(V[k === 'hook2' ? 'hook' : k] || V.hook, PUSH[k] ?? 0.08, s[0], s[1], f);
  const punch = (f0, f1, a) => { const t = eo(f0, f1, f); c = { ...c, fov: c.fov * (1 - a * t) }; };
  const kick = (f0, a) => { const t = Math.sin(Math.PI * Math.min(1, Math.max(0, (f - f0) / 6))) * a; c = { ...c, l: add3(c.l, [0, t, 0]) }; };
  const shake = (f0, f1, a) => { if (f < f0 || f > f1) return; const k2 = a * (1 - (f - f0) / (f1 - f0)); c = { ...c, l: add3(c.l, [Math.sin(f * 2.3) * k2, Math.cos(f * 3.1) * k2, 0]) }; };
  const move = (p, l, f0, f1, fov, fp) => { const t = sm(f0, f1, f); c = { ...c, p: lerp3(c.p, p, t), l: lerp3(c.l, l, t), fp: lerp3(c.fp, fp || l, t), fov: fov ? c.fov + (fov - c.fov) * t : c.fov }; };
  if (k === 'hook' || k === 'hook2') { const g = hg(f), t = sm(-60, B.with, g); /* slow arc-in from the left and a gentle crane down, through the loop seam */
    c = { ...c, p: add3(c.p, [-0.9 * (1 - t), 0.35 * (1 - t), 0.5 * (1 - t)]), fov: c.fov * (1.06 - 0.08 * t) }; if (k === 'hook') { punch(B.girl, B.girl + 6, 0.05); punch(B.mailed, B.mailed + 6, 0.08); kick(B.mailed, 0.04); } }
  if (k === 'stamps') { punch(B.stamps, B.stamps + 6, 0.14); kick(B.stamps, 0.04); c = { ...c, l: add3(c.l, [0, 0.12 * sm(s[0], s[1], f), 0]) }; }
  if (k === 'cal') { punch(B.first, B.first + 6, 0.16); kick(B.first, 0.04); }
  if (k === 'street') { punch(B.y1913, B.y1913 + 6, 0.06); c = { ...c, p: add3(c.p, [2.0 * sm(s[0], s[1], f), 0, 0]) }; }
  if (k === 'counter') { punch(B.parcel, B.parcel + 6, 0.05); punch(B.began, B.began + 6, 0.1); kick(B.began, 0.04); }
  if (k === 'rules') { punch(B.never, B.never + 6, 0.1); }
  if (k === 'kid') { punch(B.kid, B.kid + 6, 0.14); kick(B.kid, 0.05); }
  if (k === 'walk') { const x = 5 * sm(s[0] - 10, s[1] + 10, f); c = { ...c, p: add3(c.p, [x * 0.9, 0, 0]), l: add3(c.l, [x, 0, 0]), fp: add3(c.fp, [x, 0, 0]) }; punch(B.y1914, B.y1914 + 6, 0.08); }
  if (k === 'depot') { punch(B.reportedly, B.reportedly + 6, 0.05); punch(B.found, B.found + 6, 0.08); }
  if (k === 'scale') { punch(B.cheaper, B.cheaper + 6, 0.1); punch(B.ticket, B.ticket + 6, 0.08); }
  if (k === 'lick') { punch(B.fifty, B.fifty + 6, 0.08); punch(B.stamps2, B.stamps2 + 6, 0.1); kick(B.went, 0.04); }
  if (k === 'name') { punch(B.may, B.may + 6, 0.08); punch(B.coat, B.coat + 6, 0.12); kick(B.coat, 0.05); }
  if (k === 'depart') { const x = XD(f) - 40; c = { ...c, l: add3(c.l, [x * 0.6, 0, 0]), fp: add3(c.fp, [x, 0, 0]) }; punch(B.train2, B.train2 + 6, 0.08); }
  if (k === 'prairie') { const x = XP(f) + 36; c = { ...c, p: add3(c.p, [x * 0.92, 0, 0]), l: add3(c.l, [x + 1.2 * sm(s[0], s[1], f), 0, 0]), fp: add3(c.fp, [x, 0, 0]) }; punch(B.seventy, B.seventy + 6, 0.1); punch(B.grand, B.grand + 6, 0.06); }
  if (k === 'sort') { punch(B.relative, B.relative + 6, 0.08); punch(B.clerk, B.clerk + 6, 0.1); kick(B.clerk, 0.04); c = { ...c, roll: 0.012 * Math.sin(f * 0.21) }; }
  if (k === 'nobox') { punch(B.box, B.box + 5, 0.16); shake(B.box, B.box + 10, 0.04); }
  if (k === 'nosack') { punch(B.sack, B.sack + 5, 0.16); shake(B.sack, B.sack + 10, 0.04); }
  if (k === 'window') { punch(B.small, B.small + 6, 0.08); punch(B.passenger, B.passenger + 6, 0.08); c = { ...c, roll: 0.012 * Math.sin(f * 0.21) }; }
  if (k === 'arrive') { punch(B.postal, B.postal + 6, 0.06); punch(B.about, B.about + 6, 0.06); }
  if (k === 'seven') { punch(B.seven, B.seven + 6, 0.12); kick(B.seven, 0.06); c = { ...c, p: add3(c.p, [1.5 * sm(s[0], s[1], f), -0.8 * sm(s[0], s[1], f), 0]) }; }
  if (k === 'official') { punch(B.office, B.office + 6, 0.05); punch(B.banned, B.banned + 5, 0.16); kick(B.banned, 0.06); }
  if (k === 'notice') { punch(B.people, B.people + 6, 0.12); kick(B.people, 0.04); }
  return c;
}
const HARD = new Set([B.with, B.couldnt, B.fifty, B.little2, B.no, B.no2, B.just, B.seven, B.mailing, B.rules]);  /* same-place angle changes: hard cuts */
const CUTS = SH.slice(1).map((s) => s[0]).filter((g) => !HARD.has(g));
export function camAt(f) {
  const s = segAt(f), c = { ...cam(s[2], f) };
  for (const g of CUTS) { const d = f - g; if (d >= -4 && d < 4) { const k = d < 0 ? (d + 5) / 5 : (4 - d) / 5; c.fov *= d < 0 ? 1 - 0.3 * k * k : 1 + 0.26 * k * k; c.whip = true; } }
  c.fp = c.fp || c.l; c.focus = dist(c.p, c.fp); c.shadowAt = c.fp; return c;
}
export function gradeAt(f) {
  // no long white flashes: a 2-frame pop on the big beats only
  let flash = 0;
  for (const [c, a] of [[B.mailed, 0.12], [B.kid, 0.1], [B.banned, 0.12]]) if (f >= c && f < c + 2) flash = Math.max(flash, a * (1 - (f - c) / 2));
  return { flash, look: 'office' };
}

// ---------- world state
export function worldAt(f, w) {
  const s = segAt(f), k = actOf(s);
  for (const n of ['road', 'stadium', 'office', 'car']) if (w[n]) w[n].visible = false;
  w.dc.visible = false; w.curRoom = null; w.rooms.show(w, null);
  const M = w.mb; if (!M) return;
  M.setCal(k === 'cal' || k === 'counter' || k === 'rules' || k === 'kid' ? 1913 : 1914);
  M.setBan(k === 'official' ? sm(B.then + 4, B.then + 12, f) : k === 'notice' ? 1 : 0);
  M.setCrate(k === 'nobox' || k === 'sort');
  if (k === 'depart') M.setTrain('town', XD(f), 0.3 * sm(B.she, B.seventy, f)); else M.setTrain('town', 40, 0);
  if (k === 'prairie') M.setTrain('line', XP(f), 1); else if (k === 'arrive') M.setTrain('line', XA(f), 0.4 * (1 - sm(B.the - 30, B.the + 26, f))); else M.setTrain('line', 62, 0);
  M.setScroll(k === 'sort' || k === 'nobox' || k === 'nosack' || k === 'window' ? -f * 0.0016 : 0);
}

// ---------- actors
const P = (f, o, seed, pos, opts = {}, extra = {}) => person(f, o, seed, pos, opts, extra);
const STAMPY = (f, pos, opts = {}, extra = {}) => person(f, 'STAMPY', 5, pos, { t: f, pose: 'stand', expr: 'smile', ...opts }, { s: 0.26, ...extra });
const MAY = (f, pos, opts = {}, extra = {}) => person(f, 'MB_MAY', 11, pos, { expr: 'happy', ...opts }, { s: MAYS, ...extra });
const wav = (f, i = 0, a = 0.4) => S.q(0.55 + a * Math.sin(f * 0.42 + i), 0.1);
export function actorsAt(f) {
  const s = segAt(f), k = actOf(s), A = [];
  if (k === 'hook') { const g = hg(f);
    A.push(MAY(f, TW(DX - 0.05, PY, 1.35), { expr: g < B.girl ? 'happy' : 'laugh', view: '34R', cheer: g >= B.mailed + 4 && g < B.stamps ? wav(f, 0) : undefined }));
    A.push(P(f, 'MB_CLERK', 21, TW(DX + 0.85, PY, 0.95), { expr: 'grin', view: '34L', cheer: wav(f, 1, 0.3) }));
    A.push(STAMPY(f, TW(DX - 0.5, PY + 0.04 * Math.abs(Math.sin(f * 0.3)), 1.9), { expr: g < B.stamps ? 'happy' : 'love', pose: 'cheer', flip: true })); }
  if (k === 'cal') A.push(STAMPY(f, OF(-3.05, 1.2, -1.35), { expr: f < B.first ? 'smile' : 'happy', pose: f < B.first ? 'point' : 'cheer' }, { s: 0.2 }));
  if (k === 'street') { const t = sm(s[0], s[1] + 10, f); A.push(runner(f, 'MB_FARMER', 31, TW(-9 + 5 * t, 0.18, -6.0), 'grin', 0.05)); A.at(-1).opts.prop = 'parcel';
    A.push(P(f, 'MB_PM', 41, TW(-0.4, 0.18, -7.0), { expr: 'smile', view: '34L', cheer: wav(f, 2, 0.3) })); }
  if (k === 'counter') { A.push(P(f, 'MB_PM', 41, OF(-0.4, 0, -2.6), { expr: f < B.began ? 'smile' : 'excited', prop: 'stamp', view: '34R' }));
    A.push(P(f, 'MB_FARMER', 31, OF(0.6, 0, -0.7), { expr: 'grin', prop: 'parcel', view: '34L' })); }
  if (k === 'rules') A.push(STAMPY(f, OF(0.62, 1.2, -1.5), { expr: f < B.never ? 'thoughtful' : 'shock', pose: f < B.never ? 'point' : 'cover', flip: true }, { s: 0.16 }));
  if (k === 'kid') { const up = sm(B.couldnt - 2, B.couldnt + 8, f); A.push(MAY(f, OF(-0.7, -0.35 + 0.35 * up, -0.95), { expr: f < B.kid ? 'sly' : 'laugh', view: '34R' }));
    A.push(P(f, 'MB_PM', 41, OF(-1.3, 0, -2.6), { expr: f < B.kid ? 'thoughtful' : 'surprised', view: '34R' })); }
  if (k === 'walk') { const t = sm(s[0] - 10, s[1] + 10, f), x = -27 + 5 * t;
    A.push(runner(f, 'MB_DAD', 51, TW(x, 0, 1.4), 'smile', 0.05)); A.push(runner(f, 'MB_MAY', 11, TW(x + 0.9, 0, 1.9), 'happy', 0.07, { s: MAYS })); A.push(runner(f, 'MB_MOM', 52, TW(x + 1.8, 0, 1.5), 'smile', 0.05)); for (const a of A) a.opts.view = '34R'; }
  if (k === 'depot') { A.push(P(f, 'MB_DAD', 51, TW(32.0, PY, 1.7), { expr: f < B.found ? 'worried' : 'thoughtful', prop: 'ticket', view: '34R' }));
    A.push(P(f, 'MB_MOM', 52, TW(33.3, PY, 1.9), { expr: f < B.found ? 'thoughtful' : 'excited', view: '34L', point: f >= B.found ? 1 : undefined }));
    A.push(MAY(f, TW(32.7, PY, 2.6), { expr: 'happy', view: '34L' })); }
  if (k === 'scale') { A.push(MAY(f, OF(3.2, 0.2, -0.3), { expr: f < B.cheaper ? 'happy' : 'laugh', cheer: f >= B.ticket ? wav(f, 0) : undefined }));
    A.push(P(f, 'MB_PM', 41, OF(4.2, 0, -0.9), { expr: f < B.cheaper ? 'thoughtful' : 'grin', view: '34L', point: f >= B.cheaper - 4 ? 1 : undefined }));
    A.push(P(f, 'MB_MOM', 52, OF(1.9, 0, -0.9), { expr: 'smile', view: '34R' })); }
  if (k === 'lick') { const n = 1 + Math.min(3, Math.floor(4 * sm(B.fifty - 4, B.little2 - 4, f))); A.push(MAY(f, OF(3.2, 0.2, -0.3), { expr: f < B.went ? 'excited' : 'laugh', stamps: n, view: '34R' }));
    A.push(P(f, 'MB_PM', 41, OF(3.9, 0, -0.75), { expr: 'grin', prop: 'stamp', view: '34L' })); A.push(STAMPY(f, OF(2.55, 0.2, 0.1), { expr: 'love', pose: 'cheer' }, { s: 0.18 })); }
  if (k === 'name') { A.push(MAY(f, OF(3.2, 0.2, -0.3), { expr: f < B.coat ? 'happy' : 'laugh', cheer: f >= B.coat ? wav(f, 0) : undefined }));
    A.push(STAMPY(f, OF(2.6, 0.2, 0.05), { expr: 'happy', pose: 'wave' }, { s: 0.18 })); }
  if (k === 'depart') { const x = XD(f) - 40;
    A.push(MAY(f, TW(DX + x - 0.1, PY + 0.45, 0.48), { expr: 'laugh', view: '34R', cheer: wav(f, 0) })); A.push(P(f, 'MB_CLERK', 21, TW(DX + x + 0.7, PY + 0.45, 0.4), { expr: 'grin', view: '34L', cheer: wav(f, 1, 0.3) }));
    A.push(P(f, 'MB_MOM', 52, TW(42.5, PY, 2.6), { expr: 'happy', view: '34R', cheer: wav(f, 2) })); A.push(P(f, 'MB_DAD', 51, TW(41.4, PY, 2.9), { expr: 'grin', view: '34R', cheer: wav(f, 3) })); }
  if (k === 'prairie') A.push(STAMPY(f, LN(XP(f) + 26, 4.4, 0.2), { expr: 'happy', pose: 'cheer' }, { s: 0.32 }));
  if (k === 'sort') { A.push(P(f, 'MB_CLERK', 21, RC(-0.5, 0, -0.95), { expr: f < B.relative ? 'smile' : 'grin', prop: 'letter', view: '34R' }));
    A.push(MAY(f, RC(0.55, 0, -0.35), { expr: f < B.clerk ? 'happy' : 'laugh', prop: 'envelope', view: '34L' })); }
  if (k === 'nobox') { A.push(MAY(f, RC(1.5, 0, -0.1), { expr: 'laugh', view: '34R', point: 1 })); A.push(STAMPY(f, RC(2.62, 0.7, -0.6), { expr: 'smug', pose: 'shrug' }, { s: 0.14 })); }
  if (k === 'nosack') { A.push(MAY(f, RC(3.4, 0, 0.3), { expr: 'laugh', view: '34R', point: 1 })); }
  if (k === 'window') { A.push(MAY(f, RC(-0.25, 0, -0.3), { expr: f < B.small ? 'dreamy' : 'happy', prop: 'cookie', view: '34L' }));
    A.push(P(f, 'MB_CLERK', 21, RC(-1.6, 0, -0.6), { expr: 'smile', view: '34R' })); }
  if (k === 'arrive') { const hugK = f >= B.postal + 6;
    A.push(MAY(f, LN(68.6, 0.5, 2.9), { expr: 'laugh', view: '34R', cheer: hugK ? undefined : wav(f, 0) })); A.push(P(f, 'MB_GRANDMA', 61, LN(67.7, 0.5, 2.6), { expr: hugK ? 'love' : 'excited', view: '34R', cheer: hugK ? undefined : wav(f, 1) }));
    A.push(P(f, 'MB_GRANDPA', 62, LN(66.6, 0.5, 2.4), { expr: 'laugh', view: '34R', cheer: wav(f, 2, 0.3) })); A.push(P(f, 'MB_CLERK', 21, LN(69.7, 0.5, 2.4), { expr: 'grin', view: '34L' })); }
  if (k === 'seven') { A.push(MAY(f, LN(68.6, 0.5, 2.9), { expr: 'happy', cheer: wav(f, 0) })); A.push(P(f, 'MB_GRANDMA', 61, LN(67.7, 0.5, 2.6), { expr: 'happy', view: '34R' }));
    A.push(P(f, 'MB_GRANDPA', 62, LN(66.6, 0.5, 2.4), { expr: 'laugh', view: '34R' })); A.push(STAMPY(f, LN(70.3, 0.5, 3.2), { expr: 'love', pose: 'cheer' }, { s: 0.3 })); }
  if (k === 'official') A.push(P(f, 'MB_OFFICIAL', 71, OF(-5.6, 0, 2.6), { expr: f < B.banned ? 'determined' : 'smug', prop: f < B.then + 6 ? 'rulebook' : 'mallet', view: '34L' }));
  if (k === 'notice') A.push(STAMPY(f, OF(-5.7, 0.45, 1.15), { expr: f < B.people ? 'worried' : 'shock', pose: 'cover' }, { s: 0.2 }));
  return A;
}

// ---------- effects (screen-pinned boards / stamps / bursts)
const ASP = 1080 / 1920; let CURF = 0, CURK = 'hook';
function SB(k0, x, y, z) { const k = CURK, c = cam(k, CURF), n = (v) => { const l = Math.hypot(...v); return v.map((u) => u / l); }, fw = n([c.l[0] - c.p[0], c.l[1] - c.p[1], c.l[2] - c.p[2]]), r = n([-fw[2], 0, fw[0]]), u = [r[1] * fw[2] - r[2] * fw[1], r[2] * fw[0] - r[0] * fw[2], r[0] * fw[1] - r[1] * fw[0]], t = Math.tan(c.fov * Math.PI / 360);
  return [0, 1, 2].map((i) => c.p[i] + fw[i] * z + r[i] * x * t * ASP * z + u[i] * y * t * z); }
const SWD = (k, w, z) => 2 * w * z * Math.tan(cam(CURK, CURF).fov * Math.PI / 360) * ASP;
const board = (f, f0, lines, pos, size, F2, f1 = 1e9) => { if (f > f0 && f < f1) F2.push({ fx: 'board', lines, pos, size: size * back(f0, f0 + 12, f) }); };
const sboard = (f, f0, lines, x, y, z, w, F2, f1) => board(f, f0, lines, SB(0, x, y, z), SWD(0, w, z), F2, f1);
const sburst = (f, f0, x, y, z, w, F2, col = '#ffe08a', n = 12) => { if (f >= f0 && f < f0 + n) F2.push({ fx: 'burst', t: (f - f0) / n, pos: SB(0, x, y, z * 1.1), size: SWD(0, w, z * 1.1), col, rays: 10 }); };
const stars = (f, f0, x, y, z, w, F2, per = 30) => { if (f >= f0) F2.push({ fx: 'stars', t: ((f - f0) / per) % 1, pos: SB(0, x, y, z), size: SWD(0, w, z) * back(f0, f0 + 10, f) }); };
const stamp = (f, f0, lines, x, y, z, w, F2, f1 = 1e9) => { if (f > f0 && f < f1) { const t = Math.min(1, (f - f0) / 5); F2.push({ fx: 'rstamp', lines, pos: SB(0, x, y, z), size: SWD(0, w, z) * (1.6 - 0.6 * t * t), op: Math.min(1, t * 2) }); } };
export function fxAt(f) {
  const s = segAt(f), k = actOf(s), F2 = []; CURF = f; CURK = s[2];
  /* frame 0 already shows the twist card (full size at frame 0); hook2 replays it so the loop is seamless */
  if (k === 'hook' && s[2] !== 'stamps') { F2.push({ fx: 'board', lines: ['THIS GIRL WAS', 'SENT BY MAIL'], pos: SB(0, 0.0, 0.64, 2), size: SWD(0, 0.62, 2) }); sburst(hg(f), B.mailed, 0.0, 0.2, 2, 0.5, F2); }
  if (s[2] === 'stamps') { stamp(f, B.stamps, ['WITH STAMPS!'], 0.0, 0.62, 2, 0.48, F2); stars(f, B.stamps + 2, -0.2, -0.05, 2, 0.4, F2, 24); }
  if (k === 'cal') stamp(f, B.first, ['JAN. 1, 1913'], 0.0, 0.62, 2.4, 0.5, F2);
  if (k === 'street') sboard(f, s[0] + 2, ['PARCEL POST', 'IS HERE!'], 0.0, 0.66, 3, 0.46, F2);
  if (k === 'counter') stamp(f, B.began, ['PACKAGES BY MAIL!'], 0.0, 0.62, 2.4, 0.56, F2);
  if (k === 'rules') sboard(f, B.never, ['NO RULE', 'ABOUT KIDS...'], 0.0, 0.66, 2.4, 0.46, F2);
  if (k === 'kid') { stamp(f, B.kid, ['A KID?!'], 0.0, 0.62, 2.4, 0.36, F2); sburst(f, B.kid, 0.0, 0.2, 2.4, 0.5, F2); }
  if (k === 'walk') stamp(f, B.february, ['FEB. 1914', 'IDAHO'], 0.0, 0.62, 3, 0.44, F2);
  if (k === 'depot') { sboard(f, B.her, ['TRAIN TICKET?'], 0.0, 0.66, 3, 0.44, F2, B.reportedly - 2); sboard(f, B.reportedly - 2, ['REPORTEDLY:', 'POSTAGE WAS CHEAPER'], 0.0, 0.66, 3, 0.58, F2); }
  if (k === 'scale') { stamp(f, B.cheaper, ['CHEAPER', 'BY MAIL!'], 0.0, 0.62, 2.4, 0.44, F2); }
  if (k === 'lick') { stamp(f, B.cents, ['53¢', 'IN STAMPS'], 0.0, 0.62, 2.4, 0.4, F2); stars(f, B.went, 0.0, 0.0, 2.4, 0.35, F2, 26); }
  if (k === 'name') { sboard(f, B.little2 + 2, ['CHARLOTTE MAY', 'PIERSTORFF'], 0.0, 0.66, 2.4, 0.56, F2); sburst(f, B.coat, 0.0, -0.1, 2.4, 0.45, F2); }
  if (k === 'depart') sboard(f, B.rode, ['ALL ABOARD', 'THE MAIL TRAIN!'], 0.0, 0.66, 3, 0.5, F2);
  if (k === 'prairie') { stamp(f, B.miles, ['73 MILES'], 0.0, 0.62, 3, 0.42, F2); sboard(f, B.grand, ['TO GRANDMA', '& GRANDPA'], 0.0, 0.3, 3, 0.42, F2); }
  if (k === 'sort') { sboard(f, B.looked, ['HER RELATIVE:'], 0.0, 0.66, 2.4, 0.44, F2, B.clerk - 4); sboard(f, B.clerk - 4, ['A RAILWAY', 'MAIL CLERK'], 0.0, 0.66, 2.4, 0.44, F2); }
  if (k === 'nobox') stamp(f, B.box, ['NO BOX'], 0.0, 0.62, 2.4, 0.38, F2);
  if (k === 'nosack') stamp(f, B.sack, ['NO SACK'], 0.0, 0.62, 2.4, 0.38, F2);
  if (k === 'window') { sboard(f, B.very, ['A VERY SMALL', 'PASSENGER'], 0.0, 0.66, 2.4, 0.5, F2); stars(f, B.passenger, 0.25, -0.05, 2.4, 0.3, F2, 26); }
  if (k === 'arrive') sboard(f, B.postal - 2, ['SMITHSONIAN', 'POSTAL MUSEUM:'], 0.0, 0.66, 3, 0.5, F2);
  if (k === 'seven') { stamp(f, B.seven, ['ABOUT 7 KIDS', 'MAILED'], 0.0, 0.62, 3, 0.5, F2); sboard(f, B.kids + 6, ['(1913-1915)'], 0.0, 0.32, 3, 0.36, F2); }
  if (k === 'official') stamp(f, B.banned, ['BANNED!'], 0.0, 0.62, 2.4, 0.4, F2);
  if (k === 'notice') sboard(f, s[0] + 2, ['NO MORE', 'MAILING PEOPLE'], 0.0, 0.66, 2.4, 0.5, F2);
  return F2;
}
