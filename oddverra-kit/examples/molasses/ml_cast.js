// [ML-cast] "The Great Boston Molasses Flood, 1919": outfit table (merged into ODD by main.js), props (into oddverra's HOLD),
// the sidekick card and a cast lineup (?mlcast=N). Everyone is an invented, generic 1919 Bostonian (no real likenesses).
//   DRIP : the sidekick, a living drop of molasses (glossy amber teardrop with a highlight, stubby arms): drawDrip on the 600x1000
//          card. op.expr 'smile'|'happy'|'shock'|'sad'|'worried'|'smug'|'love'|'angry'|'dazed'|'proud', op.pose 'stand'|'wave'|'cheer'|
//          'point'|'shrug'|'cover' (hands over mouth), op.melt 0..1 (slumps into a puddle), op.t frame.
import { OVK, OVH, ovLight, INK } from './oddverra_next.js';
const { cel, taper, line, ellP, limb, arcPts } = OVK;
const TAU = Math.PI * 2;

export const ML_ODD = {
  ML_PAINTER: { shirt: '#e8e2d0', rolled: true, apron: '#8a6a4a', pants: '#4a4a5a', hat: 'cap', hatCol: '#e8e2d0', plainCap: true, hair: 'short', hairCol: '#3a2418', brow: '#3a2418', moustache: '#3a2418', stache: 'bushy',
    build: 'stout', head: 'wide', skin: '#e8b48a', shoes: '#2a2020', noButtons: true },                                    // a tank painter
  ML_BOSS: { coat: true, shirt: '#2a2a34', pants: '#2a2a34', collar: '#f4f1e8', cuff: '#2a2a34', neck: 'tie', neckCol: '#7a1a22', hat: 'top', hatCol: '#1a1a20', hair: 'side', hairCol: '#5a5a60', brow: '#4a4a50',
    moustache: '#5a5a60', build: 'stout', head: 'round', skin: '#f2c4a8', shoes: '#1a1618', waistcoat: true },               // a company man
  ML_LAWYER: { coat: true, shirt: '#3a3428', pants: '#3a3428', collar: '#f4f1e8', cuff: '#3a3428', neck: 'bow', neckCol: '#2a2a3a', hat: 'bowler', hatCol: '#2a2420', hair: 'side', hairCol: '#2a1e18', brow: '#2a1e18',
    glasses: 'pincenez', build: 'thin', head: 'tall', skin: '#f2c8a4', shoes: '#1a1618' },                                  // the company's lawyer
  ML_JUDGE: { coat: true, shirt: '#141418', pants: '#141418', collar: '#f6f3ea', cuff: '#141418', neck: 'tie', neckCol: '#141418', hair: 'side', hairCol: '#d8d8dc', brow: '#a8a8ac', glasses: 'horn',
    build: 'adult', head: 'egg', skin: '#f0c8a8', shoes: '#1a1618' },                                                      // the court-appointed auditor
  ML_WORKER: { shirt: '#7a4a3a', rolled: true, pants: '#3a3a46', suspenders: true, hat: 'cap', hatCol: '#4a4a52', hair: 'short', hairCol: '#2a1e18', brow: '#2a1e18', build: 'adult', head: 'round', skin: '#d8a078',
    shoes: '#2a2020', noButtons: true },                                                                                  // a waterfront worker
  ML_SAILOR: { shirt: '#2a3a6a', pants: '#2a3a6a', collar: '#f4f4f8', hat: 'beanie', hatCol: '#1a2448', hair: 'short', hairCol: '#5a3a2a', brow: '#4a2a1a', build: 'adult', head: 'round', skin: '#f0c098',
    shoes: '#1a1a20', noButtons: true },                                                                                  // a rescuer from a ship in the harbour
  ML_NEWSBOY: { shirt: '#c8b890', pants: '#5a4a3a', hat: 'cap', hatCol: '#6a5a44', hair: 'short', hairCol: '#4a2a18', brow: '#4a2a18', build: 'kid', head: 'round', skin: '#f2c8a4', shoes: '#3a2618', suspenders: true, noButtons: true },
  ML_NONNA: { dress: true, shirt: '#2a2a34', pants: '#2a2a34', collar: '#f0e8d8', shawl: '#7a2e3e', hair: 'bun', hairCol: '#d8d4d0', brow: '#a8a4a0', glasses: 'horn', build: 'stout', head: 'round', skin: '#e8b898', shoes: '#1a1418', earring: true }, // a North End grandmother, decades later
  ML_LOCAL: { shirt: '#f4f0e6', pants: '#4a5a7a', hat: 'straw', hatCol: '#e8d090', hair: 'short', hairCol: '#2a1e18', brow: '#2a1e18', moustache: '#2a1e18', build: 'stout', head: 'wide', skin: '#d8a078', shoes: '#3a2618', noButtons: true }, // a summer local
};
const ML_OPS = ['brushCol'];
export const mlOpts = (op) => { const r = {}; for (const k of ML_OPS) if (op[k] !== undefined) r[k] = op[k]; return r; };

// ---------- props (hand-local: hand at 0,0, up = -y)
const ML_HOLD = {
  brush: (g, op = {}) => { const s = OVH.HSIDE; g.save(); g.translate(s * 6, -20); g.rotate(-s * 0.35); line(g, [[0, 20], [0, -60]], 12, INK); line(g, [[0, 20], [0, -60]], 7, '#c89a5a');
    const b = new Path2D(); b.roundRect(-16, -96, 32, 40, 4); cel(g, b, op.brushCol || '#6a3a1e', 3, 3, 2, 1); g.fillStyle = '#c8ccd6'; g.fillRect(-17, -62, 34, 8); g.strokeStyle = INK; g.lineWidth = 2.4; g.strokeRect(-17, -62, 34, 8);
    g.fillStyle = op.brushCol || '#6a3a1e'; g.beginPath(); g.ellipse(-6, -98, 5, 9, 0, 0, TAU); g.fill(); g.restore(); },
  cup: (g) => { const s = OVH.HSIDE; g.save(); g.translate(s * 8, -26); const c = new Path2D(); c.moveTo(-22, -30); c.lineTo(22, -30); c.lineTo(17, 22); c.lineTo(-17, 22); c.closePath(); cel(g, c, '#e8e4d8', 3, 4, 3, 1); g.fillStyle = '#6a2e0c'; g.beginPath(); g.ellipse(0, -28, 20, 6, 0, 0, TAU); g.fill(); g.restore(); },
  fan: (g, op = {}) => { const s = OVH.HSIDE, a = 0.4 * Math.sin((op.t || 0) * 0.5); g.save(); g.translate(s * 6, -30); g.rotate(a); const p = new Path2D(); p.moveTo(0, 20); p.arc(0, 20, 70, -Math.PI * 0.8, -Math.PI * 0.2); p.closePath(); cel(g, p, '#f0e0b0', 3, 4, 3, 1);
    g.strokeStyle = 'rgba(120,80,40,0.6)'; g.lineWidth = 2; for (let i = 0; i < 7; i++) { const b = -Math.PI * 0.8 + i * Math.PI * 0.1; g.beginPath(); g.moveTo(0, 20); g.lineTo(Math.cos(b) * 68, 20 + Math.sin(b) * 68); g.stroke(); } g.restore(); },
};
Object.assign(OVH.HOLD, ML_HOLD);

// ---------- face bits
const bean = (g, x, y, k, E, blink, look, lidCol) => {
  if (blink >= 1 || E === 'happy' || E === 'laugh') { taper(g, [[x - 12 * k, y + 5 * k], [x, y - 8 * k], [x + 12 * k, y + 5 * k]], 5 * k, INK, 0.35); return; }
  if (E === 'dazed') { g.beginPath(); for (let i = 0; i < 24; i++) { const a = i * 0.55, r = 1.2 * k + i * 0.5 * k; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.lineWidth = 2.8 * k; g.strokeStyle = INK; g.stroke(); return; }
  if (E === 'love') { const r = 14 * k, hp = new Path2D(); hp.moveTo(x, y + r); hp.bezierCurveTo(x - r * 1.5, y - r * 0.1, x - r * 0.9, y - r * 1.3, x, y - r * 0.45); hp.bezierCurveTo(x + r * 0.9, y - r * 1.3, x + r * 1.5, y - r * 0.1, x, y + r); g.fillStyle = '#ff5a7a'; g.fill(hp); g.lineWidth = 2; g.strokeStyle = INK; g.stroke(hp); return; }
  const sh = E === 'shock', rx = (sh ? 11 : 8.5) * k, ry = (sh ? 16 : 12.5) * k * (blink > 0 ? 0.45 : 1), lx = x + look * 4 * k, P = ellP(lx, y, rx, ry);
  g.fillStyle = INK; g.fill(P); g.save(); g.clip(P); g.beginPath(); g.arc(lx - 3 * k, y - 5 * k, (sh ? 3.8 : 3.1) * k, 0, TAU); g.fillStyle = '#fff'; g.fill(); g.restore();
  const lid = { smug: 0.45, sad: 0.25, proud: 0.45, worried: 0.2 }[E]; if (lid && blink < 0.5) { const yl = y - ry + 2 * ry * lid; g.save(); g.clip(ellP(lx, y, rx + 3, ry + 3)); g.fillStyle = lidCol; g.fillRect(lx - rx - 6, y - ry - 8, 2 * rx + 12, yl - (y - ry - 8)); g.restore(); taper(g, [[lx - rx - 2, yl], [lx + rx + 2, yl]], 3 * k, INK, 0.3); } };
const sweat = (g, sx, sy, k = 1) => { g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(sx + 12 * k, sy + 22 * k, sx, sy + 28 * k); g.quadraticCurveTo(sx - 12 * k, sy + 22 * k, sx, sy); g.fillStyle = '#9fd8ff'; g.fill(); g.lineWidth = 2.2; g.strokeStyle = INK; g.stroke(); };

// ---------- DRIP (local frame: ground at 0, up = -y; card 600x1000, feet at (300, 965))
const DC = { body: '#8a3e0e', dark: '#4a1c06', light: '#e08a2a', glint: '#ffe2b0', cheek: 'rgba(255,120,90,0.55)' };
export function drawDrip(g, o = {}, op = {}) {
  const E = op.expr || 'smile', t = op.t || 0, flip = !!op.flip, blink = op.blink || 0, look = op.look || 0, pose = op.pose || 'stand', melt = op.melt || 0;
  ovLight({ ...op, lightDir: (op.lightDir == null ? -1 : op.lightDir) * (flip ? -1 : 1) });
  const hop = pose === 'cheer' ? Math.abs(Math.sin(t * 0.35)) * 40 : 0, wob = Math.sin(t * 0.25) * 6, sq = 1 + melt * 0.6, H0 = 560 * (1 - melt * 0.55), W0 = 190 * sq;
  g.save(); g.translate(300 + (op.x || 0), 965); g.scale(flip ? -1 : 1, 1);
  g.save(); g.scale(1, 0.22); g.beginPath(); g.ellipse(0, 0, W0 * 1.1, 60, 0, 0, TAU); g.fillStyle = 'rgba(40,20,10,0.28)'; g.fill(); g.restore();
  // teardrop body: round bottom, pointed curling tip
  const by = -hop, top = by - H0, p = new Path2D(); p.moveTo(wob * 0.6, top); p.bezierCurveTo(W0 * 0.35, top + H0 * 0.28, W0 * 1.05, top + H0 * 0.5, W0 * 0.98, by - H0 * 0.28);
  p.bezierCurveTo(W0 * 0.92, by + 4, -W0 * 0.92, by + 4, -W0 * 0.98, by - H0 * 0.28); p.bezierCurveTo(-W0 * 1.05, top + H0 * 0.5, -W0 * 0.35, top + H0 * 0.28, wob * 0.6, top); p.closePath();
  cel(g, p, DC.body, 5, 22, 14, 8, (h) => { const gr = h.createRadialGradient(-W0 * 0.3, by - H0 * 0.55, 10, 0, by - H0 * 0.3, W0 * 1.2); gr.addColorStop(0, 'rgba(255,170,70,0.75)'); gr.addColorStop(0.5, 'rgba(180,80,20,0.2)'); gr.addColorStop(1, 'rgba(40,14,4,0.5)'); h.fillStyle = gr; h.fillRect(-W0 * 1.2, top - 20, W0 * 2.4, H0 + 40); });
  // glossy highlights
  g.fillStyle = DC.glint; g.globalAlpha = 0.85; g.beginPath(); g.ellipse(-W0 * 0.5, by - H0 * 0.52, W0 * 0.12, H0 * 0.12, -0.35, 0, TAU); g.fill(); g.beginPath(); g.ellipse(-W0 * 0.36, by - H0 * 0.34, W0 * 0.05, H0 * 0.04, -0.35, 0, TAU); g.fill(); g.globalAlpha = 1;
  taper(g, arcPts(0, by - H0 * 0.32, W0 * 0.88, Math.PI * 0.15, Math.PI * 0.55, 10), 6, 'rgba(255,190,110,0.55)', 0.3);
  // drips running off the base
  for (const [x, L] of [[-W0 * 0.6, 34], [W0 * 0.45, 22]]) { g.fillStyle = DC.body; g.beginPath(); g.moveTo(x - 10, by - 8); g.quadraticCurveTo(x - 9, by + L, x, by + L + 6); g.quadraticCurveTo(x + 9, by + L, x + 10, by - 8); g.fill(); }
  const ex = 58 * sq, ey = by - H0 * 0.42, k = 1.5;
  for (const s of [-1, 1]) bean(g, s * ex + look * 6, ey, k, E, blink, look, DC.body);
  const BRW = { smile: [2, -3, 2], happy: [0, -6, 0], proud: [6, 0, -4], shock: [-4, -14, -8], sad: [-10, -2, 8], smug: [8, 2, 0], love: [0, -6, 0], angry: [-10, 4, 12], worried: [-8, -10, 6], dazed: [-6, -8, -2] }[E] || [2, -3, 2];
  for (const s of [-1, 1]) { const yb = ey - 44; taper(g, [[s * (ex - 20), yb + BRW[0]], [s * ex, yb + BRW[1]], [s * (ex + 20), yb + BRW[2]]], 7, INK, 0.35); }
  for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * (ex + 34), ey + 40, 18, 10, 0, 0, TAU); g.fillStyle = DC.cheek; g.fill(); }
  const my = ey + 64, MC = '#5a1420';
  if (pose !== 'cover') {
    if (E === 'shock' || E === 'dazed') { const q = ellP(0, my + 4, 13, 17); g.fillStyle = MC; g.fill(q); g.lineWidth = 3.4; g.strokeStyle = INK; g.stroke(q); }
    else if (E === 'sad' || E === 'angry' || E === 'worried') taper(g, arcPts(0, my + 16, 16, Math.PI * 1.2, Math.PI * 1.8, 8), 4.6, INK, 0.3);
    else if (E === 'happy' || E === 'love') { const q = new Path2D(); q.moveTo(-24, my - 4); q.bezierCurveTo(-8, my, 8, my, 24, my - 4); q.bezierCurveTo(18, my + 22, -18, my + 22, -24, my - 4); g.fillStyle = MC; g.fill(q); g.lineWidth = 3.4; g.strokeStyle = INK; g.stroke(q); }
    else if (E === 'proud' || E === 'smug') taper(g, [[-18, my], [4, my + 7], [22, my - 8]], 4.6, INK, 0.3);
    else taper(g, arcPts(0, my - 10, 20, Math.PI * 0.2, Math.PI * 0.8, 10), 4.6, INK, 0.3); }
  if (E === 'shock' || E === 'worried') sweat(g, W0 * 0.75, by - H0 * 0.6, 1.2);
  // stubby syrup arms
  for (const s of [-1, 1]) { const S = [s * W0 * 0.9, by - H0 * 0.26]; let E3, Hd;
    if (pose === 'cheer' || (pose === 'wave' && s > 0)) { const w = pose === 'wave' ? Math.sin(t * 0.5) * 16 : Math.sin(t * 0.4 + s) * 6; E3 = [S[0] + s * 46, S[1] - 50]; Hd = [S[0] + s * 52 + w, S[1] - 112]; }
    else if (pose === 'cover') { E3 = [S[0] + s * 20, S[1] - 30]; Hd = [s * 26, my - 2]; }
    else if (pose === 'shrug') { E3 = [S[0] + s * 50, S[1] + 22]; Hd = [S[0] + s * 92, S[1] - 18]; }
    else if (pose === 'point' && s > 0) { E3 = [S[0] + 58, S[1] - 12]; Hd = [S[0] + 114, S[1] - 44]; }
    else { E3 = [S[0] + s * 26, S[1] + 50]; Hd = [S[0] + s * 30, S[1] + 92]; }
    cel(g, limb([S, E3, Hd], [16, 14, 13]), DC.body, 2.6, 4, 3, 2); cel(g, ellP(Hd[0], Hd[1], 20, 18), DC.body, 2.6, 4, 3, 2); g.fillStyle = 'rgba(255,200,130,0.6)'; g.beginPath(); g.ellipse(Hd[0] - 6, Hd[1] - 6, 6, 4, -0.4, 0, TAU); g.fill(); }
  g.restore(); }

// ---------- lineup (?mlcast=N)
const KT = [
  { d: 7.0, a: [['ML_PAINTER', { expr: 'smile', prop: 'brush' }], ['ML_BOSS', { expr: 'smug' }], ['ML_LAWYER', { expr: 'angry' }], ['ML_JUDGE', { expr: 'stern', prop: 'mallet' }], ['ML_WORKER', { expr: 'shock' }], ['ML_SAILOR', { expr: 'determined' }]] },
  { d: 5.4, a: [['ML_NEWSBOY', { expr: 'grin', prop: 'newspaper' }], ['ML_NONNA', { expr: 'smile' }], ['ML_LOCAL', { expr: 'amused', prop: 'fan' }], ['DRIP', { expr: 'happy', pose: 'wave' }], ['DRIP', { expr: 'shock', pose: 'cover' }], ['DRIP', { expr: 'sad', pose: 'stand', melt: 0.6 }]] },
  { d: 8.5, a: [['HORSE', { expr: 'wide' }], ['DRIP', { expr: 'love', pose: 'cheer' }]] },
];
export function mlTestActs(n, cam, gy = 0, f = 0) { const L = KT[((n % KT.length) + KT.length) % KT.length], p = cam.position, fw = [0, 0, 0]; const e = cam.matrixWorld.elements; fw[0] = -e[8]; fw[2] = -e[10]; const l = Math.hypot(fw[0], fw[2]); fw[0] /= l; fw[2] /= l; const rt = [-fw[2], 0, fw[0]];
  const W = 2 * L.d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect * 0.92, N = L.a.length;
  return L.a.map(([o, op], i) => { const x = N > 1 ? -W / 2 + W * (i + 0.5) / N : 0, z = L.d + (i % 2) * 0.15; return { o, k: 2, s: o === 'DRIP' ? 0.32 : o === 'ML_NEWSBOY' ? 0.8 : 1, pos: [p.x + fw[0] * z + rt[0] * x, gy, p.z + fw[2] * z + rt[2] * x], roll: 0, opts: { seed: i + 1, t: f, ...op } }; }); }
