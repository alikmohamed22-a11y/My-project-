// ut_sets.js [UT-sets]: sets for "Ancient Rome taxed pee" (Oddverra short). Built on the [VC-sets]/[CC-sets] kit pattern (doh_kit makeAPI).
//   palace : Vespasian's hall at golden hour: marble floor, red drapes between columns, a gilded throne on a dais, a chest of gold
//            coins, clay jars beside the gold, bronze braziers; a hero coin on a purple cushion (parts.pa.coin, our own laureate-profile
//            design); a scroll alcove for the historian at x = +8.                                                            (-168000,0,0)
//   street : a 1st-century Roman street by day: basalt paving, a raised kerb, ochre/terracotta shopfronts with tiled awnings, the public
//            urinal bay (a marble niche, painted VECTIGAL URINAE sign) with a row of big clay jars, a handcart of jars.      (-168000,0,800)
//   fullery: a fullonica courtyard: three stone treading vats, drying lines of togas and dyed wool, a jar row, an arcade, and a
//            tanner's corner with hides on a frame (x +4.6).                                                                 (-168000,0,1600)
//   modern : a European street at dusk: cream stone facades with warm windows, cobbles, street lamps, a green cast-iron vespasienne
//            kiosk with its name plate (x 0) and an Italian corner with a VESPASIANO sign (x +9).                              (-170500,0,0)
// Each set: local frame, camera side +z. Test flag ?vcview=N (main.js keeps the [VC-sets] hook names). No crude visuals: jars, vats, a coin.
import { H, TAU, SERIF, SANS, cyl, sph, plane, planeUV, mesh, nond, lathe, txt, glowAt, shaftAt, motes, tickMotes, makeAPI, initDoh } from './doh_kit.js';
import { Kit } from './world.js';

export const UT_ORIGIN = { palace: [-168000, 0, 0], street: [-168000, 0, 800], fullery: [-168000, 0, 1600], modern: [-170500, 0, 0] };
const GROUP_OF = { palace: 'palace', street: 'street', fullery: 'fullery', modern: 'modern' };
let THREE, PT, M;

// ---------------------------------------------------------------- painters
function daySky(o = {}) { return (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, o.top || '#1e5ed8'); gr.addColorStop(0.7, o.mid || '#6aa6f0'); gr.addColorStop(1, o.hor || '#f6e2b8'); g.fillStyle = gr; g.fillRect(0, 0, w, h); const R = PT.rng(o.seed || 4);
  for (let i = 0; i < 7; i++) { const x = R() * w, y = h * (0.12 + R() * 0.3), s = 40 + R() * 60; for (let j = 0; j < 4; j++) { g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.ellipse(x + j * s * 0.5, y - (j % 2) * s * 0.2, s * 0.6, s * 0.3, 0, 0, TAU); g.fill(); } }
  if (o.hills) { g.fillStyle = '#7a8a6a'; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += w / 20) g.lineTo(x, h * 0.8 - 30 * Math.sin(x / w * 7) - 20 * Math.sin(x / w * 17)); g.lineTo(w, h); g.closePath(); g.fill();
    for (let i = 0; i < 26; i++) { const x = R() * w, bw = 20 + R() * 40, bh = 20 + R() * 50; g.fillStyle = '#d8b88a'; g.fillRect(x, h * 0.86 - bh, bw, bh); g.fillStyle = '#b8603a'; g.fillRect(x - 3, h * 0.86 - bh - 8, bw + 6, 8); } } }; }
function duskSky(g, w, h) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#141a4a'); gr.addColorStop(0.55, '#5a3a8a'); gr.addColorStop(0.85, '#ff8a5a'); gr.addColorStop(1, '#ffc888'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const R = PT.rng(8); g.fillStyle = '#fff'; for (let i = 0; i < 60; i++) { g.globalAlpha = 0.3 + 0.5 * R(); g.fillRect(R() * w, R() * h * 0.4, 2, 2); } g.globalAlpha = 1; }
function stucco(base, dado) { return (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.86 + 0.2 * PT.fbm(u, v, 4, 4, 4, 3)); g.fillStyle = dado; g.fillRect(0, h * 0.82, w, h * 0.18); g.fillStyle = 'rgba(60,30,20,0.35)'; g.fillRect(0, h * 0.81, w, 5); }; }
function marble(base, vein) { return (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.92 + 0.1 * PT.fbm(u, v, 3, 3, 4, 7)); const R = PT.rng(5); g.strokeStyle = vein; g.lineWidth = 2;
  for (let i = 0; i < 9; i++) { g.beginPath(); let x = R() * w, y = 0; g.moveTo(x, y); while (y < h) { x += (R() - 0.5) * 40; y += 20 + R() * 30; g.lineTo(x, y); } g.globalAlpha = 0.3 + 0.3 * R(); g.stroke(); } g.globalAlpha = 1; }; }
function tilesTex(g, w, h) { g.fillStyle = '#d8c8b0'; g.fillRect(0, 0, w, h); const n = 4; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = i * w / n, y = j * h / n; g.fillStyle = (i + j) % 2 ? '#c8b496' : '#ece2cc'; g.fillRect(x + 2, y + 2, w / n - 4, h / n - 4); if ((i + j) % 2 === 0) { g.fillStyle = '#9a3a2a'; g.beginPath(); g.arc(x + w / n / 2, y + h / n / 2, w / n * 0.14, 0, TAU); g.fill(); } }
  g.strokeStyle = '#6a4a3a'; g.lineWidth = 3; g.strokeRect(1, 1, w - 2, h - 2); }
function drapeTex(g, w, h) { const n = 10; for (let i = 0; i < n; i++) { const gr = g.createLinearGradient(i * w / n, 0, (i + 1) * w / n, 0); gr.addColorStop(0, '#5a0a14'); gr.addColorStop(0.5, '#c8283a'); gr.addColorStop(1, '#5a0a14'); g.fillStyle = gr; g.fillRect(i * w / n, 0, w / n + 1, h); }
  g.fillStyle = '#e8b030'; g.fillRect(0, h * 0.93, w, h * 0.04); for (let x = 10; x < w; x += 24) { g.beginPath(); g.arc(x, h * 0.98, 6, 0, TAU); g.fill(); } }
function basaltTex(g, w, h) { g.fillStyle = '#3a3a40'; g.fillRect(0, 0, w, h); const R = PT.rng(12); for (let i = 0; i < 70; i++) { const x = R() * w, y = R() * h, r = 24 + R() * 30; g.fillStyle = `rgb(${70 + R() * 30 | 0},${70 + R() * 28 | 0},${78 + R() * 28 | 0})`; g.beginPath(); for (let k = 0; k < 7; k++) { const a = k / 7 * TAU; g.lineTo(x + Math.cos(a) * r * (0.75 + 0.3 * R()), y + Math.sin(a) * r * (0.75 + 0.3 * R())); } g.closePath(); g.fill(); g.strokeStyle = '#1e1e22'; g.lineWidth = 3; g.stroke(); } }
function cobbleTex(g, w, h) { g.fillStyle = '#4a4650'; g.fillRect(0, 0, w, h); const n = 12; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = (i + (j % 2) * 0.5) * w / n, y = j * h / n; g.fillStyle = `rgb(${110 + ((i * 7 + j * 13) % 30)},${104 + ((i * 5 + j * 11) % 26)},${112 + ((i * 3 + j * 7) % 26)})`; g.beginPath(); g.roundRect(x + 3, y + 3, w / n - 6, h / n - 6, 8); g.fill(); } }
function facadeTex(g, w, h) { g.fillStyle = '#e8dcc0'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.9 + 0.12 * PT.fbm(u, v, 4, 4, 3, 6)); const R = PT.rng(31);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const x = w * (0.1 + c * 0.3), y = h * (0.08 + r * 0.22), ww = w * 0.2, hh = h * 0.15, lit = R() < 0.6; const gr = g.createLinearGradient(0, y, 0, y + hh); gr.addColorStop(0, lit ? '#ffd890' : '#1a2040'); gr.addColorStop(1, lit ? '#ff9a4a' : '#2a3060'); g.fillStyle = gr; g.fillRect(x, y, ww, hh);
    g.strokeStyle = '#8a7a64'; g.lineWidth = 6; g.strokeRect(x, y, ww, hh); g.beginPath(); g.moveTo(x + ww / 2, y); g.lineTo(x + ww / 2, y + hh); g.stroke(); g.fillStyle = '#2a2a30'; g.fillRect(x - 6, y + hh + 2, ww + 12, 8); for (let k = 0; k < 6; k++) g.fillRect(x + k * ww / 5 - 1, y + hh + 10, 3, 14); }
  g.fillStyle = '#5a4a3a'; g.fillRect(0, h * 0.9, w, h * 0.1); }
function signTex(lines, o = {}) { return (g, w, h) => { g.fillStyle = o.bg || '#f2e8d0'; g.fillRect(0, 0, w, h); if (o.wear) PT.modulate(g, w, h, (u, v) => 0.9 + 0.12 * PT.fbm(u, v, 4, 3, 3, 9)); g.strokeStyle = o.rim || '#2a2018'; g.lineWidth = h * 0.08; g.strokeRect(0, 0, w, h);
  lines.forEach((s, i) => txt(g, s, w / 2, h * (0.5 - 0.18 * (lines.length - 1) + i * 0.36), w * 0.86, h * (lines.length > 1 ? 0.28 : 0.5), { col: (o.cols || [])[i] || o.col || '#1a1410', font: o.font || SANS })); }; }
// our own coin design: a laureate profile in relief + legend around the rim (not copied from a real die)
export function coinFace(g, w, h, o = {}) { const cx = w / 2, cy = h / 2, r = w * 0.48; const gr = g.createRadialGradient(cx - r * 0.3, cy - r * 0.35, r * 0.1, cx, cy, r); gr.addColorStop(0, '#fff2a8'); gr.addColorStop(0.5, '#f0b830'); gr.addColorStop(1, '#a86a10'); g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.fill();
  g.strokeStyle = '#8a5408'; g.lineWidth = r * 0.04; g.beginPath(); g.arc(cx, cy, r * 0.97, 0, TAU); g.stroke(); g.setLineDash([r * 0.03, r * 0.03]); g.beginPath(); g.arc(cx, cy, r * 0.88, 0, TAU); g.stroke(); g.setLineDash([]);
  const L = o.legend || 'VESPASIANVS AVG'; g.save(); g.fillStyle = '#7a4a06'; g.font = `bold ${r * 0.14 | 0}px ${SERIF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; const a0 = -Math.PI * 0.95, a1 = -Math.PI * 0.05;
  [...L].forEach((ch, i) => { const a = a0 + (a1 - a0) * (i + 0.5) / L.length; g.save(); g.translate(cx + Math.cos(a) * r * 0.76, cy + Math.sin(a) * r * 0.76); g.rotate(a + Math.PI / 2); g.fillText(ch, 0, 0); g.restore(); }); g.restore();
  g.save(); g.translate(cx, cy + r * 0.08); const s = r / 100; const P = new Path2D();
  P.moveTo(-30 * s, 50 * s); P.bezierCurveTo(-34 * s, 20 * s, -40 * s, 0, -36 * s, -24 * s); P.bezierCurveTo(-30 * s, -50 * s, 10 * s, -56 * s, 24 * s, -34 * s); P.lineTo(30 * s, -18 * s); P.lineTo(36 * s, -6 * s); P.lineTo(30 * s, -2 * s); P.lineTo(32 * s, 6 * s);
  P.quadraticCurveTo(26 * s, 10 * s, 28 * s, 16 * s); P.quadraticCurveTo(20 * s, 24 * s, 10 * s, 22 * s); P.lineTo(8 * s, 50 * s); P.closePath();
  g.fillStyle = 'rgba(150,90,10,0.55)'; g.translate(3 * s, 3 * s); g.fill(P); g.translate(-6 * s, -6 * s); g.fillStyle = 'rgba(255,248,200,0.6)'; g.fill(P); g.translate(3 * s, 3 * s); g.fillStyle = '#e8a828'; g.fill(P); g.strokeStyle = '#8a5408'; g.lineWidth = 2.4 * s; g.stroke(P);
  for (let i = 0; i < 9; i++) { const a = -Math.PI * 0.95 + i * 0.2; g.save(); g.translate(Math.cos(a) * 34 * s - 6 * s, Math.sin(a) * 30 * s - 22 * s); g.rotate(a + 0.6); g.beginPath(); g.ellipse(0, 0, 9 * s, 3.6 * s, 0, 0, TAU); g.fillStyle = '#c89020'; g.fill(); g.strokeStyle = '#8a5408'; g.lineWidth = 1.4 * s; g.stroke(); g.restore(); }
  g.beginPath(); g.arc(18 * s, -22 * s, 3 * s, 0, TAU); g.fillStyle = '#8a5408'; g.fill(); g.restore(); }
function stripeTex(c1, c2, n = 8) { return (g, w, h) => { for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? c2 : c1; g.fillRect(i * w / n, 0, w / n + 1, h); } }; }
function clothTex(col, o = {}) { return (g, w, h) => { g.fillStyle = col; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.86 + 0.18 * Math.abs(Math.sin(u * 22 + 2 * PT.fbm(u, v, 3, 3, 2, 3)))); if (o.band) { g.fillStyle = o.band; g.fillRect(0, h * 0.86, w, h * 0.07); } }; }
function hideTex(g, w, h) { g.clearRect(0, 0, w, h); const P = new Path2D(); const R = PT.rng(77); P.moveTo(w * 0.2, h * 0.05); for (const [x, y] of [[0.5, 0.0], [0.8, 0.05], [0.95, 0.25], [0.88, 0.5], [0.98, 0.75], [0.8, 0.96], [0.5, 1.0], [0.2, 0.95], [0.04, 0.74], [0.12, 0.5], [0.02, 0.26]]) P.lineTo(w * (x + (R() - 0.5) * 0.04), h * y); P.closePath();
  g.fillStyle = '#8a5030'; g.fill(P); g.save(); g.clip(P); PT.modulate(g, w, h, (u, v) => 0.8 + 0.3 * PT.fbm(u, v, 4, 4, 4, 2)); g.restore(); g.strokeStyle = '#4a2a18'; g.lineWidth = 6; g.stroke(P); }
function scrollTex(g, w, h) { g.fillStyle = '#f0e0b8'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.9 + 0.12 * PT.fbm(u, v, 5, 5, 3, 2)); const R = PT.rng(5); g.fillStyle = 'rgba(60,40,30,0.6)'; for (let y = h * 0.1; y < h * 0.9; y += 18) { let x = w * 0.08; while (x < w * 0.9) { const ww = 10 + R() * 30; g.fillRect(x, y, ww, 6); x += ww + 8; } } }
function waterTex(g, w, h) { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#5a8a9a'); gr.addColorStop(1, '#3a6a7a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(220,240,255,0.35)'; g.lineWidth = 3; for (let i = 0; i < 12; i++) { g.beginPath(); g.ellipse(w * ((i * 37) % 100) / 100, h * ((i * 61) % 100) / 100, 30, 8, 0, 0, TAU); g.stroke(); } }

function materials() { const { toon, mkTex: T } = H, C = H.M, m = { ...C }, vc = C.vc, em = C.em;
  m.marbleF = toon({ map: T(512, 512, tilesTex, [1 / 1.6, 1 / 1.6]) }); m.marbleW = vc({ map: T(512, 512, marble('#ece4d4', '#9a8a7a')) }); m.marbleC = vc({ map: T(256, 512, marble('#f2ead8', '#b0a090')) });
  m.drape = vc({ map: T(512, 512, drapeTex), emissive: 0x1a0204 }); m.gold = vc({ emissive: 0x4a3008 }); m.bronze = vc({ emissive: 0x2a1808 }); m.purple = vc({ map: T(256, 256, (g, w, h) => PT.fabric(g, w, h, { base: '#5a1a6a', seed: 9 })) });
  m.wood = vc({ map: T(512, 512, (g, w, h) => PT.planks(g, w, h, { base: '#7a5034', n: 8, seed: 51 })) }); m.clay = vc({ emissive: 0x200a04 }); m.tile = vc({ map: T(512, 256, stripeTex('#b8502a', '#9a3a1e', 16)) });
  m.ochre = vc({ map: T(512, 512, stucco('#e0a050', '#9a4a2a')) }); m.terra = vc({ map: T(512, 512, stucco('#d06a40', '#6a2a1a')) }); m.cream = vc({ map: T(512, 512, stucco('#e8d4a8', '#8a5a3a')) });
  m.basalt = toon({ map: T(512, 512, basaltTex, [1 / 2, 1 / 2]) }); m.kerb = vc({ map: T(256, 256, (g, w, h) => PT.stone(g, w, h, { base: '#bab0a0' })) }); m.stone = vc({ map: T(256, 256, (g, w, h) => PT.stone(g, w, h, { base: '#c8bca8' })) });
  m.cobble = toon({ map: T(512, 512, cobbleTex, [1 / 1.4, 1 / 1.4]) }); m.facade = vc({ map: T(512, 1024, facadeTex), emissive: 0x1a1408 }); m.green = vc({ emissive: 0x041208 }); m.iron = vc({ emissive: 0x08080c });
  m.water = toon({ map: T(256, 256, waterTex), emissive: 0x0a1a20 }); m.hide = toon({ map: T(256, 256, hideTex), transparent: true, alphaTest: 0.5, side: THREE.DoubleSide });
  for (const [k, col, band] of [['toga', '#f6f2e8', null], ['togaR', '#f6f2e8', '#b8202a'], ['saffron', '#f0b030', null], ['madder', '#c83a3a', null], ['blueW', '#3a6ab8', null]]) m[k] = toon({ map: T(128, 256, clothTex(col, { band })), side: THREE.DoubleSide });
  m.skyD = new THREE.MeshBasicMaterial({ map: T(1024, 512, daySky({ hills: 1 })), fog: false }); m.skyP = new THREE.MeshBasicMaterial({ map: T(1024, 512, daySky({ top: '#2a5ac8', hor: '#ffd8a0', seed: 9 })), fog: false });
  m.skyM = new THREE.MeshBasicMaterial({ map: T(1024, 512, duskSky), fog: false });
  m.coin = new THREE.MeshBasicMaterial({ map: T(512, 512, coinFace), transparent: true, fog: false });
  m.vectigal = em(T(512, 160, signTex(['VECTIGAL URINAE'], { bg: '#f4ead0', cols: ['#9a1a1a'], font: SERIF, wear: 1 })), 0x2a2418); m.vectigal.emissiveIntensity = 0.3;
  m.fullo = em(T(512, 160, signTex(['FVLLONICA'], { bg: '#f4ead0', cols: ['#1a3a7a'], font: SERIF, wear: 1 })), 0x2a2418); m.fullo.emissiveIntensity = 0.3;
  m.plateF = em(T(512, 128, signTex(['VESPASIENNE'], { bg: '#1e4a3a', col: '#f2ead0', rim: '#c8a84a' })), 0x404040); m.plateF.emissiveIntensity = 0.6;
  m.plateI = em(T(512, 128, signTex(['VESPASIANO'], { bg: '#f2ead0', col: '#1a3a7a', rim: '#1a3a7a' })), 0x404040); m.plateI.emissiveIntensity = 0.5;
  m.scroll = em(T(256, 256, scrollTex), 0x2a2014); m.scroll.emissiveIntensity = 0.3;
  return m; }

// ---------------------------------------------------------------- shared props
const JAR = [[0.0, 0], [0.14, 0.01], [0.24, 0.12], [0.3, 0.32], [0.28, 0.52], [0.18, 0.66], [0.15, 0.7], [0.19, 0.72], [0.19, 0.76], [0.13, 0.76], [0.12, 0.7]];
function jar(K, x, y, z, s, R, tint) { K.put(M.clay, lathe('jar', JAR, 22), x, y, z, 0, R() * 6, 0, s, s, s, tint || [0xc8703a, 0xb8602e, 0xd88048][(R() * 3) | 0]); }
function column(K, x, z, h, r, mat, col) { K.put(mat, cyl(r * 0.88, r, h, 18), x, h / 2 + 0.18, z, 0, 0, 0, 1, 1, 1, col); K.box(mat, x - r * 1.25, x + r * 1.25, 0, 0.18, z - r * 1.25, z + r * 1.25, col, 0.02); K.box(mat, x - r * 1.3, x + r * 1.3, h + 0.18, h + 0.36, z - r * 1.3, z + r * 1.3, col, 0.02); }
function cart(K, x, z, ry, R) { K.at(x, 0, z, ry, () => { K.box(M.wood, -0.6, 0.6, 0.42, 0.5, -0.4, 0.4, 0x8a6040, 0.02); for (const s of [-1, 1]) { K.box(M.wood, -0.6, 0.6, 0.5, 0.72, s * 0.4 - 0.03, s * 0.4 + 0.03, 0x7a5034, 0.01); K.put(M.wood, cyl(0.34, 0.34, 0.06, 18), 0, 0.34, s * 0.48, Math.PI / 2, 0, 0, 1, 1, 1, 0x5a3a22); }
  K.beam(M.wood, [0.6, 0.5, -0.25], [1.4, 0.4, -0.25], 0.03, 0x6a4a2a); K.beam(M.wood, [0.6, 0.5, 0.25], [1.4, 0.4, 0.25], 0.03, 0x6a4a2a); for (const [a, b] of [[-0.3, -0.18], [0.25, -0.15], [-0.25, 0.18], [0.28, 0.18]]) jar(K, a, 0.5, b, 0.55, R); }); }

// ================================================================= PALACE
function buildPalace(root) { const R = PT.rng(69), K = new Kit();
  const fl = mesh(root, planeUV(40, 30, 40 / 1.6, 30 / 1.6), M.marbleF, 0, 0, -6, -Math.PI / 2, 0, 0, false); fl.receiveShadow = true;
  K.box(M.marbleW, -10, 14, 0, 7, -4.6, -4.3, 0xffffff, 0.01); K.box(M.gold, -10, 14, 6.2, 6.5, -4.3, -4.1, 0xd8a030, 0.02);
  for (const x of [-6, -3.4, 3.4, 6, 9.5, 12.5]) column(K, x, -3.7, 5.6, 0.32, M.marbleC, 0xffffff);
  for (const x of [-4.7, 4.7]) K.box(M.drape, x - 1.0, x + 1.0, 0.2, 5.6, -4.25, -4.15, 0xffffff, 0.01);
  K.box(M.drape, -2.6, 2.6, 0.2, 5.8, -4.25, -4.15, 0xffffff, 0.01);
  K.box(M.marbleC, -2.2, 2.2, 0, 0.25, -3.6, -1.6, 0xf2ece0, 0.02); K.box(M.marbleC, -1.8, 1.8, 0.25, 0.45, -3.6, -2.0, 0xf2ece0, 0.02);
  K.box(M.gold, -0.6, 0.6, 0.45, 0.9, -3.3, -2.5, 0xe0a830, 0.04); K.box(M.gold, -0.6, 0.6, 0.9, 2.3, -3.35, -3.15, 0xe0a830, 0.04); K.box(M.purple, -0.5, 0.5, 0.9, 1.0, -3.2, -2.55, 0xffffff, 0.04);
  for (const s of [-1, 1]) { K.box(M.gold, s * 0.6 - 0.08, s * 0.6 + 0.08, 0.9, 1.35, -3.25, -2.5, 0xe0a830, 0.03); K.put(M.gold, sph(0.1, 10, 8), s * 0.6, 2.35, -3.25, 0, 0, 0, 1, 1, 1, 0xf0c040); }
  K.box(M.wood, -3.0, -2.0, 0, 0.55, -1.9, -1.3, 0x6a3a1e, 0.03); K.box(M.gold, -3.04, -1.96, 0.5, 0.58, -1.94, -1.26, 0xc89028, 0.01);
  for (let i = 0; i < 30; i++) K.put(M.gold, cyl(0.06, 0.06, 0.015, 14), -2.9 + R() * 0.8, 0.6 + R() * 0.08, -1.85 + R() * 0.5, (R() - 0.5) * 0.6, 0, (R() - 0.5) * 0.6, 1, 1, 1, [0xf0c040, 0xe8b030, 0xffd050][(R() * 3) | 0]);
  for (const [x, z, n] of [[-1.8, -1.2, 6], [-1.6, -1.05, 9], [-1.95, -0.95, 4]]) for (let i = 0; i < n; i++) K.put(M.gold, cyl(0.06, 0.06, 0.016, 14), x + (R() - 0.5) * 0.01, 0.008 + i * 0.017, z, 0, 0, 0, 1, 1, 1, 0xf0c040);
  for (const [x, z, s] of [[2.6, -1.8, 1.4], [3.3, -2.2, 1.6], [2.9, -1.0, 1.1]]) jar(K, x, 0, z, s, R);
  const braz = []; for (const x of [-2.6, 2.4]) { K.beam(M.bronze, [x, 0, -3.0], [x, 1.1, -3.0], 0.05, 0x8a5a2a, true, 8); K.put(M.bronze, cyl(0.3, 0.12, 0.2, 14, false), x, 1.2, -3.0, 0, 0, 0, 1, 1, 1, 0xa86a2a); braz.push([x, 1.45, -3.0]); }
  K.box(M.marbleC, 1.0, 1.5, 0, 0.95, -0.6, -0.1, 0xf6f0e4, 0.02); K.put(M.purple, sph(0.3, 16, 10), 1.25, 1.0, -0.35, 0, 0, 0, 1, 0.22, 0.8, 0xffffff);
  K.box(M.wood, 6.9, 9.1, 0.72, 0.8, -2.2, -1.4, 0x6a4024, 0.02); for (const [x, z] of [[7.0, -2.1], [9.0, -2.1], [7.0, -1.5], [9.0, -1.5]]) K.box(M.wood, x - 0.05, x + 0.05, 0, 0.72, z - 0.05, z + 0.05, 0x4a2a18, 0.01);
  K.box(M.wood, 6.6, 9.4, 0, 3.2, -4.2, -3.8, 0x5a3a22, 0.02); for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) K.put(M.paint, cyl(0.07, 0.07, 0.36, 10), 6.85 + c * 0.45, 0.5 + r * 0.7, -3.85, Math.PI / 2, 0, 0, 1, 1, 1, [0xf0e0b8, 0xe8d0a0, 0xd8c090][(r + c) % 3]);
  for (const x of [7.4, 8.4]) K.put(M.paint, cyl(0.05, 0.05, 0.4, 10), x, 0.86, -1.9, 0, 0, Math.PI / 2, 1, 1, 1, 0xf0e0b8);
  K.build(root);
  const scroll = mesh(root, plane(0.7, 0.45), M.scroll, 8.1, 0.81, -1.75, -Math.PI / 2, 0, 0, false);
  const coin = new THREE.Group(); coin.position.set(1.25, 1.14, -0.35); root.add(coin); mesh(coin, new THREE.CircleGeometry(0.12, 40), M.coin, 0, 0, 0.005, 0, 0, 0, false); mesh(coin, new THREE.CircleGeometry(0.12, 40), M.coin, 0, 0, -0.005, 0, Math.PI, 0, false);
  mesh(coin, new THREE.CylinderGeometry(0.12, 0.12, 0.01, 40, 1, true), M.gold, 0, 0, 0, Math.PI / 2, 0, 0, false);
  const glows = braz.map((p) => glowAt(root, p, 1.4, '#ffb050', 0.6)); const flames = braz.map((p) => nond(mesh(root, plane(0.4, 0.6), M.flame, p[0], p[1] - 0.05, p[2], 0, 0, 0, false)));
  const shafts = [shaftAt(root, [-3, 4.2, -2.5], 1.6, 7, 0, 0.5, 0.26, 0xffd8a0), shaftAt(root, [3.5, 4.2, -2.5], 1.6, 7, 0, 0.5, 0.22, 0xffd8a0)];
  const dust = motes(root, 60, [-4, 4, 0.5, 4, -3, 1], 41, 0.01);
  return { coin, glows, flames, shafts, dust, scroll };
}

// ================================================================= STREET
function buildStreet(root) { const R = PT.rng(79), K = new Kit();
  const rd = mesh(root, planeUV(60, 60, 30, 30), M.basalt, 0, 0, -10, -Math.PI / 2, 0, 0, false); rd.receiveShadow = true;
  K.box(M.kerb, -30, 30, 0, 0.22, -3.4, -1.6, 0xd8ccb8, 0.02);
  for (let i = -4; i <= 4; i++) { const x = i * 3.2, mat = i % 2 ? M.ochre : M.terra; K.box(mat, x - 1.6, x + 1.6, 0, 6.2, -4.0, -3.4, 0xffffff, 0.01);
    if (i !== 0) { K.box(M.paint, x - 0.9, x + 0.9, 0.22, 2.3, -3.42, -3.38, 0x2a1a14, 0.01); K.put(M.tile, new THREE.BoxGeometry(3.0, 0.06, 1.0), x, 2.7, -2.95, -0.32, 0, 0, 1, 1, 1, 0xffffff); for (const s of [-1, 1]) K.beam(M.wood, [x + s * 1.3, 0.22, -2.5], [x + s * 1.3, 2.55, -2.5], 0.05, 0x5a3a22, true, 6); }
    K.box(M.wood, x - 1.7, x + 1.7, 6.2, 6.45, -4.1, -3.3, 0x8a3a1e, 0.02); }
  K.box(M.marbleW, -1.5, 1.5, 0.22, 3.4, -3.45, -3.3, 0xffffff, 0.01); K.box(M.marbleC, -1.6, 1.6, 3.4, 3.6, -3.5, -3.1, 0xf2ece0, 0.02); for (const s of [-1, 1]) column(K, s * 1.45, -3.2, 3.0, 0.14, M.marbleC, 0xffffff);
  K.box(M.marbleC, -1.4, 1.4, 0.22, 0.42, -3.3, -2.9, 0xe8e0d0, 0.02);
  for (let i = 0; i < 4; i++) jar(K, -1.05 + i * 0.7, 0.42, -3.05, 1.05, R);
  cart(K, 3.6, -1.2, -0.25, R); for (const [x, z] of [[-3.0, -2.3], [-2.4, -2.0]]) jar(K, x, 0.22, z, 0.9, R);
  K.box(M.stone, -6.2, -4.6, 0, 0.6, -2.8, -1.8, 0xd8ccb8, 0.04); K.box(M.stone, -5.6, -5.2, 0.6, 1.5, -2.7, -2.5, 0xc8bca8, 0.02);
  K.build(root);
  const sign = mesh(root, plane(2.4, 0.42), M.vectigal, 0, 3.02, -3.28, 0, 0, 0, false);
  mesh(root, plane(300, 150), M.skyD, 0, 40, -80, 0, 0, 0, false);
  const dust = motes(root, 40, [-4, 4, 0.5, 3.5, -3, 1], 42, 0.008);
  return { sign, dust };
}

// ================================================================= FULLERY
function buildFullery(root) { const R = PT.rng(89), K = new Kit();
  const fl = mesh(root, planeUV(40, 30, 40 / 1.2, 30 / 1.2), M.cobble, 0, 0, -6, -Math.PI / 2, 0, 0, false); fl.receiveShadow = true;
  K.box(M.cream, -10, 10, 0, 5.2, -5.0, -4.6, 0xffffff, 0.01); for (let i = -4; i <= 4; i++) column(K, i * 2.0, -3.6, 3.2, 0.18, M.stone, 0xe8dcc8); K.box(M.tile, -9, 9, 3.4, 3.55, -4.6, -3.2, 0xffffff, 0.02);
  const vats = [[-1.6, -1.6], [0, -1.8], [1.6, -1.6]]; for (const [x, z] of vats) K.box(M.stone, x - 0.62, x + 0.62, 0, 0.62, z - 0.5, z + 0.5, 0xd0c4b0, 0.04);
  for (const s of [-1, 1]) K.beam(M.wood, [4.6 + s * 1.0, 0, -2.4], [4.6 + s * 1.0, 2.4, -2.4], 0.05, 0x6a4024, true, 6); K.beam(M.wood, [3.5, 2.3, -2.4], [5.7, 2.3, -2.4], 0.05, 0x6a4024, true, 6);
  K.put(M.wood, cyl(0.45, 0.38, 0.6, 16), 4.0, 0.3, -1.2, 0, 0, 0, 1, 1, 1, 0x7a5034);
  for (let i = 0; i < 5; i++) jar(K, -4.6 + i * 0.55, 0, -3.1 + (i % 2) * 0.15, 1.0, R);
  for (const x of [-3.2, 3.2]) K.beam(M.wood, [x, 0, -2.9], [x, 2.7, -2.9], 0.045, 0x6a4024, true, 6);
  K.build(root);
  const water = vats.map(([x, z]) => mesh(root, plane(1.08, 0.86), M.water, x, 0.56, z, -Math.PI / 2, 0, 0, false));
  mesh(root, cyl(0.008, 0.008, 6.4, 4), M.iron, 0, 2.6, -2.9, 0, 0, Math.PI / 2, false);
  const cloths = [['toga', -2.4, 1.0], ['saffron', -1.2, 0.8], ['togaR', 0.0, 1.0], ['madder', 1.2, 0.8], ['blueW', 2.3, 0.75]].map(([k, x, w]) => mesh(root, plane(w, 1.3), M[k], x, 1.93, -2.9, 0, 0, 0, false));
  const hides = [[4.15, 1.3], [5.05, 1.25]].map(([x, y]) => mesh(root, plane(0.8, 1.2), M.hide, x, y, -2.38, 0, 0, (R() - 0.5) * 0.2, false));
  const sign = mesh(root, plane(1.8, 0.5), M.fullo, 0, 4.2, -4.58, 0, 0, 0, false);
  mesh(root, plane(300, 150), M.skyP, 0, 40, -80, 0, 0, 0, false);
  const shafts = [shaftAt(root, [-1.5, 3.0, -2.2], 1.2, 6, 0.2, 0.42, 0.18, 0xfff0c8), shaftAt(root, [1.8, 3.0, -2.2], 1.2, 6, -0.2, 0.42, 0.16, 0xfff0c8)];
  const dust = motes(root, 50, [-3, 3, 0.5, 3, -2.5, 1], 43, 0.009);
  return { water, cloths, hides, sign, shafts, dust };
}

// ================================================================= MODERN (dusk)
function buildModern(root) { const K = new Kit();
  const rd = mesh(root, planeUV(60, 40, 60 / 1.4, 40 / 1.4), M.cobble, 0, 0, -8, -Math.PI / 2, 0, 0, false); rd.receiveShadow = true;
  K.box(M.kerb, -30, 30, 0, 0.16, -4.4, -2.0, 0xc8c0b8, 0.02);
  for (let i = -3; i <= 1; i++) { const x = i * 3.4; K.box(M.facade, x - 1.7, x + 1.7, 0, 9, -5.0, -4.4, 0xffffff, 0.01); }
  for (let i = 0; i < 3; i++) { const x = 7.6 + i * 3.2; K.box(i % 2 ? M.terra : M.ochre, x - 1.6, x + 1.6, 0, 7, -5.0, -4.4, 0xffffff, 0.01); for (const y of [1.6, 4.0]) for (const s of [-1, 1]) K.box(M.green, x + s * 0.55 - 0.3, x + s * 0.55 + 0.3, y, y + 1.4, -4.42, -4.36, 0x2a6a3a, 0.01); }
  const vg = new THREE.Group(); vg.position.set(0, 0.16, -2.9); root.add(vg); const K2 = new Kit();
  K2.put(M.green, new THREE.CylinderGeometry(0.95, 0.95, 1.7, 30, 1, true, Math.PI * 1.35, Math.PI * 1.3), 0, 1.15, 0, 0, 0, 0, 1, 1, 1, 0x1e5a3a);
  for (let i = 0; i < 8; i++) { const a = Math.PI * 1.35 + i / 7 * Math.PI * 1.3; K2.beam(M.green, [Math.sin(a) * 0.97, 0, Math.cos(a) * 0.97], [Math.sin(a) * 0.97, 2.4, Math.cos(a) * 0.97], 0.035, 0x184a30, true, 6); }
  K2.put(M.green, new THREE.ConeGeometry(1.25, 0.45, 30), 0, 2.62, 0, 0, 0, 0, 1, 1, 1, 0x1e5a3a); K2.put(M.green, sph(0.1, 10, 8), 0, 2.95, 0, 0, 0, 0, 1, 1.4, 1, 0x2a7a4a);
  K2.build(vg);
  const plateF = mesh(vg, plane(1.3, 0.3), M.plateF, 0, 2.15, 0.99, 0, 0, 0, false); /* name plate on the closed front of the screen (entrance faces away) */
  const plateI = mesh(root, plane(2.0, 0.4), M.plateI, 9.0, 2.6, -4.34, 0, 0, 0, false);
  const lamps = []; for (const x of [-3.4, 3.0, 11.4]) { K.beam(M.iron, [x, 0, -2.5], [x, 3.6, -2.5], 0.05, 0x1a1a20, true, 8); K.put(M.iron, sph(0.18, 10, 8), x, 3.7, -2.5, 0, 0, 0, 1, 1.2, 1, 0x1a1a20); lamps.push([x, 3.7, -2.3]); }
  K.build(root);
  const lampG = lamps.map((p) => glowAt(root, p, 1.6, '#ffc870', 0.7));
  mesh(root, plane(300, 150), M.skyM, 0, 40, -80, 0, 0, 0, false);
  const dust = motes(root, 30, [-4, 4, 0.5, 3.5, -3, 1], 44, 0.008);
  return { vg, plateF, plateI, lampG, dust };
}

// ================================================================= lights, grades, API
const SET_LIGHT = {
  palace: { top: '#3a2a1a', hor: '#f2c890', fog: '#3a2414', fogN: 20, fogF: 90, sky: '#ffd8a0', ground: '#6a3a2a', hemiI: 0.7, fillCol: '#7a70d0', fillI: 0.45, sunCol: '#ffcf8a', sunI: 2.9, az: -40, el: 34, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff4e4', fxTint: '#ffffff', shafts: 0 },
  street: { top: '#1e5ed8', hor: '#f6e2b8', fog: '#e8d8c0', fogN: 30, fogF: 200, sky: '#a8c8f8', ground: '#8a6a4a', hemiI: 0.78, fillCol: '#7d93e6', fillI: 0.36, sunCol: '#fff0d0', sunI: 3.9, az: 40, el: 42, disc: '#fffbe8', discSize: 0.002, clouds: true, stars: 0, cardTint: '#ffffff', fxTint: '#ffffff', shafts: 0 },
  fullery: { top: '#2a5ac8', hor: '#ffd8a0', fog: '#e8dcc8', fogN: 25, fogF: 160, sky: '#b0c8f0', ground: '#7a6a5a', hemiI: 0.76, fillCol: '#7a8ae0', fillI: 0.4, sunCol: '#fff0d0', sunI: 3.6, az: -35, el: 40, disc: '#fffbe8', discSize: 0.002, clouds: true, stars: 0, cardTint: '#ffffff', fxTint: '#ffffff', shafts: 0 },
  modern: { top: '#141a4a', hor: '#ff8a5a', fog: '#3a2a4a', fogN: 20, fogF: 140, sky: '#8a78d0', ground: '#2a2030', hemiI: 0.72, fillCol: '#6a70e0', fillI: 0.5, sunCol: '#ffb070', sunI: 2.6, az: 50, el: 22, disc: '#000000', clouds: false, stars: 0, cardTint: '#fff0ec', fxTint: '#ffffff', shafts: 0 },
};
// premium look: deep shadows, strong S-curve, rich saturation, warm/cool split tones, no milky haze
const SET_GRADE = {
  palace: { look: 'office', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 0.98, con: 1.34, sat: 1.16, lift: [0.008, 0.006, 0.014], tS: ['#2a1a5a', 0.22], tH: ['#ffe4c0', 0.06], bloom: [0.48, 0.72], hal: [0.3, '#ffb050'], vig: [0.42, 0.42, '#0a0402'] } },
  street: { look: 'day', over: { satS: 0.95, satH: 0.92, piv: 0.4, lift: [0.008, 0.006, 0.012], exp: 1.0, con: 1.32, sat: 1.28, tS: ['#2a3a8a', 0.14], tH: ['#ffe0b0', 0.08], bloom: [0.4, 0.82], vig: [0.28, 0.5, '#2a1a2a'] } },
  fullery: { look: 'day', over: { satS: 0.95, satH: 0.92, piv: 0.4, lift: [0.008, 0.008, 0.014], exp: 1.0, con: 1.3, sat: 1.26, tS: ['#2a3a8a', 0.16], tH: ['#ffe8c0', 0.07], bloom: [0.4, 0.82], vig: [0.28, 0.5, '#1a1a3a'] } },
  modern: { look: 'night', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.16, con: 1.34, sat: 1.26, lift: [0.008, 0.006, 0.02], tS: ['#2a1a8a', 0.24], tH: ['#ffb070', 0.14], bloom: [0.48, 0.66], hal: [0.3, '#ff9a50'], vig: [0.4, 0.42, '#06041a'] } },
};

export function buildUT(ctx) {
  initDoh(ctx); ({ THREE, PT } = H); M = materials();
  let pa, st, fu, mo;
  const API = makeAPI(ctx, { prefix: 'ut_', origin: UT_ORIGIN, groupOf: GROUP_OF, light: SET_LIGHT, grade: SET_GRADE,
    base: { palace: 'office', street: 'day', fullery: 'day', modern: 'day' },
    practicals: (name, F, W3) => { const fl = 1 + 0.06 * Math.sin(F * 0.7) + 0.04 * Math.sin(F * 1.9);
      if (name === 'palace') return [{ p: W3('palace', [-2.6, 1.6, -2.6]), col: '#ffb050', I: 3.2 * fl, d: 7 }, { p: W3('palace', [2.4, 1.6, -2.6]), col: '#ffb050', I: 3.2 * fl, d: 7 }, { p: W3('palace', [1.0, 2.6, 2.2]), col: '#ffe0b0', I: 2.2, d: 8 }, { p: W3('palace', [-3, 3.0, 2.0]), col: '#8a90ff', I: 1.6, d: 9 }, { p: W3('palace', [8.0, 2.4, 0.5]), col: '#ffd8a0', I: 2.4, d: 6 }];
      if (name === 'street') return [{ p: W3('street', [0, 2.4, 1.2]), col: '#fff0d8', I: 1.8, d: 8 }, { p: W3('street', [-2, 2.0, 2.0]), col: '#a8b8ff', I: 1.2, d: 8 }];
      if (name === 'fullery') return [{ p: W3('fullery', [0, 2.4, 1.0]), col: '#fff0d8', I: 2.0, d: 8 }, { p: W3('fullery', [3.5, 2.2, 0.5]), col: '#ffd8b0', I: 1.4, d: 6 }];
      if (name === 'modern') return [{ p: W3('modern', [-3.4, 3.4, -2.2]), col: '#ffc070', I: 3.4 * fl, d: 8 }, { p: W3('modern', [3.0, 3.4, -2.2]), col: '#ffc070', I: 3.4 * fl, d: 8 }, { p: W3('modern', [11.4, 3.4, -2.2]), col: '#ffc070', I: 3.4 * fl, d: 8 }, { p: W3('modern', [1.0, 2.5, 2.5]), col: '#8a98ff', I: 2.0, d: 9 }];
      return []; },
    tick: (f, cur) => {
      if (cur === 'palace' && pa) { tickMotes(pa.dust, f, 0.25); pa.glows.forEach((g, i) => (g.material.opacity = 0.55 + 0.08 * Math.sin(f * 0.8 + i))); pa.flames.forEach((m, i) => { m.scale.set(1 + 0.08 * Math.sin(f * 1.3 + i), 1 + 0.12 * Math.sin(f * 1.7 + i), 1); if (H.CAM) m.quaternion.copy(H.CAM.quaternion); }); }
      if (cur === 'street' && st) tickMotes(st.dust, f, 0.3);
      if (cur === 'fullery' && fu) { tickMotes(fu.dust, f, 0.3); fu.cloths.forEach((c, i) => { c.rotation.x = 0.08 * Math.sin(f * 0.08 + i); c.rotation.y = 0.06 * Math.sin(f * 0.06 + i * 2); }); fu.water.forEach((w, i) => (w.position.y = 0.56 + 0.006 * Math.sin(f * 0.3 + i))); }
      if (cur === 'modern' && mo) { tickMotes(mo.dust, f, 0.2); mo.lampG.forEach((g, i) => (g.material.opacity = 0.62 + 0.06 * Math.sin(f * 0.5 + i))); } },
    glows: {},
    mood: () => {},
    apply: () => {} });
  pa = buildPalace(API.groups.palace); st = buildStreet(API.groups.street); fu = buildFullery(API.groups.fullery); mo = buildModern(API.groups.modern);
  API.parts = { pa, st, fu, mo };
  API.place = (obj, p, r = [0, 0, 0]) => { obj.position.set(p[0], p[1], p[2]); obj.rotation.set(r[0], r[1], r[2], 'YXZ'); };
  API.glows = { palace: [...pa.glows], street: [], fullery: [], modern: [...mo.lampG] };
  API.face = () => { const cam = H.CAM; if (!cam) return; for (const g of API.glows[API.cur] || []) g.quaternion.copy(cam.quaternion); };
  const V = API.V;
  API.views = [
    V('palace', [0.3, 1.7, 4.0], [0, 1.3, -2.5], 50, 1.2, [0, 1.2, -2.2]),            // 0 throne hall
    V('palace', [1.6, 1.3, 0.3], [1.25, 1.12, -0.35], 40, 2.4, [1.25, 1.14, -0.35]),     // 1 the hero coin
    V('palace', [8.0, 1.6, 1.4], [8.0, 1.0, -2.0], 48, 1.2, [8.0, 0.9, -1.7]),          // 2 historian's alcove
    V('street', [0.4, 1.6, 4.5], [0, 1.4, -3], 50, 1.1, [0, 1.2, -2.8]),                 // 3 street + urinal bay
    V('fullery', [0.3, 1.7, 4.2], [0, 1.2, -2.5], 50, 1.1, [0, 1.0, -1.8]),              // 4 fullery
    V('fullery', [3.4, 1.5, 1.8], [4.6, 1.2, -2.4], 48, 1.2, [4.6, 1.2, -2.4]),           // 5 tanner corner
    V('modern', [0.6, 1.6, 4.0], [0, 1.6, -2.9], 50, 1.1, [0, 1.4, -2.9]),               // 6 vespasienne
    V('modern', [8.4, 1.6, 2.4], [9.0, 2.2, -4.3], 48, 1.1, [9.0, 2.2, -4.3]),            // 7 Italian corner
  ];
  API.tick(0);
  return API;
}
