// [HV-cast] "The first vending machine sold holy water": outfit table (merged into ODD by main.js), props (into oddverra's HOLD) and a
// cast lineup (?hvcast=N). Hero of Alexandria is our own stylization (no portrait of him survives): a Greek engineer in a pale chiton with
// a blue himation sash, curly hair, short beard, sandals. The temple priest, worshippers, Londoners and New Yorkers are generic designs.
import { OVK, OVH, INK } from './oddverra_next.js';
const { cel, line, ellP } = OVK;
const TAU = Math.PI * 2;
const ANC = { galabiya: true, sandals: true, shoes: '#8a5a30', noButtons: true, noChain: true };
export const HV_ODD = {
  HV_HERO: { ...ANC, shirt: '#eef0f4', pants: '#eef0f4', collar: '#eef0f4', cuff: '#2f5fa8', sash: '#2f5fa8', hair: 'curly', hairCol: '#3a2618', brow: '#3a2618', beard: 'full', beardShort: true, beardK: 0.7, beardCol: '#3a2618',
    build: 'adult', head: 'egg', skin: '#e4b088', nose: 'round' },
  HV_PRIEST: { ...ANC, shirt: '#f7f4ea', pants: '#f7f4ea', collar: '#f7f4ea', cuff: '#e2b23a', sash: '#e2b23a', belt: '#e2b23a', hair: 'bald', hairCol: '#1a1410', brow: '#1a1410', build: 'stout', head: 'round', skin: '#b8784e' },
  HV_W1: { ...ANC, lashes: true, shirt: '#c8402a', pants: '#c8402a', collar: '#f4e8d0', cuff: '#f4e8d0', shawl: '#e8c860', hair: 'long', hairCol: '#15111a', brow: '#15111a', head: 'egg', skin: '#c88a5e', earring: true },
  HV_W2: { ...ANC, shirt: '#d8c8a0', pants: '#d8c8a0', sash: '#3a8a6a', hair: 'short', hairCol: '#1a1410', brow: '#1a1410', beard: 'full', beardShort: true, beardK: 0.6, beardCol: '#1a1410', build: 'stout', head: 'wide', skin: '#a86a46' },
  HV_W3: { ...ANC, shirt: '#5a8ad8', pants: '#5a8ad8', sash: '#e8c860', hair: 'curly', hairCol: '#2a1a10', brow: '#2a1a10', build: 'kid', head: 'round', skin: '#c88a5e' },
  HV_GENT: { coat: true, shirt: '#2a2a38', pants: '#3a3a48', collar: '#f4f1e8', cuff: '#2a2a38', neck: 'bow', neckCol: '#8a2a2a', hat: 'bowler', hatCol: '#1a1a20', hair: 'side', hairCol: '#5a3a20', brow: '#4a2a18', moustache: '#5a3a20', stache: 'bushy', build: 'adult', head: 'tall', skin: '#f2c8a4', shoes: '#1a1618' },
  HV_LADY: { lashes: true, dress: true, shirt: '#6a2a5a', pants: '#6a2a5a', collar: '#f4eee0', cuff: '#f4eee0', hat: 'ladyhat', hatCol: '#3a2a4a', hair: 'bun', hairCol: '#6a3a1a', brow: '#4a2a1a', head: 'egg', skin: '#f4cdb0', shoes: '#2a1a24', earring: true, build: 'thin' },
  HV_NYMAN: { shirt: '#f2eee2', vest: '#6a5038', pants: '#5a4a3a', collar: '#f6f3ea', cuff: '#f2eee2', neck: 'tie', neckCol: '#2a4a8a', hat: 'bowler', hatCol: '#5a4030', hair: 'short', hairCol: '#2a1e18', brow: '#2a1e18', moustache: '#2a1e18', build: 'stout', head: 'round', skin: '#e8b48a', shoes: '#2a2020' },
  HV_NEWSKID: { shirt: '#d8c8a0', pants: '#4a4a52', rolled: true, hat: 'cap', hatCol: '#6a5a44', plainCap: true, hair: 'short', hairCol: '#a86a3a', brow: '#8a4a2a', build: 'kid', head: 'round', skin: '#f2c8a4', shoes: '#3a2618', noButtons: true },
  HV_KID: { hoodie: true, shirt: '#e8402a', pants: '#2a3a6a', hair: 'curly', hairCol: '#2a1a10', build: 'kid', head: 'round', skin: '#a86a46', shoes: '#f2f2f6', noButtons: true },
};
export const hvOpts = () => ({});
// ---------- props (hand-local: hand at 0,0, up = -y)
const HV_HOLD = {
  coin: (g) => { const s = OVH.HSIDE; cel(g, ellP(s * 10, -18, 16, 16), '#e8ecf2', 3, 4, 3, 1); cel(g, ellP(s * 10, -18, 8, 8), '#a8aeb8', 1.6, 1, 1, 0); },
  bowl: (g) => { const s = OVH.HSIDE; g.save(); g.translate(s * 14, -10); const p = new Path2D(); p.moveTo(-40, -14); p.quadraticCurveTo(0, 40, 40, -14); p.closePath(); cel(g, p, '#c88a3a', 3, 5, 4, 2); cel(g, ellP(0, -14, 40, 9), '#4ab8ff', 2.4, 2, 1, 0); g.restore(); },
  scroll: (g) => { const s = OVH.HSIDE; g.save(); g.translate(s * 20, -30); g.rotate(-s * 0.15); const p = new Path2D(); p.rect(-44, -30, 88, 60); cel(g, p, '#e8d6a4', 3, 3, 2, 0);
    g.strokeStyle = 'rgba(42,26,16,0.8)'; g.lineWidth = 2.5; g.strokeRect(-28, -20, 30, 36); g.beginPath(); g.moveTo(-26, -12); g.lineTo(10, -12); g.stroke(); g.fillStyle = 'rgba(60,120,200,0.5)'; g.fillRect(-10, -6, 12, 20);
    for (const x of [-46, 46]) cel(g, ellP(x, 0, 8, 34), '#d8c08a', 2.6, 2, 2, 0); g.restore(); },
  postcard: (g) => { const s = OVH.HSIDE; g.save(); g.translate(s * 14, -36); g.rotate(-s * 0.2); const p = new Path2D(); p.rect(-34, -22, 68, 44); cel(g, p, '#f6efdc', 3, 3, 2, 0); g.fillStyle = '#a8281a'; g.fillRect(16, -16, 12, 14); g.strokeStyle = '#2a3a6a'; g.lineWidth = 2; for (let y = -6; y < 18; y += 7) { g.beginPath(); g.moveTo(-28, y); g.lineTo(8, y); g.stroke(); } g.restore(); },
  gumstick: (g) => { const s = OVH.HSIDE; g.save(); g.translate(s * 12, -26); g.rotate(-s * 0.4); const p = new Path2D(); p.roundRect(-30, -8, 60, 16, 4); cel(g, p, '#f07aa8', 3, 3, 2, 0); g.fillStyle = '#f6efdc'; g.fillRect(-12, -8, 24, 16); g.restore(); },
};
Object.assign(OVH.HOLD, HV_HOLD);
// ---------- lineup (?hvcast=N)
const KT = [
  { d: 7.0, a: [['HV_HERO', { expr: 'smile', prop: 'scroll' }], ['HV_PRIEST', { expr: 'calm' }], ['HV_W1', { expr: 'happy', prop: 'bowl' }], ['HV_W2', { expr: 'surprised', prop: 'coin' }], ['HV_W3', { expr: 'excited' }]] },
  { d: 7.0, a: [['HV_GENT', { expr: 'smile', prop: 'postcard' }], ['HV_LADY', { expr: 'happy' }], ['HV_NYMAN', { expr: 'excited', prop: 'gumstick' }], ['HV_NEWSKID', { expr: 'laugh' }], ['HV_KID', { expr: 'surprised' }]] },
];
export function hvTestActs(n, cam, gy = 0, f = 0) { const L = KT[((n % KT.length) + KT.length) % KT.length], p = cam.position, fw = [0, 0, 0]; const e = cam.matrixWorld.elements; fw[0] = -e[8]; fw[2] = -e[10]; const l = Math.hypot(fw[0], fw[2]); fw[0] /= l; fw[2] /= l; const rt = [-fw[2], 0, fw[0]];
  const W = 2 * L.d * Math.tan(cam.fov * Math.PI / 360) * cam.aspect * 0.92, N = L.a.length;
  return L.a.map(([o, op], i) => { const x = N > 1 ? -W / 2 + W * (i + 0.5) / N : 0, z = L.d + (i % 2) * 0.15; return { o, k: 2, s: /KID/.test(o) || o === 'HV_W3' ? 0.8 : 1, pos: [p.x + fw[0] * z + rt[0] * x, gy, p.z + fw[2] * z + rt[2] * x], roll: 0, opts: { seed: i + 1, t: f, ...op } }; }); }
void INK; void line; void TAU;
