// hv_sets.js [HV-sets]: sets for "The first vending machine sold holy water" (Oddverra short).
//   temple : a Greco-Egyptian temple hall, 1st century AD: sandstone floor, two rows of painted lotus columns, a blue ceiling with gold
//            stars, a sanctuary doorway glowing gold, braziers, clerestory light shafts. Centre: HERO'S MACHINE, the hero prop: a bronze
//            box on a stone plinth (coin slot on top, spout on the right side, a bronze basin below the spout). setMech drives it:
//            cutaway (front panel off), lever tilt, plug rod, coin fall/slide, water stream head/tail. Moods 'temple', 'templeCut'. (-176000,0,0)
//   alex   : Hero's workshop loggia over the harbour of Alexandria at dusk: columns open onto the sea, the Pharos lighthouse with its fire,
//            city blocks on the shore; a workbench with an aeolipile, gears, scrolls, oil lamps and an open papyrus showing the
//            machine's cross-section with Greek letters (setScroll). Mood 'alex'.                                       (-176000,0,800)
//   london : an 1880s London railway platform: brick wall with (generic) posters, iron columns and canopy, gas lamps, a station clock,
//            a green cast-iron POST CARDS machine with a drawer; a card slides out (setCard). Mood 'london'.          (-178500,0,0)
//   nyc    : an 1888 New York elevated railway platform: plank deck, lattice girders, canopy, brownstones across the street, a wooden
//            GUM machine on a post (setGum drops a stick), an el train that roars past (setTrain). Mood 'nyc'.        (-178500,0,800)
//   modern : a dark modern corridor with one glowing generic snack-and-soda machine (no brands). Mood 'modern'.        (-178500,0,1600)
// Each set: local frame, camera side +z. Test flag ?hvview=N (main.js). All designs are our own; no logos or brand marks.
import { H, TAU, clamp01, sm, SERIF, SANS, cyl, sph, plane, planeUV, mesh, nond, lumpGeo, txt, grain, glowAt, shaftAt, motes, tickMotes, makeAPI, initDoh } from './doh_kit.js';
import { Kit } from './world.js';

export const HV_ORIGIN = { temple: [-176000, 0, 0], alex: [-176000, 0, 800], london: [-178500, 0, 0], nyc: [-178500, 0, 800], modern: [-178500, 0, 1600] };
const GROUP_OF = { temple: 'temple', templeCut: 'temple', alex: 'alex', london: 'london', nyc: 'nyc', modern: 'modern' };
// machine geometry (temple-local; the machine stands at x=0, z=0, front faces +z)
export const MACH = { PIV: [-0.02, 1.5, 0], PAN: -0.2, SLOT: [-0.22, 1.76, 0], MOUTH: [0.53, 0.9, 0], BASIN: [0.56, 0.6, 0.0], BOX: [-0.22, 0.64, 0], ROD: 0.15, PLUG: 0.95 };
let THREE, PT, M;

// ---------------------------------------------------------------- painters
function signTex(lines, o = {}) { return (g, w, h) => { g.fillStyle = o.bg || '#f2e8cc'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.9 + 0.12 * PT.fbm(u, v, 6, 2, 3, 7)); g.strokeStyle = o.rim || '#3a2414'; g.lineWidth = h * 0.05; g.strokeRect(h * 0.05, h * 0.05, w - h * 0.1, h - h * 0.1);
  const n = lines.length; lines.forEach((s, i) => txt(g, s, w / 2, h * (0.5 + (i - (n - 1) / 2) * (0.74 / n)), w * 0.86, h * (n > 1 ? 0.3 : 0.5), { col: (o.cols || [])[i] || o.col || '#3a2414', font: o.font || SERIF })); }; }
function skyTex(o) { return (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, o.top); gr.addColorStop(0.6, o.mid); gr.addColorStop(1, o.hor); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  if (o.sun) { const r = g.createRadialGradient(w * o.sun[0], h * o.sun[1], 0, w * o.sun[0], h * o.sun[1], w * 0.25); r.addColorStop(0, 'rgba(255,240,200,1)'); r.addColorStop(0.08, 'rgba(255,210,140,0.9)'); r.addColorStop(1, 'rgba(255,150,90,0)'); g.fillStyle = r; g.fillRect(0, 0, w, h); }
  const R = PT.rng(o.seed || 5); for (let i = 0; i < 9; i++) { const x = R() * w, y = h * (0.15 + R() * 0.45), cw = w * (0.12 + R() * 0.2); g.fillStyle = o.cloud || 'rgba(255,190,170,0.5)'; g.beginPath(); g.ellipse(x, y, cw, cw * 0.09, 0, 0, TAU); g.fill(); } }; }
function seaTex(g, w, h) { g.fillStyle = '#1e4a78'; g.fillRect(0, 0, w, h); const R = PT.rng(9); for (let i = 0; i < 900; i++) { const y = R() * h, x = R() * w, L = 6 + R() * 26; g.fillStyle = R() < 0.5 ? 'rgba(120,180,230,0.55)' : 'rgba(255,190,130,0.45)'; g.fillRect(x, y, L, 2); } }
// the temple frieze: lotus + papyrus + wave bands (ornament only, no writing)
function friezeTex(g, w, h) { g.fillStyle = '#e6cf9c'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.88 + 0.16 * PT.fbm(u, v, 8, 2, 3, 3));
  const band = (y, hh, col) => { g.fillStyle = col; g.fillRect(0, y, w, hh); }; band(0, h * 0.08, '#2f5fa8'); band(h * 0.92, h * 0.08, '#2f5fa8'); band(h * 0.09, h * 0.03, '#c8402a'); band(h * 0.88, h * 0.03, '#c8402a');
  for (let x = 0; x < w; x += w / 16) { const cx = x + w / 32, y0 = h * 0.8; g.fillStyle = '#2a7a5a'; g.beginPath(); g.moveTo(cx, y0); g.quadraticCurveTo(cx - w / 40, h * 0.45, cx, h * 0.25); g.quadraticCurveTo(cx + w / 40, h * 0.45, cx, y0); g.fill();
    g.fillStyle = '#2f5fa8'; g.beginPath(); g.moveTo(cx - w / 60, h * 0.3); g.lineTo(cx, h * 0.18); g.lineTo(cx + w / 60, h * 0.3); g.fill(); g.fillStyle = '#d8a030'; g.beginPath(); g.arc(cx + w / 32, h * 0.5, h * 0.06, 0, TAU); g.fill(); g.strokeStyle = '#7a3a1a'; g.lineWidth = 3; g.stroke(); } }
function columnTex(g, w, h) { g.fillStyle = '#e2c890'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.86 + 0.18 * PT.fbm(u, v, 4, 8, 3, 11));
  for (const [y, c] of [[0.06, '#2f5fa8'], [0.1, '#c8402a'], [0.14, '#2a7a5a'], [0.9, '#c8402a'], [0.94, '#2f5fa8']]) { g.fillStyle = c; g.fillRect(0, h * y, w, h * 0.025); }
  for (let x = 0; x < w; x += w / 8) { g.fillStyle = 'rgba(120,80,40,0.18)'; g.fillRect(x, 0, w / 40, h); } }
function ceilTex(g, w, h) { g.fillStyle = '#1a2a6a'; g.fillRect(0, 0, w, h); const R = PT.rng(31); g.fillStyle = '#f0c850';
  for (let i = 0; i < 70; i++) { const x = R() * w, y = R() * h, r = 5 + R() * 4; g.beginPath(); for (let k = 0; k < 10; k++) { const a = k / 10 * TAU, rr = k % 2 ? r * 0.4 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.fill(); } }
// the bronze machine's front panel: green-gold bronze, rosettes, wave border, a coin -> drop pictogram (no writing)
function bronzeTex(o = {}) { return (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, '#8a5420'); gr.addColorStop(0.35, '#d8a04a'); gr.addColorStop(0.5, '#f0c878'); gr.addColorStop(0.7, '#c08838'); gr.addColorStop(1, '#7a4a1c'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  PT.modulate(g, w, h, (u, v) => 0.86 + 0.2 * PT.fbm(u, v, 6, 6, 3, 21)); g.fillStyle = 'rgba(60,140,110,0.25)'; const R = PT.rng(4); for (let i = 0; i < 40; i++) { g.beginPath(); g.arc(R() * w, R() * h, 4 + R() * 12, 0, TAU); g.fill(); }
  if (!o.panel) return; g.strokeStyle = '#5a3210'; g.lineWidth = 6; g.strokeRect(14, 14, w - 28, h - 28); g.lineWidth = 3; g.strokeRect(26, 26, w - 52, h - 52);
  g.strokeStyle = '#ffe0a0'; g.lineWidth = 4; for (let x = 40; x < w - 40; x += 28) { g.beginPath(); g.arc(x, 44, 10, Math.PI, TAU); g.stroke(); g.beginPath(); g.arc(x, h - 44, 10, 0, Math.PI); g.stroke(); }
  for (const [x, y] of [[w * 0.27, h * 0.3], [w * 0.73, h * 0.3]]) { for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; g.fillStyle = '#ffd890'; g.beginPath(); g.ellipse(x + Math.cos(a) * 18, y + Math.sin(a) * 18, 14, 7, a, 0, TAU); g.fill(); g.strokeStyle = '#5a3210'; g.lineWidth = 2; g.stroke(); } g.fillStyle = '#c8402a'; g.beginPath(); g.arc(x, y, 9, 0, TAU); g.fill(); }
  // pictogram: coin -> arrow -> drop
  const cy = h * 0.66; g.fillStyle = '#e8ecf0'; g.beginPath(); g.arc(w * 0.3, cy, 30, 0, TAU); g.fill(); g.strokeStyle = '#4a2a10'; g.lineWidth = 5; g.stroke(); g.fillStyle = '#9aa0a8'; g.beginPath(); g.arc(w * 0.3, cy, 16, 0, TAU); g.fill();
  g.strokeStyle = '#4a2a10'; g.lineWidth = 8; g.beginPath(); g.moveTo(w * 0.42, cy); g.lineTo(w * 0.56, cy); g.stroke(); g.beginPath(); g.moveTo(w * 0.53, cy - 12); g.lineTo(w * 0.58, cy); g.lineTo(w * 0.53, cy + 12); g.stroke();
  g.fillStyle = '#3a9ae8'; g.beginPath(); g.moveTo(w * 0.7, cy - 38); g.quadraticCurveTo(w * 0.7 + 30, cy + 8, w * 0.7, cy + 30); g.quadraticCurveTo(w * 0.7 - 30, cy + 8, w * 0.7, cy - 38); g.fill(); g.strokeStyle = '#4a2a10'; g.lineWidth = 5; g.stroke(); }; }
// papyrus with Hero's machine in cross-section, Greek letter labels and the book title
function papyrusTex(g, w, h) { g.fillStyle = '#e8d6a4'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.84 + 0.1 * PT.fbm(u, v, 30, 2, 3, 5) + 0.08 * PT.fbm(u, v, 2, 30, 3, 6));
  g.strokeStyle = 'rgba(120,90,50,0.25)'; g.lineWidth = 2; for (let x = 0; x < w; x += 9) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 2, h); g.stroke(); }
  const ink = '#2a1a10', red = '#a8281a'; txt(g, 'ΠΝΕΥΜΑΤΙΚΑ', w / 2, h * 0.09, w * 0.8, h * 0.08, { col: red, font: SERIF });
  g.strokeStyle = ink; g.lineWidth = 6; const X = (u) => w * u, Y = (v) => h * v;
  g.strokeRect(X(0.22), Y(0.2), X(0.5), Y(0.62)); // box
  g.lineWidth = 4; g.strokeRect(X(0.48), Y(0.42), X(0.2), Y(0.26)); g.fillStyle = 'rgba(60,120,200,0.35)'; g.fillRect(X(0.48), Y(0.47), X(0.2), Y(0.21)); // tank + water
  g.beginPath(); g.moveTo(X(0.27), Y(0.33)); g.lineTo(X(0.64), Y(0.33)); g.stroke(); g.beginPath(); g.arc(X(0.45), Y(0.33), 9, 0, TAU); g.stroke(); // lever + pivot
  g.beginPath(); g.moveTo(X(0.24), Y(0.32)); g.lineTo(X(0.34), Y(0.32)); g.lineWidth = 7; g.stroke(); g.lineWidth = 4; // pan
  g.beginPath(); g.moveTo(X(0.6), Y(0.33)); g.lineTo(X(0.6), Y(0.66)); g.stroke(); g.beginPath(); g.moveTo(X(0.57), Y(0.66)); g.lineTo(X(0.63), Y(0.66)); g.lineTo(X(0.6), Y(0.7)); g.closePath(); g.stroke(); // rod + plug
  g.beginPath(); g.moveTo(X(0.6), Y(0.7)); g.lineTo(X(0.6), Y(0.74)); g.lineTo(X(0.8), Y(0.74)); g.lineTo(X(0.84), Y(0.8)); g.stroke(); // spout
  g.beginPath(); g.moveTo(X(0.29), Y(0.2)); g.lineTo(X(0.29), Y(0.28)); g.stroke(); g.fillStyle = ink; g.beginPath(); g.ellipse(X(0.29), Y(0.26), 12, 5, 0, 0, TAU); g.fill(); // slot + coin
  g.strokeRect(X(0.24), Y(0.7), X(0.14), Y(0.1)); // coin box
  for (const [s, u, v] of [['Α', 0.29, 0.17], ['Β', 0.24, 0.36], ['Γ', 0.45, 0.29], ['Δ', 0.62, 0.55], ['Ε', 0.66, 0.72], ['Ζ', 0.86, 0.84], ['Η', 0.31, 0.86]]) txt(g, s, X(u), Y(v), 60, h * 0.05, { col: red, font: SERIF });
  const R = PT.rng(12); g.fillStyle = 'rgba(42,26,16,0.55)'; for (let r = 0; r < 4; r++) { let x = X(0.08); while (x < X(0.92)) { const ww = 10 + R() * 30; g.fillRect(x, Y(0.88 + r * 0.025), ww, 4); x += ww + 8; } } }
function posterTex(lines, bg, fg) { return signTex(lines, { bg, cols: [fg, fg, fg], rim: fg, font: SERIF }); }
function windowsTex(o) { return (g, w, h) => { g.fillStyle = o.wall; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.85 + 0.2 * PT.fbm(u, v, 6, 6, 3, o.seed || 3)); const R = PT.rng(o.seed || 3), cols = o.cols || 6, rows = o.rows || 8;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const x = (c + 0.25) * w / cols, y = (r + 0.2) * h / rows, ww = w / cols * 0.5, hh = h / rows * 0.6; g.fillStyle = R() < (o.lit || 0.3) ? '#ffd890' : o.glass || '#2a3448'; g.fillRect(x, y, ww, hh); g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(x, y + hh, ww, 4); } }; }
function snackTex(g, w, h) { g.fillStyle = '#10141c'; g.fillRect(0, 0, w, h); const R = PT.rng(77), rows = 6, cols = 5, C = ['#e8402a', '#f0c030', '#2a8ae8', '#38c070', '#e85aa8', '#8a5ae8', '#f08a2a', '#e8e8f0'];
  for (let r = 0; r < rows; r++) { const y = (r + 0.12) * h / rows, hh = h / rows * 0.7; for (let c = 0; c < cols; c++) { const x = (c + 0.12) * w / cols, ww = w / cols * 0.76, col = C[(r * 3 + c * 5 + (R() * 2 | 0)) % C.length];
    if (r >= 4) { g.fillStyle = col; g.fillRect(x + ww * 0.15, y, ww * 0.7, hh); g.fillStyle = 'rgba(255,255,255,0.45)'; g.fillRect(x + ww * 0.22, y + 4, 5, hh - 8); g.fillStyle = '#c8ccd4'; g.fillRect(x + ww * 0.15, y, ww * 0.7, 6); }
    else { g.fillStyle = col; g.beginPath(); g.roundRect(x, y, ww, hh, 8); g.fill(); g.fillStyle = 'rgba(255,255,255,0.8)'; g.beginPath(); g.ellipse(x + ww / 2, y + hh / 2, ww * 0.28, hh * 0.18, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(x + 6, y + 6, ww * 0.2, hh - 12); }
    g.strokeStyle = '#9aa0ac'; g.lineWidth = 3; g.beginPath(); for (let k = 0; k < 5; k++) { g.moveTo(x + k * ww / 4, y + hh + 6); g.lineTo(x + k * ww / 4 + 6, y + hh + 12); } g.stroke(); }
    g.fillStyle = '#5a6070'; g.fillRect(0, y + hh + 12, w, 6); } }

function materials() { const { toon, mkTex: T } = H, C = H.M, m = { ...C }, vc = C.vc, em = C.em;
  m.sand = vc({ map: T(512, 512, (g, w, h) => PT.stone(g, w, h, { base: '#d8b880', n: 24, seed: 3 })) }); m.stoneW = vc({ map: T(256, 256, (g, w, h) => { g.fillStyle = '#e0c898'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.86 + 0.16 * PT.fbm(u, v, 6, 6, 4, 9)); grain(g, w, h, 'rgba(120,90,50,0.5)', 900, 9, 0.5); }) });
  m.frieze = em(T(1024, 256, friezeTex), 0x2a2010); m.column = toon({ map: T(256, 512, columnTex), emissive: 0x1a1208 }); m.ceil = em(T(512, 512, ceilTex), 0x101830);
  m.bronze = vc({ emissive: 0x2a1404 }); m.bronzeP = em(T(512, 512, bronzeTex({})), 0x3a1e08); m.front = em(T(512, 640, bronzeTex({ panel: 1 })), 0x4a2a0a); m.front.emissiveIntensity = 0.9;
  m.inner = vc({ emissive: 0x1a1420 }); m.water = toon({ color: 0x3a9ae8, emissive: 0x0a3a7a, transparent: true, opacity: 0.55, depthWrite: false }); m.stream = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xa8e4ff).multiplyScalar(1.5), transparent: true, opacity: 0.9, fog: false });
  m.coin = toon({ color: 0xf4f8ff, emissive: 0xa8b0c0 }); m.gold = vc({ emissive: 0x4a3008 }); m.door = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffc860).multiplyScalar(1.5), fog: false });
  m.cloth = vc({ map: T(256, 256, (g, w, h) => PT.fabric(g, w, h, { base: '#c8402a', seed: 5 })) });
  // alex
  m.sea = toon({ map: T(512, 512, seaTex, [8, 8]), emissive: 0x0a2a4a }); m.skyAlex = new THREE.MeshBasicMaterial({ map: T(1024, 512, skyTex({ top: '#2a2a78', mid: '#c86a7a', hor: '#ffb070', sun: [0.7, 0.86], cloud: 'rgba(255,170,150,0.55)' })), fog: false });
  m.skyNight = new THREE.MeshBasicMaterial({ map: T(1024, 512, skyTex({ top: '#060a24', mid: '#1a2458', hor: '#4a4a8a', cloud: 'rgba(120,130,200,0.35)', seed: 8 })), fog: false });
  m.plaster = vc({ emissive: 0x141008 }); m.wood = vc({ map: T(512, 512, (g, w, h) => PT.planks(g, w, h, { base: '#8a5a34', n: 8, seed: 51 })) });
  m.papyrus = em(T(1024, 768, papyrusTex), 0x3a3020); m.papyrus.emissiveIntensity = 0.55; m.scrolls = vc({ emissive: 0x2a2010 }); m.fire = m.flame;
  // london
  m.brick = vc({ map: T(512, 512, (g, w, h) => PT.brick(g, w, h, { base: '#8a3a2a', rows: 18, cols: 6, seed: 7 })) }); m.iron = vc({ emissive: 0x06080a }); m.platform = vc({ map: T(512, 512, (g, w, h) => PT.stone(g, w, h, { base: '#8a8a88', n: 12, seed: 15 })) });
  m.pcFront = em(T(256, 640, signTex(['POST', 'CARDS', '✉'], { bg: '#1e4a36', cols: ['#f0c850', '#f0c850', '#f4eee0'], rim: '#f0c850' })), 0x203020); m.pcFront.emissiveIntensity = 0.8;
  m.poster1 = em(T(256, 384, posterTex(['EXCURSION', 'TO THE', 'SEASIDE'], '#f0e0b8', '#8a2a1a')), 0x302818); m.poster2 = em(T(256, 384, posterTex(['GRAND', 'CONCERT', 'TONIGHT'], '#2a3a6a', '#f0d070')), 0x202030);
  m.clock = em(T(256, 256, (g, w, h) => { g.fillStyle = '#f4eee0'; g.beginPath(); g.arc(w / 2, h / 2, w * 0.47, 0, TAU); g.fill(); g.lineWidth = 10; g.strokeStyle = '#1a1a20'; g.stroke(); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; g.fillStyle = '#1a1a20'; g.fillRect(w / 2 + Math.cos(a) * w * 0.38 - 4, h / 2 + Math.sin(a) * h * 0.38 - 4, 8, 8); } g.lineWidth = 8; g.beginPath(); g.moveTo(w / 2, h / 2); g.lineTo(w / 2, h * 0.2); g.moveTo(w / 2, h / 2); g.lineTo(w * 0.7, h * 0.55); g.stroke(); }), 0x303030);
  m.card = em(T(256, 160, signTex(['GREETINGS', 'FROM LONDON'], { bg: '#f6efdc', cols: ['#2a3a6a', '#a8281a'], rim: '#a8281a' })), 0x303030); m.card.side = THREE.DoubleSide;
  m.lampGlass2 = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffd890).multiplyScalar(1.8), fog: false });
  // nyc
  m.deck = vc({ map: T(512, 512, (g, w, h) => PT.planks(g, w, h, { base: '#7a5a3a', n: 10, seed: 41 })) }); m.brown = vc({ map: T(512, 512, windowsTex({ wall: '#7a4a32', cols: 5, rows: 6, lit: 0.25, seed: 4 })) }); m.brown2 = vc({ map: T(512, 512, windowsTex({ wall: '#a86a48', cols: 4, rows: 6, lit: 0.2, seed: 6 })) });
  m.gumFront = em(T(256, 384, (g, w, h) => { g.fillStyle = '#6a3a1e'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.85 + 0.2 * PT.fbm(u, v, 3, 12, 3, 4)); g.fillStyle = '#f2e6c8'; g.fillRect(w * 0.1, h * 0.06, w * 0.8, h * 0.2); txt(g, 'GUM', w / 2, h * 0.16, w * 0.7, h * 0.15, { col: '#a8281a', font: SERIF });
    g.fillStyle = '#3a4a5a'; g.fillRect(w * 0.15, h * 0.32, w * 0.7, h * 0.4); for (let i = 0; i < 9; i++) { g.fillStyle = ['#f06aa0', '#f0e0a0', '#f06aa0'][i % 3]; g.fillRect(w * 0.2, h * (0.34 + i * 0.042), w * 0.6, h * 0.032); } g.fillStyle = 'rgba(255,255,255,0.3)'; g.fillRect(w * 0.18, h * 0.33, w * 0.1, h * 0.38);
    g.fillStyle = '#e8c860'; g.fillRect(w * 0.4, h * 0.78, w * 0.2, h * 0.04); g.strokeStyle = '#e8c860'; g.lineWidth = 6; g.strokeRect(w * 0.08, h * 0.04, w * 0.84, h * 0.92); }), 0x3a2010); m.gumFront.emissiveIntensity = 0.8;
  m.train = vc({ emissive: 0x0a1008 }); m.trainWin = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffd890).multiplyScalar(1.3), fog: false }); m.gum = toon({ color: 0xf07aa8, emissive: 0x4a1028 });
  m.skyNY = new THREE.MeshBasicMaterial({ map: T(1024, 512, skyTex({ top: '#3a5aa8', mid: '#e8a890', hor: '#ffd8a0', sun: [0.25, 0.9], cloud: 'rgba(255,220,200,0.6)', seed: 3 })), fog: false });
  // modern
  m.snack = new THREE.MeshBasicMaterial({ map: T(512, 768, snackTex), fog: false }); m.snack.color.setScalar(1.15); m.vmBody = vc({ emissive: 0x0a0a14 }); m.neon = new THREE.MeshBasicMaterial({ color: new THREE.Color(0x40d0ff).multiplyScalar(1.6), fog: false }); m.neon2 = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xff40b0).multiplyScalar(1.5), fog: false });
  m.tile = vc({ map: T(512, 512, (g, w, h) => { g.fillStyle = '#1a1c28'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2a2e40'; g.lineWidth = 4; for (let x = 0; x <= w; x += w / 4) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); g.beginPath(); g.moveTo(0, x); g.lineTo(w, x); g.stroke(); } }), emissive: 0x05060a });
  return m; }

// ================================================================= TEMPLE + HERO'S MACHINE
function buildMachine(root) { const K = new Kit(), mk = {};
  // plinth (with a ledge on the right for the basin) and the bronze box
  K.box(M.stoneW, -0.5, 0.82, 0, 0.55, -0.42, 0.42, 0xe8d0a0, 0.03); K.box(M.stoneW, -0.56, 0.88, 0, 0.1, -0.48, 0.48, 0xc8b080, 0.02);
  K.box(M.bronze, -0.36, 0.36, 0.55, 0.6, -0.3, 0.3, 0x8a5420, 0.01); K.box(M.bronze, -0.36, 0.36, 1.74, 1.78, -0.3, 0.3, 0xb87a34, 0.01); // floor + roof plates
  K.box(M.bronzeP, -0.36, 0.36, 0.6, 1.74, -0.3, -0.27, 0xffffff, 0.005); for (const s of [-1, 1]) K.box(M.bronzeP, s * 0.36 - 0.015, s * 0.36 + 0.015, 0.6, 1.74, -0.3, 0.3, 0xffffff, 0.005);
  for (const y of [0.6, 1.74]) K.box(M.gold, -0.39, 0.39, y - 0.025, y + 0.025, -0.33, 0.33, 0xe0a848, 0.01); // gold bands
  for (const [x, z] of [[-0.34, -0.28], [0.34, -0.28], [-0.34, 0.28], [0.34, 0.28]]) K.put(M.gold, sph(0.035, 8, 6), x, 1.8, z, 0, 0, 0, 1, 1, 1, 0xf0c060); // finials
  K.put(M.gold, new THREE.ConeGeometry(0.06, 0.12, 12), 0, 1.86, 0, 0, 0, 0, 1, 1, 1, 0xf0c060);
  // slot: a raised lip on the roof
  K.box(M.gold, MACH.SLOT[0] - 0.07, MACH.SLOT[0] + 0.07, 1.78, 1.81, -0.04, 0.04, 0xf0c060, 0.008); K.box(M.inner, MACH.SLOT[0] - 0.05, MACH.SLOT[0] + 0.05, 1.805, 1.812, -0.01, 0.01, 0x100804, 0.001);
  // spout through the right wall, curving down (a lion-ish bronze mouth)
  K.beam(M.bronze, [0.15, 0.95, 0], [0.15, 0.9, 0], 0.03, 0xa86a2a, true, 10); K.beam(M.bronze, [0.15, 0.9, 0], [0.47, 0.9, 0], 0.028, 0xb87a34, true, 10); K.beam(M.bronze, [0.47, 0.9, 0], [0.53, 0.88, 0], 0.032, 0xd09a48, true, 10);
  K.put(M.gold, sph(0.05, 10, 8), 0.4, 0.9, 0, 0, 0, 0, 1.2, 1, 1, 0xe0a848);
  // basin on its stand
  K.put(M.bronze, cyl(0.15, 0.09, 0.08, 20), MACH.BASIN[0], MACH.BASIN[1], MACH.BASIN[2], 0, 0, 0, 1, 1, 1, 0xc88a3a); K.put(M.gold, new THREE.TorusGeometry(0.15, 0.012, 6, 24), MACH.BASIN[0], MACH.BASIN[1] + 0.04, MACH.BASIN[2], Math.PI / 2, 0, 0, 1, 1, 1, 0xf0c060);
  // interior (seen in the cutaway): dark inner back, tank (open front), coin box, lever post
  K.box(M.inner, -0.34, 0.34, 0.61, 1.73, -0.27, -0.25, 0x3a3448, 0.002);
  K.box(M.bronze, 0.0, 0.3, 0.92, 0.95, -0.22, 0.18, 0x7a4a1c, 0.004); K.box(M.bronze, 0.0, 0.02, 0.92, 1.4, -0.22, 0.18, 0x8a5424, 0.004); K.box(M.bronze, 0.28, 0.3, 0.92, 1.4, -0.22, 0.18, 0x8a5424, 0.004); K.box(M.bronze, 0.0, 0.3, 0.92, 1.4, -0.22, -0.2, 0x6a3e18, 0.004);
  K.box(M.bronze, -0.33, -0.08, 0.61, 0.66, -0.2, 0.16, 0x6a3e18, 0.004); for (const x of [-0.33, -0.08]) K.box(M.bronze, x - 0.01, x + 0.01, 0.61, 0.8, -0.2, 0.16, 0x8a5424, 0.004);
  K.beam(M.iron, [MACH.PIV[0], 1.4, -0.12], [MACH.PIV[0], MACH.PIV[1], -0.12], 0.025, 0x3a3a40); K.put(M.gold, cyl(0.018, 0.018, 0.16, 10), MACH.PIV[0], MACH.PIV[1], -0.05, Math.PI / 2, 0, 0, 1, 1, 1, 0xf0c060);
  K.build(root);
  // coins already in the box (a few)
  { const KC = new Kit(); for (let i = 0; i < 7; i++) KC.put(M.coin, cyl(0.032, 0.032, 0.006, 16), -0.28 + i * 0.03, 0.665 + (i % 2) * 0.006, -0.08 + (i % 3) * 0.06, 0.2 * (i % 3), i, 0.1, 1, 1, 1, 0xe8ecf2); KC.build(root); }
  mk.water = mesh(root, new THREE.BoxGeometry(0.26, 0.36, 0.38), M.water, 0.15, 1.13, -0.02, 0, 0, 0, false); nond(mk.water);
  // lever (pivots on z): bar + pan + counter tab
  mk.lever = new THREE.Group(); mk.lever.position.set(...MACH.PIV); root.add(mk.lever); { const KL = new Kit(); KL.box(M.gold, -0.22, 0.2, -0.012, 0.012, -0.03, 0.03, 0xe8b050, 0.005); KL.put(M.gold, cyl(0.075, 0.07, 0.012, 20), MACH.PAN, 0.018, 0, 0, 0, 0, 1, 1, 1, 0xf0c060); KL.put(M.gold, new THREE.TorusGeometry(0.074, 0.008, 6, 24), MACH.PAN, 0.026, 0, Math.PI / 2, 0, 0, 1, 1, 1, 0xffd880); KL.build(mk.lever); }
  // rod + conical plug (moves vertically)
  mk.rod = new THREE.Group(); root.add(mk.rod); { const KR = new Kit(); KR.beam(M.iron, [MACH.ROD + MACH.PIV[0], MACH.PLUG + 0.03, 0], [MACH.ROD + MACH.PIV[0], MACH.PIV[1], 0], 0.012, 0x4a4a52, true, 8); KR.put(M.gold, new THREE.ConeGeometry(0.035, 0.06, 14), MACH.ROD + MACH.PIV[0], MACH.PLUG, 0, Math.PI, 0, 0, 1, 1, 1, 0xf0c060); KR.build(mk.rod); }
  mk.front = mesh(root, plane(0.72, 1.14), M.front, 0, 1.17, 0.301, 0, 0, 0, true);
  mk.coin = mesh(root, cyl(0.04, 0.04, 0.008, 24), M.coin, 0, 0, 0, 0, 0, 0, false); mk.coin.visible = false;
  // water stream (a unit cylinder scaled between head and tail) + splash drops + ripple
  mk.stream = nond(mesh(root, cyl(0.02, 0.026, 1, 12, true), M.stream, 0, 0, 0, 0, 0, 0, false)); mk.stream.visible = false;
  mk.drops = Array.from({ length: 8 }, () => { const d = nond(mesh(root, sph(0.007, 6, 4), M.stream, 0, 0, 0, 0, 0, 0, false)); d.visible = false; return d; });
  mk.pool = mesh(root, cyl(0.13, 0.13, 0.01, 24), M.water, MACH.BASIN[0], MACH.BASIN[1] + 0.02, MACH.BASIN[2], 0, 0, 0, false); nond(mk.pool);
  mk.inGlow = glowAt(root, [0.0, 1.2, 0.0], 1.2, '#ffd8a0', 0);
  return mk;
}
function buildTemple(root) { const R = PT.rng(60), K = new Kit(), X = 6, ZB = -8, HT = 5.2;
  K.box(M.sand, -X, X, -0.1, 0, ZB, 6, 0xffffff, 0.01); K.box(M.stoneW, -X, X, 0, HT, ZB - 0.3, ZB, 0xe0c898, 0.02);
  for (const s of [-1, 1]) K.box(M.stoneW, s > 0 ? X : -X - 0.3, s > 0 ? X + 0.3 : -X, 0, HT, ZB, 6, 0xd8c090, 0.02);
  // a strip of floor runner (red cloth) from the camera to the machine
  K.box(M.cloth, -0.7, 0.7, 0, 0.008, 0.5, 6, 0xffffff, 0.002);
  // columns: shaft + lotus capital + abacus, two rows
  const cols = []; for (const x of [-2.8, 2.8]) for (const z of [-6.2, -3.6, -1.0, 1.6, 4.2]) cols.push([x, z]);
  K.build(root);
  for (const [x, z] of cols) { mesh(root, cyl(0.38, 0.42, 4.0, 20), M.column, x, 2.0, z, 0, 0, 0, true).receiveShadow = true; }
  const KC = new Kit(); for (const [x, z] of cols) { KC.put(M.gold, cyl(0.62, 0.38, 0.55, 16), x, 4.27, z, 0, 0, 0, 1, 1, 1, 0x3a9a6a); KC.box(M.stoneW, x - 0.6, x + 0.6, 4.55, 4.8, z - 0.6, z + 0.6, 0xe0c898, 0.02); KC.put(M.stoneW, cyl(0.5, 0.5, 0.12, 16), x, 0.06, z, 0, 0, 0, 1, 1, 1, 0xe8d4a8); }
  for (const x of [-2.8, 2.8]) KC.box(M.stoneW, x - 0.45, x + 0.45, 4.8, 5.2, ZB, 6, 0xd0b888, 0.02); KC.build(root);
  const ce = mesh(root, planeUV(2 * X, 14, 2, 2.4), M.ceil, 0, HT - 0.01, -1, Math.PI / 2, 0, 0, false); ce.receiveShadow = false;
  for (const s of [-1, 1]) mesh(root, planeUV(14, 0.9, 6, 1), M.frieze, s * (X - 0.01), 3.9, -1, 0, -s * Math.PI / 2, 0, false);
  mesh(root, planeUV(2 * X, 0.9, 5, 1), M.frieze, 0, 3.9, ZB + 0.01, 0, 0, 0, false);
  // sanctuary doorway in the back wall: pylon frame + golden light
  const KD = new Kit(); KD.box(M.stoneW, -1.6, -1.0, 0, 3.6, ZB, ZB + 0.3, 0xe8d0a0, 0.02); KD.box(M.stoneW, 1.0, 1.6, 0, 3.6, ZB, ZB + 0.3, 0xe8d0a0, 0.02); KD.box(M.stoneW, -1.8, 1.8, 3.6, 4.2, ZB, ZB + 0.35, 0xe8d0a0, 0.02); KD.box(M.gold, -1.8, 1.8, 3.62, 3.7, ZB + 0.35, ZB + 0.38, 0xe0a848, 0.01);
  // braziers (tripod + bowl) either side of the machine, and a far pair by the door
  const BR = [[-1.15, -0.6], [1.6, -0.9], [-1.9, -6.2], [1.9, -6.2]]; for (const [x, z] of BR) { for (let k = 0; k < 3; k++) { const a = k / 3 * TAU; KD.beam(M.bronze, [x + Math.cos(a) * 0.22, 0, z + Math.sin(a) * 0.22], [x, 0.9, z], 0.025, 0x8a5424); } KD.put(M.bronze, cyl(0.26, 0.14, 0.18, 16), x, 0.98, z, 0, 0, 0, 1, 1, 1, 0xb87a34); KD.put(M.coal, sph(0.2, 10, 6), x, 1.05, z, 0, 0, 0, 1, 0.35, 1, 0x3a1a10); }
  // offering table + jars along the left wall
  KD.box(M.stoneW, -5.4, -4.2, 0, 0.8, -4.5, -2.5, 0xe0c898, 0.02); for (let i = 0; i < 5; i++) KD.put(M.bronze, lumpGeo(i + 5, 1, 0.15), -4.8, 0.95, -4.2 + i * 0.4, 0, i, 0, 0.12, 0.17, 0.12, [0xc8603a, 0x2f5fa8, 0xd8a030][i % 3]);
  KD.build(root);
  const door = mesh(root, plane(2.0, 3.6), M.door, 0, 1.8, ZB + 0.05, 0, 0, 0, false); nond(door);
  const flames = BR.map(([x, z]) => nond(mesh(root, plane(0.42, 0.62), M.flame, x, 1.32, z, 0, 0, 0, false)));
  const fglows = BR.map(([x, z]) => glowAt(root, [x, 1.3, z], 1.6, '#ffb060', 0.55));
  const dglow = glowAt(root, [0, 1.8, ZB + 0.4], 5.0, '#ffd080', 0.45);
  const shafts = [shaftAt(root, [-1.4, 2.6, -3.2], 1.2, 6.0, 0.35, 0.42, 0.2, 0xffe0a8), shaftAt(root, [1.6, 2.6, -1.0], 1.1, 6.0, -0.3, 0.42, 0.16, 0xffe0a8)];
  const smoke = motes(root, 90, [-3, 3, 0.4, 4.5, -7, 2], 61, 0.014);
  const mk = buildMachine(root);
  return { mk, flames, fglows, dglow, shafts, smoke, door };
}

// ================================================================= ALEXANDRIA (Hero's workshop over the harbour)
function buildAlex(root) { const R = PT.rng(62), K = new Kit(), X = 5;
  K.box(M.sand, -X, X, -0.1, 0, -3.2, 4, 0xf0dcb0, 0.01); K.box(M.plaster, -X, X, 4.2, 4.5, -3.2, 4, 0xe8dcc0, 0.02);
  for (const x of [-4.2, -1.4, 1.4, 4.2]) { K.put(M.plaster, cyl(0.22, 0.26, 4.2, 16), x, 2.1, -3.0, 0, 0, 0, 1, 1, 1, 0xf2e4c4); K.box(M.plaster, x - 0.34, x + 0.34, 4.0, 4.2, -3.34, -2.66, 0xf2e4c4, 0.02); K.put(M.plaster, cyl(0.32, 0.32, 0.1, 16), x, 0.05, -3.0, 0, 0, 0, 1, 1, 1, 0xf2e4c4); }
  K.box(M.plaster, -X, X, 0, 0.75, -3.15, -2.9, 0xe8d8b0, 0.02); // parapet
  for (const s of [-1, 1]) K.box(M.plaster, s > 0 ? X : -X - 0.25, s > 0 ? X + 0.25 : -X, 0, 4.2, -3.2, 4, 0xe8d8b8, 0.02);
  // shelves of scrolls on the left wall
  K.box(M.wood, -X + 0.05, -X + 0.55, 0, 2.6, -2.2, 0.8, 0x6a4428, 0.02); for (const y of [0.4, 1.0, 1.6, 2.2]) { K.box(M.wood, -X + 0.05, -X + 0.55, y, y + 0.04, -2.2, 0.8, 0x5a3a20, 0.01); for (let i = 0; i < 8; i++) K.put(M.scrolls, cyl(0.07, 0.07, 0.42, 10), -X + 0.3, y + 0.12 + (i % 2) * 0.1, -2.0 + i * 0.36, Math.PI / 2, 0, 0, 1, 1, 1, [0xe8d6a4, 0xd8c08a, 0xf0e0b8][i % 3]); }
  // workbench
  const BX = 0.2, BZ = -0.6, BY = 0.9; K.box(M.wood, BX - 1.3, BX + 1.3, BY - 0.07, BY, BZ - 0.55, BZ + 0.55, 0x8a5a34, 0.02); for (const [x, z] of [[-1.2, -0.48], [1.2, -0.48], [-1.2, 0.48], [1.2, 0.48]]) K.box(M.wood, BX + x - 0.05, BX + x + 0.05, 0, BY - 0.07, BZ + z - 0.05, BZ + z + 0.05, 0x5a3a20, 0.01);
  // aeolipile: cauldron on legs, two pipes up, the sphere with bent nozzles
  const AX = BX - 0.85, AZ = BZ - 0.15; K.put(M.bronze, cyl(0.14, 0.1, 0.16, 16), AX, BY + 0.1, AZ, 0, 0, 0, 1, 1, 1, 0x9a6024); for (const s of [-1, 1]) K.beam(M.bronze, [AX + s * 0.08, BY + 0.18, AZ], [AX + s * 0.08, BY + 0.42, AZ], 0.014, 0xb87a34, true, 8);
  K.put(M.bronze, sph(0.1, 16, 12), AX, BY + 0.42, AZ, 0, 0, 0, 1, 1, 1, 0xd09a48); for (const s of [-1, 1]) { K.beam(M.bronze, [AX, BY + 0.42, AZ + s * 0.09], [AX, BY + 0.42, AZ + s * 0.16], 0.01, 0xb87a34, true, 6); K.beam(M.bronze, [AX, BY + 0.42, AZ + s * 0.16], [AX + s * 0.06, BY + 0.42, AZ + s * 0.16], 0.01, 0xb87a34, true, 6); }
  // gears, a small bronze model of the machine, oil lamps, ink pot, reed pens
  for (const [x, z, r] of [[0.55, -0.85, 0.13], [0.78, -0.75, 0.09], [0.95, -0.9, 0.06]]) { K.put(M.bronze, cyl(r, r, 0.03, 18), BX + x, BY + 0.015, BZ + z + 0.55, 0, 0, 0, 1, 1, 1, 0xc88a3a); for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; K.box(M.bronze, BX + x + Math.cos(a) * r - 0.012, BX + x + Math.cos(a) * r + 0.012, BY, BY + 0.03, BZ + z + 0.55 + Math.sin(a) * r - 0.012, BZ + z + 0.55 + Math.sin(a) * r + 0.012, 0xc88a3a, 0.002); } }
  K.box(M.bronzeP, BX + 0.75, BX + 1.0, BY, BY + 0.34, BZ - 0.38, BZ - 0.18, 0xffffff, 0.01); K.box(M.gold, BX + 0.73, BX + 1.02, BY + 0.34, BY + 0.36, BZ - 0.4, BZ - 0.16, 0xf0c060, 0.004);
  const LAMPS = [[BX - 1.1, BZ + 0.35], [BX + 1.15, BZ + 0.35]]; for (const [x, z] of LAMPS) K.put(M.bronze, sph(0.07, 12, 8), x, BY + 0.03, z, 0, 0, 0, 1.4, 0.5, 1, 0xd09a48);
  K.put(M.iron, cyl(0.04, 0.045, 0.07, 10), BX - 0.35, BY + 0.035, BZ - 0.4, 0, 0, 0, 1, 1, 1, 0x1a1a24); for (let i = 0; i < 3; i++) K.beam(M.wood, [BX - 0.55 + i * 0.05, BY + 0.01, BZ - 0.35], [BX - 0.75 + i * 0.05, BY + 0.01, BZ - 0.05], 0.006, 0xc8a060);
  // the open papyrus on the bench (+ its two rolls)
  K.put(M.scrolls, cyl(0.03, 0.03, 0.66, 12), BX - 0.05, BY + 0.03, BZ + 0.15, 0, 0, Math.PI / 2, 1, 1, 1, 0xe0cc98); K.put(M.scrolls, cyl(0.03, 0.03, 0.66, 12), BX - 0.05, BY + 0.03, BZ + 0.79, 0, 0, Math.PI / 2, 1, 1, 1, 0xe0cc98);
  // harbour: sea, breakwater, city blocks on the shore, ships, the Pharos
  K.build(root);
  const sea = mesh(root, planeUV(900, 500, 1, 1), M.sea, 0, -6, -250, -Math.PI / 2, 0, 0, false); sea.receiveShadow = false;
  const KH = new Kit(); for (let i = 0; i < 40; i++) { const x = -160 + i * 8 + R() * 3, z = -40 - R() * 30, w = 4 + R() * 5, hh = 3 + R() * 8; if (x > 20 && x < 70) continue; KH.box(M.plaster, x - w / 2, x + w / 2, -6, -6 + hh, z - w / 2, z + w / 2, [0xf4ecd8, 0xe8d4a8, 0xf0dcc0, 0xd8b890][i % 4], 0.05); }
  KH.box(M.stoneW, 18, 90, -6.5, -4.8, -62, -58, 0xd8c8a0, 0.1);
  // Pharos: square base, octagonal middle, round top with the fire (scaled to read at ~80 m)
  const PX = 70, PZ = -150; KH.box(M.plaster, PX - 7, PX + 7, -6, 26, PZ - 7, PZ + 7, 0xf4ecd8, 0.1); KH.box(M.plaster, PX - 8, PX + 8, -6, -2, PZ - 8, PZ + 8, 0xe8dcc0, 0.1);
  KH.put(M.plaster, cyl(4.6, 5.2, 14, 8), PX, 33, PZ, 0, 0, 0, 1, 1, 1, 0xf4ecd8); KH.put(M.plaster, cyl(3.0, 3.2, 7, 16), PX, 43.5, PZ, 0, 0, 0, 1, 1, 1, 0xf4ecd8); KH.put(M.gold, cyl(1.2, 2.6, 2.5, 16), PX, 48, PZ, 0, 0, 0, 1, 1, 1, 0xe0a848);
  for (let k = 0; k < 4; k++) { const z = PZ + 7.05; KH.box(M.iron, PX - 4 + k * 2.6, PX - 3 + k * 2.6, 4 + (k % 2) * 8, 6 + (k % 2) * 8, z, z + 0.1, 0x2a2430, 0.02); }
  // ships with sails
  for (const [x, z, r] of [[-40, -80, 0.3], [10, -110, -0.2], [-90, -60, 0.1]]) { KH.at(x, -6, z, r, () => { KH.box(M.wood, -4, 4, 0, 1.4, -1.2, 1.2, 0x6a4428, 0.3); KH.beam(M.wood, [0, 1.4, 0], [0, 9, 0], 0.18, 0x5a3a20); KH.box(M.plaster, -3, 3, 3.5, 8.5, -0.08, 0.08, 0xf4ecd8, 0.05); }); }
  KH.build(root);
  const sky = mesh(root, plane(1400, 500), M.skyAlex, 0, 150, -400, 0, 0, 0, false); nond(sky);
  const fire = nond(mesh(root, plane(7, 10), M.flame, PX, 53, PZ, 0, 0, 0, false)); const fireG = glowAt(root, [PX, 52, PZ + 1], 44, '#ffb050', 0.75);
  const papyrus = mesh(root, plane(0.62, 0.62), M.papyrus, BX - 0.05, BY + 0.012, BZ + 0.47, -Math.PI / 2, 0, 0, false); papyrus.receiveShadow = true;
  const lampF = LAMPS.map(([x, z]) => nond(mesh(root, plane(0.08, 0.14), M.flame, x + 0.08, BY + 0.11, z, 0, 0, 0, false))); const lampG = LAMPS.map(([x, z]) => glowAt(root, [x + 0.08, BY + 0.1, z], 0.7, '#ffb060', 0.5));
  const steam = motes(root, 30, [AX - 0.3, AX + 0.3, BY + 0.4, BY + 1.2, AZ - 0.3, AZ + 0.3], 81, 0.01);
  const dust = motes(root, 60, [-3, 3, 0.4, 3.6, -2.6, 2], 83, 0.01);
  return { sky, fire, fireG, papyrus, lampF, lampG, steam, dust, BX, BY, BZ, AX, AZ };
}

// ================================================================= LONDON 1880s platform
function buildLondon(root) { const R = PT.rng(1883), K = new Kit(), X = 7, ZB = -2.5;
  K.box(M.platform, -X, X, -0.1, 0, ZB, 2.2, 0xffffff, 0.01); K.box(M.stoneW, -X, X, -0.05, 0.02, 2.0, 2.3, 0xf0e8d0, 0.01); // platform + white edge
  K.box(M.platform, -X, X, -1.2, -1.1, 2.3, 7, 0x6a6460, 0.01); for (const z of [3.6, 5.0]) K.box(M.iron, -X, X, -1.1, -1.0, z - 0.05, z + 0.05, 0x8a8a90, 0.01); // tracks below
  K.box(M.brick, -X, X, 0, 4.6, ZB - 0.3, ZB, 0xffffff, 0.02); K.box(M.stoneW, -X, X, 0, 0.5, ZB, ZB + 0.06, 0xb8a888, 0.01);
  // iron columns with brackets + canopy
  for (const x of [-4.5, 0.0 + 2.2, 6.2]) { K.put(M.iron, cyl(0.08, 0.1, 3.6, 12), x, 1.8, 1.2, 0, 0, 0, 1, 1, 1, 0x2a4a3a); K.put(M.iron, cyl(0.16, 0.16, 0.2, 12), x, 0.1, 1.2, 0, 0, 0, 1, 1, 1, 0x2a4a3a); K.beam(M.iron, [x, 3.0, 1.2], [x, 3.6, 0.4], 0.05, 0x2a4a3a); K.beam(M.iron, [x, 3.0, 1.2], [x, 3.6, 2.0], 0.05, 0x2a4a3a); }
  K.box(M.wood, -X, X, 3.6, 3.7, ZB, 2.6, 0x5a4030, 0.02); for (let x = -X; x < X; x += 0.3) K.box(M.wood, x, x + 0.18, 3.42, 3.6, 2.5, 2.56, 0xe8e0c8, 0.005); // canopy + valance
  // the postcard machine: plinth, cabinet, crest, drawer, slot
  const PX = -0.6, PZ = ZB + 0.35; K.box(M.iron, PX - 0.36, PX + 0.36, 0, 0.2, PZ - 0.26, PZ + 0.26, 0x1e3a2a, 0.02); K.box(M.iron, PX - 0.3, PX + 0.3, 0.2, 1.75, PZ - 0.22, PZ + 0.22, 0x1e4a36, 0.03);
  K.box(M.gold, PX - 0.33, PX + 0.33, 1.75, 1.82, PZ - 0.25, PZ + 0.25, 0xd8b050, 0.01); K.put(M.iron, sph(0.18, 14, 8), PX, 1.86, PZ, 0, 0, 0, 1.4, 0.6, 1, 0x1e4a36); K.put(M.gold, sph(0.05, 8, 6), PX, 1.98, PZ, 0, 0, 0, 1, 1, 1, 0xf0c860);
  K.box(M.gold, PX - 0.06, PX + 0.06, 1.38, 1.4, PZ + 0.22, PZ + 0.24, 0xf0c860, 0.004); K.box(M.iron, PX - 0.18, PX + 0.18, 0.55, 0.68, PZ + 0.2, PZ + 0.26, 0x10241a, 0.01); K.box(M.gold, PX - 0.05, PX + 0.05, 0.6, 0.63, PZ + 0.26, PZ + 0.28, 0xf0c860, 0.004);
  // gas lamps on the wall, benches, a luggage trolley
  const GL = [[-3.2, 2.6], [3.4, 2.6]]; for (const [x, y] of GL) { K.beam(M.iron, [x, y - 0.2, ZB], [x, y - 0.2, ZB + 0.4], 0.03, 0x1a1a20); K.put(M.iron, cyl(0.12, 0.08, 0.26, 6), x, y, ZB + 0.45, 0, 0, 0, 1, 1, 1, 0x1a1a20); }
  for (const x of [-4.2, 3.2]) { K.box(M.wood, x - 0.8, x + 0.8, 0.42, 0.48, ZB + 0.15, ZB + 0.55, 0x8a5a34, 0.01); K.box(M.wood, x - 0.8, x + 0.8, 0.5, 0.9, ZB + 0.12, ZB + 0.16, 0x8a5a34, 0.01); for (const s of [-1, 1]) K.box(M.iron, x + s * 0.7 - 0.03, x + s * 0.7 + 0.03, 0, 0.48, ZB + 0.15, ZB + 0.55, 0x1a1a20, 0.01); }
  K.box(M.wood, 4.8, 5.8, 0.3, 0.38, 0.0, 0.6, 0x7a5434, 0.01); for (const [x, z] of [[4.9, 0.05], [5.7, 0.55]]) K.put(M.iron, cyl(0.15, 0.15, 0.04, 12), x, 0.15, z, Math.PI / 2, 0, 0, 1, 1, 1, 0x1a1a20); K.box(M.wood, 4.95, 5.5, 0.38, 0.7, 0.1, 0.5, 0x6a3a24, 0.02);
  // a standing train at the far side (green coaches with lit windows)
  for (let i = 0; i < 3; i++) { const x0 = -6 + i * 4.6; K.box(M.train, x0, x0 + 4.4, -1.0, 1.9, 3.8, 6.0, 0x2a5a3a, 0.08); K.box(M.train, x0 - 0.1, x0 + 4.5, 1.9, 2.1, 3.7, 6.1, 0x3a3030, 0.08); }
  K.build(root);
  for (let i = 0; i < 3; i++) for (let k = 0; k < 5; k++) mesh(root, plane(0.5, 0.6), M.trainWin, -5.4 + i * 4.6 + k * 0.82, 0.95, 3.79, 0, Math.PI, 0, false);
  mesh(root, plane(0.5, 1.3), M.pcFront, PX, 1.05, PZ + 0.225, 0, 0, 0, false);
  mesh(root, plane(0.9, 1.3), M.poster1, -2.2, 1.9, ZB + 0.02, 0, 0, 0, false); mesh(root, plane(0.9, 1.3), M.poster2, 1.0, 1.9, ZB + 0.02, 0, 0, 0, false);
  mesh(root, new THREE.CircleGeometry(0.4, 32), M.clock, 2.2, 3.05, 1.08, 0, 0, 0, false);
  const lampG = GL.map(([x, y]) => glowAt(root, [x, y, ZB + 0.5], 1.4, '#ffc870', 0.6)); GL.forEach(([x, y]) => mesh(root, sph(0.07, 8, 6), M.lampGlass2, x, y, ZB + 0.45, 0, 0, 0, false));
  const card = mesh(root, plane(0.24, 0.15), M.card, PX, 0.6, PZ + 0.27, -0.2, 0, 0, false); card.visible = false;
  const steam = motes(root, 70, [-6, 6, 0.2, 3.4, 1.0, 5], 91, 0.03);
  return { lampG, card, steam, PX, PZ };
}

// ================================================================= NEW YORK 1888 elevated platform
function buildNYC(root) { const R = PT.rng(1888), K = new Kit(), X = 8;
  K.box(M.deck, -X, X, -0.12, 0, -1.6, 2.4, 0xffffff, 0.01); K.box(M.iron, -X, X, -0.5, -0.12, -1.6, 2.4, 0x3a3a44, 0.02);
  // railing on the front side (camera side +z) kept low; the track runs behind the platform at z -2.8
  for (let x = -X; x <= X; x += 1.2) K.beam(M.iron, [x, 0, -1.55], [x, 0.9, -1.55], 0.03, 0x2a3a2a); K.beam(M.iron, [-X, 0.9, -1.55], [X, 0.9, -1.55], 0.03, 0x2a3a2a);
  K.box(M.iron, -X * 2, X * 2, -0.35, -0.1, -4.2, -1.7, 0x2a2a30, 0.01); for (const z of [-3.3, -2.5]) K.box(M.iron, -X * 2, X * 2, -0.1, -0.02, z - 0.04, z + 0.04, 0x8a8a90, 0.005);
  // lattice girders below + columns down to the street
  for (let x = -X * 2; x <= X * 2; x += 4) { K.box(M.iron, x - 0.15, x + 0.15, -9, -0.4, -3.2, -2.9, 0x2a3a2a, 0.02); K.box(M.iron, x - 0.15, x + 0.15, -9, -0.4, 1.9, 2.2, 0x2a3a2a, 0.02); }
  for (let x = -X * 2; x < X * 2; x += 0.8) K.beam(M.iron, [x, -1.2, 2.25], [x + 0.8, -0.4, 2.25], 0.04, 0x2a3a2a);
  // canopy on columns (ornate brackets)
  for (const x of [-5, -1, 3, 7]) { K.put(M.iron, cyl(0.07, 0.09, 3.2, 10), x, 1.6, 1.6, 0, 0, 0, 1, 1, 1, 0x2a4a3a); K.beam(M.iron, [x, 2.6, 1.6], [x, 3.2, 0.6], 0.04, 0x2a4a3a); K.beam(M.iron, [x, 2.6, 1.6], [x, 3.2, 2.4], 0.04, 0x2a4a3a); }
  K.put(M.wood, new THREE.BoxGeometry(2 * X, 0.08, 2.6), 0, 3.25, 1.2, 0.12, 0, 0, 1, 1, 1, 0x6a4a32);
  // station house + benches + a sign post
  K.box(M.wood, 4.5, 8, 0, 2.8, 0.8, 2.4, 0x8a6a4a, 0.02); K.box(M.wood, 4.4, 8.1, 2.8, 3.0, 0.7, 2.5, 0x5a3a24, 0.02); for (const x of [5.2, 6.6]) K.box(M.train, x - 0.3, x + 0.3, 1.1, 2.0, 0.78, 0.8, 0xffd890, 0.005);
  K.box(M.wood, -6.5, -4.8, 0.42, 0.48, 1.6, 2.0, 0x8a5a34, 0.01); K.box(M.wood, -6.5, -4.8, 0.5, 0.9, 1.96, 2.0, 0x8a5a34, 0.01);
  // the gum machine on its post (front faces +z)
  const GX = 0.6, GZ = 1.4; K.put(M.iron, cyl(0.06, 0.07, 1.0, 10), GX, 0.5, GZ, 0, 0, 0, 1, 1, 1, 0x2a4a3a); K.box(M.wood, GX - 0.2, GX + 0.2, 1.0, 1.62, GZ - 0.14, GZ + 0.14, 0x6a3a1e, 0.02); K.box(M.gold, GX - 0.22, GX + 0.22, 1.62, 1.66, GZ - 0.16, GZ + 0.16, 0xd8b050, 0.005);
  K.box(M.iron, GX - 0.08, GX + 0.08, 1.02, 1.06, GZ + 0.12, GZ + 0.2, 0x3a3a40, 0.005);
  // buildings across the street (behind the track), street far below
  for (let i = 0; i < 12; i++) { const x = -26 + i * 4.6, w = 4.4, hh = 10 + R() * 9; K.box(i % 2 ? M.brown : M.brown2, x - w / 2, x + w / 2, -12, -12 + hh, -14, -10, 0xffffff, 0.05); K.box(M.stoneW, x - w / 2 - 0.1, x + w / 2 + 0.1, -12 + hh, -11.6 + hh, -14.2, -9.8, 0xd8c8a8, 0.05); }
  K.box(M.platform, -40, 40, -12.1, -12, -20, 10, 0x6a6460, 0.05);
  K.build(root);
  mesh(root, plane(0.36, 0.56), M.gumFront, GX, 1.3, GZ + 0.141, 0, 0, 0, false);
  const sky = mesh(root, plane(900, 400), M.skyNY, 0, 80, -260, 0, 0, 0, false); nond(sky);
  // the el train: 3 cars + engine, moves along x on the back track (setTrain)
  const train = new THREE.Group(); root.add(train); { const KT = new Kit(); for (let i = 0; i < 4; i++) { const x0 = i * 7.2; KT.box(M.train, x0, x0 + 7, -0.02, 2.5, -3.6, -2.2, i === 0 ? 0x2a2a30 : 0x8a3a24, 0.08); KT.box(M.train, x0 - 0.1, x0 + 7.1, 2.5, 2.75, -3.7, -2.1, 0x3a2a20, 0.08); if (!i) KT.put(M.iron, cyl(0.25, 0.3, 1.2, 12), x0 + 5.5, 3.2, -2.9, 0, 0, 0, 1, 1, 1, 0x1a1a20); } KT.build(train);
    for (let i = 1; i < 4; i++) for (let k = 0; k < 7; k++) mesh(train, plane(0.55, 0.7), M.trainWin, i * 7.2 + 0.6 + k * 0.95, 1.55, -2.18, 0, 0, 0, false); }
  const gum = mesh(root, new THREE.BoxGeometry(0.09, 0.02, 0.03), M.gum, GX, 1.05, GZ + 0.18, 0, 0, 0, false); gum.visible = false;
  const smoke = motes(root, 50, [-8, 8, 2.5, 5, -4, -2], 95, 0.05);
  return { train, gum, smoke, GX, GZ };
}

// ================================================================= MODERN corridor
function buildModern(root) { const K = new Kit();
  K.box(M.tile, -5, 5, -0.1, 0, -3, 4, 0xffffff, 0.01); K.box(M.tile, -5, 5, 0, 4, -3.3, -3, 0x3a3e58, 0.01); K.box(M.vmBody, -0.62, 0.62, 0, 2.0, -2.9, -2.1, 0x1a1e2a, 0.04); K.box(M.vmBody, 0.3, 0.58, 0.15, 1.85, -2.11, -2.08, 0x2a2e3a, 0.01);
  for (let i = 0; i < 9; i++) K.box(M.vmBody, 0.36, 0.52, 1.6 - i * 0.07, 1.64 - i * 0.07, -2.08, -2.06, 0x8a90a0, 0.004); K.box(M.vmBody, -0.55, 0.25, 0.08, 0.3, -2.1, -2.06, 0x0a0c14, 0.01);
  K.build(root);
  mesh(root, plane(0.8, 1.5), M.snack, -0.15, 1.1, -2.095, 0, 0, 0, false); mesh(root, plane(10, 0.05), M.neon, 0, 3.2, -2.98, 0, 0, 0, false); mesh(root, plane(10, 0.05), M.neon2, 0, 0.3, -2.98, 0, 0, 0, false);
  const glow = glowAt(root, [-0.15, 1.1, -1.9], 3.4, '#80c0ff', 0.35);
  return { glow };
}

// ================================================================= lights, grades, API
const SET_LIGHT = {
  temple: { top: '#000000', hor: '#2a2030', fog: '#2a2030', fogN: 10, fogF: 40, sky: '#e8e0ff', ground: '#4a3a34', hemiI: 0.72, fillCol: '#5a78ff', fillI: 0.6, sunCol: '#ffe8c8', sunI: 3.0, az: -35, el: 38, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff0e0', fxTint: '#ffffff', shafts: 0 },
  templeCut: { top: '#000000', hor: '#14101e', fog: '#14101e', fogN: 6, fogF: 26, sky: '#e0e0ff', ground: '#3a2a2a', hemiI: 0.7, fillCol: '#5a78ff', fillI: 0.65, sunCol: '#ffe8c8', sunI: 3.0, az: -30, el: 40, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff0e0', fxTint: '#ffffff', shafts: 0 },
  alex: { top: '#2a2a78', hor: '#ffb070', fog: '#b89098', fogN: 60, fogF: 700, sky: '#a8a0e0', ground: '#4a4048', hemiI: 0.78, fillCol: '#6a80ff', fillI: 0.55, sunCol: '#ffd0a0', sunI: 3.2, az: 155, el: 14, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff0e4', fxTint: '#ffffff', shafts: 0 },
  london: { top: '#000000', hor: '#4a5060', fog: '#5a6070', fogN: 8, fogF: 40, sky: '#c8d0e0', ground: '#3a3838', hemiI: 0.72, fillCol: '#7088d0', fillI: 0.44, sunCol: '#fff0d8', sunI: 2.6, az: -30, el: 45, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#f4f2f0', fxTint: '#ffffff', shafts: 0 },
  nyc: { top: '#3a5aa8', hor: '#ffd8a0', fog: '#e8c0a0', fogN: 20, fogF: 300, sky: '#a8b8e8', ground: '#4a3a30', hemiI: 0.78, fillCol: '#7080d8', fillI: 0.38, sunCol: '#ffc888', sunI: 3.6, az: -60, el: 22, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff2e8', fxTint: '#ffffff', shafts: 0 },
  modern: { top: '#000000', hor: '#0a0c18', fog: '#0a0c18', fogN: 6, fogF: 22, sky: '#6080ff', ground: '#1a1020', hemiI: 0.5, fillCol: '#ff4ab0', fillI: 0.5, sunCol: '#a0d0ff', sunI: 1.8, az: 30, el: 35, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#eef4ff', fxTint: '#ffffff', shafts: 0 },
};
// premium look: deep shadows (small lift), strong contrast + saturation, warm highlights / cool shadows, no milky haze
const SET_GRADE = {
  temple: { look: 'office', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.02, con: 1.34, sat: 1.14, lift: [0.008, 0.006, 0.014], tS: ['#1a2a8a', 0.24], tH: ['#ffe0b0', 0.05], bloom: [0.44, 0.76], hal: [0.18, '#ffb060'], vig: [0.36, 0.44, '#1a0c10'] } },
  templeCut: { look: 'night', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.2, con: 1.3, sat: 1.16, lift: [0.008, 0.007, 0.018], tS: ['#1a2a8a', 0.26], tH: ['#ffe0b0', 0.06], bloom: [0.5, 0.68], hal: [0.3, '#ffa050'], vig: [0.5, 0.38, '#06040e'] } },
  alex: { look: 'golden', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.02, con: 1.32, sat: 1.1, lift: [0.008, 0.007, 0.018], tS: ['#1a2a8a', 0.24], tH: ['#ffd0a0', 0.06], bloom: [0.44, 0.74], hal: [0.2, '#ffa070'], vig: [0.34, 0.44, '#140c28'] } },
  london: { look: 'office', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.10, con: 1.32, sat: 1.18, lift: [0.008, 0.009, 0.016], tS: ['#1a2a6a', 0.24], tH: ['#ffd090', 0.12], bloom: [0.46, 0.72], hal: [0.3, '#ffb060'], vig: [0.38, 0.44, '#080a18'] } },
  nyc: { look: 'golden', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.04, con: 1.32, sat: 1.2, lift: [0.010, 0.008, 0.014], tS: ['#2a3a8a', 0.18], tH: ['#ffc890', 0.1], bloom: [0.44, 0.76], hal: [0.26, '#ffa860'], vig: [0.32, 0.46, '#1a1028'] } },
  modern: { look: 'night', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.14, con: 1.34, sat: 1.3, lift: [0.006, 0.006, 0.016], tS: ['#2a1a8a', 0.28], tH: ['#a0e0ff', 0.12], bloom: [0.56, 0.62], hal: [0.34, '#60a0ff'], vig: [0.5, 0.38, '#04040e'] } },
};

export function buildHV(ctx) {
  initDoh(ctx); ({ THREE, PT } = H); M = materials();
  const ST = { mood: 'temple', flow: 0 };
  let tp, ax, ld, ny, md;
  const API = makeAPI(ctx, { prefix: 'hv_', origin: HV_ORIGIN, groupOf: GROUP_OF, light: SET_LIGHT, grade: SET_GRADE,
    base: { temple: 'office', templeCut: 'office', alex: 'day', london: 'office', nyc: 'day', modern: 'office' },
    practicals: (name, F, W3) => { const fl = 1 + 0.06 * Math.sin(F * 0.7) + 0.04 * Math.sin(F * 1.9);
      if (name === 'temple') return [{ p: W3('temple', [-1.15, 1.5, -0.4]), col: '#ffa050', I: 3.2 * fl, d: 5 }, { p: W3('temple', [1.6, 1.5, -0.7]), col: '#ffb060', I: 2.6 * fl, d: 5 }, { p: W3('temple', [0, 2.0, -6.8]), col: '#ffd080', I: 5.0, d: 10 }, { p: W3('temple', [1.6, 1.8, 2.2]), col: '#9ab0ff', I: 3.0, d: 7 }];
      if (name === 'templeCut') return [{ p: W3('temple', [0.0, 1.35, 0.8]), col: '#fff0d8', I: 5.0, d: 3 }, { p: W3('temple', [-1.15, 1.5, -0.4]), col: '#ff9a40', I: 4.0 * fl, d: 5 }, { p: W3('temple', [0.9, 1.6, -0.5]), col: '#6a8aff', I: 2.4, d: 4 }, { p: W3('temple', [0.6, 0.9, 0.5]), col: '#80c8ff', I: 1.2 * (0.3 + ST.flow), d: 2 }];
      if (name === 'alex') return [{ p: W3('alex', [-0.9, 1.1, -0.25]), col: '#ffa850', I: 3.4 * fl, d: 4 }, { p: W3('alex', [1.35, 1.1, -0.25]), col: '#ffa850', I: 3.0 * fl, d: 4 }, { p: W3('alex', [0.8, 2.6, 2.2]), col: '#8a90ff', I: 1.6, d: 7 }];
      if (name === 'london') return [{ p: W3('london', [-3.2, 2.5, -1.9]), col: '#ffc070', I: 4.0 * fl, d: 6 }, { p: W3('london', [3.4, 2.5, -1.9]), col: '#ffc070', I: 4.0 * fl, d: 6 }, { p: W3('london', [-0.6, 2.4, 1.2]), col: '#fff0d8', I: 2.4, d: 5 }, { p: W3('london', [1, 1.2, 4]), col: '#ffd890', I: 2.0, d: 6 }];
      if (name === 'nyc') return [{ p: W3('nyc', [0.6, 2.4, 2.4]), col: '#fff0d8', I: 2.0, d: 5 }, { p: W3('nyc', [-2, 1.6, 3]), col: '#8a9aff', I: 1.4, d: 6 }];
      if (name === 'modern') return [{ p: W3('modern', [-0.15, 1.1, -1.5]), col: '#80c8ff', I: 5.0, d: 5 }, { p: W3('modern', [-2.5, 2.4, -1.5]), col: '#ff40b0', I: 3.4, d: 6 }, { p: W3('modern', [2.5, 1.6, 0.5]), col: '#40d0ff', I: 2.4, d: 6 }];
      return []; },
    tick: (f, cur) => { const T = f / 30;
      if (cur === 'temple' && tp) { tickMotes(tp.smoke, f, 0.25); tp.flames.forEach((m, i) => { m.scale.set(1 + 0.08 * Math.sin(f * 0.9 + i), 1 + 0.14 * Math.sin(f * 1.3 + i * 2), 1); }); tp.fglows.forEach((g, i) => (g.material.opacity = 0.5 + 0.08 * Math.sin(f * 0.8 + i)));
        const mk = tp.mk; mk.drops.forEach((d, i) => { const on = ST.flow > 0.1 && ST.head > 0.95; d.visible = on; if (on) { const ph = ((f * 0.13 + i * 0.37) % 1); const a = i / 8 * TAU; d.position.set(MACH.BASIN[0] + Math.cos(a) * 0.05 * (0.4 + ph), MACH.BASIN[1] + 0.06 + 0.1 * Math.sin(Math.PI * ph), MACH.BASIN[2] + Math.sin(a) * 0.05 * (0.4 + ph)); d.scale.setScalar(1 - ph * 0.6); } }); }
      if (cur === 'alex' && ax) { tickMotes(ax.steam, f, 0.6); tickMotes(ax.dust, f, 0.25); ax.fire.scale.set(1 + 0.1 * Math.sin(f * 0.8), 1 + 0.15 * Math.sin(f * 1.1), 1); ax.lampF.forEach((m, i) => m.scale.set(1, 1 + 0.15 * Math.sin(f * 1.2 + i), 1)); }
      if (cur === 'london' && ld) { tickMotes(ld.steam, f, 0.4); }
      if (cur === 'nyc' && ny) { tickMotes(ny.smoke, f, 0.6); }
      if (cur === 'modern' && md) { md.glow.material.opacity = 0.32 + 0.04 * Math.sin(f * 0.2); } },
    mood: (name) => { ST.mood = name; },
    apply: (v) => { if (v.mech) API.setMech(v.mech); } });
  tp = buildTemple(API.groups.temple); ax = buildAlex(API.groups.alex); ld = buildLondon(API.groups.london); ny = buildNYC(API.groups.nyc); md = buildModern(API.groups.modern);
  API.parts = { tp, ax, ld, ny, md };
  // the machine. o: { cut 0|1, tilt 0..1, coin: null | { fall 0..1 } | { slide 0..1 } | { top: [x,y] above the slot }, head 0..1, tail 0..1, level 0..1 }
  API.setMech = (o = {}) => { const mk = tp.mk, th = 0.3 * clamp01(o.tilt || 0), c = Math.cos(th), s = Math.sin(th), [px, py] = MACH.PIV;
    mk.front.visible = !o.cut; mk.inGlow.material.opacity = o.cut ? 0.18 : 0; mk.lever.rotation.z = th;
    const lift = MACH.ROD * s; mk.rod.position.y = lift; mk.water.scale.y = 1 - 0.12 * clamp01(o.level || 0); mk.water.position.y = 1.13 - 0.36 * 0.06 * clamp01(o.level || 0);
    const cn = o.coin; mk.coin.visible = !!cn; if (cn) { let x, y, rx = 0, rz = 0;
      if (cn.top) { [x, y] = cn.top; rx = Math.PI / 2 - 0.45; }
      else if (cn.fall != null) { const t = clamp01(cn.fall), t2 = t * t; x = MACH.SLOT[0]; y = 1.9 + (py + 0.033 - 1.9) * t2; rx = Math.PI / 2 * (1 - t); if (t >= 1) { const lx = MACH.PAN, ly = 0.033; x = px + lx * c - ly * s; y = py + lx * s + ly * c; rx = 0; rz = th; } }
      else { const t = clamp01(cn.slide); if (t < 0.45) { const lx = MACH.PAN - 0.12 * (t / 0.45), ly = 0.033; x = px + lx * c - ly * s; y = py + lx * s + ly * c; rz = th; } else { const u = (t - 0.45) / 0.55, lx = MACH.PAN - 0.12, ly = 0.033, x0 = px + lx * c - ly * s, y0 = py + lx * s + ly * c; x = x0 - 0.04 * u; y = y0 + (MACH.BOX[1] + 0.03 - y0) * u * u; rz = th * (1 - u) + 1.2 * u; } }
      mk.coin.position.set(x, y, 0); mk.coin.rotation.set(rx, 0, rz); }
    const head = clamp01(o.head || 0), tail = clamp01(o.tail || 0); ST.flow = head > tail ? 1 : 0; ST.head = head; const y0 = MACH.MOUTH[1] - 0.02, y1 = MACH.BASIN[1] + 0.04, L = y0 - y1, top = y0 - L * tail, bot = y0 - L * head;
    mk.stream.visible = head - tail > 0.01; if (mk.stream.visible) { mk.stream.scale.set(1, Math.max(0.001, top - bot), 1); mk.stream.position.set(MACH.MOUTH[0], (top + bot) / 2, 0); }
    mk.pool.scale.set(1, 1, 1); mk.pool.position.y = MACH.BASIN[1] + 0.012 + 0.018 * clamp01(o.fill ?? 0.6); };
  API.setCard = (t) => { ld.card.visible = t > 0; ld.card.position.set(ld.PX, 0.62 - 0.02 * t, ld.PZ + 0.27 + 0.14 * t); ld.card.rotation.x = -0.2 - 0.9 * t; };
  API.setGum = (t) => { ny.gum.visible = t > 0; ny.gum.position.set(ny.GX, 1.05 - 0.02 * t, ny.GZ + 0.18 + 0.08 * t); };
  API.setTrain = (x) => { ny.train.position.x = x; };
  API.setSky = (night) => { ax.sky.material = night ? M.skyNight : M.skyAlex; };
  API.glows = { temple: [...tp.fglows, tp.dglow, tp.mk.inGlow], alex: [ax.fireG, ...ax.lampG], london: ld.lampG, nyc: [], modern: [md.glow] };
  API.face = () => { const cam = H.CAM; if (!cam) return; for (const g of API.glows[API.cur] || []) g.quaternion.copy(cam.quaternion); if (API.cur === 'temple') tp.flames.forEach((m) => { m.rotation.y = Math.atan2(cam.position.x - m.parent.position.x - m.position.x, cam.position.z - m.parent.position.z - m.position.z); }); if (API.cur === 'alex') { ax.fire.quaternion.copy(cam.quaternion); ax.lampF.forEach((m) => m.quaternion.copy(cam.quaternion)); } };
  const V = API.V;
  API.views = [
    V('temple', [0.9, 1.25, 2.4], [0.25, 1.1, 0], 40, 1.4, [0.25, 1.1, 0], { mech: { tilt: 1, head: 1, tail: 0 } }), // 0 machine pouring
    V('temple', [0, 2.4, 7.5], [0, 2.0, -4], 46, 0.8, [0, 1.2, 0]), // 1 temple wide
    V('templeCut', [0.05, 1.25, 1.3], [0.02, 1.2, 0], 40, 1.6, [0.02, 1.2, 0], { mech: { cut: 1, tilt: 0.6, coin: { fall: 1 }, head: 1, tail: 0 } }), // 2 cutaway
    V('alex', [0.6, 1.6, 3.2], [0.4, 1.4, -3], 44, 1.0, [0.2, 1.1, -0.6]), // 3 workshop
    V('alex', [-1.5, 1.4, 1.2], [20, 12, -70], 40, 0.4, [10, 10, -60]), // 4 pharos view
    V('alex', [0.15, 1.75, 0.25], [0.15, 0.9, -0.15], 44, 1.6, [0.15, 0.9, -0.1]), // 5 papyrus
    V('london', [0.4, 1.4, 3.0], [-0.6, 1.2, -2], 44, 1.2, [-0.6, 1.1, -2.1]), // 6 london
    V('nyc', [2.2, 1.6, 4.6], [0.2, 1.3, -2], 46, 1.0, [0.6, 1.2, 1.4]), // 7 nyc
    V('modern', [0.8, 1.3, 1.4], [-0.15, 1.1, -2.1], 44, 1.2, [-0.15, 1.1, -2.1]), // 8 modern
  ];
  API.setMech({}); API.setCard(0); API.setGum(0); API.setTrain(-40); API.tick(0);
  return API;
}
