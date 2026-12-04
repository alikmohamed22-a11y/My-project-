// [FA-cast] "Fanta was invented because Coca-Cola syrup couldn't get into wartime Germany": outfit table (merged into ODD by main.js),
// props (into oddverra's HOLD), one drawn card (FIZZY) and a cast lineup (?facast=N).
//   FIZZY : the sidekick, a living soda bubble (round, glassy, a shine and a few inner fizz dots, little arms): drawFizzy on the
//           600x1000 card. op.tint 'clear' | 'cola' | 'orange' | 'pale', op.expr like BURRY's, op.pose 'stand'|'wave'|'cheer'|'point'|
//           'shrug'|'droop' (deflated, sad), op.t frame.
// Max Keith is our own neutral stylization (1940s business suit, no badges or pins of any kind); the chemist, salesman, workers and the
// Italian bottlers are invented generic designs. No logos, no brand trade dress, no flags or insignia anywhere: bottles are generic.
import { OVK, OVH, ovLight, INK } from './oddverra_next.js';
const { cel, taper, line, ellP, limb, arcPts, polyPath } = OVK;
const TAU = Math.PI * 2;

export const FA_ODD = {
  FA_KEITH: { shirt: '#2e3446', pants: '#2e3446', pattern: 'pinstripe', collar: '#f4f1e8', cuff: '#f4f1e8', neck: 'tie', neckCol: '#7a2a3a', hair: 'side', hairCol: '#2a1e18', brow: '#2a1e18',
    build: 'adult', head: 'egg', skin: '#f0c4a0', nose: 'round', shoes: '#1a1618', waistcoat: true },                                  // Max Keith (neutral business suit)
  FA_CHEM: { coat: true, shirt: '#f4f4ee', pants: '#4a4a52', collar: '#f4f4ee', cuff: '#f4f4ee', neck: 'bow', neckCol: '#2a4a7a', hair: 'receding', hairCol: '#8a8a90', brow: '#6a6a70', glasses: 'horn',
    build: 'thin', head: 'tall', skin: '#f2c8a8', shoes: '#2a2020' },                                                                  // the chief chemist
  FA_SALES: { shirt: '#8a5a34', pants: '#8a5a34', pattern: 'tweed', collar: '#f4eee0', cuff: '#f4eee0', neck: 'bow', neckCol: '#e0802a', hair: 'curly', hairCol: '#4a2a18', brow: '#3a2014', moustache: '#4a2a18', stache: 'curl',
    build: 'stout', head: 'round', skin: '#eab894', shoes: '#3a2418' },                                                               // the salesman ("Fanta!")
  FA_CLERK: { lashes: true, dress: true, shirt: '#4a7a6a', pants: '#4a7a6a', collar: '#f4eee0', cuff: '#f4eee0', hair: 'bun', hairCol: '#6a3a22', brow: '#4a2a1a', head: 'egg', skin: '#f4cdb0', shoes: '#2a1a24', build: 'thin' },
  FA_WORKER: { shirt: '#5a7ab0', rolled: true, apron: '#6a5a4a', pants: '#3a3a46', hat: 'cap', hatCol: '#3a3a44', plainCap: true, hair: 'short', hairCol: '#5a3a20', brow: '#4a2a18', build: 'adult', head: 'wide', skin: '#e8b48a', shoes: '#2a2020', noButtons: true },
  FA_WORKER2: { shirt: '#c8a878', rolled: true, apron: '#4a5a6a', pants: '#3a3a46', hat: 'cap', hatCol: '#6a5a44', plainCap: true, hair: 'short', hairCol: '#c89a5a', brow: '#a87a4a', build: 'stout', head: 'round', skin: '#f2c4a0', shoes: '#2a2020', noButtons: true },
  FA_ITAL: { shirt: '#f4f2ea', rolled: true, apron: '#e8742a', pants: '#3a4a6a', hair: 'side', hairCol: '#1a1210', brow: '#1a1210', moustache: '#1a1210', stache: 'bushy', build: 'stout', head: 'wide', skin: '#d8a07a', shoes: '#3a2418', noButtons: true },
  FA_ITAL2: { lashes: true, dress: true, shirt: '#e8c040', pants: '#e8c040', collar: '#fff6e0', cuff: '#fff6e0', apron: '#f4f2ea', hair: 'curly', hairCol: '#2a1810', brow: '#2a1810', head: 'round', skin: '#e0a882', shoes: '#5a2a1a', earring: true, build: 'thin' },
};
const FA_OPS = ['liq'];
export const faOpts = (op) => { const r = {}; for (const k of FA_OPS) if (op[k] !== undefined) r[k] = op[k]; return r; };

// ---------- props (held): generic straight bottle (no contour, plain band), whey jug, apple, telegram, an orange
const LIQ = { cola: '#5a2a14', orange: '#ff8a10', pale: '#c8902a', empty: null };
function genBottle(g, liq, band) { const b = new Path2D(); b.moveTo(-8, -150); b.lineTo(8, -150); b.lineTo(8, -108); b.quadraticCurveTo(30, -92, 30, -62); b.lineTo(30, 36); b.quadraticCurveTo(0, 46, -30, 36); b.lineTo(-30, -62); b.quadraticCurveTo(-30, -92, -8, -108); b.closePath();
  cel(g, b, '#cfe8e0', 4.5, 8, 5, 4); const lc = LIQ[liq] ?? liq; if (lc) { g.save(); g.clip(b); const l = new Path2D(); l.rect(-31, -80, 62, 130); cel(g, l, lc, 0, 10, 6, 0); g.restore(); g.lineWidth = 4.5; g.strokeStyle = INK; g.stroke(b); }
  if (band) { g.save(); g.clip(b); g.fillStyle = band; g.fillRect(-31, -30, 62, 30); g.restore(); g.lineWidth = 3; g.strokeStyle = INK; g.strokeRect(-30, -30, 60, 30); }
  taper(g, [[-20, -76], [-22, 24]], 6, 'rgba(255,255,255,0.7)', 0.4); cel(g, ((p) => { p.rect(-10, -162, 20, 13); return p; })(new Path2D()), '#d8d8de', 3.5, 3, 2, 0); }
const FA_HOLD = {
  sodabottle: (g, op = {}) => { const s = OVH.HSIDE; g.save(); g.translate(s * 6, 0); g.scale(0.8, 0.8); genBottle(g, op.liq || 'orange', (op.liq || 'orange') === 'orange' ? '#ff9a20' : null); g.restore(); },
  emptybottle: (g) => { const s = OVH.HSIDE; g.save(); g.translate(s * 6, 0); g.rotate(-s * 0.15); g.scale(0.8, 0.8); genBottle(g, 'empty', null); g.restore(); },
  beaker: (g, op = {}) => { const s = OVH.HSIDE; g.save(); g.translate(s * 8, -20); const b = new Path2D(); b.moveTo(-26, -70); b.lineTo(26, -70); b.lineTo(24, 30); b.quadraticCurveTo(0, 38, -24, 30); b.closePath(); cel(g, b, '#d8f0ec', 4, 6, 4, 2);
    g.save(); g.clip(b); const l = new Path2D(); l.rect(-27, -20, 54, 60); cel(g, l, op.liq === 'whey' ? '#f4efd8' : '#c8902a', 0, 6, 4, 0); g.restore(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(b); taper(g, [[-16, -60], [-16, 20]], 5, 'rgba(255,255,255,0.7)', 0.4); g.restore(); },
  orange: (g) => { const s = OVH.HSIDE; cel(g, ellP(s * 10, -26, 30, 28), '#ff8a1a', 4, 10, 8, 4); g.fillStyle = 'rgba(255,230,170,0.6)'; g.beginPath(); g.ellipse(s * 2, -38, 9, 5, -0.5, 0, TAU); g.fill(); cel(g, ellP(s * 16, -56, 10, 5, -0.5), '#3a8a3a', 2.6, 2, 2, 0); },
  telegram: (g) => { g.save(); g.rotate(-OVH.HSIDE * 0.08); const p = polyPath([[-50, -120], [50, -116], [48, -2], [-48, -6]]); cel(g, p, '#f2e2b0', 4, 8, 5, 3); g.fillStyle = '#b01a10'; g.font = 'bold 20px sans-serif'; g.textAlign = 'center'; g.fillText('EMBARGO', 0, -84);
    g.strokeStyle = 'rgba(42,36,64,0.6)'; g.lineWidth = 3; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-36, -60 + i * 14); g.lineTo(i === 3 ? 4 : 34, -59 + i * 14); g.stroke(); } g.restore(); },
};
Object.assign(OVH.HOLD, FA_HOLD);

// ---------- face bits
const bean = (g, x, y, k, E, blink, look, lidCol) => {
  if (blink >= 1 || E === 'happy' || E === 'laugh') { taper(g, [[x - 12 * k, y + 5 * k], [x, y - 8 * k], [x + 12 * k, y + 5 * k]], 5 * k, INK, 0.35); return; }
  if (E === 'sleepy') { taper(g, [[x - 12 * k, y], [x, y + 6 * k], [x + 12 * k, y]], 5 * k, INK, 0.35); return; }
  if (E === 'love') { const r = 14 * k, hp = new Path2D(); hp.moveTo(x, y + r); hp.bezierCurveTo(x - r * 1.5, y - r * 0.1, x - r * 0.9, y - r * 1.3, x, y - r * 0.45); hp.bezierCurveTo(x + r * 0.9, y - r * 1.3, x + r * 1.5, y - r * 0.1, x, y + r); g.fillStyle = '#ff5a7a'; g.fill(hp); g.lineWidth = 2; g.strokeStyle = INK; g.stroke(hp); return; }
  if (E === 'star') { g.save(); g.translate(x, y); g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = (i % 2 ? 6 : 15) * k; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fillStyle = '#ffd040'; g.fill(); g.lineWidth = 2.2; g.strokeStyle = INK; g.stroke(); g.restore(); return; }
  const sh = E === 'shock', rx = (sh ? 11 : 8.5) * k, ry = (sh ? 16 : 12.5) * k * (blink > 0 ? 0.45 : 1), lx = x + look * 4 * k, P = ellP(lx, y, rx, ry);
  g.fillStyle = INK; g.fill(P); g.save(); g.clip(P); g.beginPath(); g.arc(lx - 3 * k, y - 5 * k, (sh ? 3.8 : 3.1) * k, 0, TAU); g.fillStyle = '#fff'; g.fill(); g.restore();
  const lid = { smug: 0.45, sly: 0.5, sad: 0.25, proud: 0.45, worried: 0.2 }[E]; if (lid && blink < 0.5) { const yl = y - ry + 2 * ry * lid; g.save(); g.clip(ellP(lx, y, rx + 3, ry + 3)); g.fillStyle = lidCol; g.fillRect(lx - rx - 6, y - ry - 8, 2 * rx + 12, yl - (y - ry - 8)); g.restore(); taper(g, [[lx - rx - 2, yl], [lx + rx + 2, yl]], 3 * k, INK, 0.3); } };
const sweat = (g, sx, sy, k = 1) => { g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(sx + 12 * k, sy + 22 * k, sx, sy + 28 * k); g.quadraticCurveTo(sx - 12 * k, sy + 22 * k, sx, sy); g.fillStyle = '#9fd8ff'; g.fill(); g.lineWidth = 2.2; g.strokeStyle = INK; g.stroke(); };

// ---------- FIZZY, the soda bubble
const TINTS = { clear: ['#bfe8f0', '#e8fbff', '#6ab0c8'], cola: ['#8a4a2a', '#d8986a', '#4a1e10'], orange: ['#ff9a20', '#ffd080', '#c85a00'], pale: ['#e0c070', '#fff0b8', '#a07a2a'] };
export function drawFizzy(g, o = {}, op = {}) {
  const E = op.expr || 'smile', t = op.t || 0, flip = !!op.flip, blink = op.blink || 0, look = op.look || 0, pose = op.pose || 'stand', [C0, C1, C2] = TINTS[op.tint || 'clear'];
  ovLight({ ...op, lightDir: (op.lightDir == null ? -1 : op.lightDir) * (flip ? -1 : 1) });
  const droop = pose === 'droop', hopA = pose === 'cheer' ? Math.abs(Math.sin(t * 0.35)) * 50 : 0, bob = Math.sin(t * 0.18) * 8 - hopA, R = droop ? 160 : 180, cy = -300 + bob + (droop ? 30 : 0), sq = droop ? 0.82 : 1 + 0.03 * Math.sin(t * 0.3);
  g.save(); g.translate(300 + (op.x || 0), 965); g.scale(flip ? -1 : 1, 1);
  g.save(); g.scale(1, 0.2); g.beginPath(); g.ellipse(0, 0, 150, 50, 0, 0, TAU); g.fillStyle = 'rgba(20,40,80,0.22)'; g.fill(); g.restore();
  for (const s of [-1, 1]) { cel(g, limb([[s * 50, cy + R * sq - 30], [s * 56, -24]], [13, 11]), C2, 2.6, 3, 2, 1); cel(g, ellP(s * 64, -14, 32, 15), C2, 2.6, 4, 3, 2); }
  const body = ellP(0, cy, R * (2 - sq), R * sq);
  cel(g, body, C0, 5, 18, 14, 8, (h) => { const gr = h.createRadialGradient(-R * 0.3, cy - R * 0.4, R * 0.1, 0, cy, R * 1.1); gr.addColorStop(0, C1); gr.addColorStop(0.6, 'rgba(255,255,255,0)'); h.fillStyle = gr; h.fillRect(-R * 1.3, cy - R * 1.3, R * 2.6, R * 2.6);
    for (let i = 0; i < 9; i++) { const a = i * 2.3 + t * 0.03, rr = R * (0.25 + 0.5 * ((i * 0.37 + t * 0.012) % 1)); h.beginPath(); h.arc(Math.cos(a) * rr * 0.8, cy + R * 0.7 - ((i * 47 + t * 3) % (R * 1.4)), 6 + (i % 3) * 4, 0, TAU); h.fillStyle = 'rgba(255,255,255,0.55)'; h.fill(); } });
  // big glassy shine + rim sparkle
  g.save(); g.translate(-R * 0.45, cy - R * 0.5); g.rotate(-0.6); g.beginPath(); g.ellipse(0, 0, R * 0.32, R * 0.13, 0, 0, TAU); g.fillStyle = 'rgba(255,255,255,0.85)'; g.fill(); g.restore();
  g.beginPath(); g.arc(R * 0.55, cy + R * 0.45, R * 0.07, 0, TAU); g.fillStyle = 'rgba(255,255,255,0.7)'; g.fill();
  const ex = 54, ey = cy - 10, k = 1.5;
  for (const s of [-1, 1]) bean(g, s * ex + look * 6, ey, k, E, blink, look, C0);
  const BRW = { smile: [2, -3, 2], happy: [0, -6, 0], proud: [6, 0, -4], shock: [-4, -14, -8], sad: [-10, -2, 8], smug: [8, 2, 0], love: [0, -6, 0], angry: [-10, 4, 12], worried: [-8, -10, 6], star: [0, -8, 0] }[E] || [2, -3, 2];
  for (const s of [-1, 1]) { const by = ey - 44; taper(g, [[s * (ex - 20), by + BRW[0]], [s * ex, by + BRW[1]], [s * (ex + 20), by + BRW[2]]], 7, INK, 0.35); }
  for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * (ex + 32), ey + 38, 18, 10, 0, 0, TAU); g.fillStyle = 'rgba(255,120,150,0.6)'; g.fill(); }
  const my = ey + 60, MC = '#7a2238';
  if (E === 'shock') { const p = ellP(0, my + 4, 12, 16); g.fillStyle = MC; g.fill(p); g.lineWidth = 3.4; g.strokeStyle = INK; g.stroke(p); }
  else if (E === 'sad' || E === 'angry' || E === 'worried') taper(g, arcPts(0, my + 16, 16, Math.PI * 1.2, Math.PI * 1.8, 8), 4.6, INK, 0.3);
  else if (E === 'happy' || E === 'love' || E === 'star' || E === 'laugh') { const p = new Path2D(); p.moveTo(-24, my - 4); p.bezierCurveTo(-8, my, 8, my, 24, my - 4); p.bezierCurveTo(18, my + 22, -18, my + 22, -24, my - 4); g.fillStyle = MC; g.fill(p); g.lineWidth = 3.4; g.strokeStyle = INK; g.stroke(p); }
  else if (E === 'proud' || E === 'smug') taper(g, [[-18, my], [4, my + 7], [22, my - 8]], 4.6, INK, 0.3);
  else taper(g, arcPts(0, my - 10, 20, Math.PI * 0.2, Math.PI * 0.8, 10), 4.6, INK, 0.3);
  if (E === 'shock' || E === 'worried') sweat(g, R * 0.7, cy - R * 0.5, 1.2);
  // little arms
  for (const s of [-1, 1]) { const S = [s * R * 0.95 * (2 - sq), cy + 30]; let E3, Hd;
    if (pose === 'cheer' || (pose === 'wave' && s > 0)) { const w = pose === 'wave' ? Math.sin(t * 0.5) * 16 : Math.sin(t * 0.4 + s) * 6; E3 = [S[0] + s * 46, S[1] - 50]; Hd = [S[0] + s * 52 + w, S[1] - 112]; }
    else if (pose === 'shrug') { E3 = [S[0] + s * 50, S[1] + 22]; Hd = [S[0] + s * 92, S[1] - 18]; }
    else if (pose === 'point' && s > 0) { E3 = [S[0] + 58, S[1] - 12]; Hd = [S[0] + 114, S[1] - 44]; }
    else if (droop) { E3 = [S[0] + s * 16, S[1] + 60]; Hd = [S[0] + s * 18, S[1] + 112]; }
    else { E3 = [S[0] + s * 26, S[1] + 56]; Hd = [S[0] + s * 30, S[1] + 104]; }
    cel(g, limb([S, E3, Hd], [13, 12, 11]), C2, 2.6, 4, 3, 2); cel(g, ellP(Hd[0], Hd[1], 16, 16), C0, 3, 4, 3, 2); }
  g.restore(); }

// ---------- lineup (?facast=N)
const KT = [
  { d: 7.0, a: [['FA_KEITH', { expr: 'smile' }], ['FA_CHEM', { expr: 'thoughtful', prop: 'beaker', liq: 'whey' }], ['FA_SALES', { expr: 'excited' }], ['FA_CLERK', { expr: 'smile' }], ['FA_WORKER', { expr: 'determined', prop: 'emptybottle' }], ['FA_WORKER2', { expr: 'smile' }]] },
  { d: 5.4, a: [['FIZZY', { expr: 'happy', pose: 'wave', tint: 'clear' }], ['FIZZY', { expr: 'sad', pose: 'droop', tint: 'cola' }], ['FIZZY', { expr: 'star', pose: 'cheer', tint: 'orange' }], ['FA_ITAL', { expr: 'laugh', prop: 'orange' }], ['FA_ITAL2', { expr: 'smile', prop: 'sodabottle' }]] },
];
export function faTestActs(n, cam, gy = 0, f = 0) { const L = KT[((n % KT.length) + KT.length) % KT.length], p = cam.position, fw = [0, 0, 0]; const e = cam.matrixWorld.elements; fw[0] = -e[8]; fw[2] = -e[10]; const l = Math.hypot(fw[0], fw[2]); fw[0] /= l; fw[2] /= l; const rt = [-fw[2], 0, fw[0]];
  const W = 2 * L.d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect * 0.92, N = L.a.length;
  return L.a.map(([o, op], i) => { const x = N > 1 ? -W / 2 + W * (i + 0.5) / N : 0, z = L.d + (i % 2) * 0.15; return { o, k: 2, s: o === 'FIZZY' ? 0.32 : 1, pos: [p.x + fw[0] * z + rt[0] * x, gy, p.z + fw[2] * z + rt[2] * x], roll: 0, opts: { seed: i + 1, t: f, ...op } }; }); }
