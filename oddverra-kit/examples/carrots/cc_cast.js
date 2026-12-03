// [CC-cast] "Carrots don't help you see in the dark (WWII propaganda)": outfit table (merged into ODD by main.js), props (into
// oddverra's HOLD), one drawn card and a cast lineup (?vccast=N, main.js keeps the [VC-cast] hook names).
//   NIBS : the sidekick, a living carrot (tapered orange root with soft ring creases, a leafy green top). op.doctor = our own
//          Doctor Carrot (top hat, round spectacles, a little "VITAMIN A" case) drawn from the period descriptions, not a copy of the
//          poster art. op.expr 'smile'|'happy'|'shock'|'sad'|'smug'|'sly'|'love'|'worried'|'angry'|'proud'|'dazed', op.pose 'stand'|'wave'|
//          'cheer'|'point'|'shrug'|'hide', op.flip faces left, op.t frame.
// John Cunningham is our own stylization (no portrait copied); the radar operator, press men, the German officer, the grocer and the
// family are invented generic designs (no insignia).
import { OVK, OVH, ovLight, INK } from './oddverra_next.js';
const { cel, taper, line, ellP, limb, arcPts } = OVK;
const TAU = Math.PI * 2;

export const CC_ODD = {
  CC_JOHN: { shirt: '#6a4428', pants: '#3a4660', hunt: true, collar: '#e8dcc0', hat: 'surgcap', hatCol: '#5a3a22', headphones: true, phonesCol: '#3a2618',
    hair: 'side', hairCol: '#5a3a22', brow: '#4a2a18', build: 'thin', head: 'tall', skin: '#f2c4a0', shoes: '#1a1418', boots: 'knee', noButtons: true },     // in flying kit
  CC_JOHNG: { shirt: '#4a5a7e', pants: '#4a5a7e', collar: '#e6e2da', neck: 'tie', neckCol: '#1e2230', hat: 'cap', hatCol: '#3e4c6c', capBadge: true,
    hair: 'side', hairCol: '#5a3a22', brow: '#4a2a18', build: 'thin', head: 'tall', skin: '#f2c4a0', shoes: '#141218' },                                  // RAF blue on the ground
  CC_RADIO: { shirt: '#6e5034', pants: '#3a4660', hunt: true, collar: '#e8dcc0', hat: 'surgcap', hatCol: '#4a3020', headphones: true, phonesCol: '#22222a',
    hair: 'short', hairCol: '#2a1e18', brow: '#2a1e18', moustache: '#2a1e18', build: 'adult', head: 'round', skin: '#e8b48a', shoes: '#1a1418', noButtons: true }, // radar operator
  CC_PRESS: { shirt: '#e8e4dc', pants: '#4a4440', coat: '#9a7e62', hat: 'fedora', hatCol: '#3a3430', pressCard: true, neck: 'tie', neckCol: '#8a2a2a',
    hair: 'short', hairCol: '#3a2a20', brow: '#3a2a20', build: 'stout', head: 'wide', skin: '#eab48e', shoes: '#1a1418' },                                 // press photographer
  CC_REPORT: { shirt: '#f0ece2', pants: '#3a3640', coat: '#5a5a6a', hat: 'fedora', hatCol: '#26222c', pressCard: true, neck: 'tie', neckCol: '#2a4a8a',
    hair: 'side', hairCol: '#c8903a', brow: '#8a5a2a', build: 'thin', head: 'egg', skin: '#f2c8a4', shoes: '#1a1418' },                                    // reporter
  CC_GERMAN: { shirt: '#6a7478', pants: '#5a6468', collar: '#c8ccd0', hat: 'cap', hatCol: '#58626a', neck: 'tie', neckCol: '#2a2a30', boots: 'knee',
    hair: 'short', hairCol: '#d8c890', brow: '#a8904a', build: 'stout', head: 'wide', skin: '#f0c4a4', shoes: '#141218', glasses: 'horn' },            // a generic officer (no insignia)
  CC_GROCER: { shirt: '#e8e2d2', pants: '#4a4038', apron: '#f2ece0', rolled: true, hat: 'cap', hatCol: '#5a4a3a', moustache: '#6a3a22', stache: 'bushy',
    hair: 'short', hairCol: '#6a3a22', brow: '#4a2a18', build: 'stout', head: 'round', skin: '#e8a882', shoes: '#2a2020', noButtons: true },               // greengrocer
  CC_MUM: { lashes: true, dress: true, shirt: '#3a6a8a', pants: '#3a6a8a', apron: '#f2e8d8', hat: 'ladyhat', hatCol: '#8a2a3a', hair: 'bun', hairCol: '#7a4a2a',
    brow: '#5a3020', head: 'egg', skin: '#f4cdb0', shoes: '#2a1a24', earring: true },
  CC_KID: { shirt: '#c84a3a', pants: '#3a3a4a', rolled: true, hat: 'cap', hatCol: '#3a4a6a', hair: 'spiky', hairCol: '#c8903a', brow: '#8a5a2a', build: 'kid', head: 'round',
    skin: '#f2c8a0', shoes: '#2a2020', noButtons: true },
};
const CC_OPS = ['doctor', 'bite'];
export const ccOpts = (op) => { const r = {}; for (const k of CC_OPS) if (op[k] !== undefined) r[k] = op[k]; return r; };

// ---------- shared little drawings
const OR = '#f27a1a', ORD = '#b8480a', ORL = '#ffb060', LEAF = '#4aa83a', LEAFL = '#7ad85a';
// a carrot along +y from (0,0) (top) to (0, L): tapered root + leaf tuft, local
export function carrotDot(g, x, y, L, rot = 0, bite = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); const w = L * 0.17;
  for (let i = -1; i <= 1; i++) taper(g, [[i * w * 0.3, 0], [i * w * 0.9, -L * 0.25], [i * w * 1.5, -L * 0.42]], Math.max(2, w * 0.35), LEAF, 0.3);
  const P = new Path2D(); P.moveTo(-w, 0); P.quadraticCurveTo(-w * 1.05, L * 0.45, -w * 0.15, L * (bite ? 0.62 : 0.98)); if (bite) { P.lineTo(-w * 0.2, L * 0.6); P.quadraticCurveTo(0, L * 0.66, w * 0.2, L * 0.58); } P.lineTo(w * 0.15, L * (bite ? 0.6 : 0.98)); P.quadraticCurveTo(w * 1.05, L * 0.45, w, 0); P.closePath();
  cel(g, P, OR, Math.max(1.6, w * 0.16), w * 0.3, w * 0.25, 0);
  g.strokeStyle = 'rgba(150,60,10,0.6)'; g.lineWidth = Math.max(1, w * 0.1); for (const t of [0.2, 0.4, 0.6]) if (!bite || t < 0.55) { g.beginPath(); g.moveTo(-w * 0.7 * (1 - t * 0.6), L * t); g.lineTo(-w * 0.1, L * t + w * 0.12); g.stroke(); }
  if (bite) { g.fillStyle = '#ffc070'; g.beginPath(); g.ellipse(0, L * 0.61, w * 0.42, w * 0.12, 0, 0, TAU); g.fill(); }
  g.restore(); }

// ---------- props (hand-local: hand at 0,0, up = -y)
const CC_HOLD = {
  carrot: (g, op = {}) => { const s = OVH.HSIDE; carrotDot(g, s * 10, -20, 170, Math.PI + s * 0.5, op.bite ? 1 : 0); },
  carrots: (g) => { const s = OVH.HSIDE; carrotDot(g, s * 4, -10, 150, Math.PI + s * 0.35); carrotDot(g, s * 26, -14, 140, Math.PI + s * 0.75); carrotDot(g, s * -12, -12, 135, Math.PI + s * 0.1); },
  // a flight-map board / clipboard
  clip: (g) => { const s = OVH.HSIDE; g.save(); g.translate(s * 30, -40); const b = new Path2D(); b.roundRect(-60, -80, 120, 150, 8); cel(g, b, '#8a6040', 3, 4, 3, 1); const p = new Path2D(); p.roundRect(-50, -66, 100, 128, 4); cel(g, p, '#f4f0e4', 2, 2, 1, 0);
    g.strokeStyle = 'rgba(60,50,50,0.6)'; g.lineWidth = 3; for (let y = -50; y < 50; y += 14) { g.beginPath(); g.moveTo(-40, y); g.lineTo(40, y); g.stroke(); } g.restore(); },
};
Object.assign(OVH.HOLD, CC_HOLD);

// ---------- face bits
const bean = (g, x, y, k, E, blink, look, lidCol) => {
  if (blink >= 1 || E === 'happy' || E === 'laugh') { taper(g, [[x - 12 * k, y + 5 * k], [x, y - 8 * k], [x + 12 * k, y + 5 * k]], 5 * k, INK, 0.35); return; }
  if (E === 'dazed') { g.beginPath(); for (let i = 0; i < 24; i++) { const a = i * 0.55, r = 1.2 * k + i * 0.5 * k; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.lineWidth = 2.8 * k; g.strokeStyle = INK; g.stroke(); return; }
  if (E === 'love') { const r = 14 * k, hp = new Path2D(); hp.moveTo(x, y + r); hp.bezierCurveTo(x - r * 1.5, y - r * 0.1, x - r * 0.9, y - r * 1.3, x, y - r * 0.45); hp.bezierCurveTo(x + r * 0.9, y - r * 1.3, x + r * 1.5, y - r * 0.1, x, y + r); g.fillStyle = '#ff5a7a'; g.fill(hp); g.lineWidth = 2; g.strokeStyle = INK; g.stroke(hp); return; }
  const sh = E === 'shock', rx = (sh ? 11 : 8.5) * k, ry = (sh ? 16 : 12.5) * k * (blink > 0 ? 0.45 : 1), lx = x + look * 4 * k, P = ellP(lx, y, rx, ry);
  g.fillStyle = INK; g.fill(P); g.save(); g.clip(P); g.beginPath(); g.arc(lx - 3 * k, y - 5 * k, (sh ? 3.8 : 3.1) * k, 0, TAU); g.fillStyle = '#fff'; g.fill(); g.restore();
  const lid = { smug: 0.45, sly: 0.5, sad: 0.25, proud: 0.45, worried: 0.2 }[E]; if (lid && blink < 0.5) { const yl = y - ry + 2 * ry * lid; g.save(); g.clip(ellP(lx, y, rx + 3, ry + 3)); g.fillStyle = lidCol; g.fillRect(lx - rx - 6, y - ry - 8, 2 * rx + 12, yl - (y - ry - 8)); g.restore(); taper(g, [[lx - rx - 2, yl], [lx + rx + 2, yl]], 3 * k, INK, 0.3); } };
const sweat = (g, sx, sy, k = 1) => { g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(sx + 12 * k, sy + 22 * k, sx, sy + 28 * k); g.quadraticCurveTo(sx - 12 * k, sy + 22 * k, sx, sy); g.fillStyle = '#9fd8ff'; g.fill(); g.lineWidth = 2.2; g.strokeStyle = INK; g.stroke(); };

// ---------- NIBS, the living carrot (and Doctor Carrot with op.doctor)
export function drawNibs(g, o = {}, op = {}) {
  const E = op.expr || 'smile', t = op.t || 0, flip = !!op.flip, blink = op.blink || 0, look = op.look || 0, pose = op.pose || 'stand', hide = pose === 'hide', doc = !!op.doctor;
  ovLight({ ...op, lightDir: (op.lightDir == null ? -1 : op.lightDir) * (flip ? -1 : 1) });
  const hopA = pose === 'cheer' ? Math.abs(Math.sin(t * 0.35)) * 40 : 0, bob = Math.sin(t * 0.2) * 5 - hopA, top = (hide ? -520 : doc ? -600 : -640) + bob, bot = -60 + bob * 0.3, W = 130;
  g.save(); g.translate(300 + (op.x || 0), 965); g.scale(flip ? -1 : 1, 1);
  g.save(); g.scale(1, 0.2); g.beginPath(); g.ellipse(0, 0, 120, 44, 0, 0, TAU); g.fillStyle = 'rgba(40,24,80,0.22)'; g.fill(); g.restore();
  if (!hide) for (const s of [-1, 1]) { cel(g, limb([[s * 36, bot - 30], [s * 46, -24]], [14, 12]), '#2a3a20', 2.6, 3, 2, 1); cel(g, ellP(s * 56, -14, 36, 16), doc ? '#1a1820' : '#3a5a2a', 2.6, 4, 3, 2); }
  // leafy top (hidden under the hat for the doctor, a few fronds peek out)
  if (!doc) for (let i = -2; i <= 2; i++) { const tip = [i * 50, top - 150 + Math.abs(i) * 34 + 6 * Math.sin(t * 0.15 + i)]; taper(g, [[i * 12, top + 8], [(i * 12 + tip[0]) / 2, (top + tip[1]) / 2 - 10], tip], 13, LEAF, 0.3);
    cel(g, ellP(tip[0], tip[1], 26, 13, i * 0.5), LEAFL, 2.4, 2, 2, 0); }
  // tapered root body
  const body = new Path2D(); body.moveTo(-W, top + 30); body.quadraticCurveTo(-W, top - 6, -W + 40, top - 6); body.lineTo(W - 40, top - 6); body.quadraticCurveTo(W, top - 6, W, top + 30);
  body.bezierCurveTo(W * 0.95, top + 260, W * 0.5, bot - 40, 0, bot + 10); body.bezierCurveTo(-W * 0.5, bot - 40, -W * 0.95, top + 260, -W, top + 30); body.closePath();
  cel(g, body, OR, 5, 18, 12, 6, (h) => { h.strokeStyle = 'rgba(150,60,10,0.45)'; h.lineWidth = 5; for (const [y, d] of [[top + 230, 0.8], [top + 330, 0.6], [top + 420, 0.45], [top + 160, 0.9]]) { h.beginPath(); h.moveTo(-W * d * 0.9, y); h.quadraticCurveTo(-W * d * 0.4, y + 10, -W * d * 0.1, y + 4); h.stroke(); h.beginPath(); h.moveTo(W * d * 0.85, y + 30); h.quadraticCurveTo(W * d * 0.5, y + 40, W * d * 0.2, y + 34); h.stroke(); }
    h.fillStyle = 'rgba(255,220,150,0.35)'; h.beginPath(); h.ellipse(-50, top + 90, 26, 80, -0.1, 0, TAU); h.fill(); });
  const ex = 46, ey = top + 110, k = 1.5;
  for (const s of [-1, 1]) bean(g, s * ex + look * 6, ey, k, E, blink, look, OR);
  if (doc) { // round spectacles
    for (const s of [-1, 1]) { g.beginPath(); g.arc(s * ex, ey, 30, 0, TAU); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); g.lineWidth = 2.5; g.strokeStyle = '#e8d8a0'; g.stroke(); }
    line(g, [[-ex + 30, ey - 4], [ex - 30, ey - 4]], 5, INK); }
  const BRW = { smile: [2, -3, 2], happy: [0, -6, 0], proud: [6, 0, -4], shock: [-4, -14, -8], sad: [-10, -2, 8], sly: [8, 2, 0], smug: [8, 2, 0], love: [0, -6, 0], angry: [-10, 4, 12], worried: [-8, -10, 6], dazed: [-6, -8, -2] }[E] || [2, -3, 2];
  for (const s of [-1, 1]) { const by = ey - (doc ? 50 : 44); taper(g, [[s * (ex - 20), by + BRW[0]], [s * ex, by + BRW[1]], [s * (ex + 20), by + BRW[2]]], 7, INK, 0.35); }
  for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * (ex + 30), ey + 40, 16, 9, 0, 0, TAU); g.fillStyle = 'rgba(255,80,60,0.55)'; g.fill(); }
  const my = ey + 62, MC = '#7a2238';
  if (E === 'shock' || E === 'dazed') { const p = ellP(0, my + 4, 12, 16); g.fillStyle = MC; g.fill(p); g.lineWidth = 3.4; g.strokeStyle = INK; g.stroke(p); }
  else if (E === 'sad' || E === 'angry' || E === 'worried') taper(g, arcPts(0, my + 16, 16, Math.PI * 1.2, Math.PI * 1.8, 8), 4.6, INK, 0.3);
  else if (E === 'happy' || E === 'love') { const p = new Path2D(); p.moveTo(-24, my - 4); p.bezierCurveTo(-8, my, 8, my, 24, my - 4); p.bezierCurveTo(18, my + 22, -18, my + 22, -24, my - 4); g.fillStyle = MC; g.fill(p); g.lineWidth = 3.4; g.strokeStyle = INK; g.stroke(p); }
  else if (E === 'proud' || E === 'sly' || E === 'smug') taper(g, [[-18, my], [4, my + 7], [22, my - 8]], 4.6, INK, 0.3);
  else taper(g, arcPts(0, my - 10, 20, Math.PI * 0.2, Math.PI * 0.8, 10), 4.6, INK, 0.3);
  if (E === 'shock' || E === 'worried') sweat(g, W * 0.8, top + 60, 1.2);
  if (doc) { // top hat with a band, a bow tie, and a small case
    const hy = top - 4; cel(g, ellP(0, hy, 150, 26), '#1a1820', 4, 4, 3, 1); const cr = new Path2D(); cr.moveTo(-88, hy - 4); cr.lineTo(-80, hy - 190); cr.quadraticCurveTo(0, hy - 206, 80, hy - 190); cr.lineTo(88, hy - 4); cr.closePath(); cel(g, cr, '#22202a', 4, 8, 6, 2);
    const bd = new Path2D(); bd.rect(-86, hy - 54, 172, 34); cel(g, bd, '#c8302a', 3, 2, 2, 0); taper(g, [[-60, hy - 170], [-56, hy - 70]], 8, 'rgba(255,255,255,0.25)', 0.4);
    for (let i = -1; i <= 1; i += 2) taper(g, [[i * 40, top + 6], [i * 70, top - 28]], 9, LEAF, 0.3);
    const by2 = top + 210; for (const s of [-1, 1]) { const b = new Path2D(); b.moveTo(0, by2); b.lineTo(s * 40, by2 - 22); b.lineTo(s * 40, by2 + 22); b.closePath(); cel(g, b, '#2a4aa8', 3, 2, 2, 0); } cel(g, ellP(0, by2, 11, 11), '#2a4aa8', 3, 1, 1, 0); }
  // stubby arms with round hands
  for (const s of [-1, 1]) { const S = [s * W * 0.86, top + 230]; let E3, Hd;
    if (pose === 'cheer' || (pose === 'wave' && s > 0)) { const w = pose === 'wave' ? Math.sin(t * 0.5) * 16 : Math.sin(t * 0.4 + s) * 6; E3 = [S[0] + s * 46, S[1] - 50]; Hd = [S[0] + s * 52 + w, S[1] - 112]; }
    else if (pose === 'shrug') { E3 = [S[0] + s * 50, S[1] + 22]; Hd = [S[0] + s * 92, S[1] - 18]; }
    else if (pose === 'point' && s > 0) { E3 = [S[0] + 58, S[1] - 12]; Hd = [S[0] + 114, S[1] - 44]; }
    else if (hide) { E3 = [S[0] + s * 10, S[1] - 70]; Hd = [S[0] - s * 30, S[1] - 120]; }
    else { E3 = [S[0] + s * 26, S[1] + 56]; Hd = [S[0] + s * 30, S[1] + 104]; }
    cel(g, limb([S, E3, Hd], [14, 13, 12]), doc ? '#1a1820' : '#2a3a20', 2.6, 4, 3, 2); cel(g, ellP(Hd[0], Hd[1], 19, 19), '#f2ece0', 2.6, 3, 2, 1);
    if (doc && s < 0 && pose !== 'cheer' && pose !== 'shrug') { const c = new Path2D(); c.roundRect(Hd[0] - 52, Hd[1] + 10, 104, 74, 10); cel(g, c, '#6a3a1e', 3, 4, 3, 1); line(g, [[Hd[0] - 14, Hd[1] + 12], [Hd[0] - 14, Hd[1] - 4], [Hd[0] + 14, Hd[1] - 4], [Hd[0] + 14, Hd[1] + 12]], 5, INK);
      g.save(); g.fillStyle = '#ffd23a'; g.font = '900 22px "DejaVu Sans", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('VIT. A', Hd[0], Hd[1] + 48); g.restore(); } }
  g.restore(); }

// ---------- lineup (?vccast=N)
const KT = [
  { d: 7.0, a: [['CC_JOHN', { expr: 'determined' }], ['CC_JOHNG', { expr: 'smile', prop: 'carrot' }], ['CC_RADIO', { expr: 'thoughtful', prop: 'clip' }], ['CC_PRESS', { expr: 'excited', prop: 'flashcam' }], ['CC_REPORT', { expr: 'smile', prop: 'notepad' }]] },
  { d: 7.0, a: [['CC_GERMAN', { expr: 'thoughtful', prop: 'newspaper' }], ['CC_GROCER', { expr: 'happy', prop: 'carrots' }], ['CC_MUM', { expr: 'smile', prop: 'basket' }], ['CC_KID', { expr: 'excited', prop: 'carrot', bite: 1 }], ['NIBS', { expr: 'happy', pose: 'wave' }], ['NIBS', { expr: 'proud', pose: 'stand', doctor: 1 }]] },
];
export function ccTestActs(n, cam, gy = 0, f = 0) { const L = KT[((n % KT.length) + KT.length) % KT.length], p = cam.position, fw = [0, 0, 0]; const e = cam.matrixWorld.elements; fw[0] = -e[8]; fw[2] = -e[10]; const l = Math.hypot(fw[0], fw[2]); fw[0] /= l; fw[2] /= l; const rt = [-fw[2], 0, fw[0]];
  const W = 2 * L.d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect * 0.92, N = L.a.length;
  return L.a.map(([o, op], i) => { const x = N > 1 ? -W / 2 + W * (i + 0.5) / N : 0, z = L.d + (i % 2) * 0.15; return { o, k: 2, s: o === 'NIBS' ? 0.32 : o === 'CC_KID' ? 0.8 : 1, pos: [p.x + fw[0] * z + rt[0] * x, gy, p.z + fw[2] * z + rt[2] * x], roll: 0, opts: { seed: i + 1, t: f, ...op } }; }); }
