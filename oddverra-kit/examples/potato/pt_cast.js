// [PT-cast] "How people were tricked into eating potatoes": outfit table (merged into ODD by main.js), props (into oddverra's HOLD),
// one drawn card and a cast lineup (?vccast=N, main.js keeps the [VC-cast] hook names).
//   SPUDDY : the sidekick, a living potato (lumpy russet body, potato "eyes" as dimples, a green sprout tuft): drawSpud on the 600x1000
//            card. op.expr 'smile'|'happy'|'shock'|'sad'|'smug'|'sly'|'love'|'worried'|'angry'|'proud'|'dazed', op.pose 'stand'|'wave'|'cheer'|
//            'point'|'shrug'|'hide' (crouched, peeking), op.flip faces left, op.t frame.
// Frederick II and Parmentier are our own stylizations (no portraits copied); guards, peasants, officials and locals are invented generic
// designs. Benjamin Franklin is a generic 1780s gentleman with long grey hair and spectacles (our own design).
import { OVK, OVH, ovLight, INK } from './oddverra_next.js';
const { cel, taper, line, ellP, limb, arcPts } = OVK;
const TAU = Math.PI * 2;

export const PT_ODD = {
  PT_FRED: { frock: true, waistcoat: '#d8c08a', shirt: '#2a3a72', pants: '#d8c08a', collar: '#f2ece0', cuff: '#c8302a', star: true, hat: 'tricorn', hatCol: '#1a1820', trimCol: '#e0b850', boots: 'knee', noChain: true,
    hair: 'side', hairCol: '#e6e2da', brow: '#8a8a92', build: 'thin', head: 'tall', skin: '#f0c4a4', shoes: '#141218', nose: 'round' },          // Frederick II, 1756 (our own stylization)
  PT_GUARD: { frock: true, waistcoat: '#f0e8d6', shirt: '#2a3a72', pants: '#f0e8d6', collar: '#f6f2ea', cuff: '#c8302a', sash: '#f2ece0', hat: 'tricorn', hatCol: '#16141a', trimCol: '#f2f0ea', boots: 'knee', noChain: true,
    hair: 'short', hairCol: '#d0c8c0', brow: '#4a3a2a', moustache: '#4a3a2a', stache: 'bushy', build: 'stout', head: 'wide', skin: '#eab48e', shoes: '#141218' },   // a Prussian musketeer
  PT_GUARD2: { frock: true, waistcoat: '#f0e8d6', shirt: '#2a3a72', pants: '#f0e8d6', collar: '#f6f2ea', cuff: '#c8302a', sash: '#f2ece0', hat: 'tricorn', hatCol: '#16141a', trimCol: '#f2f0ea', boots: 'knee', noChain: true,
    hair: 'short', hairCol: '#d8d0c8', brow: '#6a4a2a', build: 'thin', head: 'tall', skin: '#f2c8a4', shoes: '#141218' },
  PT_OFFICIAL: { frock: true, waistcoat: '#5a7a5a', shirt: '#6a4a32', pants: '#3a3030', collar: '#f2ece0', cuff: '#f2ece0', neck: 'bow', neckCol: '#2a2a34', hat: 'tricorn', hatCol: '#2a2430', noChain: true,
    hair: 'side', hairCol: '#e8e4dc', brow: '#6a5a4a', glasses: 'pincenez', build: 'stout', head: 'round', skin: '#f0c098', shoes: '#16141a' },     // a royal official
  PT_PEAS1: { shirt: '#efe6d0', vest: '#7a5a3a', pants: '#5a4a3a', rolled: true, hat: 'slouch', hatCol: '#6a5038', hair: 'short', hairCol: '#5a3a22', brow: '#4a2a1a', beardShort: true, beardCol: '#5a3a22',
    build: 'stout', head: 'wide', skin: '#e0a47a', shoes: '#3a2a1e', noButtons: true },                                                         // peasant farmer
  PT_PEAS2: { lashes: true, dress: true, shirt: '#8a4a3a', pants: '#8a4a3a', apron: '#efe6d0', shawl: '#c8a050', hair: 'bun', hairCol: '#7a4a2a', brow: '#5a3020', head: 'round', skin: '#f0c4a0', shoes: '#3a2a1e', noButtons: true },
  PT_PEAS3: { shirt: '#c8b890', vest: '#4a5a3a', pants: '#4a4038', rolled: true, hat: 'straw', hatCol: '#e0c070', hair: 'curly', hairCol: '#3a2214', brow: '#2a1a10', build: 'thin', head: 'egg', skin: '#c88a62', shoes: '#3a2a1e', noButtons: true },
  PT_PEAS4: { shirt: '#5a6a8a', pants: '#4a3a30', rolled: true, hair: 'spiky', hairCol: '#c8903a', brow: '#8a5a2a', build: 'kid', head: 'round', skin: '#f2c8a0', shoes: '#3a2a1e', noButtons: true },
  PT_PARM: { frock: true, waistcoat: '#e8dcc0', shirt: '#3a2e2a', pants: '#3a3030', collar: '#f6f2ea', cuff: '#f6f2ea', neck: 'bow', neckCol: '#f6f2ea', hat: 'tricorn', hatCol: '#1e1a22', noChain: true,
    hair: 'side', hairCol: '#ece8e0', brow: '#6a5040', build: 'thin', head: 'egg', skin: '#f2c8a4', shoes: '#16141a', nose: 'round' },          // Parmentier (our own stylization)
  PT_PARMIN: { shirt: '#efe6d0', pants: '#4a4038', rolled: true, hair: 'side', hairCol: '#6a4a30', brow: '#4a3020', build: 'thin', head: 'egg', skin: '#e8b890', shoes: '#3a2a1e', noButtons: true },   // young Parmentier, prisoner
  PT_FGUARD: { frock: true, waistcoat: '#f2ece0', shirt: '#eee8dc', pants: '#f2ece0', collar: '#f6f2ea', cuff: '#2a4aa8', hat: 'tricorn', hatCol: '#16141a', trimCol: '#e0b850', cockade: '#f2f2f6', boots: 'knee', noChain: true,
    hair: 'short', hairCol: '#3a2a20', brow: '#3a2a20', moustache: '#3a2a20', build: 'adult', head: 'round', skin: '#e8b08a', shoes: '#141218' },  // a French soldier (white coat, blue cuffs)
  PT_FGUARD2: { frock: true, waistcoat: '#f2ece0', shirt: '#eee8dc', pants: '#f2ece0', collar: '#f6f2ea', cuff: '#2a4aa8', hat: 'tricorn', hatCol: '#16141a', trimCol: '#e0b850', cockade: '#f2f2f6', boots: 'knee', noChain: true,
    hair: 'short', hairCol: '#7a4a2a', brow: '#5a3a1a', build: 'thin', head: 'tall', skin: '#f2c8a4', shoes: '#141218' },
  PT_LOCAL1: { shirt: '#6a3a4a', vest: '#c8a050', pants: '#3a3a44', rolled: true, hat: 'beret', hatCol: '#2a2a3a', hair: 'short', hairCol: '#2a1e18', brow: '#2a1e18', build: 'adult', head: 'round', skin: '#e8b48a', shoes: '#2a2020', noButtons: true },
  PT_LOCAL2: { lashes: true, dress: true, shirt: '#3a5a7a', pants: '#3a5a7a', apron: '#f2ece0', hair: 'bun', hairCol: '#2a1a14', brow: '#2a1a14', head: 'egg', skin: '#f4cdb0', shoes: '#2a1a24', earring: true },
  PT_FRANK: { frock: true, waistcoat: '#8a6a4a', shirt: '#5a4a3a', pants: '#5a4a3a', collar: '#f6f2ea', cuff: '#f6f2ea', noChain: true, hair: 'receding', hairCol: '#c4c4ca', brow: '#9a9aa0', glasses: 'pincenez',
    build: 'stout', head: 'round', skin: '#f0c4a4', shoes: '#16141a', nose: 'round' },                                                          // a guest in the style of Benjamin Franklin (our own design)
  PT_LADY: { lashes: true, dress: true, shirt: '#c86a8a', pants: '#c86a8a', collar: '#fff0f4', hair: 'bun', hairCol: '#e8e4dc', brow: '#8a8a90', head: 'egg', skin: '#f6d4bc', shoes: '#2a1a24', earring: true, build: 'thin' },
};
const PT_OPS = ['sackCol', 'gun', 'plateFull'];
export const ptOpts = (op) => { const r = {}; for (const k of PT_OPS) if (op[k] !== undefined) r[k] = op[k]; return r; };

// ---------- shared little drawings
const SKIN = '#c8964e', SKIND = '#8a5a2a', SKINL = '#f0c888';
// one potato at (x, y), size r (lumpy oval, dimple eyes)
export function potatoDot(g, x, y, r, seed = 0, col = SKIN) {
  g.save(); g.translate(x, y); g.rotate(seed * 0.7);
  const P = new Path2D(); const n = 14; for (let i = 0; i <= n; i++) { const a = i / n * TAU, rr = r * (1 + 0.08 * Math.sin(a * 3 + seed * 5) + 0.05 * Math.sin(a * 5 + seed)); const px = Math.cos(a) * rr * 1.3, py = Math.sin(a) * rr * 0.92; i ? P.lineTo(px, py) : P.moveTo(px, py); } P.closePath();
  cel(g, P, col, Math.max(1.6, r * 0.12), r * 0.3, r * 0.25, 0);
  g.fillStyle = 'rgba(90,50,20,0.55)'; for (let i = 0; i < 4; i++) { const a = seed * 3 + i * 1.7; g.beginPath(); g.ellipse(Math.cos(a) * r * 0.75, Math.sin(a) * r * 0.5, r * 0.12, r * 0.07, a, 0, TAU); g.fill(); }
  g.fillStyle = 'rgba(255,235,190,0.45)'; g.beginPath(); g.ellipse(-r * 0.4, -r * 0.35, r * 0.4, r * 0.16, -0.3, 0, TAU); g.fill();
  g.restore(); }

// ---------- props (hand-local: hand at 0,0, up = -y)
const PT_HOLD = {
  // shouldered musket with bayonet (butt down by the hip, barrel up past the hat)
  musket: (g) => { const s = OVH.HSIDE; g.save(); g.translate(s * 4, 0); g.rotate(s * 0.08);
    const st = new Path2D(); st.moveTo(-14, 150); st.lineTo(16, 150); st.lineTo(12, 40); st.lineTo(8, -170); st.lineTo(-6, -170); st.lineTo(-10, 40); st.closePath(); cel(g, st, '#7a4a28', 3, 4, 3, 1);
    line(g, [[0, -150], [0, -390]], 13, INK); line(g, [[0, -150], [0, -390]], 7, '#b8bcc8'); line(g, [[-2, -160], [-2, -380]], 2, 'rgba(255,255,255,0.6)');
    for (const y of [-60, -140, -230]) line(g, [[-9, y], [9, y]], 6, '#c8a048');
    line(g, [[5, -385], [8, -470]], 7, INK); line(g, [[5, -385], [8, -470]], 3.5, '#e0e4ec'); g.restore(); },
  // burlap sack of potatoes, slung from the fist
  sack: (g, op = {}) => { const s = OVH.HSIDE, c = op.sackCol || '#b8945a'; g.save(); g.translate(s * 12, 20);
    const P = new Path2D(); P.moveTo(-18, -16); P.bezierCurveTo(-80, 30, -86, 150, -30, 170); P.bezierCurveTo(10, 182, 70, 170, 78, 120); P.bezierCurveTo(86, 60, 40, 10, 18, -16); P.closePath(); cel(g, P, c, 3.4, 8, 6, 3, (h) => { h.strokeStyle = 'rgba(80,50,20,0.25)'; h.lineWidth = 2; for (let y = -10; y < 180; y += 9) { h.beginPath(); h.moveTo(-90, y); h.lineTo(90, y + 4); h.stroke(); } });
    potatoDot(g, -8, -18, 15, 1); potatoDot(g, 16, -22, 13, 2); line(g, [[-20, -6], [22, -6]], 8, INK); line(g, [[-20, -6], [22, -6]], 4, '#e0c890'); g.restore(); },
  potato: (g) => { const s = OVH.HSIDE; potatoDot(g, s * 14, -26, 26, 0.4); },
  potatoes: (g) => { const s = OVH.HSIDE; potatoDot(g, s * 6, -22, 22, 0.2); potatoDot(g, s * 34, -34, 20, 1.4); },
  fork: (g) => { const s = OVH.HSIDE; line(g, [[0, 10], [s * 8, -90]], 9, INK); line(g, [[0, 10], [s * 8, -90]], 5, '#d8dce6'); for (const d of [-8, 0, 8]) { line(g, [[s * 8 + d, -90], [s * 9 + d, -122]], 5, INK); line(g, [[s * 8 + d, -90], [s * 9 + d, -122]], 2.4, '#d8dce6'); } potatoDot(g, s * 9, -116, 14, 0.8, '#f0d890'); },
  plate: (g, op = {}) => { const s = OVH.HSIDE; g.save(); g.translate(s * 30, -14); cel(g, ellP(0, 0, 74, 20), '#f6f2ea', 3, 4, 3, 1); cel(g, ellP(0, -2, 52, 12), '#e8e2d6', 1.6, 2, 1, 0);
    if (op.plateFull !== 0) { potatoDot(g, -18, -14, 16, 0.3, '#e8b860'); potatoDot(g, 14, -16, 15, 1.7, '#e8b860'); potatoDot(g, -2, -26, 13, 2.9, '#f0c870'); } g.restore(); },
  lamp: (g) => { const s = OVH.HSIDE; g.save(); g.translate(s * 8, 18); line(g, [[0, -24], [0, 4]], 4, INK); const b = new Path2D(); b.roundRect(-22, 4, 44, 62, 8); cel(g, b, '#3a3030', 3, 3, 2, 1);
    const gl = new Path2D(); gl.roundRect(-15, 12, 30, 44, 5); g.fillStyle = '#ffd070'; g.fill(gl); g.fillStyle = 'rgba(255,250,220,0.9)'; g.beginPath(); g.ellipse(0, 36, 6, 10, 0, 0, TAU); g.fill(); g.restore(); },
};
Object.assign(OVH.HOLD, PT_HOLD);

// ---------- face bits
const bean = (g, x, y, k, E, blink, look, lidCol) => {
  if (blink >= 1 || E === 'happy' || E === 'laugh') { taper(g, [[x - 12 * k, y + 5 * k], [x, y - 8 * k], [x + 12 * k, y + 5 * k]], 5 * k, INK, 0.35); return; }
  if (E === 'dazed') { g.beginPath(); for (let i = 0; i < 24; i++) { const a = i * 0.55, r = 1.2 * k + i * 0.5 * k; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.lineWidth = 2.8 * k; g.strokeStyle = INK; g.stroke(); return; }
  if (E === 'love') { const r = 14 * k, hp = new Path2D(); hp.moveTo(x, y + r); hp.bezierCurveTo(x - r * 1.5, y - r * 0.1, x - r * 0.9, y - r * 1.3, x, y - r * 0.45); hp.bezierCurveTo(x + r * 0.9, y - r * 1.3, x + r * 1.5, y - r * 0.1, x, y + r); g.fillStyle = '#ff5a7a'; g.fill(hp); g.lineWidth = 2; g.strokeStyle = INK; g.stroke(hp); return; }
  const sh = E === 'shock', rx = (sh ? 11 : 8.5) * k, ry = (sh ? 16 : 12.5) * k * (blink > 0 ? 0.45 : 1), lx = x + look * 4 * k, P = ellP(lx, y, rx, ry);
  g.fillStyle = INK; g.fill(P); g.save(); g.clip(P); g.beginPath(); g.arc(lx - 3 * k, y - 5 * k, (sh ? 3.8 : 3.1) * k, 0, TAU); g.fillStyle = '#fff'; g.fill(); g.restore();
  const lid = { smug: 0.45, sly: 0.5, sad: 0.25, proud: 0.45, worried: 0.2 }[E]; if (lid && blink < 0.5) { const yl = y - ry + 2 * ry * lid; g.save(); g.clip(ellP(lx, y, rx + 3, ry + 3)); g.fillStyle = lidCol; g.fillRect(lx - rx - 6, y - ry - 8, 2 * rx + 12, yl - (y - ry - 8)); g.restore(); taper(g, [[lx - rx - 2, yl], [lx + rx + 2, yl]], 3 * k, INK, 0.3); } };
const sweat = (g, sx, sy, k = 1) => { g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(sx + 12 * k, sy + 22 * k, sx, sy + 28 * k); g.quadraticCurveTo(sx - 12 * k, sy + 22 * k, sx, sy); g.fillStyle = '#9fd8ff'; g.fill(); g.lineWidth = 2.2; g.strokeStyle = INK; g.stroke(); };

// ---------- SPUDDY, the living potato
export function drawSpud(g, o = {}, op = {}) {
  const E = op.expr || 'smile', t = op.t || 0, flip = !!op.flip, blink = op.blink || 0, look = op.look || 0, pose = op.pose || 'stand', hide = pose === 'hide';
  ovLight({ ...op, lightDir: (op.lightDir == null ? -1 : op.lightDir) * (flip ? -1 : 1) });
  const hopA = pose === 'cheer' ? Math.abs(Math.sin(t * 0.35)) * 40 : 0, bob = Math.sin(t * 0.2) * 5 - hopA, R = 165, cy = (hide ? -250 : -330) + bob, sq = hide ? 1.1 : 1;
  g.save(); g.translate(300 + (op.x || 0), 965); g.scale(flip ? -1 : 1, 1);
  g.save(); g.scale(1, 0.2); g.beginPath(); g.ellipse(0, 0, 160, 50, 0, 0, TAU); g.fillStyle = 'rgba(40,24,80,0.22)'; g.fill(); g.restore();
  if (!hide) for (const s of [-1, 1]) { cel(g, limb([[s * 50, cy + R * 0.8 - 20], [s * 56, -24]], [15, 13]), '#8a5a2a', 2.6, 3, 2, 1); cel(g, ellP(s * 64, -14, 38, 17), '#5a3a5a', 2.6, 4, 3, 2); }
  // lumpy russet body
  const body = new Path2D(); const n = 28; for (let i = 0; i <= n; i++) { const a = i / n * TAU, rr = R * (1 + 0.06 * Math.sin(a * 3 + 0.7) + 0.04 * Math.sin(a * 5 + 2.1)); const px = Math.cos(a) * rr * 0.98 * sq, py = cy + Math.sin(a) * rr * 1.08 / sq; i ? body.lineTo(px, py) : body.moveTo(px, py); } body.closePath();
  cel(g, body, SKIN, 5, 18, 12, 6, (h) => { h.fillStyle = 'rgba(110,60,20,0.5)'; for (const [x, y, a] of [[-110, -40, 0.4], [96, -90, -0.3], [-60, 110, 0.8], [118, 60, 0.2], [20, 140, -0.5], [-130, 60, 1.2]]) { h.beginPath(); h.ellipse(x, cy + y, 13, 7, a, 0, TAU); h.fill(); }
    h.fillStyle = 'rgba(255,230,170,0.28)'; for (let i = 0; i < 26; i++) { const a = i * 2.39996, r = R * Math.sqrt((i + 0.5) / 26) * 0.9; h.beginPath(); h.arc(Math.cos(a) * r, cy + Math.sin(a) * r, 4, 0, TAU); h.fill(); }
    h.fillStyle = 'rgba(255,240,200,0.35)'; h.beginPath(); h.ellipse(-55, cy - R * 0.55, 60, 22, -0.4, 0, TAU); h.fill(); });
  // sprout tuft on top
  for (let i = -2; i <= 2; i++) { const x0 = i * 14, tip = [i * 34, cy - R * 1.08 - 60 + Math.abs(i) * 18 + 4 * Math.sin(t * 0.15 + i)]; taper(g, [[x0, cy - R * 1.0], [(x0 + tip[0]) / 2, (cy - R * 1.04 + tip[1]) / 2 - 8], tip], 11, '#4aa040', 0.3);
    cel(g, ellP(tip[0], tip[1], 18, 10, i * 0.4), '#6ac850', 2.4, 2, 2, 0); }
  const ex = 52, ey = cy - 18, k = 1.5;
  for (const s of [-1, 1]) bean(g, s * ex + look * 6, ey, k, E, blink, look, SKIN);
  const BRW = { smile: [2, -3, 2], happy: [0, -6, 0], proud: [6, 0, -4], shock: [-4, -14, -8], sad: [-10, -2, 8], sly: [8, 2, 0], smug: [8, 2, 0], love: [0, -6, 0], angry: [-10, 4, 12], worried: [-8, -10, 6], dazed: [-6, -8, -2] }[E] || [2, -3, 2];
  for (const s of [-1, 1]) { const by = ey - 44; taper(g, [[s * (ex - 20), by + BRW[0]], [s * ex, by + BRW[1]], [s * (ex + 20), by + BRW[2]]], 7, INK, 0.35); }
  for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * (ex + 32), ey + 38, 18, 10, 0, 0, TAU); g.fillStyle = 'rgba(255,110,120,0.6)'; g.fill(); }
  const my = ey + 60, MC = '#7a2238';
  if (E === 'shock' || E === 'dazed') { const p = ellP(0, my + 4, 12, 16); g.fillStyle = MC; g.fill(p); g.lineWidth = 3.4; g.strokeStyle = INK; g.stroke(p); }
  else if (E === 'sad' || E === 'angry' || E === 'worried') taper(g, arcPts(0, my + 16, 16, Math.PI * 1.2, Math.PI * 1.8, 8), 4.6, INK, 0.3);
  else if (E === 'happy' || E === 'love') { const p = new Path2D(); p.moveTo(-24, my - 4); p.bezierCurveTo(-8, my, 8, my, 24, my - 4); p.bezierCurveTo(18, my + 22, -18, my + 22, -24, my - 4); g.fillStyle = MC; g.fill(p); g.lineWidth = 3.4; g.strokeStyle = INK; g.stroke(p); }
  else if (E === 'proud' || E === 'sly' || E === 'smug') taper(g, [[-18, my], [4, my + 7], [22, my - 8]], 4.6, INK, 0.3);
  else taper(g, arcPts(0, my - 10, 20, Math.PI * 0.2, Math.PI * 0.8, 10), 4.6, INK, 0.3);
  if (E === 'shock' || E === 'worried') sweat(g, R * 0.7, cy - R * 0.5, 1.2);
  // stubby arms with round hands
  for (const s of [-1, 1]) { const S = [s * R * 0.9 * sq, cy + 20]; let E3, Hd;
    if (pose === 'cheer' || (pose === 'wave' && s > 0)) { const w = pose === 'wave' ? Math.sin(t * 0.5) * 16 : Math.sin(t * 0.4 + s) * 6; E3 = [S[0] + s * 46, S[1] - 50]; Hd = [S[0] + s * 52 + w, S[1] - 112]; }
    else if (pose === 'shrug') { E3 = [S[0] + s * 50, S[1] + 22]; Hd = [S[0] + s * 92, S[1] - 18]; }
    else if (pose === 'point' && s > 0) { E3 = [S[0] + 58, S[1] - 12]; Hd = [S[0] + 114, S[1] - 44]; }
    else if (hide) { E3 = [S[0] + s * 10, S[1] - 70]; Hd = [S[0] - s * 30, S[1] - 120]; }
    else { E3 = [S[0] + s * 26, S[1] + 56]; Hd = [S[0] + s * 30, S[1] + 104]; }
    cel(g, limb([S, E3, Hd], [14, 13, 12]), '#9a6a32', 2.6, 4, 3, 2); cel(g, ellP(Hd[0], Hd[1], 19, 19), '#f2ece0', 2.6, 3, 2, 1); }
  g.restore(); }

// ---------- lineup (?vccast=N)
const KT = [
  { d: 7.0, a: [['PT_FRED', { expr: 'smug' }], ['PT_GUARD', { expr: 'determined', prop: 'musket' }], ['PT_GUARD2', { expr: 'smile', prop: 'musket' }], ['PT_OFFICIAL', { expr: 'smile', prop: 'scroll' }], ['PT_PEAS1', { expr: 'worried', prop: 'sack' }], ['PT_PEAS2', { expr: 'shock' }]] },
  { d: 7.0, a: [['PT_PARM', { expr: 'sly', prop: 'potato' }], ['PT_PARMIN', { expr: 'sad', prop: 'potato' }], ['PT_FGUARD', { expr: 'determined', prop: 'musket' }], ['PT_LOCAL1', { expr: 'excited', prop: 'sack' }], ['PT_LOCAL2', { expr: 'smile' }], ['PT_FRANK', { expr: 'happy', prop: 'fork' }]] },
  { d: 5.0, a: [['SPUDDY', { expr: 'happy', pose: 'wave' }], ['SPUDDY', { expr: 'shock', pose: 'shrug' }], ['SPUDDY', { expr: 'sly', pose: 'hide' }], ['PT_PEAS3', { expr: 'smile', prop: 'shovel' }], ['PT_PEAS4', { expr: 'excited', prop: 'potatoes' }], ['PT_LADY', { expr: 'smile', prop: 'plate' }]] },
];
export function ptTestActs(n, cam, gy = 0, f = 0) { const L = KT[((n % KT.length) + KT.length) % KT.length], p = cam.position, fw = [0, 0, 0]; const e = cam.matrixWorld.elements; fw[0] = -e[8]; fw[2] = -e[10]; const l = Math.hypot(fw[0], fw[2]); fw[0] /= l; fw[2] /= l; const rt = [-fw[2], 0, fw[0]];
  const W = 2 * L.d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect * 0.92, N = L.a.length;
  return L.a.map(([o, op], i) => { const x = N > 1 ? -W / 2 + W * (i + 0.5) / N : 0, z = L.d + (i % 2) * 0.15; return { o, k: 2, s: o === 'SPUDDY' ? 0.32 : o === 'PT_PEAS4' ? 0.8 : 1, pos: [p.x + fw[0] * z + rt[0] * x, gy, p.z + fw[2] * z + rt[2] * x], roll: 0, opts: { seed: i + 1, t: f, ...op } }; }); }
