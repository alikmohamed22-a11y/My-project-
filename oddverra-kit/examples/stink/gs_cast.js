// [GS-cast] "The Great Stink of London, summer 1858" (Oddverra short): outfit table (merged into ODD by main.js), props (into oddverra's HOLD),
// one drawn card and a cast lineup (?gscast=N).
//   WHIFF : the sidekick, a living green stink cloud (puffy lobes, wavy stink squiggles, stubby arms): drawWhiff on the 600x1000 card.
//           op.expr 'smug'|'happy'|'shock'|'sad'|'love'|'sly'|'worried'|'dazed', op.pose 'float'|'cheer'|'sneak'|'shrug'|'flee'|'point',
//           op.fade 0..1 (thins out as the sewers take over), op.puff (lobes swell), op.t frame, op.flip.
// Bazalgette is our own stylization (dark frock coat, big whiskers); the MPs, clerk and navvies are invented generic designs. No logos.
import { OVK, OVH, ovLight, INK } from './oddverra_next.js';
const { cel, taper, line, ellP, limb, arcPts } = OVK;
const TAU = Math.PI * 2;

export const GS_ODD = {
  GS_BAZ: { frock: true, coat: true, shirt: '#2a2a36', pants: '#3a3a44', waistcoat: '#6a5a44', collar: '#f6f3ea', cuff: '#2a2a36', neck: 'bow', neckCol: '#2a2030', hair: 'receding', hairCol: '#3a2a20',
    brow: '#2a1e18', moustache: '#3a2a20', stache: 'bushy', beard: 'chops', beardCol: '#3a2a20', build: 'thin', head: 'egg', skin: '#f0c4a0', shoes: '#1a1618', noButtons: true },       // Joseph Bazalgette (our stylization)
  GS_BAZHAT: { frock: true, coat: true, shirt: '#2a2a36', pants: '#3a3a44', waistcoat: '#6a5a44', collar: '#f6f3ea', cuff: '#2a2a36', neck: 'bow', neckCol: '#2a2030', hat: 'top', hatCol: '#1e1a22', hair: 'receding', hairCol: '#3a2a20',
    brow: '#2a1e18', moustache: '#3a2a20', stache: 'bushy', beard: 'chops', beardCol: '#3a2a20', build: 'thin', head: 'egg', skin: '#f0c4a0', shoes: '#1a1618', noButtons: true },       // Bazalgette outdoors
  GS_MP1: { frock: true, shirt: '#3a2e44', pants: '#4a4a50', waistcoat: '#8a6a3a', collar: '#f6f3ea', cuff: '#3a2e44', neck: 'bow', neckCol: '#c8a040', hat: 'top', hatCol: '#1e1a22', hair: 'side', hairCol: '#8a8a90',
    brow: '#6a6a70', beard: 'burns', beardCol: '#8a8a90', build: 'stout', head: 'round', skin: '#f2c4a8', shoes: '#1a1618' },                                                    // a portly MP
  GS_MP2: { frock: true, shirt: '#2a3a2e', pants: '#3a3a40', waistcoat: '#c8b890', collar: '#f6f3ea', cuff: '#2a3a2e', neck: 'tie', neckCol: '#8a2a3a', hair: 'bald', hairCol: '#c8c8cc', brow: '#b8b8bc',
    moustache: '#d8d8dc', stache: 'curl', glasses: 'pincenez', build: 'old', head: 'tall', skin: '#f4cdb0', shoes: '#1a1618' },                                                     // an elderly MP
  GS_MP3: { frock: true, shirt: '#4a2a2a', pants: '#3a3036', waistcoat: '#d8c8a0', collar: '#f6f3ea', cuff: '#4a2a2a', neck: 'bow', neckCol: '#2a3a7a', hair: 'curly', hairCol: '#2a1a14', brow: '#2a1a14',
    moustache: '#2a1a14', build: 'thin', head: 'egg', skin: '#e8b48a', shoes: '#1a1618' },                                                                                      // a young MP with ringlets
  GS_CLERK: { shirt: '#f2eee2', rolled: true, vest: '#4a4a5a', pants: '#3a3a46', collar: '#f6f3ea', neck: 'tie', neckCol: '#3a3a5a', hair: 'short', hairCol: '#5a3a24', brow: '#4a2a18', glasses: 'horn',
    build: 'thin', head: 'round', skin: '#f2c8a4', shoes: '#2a2020', noButtons: true },                                                                                          // a Commons clerk with the bucket
  GS_NAVVY: { shirt: '#c8b890', rolled: true, pants: '#5a4a3a', suspenders: true, hat: 'cap', hatCol: '#4a4038', neck: 'bandana', neckCol: '#b83a2a', hair: 'short', hairCol: '#2a1e18', brow: '#2a1e18',
    moustache: '#2a1e18', stache: 'bushy', build: 'stout', head: 'wide', skin: '#e0a880', shoes: '#2a2020', noButtons: true },                                                   // a navvy (tunnel worker)
  GS_NAVVY2: { shirt: '#8a9ab0', rolled: true, pants: '#4a4038', suspenders: true, hat: 'slouch', hatCol: '#5a4a3a', hair: 'short', hairCol: '#8a4a2a', brow: '#6a3a1a', build: 'adult', head: 'egg', skin: '#f0c098',
    shoes: '#2a2020', noButtons: true },
  GS_NOW: { hoodie: true, shirt: '#2a8a8a', pants: '#2a3048', hair: 'curly', hairCol: '#2a1a14', brow: '#2a1a14', build: 'adult', head: 'round', skin: '#b87a52', shoes: '#f2f2f6', noButtons: true },   // a modern Londoner (generic)
};
const GS_OPS = ['hankyCol'];
export const gsOpts = (op) => { const r = {}; for (const k of GS_OPS) if (op[k] !== undefined) r[k] = op[k]; return r; };

// ---------- props (hand-local: hand at 0,0, up = -y)
const GS_HOLD = {
  hanky: (g, op = {}) => { const s = OVH.HSIDE, w = Math.sin((op.t || 0) * 0.5) * 0.3; g.save(); g.translate(s * 6, -20); g.rotate(-s * (0.4 + w)); const p = new Path2D(); p.moveTo(0, 0); p.quadraticCurveTo(s * 30, -30, s * 18, -78); p.quadraticCurveTo(s * 46, -64, s * 64, -84); p.quadraticCurveTo(s * 62, -40, s * 34, 4); p.closePath();
    cel(g, p, op.hankyCol || '#f8f4ea', 3, 4, 3, 1); g.strokeStyle = 'rgba(80,120,200,0.5)'; g.lineWidth = 2; g.stroke(new Path2D(`M ${s * 10} -10 Q ${s * 40} -40 ${s * 30} -70`)); g.restore(); },
  bucket: (g) => { const s = OVH.HSIDE; g.save(); g.translate(s * 4, 10); const b = new Path2D(); b.moveTo(-34, 0); b.lineTo(34, 0); b.lineTo(26, 72); b.lineTo(-26, 72); b.closePath(); cel(g, b, '#8a8e98', 3, 6, 4, 2);
    g.fillStyle = '#e8f0d8'; g.beginPath(); g.ellipse(0, 2, 32, 7, 0, 0, TAU); g.fill(); g.lineWidth = 2.5; g.strokeStyle = INK; g.stroke(); for (const y of [20, 50]) line(g, [[-30, y], [30, y]], 3, 'rgba(40,40,60,0.5)');
    g.beginPath(); g.arc(0, 0, 36, Math.PI * 1.05, Math.PI * 1.95); g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); g.restore(); },
  plans: (g) => { const s = OVH.HSIDE; g.save(); g.translate(s * 12, -30); g.rotate(-s * 0.15); const p = new Path2D(); p.roundRect(-46, -60, 92, 70, 4); cel(g, p, '#2a5aa8', 3, 4, 3, 1);
    g.strokeStyle = 'rgba(240,248,255,0.85)'; g.lineWidth = 2; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-38, -48 + i * 15); g.bezierCurveTo(-10, -56 + i * 15, 10, -40 + i * 15, 38, -48 + i * 15); g.stroke(); } g.restore(); },
  pick: (g) => { const s = OVH.HSIDE; g.save(); g.scale(s, 1); line(g, [[0, 20], [10, -110]], 9, INK); line(g, [[0, 20], [10, -110]], 5, '#a87a4a'); const h = new Path2D(); h.moveTo(-40, -96); h.quadraticCurveTo(10, -130, 60, -96); h.lineTo(56, -90); h.quadraticCurveTo(10, -116, -36, -90); h.closePath(); cel(g, h, '#8a8e98', 2.6, 3, 2, 1); g.restore(); },
  brick: (g) => { const s = OVH.HSIDE; g.save(); g.translate(s * 8, -18); const b = new Path2D(); b.roundRect(-30, -14, 60, 28, 3); cel(g, b, '#b85a3a', 3, 4, 3, 1); g.restore(); },
};
Object.assign(OVH.HOLD, GS_HOLD);

// ---------- face bits
const bean = (g, x, y, k, E, blink, look, lidCol) => {
  if (blink >= 1 || E === 'happy') { taper(g, [[x - 12 * k, y + 5 * k], [x, y - 8 * k], [x + 12 * k, y + 5 * k]], 5 * k, INK, 0.35); return; }
  if (E === 'dazed') { g.beginPath(); for (let i = 0; i < 24; i++) { const a = i * 0.55, r = 1.2 * k + i * 0.5 * k; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.lineWidth = 2.8 * k; g.strokeStyle = INK; g.stroke(); return; }
  if (E === 'love') { const r = 14 * k, hp = new Path2D(); hp.moveTo(x, y + r); hp.bezierCurveTo(x - r * 1.5, y - r * 0.1, x - r * 0.9, y - r * 1.3, x, y - r * 0.45); hp.bezierCurveTo(x + r * 0.9, y - r * 1.3, x + r * 1.5, y - r * 0.1, x, y + r); g.fillStyle = '#ff5a7a'; g.fill(hp); g.lineWidth = 2; g.strokeStyle = INK; g.stroke(hp); return; }
  const sh = E === 'shock', rx = (sh ? 11 : 8.5) * k, ry = (sh ? 16 : 12.5) * k * (blink > 0 ? 0.45 : 1), lx = x + look * 4 * k, P = ellP(lx, y, rx, ry);
  g.fillStyle = INK; g.fill(P); g.save(); g.clip(P); g.beginPath(); g.arc(lx - 3 * k, y - 5 * k, (sh ? 3.8 : 3.1) * k, 0, TAU); g.fillStyle = '#fff'; g.fill(); g.restore();
  const lid = { smug: 0.45, sly: 0.5, sad: 0.25, worried: 0.2 }[E]; if (lid && blink < 0.5) { const yl = y - ry + 2 * ry * lid; g.save(); g.clip(ellP(lx, y, rx + 3, ry + 3)); g.fillStyle = lidCol; g.fillRect(lx - rx - 6, y - ry - 8, 2 * rx + 12, yl - (y - ry - 8)); g.restore(); taper(g, [[lx - rx - 2, yl], [lx + rx + 2, yl]], 3 * k, INK, 0.3); } };
const sweat = (g, sx, sy, k = 1) => { g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(sx + 12 * k, sy + 22 * k, sx, sy + 28 * k); g.quadraticCurveTo(sx - 12 * k, sy + 22 * k, sx, sy); g.fillStyle = '#9fd8ff'; g.fill(); g.lineWidth = 2.2; g.strokeStyle = INK; g.stroke(); };

// ---------- WHIFF (card 600x1000, floats; ground shadow far below)
const WC = '#8ec04a', WD = '#4a7a2a', WL = '#d8f0a0';
export function drawWhiff(g, o = {}, op = {}) {
  const E = op.expr || 'smug', t = op.t || 0, flip = !!op.flip, blink = op.blink || 0, look = op.look || 0, pose = op.pose || 'float', fade = Math.max(0, Math.min(1, op.fade ?? 1)), puff = op.puff || 0;
  if (fade <= 0.01) return;
  ovLight({ ...op, lightDir: (op.lightDir == null ? -1 : op.lightDir) * (flip ? -1 : 1) });
  const hop = pose === 'cheer' ? Math.abs(Math.sin(t * 0.35)) * 30 : 0, bob = Math.sin(t * 0.15) * 12 - hop, cy = -520 + bob, R = 150 * (1 + 0.12 * puff);
  g.save(); g.globalAlpha = fade; g.translate(300 + (op.x || 0), 965); g.scale(flip ? -1 : 1, 1); if (pose === 'flee') g.rotate(-0.18);
  // faint ground shadow
  g.save(); g.scale(1, 0.2); g.beginPath(); g.ellipse(0, 0, 130, 40, 0, 0, TAU); g.fillStyle = 'rgba(30,60,20,0.16)'; g.fill(); g.restore();
  // stink squiggles rising off the top
  for (let i = -2; i <= 2; i++) { const x0 = i * 52, ph = t * 0.18 + i * 1.3, pts = []; for (let k = 0; k <= 10; k++) { const yy = cy - R * 0.9 - k * 14 - ((t * 2 + i * 23) % 20); pts.push([x0 + Math.sin(ph + k * 0.8) * 14, yy]); }
    taper(g, pts, 9, INK, 0.5); taper(g, pts, 5, i % 2 ? '#b8e070' : '#a0d058', 0.5); }
  // the cloud: overlapping lobes
  const lobes = [[0, 0, 1], [-0.72, 0.2, 0.62], [0.74, 0.18, 0.64], [-0.42, -0.55, 0.6], [0.42, -0.6, 0.58], [0, 0.55, 0.62], [-0.95, -0.2, 0.42], [0.98, -0.22, 0.42]];
  const P = new Path2D(); for (const [x, y, r] of lobes) { const w = 1 + 0.05 * Math.sin(t * 0.2 + x * 3); P.moveTo(x * R + r * R * w, cy + y * R); P.arc(x * R, cy + y * R, r * R * w, 0, TAU); }
  cel(g, P, WC, 5, 16, 12, 6, (h) => { for (let i = 0; i < 26; i++) { const a = i * 2.39996, r = R * Math.sqrt((i + 0.5) / 26) * 1.1; h.fillStyle = i % 2 ? 'rgba(60,110,30,0.22)' : 'rgba(230,255,180,0.25)'; h.beginPath(); h.arc(Math.cos(a) * r, cy + Math.sin(a) * r, 16, 0, TAU); h.fill(); } });
  // little floating sparkles of "pong"
  for (let i = 0; i < 4; i++) { const a = t * 0.05 + i * 1.6, x = Math.cos(a) * R * 1.35, y = cy + Math.sin(a * 1.3) * R * 0.9; g.fillStyle = '#e8ffb0'; g.beginPath(); g.arc(x, y, 6, 0, TAU); g.fill(); g.lineWidth = 2; g.strokeStyle = INK; g.stroke(); }
  const ex = 50, ey = cy - 12, k = 1.45;
  for (const s of [-1, 1]) bean(g, s * ex + look * 6, ey, k, E, blink, look, WC);
  const BRW = { smug: [8, 2, 0], sly: [8, 2, 0], happy: [0, -6, 0], shock: [-4, -14, -8], sad: [-10, -2, 8], love: [0, -6, 0], worried: [-8, -10, 6], dazed: [-6, -8, -2] }[E] || [2, -3, 2];
  for (const s of [-1, 1]) { const by = ey - 42; taper(g, [[s * (ex - 20), by + BRW[0]], [s * ex, by + BRW[1]], [s * (ex + 20), by + BRW[2]]], 7, INK, 0.35); }
  for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * (ex + 30), ey + 36, 18, 10, 0, 0, TAU); g.fillStyle = 'rgba(255,140,120,0.55)'; g.fill(); }
  const my = ey + 58, MC = '#5a2a30';
  if (E === 'shock' || E === 'dazed') { const p = ellP(0, my + 4, 12, 16); g.fillStyle = MC; g.fill(p); g.lineWidth = 3.4; g.strokeStyle = INK; g.stroke(p); }
  else if (E === 'sad' || E === 'worried') taper(g, arcPts(0, my + 16, 16, Math.PI * 1.2, Math.PI * 1.8, 8), 4.6, INK, 0.3);
  else if (E === 'happy' || E === 'love') { const p = new Path2D(); p.moveTo(-24, my - 4); p.bezierCurveTo(-8, my, 8, my, 24, my - 4); p.bezierCurveTo(18, my + 22, -18, my + 22, -24, my - 4); g.fillStyle = MC; g.fill(p); g.lineWidth = 3.4; g.strokeStyle = INK; g.stroke(p); }
  else taper(g, [[-20, my], [4, my + 8], [24, my - 8]], 4.6, INK, 0.3);   // smug grin
  if (E === 'shock' || E === 'worried') sweat(g, R * 0.72, cy - R * 0.5, 1.2);
  // stubby cloud arms
  for (const s of [-1, 1]) { const S = [s * R * 0.95, cy + 30]; let E3, Hd;
    if (pose === 'cheer' || (pose === 'point' && s > 0)) { const w = Math.sin(t * 0.4 + s) * 8; E3 = [S[0] + s * 40, S[1] - 44]; Hd = [S[0] + s * 48 + w, S[1] - 100]; }
    else if (pose === 'shrug') { E3 = [S[0] + s * 44, S[1] + 20]; Hd = [S[0] + s * 84, S[1] - 16]; }
    else if (pose === 'sneak') { E3 = [S[0] + s * 30, S[1] + 30]; Hd = [S[0] - s * 10, S[1] + 60]; }
    else if (pose === 'flee') { E3 = [S[0] - s * 10 + 40, S[1] - 50]; Hd = [S[0] + 70, S[1] - 110 + s * 20]; }
    else { E3 = [S[0] + s * 30, S[1] + 40]; Hd = [S[0] + s * 44, S[1] + 82]; }
    cel(g, limb([S, E3, Hd], [22, 18, 16]), WC, 3, 5, 4, 2); cel(g, ellP(Hd[0], Hd[1], 22, 20), WL, 2.6, 3, 2, 1); }
  if (pose === 'flee') for (let i = 0; i < 3; i++) taper(g, [[-R * 1.3 - i * 30, cy - 40 + i * 40], [-R * 1.9 - i * 30, cy - 40 + i * 40]], 6, 'rgba(60,90,40,0.6)', 0.5);
  g.restore(); }

// ---------- lineup (?gscast=N)
const KT = [
  { d: 7.0, a: [['GS_BAZ', { expr: 'determined', prop: 'plans' }], ['GS_BAZHAT', { expr: 'smile' }], ['GS_MP1', { expr: 'pained', prop: 'hanky' }], ['GS_MP2', { expr: 'shock' }], ['GS_MP3', { expr: 'nervous' }], ['GS_CLERK', { expr: 'worried', prop: 'bucket' }]] },
  { d: 5.0, a: [['WHIFF', { expr: 'smug', pose: 'float' }], ['WHIFF', { expr: 'shock', pose: 'flee' }], ['WHIFF', { expr: 'happy', pose: 'cheer' }], ['GS_NAVVY', { expr: 'determined', prop: 'pick' }], ['GS_NAVVY2', { expr: 'smile', prop: 'brick' }], ['GS_NOW', { expr: 'happy' }]] },
];
export function gsTestActs(n, cam, gy = 0, f = 0) { const L = KT[((n % KT.length) + KT.length) % KT.length], p = cam.position, fw = [0, 0, 0]; const e = cam.matrixWorld.elements; fw[0] = -e[8]; fw[2] = -e[10]; const l = Math.hypot(fw[0], fw[2]); fw[0] /= l; fw[2] /= l; const rt = [-fw[2], 0, fw[0]];
  const W = 2 * L.d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect * 0.92, N = L.a.length;
  return L.a.map(([o, op], i) => { const x = N > 1 ? -W / 2 + W * (i + 0.5) / N : 0, z = L.d + (i % 2) * 0.15; return { o, k: 2, s: o === 'WHIFF' ? 0.5 : 1, pos: [p.x + fw[0] * z + rt[0] * x, gy, p.z + fw[2] * z + rt[2] * x], roll: 0, opts: { seed: i + 1, t: f, ...op } }; }); }
