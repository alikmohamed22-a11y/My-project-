// [UT-cast] "Ancient Rome taxed pee": outfit table (merged into ODD by main.js), props (into oddverra's HOLD), the sidekick card and a
// cast lineup (?vccast=N, main.js keeps the [VC-cast] hook names).
//   DENNY : the sidekick, a living gold coin (our own design: a fat aureus-like disc with a laurel rim, stubby arms and legs, a face on the
//           obverse). op.expr 'smile'|'happy'|'shock'|'sad'|'smug'|'sly'|'love'|'worried'|'proud'|'dazed', op.pose 'stand'|'wave'|'cheer'|
//           'point'|'shrug'|'sniff' (a hand under the nose, sniffing happily), op.spin 0..1 (edge-on flip), op.flip faces left, op.t frame.
// Vespasian and Titus are our own stylisations (no portrait or coin die copied); the fuller, tanner, buyer, collector, historian and the
// modern passers-by are invented generic designs. Romans wear the galabiya robe as a toga with a coloured sash and sandals; the emperor
// gets hat 'laurel' (added to oddverra_next.js as [UT-cast]).
import { OVK, OVH, ovLight, INK } from './oddverra_next.js';
const { cel, taper, line, ellP, limb, arcPts } = OVK;
const TAU = Math.PI * 2;

const SK = '#e8b48a';
export const UT_ODD = {
  UT_VESP: { galabiya: true, shirt: '#f4efe2', pants: '#f4efe2', sash: '#6a1a7a', hat: 'laurel', hatCol: '#5a9a2a', hair: 'receding', hairCol: '#8a8078', brow: '#6a6058',
    build: 'stout', head: 'wide', skin: '#e4a882', sandals: true, shoes: '#6a3a1e', noButtons: true, age: 1 },                                              // the emperor
  UT_TITUS: { galabiya: true, shirt: '#f4efe2', pants: '#f4efe2', sash: '#b8202a', hair: 'curly', hairCol: '#2a1a14', brow: '#2a1a14', build: 'adult', head: 'egg',
    skin: '#eab890', sandals: true, shoes: '#6a3a1e', noButtons: true },                                                                                   // his son
  UT_FULLER: { shirt: '#c8a070', hunt: true, huntLong: true, belt: '#5a3a1e', pants: SK, rolled: true, hair: 'short', hairCol: '#3a2418', brow: '#3a2418', build: 'adult', head: 'round',
    skin: SK, sandals: true, shoes: '#5a3a1e', noButtons: true },                                                                                          // fuller (tunic)
  UT_TANNER: { shirt: '#8a6a4a', hunt: true, huntLong: true, apron: '#6a3a1e', pants: '#d8a07a', rolled: true, hair: 'spiky', hairCol: '#5a2a1a', brow: '#4a2014', beard: 'full', beardShort: true, beardCol: '#5a2a1a',
    build: 'stout', head: 'wide', skin: '#d8a07a', sandals: true, shoes: '#4a2a14', noButtons: true },                                                     // tanner
  UT_BUYER: { shirt: '#4a7aa8', hunt: true, huntLong: true, belt: '#3a2a1a', pants: '#e0aa80', rolled: true, hair: 'side', hairCol: '#1a1410', brow: '#1a1410', build: 'thin', head: 'tall',
    skin: '#e0aa80', sandals: true, shoes: '#4a2a14', noButtons: true },                                                                                   // urine buyer with a jar
  UT_TAXMAN: { galabiya: true, shirt: '#d8c8a0', pants: '#d8c8a0', sash: '#2a5a8a', hair: 'short', hairCol: '#4a3a2a', brow: '#4a3a2a', moustache: '#4a3a2a', build: 'stout', head: 'round',
    skin: '#e8b08a', sandals: true, shoes: '#4a2a14', noButtons: true, glasses: false },                                                                    // tax collector
  UT_SUET: { galabiya: true, shirt: '#e8dcc0', pants: '#e8dcc0', sash: '#7a5a2a', hair: 'short', hairCol: '#6a5a4a', brow: '#5a4a3a', beard: 'full', beardShort: true, beardCol: '#6a5a4a', build: 'thin', head: 'egg',
    skin: '#f0c4a0', sandals: true, shoes: '#4a2a14', noButtons: true },                                                                                   // the historian
  UT_TOUR: { shirt: '#e85a3a', pants: '#2a3a5a', coat: '#3a4a6a', hat: 'beret', hatCol: '#1e1a26', hair: 'long', hairCol: '#c8903a', brow: '#8a5a2a', lashes: true, head: 'egg', skin: '#f4cdb0', shoes: '#2a1a24' }, // modern passer-by
  UT_KID: { shirt: '#3aa86a', pants: '#3a3a4a', rolled: true, hat: 'cap', hatCol: '#e8402a', hair: 'spiky', hairCol: '#3a2418', brow: '#3a2418', build: 'kid', head: 'round', skin: '#d8a07a', shoes: '#2a2020', noButtons: true },
};
const UT_OPS = ['spin'];
export const utOpts = (op) => { const r = {}; for (const k of UT_OPS) if (op[k] !== undefined) r[k] = op[k]; return r; };

// ---------- props (hand-local: hand at 0,0, up = -y)
const CLAY = '#c8703a', CLAYD = '#8a4220', GOLD = '#f2c040', GOLDD = '#a86a10';
function jarDot(g, x, y, k) { g.save(); g.translate(x, y); g.scale(k, k); const P = new Path2D(); P.moveTo(-26, -150); P.lineTo(26, -150); P.lineTo(22, -132); P.bezierCurveTo(80, -110, 90, -20, 52, 20); P.quadraticCurveTo(0, 46, -52, 20); P.bezierCurveTo(-90, -20, -80, -110, -22, -132); P.closePath();
  cel(g, P, CLAY, 4, 14, 8, 6); for (const s of [-1, 1]) taper(g, [[s * 24, -140], [s * 58, -126], [s * 44, -100]], 8, CLAYD, 0.3); taper(g, [[-50, -70], [-46, -10]], 7, 'rgba(255,220,180,0.5)', 0.4);
  g.strokeStyle = 'rgba(110,50,20,0.55)'; g.lineWidth = 4; g.beginPath(); g.moveTo(-70, -60); g.quadraticCurveTo(0, -48, 70, -60); g.stroke(); g.restore(); }
export function coinDot(g, x, y, r, spin = 0) { g.save(); g.translate(x, y); g.scale(Math.max(0.12, Math.abs(Math.cos(spin * Math.PI))), 1); const gr = g.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r); gr.addColorStop(0, '#fff3b0'); gr.addColorStop(0.55, GOLD); gr.addColorStop(1, GOLDD);
  g.fillStyle = gr; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill(); g.lineWidth = Math.max(2, r * 0.08); g.strokeStyle = INK; g.stroke(); g.lineWidth = Math.max(1, r * 0.05); g.strokeStyle = GOLDD; g.beginPath(); g.arc(0, 0, r * 0.78, 0, TAU); g.stroke();
  g.fillStyle = 'rgba(140,80,10,0.6)'; g.beginPath(); g.ellipse(r * 0.05, -r * 0.05, r * 0.28, r * 0.36, 0, 0, TAU); g.fill(); g.restore(); }
const UT_HOLD = {
  jar: (g) => { const s = OVH.HSIDE; jarDot(g, s * 12, 30, 0.9); },
  coin: (g) => { const s = OVH.HSIDE; g.save(); g.globalAlpha = 0.5; g.fillStyle = '#fff3b0'; g.beginPath(); g.arc(s * 6, -60, 70, 0, TAU); g.fill(); g.restore(); coinDot(g, s * 6, -60, 48); },
  coins: (g) => { const s = OVH.HSIDE; for (let i = 0; i < 5; i++) coinDot(g, s * (i % 2 ? 10 : -6), -20 - i * 10, 26); },
  tablet: (g) => { const s = OVH.HSIDE; g.save(); g.translate(s * 30, -60); g.rotate(-s * 0.1); const b = new Path2D(); b.roundRect(-64, -80, 128, 150, 8); cel(g, b, '#8a5a30', 3, 4, 3, 1); const w = new Path2D(); w.roundRect(-52, -68, 104, 126, 4); cel(g, w, '#3a2a1a', 2, 2, 1, 0);
    g.strokeStyle = 'rgba(230,200,150,0.8)'; g.lineWidth = 3; for (let y = -50; y < 44; y += 16) { g.beginPath(); g.moveTo(-40, y); g.lineTo(30 - ((y * 7) % 30), y); g.stroke(); } g.restore(); },
  scroll: (g) => { const s = OVH.HSIDE; g.save(); g.translate(s * 20, -50); const p = new Path2D(); p.rect(-70, -40, 140, 80); cel(g, p, '#f0e0b8', 3, 4, 2, 1); for (const x of [-70, 70]) cel(g, ellP(x, 0, 14, 48), '#d8c090', 3, 2, 2, 0);
    g.fillStyle = 'rgba(60,40,30,0.6)'; for (let y = -26; y < 30; y += 12) g.fillRect(-52, y, 100 - (y % 3) * 10, 4); g.restore(); },
  toga: (g) => { const s = OVH.HSIDE; g.save(); g.translate(s * 20, 10); const p = new Path2D(); p.moveTo(-60, -40); p.quadraticCurveTo(0, -60, 60, -40); p.lineTo(70, 90); p.quadraticCurveTo(0, 110, -70, 90); p.closePath(); cel(g, p, '#f6f2e8', 3, 8, 4, 2); g.restore(); },
};
Object.assign(OVH.HOLD, UT_HOLD);

// ---------- face bits
const bean = (g, x, y, k, E, blink, look, lidCol) => {
  if (blink >= 1 || E === 'happy' || E === 'laugh') { taper(g, [[x - 12 * k, y + 5 * k], [x, y - 8 * k], [x + 12 * k, y + 5 * k]], 5 * k, INK, 0.35); return; }
  if (E === 'dazed') { g.beginPath(); for (let i = 0; i < 24; i++) { const a = i * 0.55, r = 1.2 * k + i * 0.5 * k; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.lineWidth = 2.8 * k; g.strokeStyle = INK; g.stroke(); return; }
  if (E === 'love') { const r = 14 * k, hp = new Path2D(); hp.moveTo(x, y + r); hp.bezierCurveTo(x - r * 1.5, y - r * 0.1, x - r * 0.9, y - r * 1.3, x, y - r * 0.45); hp.bezierCurveTo(x + r * 0.9, y - r * 1.3, x + r * 1.5, y - r * 0.1, x, y + r); g.fillStyle = '#ff5a7a'; g.fill(hp); g.lineWidth = 2; g.strokeStyle = INK; g.stroke(hp); return; }
  const sh = E === 'shock', rx = (sh ? 11 : 8.5) * k, ry = (sh ? 16 : 12.5) * k * (blink > 0 ? 0.45 : 1), lx = x + look * 4 * k, P = ellP(lx, y, rx, ry);
  g.fillStyle = INK; g.fill(P); g.save(); g.clip(P); g.beginPath(); g.arc(lx - 3 * k, y - 5 * k, (sh ? 3.8 : 3.1) * k, 0, TAU); g.fillStyle = '#fff'; g.fill(); g.restore();
  const lid = { smug: 0.45, sly: 0.5, sad: 0.25, proud: 0.45, worried: 0.2 }[E]; if (lid && blink < 0.5) { const yl = y - ry + 2 * ry * lid; g.save(); g.clip(ellP(lx, y, rx + 3, ry + 3)); g.fillStyle = lidCol; g.fillRect(lx - rx - 6, y - ry - 8, 2 * rx + 12, yl - (y - ry - 8)); g.restore(); taper(g, [[lx - rx - 2, yl], [lx + rx + 2, yl]], 3 * k, INK, 0.3); } };
const sweat = (g, sx, sy, k = 1) => { g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(sx + 12 * k, sy + 22 * k, sx, sy + 28 * k); g.quadraticCurveTo(sx - 12 * k, sy + 22 * k, sx, sy); g.fillStyle = '#9fd8ff'; g.fill(); g.lineWidth = 2.2; g.strokeStyle = INK; g.stroke(); };

// ---------- DENNY, the living gold coin
export function drawDenny(g, o = {}, op = {}) {
  const E = op.expr || 'smile', t = op.t || 0, flip = !!op.flip, blink = op.blink || 0, look = op.look || 0, pose = op.pose || 'stand', spin = op.spin || 0;
  ovLight({ ...op, lightDir: (op.lightDir == null ? -1 : op.lightDir) * (flip ? -1 : 1) });
  const hopA = pose === 'cheer' ? Math.abs(Math.sin(t * 0.35)) * 40 : 0, bob = Math.sin(t * 0.2) * 5 - hopA, R = 200, cy = -380 + bob, sx = Math.max(0.1, Math.abs(Math.cos(spin * Math.PI)));
  g.save(); g.translate(300 + (op.x || 0), 965); g.scale(flip ? -1 : 1, 1);
  g.save(); g.scale(1, 0.2); g.beginPath(); g.ellipse(0, 0, 150, 44, 0, 0, TAU); g.fillStyle = 'rgba(60,30,20,0.25)'; g.fill(); g.restore();
  // legs + sandals
  for (const s of [-1, 1]) { const kx = s * 70; cel(g, limb([[kx, cy + R * 0.8], [kx + s * 10, -110], [kx + s * 6, -26]], [16, 14, 13]), '#6a4010', 2.6, 3, 2, 1); cel(g, ellP(kx + s * 22, -16, 44, 17), '#7a4a22', 2.6, 4, 3, 2); }
  // the coin body: thick edge, then the face
  g.save(); g.translate(0, cy); g.scale(sx, 1);
  const edge = ellP(16, 8, R, R); cel(g, edge, GOLDD, 5, 8, 6, 3);
  const face = ellP(0, 0, R, R); cel(g, face, GOLD, 5, 22, 14, 8, (h) => { const gr = h.createRadialGradient(-R * 0.4, -R * 0.4, R * 0.1, 0, 0, R); gr.addColorStop(0, 'rgba(255,250,210,0.85)'); gr.addColorStop(0.6, 'rgba(255,220,90,0)'); h.fillStyle = gr; h.fillRect(-R, -R, 2 * R, 2 * R); });
  g.lineWidth = 6; g.strokeStyle = GOLDD; g.setLineDash([14, 12]); g.beginPath(); g.arc(0, 0, R * 0.86, 0, TAU); g.stroke(); g.setLineDash([]);
  // laurel rim at the top (our motif)
  for (let i = -4; i <= 4; i++) { const a = -Math.PI / 2 + i * 0.17; g.save(); g.translate(Math.cos(a) * R * 0.86, Math.sin(a) * R * 0.86); g.rotate(a + Math.PI / 2 + (i < 0 ? -0.5 : 0.5)); cel(g, ellP(0, 0, 22, 9), '#6aa83a', 2.2, 2, 2, 0); g.restore(); }
  g.restore();
  if (sx > 0.45) { g.save(); g.translate(0, cy); g.scale(sx, 1);
    const ex = 62, ey = -24, k = 1.6;
    for (const s of [-1, 1]) bean(g, s * ex + look * 6, ey, k, E, blink, look, GOLD);
    const BRW = { smile: [2, -3, 2], happy: [0, -6, 0], proud: [6, 0, -4], shock: [-4, -14, -8], sad: [-10, -2, 8], sly: [8, 2, 0], smug: [8, 2, 0], love: [0, -6, 0], worried: [-8, -10, 6], dazed: [-6, -8, -2] }[E] || [2, -3, 2];
    for (const s of [-1, 1]) { const by = ey - 48; taper(g, [[s * (ex - 22), by + BRW[0]], [s * ex, by + BRW[1]], [s * (ex + 22), by + BRW[2]]], 7, INK, 0.35); }
    for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * (ex + 34), ey + 44, 18, 10, 0, 0, TAU); g.fillStyle = 'rgba(255,90,60,0.5)'; g.fill(); }
    // a little nose (it gets sniffed a lot)
    taper(g, [[-4, ey + 18], [10, ey + 40], [-6, ey + 46]], 5, GOLDD, 0.3);
    const my = ey + 82, MC = '#7a2238';
    if (E === 'shock' || E === 'dazed') { const p = ellP(0, my + 4, 13, 17); g.fillStyle = MC; g.fill(p); g.lineWidth = 3.4; g.strokeStyle = INK; g.stroke(p); }
    else if (E === 'sad' || E === 'worried') taper(g, arcPts(0, my + 16, 18, Math.PI * 1.2, Math.PI * 1.8, 8), 4.6, INK, 0.3);
    else if (E === 'happy' || E === 'love') { const p = new Path2D(); p.moveTo(-28, my - 4); p.bezierCurveTo(-8, my, 8, my, 28, my - 4); p.bezierCurveTo(20, my + 24, -20, my + 24, -28, my - 4); g.fillStyle = MC; g.fill(p); g.lineWidth = 3.4; g.strokeStyle = INK; g.stroke(p); }
    else if (E === 'proud' || E === 'sly' || E === 'smug') taper(g, [[-20, my], [4, my + 8], [24, my - 9]], 4.6, INK, 0.3);
    else taper(g, arcPts(0, my - 10, 22, Math.PI * 0.2, Math.PI * 0.8, 10), 4.6, INK, 0.3);
    if (E === 'shock' || E === 'worried') sweat(g, R * 0.7, -R * 0.5, 1.2);
    g.restore(); }
  // stubby arms with round hands
  for (const s of [-1, 1]) { const S = [s * R * 0.92 * sx, cy + 30]; let E3, Hd;
    if (pose === 'cheer' || (pose === 'wave' && s > 0)) { const w = pose === 'wave' ? Math.sin(t * 0.5) * 16 : Math.sin(t * 0.4 + s) * 6; E3 = [S[0] + s * 46, S[1] - 50]; Hd = [S[0] + s * 52 + w, S[1] - 112]; }
    else if (pose === 'shrug') { E3 = [S[0] + s * 50, S[1] + 22]; Hd = [S[0] + s * 92, S[1] - 18]; }
    else if (pose === 'point' && s > 0) { E3 = [S[0] + 58, S[1] - 12]; Hd = [S[0] + 114, S[1] - 44]; }
    else if (pose === 'sniff' && s > 0) { E3 = [S[0] - 10, S[1] + 40]; Hd = [S[0] - R * 0.8 * sx + 30, S[1] - 10]; }
    else { E3 = [S[0] + s * 26, S[1] + 56]; Hd = [S[0] + s * 30, S[1] + 104]; }
    cel(g, limb([S, E3, Hd], [14, 13, 12]), '#6a4010', 2.6, 4, 3, 2); cel(g, ellP(Hd[0], Hd[1], 21, 21), '#f6ecd8', 2.6, 3, 2, 1); }
  if (pose === 'sniff') for (let i = 0; i < 3; i++) { const a = (t * 0.12 + i * 0.33) % 1; g.globalAlpha = 1 - a; taper(g, [[-30 + i * 20, cy - 10 - a * 80], [-20 + i * 20 + 10 * Math.sin(t * 0.3 + i), cy - 40 - a * 80]], 5, '#ffffff', 0.4); } g.globalAlpha = 1;
  g.restore(); }

// ---------- lineup (?vccast=N)
const KT = [
  { d: 7.0, a: [['UT_VESP', { expr: 'smug', prop: 'coin' }], ['UT_TITUS', { expr: 'nervous' }], ['UT_FULLER', { expr: 'happy', prop: 'toga' }], ['UT_TANNER', { expr: 'smile' }], ['UT_BUYER', { expr: 'excited', prop: 'jar' }]] },
  { d: 7.0, a: [['UT_TAXMAN', { expr: 'smug', prop: 'tablet' }], ['UT_SUET', { expr: 'thoughtful', prop: 'scroll' }], ['UT_TOUR', { expr: 'surprised' }], ['UT_KID', { expr: 'excited' }], ['DENNY', { expr: 'happy', pose: 'wave' }], ['DENNY', { expr: 'love', pose: 'sniff' }]] },
];
export function utTestActs(n, cam, gy = 0, f = 0) { const L = KT[((n % KT.length) + KT.length) % KT.length], p = cam.position, fw = [0, 0, 0]; const e = cam.matrixWorld.elements; fw[0] = -e[8]; fw[2] = -e[10]; const l = Math.hypot(fw[0], fw[2]); fw[0] /= l; fw[2] /= l; const rt = [-fw[2], 0, fw[0]];
  const W = 2 * L.d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect * 0.92, N = L.a.length;
  return L.a.map(([o, op], i) => { const x = N > 1 ? -W / 2 + W * (i + 0.5) / N : 0, z = L.d + (i % 2) * 0.15; return { o, k: 2, s: o === 'DENNY' ? 0.32 : o === 'UT_KID' ? 0.8 : 1, pos: [p.x + fw[0] * z + rt[0] * x, gy, p.z + fw[2] * z + rt[2] * x], roll: 0, opts: { seed: i + 1, t: f, ...op } }; }); }
