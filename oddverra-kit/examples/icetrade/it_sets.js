// it_sets.js [IT-sets]: sets for "Frederic Tudor shipped pond ice to the tropics" (Oddverra short, the Boston "Ice King").
// All designs are our own stylizations; ships carry only their historical names (FAVORITE 1806, TUSCANY 1833) on plain boards.
//   tropic   : St. Pierre, Martinique, blazing noon: stone quay, turquoise sea, the brig moored, palms, pastel warehouses, a volcano
//              on the painted horizon. The hero ice block sits on a crate and melts (setMelt). Hook / payoff set.   origin (-230000,0,0)
//   pond     : a frozen New England pond, winter dawn: snow, pines, a cut channel of floating ice blocks, an ICE HOUSE barn, a sawmill
//              shed with a big sawdust heap (setHeap).                                                             (-230000,0,800)
//   wharf    : a Boston wharf, cold grey morning: planks, brick warehouses, the brig FAVORITE, stacked blocks, a hoisted block (setLoad).
//                                                                                                                  (-230000,0,1600)
//   office   : Tudor's counting room at night: a painted world map whose voyage routes draw on (setRoute / setWorld), a desk with a
//              ledger, a pile of unpaid bills, candles and coin stacks (setCoins).                                  (-232500,0,0)
//   cell     : a debtors' prison cell: stone, straw, a cot, a barred high window with a moon shaft, a barred door.  (-232500,0,800)
//   hold     : a ship's hold by lantern light: hull ribs, an 18-block ice stack bedded in sawdust (setStack n), a sawdust pour (setPour).
//                                                                                                                  (-232500,0,1600)
//   calcutta : the Hooghly riverside at golden hour, 1833: ghat steps, the TUSCANY, a white colonnade, a round ICE HOUSE, palms.
//                                                                                                                  (-235000,0,0)
// Each set: local frame, camera side +z. Test flag ?itview=N (main.js).
import { H, TAU, clamp01, sm, SANS, SERIF, cyl, sph, plane, planeUV, mesh, nond, lumpGeo, txt, grain, glowAt, shaftAt, motes, tickMotes, makeAPI, initDoh } from './doh_kit.js';
import { Kit } from './world.js';

export const IT_ORIGIN = { tropic: [-230000, 0, 0], pond: [-230000, 0, 800], wharf: [-230000, 0, 1600], office: [-232500, 0, 0], cell: [-232500, 0, 800], hold: [-232500, 0, 1600], calcutta: [-235000, 0, 0] };
const GROUP_OF = { tropic: 'tropic', pond: 'pond', wharf: 'wharf', office: 'office', cell: 'cell', hold: 'hold', calcutta: 'calcutta' };
export const HERO = { X: 0, Z: 0.3, TOP: 0.62, S: 0.56 };   // tropic: crate top and ice block size
export const DESK = { Y: 0.8 };                              // office desk top
export const MAP = { X: 0, Y: 1.95, Z: -2.9, W: 3.4, H: 1.7 }; // office wall map
let THREE, PT, M;

// ---------------------------------------------------------------- painters
function signTex(lines, o = {}) { return (g, w, h) => { g.fillStyle = o.bg || '#f2e8cc'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.9 + 0.12 * PT.fbm(u, v, 6, 2, 3, 7)); if (o.rim !== false) { g.strokeStyle = o.rim || '#3a2414'; g.lineWidth = h * 0.07; g.strokeRect(h * 0.05, h * 0.05, w - h * 0.1, h - h * 0.1); }
  lines.forEach((s, i) => txt(g, s, w / 2, h * (lines.length === 1 ? 0.54 : (0.5 - 0.17 * (lines.length - 1)) + i * 0.34), w * 0.84, h * (lines.length === 1 ? 0.56 : 0.28), { col: o.col || '#3a2414', font: o.font || SERIF })); }; }
function plasterTex(base, k = 0.12, seed = 3) { return (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 1 - k / 2 + k * PT.fbm(u, v, 3, 3, 4, seed)); grain(g, w, h, 'rgba(60,50,40,1)', 300, seed, 0.12); }; }
function seaTex(o) { return (g, w, h) => { g.fillStyle = o.base; g.fillRect(0, 0, w, h); const R = PT.rng(o.seed || 9); for (let i = 0; i < 600; i++) { g.fillStyle = `rgba(${o.hi},${0.08 + R() * 0.3})`; g.fillRect(R() * w, R() * h, 6 + R() * 28, 1.6); } }; }
function tropicSkyTex(g, w, h) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1a6ae8'); gr.addColorStop(0.55, '#7ac8f8'); gr.addColorStop(0.64, '#d8f0f8'); gr.addColorStop(0.65, '#3ab8c8'); gr.addColorStop(1, '#1a90b0'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  // volcano + green hills + a town of pastel houses on the shore
  g.fillStyle = '#4a8a6a'; g.beginPath(); g.moveTo(w * 0.38, h * 0.645); g.quadraticCurveTo(w * 0.52, h * 0.47, w * 0.6, h * 0.33); g.lineTo(w * 0.65, h * 0.33); g.quadraticCurveTo(w * 0.74, h * 0.48, w * 0.95, h * 0.645); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.28)'; g.beginPath(); g.moveTo(w * 0.65, h * 0.33); g.quadraticCurveTo(w * 0.74, h * 0.48, w * 0.95, h * 0.645); g.lineTo(w * 0.86, h * 0.645); g.closePath(); g.fill();
  g.fillStyle = '#3a7a4a'; for (let i = 0; i < 7; i++) { g.beginPath(); g.ellipse(w * (0.05 + i * 0.13), h * 0.645, w * 0.09, h * (0.04 + (i % 3) * 0.02), 0, Math.PI, TAU); g.fill(); }
  const R = PT.rng(77); for (let i = 0; i < 46; i++) { const x = R() * w, hh = h * (0.015 + R() * 0.02), ww = 10 + R() * 18; g.fillStyle = ['#f4d8a8', '#f0b890', '#e8e0c8', '#f8c8a0', '#d8e8d0'][i % 5]; g.fillRect(x, h * 0.645 - hh, ww, hh); g.fillStyle = '#c8502a'; g.fillRect(x - 2, h * 0.645 - hh - 5, ww + 4, 5); }
  g.fillStyle = 'rgba(255,255,255,0.85)'; for (const [x, y, r] of [[0.14, 0.16, 0.07], [0.22, 0.13, 0.05], [0.8, 0.1, 0.08], [0.88, 0.14, 0.05]]) { g.beginPath(); g.ellipse(w * x, h * y, w * r, w * r * 0.38, 0, 0, TAU); g.fill(); } }
function winterSkyTex(g, w, h) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2a4a9a'); gr.addColorStop(0.5, '#8ab0e8'); gr.addColorStop(0.68, '#ffd8b8'); gr.addColorStop(0.7, '#c8d8f0'); gr.addColorStop(1, '#e8f0ff'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const R = PT.rng(31); g.fillStyle = '#2a4a5a'; for (let x = 0; x < w; x += 8) { const hh = h * (0.03 + 0.05 * Math.abs(Math.sin(x * 0.013)) + R() * 0.03); g.beginPath(); g.moveTo(x - 6, h * 0.7); g.lineTo(x + 4, h * 0.7 - hh); g.lineTo(x + 14, h * 0.7); g.fill(); } }
function greySkyTex(g, w, h) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#4a5a7a'); gr.addColorStop(0.6, '#b8c4d8'); gr.addColorStop(0.7, '#e8e0d0'); gr.addColorStop(1, '#8a9ab0'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const R = PT.rng(41); for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(255,255,255,${0.1 + R() * 0.2})`; g.beginPath(); g.ellipse(R() * w, R() * h * 0.5, 60 + R() * 120, 14 + R() * 20, 0, 0, TAU); g.fill(); }
  g.fillStyle = '#4a4a5a'; for (let x = 0; x < w; x += 26) { const hh = h * (0.04 + R() * 0.08); g.fillRect(x, h * 0.7 - hh, 22, hh); if (R() < 0.2) g.fillRect(x + 8, h * 0.7 - hh - h * 0.06, 6, h * 0.06); } }
function goldSkyTex(g, w, h) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#5a3a8a'); gr.addColorStop(0.4, '#e8885a'); gr.addColorStop(0.62, '#ffd890'); gr.addColorStop(0.64, '#c88a5a'); gr.addColorStop(1, '#6a4a3a'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const s = g.createRadialGradient(w * 0.7, h * 0.56, 0, w * 0.7, h * 0.56, w * 0.18); s.addColorStop(0, 'rgba(255,250,220,1)'); s.addColorStop(0.15, 'rgba(255,230,160,0.9)'); s.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = s; g.fillRect(0, 0, w, h);
  const R = PT.rng(51); g.fillStyle = 'rgba(70,40,50,0.55)'; for (let x = 0; x < w; x += 20) { const hh = h * (0.01 + R() * 0.03); g.fillRect(x, h * 0.63 - hh, 18, hh); } }
function mapTex(g, w, h) { // stylized world map (cartoon blobs, not a survey): parchment, sea tint, continents, place dots
  g.fillStyle = '#e8d6a8'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.86 + 0.2 * PT.fbm(u, v, 4, 3, 4, 12));
  g.fillStyle = 'rgba(90,140,170,0.35)'; g.fillRect(w * 0.03, h * 0.05, w * 0.94, h * 0.9);
  const X = (lon) => w * (0.03 + 0.94 * (lon + 180) / 360), Y = (lat) => h * (0.05 + 0.9 * (85 - lat) / 160);
  const land = (pts) => { g.beginPath(); pts.forEach(([lo, la], i) => (i ? g.lineTo(X(lo), Y(la)) : g.moveTo(X(lo), Y(la)))); g.closePath(); g.fillStyle = '#c8a86a'; g.fill(); g.lineWidth = 3; g.strokeStyle = '#6a4a2a'; g.stroke(); };
  land([[-165, 68], [-140, 70], [-95, 72], [-70, 62], [-55, 52], [-65, 44], [-75, 35], [-81, 25], [-80, 9], [-90, 16], [-105, 22], [-117, 32], [-124, 42], [-125, 50], [-150, 60]]); // N America
  land([[-80, 9], [-60, 10], [-35, -6], [-40, -22], [-58, -38], [-68, -55], [-75, -45], [-71, -18], [-81, -4]]);              // S America
  land([[-10, 36], [-10, 44], [0, 50], [10, 58], [28, 71], [60, 70], [100, 76], [140, 72], [180, 66], [160, 58], [140, 46], [122, 30], [108, 18], [100, 8], [92, 22], [80, 15], [77, 8], [72, 20], [57, 25], [48, 30], [35, 36], [26, 40], [15, 38]]); // Eurasia + India
  land([[-17, 21], [-10, 35], [10, 37], [32, 31], [43, 12], [51, 11], [40, -15], [32, -28], [20, -35], [12, -18], [9, 4], [-8, 5], [-17, 14]]); // Africa
  land([[114, -22], [130, -12], [145, -15], [153, -27], [146, -39], [130, -32], [115, -34]]);                                   // Australia
  land([[-61, 14.3], [-60.8, 14.9], [-60.9, 14.4]]);
  g.strokeStyle = 'rgba(106,74,42,0.35)'; g.lineWidth = 1.5; for (let la = -60; la <= 60; la += 30) { g.beginPath(); g.moveTo(X(-180), Y(la)); g.lineTo(X(180), Y(la)); g.stroke(); } for (let lo = -150; lo <= 150; lo += 30) { g.beginPath(); g.moveTo(X(lo), Y(80)); g.lineTo(X(lo), Y(-70)); g.stroke(); }
  for (const [n, lo, la, dx] of [['BOSTON', -71, 42.4, -1], ['MARTINIQUE', -61, 14.6, -1], ['CALCUTTA', 88.4, 22.6, 1]]) { g.fillStyle = '#b01a10'; g.beginPath(); g.arc(X(lo), Y(la), w * 0.008, 0, TAU); g.fill(); g.lineWidth = 3; g.strokeStyle = '#3a2414'; g.stroke(); txt(g, n, X(lo) + dx * w * 0.07, Y(la) - h * 0.045, w * 0.16, h * 0.05, { col: '#3a1a10', font: SERIF, stroke: 'rgba(240,226,190,0.9)', sw: 6 }); }
  g.strokeStyle = '#6a4a2a'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8); }
export const MAPLL = (lon, lat) => [MAP.X - MAP.W / 2 + MAP.W * (0.03 + 0.94 * (lon + 180) / 360), MAP.Y + MAP.H / 2 - MAP.H * (0.05 + 0.9 * (85 - lat) / 160)];
// voyage routes in lon/lat (stylized)
const ROUTE_CAL = [[-71, 42.4], [-55, 35], [-30, 15], [-25, -10], [-15, -30], [18, -40], [40, -38], [60, -20], [75, -2], [86, 12], [88.4, 22.6]];
const ROUTE_MAR = [[-71, 42.4], [-66, 32], [-61, 14.6]];
const ROUTES_W = [[[-71, 42.4], [-75, 30], [-82, 23]], [[-71, 42.4], [-45, 10], [-38, -13], [-43, -23]], [[-71, 42.4], [-30, 10], [-10, -36], [60, -30], [95, -5], [104, 1.3]], [[-71, 42.4], [-20, 0], [10, -38], [70, -25], [100, 5], [114, 22.3]], [[-71, 42.4], [-40, 40], [-10, 45], [-0.1, 51.5]]];
function iceTex(g, w, h) { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#e8fbff'); gr.addColorStop(0.5, '#a8e0f4'); gr.addColorStop(1, '#6ab8e0'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const R = PT.rng(5); g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 2; for (let i = 0; i < 14; i++) { g.beginPath(); let x = R() * w, y = R() * h; g.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (R() - 0.5) * w * 0.3; y += (R() - 0.5) * h * 0.3; g.lineTo(x, y); } g.stroke(); }
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,255,255,${0.2 + R() * 0.5})`; g.beginPath(); g.arc(R() * w, R() * h, 1 + R() * 3, 0, TAU); g.fill(); } }
function pondTex(g, w, h) { g.fillStyle = '#9ac8e0'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.85 + 0.25 * PT.fbm(u, v, 3, 3, 4, 8)); const R = PT.rng(3); g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 1.5; for (let i = 0; i < 80; i++) { const x = R() * w, y = R() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (R() - 0.5) * 120, y + (R() - 0.5) * 30); g.stroke(); } }
function snowTex(g, w, h) { g.fillStyle = '#eef4ff'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.9 + 0.14 * PT.fbm(u, v, 4, 4, 3, 2)); grain(g, w, h, 'rgba(150,170,220,1)', 600, 4, 0.2); }
function sawdustTex(g, w, h) { g.fillStyle = '#d0a060'; g.fillRect(0, 0, w, h); const R = PT.rng(12); for (let i = 0; i < 1400; i++) { g.fillStyle = ['#e8c080', '#b07a3a', '#f0d098', '#c08848', '#a86a2a'][(R() * 5) | 0]; g.fillRect(R() * w, R() * h, 1 + R() * 4, 1 + R() * 2); } }
function crateTex(word, col) { return (g, w, h) => { PT.planks(g, w, h, { base: '#a07a4a', n: 4, seed: 7 }); if (word) txt(g, word, w / 2, h / 2, w * 0.82, h * 0.26, { col: col || 'rgba(40,30,30,0.85)', font: SANS }); }; }
function billsTex(g, w, h) { g.fillStyle = '#f4ecd8'; g.fillRect(0, 0, w, h); const R = PT.rng(8); g.strokeStyle = 'rgba(60,40,40,0.5)'; g.lineWidth = 2; for (let y = h * 0.3; y < h * 0.9; y += h * 0.09) { g.beginPath(); g.moveTo(w * 0.1, y); g.lineTo(w * (0.5 + R() * 0.35), y); g.stroke(); } txt(g, 'OWED', w / 2, h * 0.15, w * 0.6, h * 0.13, { col: '#b01a10', font: SERIF }); }

function materials() { const { toon, mkTex: T } = H, C = H.M, m = { ...C }, vc = C.vc, em = C.em;
  m.wood = vc({ map: T(512, 512, (g, w, h) => PT.planks(g, w, h, { base: '#8a6040', n: 8, seed: 51 })) }); m.deck = vc({ map: T(512, 512, (g, w, h) => PT.planks(g, w, h, { base: '#9a7a54', n: 10, seed: 31 })) });
  m.brick = vc({ map: T(512, 512, (g, w, h) => PT.brick(g, w, h, { base: '#9a4a32', rows: 16, cols: 6, seed: 7 })) }); m.stone = vc({ map: T(512, 512, (g, w, h) => PT.stone(g, w, h, { base: '#a89a88', n: 12, seed: 71 })) });
  m.plaster = vc({ map: T(256, 256, plasterTex('#efe6d2', 0.1, 3)) }); m.stucco = vc({ map: T(256, 256, plasterTex('#f6e2c0', 0.14, 5)) });
  m.leaf = vc(); m.bark = vc({ map: T(128, 256, (g, w, h) => PT.bark(g, w, h, {})) }); m.straw = vc({ map: T(256, 256, (g, w, h) => PT.hay(g, w, h, {})) });
  m.roof = vc({ map: T(256, 256, (g, w, h) => PT.shingles(g, w, h, { base: '#b8502a' })) }); m.metal = vc({ map: T(256, 256, (g, w, h) => PT.metal(g, w, h, { base: '#5a5a64' })), emissive: 0x08080c });
  m.ice = toon({ map: T(256, 256, iceTex), color: 0xb8e4f8, emissive: 0x0e3048, transparent: true, opacity: 0.93 }); m.iceHi = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.32, fog: false });
  m.puddle = toon({ color: 0x8ad8f0, emissive: 0x1a5a7a, transparent: true, opacity: 0.7, depthWrite: false });
  m.sawdust = toon({ map: T(256, 256, sawdustTex), emissive: 0x2a1806 }); m.snow = toon({ map: T(512, 512, snowTex), emissive: 0x2a3448 }); m.pond = toon({ map: T(512, 512, pondTex), emissive: 0x18304a });
  m.sea = toon({ map: T(512, 512, seaTex({ base: '#0a8ab0', hi: '200,250,255', seed: 9 }), [1 / 6, 1 / 6]), emissive: 0x04304a }); m.harbour = toon({ map: T(512, 512, seaTex({ base: '#1a3a4a', hi: '160,190,210', seed: 4 }), [1 / 6, 1 / 6]), emissive: 0x081820 });
  m.river = toon({ map: T(512, 512, seaTex({ base: '#6a5a3a', hi: '255,220,150', seed: 6 }), [1 / 6, 1 / 6]), emissive: 0x2a1a08 }); m.chan = toon({ color: 0x0a2a40, emissive: 0x041420 });
  m.skyT = new THREE.MeshBasicMaterial({ map: T(1024, 512, tropicSkyTex), fog: false }); m.skyW = new THREE.MeshBasicMaterial({ map: T(1024, 512, winterSkyTex), fog: false }); m.skyG = new THREE.MeshBasicMaterial({ map: T(1024, 512, greySkyTex), fog: false }); m.skyC = new THREE.MeshBasicMaterial({ map: T(1024, 512, goldSkyTex), fog: false });
  m.night = new THREE.MeshBasicMaterial({ color: 0x1a2a5a, fog: false }); m.moon = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xd8e4ff).multiplyScalar(1.4), fog: false });
  m.hull = vc({ emissive: 0x0a0a10 }); m.sail = toon({ color: 0xf4ecd8, emissive: 0x3a342a, side: THREE.DoubleSide }); m.cloth = vc({ side: THREE.DoubleSide });
  m.mapM = em(T(1024, 512, mapTex), 0x3a3020); m.route = new THREE.MeshBasicMaterial({ color: 0xc81a10, fog: false }); m.routeW = new THREE.MeshBasicMaterial({ color: 0xff9a20, fog: false });
  m.gold = toon({ color: 0xffc830, emissive: 0x6a4000 }); m.bills = em(T(256, 320, billsTex), 0x302820); m.ledger = vc({ emissive: 0x200808 });
  m.favorite = em(T(512, 128, signTex(['FAVORITE'], { bg: '#1a2a3a', col: '#f0d890', rim: '#c8a860' })), 0x302818); m.tuscany = em(T(512, 128, signTex(['TUSCANY'], { bg: '#2a1a14', col: '#f0d890', rim: '#c8a860' })), 0x302818);
  m.iceHouse = em(T(512, 140, signTex(['ICE HOUSE'], { bg: '#f2e8cc', col: '#2a3a5a', rim: '#2a3a5a' })), 0x302820); m.iceHouse2 = em(T(512, 140, signTex(['ICE HOUSE'], { bg: '#2a3a5a', col: '#f2e8cc', rim: '#f2e8cc' })), 0x202838);
  m.sawmill = em(T(512, 140, signTex(['SAWMILL'], { bg: '#f2e8cc', col: '#5a2a10', rim: '#5a2a10' })), 0x302820); m.crate = vc({ map: T(256, 256, crateTex('')) }); m.crateI = em(T(256, 256, crateTex('ICE', '#1a4a7a')), 0x201408);
  m.bulb = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffd890).multiplyScalar(2.0), fog: false }); m.flameM = C.flame;
  return m; }

// ---------------------------------------------------------------- shared props
const tint = (m, hex) => { const c = new THREE.Color(hex), a = m.geometry.attributes.position.count, arr = new Float32Array(a * 3); for (let i = 0; i < a; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; } m.geometry = m.geometry.clone(); m.geometry.setAttribute('color', new THREE.Float32BufferAttribute(arr, 3)); return m; };
// a clear ice block (rounded box + bright edge highlights), group origin at its base centre
function iceBlock(root, x, y, z, s, ry = 0) { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; g.scale.setScalar(s); root.add(g);
  const b = mesh(g, new THREE.BoxGeometry(1, 0.8, 1, 1, 1, 1), M.ice, 0, 0.4, 0, 0, 0, 0, true);
  for (const [px, py, pz, w, h] of [[-0.44, 0.45, 0.501, 0.025, 0.5], [0.2, 0.74, 0.501, 0.45, 0.02], [0.501, 0.4, 0.1, 0.02, 0.45]]) { const p = nond(mesh(g, plane(w, h), M.iceHi, px, py, pz, 0, px > 0.5 ? Math.PI / 2 : 0, 0, false)); p.renderOrder = 4; }
  g.userData.body = b; return g; }
function palm(K, x, z, s, R, lean = 0.2) { const top = [x + lean * s, 3.2 * s, z];
  for (let i = 0; i < 8; i++) { const t0 = i / 8, t1 = (i + 1) / 8, p0 = [x + lean * s * t0 * t0, 3.2 * s * t0, z], p1 = [x + lean * s * t1 * t1, 3.2 * s * t1, z]; K.beam(M.bark, p0, p1, 0.13 * s * (1 - 0.3 * t0), 0x8a6a4a, true, 7); }
  for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + R() * 0.3; for (let k = 0; k < 5; k++) { const r = (k + 0.5) * 0.3 * s, d = 0.055 * (k + 0.5) * (k + 0.5) * s, sl = Math.atan(0.11 * (k + 0.5)); K.put(M.leaf, sph(1, 10, 6), top[0] + Math.cos(a) * r, top[1] + 0.1 * s - d, top[2] + Math.sin(a) * r, 0, -a, -sl, 0.2 * s, 0.025 * s, 0.13 * s * (1 - k * 0.12), [0x2a8a3a, 0x3a9a3a, 0x1a7a32][i % 3]); } }
  for (let i = 0; i < 3; i++) K.put(M.bark, sph(0.1 * s, 8, 6), top[0] + Math.cos(i * 2) * 0.12 * s, top[1] - 0.1 * s, top[2] + Math.sin(i * 2) * 0.12 * s, 0, 0, 0, 1, 1, 1, 0x6a4a1a); }
function pine(K, x, z, s, snow = true) { K.beam(M.bark, [x, 0, z], [x, 0.6 * s, z], 0.08 * s, 0x5a3a2a, true, 6); for (let i = 0; i < 4; i++) { const r = (0.75 - i * 0.16) * s, y = (0.5 + i * 0.5) * s; K.put(M.leaf, new THREE.ConeGeometry(r, 0.8 * s, 9), x, y + 0.4 * s, z, 0, i, 0, 1, 1, 1, 0x1a4a3a); if (snow) K.put(M.leaf, new THREE.ConeGeometry(r * 0.75, 0.3 * s, 9), x, y + 0.66 * s, z, 0, i, 0, 1, 1, 1, 0xeef4ff); } }
// a two-masted brig along +x (bow at +x), waterline y=0, group origin mid-ship
function brig(root, x, y, z, ry, s, nameM, furled) { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; g.scale.setScalar(s); root.add(g); const K = new Kit();
  K.box(M.hull, -2.8, 2.4, -0.5, 0.9, -0.75, 0.75, 0x2a2420, 0.15); K.box(M.hull, -2.82, 2.42, 0.55, 0.7, -0.77, 0.77, 0xe8d8a8, 0.02); K.box(M.hull, -2.82, 2.42, -0.5, -0.2, -0.76, 0.76, 0x7a2a1a, 0.05);
  K.put(M.hull, cyl(0.02, 0.75, 1.4, 4), 2.95, 0.2, 0, 0, Math.PI / 4, -Math.PI / 2, 1, 1, 1.0, 0x2a2420); K.box(M.deck, -2.7, 2.35, 0.9, 0.95, -0.68, 0.68, 0xc8a878, 0.01);
  K.beam(M.wood, [3.2, 0.9, 0], [4.6, 1.6, 0], 0.07, 0x6a4a2a, true, 6); K.box(M.hull, -2.9, -2.3, 0.9, 1.35, -0.7, 0.7, 0x3a2a20, 0.04);
  for (let i = 0; i < 6; i++) K.box(M.hull, -2.0 + i * 0.7, -1.82 + i * 0.7, 0.62, 0.74, 0.755, 0.775, 0x1a1414, 0.005);
  for (const mx of [-1.0, 1.1]) { K.beam(M.wood, [mx, 0.9, 0], [mx, 6.0, 0], 0.09, 0x7a5a3a, true, 8); for (const [yy, w] of [[2.1, 1.7], [3.5, 1.4], [4.8, 1.0]]) K.beam(M.wood, [mx, yy, -w], [mx, yy, w], 0.04, 0x6a4a2a, true, 6); K.beam(M.wood, [mx, 0.95, 0], [mx + (mx > 0 ? 2.2 : -1.6), 4.6, 0], 0.01, 0x2a2420); }
  K.beam(M.wood, [-1.0, 2.0, 0], [-2.7, 2.2, 0], 0.04, 0x6a4a2a, true, 6); K.build(g);
  if (!furled) for (const mx of [-1.0, 1.1]) for (const [y0, y1, w] of [[2.1, 3.4, 1.6], [3.5, 4.7, 1.3]]) { const sg = new THREE.PlaneGeometry(w * 2, y1 - y0, 6, 4), p = sg.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) / w, v = p.getY(i) / (y1 - y0); p.setZ(i, 0.25 * (1 - u * u) * (0.6 + v)); } sg.computeVertexNormals(); mesh(g, sg, M.sail, mx + 0.06, (y0 + y1) / 2, 0, 0, Math.PI / 2, 0, true); }
  else { const KF = new Kit(); for (const mx of [-1.0, 1.1]) for (const [yy, w] of [[2.1, 1.6], [3.5, 1.3]]) KF.put(M.sail, cyl(0.08, 0.08, w * 2, 8), mx, yy + 0.08, 0, Math.PI / 2, 0, 0, 1, 1, 1, 0xf0e6d0); KF.build(g); }
  if (nameM) for (const sd of [1, -1]) mesh(g, plane(1.0, 0.25), nameM, -2.0, 0.4, sd * 0.77, 0, sd > 0 ? 0 : Math.PI, 0, false);
  return g; }
function sawdustHeap(root, x, y, z, s) { const h = mesh(root, lumpGeo(23, 2, 0.12), M.sawdust, x, y, z, 0, 0, 0, true); h.scale.set(1.2 * s, 0.5 * s, 1.0 * s); return h; }

// ================================================================= TROPIC (St. Pierre quay, 1806)
function buildTropic(root) { const R = PT.rng(1806), K = new Kit();
  mesh(root, planeUV(500, 500, 500 / 8, 500 / 8), M.sea, 0, -0.5, -200, -Math.PI / 2, 0, 0, false);
  K.box(M.stone, -9, 9, -0.5, 0, -2.4, 6, 0xf0e0c8, 0.02, 0.7); for (let x = -9; x < 9; x += 0.9) K.box(M.stone, x, x + 0.86, -0.55, 0.12, -2.6, -2.3, R() < 0.5 ? 0xd8c8b0 : 0xc8b8a0, 0.03);
  for (const x of [-6.5, -3.4, 3.8]) K.put(M.hull, cyl(0.12, 0.16, 0.36, 12), x, 0.18, -2.0, 0, 0, 0, 1, 1, 1, 0x2a2a30);
  // pastel warehouses (right) with shutters and a red tile roof
  for (let i = 0; i < 3; i++) { const x0 = 3.0 + i * 2.2, col = [0xf4c890, 0xa8d8c8, 0xf0a890][i]; K.box(M.stucco, x0, x0 + 2.1, 0, 3.0, -1.2, 1.4, col, 0.03); K.box(M.roof, x0 - 0.1, x0 + 2.2, 3.0, 3.25, -1.3, 1.5, 0xffffff, 0.02);
    for (const yy of [0.2, 1.7]) K.box(M.wood, x0 - 0.02, x0 + 0.02, yy, yy + 1.0, -0.5, 0.5, [0x2a7a6a, 0x3a5a9a, 0x2a7a6a][i], 0.01); }
  // crates, barrels, a coil of rope, sawdust and hay spilled round the hero crate
  for (const [x, z, y] of [[-2.6, 0.2, 0], [-2.0, -0.6, 0], [-2.3, -0.2, 0.62], [2.0, -0.8, 0]]) K.box(M.crateI, x - 0.31, x + 0.31, y, y + 0.62, z - 0.31, z + 0.31, 0xffffff, 0.02);
  for (const [x, z] of [[1.4, -1.4], [1.9, -1.3]]) K.put(M.wood, cyl(0.26, 0.3, 0.8, 14), x, 0.4, z, 0, R(), 0, 1, 1, 1, 0x8a5a34);
  const { X, Z, TOP } = HERO; K.box(M.wood, X - 0.42, X + 0.42, 0, TOP, Z - 0.36, Z + 0.36, 0xb08050, 0.02, 0.9); K.box(M.wood, X - 0.44, X + 0.44, TOP - 0.08, TOP - 0.02, Z - 0.38, Z + 0.38, 0x6a4628, 0.01);
  for (let i = 0; i < 40; i++) { const a = R() * TAU, r = 0.45 + R() * 0.7; K.put(M.sawdust, lumpGeo(i, 0, 0.5), X + Math.cos(a) * r, 0.01, Z + Math.sin(a) * r * 0.8, R(), R(), 0, 0.05 + R() * 0.05, 0.015, 0.05 + R() * 0.04); }
  palm(K, -5.4, -1.0, 1.35, R, 0.5); palm(K, -7.4, 1.2, 1.1, R, -0.3); palm(K, 7.6, -1.8, 1.3, R, -0.5); palm(K, -1.6, -2.0, 1.25, R, -0.4);
  K.build(root);
  const ship = brig(root, -6.6, -0.35, -7.0, 0, 1.0, M.favorite, true);
  const hero = iceBlock(root, X, TOP, Z, HERO.S, 0.25);
  const puddle = nond(mesh(root, new THREE.CircleGeometry(1, 28), M.puddle, X, TOP + 0.004, Z, -Math.PI / 2, 0, 0, false)); puddle.renderOrder = 3;
  const puddle2 = nond(mesh(root, new THREE.CircleGeometry(1, 28), M.puddle, X + 0.15, 0.006, Z + 0.45, -Math.PI / 2, 0, 0, false)); puddle2.renderOrder = 3;
  const drips = []; for (let i = 0; i < 6; i++) { const d = mesh(root, sph(0.012, 6, 5), M.puddle, 0, 0, 0, 0, 0, 0, false); nond(d); drips.push(d); }
  mesh(root, plane(900, 300), M.skyT, 0, 70, -320, 0, 0, 0, false);
  const glows = [glowAt(root, [X, TOP + 0.3, Z - 0.6], 1.6, '#a8f0ff', 0.3), glowAt(root, [-3, 5, -6], 6, '#fff4c0', 0.2), glowAt(root, [-2.5, 9, -16], 10, '#fff6c8', 0.9), glowAt(root, [-2.5, 9, -16], 3.2, '#ffffff', 1.0)];
  const shimmer = motes(root, 40, [-3, 3, 0.2, 2.5, -2, 1.5], 11, 0.006);
  return { hero, puddle, puddle2, drips, glows, shimmer, ship };
}

// ================================================================= POND (New England winter)
function buildPond(root) { const R = PT.rng(1805), K = new Kit();
  K.box(M.snow, -40, 40, -0.2, 0, -40, 20, 0xffffff, 0.01);
  mesh(root, planeUV(14, 9, 2, 1.3), M.pond, 0, 0.012, -2.5, -Math.PI / 2, 0, 0, false);
  mesh(root, plane(9, 0.7), M.chan, 0, 0.016, -1.2, -Math.PI / 2, 0, 0, false);
  for (let i = 0; i < 26; i++) { const a = R() * TAU, r = 8 + R() * 10; pine(K, Math.cos(a) * r, -6 + Math.sin(a) * 5 - 4, 1.4 + R() * 1.2); }
  for (const [x, z, s] of [[-6.5, 1.5, 1.6], [6.8, 0.8, 1.9], [-7.8, -2, 2.2], [8.2, -3.5, 2.0]]) pine(K, x, z, s);
  // ICE HOUSE barn (left back), sawmill shed + sawdust heap + logs (right back)
  K.box(M.wood, -6.4, -2.8, 0, 2.6, -6.6, -4.4, 0x8a4a32, 0.03); K.put(M.roof, new THREE.CylinderGeometry(0.01, 2.0, 1.3, 4, 1), -4.6, 3.25, -5.5, 0, Math.PI / 4, 0, 1.3, 1, 0.82, 0x7a7a8a);
  K.box(M.snow, -6.5, -2.7, 2.6, 2.75, -6.7, -4.3, 0xffffff, 0.02); K.box(M.wood, -5.0, -4.2, 0, 1.9, -4.42, -4.36, 0x5a2a1a, 0.01);
  K.box(M.wood, 3.0, 6.0, 0, 2.0, -6.4, -4.6, 0x7a5a3a, 0.03); K.box(M.roof, 2.8, 6.2, 2.0, 2.2, -6.6, -4.4, 0x6a6a7a, 0.02); K.box(M.snow, 2.8, 6.2, 2.2, 2.3, -6.6, -4.4, 0xffffff, 0.02);
  for (let i = 0; i < 8; i++) K.put(M.bark, cyl(0.16, 0.16, 2.0, 10), 6.6, 0.18 + (i % 3) * 0.3, -3.6 + Math.floor(i / 3) * 0.34 + (i % 3) * 0.05, Math.PI / 2, Math.PI / 2, 0, 1, 1, 1, 0x7a5232);
  // stacked blocks on the shore (right front) and tools
  for (let i = 0; i < 9; i++) { const x = 2.6 + (i % 3) * 0.48, y = Math.floor(i / 3) * 0.38, z = 0.3 + ((i * 7) % 3) * 0.04; K.box(M.ice, x - 0.22, x + 0.22, y, y + 0.36, z - 0.22, z + 0.22, 0xffffff, 0.02); }
  K.beam(M.wood, [-2.6, 0, 0.2], [-2.2, 1.4, -0.1], 0.03, 0x8a6a4a, true, 6); K.box(M.metal, -2.5, -2.3, 0.0, 0.55, 0.13, 0.17, 0x9aa0aa, 0.005);
  K.build(root);
  const floating = []; for (let i = 0; i < 9; i++) floating.push(iceBlock(root, -3.4 + i * 0.8, -0.06, -1.2, 0.5, 0));
  const heap = sawdustHeap(root, 4.2, 0, -3.6, 1.5);
  mesh(root, plane(1.6, 0.44), M.iceHouse, -4.6, 2.2, -4.35, 0, 0, 0, false); mesh(root, plane(1.4, 0.38), M.sawmill, 4.5, 1.6, -4.55, 0, 0, 0, false);
  mesh(root, plane(400, 160), M.skyW, 0, 40, -160, 0, 0, 0, false);
  const glows = [glowAt(root, [6, 3, -20], 14, '#ffd0a0', 0.3)]; const shafts = [shaftAt(root, [3, 2.5, -4], 3, 7, -0.4, 0.6, 0.12, 0xffe0c0)];
  const snowfall = motes(root, 90, [-5, 5, 0.2, 4, -4, 2], 21, 0.012);
  return { floating, heap, glows, shafts, snowfall };
}

// ================================================================= WHARF (Boston, 1806)
function buildWharf(root) { const R = PT.rng(1806), K = new Kit();
  mesh(root, planeUV(400, 400, 400 / 8, 400 / 8), M.harbour, 0, -0.6, -150, -Math.PI / 2, 0, 0, false);
  K.box(M.deck, -9, 9, -0.3, 0, -1.6, 5, 0x9a8a78, 0.01); for (let x = -9; x <= 9; x += 1.5) K.beam(M.wood, [x, -1.4, -1.5], [x, 0.3, -1.5], 0.12, 0x4a3a2a, true, 6);
  // brick warehouses (left), pitched roofs
  for (let i = 0; i < 4; i++) { const z0 = -1.2 + i * 2.3; K.box(M.brick, -9.5, -6.2, 0, 3.6 + (i % 2) * 0.7, z0, z0 + 2.2, 0xffffff, 0.02); for (const yy of [0.6, 2.2]) K.box(M.wood, -6.23, -6.17, yy, yy + 0.9, z0 + 0.6, z0 + 1.6, 0x2a3a4a, 0.01); }
  for (let i = 0; i < 4; i++) { const x0 = -9 + i * 2.6; K.box(M.brick, x0, x0 + 2.5, 0, 3.2 + (i % 2) * 0.8, -4.5 - 30, -4.5 - 27, 0xc8a8a0, 0.02); }
  // stacked ice blocks under canvas, crates, a hoist frame
  for (let i = 0; i < 12; i++) { const x = -3.4 + (i % 4) * 0.5, y = Math.floor(i / 4) * 0.4, z = 0.6 + (i % 2) * 0.05; K.box(M.ice, x - 0.23, x + 0.23, y, y + 0.38, z - 0.23, z + 0.23, 0xffffff, 0.02); }
  for (const [x, z] of [[2.6, 1.2], [3.3, 0.9], [2.9, 1.0]]) K.box(M.crate, x - 0.3, x + 0.3, 0, 0.6, z - 0.3, z + 0.3, 0xffffff, 0.02);
  K.beam(M.wood, [-0.6, 0, -1.1], [-0.6, 4.2, -1.1], 0.1, 0x6a4a2a); K.beam(M.wood, [-0.6, 4.1, -1.1], [-0.6, 4.1, -3.6], 0.08, 0x6a4a2a);
  for (const x of [-7, -4.2, 5.5]) K.put(M.hull, cyl(0.14, 0.18, 0.4, 12), x, 0.2, -1.3, 0, 0, 0, 1, 1, 1, 0x2a2a30);
  K.build(root);
  const ship = brig(root, 0.6, -0.45, -4.0, 0, 1.0, M.favorite, true);
  const load = iceBlock(root, -0.6, 1.0, -2.2, 0.42, 0.3); const rope = mesh(root, cyl(0.012, 0.012, 1, 6), M.hull, -0.6, 2.5, -2.2, 0, 0, 0, false); tint(rope, 0x3a2a1a);
  mesh(root, plane(500, 180), M.skyG, 0, 45, -200, 0, 0, 0, false);
  const glows = [glowAt(root, [3, 5, -10], 8, '#e8f0ff', 0.18)]; const mist = motes(root, 60, [-5, 5, 0.3, 3.5, -3, 2], 41, 0.01);
  return { ship, load, rope, glows, mist };
}

// ================================================================= OFFICE (Tudor's counting room, night)
function buildOffice(root) { const R = PT.rng(1833), K = new Kit(), X = 4, ZB = -3, HT = 3.2, D = DESK.Y;
  K.box(M.deck, -X, X, -0.1, 0, ZB, 3, 0x9a6a4a, 0.01); K.box(M.plaster, -X, X, HT, HT + 0.1, ZB, 3, 0xd8c8a8, 0.01);
  K.box(M.wood, -X, X, 0, HT, ZB - 0.1, ZB, 0x6a3a2a, 0.01); K.box(M.plaster, -X, X, 1.0, HT, ZB - 0.02, ZB + 0.01, 0x3a5a4a, 0.005); K.box(M.wood, -X - 0.1, -X, 0, HT, ZB, 3, 0x6a3a2a, 0.01);
  for (const y of [0.98, 1.04]) K.box(M.wood, -X, X, y, y + 0.04, ZB, ZB + 0.05, 0x4a2a18, 0.01);
  // map frame
  K.box(M.wood, MAP.X - MAP.W / 2 - 0.08, MAP.X + MAP.W / 2 + 0.08, MAP.Y - MAP.H / 2 - 0.08, MAP.Y + MAP.H / 2 + 0.08, ZB + 0.01, ZB + 0.06, 0x5a3a1a, 0.01);
  // desk with ledger, bills, quill, candles, coin chest
  K.box(M.wood, -1.6, 1.6, D - 0.06, D, -1.4, -0.5, 0x6a3a22, 0.02); K.box(M.wood, -1.55, -1.0, 0, D - 0.06, -1.35, -0.55, 0x5a3020, 0.02); K.box(M.wood, 1.0, 1.55, 0, D - 0.06, -1.35, -0.55, 0x5a3020, 0.02);
  K.box(M.ledger, -0.5, 0.1, D, D + 0.06, -1.1, -0.7, 0x2a3a6a, 0.01); K.box(M.plaster, -0.46, 0.06, D + 0.06, D + 0.065, -1.08, -0.72, 0x8a7a60, 0.002);
  K.box(M.wood, 0.7, 1.3, D, D + 0.34, -1.3, -0.95, 0x6a3a1a, 0.02); K.box(M.gold, 0.72, 1.28, D + 0.34, D + 0.36, -1.28, -0.97, 0xffffff, 0.005);
  for (const x of [-1.3, 1.45]) { K.put(M.brass, cyl(0.06, 0.07, 0.03, 12), x, D + 0.015, -1.15, 0, 0, 0, 1, 1, 1, 0xc89a3a); K.put(M.plaster, cyl(0.025, 0.025, 0.22, 10), x, D + 0.14, -1.15, 0, 0, 0, 1, 1, 1, 0xf4eee0); }
  K.beam(M.plaster, [-0.75, D + 0.02, -1.2], [-0.6, D + 0.3, -1.3], 0.008, 0xf4f0e8); K.put(M.ledger, cyl(0.03, 0.035, 0.05, 10), -0.76, D + 0.025, -1.2, 0, 0, 0, 1, 1, 1, 0x1a1a2a);
  K.box(M.wood, -0.4, 0.4, 0.45, 0.5, -2.1, -1.7, 0x4a2a18, 0.02); K.box(M.wood, -0.4, 0.4, 0.5, 1.2, -2.12, -2.06, 0x4a2a18, 0.02);
  // bookcase (left wall), window (right back) with night harbour
  K.box(M.wood, -X + 0.02, -X + 0.42, 0, 2.4, -2.2, -0.4, 0x5a3420, 0.02); for (let s2 = 0; s2 < 4; s2++) for (let i = 0; i < 10; i++) K.box(M.cloth, -X + 0.08, -X + 0.36, 0.3 + s2 * 0.55, 0.3 + s2 * 0.55 + 0.32 + R() * 0.08, -2.1 + i * 0.16, -2.1 + i * 0.16 + 0.12, [0x7a2a2a, 0x2a4a6a, 0x3a5a2a, 0x8a6a2a][(i + s2) % 4], 0.005);
  K.box(M.wood, 2.4, 3.6, 1.2, 1.28, ZB, ZB + 0.12, 0x4a2a18, 0.01); K.box(M.wood, 2.4, 3.6, 2.7, 2.78, ZB, ZB + 0.12, 0x4a2a18, 0.01); K.box(M.wood, 2.96, 3.04, 1.2, 2.78, ZB, ZB + 0.12, 0x4a2a18, 0.01);
  K.build(root);
  mesh(root, plane(1.2, 1.5), M.night, 3.0, 1.99, ZB + 0.03, 0, 0, 0, false);
  const map = mesh(root, plane(MAP.W, MAP.H), M.mapM, MAP.X, MAP.Y, ZB + 0.07, 0, 0, 0, false);
  const bills = []; for (let i = 0; i < 8; i++) { const b = mesh(root, plane(0.22, 0.28), M.bills, -1.0 + (i % 4) * 0.08 + R() * 0.05, D + 0.004 + i * 0.002, -0.9 + (R() - 0.5) * 0.2, -Math.PI / 2, 0, (R() - 0.5) * 0.8, false); bills.push(b); }
  // route dashes on the map (Calcutta), Martinique, worldwide
  const dashes = (pts, mat, n) => { const out = []; const P = []; for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k < n; k++) { const t = k / n; P.push([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t]); } P.push(pts[pts.length - 1]);
    for (let i = 0; i < P.length - 1; i += 1) { const a = MAPLL(...P[i]), b = MAPLL(...P[i + 1]); if (i % 2) continue; const d = nond(mesh(root, plane(1, 0.018), mat, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, ZB + 0.08, 0, 0, Math.atan2(b[1] - a[1], b[0] - a[0]), false)); d.scale.x = Math.hypot(b[0] - a[0], b[1] - a[1]); d.renderOrder = 4; out.push(d); } return { dash: out, P }; };
  const rCal = dashes(ROUTE_CAL, M.route, 4), rMar = dashes(ROUTE_MAR, M.route, 4), rW = ROUTES_W.map((r) => dashes(r, M.routeW, 3));
  const marker = new THREE.Group(); root.add(marker); { const KM = new Kit(); KM.box(M.hull, -0.06, 0.06, -0.02, 0.02, 0, 0.02, 0x3a2a1a, 0.005); KM.box(M.sail, -0.01, 0.01, 0.02, 0.1, 0, 0.01, 0xffffff, 0.002); KM.build(marker); }
  const coins = []; for (let i = 0; i < 9; i++) { const st = new THREE.Group(); st.position.set(-1.3 + (i % 3) * 0.17 + (i > 5 ? 2.2 : 0), D, -0.6 - Math.floor((i % 6) / 3) * 0.18); root.add(st); const KC = new Kit(); for (let k = 0; k < 8; k++) KC.put(M.gold, cyl(0.05, 0.05, 0.016, 14), 0, 0.008 + k * 0.017, 0, 0, k, 0, 1, 1, 1, 0xffffff); KC.build(st); coins.push(st); }
  const flames = [-1.3, 1.45].map((x) => { const f = nond(mesh(root, plane(0.05, 0.1), M.flameM, x, D + 0.3, -1.15, 0, 0, 0, false)); f.renderOrder = 6; return f; });
  const glows = [glowAt(root, [-1.3, D + 0.3, -1.1], 1.4, '#ffc870', 0.55), glowAt(root, [1.45, D + 0.3, -1.1], 1.4, '#ffc870', 0.55)];
  const dust = motes(root, 40, [-2.5, 2.5, 0.6, 2.6, -2.6, 0.5], 31, 0.008);
  return { map, bills, rCal, rMar, rW, marker, coins, flames, glows, dust };
}

// ================================================================= CELL (debtors' prison)
function buildCell(root) { const R = PT.rng(1812), K = new Kit(), X = 2.2, ZB = -2.2, HT = 3.0;
  K.box(M.stone, -X, X, -0.1, 0, ZB, 3, 0x8a8478, 0.01, 0.8); K.box(M.stone, -X, X, 0, HT, ZB - 0.3, ZB, 0xb8b0a0, 0.02); K.box(M.stone, -X - 0.3, -X, 0, HT, ZB, 3, 0xa8a090, 0.02); K.box(M.stone, X, X + 0.3, 0, HT, ZB, 3, 0xa8a090, 0.02); K.box(M.stone, -X, X, HT, HT + 0.2, ZB, 3, 0x6a6458, 0.02);
  for (let i = 0; i < 30; i++) K.put(M.straw, lumpGeo(i + 7, 0, 0.5), -1.4 + R() * 2.4, 0.01, -1.6 + R() * 1.4, R(), R(), 0, 0.18 + R() * 0.12, 0.02, 0.06);
  // cot, bucket, a stool with a candle stub, scratched tally marks are painted with boxes
  K.box(M.wood, -1.9, -0.6, 0.38, 0.46, -2.1, -1.4, 0x6a4a2a, 0.02); for (const [x, z] of [[-1.85, -2.05], [-0.65, -2.05], [-1.85, -1.45], [-0.65, -1.45]]) K.box(M.wood, x - 0.03, x + 0.03, 0, 0.38, z - 0.03, z + 0.03, 0x5a3a20, 0.01); K.box(M.cloth, -1.85, -0.65, 0.46, 0.52, -2.05, -1.45, 0x6a6a8a, 0.03);
  K.put(M.wood, cyl(0.16, 0.13, 0.3, 12), 1.5, 0.15, -1.7, 0, 0, 0, 1, 1, 1, 0x6a4a2a); K.put(M.wood, cyl(0.18, 0.18, 0.05, 12), 0.9, 0.45, -1.8, 0, 0, 0, 1, 1, 1, 0x5a3a20); K.put(M.wood, cyl(0.03, 0.03, 0.45, 6), 0.9, 0.22, -1.8, 0, 0, 0, 1, 1, 1, 0x5a3a20); K.put(M.plaster, cyl(0.025, 0.025, 0.06, 8), 0.9, 0.5, -1.8, 0, 0, 0, 1, 1, 1, 0xf4eee0);
  for (let i = 0; i < 9; i++) K.box(M.plaster, 0.6 + i * 0.07, 0.62 + i * 0.07, 1.4, 1.65, ZB + 0.001, ZB + 0.01, 0xe8e0d0, 0.002); K.box(M.plaster, 0.58, 1.24, 1.5, 1.52, ZB + 0.001, ZB + 0.012, 0xe8e0d0, 0.002);
  // high barred window + front bars (the door)
  K.box(M.night, -0.4, 0.4, 2.0, 2.6, ZB - 0.01, ZB + 0.005, 0x1a2a5a, 0.002); for (let i = 0; i < 4; i++) K.beam(M.metal, [-0.3 + i * 0.2, 2.0, ZB + 0.02], [-0.3 + i * 0.2, 2.6, ZB + 0.02], 0.025, 0x3a3a44, true, 6);
  const bars = new THREE.Group(); root.add(bars); { const KB = new Kit(); for (let i = 0; i < 13; i++) KB.beam(M.metal, [-2.0 + i * 0.33, 0, 0], [-2.0 + i * 0.33, 3.0, 0], 0.03, 0x2a2a34, true, 8); for (const y of [0.3, 1.5, 2.7]) KB.box(M.metal, -2.1, 2.1, y - 0.04, y + 0.04, -0.03, 0.03, 0x2a2a34, 0.01); KB.build(bars); } bars.position.set(0, 0, 0.9);
  K.build(root);
  mesh(root, new THREE.CircleGeometry(0.12, 18), M.moon, 0.15, 2.4, ZB - 0.02, 0, 0, 0, false);
  const flame = nond(mesh(root, plane(0.05, 0.09), M.flameM, 0.9, 0.57, -1.8, 0, 0, 0, false)); flame.renderOrder = 6;
  const glows = [glowAt(root, [0.9, 0.58, -1.75], 1.1, '#ffb860', 0.5)]; const shafts = [shaftAt(root, [0.1, 1.3, -1.2], 0.9, 3.0, 0.0, -0.45, 0.2, 0x9ab0ff)];
  const dust = motes(root, 40, [-1.5, 1.5, 0.3, 2.6, -2, 0.5], 61, 0.007);
  return { bars, flame, glows, shafts, dust };
}

// ================================================================= HOLD (ship's hold, sawdust packing)
function buildHold(root) { const R = PT.rng(1833), K = new Kit();
  K.box(M.deck, -4, 4, -0.1, 0, -3, 3, 0x8a6a4a, 0.01); K.box(M.sawdust, -2.2, 2.2, 0, 0.06, -2.2, 0.6, 0xffffff, 0.01);
  for (const sx of [-1, 1]) { K.box(M.wood, sx * 3.2 - 0.1, sx * 3.2 + 0.1, 0, 2.7, -3.2, 3, 0x6a4a2e, 0.01); for (let z = -3; z < 3; z += 0.9) K.box(M.wood, sx * 3.08 - 0.08, sx * 3.08 + 0.08, 0, 2.7, z - 0.08, z + 0.08, 0x4a2a18, 0.01); }
  for (const y of [2.7, 3.0]) K.box(M.wood, -4, 4, y, y + 0.1, -3.2, 3, 0x4a2a18, 0.01); for (let x = -3.6; x <= 3.6; x += 0.8) K.box(M.wood, x - 0.07, x + 0.07, 2.55, 2.7, -3.2, 3, 0x4a2a18, 0.01);
  K.box(M.wood, -4, 4, 0, 2.7, -3.3, -3.1, 0x6a4a2e, 0.01); for (let x = -3; x < 3.2; x += 1.0) K.box(M.wood, x - 0.08, x + 0.08, 0, 2.7, -3.12, -3.0, 0x4a2a18, 0.01);
  K.build(root);
  const blocks = []; for (let l = 0; l < 2; l++) for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const b = iceBlock(root, -1.2 + c * 1.2 + (R() - 0.5) * 0.06, 0.06 + l * 0.66, -1.6 + r * 0.95, 0.78, (R() - 0.5) * 0.06); b.userData.k = blocks.length; blocks.push(b); }
  // sawdust bedding between rows (strips)
  const strips = []; for (let i = 0; i < 26; i++) { const sx = mesh(root, lumpGeo(40 + (i % 7), 1, 0.3), M.sawdust, -1.8 + (i % 13) * 0.3, 0.06, i < 13 ? 0.15 : -2.1, 0, i, 0, true); sx.scale.set(0.22, 0.12, 0.2); strips.push(sx); }
  const pour = new THREE.Group(); root.add(pour); const grains = []; for (let i = 0; i < 40; i++) { const gm = mesh(pour, lumpGeo(60 + (i % 6), 0, 0.5), M.sawdust, 0, 0, 0, i, i * 2, 0, false); gm.scale.setScalar(0.018 + (i % 3) * 0.008); grains.push(gm); } pour.userData.grains = grains; pour.visible = false; const heap = sawdustHeap(root, 0.6, 1.36, -0.9, 0.3);
  const lantern = new THREE.Group(); lantern.position.set(-1.2, 2.55, 0.6); root.add(lantern); { const KL = new Kit(); KL.beam(M.metal, [0, 0, 0], [0, -0.4, 0], 0.01, 0x2a2a30); KL.put(M.metal, cyl(0.07, 0.09, 0.2, 8), 0, -0.5, 0, 0, 0, 0, 1, 1, 1, 0x3a3a44); KL.build(lantern); const bulb = mesh(lantern, sph(0.06, 10, 8), M.bulb, 0, -0.5, 0, 0, 0, 0, false); nond(bulb); }
  const glows = [glowAt(root, [-1.2, 2.05, 0.65], 2.0, '#ffc060', 0.5)]; const dust = motes(root, 70, [-2.5, 2.5, 0.3, 2.5, -2.2, 1.0], 71, 0.008);
  return { blocks, strips, pour, heap, lantern, glows, dust };
}

// ================================================================= CALCUTTA (Hooghly riverside, 1833)
function buildCalcutta(root) { const R = PT.rng(1833), K = new Kit();
  mesh(root, planeUV(400, 400, 400 / 8, 400 / 8), M.river, 0, -1.4, -150, -Math.PI / 2, 0, 0, false);
  K.box(M.stone, -9, 9, -0.2, 0, 0.4, 6, 0xe8d8c0, 0.02, 0.7); for (let i = 0; i < 6; i++) K.box(M.stone, -6, 6, -0.25 * (i + 1) - 0.2, -0.25 * i - 0.2 + 0.05, 0.4 - (i + 1) * 0.32, 0.4 - i * 0.32, i % 2 ? 0xd8c8b0 : 0xe8d8c0, 0.02);
  // white colonnade (left)
  K.box(M.stucco, -9, -3.4, 0, 0.3, 2.0, 5.0, 0xfff4e4, 0.02); for (let i = 0; i < 7; i++) K.put(M.stucco, cyl(0.16, 0.18, 3.0, 14), -8.6 + i * 0.85, 1.8, 2.3, 0, 0, 0, 1, 1, 1, 0xfff8ec); K.box(M.stucco, -9.1, -3.3, 3.3, 3.8, 2.0, 2.6, 0xfff4e4, 0.02); K.box(M.stucco, -9, -3.4, 0, 3.4, 4.0, 5.0, 0xf4e0c8, 0.02);
  // round ICE HOUSE with a dome (right)
  K.put(M.stucco, cyl(1.4, 1.4, 2.6, 28), 3.9, 1.3, 2.4, 0, 0, 0, 1, 1, 1, 0xf8f0e0); K.put(M.stucco, new THREE.SphereGeometry(1.45, 24, 12, 0, TAU, 0, Math.PI / 2), 3.9, 2.6, 2.4, 0, 0, 0, 1, 0.6, 1, 0xe8e8f0); K.put(M.stucco, cyl(1.52, 1.52, 0.16, 28), 3.9, 2.64, 2.4, 0, 0, 0, 1, 1, 1, 0xd8c8b0);
  K.box(M.wood, 3.4, 4.4, 0, 1.7, 0.98, 1.06, 0x4a3a5a, 0.02);
  // crates of ice on the ghat, palms, small boats
  for (const [x, z, y] of [[1.6, 0.9, 0], [2.3, 1.0, 0], [1.95, 0.95, 0.62], [-1.8, 1.8, 0]]) K.box(M.crateI, x - 0.31, x + 0.31, y, y + 0.62, z - 0.31, z + 0.31, 0xffffff, 0.02);
  palm(K, -2.8, 3.4, 1.4, R, 0.4); palm(K, 8.6, 1.6, 1.3, R, -0.4); palm(K, 2.9, 4.6, 1.1, R, 0.2);
  for (const [x, z] of [[-4.5, -4], [6, -6]]) { K.box(M.wood, x - 1.0, x + 1.0, -1.45, -1.15, z - 0.3, z + 0.3, 0x6a4a2a, 0.1); }
  K.build(root);
  mesh(root, plane(1.3, 0.36), M.iceHouse2, 3.9, 2.05, 1.08, 0, 0, 0, false);
  const ship = brig(root, -0.8, -1.45, -5.5, 0.08, 1.05, M.tuscany, true);
  mesh(root, plane(800, 260), M.skyC, 0, 60, -300, 0, 0, 0, false);
  const glows = [glowAt(root, [10, 8, -40], 30, '#ffd890', 0.35)]; const shafts = [shaftAt(root, [3, 3, -2], 4, 8, -0.6, 0.7, 0.14, 0xffd8a0)];
  const dust = motes(root, 60, [-4, 4, 0.3, 3.5, -2, 3], 81, 0.009);
  return { ship, glows, shafts, dust };
}

// ================================================================= lights, grades, API
const SET_LIGHT = {
  tropic: { top: '#0a50d0', hor: '#a8e0f8', fog: '#c8ecf8', fogN: 40, fogF: 320, sky: '#a8d8ff', ground: '#c8a878', hemiI: 0.75, fillCol: '#5aa8e8', fillI: 0.36, sunCol: '#fff4d8', sunI: 4.4, az: 30, el: 62, disc: '#000000', clouds: false, stars: 0, cardTint: '#ffffff', fxTint: '#ffffff', shafts: 0 },
  pond: { top: '#1a3a8a', hor: '#c8d8f0', fog: '#c8d4ec', fogN: 18, fogF: 120, sky: '#c8d8ff', ground: '#a8b8d8', hemiI: 0.8, fillCol: '#6a8ae8', fillI: 0.45, sunCol: '#ffd8b0', sunI: 3.0, az: -55, el: 16, disc: '#000000', clouds: false, stars: 0, cardTint: '#f4f6ff', fxTint: '#ffffff', shafts: 0 },
  wharf: { top: '#3a4a6a', hor: '#b8c4d8', fog: '#a8b4c8', fogN: 16, fogF: 110, sky: '#c8d4e8', ground: '#5a5048', hemiI: 0.85, fillCol: '#7a8ad0', fillI: 0.42, sunCol: '#fff0e0', sunI: 2.6, az: -35, el: 32, disc: '#000000', clouds: false, stars: 0, cardTint: '#f4f4ff', fxTint: '#ffffff', shafts: 0 },
  office: { top: '#000000', hor: '#1a1420', fog: '#1a1420', fogN: 8, fogF: 40, sky: '#ffd8a0', ground: '#3a2a20', hemiI: 0.6, fillCol: '#5a60c0', fillI: 0.4, sunCol: '#ffc880', sunI: 1.6, az: -40, el: 40, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff0e0', fxTint: '#ffffff', shafts: 0 },
  cell: { top: '#000000', hor: '#0a1020', fog: '#0a1020', fogN: 8, fogF: 30, sky: '#8a9ad8', ground: '#2a2a30', hemiI: 0.55, fillCol: '#4a60d0', fillI: 0.5, sunCol: '#b8c8ff', sunI: 1.9, az: 20, el: 50, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#e8ecff', fxTint: '#ffffff', shafts: 0 },
  hold: { top: '#000000', hor: '#1a1008', fog: '#1a1008', fogN: 8, fogF: 30, sky: '#ffd8a0', ground: '#3a2a1a', hemiI: 0.6, fillCol: '#4a6ad0', fillI: 0.45, sunCol: '#ffc070', sunI: 2.0, az: -50, el: 50, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff0e0', fxTint: '#ffffff', shafts: 0 },
  calcutta: { top: '#4a3a8a', hor: '#ffc890', fog: '#e8b088', fogN: 30, fogF: 260, sky: '#ffd0a0', ground: '#8a6a4a', hemiI: 0.75, fillCol: '#7a70d8', fillI: 0.4, sunCol: '#ffcc88', sunI: 3.6, az: 55, el: 20, disc: '#000000', clouds: false, stars: 0, cardTint: '#fff4e8', fxTint: '#ffffff', shafts: 0 },
};
// premium look: deep shadows (small lift), strong contrast, rich saturation, warm highlights, cool shadows
const SET_GRADE = {
  tropic: { look: 'day', over: { satS: 0.95, satH: 0.92, piv: 0.42, exp: 1.0, con: 1.32, sat: 1.32, lift: [0.006, 0.008, 0.014], tS: ['#1a4a8a', 0.16], tH: ['#ffe8b0', 0.08], bloom: [0.4, 0.84], hal: [0.18, '#ffd080'], vig: [0.28, 0.5, '#0a2a3a'] } },
  pond: { look: 'day', over: { satS: 0.95, satH: 0.92, piv: 0.42, exp: 0.98, con: 1.32, sat: 1.22, lift: [0.006, 0.008, 0.018], tS: ['#2a3a9a', 0.2], tH: ['#ffd8b0', 0.1], bloom: [0.42, 0.82], hal: [0.18, '#ffc890'], vig: [0.3, 0.48, '#0a1a3a'] } },
  wharf: { look: 'office', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.04, con: 1.32, sat: 1.2, lift: [0.008, 0.008, 0.016], tS: ['#2a3a7a', 0.2], tH: ['#ffe0c0', 0.08], bloom: [0.42, 0.8], hal: [0.2, '#ffd0a0'], vig: [0.32, 0.46, '#10182a'] } },
  office: { look: 'night', over: { satS: 0.96, satH: 0.94, piv: 0.4, exp: 1.14, con: 1.34, sat: 1.24, lift: [0.008, 0.006, 0.014], tS: ['#2a1a5a', 0.2], tH: ['#ffc070', 0.12], bloom: [0.48, 0.72], hal: [0.3, '#ff9a40'], vig: [0.42, 0.42, '#0a0610'] } },
  cell: { look: 'night', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.16, con: 1.32, sat: 1.12, lift: [0.008, 0.010, 0.022], tS: ['#1a2a8a', 0.26], tH: ['#ffd8a0', 0.1], bloom: [0.5, 0.68], hal: [0.28, '#8090ff'], vig: [0.46, 0.4, '#04040e'] } },
  hold: { look: 'night', over: { satS: 0.96, satH: 0.94, piv: 0.4, exp: 1.14, con: 1.34, sat: 1.26, lift: [0.008, 0.008, 0.016], tS: ['#1a3a6a', 0.22], tH: ['#ffc070', 0.12], bloom: [0.48, 0.72], hal: [0.3, '#ffa040'], vig: [0.42, 0.42, '#08060a'] } },
  calcutta: { look: 'day', over: { satS: 0.95, satH: 0.92, piv: 0.42, exp: 1.0, con: 1.32, sat: 1.3, lift: [0.010, 0.006, 0.014], tS: ['#3a2a7a', 0.18], tH: ['#ffc880', 0.12], bloom: [0.42, 0.8], hal: [0.24, '#ffb060'], vig: [0.3, 0.48, '#2a1020'] } },
};

export function buildIT(ctx) {
  initDoh(ctx); ({ THREE, PT } = H); M = materials();
  const ST = { melt: 0, load: 0, route: 0, world: 0, coins: 0, stack: 18, pour: 0, heap: 1, swing: 0 };
  let tr, pd, wf, of, ce, ho, ca;
  const API = makeAPI(ctx, { prefix: 'it_', origin: IT_ORIGIN, groupOf: GROUP_OF, light: SET_LIGHT, grade: SET_GRADE,
    base: { tropic: 'day', pond: 'day', wharf: 'office', office: 'office', cell: 'office', hold: 'office', calcutta: 'day' },
    practicals: (name, F, W3) => { const fl = 1 + 0.06 * Math.sin(F * 0.7) + 0.04 * Math.sin(F * 1.9);
      if (name === 'tropic') return [{ p: W3('tropic', [1.6, 1.6, 2.0]), col: '#fff0d0', I: 2.5, d: 6 }, { p: W3('tropic', [-0.8, 1.2, -0.6]), col: '#60d8ff', I: 3.0, d: 4 }];
      if (name === 'pond') return [{ p: W3('pond', [-2, 2, 2]), col: '#ffd8b0', I: 2.0, d: 8 }, { p: W3('pond', [2, 1.5, -2]), col: '#8ab0ff', I: 2.2, d: 8 }, { p: W3('pond', [-3.2, 1.8, -2.2]), col: '#ffd0a0', I: 3.2, d: 5 }];
      if (name === 'wharf') return [{ p: W3('wharf', [-1, 2.4, 1.5]), col: '#fff0e0', I: 2.2, d: 8 }, { p: W3('wharf', [2, 2, -2.5]), col: '#8a9aff', I: 2.0, d: 8 }];
      if (name === 'office') return [{ p: W3('office', [-1.3, 1.15, -1.0]), col: '#ffb860', I: 5 * fl, d: 5 }, { p: W3('office', [1.45, 1.15, -1.0]), col: '#ffb860', I: 5 * fl, d: 5 }, { p: W3('office', [2.6, 2.2, 1.4]), col: '#6a7aff', I: 2.4, d: 7 }];
      if (name === 'cell') return [{ p: W3('cell', [0.9, 0.7, -1.6]), col: '#ffb060', I: 3.6 * fl, d: 4 }, { p: W3('cell', [0.1, 2.3, -1.6]), col: '#8aa0ff', I: 3.2, d: 6 }, { p: W3('cell', [0, 1.8, 2.5]), col: '#5a6aff', I: 1.8, d: 6 }];
      if (name === 'hold') return [{ p: W3('hold', [-1.2 + 0.15 * Math.sin(F * 0.08), 2.0, 0.6]), col: '#ffb860', I: 6 * fl, d: 7 }, { p: W3('hold', [2.2, 1.8, 1.0]), col: '#5a8aff', I: 2.6, d: 7 }, { p: W3('hold', [0, 1.4, -0.8]), col: '#a8e8ff', I: 1.6, d: 3 }];
      if (name === 'calcutta') return [{ p: W3('calcutta', [-1, 2.0, 3.0]), col: '#ffd0a0', I: 2.2, d: 7 }, { p: W3('calcutta', [2, 1.6, 2.4]), col: '#a8c8ff', I: 1.4, d: 5 }];
      return []; },
    tick: (f, cur) => { const T = f / 30;
      if (cur === 'tropic' && tr) { tickMotes(tr.shimmer, f, 0.4); const k = ST.melt; tr.hero.scale.set(HERO.S * (1 - 0.35 * k), HERO.S * (1 - 0.7 * k), HERO.S * (1 - 0.35 * k)); tr.hero.rotation.y = 0.25 + 0.05 * Math.sin(T * 0.5);
        const pr = 0.42 + 0.1 * k; tr.puddle.scale.set(pr, pr * 0.85, 1); tr.puddle.visible = true; const p2 = 0.1 + 0.9 * k; tr.puddle2.scale.set(p2, p2 * 0.7, 1);
        tr.drips.forEach((d, i) => { const ph = (T * (0.9 + i * 0.13) + i * 0.37) % 1, a = i * 1.7; d.position.set(HERO.X + Math.cos(a) * 0.36, HERO.TOP - ph * HERO.TOP, HERO.Z + Math.sin(a) * 0.3); d.visible = k > 0.05 || i < 3; }); tr.ship.rotation.z = 0.01 * Math.sin(T * 0.8); tr.ship.position.y = -0.35 + 0.03 * Math.sin(T * 1.1); }
      if (cur === 'pond' && pd) { tickMotes(pd.snowfall, f, 0.6); pd.floating.forEach((b, i) => { b.position.y = -0.06 + 0.012 * Math.sin(T * 1.6 + i); b.rotation.y = 0.04 * Math.sin(T * 0.7 + i * 2); }); pd.heap.scale.set(1.8 * ST.heap, 0.75 * ST.heap, 1.5 * ST.heap); }
      if (cur === 'wharf' && wf) { tickMotes(wf.mist, f, 0.4); const k = ST.load, x = -0.6, y = 0.3 + 2.4 * Math.sin(Math.min(1, k) * Math.PI / 2), z = -2.2 + 0.0 * k; wf.load.position.set(x, y, z - 1.4 * clamp01(k * 1.4 - 0.4)); wf.load.rotation.y = 0.3 + 0.6 * k;
        wf.rope.position.set(x, (y + 0.4 + 4.1) / 2, wf.load.position.z); wf.rope.scale.y = 4.1 - (y + 0.4); wf.ship.rotation.z = 0.008 * Math.sin(T * 0.7); }
      if (cur === 'office' && of) { tickMotes(of.dust, f, 0.3); of.flames.forEach((fl, i) => { fl.scale.set(1 + 0.12 * Math.sin(f * 0.9 + i), 1 + 0.18 * Math.sin(f * 1.3 + i * 2), 1); });
        const reveal = (r, k) => r.dash.forEach((d, i) => (d.visible = i < k * r.dash.length));
        reveal(of.rCal, ST.route); reveal(of.rMar, ST.route > 0 || ST.world > 0 ? 1 : 0); of.rW.forEach((r, i) => reveal(r, clamp01(ST.world * 1.6 - i * 0.15)));
        const P = of.rCal.P, u = clamp01(ST.route) * (P.length - 1), i0 = Math.min(P.length - 2, Math.floor(u)), t = u - i0, a = MAPLL(...P[i0]), b = MAPLL(...P[i0 + 1]); of.marker.position.set(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + 0.03, -2.9 + 0.1); of.marker.visible = ST.route > 0.01 && ST.route < 1.5; of.marker.scale.setScalar(2.2);
        of.coins.forEach((c, i) => { const k = clamp01(ST.coins * 9 - i); c.visible = k > 0; c.scale.set(1, Math.max(0.01, k), 1); }); of.bills.forEach((b) => (b.visible = ST.coins < 0.05)); }
      if (cur === 'cell' && ce) { tickMotes(ce.dust, f, 0.2); ce.flame.scale.set(1 + 0.1 * Math.sin(f * 0.9), 1 + 0.2 * Math.sin(f * 1.4), 1); }
      if (cur === 'hold' && ho) { tickMotes(ho.dust, f, 0.25); ho.lantern.rotation.z = 0.1 * Math.sin(T * 1.2); ho.lantern.rotation.x = 0.05 * Math.sin(T * 0.9);
        const n = ST.stack; ho.blocks.forEach((b, i) => { const order = [17, 15, 13, 11, 9, 16, 14, 12, 10, 8, 6, 4, 2, 0, 7, 5, 3, 1]; const rank = order.indexOf(i); const k = clamp01(n - (17 - rank)); b.visible = k > 0.02; b.scale.setScalar(0.78 * (0.6 + 0.4 * k)); });
        ho.pour.visible = ST.pour > 0.02 && ST.pour < 0.98; ho.pour.userData.grains.forEach((gm, i) => { const ph = (T * 1.4 + i * 0.137) % 1, a = i * 2.39; gm.position.set(0.6 + Math.cos(a) * 0.06 * (0.3 + ph), 2.5 - 1.1 * ph * ph, -0.9 + Math.sin(a) * 0.06 * (0.3 + ph)); gm.rotation.set(T * 3 + i, T * 2 + i, 0); }); ho.heap.scale.set(0.36 * (0.2 + ST.pour), 0.15 * (0.2 + ST.pour), 0.3 * (0.2 + ST.pour)); ho.heap.visible = ST.pour > 0.02; }
      if (cur === 'calcutta' && ca) { tickMotes(ca.dust, f, 0.4); ca.ship.rotation.z = 0.008 * Math.sin(T * 0.8); } },
    glows: {},
    apply: (v) => { if (v.melt != null) API.setMelt(v.melt); if (v.load != null) API.setLoad(v.load); if (v.route != null) API.setRoute(v.route); if (v.world != null) API.setWorld(v.world); if (v.coins != null) API.setCoins(v.coins); if (v.stack != null) API.setStack(v.stack); if (v.pour != null) API.setPour(v.pour); } });
  tr = buildTropic(API.groups.tropic); pd = buildPond(API.groups.pond); wf = buildWharf(API.groups.wharf); of = buildOffice(API.groups.office); ce = buildCell(API.groups.cell); ho = buildHold(API.groups.hold); ca = buildCalcutta(API.groups.calcutta);
  API.parts = { tr, pd, wf, of, ce, ho, ca };
  API.setMelt = (k) => { ST.melt = clamp01(k); };      // tropic hero block 0 solid .. 1 mostly melted
  API.setLoad = (k) => { ST.load = clamp01(k); };      // wharf block hoisted 0..1
  API.setRoute = (k) => { ST.route = clamp01(k); };    // office: Calcutta route drawn 0..1 (marker sails along)
  API.setWorld = (k) => { ST.world = clamp01(k); };    // office: worldwide routes 0..1
  API.setCoins = (k) => { ST.coins = clamp01(k); };    // office: coin stacks rise (bills vanish)
  API.setStack = (n) => { ST.stack = Math.max(0, Math.min(18, n)); }; // hold: blocks left (18 = 180 tons, 10 = ~100 tons)
  API.setPour = (k) => { ST.pour = clamp01(k); };      // hold: sawdust pour + heap
  API.setHeap = (k) => { ST.heap = k; };
  API.glows = { tropic: tr.glows, pond: pd.glows, wharf: wf.glows, office: of.glows, cell: ce.glows, hold: ho.glows, calcutta: ca.glows };
  API.face = () => { const cam = H.CAM; if (!cam) return; for (const g of API.glows[API.cur] || []) g.quaternion.copy(cam.quaternion); };
  const V = API.V, T0 = HERO.TOP;
  API.views = [
    V('tropic', [0.15, T0 + 0.55, 2.1], [0, T0 + 0.35, 0], 40, 1.5, [0, T0 + 0.3, HERO.Z], { melt: 0 }), // 0 hook
    V('tropic', [3.5, 1.7, 6.5], [-1, 2.0, -4], 50, 1.0, [0, 1, 0], { melt: 0.8 }),                  // 1 quay wide
    V('pond', [0.5, 1.7, 5.0], [0, 1.0, -3], 50, 1.0, [0, 0.5, -1.2]),                               // 2 pond
    V('wharf', [2.5, 1.7, 5.0], [-0.5, 1.6, -3], 50, 1.0, [-0.6, 1.2, -2], { load: 0.5 }),          // 3 wharf
    V('office', [0.6, 1.6, 2.4], [0, 1.6, -2.9], 48, 1.2, [0, 1.8, -2.9], { route: 0.6, world: 0, coins: 0 }), // 4 office map
    V('office', [0.4, 1.4, 1.2], [0, 0.9, -1.0], 44, 1.4, [0, 0.9, -1.0], { route: 1, world: 1, coins: 1 }),   // 5 desk rich
    V('cell', [0.3, 1.5, 3.0], [-0.3, 1.0, -1.5], 46, 1.3, [-0.4, 0.8, -1.4]),                       // 6 cell
    V('hold', [1.6, 1.6, 3.0], [0, 0.8, -1.0], 48, 1.3, [0, 0.8, -0.8], { stack: 18, pour: 0.5 }),   // 7 hold
    V('calcutta', [0.8, 1.6, 7.0], [0, 1.5, -3], 50, 1.0, [0, 1.0, 1.5]),                            // 8 calcutta
  ];
  API.setMelt(0); API.setLoad(0); API.setRoute(0); API.setWorld(0); API.setCoins(0); API.setStack(18); API.setPour(0); API.tick(0);
  return API;
}
