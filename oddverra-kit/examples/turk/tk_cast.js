// [TK-cast] "The world's first chess robot was a man in a box" (the Mechanical Turk): outfit table (merged into ODD by main.js),
// props (into oddverra's HOLD), one drawn card and a cast lineup (?tkcast=N).
//   TURK : the automaton itself, our own design: a carved wooden-and-brass figure (polished brass mask with clockwork eyes, a turned
//          wooden beard, a cream turban with a red jewel, a deep red robe with gold trim). Drawn as a seated upper body on the 600x1000
//          card, waist at the card's ground line so it sits on the cabinet top. op.expr 'calm'|'smug'|'wink'|'shock'|'happy',
//          op.reach 0..1 (right arm sweeps out over the board), op.nod, op.look -1..1, op.glow 0..1 (eye glints), op.t frame.
// Everyone else is a generic stylised Oddverra person (no portraits): the inventor, the empress, a courtier, an officer in a bicorne,
// an elderly diplomat in spectacles, the hidden chess master, the showman, the essayist and a modern kid. No logos, no real game art.
import { OVK, OVH, ovLight, INK } from './oddverra_next.js';
const { cel, taper, line, ellP, limb, arcPts, polyPath } = OVK;
const TAU = Math.PI * 2;

export const TK_ODD = {
  TK_KEMP: { frock: true, coat: true, shirt: '#2f6a78', pants: '#efe6cf', waistcoat: '#e8c868', collar: '#f6f2e6', cuff: '#f6f2e6', neck: 'bow', neckCol: '#f6f2e6', button: '#e0b84a',
    hair: 'side', hairCol: '#e8e4dc', brow: '#8a7a6a', build: 'thin', head: 'egg', skin: '#f2c8a4', nose: 'long', shoes: '#2a1a1a', boots: false, noChain: true },          // the inventor (generic 1770 court engineer)
  TK_EMPRESS: { lashes: true, dress: true, shirt: '#7ab0d8', pants: '#7ab0d8', collar: '#fff4f0', cuff: '#fff4f0', hair: 'bun', hairCol: '#e8dcc8', brow: '#a89878', head: 'round',
    skin: '#f6d2b8', earring: true, build: 'stout', shoes: '#f2e8d8', neck: 'bow', neckCol: '#e8c040', trim: '#e8c040', trimCol: '#e8c040' },                                    // a generic 18th-century empress
  TK_NOBLE: { frock: true, coat: true, shirt: '#8a3a5a', pants: '#efe6cf', waistcoat: '#f2e2b0', collar: '#f6f2e6', cuff: '#f6f2e6', neck: 'bow', neckCol: '#f6f2e6', button: '#e0b84a',
    hair: 'curly', hairCol: '#f0ece4', brow: '#9a8a7a', build: 'stout', head: 'wide', skin: '#f0c4a4', shoes: '#2a1a1a', noChain: true },                                      // a powdered-wig courtier
  TK_NAP: { frock: true, coat: true, shirt: '#5a5e6a', pants: '#efeadc', waistcoat: '#f2eee2', collar: '#f4f1e8', cuff: '#5a5e6a', neck: 'bow', neckCol: '#f4f1e8', button: '#d8b048',
    boots: true, shoes: '#18161c', hat: 'bicorne', hatCol: '#1c1a22', hair: 'side', hairCol: '#3a2a1c', brow: '#3a2a1c', build: 'adult', head: 'round', skin: '#f2cfae', noChain: true }, // an officer in a bicorne (generic)
  TK_FRANK: { frock: true, coat: true, shirt: '#7a5a3a', pants: '#6a4a30', waistcoat: '#8a6a44', collar: '#f4f0e4', cuff: '#7a5a3a', neck: 'bow', neckCol: '#f4f0e4', button: '#c8a060',
    hair: 'receding', hairCol: '#d8d4cc', brow: '#a8a098', glasses: 'horn', build: 'stout', head: 'round', skin: '#f0c8a8', shoes: '#2a1a14', noChain: true },                 // an elderly diplomat in spectacles (generic)
  TK_OPER: { shirt: '#f2eee0', rolled: true, waistcoat: '#4a3a5a', pants: '#3a3440', collar: '#f6f2e6', neck: 'bow', neckCol: '#2a2430', hair: 'short', hairCol: '#2a1e18', brow: '#2a1e18',
    moustache: '#2a1e18', build: 'thin', head: 'egg', skin: '#ecbc96', shoes: '#1e1a1a', noButtons: true },                                                                     // the hidden chess master
  TK_MAEL: { frock: true, coat: true, shirt: '#a82a3a', pants: '#2a2a3a', waistcoat: '#f0d070', collar: '#f6f2e6', cuff: '#f6f2e6', neck: 'bow', neckCol: '#1a1a24', button: '#f0d070',
    hat: 'top', hatCol: '#1a1a24', hair: 'side', hairCol: '#6a4a2a', brow: '#5a3a20', moustache: '#5a3a20', stache: 'bushy', build: 'stout', head: 'wide', skin: '#f0c4a0', shoes: '#141218', noChain: true }, // the showman
  TK_POE: { coat: true, shirt: '#22202a', pants: '#2a2830', collar: '#f4f0e8', cuff: '#22202a', neck: 'bow', neckCol: '#1a1820', hair: 'wild', hairCol: '#1e1814', brow: '#1e1814',
    moustache: '#1e1814', build: 'thin', head: 'tall', skin: '#f0d0b8', shoes: '#141218', noButtons: true },                                                                    // the essayist (generic dark-coated writer)
  TK_KID: { hoodie: true, shirt: '#3a7ad8', pants: '#2a3048', hair: 'curly', hairCol: '#2a1a12', brow: '#2a1a12', build: 'kid', head: 'round', skin: '#c88a62', shoes: '#f2f2f6', noButtons: true }, // modern kid
  TK_GUEST: { frock: true, coat: true, shirt: '#3a5a8a', pants: '#2a2a36', waistcoat: '#d8c8a0', collar: '#f6f2e6', neck: 'bow', neckCol: '#f6f2e6', hat: 'top', hatCol: '#22202a', hair: 'short', hairCol: '#4a3020', brow: '#3a2418', build: 'adult', head: 'round', skin: '#e8b890', shoes: '#141218', noChain: true },
  TK_GUEST2: { lashes: true, dress: true, shirt: '#c85a7a', pants: '#c85a7a', collar: '#fff0f4', hat: 'ladyhat', hatCol: '#e8c8d8', hair: 'bun', hairCol: '#5a3a2a', brow: '#4a2a1a', head: 'egg', skin: '#f4cdb0', shoes: '#2a1a24', earring: true },
};
export const tkOpts = () => ({});

// ---------- props (hand-local: hand at 0,0, up = -y)
const flame = (g, x, y, k, t) => { const w = Math.sin(t * 0.9) * 3 * k; const gr = g.createRadialGradient(x, y - 14 * k, 2, x, y - 14 * k, 46 * k); gr.addColorStop(0, 'rgba(255,220,140,0.55)'); gr.addColorStop(1, 'rgba(255,160,60,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y - 14 * k, 46 * k, 0, TAU); g.fill();
  const p = new Path2D(); p.moveTo(x, y); p.bezierCurveTo(x - 10 * k, y - 8 * k, x - 6 * k + w, y - 24 * k, x + w, y - 36 * k); p.bezierCurveTo(x + 6 * k + w, y - 22 * k, x + 10 * k, y - 8 * k, x, y); g.fillStyle = '#ffb030'; g.fill(p); g.lineWidth = 2; g.strokeStyle = '#c85a10'; g.stroke(p);
  g.beginPath(); g.ellipse(x + w * 0.4, y - 10 * k, 4 * k, 8 * k, 0, 0, TAU); g.fillStyle = '#fff6c8'; g.fill(); };
const TK_HOLD = {
  candle: (g, op = {}) => { const s = OVH.HSIDE; g.save(); g.translate(s * 4, -10); cel(g, ellP(0, 6, 30, 9), '#c89a3a', 3, 3, 2, 1); const c = new Path2D(); c.roundRect(-11, -70, 22, 74, 4); cel(g, c, '#f6eed8', 3, 4, 3, 1);
    line(g, [[0, -70], [0, -80]], 3, INK); flame(g, 0, -80, 1, op.t || 0); g.restore(); },
  cane: (g) => { const s = OVH.HSIDE; line(g, [[s * 2, 20], [s * 22, -140]], 11, INK); line(g, [[s * 2, 20], [s * 22, -140]], 6, '#2a2430'); cel(g, ellP(s * 23, -144, 11, 11), '#e8c050', 2.6, 2, 2, 1); },
  fan: (g) => { const s = OVH.HSIDE; g.save(); g.translate(s * 6, -16); g.rotate(-s * 0.5); const p = new Path2D(); p.moveTo(0, 0); for (let i = 0; i <= 10; i++) { const a = -Math.PI * 0.85 + i / 10 * Math.PI * 0.7; p.lineTo(Math.cos(a) * 78, Math.sin(a) * 78); } p.closePath(); cel(g, p, '#f4e6f0', 3, 4, 3, 1);
    g.strokeStyle = 'rgba(160,90,130,0.6)'; g.lineWidth = 1.6; for (let i = 0; i <= 10; i++) { const a = -Math.PI * 0.85 + i / 10 * Math.PI * 0.7; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * 76, Math.sin(a) * 76); g.stroke(); } g.restore(); },
  knight: (g) => { const s = OVH.HSIDE; g.save(); g.translate(s * 8, -26); g.scale(s, 1); const p = new Path2D(); p.moveTo(-16, 18); p.lineTo(16, 18); p.lineTo(12, 4); p.lineTo(14, -14); p.quadraticCurveTo(14, -34, -2, -38); p.lineTo(-8, -46); p.lineTo(-10, -34); p.quadraticCurveTo(-22, -24, -18, -14); p.lineTo(-6, -16); p.lineTo(-12, 4); p.closePath(); cel(g, p, '#f2ead8', 3, 4, 3, 1); g.restore(); },
};
Object.assign(OVH.HOLD, TK_HOLD);

// ---------- the TURK automaton (seated upper body; local: waist at 0, up = -y)
const ROBE = '#a8202e', ROBED = '#6a1020', GOLD = '#e8b840', BRASS = '#d8a440', BRASSD = '#8a5a1c', TURB = '#f2e8d2', WOOD = '#6a3e22';
export function drawTurk(g, o = {}, op = {}) {
  const E = op.expr || 'calm', t = op.t || 0, flip = !!op.flip, look = Math.max(-1, Math.min(1, op.look || 0)), reach = Math.max(0, Math.min(1, op.reach || 0)), glow = op.glow || 0;
  ovLight({ ...op, lightDir: (op.lightDir == null ? -1 : op.lightDir) * (flip ? -1 : 1) });
  const nod = (op.nod || 0) * Math.sin(t * 0.5) * 6 + Math.sin(t * 0.08) * 2, hy = -430 + nod;   // head centre
  g.save(); g.translate(300, 965); g.scale(flip ? -1 : 1, 1);
  // left arm (screen left) resting on the cabinet, holding a long carved pointer
  cel(g, limb([[-150, -300], [-205, -150], [-170, -40]], [44, 40, 34]), ROBE, 4, 10, 8, 4);
  cel(g, ellP(-165, -36, 30, 22), BRASS, 3.4, 4, 3, 2);
  // torso: robe with gold trim and a fur-trimmed open cloak
  const tor = new Path2D(); tor.moveTo(-200, 0); tor.bezierCurveTo(-215, -150, -190, -300, -120, -340); tor.lineTo(120, -340); tor.bezierCurveTo(190, -300, 215, -150, 200, 0); tor.closePath();
  cel(g, tor, ROBE, 5, 18, 12, 6, (h) => { h.fillStyle = 'rgba(255,200,120,0.08)'; for (let y = -320; y < 0; y += 26) h.fillRect(-200, y, 400, 6); });
  for (const s of [-1, 1]) { const c = new Path2D(); c.moveTo(s * 40, -338); c.bezierCurveTo(s * 70, -220, s * 60, -100, s * 70, 0); c.lineTo(s * 150, 0); c.bezierCurveTo(s * 150, -120, s * 140, -250, s * 118, -338); c.closePath(); cel(g, c, ROBED, 3.6, 8, 6, 3);
    taper(g, [[s * 40, -336], [s * 66, -200], [s * 64, -90], [s * 70, -4]], 14, GOLD, 0.25); }
  cel(g, ellP(0, -170, 54, 24), GOLD, 3, 3, 2, 1); cel(g, ellP(0, -170, 16, 16), '#c82030', 2.6, 2, 2, 1);   // sash buckle with a jewel
  for (let i = 0; i < 4; i++) cel(g, ellP(0, -300 + i * 34, 7, 7), GOLD, 2, 1, 1, 0);
  // neck + fur collar
  cel(g, ellP(0, -342, 130, 34), '#5a3a2a', 4, 6, 5, 3, (h) => { h.strokeStyle = 'rgba(255,230,190,0.25)'; h.lineWidth = 3; for (let i = -12; i <= 12; i++) { h.beginPath(); h.moveTo(i * 10, -364); h.lineTo(i * 10 + 4, -318); h.stroke(); } });
  // head: polished brass mask
  const head = ellP(0, hy, 92, 104); cel(g, head, BRASS, 4.6, 14, 10, 6, (h) => { const gr = h.createLinearGradient(-90, hy - 100, 90, hy + 100); gr.addColorStop(0, 'rgba(255,246,200,0.55)'); gr.addColorStop(0.45, 'rgba(255,240,190,0)'); gr.addColorStop(1, 'rgba(90,50,10,0.35)'); h.fillStyle = gr; h.fillRect(-100, hy - 110, 200, 220); });
  // turned wooden beard + moustache
  const bd = new Path2D(); bd.moveTo(-62, hy + 40); bd.bezierCurveTo(-60, hy + 120, -24, hy + 170, 0, hy + 178); bd.bezierCurveTo(24, hy + 170, 60, hy + 120, 62, hy + 40); bd.bezierCurveTo(30, hy + 66, -30, hy + 66, -62, hy + 40); bd.closePath();
  cel(g, bd, WOOD, 3.8, 8, 6, 3, (h) => { h.strokeStyle = 'rgba(30,14,6,0.45)'; h.lineWidth = 3; for (let x = -50; x <= 50; x += 12) { h.beginPath(); h.moveTo(x, hy + 52); h.quadraticCurveTo(x * 0.6, hy + 120, x * 0.2, hy + 172); h.stroke(); } });
  for (const s of [-1, 1]) taper(g, [[s * 4, hy + 36], [s * 34, hy + 34], [s * 62, hy + 22], [s * 72, hy + 6]], 16, WOOD, 0.3);
  // clockwork eyes: brass rings, white enamel, dark iris that turns
  for (const s of [-1, 1]) { const ex = s * 36, ey = hy - 8; cel(g, ellP(ex, ey, 26, 24), BRASSD, 3.4, 3, 2, 1);
    const wk = E === 'wink' && s > 0;
    if (wk) { taper(g, [[ex - 18, ey + 2], [ex, ey - 8], [ex + 18, ey + 2]], 6, INK, 0.3); continue; }
    const ry = E === 'shock' ? 22 : E === 'smug' ? 12 : 19; const P = ellP(ex, ey + (E === 'smug' ? 6 : 0), 19, ry); g.fillStyle = '#fbf6ea'; g.fill(P); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(P);
    const px = ex + look * 7, py = ey + (E === 'smug' ? 8 : 2); g.beginPath(); g.arc(px, py, E === 'shock' ? 8 : 10, 0, TAU); g.fillStyle = '#1e2a4a'; g.fill(); g.beginPath(); g.arc(px - 3, py - 4, 3.5, 0, TAU); g.fillStyle = '#fff'; g.fill();
    for (let k = 0; k < 8; k++) { const a = k / 8 * TAU + t * 0.05; line(g, [[ex + Math.cos(a) * 22, ey + Math.sin(a) * 21], [ex + Math.cos(a) * 26, ey + Math.sin(a) * 25]], 2.4, BRASSD); }
    if (glow > 0) { const gr = g.createRadialGradient(ex, ey, 2, ex, ey, 46); gr.addColorStop(0, `rgba(255,230,150,${0.6 * glow})`); gr.addColorStop(1, 'rgba(255,200,90,0)'); g.fillStyle = gr; g.beginPath(); g.arc(ex, ey, 46, 0, TAU); g.fill(); } }
  // painted brows (raised on shock, one cocked on smug)
  const BR = { calm: [0, 0], smug: [-4, 10], wink: [-6, 6], shock: [-16, -16], happy: [-8, -8] }[E] || [0, 0];
  for (const s of [-1, 1]) taper(g, [[s * 16, hy - 44 + (s < 0 ? BR[0] : BR[1])], [s * 36, hy - 52 + (s < 0 ? BR[0] : BR[1])], [s * 56, hy - 44 + (s < 0 ? BR[0] : BR[1]) + 4]], 8, INK, 0.3);
  // mouth slot (a hinged jaw line)
  if (E === 'shock') { const m = ellP(0, hy + 52, 12, 14); g.fillStyle = '#3a1a0a'; g.fill(m); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(m); }
  else taper(g, arcPts(0, hy + (E === 'happy' || E === 'smug' ? 30 : 42), 22, Math.PI * 0.2, Math.PI * 0.8, 8), 5, INK, 0.3);
  // turban: cream wraps, red jewel, a small plume
  const tb = new Path2D(); tb.moveTo(-112, hy - 56); tb.bezierCurveTo(-130, hy - 150, -70, hy - 214, 0, hy - 216); tb.bezierCurveTo(70, hy - 214, 130, hy - 150, 112, hy - 56); tb.bezierCurveTo(60, hy - 80, -60, hy - 80, -112, hy - 56); tb.closePath();
  cel(g, tb, TURB, 4.6, 12, 9, 5, (h) => { h.strokeStyle = 'rgba(170,140,100,0.55)'; h.lineWidth = 5; for (let i = 0; i < 5; i++) { h.beginPath(); h.moveTo(-120, hy - 70 - i * 30); h.quadraticCurveTo(0, hy - 120 - i * 30 + i * 12, 120, hy - 70 - i * 32); h.stroke(); } });
  cel(g, ellP(0, hy - 120, 20, 24), '#d02030', 3, 3, 2, 1); g.lineWidth = 5; g.strokeStyle = GOLD; g.stroke(ellP(0, hy - 120, 27, 31));
  taper(g, [[4, hy - 146], [24, hy - 210], [50, hy - 250]], 18, '#f4f0f4', 0.5);
  // right arm (screen right): sweeps out over the board as it moves a piece; brass hand
  const sw = Math.sin(reach * Math.PI * 0.5), S = [150, -300], El = [210 + 40 * sw, -170 - 60 * sw], Hd = [170 + 150 * sw, -40 - 60 * sw];
  cel(g, limb([S, El, Hd], [44, 40, 32]), ROBE, 4, 10, 8, 4);
  const hand = new Path2D(); hand.roundRect(Hd[0] - 26, Hd[1] - 18, 52, 40, 16); cel(g, hand, BRASS, 3.4, 4, 3, 2);
  for (let k = 0; k < 3; k++) line(g, [[Hd[0] - 14 + k * 14, Hd[1] + 18], [Hd[0] - 12 + k * 14 + 6 * sw, Hd[1] + 40]], 10, INK), line(g, [[Hd[0] - 14 + k * 14, Hd[1] + 18], [Hd[0] - 12 + k * 14 + 6 * sw, Hd[1] + 40]], 5.5, BRASS);
  g.restore(); }

// ---------- lineup (?tkcast=N)
const KT = [
  { d: 7.0, a: [['TK_KEMP', { expr: 'proud' }], ['TK_EMPRESS', { expr: 'smile', prop: 'fan' }], ['TK_NOBLE', { expr: 'shock' }], ['TK_NAP', { expr: 'angry' }], ['TK_FRANK', { expr: 'amused' }], ['TK_OPER', { expr: 'determined', prop: 'candle' }]] },
  { d: 6.0, a: [['TURK', { expr: 'calm' }], ['TURK', { expr: 'smug', reach: 1 }], ['TURK', { expr: 'wink', glow: 1 }], ['TURK', { expr: 'shock', look: -1 }]] },
  { d: 7.0, a: [['TK_MAEL', { expr: 'grin', prop: 'cane' }], ['TK_POE', { expr: 'thoughtful', prop: 'notepad' }], ['TK_KID', { expr: 'shock' }], ['TK_GUEST', { expr: 'surprised' }], ['TK_GUEST2', { expr: 'smile' }], ['TK_OPER', { expr: 'nervous', mode: 'sit' }]] },
];
export function tkTestActs(n, cam, gy = 0, f = 0) { const L = KT[((n % KT.length) + KT.length) % KT.length], p = cam.position, fw = [0, 0, 0]; const e = cam.matrixWorld.elements; fw[0] = -e[8]; fw[2] = -e[10]; const l = Math.hypot(fw[0], fw[2]); fw[0] /= l; fw[2] /= l; const rt = [-fw[2], 0, fw[0]];
  const W = 2 * L.d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect * 0.92, N = L.a.length;
  return L.a.map(([o, op], i) => { const x = N > 1 ? -W / 2 + W * (i + 0.5) / N : 0, z = L.d + (i % 2) * 0.15; return { o, k: 2, s: o === 'TURK' ? 0.9 : o === 'TK_KID' ? 0.8 : 1, pos: [p.x + fw[0] * z + rt[0] * x, gy, p.z + fw[2] * z + rt[2] * x], roll: 0, opts: { seed: i + 1, t: f, ...op } }; }); }
