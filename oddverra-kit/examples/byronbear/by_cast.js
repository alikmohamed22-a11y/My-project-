// [BY-cast] "Lord Byron's college banned dogs, so he got a bear" (Trinity College, Cambridge, c.1807): outfit table (merged into ODD by
// main.js), props (into oddverra's HOLD), two drawn cards and a cast lineup (?vccast=N, main.js keeps the [VC-cast] hook names).
//   NIBS  (drawBruin) : the bear, our own brown Oddverra bear (drawBear from bear.js, recoloured), with op.gown (a black academic gown,
//                       white bands and a square cap, for "sit for a fellowship"), op.bow (a red ribbon collar), op.chair (sits in an
//                       armchair). op.pose 'sit'|'stand'|'walk', op.expr 'neutral'|'happy'|'surprised'|'worried'|'relieved'.
//   VCDOG (drawBoatswain): Boatswain, a big black-and-white Newfoundland type (breed shown, never copied from a portrait), op.pose
//                       'stand'|'sit'|'walk', op.expr 'happy'|'smile'|'sad'|'shock'|'smug'|'love'.
// Byron is our own neutral stylization (dark curls, high white collar and cravat, dark coat; no portrait likeness). The dons and the
// porter are invented generic period designs.
import { OVK, OVH, ovLight, INK } from './oddverra_next.js';
import { drawBear } from './bear.js';
const { cel, taper, line, ellP, limb, arcPts } = OVK;
const TAU = Math.PI * 2;

export const BY_ODD = {
  BY_BYRON: { shirt: '#1f3c44', pants: '#d8c8a4', coat: true, frock: true, collar: '#fbf8f0', cuff: '#fbf8f0', neck: 'bow', neckCol: '#fbf8f0', waistcoat: '#b8862e',
    hair: 'curly', hairCol: '#2e1c14', brow: '#2a1810', build: 'thin', head: 'egg', skin: '#f4d2b8', nose: 'round', boots: 'knee', shoes: '#1a1416' },          // Byron (stylized)
  BY_DON: { shirt: '#17141c', pants: '#2a2630', coat: true, frock: true, collar: '#fbf8f0', cuff: '#fbf8f0', neck: 'bow', neckCol: '#fbf8f0',
    hair: 'receding', hairCol: '#c8c4c8', brow: '#9a969c', glasses: 'round', build: 'stout', head: 'round', skin: '#f0c2a4', shoes: '#141016' },               // senior fellow
  BY_DON2: { shirt: '#1c1820', pants: '#2a2630', coat: true, frock: true, collar: '#fbf8f0', cuff: '#fbf8f0', neck: 'bow', neckCol: '#fbf8f0',
    hair: 'tufts', hairCol: '#e0dcd8', brow: '#b0aab0', monocle: true, build: 'thin', head: 'tall', skin: '#f2cdb4', shoes: '#141016' },                      // tutor
  BY_PORTER: { shirt: '#3a2a4e', pants: '#3a3440', coat: true, collar: '#f0ead8', cuff: '#f0ead8', neck: 'bow', neckCol: '#8a2a2a', waistcoat: '#8a2a2a', hat: 'top', hatCol: '#1a161c',
    hair: 'short', hairCol: '#6a5a50', brow: '#4a3a30', build: 'stout', head: 'wide', skin: '#eab090', shoes: '#1a1418' },                                   // college porter
};
const BY_OPS = ['gown', 'bow', 'chair'];
export const byOpts = (op) => { const r = {}; for (const k of BY_OPS) if (op[k] !== undefined) r[k] = op[k]; return r; };

// ---------- props (hand-local: hand at 0,0, up = -y)
const BY_HOLD = {
  quill: (g) => { const s = OVH.HSIDE; g.save(); g.translate(s * 6, -6); g.rotate(s * -0.5); const P = new Path2D(); P.moveTo(0, 30); P.quadraticCurveTo(-26, -60, -6, -150); P.quadraticCurveTo(22, -70, 0, 30); cel(g, P, '#f4f0e6', 3, 4, 3, 1);
    line(g, [[0, 34], [-4, -140]], 3, '#8a8478'); line(g, [[0, 30], [2, 56]], 4, INK); g.restore(); },
  books: (g) => { const s = OVH.HSIDE; g.save(); g.translate(s * 20, -10); for (const [y, c, w] of [[0, '#7a2a2a', 120], [-26, '#2a4a6a', 110], [-50, '#3a5a2a', 118]]) { const b = new Path2D(); b.roundRect(-w / 2, y - 24, w, 26, 4); cel(g, b, c, 3, 3, 2, 1); g.fillStyle = '#e8d8a0'; g.fillRect(-w / 2 + 8, y - 16, w - 16, 3); } g.restore(); },
  statute: (g) => { const s = OVH.HSIDE; g.save(); g.translate(s * 26, -40); const b = new Path2D(); b.roundRect(-70, -90, 140, 180, 8); cel(g, b, '#5a2a1e', 4, 6, 4, 2);
    g.fillStyle = '#e8c870'; g.font = '900 20px "DejaVu Serif", serif'; g.textAlign = 'center'; g.fillText('STATUTES', 0, -30); g.fillRect(-50, -10, 100, 4); g.restore(); },
  leash: (g) => { const s = OVH.HSIDE; g.save(); g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(s * 60, 80, s * 140, 120, s * 230, 100); g.lineWidth = 11; g.strokeStyle = INK; g.stroke(); g.lineWidth = 6; g.strokeStyle = '#d8283a'; g.stroke(); g.restore(); },
};
Object.assign(OVH.HOLD, BY_HOLD);

// ---------- the bear (NIBS hook)
const FUR = { fur: '#6a4026', furHi: '#9a6a40', muzzle: '#d8b080' };
function armchair(g) { // a wing armchair behind the sitting bear (card space, ground 965)
  g.save(); g.translate(300, 965); const back = new Path2D(); back.moveTo(-210, -40); back.lineTo(-220, -560); back.quadraticCurveTo(0, -640, 220, -560); back.lineTo(210, -40); back.closePath(); cel(g, back, '#8a1e2a', 5, 14, 10, 4);
  g.fillStyle = 'rgba(255,210,150,0.12)'; for (let i = -2; i <= 2; i++) { g.beginPath(); g.arc(i * 70, -420, 10, 0, TAU); g.fill(); g.beginPath(); g.arc(i * 70 + 35, -300, 10, 0, TAU); g.fill(); }
  for (const s of [-1, 1]) { const w = new Path2D(); w.moveTo(s * 160, -30); w.lineTo(s * 170, -300); w.quadraticCurveTo(s * 250, -330, s * 260, -260); w.lineTo(s * 250, -30); w.closePath(); cel(g, w, '#a2283a', 5, 10, 8, 3); }
  const seat = new Path2D(); seat.roundRect(-200, -120, 400, 90, 20); cel(g, seat, '#7a1a26', 5, 8, 6, 2);
  for (const s of [-1, 1]) cel(g, limb([[s * 180, -30], [s * 186, 0]], [16, 12]), '#3a2014', 3, 3, 2, 1);
  g.restore(); }
export function drawBruin(g, o = {}, op = {}) {
  if (op.chair) armchair(g);
  drawBear(g, { seed: op.seed || 0, ...FUR }, { ...op, paws: op.paws || 'down' });
  const sit = (op.pose || 'sit') === 'sit', sc = op.scale || 1;
  if (op.bow && sit) { g.save(); g.translate(300, 965); g.scale(sc, sc); const y = -300; for (const s of [-1, 1]) { const b = new Path2D(); b.moveTo(0, y); b.lineTo(s * 46, y - 26); b.lineTo(s * 46, y + 26); b.closePath(); cel(g, b, '#d8283a', 3, 2, 2, 0); } cel(g, ellP(0, y, 13, 13), '#d8283a', 3, 1, 1, 0); g.restore(); }
  if (op.gown && sit) { g.save(); g.translate(300, 965); g.scale(sc, sc);
    for (const s of [-1, 1]) { const P = new Path2D(); P.moveTo(s * 70, -330); P.quadraticCurveTo(s * 170, -300, s * 190, -40); P.lineTo(s * 110, -40); P.quadraticCurveTo(s * 100, -220, s * 40, -320); P.closePath(); cel(g, P, '#18141e', 4, 8, 6, 2); }
    for (const s of [-1, 1]) { const b = new Path2D(); b.roundRect(s * 14 - 12, -318, 24, 64, 4); cel(g, b, '#fbf8f0', 2.6, 1, 1, 0); }
    const hy = -398 - 86 * 1.2 + 6; const top = new Path2D(); top.moveTo(-150, hy - 26); top.lineTo(0, hy - 62); top.lineTo(150, hy - 26); top.lineTo(0, hy + 8); top.closePath(); cel(g, top, '#1a161e', 4, 4, 3, 1);
    const sk = new Path2D(); sk.moveTo(-76, hy - 18); sk.lineTo(-70, hy + 30); sk.quadraticCurveTo(0, hy + 50, 70, hy + 30); sk.lineTo(76, hy - 18); sk.closePath(); cel(g, sk, '#24202a', 4, 4, 3, 1);
    const sw = Math.sin((op.t || 0) * 0.15) * 10; line(g, [[0, hy - 26], [110, hy - 10], [128 + sw * 0.3, hy + 60 + sw]], 5, '#e8b030'); cel(g, ellP(130 + sw * 0.3, hy + 74 + sw, 12, 18), '#e8b030', 2.4, 1, 1, 0);
    g.restore(); }
}

// ---------- Boatswain (VCDOG hook): a big shaggy Newfoundland, black with a white chest and blaze
const DOGC = { coat: '#24212a', dark: '#0e0c12', far: '#18161e', white: '#f4eee6', nose: '#0e0a10', tongue: '#f07a8a', ear: '#1a1820', rim: '#8a8aa8' };
const bean = (g, x, y, k, E, blink, look) => {
  if (blink >= 1 || E === 'happy') { taper(g, [[x - 12 * k, y + 5 * k], [x, y - 8 * k], [x + 12 * k, y + 5 * k]], 5 * k, '#f4ecf8', 0.35); return; }
  const sh = E === 'shock', rx = (sh ? 11 : 8.5) * k, ry = (sh ? 15 : 12) * k * (blink > 0 ? 0.45 : 1), lx = x + look * 4 * k, P = ellP(lx, y, rx, ry);
  g.lineWidth = 4 * k; g.strokeStyle = 'rgba(236,226,250,0.95)'; g.stroke(P); g.fillStyle = INK; g.fill(P); g.save(); g.clip(P); g.beginPath(); g.arc(lx - 3 * k, y - 5 * k, 3.2 * k, 0, TAU); g.fillStyle = '#fff'; g.fill(); g.restore(); };
export function drawBoatswain(g, o = {}, op = {}) {
  const t = op.t || 0, E = op.expr || 'happy', pose = op.pose || 'stand', flip = !!op.flip, blink = op.blink || 0, look = op.look || 0;
  ovLight({ ...op, lightDir: (op.lightDir == null ? -1 : op.lightDir) * (flip ? -1 : 1) });
  const C = DOGC, sit = pose === 'sit', walk = pose === 'walk', ph = (t * 0.22) % TAU, wag = Math.sin(t * 0.9) * 0.35 * (E === 'sad' || E === 'shock' ? 0.15 : 1), hop = walk ? -6 * Math.abs(Math.sin(ph)) : 0;
  const shag = (h, n, seed) => { h.save(); h.strokeStyle = 'rgba(150,150,190,0.22)'; h.lineWidth = 3; h.beginPath(); for (let i = 0; i < n; i++) { const x = ((i * 67.3 + seed) % 420) - 220, y = -180 - ((i * 37.9 + seed) % 200); h.moveTo(x, y); h.quadraticCurveTo(x + 6, y + 10, x + 2, y + 20); } h.stroke(); h.restore(); };
  g.save(); g.translate(300 + (op.x || 0), 965); g.scale(flip ? -1 : 1, 1); g.scale(0.92, 0.92);
  g.save(); g.scale(1, 0.2); g.beginPath(); g.ellipse(0, 0, 240, 50, 0, 0, TAU); g.fillStyle = 'rgba(40,24,80,0.25)'; g.fill(); g.restore();
  g.translate(0, hop);
  const SHO = [112, -262], HIP = sit ? [-60, -120] : [-112, -262];
  const leg = (A, k, far, front) => { const sw = walk ? Math.sin(ph + k) * 30 : 0, lift = walk ? Math.max(0, Math.sin(ph + k + Math.PI / 2)) * 26 : 0; let pts, rs;
    if (front) { pts = [A, [A[0] - 8 + sw * 0.3, -160], [A[0] + 2 + sw * 0.8, -58 - lift * 0.8], [A[0] + 10 + sw, -18 - lift]]; rs = [44, 26, 22, 21]; }
    else if (sit) { pts = [[A[0] + 20, A[1] - 30], [A[0] + 90, -70], [A[0] + 10, -30], [A[0] + 60, -16]]; rs = [64, 36, 22, 20]; }
    else { pts = [A, [A[0] + 26 + sw * 0.3, -168 - lift * 0.3], [A[0] - 22 + sw * 0.7, -88 - lift * 0.6], [A[0] - 8 + sw, -18 - lift]]; rs = [58, 30, 22, 20]; }
    cel(g, limb(pts, rs), far ? C.far : C.coat, 3.6, 6, 5, 2); const pw = pts[3]; cel(g, ellP(pw[0] + 12, pw[1] + 2, 30, 15), far ? '#c8c0c0' : C.white, 3, 4, 3, 1); return pts; };
  leg([SHO[0] - 22, SHO[1]], Math.PI, true, true); leg([HIP[0] + 22, HIP[1]], 0, true, false);
  const tb = sit ? [-120, -140] : [-178, -300], ta = (sit ? -2.4 : -0.6) + wag, tailPts = [tb, [tb[0] + Math.cos(Math.PI + ta) * 70, tb[1] + Math.sin(Math.PI + ta) * 70 + 10], [tb[0] + Math.cos(Math.PI + ta * 1.25) * 140, tb[1] + Math.sin(Math.PI + ta * 1.25) * 140 + 30]];
  cel(g, limb(tailPts, [26, 22, 12]), C.coat, 3.4, 4, 3, 1);
  const B = new Path2D(); if (sit) { B.moveTo(160, -350); B.bezierCurveTo(190, -250, 150, -160, 80, -130); B.bezierCurveTo(10, -30, -170, -20, -165, -110); B.bezierCurveTo(-165, -210, -40, -290, 60, -370); B.closePath(); }
  else { B.moveTo(170, -350); B.bezierCurveTo(205, -270, 180, -195, 100, -178); B.bezierCurveTo(30, -168, -20, -215, -90, -215); B.bezierCurveTo(-170, -215, -220, -245, -210, -300); B.bezierCurveTo(-200, -360, -120, -368, -40, -362); B.bezierCurveTo(40, -370, 120, -372, 170, -350); B.closePath(); }
  cel(g, B, C.coat, 4.4, 16, 12, 7, (h) => { shag(h, 70, 11); h.fillStyle = C.white; h.beginPath(); h.ellipse(sit ? 130 : 158, sit ? -250 : -262, 46, 84, 0.25, 0, TAU); h.fill();
    h.strokeStyle = 'rgba(160,170,220,0.35)'; h.lineWidth = 8; h.beginPath(); h.moveTo(-180, -330); h.quadraticCurveTo(-20, -372, 150, -352); h.stroke(); });
  leg(SHO, 0, false, true); leg(HIP, Math.PI, false, false);
  const hx = 196, hy = sit ? -440 : -404, hr = -0.08 + (E === 'sad' ? 0.15 : 0);
  cel(g, limb([[110, sit ? -310 : -315], [hx - 26, hy + 24]], [74, 58]), C.coat, 3.8, 8, 6, 3);
  g.save(); g.translate(hx, hy); g.rotate(hr);
  const ear = (far) => { g.save(); g.translate(far ? 6 : -30, -40); g.rotate(far ? -0.15 : 0.05); const P = new Path2D(); P.moveTo(-18, 0); P.bezierCurveTo(-56, 24, -54, 100, -16, 112); P.bezierCurveTo(22, 118, 34, 56, 26, 0); P.closePath(); cel(g, P, far ? C.dark : C.ear, 3, 5, 4, 2); g.restore(); };
  ear(true);
  const HD = new Path2D(); HD.moveTo(-64, -6); HD.bezierCurveTo(-70, -100, 40, -110, 66, -52); HD.bezierCurveTo(90, -36, 124, -34, 134, -6); HD.bezierCurveTo(142, 26, 112, 50, 72, 48); HD.bezierCurveTo(20, 56, -62, 52, -64, -6); HD.closePath();
  cel(g, HD, C.coat, 4.2, 10, 8, 4, (h) => { h.fillStyle = C.white; h.beginPath(); h.moveTo(48, -70); h.quadraticCurveTo(62, -40, 70, -38); h.quadraticCurveTo(104, -30, 136, -6); h.quadraticCurveTo(128, 44, 80, 48); h.quadraticCurveTo(56, 10, 46, -64); h.closePath(); h.fill(); });
  cel(g, ellP(132, -8, 18, 13), C.nose, 2.4, 2, 2, 0); g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.ellipse(122, -10, 5, 3, 0, 0, TAU); g.fill();
  const open = E === 'happy' || E === 'love' || walk;
  if (E === 'shock') { const p = ellP(96, 30, 10, 13); g.fillStyle = '#7a2238'; g.fill(p); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(p); }
  else if (open) { const p = new Path2D(); p.moveTo(70, 20); p.bezierCurveTo(90, 26, 112, 24, 122, 16); p.bezierCurveTo(118, 48, 80, 52, 70, 20); g.fillStyle = '#7a2238'; g.fill(p); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(p);
    const tg = new Path2D(); tg.moveTo(86, 36); tg.bezierCurveTo(84, 70 + 4 * Math.sin(t * 0.7), 112, 70 + 4 * Math.sin(t * 0.7), 108, 34); cel(g, tg, C.tongue, 2.4, 2, 2, 0); }
  else if (E === 'sad') taper(g, arcPts(100, 38, 16, Math.PI * 1.2, Math.PI * 1.8, 8), 4.2, INK, 0.3);
  else taper(g, arcPts(100, 8, 18, Math.PI * 0.2, Math.PI * 0.8, 10), 4.2, INK, 0.3);
  bean(g, 34, -30, 1.3, E, blink, look);
  const BR = { happy: [-6, -10], smile: [-2, -6], sad: [6, -14], shock: [-14, -18], smug: [4, 2], love: [-6, -10] }[E] || [-2, -6];
  taper(g, [[16, -62 + BR[0]], [34, -66 + BR[1] * 0.5], [52, -60 + BR[1]]], 6, '#f4ecf8', 0.35);
  ear(false);
  g.restore(); g.restore(); }

// ---------- lineup (?vccast=N)
const KT = [
  { d: 6.0, a: [['BY_BYRON', { expr: 'smug', prop: 'quill' }], ['BY_DON', { expr: 'shock' }], ['BY_DON2', { expr: 'angry', prop: 'statute' }], ['BY_PORTER', { expr: 'surprised', prop: 'lantern' }]] },
  { d: 6.0, a: [['NIBS', { expr: 'happy', pose: 'sit', chair: 1, bow: 1 }], ['NIBS', { expr: 'happy', pose: 'sit', gown: 1 }], ['NIBS', { expr: 'neutral', pose: 'walk' }], ['VCDOG', { expr: 'happy', pose: 'stand' }], ['VCDOG', { expr: 'smile', pose: 'sit' }]] },
];
export function byTestActs(n, cam, gy = 0, f = 0) { const L = KT[((n % KT.length) + KT.length) % KT.length], p = cam.position, fw = [0, 0, 0]; const e = cam.matrixWorld.elements; fw[0] = -e[8]; fw[2] = -e[10]; const l = Math.hypot(fw[0], fw[2]); fw[0] /= l; fw[2] /= l; const rt = [-fw[2], 0, fw[0]];
  const W = 2 * L.d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect * 0.92, N = L.a.length;
  return L.a.map(([o, op], i) => { const x = N > 1 ? -W / 2 + W * (i + 0.5) / N : 0, z = L.d + (i % 2) * 0.15; return { o, k: 2, s: o === 'NIBS' ? 0.75 : o === 'VCDOG' ? 0.75 : 1, pos: [p.x + fw[0] * z + rt[0] * x, gy, p.z + fw[2] * z + rt[2] * x], roll: 0, opts: { seed: i + 1, t: f, ...op } }; }); }
