// [CC-story] "Carrots don't help you see in the dark (WWII propaganda)" timeline (frames from cc_beats.js, generated from work/words.json).
// Sets: cc_sets.js (cockpit / airfield / sky / street / hq / market) through setAt (main.js keeps the [VC-sets] world key 'vc').
// Pattern: story_potato.js (slow push per shot, zoom-through whips on cuts, screen-pinned boards / bursts / stamps, punch-ins on beats).
// The motif is the green glow: the cold open has the pilot munching a carrot in a night-fighter cockpit while the real secret, the
// radar scopes, glows in the foreground. The cloth comes off on "radar"; the loop ends back on the same cockpit framing.
// Sidekick: NIBS, a living carrot (and our own Doctor Carrot). Hedges on screen: REPORTEDLY / HISTORIANS DEBATE / DID THEY FALL FOR IT?
import * as S from './story.js';
import { B, NF as NF0 } from './cc_beats.js';
const { sm, eo, back, add3, dist, person } = S;

// 35-40 s loop format: [f0, f1, camera id, set, actors/world id (defaults to the camera id)]. A new angle every 0.7-2.3 s.
const SH = [
  [0, B.that, 'hook', 'cockpit'],                     // Carrots don't help you see in the dark.
  [B.that, B.british, 'myth', 'street'],              // That myth is
  [B.british, B.in40, 'propa', 'street'],             // British wartime propaganda.
  [B.in40, B.raf, 'field', 'airfield'],               // In nineteen forty,
  [B.raf, B.john, 'field2', 'airfield'],              // RAF night fighter
  [B.john, B.german, 'john', 'airfield'],             // John Cunningham started downing
  [B.german, B.thepress, 'sky', 'sky'],               // German bombers in the dark.
  [B.thepress, B.credited, 'press', 'street'],        // The press called him Cat's Eyes, and
  [B.credited, B.his, 'paper', 'street'],             // credited carrots.
  [B.his, B.anew - 3, 'secret', 'cockpit'],           // His real secret?
  [B.anew - 3, B.thecarrot, 'radar', 'cockpit'],      // A new airborne radar.
  [B.thecarrot, B.though, 'hide', 'cockpit'],         // The carrot story reportedly helped hide it,
  [B.though, B.germans, 'debate', 'hq'],              // though historians debate whether the
  [B.germans, B.meanwhile, 'german', 'hq'],           // Germans fell for it.
  [B.meanwhile, B.plenty, 'market', 'market'],        // Meanwhile, the Ministry of Food had
  [B.plenty, B.so, 'pile', 'market'],                 // plenty of carrots,
  [B.so, B.cartoon, 'launch', 'market'],              // so it launched Doctor Carrot,
  [B.cartoon, B.promising, 'doctor', 'market'],       // a cartoon in a top hat,
  [B.promising, B.carrots3, 'blackout', 'street'],    // promising they'd help you see in the blackout.
  [B.carrots3, B.but, 'vita', 'market'],              // Carrots do have vitamin A,
  [B.but, B.night2, 'only', 'market'],                // but it only helps
  [B.night2, B.so2, 'defic', 'street'],               // night vision if you're deficient.
  [B.so2, B.remember, 'eat', 'market'],               // So next time someone says eat your carrots,
  [B.remember, NF0, 'hook2', 'cockpit', 'hook'],      // remember: (loops back to frame 0)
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
const O = { cockpit: [-168000, 0, 0], airfield: [-168000, 0, 800], sky: [-168000, 0, 1600], street: [-170500, 0, 0], hq: [-170500, 0, 800], market: [-170500, 0, 1600] };
const at = (o) => (x, y, z) => [x + o[0], y + o[1], z + o[2]];
const CK = at(O.cockpit), AF = at(O.airfield), SK = at(O.sky), ST = at(O.street), HQ = at(O.hq), MK = at(O.market);
const lerp3 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
/* the loop: the last shot (hook2) plays the hook's pre-roll, so its last frame runs straight into frame 0 */
const hg = (f) => (f >= B.remember ? f - NF0 : f);

// ---------- the sky chase (sky-local): the fighter flies -z, the bomber ahead is slowly caught
const FLY = (f) => { const u = (f - B.german) * 0.22; return { ft: [0, 0, -u], bt: [0.7, 0.9, -15 - u * 0.86], b2: [-5, 2.4, -32 - u * 0.9] }; };

// ---------- cameras
const C = (p, l, fov, cInf, fp) => ({ p, l, fov, cInf, fp: fp || l });
const V = {
  hook: C(CK(-0.14, 1.32, -0.95), CK(0.24, 1.06, 0.3), 58, 1.6, CK(0.05, 1.15, 0.2)),
  myth: C(ST(0.6, 1.7, 4.6), ST(-1.6, 1.5, -3), 48, 1.1, ST(-1.4, 1.4, -2.2)),
  propa: C(ST(-2.6, 1.6, 0.0), ST(-3.2, 1.5, -2.9), 46, 1.6, ST(-3.2, 1.6, -2.88)),
  field: C(AF(7.5, 2.6, 13.5), AF(0.0, 1.2, -3.4), 50, 0.8, AF(0.6, 1.2, -3.4)),
  field2: C(AF(-3.2, 0.7, 5.0), AF(0.6, 1.8, -3.4), 56, 1.0, AF(0.8, 1.3, -2.0)),
  john: C(AF(0.4, 1.55, 3.2), AF(1.1, 1.35, 0.4), 42, 1.6, AF(1.2, 1.4, 0.8)),
  sky: C(SK(3.2, 2.2, 10), SK(0, 0.6, -10), 50, 0.6, SK(0, 0, -6)),
  press: C(ST(0.0, 1.55, 3.6), ST(-0.3, 1.25, -1.0), 54, 1.3, ST(-0.4, 1.3, -0.8)),
  paper: C(ST(0.8, 1.0, 1.0), ST(0.6, 0.62, -1.52), 44, 1.8, ST(0.6, 0.56, -1.52)),
  secret: C(CK(-0.5, 1.3, 0.55), CK(0.3, 0.95, -0.35), 60, 2.2, CK(0.36, 0.98, -0.3)),
  radar: C(CK(-0.15, 1.04, -0.2), CK(0.36, 0.98, -0.3), 50, 2.6, CK(0.36, 0.98, -0.3)),
  hide: C(CK(-0.4, 1.2, -0.8), CK(0.2, 1.0, 0.1), 62, 1.6, CK(0.1, 1.0, 0.1)),
  debate: C(HQ(0.4, 1.65, 2.0), HQ(0, 1.25, -2.3), 48, 1.3, HQ(0, 1.3, -2.2)),
  german: C(HQ(0.3, 1.5, -0.2), HQ(0, 1.45, -2.3), 42, 2.0, HQ(0, 1.5, -2.3)),
  market: C(MK(0.4, 1.8, 5.2), MK(0, 1.1, -2), 48, 1.0, MK(0, 1.0, -1.0)),
  pile: C(MK(0.5, 1.25, 0.8), MK(0, 1.25, -2.6), 52, 1.6, MK(0, 1.2, -2.4)),
  launch: C(MK(0.3, 1.5, 2.0), MK(0, 1.3, -1.9), 48, 1.4, MK(0, 1.3, -1.85)),
  doctor: C(MK(0.15, 1.5, -0.55), MK(0, 1.42, -1.85), 44, 2.2, MK(0, 1.42, -1.85)),
  blackout: C(ST(0.9, 1.45, 3.6), ST(-1.5, 1.15, -1.2), 50, 1.2, ST(-1.2, 1.1, -0.4)),
  vita: C(MK(1.0, 0.95, 0.4), MK(0.5, 0.7, -1.1), 46, 2.0, MK(0.55, 0.7, -1.05)),
  only: C(MK(0.75, 0.85, -0.1), MK(0.55, 0.72, -1.05), 40, 2.4, MK(0.55, 0.72, -1.05)),
  defic: C(ST(1.4, 1.35, 2.6), ST(2.6, 0.9, -1.6), 48, 1.3, ST(2.6, 0.9, -1.2)),
  eat: C(MK(1.0, 1.45, 3.8), MK(0.85, 1.2, 0), 50, 1.4, MK(0.85, 1.1, 0.2)),
};
const push = (v, k, f0, f1, f) => { const t = sm(f0, f1, f); const d = [v.l[0] - v.p[0], v.l[1] - v.p[1], v.l[2] - v.p[2]], L = Math.hypot(...d), kk = Math.sign(k) * Math.min(Math.abs(k) * L, 1.6) / L; return { ...v, p: add3(v.p, d.map((x) => x * kk * t)) }; };
const PUSH = { myth: 0.1, propa: 0.12, field: 0.08, field2: 0.1, john: 0.1, press: 0.08, paper: 0.12, secret: 0.12, radar: 0.1, hide: 0.08, debate: 0.08, german: 0.1, market: 0.08, pile: 0.1, launch: 0.08, doctor: 0.1, blackout: 0.08, vita: 0.1, only: 0.12, defic: 0.06, eat: 0.1 };
// hook shot (and its loop pre-roll): slow drift around the pilot; frame 0 = t at g = 0
const hookCam = (g) => { const v = V.hook, t = (g + 34) / (B.that + 34); return { ...v, p: add3(v.p, [0.12 * t, 0.03 * t, 0.12 * t]) }; };
function cam(k, f) {
  const s = segAt(f); let c = k === 'hook' || k === 'hook2' ? hookCam(hg(f)) : push(V[k] || V.hook, PUSH[k] ?? 0.08, s[0], s[1], f);
  const punch = (f0, f1, a) => { const t = eo(f0, f1, f); c = { ...c, fov: c.fov * (1 - a * t) }; };
  const kick = (f0, a) => { const t = Math.sin(Math.PI * Math.min(1, Math.max(0, (f - f0) / 6))) * a; c = { ...c, l: add3(c.l, [0, t, 0]) }; };
  const shake = (f0, f1, a) => { if (f < f0 || f > f1) return; const k2 = a * (1 - (f - f0) / (f1 - f0)); c = { ...c, l: add3(c.l, [Math.sin(f * 2.3) * k2, Math.cos(f * 3.1) * k2, 0]) }; };
  const look = (d, f0, f1, fd) => { const t = sm(f0, f1, f); c = { ...c, l: add3(c.l, d.map((x) => x * t)), fp: add3(c.fp, (fd || d).map((x) => x * t)) }; };
  const track = (d, f0, f1) => { const t = sm(f0, f1, f); c = { ...c, p: add3(c.p, d.map((x) => x * t)), l: add3(c.l, d.map((x) => x * t)), fp: add3(c.fp, d.map((x) => x * t)) }; };
  if (k === 'hook') { punch(B.dont, B.dont + 6, 0.05); punch(B.dark, B.dark + 6, 0.1); kick(B.dark, 0.03); c = { ...c, roll: 0.02 * Math.sin(f * 0.05) }; }
  if (k === 'hook2') { const t = sm(s[0], s[1] - 2, f); c = { ...c, fov: c.fov * (0.84 + 0.16 * t), roll: 0.02 * Math.sin(f * 0.05) }; }
  if (k === 'myth') { punch(B.myth, B.myth + 5, 0.1); }
  if (k === 'propa') { punch(B.wartime, B.wartime + 6, 0.06); punch(B.propaganda, B.propaganda + 6, 0.14); kick(B.propaganda, 0.03); }
  if (k === 'field') { punch(B.forty, B.forty + 6, 0.08); track([-0.8, 0, 0], s[0], s[1]); }
  if (k === 'field2') { punch(B.night, B.night + 6, 0.06); punch(B.fighter, B.fighter + 6, 0.1); shake(B.fighter, B.fighter + 10, 0.03); }
  if (k === 'john') { punch(B.cunningham, B.cunningham + 6, 0.1); punch(B.downing, B.downing + 6, 0.06); }
  if (k === 'sky') { const p = FLY(f).ft; c = { ...c, p: add3(c.p, p), l: add3(c.l, p), fp: add3(c.fp, p), roll: 0.05 * Math.sin(f * 0.06) }; punch(B.bombers, B.bombers + 6, 0.1); shake(B.dark2, B.dark2 + 12, 0.05); }
  if (k === 'press') { punch(B.called, B.called + 5, 0.06); punch(B.cats, B.cats + 6, 0.14); kick(B.cats, 0.04); }
  if (k === 'paper') { punch(B.carrots1, B.carrots1 + 6, 0.14); kick(B.carrots1, 0.02); }
  if (k === 'secret') { punch(B.secret, B.secret + 6, 0.12); }
  if (k === 'radar') { punch(B.airborne, B.airborne + 6, 0.06); punch(B.radar, B.radar + 6, 0.16); kick(B.radar, 0.02); shake(B.radar + 2, B.radar + 12, 0.015); }
  if (k === 'hide') { punch(B.reportedly, B.reportedly + 6, 0.05); punch(B.hide, B.hide + 6, 0.12); }
  if (k === 'debate') { punch(B.historians, B.historians + 6, 0.06); punch(B.debate, B.debate + 6, 0.08); }
  if (k === 'german') { punch(B.fell, B.fell + 6, 0.14); kick(B.fell, 0.03); }
  if (k === 'market') { punch(B.ministry, B.ministry + 6, 0.06); punch(B.food, B.food + 6, 0.08); track([0.4, 0, 0], s[0], s[1]); }
  if (k === 'pile') { punch(B.carrots2, B.carrots2 + 6, 0.12); look([0, 0.25, 0], s[0], s[1], [0, 0.2, 0]); }
  if (k === 'launch') { punch(B.launched, B.launched + 6, 0.06); punch(B.doctor, B.doctor + 6, 0.14); kick(B.doctor, 0.04); }
  if (k === 'doctor') { punch(B.top, B.top + 6, 0.1); kick(B.hat, 0.03); }
  if (k === 'blackout') { punch(B.see2, B.see2 + 6, 0.05); punch(B.blackout, B.blackout + 6, 0.12); track([-0.5, 0, 0], s[0], s[1]); }
  if (k === 'vita') { punch(B.vitamin, B.vitamin + 6, 0.12); kick(B.vitamin, 0.02); }
  if (k === 'only') { punch(B.only, B.only + 6, 0.12); }
  if (k === 'defic') { punch(B.deficient, B.deficient + 6, 0.14); shake(B.deficient + 2, B.deficient + 14, 0.04); }
  if (k === 'eat') { punch(B.eat, B.eat + 6, 0.08); punch(B.carrots4, B.carrots4 + 6, 0.1); }
  return c;
}
const HARD = new Set([B.british, B.raf, B.john, B.credited, B.anew - 3, B.thecarrot, B.germans, B.plenty, B.so, B.cartoon, B.but]);  /* same-set angle changes: hard cuts */
const CUTS = SH.slice(1).map((s) => s[0]).filter((g) => !HARD.has(g));
export function camAt(f) {
  const s = segAt(f), c = { ...cam(s[2], f) };
  for (const g of CUTS) { const d = f - g; if (d >= -4 && d < 4) { const k = d < 0 ? (d + 5) / 5 : (4 - d) / 5; c.fov *= d < 0 ? 1 - 0.3 * k * k : 1 + 0.26 * k * k; c.whip = true; } }
  c.fp = c.fp || c.l; c.focus = dist(c.p, c.fp); c.shadowAt = c.fp; return c;
}
export function gradeAt(f) {
  // no long white flashes: a 2-frame pop on the press camera flashes and the radar reveal only
  let flash = 0;
  for (const [c, a] of [[B.called + 2, 0.2], [B.cats, 0.22], [B.radar, 0.12], [B.doctor, 0.12]]) if (f >= c && f < c + 2) flash = Math.max(flash, a * (1 - (f - c) / 2));
  return { flash, look: 'office' };
}

// ---------- world state
export function worldAt(f, w) {
  const k = actOf(segAt(f));
  for (const n of ['road', 'stadium', 'office', 'car']) if (w[n]) w[n].visible = false;
  w.dc.visible = false; w.curRoom = null; w.rooms.show(w, null);
  const V2 = w.vc; if (!V2) return;
  const P = V2.parts;
  // cockpit: the scopes glow in the hook (the secret in plain sight); covered for "his real secret?", revealed on "airborne radar"
  if (k === 'hook') { V2.setScope(2); V2.setCover(0); }
  else if (k === 'secret') { V2.setScope(0.3); V2.setCover(1); }
  else if (k === 'radar') { V2.setCover(1 - sm(B.airborne - 4, B.airborne + 6, f)); V2.setScope(f < B.airborne ? 0.3 : f < B.radar ? 1 : 2); }
  else if (k === 'hide') { V2.setScope(2); V2.setCover(0); }
  // bomber ahead of the cockpit drifts slowly
  if (k === 'hook' || k === 'hide' || k === 'secret' || k === 'radar') { const g = hg(f); V2.place(P.ck.target.g, [1.5 + 0.6 * Math.sin(g * 0.01), 2.6 + 0.3 * Math.sin(g * 0.017), -26], [0.04, Math.PI, 0.05 + 0.03 * Math.sin(g * 0.02)]); }
  if (k === 'sky') { const F = FLY(f); V2.place(P.sk.fighter.g, F.ft, [0, Math.PI, 0.08 * Math.sin(f * 0.05)]); V2.place(P.sk.b1.g, F.bt, [0, Math.PI, -0.05 + (f > B.dark2 ? 0.35 * sm(B.dark2, B.dark2 + 20, f) : 0)]); V2.place(P.sk.b2.g, F.b2, [0, Math.PI, 0.04]);
    const on = (f >= B.bombers && f < B.bombers + 8) || (f >= B.dark2 - 6 && f < B.dark2 + 2); P.sk.tracer.visible = on; V2.place(P.sk.tracer, [F.ft[0], F.ft[1], F.ft[2] - 3 - ((f % 4) * 1.2)], [0, 0, 0]); }
}

// ---------- actors
const P = (f, o, seed, pos, opts = {}, extra = {}) => person(f, o, seed, pos, opts, extra);
const NIBS = (f, pos, opts = {}, extra = {}) => person(f, 'NIBS', 5, pos, { t: f, pose: 'stand', expr: 'smile', ...opts }, { s: 0.3, ...extra });
const lin = (a, b, f0, f1, f) => lerp3(a, b, Math.max(0, Math.min(1, (f - f0) / (f1 - f0))));
const chew = (f) => (Math.floor(f / 7) % 2 ? 1 : 0);
export function actorsAt(f) {
  const s = segAt(f), k = actOf(s), A = [];
  if (k === 'hook') { const g = hg(f);
    A.push(P(f, 'CC_JOHN', 21, CK(0.05, -0.42, 0.25), { expr: g < B.dark - 4 && g > -20 ? 'smug' : 'happy', prop: 'carrot', bite: chew(g + 40), view: '34L' }));
    A.push(NIBS(f, CK(0.48, 1.2, -0.52), { expr: g < B.dark ? 'sly' : 'smug', pose: 'point', flip: true }, { s: 0.075 })); }
  if (k === 'myth' || k === 'propa') {
    A.push(NIBS(f, ST(-1.1, 0.36, -2.45), { expr: f < B.propaganda ? 'smug' : 'shock', pose: f < B.propaganda ? 'point' : 'shrug', flip: true }, { s: 0.22 }));
    if (k === 'myth') A.push(P(f, 'CC_MUM', 61, ST(1.2, 0, -0.6), { expr: 'happy', prop: 'basket', view: '34L' })); }
  if (k === 'field' || k === 'field2') { const m = lin([3.2, 0, 2.6], [1.9, 0, 0.6], s[0] - 20, B.john + 10, f);
    A.push(P(f, 'CC_JOHN', 21, AF(...m), { expr: 'determined', mode: 'run', gait: 'walk' }));
    A.push(P(f, 'CC_RADIO', 22, AF(m[0] + 0.9, 0, m[2] + 0.5), { expr: 'smile', prop: 'clip', mode: 'run', gait: 'walk' })); }
  if (k === 'john') {
    A.push(P(f, 'CC_JOHN', 21, AF(1.2, 0, 0.6), { expr: f < B.downing ? 'determined' : 'smug', view: '34R', point: f >= B.started ? 1 : undefined }));
    A.push(P(f, 'CC_RADIO', 22, AF(2.4, 0, -0.4), { expr: 'smile', prop: 'clip', view: '34L' }));
    A.push(NIBS(f, AF(0.3, 0, 1.4), { expr: 'happy', pose: 'cheer' }, { s: 0.22 })); }
  if (k === 'press') { const fl = (f >= B.called + 2 && f < B.called + 6) || (f >= B.cats && f < B.cats + 4);
    A.push(P(f, 'CC_JOHNG', 23, ST(-0.4, 0, -1.2), { expr: f < B.cats ? 'surprised' : 'nervous', view: 'front', prop: 'carrot' }));
    A.push(P(f, 'CC_PRESS', 31, ST(0.85, 0, -0.2), { expr: 'excited', view: '34L', prop: 'flashcam', flash: fl ? 1 : 0 }));
    A.push(P(f, 'CC_REPORT', 32, ST(-1.45, 0, -0.5), { expr: f < B.cats ? 'smile' : 'excited', view: '34R', prop: 'notepad' })); }
  if (k === 'paper') { A.push(NIBS(f, ST(1.05, 1.1, -1.85), { expr: f < B.carrots1 ? 'smile' : 'love', pose: f < B.carrots1 ? 'point' : 'cheer', flip: true }, { s: 0.11 })); }
  if (k === 'secret' || k === 'radar') {
    A.push(NIBS(f, CK(0.48, 1.2, -0.56), { expr: k === 'secret' ? 'sly' : f < B.radar ? 'shock' : 'proud', pose: k === 'secret' ? 'hide' : f < B.radar ? 'shrug' : 'point' }, { s: 0.07 })); }
  if (k === 'hide') {
    A.push(P(f, 'CC_JOHN', 21, CK(0.05, -0.42, 0.25), { expr: f < B.hide ? 'smile' : 'sly', prop: 'carrot', bite: f >= B.hide ? 1 : 0, view: '34L' }));
    A.push(NIBS(f, CK(0.48, 1.2, -0.3), { expr: 'sly', pose: f < B.hide ? 'wave' : 'hide' }, { s: 0.08 })); }
  if (k === 'debate' || k === 'german') {
    A.push(P(f, 'CC_GERMAN', 41, HQ(0, 0, -2.35), { expr: k === 'debate' ? 'thoughtful' : f < B.fell ? 'surprised' : 'amused', view: 'front', prop: k === 'german' && f >= B.fell ? 'carrot' : 'newspaper' })); }
  if (k === 'market' || k === 'pile' || k === 'launch') {
    A.push(P(f, 'CC_GROCER', 51, MK(-2.25, 0, -0.85), { expr: k === 'market' ? 'happy' : 'excited', view: '34R', prop: 'carrots', cheer: k === 'launch' && f >= B.doctor ? 0.7 : undefined }));
    if (k !== 'pile') A.push(P(f, 'CC_MUM', 61, MK(1.5, 0, 0.3), { expr: k === 'launch' && f >= B.doctor ? 'surprised' : 'smile', prop: 'basket', view: '34L' }));
    if (k === 'pile') A.push(NIBS(f, MK(0.15, 1.62, -2.25), { expr: 'love', pose: 'cheer' }, { s: 0.22 }));
    if (k === 'launch') { const u = back(B.doctor - 6, B.doctor + 6, f); if (f >= B.doctor - 6) A.push(NIBS(f, MK(0, 0.55 + 0.45 * u, -1.85), { expr: 'happy', pose: 'wave', doctor: 1 }, { s: 0.42 })); } }
  if (k === 'doctor') { A.push(NIBS(f, MK(0, 1.0, -1.85), { expr: f < B.hat ? 'happy' : 'proud', pose: f < B.top ? 'wave' : 'stand', doctor: 1 }, { s: 0.42 })); }
  if (k === 'blackout') { const m = lin([-0.4, 0, 0.4], [-2.2, 0, -0.9], s[0], s[1] + 10, f);
    A.push(P(f, 'CC_MUM', 61, ST(...m), { expr: 'happy', prop: 'carrots', mode: 'run', gait: 'walk' }));
    A.push(P(f, 'CC_KID', 62, ST(m[0] - 0.7, 0, m[2] + 0.3), { expr: 'excited', prop: 'carrot', bite: chew(f), mode: 'run', gait: 'walk' }, { s: 0.8 })); }
  if (k === 'vita' || k === 'only') {
    A.push(NIBS(f, MK(0.55, 0.5, -0.95), { expr: k === 'vita' ? (f < B.vitamin ? 'smile' : 'proud') : f < B.only ? 'worried' : 'smug', pose: k === 'vita' ? (f < B.vitamin ? 'wave' : 'cheer') : 'point', flip: k === 'only' }, { s: 0.26 })); }
  if (k === 'defic') { const bump = f >= B.deficient; const m = bump ? lin([2.95, 0, -1.45], [2.75, 0, -1.25], B.deficient, B.deficient + 6, f) : lin([1.3, 0, 0.1], [2.95, 0, -1.45], s[0], B.deficient, f);
    A.push(P(f, 'CC_KID', 62, ST(...m), { expr: bump ? 'dazed' : 'excited', prop: 'carrot', bite: chew(f), mode: bump ? 'stand' : 'run', gait: 'walk', view: bump ? 'front' : '34R' }, { s: 0.8, roll: bump ? 0.06 * Math.sin(f * 0.5) : 0 }));
    A.push(NIBS(f, ST(1.7, 0, -0.4), { expr: bump ? 'smug' : 'worried', pose: 'shrug' }, { s: 0.22 })); }
  if (k === 'eat') {
    A.push(P(f, 'CC_MUM', 61, MK(1.35, 0, 0.0), { expr: 'smile', view: '34L', prop: f < B.eat ? 'basket' : 'carrot', point: f >= B.someone && f < B.eat ? 1 : undefined }));
    A.push(P(f, 'CC_KID', 62, MK(0.4, 0, 0.35), { expr: f < B.carrots4 ? 'bored' : 'surprised', view: '34R' }, { s: 0.8 }));
    A.push(NIBS(f, MK(0.95, 1.0, -1.15), { expr: f < B.carrots4 ? 'smile' : 'shock', pose: f < B.carrots4 ? 'wave' : 'shrug' }, { s: 0.16 })); }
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
const HOOK_CARD = ['CARROTS DON\'T GIVE', 'YOU NIGHT VISION', 'IT WAS PROPAGANDA'];
export function fxAt(f) {
  const s = segAt(f), k = actOf(s), F2 = []; CURF = f; CURK = s[2];
  /* frame 0 already shows the twist card (full size at frame 0); hook2 replays it so the loop is seamless */
  if (k === 'hook') { F2.push({ fx: 'hcard', lines: HOOK_CARD, pos: SB(0, 0.0, 0.58, 0.42), size: SWD(0, 0.92, 0.42) }); }
  if (k === 'myth') { stamp(f, B.myth, ['MYTH!'], 'myth', 0.0, 0.64, 3, 0.32, F2); }
  if (k === 'propa') { sboard(f, s[0], ['BRITISH, WARTIME...'], 'propa', 0.0, 0.66, 1, 0.56, F2, B.propaganda - 2); stamp(f, B.propaganda, ['PROPAGANDA!'], 'propa', 0.0, 0.64, 1, 0.5, F2); sburst(f, B.propaganda, 'propa', 0.0, 0.0, 1, 0.5, F2, '#ffb0a0'); }
  if (k === 'field') { stamp(f, B.nineteen, ['1940'], 'field', 0.0, 0.64, 3, 0.3, F2); }
  if (k === 'field2') { sboard(f, s[0], ['RAF NIGHT FIGHTER'], 'field2', 0.0, 0.66, 3, 0.56, F2); }
  if (k === 'john') { sboard(f, s[0], ['JOHN CUNNINGHAM'], 'john', 0.0, 0.66, 2.4, 0.56, F2, B.downing - 2); stamp(f, B.downing, ['NIGHT KILLS'], 'john', 0.0, 0.64, 2.4, 0.44, F2); }
  if (k === 'sky') { sboard(f, s[0], ['GERMAN BOMBERS', 'IN THE DARK'], 'sky', 0.0, 0.66, 3, 0.5, F2); for (const f0 of [B.dark2 - 2, B.dark2 + 4, B.dark2 + 10]) { const F = FLY(f0); wpuff(f, f0, SK(F.bt[0] + 1.8, F.bt[1], F.bt[2]), 2.6, F2, 16, '#3a3a44'); } sburst(f, B.dark2, 'sky', 0.1, 0.05, 3, 0.4, F2, '#ffc080'); }
  if (k === 'press') { sboard(f, s[0], ['THE PRESS:'], 'press', 0.0, 0.66, 3, 0.36, F2, B.cats - 2); stamp(f, B.cats, ['"CAT\'S EYES"'], 'press', 0.0, 0.64, 3, 0.5, F2); sburst(f, B.called + 2, 'press', 0.38, 0.1, 3, 0.3, F2, '#ffffff', 8); sburst(f, B.cats, 'press', 0.38, 0.1, 3, 0.3, F2, '#ffffff', 8); }
  if (k === 'paper') { stamp(f, B.carrots1, ['CREDITED: CARROTS!'], 'paper', 0.0, 0.64, 1, 0.56, F2); sburst(f, B.carrots1, 'paper', 0.0, 0.1, 1, 0.5, F2); }
  if (k === 'secret') { sboard(f, s[0] + 2, ['HIS REAL SECRET?'], 'secret', 0.0, 0.66, 0.4, 0.52, F2); }
  if (k === 'radar') { stamp(f, B.radar, ['AIRBORNE RADAR!'], 'radar', 0.0, 0.64, 0.4, 0.52, F2); sburst(f, B.radar, 'radar', 0.0, -0.1, 1, 0.5, F2, '#a0ffb8'); stars(f, B.radar + 4, 'radar', 0.0, -0.1, 1, 0.4, F2, 24); }
  if (k === 'hide') { sboard(f, s[0] + 2, ['REPORTEDLY:', 'A COVER STORY'], 'hide', 0.0, 0.66, 0.45, 0.5, F2); }
  if (k === 'debate') { sboard(f, s[0], ['HISTORIANS DEBATE...'], 'debate', 0.0, 0.66, 3, 0.56, F2); }
  if (k === 'german') { stamp(f, B.fell, ['DID THEY', 'FALL FOR IT?'], 'german', 0.0, 0.64, 1, 0.5, F2); bubble(f, B.fell + 6, ['?'], 'german', 0.34, 0.2, 1, 0.14, -1, F2); }
  if (k === 'market') { sboard(f, B.ministry - 2, ['MINISTRY OF FOOD'], 'market', 0.0, 0.66, 3, 0.52, F2); }
  if (k === 'pile') { stamp(f, B.carrots2, ['PLENTY OF CARROTS'], 'pile', 0.0, 0.64, 3, 0.56, F2); }
  if (k === 'launch') { stamp(f, B.doctor, ['DOCTOR CARROT!'], 'launch', 0.0, 0.64, 3, 0.5, F2); sburst(f, B.doctor, 'launch', 0.0, 0.1, 3, 0.6, F2); stars(f, B.doctor + 4, 'launch', 0.0, 0.1, 3, 0.5, F2, 24); }
  if (k === 'doctor') { sboard(f, s[0], ['A CARTOON', 'IN A TOP HAT'], 'doctor', 0.0, 0.66, 1, 0.46, F2); }
  if (k === 'blackout') { sboard(f, s[0], ['"SEE IN THE', 'BLACKOUT"'], 'blackout', 0.0, 0.66, 3, 0.46, F2); }
  if (k === 'vita') { stamp(f, B.vitamin, ['VITAMIN A'], 'vita', 0.0, 0.64, 1, 0.4, F2); sburst(f, B.vitamin, 'vita', 0.0, 0.1, 1, 0.4, F2); }
  if (k === 'only') { sboard(f, B.only - 2, ['BUT ONLY...'], 'only', 0.0, 0.66, 1, 0.4, F2); }
  if (k === 'defic') { stamp(f, B.vision, ['...IF YOU\'RE', 'DEFICIENT'], 'defic', 0.0, 0.64, 3, 0.5, F2); sburst(f, B.deficient + 2, 'defic', 0.15, -0.05, 3, 0.35, F2, '#ffe0a0'); stars(f, B.deficient + 4, 'defic', 0.15, -0.0, 3, 0.25, F2, 20); }
  if (k === 'eat') { bubble(f, B.eat - 2, ['EAT YOUR', 'CARROTS!'], 'eat', 0.3, 0.4, 3, 0.36, 1, F2); }
  return F2;
}
