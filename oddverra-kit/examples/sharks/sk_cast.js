// [SK-cast] "Sharks are older than trees": outfit table (merged into ODD by main.js), one drawn card and a cast lineup (?skcast=N).
//   SHARKY : our cartoon shark host (a friendly grey-blue shark with a white belly): drawSharky on the 600x1000 card, side view facing
//            +x (op.flip faces left), floating mid-card (the card bottom is NOT the belly: y = 0.75 of the card). op.expr 'smile'|'happy'|
//            'smug'|'shock'|'proud'|'love'|'worried'|'cool'|'laugh', op.pose 'swim'|'wave'|'point'|'shrug'|'cheer', op.shades (sunglasses),
//            op.helmet (a fishbowl space helmet), op.sweat, op.t frame.
// The kid is an invented generic design. No logos or brand marks anywhere.
import { OVK, ovLight, INK } from './oddverra_next.js';
const { cel, taper, line, ellP, limb, arcPts } = OVK;
const TAU = Math.PI * 2;

export const SK_ODD = {
  SK_KID: { shirt: '#e8503a', pants: '#3a5a8a', hair: 'curly', hairCol: '#3a2214', brow: '#3a2214', build: 'kid', head: 'round', skin: '#c88a62', shoes: '#f2f2f6', noButtons: true },   // payoff: a kid up in the oak
  SK_GUIDE: { shirt: '#2a4a6a', pants: '#3a3440', collar: '#f4f0e6', cuff: '#2a4a6a', neck: 'tie', neckCol: '#d8a040', hair: 'bun', hairCol: '#5a3a2a', brow: '#4a2a1a', glasses: 'horn', lashes: true, head: 'egg', skin: '#e8b898', shoes: '#2a1a24', build: 'thin' }, // museum guide
};
const SK_OPS = [];
export const skOpts = (op) => { const r = {}; for (const k of SK_OPS) if (op[k] !== undefined) r[k] = op[k]; return r; };

const TOP = '#5a86b0', TOPD = '#3a5f86', BELLY = '#f6f1e4', FINC = '#4a74a0';
const eye = (g, x, y, k, E, blink, look) => {
  if (blink >= 1 || E === 'happy' || E === 'laugh') { taper(g, [[x - 14 * k, y + 6 * k], [x, y - 9 * k], [x + 14 * k, y + 6 * k]], 6 * k, INK, 0.35); return; }
  if (E === 'love') { const r = 16 * k, hp = new Path2D(); hp.moveTo(x, y + r); hp.bezierCurveTo(x - r * 1.5, y - r * 0.1, x - r * 0.9, y - r * 1.3, x, y - r * 0.45); hp.bezierCurveTo(x + r * 0.9, y - r * 1.3, x + r * 1.5, y - r * 0.1, x, y + r); g.fillStyle = '#ff5a7a'; g.fill(hp); g.lineWidth = 2.4; g.strokeStyle = INK; g.stroke(hp); return; }
  const sh = E === 'shock', rx = (sh ? 15 : 12) * k, ry = (sh ? 21 : 17) * k * (blink > 0 ? 0.45 : 1), lx = x + look * 5 * k, P = ellP(lx, y, rx, ry);
  g.fillStyle = '#fff'; g.fill(P); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(P);
  const pP = ellP(lx + 3 * k, y + 1 * k, rx * 0.62, ry * 0.7); g.fillStyle = INK; g.fill(pP); g.beginPath(); g.arc(lx, y - 5 * k, 3.4 * k, 0, TAU); g.fillStyle = '#fff'; g.fill();
  const lid = { smug: 0.42, proud: 0.4, worried: 0.18, cool: 0.5 }[E]; if (lid && blink < 0.5) { const yl = y - ry + 2 * ry * lid; g.save(); g.clip(ellP(lx, y, rx + 3, ry + 3)); g.fillStyle = TOP; g.fillRect(lx - rx - 6, y - ry - 8, 2 * rx + 12, yl - (y - ry - 8)); g.restore(); taper(g, [[lx - rx - 2, yl], [lx + rx + 2, yl]], 3.4 * k, INK, 0.3); } };

export function drawSharky(g, o = {}, op = {}) {
  const E = op.expr || 'smile', t = op.t || 0, flip = !!op.flip, blink = op.blink || 0, look = op.look || 0, pose = op.pose || 'swim';
  ovLight({ ...op, lightDir: (op.lightDir == null ? -1 : op.lightDir) * (flip ? -1 : 1) });
  const hop = pose === 'cheer' ? Math.abs(Math.sin(t * 0.35)) * 30 : 0, bob = Math.sin(t * 0.16) * 8 - hop, wag = Math.sin(t * (pose === 'swim' ? 0.42 : 0.25)) * (pose === 'swim' ? 0.22 : 0.1);
  g.save(); g.translate(300 + (op.x || 0), 700 + bob); g.scale(flip ? -1 : 1, 1); g.rotate(Math.sin(t * 0.12) * 0.03);
  // tail (heterocercal, wagging)
  g.save(); g.translate(-200, -6); g.rotate(wag); const tl = new Path2D(); tl.moveTo(20, -18); tl.quadraticCurveTo(-30, -60, -86, -132); tl.quadraticCurveTo(-60, -50, -44, -4); tl.quadraticCurveTo(-64, 40, -78, 78); tl.quadraticCurveTo(-24, 46, 20, 22); tl.closePath(); cel(g, tl, FINC, 5, 10, 8, 4); g.restore();
  // pectoral + pelvic fins behind the body (far side)
  const pf = (ang, x, y, s, col) => { g.save(); g.translate(x, y); g.rotate(ang); const p = new Path2D(); p.moveTo(0, -10); p.quadraticCurveTo(40 * s, 20 * s, 30 * s, 92 * s); p.quadraticCurveTo(-6, 50 * s, -24 * s, 8); p.closePath(); cel(g, p, col, 4.6, 6, 5, 3); g.restore(); };
  pf(0.5, 60, 50, 0.8, TOPD); pf(0.6, -110, 48, 0.5, TOPD);
  // dorsal fin
  const df = new Path2D(); df.moveTo(-40, -70); df.quadraticCurveTo(-10, -150, 10, -176); df.quadraticCurveTo(30, -110, 70, -66); df.closePath(); cel(g, df, FINC, 5, 10, 8, 4);
  // body: torpedo with a rounded snout
  const B = new Path2D(); B.moveTo(-220, -10); B.bezierCurveTo(-150, -70, 40, -100, 170, -72); B.bezierCurveTo(240, -58, 272, -20, 268, 8); B.bezierCurveTo(262, 40, 210, 70, 130, 78); B.bezierCurveTo(10, 92, -150, 50, -220, 12); B.closePath();
  cel(g, B, TOP, 5.5, 16, 12, 6, (h) => { h.fillStyle = BELLY; h.beginPath(); h.moveTo(-230, 6); h.bezierCurveTo(-120, 30, 40, 30, 150, 14); h.bezierCurveTo(220, 6, 262, 8, 280, 14); h.lineTo(280, 140); h.lineTo(-230, 140); h.closePath(); h.fill(); h.fillStyle = 'rgba(255,255,255,0.22)'; h.beginPath(); h.ellipse(40, -62, 120, 14, -0.06, 0, TAU); h.fill(); });
  // gills
  for (let i = 0; i < 3; i++) taper(g, [[96 - i * 18, -26], [90 - i * 18, 4], [96 - i * 18, 30]], 4.4, 'rgba(43,29,74,0.75)', 0.4);
  // near pectoral fin (waves in 'wave' / 'cheer', points in 'point')
  const fa = pose === 'wave' ? -0.9 + Math.sin(t * 0.55) * 0.5 : pose === 'cheer' ? -1.1 + Math.sin(t * 0.45) * 0.3 : pose === 'point' ? -1.45 : pose === 'shrug' ? -0.4 : 0.35 + Math.sin(t * 0.3) * 0.1;
  pf(fa, 70, 46, 1.0, FINC);
  // face
  const ex = 168, ey = -30, k = 1.5; eye(g, ex, ey, k, E, blink, look);
  const BRW = { smile: [2, -3], happy: [0, -6], proud: [6, 0], shock: [-6, -16], worried: [-10, -12], smug: [8, 2], cool: [6, 2], love: [0, -6], laugh: [0, -8] }[E] || [2, -3];
  taper(g, [[ex - 26, ey - 40 + BRW[0]], [ex, ey - 46 + BRW[1]], [ex + 24, ey - 40 + BRW[0] * 0.5]], 7, INK, 0.35);
  g.beginPath(); g.ellipse(ex + 40, ey + 34, 16, 9, 0, 0, TAU); g.fillStyle = 'rgba(255,120,150,0.55)'; g.fill();
  const MC = '#7a2238', my = 30;
  if (E === 'shock') { const p = ellP(206, my, 20, 24); g.fillStyle = MC; g.fill(p); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(p); }
  else if (E === 'worried') taper(g, arcPts(214, my + 22, 26, Math.PI * 1.2, Math.PI * 1.8, 8), 5, INK, 0.3);
  else { const open = E === 'happy' || E === 'laugh' || E === 'love' || E === 'smile', w2 = open ? 1 : 0.8; const p = new Path2D(); p.moveTo(120, my - 4); p.bezierCurveTo(160, my + (open ? 26 : 10), 220, my + (open ? 24 : 8), 252, my - 14); if (open) p.bezierCurveTo(226, my + 44, 150, my + 46, 120, my - 4); else p.lineTo(120, my - 4);
    if (open) { g.fillStyle = MC; g.fill(p); g.save(); g.clip(p); g.fillStyle = '#fff'; for (let i = 0; i < 7; i++) { const x = 128 + i * 18 * w2; g.beginPath(); g.moveTo(x, my - 10); g.lineTo(x + 8, my + 10 + (i % 2) * 2); g.lineTo(x + 16, my - 10); g.fill(); } g.restore(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(p); }
    else taper(g, [[120, my - 2], [180, my + 12], [248, my - 16]], 5, INK, 0.3); }
  if (op.shades || E === 'cool') { const sp = new Path2D(); sp.roundRect(ex - 34, ey - 20, 76, 38, 14); g.fillStyle = '#121218'; g.fill(sp); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(sp); g.fillStyle = 'rgba(140,200,255,0.55)'; g.beginPath(); g.ellipse(ex - 8, ey - 8, 16, 5, -0.4, 0, TAU); g.fill(); line(g, [[ex - 34, ey - 6], [ex - 80, ey - 12]], 5, '#121218'); }
  if (op.sweat || E === 'worried') { const sx = 40, sy = -96; g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(sx + 14, sy + 26, sx, sy + 34); g.quadraticCurveTo(sx - 14, sy + 26, sx, sy); g.fillStyle = '#9fd8ff'; g.fill(); g.lineWidth = 2.4; g.strokeStyle = INK; g.stroke(); }
  if (op.helmet) { const hb = ellP(150, -10, 170, 150); g.fillStyle = 'rgba(190,230,255,0.18)'; g.fill(hb); g.lineWidth = 6; g.strokeStyle = 'rgba(230,248,255,0.9)'; g.stroke(hb); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(hb);
    g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.ellipse(90, -110, 46, 14, -0.5, 0, TAU); g.fill(); g.save(); g.beginPath(); g.ellipse(0, 4, 26, 128, 0, -Math.PI / 2, Math.PI / 2); g.lineWidth = 16; g.strokeStyle = INK; g.stroke(); g.lineWidth = 10; g.strokeStyle = '#d8dce6'; g.stroke(); g.restore(); }
  g.restore(); }

// ---------- lineup (?skcast=N)
const KT = [
  { d: 4.6, a: [['SHARKY', { expr: 'smile', pose: 'swim' }], ['SHARKY', { expr: 'shock', pose: 'shrug', flip: true }], ['SHARKY', { expr: 'cool', pose: 'wave', shades: 1 }]] },
  { d: 4.6, a: [['SHARKY', { expr: 'smug', pose: 'point', helmet: 1 }], ['SHARKY', { expr: 'worried', pose: 'swim' }], ['SK_KID', { expr: 'laugh' }], ['SK_GUIDE', { expr: 'smile' }]] },
];
export function skTestActs(n, cam, gy = 0, f = 0) { const L = KT[((n % KT.length) + KT.length) % KT.length], p = cam.position, fw = [0, 0, 0]; const e = cam.matrixWorld.elements; fw[0] = -e[8]; fw[2] = -e[10]; const l = Math.hypot(fw[0], fw[2]); fw[0] /= l; fw[2] /= l; const rt = [-fw[2], 0, fw[0]];
  const W = 2 * L.d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect * 0.92, N = L.a.length;
  return L.a.map(([o, op], i) => { const x = N > 1 ? -W / 2 + W * (i + 0.5) / N : 0, z = L.d + (i % 2) * 0.15; return { o, k: 2, s: o === 'SHARKY' ? 0.5 : o === 'SK_KID' ? 0.8 : 1, pos: [p.x + fw[0] * z + rt[0] * x, gy, p.z + fw[2] * z + rt[2] * x], roll: 0, opts: { seed: i + 1, t: f, ...op } }; }); }
