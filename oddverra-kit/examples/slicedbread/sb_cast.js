// [SB-cast] "The U.S. banned sliced bread (1943)": outfit table (merged into ODD by main.js), props (into oddverra's HOLD) and the
// sidekick LOAFY, a living slice of bread (cream crumb face, toasted crust rim, stubby arms and legs), drawn as a canvas card.
//   LOAFY op.expr 'smile'|'happy'|'shock'|'sad'|'smug'|'sly'|'love'|'worried'|'angry'|'proud'|'dazed', op.pose 'stand'|'wave'|'cheer'|
//   'point'|'shrug'|'hide', op.flip faces left, op.t frame, op.jam (a jam smear), op.split (0..1 the slice splits in two: the ban).
// Claude Wickard, the mayor and everyone else are our own stylised Oddverra designs (no portraits copied, no insignia, no logos).
import { OVK, OVH, ovLight, INK } from './oddverra_next.js';
const { cel, taper, line, ellP, limb, arcPts } = OVK;
const TAU = Math.PI * 2;

export const SB_ODD = {
  SB_WICKARD: { shirt: '#46506a', pants: '#3a4256', neck: 'tie', neckCol: '#7a2a2a', collar: '#f2efe6',
    hair: 'side', hairCol: '#3a2a20', brow: '#2a1e18', build: 'adult', head: 'tall', skin: '#f0c4a0', shoes: '#1a1418' },              // the Food Administrator
  SB_BAKER: { shirt: '#f4f0e6', pants: '#e8e2d4', apron: '#fbf8f0', rolled: true, hat: 'surgcap', hatCol: '#fbf8f2', moustache: '#5a3420', stache: 'bushy',
    hair: 'short', hairCol: '#5a3420', brow: '#4a2a18', build: 'stout', head: 'round', skin: '#eab08a', shoes: '#2a2020', noButtons: true },      // the baker
  SB_MUM: { lashes: true, dress: true, shirt: '#2a7a8a', pants: '#2a7a8a', apron: '#fbe8d8', hair: 'bun', hairCol: '#8a4a2a',
    brow: '#5a3020', head: 'egg', skin: '#f4cdb0', shoes: '#2a1a24', earring: true },                                                     // housewife at home
  SB_MUM2: { lashes: true, dress: true, shirt: '#b8324a', pants: '#b8324a', coat: '#6a4a7a', hat: 'ladyhat', hatCol: '#2a3a6a', hair: 'curly', hairCol: '#2a1a14',
    brow: '#2a1a14', head: 'round', skin: '#e0a880', shoes: '#1a1418' },                                                                  // housewife out shopping
  SB_MUM3: { lashes: true, dress: true, shirt: '#e0a020', pants: '#e0a020', coat: '#3a6a4a', hat: 'ladyhat', hatCol: '#8a2a2a', hair: 'long', hairCol: '#c8903a',
    brow: '#8a5a2a', head: 'egg', skin: '#f6d2b8', shoes: '#2a1a24' },
  SB_MAYOR: { shirt: '#f0ece2', pants: '#2a2a34', coat: '#2e2e3a', neck: 'bow', neckCol: '#1a1a22', hat: 'wide', hatCol: '#1a1a20',
    hair: 'short', hairCol: '#1a1414', brow: '#1a1414', build: 'stout', head: 'wide', skin: '#e8b08a', shoes: '#141218' },                 // a big-city mayor (our own design)
  SB_EDITOR: { shirt: '#f2eee4', pants: '#4a4440', rolled: true, neck: 'tie', neckCol: '#2a4a8a', hat: 'fedora', hatCol: '#5a4a3a', pressCard: true,
    hair: 'side', hairCol: '#c8903a', brow: '#8a5a2a', moustache: '#8a5a2a', build: 'thin', head: 'egg', skin: '#f2c8a4', shoes: '#1a1418' },
  SB_KID: { shirt: '#d84a3a', pants: '#3a3a4a', rolled: true, hair: 'spiky', hairCol: '#c8903a', brow: '#8a5a2a', build: 'kid', head: 'round',
    skin: '#f2c8a0', shoes: '#2a2020', noButtons: true },
};
const SB_OPS = ['split', 'jam'];
export const sbOpts = (op) => { const r = {}; for (const k of SB_OPS) if (op[k] !== undefined) r[k] = op[k]; return r; };

// ---------- shared little drawings
const CRUST = '#b8642a', CRUSTD = '#8a4418', CRUMB = '#f6e2b0', CRUMBD = '#e8c88a';
// bread-slice silhouette path centred on (0,0): width w, height h (two rounded lobes on top)
export function slicePath(w, h) { const p = new Path2D(), x0 = -w / 2, x1 = w / 2, yb = h / 2, ys = -h * 0.12, r = w * 0.28;
  p.moveTo(x0 + w * 0.06, yb); p.lineTo(x1 - w * 0.06, yb); p.quadraticCurveTo(x1, yb, x1 - w * 0.02, ys);
  p.bezierCurveTo(x1 + r * 0.9, ys - r * 0.4, x1 + r * 0.4, -h / 2 - r * 0.15, w * 0.18, -h / 2 + r * 0.25);
  p.quadraticCurveTo(0, -h / 2 + r * 0.55, -w * 0.18, -h / 2 + r * 0.25);
  p.bezierCurveTo(x0 - r * 0.4, -h / 2 - r * 0.15, x0 - r * 0.9, ys - r * 0.4, x0 + w * 0.02, ys);
  p.quadraticCurveTo(x0, yb, x0 + w * 0.06, yb); p.closePath(); return p; }
function sliceDot(g, x, y, w, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); cel(g, slicePath(w, w * 1.05), CRUST, Math.max(1.5, w * 0.05), 2, 2, 0);
  g.save(); g.scale(0.82, 0.82); g.translate(0, w * 0.02); cel(g, slicePath(w, w * 1.05), CRUMB, 0, 1, 1, 0); g.restore(); g.restore(); }
function loafDot(g, x, y, L, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); const p = new Path2D(); p.moveTo(-L / 2, L * 0.12); p.lineTo(L / 2, L * 0.12); p.lineTo(L / 2, -L * 0.08);
  p.bezierCurveTo(L / 2, -L * 0.3, -L / 2, -L * 0.3, -L / 2, -L * 0.08); p.closePath(); cel(g, p, CRUST, Math.max(1.6, L * 0.02), L * 0.03, L * 0.03, 0);
  g.strokeStyle = 'rgba(255,220,170,0.5)'; g.lineWidth = Math.max(1, L * 0.012); for (const u of [-0.25, 0, 0.25]) { g.beginPath(); g.moveTo(L * u - L * 0.05, -L * 0.14); g.lineTo(L * u + L * 0.05, -L * 0.2); g.stroke(); } g.restore(); }

// ---------- props (hand-local: hand at 0,0, up = -y)
const SB_HOLD = {
  loaf: (g) => { const s = OVH.HSIDE; loafDot(g, s * 40, -30, 190, s * 0.1); },
  slice: (g) => { const s = OVH.HSIDE; sliceDot(g, s * 18, -60, 110, s * 0.2); },
  knife: (g, op = {}) => { const s = OVH.HSIDE; g.save(); g.translate(s * 8, -10); g.rotate(s > 0 ? -0.9 : Math.PI + 0.9);
    const h = new Path2D(); h.roundRect(-10, -14, 70, 28, 10); cel(g, h, '#6a3a1e', 3, 4, 3, 1);
    const b = new Path2D(); b.moveTo(56, -12); b.lineTo(250, -10); b.quadraticCurveTo(268, 0, 250, 12); for (let x = 246; x > 60; x -= 14) { b.lineTo(x, 12); b.lineTo(x - 7, 18); } b.lineTo(56, 12); b.closePath();
    cel(g, b, '#d8dce4', 3, 6, 4, 1); taper(g, [[70, -4], [240, -4]], 3, 'rgba(255,255,255,0.8)', 0.5); g.restore(); },
  order: (g) => { const s = OVH.HSIDE; g.save(); g.translate(s * 26, -60); g.rotate(s * 0.12); const p = new Path2D(); p.roundRect(-62, -86, 124, 160, 4); cel(g, p, '#f6f0e0', 3, 4, 3, 1);
    g.fillStyle = '#1a1a22'; g.font = '900 22px "DejaVu Sans", Arial, sans-serif'; g.textAlign = 'center'; g.fillText('ORDER', 0, -58);
    g.fillStyle = '#c8282a'; g.font = '900 15px "DejaVu Sans", Arial, sans-serif'; g.fillText('NO SLICED', 0, -30); g.fillText('BREAD', 0, -12);
    g.strokeStyle = 'rgba(40,40,50,0.5)'; g.lineWidth = 3; for (let y = 8; y < 50; y += 12) { g.beginPath(); g.moveTo(-46, y); g.lineTo(46, y); g.stroke(); }
    g.strokeStyle = '#2a3a8a'; g.lineWidth = 3; g.beginPath(); g.moveTo(-40, 62); for (let i = 0; i < 8; i++) g.quadraticCurveTo(-34 + i * 10, 50 + (i % 2) * 18, -30 + i * 10, 60); g.stroke(); g.restore(); },
  letters: (g) => { const s = OVH.HSIDE; for (let i = 0; i < 4; i++) { g.save(); g.translate(s * (14 + i * 6), -40 - i * 16); g.rotate(s * (0.1 * i - 0.15)); const p = new Path2D(); p.roundRect(-58, -36, 116, 72, 4);
    cel(g, p, ['#f4ecd8', '#eae2f0', '#f8f0e0', '#e8f0f4'][i], 3, 3, 2, 0); line(g, [[-58, -36], [0, 4], [58, -36]], 3, 'rgba(60,50,60,0.6)'); g.restore(); } },
  wrapped: (g) => { const s = OVH.HSIDE; g.save(); g.translate(s * 40, -40); const p = new Path2D(); p.roundRect(-96, -50, 192, 90, 26); cel(g, p, '#f4f2ea', 3, 6, 4, 2);
    g.fillStyle = 'rgba(200,40,40,0.9)'; g.fillRect(-96, -14, 192, 26); g.fillStyle = '#fff'; g.font = '900 20px "DejaVu Sans", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SLICED', 0, -1); g.restore(); },
};
Object.assign(OVH.HOLD, SB_HOLD);

// ---------- face bits (same family as NIBS)
const bean = (g, x, y, k, E, blink, look, lidCol) => {
  if (blink >= 1 || E === 'happy' || E === 'laugh') { taper(g, [[x - 12 * k, y + 5 * k], [x, y - 8 * k], [x + 12 * k, y + 5 * k]], 5 * k, INK, 0.35); return; }
  if (E === 'dazed') { g.beginPath(); for (let i = 0; i < 24; i++) { const a = i * 0.55, r = 1.2 * k + i * 0.5 * k; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.lineWidth = 2.8 * k; g.strokeStyle = INK; g.stroke(); return; }
  if (E === 'love') { const r = 14 * k, hp = new Path2D(); hp.moveTo(x, y + r); hp.bezierCurveTo(x - r * 1.5, y - r * 0.1, x - r * 0.9, y - r * 1.3, x, y - r * 0.45); hp.bezierCurveTo(x + r * 0.9, y - r * 1.3, x + r * 1.5, y - r * 0.1, x, y + r); g.fillStyle = '#ff5a7a'; g.fill(hp); g.lineWidth = 2; g.strokeStyle = INK; g.stroke(hp); return; }
  const sh = E === 'shock', rx = (sh ? 11 : 8.5) * k, ry = (sh ? 16 : 12.5) * k * (blink > 0 ? 0.45 : 1), lx = x + look * 4 * k, P = ellP(lx, y, rx, ry);
  g.fillStyle = INK; g.fill(P); g.save(); g.clip(P); g.beginPath(); g.arc(lx - 3 * k, y - 5 * k, (sh ? 3.8 : 3.1) * k, 0, TAU); g.fillStyle = '#fff'; g.fill(); g.restore();
  const lid = { smug: 0.45, sly: 0.5, sad: 0.25, proud: 0.45, worried: 0.2, angry: 0.35 }[E]; if (lid && blink < 0.5) { const yl = y - ry + 2 * ry * lid; g.save(); g.clip(ellP(lx, y, rx + 3, ry + 3)); g.fillStyle = lidCol; g.fillRect(lx - rx - 6, y - ry - 8, 2 * rx + 12, yl - (y - ry - 8)); g.restore(); taper(g, [[lx - rx - 2, yl], [lx + rx + 2, yl]], 3 * k, INK, 0.3); } };
const sweat = (g, sx, sy, k = 1) => { g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(sx + 12 * k, sy + 22 * k, sx, sy + 28 * k); g.quadraticCurveTo(sx - 12 * k, sy + 22 * k, sx, sy); g.fillStyle = '#9fd8ff'; g.fill(); g.lineWidth = 2.2; g.strokeStyle = INK; g.stroke(); };

// ---------- LOAFY, the living slice of bread
export function drawLoafy(g, o = {}, op = {}) {
  const E = op.expr || 'smile', t = op.t || 0, flip = !!op.flip, blink = op.blink || 0, look = op.look || 0, pose = op.pose || 'stand', hide = pose === 'hide';
  ovLight({ ...op, lightDir: (op.lightDir == null ? -1 : op.lightDir) * (flip ? -1 : 1) });
  const hopA = pose === 'cheer' ? Math.abs(Math.sin(t * 0.35)) * 40 : 0, bob = Math.sin(t * 0.2) * 5 - hopA, W = 250, Hh = 470, cy = -330 + bob + (hide ? 60 : 0), sp = Math.max(0, Math.min(1, op.split || 0));
  g.save(); g.translate(300 + (op.x || 0), 965); g.scale(flip ? -1 : 1, 1);
  g.save(); g.scale(1, 0.2); g.beginPath(); g.ellipse(0, 0, 140, 44, 0, 0, TAU); g.fillStyle = 'rgba(40,24,80,0.22)'; g.fill(); g.restore();
  // legs
  if (!hide) for (const s of [-1, 1]) { cel(g, limb([[s * 46, cy + Hh / 2 - 30], [s * 52, -24]], [14, 12]), '#5a3418', 2.6, 3, 2, 1); cel(g, ellP(s * 62, -14, 38, 17), '#3a2418', 2.6, 4, 3, 2); }
  const body = (side) => { g.save(); if (sp > 0) { g.translate(side * sp * 60, sp * 20); g.rotate(side * sp * 0.25); g.beginPath(); g.rect(side < 0 ? -400 : 0, -1200, 400, 2400); g.clip(); }
    g.translate(0, cy); cel(g, slicePath(W, Hh), CRUST, 6, 18, 12, 6, (h) => { h.fillStyle = 'rgba(255,220,160,0.3)'; h.beginPath(); h.ellipse(-60, -Hh * 0.38, 60, 22, -0.3, 0, TAU); h.fill(); });
    g.save(); g.scale(0.84, 0.86); g.translate(0, 14); cel(g, slicePath(W, Hh), CRUMB, 0, 10, 8, 2, (h) => { const R = (i) => { const x = Math.sin(i * 91.7) * 43758.5; return x - Math.floor(x); };
      h.fillStyle = 'rgba(200,150,80,0.35)'; for (let i = 0; i < 70; i++) { h.beginPath(); h.ellipse((R(i) - 0.5) * W * 0.85, (R(i + 50) - 0.5) * Hh * 0.8, 3 + R(i + 9) * 7, 2 + R(i + 3) * 4, R(i + 7) * 3, 0, TAU); h.fill(); }
      if (op.jam) { h.fillStyle = 'rgba(200,30,60,0.85)'; h.beginPath(); h.ellipse(30, Hh * 0.22, 60, 26, 0.2, 0, TAU); h.fill(); } }); g.restore(); g.restore(); };
  if (sp > 0) { body(-1); body(1); } else body(0);
  // face on the crumb
  const ex = 52, ey = cy - 40, k = 1.5, my = ey + 66, MC = '#7a2238';
  if (sp < 0.3) {
    for (const s of [-1, 1]) bean(g, s * ex + look * 6, ey, k, E, blink, look, CRUMBD);
    const BRW = { smile: [2, -3, 2], happy: [0, -6, 0], proud: [6, 0, -4], shock: [-4, -14, -8], sad: [-10, -2, 8], sly: [8, 2, 0], smug: [8, 2, 0], love: [0, -6, 0], angry: [-10, 4, 12], worried: [-8, -10, 6], dazed: [-6, -8, -2] }[E] || [2, -3, 2];
    for (const s of [-1, 1]) { const by = ey - 44; taper(g, [[s * (ex - 20), by + BRW[0]], [s * ex, by + BRW[1]], [s * (ex + 20), by + BRW[2]]], 7, CRUSTD, 0.35); }
    for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * (ex + 32), ey + 40, 18, 10, 0, 0, TAU); g.fillStyle = 'rgba(255,100,70,0.5)'; g.fill(); }
    if (E === 'shock' || E === 'dazed') { const p = ellP(0, my + 4, 13, 17); g.fillStyle = MC; g.fill(p); g.lineWidth = 3.4; g.strokeStyle = INK; g.stroke(p); }
    else if (E === 'sad' || E === 'angry' || E === 'worried') taper(g, arcPts(0, my + 16, 16, Math.PI * 1.2, Math.PI * 1.8, 8), 4.6, INK, 0.3);
    else if (E === 'happy' || E === 'love') { const p = new Path2D(); p.moveTo(-24, my - 4); p.bezierCurveTo(-8, my, 8, my, 24, my - 4); p.bezierCurveTo(18, my + 22, -18, my + 22, -24, my - 4); g.fillStyle = MC; g.fill(p); g.lineWidth = 3.4; g.strokeStyle = INK; g.stroke(p); }
    else if (E === 'proud' || E === 'sly' || E === 'smug') taper(g, [[-18, my], [4, my + 7], [22, my - 8]], 4.6, INK, 0.3);
    else taper(g, arcPts(0, my - 10, 20, Math.PI * 0.2, Math.PI * 0.8, 10), 4.6, INK, 0.3);
    if (E === 'shock' || E === 'worried') sweat(g, W * 0.46, cy - Hh * 0.3, 1.2); }
  else { for (const s of [-1, 1]) bean(g, s * (ex + sp * 70), ey, k, 'dazed', 0, 0, CRUMBD); }
  // stubby arms with round hands
  for (const s of [-1, 1]) { const S = [s * (W * 0.5 + sp * 60), cy + 40]; let E3, Hd;
    if (pose === 'cheer' || (pose === 'wave' && s > 0)) { const w = pose === 'wave' ? Math.sin(t * 0.5) * 16 : Math.sin(t * 0.4 + s) * 6; E3 = [S[0] + s * 46, S[1] - 50]; Hd = [S[0] + s * 52 + w, S[1] - 112]; }
    else if (pose === 'shrug') { E3 = [S[0] + s * 50, S[1] + 22]; Hd = [S[0] + s * 92, S[1] - 18]; }
    else if (pose === 'point' && s > 0) { E3 = [S[0] + 58, S[1] - 12]; Hd = [S[0] + 114, S[1] - 44]; }
    else if (hide) { E3 = [S[0] + s * 10, S[1] - 70]; Hd = [S[0] - s * 30, S[1] - 120]; }
    else { E3 = [S[0] + s * 26, S[1] + 56]; Hd = [S[0] + s * 30, S[1] + 104]; }
    cel(g, limb([S, E3, Hd], [14, 13, 12]), '#5a3418', 2.6, 4, 3, 2); cel(g, ellP(Hd[0], Hd[1], 19, 19), '#fbf4e6', 2.6, 3, 2, 1); }
  g.restore(); }

// ---------- lineup (?vccast=N, main.js keeps the [VC-cast] hook names)
const KT = [
  { d: 7.0, a: [['SB_WICKARD', { expr: 'determined', prop: 'order' }], ['SB_BAKER', { expr: 'happy', prop: 'loaf' }], ['SB_MUM', { expr: 'angry', prop: 'knife' }], ['SB_MUM2', { expr: 'smile', prop: 'basket' }], ['SB_MUM3', { expr: 'excited', prop: 'knife' }]] },
  { d: 7.0, a: [['SB_MAYOR', { expr: 'stern' }], ['SB_EDITOR', { expr: 'surprised', prop: 'letters' }], ['SB_KID', { expr: 'excited', prop: 'slice' }], ['LOAFY', { expr: 'happy', pose: 'wave' }], ['LOAFY', { expr: 'shock', pose: 'shrug', split: 0.6 }]] },
];
export function sbTestActs(n, cam, gy = 0, f = 0) { const L = KT[((n % KT.length) + KT.length) % KT.length], p = cam.position, fw = [0, 0, 0]; const e = cam.matrixWorld.elements; fw[0] = -e[8]; fw[2] = -e[10]; const l = Math.hypot(fw[0], fw[2]); fw[0] /= l; fw[2] /= l; const rt = [-fw[2], 0, fw[0]];
  const W = 2 * L.d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect * 0.92, N = L.a.length;
  return L.a.map(([o, op], i) => { const x = N > 1 ? -W / 2 + W * (i + 0.5) / N : 0, z = L.d + (i % 2) * 0.15; return { o, k: 2, s: o === 'LOAFY' ? 0.32 : o === 'SB_KID' ? 0.8 : 1, pos: [p.x + fw[0] * z + rt[0] * x, gy, p.z + fw[2] * z + rt[2] * x], roll: 0, opts: { seed: i + 1, t: f, ...op } }; }); }
