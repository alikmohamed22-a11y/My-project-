// sb_sets.js [SB-sets]: sets for "The U.S. banned sliced bread (1943)" (Oddverra short). Built on the [CC-sets]/[VC-sets] kit pattern.
//   bakery  : a 1940s bakery: green-and-cream tiled walls, racks of loaves, our own KWIK-SLICE slicing machine (a loaf rides the
//             conveyor in, a sliced loaf fans out: setFeed / setFan / setRun), the "NO SLICING" order notice (setNotice), a wrapping
//             table with a wax-paper roll and wrapped loaves, a price chalkboard (setPrice), warm pendant lamps.      (-173000,0,0)
//   office  : a Washington office: panelled walls, desk with green lamp and the signed order, a big wall calendar (setCal 0 JANUARY
//             1943 / 1 MARCH 1943, setFlip page flip), window blinds with a domed skyline, light shafts.            (-173000,0,800)
//   kitchen : a 1940s home kitchen: mint cabinets, checker floor, sunny curtained window, breadboard with a loaf that gets hacked into
//             uneven slices (setHack 0..1), a neat sliced loaf on a plate (setNeat), toaster, radio.             (-173000,0,1600)
//   street  : a hardware store with a window full of bread knives (BREAD KNIVES card), awning, the bakery next door. (-175500,0,0)
//   news    : a newspaper office: a desk buried under complaint letters (setPile 0..1), mail sacks, LETTERS TO THE EDITOR.  (-175500,0,800)
//   hall    : city hall steps: columns, bunting, a podium with radio microphones.                                  (-175500,0,1600)
// Each set: local frame, camera side +z. Test flag ?vcview=N (main.js keeps the [VC-sets] hook names).
import { H, TAU, clamp01, SERIF, SANS, cyl, sph, plane, planeUV, mesh, nond, lumpGeo, txt, glowAt, shaftAt, motes, tickMotes, makeAPI, initDoh } from './doh_kit.js';
import { Kit } from './world.js';
import { drawLoafy } from './sb_cast.js';

export const SB_ORIGIN = { bakery: [-173000, 0, 0], office: [-173000, 0, 800], kitchen: [-173000, 0, 1600], street: [-175500, 0, 0], news: [-175500, 0, 800], hall: [-175500, 0, 1600] };
const GROUP_OF = { bakery: 'bakery', office: 'office', kitchen: 'kitchen', street: 'street', news: 'news', hall: 'hall' };
let THREE, PT, M;

// ---------------------------------------------------------------- painters
function daySky(o = {}) { return (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, o.top || '#2a64d0'); gr.addColorStop(1, o.hor || '#f6e2c0'); g.fillStyle = gr; g.fillRect(0, 0, w, h); const R = PT.rng(o.seed || 4);
  for (let i = 0; i < 8; i++) { const x = R() * w, y = h * (0.12 + R() * 0.3), s = 40 + R() * 70; g.fillStyle = 'rgba(255,255,255,0.88)'; for (let j = 0; j < 4; j++) { g.beginPath(); g.ellipse(x + j * s * 0.5, y - (j % 2) * s * 0.2, s * 0.6, s * 0.32, 0, 0, TAU); g.fill(); } }
  const base = h * 0.86; g.fillStyle = o.city || '#6a6a88'; g.beginPath(); g.moveTo(0, h); let x = 0; while (x < w) { const bw = 30 + R() * 60, bh = 40 + R() * (o.tall ? 180 : 80); g.lineTo(x, base - bh); g.lineTo(x + bw, base - bh); x += bw; } g.lineTo(w, h); g.closePath(); g.fill();
  if (o.dome) { const cx = w * 0.55, by = base - 60; g.fillStyle = '#e8e2d8'; g.fillRect(cx - 160, by, 320, 70); g.beginPath(); g.ellipse(cx, by, 70, 80, 0, Math.PI, 0); g.fill(); g.fillRect(cx - 80, by - 10, 160, 14); g.fillRect(cx - 6, by - 120, 12, 40);
    g.fillStyle = 'rgba(150,140,160,0.5)'; for (let i = -6; i <= 6; i++) g.fillRect(cx + i * 22 - 3, by + 14, 6, 50); }
  g.fillStyle = 'rgba(255,255,255,0.6)'; for (let i = 0; i < 40; i++) g.fillRect(R() * w, base - R() * 120, 4, 6); }; }
function checkerTex(c1, c2, n = 8) { return (g, w, h) => { for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = (i + j) % 2 ? c2 : c1; g.fillRect(i * w / n, j * h / n, w / n + 1, h / n + 1); }
  PT.modulate(g, w, h, (u, v) => 0.92 + 0.1 * PT.fbm(u, v, 4, 4, 3, 7)); g.strokeStyle = 'rgba(40,30,30,0.25)'; g.lineWidth = 2; for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * w / n, 0); g.lineTo(i * w / n, h); g.moveTo(0, i * h / n); g.lineTo(w, i * h / n); g.stroke(); } }; }
function tileTex(base, band) { return (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); const n = 8; g.strokeStyle = 'rgba(90,80,60,0.45)'; g.lineWidth = 3;
  for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * w / n, 0); g.lineTo(i * w / n, h); g.moveTo(0, i * h / n); g.lineTo(w, i * h / n); g.stroke(); }
  if (band) { g.fillStyle = band; g.fillRect(0, 0, w, h / n); } PT.modulate(g, w, h, (u, v) => 0.94 + 0.08 * PT.fbm(u, v, 6, 6, 2, 3));
  g.fillStyle = 'rgba(255,255,255,0.25)'; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) g.fillRect(i * w / n + 6, j * h / n + 6, w / n * 0.3, 4); }; }
function stripeTex(c1, c2, n = 8, c3) { return (g, w, h) => { for (let i = 0; i < n; i++) { g.fillStyle = c3 ? [c1, c2, c3][i % 3] : i % 2 ? c2 : c1; g.fillRect(i * w / n, 0, w / n + 1, h); } }; }
function signTex(lines, o = {}) { return (g, w, h) => { g.fillStyle = o.bg || '#1e2a22'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.9 + 0.14 * PT.fbm(u, v, 5, 3, 3, 9));
  if (o.rim !== false) { g.strokeStyle = o.rim || '#8a6040'; g.lineWidth = h * 0.06; g.strokeRect(0, 0, w, h); }
  lines.forEach((s, i) => txt(g, s, w / 2, h * (0.5 - (o.lh || 0.16) * (lines.length - 1) + i * 2 * (o.lh || 0.16)), w * 0.86, h * (o.sz || 0.24), { col: (o.cols || [])[i] || '#f4f0e0', font: o.font || SANS })); }; }
const MONTHS = ['JANUARY', 'FEBRUARY', 'MARCH'];
function calTex(mi, day) { return (g, w, h) => { g.fillStyle = '#f6f0e2'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.93 + 0.08 * PT.fbm(u, v, 4, 4, 3, 5));
  g.fillStyle = '#b8242a'; g.fillRect(0, 0, w, h * 0.24); txt(g, MONTHS[mi], w / 2, h * 0.1, w * 0.86, h * 0.12, { col: '#fff6e0', font: SANS }); txt(g, '1943', w / 2, h * 0.2, w * 0.5, h * 0.06, { col: '#ffd890', font: SANS });
  const first = new Date(Date.UTC(1943, mi, 1)).getUTCDay(), nd = new Date(Date.UTC(1943, mi + 1, 0)).getUTCDate(), cw = w / 7, ch = h * 0.7 / 6;
  ['S', 'M', 'T', 'W', 'T', 'F', 'S'].forEach((d, i) => txt(g, d, cw * (i + 0.5), h * 0.27, cw, h * 0.035, { col: '#6a5a50', font: SANS }));
  for (let d = 1; d <= nd; d++) { const k = first + d - 1, cx = cw * (k % 7 + 0.5), cy = h * 0.3 + ch * (Math.floor(k / 7) + 0.5);
    txt(g, String(d), cx, cy, cw * 0.8, ch * 0.42, { col: k % 7 === 0 ? '#b8242a' : '#2a2430', font: SANS });
    if (d === day) { g.strokeStyle = '#d81e2a'; g.lineWidth = 9; g.beginPath(); g.ellipse(cx, cy, cw * 0.46, ch * 0.44, -0.1, 0, TAU); g.stroke(); } }
  g.strokeStyle = 'rgba(60,50,50,0.5)'; g.lineWidth = 3; g.strokeRect(2, 2, w - 4, h - 4); }; }
function orderTex(g, w, h) { g.fillStyle = '#f6f0e0'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.92 + 0.08 * PT.fbm(u, v, 4, 4, 3, 2));
  txt(g, 'WAR FOOD ORDER', w / 2, h * 0.08, w * 0.86, h * 0.05, { col: '#1a1a22', font: SERIF }); g.fillStyle = '#1a1a22'; g.fillRect(w * 0.08, h * 0.12, w * 0.84, 3);
  txt(g, 'NO SLICED', w / 2, h * 0.22, w * 0.86, h * 0.1, { col: '#c8282a', font: SANS }); txt(g, 'BREAD', w / 2, h * 0.33, w * 0.86, h * 0.1, { col: '#c8282a', font: SANS });
  txt(g, 'EFFECTIVE JAN. 18, 1943', w / 2, h * 0.43, w * 0.86, h * 0.04, { col: '#2a2430', font: SANS });
  g.fillStyle = 'rgba(40,40,50,0.45)'; for (let y = h * 0.5; y < h * 0.8; y += 16) g.fillRect(w * 0.1, y, w * (0.5 + 0.3 * ((y * 7) % 1)), 6);
  g.strokeStyle = '#1e2e8a'; g.lineWidth = 5; g.beginPath(); g.moveTo(w * 0.5, h * 0.9); for (let i = 0; i < 9; i++) g.quadraticCurveTo(w * (0.52 + i * 0.04), h * (0.84 + (i % 2) * 0.08), w * (0.54 + i * 0.04), h * 0.89); g.stroke(); }
function knivesTex(g, w, h) { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#1a2a3a'); gr.addColorStop(1, '#2a3a4a'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#a8282a'; g.fillRect(0, h * 0.78, w, h * 0.22); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(0, h * 0.78, w, 8);
  for (let i = 0; i < 9; i++) { g.save(); g.translate(w * 0.5, h * 0.76); g.rotate(-1.15 + i * 0.29); g.fillStyle = '#5a3018'; g.fillRect(-9, -70, 18, 70); g.fillStyle = '#e4e8f0';
    g.beginPath(); g.moveTo(-10, -70); g.lineTo(-8, -h * 0.58); g.quadraticCurveTo(0, -h * 0.62, 10, -h * 0.56); for (let y = -h * 0.56; y < -70; y += 12) { g.lineTo(10, y); g.lineTo(15, y + 6); } g.lineTo(10, -70); g.closePath(); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.7)'; g.fillRect(-5, -h * 0.55, 3, h * 0.45); g.restore(); }
  g.fillStyle = '#f6ecd0'; g.save(); g.translate(w * 0.5, h * 0.88); g.rotate(-0.03); g.fillRect(-w * 0.3, -h * 0.07, w * 0.6, h * 0.14); txt(g, 'BREAD KNIVES', 0, 0, w * 0.56, h * 0.08, { col: '#b8242a', font: SANS }); g.restore();
  g.fillStyle = 'rgba(255,255,255,0.12)'; g.beginPath(); g.moveTo(w * 0.1, 0); g.lineTo(w * 0.3, 0); g.lineTo(w * 0.05, h); g.lineTo(0, h); g.closePath(); g.fill(); }
function wrapTex(g, w, h) { g.fillStyle = '#f4f2ea'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.9 + 0.14 * PT.fbm(u, v, 8, 3, 3, 4)); g.fillStyle = '#c8282a'; g.fillRect(0, h * 0.4, w, h * 0.22);
  txt(g, 'SLICED', w * 0.3, h * 0.51, w * 0.4, h * 0.16, { col: '#fff', font: SANS }); txt(g, 'SLICED', w * 0.8, h * 0.51, w * 0.4, h * 0.16, { col: '#fff', font: SANS }); }
function waxTex(g, w, h) { g.fillStyle = '#eef0ec'; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 6) { g.fillStyle = `rgba(200,205,215,${0.2 + 0.2 * Math.sin(x * 0.3)})`; g.fillRect(x, 0, 3, h); } }
function plateTex(g, w, h) { g.fillStyle = '#c8282a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#f2d890'; g.lineWidth = 8; g.strokeRect(6, 6, w - 12, h - 12); txt(g, 'KWIK-SLICE', w / 2, h / 2, w * 0.84, h * 0.5, { col: '#fff4d0', font: SANS }); }
function noticeTex(g, w, h) { g.fillStyle = '#fbf6e8'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.94 + 0.06 * PT.fbm(u, v, 4, 4, 3, 8)); g.fillStyle = '#c8282a'; g.fillRect(0, 0, w, h * 0.2);
  txt(g, 'BY ORDER', w / 2, h * 0.1, w * 0.86, h * 0.13, { col: '#fff', font: SANS }); txt(g, 'NO BREAD', w / 2, h * 0.38, w * 0.9, h * 0.16, { col: '#1a1a22', font: SANS }); txt(g, 'SLICED', w / 2, h * 0.57, w * 0.9, h * 0.16, { col: '#c8282a', font: SANS });
  txt(g, 'ON THESE PREMISES', w / 2, h * 0.76, w * 0.9, h * 0.07, { col: '#1a1a22', font: SANS }); txt(g, 'JAN. 18, 1943', w / 2, h * 0.88, w * 0.6, h * 0.06, { col: '#5a5050', font: SANS }); }
function priceTex(arrow) { return (g, w, h) => { g.fillStyle = '#1e2a22'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.9 + 0.14 * PT.fbm(u, v, 5, 3, 3, 9)); g.strokeStyle = '#8a6040'; g.lineWidth = h * 0.06; g.strokeRect(0, 0, w, h);
  txt(g, 'BREAD', w * 0.4, h * 0.3, w * 0.6, h * 0.22, { col: '#f4f0e0', font: SANS }); txt(g, 'PRICES', w * 0.4, h * 0.62, w * 0.6, h * 0.2, { col: '#ffd060', font: SANS });
  if (arrow) { g.fillStyle = '#7aff8a'; g.beginPath(); g.moveTo(w * 0.8, h * 0.85); g.lineTo(w * 0.68, h * 0.55); g.lineTo(w * 0.76, h * 0.55); g.lineTo(w * 0.76, h * 0.15); g.lineTo(w * 0.84, h * 0.15); g.lineTo(w * 0.84, h * 0.55); g.lineTo(w * 0.92, h * 0.55); g.closePath(); g.fill(); } }; }
function posterTex(g, w, h) { g.fillStyle = '#f4e6c0'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.9 + 0.12 * PT.fbm(u, v, 4, 6, 3, 5)); g.fillStyle = '#2a5a8a'; g.fillRect(0, 0, w, h * 0.2);
  txt(g, 'FRESH DAILY', w / 2, h * 0.1, w * 0.9, h * 0.1, { col: '#fff4d8', font: SANS }); g.save(); g.translate(w * 0.5 - 300 * 0.36, h * 0.18); g.scale(0.36, 0.36); drawLoafy(g, {}, { expr: 'happy', pose: 'wave', t: 4 }); g.restore();
  txt(g, 'BREAD', w / 2, h * 0.82, w * 0.9, h * 0.12, { col: '#c8302a', font: SANS }); g.strokeStyle = '#2a2420'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10); }
function blindsTex(g, w, h) { g.clearRect(0, 0, w, h); for (let y = 0; y < h; y += 24) { g.fillStyle = 'rgba(240,228,200,0.95)'; g.fillRect(0, y, w, 14); g.fillStyle = 'rgba(120,100,80,0.6)'; g.fillRect(0, y + 14, w, 2); } }
function envTex(g, w, h) { g.fillStyle = '#f4ecd8'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(90,70,60,0.6)'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 0); g.lineTo(w / 2, h * 0.55); g.lineTo(w, 0); g.stroke(); g.fillStyle = '#c8282a'; g.fillRect(w * 0.78, h * 0.1, w * 0.14, h * 0.2); }

function materials() { const { toon, mkTex: T } = H, C = H.M, m = { ...C }, vc = C.vc, em = C.em;
  m.paint = vc(); m.dark = vc({ emissive: 0x040406 }); m.metal = vc({ map: T(256, 256, (g, w, h) => PT.metal(g, w, h, { base: '#8a8e96' })) }); m.enamel = vc({ emissive: 0x100604 });
  m.wood = vc({ map: T(512, 512, (g, w, h) => PT.planks(g, w, h, { base: '#7a5638', n: 8, seed: 51 })) }); m.panel = vc({ map: T(512, 512, (g, w, h) => PT.planks(g, w, h, { base: '#5a3424', n: 6, seed: 23 })) });
  m.floorB = toon({ map: T(512, 512, checkerTex('#e8dcc4', '#3a6a5a', 8), [1 / 2.4, 1 / 2.4]) }); m.floorK = toon({ map: T(512, 512, checkerTex('#f2e8d4', '#b8323a', 8), [1 / 2.4, 1 / 2.4]) });
  m.tileW = vc({ map: T(512, 512, tileTex('#f0e8d0', '#2e7a5a')) }); m.tileK = vc({ map: T(512, 512, tileTex('#f2f0e6')) }); m.plaster = vc({ map: T(256, 256, (g, w, h) => { g.fillStyle = '#e8d8b8'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.9 + 0.12 * PT.fbm(u, v, 5, 5, 3, 3)); }) });
  m.brick = vc({ map: T(512, 512, (g, w, h) => PT.brick(g, w, h, { base: '#8a3a2a' }), [1, 1]) }); m.pave = toon({ map: T(512, 512, (g, w, h) => PT.stone(g, w, h, { base: '#8a8690' }), [1 / 1.2, 1 / 1.2]) });
  m.stone = vc({ map: T(256, 256, (g, w, h) => PT.stone(g, w, h, { base: '#d8d2c4' })) });
  m.crust = vc({ emissive: 0x2a1004 }); m.crumb = toon({ color: 0xf6e2b0, emissive: 0x3a2a10 }); m.crustT = toon({ color: 0xb8642a, emissive: 0x2a1004 });
  m.sky = new THREE.MeshBasicMaterial({ map: T(1024, 512, daySky({})), fog: false }); m.skyO = new THREE.MeshBasicMaterial({ map: T(1024, 512, daySky({ dome: 1, seed: 9 })), fog: false });
  m.skyN = new THREE.MeshBasicMaterial({ map: T(1024, 512, daySky({ tall: 1, seed: 12, city: '#5a6080' })), fog: false });
  for (const k of ['sky', 'skyO', 'skyN']) m[k].color.setScalar(1.08);
  m.calJ = em(T(512, 640, calTex(0, 18)), 0x302820); m.calM = em(T(512, 640, calTex(2, 8)), 0x302820); m.calF = em(T(512, 640, calTex(1, 0)), 0x302820); for (const k of ['calJ', 'calM', 'calF']) { m[k].emissiveIntensity = 0.5; m[k].side = THREE.DoubleSide; }
  m.order = em(T(400, 560, orderTex), 0x3a3830); m.order.emissiveIntensity = 0.55;
  m.knives = em(T(512, 512, knivesTex), 0x202020); m.knives.emissiveIntensity = 0.8;
  m.wrap = vc({ map: T(256, 128, wrapTex) }); m.wax = toon({ map: T(256, 256, waxTex), emissive: 0x0c0c0c }); m.wax.color.setScalar(0.85);
  m.plate = em(T(256, 96, plateTex), 0x300808); m.plate.emissiveIntensity = 0.5; m.notice = em(T(300, 400, noticeTex), 0x3a3830); m.notice.emissiveIntensity = 0.55;
  m.price0 = em(T(400, 260, priceTex(0)), 0x202020); m.price1 = em(T(400, 260, priceTex(1)), 0x202020); m.price0.emissiveIntensity = m.price1.emissiveIntensity = 0.7;
  m.poster = em(T(400, 600, posterTex), 0x3a3020); m.poster.emissiveIntensity = 0.45;
  m.signBake = em(T(512, 128, signTex(['BAKERY'], { bg: '#2a5a3a', cols: ['#ffd890'], sz: 0.6, rim: '#d8b060' })), 0x202020); m.signBake.emissiveIntensity = 0.6;
  m.signHW = em(T(512, 128, signTex(['HARDWARE'], { bg: '#1a2a4a', cols: ['#f2e0a0'], sz: 0.6, rim: '#c8a050' })), 0x202020); m.signHW.emissiveIntensity = 0.6;
  m.signNews = em(T(512, 160, signTex(['LETTERS TO THE EDITOR'], { bg: '#f2ece0', cols: ['#1a1a22'], sz: 0.36, rim: '#1a1a22', font: SERIF })), 0x302820); m.signNews.emissiveIntensity = 0.5;
  m.signHall = em(T(512, 128, signTex(['CITY HALL'], { bg: '#e8e2d4', cols: ['#2a2a3a'], sz: 0.6, rim: false, font: SERIF })), 0x202020); m.signHall.emissiveIntensity = 0.4;
  m.bunting = vc({ map: T(256, 64, stripeTex('#c8282a', '#f4f0e6', 9, '#2a3a8a')) }); m.awnR = vc({ map: T(512, 256, stripeTex('#b8282a', '#f2ece0', 10)) }); m.awnG = vc({ map: T(512, 256, stripeTex('#2a7a4a', '#f2ece0', 10)) });
  m.env = vc({ map: T(128, 96, envTex) }); m.blinds = new THREE.MeshBasicMaterial({ map: T(256, 256, blindsTex), transparent: true, fog: false }); m.blinds.color.setScalar(0.95);
  m.glass = toon({ color: 0x9ab8e8, transparent: true, opacity: 0.3, depthWrite: false, emissive: 0x1a2a4a });
  m.chrome = vc({ emissive: 0x2a2a30 }); m.red = vc({ emissive: 0x200404 }); m.cloth = vc({ map: T(256, 256, (g, w, h) => PT.fabric(g, w, h, { base: '#f2e8e0', seed: 3 })) });
  m.sack = vc({ map: T(256, 256, (g, w, h) => PT.fabric(g, w, h, { base: '#a8906a', seed: 4 })) });
  return m; }

// ---------------------------------------------------------------- bread geometry (slice silhouette in XY, extruded along +z, centred)
const _GC = new Map();
function slicePts(w, h) { const P = [[-w / 2 + 0.006, 0], [w / 2 - 0.006, 0], [w / 2, h * 0.6]]; const r = w * 0.3;
  for (let i = 0; i <= 8; i++) { const a = -0.35 + (Math.PI * 0.7) * i / 8; P.push([w / 2 - r * 0.85 + Math.cos(a) * r, h * 0.6 + Math.sin(a) * r * 1.1]); }
  for (let i = 0; i <= 8; i++) { const a = Math.PI * 0.3 + (Math.PI * 0.7 + 0.35) * i / 8; P.push([-w / 2 + r * 0.85 + Math.cos(a) * r, h * 0.6 + Math.sin(a) * r * 1.1]); }
  P.push([-w / 2, h * 0.6]); return P; }
function breadGeo(w, h, d) { const k = `${w}|${h}|${d}`; if (_GC.has(k)) return _GC.get(k); const s = new THREE.Shape(); slicePts(w, h).forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: Math.min(0.006, d * 0.3), bevelThickness: Math.min(0.006, d * 0.3), bevelSegments: 2, curveSegments: 6 }); g.translate(0, 0, -d / 2); _GC.set(k, g); return g; }
function crumbGeo(w, h) { const k = `c${w}|${h}`; if (_GC.has(k)) return _GC.get(k); const s = new THREE.Shape(); slicePts(w * 0.84, h * 0.84).forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath();
  const g = new THREE.ShapeGeometry(s, 6); g.translate(0, h * 0.06, 0); _GC.set(k, g); return g; }
// a loaf of n slices along local x (slice faces = +-x). set(fan, cut): fan spreads the slices, cut 0 hides the inner crumb faces (whole loaf)
function makeLoaf(parent, n, o = {}) { const w = o.w || 0.2, h = o.h || 0.16, th = o.th || 0.026, g = new THREE.Group(); parent.add(g); const sl = [];
  for (let i = 0; i < n; i++) { const s = new THREE.Group(); g.add(s); const c = mesh(s, breadGeo(w, h, th), M.crustT, 0, 0, 0, 0, 0, 0, true); c.castShadow = true;
    const bz = th / 2 + Math.min(0.006, th * 0.3) + 0.0025, a = mesh(s, crumbGeo(w, h), M.crumb, 0, 0, bz, 0, 0, 0, false), b = mesh(s, crumbGeo(w, h), M.crumb, 0, 0, -bz, 0, Math.PI, 0, false); s.rotation.y = Math.PI / 2; sl.push({ s, a, b }); }
  const API = { g, sl, set(fan = 0, cut = 1, show = n) { sl.forEach((q, i) => { const x = (i - (n - 1) / 2) * th + (i - (n - 1) / 2) * fan * 0.09; q.s.position.set(x, 0, 0); q.s.rotation.set(0, Math.PI / 2, (i - (n - 1) / 2) * fan * 0.06);
    q.s.visible = i < show; q.a.visible = q.b.visible = cut > 0.5 || i === 0 || i === n - 1; }); } }; API.set(0, 0); return API; }
function kitLoaf(K, x, y, z, ry, s = 1, c = 0xb8642a) { K.put(M.crust, breadGeo(0.2, 0.16, 0.34), x, y, z, 0, ry, 0, s, s, s, c); }

// ================================================================= BAKERY
function buildBakery(root) { const R = PT.rng(1943), K = new Kit();
  const fl = mesh(root, planeUV(14, 12, 14 / 1.2, 12 / 1.2), M.floorB, 0, 0, -1, -Math.PI / 2, 0, 0, false); fl.receiveShadow = true;
  K.box(M.tileW, -6, 6, 0, 1.5, -3.3, -3.2, 0xffffff, 0.005); K.box(M.plaster, -6, 6, 1.5, 4.2, -3.3, -3.2, 0xc8a478, 0.005); K.box(M.wood, -6, 6, 1.46, 1.56, -3.22, -3.12, 0x3a6a4a, 0.01);
  for (const s of [-1, 1]) { K.box(M.tileW, s * 4.2 - 0.05, s * 4.2 + 0.05, 0, 1.5, -3.2, 3, 0xffffff, 0.005); K.box(M.plaster, s * 4.2 - 0.05, s * 4.2 + 0.05, 1.5, 4.2, -3.2, 3, 0xc8a478, 0.005); }
  // racks of loaves on the back wall
  for (const x0 of [-3.4, -1.9, 1.9, 3.4]) { for (const y of [0.4, 0.95, 1.5, 2.05]) { K.box(M.wood, x0 - 0.65, x0 + 0.65, y - 0.03, y, -3.15, -2.7, 0x6a4428, 0.01); for (let i = 0; i < 4; i++) kitLoaf(K, x0 - 0.45 + i * 0.3, y + 0.002, -2.92, Math.PI / 2 + (R() - 0.5) * 0.2, 0.9 + R() * 0.15, [0xb8642a, 0xc87a34, 0xa85a22][(R() * 3) | 0]); }
    for (const s of [-1, 1]) K.box(M.wood, x0 + s * 0.65 - 0.03, x0 + s * 0.65 + 0.03, 0, 2.3, -3.15, -2.7, 0x5a3820, 0.01); }
  // KWIK-SLICE machine (centre): enamel cabinet, steel conveyor deck, blade housing with vertical blades
  K.box(M.enamel, -0.95, 0.95, 0, 0.86, -1.55, -0.85, 0xc8282a, 0.04); K.box(M.chrome, -1.0, 1.0, 0.86, 0.92, -1.6, -0.8, 0xc8ccd4, 0.02); K.box(M.dark, -0.95, 0.95, 0.0, 0.08, -1.56, -0.84, 0x1a1a1e, 0.02);
  K.box(M.chrome, -0.22, 0.22, 0.92, 1.42, -1.55, -0.85, 0xd8dce4, 0.04); K.box(M.dark, -0.2, 0.2, 1.0, 1.3, -0.86, -0.84, 0x101014, 0.01);
  for (let i = 0; i < 9; i++) K.box(M.chrome, -0.18 + i * 0.045, -0.172 + i * 0.045, 1.02, 1.28, -0.87, -0.85, 0xf2f4f8, 0.002);
  for (const x of [-0.9, 0.9]) K.put(M.dark, cyl(0.05, 0.05, 0.72, 12), x, 0.94, -1.2, Math.PI / 2, 0, 0, 1, 1, 1, 0x2a2a30);
  K.beam(M.chrome, [-1.0, 0.7, -1.5], [-1.2, 1.15, -1.55], 0.03, 0xd8dce4, true); K.put(M.red, sph(0.06, 10, 8), -1.2, 1.17, -1.55, 0, 0, 0, 1, 1, 1, 0x1a1a1a);
  // wrapping table (right) with a wax-paper roll and wrapped loaves
  K.box(M.wood, 1.6, 3.2, 0.82, 0.88, -1.6, -0.7, 0x8a6040, 0.02); for (const [x, z] of [[1.7, -1.5], [3.1, -1.5], [1.7, -0.8], [3.1, -0.8]]) K.box(M.wood, x - 0.04, x + 0.04, 0, 0.82, z - 0.04, z + 0.04, 0x6a4428, 0.01);
  for (const x of [2.0, 2.9]) K.box(M.metal, x - 0.03, x + 0.03, 0.88, 1.2, -1.45, -1.39, 0x8a8e96, 0.01);
  for (let i = 0; i < 5; i++) K.cb(M.wrap, 0.36, 0.17, 0.22, 2.25 + (i % 3) * 0.3, 0.97 + Math.floor(i / 3) * 0.18, -0.95, 0xd8d0c0, 0, 0.05 * (R() - 0.5), 0, 0.06);
  // front counter (left) with a cash register
  K.box(M.wood, -3.6, -1.6, 0, 0.95, -0.6, 0.1, 0x6a4428, 0.03); K.box(M.wood, -3.65, -1.55, 0.95, 1.0, -0.65, 0.15, 0x3a2418, 0.02); K.box(M.chrome, -3.3, -2.8, 1.0, 1.35, -0.45, -0.05, 0xb8a060, 0.04);
  for (let i = 0; i < 3; i++) kitLoaf(K, -2.4 + i * 0.26, 1.0, -0.2, 0.2 * i, 1, 0xc87a34);
  // pendant lamps
  for (const x of [-1.2, 1.4]) { K.beam(M.dark, [x, 4.2, -1.2], [x, 2.75, -1.2], 0.012, 0x1a1a1a); K.put(M.awnG, new THREE.ConeGeometry(0.28, 0.22, 16, 1, true), x, 2.65, -1.2, 0, 0, 0, 1, 1, 1, 0x2a6a4a); }
  K.build(root);
  mesh(root, plane(0.36, 0.13), M.plate, 0, 0.62, -0.845, 0, 0, 0, false);
  const notice = mesh(root, plane(0.36, 0.48), M.notice, 0, 1.18, -0.83, 0, 0, 0, false);
  const price = mesh(root, plane(1.1, 0.72), M.price0, -2.6, 2.78, -3.1, 0, 0, 0, false);
  mesh(root, plane(0.7, 1.05), M.poster, 0.0, 2.3, -3.18, 0, 0, 0, false); mesh(root, plane(2.4, 0.6), M.signBake, 0, 3.4, -3.18, 0, 0, 0, false);
  const roll = mesh(root, cyl(0.09, 0.09, 0.9, 20), M.wax, 2.45, 1.2, -1.42, 0, 0, Math.PI / 2, true); const sheet = mesh(root, plane(0.86, 0.5), M.wax, 2.45, 0.9, -1.2, -1.3, 0, 0, false); sheet.material = M.wax;
  // live loaves: one rides the conveyor in, one fans out sliced on the out side, one on the wrapping table
  const feed = makeLoaf(root, 14), out = makeLoaf(root, 14), table = makeLoaf(root, 12); feed.g.position.set(-0.6, 0.93, -1.2); out.g.position.set(0.55, 0.93, -1.2); table.g.position.set(2.35, 0.89, -1.25); out.set(0.4, 1); table.set(0.15, 1);
  const lampG = [-1.2, 1.4].map((x) => glowAt(root, [x, 2.55, -1.2], 0.9, '#ffd080', 0.55));
  const winSky = mesh(root, plane(40, 20), M.sky, 0, 6, -30, 0, 0, 0, false);
  const shafts = [shaftAt(root, [-2.2, 2.0, -1.0], 1.2, 4.2, 0.3, 0.42, 0.14), shaftAt(root, [1.8, 2.0, -0.4], 1.0, 4.0, -0.2, 0.38, 0.12)];
  const dust = motes(root, 60, [-3, 3, 0.6, 3.2, -3, 1], 17, 0.008);
  return { notice, price, feed, out, table, lampG, shafts, dust, roll };
}

// ================================================================= OFFICE
function buildOffice(root) { const R = PT.rng(1942), K = new Kit();
  K.box(M.wood, -5, 5, -0.05, 0, -4, 3, 0x6a4428, 0.01); K.box(M.panel, -5, 5, 0, 3.6, -3.1, -3.0, 0xffffff, 0.01); for (const s of [-1, 1]) K.box(M.panel, s * 4.5 - 0.05, s * 4.5 + 0.05, 0, 3.6, -3.1, 3, 0xffffff, 0.01);
  K.box(M.wood, -5, 5, 1.0, 1.08, -3.0, -2.95, 0x3a2018, 0.01); K.box(M.wood, -5, 5, 3.4, 3.6, -3.0, -2.9, 0x3a2018, 0.01);
  // desk, chair, lamp, phone, trays, papers
  K.box(M.wood, -1.3, 1.3, 0.74, 0.82, -2.0, -0.95, 0x5a3020, 0.03); K.box(M.wood, -1.25, -0.45, 0, 0.74, -1.95, -1.0, 0x4a2618, 0.02); K.box(M.wood, 0.45, 1.25, 0, 0.74, -1.95, -1.0, 0x4a2618, 0.02);
  K.box(M.dark, -0.35, 0.35, 0.4, 1.35, -2.6, -2.5, 0x3a1e14, 0.05); K.box(M.dark, -0.32, 0.32, 0.4, 0.48, -2.55, -2.1, 0x3a1e14, 0.03);
  K.put(M.metal, cyl(0.09, 0.11, 0.03, 12), 0.95, 0.84, -1.75, 0, 0, 0, 1, 1, 1, 0xb8a060); K.beam(M.metal, [0.95, 0.84, -1.75], [0.95, 1.12, -1.75], 0.015, 0xb8a060); K.put(M.paint, cyl(0.07, 0.17, 0.12, 14, true), 0.95, 1.15, -1.7, 0.4, 0, 0, 1, 1, 1, 0x1a6a3a);
  K.put(M.dark, sph(0.07, 10, 8), -0.95, 0.88, -1.7, 0, 0, 0, 1.4, 0.6, 1, 0x101010); K.box(M.dark, -1.05, -0.85, 0.82, 0.86, -1.8, -1.6, 0x141414, 0.02);
  K.box(M.wood, -0.75, -0.35, 0.82, 0.9, -1.85, -1.55, 0x8a6040, 0.01); for (let i = 0; i < 6; i++) K.box(M.paint, -0.72, -0.38, 0.86 + i * 0.008, 0.865 + i * 0.008, -1.82, -1.58, 0xf2ece0, 0.001);
  // bookcase + filing cabinet, wall clock
  K.box(M.wood, -4.3, -3.0, 0, 2.6, -2.95, -2.6, 0x4a2618, 0.02); for (let s = 0; s < 4; s++) { K.box(M.wood, -4.28, -3.02, 0.4 + s * 0.6, 0.44 + s * 0.6, -2.94, -2.62, 0x3a1e14, 0.005); for (let i = 0; i < 9; i++) K.box(M.paint, -4.2 + i * 0.125, -4.1 + i * 0.125, 0.44 + s * 0.6, 0.44 + s * 0.6 + 0.3 + R() * 0.08, -2.9, -2.7, [0x8a2a2a, 0x2a4a6a, 0x3a5a3a, 0x6a5a3a][(R() * 4) | 0], 0.005); }
  K.box(M.metal, 3.0, 3.8, 0, 1.4, -2.95, -2.45, 0x5a6058, 0.02); for (const y of [0.3, 0.75, 1.2]) K.box(M.chrome, 3.3, 3.5, y, y + 0.04, -2.44, -2.42, 0xc8c8c0, 0.005);
  K.put(M.wood, cyl(0.26, 0.26, 0.06, 24), 0.4, 2.9, -2.95, Math.PI / 2, 0, 0, 1, 1, 1, 0x3a2018); K.put(M.paint, cyl(0.22, 0.22, 0.02, 24), 0.4, 2.9, -2.91, Math.PI / 2, 0, 0, 1, 1, 1, 0xf2ece0);
  K.beam(M.dark, [0.4, 2.9, -2.89], [0.4, 3.06, -2.89], 0.015, 0x101010); K.beam(M.dark, [0.4, 2.9, -2.89], [0.5, 2.88, -2.89], 0.015, 0x101010);
  // window frame (right of the desk)
  K.box(M.wood, 1.4, 3.0, 1.0, 1.08, -3.05, -2.85, 0xe8e0d0, 0.01); K.box(M.wood, 1.4, 3.0, 3.0, 3.08, -3.05, -2.85, 0xe8e0d0, 0.01); for (const x of [1.4, 2.2, 3.0]) K.box(M.wood, x - 0.04, x + 0.04, 1.0, 3.08, -3.05, -2.85, 0xe8e0d0, 0.01);
  K.build(root);
  mesh(root, plane(1.6, 2.0), M.skyO, 2.2, 2.04, -3.06, 0, 0, 0, false).material = M.skyO; nond(mesh(root, plane(1.6, 2.0), M.blinds, 2.2, 2.04, -2.9, 0, 0, 0, false)).renderOrder = 3;
  const cal = mesh(root, plane(1.0, 1.25), M.calJ, -1.6, 2.1, -2.93, 0, 0, 0, false);
  const flipP = new THREE.Group(); flipP.position.set(-1.6, 2.72, -2.92); root.add(flipP); const page = mesh(flipP, plane(1.0, 1.25), M.calJ, 0, -0.625, 0, 0, 0, 0, false); flipP.visible = false;
  const order = mesh(root, plane(0.32, 0.44), M.order, 0.05, 0.825, -1.45, -Math.PI / 2, 0, 0.12, false);
  const lampG = glowAt(root, [0.95, 1.08, -1.65], 1.1, '#ffd890', 0.5);
  const shafts = [shaftAt(root, [1.6, 1.6, -1.6], 1.6, 4.0, -0.5, -0.55, 0.2, 0xffe0b0), shaftAt(root, [2.4, 1.6, -1.2], 1.2, 4.0, -0.5, -0.55, 0.16, 0xffe0b0)];
  const dust = motes(root, 40, [-2, 3, 0.8, 3, -2.8, 0], 21, 0.007);
  return { cal, flipP, page, order, lampG, shafts, dust };
}

// ================================================================= KITCHEN
function buildKitchen(root) { const R = PT.rng(1941), K = new Kit();
  const fl = mesh(root, planeUV(12, 10, 12 / 1.2, 10 / 1.2), M.floorK, 0, 0, -1, -Math.PI / 2, 0, 0, false); fl.receiveShadow = true;
  K.box(M.tileK, -5, 5, 0, 1.3, -3.2, -3.1, 0xe8f4f0, 0.005); K.box(M.plaster, -5, 5, 1.3, 3.8, -3.2, -3.1, 0xfff4dc, 0.005); for (const s of [-1, 1]) K.box(M.plaster, s * 4 - 0.05, s * 4 + 0.05, 0, 3.8, -3.2, 3, 0xfff4dc, 0.005);
  // base cabinets + worktop, wall cabinets (mint), sink under the window
  for (let i = -3; i <= 3; i++) { const x = i * 0.9; if (i === 0) continue; K.box(M.paint, x - 0.43, x + 0.43, 0.1, 0.88, -3.1, -2.5, 0x8ad0b8, 0.03); K.box(M.chrome, x - 0.1, x + 0.1, 0.72, 0.75, -2.5, -2.46, 0xd8dce4, 0.01);
    if (Math.abs(i) > 1) { K.box(M.paint, x - 0.43, x + 0.43, 1.9, 2.8, -3.1, -2.75, 0x8ad0b8, 0.03); K.box(M.chrome, x - 0.1, x + 0.1, 2.0, 2.03, -2.75, -2.71, 0xd8dce4, 0.01); } }
  K.box(M.paint, -3.2, 3.2, 0.88, 0.94, -3.12, -2.45, 0xf2f0e8, 0.02); K.box(M.chrome, -0.42, 0.42, 0.6, 0.9, -3.0, -2.55, 0xe8ecf0, 0.03);
  // window frame + curtains
  K.box(M.paint, -1.0, 1.0, 1.25, 1.32, -3.16, -2.95, 0xf8f8f0, 0.01); K.box(M.paint, -1.0, 1.0, 2.75, 2.82, -3.16, -3.0, 0xf8f8f0, 0.01); for (const x of [-1.0, 0, 1.0]) K.box(M.paint, x - 0.035, x + 0.035, 1.25, 2.82, -3.16, -3.0, 0xf8f8f0, 0.01);
  for (const s of [-1, 1]) K.put(M.cloth, lumpGeo(4 + s, 1, 0.12), s * 1.12, 2.35, -2.98, 0, 0, 0, 0.12, 0.5, 0.05, 0xf8c8c8);
  // toaster, radio, kettle, jars on the worktop
  K.box(M.chrome, 1.5, 1.85, 0.94, 1.17, -2.9, -2.7, 0xe8ecf4, 0.05); K.box(M.dark, 1.55, 1.8, 1.165, 1.18, -2.86, -2.83, 0x101010, 0.005); K.box(M.dark, 1.55, 1.8, 1.165, 1.18, -2.77, -2.74, 0x101010, 0.005);
  K.box(M.wood, -2.3, -1.7, 0.94, 1.3, -2.95, -2.7, 0x7a4a2a, 0.06); K.box(M.cloth, -2.25, -1.95, 1.0, 1.24, -2.69, -2.68, 0xd8c8a0, 0.005); K.put(M.dark, cyl(0.05, 0.05, 0.03, 12), -1.82, 1.12, -2.68, Math.PI / 2, 0, 0, 1, 1, 1, 0x3a2a1a);
  K.put(M.red, sph(0.13, 14, 10), 2.5, 1.06, -2.8, 0, 0, 0, 1, 0.85, 1, 0xc8302a); for (let i = 0; i < 3; i++) K.put(M.paint, cyl(0.07, 0.07, 0.2 - i * 0.03, 14), -2.9 + i * 0.18, 1.04 - i * 0.015, -2.85, 0, 0, 0, 1, 1, 1, 0xf2e8d0);
  // the table with a breadboard
  K.box(M.wood, -1.0, 1.0, 0.72, 0.78, -1.3, -0.4, 0xc8a070, 0.03); for (const [x, z] of [[-0.9, -1.2], [0.9, -1.2], [-0.9, -0.5], [0.9, -0.5]]) K.box(M.wood, x - 0.04, x + 0.04, 0, 0.72, z - 0.04, z + 0.04, 0x8a6040, 0.01);
  K.box(M.cloth, -1.02, 1.02, 0.78, 0.785, -1.32, -0.38, 0xd8f0f8, 0.003); K.box(M.wood, -0.38, 0.38, 0.785, 0.82, -1.05, -0.65, 0xb8844a, 0.02);
  K.put(M.paint, cyl(0.2, 0.18, 0.025, 24), 0.7, 0.8, -0.85, 0, 0, 0, 1, 1, 1, 0xf6f4ee);
  K.build(root);
  const sky = mesh(root, plane(30, 15), M.sky, 0, 4, -20, 0, 0, 0, false);
  const loaf = makeLoaf(root, 12), neat = makeLoaf(root, 12); loaf.g.position.set(-0.05, 0.82, -0.85); loaf.set(0, 0); neat.g.position.set(0.7, 0.815, -0.85); neat.g.rotation.y = 0.5; neat.set(0.25, 1); neat.g.visible = false;
  // hacked slices (uneven, lying on the board)
  const hack = []; for (let i = 0; i < 6; i++) { const th = 0.016 + R() * 0.022, s = new THREE.Group(); root.add(s); mesh(s, breadGeo(0.2, 0.16, th), M.crustT, 0, 0, 0, 0, 0, 0, true); mesh(s, crumbGeo(0.2, 0.16), M.crumb, 0, 0, th / 2 + Math.min(0.006, th * 0.3) + 0.0025, 0, 0, 0, false);
    s.position.set(0.22 + (R() - 0.5) * 0.12, 0.83 + i * 0.022, -0.86 + (R() - 0.5) * 0.12); s.rotation.set(-Math.PI / 2, 0, R() * 3); hack.push(s); }
  const shafts = [shaftAt(root, [0, 1.8, -1.6], 1.6, 4.0, 0, 0.35, 0.24, 0xffe6b8), shaftAt(root, [0.6, 1.8, -1.2], 1.0, 4.0, 0, 0.35, 0.16, 0xffe6b8)];
  const dust = motes(root, 50, [-1.5, 1.5, 0.8, 2.8, -2.5, 0], 23, 0.008);
  return { loaf, neat, hack, shafts, dust };
}

// ================================================================= STREET
function buildStreet(root) { const R = PT.rng(1940), K = new Kit();
  const gr = mesh(root, planeUV(40, 30, 40 / 1.2, 30 / 1.2), M.pave, 0, 0, -5, -Math.PI / 2, 0, 0, false); gr.receiveShadow = true;
  K.box(M.paint, -20, 20, -0.02, 0.0, 2.5, 9, 0x4a4a52, 0.005); K.box(M.stone, -20, 20, 0, 0.12, 2.3, 2.55, 0xb8b2a8, 0.01);
  // hardware store (centre) and the bakery (right): brick facades, display windows, awnings, doors
  K.box(M.brick, -6, 6.6, 0, 6, -3.4, -3.0, 0xffffff, 0.01); K.box(M.dark, -2.4, 1.2, 0.6, 2.6, -3.0, -2.96, 0x1a2a3a, 0.005); K.box(M.wood, -2.5, 1.3, 0.5, 0.62, -3.0, -2.85, 0x2a3a6a, 0.01);
  K.box(M.wood, -2.5, 1.3, 2.6, 2.7, -3.0, -2.9, 0x2a3a6a, 0.01); for (const x of [-2.45, 1.25]) K.box(M.wood, x - 0.05, x + 0.05, 0.5, 2.7, -3.0, -2.9, 0x2a3a6a, 0.01);
  K.box(M.wood, 1.6, 2.6, 0, 2.5, -3.0, -2.94, 0x2a3a6a, 0.01); K.put(M.chrome, sph(0.04, 8, 6), 2.45, 1.2, -2.92, 0, 0, 0, 1, 1, 1, 0xd8b060);
  K.put(M.awnR, new THREE.BoxGeometry(4.4, 0.05, 1.4), -0.6, 3.0, -2.4, -0.3, 0, 0, 1, 1, 1, 0xffffff); for (let i = 0; i < 11; i++) K.put(M.awnR, new THREE.ConeGeometry(0.2, 0.2, 3), -2.6 + i * 0.4, 2.72, -1.75, Math.PI, 0, 0, 1, 1, 1, i % 2 ? 0xf2ece0 : 0xb8282a);
  K.box(M.dark, 3.6, 6.2, 0.6, 2.6, -3.0, -2.96, 0x2a2018, 0.005); K.put(M.awnG, new THREE.BoxGeometry(3.0, 0.05, 1.2), 4.9, 3.0, -2.5, -0.3, 0, 0, 1, 1, 1, 0xffffff);
  for (let i = 0; i < 6; i++) kitLoaf(K, 3.9 + i * 0.4, 0.68, -3.05 + 0.15, Math.PI / 2, 1.2, 0xc87a34);
  // lamp post, bench, crates, a bin
  K.beam(M.dark, [-4.5, 0, -1.2], [-4.5, 3.8, -1.2], 0.06, 0x1e2a24, true, 8); K.put(M.dark, sph(0.22, 12, 8), -4.5, 3.9, -1.2, 0, 0, 0, 1, 1.3, 1, 0x1e2a24);
  K.box(M.wood, -5.6, -4.0, 0.45, 0.52, -2.5, -2.2, 0x6a4428, 0.02); for (const x of [-5.4, -4.2]) K.box(M.dark, x - 0.04, x + 0.04, 0, 0.45, -2.45, -2.25, 0x1a1a1a, 0.01);
  for (const [x, z] of [[2.9, -2.6], [3.2, -2.3]]) K.box(M.wood, x - 0.25, x + 0.25, 0, 0.4, z - 0.2, z + 0.2, 0xb08858, 0.02);
  for (let i = -3; i < 4; i++) K.box(M.stone, i * 2.6 - 1.3, i * 2.6 + 1.3, 6, 6.3, -3.5, -2.9, 0xd8d2c4, 0.02);
  K.build(root);
  mesh(root, plane(3.6, 2.0), M.knives, -0.6, 1.6, -2.95, 0, 0, 0, false); mesh(root, plane(3.0, 0.7), M.signHW, -0.6, 3.6, -2.98, 0, 0, 0, false); mesh(root, plane(2.4, 0.6), M.signBake, 4.9, 3.6, -2.98, 0, 0, 0, false);
  mesh(root, plane(120, 60), M.sky, 0, 22, -40, 0, 0, 0, false);
  const lampG = glowAt(root, [-4.5, 3.9, -1.2], 0.8, '#ffe0a0', 0.25);
  const dust = motes(root, 30, [-4, 4, 0.5, 3, -2.5, 2], 41, 0.008);
  return { lampG, dust };
}

// ================================================================= NEWSROOM
function buildNews(root) { const R = PT.rng(1944), K = new Kit();
  K.box(M.wood, -5, 5, -0.05, 0, -4, 3, 0x5a4030, 0.01); K.box(M.plaster, -5, 5, 0, 3.6, -3.1, -3.0, 0xe8dcc8, 0.01); for (const s of [-1, 1]) K.box(M.plaster, s * 4.5 - 0.05, s * 4.5 + 0.05, 0, 3.6, -3.1, 3, 0xe8dcc8, 0.01);
  K.box(M.wood, -5, 5, 0, 1.0, -3.0, -2.95, 0x5a3424, 0.01);
  // tall windows with the city
  for (const x of [-2.6, 2.6]) { K.box(M.dark, x - 0.8, x + 0.8, 1.2, 3.2, -3.04, -2.98, 0x2a3040, 0.005); K.box(M.paint, x - 0.84, x + 0.84, 1.16, 1.22, -3.0, -2.9, 0x3a3a40, 0.01); K.box(M.paint, x - 0.03, x + 0.03, 1.2, 3.2, -3.0, -2.92, 0x3a3a40, 0.01); }
  // the editor's desk: typewriter, phone, spike
  K.box(M.wood, -1.2, 1.2, 0.74, 0.8, -1.6, -0.7, 0x6a4428, 0.03); for (const [x, z] of [[-1.1, -1.5], [1.1, -1.5], [-1.1, -0.8], [1.1, -0.8]]) K.box(M.wood, x - 0.05, x + 0.05, 0, 0.74, z - 0.05, z + 0.05, 0x4a2e1a, 0.01);
  K.box(M.dark, 0.5, 0.95, 0.8, 0.95, -1.4, -1.05, 0x1a1a1e, 0.04); K.box(M.dark, 0.52, 0.93, 0.95, 1.05, -1.42, -1.32, 0x1a1a1e, 0.03); K.put(M.chrome, cyl(0.025, 0.025, 0.5, 8), 0.72, 1.0, -1.42, 0, 0, Math.PI / 2, 1, 1, 1, 0xd8dce4);
  // mail sacks
  for (const [x, z, s] of [[-2.2, -1.6, 1], [-2.7, -0.9, 0.85], [2.2, -1.8, 0.95], [2.8, -1.0, 0.8]]) K.put(M.sack, lumpGeo(3 + (x > 0 ? 1 : 2), 1, 0.18), x, 0.42 * s, z, 0, R() * 3, 0, 0.42 * s, 0.48 * s, 0.38 * s, 0xffffff);
  // spilled letters on the floor
  for (let i = 0; i < 70; i++) { const a = R() * TAU, d = 0.6 + R() * 2.2; K.cb(M.env, 0.2, 0.004, 0.13, Math.cos(a) * d, 0.004 + R() * 0.01, -1.2 + Math.sin(a) * d * 0.6, 0xffffff, 0, R() * 6, 0, 0.001); }
  K.build(root);
  // the pile on the desk grows (setPile): a group of envelopes, scaled up from the desk top
  const pile = new THREE.Group(); pile.position.set(-0.35, 0.8, -1.15); root.add(pile); const K2 = new Kit();
  for (let i = 0; i < 260; i++) { const r = Math.sqrt(R()) * 0.7, a = R() * TAU, hgt = (1 - r / 0.7) * 0.9 * (0.6 + 0.4 * R()); K2.cb(M.env, 0.2, 0.004, 0.13, Math.cos(a) * r, hgt, Math.sin(a) * r * 0.55, [0xffffff, 0xf0e8ff, 0xfff0e0, 0xe8f4ff][i % 4], (R() - 0.5) * 0.8, R() * 6, (R() - 0.5) * 0.8, 0.001); }
  K2.build(pile);
  mesh(root, plane(3.0, 0.8), M.signNews, 0, 2.7, -2.96, 0, 0, 0, false);
  for (const x of [-2.6, 2.6]) mesh(root, plane(1.6, 2.0), M.skyN, x, 2.2, -3.06, 0, 0, 0, false);
  const lampG = [-0.6, 1.2].map((x) => glowAt(root, [x, 2.4, -1.0], 0.8, '#ffd890', 0.5));
  for (const x of [-0.6, 1.2]) { const K3 = new Kit(); K3.beam(M.dark, [x, 3.6, -1.0], [x, 2.55, -1.0], 0.012, 0x1a1a1a); K3.put(M.awnG, new THREE.ConeGeometry(0.26, 0.2, 16, 1, true), x, 2.48, -1.0, 0, 0, 0, 1, 1, 1, 0x2a6a4a); K3.build(root); }
  const dust = motes(root, 40, [-2, 2, 0.8, 3, -2.5, 0], 27, 0.007);
  return { pile, lampG, dust };
}

// ================================================================= CITY HALL
function buildHall(root) { const R = PT.rng(1945), K = new Kit();
  const gr = mesh(root, planeUV(40, 30, 40 / 1.2, 30 / 1.2), M.pave, 0, 0, -5, -Math.PI / 2, 0, 0, false); gr.receiveShadow = true;
  for (let i = 0; i < 5; i++) K.box(M.stone, -8, 8, 0, 0.18 * (5 - i), -3.0 - i * 0.4, -2.6 - i * 0.4, 0xe8e2d4, 0.01);
  K.box(M.stone, -8, 8, 0, 7, -5.4, -5.0, 0xe2dccc, 0.01); for (let i = -3; i <= 3; i++) { K.put(M.stone, cyl(0.32, 0.36, 5.2, 18), i * 2.0, 3.5, -4.6, 0, 0, 0, 1, 1, 1, 0xf2ece0); K.box(M.stone, i * 2.0 - 0.45, i * 2.0 + 0.45, 0.9, 1.0, -5.0, -4.2, 0xe8e2d4, 0.01); K.box(M.stone, i * 2.0 - 0.45, i * 2.0 + 0.45, 6.1, 6.25, -5.0, -4.2, 0xe8e2d4, 0.01); }
  K.box(M.stone, -8, 8, 6.25, 7.0, -5.0, -4.0, 0xe8e2d4, 0.02);
  // podium with bunting and three radio microphones
  K.box(M.wood, -0.45, 0.45, 0, 1.12, -1.3, -0.8, 0x5a3020, 0.03); K.box(M.wood, -0.5, 0.5, 1.12, 1.18, -1.35, -0.75, 0x3a2018, 0.02);
  for (const [x, a] of [[-0.24, -0.3], [0, 0], [0.24, 0.3]]) { K.beam(M.chrome, [x, 1.18, -0.95], [x + a * 0.25, 1.22, -0.7], 0.012, 0x8a8e96, true); K.put(M.chrome, cyl(0.04, 0.04, 0.1, 14), x + a * 0.25, 1.25, -0.68, 0.3, 0, 0, 1, 1, 1, 0xc8ccd4); }
  // flag poles with bunting swags along the steps
  for (const x of [-4, 4]) K.beam(M.chrome, [x, 0, -2.2], [x, 4.2, -2.2], 0.04, 0xd8dce4, true);
  K.build(root);
  mesh(root, plane(0.92, 0.5), M.bunting, 0, 0.8, -0.749, 0, 0, 0, false);
  for (let i = -3; i <= 2; i++) mesh(root, plane(2.0, 0.35), M.bunting, i * 2 + 1, 5.6, -4.25, 0, 0, 0, false);
  mesh(root, plane(4.0, 0.9), M.signHall, 0, 6.6, -3.98, 0, 0, 0, false);
  mesh(root, plane(120, 60), M.sky, 0, 24, -40, 0, 0, 0, false);
  const dust = motes(root, 30, [-3, 3, 0.5, 3, -2, 2], 33, 0.008);
  return { dust };
}

// ================================================================= lights, grades, API
const SET_LIGHT = {
  bakery: { top: '#000000', hor: '#3a2416', fog: '#3a2416', fogN: 10, fogF: 60, sky: '#ffe0b0', ground: '#4a3020', hemiI: 1.0, fillCol: '#7a88e0', fillI: 0.42, sunCol: '#ffe2b0', sunI: 2.4, az: 30, el: 52, disc: '#000000', clouds: false, shadow: true, cardTint: '#fff2e2', fxTint: '#ffffff', shafts: 0 },
  office: { top: '#000000', hor: '#3a2a1e', fog: '#3a2a1e', fogN: 10, fogF: 60, sky: '#ffe8c8', ground: '#5a3a28', hemiI: 0.95, fillCol: '#7a88d8', fillI: 0.4, sunCol: '#ffd8a0', sunI: 2.6, az: -40, el: 34, disc: '#000000', clouds: false, shadow: true, cardTint: '#fff0e2', fxTint: '#ffffff', shafts: 0 },
  kitchen: { top: '#000000', hor: '#4a3a2a', fog: '#f4e6d0', fogN: 14, fogF: 70, sky: '#ffeccc', ground: '#8a5a4a', hemiI: 1.05, fillCol: '#8aa0f0', fillI: 0.42, sunCol: '#fff0d0', sunI: 3.2, az: 15, el: 40, disc: '#000000', clouds: false, shadow: true, cardTint: '#ffffff', fxTint: '#ffffff', shafts: 0 },
  street: { top: '#2a64d0', hor: '#f6e2c0', fog: '#e8e0d8', fogN: 30, fogF: 200, sky: '#a8c0f0', ground: '#6a5a48', hemiI: 0.8, fillCol: '#7d93e6', fillI: 0.38, sunCol: '#fff0d0', sunI: 3.8, az: 40, el: 38, disc: '#fffbe8', discSize: 0.002, clouds: true, stars: 0, cardTint: '#ffffff', fxTint: '#ffffff', shafts: 0 },
  news: { top: '#000000', hor: '#2a2018', fog: '#2a2018', fogN: 10, fogF: 50, sky: '#ffd8a0', ground: '#3a2a20', hemiI: 0.85, fillCol: '#6a78c8', fillI: 0.42, sunCol: '#ffe0b0', sunI: 2.0, az: -30, el: 48, disc: '#000000', clouds: false, shadow: true, cardTint: '#fff0e0', fxTint: '#ffffff', shafts: 0 },
  hall: { top: '#2a64d0', hor: '#f6e2c0', fog: '#e8e4dc', fogN: 30, fogF: 220, sky: '#a8c0f0', ground: '#7a6a58', hemiI: 0.8, fillCol: '#7d93e6', fillI: 0.38, sunCol: '#fff0d0', sunI: 3.9, az: -35, el: 42, disc: '#fffbe8', discSize: 0.002, clouds: true, stars: 0, cardTint: '#ffffff', fxTint: '#ffffff', shafts: 0 },
};
// premium look: deep shadows (tiny lift), strong S-curve, rich saturated colour, warm key / cool shadow split, clean highlights, no haze
const SET_GRADE = {
  bakery: { look: 'office', over: { satS: 0.96, satH: 0.9, piv: 0.4, exp: 1.0, con: 1.34, sat: 1.26, lift: [0.01, 0.006, 0.01], tS: ['#2a3a7a', 0.2], tH: ['#ffd8a0', 0.1], bloom: [0.42, 0.78], hal: [0.26, '#ffa050'], vig: [0.36, 0.44, '#1a0c06'] } },
  office: { look: 'office', over: { satS: 0.95, satH: 0.9, piv: 0.4, exp: 1.22, con: 1.34, sat: 1.22, lift: [0.008, 0.008, 0.014], tS: ['#1a2a6a', 0.22], tH: ['#ffd090', 0.1], bloom: [0.44, 0.76], hal: [0.28, '#ffb060'], vig: [0.4, 0.42, '#0a0604'] } },
  kitchen: { look: 'day', over: { satS: 0.96, satH: 0.9, piv: 0.4, exp: 1.04, con: 1.3, sat: 1.26, lift: [0.01, 0.008, 0.012], tS: ['#3a3a8a', 0.14], tH: ['#ffe8c0', 0.07], bloom: [0.38, 0.84], hal: [0.18, '#ffb070'], vig: [0.28, 0.48, '#2a1a2a'] } },
  street: { look: 'day', over: { satS: 0.95, satH: 0.9, piv: 0.4, exp: 1.02, con: 1.3, sat: 1.26, lift: [0.01, 0.008, 0.014], tS: ['#3a3a7a', 0.14], tH: ['#ffe0b8', 0.07], bloom: [0.36, 0.84], vig: [0.26, 0.5, '#2a2a4a'] } },
  news: { look: 'office', over: { satS: 0.95, satH: 0.9, piv: 0.4, exp: 1.12, con: 1.34, sat: 1.2, lift: [0.01, 0.008, 0.012], tS: ['#2a1a4a', 0.2], tH: ['#ffd090', 0.12], bloom: [0.44, 0.76], hal: [0.3, '#ffb050'], vig: [0.42, 0.42, '#0a0604'] } },
  hall: { look: 'day', over: { satS: 0.95, satH: 0.9, piv: 0.4, exp: 1.0, con: 1.3, sat: 1.26, lift: [0.01, 0.008, 0.014], tS: ['#3a3a7a', 0.14], tH: ['#ffe0b8', 0.07], bloom: [0.36, 0.86], vig: [0.26, 0.5, '#2a2a4a'] } },
};

export function buildSB(ctx) {
  initDoh(ctx); ({ THREE, PT } = H); M = materials();
  const ST = { run: 0 };
  let bk, of, kt, stt, nw, hl;
  const API = makeAPI(ctx, { prefix: 'sb_', origin: SB_ORIGIN, groupOf: GROUP_OF, light: SET_LIGHT, grade: SET_GRADE,
    base: { bakery: 'office', office: 'office', kitchen: 'day', street: 'day', news: 'office', hall: 'day' },
    practicals: (name, F, W3) => { const fl = 1 + 0.04 * Math.sin(F * 0.7) + 0.02 * Math.sin(F * 1.9);
      if (name === 'bakery') return [{ p: W3('bakery', [-1.2, 2.5, -1.0]), col: '#ffc878', I: 3.6 * fl, d: 6 }, { p: W3('bakery', [1.4, 2.5, -1.0]), col: '#ffc878', I: 3.4 * fl, d: 6 }, { p: W3('bakery', [2.5, 2.0, 2.4]), col: '#8aa0ff', I: 2.4, d: 8 }, { p: W3('bakery', [-3.0, 1.8, 1.5]), col: '#ffe0b0', I: 1.4, d: 6 }];
      if (name === 'office') return [{ p: W3('office', [0.95, 1.1, -1.5]), col: '#ffd890', I: 3.4 * fl, d: 4 }, { p: W3('office', [2.2, 2.2, -2.4]), col: '#fff0d0', I: 3.0, d: 6 }, { p: W3('office', [-2.4, 2.4, 1.6]), col: '#8a98f0', I: 2.4, d: 7 }, { p: W3('office', [0.6, 1.8, 0.8]), col: '#ffe0c0', I: 1.4, d: 5 }];
      if (name === 'kitchen') return [{ p: W3('kitchen', [0, 2.2, -2.4]), col: '#fff0d0', I: 3.2, d: 6 }, { p: W3('kitchen', [-2.0, 2.4, 1.8]), col: '#9ab0ff', I: 1.6, d: 7 }, { p: W3('kitchen', [1.6, 1.6, 0.8]), col: '#ffd8b0', I: 1.2, d: 5 }];
      if (name === 'street') return [{ p: W3('street', [-0.6, 2.0, -1.6]), col: '#fff0d8', I: 1.4, d: 6 }, { p: W3('street', [2.6, 2.4, 2.4]), col: '#9ab0ff', I: 1.2, d: 8 }];
      if (name === 'news') return [{ p: W3('news', [-0.6, 2.3, -1.0]), col: '#ffc878', I: 3.2 * fl, d: 5 }, { p: W3('news', [1.2, 2.3, -1.0]), col: '#ffc878', I: 3.0 * fl, d: 5 }, { p: W3('news', [-2.0, 2.0, 2.0]), col: '#8a98f0', I: 1.8, d: 7 }];
      if (name === 'hall') return [{ p: W3('hall', [1.5, 2.0, 1.5]), col: '#fff0d8', I: 1.2, d: 6 }, { p: W3('hall', [-2.0, 2.4, 2.0]), col: '#9ab0ff', I: 1.2, d: 8 }];
      return []; },
    tick: (f, cur) => {
      if (cur === 'bakery' && bk) { tickMotes(bk.dust, f, 0.3); bk.lampG.forEach((g, i) => (g.material.opacity = 0.5 + 0.04 * Math.sin(f * 0.7 + i))); }
      if (cur === 'office' && of) { tickMotes(of.dust, f, 0.2); of.lampG.material.opacity = 0.48 + 0.04 * Math.sin(f * 0.7); }
      if (cur === 'kitchen' && kt) tickMotes(kt.dust, f, 0.25);
      if (cur === 'street' && stt) tickMotes(stt.dust, f, 0.3);
      if (cur === 'news' && nw) { tickMotes(nw.dust, f, 0.2); }
      if (cur === 'hall' && hl) tickMotes(hl.dust, f, 0.3); },
    glows: {},
    mood: () => {},
    apply: () => {} });
  bk = buildBakery(API.groups.bakery); of = buildOffice(API.groups.office); kt = buildKitchen(API.groups.kitchen); stt = buildStreet(API.groups.street); nw = buildNews(API.groups.news); hl = buildHall(API.groups.hall);
  API.parts = { bk, of, kt, st: stt, nw, hl };
  // bakery: feed (0 loaf waiting left .. 1 inside the blades), fan of the out loaf, machine running (blade jitter), notice on/off, price arrow
  API.setFeed = (t) => { bk.feed.g.position.x = -0.6 + 0.42 * clamp01(t); bk.feed.g.visible = t < 0.98; };
  API.setFan = (k, show = 14) => { bk.out.set(k, 1, show); bk.out.g.visible = show > 0; };
  API.setRun = (on, f) => { bk.out.g.position.y = 0.93 + (on ? 0.004 * Math.sin(f * 2.1) : 0); };
  API.setNotice = (k) => { bk.notice.visible = k > 0.5; };
  API.setPrice = (k) => { bk.price.material = k ? M.price1 : M.price0; };
  // office: calendar month (0 Jan, 1 Mar) and a page flip (t 0..1, page swings up over the top)
  API.setCal = (k) => { of.cal.material = [M.calJ, M.calF, M.calM][k] || M.calJ; };
  API.setFlip = (t, mat) => { of.flipP.visible = t > 0 && t < 1; of.flipP.rotation.x = -Math.PI * 0.95 * clamp01(t); of.page.material = mat === 'F' ? M.calF : M.calJ; };  /* setCal: 0 JANUARY (18 circled), 1 FEBRUARY, 2 MARCH (8 circled) */
  // kitchen: hacked fraction (0 whole loaf .. 1 loaf mostly gone, uneven slices on the board), neat loaf on the plate
  API.setHack = (t) => { const n = Math.round(clamp01(t) * 6); kt.hack.forEach((s, i) => (s.visible = i < n)); kt.loaf.set(0, 0, 12 - n); kt.loaf.g.visible = true; };
  API.setNeat = (k) => { kt.neat.g.visible = k > 0.5; };
  API.setPile = (t) => { const k = 0.15 + 0.85 * clamp01(t); nw.pile.scale.set(0.6 + 0.4 * k, k, 0.6 + 0.4 * k); };
  API.place = (obj, p, r = [0, 0, 0]) => { obj.position.set(p[0], p[1], p[2]); obj.rotation.set(r[0], r[1], r[2], 'YXZ'); };
  API.glows = { bakery: [...bk.lampG], office: [of.lampG], kitchen: [], street: [stt.lampG], news: [...nw.lampG], hall: [] };
  API.face = () => { const cam = H.CAM; if (!cam) return; for (const g of API.glows[API.cur] || []) g.quaternion.copy(cam.quaternion); };
  const V = API.V;
  API.views = [
    V('bakery', [0.4, 1.5, 1.6], [0, 1.0, -1.4], 50, 1.4, [0, 1.0, -1.2]),     // 0 bakery, the machine
    V('office', [0.3, 1.6, 2.2], [0, 1.3, -2.5], 50, 1.2, [0, 1.0, -1.6]),     // 1 office
    V('kitchen', [0.3, 1.5, 2.2], [0, 1.0, -2], 50, 1.1, [0, 0.9, -0.9]),      // 2 kitchen
    V('street', [0.3, 1.6, 5.0], [-0.5, 1.6, -3], 50, 1.1, [-0.6, 1.4, -2.5]),  // 3 street, hardware store
    V('news', [0.3, 1.6, 2.6], [0, 1.1, -2.5], 50, 1.2, [0, 1.0, -1.2]),       // 4 newsroom
    V('hall', [0.4, 1.6, 4.0], [0, 1.6, -3], 50, 1.1, [0, 1.3, -1.0]),         // 5 city hall
  ];
  API.setFeed(0.3); API.setFan(0.4); API.setNotice(0); API.setPrice(0); API.setCal(0); API.setFlip(0); API.setHack(0); API.setNeat(0); API.setPile(1); API.tick(0);
  return API;
}
