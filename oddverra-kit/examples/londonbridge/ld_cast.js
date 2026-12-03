// [LD-cast] "London Bridge is in the Arizona desert": outfit table (merged into ODD by main.js), props (into oddverra's HOLD), the
// drawn sidekick card and a cast lineup (?vccast=N).
//   STONEY : a living granite facing block from the bridge (the hero object): a chunky rounded ashlar block with speckle, a cornice lip
//            on top, stubby arms and boots, and a painted span-row-position number (op.num, e.g. '3-12-7'; '' = unnumbered).
//            drawStoney on the 600x1000 card. op.expr like BURRY's ('smile'|'happy'|'proud'|'shock'|'sad'|'smug'|'love'|'worried'|
//            'dazed'|'angry'), op.pose 'stand'|'wave'|'cheer'|'shrug'|'point'|'hold'|'sink'|'nope', op.t frame, op.flip, op.sun (desert tan).
// Robert P. McCulloch is our own stylization (no likeness): a 1960s businessman in a grey suit. The City official, workers, the driver
// and the opening-day crowd are invented generic designs. No logos or brand marks anywhere.
import { OVK, OVH, ovLight, INK } from './oddverra_next.js';
const { cel, taper, line, ellP, limb, arcPts } = OVK;
const TAU = Math.PI * 2;

export const LD_ODD = {
  LD_MCC: { coat: true, shirt: '#5a606e', pants: '#5a606e', collar: '#f6f4ee', cuff: '#f6f4ee', neck: 'tie', neckCol: '#2a4a8a', hair: 'side', hairCol: '#2a221e', brow: '#2a221e',
    build: 'adult', head: 'egg', skin: '#eab896', nose: 'round', shoes: '#1a1618' },                                            // Robert P. McCulloch, 1968 (our stylization)
  LD_CLERK: { coat: true, shirt: '#24242e', pants: '#4a4a52', collar: '#f6f4ee', cuff: '#f6f4ee', neck: 'tie', neckCol: '#8a1e2a', hat: 'bowler', hatCol: '#1e1e24', hair: 'side', hairCol: '#8a8a90', brow: '#6a6a70',
    moustache: '#8a8a90', stache: 'bushy', build: 'stout', head: 'round', skin: '#f2c4a8', shoes: '#141216' },                               // a City of London official (generic)
  LD_WORKER: { shirt: '#3a5a8a', rolled: true, apron: '#5a6a3a', pants: '#3a3a46', hat: 'cap', hatCol: '#4a4038', plainCap: true, hair: 'short', hairCol: '#5a3a24', brow: '#4a2a18',
    build: 'stout', head: 'wide', skin: '#e8b48a', shoes: '#2a2020', noButtons: true },                                                       // stone-yard worker
  LD_WORKER2: { shirt: '#c8643a', rolled: true, pants: '#2a3a5a', hat: 'beanie', hatCol: '#2a4a8a', hair: 'curly', hairCol: '#1a1210', brow: '#1a1210', build: 'thin', head: 'egg', skin: '#b8805a', shoes: '#2a2020', noButtons: true },
  LD_DRIVER: { shirt: '#e8e2d0', rolled: true, pants: '#3a4a6a', hat: 'cap', hatCol: '#c83a2a', plainCap: true, hair: 'short', hairCol: '#3a2a20', brow: '#3a2a20', moustache: '#3a2a20', build: 'stout', head: 'round', skin: '#d8a07a', shoes: '#2a2020', noButtons: true },
  LD_TOUR1: { shirt: '#f0a03a', pants: '#3a5a8a', hat: 'wide', hatCol: '#e8d8a8', hair: 'short', hairCol: '#6a4a2a', brow: '#5a3a1a', glasses: 'horn', build: 'adult', head: 'round', skin: '#f0c098', shoes: '#f2f2ea', noButtons: true },
  LD_TOUR2: { lashes: true, dress: true, shirt: '#3ab0a8', pants: '#3ab0a8', collar: '#f8f4ea', hair: 'bun', hairCol: '#c88a3a', brow: '#8a5a2a', head: 'egg', skin: '#f4cdb0', shoes: '#f2f2ea', earring: true, build: 'thin' },
  LD_TOUR3: { shirt: '#d84a6a', pants: '#e8dcc0', hair: 'curly', hairCol: '#2a1a12', brow: '#2a1a12', build: 'kid', head: 'round', skin: '#a8704a', shoes: '#3a3a8a', noButtons: true },
  LD_TOUR4: { shirt: '#5a8a3a', pants: '#4a3a2a', hat: 'slouch', hatCol: '#7a5a3a', hair: 'short', hairCol: '#9a9a9a', brow: '#8a8a8a', beard: true, beardCol: '#a8a8a8', build: 'stout', head: 'wide', skin: '#e8b090', shoes: '#3a2a1a', noButtons: true },
};
const LD_OPS = ['num', 'flagCol'];
export const ldOpts = (op) => { const r = {}; for (const k of LD_OPS) if (op[k] !== undefined) r[k] = op[k]; return r; };

// ---------- props (hand-local: hand at 0,0, up = -y)
const LD_HOLD = {
  brush: (g, op = {}) => { const s = OVH.HSIDE, k = 0.25 * Math.sin((op.t || 0) * 0.5); g.save(); g.rotate(s * (0.5 + k)); line(g, [[0, 6], [0, -60]], 11, INK); line(g, [[0, 6], [0, -60]], 6, '#c89a5a');
    const b = new Path2D(); b.roundRect(-9, -84, 18, 26, 4); cel(g, b, '#b8b8c0', 2.4, 2, 1, 0); const t = new Path2D(); t.moveTo(-8, -84); t.lineTo(8, -84); t.lineTo(4, -102); t.lineTo(-4, -102); t.closePath(); cel(g, t, '#d81e2a', 2.4, 2, 1, 0); g.restore(); },
  cheque: (g) => { const s = OVH.HSIDE; g.save(); g.translate(s * 30, -40); g.rotate(-s * 0.15); const p = new Path2D(); p.roundRect(-58, -26, 116, 52, 4); cel(g, p, '#f6f2e0', 3, 3, 2, 0);
    g.fillStyle = '#2a5a4a'; g.fillRect(-52, -20, 104, 8); g.fillStyle = '#b81e2a'; g.font = 'bold 15px sans-serif'; g.textAlign = 'center'; g.fillText('$2,460,000', 8, 14); g.restore(); },
  brolly: (g) => { const s = OVH.HSIDE; g.save(); g.rotate(s * 0.2); line(g, [[0, 10], [0, -110]], 7, INK); line(g, [[0, 10], [0, -110]], 3.5, '#2a2a30'); const p = new Path2D(); p.moveTo(-10, -30); p.lineTo(10, -30); p.lineTo(2, -112); p.lineTo(-2, -112); p.closePath(); cel(g, p, '#1e1e26', 2.4, 2, 1, 0);
    g.beginPath(); g.arc(-10, 14, 12, 0, Math.PI); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); g.lineWidth = 3.5; g.strokeStyle = '#6a4a2a'; g.stroke(); g.restore(); },
  pen2: (g) => { const s = OVH.HSIDE; g.save(); g.rotate(s * 0.6); line(g, [[0, 0], [0, -46]], 8, INK); line(g, [[0, 0], [0, -46]], 4.5, '#1a1a1a'); line(g, [[0, -40], [0, -48]], 4, '#e8c050'); g.restore(); },
  flag: (g, op = {}) => { const s = OVH.HSIDE, w = Math.sin((op.t || 0) * 0.4) * 6; g.save(); line(g, [[0, 6], [0, -100]], 6, INK); line(g, [[0, 6], [0, -100]], 3, '#e8e0d0'); const p = new Path2D(); p.moveTo(0, -100); p.quadraticCurveTo(s * 30, -100 + w, s * 60, -92); p.lineTo(s * 60, -62); p.quadraticCurveTo(s * 30, -70 - w, 0, -64); p.closePath(); cel(g, p, op.flagCol || '#d8282a', 2.4, 2, 1, 0); g.restore(); },
};
Object.assign(OVH.HOLD, LD_HOLD);

// ---------- face bits (shared by the dog and Burry)
const bean = (g, x, y, k, E, blink, look, lidCol) => {
  if (blink >= 1 || E === 'happy' || E === 'laugh') { taper(g, [[x - 12 * k, y + 5 * k], [x, y - 8 * k], [x + 12 * k, y + 5 * k]], 5 * k, INK, 0.35); return; }
  if (E === 'sleepy') { taper(g, [[x - 12 * k, y], [x, y + 6 * k], [x + 12 * k, y]], 5 * k, INK, 0.35); return; }
  if (E === 'dazed') { g.beginPath(); for (let i = 0; i < 24; i++) { const a = i * 0.55, r = 1.2 * k + i * 0.5 * k; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.lineWidth = 2.8 * k; g.strokeStyle = INK; g.stroke(); return; }
  if (E === 'love') { const r = 14 * k, hp = new Path2D(); hp.moveTo(x, y + r); hp.bezierCurveTo(x - r * 1.5, y - r * 0.1, x - r * 0.9, y - r * 1.3, x, y - r * 0.45); hp.bezierCurveTo(x + r * 0.9, y - r * 1.3, x + r * 1.5, y - r * 0.1, x, y + r); g.fillStyle = '#ff5a7a'; g.fill(hp); g.lineWidth = 2; g.strokeStyle = INK; g.stroke(hp); return; }
  const sh = E === 'shock', rx = (sh ? 11 : 8.5) * k, ry = (sh ? 16 : 12.5) * k * (blink > 0 ? 0.45 : 1), lx = x + look * 4 * k, P = ellP(lx, y, rx, ry);
  g.fillStyle = INK; g.fill(P); g.save(); g.clip(P); g.beginPath(); g.arc(lx - 3 * k, y - 5 * k, (sh ? 3.8 : 3.1) * k, 0, TAU); g.fillStyle = '#fff'; g.fill(); g.restore();
  g.save(); g.translate(lx - 3 * k, y - 5 * k); g.rotate(-0.45); g.beginPath(); g.ellipse(0, 0, 6.2 * k, 1.8 * k, 0, 0, TAU); g.lineWidth = 1.1 * k; g.strokeStyle = '#fff'; g.stroke(); g.restore();
  const lid = { smug: 0.45, sly: 0.5, sad: 0.25, proud: 0.45, worried: 0.2 }[E]; if (lid && blink < 0.5) { const yl = y - ry + 2 * ry * lid; g.save(); g.clip(ellP(lx, y, rx + 3, ry + 3)); g.fillStyle = lidCol; g.fillRect(lx - rx - 6, y - ry - 8, 2 * rx + 12, yl - (y - ry - 8)); g.restore(); taper(g, [[lx - rx - 2, yl], [lx + rx + 2, yl]], 3 * k, INK, 0.3); } };
const sweat = (g, sx, sy, k = 1) => { g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(sx + 12 * k, sy + 22 * k, sx, sy + 28 * k); g.quadraticCurveTo(sx - 12 * k, sy + 22 * k, sx, sy); g.fillStyle = '#9fd8ff'; g.fill(); g.lineWidth = 2.2; g.strokeStyle = INK; g.stroke(); };

// ---------- STONEY (local frame: ground at 0, up = -y)
const GR = '#a8a294', GRD = '#6a665c', GRL = '#d6d0c0';
export function drawStoney(g, o = {}, op = {}) {
  const E = op.expr || 'smile', t = op.t || 0, flip = !!op.flip, blink = op.blink || 0, look = op.look || 0, pose = op.pose || 'stand';
  ovLight({ ...op, lightDir: (op.lightDir == null ? -1 : op.lightDir) * (flip ? -1 : 1) });
  const hop = pose === 'cheer' ? Math.abs(Math.sin(t * 0.35)) * 36 : 0, sink = pose === 'sink' ? 40 + 10 * Math.sin(t * 0.3) : 0, bob = Math.sin(t * 0.2) * 4 - hop + sink, BW = 190, BH = 150, cy = -300 + bob;
  const nope = pose === 'nope' ? Math.sin(t * 0.9) * 0.12 : 0;
  g.save(); g.translate(300 + (op.x || 0), 965); g.scale(flip ? -1 : 1, 1);
  g.save(); g.scale(1, 0.2); g.beginPath(); g.ellipse(0, 0, 170, 50, 0, 0, TAU); g.fillStyle = 'rgba(40,24,80,0.22)'; g.fill(); g.restore();
  // legs + boots
  for (const s of [-1, 1]) { cel(g, limb([[s * 60, cy + BH - 10], [s * 66, -26]], [18, 16]), GRD, 2.6, 3, 2, 1); const b = new Path2D(); b.roundRect(s * 66 - 40, -40, 80, 40, 14); cel(g, b, '#3a2e26', 2.6, 4, 3, 2); }
  g.save(); g.translate(0, cy); g.rotate(nope);
  // body: a rounded ashlar block, cornice lip on top, tooled margins, speckle
  const body = new Path2D(); body.roundRect(-BW, -BH, 2 * BW, 2 * BH, 34);
  cel(g, body, op.sun ? '#c0b298' : GR, 5, 18, 12, 6, (h) => { const R = (i) => { const x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); };
    for (let i = 0; i < 260; i++) { h.fillStyle = i % 3 ? 'rgba(60,56,50,0.35)' : 'rgba(255,250,240,0.4)'; h.fillRect(-BW + R(i) * 2 * BW, -BH + R(i + 0.5) * 2 * BH, 4, 4); }
    h.strokeStyle = 'rgba(255,255,255,0.28)'; h.lineWidth = 5; h.beginPath(); h.roundRect(-BW + 16, -BH + 16, 2 * BW - 32, 2 * BH - 32, 22); h.stroke(); });
  const lip = new Path2D(); lip.roundRect(-BW - 14, -BH - 26, 2 * BW + 28, 40, 12); cel(g, lip, GRL, 4, 8, 6, 3);
  // painted number (span-row-position), a little smeary
  if (op.num) { g.save(); g.translate(-BW * 0.42, BH * 0.52); g.rotate(-0.06); if (op.flip) { g.translate(60, 0); g.scale(-1, 1); g.translate(-60, 0); } /* flipped actors mirror the card: un-mirror the number */ g.font = 'bold 52px "DejaVu Sans", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 9; g.strokeStyle = 'rgba(150,20,20,0.95)'; g.strokeText(op.num, 60, 0); g.fillStyle = '#f6f2ea'; g.fillText(op.num, 60, 0); g.restore(); }
  // face
  const ex = 62, ey = -BH * 0.32, k = 1.55;
  for (const s of [-1, 1]) bean(g, s * ex + look * 6, ey, k, E, blink, look, op.sun ? '#c0b298' : GR);
  const BRW = { smile: [2, -3, 2], happy: [0, -6, 0], proud: [6, 0, -4], shock: [-4, -14, -8], sad: [-10, -2, 8], sly: [8, 2, 0], smug: [8, 2, 0], love: [0, -6, 0], angry: [-10, 4, 12], worried: [-8, -10, 6], dazed: [-6, -8, -2] }[E] || [2, -3, 2];
  for (const s of [-1, 1]) { const by = ey - 44; taper(g, [[s * (ex - 22), by + BRW[0]], [s * ex, by + BRW[1]], [s * (ex + 22), by + BRW[2]]], 8, INK, 0.35); }
  for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * (ex + 36), ey + 40, 20, 11, 0, 0, TAU); g.fillStyle = 'rgba(255,120,150,0.6)'; g.fill(); }
  const my = ey + 64, MC = '#7a2238';
  if (E === 'shock' || E === 'dazed') { const p = ellP(0, my + 4, 13, 18); g.fillStyle = MC; g.fill(p); g.lineWidth = 3.4; g.strokeStyle = INK; g.stroke(p); }
  else if (E === 'sad' || E === 'angry' || E === 'worried') taper(g, arcPts(0, my + 16, 18, Math.PI * 1.2, Math.PI * 1.8, 8), 4.8, INK, 0.3);
  else if (E === 'happy' || E === 'love' || E === 'laugh') { const p = new Path2D(); p.moveTo(-26, my - 4); p.bezierCurveTo(-8, my, 8, my, 26, my - 4); p.bezierCurveTo(20, my + 24, -20, my + 24, -26, my - 4); g.fillStyle = MC; g.fill(p); g.lineWidth = 3.4; g.strokeStyle = INK; g.stroke(p); }
  else if (E === 'proud' || E === 'sly' || E === 'smug') taper(g, [[-20, my], [4, my + 7], [24, my - 8]], 4.8, INK, 0.3);
  else taper(g, arcPts(0, my - 10, 22, Math.PI * 0.2, Math.PI * 0.8, 10), 4.8, INK, 0.3);
  if (E === 'shock' || E === 'worried' || pose === 'sink') sweat(g, BW * 0.72, -BH * 0.55, 1.2);
  // arms
  for (const s of [-1, 1]) { const S = [s * BW * 0.96, 10]; let E3, Hd;
    if (pose === 'cheer' || (pose === 'wave' && s > 0) || pose === 'sink') { const w = pose === 'wave' ? Math.sin(t * 0.5) * 16 : pose === 'sink' ? Math.sin(t * 0.6 + s) * 18 : Math.sin(t * 0.4 + s) * 6; E3 = [S[0] + s * 46, S[1] - 54]; Hd = [S[0] + s * 52 + w, S[1] - 118]; }
    else if (pose === 'hold') { E3 = [S[0] + s * 44, S[1] - 10]; Hd = [S[0] + s * 70, S[1] - 40]; }
    else if (pose === 'shrug' || pose === 'nope') { E3 = [S[0] + s * 50, S[1] + 22]; Hd = [S[0] + s * 92, S[1] - 18]; }
    else if (pose === 'point' && s > 0) { E3 = [S[0] + 58, S[1] - 12]; Hd = [S[0] + 116, S[1] - 46]; }
    else { E3 = [S[0] + s * 26, S[1] + 56]; Hd = [S[0] + s * 30, S[1] + 104]; }
    cel(g, limb([S, E3, Hd], [18, 16, 15]), GRD, 2.6, 4, 3, 2); cel(g, ellP(Hd[0], Hd[1], 22, 20), GRL, 2.6, 4, 3, 2); }
  g.restore(); g.restore(); }

// ---------- lineup (?vccast=N)
const KT = [
  { d: 7.0, a: [['LD_MCC', { expr: 'smile', prop: 'cheque' }], ['LD_CLERK', { expr: 'proud', prop: 'brolly' }], ['LD_WORKER', { expr: 'determined', prop: 'brush' }], ['LD_WORKER2', { expr: 'smile' }], ['LD_DRIVER', { expr: 'happy' }], ['STONEY', { expr: 'happy', pose: 'wave', num: '3-12-7' }]] },
  { d: 6.4, a: [['LD_TOUR1', { expr: 'excited', prop: 'flag' }], ['LD_TOUR2', { expr: 'laugh' }], ['LD_TOUR3', { expr: 'surprised' }], ['LD_TOUR4', { expr: 'happy' }], ['STONEY', { expr: 'shock', pose: 'sink' }], ['STONEY', { expr: 'smug', pose: 'nope', num: '1-04-2' }]] },
];
export function ldTestActs(n, cam, gy = 0, f = 0) { const L = KT[((n % KT.length) + KT.length) % KT.length], p = cam.position, fw = [0, 0, 0]; const e = cam.matrixWorld.elements; fw[0] = -e[8]; fw[2] = -e[10]; const l = Math.hypot(fw[0], fw[2]); fw[0] /= l; fw[2] /= l; const rt = [-fw[2], 0, fw[0]];
  const W = 2 * L.d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect * 0.92, N = L.a.length;
  return L.a.map(([o, op], i) => { const x = N > 1 ? -W / 2 + W * (i + 0.5) / N : 0, z = L.d + (i % 2) * 0.15; return { o, k: 2, s: o === 'STONEY' ? 0.34 : o === 'LD_TOUR3' ? 0.8 : 1, pos: [p.x + fw[0] * z + rt[0] * x, gy, p.z + fw[2] * z + rt[2] * x], roll: 0, opts: { seed: i + 1, t: f, ...op } }; }); }
