// [LS-cast] "Lobster used to be poor people's food": outfit table (merged into ODD by main.js), hand props (into oddverra's HOLD),
// one drawn card and a cast lineup (?lscast=N).
//   PINCH : the sidekick, a LIVING lobster (live lobsters are blue-green-brown; they only turn red when cooked, so Pinch is a deep
//           teal with orange joints; op.cooked paints the red version). drawPinch on the 600x1000 card, standing up on its tail fan.
//           op.expr 'smile'|'happy'|'shock'|'sad'|'smug'|'love'|'angry'|'worried'|'dazed'|'proud', op.pose 'stand'|'wave'|'cheer'|
//           'snap' (both claws clacking)|'point'|'shrug'|'cover' (claws over its eyes), op.t frame.
// All people are our own generic designs (colonial prisoner, farmer, fisherman, servants, apprentice, a modern historian, a railway
// dining-car waiter, Victorian travellers, a cannery worker, a modern diner). No logos, brands or real likenesses.
import { OVK, OVH, ovLight, INK } from './oddverra_next.js';
const { cel, taper, line, ellP, limb, arcPts } = OVK;
const TAU = Math.PI * 2;

export const LS_ODD = {
  LS_PRISONER: { shirt: '#c8b89a', rolled: true, pants: '#6a5a48', belt: '#4a3a28', hair: 'curly', hairCol: '#3a2a1e', brow: '#2a1e14', beardShort: true, beardCol: '#3a2a1e', build: 'thin', head: 'egg', skin: '#e8b890', shoes: '#3a2a20', noButtons: true, openCollar: true }, // a colonial gaol prisoner
  LS_FARMER: { shirt: '#e8dcc0', vest: '#6a4a2a', pants: '#5a4a3a', hat: 'wide', hatCol: '#3a2e24', rolled: true, hair: 'short', hairCol: '#8a5a2a', brow: '#6a3a1a', build: 'stout', head: 'wide', skin: '#e8b48a', shoes: '#3a2a1e', suspenders: true, noButtons: true },
  LS_FISHER: { shirt: '#3a5a8a', pants: '#4a4a3a', hat: 'slouch', hatCol: '#5a4a2a', boots: true, shoes: '#2a2a22', hair: 'side', hairCol: '#6a6a6a', brow: '#5a5a5a', beard: true, beardCol: '#8a8a8a', build: 'adult', head: 'round', skin: '#dca07a', noButtons: true, rolled: true },
  LS_SERVANT: { lashes: true, dress: true, shirt: '#7a8a9a', pants: '#7a8a9a', collar: '#f4eee0', cuff: '#f4eee0', apron: '#f2ece0', hat: 'bonnet', hatCol: '#f4eee4', hair: 'bun', hairCol: '#6a3a1e', brow: '#5a2e18', head: 'round', skin: '#f0c4a0', shoes: '#2a2020', build: 'adult' },
  LS_SERVANT2: { shirt: '#e8dcc4', vest: '#7a3a2a', pants: '#4a3a30', collar: '#f4eee0', apron: '#d8ccb0', hair: 'short', hairCol: '#2a1a12', brow: '#2a1a12', build: 'thin', head: 'tall', skin: '#c88a62', shoes: '#2a2020', noButtons: true },
  LS_APPRENTICE: { shirt: '#d8c8a0', vest: '#5a6a3a', pants: '#5a4a38', hat: 'cap', hatCol: '#5a4a3a', plainCap: true, hair: 'short', hairCol: '#a86a2a', brow: '#8a4a1a', build: 'kid', head: 'round', skin: '#f2c8a4', shoes: '#3a2a1e', noButtons: true },
  LS_HISTORIAN: { cardigan: true, shirt: '#f2eee2', vest: '#8a5a6a', pants: '#3a3a48', collar: '#f6f3ea', cuff: '#f2eee2', glasses: 'horn', hair: 'bun', hairCol: '#9a9aa0', brow: '#7a7a80', lashes: true, head: 'egg', skin: '#f0c8a8', shoes: '#2a2020', build: 'adult', noButtons: true },
  LS_WAITER: { coat: true, shirt: '#f6f4ee', pants: '#1e1e2a', collar: '#ffffff', cuff: '#ffffff', neck: 'bow', neckCol: '#1a1a22', hair: 'side', hairCol: '#1a1410', brow: '#1a1410', moustache: '#1a1410', stache: 'curl', build: 'thin', head: 'tall', skin: '#b87a52', shoes: '#141418' },
  LS_GENT: { coat: true, shirt: '#4a3a5a', pants: '#3a3a44', collar: '#f6f3ea', cuff: '#4a3a5a', neck: 'tie', neckCol: '#c83a3a', hat: 'top', hatCol: '#1e1a22', moustache: '#6a4a2a', stache: 'bushy', hair: 'side', hairCol: '#6a4a2a', brow: '#5a3a1a', build: 'stout', head: 'wide', skin: '#f2c8a4', shoes: '#141418', monocle: true, waistcoat: '#a8822a' },
  LS_LADY: { lashes: true, dress: true, bustle: true, shirt: '#2a7a6a', pants: '#2a7a6a', collar: '#f8f0e4', cuff: '#f8f0e4', hat: 'ladyhat', hatCol: '#e8a0b0', hair: 'bun', hairCol: '#3a1e12', brow: '#3a1e12', head: 'egg', skin: '#f4cdb0', shoes: '#2a1a24', earring: true, build: 'thin' },
  LS_CANNER: { shirt: '#5a7aa0', rolled: true, apron: '#e8e4d8', pants: '#3a3a46', hat: 'cap', hatCol: '#e8e4d8', plainCap: true, hair: 'short', hairCol: '#2a1e18', brow: '#2a1e18', build: 'adult', head: 'round', skin: '#e0a882', shoes: '#2a2020', noButtons: true },
  LS_DINER: { suitCol: '#1e2440', coat: true, shirt: '#1e2440', pants: '#1e2440', collar: '#ffffff', cuff: '#1e2440', neck: 'tie', neckCol: '#d8a838', hair: 'short', hairCol: '#2a1e18', brow: '#2a1e18', build: 'adult', head: 'egg', skin: '#d49a72', shoes: '#141418' },
};
const LS_OPS = ['scrollLen', 'cooked', 'lidUp', 'tinCol'];
export const lsOpts = (op) => { const r = {}; for (const k of LS_OPS) if (op[k] !== undefined) r[k] = op[k]; return r; };

// ---------- shared colours
const LIVE = { shell: '#2c6478', dark: '#173a4a', tip: '#f08a3a', belly: '#f2dcb4', spot: 'rgba(160,220,230,0.35)' };
const COOK = { shell: '#e2482a', dark: '#a8261a', tip: '#ffd08a', belly: '#ffe8c8', spot: 'rgba(255,220,170,0.35)' };

// a small side-view lobster (for props): body along +x from (0,0), length L
function miniLobster(g, L, C, curl = 0) {
  const k = L / 120;
  for (let i = 0; i < 4; i++) { const x = -10 * k - i * 14 * k, y = 6 * k + i * curl * 3 * k; cel(g, ellP(x, y, 11 * k, 9 * k), C.shell, 2, 2, 2, 0); }
  const fan = new Path2D(); fan.moveTo(-62 * k, 6 * k + 12 * curl * k); fan.lineTo(-84 * k, -6 * k + 12 * curl * k); fan.lineTo(-86 * k, 18 * k + 12 * curl * k); fan.closePath(); cel(g, fan, C.dark, 2, 1, 1, 0);
  cel(g, ellP(14 * k, 0, 26 * k, 14 * k), C.shell, 2.4, 3, 2, 1);
  line(g, [[34 * k, -6 * k], [70 * k, -34 * k], [92 * k, -30 * k]], 2, INK);
  for (const s of [-1, 1]) { cel(g, limb([[26 * k, 4 * k], [46 * k, 14 * k + s * 4 * k], [66 * k, 10 * k + s * 6 * k]], [5 * k, 4 * k, 3 * k]), C.shell, 2, 1, 1, 0);
    cel(g, ellP(76 * k, 10 * k + s * 7 * k, 14 * k, 8 * k, s * 0.2), C.shell, 2.2, 2, 2, 0); }
  g.fillStyle = INK; g.beginPath(); g.arc(30 * k, -8 * k, 3 * k, 0, TAU); g.fill(); }

// ---------- props (hand-local: hand at 0,0, up = -y)
const LS_HOLD = {
  // a cooked red lobster held up by the tail
  lobster: (g, op = {}) => { const s = OVH.HSIDE; g.save(); g.translate(s * 8, -10); g.rotate(-Math.PI / 2 + s * 0.2); miniLobster(g, 150, op.cooked === false ? LIVE : COOK, 0.4); g.restore(); },
  // a pitchfork with a lobster on the tines
  pitchfork: (g) => { const s = OVH.HSIDE; g.save(); g.translate(s * 4, 0); line(g, [[0, 70], [0, -150]], 12, INK); line(g, [[0, 70], [0, -150]], 7, '#9a6a3a');
    for (const x of [-18, 0, 18]) { line(g, [[x, -150], [x, -210]], 7, INK); line(g, [[x, -150], [x, -210]], 3.5, '#c8ccd6'); } line(g, [[-20, -150], [20, -150]], 8, INK);
    g.translate(0, -214); g.rotate(-0.3); miniLobster(g, 110, LIVE, 0.6); g.restore(); },
  // a fishing rod with a line and a chunk of lobster bait
  rod: (g, op = {}) => { const s = OVH.HSIDE, sw = Math.sin((op.t || 0) * 0.2) * 8; line(g, [[0, 10], [s * 150, -230]], 9, INK); line(g, [[0, 10], [s * 150, -230]], 5, '#8a5a2a');
    g.beginPath(); g.moveTo(s * 150, -230); g.quadraticCurveTo(s * 190 + sw, -120, s * 176 + sw, -30); g.lineWidth = 2; g.strokeStyle = 'rgba(240,240,250,0.85)'; g.stroke();
    cel(g, ellP(s * 176 + sw, -18, 13, 10), '#e06a4a', 2.2, 2, 2, 0); g.beginPath(); g.arc(s * 176 + sw, -2, 8, 0, Math.PI); g.lineWidth = 3; g.strokeStyle = '#c8ccd6'; g.stroke(); },
  // a silver tray with a domed cloche; op.lidUp 0..1 lifts the lid to reveal a red lobster
  cloche: (g, op = {}) => { const s = OVH.HSIDE, up = Math.max(0, Math.min(1, op.lidUp || 0)); g.save(); g.translate(s * 30, -30);
    cel(g, ellP(0, 0, 92, 16), '#d8dce6', 3, 4, 3, 1); if (up > 0.05) { g.save(); g.translate(-40, -14); miniLobster(g, 96, COOK, 0.2); g.restore(); }
    g.save(); g.translate(s * 40 * up, -120 * up); g.rotate(-s * 0.6 * up); const d = new Path2D(); d.moveTo(-80, -6); d.quadraticCurveTo(-78, -96, 0, -98); d.quadraticCurveTo(78, -96, 80, -6); d.closePath();
    cel(g, d, '#e4e8f0', 3.4, 10, 8, 3); taper(g, [[-50, -60], [-20, -84]], 7, 'rgba(255,255,255,0.85)', 0.4); cel(g, ellP(0, -104, 12, 8), '#c8ccd6', 2.4, 2, 2, 0); g.restore(); g.restore(); },
  // a lobster tin
  tin: (g, op = {}) => { const s = OVH.HSIDE; g.save(); g.translate(s * 10, -34); const b = new Path2D(); b.roundRect(-34, -40, 68, 80, 8); cel(g, b, op.tinCol || '#c8ccd6', 3, 4, 3, 1);
    const l = new Path2D(); l.rect(-34, -22, 68, 44); g.save(); g.clip(b); cel(g, l, '#d8402a', 0, 2, 0, 0); g.restore(); g.fillStyle = '#fff2d8'; g.font = 'bold 15px "DejaVu Sans", Arial'; g.textAlign = 'center'; g.fillText('LOBSTER', 0, 5); g.restore(); },
  // a nutcracker gripping a red claw
  cracker: (g, op = {}) => { const s = OVH.HSIDE, k = 0.12 * Math.abs(Math.sin((op.t || 0) * 0.5)); g.save(); g.translate(s * 6, -16); g.scale(s, 1);
    for (const d of [-1, 1]) { g.save(); g.rotate(d * (0.16 + k)); line(g, [[0, 30], [0, -110]], 11, INK); line(g, [[0, 30], [0, -110]], 6, '#c8ccd6'); g.restore(); }
    cel(g, ellP(0, -118, 30, 20, 0.3), COOK.shell, 3, 4, 3, 1); const f = new Path2D(); f.moveTo(18, -128); f.quadraticCurveTo(56, -150, 64, -126); f.quadraticCurveTo(44, -128, 22, -110); f.closePath(); cel(g, f, COOK.shell, 2.6, 2, 2, 0); g.restore(); },
  // the contract (a parchment scroll with a lobster doodle)
  contract: (g, op = {}) => { const s = OVH.HSIDE; g.save(); g.translate(s * 16, -60); g.rotate(-s * 0.1); const p = new Path2D(); p.rect(-58, -80, 116, 150); cel(g, p, '#f2e4c0', 3, 4, 3, 1);
    for (const y of [-80, 70]) cel(g, ellP(0, y, 64, 10), '#e0cc9a', 2.6, 2, 2, 0); g.fillStyle = 'rgba(60,40,30,0.6)'; for (let i = 0; i < 6; i++) g.fillRect(-44, -56 + i * 16, 88 - (i % 3) * 14, 4);
    g.save(); g.translate(-10, 44); miniLobster(g, 50, COOK, 0); g.restore(); g.beginPath(); g.arc(34, 46, 14, 0, TAU); g.fillStyle = '#b8322a'; g.fill(); g.restore(); },
};
Object.assign(OVH.HOLD, LS_HOLD);

// ---------- face bits for Pinch
const bean = (g, x, y, k, E, blink, look, lidCol) => {
  if (blink >= 1 || E === 'happy' || E === 'laugh') { taper(g, [[x - 12 * k, y + 5 * k], [x, y - 8 * k], [x + 12 * k, y + 5 * k]], 5 * k, INK, 0.35); return; }
  if (E === 'dazed') { g.beginPath(); for (let i = 0; i < 24; i++) { const a = i * 0.55, r = 1.2 * k + i * 0.5 * k; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.lineWidth = 2.8 * k; g.strokeStyle = INK; g.stroke(); return; }
  if (E === 'love') { const r = 14 * k, hp = new Path2D(); hp.moveTo(x, y + r); hp.bezierCurveTo(x - r * 1.5, y - r * 0.1, x - r * 0.9, y - r * 1.3, x, y - r * 0.45); hp.bezierCurveTo(x + r * 0.9, y - r * 1.3, x + r * 1.5, y - r * 0.1, x, y + r); g.fillStyle = '#ff5a7a'; g.fill(hp); g.lineWidth = 2; g.strokeStyle = INK; g.stroke(hp); return; }
  const sh = E === 'shock', rx = (sh ? 11 : 8.5) * k, ry = (sh ? 16 : 12.5) * k * (blink > 0 ? 0.45 : 1), lx = x + look * 4 * k, P = ellP(lx, y, rx, ry);
  g.fillStyle = INK; g.fill(P); g.save(); g.clip(P); g.beginPath(); g.arc(lx - 3 * k, y - 5 * k, (sh ? 3.8 : 3.1) * k, 0, TAU); g.fillStyle = '#fff'; g.fill(); g.restore();
  const lid = { smug: 0.45, sad: 0.25, proud: 0.45, worried: 0.2, angry: 0.3 }[E]; if (lid && blink < 0.5) { const yl = y - ry + 2 * ry * lid; g.save(); g.clip(ellP(lx, y, rx + 3, ry + 3)); g.fillStyle = lidCol; g.fillRect(lx - rx - 6, y - ry - 8, 2 * rx + 12, yl - (y - ry - 8)); g.restore(); taper(g, [[lx - rx - 2, yl], [lx + rx + 2, yl]], 3 * k, INK, 0.3); } };
const sweat = (g, sx, sy, k = 1) => { g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(sx + 12 * k, sy + 22 * k, sx, sy + 28 * k); g.quadraticCurveTo(sx - 12 * k, sy + 22 * k, sx, sy); g.fillStyle = '#9fd8ff'; g.fill(); g.lineWidth = 2.2; g.strokeStyle = INK; g.stroke(); };

// ---------- PINCH (local frame: x right, y up negative, ground 0)
function claw(g, C, S, H, open, s, big) {
  // arm (two segments) then the crusher claw: a palm and two pincer fingers that open by `open` radians
  cel(g, limb([S, [(S[0] + H[0]) / 2 + s * 20, (S[1] + H[1]) / 2 + 26], H], [17, 15, 14]), C.shell, 3, 4, 3, 2);
  const a = Math.atan2(H[1] - S[1], H[0] - S[0]) * 0 + (s > 0 ? -0.5 : Math.PI + 0.5), L = big ? 120 : 100, W = big ? 52 : 44;
  g.save(); g.translate(H[0], H[1]); g.rotate(a);
  const palm = new Path2D(); palm.moveTo(-10, -W * 0.55); palm.bezierCurveTo(L * 0.45, -W * 0.95, L * 0.7, -W * 0.5, L * 0.66, 0); palm.bezierCurveTo(L * 0.7, W * 0.5, L * 0.45, W * 0.95, -10, W * 0.55); palm.closePath();
  cel(g, palm, C.shell, 4, 10, 8, 3, (h) => { h.fillStyle = C.spot; for (let i = 0; i < 9; i++) { h.beginPath(); h.arc(L * (0.1 + 0.06 * i), (i % 3 - 1) * W * 0.3, 5, 0, TAU); h.fill(); } });
  for (const d of [-1, 1]) { g.save(); g.translate(L * 0.6, d * W * 0.2); g.rotate(d * open);
    const fp = new Path2D(); fp.moveTo(0, -d * 14); fp.bezierCurveTo(L * 0.35, -d * 26, L * 0.62, -d * 10, L * 0.66, d * 6); fp.bezierCurveTo(L * 0.45, d * 2, L * 0.2, d * 14, 0, d * 14); fp.closePath();
    cel(g, fp, C.shell, 3.4, 4, 3, 2, (h) => { h.fillStyle = C.tip; h.beginPath(); h.ellipse(L * 0.56, 0, L * 0.12, 9, 0, 0, TAU); h.fill(); });
    for (let i = 1; i < 4; i++) { g.beginPath(); g.arc(L * 0.12 * i, d * 12, 3.4, 0, TAU); g.fillStyle = '#f6efe0'; g.fill(); }
    g.restore(); }
  g.restore(); }
export function drawPinch(g, o = {}, op = {}) {
  const E = op.expr || 'smile', t = op.t || 0, flip = !!op.flip, blink = op.blink || 0, look = op.look || 0, pose = op.pose || 'stand', C = op.cooked ? COOK : LIVE;
  ovLight({ ...op, lightDir: (op.lightDir == null ? -1 : op.lightDir) * (flip ? -1 : 1) });
  const hop = pose === 'cheer' ? Math.abs(Math.sin(t * 0.35)) * 36 : 0, bob = Math.sin(t * 0.18) * 5 - hop, cy = -470 + bob;
  g.save(); g.translate(300 + (op.x || 0), 965); g.scale(flip ? -1 : 1, 1);
  g.save(); g.scale(1, 0.2); g.beginPath(); g.ellipse(0, 0, 170, 50, 0, 0, TAU); g.fillStyle = 'rgba(30,20,70,0.24)'; g.fill(); g.restore();
  // antennae (long whips) behind everything
  for (const s of [-1, 1]) { const sw = Math.sin(t * 0.12 + s) * 30; g.beginPath(); g.moveTo(s * 26, cy - 150); g.bezierCurveTo(s * 80, cy - 330, s * (180 + sw), cy - 360, s * (250 + sw), cy - 250); g.lineWidth = 9; g.strokeStyle = INK; g.stroke(); g.lineWidth = 5; g.strokeStyle = C.tip; g.stroke(); }
  // tail: five segments curling down to the fan on the ground
  for (let i = 4; i >= 0; i--) { const y = cy + 150 + i * 52, w = 96 - i * 9; cel(g, ellP(0, y, w, 34), i % 2 ? C.shell : C.dark, 3.4, 6, 4, 2, (h) => { h.fillStyle = C.spot; h.beginPath(); h.ellipse(-w * 0.3, y - 10, w * 0.3, 8, 0, 0, TAU); h.fill(); }); }
  for (const a of [-0.9, -0.45, 0, 0.45, 0.9]) { g.save(); g.translate(0, -36); g.rotate(a); const f = new Path2D(); f.moveTo(-20, 0); f.quadraticCurveTo(-28, 52, 0, 64); f.quadraticCurveTo(28, 52, 20, 0); f.closePath(); cel(g, f, C.dark, 3, 3, 2, 1, (h) => { h.fillStyle = C.tip; h.globalAlpha = 0.5; h.fillRect(-20, 48, 40, 16); h.globalAlpha = 1; }); g.restore(); }
  // walking legs: four little jointed legs each side
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const y0 = cy + 40 + i * 30, w = Math.sin(t * 0.3 + i + s) * 6; cel(g, limb([[s * 90, y0], [s * (140 + w), y0 + 30], [s * (150 + w), y0 + 74]], [9, 7, 5]), C.shell, 2.4, 2, 2, 1); g.beginPath(); g.arc(s * (140 + w), y0 + 30, 5, 0, TAU); g.fillStyle = C.tip; g.fill(); }
  // carapace (body) with a cream belly plate
  const body = new Path2D(); body.moveTo(0, cy - 190); body.bezierCurveTo(120, cy - 190, 132, cy - 20, 108, cy + 110); body.bezierCurveTo(80, cy + 190, -80, cy + 190, -108, cy + 110); body.bezierCurveTo(-132, cy - 20, -120, cy - 190, 0, cy - 190); body.closePath();
  cel(g, body, C.shell, 5, 16, 12, 6, (h) => { h.fillStyle = C.belly; h.beginPath(); h.ellipse(0, cy + 70, 70, 100, 0, 0, TAU); h.fill(); h.fillStyle = C.spot; for (let i = 0; i < 18; i++) { const a = i * 2.4, r = 30 + (i * 37) % 70; h.beginPath(); h.arc(Math.cos(a) * r, cy - 90 + Math.sin(a) * r * 0.6, 6, 0, TAU); h.fill(); }
    h.strokeStyle = 'rgba(20,30,40,0.25)'; h.lineWidth = 3; for (const y of [cy + 40, cy + 90, cy + 140]) { h.beginPath(); h.moveTo(-60, y); h.quadraticCurveTo(0, y + 14, 60, y); h.stroke(); } });
  // rostrum spike + eyestalks
  taper(g, [[0, cy - 180], [0, cy - 232]], 14, C.dark, 0.2);
  const ey = cy - 120, ex = 46;
  for (const s of [-1, 1]) { cel(g, limb([[s * 22, cy - 160], [s * ex, ey - 30]], [12, 10]), C.shell, 3, 2, 2, 1); cel(g, ellP(s * ex, ey - 32, 30, 34), '#fbf6ea', 3.4, 3, 3, 1); bean(g, s * ex + look * 5, ey - 30, 1.35, E, blink, look, '#fbf6ea'); }
  const BRW = { smile: [2, -3, 2], happy: [0, -6, 0], proud: [6, 0, -4], shock: [-4, -14, -8], sad: [-10, -2, 8], smug: [8, 2, 0], love: [0, -6, 0], angry: [-10, 4, 12], worried: [-8, -10, 6], dazed: [-6, -8, -2] }[E] || [2, -3, 2];
  for (const s of [-1, 1]) { const by = ey - 78; taper(g, [[s * (ex - 22), by + BRW[0]], [s * ex, by + BRW[1]], [s * (ex + 22), by + BRW[2]]], 7, INK, 0.35); }
  for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * 62, ey + 40, 18, 10, 0, 0, TAU); g.fillStyle = 'rgba(255,120,150,0.65)'; g.fill(); }
  const my = ey + 44, MC = '#7a2238';
  if (E === 'shock' || E === 'dazed') { const p = ellP(0, my + 6, 14, 18); g.fillStyle = MC; g.fill(p); g.lineWidth = 3.4; g.strokeStyle = INK; g.stroke(p); }
  else if (E === 'sad' || E === 'angry' || E === 'worried') taper(g, arcPts(0, my + 18, 18, Math.PI * 1.2, Math.PI * 1.8, 8), 4.6, INK, 0.3);
  else if (E === 'happy' || E === 'love') { const p = new Path2D(); p.moveTo(-26, my - 4); p.bezierCurveTo(-8, my, 8, my, 26, my - 4); p.bezierCurveTo(20, my + 24, -20, my + 24, -26, my - 4); g.fillStyle = MC; g.fill(p); g.lineWidth = 3.4; g.strokeStyle = INK; g.stroke(p); }
  else if (E === 'proud' || E === 'smug') taper(g, [[-20, my], [4, my + 8], [24, my - 8]], 4.6, INK, 0.3);
  else taper(g, arcPts(0, my - 12, 22, Math.PI * 0.2, Math.PI * 0.8, 10), 4.6, INK, 0.3);
  if (E === 'shock' || E === 'worried') sweat(g, 110, cy - 150, 1.2);
  // claws on arms
  for (const s of [-1, 1]) { const S = [s * 100, cy - 40]; let Hd, open = 0.12;
    const snap = 0.12 + 0.3 * Math.abs(Math.sin(t * 0.55 + s));
    if (pose === 'cheer' || pose === 'snap') { Hd = [s * 190, cy - 210 + Math.sin(t * 0.4 + s) * 10]; open = snap; }
    else if (pose === 'wave' && s > 0) { Hd = [s * 196 + Math.sin(t * 0.5) * 18, cy - 220]; open = 0.3; }
    else if (pose === 'point' && s > 0) { Hd = [s * 230, cy - 90]; open = 0.05; }
    else if (pose === 'shrug') { Hd = [s * 200, cy - 110]; open = 0.4; }
    else if (pose === 'cover') { Hd = [s * 70, ey - 80]; open = 0.05; }
    else { Hd = [s * 170, cy + 40]; open = 0.16 + 0.06 * Math.sin(t * 0.2 + s); }
    claw(g, C, S, Hd, open, s, s > 0); }
  g.restore(); }

// ---------- lineup (?lscast=N)
const KT = [
  { d: 7.0, a: [['LS_PRISONER', { expr: 'sad', prop: 'lobster' }], ['LS_FARMER', { expr: 'determined', prop: 'pitchfork' }], ['LS_FISHER', { expr: 'smile', prop: 'rod' }], ['LS_SERVANT', { expr: 'angry', prop: 'contract' }], ['LS_SERVANT2', { expr: 'pained' }], ['LS_APPRENTICE', { expr: 'sad' }]] },
  { d: 7.0, a: [['LS_HISTORIAN', { expr: 'thoughtful', prop: 'magnifier' }], ['LS_WAITER', { expr: 'smile', prop: 'cloche', lidUp: 1 }], ['LS_GENT', { expr: 'surprised' }], ['LS_LADY', { expr: 'excited' }], ['LS_CANNER', { expr: 'smile', prop: 'tin' }], ['LS_DINER', { expr: 'happy', prop: 'cracker' }]] },
  { d: 5.0, a: [['PINCH', { expr: 'happy', pose: 'wave' }], ['PINCH', { expr: 'shock', pose: 'cover' }], ['PINCH', { expr: 'smug', pose: 'snap' }], ['PINCH', { expr: 'love', pose: 'cheer', cooked: true }]] },
];
export function lsTestActs(n, cam, gy = 0, f = 0) { const L = KT[((n % KT.length) + KT.length) % KT.length], p = cam.position, fw = [0, 0, 0]; const e = cam.matrixWorld.elements; fw[0] = -e[8]; fw[2] = -e[10]; const l = Math.hypot(fw[0], fw[2]); fw[0] /= l; fw[2] /= l; const rt = [-fw[2], 0, fw[0]];
  const W = 2 * L.d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect * 0.92, N = L.a.length;
  return L.a.map(([o, op], i) => { const x = N > 1 ? -W / 2 + W * (i + 0.5) / N : 0, z = L.d + (i % 2) * 0.15; return { o, k: 2, s: o === 'PINCH' ? 0.5 : o === 'LS_APPRENTICE' ? 0.8 : 1, pos: [p.x + fw[0] * z + rt[0] * x, gy, p.z + fw[2] * z + rt[2] * x], roll: 0, opts: { seed: i + 1, t: f, ...op } }; }); }
