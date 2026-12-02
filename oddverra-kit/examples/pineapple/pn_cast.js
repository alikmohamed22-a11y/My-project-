// [PN-cast] "People used to RENT pineapples": Georgian outfit table (merged into ODD by main.js), props (into oddverra's HOLD), the
// sidekick card and a cast lineup (?pncast=N).
//   PINEY : a small living pineapple (the sidekick, NOT the rented fruit): drawPiney on the 600x1000 card. Golden diamond skin, a spiky
//           green crown with a black silk bow, stubby arms and legs. op.expr 'smile'|'happy'|'smug'|'proud'|'shock'|'sad'|'worried'|'love'|
//           'dazed'|'angry', op.pose 'stand'|'wave'|'cheer'|'point'|'shrug'|'faint' (tips over), op.flip.
// Everyone is our own generic Georgian stylization (no portraits of real people; the Scottish earl is a generic laird figure).
import { OVK, OVH, ovLight, INK } from './oddverra_next.js';
const { cel, taper, line, ellP, limb, arcPts, polyPath } = OVK;
const TAU = Math.PI * 2;

export const PN_ODD = {
  PN_HOST: { lashes: true, dress: true, shirt: '#7ac0c8', pants: '#7ac0c8', collar: '#fff4f0', cuff: '#fff4f0', shawl: '#f6e6c8', hair: 'bun', hairCol: '#ece6de', brow: '#8a7a6a', head: 'egg', skin: '#f6d2b6', shoes: '#2a2030', earring: true, noButtons: true, build: 'thin' },   // the hostess, powdered hair
  PN_RENTER: { frock: true, waistcoat: '#e8c070', shirt: '#6a2a5a', pants: '#3a3040', collar: '#f6f2ea', cuff: '#f6f2ea', neck: 'bow', neckCol: '#f6f2ea', hat: 'tricorn', hatCol: '#22202a', trimCol: '#e0b850', boots: 'knee', noChain: true,
    hair: 'side', hairCol: '#5a3a22', brow: '#4a2a18', build: 'thin', head: 'tall', skin: '#f0c4a0', shoes: '#16141a' },                    // the renter: a plum-coated social climber
  PN_GUEST1: { lashes: true, dress: true, shirt: '#e86a8a', pants: '#e86a8a', collar: '#fff0f4', cuff: '#fff0f4', hair: 'bun', hairCol: '#6a3a22', brow: '#5a2a18', head: 'round', skin: '#f2c8a8', shoes: '#2a1a24', earring: true, noButtons: true, build: 'stout' },
  PN_GUEST2: { frock: true, waistcoat: '#f2ece0', shirt: '#2a5a8a', pants: '#f2ece0', collar: '#f6f2ea', cuff: '#f6f2ea', neck: 'bow', neckCol: '#f6f2ea', noChain: true, monocle: true,
    hair: 'side', hairCol: '#e8e4dc', brow: '#7a6a5a', build: 'stout', head: 'wide', skin: '#ecb890', shoes: '#16141a' },                  // a powdered-hair gent
  PN_GROCER: { shirt: '#f2ece0', rolled: true, apron: '#e8e0cc', vest: '#3a5a3a', pants: '#4a3a30', hair: 'short', hairCol: '#3a2418', brow: '#3a2418', moustache: '#3a2418', stache: 'bushy',
    build: 'stout', head: 'wide', skin: '#e8b48a', shoes: '#2a2020', noButtons: true },                                                       // the fruiterer
  PN_BOY: { shirt: '#d8ccb0', rolled: true, pants: '#5a4a3a', suspenders: true, hat: 'cap', hatCol: '#4a4038', plainCap: true, hair: 'short', hairCol: '#8a5a2a', brow: '#6a3a1a',
    build: 'kid', head: 'round', skin: '#f0c098', shoes: '#2a2020', noButtons: true },                                                       // the stove boy
  PN_GARDENER: { shirt: '#e8e0c8', rolled: true, apron: '#6a5a3a', pants: '#3a3a30', hat: 'straw', hatCol: '#d8b870', hair: 'short', hairCol: '#6a6a6a', brow: '#5a5a5a', beard: 'chops', beardCol: '#7a7a7a',
    build: 'adult', head: 'egg', skin: '#e0a880', shoes: '#2a2020', noButtons: true },                                                       // the head gardener
  PN_DUKE: { frock: true, waistcoat: '#f0d070', shirt: '#a01a2a', pants: '#f2ece0', collar: '#f6f2ea', cuff: '#f0d070', neck: 'bow', neckCol: '#f6f2ea', sash: '#2a4aa8', star: true, noChain: true,
    hair: 'side', hairCol: '#f0ece6', brow: '#9a8a7a', build: 'stout', head: 'wide', skin: '#f0c0a0', shoes: '#16141a' },                  // someone richer
  PN_EARL: { frock: true, waistcoat: '#c8a050', shirt: '#2a4a3a', pants: '#3a3030', collar: '#f6f2ea', cuff: '#f6f2ea', neck: 'bow', neckCol: '#f6f2ea', sash: '#b02a3a', hat: 'tricorn', hatCol: '#1e1a22', trimCol: '#e0b850', boots: 'knee', noChain: true,
    hair: 'side', hairCol: '#e8e4dc', brow: '#7a6a5a', build: 'adult', head: 'tall', skin: '#f2c4a4', shoes: '#16141a' },                  // a Scottish earl (generic)
};
const PN_OPS = [];
export const pnOpts = (op) => { const r = {}; for (const k of PN_OPS) if (op[k] !== undefined) r[k] = op[k]; return r; };

// ---------- the pineapple drawing (shared by PINEY and the held prop)
const SKIN = '#f0b030', SKIND = '#b86a18', SEAM = '#6a4a14', LEAF = '#3a9a3a', LEAFD = '#1e6a2e', LEAFL = '#8ad05a';
function crown(g, cx, top, w, h, t = 0, wob = 0.04) {
  const n = 11; for (let i = 0; i < n; i++) { const u = (i / (n - 1)) * 2 - 1, a = u * 0.95 + Math.sin(t * 0.15 + i) * wob, L = h * (1 - 0.35 * Math.abs(u)) * (i % 2 ? 0.82 : 1);
    const b0 = [cx + u * w * 0.28, top + 6], tip = [cx + Math.sin(a) * L, top - Math.cos(a) * L], mid = [(b0[0] + tip[0]) / 2 + Math.sin(a) * L * 0.05, (b0[1] + tip[1]) / 2];
    const P = polyPath([[b0[0] - w * 0.07, b0[1]], [mid[0] - w * 0.04, mid[1]], tip, [mid[0] + w * 0.04, mid[1]], [b0[0] + w * 0.07, b0[1]]]);
    cel(g, P, i % 3 === 1 ? LEAFD : LEAF, Math.max(2, w * 0.025), 3, 2, 1); taper(g, [b0, tip], Math.max(1.5, w * 0.012), LEAFL, 0.3); } }
function fruitBody(g, cx, cy, rx, ry) {
  const P = ellP(cx, cy, rx, ry);
  cel(g, P, SKIN, Math.max(2.4, rx * 0.04), rx * 0.12, rx * 0.08, rx * 0.04, (h) => {
    const gr = h.createLinearGradient(0, cy - ry, 0, cy + ry); gr.addColorStop(0, 'rgba(255,240,150,0.25)'); gr.addColorStop(1, 'rgba(150,60,10,0.45)'); h.fillStyle = gr; h.fillRect(cx - rx, cy - ry, 2 * rx, 2 * ry);
    const d = rx * 0.3; h.strokeStyle = SEAM; h.lineWidth = Math.max(1.4, rx * 0.028);
    for (let k = -8; k <= 8; k++) { h.beginPath(); h.moveTo(cx + k * d - ry * 1.2, cy - ry * 1.2); h.lineTo(cx + k * d + ry * 1.2, cy + ry * 1.2); h.stroke(); h.beginPath(); h.moveTo(cx + k * d + ry * 1.2, cy - ry * 1.2); h.lineTo(cx + k * d - ry * 1.2, cy + ry * 1.2); h.stroke(); }
    h.fillStyle = 'rgba(90,50,14,0.85)'; for (let j = -6; j <= 6; j++) for (let k = -6; k <= 6; k++) { const x = cx + k * d + (j % 2 ? d / 2 : 0), y = cy + j * d * 0.5; h.beginPath(); h.ellipse(x, y + d * 0.08, d * 0.07, d * 0.05, 0, 0, TAU); h.fill(); }
    h.fillStyle = 'rgba(255,250,210,0.5)'; h.beginPath(); h.ellipse(cx - rx * 0.4, cy - ry * 0.45, rx * 0.2, ry * 0.12, -0.5, 0, TAU); h.fill(); });
  return P; }
// a plain pineapple (no face), base at (cx, by), height hgt
function pineDraw(g, cx, by, hgt, t = 0) { const ry = hgt * 0.32, rx = ry * 0.74, cy = by - ry; crown(g, cx, cy - ry * 0.92, rx * 2, hgt * 0.42, t, 0.02); fruitBody(g, cx, cy, rx, ry); }

// ---------- props (hand-local: hand at 0,0, up = -y)
const PN_HOLD = {
  pine: (g, op = {}) => { const s = OVH.HSIDE; pineDraw(g, s * 6, 18, 190, op.t || 0); },                                 // the rented pineapple, held up
  slice: (g) => { const s = OVH.HSIDE; g.save(); g.translate(s * 10, -16); g.rotate(-s * 0.4); const P = ellP(0, 0, 34, 28); cel(g, P, '#f8dc50', 3, 3, 2, 1); g.beginPath(); g.arc(0, 0, 34, 0, TAU); g.lineWidth = 6; g.strokeStyle = '#d08a20'; g.stroke(); cel(g, ellP(0, 0, 8, 7), '#f8f0b0', 2, 1, 1, 0); g.restore(); },
  fork: (g) => { const s = OVH.HSIDE; line(g, [[0, 0], [s * 10, -86]], 8, INK); line(g, [[0, 0], [s * 10, -86]], 4.5, '#d8dce6'); for (const d of [-6, 0, 6]) { line(g, [[s * 10 + d, -84], [s * 10 + d * 1.2, -112]], 5, INK); line(g, [[s * 10 + d, -84], [s * 10 + d * 1.2, -112]], 2.4, '#e8ecf4'); } },
  knife: (g) => { const s = OVH.HSIDE; line(g, [[0, 6], [0, -30]], 12, INK); line(g, [[0, 6], [0, -30]], 7, '#6a4a2a'); cel(g, polyPath([[-6, -30], [6, -30], [s * 8, -120], [-4 * s, -126]]), '#dfe3ec', 2.4, 2, 1, 0); },
  purse: (g) => { const s = OVH.HSIDE; g.save(); g.translate(s * 4, 26); const P = new Path2D(); P.moveTo(-26, -20); P.quadraticCurveTo(-36, 30, 0, 34); P.quadraticCurveTo(36, 30, 26, -20); P.closePath(); cel(g, P, '#8a5a3a', 3, 3, 2, 1); line(g, [[-22, -22], [22, -22]], 5, '#3a2414'); g.restore(); },
};
Object.assign(OVH.HOLD, PN_HOLD);

// ---------- face bits
const bean = (g, x, y, k, E, blink, look, lidCol) => {
  if (blink >= 1 || E === 'happy') { taper(g, [[x - 12 * k, y + 5 * k], [x, y - 8 * k], [x + 12 * k, y + 5 * k]], 5 * k, INK, 0.35); return; }
  if (E === 'dazed') { g.beginPath(); for (let i = 0; i < 24; i++) { const a = i * 0.55, r = 1.2 * k + i * 0.5 * k; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.lineWidth = 2.8 * k; g.strokeStyle = INK; g.stroke(); return; }
  if (E === 'love') { const r = 14 * k, hp = new Path2D(); hp.moveTo(x, y + r); hp.bezierCurveTo(x - r * 1.5, y - r * 0.1, x - r * 0.9, y - r * 1.3, x, y - r * 0.45); hp.bezierCurveTo(x + r * 0.9, y - r * 1.3, x + r * 1.5, y - r * 0.1, x, y + r); g.fillStyle = '#ff4a6a'; g.fill(hp); g.lineWidth = 2; g.strokeStyle = INK; g.stroke(hp); return; }
  const sh = E === 'shock', rx = (sh ? 11 : 8.5) * k, ry = (sh ? 16 : 12.5) * k * (blink > 0 ? 0.45 : 1), lx = x + look * 4 * k, P = ellP(lx, y, rx, ry);
  g.fillStyle = '#fff'; g.fill(ellP(lx, y, rx + 3 * k, ry + 3 * k)); g.lineWidth = 2; g.strokeStyle = INK; g.stroke(ellP(lx, y, rx + 3 * k, ry + 3 * k));
  g.fillStyle = INK; g.fill(P); g.save(); g.clip(P); g.beginPath(); g.arc(lx - 3 * k, y - 5 * k, (sh ? 3.8 : 3.1) * k, 0, TAU); g.fillStyle = '#fff'; g.fill(); g.restore();
  const lid = { smug: 0.45, proud: 0.45, sad: 0.25, worried: 0.2 }[E]; if (lid && blink < 0.5) { const yl = y - ry + 2 * ry * lid; g.save(); g.clip(ellP(lx, y, rx + 4, ry + 4)); g.fillStyle = lidCol; g.fillRect(lx - rx - 6, y - ry - 8, 2 * rx + 12, yl - (y - ry - 8)); g.restore(); taper(g, [[lx - rx - 3, yl], [lx + rx + 3, yl]], 3 * k, INK, 0.3); } };
const sweat = (g, sx, sy, k = 1) => { g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(sx + 12 * k, sy + 22 * k, sx, sy + 28 * k); g.quadraticCurveTo(sx - 12 * k, sy + 22 * k, sx, sy); g.fillStyle = '#9fd8ff'; g.fill(); g.lineWidth = 2.2; g.strokeStyle = INK; g.stroke(); };

export function drawPiney(g, o = {}, op = {}) {
  const E = op.expr || 'smile', t = op.t || 0, flip = !!op.flip, blink = op.blink || 0, look = op.look || 0, pose = op.pose || 'stand';
  ovLight({ ...op, lightDir: (op.lightDir == null ? -1 : op.lightDir) * (flip ? -1 : 1) });
  const hop = pose === 'cheer' ? Math.abs(Math.sin(t * 0.35)) * 40 : 0, bob = Math.sin(t * 0.2) * 4 - hop, RY = 190, RX = 140, cy = -120 - RY + bob;
  g.save(); g.translate(300 + (op.x || 0), 965); g.scale(flip ? -1 : 1, 1);
  g.save(); g.scale(1, 0.2); g.beginPath(); g.ellipse(0, 0, 140, 50, 0, 0, TAU); g.fillStyle = 'rgba(40,24,80,0.22)'; g.fill(); g.restore();
  if (pose === 'faint') { g.translate(0, -20); g.rotate(-1.25 * Math.min(1, (op.fall ?? 1))); g.translate(0, 20); }
  // legs + buckled shoes
  for (const s of [-1, 1]) { cel(g, limb([[s * 46, cy + RY - 20], [s * 52, -26]], [16, 13]), '#4a6a2a', 2.6, 3, 2, 1); const sh = new Path2D(); sh.roundRect(s * 52 - 36, -34, 70, 30, 12); cel(g, sh, '#2a2030', 2.6, 3, 2, 1); cel(g, polyPath([[s * 52 - 8, -30], [s * 52 + 8, -30], [s * 52 + 8, -20], [s * 52 - 8, -20]]), '#f0c040', 1.6, 1, 1, 0); }
  crown(g, 0, cy - RY * 0.9, RX * 2, 300, t, 0.05);
  // the black silk bow on the crown
  for (const s of [-1, 1]) cel(g, polyPath([[0, cy - RY * 0.9], [s * 46, cy - RY * 0.9 - 26], [s * 50, cy - RY * 0.9 + 18]]), '#1e1a2a', 2.6, 2, 1, 0); cel(g, ellP(0, cy - RY * 0.9, 13, 11), '#2a2436', 2.4, 1, 1, 0);
  fruitBody(g, 0, cy, RX, RY);
  // face
  const ex = 48, ey = cy - 10, k = 1.45, lid = '#e8a830';
  g.fillStyle = 'rgba(255,240,180,0.7)'; g.beginPath(); g.ellipse(0, ey + 30, 90, 66, 0, 0, TAU); g.fill();
  for (const s of [-1, 1]) bean(g, s * ex + look * 6, ey, k, E, blink, look, lid);
  const BRW = { smile: [2, -3, 2], happy: [0, -6, 0], proud: [6, 0, -4], smug: [8, 2, 0], shock: [-4, -14, -8], sad: [-10, -2, 8], love: [0, -6, 0], angry: [-10, 4, 12], worried: [-8, -10, 6], dazed: [-6, -8, -2] }[E] || [2, -3, 2];
  for (const s of [-1, 1]) { const by = ey - 42; taper(g, [[s * (ex - 20), by + BRW[0]], [s * ex, by + BRW[1]], [s * (ex + 20), by + BRW[2]]], 7, INK, 0.35); }
  for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * (ex + 30), ey + 36, 17, 10, 0, 0, TAU); g.fillStyle = 'rgba(255,110,120,0.65)'; g.fill(); }
  const my = ey + 58, MC = '#7a2238';
  if (E === 'shock' || E === 'dazed') { const p = ellP(0, my + 4, 13, 17); g.fillStyle = MC; g.fill(p); g.lineWidth = 3.4; g.strokeStyle = INK; g.stroke(p); }
  else if (E === 'sad' || E === 'angry' || E === 'worried') taper(g, arcPts(0, my + 16, 16, Math.PI * 1.2, Math.PI * 1.8, 8), 4.6, INK, 0.3);
  else if (E === 'happy' || E === 'love') { const p = new Path2D(); p.moveTo(-24, my - 4); p.bezierCurveTo(-8, my, 8, my, 24, my - 4); p.bezierCurveTo(18, my + 22, -18, my + 22, -24, my - 4); g.fillStyle = MC; g.fill(p); g.lineWidth = 3.4; g.strokeStyle = INK; g.stroke(p); }
  else if (E === 'proud' || E === 'smug') taper(g, [[-18, my], [4, my + 7], [22, my - 8]], 4.6, INK, 0.3);
  else taper(g, arcPts(0, my - 10, 20, Math.PI * 0.2, Math.PI * 0.8, 10), 4.6, INK, 0.3);
  if (E === 'shock' || E === 'worried') sweat(g, RX * 0.8, cy - RY * 0.4, 1.2);
  // arms (white gloves)
  for (const s of [-1, 1]) { const S = [s * RX * 0.92, cy + 30]; let E3, Hd;
    if (pose === 'cheer' || (pose === 'wave' && s > 0)) { const w = pose === 'wave' ? Math.sin(t * 0.5) * 16 : Math.sin(t * 0.4 + s) * 6; E3 = [S[0] + s * 46, S[1] - 50]; Hd = [S[0] + s * 52 + w, S[1] - 112]; }
    else if (pose === 'shrug') { E3 = [S[0] + s * 50, S[1] + 22]; Hd = [S[0] + s * 92, S[1] - 18]; }
    else if (pose === 'point' && s > 0) { E3 = [S[0] + 58, S[1] - 12]; Hd = [S[0] + 114, S[1] - 44]; }
    else if (pose === 'faint') { E3 = [S[0] + s * 40, S[1] - 40]; Hd = [S[0] + s * 70, S[1] - 90]; }
    else { E3 = [S[0] + s * 26, S[1] + 56]; Hd = [S[0] + s * 30, S[1] + 104]; }
    cel(g, limb([S, E3, Hd], [13, 12, 11]), '#4a6a2a', 2.6, 4, 3, 2); cel(g, ellP(Hd[0], Hd[1], 19, 17), '#f6f2ea', 2.6, 2, 2, 1); }
  g.restore(); }

// ---------- lineup (?pncast=N)
const KT = [
  { d: 7.0, a: [['PN_HOST', { expr: 'smile' }], ['PN_RENTER', { expr: 'proud', prop: 'pine', raise: 1 }], ['PN_GUEST1', { expr: 'surprised' }], ['PN_GUEST2', { expr: 'smug', prop: 'fork' }], ['PN_GROCER', { expr: 'happy' }]] },
  { d: 7.0, a: [['PN_BOY', { expr: 'determined', prop: 'shovel' }], ['PN_GARDENER', { expr: 'smile' }], ['PN_DUKE', { expr: 'happy', prop: 'slice' }], ['PN_EARL', { expr: 'proud', point: 1 }], ['PINEY', { expr: 'smile', pose: 'wave' }]] },
  { d: 5.0, a: [['PINEY', { expr: 'smug', pose: 'stand' }], ['PINEY', { expr: 'shock', pose: 'shrug' }], ['PINEY', { expr: 'love', pose: 'cheer' }], ['PINEY', { expr: 'dazed', pose: 'faint' }]] },
];
export function pnTestActs(n, cam, gy = 0, f = 0) { const L = KT[((n % KT.length) + KT.length) % KT.length], p = cam.position, fw = [0, 0, 0]; const e = cam.matrixWorld.elements; fw[0] = -e[8]; fw[2] = -e[10]; const l = Math.hypot(fw[0], fw[2]); fw[0] /= l; fw[2] /= l; const rt = [-fw[2], 0, fw[0]];
  const W = 2 * L.d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect * 0.92, N = L.a.length;
  return L.a.map(([o, op], i) => { const x = N > 1 ? -W / 2 + W * (i + 0.5) / N : 0, z = L.d + (i % 2) * 0.15; return { o, k: 2, s: o === 'PINEY' ? 0.36 : o === 'PN_BOY' ? 0.8 : 1, pos: [p.x + fw[0] * z + rt[0] * x, gy, p.z + fw[2] * z + rt[2] * x], roll: 0, opts: { seed: i + 1, t: f, ...op } }; }); }
