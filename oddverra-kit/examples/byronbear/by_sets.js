// by_sets.js [BY-sets]: sets for "Lord Byron's college banned dogs, so he got a bear" (Oddverra short). Built on the [CC-sets]/[PT-sets] kit.
//   room  : Byron's college rooms at night: oak panelling, a roaring fireplace with candlesticks, a Gothic window onto the moonlit court,
//           bookcases, a writing desk (candle, quill, inkwell, letter), a red rug. The hook set (the bear sits in an armchair). (-168000,0,0)
//   court : a Cambridge college great court at dusk: lawn and gravel cross paths, crenellated stone ranges with lit windows, a gate tower
//           with two octagonal turrets, a canopied fountain, iron lamps, and the college NOTICE board (NO DOGS).            (-168000,0,800)
//   hall  : the dining hall at candle-time: panelling, tall glowing windows, roof trusses, the high table on its dais (white cloth,
//           candles), side tables, generic portraits, and a lectern with the statute book (parts.hl.book).                 (-168000,0,1600)
//   abbey : Newstead Abbey at golden dusk (our own stylization): the ruined Gothic west front with its great arched window, buttresses
//           and pinnacles, the house range with lit windows, trees, and Boatswain's monument (stepped base, pedestal, urn). (-170500,0,0)
// All architecture is our own simplified design (no copied photos or paintings). Each set: local frame, camera side +z. ?vcview=N tests.
import { H, TAU, clamp01, SERIF, SANS, cyl, sph, plane, planeUV, lathe, mesh, nond, lumpGeo, txt, glowAt, shaftAt, motes, tickMotes, makeAPI, initDoh } from './doh_kit.js';
import { Kit } from './world.js';

export const BY_ORIGIN = { room: [-168000, 0, 0], court: [-168000, 0, 800], hall: [-168000, 0, 1600], abbey: [-170500, 0, 0] };
const GROUP_OF = { room: 'room', court: 'court', hall: 'hall', abbey: 'abbey' };
let THREE, PT, M;

// ---------------------------------------------------------------- painters
function skyTex(o) { return (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); o.stops.forEach(([t, c]) => gr.addColorStop(t, c)); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const R = PT.rng(o.seed || 7); if (o.stars) { g.fillStyle = '#fff'; for (let i = 0; i < o.stars; i++) { g.globalAlpha = 0.3 + 0.7 * R(); const s = R() < 0.1 ? 3 : 1.5; g.fillRect(R() * w, R() * h * 0.5, s, s); } g.globalAlpha = 1; }
  if (o.moon) { const [mx, my, mr] = [w * o.moon[0], h * o.moon[1], h * o.moon[2]], mg = g.createRadialGradient(mx, my, mr * 0.6, mx, my, mr * 5); mg.addColorStop(0, 'rgba(220,230,255,0.5)'); mg.addColorStop(1, 'rgba(220,230,255,0)'); g.fillStyle = mg; g.fillRect(mx - mr * 5, my - mr * 5, mr * 10, mr * 10); g.fillStyle = '#f8f4e6'; g.beginPath(); g.arc(mx, my, mr, 0, TAU); g.fill(); }
  if (o.sun) { const [sx, sy, sr] = [w * o.sun[0], h * o.sun[1], h * o.sun[2]], sg = g.createRadialGradient(sx, sy, 0, sx, sy, sr * 7); sg.addColorStop(0, 'rgba(255,230,160,1)'); sg.addColorStop(0.15, 'rgba(255,190,110,0.7)'); sg.addColorStop(1, 'rgba(255,140,80,0)'); g.fillStyle = sg; g.fillRect(0, 0, w, h); }
  if (o.clouds) for (let i = 0; i < o.clouds; i++) { const cx = R() * w, cy = h * (0.15 + R() * 0.45), cw = w * (0.1 + R() * 0.18); g.fillStyle = o.cloudCol || 'rgba(255,170,140,0.35)'; g.beginPath(); g.ellipse(cx, cy, cw, cw * 0.1, 0, 0, TAU); g.fill(); g.fillStyle = o.cloudHi || 'rgba(255,220,170,0.25)'; g.beginPath(); g.ellipse(cx - cw * 0.1, cy - cw * 0.04, cw * 0.7, cw * 0.05, 0, 0, TAU); g.fill(); }
  if (o.trees) { g.fillStyle = o.trees; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += w / 60) g.lineTo(x, h * 0.86 - 14 * Math.abs(Math.sin(x / w * 37)) - 10 * Math.sin(x / w * 9)); g.lineTo(w, h); g.closePath(); g.fill(); } }; }
// ashlar stone with optional rows of Gothic windows (lit / dark)
function ashlarTex(o = {}) { return (g, w, h) => { g.fillStyle = o.base || '#b8a684'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.86 + 0.2 * PT.fbm(u, v, 6, 6, 3, o.seed || 5));
  const R = PT.rng(o.seed || 5), rh = h / (o.rows || 16); g.strokeStyle = 'rgba(70,52,36,0.45)'; g.lineWidth = 2;
  for (let r = 0; r < (o.rows || 16); r++) { const y = r * rh; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); let x = (r % 2) * rh * 0.9; while (x < w) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + rh); g.stroke(); x += rh * (1.4 + R() * 0.8); } }
  for (let i = 0; i < 200; i++) { g.fillStyle = `rgba(60,40,30,${0.05 + R() * 0.08})`; g.fillRect(R() * w, R() * h, 2 + R() * 10, 2 + R() * 6); }
  if (o.win) { const [nx, ny] = o.win; for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const cx = w * (i + 0.5) / nx, ww = w / nx * 0.36, y0 = h * (0.16 + j * 0.8 / ny), hh = h * 0.8 / ny * 0.6, lit = R() < (o.lit ?? 0.6);
    g.fillStyle = '#4a3a2a'; g.beginPath(); g.moveTo(cx - ww / 2 - 8, y0 + hh + 8); g.lineTo(cx - ww / 2 - 8, y0 + ww * 0.3); g.quadraticCurveTo(cx - ww / 2 - 8, y0 - 14, cx, y0 - ww * 0.35 - 12); g.quadraticCurveTo(cx + ww / 2 + 8, y0 - 14, cx + ww / 2 + 8, y0 + ww * 0.3); g.lineTo(cx + ww / 2 + 8, y0 + hh + 8); g.closePath(); g.fill();
    const gr = g.createLinearGradient(0, y0, 0, y0 + hh); if (lit) { gr.addColorStop(0, '#ffe0a0'); gr.addColorStop(1, '#ff9a40'); } else { gr.addColorStop(0, '#2a3460'); gr.addColorStop(1, '#141a38'); } g.fillStyle = gr;
    g.beginPath(); g.moveTo(cx - ww / 2, y0 + hh); g.lineTo(cx - ww / 2, y0 + ww * 0.3); g.quadraticCurveTo(cx - ww / 2, y0, cx, y0 - ww * 0.35); g.quadraticCurveTo(cx + ww / 2, y0, cx + ww / 2, y0 + ww * 0.3); g.lineTo(cx + ww / 2, y0 + hh); g.closePath(); g.fill();
    g.strokeStyle = '#3a2a1e'; g.lineWidth = 4; g.beginPath(); g.moveTo(cx, y0 - ww * 0.3); g.lineTo(cx, y0 + hh); g.moveTo(cx - ww / 2, y0 + hh * 0.5); g.lineTo(cx + ww / 2, y0 + hh * 0.5); g.stroke(); } } }; }
// a pointed Gothic window: tracery over glass (night blue for the room, glowing dusk for the hall, sky for the ruined abbey)
function gothicWin(o) { return (g, w, h) => { g.clearRect(0, 0, w, h); const P = new Path2D(); P.moveTo(w * 0.04, h); P.lineTo(w * 0.04, h * 0.34); P.quadraticCurveTo(w * 0.06, h * 0.02, w * 0.5, 0); P.quadraticCurveTo(w * 0.94, h * 0.02, w * 0.96, h * 0.34); P.lineTo(w * 0.96, h); P.closePath();
  const gr = g.createLinearGradient(0, 0, 0, h); o.glass.forEach(([t, c]) => gr.addColorStop(t, c)); g.fillStyle = gr; g.fill(P);
  if (o.moon) { g.fillStyle = 'rgba(240,240,220,0.95)'; g.beginPath(); g.arc(w * 0.68, h * 0.3, w * 0.07, 0, TAU); g.fill(); }
  g.save(); g.clip(P); g.strokeStyle = o.stone; g.lineWidth = w * 0.035; const n = o.lights || 3; for (let i = 1; i < n; i++) { g.beginPath(); g.moveTo(w * i / n, h); g.lineTo(w * i / n, h * 0.36); g.stroke(); }
  g.lineWidth = w * 0.025; for (let i = 0; i < n; i++) { g.beginPath(); g.arc(w * (i + 0.5) / n, h * 0.36, w * 0.5 / n, Math.PI, 0); g.stroke(); } g.beginPath(); g.arc(w * 0.5, h * 0.2, w * 0.13, 0, TAU); g.stroke();
  if (o.panes) { g.lineWidth = 2; g.strokeStyle = 'rgba(40,30,20,0.55)'; for (let y = h * 0.4; y < h; y += h * 0.06) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } } g.restore();
  g.lineWidth = w * 0.05; g.strokeStyle = o.stone; g.stroke(P); }; }
function noticeTex(g, w, h) { g.fillStyle = '#f2e8cc'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.9 + 0.12 * PT.fbm(u, v, 5, 5, 3, 2));
  txt(g, 'COLLEGE NOTICE', w / 2, h * 0.12, w * 0.86, h * 0.09, { col: '#2a2018', font: SERIF });
  g.fillStyle = '#2a2018'; g.fillRect(w * 0.1, h * 0.19, w * 0.8, 4);
  // a dog silhouette, crossed out
  const cx = w / 2, cy = h * 0.47, r = h * 0.2; g.save(); g.translate(cx, cy); g.fillStyle = '#2a2018'; g.beginPath(); g.ellipse(0, 0, r * 0.55, r * 0.24, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(r * 0.58, -r * 0.22, r * 0.2, r * 0.15, -0.3, 0, TAU); g.fill();
  g.beginPath(); g.ellipse(r * 0.76, -r * 0.18, r * 0.12, r * 0.07, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(r * 0.5, -r * 0.33, r * 0.06, r * 0.12, -0.4, 0, TAU); g.fill();
  for (const x of [-0.4, -0.25, 0.25, 0.4]) g.fillRect(x * r - r * 0.04, 0, r * 0.08, r * 0.42); g.lineWidth = r * 0.07; g.strokeStyle = '#2a2018'; g.beginPath(); g.moveTo(-r * 0.52, -r * 0.05); g.quadraticCurveTo(-r * 0.8, -r * 0.3, -r * 0.7, -r * 0.42); g.stroke(); g.restore();
  g.lineWidth = h * 0.03; g.strokeStyle = '#c8202a'; g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.stroke(); g.beginPath(); g.moveTo(cx - r * 0.7, cy - r * 0.7); g.lineTo(cx + r * 0.7, cy + r * 0.7); g.stroke();
  txt(g, 'NO DOGS', w / 2, h * 0.8, w * 0.86, h * 0.14, { col: '#c8202a', font: SANS });
  g.strokeStyle = '#3a2a1a'; g.lineWidth = 12; g.strokeRect(6, 6, w - 12, h - 12); }
function bookTex(g, w, h) { g.fillStyle = '#efe4c8'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.9 + 0.12 * PT.fbm(u, v, 5, 5, 3, 8)); g.fillStyle = 'rgba(80,50,30,0.35)'; g.fillRect(w / 2 - 3, 0, 6, h);
  const R = PT.rng(12); txt(g, 'STATUTES', w * 0.25, h * 0.12, w * 0.42, h * 0.08, { col: '#2a1a12', font: SERIF }); txt(g, 'NO DOGS', w * 0.25, h * 0.34, w * 0.42, h * 0.11, { col: '#b8202a', font: SANS });
  g.fillStyle = 'rgba(40,30,30,0.5)'; for (const x0 of [0.05, 0.55]) for (let y = (x0 > 0.5 ? 0.1 : 0.48); y < 0.92; y += 0.055) g.fillRect(w * x0, h * y, w * (0.32 + R() * 0.08), h * 0.016);
  g.fillStyle = '#c89a2a'; g.beginPath(); g.arc(w * 0.47, h * 0.9, w * 0.025, 0, TAU); g.fill(); }
function portraitTex(seed, col) { return (g, w, h) => { const R = PT.rng(seed); const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2a1e18'); gr.addColorStop(1, '#120c0a'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = col; g.beginPath(); g.moveTo(w * 0.15, h); g.quadraticCurveTo(w * 0.5, h * 0.5, w * 0.85, h); g.fill(); g.fillStyle = '#d8b090'; g.beginPath(); g.ellipse(w * 0.5, h * 0.42, w * 0.15, h * 0.13, 0, 0, TAU); g.fill();
  g.fillStyle = R() < 0.5 ? '#e8e4dc' : '#5a4030'; g.beginPath(); g.ellipse(w * 0.5, h * 0.33, w * 0.17, h * 0.08, 0, Math.PI, 0); g.fill(); g.fillStyle = '#f4f0e8'; g.fillRect(w * 0.45, h * 0.56, w * 0.1, h * 0.1);
  g.strokeStyle = '#c8a040'; g.lineWidth = w * 0.07; g.strokeRect(0, 0, w, h); }; }
function plaqueTex(g, w, h) { g.fillStyle = '#d8d0c0'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.88 + 0.14 * PT.fbm(u, v, 5, 5, 3, 3)); txt(g, 'BOATSWAIN', w / 2, h * 0.2, w * 0.85, h * 0.14, { col: '#2a241e', font: SERIF });
  g.fillStyle = 'rgba(50,40,30,0.55)'; const R = PT.rng(4); for (let y = 0.36; y < 0.9; y += 0.07) g.fillRect(w * 0.12, h * y, w * (0.6 + R() * 0.16), h * 0.02); g.strokeStyle = '#8a8070'; g.lineWidth = 8; g.strokeRect(10, 10, w - 20, h - 20); }
function rugTex(g, w, h) { g.fillStyle = '#7a1a22'; g.fillRect(0, 0, w, h); g.strokeStyle = '#d8a84a'; g.lineWidth = 10; g.strokeRect(20, 20, w - 40, h - 40); g.strokeStyle = '#1a2a4a'; g.lineWidth = 16; g.strokeRect(44, 44, w - 88, h - 88);
  g.fillStyle = '#c8903a'; for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) { const x = w * (i + 0.5) / 5, y = h * (j + 0.5) / 3; g.beginPath(); g.moveTo(x, y - 30); g.lineTo(x + 24, y); g.lineTo(x, y + 30); g.lineTo(x - 24, y); g.closePath(); g.fill(); } PT.modulate(g, w, h, (u, v) => 0.85 + 0.2 * PT.fbm(u, v, 8, 6, 3, 3)); }
function shelfTex(g, w, h) { g.fillStyle = '#2a1810'; g.fillRect(0, 0, w, h); const R = PT.rng(31), n = 5; for (let s = 0; s < n; s++) { const y1 = h * (s + 1) / n - 8; let x = 8; while (x < w - 10) { const bw = 10 + R() * 18, bh = h / n * (0.6 + R() * 0.3);
  g.fillStyle = ['#7a2a2a', '#2a4a6a', '#3a5a2a', '#8a6a2a', '#4a2a4a', '#a88a5a'][(R() * 6) | 0]; g.fillRect(x, y1 - bh, bw, bh); g.fillStyle = 'rgba(230,200,120,0.6)'; g.fillRect(x + 2, y1 - bh + 8, bw - 4, 3); x += bw + 1; } g.fillStyle = '#5a3a22'; g.fillRect(0, y1, w, 10); } }

function materials() { const { toon, mkTex: T } = H, C = H.M, m = { ...C }, vc = C.vc, em = C.em;
  m.grass = toon({ map: T(512, 512, (g, w, h) => PT.grass(g, w, h, { base: '#3a6a2a' }), [1 / 5, 1 / 5]) }); m.gravel = toon({ map: T(256, 256, (g, w, h) => PT.stone(g, w, h, { base: '#b8a888' }), [1 / 1.2, 1 / 1.2]) });
  m.paint = vc(); m.dark = vc({ emissive: 0x040406 }); m.wood = vc({ map: T(512, 512, (g, w, h) => PT.planks(g, w, h, { base: '#6a4428', n: 8, seed: 51 })) });
  m.panel = vc({ map: T(512, 512, (g, w, h) => { PT.planks(g, w, h, { base: '#5a3420', n: 6, seed: 23 }); g.strokeStyle = 'rgba(30,16,8,0.6)'; g.lineWidth = 8; for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) g.strokeRect(w * (i / 3) + 18, h * (j / 2) + 18, w / 3 - 36, h / 2 - 36); }) });
  m.floor = vc({ map: T(512, 512, (g, w, h) => PT.planks(g, w, h, { base: '#4a2e1c', n: 10, seed: 31 })) }); m.stone = vc({ map: T(512, 512, ashlarTex({ base: '#c8b490', rows: 10 })) });
  m.flag = toon({ map: T(512, 512, (g, w, h) => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { g.fillStyle = (i + j) % 2 ? '#d8ccb4' : '#3a3030'; g.fillRect(i * w / 8, j * h / 8, w / 8, h / 8); } PT.modulate(g, w, h, (u, v) => 0.85 + 0.2 * PT.fbm(u, v, 6, 6, 3, 4)); }, [1 / 2, 1 / 2]) });
  m.range = vc({ map: T(1024, 512, ashlarTex({ base: '#c4ae86', rows: 18, win: [6, 2], lit: 0.65, seed: 9 })) }); m.range2 = vc({ map: T(1024, 512, ashlarTex({ base: '#bca880', rows: 18, win: [5, 2], lit: 0.5, seed: 17 })) });
  m.abbeyW = vc({ map: T(1024, 512, ashlarTex({ base: '#a89878', rows: 16, seed: 21 })) }); m.house = vc({ map: T(1024, 512, ashlarTex({ base: '#b8a482', rows: 16, win: [6, 2], lit: 0.7, seed: 33 })) });
  m.plaster = vc({ map: T(256, 256, (g, w, h) => { g.fillStyle = '#e8dcc0'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.9 + 0.12 * PT.fbm(u, v, 4, 4, 3, 6)); }) });
  m.leaf = vc({ emissive: 0x040a04 }); m.cloth = vc({ emissive: 0x1a1a18 }); m.red = vc({ emissive: 0x200404 }); m.iron = vc({ emissive: 0x040406 });
  m.skyR = new THREE.MeshBasicMaterial({ map: T(1024, 512, skyTex({ stops: [[0, '#060a26'], [0.6, '#1a2468'], [1, '#3a3a8a']], stars: 140, moon: [0.7, 0.25, 0.07] })), fog: false });
  m.skyC = new THREE.MeshBasicMaterial({ map: T(1024, 512, skyTex({ stops: [[0, '#1a1a5a'], [0.45, '#6a3a8a'], [0.75, '#e8706a'], [1, '#ffc078']], stars: 50, clouds: 8, seed: 11 })), fog: false });
  m.skyA = new THREE.MeshBasicMaterial({ map: T(1024, 512, skyTex({ stops: [[0, '#2a3a8a'], [0.4, '#8a6aa8'], [0.72, '#ff9a6a'], [1, '#ffd890']], sun: [0.3, 0.78, 0.05], clouds: 10, seed: 5, trees: '#1a2a24' })), fog: false });
  m.winR = new THREE.MeshBasicMaterial({ map: T(256, 512, gothicWin({ glass: [[0, '#1a2a6a'], [1, '#0a1238']], stone: '#5a4a3a', moon: 1, panes: 1 })), transparent: true, fog: false });
  m.winH = new THREE.MeshBasicMaterial({ map: T(256, 512, gothicWin({ glass: [[0, '#6a4aa8'], [0.6, '#e8806a'], [1, '#ffc078']], stone: '#6a5a44', panes: 1, lights: 3 })), transparent: true, fog: false });
  m.winA = new THREE.MeshBasicMaterial({ map: T(512, 1024, gothicWin({ glass: [[0, '#5a5aa8'], [0.5, '#ff9a6a'], [1, '#ffd890']], stone: '#8a7a5a', lights: 4 })), transparent: true, fog: false });
  m.notice = em(T(400, 520, noticeTex), 0x3a3020); m.notice.emissiveIntensity = 0.75;
  m.book = em(T(512, 320, bookTex), 0x3a3020); m.book.emissiveIntensity = 0.6;
  m.port1 = em(T(200, 260, portraitTex(1, '#2a1a3a')), 0x201810); m.port2 = em(T(200, 260, portraitTex(2, '#3a1a1a')), 0x201810); m.port3 = em(T(200, 260, portraitTex(3, '#1a2a2a')), 0x201810);
  m.plaque = em(T(320, 400, plaqueTex), 0x2a2620); m.plaque.emissiveIntensity = 0.4;
  m.rug = toon({ map: T(512, 320, rugTex) }); m.shelf = em(T(512, 512, shelfTex), 0x100804); m.shelf.emissiveIntensity = 0.5;
  m.letter = em(T(256, 320, (g, w, h) => { g.fillStyle = '#f4ecd4'; g.fillRect(0, 0, w, h); const R = PT.rng(6); g.strokeStyle = 'rgba(40,30,60,0.7)'; g.lineWidth = 3; for (let y = 30; y < h - 20; y += 22) { g.beginPath(); g.moveTo(20, y); let x = 20; while (x < w - 30) { x += 8 + R() * 10; g.lineTo(x, y + (R() - 0.5) * 6); } g.stroke(); } }), 0x3a3428); m.letter.emissiveIntensity = 0.6;
  return m; }

// ---------------------------------------------------------------- shared props
function candle(K, root, x, y, z, flames, s = 1) { K.put(M.paint, cyl(0.022 * s, 0.024 * s, 0.2 * s, 10), x, y + 0.1 * s, z, 0, 0, 0, 1, 1, 1, 0xf4ecd8); K.put(M.brass, cyl(0.05 * s, 0.06 * s, 0.03 * s, 12), x, y + 0.015 * s, z, 0, 0, 0, 1, 1, 1, 0xc8a040);
  const f = nond(mesh(root, plane(0.06 * s, 0.11 * s), M.flame, x, y + 0.25 * s, z, 0, 0, 0, false)); f.renderOrder = 6; flames.push(f); flames.push(glowAt(root, [x, y + 0.25 * s, z], 0.6 * s, '#ffb860', 0.5)); }
function tree(K, x, z, s, R, col = 0x2a4a22) { K.beam(M.wood, [x, 0, z], [x, 2.6 * s, z], 0.16 * s, 0x3a2818, true, 7); for (let i = 0; i < 5; i++) K.put(M.leaf, lumpGeo(i + ((x * 7) | 0) % 5, 1, 0.3), x + (R() - 0.5) * 1.6 * s, (2.6 + R() * 1.6) * s, z + (R() - 0.5) * 1.6 * s, 0, R() * 6, 0, 1.4 * s, 1.1 * s, 1.4 * s, col); }
function crenels(K, x0, x1, y, z0, z1, mat, c) { const n = Math.round((x1 - x0) / 0.7); for (let i = 0; i < n; i += 2) K.box(mat, x0 + i * (x1 - x0) / n, x0 + (i + 1) * (x1 - x0) / n, y, y + 0.45, z0, z1, c, 0.02); }

// ================================================================= ROOM
function buildRoom(root) { const R = PT.rng(1807), K = new Kit(), flames = [];
  K.box(M.floor, -3.2, 3.2, -0.05, 0, -3.2, 3, 0xffffff, 0.01); K.box(M.panel, -3.2, 3.2, 0, 3.4, -3.2, -3.05, 0xffffff, 0.01);
  for (const s of [-1, 1]) K.box(M.panel, s * 3.1 - 0.06, s * 3.1 + 0.06, 0, 3.4, -3.2, 3, 0xffffff, 0.01); K.box(M.wood, -3.2, 3.2, 3.3, 3.45, -3.3, 3, 0x2a160c, 0.02);
  K.box(M.wood, -3.2, 3.2, 0.95, 1.02, -3.06, -3.0, 0x3a2014, 0.01);
  // fireplace (back wall, left): stone surround, dark box, mantel with candlesticks; a framed painting above
  K.box(M.stone, -2.55, -0.85, 0, 1.45, -3.05, -2.85, 0xe0d0b0, 0.02); K.box(M.dark, -2.15, -1.25, 0, 1.0, -3.0, -2.82, 0x0a0606, 0.01); K.box(M.stone, -2.7, -0.7, 1.45, 1.56, -3.05, -2.75, 0xf0e4c8, 0.02);
  for (let i = 0; i < 6; i++) K.put(M.wood, cyl(0.05, 0.05, 0.6, 8), -1.7 + (i % 3 - 1) * 0.14, 0.08 + (i > 2 ? 0.1 : 0), -2.92 + (i % 2) * 0.05, 0, 0, Math.PI / 2 + (R() - 0.5) * 0.3, 1, 1, 1, 0x4a2a18);
  K.box(M.wood, -2.35, -1.05, 1.75, 2.75, -3.04, -3.0, 0xc8a040, 0.02);
  // bookcases (right wall)
  K.box(M.wood, 2.7, 3.05, 0, 2.7, -2.6, -0.4, 0x3a2214, 0.02);
  // writing desk (front right) with inkwell, books
  K.box(M.wood, 0.95, 2.25, 0.74, 0.8, -1.35, -0.55, 0x5a3220, 0.02); for (const [x, z] of [[1.0, -1.3], [2.2, -1.3], [1.0, -0.6], [2.2, -0.6]]) K.box(M.wood, x - 0.04, x + 0.04, 0, 0.74, z - 0.04, z + 0.04, 0x3a2014, 0.01);
  K.put(M.dark, cyl(0.04, 0.05, 0.07, 10), 1.85, 0.84, -1.0, 0, 0, 0, 1, 1, 1, 0x101018);
  for (let i = 0; i < 3; i++) K.box(M.paint, 2.0, 2.2, 0.8 + i * 0.05, 0.85 + i * 0.05, -1.25, -1.0, [0x7a2a2a, 0x2a4a6a, 0x3a5a2a][i], 0.005);
  K.build(root);
  candle(K, root, -2.4, 1.56, -2.9, flames); candle(K, root, -1.0, 1.56, -2.9, flames); candle(K, root, 1.25, 0.8, -1.15, flames, 1.2); K.build(root);
  const fire = []; for (let i = 0; i < 3; i++) { const f = nond(mesh(root, plane(0.36, 0.5), M.flame, -1.85 + i * 0.15, 0.36, -2.88 + i * 0.01, 0, 0, 0, false)); f.renderOrder = 6; fire.push(f); }
  fire.push(glowAt(root, [-1.7, 0.45, -2.7], 2.4, '#ff9a40', 0.55));
  mesh(root, plane(1.2, 0.9), M.port1, -1.7, 2.25, -2.98, 0, 0, 0, false);
  mesh(root, plane(1.3, 2.4), M.winR, 1.2, 2.05, -3.03, 0, 0, 0, false);
  mesh(root, plane(1.9, 2.4), M.shelf, 2.99, 1.4, -1.5, 0, -Math.PI / 2, 0, false);
  const rug = mesh(root, plane(3.2, 2.0), M.rug, -0.2, 0.012, -1.2, -Math.PI / 2, 0, 0, false); rug.receiveShadow = true;
  mesh(root, plane(0.22, 0.28), M.letter, 1.55, 0.805, -0.85, -Math.PI / 2, 0, 0.2, false);
  const moonShaft = shaftAt(root, [1.0, 1.6, -2.2], 1.0, 3.6, 0.0, 0.5, 0.14, 0xaabcff);
  const dust = motes(root, 40, [-2.5, 2.5, 0.4, 2.8, -2.8, 0.5], 41, 0.008);
  return { flames, fire, dust, moonShaft };
}

// ================================================================= COURT
function buildCourt(root) { const R = PT.rng(1546), K = new Kit(), lamps = [];
  const gr = mesh(root, planeUV(120, 120, 24, 24), M.grass, 0, 0, -20, -Math.PI / 2, 0, 0, false); gr.receiveShadow = true;
  for (const [w, d, x, z, ry] of [[3.0, 60, 0, -14, 0], [60, 3.0, 0, -8, 0]]) { const p = mesh(root, planeUV(w, d, w / 1.2, d / 1.2), M.gravel, x, 0.01, z, -Math.PI / 2, 0, ry, false); p.receiveShadow = true; }
  // ranges: back (behind the gate), left, right; battlements on top
  K.box(M.range, -26, 26, 0, 8, -32, -30, 0xffffff, 0.02); crenels(K, -26, 26, 8, -32, -30, M.stone, 0xd0bc96);
  for (const s of [-1, 1]) { K.at(s * 22, 0, -10, -s * Math.PI / 2, () => { K.box(M.range2, -24, 24, 0, 7, -1, 1, 0xffffff, 0.02); crenels(K, -24, 24, 7, -1, 1, M.stone, 0xd0bc96); }); }
  // gate tower (centre back): block with an arch, two octagonal turrets, battlements
  K.box(M.stone, -4, 4, 0, 11, -30.5, -28.5, 0xd8c49c, 0.03); K.box(M.dark, -1.4, 1.4, 0, 4.2, -28.55, -28.4, 0x0c0a10, 0.01); crenels(K, -4, 4, 11, -30.5, -28.5, M.stone, 0xd8c49c);
  for (const s of [-1, 1]) { K.put(M.stone, cyl(1.3, 1.3, 13.2, 8), s * 4.4, 6.6, -29.3, 0, 0, 0, 1, 1, 1, 0xd0bc96); K.put(M.stone, cyl(1.45, 1.45, 0.5, 8), s * 4.4, 13.4, -29.3, 0, 0, 0, 1, 1, 1, 0xc8b48c); K.put(M.stone, new THREE.ConeGeometry(0.4, 1.4, 8), s * 4.4, 14.3, -29.3, 0, 0, 0, 1, 1, 1, 0xc8b48c); }
  for (let i = 0; i < 3; i++) K.box(M.dark, -0.5 + i * 0.4 - 0.12, -0.5 + i * 0.4 + 0.12, 6.4, 7.8, -28.45, -28.4, 0xffc070, 0.01);
  // fountain (canopied): octagonal basin, eight posts, a domed roof with a finial
  K.at(6, 0, -12, 0, () => { K.put(M.stone, cyl(2.2, 2.3, 0.6, 8), 0, 0.3, 0, 0, 0, 0, 1, 1, 1, 0xd8c8a8); K.put(M.paint, cyl(2.0, 2.0, 0.05, 8), 0, 0.56, 0, 0, 0, 0, 1, 1, 1, 0x3a5a8a);
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; K.beam(M.stone, [Math.cos(a) * 1.7, 0.6, Math.sin(a) * 1.7], [Math.cos(a) * 1.7, 3.6, Math.sin(a) * 1.7], 0.12, 0xe0d0b0, true, 8); }
    K.put(M.stone, cyl(2.0, 2.0, 0.35, 8), 0, 3.75, 0, 0, 0, 0, 1, 1, 1, 0xd0c09c); K.put(M.stone, sph(1.6, 16, 8), 0, 3.9, 0, 0, 0, 0, 1, 0.55, 1, 0xc8b48c); K.put(M.brass, cyl(0.06, 0.12, 0.9, 8), 0, 5.0, 0, 0, 0, 0, 1, 1, 1, 0xc8a040); K.put(M.stone, cyl(0.25, 0.4, 1.2, 10), 0, 1.2, 0, 0, 0, 0, 1, 1, 1, 0xd8c8a8); });
  // iron lamp posts along the path
  for (const [x, z] of [[-2.2, -3], [2.2, -3], [-2.2, -11], [2.2, -11], [-2.2, -19], [2.2, -19]]) { K.beam(M.iron, [x, 0, z], [x, 2.6, z], 0.05, 0x1a1a20, true, 8); K.box(M.iron, x - 0.16, x + 0.16, 2.6, 2.95, z - 0.16, z + 0.16, 0x1a1a20, 0.02); lamps.push([x, 2.78, z]); K.put(M.iron, new THREE.ConeGeometry(0.24, 0.2, 4), x, 3.05, z, 0, Math.PI / 4, 0, 1, 1, 1, 0x1a1a20); }
  // the college notice board on two posts, by the path
  K.beam(M.wood, [-1.75, 0, -2.4], [-1.75, 1.6, -2.4], 0.05, 0x3a2414, true, 6); K.beam(M.wood, [-0.65, 0, -2.4], [-0.65, 1.6, -2.4], 0.05, 0x3a2414, true, 6); K.box(M.wood, -1.85, -0.55, 0.88, 2.4, -2.46, -2.38, 0x4a2a18, 0.02); K.box(M.wood, -1.95, -0.45, 2.4, 2.52, -2.52, -2.3, 0x3a2014, 0.02);
  for (let i = 0; i < 10; i++) { const s = i % 2 ? 1 : -1; tree(K, s * (12 + R() * 6), -26 - R() * 4, 1.2, R, 0x1e3a1e); }
  K.build(root);
  const notice = mesh(root, plane(1.16, 1.42), M.notice, -1.2, 1.64, -2.37, 0, 0, 0, false);
  const lampG = lamps.map((p) => glowAt(root, p, 1.1, '#ffc870', 0.55)); for (const p of lamps) { const lg = mesh(root, sph(0.11, 8, 6), M.lampGlass, p[0], p[1], p[2], 0, 0, 0, false); nond(lg); }
  const sky = mesh(root, plane(400, 200), M.skyC, 0, 70, -120, 0, 0, 0, false);
  const dust = motes(root, 40, [-4, 4, 0.5, 3.5, -6, 2], 33, 0.008);
  return { notice, lampG, dust };
}

// ================================================================= HALL
function buildHall(root) { const R = PT.rng(1607), K = new Kit(), flames = [];
  const fl = mesh(root, planeUV(10, 16, 5, 8), M.flag, 0, 0, -3, -Math.PI / 2, 0, 0, false); fl.receiveShadow = true;
  for (const s of [-1, 1]) { K.box(M.panel, s * 4.6 - 0.06, s * 4.6 + 0.06, 0, 2.6, -8, 5, 0xffffff, 0.01); K.box(M.plaster, s * 4.6 - 0.05, s * 4.6 + 0.05, 2.6, 8, -8, 5, 0xffffff, 0.01); }
  K.box(M.panel, -4.6, 4.6, 0, 3.2, -6.1, -6.0, 0xffffff, 0.01); K.box(M.plaster, -4.6, 4.6, 3.2, 8, -6.1, -6.0, 0xffffff, 0.01);
  // roof trusses
  for (let z = -5.5; z < 5; z += 2.2) { K.box(M.wood, -4.6, 4.6, 7.0, 7.3, z - 0.15, z + 0.15, 0x3a2014, 0.02); for (const s of [-1, 1]) K.beam(M.wood, [s * 4.5, 5.2, z], [s * 3.4, 7.0, z], 0.14, 0x3a2014); K.beam(M.wood, [0, 7.3, z], [0, 8.4, z], 0.12, 0x3a2014); }
  // dais + high table with a white cloth, chairs with tall backs
  K.box(M.wood, -4.5, 4.5, 0, 0.3, -6, -3.4, 0x4a2a18, 0.02); K.box(M.cloth, -2.8, 2.8, 1.02, 1.1, -4.6, -3.8, 0xf4f0e6, 0.02); K.box(M.cloth, -2.82, 2.82, 0.6, 1.02, -3.82, -3.78, 0xf0ece0, 0.005);
  for (let i = -2; i <= 2; i++) { K.box(M.wood, i * 1.1 - 0.25, i * 1.1 + 0.25, 0.3, 0.82, -5.25, -4.8, 0x5a2a1a, 0.02); K.box(M.wood, i * 1.1 - 0.27, i * 1.1 + 0.27, 0.82, 2.2, -5.3, -5.2, 0x5a2a1a, 0.02); K.box(M.red, i * 1.1 - 0.2, i * 1.1 + 0.2, 1.0, 2.0, -5.2, -5.17, 0x8a1e2a, 0.01); }
  // long side tables with benches
  for (const s of [-1, 1]) { K.box(M.wood, s * 2.7 - 0.45, s * 2.7 + 0.45, 0.72, 0.8, -2.8, 4.5, 0x4a2a18, 0.02); for (const z of [-2.6, 4.3]) for (const d of [-0.4, 0.4]) K.box(M.wood, s * 2.7 + d - 0.05, s * 2.7 + d + 0.05, 0, 0.72, z - 0.05, z + 0.05, 0x2a160c, 0.01);
    for (const d of [-0.8, 0.8]) K.box(M.wood, s * 2.7 + d - 0.15, s * 2.7 + d + 0.15, 0.42, 0.48, -2.8, 4.5, 0x3a2014, 0.01); }
  // lectern with the statute book
  K.beam(M.wood, [-1.2, 0, -1.6], [-1.2, 1.05, -1.6], 0.07, 0x3a2014, true, 8); K.put(M.wood, cyl(0.25, 0.32, 0.08, 10), -1.2, 0.04, -1.6, 0, 0, 0, 1, 1, 1, 0x3a2014);
  K.at(-1.2, 1.1, -1.6, 0, () => K.put(M.wood, new THREE.BoxGeometry(0.66, 0.06, 0.46), 0, 0, 0, -0.45, 0, 0, 1, 1, 1, 0x4a2a18));
  K.build(root);
  for (const x of [-2.2, -0.8, 0.8, 2.2]) candle(K, root, x, 1.1, -4.2, flames, 1.4); for (const s of [-1, 1]) for (const z of [-1.5, 1.5]) candle(K, root, s * 2.7, 0.8, z, flames, 1.2); K.build(root);
  const book = mesh(root, plane(0.62, 0.39), M.book, -1.2, 1.16, -1.58, -Math.PI / 2 + 0.45, 0, 0, false);
  for (const s of [-1, 1]) for (const z of [-4, -0.5, 3]) mesh(root, plane(1.3, 3.2), M.winH, s * 4.53, 4.6, z, 0, -s * Math.PI / 2, 0, false);
  mesh(root, plane(1.1, 1.4), M.port2, -2.0, 4.4, -5.98, 0, 0, 0, false); mesh(root, plane(1.4, 1.8), M.port3, 0, 4.6, -5.98, 0, 0, 0, false); mesh(root, plane(1.1, 1.4), M.port1, 2.0, 4.4, -5.98, 0, 0, 0, false);
  const chand = [-3, 0.5].map((z) => glowAt(root, [0, 5.4, z], 2.4, '#ffc070', 0.4));
  const shafts = [-1, 1].map((s) => shaftAt(root, [s * 3.2, 4.0, -0.5], 1.2, 6, s * 0.5, s * 0.55, 0.12, 0xffc8a0));
  const dust = motes(root, 50, [-3, 3, 0.8, 4, -5, 2], 21, 0.008);
  return { book, flames, chand, shafts, dust };
}

// ================================================================= ABBEY
function buildAbbey(root) { const R = PT.rng(1808), K = new Kit();
  const gr = mesh(root, planeUV(160, 160, 32, 32), M.grass, 0, 0, -30, -Math.PI / 2, 0, 0, false); gr.receiveShadow = true;
  const p = mesh(root, planeUV(3, 40, 2.5, 33), M.gravel, -1.2, 0.01, -8, -Math.PI / 2, 0, 0, false); p.receiveShadow = true;
  // the ruined west front: a tall gabled wall with the great arched window, buttresses with pinnacles
  K.box(M.abbeyW, -5, 5, 0, 12, -16.5, -15.5, 0xffffff, 0.03);
  K.at(0, 12, -16, 0, () => { const sh = new THREE.Shape(); sh.moveTo(-5, 0); sh.lineTo(0, 4.2); sh.lineTo(5, 0); sh.closePath(); K.put(M.abbeyW, new THREE.ExtrudeGeometry(sh, { depth: 1, bevelEnabled: false }), 0, 0, -0.5, 0, 0, 0, 1, 1, 1, 0xffffff); });
  for (const x of [-5.4, -1.8, 1.8, 5.4]) { K.box(M.abbeyW, x - 0.45, x + 0.45, 0, 10, -16.2, -14.8, 0xe8dcc0, 0.03); K.put(M.stone, new THREE.ConeGeometry(0.45, 2.2, 4), x, 11.1, -15.5, 0, Math.PI / 4, 0, 1, 1, 1, 0xd8c8a4); }
  K.box(M.dark, -1.2, 1.2, 0, 3.2, -15.5, -15.45, 0x0c0a0e, 0.01);
  // the house range (right), with lit windows; low ruined wall (left)
  K.box(M.house, 5.5, 26, 0, 9, -17, -15, 0xffffff, 0.03); crenels(K, 5.5, 26, 9, -17, -15, M.stone, 0xc8b48c);
  for (let i = 0; i < 6; i++) K.box(M.abbeyW, -16 + i * 1.9, -14.4 + i * 1.9, 0, 2 + Math.abs(Math.sin(i * 1.7)) * 3, -16.5, -15.6, 0xe0d4b8, 0.04);
  // Boatswain's monument: round stepped base, square pedestal (inscription), a big urn
  K.at(3.4, 0, -5.6, -0.25, () => { for (let i = 0; i < 4; i++) K.put(M.stone, cyl(2.0 - i * 0.35, 2.05 - i * 0.35, 0.28, 24), 0, 0.14 + i * 0.28, 0, 0, 0, 0, 1, 1, 1, 0xe4d8c0);
    K.box(M.stone, -0.75, 0.75, 1.12, 3.6, -0.75, 0.75, 0xece2cc, 0.04); K.box(M.stone, -0.9, 0.9, 3.6, 3.85, -0.9, 0.9, 0xe0d4bc, 0.04); K.box(M.stone, -0.9, 0.9, 1.12, 1.35, -0.9, 0.9, 0xe0d4bc, 0.04);
    K.put(M.stone, lathe('urn', [[0, 0], [0.45, 0], [0.5, 0.12], [0.3, 0.2], [0.35, 0.3], [0.75, 0.75], [0.7, 1.25], [0.45, 1.5], [0.5, 1.6], [0.25, 1.7], [0.3, 1.95], [0.12, 2.15], [0, 2.25]], 24), 0, 3.85, 0, 0, 0, 0, 1, 1, 1, 0xf0e6d0); });
  for (let i = 0; i < 14; i++) { const s = i % 2 ? 1 : -1; tree(K, s * (9 + R() * 14), -8 - R() * 18, 1.4 + R() * 0.6, R, 0x24402a); }
  K.build(root);
  const plaque = mesh(root, plane(1.2, 1.5), M.plaque, 3.4 + Math.sin(-0.25) * 0.76, 2.35, -5.6 + Math.cos(-0.25) * 0.76, 0, -0.25, 0, false);
  const win = mesh(root, plane(4.8, 8.4), M.winA, 0, 7.2, -15.45, 0, 0, 0, false);
  const sky = mesh(root, plane(500, 250), M.skyA, 0, 80, -160, 0, 0, 0, false);
  const sunG = glowAt(root, [-30, 24, -150], 60, '#ffc080', 0.3);
  const dust = motes(root, 50, [-4, 6, 0.4, 4, -8, 2], 51, 0.01);
  return { plaque, win, sunG, dust };
}

// ================================================================= lights, grades, API
const SET_LIGHT = {
  room: { top: '#000000', hor: '#1a1008', fog: '#1a1008', fogN: 8, fogF: 40, sky: '#ffcf90', ground: '#2a1a10', hemiI: 0.7, fillCol: '#5a68c8', fillI: 0.45, sunCol: '#ffc890', sunI: 1.8, az: -40, el: 38, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff0e0', fxTint: '#ffffff', shafts: 0 },
  court: { top: '#1a1a5a', hor: '#e8706a', fog: '#5a3a6a', fogN: 40, fogF: 260, sky: '#8a7ae0', ground: '#3a3a2a', hemiI: 0.8, fillCol: '#7a6ae0', fillI: 0.5, sunCol: '#ffb880', sunI: 3.2, az: -55, el: 20, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff0ec', fxTint: '#ffffff', shafts: 0 },
  hall: { top: '#000000', hor: '#1a1008', fog: '#1a1008', fogN: 12, fogF: 60, sky: '#ffd8a0', ground: '#2a1a10', hemiI: 0.74, fillCol: '#6a70c8', fillI: 0.42, sunCol: '#ffd09a', sunI: 2.0, az: 30, el: 45, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff0e0', fxTint: '#ffffff', shafts: 0 },
  abbey: { top: '#2a3a8a', hor: '#ff9a6a', fog: '#8a6a7a', fogN: 50, fogF: 380, sky: '#a8a0f0', ground: '#4a4a2a', hemiI: 0.82, fillCol: '#7a80e8', fillI: 0.45, sunCol: '#ffc888', sunI: 3.6, az: -60, el: 16, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff4ea', fxTint: '#ffffff', shafts: 0 },
};
// premium look: deep shadows (tiny lift), strong S-curve, rich saturation, warm candle highlights vs cool moon/dusk shadows, no haze
const SET_GRADE = {
  room: { look: 'office', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.18, con: 1.34, sat: 1.24, lift: [0.012, 0.008, 0.014], tS: ['#2a1a5a', 0.22], tH: ['#ffc880', 0.12], bloom: [0.5, 0.68], hal: [0.32, '#ff9a40'], vig: [0.44, 0.42, '#0a0604'] } },
  court: { look: 'day', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.08, con: 1.32, sat: 1.26, lift: [0.01, 0.006, 0.02], tS: ['#3a2a8a', 0.2], tH: ['#ffc890', 0.1], bloom: [0.46, 0.74], hal: [0.26, '#ffb060'], vig: [0.36, 0.44, '#120a2a'] } },
  hall: { look: 'office', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.16, con: 1.34, sat: 1.22, lift: [0.012, 0.008, 0.012], tS: ['#2a1a4a', 0.2], tH: ['#ffd090', 0.12], bloom: [0.5, 0.7], hal: [0.3, '#ffb050'], vig: [0.42, 0.42, '#0a0604'] } },
  abbey: { look: 'day', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.06, con: 1.30, sat: 1.28, lift: [0.01, 0.008, 0.016], tS: ['#3a3a8a', 0.16], tH: ['#ffd8a0', 0.1], bloom: [0.42, 0.78], hal: [0.24, '#ffb070'], vig: [0.32, 0.46, '#1a1030'] } },
};

export function buildBY(ctx) {
  initDoh(ctx); ({ THREE, PT } = H); M = materials();
  let rm, ct, hl, ab;
  const API = makeAPI(ctx, { prefix: 'by_', origin: BY_ORIGIN, groupOf: GROUP_OF, light: SET_LIGHT, grade: SET_GRADE,
    base: { room: 'office', court: 'day', hall: 'office', abbey: 'day' },
    practicals: (name, F, W3) => { const fl = 1 + 0.07 * Math.sin(F * 0.7) + 0.04 * Math.sin(F * 1.9);
      if (name === 'room') return [{ p: W3('room', [-1.7, 0.7, -2.4]), col: '#ff9040', I: 5.0 * fl, d: 7 }, { p: W3('room', [1.25, 1.2, -1.0]), col: '#ffc070', I: 2.2 * fl, d: 4 }, { p: W3('room', [1.8, 2.6, 1.8]), col: '#7a88ff', I: 2.0, d: 7 }, { p: W3('room', [-1.7, 1.9, -2.6]), col: '#ffb060', I: 1.4 * fl, d: 4 }];
      if (name === 'court') return [{ p: W3('court', [-2.2, 2.8, -3]), col: '#ffc070', I: 2.4 * fl, d: 6 }, { p: W3('court', [2.2, 2.8, -3]), col: '#ffc070', I: 2.4 * fl, d: 6 }, { p: W3('court', [3, 3.5, 4]), col: '#8a88ff', I: 2.2, d: 10 }, { p: W3('court', [-0.5, 2.6, 0.5]), col: '#ffd8b0', I: 1.4, d: 6 }];
      if (name === 'hall') return [{ p: W3('hall', [0, 2.0, -3.6]), col: '#ffc070', I: 4.4 * fl, d: 7 }, { p: W3('hall', [-1.2, 1.8, -0.6]), col: '#ffd090', I: 2.4 * fl, d: 4 }, { p: W3('hall', [3.5, 4, 2]), col: '#9a80ff', I: 1.6, d: 9 }, { p: W3('hall', [0, 5.0, 0.5]), col: '#ffc890', I: 2.2, d: 9 }];
      if (name === 'abbey') return [{ p: W3('abbey', [-2, 3, 2]), col: '#ffd0a0', I: 1.6, d: 10 }, { p: W3('abbey', [6, 3, -3]), col: '#8a90ff', I: 1.8, d: 10 }];
      return []; },
    tick: (f, cur) => {
      const flick = (L) => L.forEach((m, i) => { if (m.geometry.parameters && m.geometry.parameters.height < 0.6 && m.material === M.flame) m.scale.set(1 + 0.08 * Math.sin(f * 1.3 + i), 1 + 0.14 * Math.sin(f * 0.9 + i * 2), 1); });
      if (cur === 'room' && rm) { flick(rm.flames); rm.fire.forEach((m, i) => { if (i < 3) m.scale.set(1 + 0.1 * Math.sin(f * 0.8 + i), 1 + 0.2 * Math.sin(f * 1.1 + i * 1.7), 1); else m.material.opacity = 0.5 + 0.08 * Math.sin(f * 0.9); }); tickMotes(rm.dust, f, 0.2); }
      if (cur === 'court' && ct) { ct.lampG.forEach((g, i) => (g.material.opacity = 0.5 + 0.05 * Math.sin(f * 0.5 + i))); tickMotes(ct.dust, f, 0.25); }
      if (cur === 'hall' && hl) { flick(hl.flames); tickMotes(hl.dust, f, 0.2); }
      if (cur === 'abbey' && ab) tickMotes(ab.dust, f, 0.3); },
    glows: {},
    mood: () => {},
    apply: () => {} });
  rm = buildRoom(API.groups.room); ct = buildCourt(API.groups.court); hl = buildHall(API.groups.hall); ab = buildAbbey(API.groups.abbey);
  API.parts = { rm, ct, hl, ab };
  API.place = (obj, p, r = [0, 0, 0]) => { obj.position.set(p[0], p[1], p[2]); obj.rotation.set(r[0], r[1], r[2], 'YXZ'); };
  const isGlow = (m) => m.material && m.material.blending === THREE.AdditiveBlending && m.geometry.parameters && m.geometry.parameters.width === m.geometry.parameters.height;
  API.glows = { room: [...rm.flames, ...rm.fire], court: [...ct.lampG], hall: [...hl.flames, ...hl.chand], abbey: [ab.sunG] };
  API.face = () => { const cam = H.CAM; if (!cam) return; for (const g of API.glows[API.cur] || []) g.quaternion.copy(cam.quaternion); };
  const V = API.V;
  API.views = [
    V('room', [0.2, 1.4, 2.6], [0, 1.1, -2], 50, 1.2, [0, 1.0, -1.4]),          // 0 Byron's room
    V('court', [1.5, 1.8, 7.0], [0, 3, -20], 50, 0.8, [0, 1.5, -6]),            // 1 great court, gate tower
    V('hall', [0.3, 1.7, 5.0], [0, 1.6, -5], 50, 1.0, [0, 1.2, -3]),            // 2 dining hall
    V('abbey', [0.5, 1.7, 8.0], [0.5, 4, -15], 50, 0.8, [2, 2, -6]),           // 3 Newstead west front + monument
  ];
  API.tick(0);
  return API;
}
