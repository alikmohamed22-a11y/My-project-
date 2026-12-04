// gs_sets.js [GS-sets]: sets for "The Great Stink of London, summer 1858" (Oddverra short).
//   river  : the Thames at Westminster in the 1858 heatwave: a murky olive-brown river (scrolling ripples), floating junk (barrels, crates,
//            a boot, cabbage leaves) that bobs, heat bubbles (setBoil), green stink fumes rising (setFume), the Gothic Houses of Parliament
//            on the far bank (long golden-stone front, pinnacles, the big square tower and the clock tower), a near-bank stone quay with
//            a fingerpost OXFORD / ST ALBANS (setSign), a moored wherry. Moods 'riverHot' (blazing), 'riverDusk'.        origin (-176000,0,0)
//   chamber: the Commons chamber (our own stylization): green benches in tiers, oak panelling, tall Gothic windows with heavy curtains that
//            darken when soaked (setWet), a table with dispatch boxes, a big wall calendar (setDate 0 = 15 JULY .. 1 = 2 AUGUST). Mood
//            'chamber'.                                                                                              (-176000,0,800)
//   tunnel : an egg-shaped brick intercepting sewer: 1860s build (wooden centring ribs, lanterns, brick stacks, a plank walk) or today
//            (setNow: clean LED strip lights, a steel walkway rail, flowing water channel). Moods 'tunnelOld', 'tunnelNow'. (-176000,0,1600)
//   works  : building the Embankment: the river, a granite river wall that rises course by course (setWall), the big brick sewer laid
//            inside it, timber derricks, stacked pipe rings, a site hut, Parliament in the haze. Mood 'works'.          (-178500,0,0)
//   office : Bazalgette's drawing office: a wall-size map of London whose sewer lines draw in (setMap a = intercepting 0..1,
//            b = street sewers 0..1), a drafting table, a lamp, rolled plans. Mood 'office'.                            (-178500,0,800)
// Each set: local frame, camera side +z. Test flag ?gsview=N (main.js).
import { H, TAU, clamp01, sm, SERIF, SANS, cyl, sph, plane, planeUV, mesh, nond, lumpGeo, txt, glowAt, shaftAt, motes, tickMotes, makeAPI, initDoh } from './doh_kit.js';
import { Kit } from './world.js';

export const GS_ORIGIN = { river: [-176000, 0, 0], chamber: [-176000, 0, 800], tunnel: [-176000, 0, 1600], works: [-178500, 0, 0], office: [-178500, 0, 800] };
const GROUP_OF = { riverHot: 'river', riverDusk: 'river', chamber: 'chamber', tunnelOld: 'tunnel', tunnelNow: 'tunnel', works: 'works', office: 'office' };
export const TUN = { H: 3.6, W: 3.0, FLOOR: 0.42 };   // tunnel egg height / width, walk level
let THREE, PT, M;

// ---------------------------------------------------------------- painters
function signTex(lines, o = {}) { return (g, w, h) => { g.fillStyle = o.bg || '#f2e8cc'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.92 + 0.1 * PT.fbm(u, v, 6, 2, 3, 7)); g.strokeStyle = o.rim || '#3a2414'; g.lineWidth = h * 0.06; g.strokeRect(h * 0.04, h * 0.04, w - h * 0.08, h - h * 0.08);
  lines.forEach((s, i) => txt(g, s, w / 2, h * (lines.length === 1 ? 0.54 : (0.5 - 0.17 * (lines.length - 1)) + i * 0.34), w * 0.86, h * (lines.length === 1 ? 0.5 : 0.28), { col: (o.cols || [])[i] || o.col || '#3a2414', font: o.font || SERIF })); }; }
function waterTex(o = {}) { return (g, w, h) => { g.fillStyle = o.base || '#6a6a30'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.8 + 0.35 * PT.fbm(u, v, 5, 9, 4, o.seed || 3));
  const R = PT.rng(o.seed || 3); for (let i = 0; i < 260; i++) { const x = R() * w, y = R() * h, L = 10 + R() * 40; g.strokeStyle = i % 3 ? (o.hi || 'rgba(230,220,140,0.35)') : (o.lo || 'rgba(40,40,10,0.35)'); g.lineWidth = 1.5 + R() * 2; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + L / 2, y - 3, x + L, y); g.stroke(); }
  if (o.scum) for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(${150 + R() * 40 | 0},${150 + R() * 40 | 0},60,0.35)`; g.beginPath(); g.ellipse(R() * w, R() * h, 6 + R() * 18, 3 + R() * 6, R() * 3, 0, TAU); g.fill(); } }; }
function gothicTex(o = {}) { return (g, w, h) => { g.fillStyle = o.base || '#dcb878'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.88 + 0.16 * PT.fbm(u, v, 8, 4, 3, 5));
  const bays = o.bays || 26, bw = w / bays, rows = o.rows || 3;
  for (let b = 0; b < bays; b++) { const x = b * bw; const gr = g.createLinearGradient(x, 0, x + bw * 0.14, 0); gr.addColorStop(0, 'rgba(255,240,200,0.5)'); gr.addColorStop(1, 'rgba(110,70,30,0.55)'); g.fillStyle = gr; g.fillRect(x, 0, bw * 0.14, h);
    for (let r = 0; r < rows; r++) { const y0 = h * (0.1 + r * 0.9 / rows), wh = h * 0.9 / rows * 0.7; for (const k of [0, 1]) { const wx = x + bw * (0.24 + k * 0.32), ww = bw * 0.22; g.fillStyle = o.win || '#2e3450'; g.beginPath(); g.moveTo(wx, y0 + wh); g.lineTo(wx, y0 + ww * 0.9); g.quadraticCurveTo(wx + ww / 2, y0 - ww * 0.2, wx + ww, y0 + ww * 0.9); g.lineTo(wx + ww, y0 + wh); g.closePath(); g.fill();
        g.fillStyle = o.glint || 'rgba(255,214,140,0.45)'; g.fillRect(wx + ww * 0.15, y0 + wh * 0.35, ww * 0.22, wh * 0.45); g.strokeStyle = 'rgba(120,80,40,0.9)'; g.lineWidth = 2; g.stroke(); }
      g.fillStyle = 'rgba(120,80,40,0.55)'; g.fillRect(x, y0 + wh + h * 0.012, bw, h * 0.012); g.fillStyle = 'rgba(255,240,200,0.4)'; g.fillRect(x, y0 + wh + h * 0.006, bw, h * 0.006); } }
  g.fillStyle = 'rgba(110,70,30,0.6)'; for (let x = 0; x < w; x += bw / 3) g.fillRect(x, 0, bw / 6, h * 0.04); }; }
function clockTex(g, w, h) { g.fillStyle = '#e8d8a8'; g.fillRect(0, 0, w, h); g.fillStyle = '#f8f2e0'; g.beginPath(); g.arc(w / 2, h / 2, w * 0.42, 0, TAU); g.fill(); g.strokeStyle = '#2a2018'; g.lineWidth = w * 0.03; g.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; g.beginPath(); g.moveTo(w / 2 + Math.cos(a) * w * 0.34, h / 2 + Math.sin(a) * w * 0.34); g.lineTo(w / 2 + Math.cos(a) * w * 0.4, h / 2 + Math.sin(a) * w * 0.4); g.stroke(); }
  g.lineWidth = w * 0.035; g.beginPath(); g.moveTo(w / 2, h / 2); g.lineTo(w / 2 + w * 0.2, h / 2 - w * 0.08); g.moveTo(w / 2, h / 2); g.lineTo(w / 2 - w * 0.02, h / 2 - w * 0.32); g.stroke(); }
function panelTex(g, w, h) { PT.planks(g, w, h, { base: '#6a4428', n: 6, seed: 18 }); for (let x = 0; x < w; x += w / 4) for (let y = 0; y < h; y += h / 2) { g.strokeStyle = 'rgba(30,16,8,0.55)'; g.lineWidth = 6; g.strokeRect(x + 12, y + 12, w / 4 - 24, h / 2 - 24); g.strokeStyle = 'rgba(255,210,150,0.25)'; g.lineWidth = 2; g.strokeRect(x + 18, y + 18, w / 4 - 36, h / 2 - 36); } }
function leatherTex(g, w, h) { g.fillStyle = '#2a6a3e'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.82 + 0.3 * PT.fbm(u, v, 10, 4, 3, 21)); g.fillStyle = 'rgba(20,40,20,0.6)'; for (let y = 16; y < h; y += 32) for (let x = (y / 32 % 2) * 16 + 8; x < w; x += 32) { g.beginPath(); g.arc(x, y, 3, 0, TAU); g.fill(); } }
function curtainTex(o = {}) { return (g, w, h) => { g.fillStyle = o.base || '#9a2a2a'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u) => 0.66 + 0.46 * (0.5 + 0.5 * Math.sin(u * TAU * 9)) ** 2); g.fillStyle = 'rgba(240,200,90,0.85)'; g.fillRect(0, h * 0.93, w, h * 0.05);
  if (o.wet) { const R = PT.rng(9); g.fillStyle = 'rgba(220,240,200,0.18)'; g.fillRect(0, 0, w, h); for (let i = 0; i < 70; i++) { const x = R() * w, y = R() * h * 0.8; g.fillStyle = 'rgba(230,250,220,0.5)'; g.fillRect(x, y, 2, 20 + R() * 60); } } }; }
function calTex(day) { return (g, w, h) => { g.fillStyle = '#f4eee0'; g.fillRect(0, 0, w, h); g.fillStyle = '#9a2a2a'; g.fillRect(0, 0, w, h * 0.24); const d = new Date(Date.UTC(1858, 6, 15 + day)), mo = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST'][d.getUTCMonth()];
  txt(g, mo + ' 1858', w / 2, h * 0.12, w * 0.84, h * 0.12, { col: '#f4eee0', font: SANS }); txt(g, String(d.getUTCDate()), w / 2, h * 0.58, w * 0.8, h * 0.52, { col: '#2a2020', font: SERIF }); }; }
function brickTex(o = {}) { return (g, w, h) => { PT.brick(g, w, h, { base: o.base || '#9a5434', rows: o.rows || 16, cols: o.cols || 8, seed: o.seed || 13 }); if (o.grime) { g.fillStyle = o.grime; g.fillRect(0, h * 0.78, w, h * 0.22); } }; }
function flowTex(g, w, h) { g.fillStyle = '#3a5a5a'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.85 + 0.3 * PT.fbm(u, v, 3, 8, 3, 41)); const R = PT.rng(4); for (let i = 0; i < 160; i++) { const x = R() * w, y = R() * h; g.strokeStyle = i % 2 ? 'rgba(220,240,240,0.4)' : 'rgba(20,40,40,0.4)'; g.lineWidth = 1.5 + R() * 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (R() - 0.5) * 6, y + 20 + R() * 50); g.stroke(); } }
// London map: the river, a street grid, intercepting sewers (thick, west->east to the outfalls) drawn to fraction a, street sewers (thin) to b
const MAPW = 1024, MAPH = 1024;
function riverPath(t) { return [MAPW * (0.02 + 0.96 * t), MAPH * (0.54 + 0.07 * Math.sin(t * 9.5) + 0.05 * Math.sin(t * 3.7 + 1))]; }
const INTER = [[-0.2, 0.05, 0.98], [-0.13, 0.02, 0.98], [-0.07, 0.0, 0.9], [0.1, 0.02, 0.98], [0.17, 0.08, 0.9]];   // [offset from river (map h), start t, end t]
function mapTex(a, b) { return (g, w, h) => { g.fillStyle = '#efe4c8'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.9 + 0.12 * PT.fbm(u, v, 5, 5, 3, 77));
  const R = PT.rng(1858); g.strokeStyle = 'rgba(120,100,70,0.35)'; g.lineWidth = 2; for (let i = 0; i < 90; i++) { const x = R() * w, y = R() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (R() - 0.5) * 160, y + (R() - 0.5) * 160); g.stroke(); }
  g.fillStyle = 'rgba(170,140,100,0.25)'; for (let i = 0; i < 120; i++) { g.fillRect(R() * w, R() * h, 10 + R() * 30, 8 + R() * 20); }
  g.beginPath(); for (let i = 0; i <= 60; i++) { const [x, y] = riverPath(i / 60); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.lineWidth = 46; g.strokeStyle = '#6a9ac8'; g.lineCap = 'round'; g.stroke(); g.lineWidth = 6; g.strokeStyle = '#3a5a8a'; g.stroke();
  txt(g, 'THAMES', w * 0.36, h * 0.6, w * 0.2, h * 0.032, { col: '#f4f8ff', font: SERIF, italic: true }); txt(g, 'LONDON', w * 0.5, h * 0.1, w * 0.5, h * 0.07, { col: '#3a2a1a', font: SERIF });
  // street sewers: branching thin lines off the interceptors (revealed in a fixed random order)
  const R2 = PT.rng(82), br = []; for (let i = 0; i < 150; i++) { const k = INTER[i % 5], t = k[1] + R2() * (k[2] - k[1]), [x, y] = riverPath(t), y0 = y + k[0] * h, dir = k[0] < 0 ? -1 : 1, L = 40 + R2() * 140; br.push([x, y0, x + (R2() - 0.5) * 90, y0 + dir * L, R2()]); }
  g.lineCap = 'round'; for (const [x0, y0, x1, y1, r] of br) { if (r > b) continue; g.strokeStyle = '#b8402a'; g.lineWidth = 3.2; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.fillStyle = '#b8402a'; g.beginPath(); g.arc(x1, y1, 3, 0, TAU); g.fill(); }
  // intercepting sewers
  for (const [off, t0, t1] of INTER) { const n = 50, tt = t0 + (t1 - t0) * a; if (a <= 0) continue; g.beginPath(); for (let i = 0; i <= n; i++) { const t = t0 + (tt - t0) * i / n, [x, y] = riverPath(t); const yy = y + off * h * (1 - 0.3 * Math.max(0, (t - 0.85) / 0.15)); i ? g.lineTo(x, yy) : g.moveTo(x, yy); }
    g.lineWidth = 17; g.strokeStyle = '#2a1410'; g.stroke(); g.lineWidth = 11; g.strokeStyle = '#e8402a'; g.stroke(); }
  if (a > 0.95) for (const s of [-1, 1]) { const [x, y] = riverPath(0.97); g.fillStyle = '#2a1410'; g.beginPath(); g.arc(x, y + s * 0.1 * h, 16, 0, TAU); g.fill(); txt(g, 'OUTFALL', x - 60, y + s * 0.16 * h, 160, 28, { col: '#2a1410', font: SANS }); }
  g.strokeStyle = '#3a2a1a'; g.lineWidth = 10; g.strokeRect(6, 6, w - 12, h - 12); }; }
function hazeTex(o = {}) { return (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, o.top || '#e8a050'); gr.addColorStop(0.7, o.hor || '#ffe0a0'); gr.addColorStop(1, o.hor || '#ffe0a0'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const R = PT.rng(o.seed || 5); g.fillStyle = o.city || 'rgba(120,80,70,0.55)'; for (let x = 0; x < w; x += 6 + R() * 18) { const hh = h * (0.05 + R() * 0.12) * (R() < 0.06 ? 2.4 : 1); g.fillRect(x, h - hh - h * 0.12, 4 + R() * 14, hh); }
  g.fillRect(0, h * 0.86, w, h * 0.14); for (let i = 0; i < 9; i++) { const x = R() * w; g.fillRect(x, h * 0.62, 5, h * 0.26); } }; }
function fumeTex(g, w, h) { g.clearRect(0, 0, w, h); for (let i = 0; i < 7; i++) { const cx = w * (0.3 + 0.4 * Math.sin(i * 1.7) * 0.5 + 0.2), cy = h * (0.9 - i * 0.12), r = w * (0.18 + i * 0.02); const gr = g.createRadialGradient(cx, cy, 0, cx, cy, r); gr.addColorStop(0, 'rgba(170,220,80,0.55)'); gr.addColorStop(1, 'rgba(120,180,40,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
  g.strokeStyle = 'rgba(60,100,20,0.75)'; g.lineWidth = 5; g.lineCap = 'round'; for (let k = 0; k < 3; k++) { const x0 = w * (0.3 + k * 0.2); g.beginPath(); for (let j = 0; j <= 20; j++) { const y = h * (0.95 - j * 0.045), x = x0 + Math.sin(j * 0.7 + k) * w * 0.05; j ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } }

function materials() { const { toon, mkTex: T } = H, C = H.M, m = { ...C }, vc = C.vc, em = C.em;
  m.water = toon({ map: T(512, 512, waterTex({ scum: 1 }), [1 / 6, 1 / 6]), emissive: 0x1a1a06 }); m.water.map.wrapS = m.water.map.wrapT = THREE.RepeatWrapping;
  m.waterW = toon({ map: T(512, 512, waterTex({ base: '#7a6a3a', seed: 8 }), [1 / 6, 1 / 6]), emissive: 0x141208 }); m.waterW.map.wrapS = m.waterW.map.wrapT = THREE.RepeatWrapping;
  m.mud = toon({ map: T(512, 512, (g, w, h) => PT.dirt(g, w, h, { base: '#6a5638' }), [1 / 3, 1 / 3]) }); m.stone = vc({ map: T(256, 256, (g, w, h) => PT.stone(g, w, h, { base: '#c8b898' })) });
  m.granite = vc({ map: T(512, 512, (g, w, h) => { PT.stone(g, w, h, { base: '#b8b4ac' }); g.strokeStyle = 'rgba(40,40,40,0.5)'; g.lineWidth = 3; for (let y = 0; y < h; y += h / 6) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); for (let x = ((y / (h / 6)) % 2) * w / 8; x < w; x += w / 4) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + h / 6); g.stroke(); } } }) });
  m.graniteF = toon({ map: T(512, 512, (g, w, h) => { g.fillStyle = '#b8b2a6'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.85 + 0.25 * PT.fbm(u, v, 8, 8, 3, 13)); g.strokeStyle = 'rgba(50,46,40,0.7)'; g.lineWidth = 4; for (let r = 0; r < 4; r++) { const y = r * h / 4; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); for (let x = (r % 2) * w / 4; x < w; x += w / 2) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + h / 4); g.stroke(); } } g.fillStyle = 'rgba(255,250,235,0.25)'; for (let r = 0; r < 4; r++) g.fillRect(0, r * h / 4 + 3, w, 3); }) }); m.graniteF.map.wrapS = m.graniteF.map.wrapT = THREE.RepeatWrapping;
  m.gothic = em(T(1024, 512, gothicTex({})), 0x3a2810); m.gothic.emissiveIntensity = 0.5; m.gothicT = em(T(256, 1024, gothicTex({ bays: 2, rows: 8 })), 0x3a2810); m.gothicT.emissiveIntensity = 0.5;
  m.gold = vc({ emissive: 0x3a2808 }); m.roof = vc({ emissive: 0x0a1018 }); m.clock = em(T(256, 256, clockTex), 0x5a4a20); m.clock.emissiveIntensity = 0.8;
  m.wood = vc({ map: T(512, 512, (g, w, h) => PT.planks(g, w, h, { base: '#8a6040', n: 8, seed: 51 })) }); m.dark = vc({ emissive: 0x050508 }); m.junk = vc({ emissive: 0x0e0a04 });
  m.haze = new THREE.MeshBasicMaterial({ map: T(1024, 512, hazeTex({ top: '#2e5cb0', hor: '#ffcc90', city: 'rgba(110,80,90,0.6)' })), fog: false }); m.hazeW = new THREE.MeshBasicMaterial({ map: T(1024, 512, hazeTex({ top: '#5a8ad0', hor: '#f0e0c0', city: 'rgba(110,100,110,0.55)', seed: 9 })), fog: false });
  m.hazeD = new THREE.MeshBasicMaterial({ map: T(1024, 512, hazeTex({ top: '#28388a', hor: '#ffb078', city: 'rgba(50,40,70,0.75)', seed: 5 })), fog: false });
  m.fume = new THREE.MeshBasicMaterial({ map: T(256, 512, fumeTex), transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false, opacity: 0 }); m.fume.color.setScalar(1.05);
  m.signOx = em(T(512, 128, signTex(['← OXFORD'], { bg: '#f4f0e4', col: '#1e2a3a', rim: '#1e2a3a' })), 0x303030); m.signSt = em(T(512, 128, signTex(['ST ALBANS →'], { bg: '#f4f0e4', col: '#1e2a3a', rim: '#1e2a3a' })), 0x303030);
  m.signWm = em(T(512, 160, signTex(['WESTMINSTER'], { bg: '#2a3a2a', col: '#f0e0b0', rim: '#f0d070' })), 0x202020);
  m.panel = vc({ map: T(512, 512, panelTex) }); m.leather = vc({ map: T(256, 256, leatherTex) }); m.floor = vc({ map: T(512, 512, (g, w, h) => PT.planks(g, w, h, { base: '#5a3a24', n: 12, seed: 31 })) });
  m.carpet = vc({ map: T(256, 256, (g, w, h) => PT.fabric(g, w, h, { base: '#2a5a3a', seed: 7 })) }); m.brass = vc({ emissive: 0x3a2408 });
  m.curtain = toon({ map: T(512, 512, curtainTex({})), emissive: 0x200408 }); m.curtainWet = toon({ map: T(512, 512, curtainTex({ base: '#6a2a24', wet: 1 })), emissive: 0x101a08 });
  m.winGlass = new THREE.MeshBasicMaterial({ map: T(256, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#ffe8a8'); gr.addColorStop(1, '#ffb060'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.strokeStyle = '#3a2a1a'; g.lineWidth = 8; for (let x = 0; x <= w; x += w / 3) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y <= h; y += h / 6) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } }), fog: false }); m.winGlass.color.setScalar(1.1);
  m.cal = []; for (let d = 0; d <= 18; d++) m.cal.push(em(T(256, 320, calTex(d)), 0x302820));
  m.chlor = em(T(256, 200, signTex(['CHLORIDE', 'OF LIME'], { bg: '#f4f0e0', cols: ['#2a4a2a', '#2a4a2a'], rim: '#2a4a2a', font: SANS })), 0x303030);
  m.brickT = toon({ map: T(512, 512, brickTex({ base: '#a05a38', rows: 14, cols: 6 })), side: THREE.DoubleSide, emissive: 0x1a0c06 }); m.brickT.map.wrapS = m.brickT.map.wrapT = THREE.RepeatWrapping;
  m.brickN = toon({ map: T(512, 512, brickTex({ base: '#8a5a44', rows: 14, cols: 6, grime: 'rgba(40,50,40,0.45)', seed: 21 })), side: THREE.DoubleSide, emissive: 0x0a0c10 }); m.brickN.map.wrapS = m.brickN.map.wrapT = THREE.RepeatWrapping;
  m.flow = toon({ map: T(256, 512, flowTex, [1, 1]), emissive: 0x0a2020, transparent: true, opacity: 0.92 }); m.flow.map.wrapS = m.flow.map.wrapT = THREE.RepeatWrapping;
  m.led = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xe8f4ff).multiplyScalar(1.7), fog: false }); m.lampGlass = C.lampGlass; m.steel = vc({ emissive: 0x101418 }); m.yellow = vc({ emissive: 0x3a3008 });
  m.map = []; for (let a = 0; a <= 6; a++) m.map.push(em(T(MAPW, MAPH, mapTex(a / 6, 0)), 0x403020)); for (let b = 1; b <= 6; b++) m.map.push(em(T(MAPW, MAPH, mapTex(1, b / 6)), 0x403020)); m.map.forEach((x) => (x.emissiveIntensity = 0.55));
  m.plaster = vc({ map: T(256, 256, (g, w, h) => PT.stone(g, w, h, { base: '#e8dcc0' })) }); m.paper = vc({ emissive: 0x2a2a20 }); m.lampGreen = toon({ color: 0x2a8a4a, emissive: 0x0a3a1a });
  m.mbw = em(T(1024, 200, signTex(['METROPOLITAN BOARD OF WORKS'], { bg: '#1e2a3a', col: '#f0d070', rim: '#f0d070' })), 0x202020);
  return m; }

const tintM = (m, hex) => { const c = new THREE.Color(hex), a = m.geometry.attributes.position.count, arr = new Float32Array(a * 3); for (let i = 0; i < a; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; } m.geometry.setAttribute('color', new THREE.Float32BufferAttribute(arr, 3)); return m; };

// ---------------------------------------------------------------- shared: the Palace of Westminster (front along x, facing +z), scale s
function parliament(K, x0, z0, s) {
  K.at(x0, 0, z0, 0, () => {
    K.box(M.gold, -40, 40, 0, 7, -5, 0, 0xc8a468, 0.05); // body behind the front card
    for (let x = -40; x <= 40; x += 2.5) { K.put(M.gold, new THREE.ConeGeometry(0.28, 1.6, 6), x, 7.8, 0.1, 0, 0, 0, 1, 1, 1, 0xd8b478); K.beam(M.gold, [x, 0, 0.15], [x, 7.2, 0.15], 0.22, 0xd0ac70); }
    K.box(M.roof, -40, 40, 7, 9.5, -5, -1.5, 0x3a4a5a, 0.1); for (let x = -36; x <= 36; x += 6) K.put(M.roof, new THREE.ConeGeometry(0.9, 3.2, 4), x, 10.6, -3, 0, Math.PI / 4, 0, 1, 1, 1, 0x3a4a5a);
    // the big square tower (left) and the clock tower (right)
    K.box(M.gold, -44, -34, 0, 30, -6, 1, 0xc8a468, 0.1); for (const [x, z] of [[-44, 1], [-34, 1], [-44, -6], [-34, -6]]) K.put(M.gold, new THREE.ConeGeometry(0.8, 4, 6), x, 32, z, 0, 0, 0, 1, 1, 1, 0xd8b478);
    K.box(M.gold, 37, 42, 0, 24, -3, 2, 0xc8a468, 0.08); K.box(M.gold, 36.6, 42.4, 24, 29, -3.4, 2.4, 0xd8b478, 0.08); K.put(M.roof, new THREE.ConeGeometry(3.6, 9, 4), 39.5, 33.5, -0.5, 0, Math.PI / 4, 0, 1, 1, 1, 0x2a3a4a); K.put(M.gold, new THREE.ConeGeometry(0.35, 3, 6), 39.5, 39, -0.5, 0, 0, 0, 1, 1, 1, 0xe8c070);
  }, s); }
function parlCards(root, x0, z0, s) {
  mesh(root, plane(80 * s, 7 * s), M.gothic, x0, 3.5 * s, z0 + 0.35 * s, 0, 0, 0, false); mesh(root, plane(10 * s, 30 * s), M.gothicT, x0 - 39 * s, 15 * s, z0 + 1.05 * s, 0, 0, 0, false); mesh(root, plane(5 * s, 24 * s), M.gothicT, x0 + 39.5 * s, 12 * s, z0 + 2.05 * s, 0, 0, 0, false);
  mesh(root, plane(4.2 * s, 4.2 * s), M.clock, x0 + 39.5 * s, 26.5 * s, z0 + 2.45 * s, 0, 0, 0, false); }

// ================================================================= RIVER (Westminster, 1858)
function buildRiver(root) { const R = PT.rng(1858), K = new Kit();
  const water = mesh(root, planeUV(400, 200, 400 / 6, 200 / 6), M.water, 0, 0, -60, -Math.PI / 2, 0, 0, false); water.receiveShadow = true;
  // near bank: stone quay + mud foreshore strip, steps down
  K.box(M.stone, -60, 60, -0.6, 1.2, 3.2, 12, 0xc8b898, 0.05); K.box(M.stone, -60, 60, 1.2, 1.5, 3.1, 3.5, 0xb8a888, 0.04); for (let x = -58; x < 60; x += 4) K.box(M.stone, x - 0.18, x + 0.18, 1.5, 2.3, 3.15, 3.45, 0xb8a888, 0.02);
  mesh(root, planeUV(120, 3, 120 / 3, 1), M.mud, 0, 0.05, 1.8, -Math.PI / 2, 0, 0, false).receiveShadow = true; for (let i = 0; i < 6; i++) K.box(M.stone, 6 + i * 0.4, 6.4 + i * 0.4, -0.3, 1.2 - i * 0.2, 2.4, 3.3, 0xb8a888, 0.02);
  // far bank: Parliament (scaled), a strip of embankment-less mud
  parliament(K, 2, -62, 1.0); mesh(root, planeUV(200, 6, 50, 2), M.mud, 0, 0.06, -58, -Math.PI / 2, 0, 0, false);
  // moored wherry + mooring posts
  K.at(-6, 0, -2.5, 0.2, () => { K.put(M.wood, new THREE.SphereGeometry(1, 16, 8, 0, TAU, Math.PI / 2, Math.PI / 2), 0, 0.35, 0, Math.PI, 0, 0, 2.6, 0.45, 0.7, 0x6a4a2a); K.box(M.wood, -1.8, 1.8, 0.3, 0.36, -0.55, 0.55, 0x8a6a48, 0.02); for (const x of [-0.8, 0.6]) K.box(M.wood, x - 0.1, x + 0.1, 0.3, 0.42, -0.6, 0.6, 0x7a5a3a, 0.01); });
  for (const x of [-9, -3, 4, 11]) K.beam(M.wood, [x, -0.5, 1.2], [x, 1.6, 1.2], 0.14, 0x4a3a28, true, 7);
  // fingerpost on the quay (OXFORD / ST ALBANS) + a WESTMINSTER street sign
  K.beam(M.wood, [2.6, 1.2, 4.2], [2.6, 3.9, 4.2], 0.07, 0x3a2a1e, true, 8); K.put(M.brass, sph(0.1, 8, 6), 2.6, 3.95, 4.2, 0, 0, 0, 1, 1, 1, 0xd8a840);
  // gas lamps along the quay
  for (const x of [-8, 8]) { K.beam(M.dark, [x, 1.2, 4.0], [x, 4.4, 4.0], 0.06, 0x1e2026, true, 8); K.put(M.dark, cyl(0.16, 0.1, 0.4, 6), x, 4.6, 4.0, 0, 0, 0, 1, 1, 1, 0x1e2026); }
  K.build(root); parlCards(root, 2, -62, 1.0);
  const signs = new THREE.Group(); root.add(signs); signs.position.set(2.6, 0, 4.2); mesh(signs, plane(1.5, 0.38), M.signOx, -0.72, 3.5, 0.08, 0, 0.1, 0, false); mesh(signs, plane(1.5, 0.38), M.signSt, 0.72, 3.05, 0.08, 0, -0.1, 0, false); signs.visible = false;
  // floating junk (bobs in tick): barrels, crates, a boot, cabbage leaves
  const junk = []; const J = (geo, c, x, z, s, rx = 0) => { const g = new THREE.Group(); root.add(g); const m = mesh(g, geo, M.junk, 0, 0, 0, rx, 0, 0, true); tintM(m, c); m.scale.setScalar(s); g.position.set(x, 0, z); g.userData.base = [x, z, R() * TAU]; junk.push(g); return g; };
  for (const [x, z] of [[-3.5, -3.5], [5, -6], [-11, -9], [12, -4.5], [1, -12]]) J(cyl(0.3, 0.3, 0.8, 12), 0x7a5a3a, x, z, 1, Math.PI / 2);
  for (const [x, z] of [[4.2, -5.5], [-7.5, -6], [8.5, -10]]) J(new THREE.BoxGeometry(0.7, 0.5, 0.7), 0x9a7a4a, x, z, 1, 0.3);
  J(lumpGeo(4, 1, 0.3), 0x7aa050, -1.2, -4.8, 0.32); J(lumpGeo(7, 1, 0.3), 0x8ab060, 3.4, -8, 0.28); J(new THREE.BoxGeometry(0.55, 0.22, 0.2), 0x3a2a20, -4.6, -1.8, 1);
  // heat bubbles (setBoil) and green fumes (setFume)
  const bub = []; for (let i = 0; i < 26; i++) { const b = mesh(root, sph(0.09, 8, 6), M.junk, 0, -1, 0, 0, 0, 0, false); tintM(b, 0xa8a060); b.userData.p = [(R() - 0.5) * 16, -1.5 - R() * 10, R() * 40]; bub.push(b); }
  const fumes = []; for (let i = 0; i < 9; i++) { const f = nond(mesh(root, plane(3.2, 6.4), M.fume.clone(), (i - 4) * 3.2 + (R() - 0.5), 3.0, -3 - (i % 3) * 3.5, 0, 0, 0, false)); f.renderOrder = 6; f.userData.ph = R() * TAU; fumes.push(f); }
  const haze = []; for (let i = -1; i <= 1; i++) { const a = i * 0.5; haze.push(mesh(root, plane(560, 240), M.haze, Math.sin(a) * 260, 60, -260 * Math.cos(a), 0, -a, 0, false)); }
  const sunG = glowAt(root, [60, 70, -240], 60, '#fff2c0', 0.32);
  const dust = motes(root, 70, [-8, 8, 0.4, 4, -6, 3], 18, 0.014);
  return { water, junk, bub, fumes, haze, signs, sunG, dust };
}

// ================================================================= CHAMBER (the Commons, our stylization)
function buildChamber(root) { const R = PT.rng(1834), K = new Kit(), X = 5.5, ZB = -9, HT = 6.5;
  K.box(M.floor, -X, X, -0.1, 0, ZB, 4, 0xffffff, 0.01); K.box(M.carpet, -1.1, 1.1, 0, 0.012, ZB, 4, 0xffffff, 0.005); K.box(M.wood, -X, X, HT, HT + 0.2, ZB, 4, 0x4a3020, 0.01);
  // side walls panelled + tall Gothic windows high up
  for (const s of [-1, 1]) { K.box(M.panel, s > 0 ? X : -X - 0.2, s > 0 ? X + 0.2 : -X, 0, HT, ZB, 4, 0xffffff, 0.01); }
  K.box(M.panel, -X, X, 0, HT, ZB - 0.2, ZB, 0xffffff, 0.01);
  // benches: 4 tiers each side, green leather seat + back
  for (const s of [-1, 1]) for (let t = 0; t < 4; t++) { const x = s * (1.6 + t * 0.85), y = t * 0.38; K.box(M.wood, s > 0 ? x - 0.42 : x - 0.43, s > 0 ? x + 0.43 : x + 0.42, 0, y + 0.02, ZB + 2.2, 3.6, 0x5a3a24, 0.02);
    K.box(M.leather, x - 0.4, x + 0.4, y + 0.02, y + 0.46, ZB + 2.2, 3.6, 0xffffff, 0.06); K.box(M.leather, s > 0 ? x + 0.3 : x - 0.4, s > 0 ? x + 0.4 : x - 0.3, y + 0.46, y + 1.0, ZB + 2.2, 3.6, 0xffffff, 0.05); }
  // the table + dispatch boxes + the Speaker's canopied chair
  K.box(M.wood, -0.7, 0.7, 0.8, 0.88, -5.6, -1.4, 0x6a4428, 0.02); for (const [x, z] of [[-0.6, -5.5], [0.6, -5.5], [-0.6, -1.5], [0.6, -1.5]]) K.box(M.wood, x - 0.05, x + 0.05, 0, 0.8, z - 0.05, z + 0.05, 0x4a3020, 0.01);
  for (const z of [-2.0, -5.0]) K.box(M.wood, -0.2, 0.2, 0.88, 1.08, z - 0.18, z + 0.18, 0x7a4a26, 0.02); for (let i = 0; i < 7; i++) K.box(M.paper, -0.5 + i * 0.15, -0.38 + i * 0.15, 0.88, 0.9, -4.2 + (i % 3) * 0.4, -3.9 + (i % 3) * 0.4, 0xf4eee0, 0.002);
  // window frames (back wall high) + curtain rods
  const WX = [-3.6, -1.2, 1.2, 3.6]; for (const x of WX) { K.box(M.wood, x - 0.6, x + 0.6, 3.0, 3.08, ZB, ZB + 0.12, 0x3a2414, 0.01); K.beam(M.brass, [x - 0.85, 5.75, ZB + 0.3], [x + 0.85, 5.75, ZB + 0.3], 0.03, 0xd8a840, true, 8); }
  // the bucket of chloride of lime by the window + a mop
  K.put(M.steel, cyl(0.22, 0.17, 0.4, 14), -0.9, 0.2, ZB + 0.7, 0, 0, 0, 1, 1, 1, 0x8a8e98); K.put(M.paper, cyl(0.2, 0.2, 0.02, 14), -0.9, 0.38, ZB + 0.7, 0, 0, 0, 1, 1, 1, 0xe8f0d0);
  K.build(root);
  for (const x of WX) { const w = mesh(root, plane(1.1, 2.7), M.winGlass, x, 4.4, ZB + 0.02, 0, 0, 0, false); nond(w); }
  const curt = []; for (const x of WX) for (const s of [-1, 1]) { const c = mesh(root, planeUV(0.62, 2.9, 1, 1), M.curtain, x + s * 0.5, 4.28, ZB + 0.28, 0, 0, 0, false); curt.push(c); }
  mesh(root, plane(0.4, 0.31), M.chlor, -0.9, 0.22, ZB + 0.93, 0, 0, 0, false);
  const cal = mesh(root, plane(1.0, 1.25), M.cal[0], 3.9, 2.0, ZB + 0.02, 0, 0, 0, false);
  const shafts = WX.map((x, i) => shaftAt(root, [x + 0.3, 2.6, ZB + 2.2], 1.1, 5.2, 0.05 * (i - 1.5), 0.42, 0.14, 0xffe0a0));
  const fumes = []; for (let i = 0; i < 4; i++) { const f = nond(mesh(root, plane(1.6, 3.2), M.fume.clone(), WX[i], 2.2, ZB + 0.9, 0, 0, 0, false)); f.renderOrder = 6; f.userData.ph = i * 1.7; fumes.push(f); }
  const dust = motes(root, 70, [-4, 4, 0.5, 5, -8, 2], 33, 0.012);
  return { curt, cal, shafts, fumes, dust };
}

// ================================================================= TUNNEL (egg-shaped brick sewer, 1860s build or today)
function eggGeo(Hh, W, z0, z1, segZ = 40, segA = 48) { const pos = [], uv = [], idx = [], prof = [];
  for (let i = 0; i <= segA; i++) { const a = i / segA * TAU, c = Math.cos(a), s = Math.sin(a); const top = s > 0, rx = W / 2 * (top ? 1 : 0.72), ry = top ? Hh * 0.56 : Hh * 0.44; prof.push([c * rx, Hh * 0.44 + s * ry]); }
  let per = [0]; for (let i = 1; i <= segA; i++) per.push(per[i - 1] + Math.hypot(prof[i][0] - prof[i - 1][0], prof[i][1] - prof[i - 1][1]));
  for (let j = 0; j <= segZ; j++) { const z = z0 + (z1 - z0) * j / segZ; for (let i = 0; i <= segA; i++) { pos.push(prof[i][0], prof[i][1], z); uv.push(per[i] / 2.2, (z - z0) / 2.2); } }
  for (let j = 0; j < segZ; j++) for (let i = 0; i < segA; i++) { const a = j * (segA + 1) + i, b = a + segA + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g; }
function buildTunnel(root) { const R = PT.rng(1865), { H: Hh, W, FLOOR } = TUN;
  const shell = mesh(root, eggGeo(Hh, W, -40, 6), M.brickT, 0, 0, 0, 0, 0, 0, false); shell.receiveShadow = true;
  const shellN = mesh(root, eggGeo(Hh, W, -40, 6), M.brickN, 0, 0, 0, 0, 0, 0, false); shellN.receiveShadow = true;
  // old: plank walk, wooden centring ribs, lanterns, brick stacks, a barrow
  const old = new THREE.Group(); root.add(old); { const K = new Kit(); K.box(M.wood, -0.8, 0.8, FLOOR - 0.06, FLOOR, -40, 6, 0x9a7048, 0.01);
    for (let z = -38; z < 4; z += 3) { for (let i = 0; i < 16; i++) { const a0 = i / 16 * Math.PI, a1 = (i + 1) / 16 * Math.PI, rx = W / 2 - 0.12, ry = Hh * 0.56 - 0.12, y0 = Hh * 0.44; K.beam(M.wood, [Math.cos(a0) * rx, y0 + Math.sin(a0) * ry, z], [Math.cos(a1) * rx, y0 + Math.sin(a1) * ry, z], 0.09, 0x8a6a48); } }
    for (const [x, z] of [[-0.9, -3], [0.9, -9], [-0.9, -15], [0.9, -21]]) { for (let k = 0; k < 4; k++) K.box(M.wood, x - 0.3, x + 0.3, FLOOR + k * 0.08, FLOOR + k * 0.08 + 0.07, z - 0.4 + (k % 2) * 0.05, z + 0.4, 0xa85a38, 0.01); }
    K.box(M.wood, 0.2, 0.7, FLOOR + 0.2, FLOOR + 0.45, -5.6, -4.8, 0x6a4a2a, 0.02); K.build(old); }
  const lanterns = []; for (let z = -2; z > -36; z -= 5) { const l = mesh(old, sph(0.08, 8, 6), M.lampGlass, (z / 5 % 2 ? 1 : -1) * 0.9, Hh * 0.52, z, 0, 0, 0, false); lanterns.push(glowAt(old, [(z / 5 % 2 ? 1 : -1) * 0.9, Hh * 0.52, z], 1.4, '#ffb860', 0.55)); }
  // now: flowing water channel, LED strip, steel walkway + rail, a yellow marker
  const now = new THREE.Group(); root.add(now); { const K = new Kit(); K.box(M.steel, 0.25, 0.85, FLOOR + 0.1, FLOOR + 0.16, -40, 6, 0x6a7078, 0.01); for (let z = -38; z < 6; z += 2) K.beam(M.yellow, [0.3, FLOOR + 0.16, z], [0.3, FLOOR + 1.0, z], 0.025, 0xd8c030); K.beam(M.yellow, [0.3, FLOOR + 1.0, -40], [0.3, FLOOR + 1.0, 6], 0.03, 0xe8c838, true, 6);
    for (let z = -39; z < 6; z += 1.6) K.box(M.steel, -0.05, 0.05, Hh - 0.12, Hh - 0.06, z, z + 1.2, 0x8a9098, 0.005); K.build(now); }
  const flow = mesh(now, planeUV(1.1, 46, 1, 46 / 2.4), M.flow, -0.3, FLOOR - 0.02, -17, -Math.PI / 2, 0, 0, false);
  const leds = []; for (let z = -39; z < 6; z += 1.6) { const l = nond(mesh(now, new THREE.BoxGeometry(0.06, 0.02, 1.1), M.led, 0, Hh - 0.13, z + 0.6, 0, 0, 0, false)); leds.push(l); }
  const ledG = [0, -6, -12, -18, -24].map((z) => glowAt(now, [0, Hh - 0.3, z], 2.0, '#d8ecff', 0.35));
  const dust = motes(root, 60, [-1.2, 1.2, 0.6, 3.2, -10, 2], 65, 0.01);
  return { shell, shellN, old, now, flow, lanterns, ledG, dust };
}

// ================================================================= WORKS (building the Embankment)
function buildWorks(root) { const R = PT.rng(1864), K = new Kit();
  mesh(root, planeUV(400, 200, 400 / 6, 200 / 6), M.waterW, 0, 0, -102, -Math.PI / 2, 0, 0, false).receiveShadow = true;
  // land side (foreground) dirt; the river wall rises at z = -2 along x
  mesh(root, planeUV(200, 40, 50, 10), M.mud, 0, 0.02, 18, -Math.PI / 2, 0, 0, false).receiveShadow = true;
  // the big brick sewer laid inside (open section showing the ring), pipe rings stacked, derricks, a hut
  for (let x = -30; x <= -1; x += 0.5) { K.put(M.wood, new THREE.TorusGeometry(1.2, 0.28, 8, 20, Math.PI), x, 0.0, 0.6, 0, Math.PI / 2, 0, 1, 1, 1, (x * 2) % 2 ? 0xa05a38 : 0x984e30); }
  for (let i = 0; i < 5; i++) K.put(M.wood, new THREE.TorusGeometry(0.9, 0.25, 8, 20), 5 + i * 0.9, 1.15, 5.5, 0, Math.PI / 2 + 0.1, 0, 1, 1, 1, 0xa86040);
  for (const [x, z, h] of [[-6, 2.5, 9], [9, 3.0, 10]]) { K.beam(M.wood, [x, 0, z], [x, h, z], 0.16, 0x6a4a2a, true, 6); K.beam(M.wood, [x, h * 0.9, z], [x + 4, h * 0.65, z - 3], 0.11, 0x7a5a3a); K.beam(M.wood, [x - 1.5, 0, z + 1.5], [x, h * 0.8, z], 0.09, 0x5a4028); K.beam(M.wood, [x + 1.5, 0, z + 1.5], [x, h * 0.8, z], 0.09, 0x5a4028); K.beam(M.dark, [x + 4, h * 0.65, z - 3], [x + 4, 3, z - 3], 0.02, 0x1a1a1e); }
  K.at(-12, 0, 8, 0.3, () => { K.box(M.wood, -2, 2, 0, 2.6, -1.5, 1.5, 0x7a5a3a, 0.03); K.put(M.roof, new THREE.ConeGeometry(2.9, 1.2, 4), 0, 3.2, 0, 0, Math.PI / 4, 0, 1, 1, 1, 0x4a3a3a); });
  for (let i = 0; i < 30; i++) { const x = -14 + R() * 28, z = 3 + R() * 6; K.box(M.wood, x - 0.25, x + 0.25, 0, 0.12 + (i % 3) * 0.12, z - 0.12, z + 0.12, 0xa85a38, 0.01); }
  parliament(K, -30, -120, 1.3); K.build(root); parlCards(root, -30, -120, 1.3);
  const wall = new THREE.Group(); root.add(wall); { const KW = new Kit(); KW.box(M.stone, -60, 60, -1.0, 4.0, -3.2, -1.62, 0xb8b4ac, 0.02); KW.box(M.stone, -60, 60, 4.0, 4.4, -3.4, -1.4, 0xd8d4cc, 0.04); KW.build(wall); mesh(wall, planeUV(120, 5, 120 / 2.4, 5 / 2.4), M.graniteF, 0, 1.5, -1.6, 0, 0, 0, false).receiveShadow = true; }
  mesh(root, plane(4.6, 0.9), M.mbw, -12, 2.2, 9.52, 0, 0.3, 0, false);
  const haze = []; for (let i = -1; i <= 1; i++) { const a = i * 0.5; haze.push(mesh(root, plane(560, 240), M.hazeW, Math.sin(a) * 260, 60, -260 * Math.cos(a), 0, -a, 0, false)); }
  const dust = motes(root, 60, [-8, 8, 0.4, 4, -2, 6], 77, 0.014);
  return { wall, dust };
}

// ================================================================= OFFICE (Bazalgette's drawing office)
function buildOffice(root) { const K = new Kit(), X = 4.5, ZB = -3.5, HT = 3.6;
  K.box(M.floor, -X, X, -0.1, 0, ZB, 4, 0xffffff, 0.01); K.box(M.plaster, -X, X, HT, HT + 0.1, ZB, 4, 0xe8dcc4, 0.01);
  K.box(M.panel, -X, X, 0, HT, ZB - 0.2, ZB, 0xffffff, 0.01); K.box(M.panel, -X - 0.2, -X, 0, HT, ZB, 4, 0xffffff, 0.01);
  K.box(M.wood, -2.1, 2.1, 0.3, 3.4, ZB, ZB + 0.08, 0x3a2414, 0.02);   // map frame
  // drafting table, lamp, rolled plans, inkwell
  K.put(M.wood, new THREE.BoxGeometry(2.2, 0.06, 1.2), 1.6, 1.0, -0.8, -0.35, 0.3, 0, 1, 1, 1, 0x8a6040); for (const [x, z] of [[0.7, -1.2], [2.5, -1.4], [0.8, -0.2], [2.6, -0.4]]) K.box(M.wood, x - 0.04, x + 0.04, 0, 0.95, z - 0.04, z + 0.04, 0x4a3020, 0.01);
  K.put(M.paper, new THREE.BoxGeometry(1.6, 0.01, 0.9), 1.6, 1.04, -0.8, -0.35, 0.3, 0, 1, 1, 1, 0xe8eef8);
  for (let i = 0; i < 5; i++) K.put(M.paper, cyl(0.05, 0.05, 0.9, 10), -2.8 + i * 0.13, 0.45 + (i % 2) * 0.1, -2.6, 0.2, 0.3 * i, Math.PI / 2 - 0.4, 1, 1, 1, [0xe8eef8, 0x9ab8e0, 0xf2e8d0][i % 3]);
  K.put(M.brass, cyl(0.1, 0.12, 0.04, 14), -1.4, 0.92, -1.6, 0, 0, 0, 1, 1, 1, 0xc89a3a); K.box(M.wood, -2.2, -0.6, 0.86, 0.9, -2.2, -1.2, 0x6a4428, 0.02); for (const [x, z] of [[-2.1, -2.1], [-0.7, -2.1], [-2.1, -1.3], [-0.7, -1.3]]) K.box(M.wood, x - 0.04, x + 0.04, 0, 0.86, z - 0.04, z + 0.04, 0x4a3020, 0.01);
  K.beam(M.brass, [-1.4, 0.9, -1.6], [-1.4, 1.3, -1.6], 0.012, 0xc89a3a); K.put(M.lampGreen, cyl(0.07, 0.16, 0.12, 14, true), -1.4, 1.34, -1.58, 0.2, 0, 0);
  K.build(root);
  const map = mesh(root, plane(4.0, 3.0), M.map[0], 0, 1.85, ZB + 0.09, 0, 0, 0, false); const lampG = glowAt(root, [-1.4, 1.25, -1.5], 1.4, '#ffd890', 0.5);
  const shafts = [shaftAt(root, [3.8, 2.2, -1.0], 1.4, 4.0, -0.9, 0.5, 0.14, 0xfff0d0)]; const dust = motes(root, 50, [-3, 3, 0.5, 3, -3, 1], 85, 0.01);
  return { map, lampG, shafts, dust };
}

// ================================================================= lights, grades, API
const SET_LIGHT = {
  riverHot: { top: '#2a5ab0', hor: '#ffcc90', fog: '#e8c898', fogN: 60, fogF: 420, sky: '#b8c8f0', ground: '#4a4028', hemiI: 0.72, fillCol: '#6a7ad8', fillI: 0.42, sunCol: '#ffd8a0', sunI: 4.0, az: 35, el: 30, disc: '#fff6d8', discSize: 0.006, clouds: false, stars: 0, cardTint: '#fff2e0', fxTint: '#ffffff', shafts: 0.4 },
  riverDusk: { top: '#2a3a8a', hor: '#ffb078', fog: '#c89a88', fogN: 40, fogF: 320, sky: '#a8a0e0', ground: '#3a3a48', hemiI: 0.86, fillCol: '#6a70d8', fillI: 0.46, sunCol: '#ffc898', sunI: 2.7, az: 45, el: 12, disc: '#fff0c8', discSize: 0.006, clouds: true, stars: 0, cardTint: '#fff0e8', fxTint: '#ffffff', shafts: 0.4 },
  chamber: { top: '#000000', hor: '#3a2820', fog: '#3a2820', fogN: 14, fogF: 60, sky: '#ffe8c0', ground: '#5a4a38', hemiI: 1.0, fillCol: '#8a90d8', fillI: 0.5, sunCol: '#ffd8a0', sunI: 3.2, az: -20, el: 40, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff2e4', fxTint: '#ffffff', shafts: 0 },
  tunnelOld: { top: '#000000', hor: '#1a1008', fog: '#1a1008', fogN: 6, fogF: 30, sky: '#ffc890', ground: '#3a2418', hemiI: 0.62, fillCol: '#6a70c0', fillI: 0.4, sunCol: '#ffc888', sunI: 1.4, az: 10, el: 70, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff0e0', fxTint: '#ffffff', shafts: 0 },
  tunnelNow: { top: '#000000', hor: '#0a1418', fog: '#0a1418', fogN: 6, fogF: 34, sky: '#c8e0ff', ground: '#2a3438', hemiI: 0.66, fillCol: '#6a90d8', fillI: 0.42, sunCol: '#e8f4ff', sunI: 1.5, az: 0, el: 80, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#f0f6ff', fxTint: '#ffffff', shafts: 0 },
  works: { top: '#4a7ad0', hor: '#f0dcb0', fog: '#e8dcc0', fogN: 40, fogF: 340, sky: '#a8c0f0', ground: '#5a5040', hemiI: 0.8, fillCol: '#7a8ae0', fillI: 0.36, sunCol: '#ffe4b8', sunI: 3.8, az: -35, el: 36, disc: '#fffbe8', discSize: 0.003, clouds: true, stars: 0, cardTint: '#ffffff', fxTint: '#ffffff', shafts: 0.3 },
  office: { top: '#000000', hor: '#2a2028', fog: '#2a2028', fogN: 8, fogF: 40, sky: '#ffe0b0', ground: '#4a3a30', hemiI: 0.82, fillCol: '#6a70c0', fillI: 0.36, sunCol: '#ffe0b0', sunI: 2.0, az: -50, el: 35, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff0e0', fxTint: '#ffffff', shafts: 0 },
};
// premium look: deep shadows (tiny lift), strong contrast, rich saturation; the 1858 river runs hot amber with a sickly green in the shadows
const SET_GRADE = {
  riverHot: { look: 'golden', over: { satS: 0.95, satH: 0.92, piv: 0.4, lift: [0.008, 0.010, 0.010], exp: 1.0, con: 1.36, sat: 1.16, tS: ['#1e3a4a', 0.2], tH: ['#ffd090', 0.06], bloom: [0.46, 0.8], hal: [0.22, '#ffa040'], vig: [0.34, 0.46, '#1a1208'] } },
  riverDusk: { look: 'golden', over: { satS: 0.95, satH: 0.92, piv: 0.4, lift: [0.01, 0.008, 0.016], exp: 1.05, con: 1.32, sat: 1.2, tS: ['#2a3a8a', 0.2], tH: ['#ffc0a0', 0.1], bloom: [0.46, 0.74], hal: [0.28, '#ff9a70'], vig: [0.32, 0.46, '#1a1430'] } },
  chamber: { look: 'office', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.18, con: 1.34, sat: 1.22, lift: [0.012, 0.009, 0.010], tS: ['#2a3a2a', 0.18], tH: ['#ffd090', 0.1], bloom: [0.42, 0.78], hal: [0.26, '#ffa050'], vig: [0.34, 0.46, '#1a1008'] } },
  tunnelOld: { look: 'night', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.16, con: 1.32, sat: 1.24, lift: [0.012, 0.008, 0.008], tS: ['#2a1a4a', 0.2], tH: ['#ffb060', 0.14], bloom: [0.5, 0.68], hal: [0.34, '#ff9040'], vig: [0.46, 0.4, '#0a0604'] } },
  tunnelNow: { look: 'night', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.16, con: 1.32, sat: 1.2, lift: [0.006, 0.010, 0.016], tS: ['#0a2a4a', 0.24], tH: ['#e0f0ff', 0.08], bloom: [0.5, 0.68], hal: [0.3, '#80b0ff'], vig: [0.44, 0.4, '#020610'] } },
  works: { look: 'day', over: { satS: 0.95, satH: 0.92, piv: 0.4, lift: [0.01, 0.008, 0.016], exp: 1.02, con: 1.30, sat: 1.24, tS: ['#3a4a8a', 0.14], tH: ['#ffe0b0', 0.06], bloom: [0.4, 0.84], vig: [0.26, 0.5, '#2a2a3a'] } },
  office: { look: 'office', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.10, con: 1.34, sat: 1.22, lift: [0.012, 0.008, 0.016], tS: ['#3a2a6a', 0.18], tH: ['#ffc888', 0.1], bloom: [0.42, 0.78], hal: [0.26, '#ff9a50'], vig: [0.34, 0.46, '#2a1420'] } },
};

export function buildGS(ctx) {
  initDoh(ctx); ({ THREE, PT } = H); M = materials();
  const ST = { mood: 'riverHot', boil: 0, fume: 0, now: 0, chFume: 0 };
  let rv, ch, tn, wk, of;
  const API = makeAPI(ctx, { prefix: 'gs_', origin: GS_ORIGIN, groupOf: GROUP_OF, light: SET_LIGHT, grade: SET_GRADE,
    base: { riverHot: 'day', riverDusk: 'day', works: 'day', chamber: 'office', tunnelOld: 'office', tunnelNow: 'office', office: 'office' },
    practicals: (name, F, W3) => { const fl = 1 + 0.06 * Math.sin(F * 0.7) + 0.03 * Math.sin(F * 1.9);
      if (name === 'chamber') return [{ p: W3('chamber', [0, 4.5, -6]), col: '#ffd8a0', I: 7, d: 12 }, { p: W3('chamber', [-1, 2.6, 0.5]), col: '#ffe8c8', I: 4.5, d: 10 }, { p: W3('chamber', [3.0, 3, -3]), col: '#8a9aff', I: 3.0, d: 9 }];
      if (name === 'tunnelOld') return [{ p: W3('tunnel', [-0.9, 2.0, -2]), col: '#ffb060', I: 5 * fl, d: 6 }, { p: W3('tunnel', [0.9, 2.0, -7]), col: '#ffa850', I: 4.5 * fl, d: 6 }, { p: W3('tunnel', [0, 2.2, 2.5]), col: '#7a8aff', I: 2.2, d: 6 }];
      if (name === 'tunnelNow') return [{ p: W3('tunnel', [0, 3.2, -1]), col: '#e0f0ff', I: 4.5, d: 7 }, { p: W3('tunnel', [0, 3.2, -7]), col: '#d8ecff', I: 4, d: 7 }, { p: W3('tunnel', [0.8, 1.0, 2.5]), col: '#4ad8c0', I: 1.6, d: 5 }];
      if (name === 'office') return [{ p: W3('office', [-1.4, 1.3, -1.4]), col: '#ffd890', I: 4.5 * fl, d: 6 }, { p: W3('office', [0, 3.0, 1.5]), col: '#ffe8c0', I: 2.4, d: 8 }, { p: W3('office', [3, 2.4, -1]), col: '#8a9aff', I: 1.6, d: 7 }];
      return []; },
    tick: (f, cur) => { const T = f / 30;
      if (cur === 'river' && rv) { tickMotes(rv.dust, f, 0.4); rv.water.material.map.offset.set(T * 0.004, T * 0.012); rv.haze.forEach((m) => (m.material = ST.mood === 'riverDusk' ? M.hazeD : M.haze));
        rv.junk.forEach((g, i) => { const [x, z, ph] = g.userData.base; g.position.set(x + 0.15 * Math.sin(T * 0.4 + ph), 0.05 + 0.06 * Math.sin(T * 1.6 + ph), z + T * 0.05 % 2); g.rotation.set(0.1 * Math.sin(T * 1.2 + ph), ph + T * 0.1, 0.08 * Math.cos(T * 1.4 + ph)); });
        rv.bub.forEach((b, i) => { const [x, z, o] = b.userData.p, ph = ((T * 1.4 + o) % 1); b.visible = ST.boil > 0.05; b.position.set(x, 0.02 + 0.05 * Math.sin(ph * Math.PI), z); b.scale.setScalar((0.4 + 1.2 * ph) * ST.boil * (ph > 0.92 ? 0.2 : 1)); });
        rv.fumes.forEach((m, i) => { const ph = m.userData.ph; m.material.opacity = ST.fume * (0.55 + 0.2 * Math.sin(T * 0.8 + ph)); m.position.y = 3.0 + 0.6 * Math.sin(T * 0.35 + ph) + ST.fume * 0.6; m.scale.set(1 + 0.08 * Math.sin(T * 0.9 + ph), 1 + 0.2 * ST.fume, 1); m.quaternion.copy(H.CAM.quaternion); }); }
      if (cur === 'chamber' && ch) { tickMotes(ch.dust, f, 0.3); ch.fumes.forEach((m) => { m.material.opacity = ST.chFume * (0.28 + 0.08 * Math.sin(T + m.userData.ph)); m.quaternion.copy(H.CAM.quaternion); m.position.y = 2.0 + 0.5 * Math.sin(T * 0.5 + m.userData.ph); }); }
      if (cur === 'tunnel' && tn) { tickMotes(tn.dust, f, 0.3); const n = ST.now > 0.5; tn.old.visible = !n; tn.now.visible = n; tn.shell.visible = !n; tn.shellN.visible = n; tn.flow.material.map.offset.y = T * 0.5; tn.lanterns.forEach((g, i) => (g.material.opacity = 0.5 + 0.08 * Math.sin(f * 0.6 + i))); }
      if (cur === 'works' && wk) tickMotes(wk.dust, f, 0.4);
      if (cur === 'office' && of) tickMotes(of.dust, f, 0.3); },
    glows: {},
    mood: (name) => { ST.mood = name; if (name === 'tunnelNow') ST.now = 1; else if (name === 'tunnelOld') ST.now = 0; },
    apply: (v) => { for (const k of ['boil', 'fume', 'wet', 'date', 'wall', 'map', 'sign']) if (v[k] != null) API['set' + k[0].toUpperCase() + k.slice(1)](...[].concat(v[k])); } });
  rv = buildRiver(API.groups.river); ch = buildChamber(API.groups.chamber); tn = buildTunnel(API.groups.tunnel); wk = buildWorks(API.groups.works); of = buildOffice(API.groups.office);
  API.parts = { rv, ch, tn, wk, of };
  API.setBoil = (k) => { ST.boil = clamp01(k); };
  API.setFume = (k, c = 0) => { ST.fume = clamp01(k); ST.chFume = clamp01(c); };
  API.setWet = (k) => { ch.curt.forEach((c, i) => (c.material = k > (i % 4) / 4 + 0.05 ? M.curtainWet : M.curtain)); };
  API.setDate = (t) => { ch.cal.material = M.cal[Math.max(0, Math.min(18, Math.round(t * 18)))]; };
  API.setWall = (t) => { const k = Math.max(0.02, clamp01(t)); wk.wall.scale.y = k; wk.wall.position.y = -1.0 * (1 - k); };
  API.setMap = (a, b = 0) => { const i = b > 0 ? 6 + Math.max(1, Math.min(6, Math.ceil(b * 6))) : Math.max(0, Math.min(6, Math.round(a * 6))); of.map.material = M.map[i]; };
  API.setSign = (k) => { rv.signs.visible = k > 0.5; };
  API.glows = { river: [rv.sunG], chamber: [], tunnel: [...tn.lanterns, ...tn.ledG], works: [], office: [of.lampG] };
  API.face = () => { const cam = H.CAM; if (!cam) return; for (const g of API.glows[API.cur] || []) g.quaternion.copy(cam.quaternion); };
  const V = API.V;
  API.views = [
    V('riverHot', [0, 2.2, 7.5], [2, 5, -60], 46, 1.0, [0, 1, 0], { fume: 1, boil: 0.6 }), // 0 river + Parliament
    V('riverHot', [-2, 0.8, 1.5], [0, 0.3, -6], 50, 1.4, [0, 0.3, -4], { fume: 0.6, boil: 1 }), // 1 low over the water
    V('chamber', [0, 1.7, 3.2], [0, 2.4, -8], 50, 1.2, [0, 1.5, -4], { wet: 0.5, date: 0 }), // 2 chamber wide
    V('chamber', [-1.6, 3.6, -4.5], [-2.4, 4.2, -9], 44, 1.6, [-2.4, 4.2, -8.7], { wet: 1 }), // 3 curtains close
    V('tunnelOld', [0.4, 1.6, 3.5], [0, 1.6, -10], 54, 1.4, [0, 1.4, -3]), // 4 tunnel 1860s
    V('tunnelNow', [0.4, 1.6, 3.5], [0, 1.6, -10], 54, 1.4, [0, 1.4, -3]), // 5 tunnel today
    V('works', [6, 3, 14], [-4, 2, -10], 46, 1.0, [0, 2, 0], { wall: 0.6 }), // 6 embankment works
    V('office', [0, 1.8, 3.2], [0, 1.85, -3.4], 50, 1.4, [0, 1.85, -3.4], { map: [1, 1] }), // 7 map full
    V('riverDusk', [0, 2.2, 7.5], [2, 5, -60], 46, 1.0, [0, 1, 0], { sign: 1 }), // 8 dusk + fingerpost
  ];
  API.setBoil(0); API.setFume(0); API.setWet(0); API.setDate(0); API.setWall(0.3); API.setMap(0); API.setSign(0); API.tick(0);
  return API;
}
