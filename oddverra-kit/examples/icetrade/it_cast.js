// [IT-cast] "Frederic Tudor shipped pond ice to the tropics": outfit table (merged into ODD by main.js), props (into oddverra's HOLD),
// one drawn card (CUBY) and a cast lineup (?itcast=N).
//   CUBY : the sidekick, a living ice cube (rounded glassy block, frosty shine, little arms). drawCuby on the 600x1000 card.
//          op.melt 0..1 (shrinks, sags, drips and a puddle), op.expr like FIZZY's, op.pose 'stand'|'wave'|'cheer'|'point'|'shrug'|'droop',
//          op.crown (a little gold crown for the Ice King ending), op.sweat, op.t frame.
// Frederic Tudor is our own neutral stylization (top hat, dark frock coat, white cravat; no portrait likeness). The Boston gentlemen,
// sailors, ice cutter, Martinique merchant, Calcutta residents and the ice-house agent are invented generic period designs.
import { OVK, OVH, ovLight, INK } from './oddverra_next.js';
const { cel, taper, line, ellP, limb, arcPts, polyPath } = OVK;
const TAU = Math.PI * 2;

export const IT_ODD = {
  IT_TUDOR: { shirt: '#24324e', pants: '#3a3a48', coat: true, frock: true, collar: '#f8f4ea', cuff: '#f8f4ea', neck: 'bow', neckCol: '#f8f4ea', waistcoat: '#8a2a34', hat: 'top', hatCol: '#1c1820',
    hair: 'side', hairCol: '#5a3420', brow: '#4a2a18', build: 'adult', head: 'egg', skin: '#f2c8a6', nose: 'round', shoes: '#1a1618' },       // Frederic Tudor (stylized)
  IT_GENT: { shirt: '#5a3a2a', pants: '#4a3a30', coat: true, collar: '#f4eee0', cuff: '#f4eee0', neck: 'bow', neckCol: '#e8e0c8', waistcoat: '#c8a040', hat: 'top', hatCol: '#3a2a22', hair: 'short', hairCol: '#8a8a90', brow: '#6a6a70',
    moustache: '#8a8a90', stache: 'bushy', build: 'stout', head: 'round', skin: '#f0c0a0', shoes: '#2a1a14' },                                // Boston gentleman 1 (laughs)
  IT_GENT2: { shirt: '#2a4a3a', pants: '#3a3a30', coat: true, collar: '#f4eee0', cuff: '#f4eee0', neck: 'bow', neckCol: '#c8a040', hat: 'wide', hatCol: '#2a2a2a', hair: 'curly', hairCol: '#2a1a10', brow: '#2a1a10',
    monocle: true, build: 'thin', head: 'tall', skin: '#f4cdb0', shoes: '#2a1a14' },                                                         // Boston gentleman 2 (monocle, reads the paper)
  IT_SAILOR: { shirt: '#f4f2ea', stripe: true, stripeCol: '#2a4a8a', rolled: true, pants: '#3a4a6a', hat: 'cap', hatCol: '#2a3a5a', plainCap: true, hair: 'short', hairCol: '#c87a3a', brow: '#a85a2a',
    build: 'adult', head: 'wide', skin: '#eab48a', shoes: '#2a2020', noButtons: true },
  IT_CUTTER: { shirt: '#9a2a2a', pants: '#4a3a30', hat: 'beanie', hatCol: '#2a4a7a', hair: 'short', hairCol: '#4a2a18', brow: '#3a2014', beardShort: '#4a2a18', boots: true, build: 'stout', head: 'round', skin: '#f2c0a0', shoes: '#2a1a14', noButtons: true },
  IT_MERCH: { shirt: '#f4ecd8', pants: '#e8dcc0', coat: true, collar: '#ffffff', cuff: '#ffffff', neck: 'bow', neckCol: '#d8602a', hat: 'straw', hatCol: '#e8c878', hair: 'short', hairCol: '#1a1210', brow: '#1a1210',
    moustache: '#1a1210', stache: 'curl', build: 'adult', head: 'egg', skin: '#8a5a3a', shoes: '#3a2418' },                                    // Martinique merchant (generic)
  IT_BRIT: { shirt: '#f4f0e4', pants: '#f0eadc', coat: true, collar: '#ffffff', cuff: '#ffffff', neck: 'bow', neckCol: '#2a4a7a', hat: 'wide', hatCol: '#f0e8d4', hair: 'side', hairCol: '#c8a060', brow: '#a8804a',
    moustache: '#c8a060', stache: 'curl', build: 'stout', head: 'round', skin: '#f6c8a8', shoes: '#4a3020' },                                  // Calcutta resident
  IT_BRIT2: { lashes: true, dress: true, shirt: '#a8c8e8', pants: '#a8c8e8', collar: '#ffffff', cuff: '#ffffff', hat: 'ladyhat', hatCol: '#f4e8d0', hair: 'bun', hairCol: '#8a4a22', brow: '#6a3a1a', head: 'egg', skin: '#f6d0b8', shoes: '#4a2a24', build: 'thin' },
  IT_AGENT: { shirt: '#f8f4ec', pants: '#f4efe2', galabiya: true, shawl: '#c8603a', hat: 'turban', hatCol: '#e8a83a', hair: 'short', hairCol: '#1a1210', brow: '#1a1210', moustache: '#1a1210', stache: 'bushy', build: 'adult', head: 'egg', skin: '#b07a52', shoes: '#5a3a20' }, // Calcutta ice-house agent (generic)
};
const IT_OPS = ['melt', 'crown'];
export const itOpts = (op) => { const r = {}; for (const k of IT_OPS) if (op[k] !== undefined) r[k] = op[k]; return r; };

// ---------- props (held)
const block = (g, x, y, s) => { const p = new Path2D(); p.roundRect(x - 34 * s, y - 30 * s, 68 * s, 60 * s, 10 * s); cel(g, p, '#bfeeff', 4, 6, 4, 3); g.fillStyle = 'rgba(255,255,255,0.8)'; g.fillRect(x - 24 * s, y - 22 * s, 8 * s, 30 * s); g.fillRect(x - 20 * s, y - 24 * s, 34 * s, 6 * s); };
const IT_HOLD = {
  icetongs: (g) => { const s = OVH.HSIDE; line(g, [[0, -10], [s * 30, 60]], 9, INK); line(g, [[0, -10], [s * 30, 60]], 5, '#6a6a74'); line(g, [[0, -10], [-s * 22, 60]], 9, INK); line(g, [[0, -10], [-s * 22, 60]], 5, '#6a6a74'); block(g, s * 4, 92, 1.0); },
  iceglass: (g) => { const s = OVH.HSIDE; g.save(); g.translate(s * 8, -30); const b = new Path2D(); b.moveTo(-26, -50); b.lineTo(26, -50); b.lineTo(20, 34); b.lineTo(-20, 34); b.closePath(); cel(g, b, '#e0f4f8', 4, 6, 4, 2);
    g.save(); g.clip(b); g.fillStyle = 'rgba(255,200,120,0.6)'; g.fillRect(-27, -14, 54, 50); g.restore(); block(g, -6, -18, 0.32); block(g, 9, -2, 0.3); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(b); g.restore(); },
  emptypurse: (g) => { const s = OVH.HSIDE; g.save(); g.translate(s * 10, 10); const p = new Path2D(); p.moveTo(-30, -30); p.quadraticCurveTo(-44, 30, 0, 38); p.quadraticCurveTo(44, 30, 30, -30); p.closePath(); cel(g, p, '#8a5a34', 4, 6, 4, 2); taper(g, [[-30, -30], [0, -44], [30, -30]], 5, INK, 0.3); g.restore(); },
  moneybag: (g) => { const s = OVH.HSIDE; g.save(); g.translate(s * 12, 20); const p = new Path2D(); p.moveTo(-16, -44); p.quadraticCurveTo(-58, 0, -40, 34); p.quadraticCurveTo(0, 50, 40, 34); p.quadraticCurveTo(58, 0, 16, -44); p.closePath(); cel(g, p, '#d8b878', 4, 8, 5, 3);
    g.fillStyle = '#7a4a1a'; g.font = 'bold 40px "DejaVu Sans", sans-serif'; g.textAlign = 'center'; g.fillText('$', 0, 22); g.restore(); },
  bills: (g) => { g.save(); g.rotate(-OVH.HSIDE * 0.1); const p = polyPath([[-46, -110], [46, -106], [44, -2], [-44, -6]]); cel(g, p, '#f4ecd8', 4, 8, 5, 3); g.fillStyle = '#b01a10'; g.font = 'bold 22px "DejaVu Serif", serif'; g.textAlign = 'center'; g.fillText('OWED', 0, -76);
    g.strokeStyle = 'rgba(42,36,64,0.6)'; g.lineWidth = 3; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-32, -52 + i * 14); g.lineTo(i === 3 ? 4 : 30, -51 + i * 14); g.stroke(); } g.restore(); },
};
Object.assign(OVH.HOLD, IT_HOLD);

// ---------- face bits (as FIZZY's)
const bean = (g, x, y, k, E, blink, look, lidCol) => {
  if (blink >= 1 || E === 'happy' || E === 'laugh') { taper(g, [[x - 12 * k, y + 5 * k], [x, y - 8 * k], [x + 12 * k, y + 5 * k]], 5 * k, INK, 0.35); return; }
  if (E === 'star') { g.save(); g.translate(x, y); g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = (i % 2 ? 6 : 15) * k; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fillStyle = '#ffd040'; g.fill(); g.lineWidth = 2.2; g.strokeStyle = INK; g.stroke(); g.restore(); return; }
  if (E === 'dizzy') { g.save(); g.lineWidth = 3 * k; g.strokeStyle = INK; g.beginPath(); for (let i = 0; i < 18; i++) { const a = i * 0.7, r = 1 + i * 0.7 * k; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.stroke(); g.restore(); return; }
  const sh = E === 'shock', rx = (sh ? 11 : 8.5) * k, ry = (sh ? 16 : 12.5) * k * (blink > 0 ? 0.45 : 1), lx = x + look * 4 * k, P = ellP(lx, y, rx, ry);
  g.fillStyle = INK; g.fill(P); g.save(); g.clip(P); g.beginPath(); g.arc(lx - 3 * k, y - 5 * k, (sh ? 3.8 : 3.1) * k, 0, TAU); g.fillStyle = '#fff'; g.fill(); g.restore();
  const lid = { smug: 0.45, sad: 0.25, proud: 0.45, worried: 0.2, tired: 0.5 }[E]; if (lid && blink < 0.5) { const yl = y - ry + 2 * ry * lid; g.save(); g.clip(ellP(lx, y, rx + 3, ry + 3)); g.fillStyle = lidCol; g.fillRect(lx - rx - 6, y - ry - 8, 2 * rx + 12, yl - (y - ry - 8)); g.restore(); taper(g, [[lx - rx - 2, yl], [lx + rx + 2, yl]], 3 * k, INK, 0.3); } };
const sweat = (g, sx, sy, k = 1) => { g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(sx + 12 * k, sy + 22 * k, sx, sy + 28 * k); g.quadraticCurveTo(sx - 12 * k, sy + 22 * k, sx, sy); g.fillStyle = '#9fd8ff'; g.fill(); g.lineWidth = 2.2; g.strokeStyle = INK; g.stroke(); };

// ---------- CUBY, the ice cube
export function drawCuby(g, o = {}, op = {}) {
  const E = op.expr || 'smile', t = op.t || 0, flip = !!op.flip, blink = op.blink || 0, look = op.look || 0, pose = op.pose || 'stand', mk = Math.max(0, Math.min(1, op.melt || 0));
  ovLight({ ...op, lightDir: (op.lightDir == null ? -1 : op.lightDir) * (flip ? -1 : 1) });
  const droop = pose === 'droop', hopA = pose === 'cheer' ? Math.abs(Math.sin(t * 0.35)) * 46 : 0, bob = Math.sin(t * 0.18) * 7 - hopA;
  const W0 = 330 * (1 + 0.18 * mk), H0 = 300 * (1 - 0.42 * mk) * (droop ? 0.92 : 1), cy = -H0 / 2 - 24 + bob, sag = 40 * mk;
  g.save(); g.translate(300 + (op.x || 0), 965); g.scale(flip ? -1 : 1, 1);
  // shadow + melt puddle
  g.save(); g.scale(1, 0.22); g.beginPath(); g.ellipse(0, 0, 170 + 120 * mk, 60 + 30 * mk, 0, 0, TAU); g.fillStyle = mk > 0.05 ? 'rgba(120,210,245,0.55)' : 'rgba(20,40,80,0.22)'; g.fill(); if (mk > 0.05) { g.lineWidth = 8; g.strokeStyle = 'rgba(255,255,255,0.6)'; g.stroke(); } g.restore();
  // legs/feet (stubby) unless melting a lot
  if (mk < 0.6) for (const s of [-1, 1]) { cel(g, limb([[s * 60, cy + H0 / 2 - 20], [s * 66, -22]], [14, 12]), '#5aa8d0', 2.6, 3, 2, 1); cel(g, ellP(s * 72, -14, 32, 14), '#5aa8d0', 2.6, 4, 3, 2); }
  // body: rounded block with a sagging bottom when melting
  const L = -W0 / 2, R = W0 / 2, T = cy - H0 / 2, Bt = cy + H0 / 2, r = 46 + 30 * mk, body = new Path2D();
  body.moveTo(L + r, T); body.lineTo(R - r, T); body.quadraticCurveTo(R, T, R, T + r); body.lineTo(R + sag * 0.4, Bt - r * 0.6); body.quadraticCurveTo(R + sag, Bt, R - r, Bt); body.lineTo(L + r, Bt); body.quadraticCurveTo(L - sag, Bt, L - sag * 0.4, Bt - r * 0.6); body.lineTo(L, T + r); body.quadraticCurveTo(L, T, L + r, T); body.closePath();
  cel(g, body, '#a8e4fa', 5, 16, 12, 8, (h) => { const gr = h.createLinearGradient(L, T, R, Bt); gr.addColorStop(0, 'rgba(255,255,255,0.75)'); gr.addColorStop(0.5, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(40,120,200,0.35)'); h.fillStyle = gr; h.fillRect(L - 60, T - 10, W0 + 120, H0 + 20);
    h.strokeStyle = 'rgba(255,255,255,0.55)'; h.lineWidth = 4; for (let i = 0; i < 5; i++) { h.beginPath(); const x0 = L + 40 + i * 52, y0 = T + 30 + (i % 2) * 40; h.moveTo(x0, y0); h.lineTo(x0 + 24, y0 + 36); h.lineTo(x0 + 10, y0 + 70); h.stroke(); } });
  // glassy edge highlights
  g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.roundRect(L + 22, T + 26, 16, H0 * 0.5, 8); g.fill(); g.beginPath(); g.roundRect(L + 46, T + 14, W0 * 0.45, 12, 6); g.fill();
  // drips
  if (mk > 0.02 || op.sweat) for (let i = 0; i < 3; i++) { const ph = ((t * 0.04 + i * 0.37) % 1), x = L + 40 + i * (W0 - 80) / 2; sweat(g, x, Bt - 20 + ph * 40, 1.1); }
  const ex = 64, ey = cy - 18, k = 1.5;
  for (const s of [-1, 1]) bean(g, s * ex + look * 6, ey, k, E, blink, look, '#a8e4fa');
  const BRW = { smile: [2, -3, 2], happy: [0, -6, 0], proud: [6, 0, -4], shock: [-4, -14, -8], sad: [-10, -2, 8], smug: [8, 2, 0], angry: [-10, 4, 12], worried: [-8, -10, 6], star: [0, -8, 0], tired: [-6, -2, 4] }[E] || [2, -3, 2];
  for (const s of [-1, 1]) { const by = ey - 44; taper(g, [[s * (ex - 20), by + BRW[0]], [s * ex, by + BRW[1]], [s * (ex + 20), by + BRW[2]]], 7, INK, 0.35); }
  for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * (ex + 34), ey + 36, 18, 10, 0, 0, TAU); g.fillStyle = 'rgba(255,130,170,0.55)'; g.fill(); }
  const my = ey + 58, MC = '#2a4a8a';
  if (E === 'shock') { const p = ellP(0, my + 4, 12, 16); g.fillStyle = MC; g.fill(p); g.lineWidth = 3.4; g.strokeStyle = INK; g.stroke(p); }
  else if (E === 'sad' || E === 'angry' || E === 'worried' || E === 'tired') taper(g, arcPts(0, my + 16, 16, Math.PI * 1.2, Math.PI * 1.8, 8), 4.6, INK, 0.3);
  else if (E === 'happy' || E === 'star' || E === 'laugh') { const p = new Path2D(); p.moveTo(-24, my - 4); p.bezierCurveTo(-8, my, 8, my, 24, my - 4); p.bezierCurveTo(18, my + 22, -18, my + 22, -24, my - 4); g.fillStyle = MC; g.fill(p); g.lineWidth = 3.4; g.strokeStyle = INK; g.stroke(p); }
  else if (E === 'proud' || E === 'smug') taper(g, [[-18, my], [4, my + 7], [22, my - 8]], 4.6, INK, 0.3);
  else taper(g, arcPts(0, my - 10, 20, Math.PI * 0.2, Math.PI * 0.8, 10), 4.6, INK, 0.3);
  if (E === 'shock' || E === 'worried' || op.sweat) sweat(g, R * 0.8, T + 20, 1.3);
  // arms
  for (const s of [-1, 1]) { const S = [s * (W0 / 2 + (s > 0 ? sag * 0.3 : sag * 0.3)), cy + 10]; let E3, Hd;
    if (pose === 'cheer' || (pose === 'wave' && s > 0)) { const w = pose === 'wave' ? Math.sin(t * 0.5) * 16 : Math.sin(t * 0.4 + s) * 6; E3 = [S[0] + s * 46, S[1] - 50]; Hd = [S[0] + s * 52 + w, S[1] - 112]; }
    else if (pose === 'shrug') { E3 = [S[0] + s * 50, S[1] + 22]; Hd = [S[0] + s * 92, S[1] - 18]; }
    else if (pose === 'point' && s > 0) { E3 = [S[0] + 58, S[1] - 12]; Hd = [S[0] + 114, S[1] - 44]; }
    else if (droop) { E3 = [S[0] + s * 16, S[1] + 60]; Hd = [S[0] + s * 18, S[1] + 112]; }
    else { E3 = [S[0] + s * 26, S[1] + 56]; Hd = [S[0] + s * 30, S[1] + 104]; }
    cel(g, limb([S, E3, Hd], [13, 12, 11]), '#5aa8d0', 2.6, 4, 3, 2); cel(g, ellP(Hd[0], Hd[1], 16, 16), '#c8f0ff', 3, 4, 3, 2); }
  if (op.crown) { const cw = 150, cyc = T - 6, p = polyPath([[-cw / 2, cyc], [-cw / 2, cyc - 70], [-cw / 4, cyc - 30], [0, cyc - 86], [cw / 4, cyc - 30], [cw / 2, cyc - 70], [cw / 2, cyc]]); cel(g, p, '#ffc830', 4.5, 10, 6, 4);
    for (const [x, y, c] of [[0, cyc - 40, '#e83a5a'], [-cw / 3, cyc - 22, '#3aa8e8'], [cw / 3, cyc - 22, '#3ac87a']]) { g.beginPath(); g.arc(x, y, 9, 0, TAU); g.fillStyle = c; g.fill(); g.lineWidth = 2.5; g.strokeStyle = INK; g.stroke(); } }
  g.restore(); }

// ---------- lineup (?itcast=N)
const KT = [
  { d: 7.0, a: [['IT_TUDOR', { expr: 'smile', prop: 'icetongs' }], ['IT_GENT', { expr: 'laugh' }], ['IT_GENT2', { expr: 'smug', prop: 'newspaper' }], ['IT_SAILOR', { expr: 'determined' }], ['IT_CUTTER', { expr: 'happy' }]] },
  { d: 6.4, a: [['CUBY', { expr: 'happy', pose: 'wave' }], ['CUBY', { expr: 'worried', pose: 'droop', melt: 0.7 }], ['CUBY', { expr: 'star', pose: 'cheer', crown: true }], ['IT_MERCH', { expr: 'surprised' }], ['IT_BRIT', { expr: 'excited', prop: 'iceglass' }], ['IT_BRIT2', { expr: 'happy' }], ['IT_AGENT', { expr: 'smile' }]] },
];
export function itTestActs(n, cam, gy = 0, f = 0) { const L = KT[((n % KT.length) + KT.length) % KT.length], p = cam.position, fw = [0, 0, 0]; const e = cam.matrixWorld.elements; fw[0] = -e[8]; fw[2] = -e[10]; const l = Math.hypot(fw[0], fw[2]); fw[0] /= l; fw[2] /= l; const rt = [-fw[2], 0, fw[0]];
  const W = 2 * L.d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect * 0.92, N = L.a.length;
  return L.a.map(([o, op], i) => { const x = N > 1 ? -W / 2 + W * (i + 0.5) / N : 0, z = L.d + (i % 2) * 0.15; return { o, k: 2, s: o === 'CUBY' ? 0.32 : 1, pos: [p.x + fw[0] * z + rt[0] * x, gy, p.z + fw[2] * z + rt[2] * x], roll: 0, opts: { seed: i + 1, t: f, ...op } }; }); }
