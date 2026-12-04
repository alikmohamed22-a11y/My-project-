// [MB-cast] "This little girl got mailed" (Parcel Post, Idaho, Feb 1914): outfit table (merged into ODD by main.js), props (into oddverra's
// HOLD), the sidekick card and a cast lineup (?mbcast=N). May is shown as a generic cartoon girl (no photo likeness); everyone else is an
// invented, generic 1914 Idahoan / postal worker.
//   STAMPY : the sidekick, a living postage stamp (cream perforated border, red field with a little postmark sun, stubby arms and legs):
//            drawStampy on the 600x1000 card. op.expr 'smile'|'happy'|'shock'|'sad'|'worried'|'smug'|'love'|'proud'|'dazed',
//            op.pose 'stand'|'wave'|'cheer'|'point'|'shrug'|'cover', op.t frame, op.col field colour.
import { OVK, OVH, ovLight, INK } from './oddverra_next.js';
const { cel, taper, line, ellP, limb, arcPts } = OVK;
const TAU = Math.PI * 2;

export const MB_ODD = {
  MB_MAY: { lashes: true, dress: true, short: true, shirt: '#d8443a', pants: '#d8443a', collar: '#fbf4e6', cuff: '#fbf4e6', hat: 'ladyhat', hatCol: '#f2e2b8', hair: 'long', hairCol: '#9a5a2a',
    build: 'kid', head: 'round', skin: '#ffdcc0', shoes: '#4a2a22', stamps: 4 },                                       // May, in her red winter coat with the stamps on it
  MB_CLERK: { shirt: '#eef0f4', waistcoat: true, pants: '#2a3350', collar: '#ffffff', neck: 'tie', neckCol: '#8a1e26', hat: 'cap', hatCol: '#26304a', capBadge: true, satchel: '#8a5a32',
    hair: 'short', hairCol: '#3a2418', brow: '#3a2418', moustache: '#3a2418', build: 'adult', head: 'round', skin: '#f0c098', shoes: '#1a1618' },   // a railway mail clerk (her relative)
  MB_PM: { shirt: '#f4f0e6', rolled: true, waistcoat: true, pants: '#3a3a46', collar: '#ffffff', neck: 'bow', neckCol: '#2a3a6a', hair: 'side', hairCol: '#6a6a70', brow: '#5a5a60', glasses: 'horn',
    moustache: '#6a6a70', stache: 'bushy', build: 'stout', head: 'wide', skin: '#f2c4a8', shoes: '#2a2020' },          // the Grangeville post office clerk
  MB_MOM: { lashes: true, dress: true, shirt: '#3a5a8a', pants: '#3a5a8a', collar: '#f6f0e2', cuff: '#f6f0e2', hat: 'ladyhat', hatCol: '#7a2e3e', hair: 'bun', hairCol: '#6a3a1e', head: 'egg',
    skin: '#f6d0b0', shoes: '#3a2a22', earring: true },
  MB_DAD: { shirt: '#c8a070', pants: '#4a4a5a', suspenders: true, hat: 'wide', hatCol: '#5a4030', hair: 'short', hairCol: '#4a2a18', brow: '#4a2a18', moustache: '#4a2a18', build: 'adult', head: 'round',
    skin: '#e8b48a', shoes: '#2a2020', noButtons: true },
  MB_GRANDMA: { lashes: true, dress: true, shirt: '#6a3a6a', pants: '#6a3a6a', collar: '#f4eee0', shawl: '#d8a040', hair: 'bun', hairCol: '#e0dcd8', brow: '#b0aca8', glasses: 'horn', build: 'stout', head: 'round',
    skin: '#f0c4a4', shoes: '#2a1a1a' },
  MB_GRANDPA: { shirt: '#f0ece0', pants: '#4a3a2e', suspenders: true, hair: 'receding', hairCol: '#e8e4e0', brow: '#c8c4c0', moustache: '#e8e4e0', stache: 'bushy', build: 'old', head: 'wide', skin: '#e8b898',
    shoes: '#2a1a14', noButtons: true },
  MB_OFFICIAL: { coat: true, shirt: '#22222c', pants: '#22222c', collar: '#f6f3ea', cuff: '#22222c', neck: 'tie', neckCol: '#1a1a24', hat: 'bowler', hatCol: '#1a1a20', hair: 'side', hairCol: '#4a3a30',
    brow: '#3a2a20', glasses: 'pincenez', build: 'adult', head: 'egg', skin: '#f2c8a4', shoes: '#141014', waistcoat: true },   // a generic Post Office Department official
  MB_FARMER: { shirt: '#5a7a9a', pants: '#3a3a46', suspenders: true, hat: 'straw', hatCol: '#e0c080', hair: 'short', hairCol: '#2a1e18', brow: '#2a1e18', beardShort: true, beardCol: '#2a1e18',
    build: 'stout', head: 'round', skin: '#d8a078', shoes: '#3a2618', noButtons: true },
};
const MB_OPS = ['parcelCol', 'stamps'];
export const mbOpts = (op) => { const r = {}; for (const k of MB_OPS) if (op[k] !== undefined) r[k] = op[k]; return r; };

// ---------- props (hand-local: hand at 0,0, up = -y)
const perf = (g, x, y, w, h, r, col) => { g.fillStyle = col; for (let k = 0; k <= 6; k++) { for (const yy of [y, y + h]) { g.beginPath(); g.arc(x + k * w / 6, yy, r, 0, TAU); g.fill(); } for (const xx of [x, x + w]) { g.beginPath(); g.arc(xx, y + k * h / 6, r, 0, TAU); g.fill(); } } };
const MB_HOLD = {
  stamp: (g) => { const s = OVH.HSIDE; g.save(); g.translate(s * 10, -34); g.rotate(s * 0.2); g.fillStyle = '#fbf6ea'; g.fillRect(-20, -24, 40, 48); g.fillStyle = '#c8323c'; g.fillRect(-14, -18, 28, 36); g.fillStyle = '#fbf6ea'; g.beginPath(); g.arc(0, -3, 8, 0, TAU); g.fill();
    perf(g, -20, -24, 40, 48, 2.4, '#d8c8b0'); g.strokeStyle = INK; g.lineWidth = 2; g.strokeRect(-20, -24, 40, 48); g.restore(); },
  parcel: (g, op = {}) => { const s = OVH.HSIDE; g.save(); g.translate(s * 14, -40); g.rotate(s * 0.08); const p = new Path2D(); p.rect(-46, -34, 92, 64); cel(g, p, op.parcelCol || '#c89a62', 3, 4, 3, 1);
    g.strokeStyle = '#f4ecd8'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, -34); g.lineTo(0, 30); g.moveTo(-46, -2); g.lineTo(46, -2); g.stroke(); g.fillStyle = '#fbf6ea'; g.fillRect(12, -28, 24, 18); g.fillStyle = '#c8323c'; g.fillRect(16, -25, 16, 12); g.restore(); },
  rulebook: (g) => { const s = OVH.HSIDE; g.save(); g.translate(s * 12, -40); g.rotate(-s * 0.15); const p = new Path2D(); p.roundRect(-34, -46, 68, 90, 4); cel(g, p, '#2a4a7a', 3, 4, 3, 1);
    g.fillStyle = '#e8c870'; g.fillRect(-24, -30, 48, 6); g.fillRect(-24, 22, 48, 4); g.fillStyle = '#f4ecd8'; g.fillRect(-20, -14, 40, 20); g.fillStyle = '#2a4a7a'; g.fillRect(-14, -8, 28, 3); g.fillRect(-14, -1, 20, 3); g.restore(); },
  ticket: (g) => { const s = OVH.HSIDE; g.save(); g.translate(s * 12, -30); g.rotate(s * 0.25); const p = new Path2D(); p.roundRect(-30, -16, 60, 32, 4); cel(g, p, '#f2d890', 2.4, 3, 2, 0);
    g.fillStyle = '#8a3a1a'; g.fillRect(-22, -8, 30, 4); g.fillRect(-22, 2, 20, 4); g.setLineDash([3, 3]); g.strokeStyle = '#8a3a1a'; g.lineWidth = 2; g.beginPath(); g.moveTo(14, -14); g.lineTo(14, 14); g.stroke(); g.setLineDash([]); g.restore(); },
  cookie: (g) => { const s = OVH.HSIDE; g.save(); g.translate(s * 8, -22); cel(g, ellP(0, 0, 20, 20), '#d8a050', 2.4, 3, 2, 0); g.fillStyle = '#5a2e14'; for (const [x, y] of [[-6, -6], [7, -2], [-2, 8], [8, 9]]) { g.beginPath(); g.arc(x, y, 3, 0, TAU); g.fill(); } g.restore(); },
};
Object.assign(OVH.HOLD, MB_HOLD);

// ---------- face bits
const bean = (g, x, y, k, E, blink, look, lidCol) => {
  if (blink >= 1 || E === 'happy' || E === 'laugh') { taper(g, [[x - 12 * k, y + 5 * k], [x, y - 8 * k], [x + 12 * k, y + 5 * k]], 5 * k, INK, 0.35); return; }
  if (E === 'dazed') { g.beginPath(); for (let i = 0; i < 24; i++) { const a = i * 0.55, r = 1.2 * k + i * 0.5 * k; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.lineWidth = 2.8 * k; g.strokeStyle = INK; g.stroke(); return; }
  if (E === 'love') { const r = 14 * k, hp = new Path2D(); hp.moveTo(x, y + r); hp.bezierCurveTo(x - r * 1.5, y - r * 0.1, x - r * 0.9, y - r * 1.3, x, y - r * 0.45); hp.bezierCurveTo(x + r * 0.9, y - r * 1.3, x + r * 1.5, y - r * 0.1, x, y + r); g.fillStyle = '#ff5a7a'; g.fill(hp); g.lineWidth = 2; g.strokeStyle = INK; g.stroke(hp); return; }
  const sh = E === 'shock', rx = (sh ? 11 : 8.5) * k, ry = (sh ? 16 : 12.5) * k * (blink > 0 ? 0.45 : 1), lx = x + look * 4 * k, P = ellP(lx, y, rx, ry);
  g.fillStyle = INK; g.fill(P); g.save(); g.clip(P); g.beginPath(); g.arc(lx - 3 * k, y - 5 * k, (sh ? 3.8 : 3.1) * k, 0, TAU); g.fillStyle = '#fff'; g.fill(); g.restore();
  const lid = { smug: 0.45, sad: 0.25, proud: 0.45, worried: 0.2 }[E]; if (lid && blink < 0.5) { const yl = y - ry + 2 * ry * lid; g.save(); g.clip(ellP(lx, y, rx + 3, ry + 3)); g.fillStyle = lidCol; g.fillRect(lx - rx - 6, y - ry - 8, 2 * rx + 12, yl - (y - ry - 8)); g.restore(); taper(g, [[lx - rx - 2, yl], [lx + rx + 2, yl]], 3 * k, INK, 0.3); } };
const sweat = (g, sx, sy, k = 1) => { g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(sx + 12 * k, sy + 22 * k, sx, sy + 28 * k); g.quadraticCurveTo(sx - 12 * k, sy + 22 * k, sx, sy); g.fillStyle = '#9fd8ff'; g.fill(); g.lineWidth = 2.2; g.strokeStyle = INK; g.stroke(); };

// ---------- STAMPY (local frame: ground at 0, up = -y; card 600x1000, feet at (300, 965))
export function drawStampy(g, o = {}, op = {}) {
  const E = op.expr || 'smile', t = op.t || 0, flip = !!op.flip, blink = op.blink || 0, look = op.look || 0, pose = op.pose || 'stand', FC = op.col || '#d8343a';
  ovLight({ ...op, lightDir: (op.lightDir == null ? -1 : op.lightDir) * (flip ? -1 : 1) });
  const hop = pose === 'cheer' ? Math.abs(Math.sin(t * 0.35)) * 46 : 0, sway = Math.sin(t * 0.22) * 0.05, W0 = 330, H0 = 420, by = -150 - hop, top = by - H0;
  g.save(); g.translate(300 + (op.x || 0), 965); g.scale(flip ? -1 : 1, 1);
  g.save(); g.scale(1, 0.22); g.beginPath(); g.ellipse(0, 0, W0 * 0.55, 60, 0, 0, TAU); g.fillStyle = 'rgba(30,20,40,0.28)'; g.fill(); g.restore();
  // legs
  for (const s of [-1, 1]) { const st = pose === 'cheer' ? Math.sin(t * 0.35 + s) * 10 : 0; cel(g, limb([[s * 60, by - 6], [s * 66 + st, by + 70], [s * 70, -18]], [16, 14, 13]), '#2b2440', 2.4, 3, 2, 1);
    const sh = new Path2D(); sh.ellipse(s * 82, -14, 40, 18, 0, 0, TAU); cel(g, sh, '#2b2440', 2.4, 3, 2, 1); }
  g.save(); g.rotate(sway); g.translate(0, by - H0 / 2);
  // perforated cream border (scalloped), then the coloured field
  const bx = -W0 / 2, byy = -H0 / 2, n = 9, m = 11, r = 15, P = new Path2D(); P.rect(bx, byy, W0, H0);
  g.fillStyle = 'rgba(20,10,30,0.22)'; g.fillRect(bx + 10, byy + 14, W0, H0);
  cel(g, P, '#fbf3e2', 5, 10, 8, 3);
  g.save(); g.globalCompositeOperation = 'destination-out'; for (let k = 0; k <= n; k++) { for (const yy of [byy, byy + H0]) { g.beginPath(); g.arc(bx + k * W0 / n, yy, r, 0, TAU); g.fill(); } } for (let k = 0; k <= m; k++) { for (const xx of [bx, bx + W0]) { g.beginPath(); g.arc(xx, byy + k * H0 / m, r, 0, TAU); g.fill(); } } g.restore();
  const F = new Path2D(); F.rect(bx + 38, byy + 40, W0 - 76, H0 - 80); cel(g, F, FC, 3.4, 8, 6, 2, (h) => { const gr = h.createLinearGradient(0, byy, 0, byy + H0); gr.addColorStop(0, 'rgba(255,190,150,0.45)'); gr.addColorStop(1, 'rgba(60,10,20,0.35)'); h.fillStyle = gr; h.fillRect(bx, byy, W0, H0); });
  g.strokeStyle = 'rgba(255,240,210,0.7)'; g.lineWidth = 4; g.strokeRect(bx + 50, byy + 52, W0 - 100, H0 - 104);
  // value numerals + little postmark sun behind the face
  g.fillStyle = '#fbf3e2'; g.font = 'bold 46px "DejaVu Sans", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('2¢', 0, H0 / 2 - 82);
  g.strokeStyle = 'rgba(255,230,190,0.35)'; g.lineWidth = 5; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; g.beginPath(); g.moveTo(Math.cos(a) * 80, -30 + Math.sin(a) * 80); g.lineTo(Math.cos(a) * 118, -30 + Math.sin(a) * 118); g.stroke(); }
  const ex = 52, ey = -50, k = 1.45;
  for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * ex, ey, 24, 30, 0, 0, TAU); g.fillStyle = '#fbf3e2'; g.fill(); bean(g, s * ex + look * 6, ey + 2, k, E, blink, look, '#fbf3e2'); }
  const BRW = { smile: [2, -3, 2], happy: [0, -6, 0], proud: [6, 0, -4], shock: [-4, -14, -8], sad: [-10, -2, 8], smug: [8, 2, 0], love: [0, -6, 0], angry: [-10, 4, 12], worried: [-8, -10, 6], dazed: [-6, -8, -2] }[E] || [2, -3, 2];
  for (const s of [-1, 1]) { const yb = ey - 44; taper(g, [[s * (ex - 20), yb + BRW[0]], [s * ex, yb + BRW[1]], [s * (ex + 20), yb + BRW[2]]], 7, INK, 0.35); }
  for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * (ex + 34), ey + 40, 18, 10, 0, 0, TAU); g.fillStyle = 'rgba(255,170,150,0.6)'; g.fill(); }
  const my = ey + 62, MC = '#5a1420';
  if (pose !== 'cover') {
    if (E === 'shock' || E === 'dazed') { const q = ellP(0, my + 4, 13, 17); g.fillStyle = MC; g.fill(q); g.lineWidth = 3.4; g.strokeStyle = INK; g.stroke(q); }
    else if (E === 'sad' || E === 'angry' || E === 'worried') taper(g, arcPts(0, my + 16, 16, Math.PI * 1.2, Math.PI * 1.8, 8), 4.6, INK, 0.3);
    else if (E === 'happy' || E === 'love') { const q = new Path2D(); q.moveTo(-24, my - 4); q.bezierCurveTo(-8, my, 8, my, 24, my - 4); q.bezierCurveTo(18, my + 22, -18, my + 22, -24, my - 4); g.fillStyle = MC; g.fill(q); g.lineWidth = 3.4; g.strokeStyle = INK; g.stroke(q); }
    else if (E === 'proud' || E === 'smug') taper(g, [[-18, my], [4, my + 7], [22, my - 8]], 4.6, INK, 0.3);
    else taper(g, arcPts(0, my - 10, 20, Math.PI * 0.2, Math.PI * 0.8, 10), 4.6, INK, 0.3); }
  if (E === 'shock' || E === 'worried') sweat(g, W0 * 0.32, -H0 * 0.3, 1.2);
  // stubby arms from the border sides
  for (const s of [-1, 1]) { const S = [s * W0 * 0.5, 10]; let E3, Hd;
    if (pose === 'cheer' || (pose === 'wave' && s > 0)) { const w = pose === 'wave' ? Math.sin(t * 0.5) * 16 : Math.sin(t * 0.4 + s) * 6; E3 = [S[0] + s * 50, S[1] - 50]; Hd = [S[0] + s * 56 + w, S[1] - 118]; }
    else if (pose === 'cover') { E3 = [S[0] + s * 24, S[1] - 20]; Hd = [s * 26, my - 2]; }
    else if (pose === 'shrug') { E3 = [S[0] + s * 52, S[1] + 22]; Hd = [S[0] + s * 92, S[1] - 18]; }
    else if (pose === 'point' && s > 0) { E3 = [S[0] + 58, S[1] - 12]; Hd = [S[0] + 116, S[1] - 46]; }
    else { E3 = [S[0] + s * 28, S[1] + 50]; Hd = [S[0] + s * 32, S[1] + 96]; }
    cel(g, limb([S, E3, Hd], [16, 14, 13]), '#2b2440', 2.6, 4, 3, 2); cel(g, ellP(Hd[0], Hd[1], 22, 20), '#fbf3e2', 2.6, 4, 3, 2); }
  g.restore(); g.restore(); }

// ---------- lineup (?mbcast=N)
const KT = [
  { d: 7.0, a: [['MB_MAY', { expr: 'happy' }], ['MB_CLERK', { expr: 'smile', prop: 'letter' }], ['MB_PM', { expr: 'smile', prop: 'stamp' }], ['MB_MOM', { expr: 'smile' }], ['MB_DAD', { expr: 'grin', prop: 'ticket' }], ['MB_OFFICIAL', { expr: 'stern', prop: 'rulebook' }]] },
  { d: 5.4, a: [['MB_GRANDMA', { expr: 'happy' }], ['MB_GRANDPA', { expr: 'laugh' }], ['MB_FARMER', { expr: 'smile', prop: 'parcel' }], ['STAMPY', { expr: 'happy', pose: 'wave' }], ['STAMPY', { expr: 'shock', pose: 'cover' }], ['MB_MAY', { expr: 'laugh', view: '34L', prop: 'cookie' }]] },
];
export function mbTestActs(n, cam, gy = 0, f = 0) { const L = KT[((n % KT.length) + KT.length) % KT.length], p = cam.position, fw = [0, 0, 0]; const e = cam.matrixWorld.elements; fw[0] = -e[8]; fw[2] = -e[10]; const l = Math.hypot(fw[0], fw[2]); fw[0] /= l; fw[2] /= l; const rt = [-fw[2], 0, fw[0]];
  const W = 2 * L.d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect * 0.92, N = L.a.length;
  return L.a.map(([o, op], i) => { const x = N > 1 ? -W / 2 + W * (i + 0.5) / N : 0, z = L.d + (i % 2) * 0.15; return { o, k: 2, s: o === 'STAMPY' ? 0.3 : o === 'MB_MAY' ? 0.72 : 1, pos: [p.x + fw[0] * z + rt[0] * x, gy, p.z + fw[2] * z + rt[2] * x], roll: 0, opts: { seed: i + 1, t: f, ...op } }; }); }
