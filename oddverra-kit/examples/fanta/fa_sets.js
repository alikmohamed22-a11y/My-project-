// fa_sets.js [FA-sets]: sets for "Fanta was invented because Coca-Cola syrup couldn't get into wartime Germany" (Oddverra short).
// Neutral business-history staging: no flags, insignia, uniforms or period political symbols anywhere; no real logos or bottle trade
// dress (every bottle is a generic straight-walled soda bottle with a plain band); brands appear only as plain words on our own boards.
//   studio : the hook / payoff tabletop: a turned pedestal on a deep-teal cyclorama, a generic orange soda bottle (rising fizz), a whey
//            jug and a pile of apple pomace with a cut apple. Mood 'studio'.                                         origin (-200000,0,0)
//   hall   : a 1940s bottling hall: brick, steel trusses, high windows, a conveyor of generic bottles (setRun), a rotary filler, a big
//            SYRUP tank with a level gauge (setSyrup), crates. Moods 'hallDay' (busy), 'hallDim' (embargo, idle, cold), 'hallBack'
//            (after the war, bright).                                                                                  (-200000,0,800)
//   office : the managing director's office: desk, lamp, telephone, ledger, filing cabinets, clock, a window, and a chalkboard whose
//            writing changes (setBoard 0 "NEW NAME?", 1 + "FANTASIE", 2 + "FANTA!" circled). Mood 'office'.          (-200000,0,1600)
//   dock   : a harbour at night: pier, dark water, a freighter, a crane, stacked SYRUP drums and a boom barrier that drops
//            (setGate) with an EMBARGO placard (setStamp). Mood 'dock'.                                               (-202500,0,0)
//   lab    : the chemist's bench: beakers, a milk churn of WHEY, a crate of apple pomace, apples, sugar beets, a small cider press
//            (setPress squeezes), a whey pour (setPour) and a beaker that fills. Mood 'lab'.                          (-202500,0,800)
//   italy  : a sunny bottling courtyard in 1955 Italy: stucco, terracotta, orange trees, crates of oranges, a table of orange bottles,
//            a bay and a volcano silhouette behind; oranges tumble (setTumble). Mood 'italy'.                          (-202500,0,1600)
// Each set: local frame, camera side +z. Test flag ?faview=N (main.js).
import { H, TAU, clamp01, sm, SERIF, SANS, cyl, sph, plane, planeUV, lathe, mesh, nond, lumpGeo, txt, grain, glowAt, shaftAt, motes, tickMotes, makeAPI, initDoh } from './doh_kit.js';
import { Kit } from './world.js';

export const FA_ORIGIN = { studio: [-200000, 0, 0], hall: [-200000, 0, 800], office: [-200000, 0, 1600], dock: [-202500, 0, 0], lab: [-202500, 0, 800], italy: [-202500, 0, 1600] };
const GROUP_OF = { studio: 'studio', hallDay: 'hall', hallDim: 'hall', hallBack: 'hall', office: 'office', dock: 'dock', lab: 'lab', italy: 'italy' };
export const PED = { TOP: 0.92 };              // studio pedestal top
export const BELT = { Y: 0.9, Z: -0.6, X0: -4.2, X1: 4.2 }; // hall conveyor (local)
export const BENCH = { Y: 0.92 };             // lab bench top
let THREE, PT, M;

// ---------------------------------------------------------------- painters
function signTex(lines, o = {}) { return (g, w, h) => { g.fillStyle = o.bg || '#f2e8cc'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.9 + 0.12 * PT.fbm(u, v, 6, 2, 3, 7)); if (o.rim !== false) { g.strokeStyle = o.rim || '#3a2414'; g.lineWidth = h * 0.06; g.strokeRect(h * 0.04, h * 0.04, w - h * 0.08, h - h * 0.08); }
  lines.forEach((s, i) => txt(g, s, w / 2, h * (lines.length === 1 ? 0.54 : (0.5 - 0.17 * (lines.length - 1)) + i * 0.34), w * 0.86, h * (lines.length === 1 ? 0.5 : 0.28), { col: (o.cols || [])[i] || o.col || '#3a2414', font: o.font || SANS })); }; }
function stencilTex(s, o = {}) { return (g, w, h) => { g.clearRect(0, 0, w, h); txt(g, s, w / 2, h / 2, w * 0.92, h * 0.7, { col: o.col || 'rgba(240,232,214,0.92)', font: SANS }); }; }
function cycloTex(o = {}) { return (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, o.top || '#06202a'); gr.addColorStop(0.55, o.mid || '#0d4a56'); gr.addColorStop(1, o.bot || '#0a2a34'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const rg = g.createRadialGradient(w * 0.5, h * 0.5, 0, w * 0.5, h * 0.5, w * 0.45); rg.addColorStop(0, o.glow || 'rgba(255,150,40,0.55)'); rg.addColorStop(1, 'rgba(255,150,40,0)'); g.fillStyle = rg; g.fillRect(0, 0, w, h);
  const R = PT.rng(5); for (let i = 0; i < 26; i++) { const x = R() * w, y = R() * h * 0.8, r = 6 + R() * 22; const b = g.createRadialGradient(x, y, 0, x, y, r); b.addColorStop(0, `rgba(255,${180 + (R() * 60) | 0},120,${0.25 + R() * 0.25})`); b.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = b; g.fillRect(x - r, y - r, 2 * r, 2 * r); } }; }
function gaugeTex(g, w, h) { g.fillStyle = '#f2ead6'; g.beginPath(); g.arc(w / 2, h / 2, w * 0.47, 0, TAU); g.fill(); g.lineWidth = w * 0.05; g.strokeStyle = '#2a2a30'; g.stroke();
  g.lineWidth = w * 0.07; g.strokeStyle = '#d0402a'; g.beginPath(); g.arc(w / 2, h / 2, w * 0.36, Math.PI * 0.75, Math.PI * 0.98); g.stroke(); g.strokeStyle = '#3a9a4a'; g.beginPath(); g.arc(w / 2, h / 2, w * 0.36, Math.PI * 1.9, Math.PI * 2.25); g.stroke();
  txt(g, 'EMPTY', w * 0.27, h * 0.78, w * 0.3, h * 0.09, { col: '#a02a1a', font: SANS }); txt(g, 'FULL', w * 0.74, h * 0.78, w * 0.3, h * 0.09, { col: '#2a6a32', font: SANS }); txt(g, 'SYRUP', w / 2, h * 0.32, w * 0.5, h * 0.11, { col: '#2a2a30', font: SANS }); }
function chalkTex(k) { return (g, w, h) => { g.fillStyle = '#1e3a30'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.85 + 0.25 * PT.fbm(u, v, 5, 3, 3, 4)); g.strokeStyle = '#7a5a3a'; g.lineWidth = h * 0.05; g.strokeRect(0, 0, w, h);
  g.globalAlpha = 0.2; g.fillStyle = '#e8eee8'; for (let i = 0; i < 6; i++) g.fillRect(w * (0.1 + i * 0.13), h * (0.15 + (i % 3) * 0.2), w * 0.12, h * 0.03); g.globalAlpha = 1;
  const ch = { col: 'rgba(246,244,232,0.95)', font: SANS };
  txt(g, 'NEW NAME?', w * 0.5, h * 0.2, w * 0.7, h * 0.16, ch);
  if (k >= 1) { txt(g, 'FANTASIE', w * 0.5, h * 0.5, w * 0.78, h * 0.22, ch); txt(g, '= imagination', w * 0.5, h * 0.67, w * 0.5, h * 0.09, { ...ch, bold: false }); }
  if (k >= 2) { g.strokeStyle = '#ffb040'; g.lineWidth = h * 0.025; g.beginPath(); g.ellipse(w * 0.36, h * 0.5, w * 0.2, h * 0.16, -0.04, 0, TAU); g.stroke(); txt(g, 'FANTA!', w * 0.5, h * 0.86, w * 0.5, h * 0.17, { col: '#ffc060', font: SANS }); } }; }
function plasterTex(base, k = 0.12, seed = 3) { return (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 1 - k / 2 + k * PT.fbm(u, v, 3, 3, 4, seed)); grain(g, w, h, 'rgba(60,50,40,1)', 300, seed, 0.12); }; }
function tileTex(g, w, h) { const R = PT.rng(21), n = 8, c = w / n; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { g.fillStyle = ['#c8703e', '#d07a46', '#bc6634', '#d88850'][(R() * 4) | 0]; g.fillRect(x * c, y * c, c, c); } g.strokeStyle = '#e8d8c0'; g.lineWidth = 5; for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * c, 0); g.lineTo(i * c, h); g.stroke(); g.beginPath(); g.moveTo(0, i * c); g.lineTo(w, i * c); g.stroke(); } PT.modulate(g, w, h, (u, v) => 0.9 + 0.14 * PT.fbm(u, v, 5, 5, 3, 8)); }
function waterTex(g, w, h) { g.fillStyle = '#0a1a38'; g.fillRect(0, 0, w, h); const R = PT.rng(9); for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${120 + (R() * 80) | 0},${150 + (R() * 80) | 0},255,${0.08 + R() * 0.25})`; g.fillRect(R() * w, R() * h, 6 + R() * 26, 1.5); } }
function nightSkyTex(g, w, h) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#050a1e'); gr.addColorStop(0.7, '#14244e'); gr.addColorStop(1, '#2a3a6a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); const R = PT.rng(4); g.fillStyle = '#fff'; for (let i = 0; i < 120; i++) g.fillRect(R() * w, R() * h * 0.6, 1.6, 1.6);
  g.fillStyle = '#0a1228'; for (let x = 0; x < w; x += 30) { const hh = h * (0.08 + R() * 0.12); g.fillRect(x, h - hh, 26, hh); } g.fillStyle = 'rgba(255,210,120,0.8)'; for (let i = 0; i < 40; i++) g.fillRect(R() * w, h - R() * h * 0.12, 3, 4); }
function bayTex(g, w, h) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2a7ae0'); gr.addColorStop(0.6, '#9ad0f8'); gr.addColorStop(0.62, '#f4e8d0'); gr.addColorStop(1, '#2a8ac0'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#9a90b8'; g.beginPath(); g.moveTo(w * 0.52, h * 0.62); g.quadraticCurveTo(w * 0.62, h * 0.5, w * 0.66, h * 0.44); g.lineTo(w * 0.7, h * 0.44); g.quadraticCurveTo(w * 0.75, h * 0.5, w * 0.86, h * 0.62); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,255,255,0.25)'; g.beginPath(); g.moveTo(w * 0.7, h * 0.44); g.quadraticCurveTo(w * 0.75, h * 0.5, w * 0.86, h * 0.62); g.lineTo(w * 0.8, h * 0.62); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.8)'; for (const [x, y, r] of [[0.15, 0.18, 0.06], [0.24, 0.16, 0.05], [0.8, 0.12, 0.07]]) { g.beginPath(); g.ellipse(w * x, h * y, w * r, w * r * 0.4, 0, 0, TAU); g.fill(); }
  g.fillStyle = '#e8d8b8'; const R = PT.rng(55); for (let i = 0; i < 24; i++) { const x = R() * w * 0.4, hh = h * (0.02 + R() * 0.04); g.fillRect(x, h * 0.62 - hh, 14 + R() * 20, hh); } g.fillStyle = 'rgba(255,255,255,0.5)'; for (let i = 0; i < 80; i++) g.fillRect(R() * w, h * (0.64 + R() * 0.34), 10 + R() * 20, 1.5); }
function pomaceTex(g, w, h) { g.fillStyle = '#b8863a'; g.fillRect(0, 0, w, h); const R = PT.rng(12); for (let i = 0; i < 900; i++) { g.fillStyle = ['#d8a848', '#8a5a24', '#e8c878', '#a8401e', '#c8b058'][(R() * 5) | 0]; g.fillRect(R() * w, R() * h, 2 + R() * 6, 1 + R() * 3); } }
function crateTex(word, col) { return (g, w, h) => { PT.planks(g, w, h, { base: '#a07a4a', n: 4, seed: 7 }); if (word) txt(g, word, w / 2, h / 2, w * 0.8, h * 0.3, { col: col || 'rgba(40,30,30,0.85)', font: SANS }); }; }
function clockTex(g, w, h) { g.fillStyle = '#f4ecd8'; g.beginPath(); g.arc(w / 2, h / 2, w * 0.47, 0, TAU); g.fill(); g.lineWidth = w * 0.05; g.strokeStyle = '#4a3020'; g.stroke(); g.fillStyle = '#2a2020'; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; g.fillRect(w / 2 + Math.cos(a) * w * 0.38 - 3, h / 2 + Math.sin(a) * h * 0.38 - 3, 6, 6); } }

function materials() { const { toon, mkTex: T } = H, C = H.M, m = { ...C }, vc = C.vc, em = C.em;
  m.wood = vc({ map: T(512, 512, (g, w, h) => PT.planks(g, w, h, { base: '#8a6040', n: 8, seed: 51 })) }); m.floorW = vc({ map: T(512, 512, (g, w, h) => PT.planks(g, w, h, { base: '#7a5638', n: 10, seed: 31 })) });
  m.brick = vc({ map: T(512, 512, (g, w, h) => PT.brick(g, w, h, { base: '#9a5a3a', rows: 16, cols: 6, seed: 7 })) }); m.conc = vc({ map: T(512, 512, plasterTex('#9a9894', 0.16, 9)) });
  m.plaster = vc({ map: T(256, 256, plasterTex('#efe6d2', 0.1, 3)) }); m.stucco = vc({ map: T(256, 256, plasterTex('#f2c890', 0.14, 5)) });
  m.steel = vc({ map: T(256, 256, (g, w, h) => PT.metal(g, w, h, { base: '#8a9098' })), emissive: 0x0a0c12 }); m.leaf = vc(); m.bark = vc({ map: T(128, 256, (g, w, h) => PT.bark(g, w, h, {})) });
  m.glass = toon({ color: 0xd8f0e8, transparent: true, opacity: 0.2, depthWrite: false, emissive: 0x20403a });
  m.liqO = toon({ color: 0xff7a00, emissive: 0x8a3000 }); m.liqC = toon({ color: 0x5a2a14, emissive: 0x1a0804 }); m.liqB = toon({ color: 0xb87a2a, emissive: 0x3a2006 }); m.whey = toon({ color: 0xf4efd8, emissive: 0x3a3a30 });
  m.cap = vc({ emissive: 0x1a1008 }); m.band = vc({ emissive: 0x201810 }); m.fizz = new THREE.MeshBasicMaterial({ color: 0xfff4d8, transparent: true, opacity: 0.85, fog: false });
  m.cyclo = new THREE.MeshBasicMaterial({ map: T(1024, 1024, cycloTex({})), fog: false }); m.cyclo.color.setScalar(0.95);
  m.pomace = toon({ map: T(256, 256, pomaceTex), emissive: 0x2a1806 }); m.apple = vc({ emissive: 0x2a0606 }); m.orange = toon({ vertexColors: true, emissive: 0x5a2400 }); m.beet = vc({ emissive: 0x1a0410 });
  m.gauge = em(T(256, 256, gaugeTex), 0x302820); m.needle = toon({ color: 0xd02a1a, emissive: 0x400808 });
  m.syrupSign = em(T(512, 200, signTex(['SYRUP'], { bg: '#e8dcc0', col: '#5a1a10', rim: '#5a1a10' })), 0x302418); m.stencil = new THREE.MeshBasicMaterial({ map: T(512, 160, stencilTex('SYRUP')), transparent: true, depthWrite: false }); m.stencil.color.setScalar(0.9);
  m.embargo = em(T(512, 200, signTex(['EMBARGO'], { bg: '#e8d8b0', col: '#b01a10', rim: '#b01a10' })), 0x402010); m.closed = em(T(512, 160, signTex(['CLOSED'], { bg: '#f0e6c8', col: '#2a2a30', rim: '#2a2a30' })), 0x302820);
  m.whey_l = em(T(256, 160, signTex(['WHEY'], { bg: '#f4f0e0', col: '#2a4a7a', rim: '#2a4a7a' })), 0x303030); m.pom_l = em(T(512, 160, signTex(['APPLE POMACE'], { bg: '#f2e2b8', col: '#6a2a10', rim: '#6a2a10' })), 0x302418);
  m.office_l = em(T(512, 140, signTex(['DIREKTOR'], { bg: '#2a2a30', col: '#e8d8a8', rim: '#c8a860' })), 0x202020); m.ledger = vc({ emissive: 0x200808 });
  m.chalk = [0, 1, 2].map((k) => em(T(1024, 640, chalkTex(k)), 0x182820)); m.clock = em(T(256, 256, clockTex), 0x302820);
  m.water = toon({ map: T(512, 512, waterTex, [1 / 6, 1 / 6]), emissive: 0x061030 }); m.nightSky = new THREE.MeshBasicMaterial({ map: T(1024, 512, nightSkyTex), fog: false }); m.bay = new THREE.MeshBasicMaterial({ map: T(1024, 512, bayTex), fog: false }); m.bay.color.setScalar(0.96);
  m.hull = vc({ emissive: 0x0a0a10 }); m.drum = vc({ map: T(256, 256, (g, w, h) => PT.barrel(g, w, h, { base: '#8a3a2a' })), emissive: 0x100404 });
  m.crate = vc({ map: T(256, 256, crateTex('')) }); m.crateS = em(T(256, 256, crateTex('SYRUP', '#7a1a10')), 0x201408); m.crateO = em(T(256, 256, crateTex('ARANCE', '#c85a10')), 0x201408);
  m.terra = vc({ map: T(256, 256, (g, w, h) => PT.shingles(g, w, h, { base: '#c8643a' })) }); m.tile = vc({ map: T(512, 512, tileTex) });
  m.lampBulb = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffd890).multiplyScalar(2.0), fog: false });
  return m; }

// ---------------------------------------------------------------- shared props
// generic straight-walled soda bottle (no contour, no embossing): glass shell + liquid core + crown cap + optional plain band
const BOT = [[0, 0], [0.055, 0], [0.06, 0.01], [0.06, 0.13], [0.055, 0.16], [0.03, 0.2], [0.018, 0.24], [0.018, 0.27], [0.021, 0.275], [0.021, 0.285], [0, 0.285]];
const LIQ = [[0, 0.006], [0.05, 0.006], [0.054, 0.012], [0.054, 0.128], [0.05, 0.155], [0.026, 0.19], [0, 0.19]];
function bottle(root, x, y, z, s, liq, band) { const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); root.add(g);
  const L = mesh(g, lathe('fliq', LIQ, 18), liq, 0, 0, 0, 0, 0, 0, false); mesh(g, lathe('fbot', BOT, 18), M.glass, 0, 0, 0, 0, 0, 0, false);
  const c = mesh(g, cyl(0.023, 0.023, 0.016, 12), M.cap, 0, 0.29, 0, 0, 0, 0, false); tint(c, 0xd8d8de);
  if (band) { const b = mesh(g, cyl(0.0615, 0.0615, 0.05, 20, true), M.band, 0, 0.075, 0, 0, 0, 0, false); tint(b, band); }
  g.userData.liq = L; return g; }
const tint = (m, hex) => { const c = new THREE.Color(hex), a = m.geometry.attributes.position.count, arr = new Float32Array(a * 3); for (let i = 0; i < a; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; } m.geometry = m.geometry.clone(); m.geometry.setAttribute('color', new THREE.Float32BufferAttribute(arr, 3)); return m; };
function apple(K, x, y, z, r, c = 0xd83a2a) { K.put(M.apple, sph(r, 12, 10), x, y + r * 0.9, z, 0, 0, 0, 1, 0.9, 1, c); K.beam(M.bark, [x, y + r * 1.7, z], [x + r * 0.15, y + r * 2.2, z], r * 0.1, 0x5a3a1a); }
function orangeBall(K, x, y, z, r) { K.put(M.orange, sph(r, 12, 10), x, y + r, z, 0, 0, 0, 1, 0.94, 1, 0xff8a1a); }
function pomacePile(root, K, x, y, z, s, R) { const pile = mesh(root, lumpGeo(17, 2, 0.35), M.pomace, x, y + 0.06 * s, z, 0, 0, 0, true); pile.scale.set(0.24 * s, 0.1 * s, 0.2 * s);
  for (let i = 0; i < 10; i++) K.put(M.pomace, lumpGeo(i + 30, 1, 0.4), x + (R() - 0.5) * 0.4 * s, y + 0.1 * s + R() * 0.05 * s, z + (R() - 0.5) * 0.3 * s, R(), R(), 0, 0.04 * s, 0.03 * s, 0.04 * s); return pile; }
function churn(K, x, y, z, s) { K.put(M.steel, cyl(0.16 * s, 0.18 * s, 0.42 * s, 18), x, y + 0.21 * s, z, 0, 0, 0, 1, 1, 1, 0xc8ccd4); K.put(M.steel, cyl(0.08 * s, 0.16 * s, 0.12 * s, 18), x, y + 0.48 * s, z, 0, 0, 0, 1, 1, 1, 0xc8ccd4); K.put(M.steel, cyl(0.085 * s, 0.085 * s, 0.08 * s, 18), x, y + 0.58 * s, z, 0, 0, 0, 1, 1, 1, 0xb8bcc8);
  for (const sg of [-1, 1]) K.put(M.steel, new THREE.TorusGeometry(0.05 * s, 0.01 * s, 6, 12, Math.PI), x + sg * 0.17 * s, y + 0.4 * s, z, 0, sg > 0 ? 0 : Math.PI, Math.PI / 2, 1, 1, 1, 0x9a9ea8); }
function tree(K, x, z, s, R, fruit) { K.beam(M.bark, [x, 0, z], [x, 1.2 * s, z], 0.08 * s, 0x6a4a30, true, 6);
  for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + R(), rr = 0.35 * s; K.put(M.leaf, lumpGeo(i + Math.round(x * 7), 1, 0.3), x + Math.cos(a) * rr, (1.5 + R() * 0.4) * s, z + Math.sin(a) * rr, 0, R() * 6, 0, 0.5 * s, 0.45 * s, 0.5 * s, [0x2a6a2a, 0x3a7a32, 0x24582a][i % 3]); }
  if (fruit) for (let i = 0; i < 14; i++) { const a = R() * TAU, b = R() * 1.2, rr = 0.62 * s; orangeBall(K, x + Math.cos(a) * rr * Math.cos(b - 0.6), (1.5 + Math.sin(b - 0.6) * 0.5) * s, z + Math.sin(a) * rr * Math.cos(b - 0.6), 0.07 * s); } }

// ================================================================= STUDIO (hook / payoff)
function buildStudio(root) { const R = PT.rng(1955), K = new Kit(), T = PED.TOP;
  mesh(root, new THREE.CylinderGeometry(9, 9, 14, 48, 1, true, -Math.PI * 0.75, Math.PI * 1.5), M.cyclo, 0, 6, 0, 0, Math.PI, 0, false).material.side = THREE.BackSide;
  K.box(M.floorW, -9, 9, -0.1, 0, -9, 9, 0x2a4a50, 0.01);
  K.put(M.wood, cyl(0.62, 0.66, T - 0.04, 40), 0, (T - 0.04) / 2, 0, 0, 0, 0, 1, 1, 1, 0x3a2a30); K.put(M.brass, cyl(0.66, 0.66, 0.04, 40), 0, T - 0.02, 0, 0, 0, 0, 1, 1, 1, 0xc89a3a); K.put(M.brass, cyl(0.68, 0.7, 0.05, 40), 0, 0.025, 0, 0, 0, 0, 1, 1, 1, 0xa87a2a);
  // whey jug (left) and apple pomace + a cut apple (right)
  K.put(M.whey, cyl(0.07, 0.09, 0.2, 18), -0.24, T + 0.1, 0.1, 0, 0, 0, 1, 1, 1, 0xffffff); K.put(M.steel, cyl(0.05, 0.07, 0.06, 18), -0.24, T + 0.23, 0.1, 0, 0, 0, 1, 1, 1, 0xd0d4dc); K.put(M.steel, new THREE.TorusGeometry(0.05, 0.012, 6, 12, Math.PI), -0.34, T + 0.13, 0.1, 0, Math.PI, Math.PI / 2, 1, 1, 1, 0xc8ccd4);
  apple(K, 0.3, T, 0.22, 0.05); apple(K, 0.36, T, 0.02, 0.046, 0xe8a030); K.build(root);
  const wl = mesh(root, plane(0.13, 0.065), M.whey_l, -0.24, T + 0.09, 0.19, 0, 0, 0, false);
  const pile = pomacePile(root, K, 0.2, T, 0.08, 0.6, R); K.build(root);
  const hero = bottle(root, 0, T, 0, 1.45, M.liqO, 0xff9a20);
  const fizz = []; for (let i = 0; i < 16; i++) { const b = mesh(hero, sph(0.0035 + (i % 3) * 0.0015, 6, 4), M.fizz, 0, 0, 0, 0, 0, 0, false); nond(b); fizz.push(b); }
  const glows = [glowAt(root, [0, T + 0.25, -0.3], 1.6, '#ff9a30', 0.35), glowAt(root, [-1.6, 2.2, -3], 2.5, '#40d0e0', 0.18)];
  const dust = motes(root, 50, [-1.5, 1.5, 0.4, 2.4, -1.5, 1], 11, 0.006);
  return { hero, fizz, glows, dust, wl };
}

// ================================================================= HALL (bottling plant)
function buildHall(root) { const R = PT.rng(1940), K = new Kit(), X = 7, ZB = -4.5, HT = 5.2;
  K.box(M.conc, -X, X, -0.1, 0, ZB, 6, 0xd0ccc4, 0.01); K.box(M.brick, -X, X, 0, HT, ZB - 0.3, ZB, 0xffffff, 0.02); K.box(M.brick, -X - 0.3, -X, 0, HT, ZB, 6, 0xffffff, 0.02); K.box(M.brick, X, X + 0.3, 0, HT, ZB, 6, 0xffffff, 0.02);
  // high windows + trusses
  for (const x of [-4.5, -1.5, 1.5, 4.5]) { K.box(M.steel, x - 0.9, x + 0.9, 2.6, 4.6, ZB, ZB + 0.06, 0xbcd4ec, 0.01); for (const xx of [x - 0.9, x - 0.3, x + 0.3, x + 0.9]) K.box(M.steel, xx - 0.03, xx + 0.03, 2.6, 4.6, ZB, ZB + 0.1, 0x3a3a44, 0.01); for (const y of [2.6, 3.6, 4.6]) K.box(M.steel, x - 0.92, x + 0.92, y - 0.03, y + 0.03, ZB, ZB + 0.1, 0x3a3a44, 0.01); }
  for (let z = -3.5; z < 6; z += 2.5) { K.beam(M.steel, [-X, HT - 0.1, z], [X, HT - 0.1, z], 0.12, 0x4a4e58); for (let x = -X; x < X; x += 1.4) K.beam(M.steel, [x, HT - 0.1, z], [x + 0.7, HT - 0.8, z], 0.05, 0x4a4e58); K.beam(M.steel, [-X, HT - 0.8, z], [X, HT - 0.8, z], 0.08, 0x4a4e58); }
  // conveyor: legs, rails, belt
  const { Y, Z, X0, X1 } = BELT; K.box(M.steel, X0, X1, Y - 0.06, Y - 0.02, Z - 0.16, Z + 0.16, 0x2a2a30, 0.005); for (const s of [-1, 1]) K.box(M.steel, X0, X1, Y - 0.08, Y + 0.05, Z + s * 0.18 - 0.02, Z + s * 0.18 + 0.02, 0x9aa0aa, 0.005);
  for (let x = X0 + 0.2; x < X1; x += 1.2) for (const s of [-1, 1]) K.box(M.steel, x - 0.03, x + 0.03, 0, Y - 0.06, Z + s * 0.14 - 0.03, Z + s * 0.14 + 0.03, 0x5a5e68, 0.005);
  // rotary filler at the left, a big SYRUP tank at the back right, a pipe from the tank to the filler
  K.put(M.steel, cyl(0.55, 0.6, 0.9, 24), -2.6, 0.45, Z - 0.75, 0, 0, 0, 1, 1, 1, 0x8a929c); K.put(M.steel, cyl(0.5, 0.5, 0.6, 24), -2.6, 1.6, Z - 0.75, 0, 0, 0, 1, 1, 1, 0xa8b0ba); K.beam(M.steel, [-2.6, 0.9, Z - 0.75], [-2.6, 1.3, Z - 0.75], 0.12, 0x6a6e78, true, 10);
  for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; K.beam(M.steel, [-2.6 + Math.cos(a) * 0.42, 1.3, Z - 0.75 + Math.sin(a) * 0.42], [-2.6 + Math.cos(a) * 0.42, 1.05, Z - 0.75 + Math.sin(a) * 0.42], 0.02, 0xc8ccd4, true, 6); }
  const TX = 2.8, TZ = -2.6; K.put(M.steel, cyl(0.95, 0.95, 2.6, 28), TX, 1.6, TZ, 0, 0, 0, 1, 1, 1, 0xb87a4a); K.put(M.steel, new THREE.SphereGeometry(0.95, 28, 10, 0, TAU, 0, Math.PI / 2), TX, 2.9, TZ, 0, 0, 0, 1, 0.35, 1, 0xa86a3a); for (const a of [0.6, 2.2, 3.8, 5.2]) K.beam(M.steel, [TX + Math.cos(a) * 0.85, 0, TZ + Math.sin(a) * 0.85], [TX + Math.cos(a) * 0.85, 0.35, TZ + Math.sin(a) * 0.85], 0.07, 0x4a4e58, true, 6);
  for (const y of [0.6, 1.6, 2.6]) K.put(M.steel, new THREE.TorusGeometry(0.96, 0.025, 6, 32), TX, y, TZ, Math.PI / 2, 0, 0, 1, 1, 1, 0x7a4a2a);
  K.beam(M.steel, [TX - 0.9, 0.5, TZ + 0.3], [-2.0, 0.5, TZ + 0.3], 0.05, 0x8a8e98, true, 8); K.beam(M.steel, [-2.0, 0.5, TZ + 0.3], [-2.2, 1.5, Z - 0.75], 0.05, 0x8a8e98, true, 8);
  // crates of empties, stacked; a hand truck
  for (let i = 0; i < 9; i++) { const x = -5.6 + (i % 3) * 0.62, y = Math.floor(i / 3) * 0.34, z = 1.3 + (i % 2) * 0.1; K.box(M.crate, x - 0.29, x + 0.29, y, y + 0.32, z - 0.2, z + 0.2, 0xffffff, 0.01); }
  for (let i = 0; i < 6; i++) { const x = 4.6 + (i % 2) * 0.62, y = Math.floor(i / 2) * 0.34; K.box(M.crate, x - 0.29, x + 0.29, y, y + 0.32, 0.9, 1.3, 0xffffff, 0.01); }
  // hanging lamps
  const lamps = []; for (const x of [-4, -1, 2, 5]) for (const z of [-1, 2.2]) { K.beam(M.steel, [x, HT - 0.8, z], [x, 3.2, z], 0.01, 0x2a2a30); K.put(M.steel, cyl(0.08, 0.32, 0.2, 18, true), x, 3.1, z, 0, 0, 0, 1, 1, 1, 0x3a5a4a); lamps.push([x, 3.0, z]); }
  K.build(root);
  for (const [x, y, z] of lamps) mesh(root, sph(0.06, 10, 8), M.lampBulb, x, y, z, 0, 0, 0, false);
  // gauge on the tank front, needle; the SYRUP stencil on the tank
  const gauge = mesh(root, new THREE.CircleGeometry(0.28, 28), M.gauge, TX, 1.25, TZ + 0.97, 0, 0, 0, false); const needle = mesh(root, new THREE.BoxGeometry(0.03, 0.22, 0.01), M.needle, TX, 1.25, TZ + 0.99, 0, 0, 0, false); needle.geometry.translate(0, 0.1, 0);
  mesh(root, plane(1.1, 0.34), M.stencil, TX, 2.05, TZ + 0.965, 0, 0, 0, false); mesh(root, plane(1.4, 0.42), M.syrupSign, TX, 3.3, TZ + 0.2, 0, 0, 0, false);
  // moving bottles on the belt (setRun) and a bottle carousel
  const bots = []; for (let i = 0; i < 18; i++) bots.push(bottle(root, 0, BELT.Y - 0.02, BELT.Z, 1.0, M.liqC, null));
  const glows = lamps.map((p) => glowAt(root, [p[0], p[1] - 0.15, p[2]], 1.4, '#ffd890', 0.4));
  const shafts = [-4.5, -1.5, 1.5, 4.5].map((x) => shaftAt(root, [x + 0.4, 2.4, ZB + 1.6], 1.6, 5.2, 0.3, 0.5, 0.16, 0xfff0d0));
  const dust = motes(root, 90, [-5, 5, 0.5, 4.5, -4, 2], 21, 0.01);
  return { bots, needle, glows, shafts, dust, lamps };
}

// ================================================================= OFFICE
function buildOffice(root) { const R = PT.rng(1939), K = new Kit(), X = 4, ZB = -3, HT = 3.1;
  K.box(M.floorW, -X, X, -0.1, 0, ZB, 3, 0xffffff, 0.01); K.box(M.plaster, -X, X, HT, HT + 0.1, ZB, 3, 0xe8dcc4, 0.01);
  K.box(M.wood, -X, X, 0, HT, ZB - 0.1, ZB, 0x8a6a4a, 0.01); K.box(M.plaster, -X, X, 1.0, HT, ZB - 0.02, ZB + 0.01, 0xd8c8a8, 0.005); K.box(M.wood, -X - 0.1, -X, 0, HT, ZB, 3, 0x8a6a4a, 0.01); K.box(M.plaster, -X, -X + 0.02, 1.0, HT, ZB, 3, 0xd0c0a0, 0.005);
  for (const y of [0.98, 1.04]) K.box(M.wood, -X, X, y, y + 0.04, ZB, ZB + 0.05, 0x5a3a24, 0.01);
  // window (left back) with dusk city
  for (const [x0, x1, y0, y1] of [[-3.3, -1.7, 1.18, 1.26], [-3.3, -1.7, 2.54, 2.62], [-3.34, -3.26, 1.18, 2.62], [-1.74, -1.66, 1.18, 2.62]]) K.box(M.wood, x0, x1, y0, y1, ZB, ZB + 0.12, 0x5a3a24, 0.01); const win = mesh(root, plane(1.56, 1.4), M.nightSky, -2.5, 1.9, ZB + 0.03, 0, 0, 0, false); win.material = win.material.clone(); win.material.color.setRGB(1.25, 1.0, 1.15);
  K.box(M.wood, -2.54, -2.46, 1.25, 2.55, ZB, ZB + 0.14, 0x5a3a24, 0.01); K.box(M.wood, -3.3, -1.7, 1.86, 1.94, ZB, ZB + 0.14, 0x5a3a24, 0.01);
  // desk (left-centre) with lamp, phone, ledger, papers, a sample bottle
  K.box(M.wood, -1.9, 0.1, 0.74, 0.8, -1.6, -0.7, 0x6a4026, 0.02); K.box(M.wood, -1.85, -1.25, 0, 0.74, -1.55, -0.75, 0x5a3420, 0.02); K.box(M.wood, -0.45, 0.05, 0, 0.74, -1.55, -0.75, 0x5a3420, 0.02);
  K.put(M.brass, cyl(0.07, 0.09, 0.03, 14), -1.55, 0.815, -1.35, 0, 0, 0, 1, 1, 1, 0xc89a3a); K.beam(M.brass, [-1.55, 0.8, -1.35], [-1.5, 1.15, -1.3], 0.012, 0xc89a3a); K.put(M.leaf, cyl(0.05, 0.13, 0.1, 14, true), -1.48, 1.18, -1.28, 0.3, 0, 0, 1, 1, 1, 0x2a7a4a);
  K.box(M.ledger, -0.9, -0.5, 0.8, 0.84, -1.2, -0.95, 0x7a2a2a, 0.01); K.box(M.plaster, -0.4, -0.08, 0.8, 0.806, -1.3, -1.05, 0xf4eee0, 0.002);
  K.box(M.hull, -1.25, -1.0, 0.8, 0.86, -1.45, -1.3, 0x1a1a22, 0.02); K.put(M.hull, cyl(0.025, 0.025, 0.26, 8), -1.12, 0.9, -1.37, 0, 0, Math.PI / 2, 1, 1, 1, 0x1a1a22);
  // chair, filing cabinets, a plant, clock, door plate
  K.box(M.wood, -1.2, -0.7, 0.42, 0.48, -2.3, -1.85, 0x5a3420, 0.02); K.box(M.wood, -1.2, -0.7, 0.48, 1.1, -2.32, -2.26, 0x5a3420, 0.02);
  for (const x of [2.6, 3.2]) { K.box(M.steel, x - 0.28, x + 0.28, 0, 1.3, ZB + 0.02, ZB + 0.6, 0x6a7a6a, 0.02); for (const y of [0.3, 0.7, 1.1]) K.box(M.brass, x - 0.06, x + 0.06, y, y + 0.03, ZB + 0.6, ZB + 0.63, 0xd8b050, 0.005); }
  K.put(M.wood, cyl(0.16, 0.12, 0.3, 14), -3.5, 0.15, -2.4, 0, 0, 0, 1, 1, 1, 0x8a4a2a); for (let i = 0; i < 7; i++) K.put(M.leaf, sph(0.2, 8, 6), -3.5 + Math.cos(i) * 0.15, 0.5 + i * 0.08, -2.4 + Math.sin(i) * 0.15, 0, i, 0.5, 0.5, 1.6, 0.5, 0x3a7a3a);
  // meeting table in front of the chalkboard (right)
  K.box(M.wood, 0.6, 2.6, 0.72, 0.78, -0.6, 0.4, 0x7a5030, 0.02); for (const [x, z] of [[0.7, -0.5], [2.5, -0.5], [0.7, 0.3], [2.5, 0.3]]) K.box(M.wood, x - 0.04, x + 0.04, 0, 0.72, z - 0.04, z + 0.04, 0x5a3a24, 0.01);
  K.box(M.wood, 0.3, 3.3, 1.05, 2.65, ZB + 0.02, ZB + 0.08, 0x6a4a30, 0.02); K.box(M.wood, 0.3, 3.3, 1.0, 1.08, ZB + 0.02, ZB + 0.2, 0x5a3a24, 0.01);
  for (let i = 0; i < 4; i++) K.box(M.plaster, 0.75 + i * 0.5, 0.95 + i * 0.5, 0.78, 0.785, -0.3, -0.05, 0xf8f2e6, 0.002);
  K.build(root);
  const board = mesh(root, plane(2.9, 1.5), M.chalk[0], 1.8, 1.86, ZB + 0.09, 0, 0, 0, false);
  mesh(root, new THREE.CircleGeometry(0.2, 24), M.clock, -0.6, 2.4, ZB + 0.02, 0, 0, 0, false); const hands = [0, 1].map((i) => { const h = mesh(root, new THREE.BoxGeometry(0.016, i ? 0.15 : 0.1, 0.005), M.hull, -0.6, 2.4, ZB + 0.03, 0, 0, 0, false); h.geometry = h.geometry.clone(); h.geometry.translate(0, i ? 0.07 : 0.045, 0); tint(h, 0x1a1a22); return h; });
  mesh(root, plane(0.7, 0.19), M.office_l, -0.5, 1.75, ZB + 0.02, 0, 0, 0, false);
  const sample = bottle(root, -0.25, 0.8, -1.4, 1.0, M.liqC, null);
  const lampG = glowAt(root, [-1.48, 1.08, -1.25], 1.4, '#ffd890', 0.55); const winSh = shaftAt(root, [-2.2, 1.4, -2.2], 1.2, 3.0, 0.4, 0.6, 0.1, 0xb8b8ff);
  const dust = motes(root, 50, [-2.5, 2.5, 0.6, 2.6, -2.6, 0.5], 31, 0.008);
  return { board, hands, lampG, winSh, dust, sample };
}

// ================================================================= DOCK (night)
function buildDock(root) { const R = PT.rng(1941), K = new Kit();
  mesh(root, planeUV(400, 400, 400 / 6, 400 / 6), M.water, 0, -0.6, -150, -Math.PI / 2, 0, 0, false);
  K.box(M.floorW, -8, 8, -0.3, 0, -2.2, 3, 0x8a7a6a, 0.01); for (let x = -8; x <= 8; x += 1.6) K.beam(M.wood, [x, -1.2, -2.1], [x, 0, -2.1], 0.12, 0x4a3a2a, true, 6);
  // freighter hull behind
  K.box(M.hull, -9, 6, -0.6, 2.2, -7, -4.2, 0x2a3040, 0.1); K.box(M.hull, -9, 6, 2.2, 2.4, -7, -4.2, 0xa8a090, 0.02); K.box(M.hull, -2, 2.5, 2.4, 4.6, -6.6, -4.8, 0xe8e0d0, 0.05); for (let x = -1.7; x < 2.4; x += 0.6) K.box(M.hull, x, x + 0.3, 3.8, 4.1, -4.82, -4.78, 0xffd890, 0.01);
  K.put(M.hull, cyl(0.35, 0.4, 1.6, 14), 0.2, 5.4, -5.8, 0, 0, 0, 1, 1, 1, 0x3a3a44);
  // crane
  K.beam(M.steel, [4.5, 0, -1.2], [4.5, 5.5, -1.2], 0.22, 0x8a6a2a); K.beam(M.steel, [4.5, 5.4, -1.2], [0.5, 6.4, -1.2], 0.16, 0x8a6a2a); K.beam(M.steel, [0.5, 6.4, -1.2], [0.5, 3.0, -1.2], 0.01, 0x2a2a30);
  // drum stacks + crates (SYRUP)
  const drums = [[-2.2, -0.4], [-1.6, -0.6], [-1.9, 0.1], [-2.6, 0.2], [-1.3, 0.0]]; for (const [x, z] of drums) K.put(M.drum, cyl(0.28, 0.28, 0.8, 18), x, 0.4, z, 0, R(), 0, 1, 1, 1, 0xffffff);
  K.put(M.drum, cyl(0.28, 0.28, 0.8, 18), -1.9, 1.2, -0.3, 0, 0.3, 0, 1, 1, 1, 0xffffff);
  K.box(M.crateS, 0.2, 1.0, 0, 0.8, -0.9, -0.1, 0xffffff, 0.02); K.box(M.crateS, 1.1, 1.9, 0, 0.8, -1.0, -0.2, 0xffffff, 0.02); K.box(M.crateS, 0.6, 1.4, 0.8, 1.6, -0.95, -0.15, 0xffffff, 0.02);
  // bollards, lamp posts
  for (const x of [-6, -3.5, 3, 6.5]) K.put(M.hull, cyl(0.14, 0.18, 0.4, 12), x, 0.2, -1.9, 0, 0, 0, 1, 1, 1, 0x2a2a30);
  const posts = [[-4.8, 1.6], [-0.6, -1.7], [6.6, 0.6]]; for (const [x, z] of posts) { K.beam(M.steel, [x, 0, z], [x, 3.0, z], 0.05, 0x2a2a30, true, 6); K.put(M.steel, cyl(0.05, 0.2, 0.16, 12, true), x, 3.05, z, 0, 0, 0, 1, 1, 1, 0x2a3a2a); }
  // barrier post (the boom arm is a separate mesh)
  K.box(M.steel, 3.25, 3.55, 0, 1.1, 0.95, 1.25, 0x3a3a44, 0.02); K.build(root);
  for (const [x, z] of posts) mesh(root, sph(0.07, 10, 8), M.lampBulb, x, 2.95, z, 0, 0, 0, false);
  const boom = new THREE.Group(); boom.position.set(3.4, 1.0, 1.1); root.add(boom); { const KB = new Kit(); for (let i = 0; i < 8; i++) KB.box(M.steel, -0.05 - (i + 1) * 0.6, -0.05 - i * 0.6, -0.06, 0.06, -0.05, 0.05, i % 2 ? 0xf2f2f2 : 0xd02a1a, 0.01); KB.build(boom); }
  const closed = mesh(boom, plane(0.9, 0.28), M.closed, -2.6, -0.22, 0.06, 0, 0, 0, false);
  const stamp = mesh(root, plane(1.5, 0.58), M.embargo, 1.05, 1.05, -0.08, 0, 0, -0.08, false); stamp.visible = false;
  const sky = mesh(root, plane(600, 220), M.nightSky, 0, 60, -260, 0, 0, 0, false);
  const glows = posts.map(([x, z]) => glowAt(root, [x, 2.9, z], 1.8, '#ffc870', 0.55)); glows.push(glowAt(root, [-0.1, 3.9, -4.7], 3.5, '#ffd890', 0.25));
  const mist = motes(root, 60, [-6, 6, 0.2, 3, -3, 2], 41, 0.01);
  return { boom, stamp, glows, mist, closed };
}

// ================================================================= LAB (chemist's bench)
function buildLab(root) { const R = PT.rng(1941), K = new Kit(), X = 4, ZB = -2.6, HT = 3.0, B = BENCH.Y;
  K.box(M.floorW, -X, X, -0.1, 0, ZB, 3, 0xc8b8a0, 0.01); K.box(M.plaster, -X, X, 0, HT, ZB - 0.1, ZB, 0xe8e0cc, 0.01); K.box(M.plaster, -X - 0.1, -X, 0, HT, ZB, 3, 0xd8d0bc, 0.01); K.box(M.plaster, -X, X, HT, HT + 0.1, ZB, 3, 0xe8dcc4, 0.01);
  for (let x = -X; x < X; x += 0.3) K.box(M.plaster, x, x + 0.28, 0, 1.0, ZB, ZB + 0.02, (x * 10 | 0) % 2 ? 0xf2f2ec : 0xe2ece8, 0.003);
  // bench
  K.box(M.wood, -2.2, 2.2, B - 0.06, B, -1.3, -0.4, 0x3a3a3a, 0.02); K.box(M.plaster, -2.15, 2.15, 0, B - 0.06, -1.25, -0.45, 0xc8d8d0, 0.02); for (let x = -2.1; x < 2.1; x += 0.7) K.box(M.wood, x + 0.03, x + 0.67, 0.1, B - 0.12, -0.45, -0.43, 0xe0e8e0, 0.01);
  // shelves with jars
  for (const y of [1.5, 2.0, 2.5]) { K.box(M.wood, -2.6, 2.6, y, y + 0.04, ZB, ZB + 0.3, 0x5a3a24, 0.01); for (let i = 0; i < 12; i++) { const x = -2.4 + i * 0.42 + R() * 0.1; K.put(M.glass, cyl(0.07, 0.07, 0.22, 12), x, y + 0.15, ZB + 0.15, 0, 0, 0, 1, 1, 1); K.put(M.cap, cyl(0.06, 0.06, 0.05, 12), x, y + 0.08, ZB + 0.15, 0, 0, 0, 1, 1, 1, [0xd8a040, 0x8a3a2a, 0x4a8a4a, 0xe8e0c0, 0xa8401e][i % 5]); } }
  // beakers & flasks
  for (const [x, z, r, h] of [[-1.2, -0.9, 0.07, 0.2], [0.35, -1.05, 0.05, 0.28], [0.7, -0.85, 0.06, 0.16], [-0.6, -1.1, 0.05, 0.24]]) K.put(M.glass, cyl(r, r, h, 14, true), x, B + h / 2, z, 0, 0, 0);
  // whey churn (left), pomace crate (right), apples, sugar beets
  churn(K, -1.55, B, -0.95, 1.0); K.box(M.crate, 1.0, 1.7, B, B + 0.22, -1.2, -0.6, 0xffffff, 0.01);
  for (let i = 0; i < 6; i++) apple(K, 1.9 + (i % 3) * 0.1, B, -0.65 - Math.floor(i / 3) * 0.12, 0.045, i % 2 ? 0xd83a2a : 0xc8a030);
  for (let i = 0; i < 4; i++) { K.put(M.beet, sph(0.06, 10, 8), -2.0 + i * 0.13, B + 0.05, -0.55, 0, 0, 0, 1, 1.3, 1, 0xe8d8c0); K.beam(M.leaf, [-2.0 + i * 0.13, B + 0.12, -0.55], [-2.0 + i * 0.13 + 0.03, B + 0.28, -0.6], 0.012, 0x3a8a3a); }
  // small cider press (right of the bench end): frame, screw, plate (separate), tray
  const PX = 2.9, PZ = -0.6; for (const sg of [-1, 1]) K.box(M.wood, PX + sg * 0.32 - 0.05, PX + sg * 0.32 + 0.05, 0, 1.6, PZ - 0.05, PZ + 0.05, 0xa87a4a, 0.01); K.box(M.wood, PX - 0.4, PX + 0.4, 1.55, 1.68, PZ - 0.08, PZ + 0.08, 0x6a4628, 0.01);
  K.box(M.wood, PX - 0.34, PX + 0.34, 0, 0.62, PZ - 0.3, PZ + 0.3, 0x5a3a24, 0.02); K.box(M.steel, PX - 0.38, PX + 0.38, 0.62, 0.66, PZ - 0.34, PZ + 0.34, 0x8a8e98, 0.01);
  K.build(root);
  const plate = new THREE.Group(); plate.position.set(PX, 1.2, PZ); root.add(plate); { const KP = new Kit(); KP.box(M.wood, -0.24, 0.24, -0.04, 0.04, -0.24, 0.24, 0xc8a070, 0.01); KP.beam(M.steel, [0, 0.04, 0], [0, 0.6, 0], 0.04, 0xb8bcc8, true, 8); KP.build(plate); }
  const mash = []; for (let i = 0; i < 6; i++) { const m = mesh(root, sph(0.08, 10, 8), M.apple, PX - 0.14 + (i % 3) * 0.14, 0.74, PZ - 0.08 + Math.floor(i / 3) * 0.16, 0, 0, 0, true); tint(m, i % 2 ? 0xd83a2a : 0xd8a030); mash.push(m); }
  const pile = pomacePile(root, K, 1.35, B + 0.12, -0.9, 1.0, R); K.build(root);
  mesh(root, plane(0.6, 0.18), M.pom_l, 1.35, B + 0.11, -0.59, 0, 0, 0, false); mesh(root, plane(0.24, 0.12), M.whey_l, -1.55, B + 0.22, -0.78, 0, 0, 0, false);
  const pour = mesh(root, cyl(0.012, 0.012, 1, 8), M.whey, -1.2, B + 0.5, -0.9, 0, 0, 0, false); pour.visible = false;
  const fill = mesh(root, cyl(0.065, 0.065, 1, 14), M.liqB, -1.2, B, -0.9, 0, 0, 0, false); fill.scale.y = 0.01;
  const lampG = glowAt(root, [0, 2.6, -0.8], 2.0, '#fff0c0', 0.3); const dust = motes(root, 50, [-2.5, 2.5, 0.8, 2.6, -2, 0.5], 51, 0.008);
  return { plate, mash, pour, fill, lampG, dust, PX, PZ };
}

// ================================================================= ITALY (1955 courtyard)
function buildItaly(root) { const R = PT.rng(1955), K = new Kit();
  K.box(M.tile, -9, 9, -0.1, 0, -6, 6, 0xffffff, 0.01);
  // stucco walls with arches + terracotta roof edge, left & right
  for (const sg of [-1, 1]) { K.box(M.stucco, sg * 5 - 0.2, sg * 5 + 0.2, 0, 4, -6, 3, 0xffffff, 0.02); K.box(M.terra, sg * 5 - 0.5, sg * 5 + 0.5, 4, 4.25, -6, 3, 0xffffff, 0.02);
    for (const z of [-4.2, -1.6, 1.0]) { K.box(M.stucco, sg * 4.75 - 0.06, sg * 4.75 + 0.06, 0, 2.5, z - 0.9, z + 0.9, 0x5a3a2a, 0.01); K.box(M.wood, sg * 4.72 - 0.04, sg * 4.72 + 0.04, 2.5, 2.7, z - 0.9, z + 0.9, 0x3a6a8a, 0.01); } }
  // back balustrade
  K.box(M.stucco, -5, 5, 0, 0.12, -6.1, -5.8, 0xf8e8d0, 0.01); K.box(M.stucco, -5, 5, 0.9, 1.0, -6.1, -5.8, 0xf8e8d0, 0.01); for (let x = -4.8; x <= 4.8; x += 0.3) K.put(M.stucco, cyl(0.05, 0.07, 0.78, 8), x, 0.5, -5.95, 0, 0, 0, 1, 1, 1, 0xf8e8d0);
  // orange trees in pots
  for (const [x, z] of [[-3.6, -3.4], [3.6, -3.2], [-3.9, 0.6], [3.8, 0.8]]) { K.put(M.terra, cyl(0.38, 0.28, 0.5, 14), x, 0.25, z, 0, 0, 0, 1, 1, 1, 0xd8743a); tree(K, x, z, 1.5, R, true); }
  // bottling table + crates of oranges
  K.box(M.wood, -1.4, 1.4, 0.82, 0.88, -1.6, -0.8, 0x9a6a3a, 0.02); for (const [x, z] of [[-1.3, -1.5], [1.3, -1.5], [-1.3, -0.9], [1.3, -0.9]]) K.box(M.wood, x - 0.04, x + 0.04, 0, 0.82, z - 0.04, z + 0.04, 0x6a4628, 0.01);
  for (const [x, z, y] of [[-2.3, -0.9, 0], [-2.3, -0.9, 0.36], [2.3, -1.2, 0], [1.9, 0.3, 0]]) { K.box(M.crateO, x - 0.34, x + 0.34, y, y + 0.34, z - 0.24, z + 0.24, 0xffffff, 0.01); for (let i = 0; i < 6; i++) orangeBall(K, x - 0.2 + (i % 3) * 0.2, y + 0.3, z - 0.1 + Math.floor(i / 3) * 0.2, 0.08); }
  // bunting-free: a striped awning over the table
  K.box(M.wood, -1.8, 1.8, 2.5, 2.55, -2.0, -0.6, 0xffffff, 0.01); for (let i = 0; i < 9; i++) K.box(M.wood, -1.8 + i * 0.4, -1.4 + i * 0.4, 2.52, 2.58, -2.02, -0.58, i % 2 ? 0xf8f2e6 : 0xe86a2a, 0.005); for (const x of [-1.75, 1.75]) K.beam(M.wood, [x, 0, -1.95], [x, 2.5, -1.95], 0.04, 0x6a4628, true, 6);
  K.build(root);
  const bots = []; for (let i = 0; i < 9; i++) bots.push(bottle(root, -1.1 + i * 0.27, 0.88, -1.25 + (i % 2) * 0.12, 1.15, M.liqO, 0xff9a20));
  const bay = mesh(root, plane(260, 130), M.bay, 0, 28, -110, 0, 0, 0, false);
  const tumble = []; { for (let i = 0; i < 8; i++) { const g = new THREE.Group(); const KO = new Kit(); orangeBall(KO, 0, -0.09, 0, 0.09); KO.build(g); g.visible = false; root.add(g); tumble.push(g); } }
  const glows = [glowAt(root, [3.5, 4, -4], 6, '#fff0c0', 0.2)];
  const shafts = [shaftAt(root, [-1.5, 2.4, -2.5], 2.4, 6, 0.4, 0.5, 0.14, 0xfff0c8)];
  const dust = motes(root, 60, [-4, 4, 0.3, 3.5, -4, 1.5], 61, 0.009);
  return { bots, tumble, glows, shafts, dust };
}

// ================================================================= lights, grades, API
const SET_LIGHT = {
  studio: { top: '#000000', hor: '#06202a', fog: '#06202a', fogN: 10, fogF: 40, sky: '#ffd0a0', ground: '#1a2a30', hemiI: 0.7, fillCol: '#40b8d0', fillI: 0.5, sunCol: '#fff0d8', sunI: 3.0, az: -35, el: 38, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff4ea', fxTint: '#ffffff', shafts: 0 },
  hallDay: { top: '#000000', hor: '#3a3038', fog: '#4a4048', fogN: 14, fogF: 60, sky: '#fff0d8', ground: '#4a3a30', hemiI: 0.9, fillCol: '#8a90c8', fillI: 0.36, sunCol: '#ffe2b0', sunI: 2.9, az: -30, el: 36, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff4e8', fxTint: '#ffffff', shafts: 0 },
  hallDim: { top: '#000000', hor: '#101828', fog: '#141c30', fogN: 10, fogF: 45, sky: '#8a9ad8', ground: '#2a2a38', hemiI: 0.62, fillCol: '#5a70d0', fillI: 0.42, sunCol: '#b8c8ff', sunI: 1.8, az: -30, el: 30, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#eaeeff', fxTint: '#ffffff', shafts: 0 },
  hallBack: { top: '#000000', hor: '#4a4040', fog: '#5a5050', fogN: 16, fogF: 70, sky: '#fff4e0', ground: '#5a4a38', hemiI: 1.0, fillCol: '#90a0d8', fillI: 0.34, sunCol: '#fff0c8', sunI: 3.4, az: -25, el: 40, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff8ee', fxTint: '#ffffff', shafts: 0 },
  office: { top: '#000000', hor: '#2a2028', fog: '#2a2028', fogN: 8, fogF: 40, sky: '#ffe0b0', ground: '#4a3a30', hemiI: 0.8, fillCol: '#6a70c0', fillI: 0.38, sunCol: '#ffd8a0', sunI: 1.9, az: -40, el: 40, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff0e0', fxTint: '#ffffff', shafts: 0 },
  dock: { top: '#050a1e', hor: '#2a3a6a', fog: '#1a2448', fogN: 10, fogF: 90, sky: '#7a8ad8', ground: '#2a2a40', hemiI: 0.6, fillCol: '#5a70d8', fillI: 0.45, sunCol: '#a8b8ff', sunI: 1.5, az: 40, el: 35, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#e8ecff', fxTint: '#ffffff', shafts: 0 },
  lab: { top: '#000000', hor: '#2a2a30', fog: '#2a2a30', fogN: 8, fogF: 40, sky: '#fff0d8', ground: '#4a4038', hemiI: 0.9, fillCol: '#7a88d0', fillI: 0.36, sunCol: '#fff0d0', sunI: 2.4, az: -30, el: 45, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff4ea', fxTint: '#ffffff', shafts: 0 },
  italy: { top: '#2a6ae0', hor: '#a8d8f8', fog: '#d8ecf8', fogN: 40, fogF: 300, sky: '#a8c8f0', ground: '#7a5a40', hemiI: 0.8, fillCol: '#7d93e6', fillI: 0.34, sunCol: '#fff0c8', sunI: 4.0, az: 40, el: 48, disc: '#fffbe8', discSize: 0.002, clouds: false, stars: 0, cardTint: '#ffffff', fxTint: '#ffffff', shafts: 0 },
};
// premium look: deep shadows (small lift), strong contrast, rich saturation, warm highlights, cool shadows
const SET_GRADE = {
  studio: { look: 'night', over: { satS: 0.96, satH: 0.94, piv: 0.4, exp: 1.12, con: 1.36, sat: 1.3, lift: [0.006, 0.010, 0.014], tS: ['#0a3a4a', 0.22], tH: ['#ffc070', 0.12], bloom: [0.5, 0.7], hal: [0.3, '#ff9a40'], vig: [0.46, 0.42, '#02080c'] } },
  hallDay: { look: 'office', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.08, con: 1.32, sat: 1.22, lift: [0.012, 0.008, 0.014], tS: ['#3a2a6a', 0.18], tH: ['#ffd090', 0.08], bloom: [0.42, 0.78], hal: [0.24, '#ffa050'], vig: [0.32, 0.46, '#2a1420'] } },
  hallDim: { look: 'night', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.14, con: 1.32, sat: 1.1, lift: [0.008, 0.010, 0.020], tS: ['#1a2a7a', 0.26], tH: ['#c0d0ff', 0.08], bloom: [0.48, 0.7], hal: [0.26, '#8090ff'], vig: [0.42, 0.42, '#08081a'] } },
  hallBack: { look: 'office', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.1, con: 1.3, sat: 1.26, lift: [0.012, 0.010, 0.012], tS: ['#3a3a6a', 0.14], tH: ['#ffe0a0', 0.08], bloom: [0.44, 0.76], hal: [0.24, '#ffb060'], vig: [0.28, 0.48, '#2a1a20'] } },
  office: { look: 'office', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.10, con: 1.34, sat: 1.2, lift: [0.012, 0.008, 0.016], tS: ['#3a2a6a', 0.18], tH: ['#ffc888', 0.1], bloom: [0.42, 0.78], hal: [0.26, '#ff9a50'], vig: [0.34, 0.46, '#2a1420'] } },
  dock: { look: 'night', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.16, con: 1.32, sat: 1.18, lift: [0.008, 0.010, 0.022], tS: ['#1a2a8a', 0.26], tH: ['#ffd8a0', 0.12], bloom: [0.52, 0.66], hal: [0.32, '#ffb060'], vig: [0.44, 0.4, '#04040e'] } },
  lab: { look: 'office', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.1, con: 1.32, sat: 1.24, lift: [0.010, 0.010, 0.016], tS: ['#2a3a6a', 0.16], tH: ['#ffe0b0', 0.08], bloom: [0.42, 0.78], hal: [0.24, '#ffb060'], vig: [0.32, 0.46, '#1a1420'] } },
  italy: { look: 'day', over: { satS: 0.95, satH: 0.92, piv: 0.4, lift: [0.01, 0.008, 0.016], exp: 1.02, con: 1.30, sat: 1.3, tS: ['#2a4a8a', 0.14], tH: ['#ffe0b0', 0.08], bloom: [0.4, 0.84], vig: [0.24, 0.5, '#3a2a4a'] } },
};

export function buildFA(ctx) {
  initDoh(ctx); ({ THREE, PT } = H); M = materials();
  const ST = { mood: 'studio', run: 0, runT: 0, syrup: 1, gate: 0, press: 0, pour: 0, fillK: 0, tumble: 0 };
  let sd, hl, of, dk, lb, it;
  const API = makeAPI(ctx, { prefix: 'fa_', origin: FA_ORIGIN, groupOf: GROUP_OF, light: SET_LIGHT, grade: SET_GRADE,
    base: { studio: 'office', hallDay: 'office', hallDim: 'office', hallBack: 'office', office: 'office', dock: 'office', lab: 'office', italy: 'day' },
    practicals: (name, F, W3) => { const fl = 1 + 0.05 * Math.sin(F * 0.7) + 0.03 * Math.sin(F * 1.9);
      if (name === 'studio') return [{ p: W3('studio', [1.2, 1.9, 1.2]), col: '#ffd8a8', I: 5, d: 6 }, { p: W3('studio', [-1.0, 1.6, -0.9]), col: '#40d8f0', I: 5, d: 5 }, { p: W3('studio', [0.9, 1.3, -0.8]), col: '#ff8a20', I: 5, d: 4 }];
      if (name === 'hallDay') return [{ p: W3('hallDay', [-1, 2.9, -1]), col: '#ffd890', I: 4 * fl, d: 9 }, { p: W3('hallDay', [2, 2.9, 2.2]), col: '#ffd890', I: 3.5, d: 9 }, { p: W3('hallDay', [4, 2, -3]), col: '#8a9aff', I: 2.2, d: 8 }];
      if (name === 'hallDim') return [{ p: W3('hallDim', [2, 2.9, -1]), col: '#ffc070', I: 2.6 * fl, d: 6 }, { p: W3('hallDim', [-3, 2.5, -3]), col: '#6a7aff', I: 3.4, d: 9 }, { p: W3('hallDim', [2.8, 1.6, -0.6]), col: '#ffb060', I: 1.6, d: 3 }];
      if (name === 'hallBack') return [{ p: W3('hallBack', [-1, 2.9, -1]), col: '#ffe0a0', I: 4.5, d: 10 }, { p: W3('hallBack', [2, 2.9, 2.2]), col: '#ffe0a0', I: 4, d: 10 }, { p: W3('hallBack', [-4, 2, -3]), col: '#a0b0ff', I: 2, d: 8 }];
      if (name === 'office') return [{ p: W3('office', [-1.48, 1.05, -1.2]), col: '#ffd890', I: 5 * fl, d: 6 }, { p: W3('office', [1.8, 2.6, 1.0]), col: '#ffc890', I: 2.6, d: 8 }, { p: W3('office', [-2.5, 1.9, -2.2]), col: '#8a8aff', I: 2.2, d: 6 }];
      if (name === 'dock') return [{ p: W3('dock', [-4.8, 2.8, 1.6]), col: '#ffc870', I: 5 * fl, d: 8 }, { p: W3('dock', [2.6, 2.8, 1.8]), col: '#ffc870', I: 5, d: 8 }, { p: W3('dock', [0.5, 2.0, -3.5]), col: '#6a8aff', I: 3, d: 9 }];
      if (name === 'lab') return [{ p: W3('lab', [0, 2.5, -0.6]), col: '#fff0c8', I: 4.5, d: 7 }, { p: W3('lab', [-2.5, 1.8, 1]), col: '#8a9aff', I: 2.6, d: 7 }, { p: W3('lab', [1.2, 1.3, 1.4]), col: '#ffc890', I: 3.2, d: 6 }];
      if (name === 'italy') return [{ p: W3('italy', [0, 2.3, -1.2]), col: '#fff0c8', I: 2.5, d: 6 }, { p: W3('italy', [-2.5, 1.6, 1]), col: '#ffd0a0', I: 1.5, d: 6 }];
      return []; },
    tick: (f, cur) => { const T = f / 30;
      if (cur === 'studio' && sd) { tickMotes(sd.dust, f, 0.3); sd.fizz.forEach((b, i) => { const ph = ((T * (0.5 + (i % 4) * 0.12) + i * 0.137) % 1); b.position.set(0.035 * Math.sin(i * 2.4), 0.01 + ph * 0.18, 0.035 * Math.cos(i * 2.4) + 0.012); b.visible = ph < 0.96; }); sd.hero.rotation.y = 0.25 * Math.sin(T * 0.6); }
      if (cur === 'hall' && hl) { tickMotes(hl.dust, f, 0.3); const L = BELT.X1 - BELT.X0 - 0.4; hl.bots.forEach((b, i) => { const x = BELT.X0 + 0.2 + ((i / hl.bots.length * L + ST.runT) % L); b.position.x = x; b.visible = true; b.userData.liq.visible = ST.syrup > 0.15 || x < -2.6; });
        hl.needle.rotation.z = 1.2 - 2.4 * clamp01(ST.syrup); const dim = ST.mood === 'hallDim'; hl.glows.forEach((g, i) => (g.material.opacity = (dim ? (i % 3 ? 0.08 : 0.3) : 0.42) * (0.95 + 0.05 * Math.sin(f * 0.6 + i)))); hl.shafts.forEach((s) => (s.material.opacity = dim ? 0.05 : ST.mood === 'hallBack' ? 0.22 : 0.15)); }
      if (cur === 'office' && of) { tickMotes(of.dust, f, 0.3); of.hands[0].rotation.z = -T * 0.05 - 1; of.hands[1].rotation.z = -T * 0.6; of.lampG.material.opacity = 0.5 + 0.05 * Math.sin(f * 0.8); }
      if (cur === 'dock' && dk) { tickMotes(dk.mist, f, 0.5); dk.boom.rotation.z = (1 - ST.gate) * -1.35; dk.glows.forEach((g, i) => (g.material.opacity = (i === 3 ? 0.25 : 0.5) * (0.92 + 0.08 * Math.sin(f * 0.9 + i * 2)))); }
      if (cur === 'lab' && lb) { tickMotes(lb.dust, f, 0.3); lb.plate.position.y = 1.2 - 0.34 * ST.press; lb.mash.forEach((m, i) => m.scale.set(1 + 0.4 * ST.press, 1 - 0.65 * ST.press, 1 + 0.4 * ST.press)); lb.pour.visible = ST.pour > 0.02 && ST.pour < 0.98;
        lb.fill.scale.y = Math.max(0.01, 0.16 * ST.fillK); lb.fill.position.y = BENCH.Y + 0.08 * ST.fillK; lb.fill.material = ST.fillK > 0.6 ? M.liqB : M.whey; }
      if (cur === 'italy' && it) { tickMotes(it.dust, f, 0.4); const t = ST.tumble; it.tumble.forEach((g, i) => { const k = clamp01(t * 1.6 - i * 0.08); g.visible = t > 0 && k > 0; const a = [-0.6 + (i % 4) * 0.4, 3.0, -1.0 + (i % 2) * 0.3], b = [-2.3 + (i % 3) * 0.2, 0.75, -0.9]; g.position.set(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k * k, a[2] + (b[2] - a[2]) * k); g.rotation.set(k * 6 + i, k * 4, 0); }); } },
    glows: {},
    mood: (name) => { ST.mood = name; },
    apply: (v) => { if (v.syrup != null) API.setSyrup(v.syrup); if (v.gate != null) API.setGate(v.gate); if (v.board != null) API.setBoard(v.board); if (v.press != null) API.setPress(v.press); if (v.stamp != null) API.setStamp(v.stamp); if (v.tumble != null) API.setTumble(v.tumble); if (v.pour != null) API.setPour(v.pour, v.pour); } });
  sd = buildStudio(API.groups.studio); hl = buildHall(API.groups.hall); of = buildOffice(API.groups.office); dk = buildDock(API.groups.dock); lb = buildLab(API.groups.lab); it = buildItaly(API.groups.italy);
  API.parts = { sd, hl, of, dk, lb, it };
  API.setRun = (t) => { ST.runT = t; };           // belt position (metres travelled)
  API.setSyrup = (k) => { ST.syrup = k; };        // tank level 0..1 (gauge; bottles empty below 0.15)
  API.setGate = (k) => { ST.gate = clamp01(k); }; // 0 boom up .. 1 boom down
  API.setStamp = (k) => { dk.stamp.visible = k > 0; if (k > 0) dk.stamp.scale.setScalar(1 + 0.6 * (1 - clamp01(k)) ** 2); };
  API.setBoard = (k) => { of.board.material = M.chalk[Math.max(0, Math.min(2, k | 0))]; };
  API.setPress = (k) => { ST.press = clamp01(k); };
  API.setPour = (k, fillK) => { ST.pour = clamp01(k); ST.fillK = clamp01(fillK); };
  API.setTumble = (k) => { ST.tumble = clamp01(k); };
  API.glows = { studio: sd.glows, hall: hl.glows, office: [of.lampG], dock: dk.glows, lab: [lb.lampG], italy: it.glows };
  API.face = () => { const cam = H.CAM; if (!cam) return; for (const g of API.glows[API.cur] || []) g.quaternion.copy(cam.quaternion); };
  const V = API.V, T0 = PED.TOP;
  API.views = [
    V('studio', [0.1, T0 + 0.32, 1.55], [0, T0 + 0.22, 0], 40, 1.6, [0, T0 + 0.2, 0]), // 0 hook tabletop
    V('hallDay', [1.5, 1.7, 4.4], [-0.5, 1.2, -1.5], 50, 1.2, [0, 1.0, -0.6], { syrup: 1 }), // 1 hall busy
    V('hallDim', [3.6, 1.5, 1.8], [2.8, 1.3, -2.6], 44, 1.4, [2.8, 1.25, -1.6], { syrup: 0 }), // 2 tank gauge empty
    V('office', [0.6, 1.5, 2.6], [-0.6, 1.1, -1.2], 48, 1.2, [-0.6, 1.0, -1.2], { board: 0 }), // 3 office desk
    V('office', [1.4, 1.6, 1.6], [1.8, 1.8, -3], 44, 1.2, [1.8, 1.8, -3], { board: 2 }), // 4 chalkboard
    V('dock', [-0.5, 1.6, 4.6], [0.5, 1.4, -2], 50, 1.0, [0.5, 1.0, 0], { gate: 1, stamp: 1 }), // 5 dock
    V('lab', [0.3, 1.5, 2.4], [0, 1.0, -1], 48, 1.4, [0, 1.0, -0.9], { press: 0.5, pour: 0.5 }), // 6 lab
    V('italy', [0.8, 1.5, 4.2], [0, 1.4, -3], 50, 1.0, [0, 1.0, -1.2], { tumble: 0.5 }), // 7 italy
    V('hallBack', [-1.5, 1.6, 3.6], [0.5, 1.1, -1], 50, 1.2, [0, 1.0, -0.6], { syrup: 1 }), // 8 hall back
  ];
  API.setRun(0); API.setSyrup(1); API.setGate(0); API.setStamp(0); API.setBoard(0); API.setPress(0); API.setPour(0, 0); API.setTumble(0); API.tick(0);
  return API;
}
