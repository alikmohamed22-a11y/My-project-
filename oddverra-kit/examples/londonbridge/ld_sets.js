// ld_sets.js [LD-sets]: sets for "London Bridge is in the Arizona desert" (Oddverra short). Our own stylised designs throughout.
//   thames : London, 1960s: John Rennie's five-arch granite bridge (elliptical arches, voussoir rings, cutwaters, cornice, balustrade,
//            lamp standards) over a moving river, quay walls, Portland-stone and brick blocks on both banks, a generic domed cathedral,
//            a generic 1960s tower, Tower Bridge downstream (z +95: two gothic towers, high walkways, pale-blue chains), a red double-
//            decker and black cabs on the deck (setTraffic), a FOR SALE banner that unrolls over the centre arch (setSale), a sink
//            offset (setSink). Moods 'thamesDay' (bright overcast-blue), 'thamesGold' (sale, late sun), 'thamesBlue' (myth: dusk). origin (-176000,0,0)
//   desert : Lake Havasu, Arizona: the same bridge over the Bridgewater-style channel cut through sand; a sand fill that can be dug out
//            (setDug), channel water that rises (setWater), build progress (setBuild 0..1: abutments + arches drop in), a lattice crane
//            (setCrane), the lake, purple Mohave-style ranges, palms, creosote bushes, low 1970s buildings, a highway with a flatbed
//            truck of numbered blocks (setTruck x) and a LAKE HAVASU CITY road sign, opening-day bunting + balloons (setParty).
//            Moods 'desertDay', 'desertBuild' (hot noon), 'desertGold' (opening / loop).                    origin (-176000,0,3000)
//   office : 1968 office: walnut panels, desk, phone, window onto the lake, a map board, a framed bridge photo, and a giant cheque
//            ($2,460,000) on an easel (setCheque 0..1 slides up) with a SOLD stamp (setSold). Moods 'office', 'officeDusk'. (-180000,0,0)
//   yard   : 1968 stone yard by the river: rows of granite facing blocks on pallets whose painted numbers appear (setNum 0..1),
//            a gantry hoist lifting a block, crates, the London skyline card. Mood 'yard'.                (-180000,0,3000)
//   canal  : a Panama Canal lock: concrete lock walls, a towing locomotive on each wall, mitre gates ahead, jungle hills, and a cargo
//            ship's foredeck stacked with crates stencilled LONDON BRIDGE. Mood 'canal'.                    (-184000,0,0)
// Each set: local frame, camera side +z. Test flag ?vcview=N (main.js; the module is mounted as world.vc).
import { H, TAU, clamp01, sm, SERIF, SANS, cyl, sph, plane, planeUV, mesh, nond, lumpGeo, shapeGeo, txt, grain, glowAt, shaftAt, motes, tickMotes, makeAPI, initDoh } from './doh_kit.js';
import { Kit } from './world.js';

export const LD_ORIGIN = { thames: [-176000, 0, 0], desert: [-176000, 0, 3000], office: [-180000, 0, 0], yard: [-180000, 0, 3000], canal: [-184000, 0, 0] };
const GROUP_OF = { thamesDay: 'thames', thamesGold: 'thames', thamesBlue: 'thames', desertDay: 'desert', desertBuild: 'desert', desertGold: 'desert', office: 'office', officeDusk: 'office', yard: 'yard', canal: 'canal' };
// bridge geometry (set-local; water at y 0, deck top DT, bridge along x, faces at z = +-BW/2)
export const BR = { DT: 4.0, BW: 4.0, X0: -22.5, X1: 22.5, SPANS: [6.0, 6.8, 7.4, 6.8, 6.0], PW: 1.5, AB: 3.0, CH: 13.2 };
let THREE, PT, M;

// ---------------------------------------------------------------- painters
function signTex(lines, o = {}) { return (g, w, h) => { g.fillStyle = o.bg || '#f2e8cc'; g.fillRect(0, 0, w, h); if (!o.flat) PT.modulate(g, w, h, (u, v) => 0.92 + 0.1 * PT.fbm(u, v, 6, 2, 3, 7)); g.strokeStyle = o.rim || '#3a2414'; g.lineWidth = h * 0.06; g.strokeRect(h * 0.04, h * 0.04, w - h * 0.08, h - h * 0.08);
  const sz = o.sizes || lines.map(() => (lines.length === 1 ? 0.5 : 0.28));
  lines.forEach((s, i) => txt(g, s, w / 2, h * (lines.length === 1 ? 0.54 : (0.5 - 0.17 * (lines.length - 1)) + i * 0.34), w * 0.86, h * sz[i], { col: (o.cols || [])[i] || o.col || '#3a2414', font: o.font || SERIF })); }; }
// ashlar granite: courses of blocks, mortar seams, speckle; o.num paints a stencil number on a few blocks
function ashlarTex(o = {}) { return (g, w, h) => { const R = PT.rng(o.seed || 1831), base = o.base || [150, 146, 136], rows = o.rows || 6, rh = h / rows;
  g.fillStyle = o.mortar || '#5a5850'; g.fillRect(0, 0, w, h);
  for (let r = 0; r < rows; r++) { let x = -((r % 2) * w / 8); while (x < w) { const bw = w / 4 * (0.7 + R() * 0.6), k = 0.84 + R() * 0.26, warm = (R() - 0.5) * 14;
    g.fillStyle = `rgb(${(base[0] * k + warm) | 0},${(base[1] * k + warm * 0.6) | 0},${(base[2] * k) | 0})`; g.fillRect(x + 2, r * rh + 2, bw - 4, rh - 4);
    g.fillStyle = 'rgba(255,255,255,0.10)'; g.fillRect(x + 2, r * rh + 2, bw - 4, 3); g.fillStyle = 'rgba(0,0,0,0.16)'; g.fillRect(x + 2, r * rh + rh - 6, bw - 4, 4); x += bw; } }
  grain(g, w, h, 'rgba(30,28,26,1)', w * h / 90, 7, 0.35); grain(g, w, h, 'rgba(255,250,240,1)', w * h / 160, 9, 0.3);
  PT.modulate(g, w, h, (u, v) => 0.9 + 0.16 * PT.fbm(u, v, 3, 3, 3, 21)); }; }
function waterTex(o = {}) { return (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, o.a || '#2a5a7a'); gr.addColorStop(1, o.b || '#1e4a68'); g.fillStyle = gr; g.fillRect(0, 0, w, h); const R = PT.rng(o.seed || 5);
  for (let i = 0; i < 160; i++) { const x = R() * w, y = R() * h, L = 14 + R() * 40; g.strokeStyle = R() < 0.65 ? (o.hi || 'rgba(200,230,255,0.4)') : (o.lo || 'rgba(10,30,50,0.25)'); g.lineWidth = 1.5 + R() * 2.5; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + L / 2, y - 3, x + L, y); g.stroke(); } }; }
function rangeTex(o = {}) { return (g, w, h) => { if (o.sky) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, o.top || '#5a8ae0'); gr.addColorStop(0.72, o.hor || '#f6dcc0'); gr.addColorStop(1, o.hor || '#f6dcc0'); g.fillStyle = gr; g.fillRect(0, 0, w, h); } else g.clearRect(0, 0, w, h);
  const ridge = (y0, amp, col, seed, rough) => { const R2 = PT.rng(seed); g.fillStyle = col; g.beginPath(); g.moveTo(0, h); let y = y0; for (let x = 0; x <= w; x += w / 60) { y += (R2() - 0.5) * amp * rough; y = Math.max(y0 - amp, Math.min(y0 + amp * 0.2, y)); g.lineTo(x, y); } g.lineTo(w, h); g.closePath(); g.fill(); };
  ridge(h * 0.6, h * 0.22, o.far || '#b08ab8', 3, 0.5); ridge(h * 0.7, h * 0.18, o.mid || '#8a5a7a', 9, 0.6); ridge(h * 0.8, h * 0.1, o.near || '#a8644a', 17, 0.7);
  if (!o.sky) { const id = g.getImageData(0, 0, w, h), d = id.data; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; if (d[i + 3] > 0) { const k = 0.88 + 0.2 * PT.fbm(x / w, y / h, 10, 4, 3, 5); d[i] *= k; d[i + 1] *= k; d[i + 2] *= k; } } g.putImageData(id, 0, 0); }
  else PT.modulate(g, w, h, (u, v) => (v > 0.55 ? 0.9 + 0.16 * PT.fbm(u, v, 10, 4, 3, 5) : 1)); }; }
function skylineTex(o = {}) { return (g, w, h) => { g.clearRect(0, 0, w, h); const R = PT.rng(o.seed || 66);
  for (let x = 0; x < w;) { const bw = 30 + R() * 80, bh = h * (0.18 + R() * 0.5); g.fillStyle = o.col || '#6a7088'; g.fillRect(x, h - bh, bw, bh); g.fillStyle = o.win || 'rgba(255,230,170,0.35)'; for (let y = h - bh + 8; y < h - 8; y += 14) for (let xx = x + 6; xx < x + bw - 6; xx += 12) if (R() < 0.45) g.fillRect(xx, y, 5, 7); x += bw + 2; }
  if (o.dome) { const cx = w * 0.62, cy = h * 0.42, r = h * 0.16; g.fillStyle = o.col2 || '#7a8098'; g.fillRect(cx - r * 1.4, cy, r * 2.8, h - cy); g.beginPath(); g.arc(cx, cy, r, Math.PI, 0); g.fill(); g.fillRect(cx - r * 0.12, cy - r * 1.45, r * 0.24, r * 0.5); g.beginPath(); g.arc(cx, cy - r * 1.5, r * 0.14, 0, TAU); g.fill(); } }; }
function bldgTex(o = {}) { return (g, w, h) => { g.fillStyle = o.base || '#d8d0bc'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.9 + 0.14 * PT.fbm(u, v, 4, 4, 3, o.seed || 5)); const nx = o.nx || 4, ny = o.ny || 6;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = (i + 0.22) * w / nx, y = (j + 0.2) * h / ny, ww = w / nx * 0.56, hh = h / ny * 0.6; g.fillStyle = o.frame || '#f4f0e6'; g.fillRect(x - 3, y - 3, ww + 6, hh + 6); g.fillStyle = (i * 7 + j * 3) % 5 === 0 ? (o.lit || '#ffd890') : (o.glass || '#3a4a6a'); g.fillRect(x, y, ww, hh); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fillRect(x, y, ww * 0.3, hh); } }; }
function busTex(g, w, h) { g.fillStyle = '#c8202a'; g.fillRect(0, 0, w, h); for (const y of [0.14, 0.56]) for (let i = 0; i < 6; i++) { g.fillStyle = '#f4ecd8'; g.fillRect(w * (0.06 + i * 0.15) - 3, h * y - 3, w * 0.12 + 6, h * 0.26 + 6); g.fillStyle = '#2a3448'; g.fillRect(w * (0.06 + i * 0.15), h * y, w * 0.12, h * 0.26); g.fillStyle = 'rgba(255,255,255,0.3)'; g.fillRect(w * (0.06 + i * 0.15), h * y, w * 0.03, h * 0.26); }
  g.fillStyle = '#f2c040'; g.fillRect(0, h * 0.47, w, h * 0.04); }
function chequeTex(g, w, h) { g.fillStyle = '#f6f2e0'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.95 + 0.06 * Math.sin(u * 60 + v * 20)); g.strokeStyle = '#2a5a4a'; g.lineWidth = 10; g.strokeRect(14, 14, w - 28, h - 28);
  g.fillStyle = '#dfeee4'; g.fillRect(30, 30, w - 60, h * 0.16); txt(g, 'BANK DRAFT  ·  1968', w * 0.5, h * 0.155, w * 0.8, h * 0.09, { col: '#2a5a4a', font: SANS });
  txt(g, 'PAY TO: THE CITY OF LONDON', w * 0.42, h * 0.38, w * 0.7, h * 0.08, { col: '#2a2a3a', font: SERIF }); g.fillStyle = '#2a2a3a'; g.fillRect(w * 0.06, h * 0.44, w * 0.62, 3);
  g.fillStyle = '#ffffff'; g.fillRect(w * 0.66, h * 0.5, w * 0.3, h * 0.2); g.strokeStyle = '#2a5a4a'; g.lineWidth = 5; g.strokeRect(w * 0.66, h * 0.5, w * 0.3, h * 0.2);
  txt(g, '$2,460,000', w * 0.81, h * 0.6, w * 0.27, h * 0.13, { col: '#b81e2a', font: SANS }); txt(g, 'FOR: ONE BRIDGE (USED)', w * 0.33, h * 0.62, w * 0.56, h * 0.08, { col: '#2a2a3a', font: SERIF, italic: true });
  g.strokeStyle = '#1a2a6a'; g.lineWidth = 5; g.beginPath(); g.moveTo(w * 0.6, h * 0.86); for (let i = 0; i < 9; i++) g.quadraticCurveTo(w * (0.62 + i * 0.035), h * (0.76 + (i % 2) * 0.14), w * (0.64 + i * 0.035), h * 0.84); g.stroke(); g.fillStyle = '#2a2a3a'; g.fillRect(w * 0.58, h * 0.9, w * 0.36, 3); }
function mapTex(g, w, h) { g.fillStyle = '#f2e6c8'; g.fillRect(0, 0, w, h); g.fillStyle = '#4a9ad8'; g.beginPath(); g.moveTo(w * 0.35, 0); g.bezierCurveTo(w * 0.2, h * 0.3, w * 0.55, h * 0.5, w * 0.3, h); g.lineTo(w * 0.55, h); g.bezierCurveTo(w * 0.75, h * 0.5, w * 0.45, h * 0.3, w * 0.6, 0); g.fill();
  g.fillStyle = '#e8c890'; g.beginPath(); g.ellipse(w * 0.62, h * 0.46, w * 0.12, h * 0.08, 0.3, 0, TAU); g.fill(); g.strokeStyle = '#c8322a'; g.lineWidth = 6; g.beginPath(); g.moveTo(w * 0.56, h * 0.5); g.lineTo(w * 0.7, h * 0.44); g.stroke();
  g.strokeStyle = 'rgba(80,60,40,0.4)'; g.lineWidth = 2; for (let x = 0; x < w; x += 40) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } txt(g, 'LAKE HAVASU', w * 0.5, h * 0.08, w * 0.8, h * 0.08, { col: '#3a2414', font: SERIF }); txt(g, 'ARIZONA', w * 0.82, h * 0.9, w * 0.3, h * 0.05, { col: '#3a2414', font: SANS }); }
function photoTex(g, w, h) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#9ab0c8'); gr.addColorStop(1, '#c8c0b0'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#5a6a7a'; g.fillRect(0, h * 0.66, w, h * 0.34);
  g.fillStyle = '#8a867a'; g.fillRect(0, h * 0.4, w, h * 0.3); g.fillStyle = '#4a5a6a'; for (let i = 0; i < 5; i++) { const cx = w * (0.12 + i * 0.19), a = w * 0.075; g.beginPath(); g.ellipse(cx, h * 0.7, a, h * 0.2, 0, Math.PI, 0); g.fill(); }
  g.fillStyle = '#6a665e'; for (let x = 6; x < w; x += 14) g.fillRect(x, h * 0.34, 6, h * 0.06); g.fillRect(0, h * 0.33, w, h * 0.02); PT.modulate(g, w, h, (u, v) => 0.9 + 0.1 * PT.fbm(u, v, 5, 5, 2, 3)); }
function crateTex(lines) { return (g, w, h) => { PT.planks(g, w, h, { base: '#b08a5a', n: 5, seed: 17 }); g.strokeStyle = '#5a3a1e'; g.lineWidth = 12; g.strokeRect(6, 6, w - 12, h - 12); g.beginPath(); g.moveTo(6, 6); g.lineTo(w - 6, h - 6); g.stroke();
  g.fillStyle = 'rgba(240,226,190,0.85)'; g.fillRect(w * 0.1, h * 0.3, w * 0.8, h * 0.4); lines.forEach((s, i) => txt(g, s, w / 2, h * (0.42 + i * 0.16), w * 0.74, h * 0.13, { col: i ? '#2a2a3a' : '#a81e1e', font: SANS })); }; }
// a granite facing block's front: stone + painted span-row-position number (e.g. 3-12-7)
function blockTex(num) { return (g, w, h) => { ashlarTex({ rows: 1, seed: num.length * 7 + num.charCodeAt(0) })(g, w, h); if (!num) return; g.save(); g.globalAlpha = 0.92; txt(g, num, w * 0.5, h * 0.55, w * 0.7, h * 0.42, { col: '#f4f0e8', font: SANS, stroke: 'rgba(160,20,20,0.9)', sw: 6 }); g.restore(); }; }

function materials() { const { toon, mkTex: T } = H, C = H.M, m = { ...C }, vc = C.vc, em = C.em;
  m.plaster = vc({ map: T(256, 256, (g, w, h) => PT.stone(g, w, h, { base: '#efe6d2' })) });
  m.granite = toon({ map: T(512, 512, ashlarTex({}), [1 / 2.4, 1 / 1.4]), emissive: 0x15140f }); m.graniteW = toon({ map: T(512, 512, ashlarTex({ base: [178, 168, 150], seed: 7 }), [1 / 2.4, 1 / 1.4]), emissive: 0x1e1a12 });
  m.ring = toon({ map: T(256, 256, ashlarTex({ base: [176, 172, 160], rows: 3, seed: 3 }), [1 / 1.2, 1 / 1.2]), emissive: 0x1a1812 }); m.stoneV = vc({ emissive: 0x12110c });
  m.road = toon({ map: T(256, 256, (g, w, h) => { g.fillStyle = '#4a4a50'; g.fillRect(0, 0, w, h); grain(g, w, h, 'rgba(200,200,210,1)', 900, 3, 0.25); }, [6, 1]) });
  m.water = toon({ map: T(512, 512, waterTex({}), [6, 6]), emissive: 0x08202e }); m.waterD = toon({ map: T(512, 512, waterTex({ a: '#1e7ab8', b: '#155e9a', hi: 'rgba(230,250,255,0.5)', seed: 9 }), [3, 3]), emissive: 0x062a48 });
  m.waterC = toon({ map: T(512, 512, waterTex({ a: '#3a7a6a', b: '#2a6a5a', hi: 'rgba(220,255,240,0.5)', seed: 11 }), [4, 4]), emissive: 0x08281e });
  m.quay = toon({ map: T(512, 512, ashlarTex({ base: [130, 124, 112], rows: 8, seed: 11 }), [1 / 4, 1 / 3]), emissive: 0x0e0d0a });
  m.pave = vc({ map: T(256, 256, (g, w, h) => PT.stone(g, w, h, { base: '#a8a498', n: 6 })) });
  m.bldgP = toon({ map: T(256, 512, bldgTex({ base: '#e2dac6', seed: 3 }), [1, 1]), emissive: 0x1a1812 }); m.bldgB = toon({ map: T(256, 512, bldgTex({ base: '#9a5a44', frame: '#efe6d2', seed: 8 }), [1, 1]), emissive: 0x180e0a });
  m.bldg60 = toon({ map: T(256, 512, bldgTex({ base: '#c8ccd4', frame: '#8a909c', glass: '#4a5a7a', nx: 6, ny: 14, seed: 12 }), [1, 1]), emissive: 0x121418 });
  m.bldgD = toon({ map: T(256, 256, bldgTex({ base: '#efe2c8', frame: '#c88a5a', glass: '#4a6a8a', nx: 4, ny: 2, seed: 15 }), [1, 1]), emissive: 0x201a12 });
  m.sky1 = new THREE.MeshBasicMaterial({ map: T(2048, 512, skylineTex({ dome: 1 })), transparent: true, fog: false, depthWrite: false }); m.sky1.color.setScalar(0.95);
  m.bus = em(T(512, 256, busTex), 0x300808); m.paint = vc(); m.blueSteel = vc({ emissive: 0x0a1a2a }); m.lampG = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xfff0c8).multiplyScalar(1.4), fog: false });
  m.sale = em(T(1024, 400, signTex(['FOR SALE', 'LONDON BRIDGE · APPLY CITY OF LONDON'], { bg: '#f6f0e0', cols: ['#c81e2a', '#2a2a3a'], rim: '#c81e2a', font: SANS, sizes: [0.42, 0.13] })), 0x403020); m.sale.side = THREE.DoubleSide;
  m.sand = toon({ map: T(512, 512, (g, w, h) => PT.dirt(g, w, h, { base: '#e6cc9c' }), [1 / 6, 1 / 6]), emissive: 0x1a120a }); m.sandW = toon({ map: T(512, 512, (g, w, h) => PT.dirt(g, w, h, { base: '#b8946a' }), [1 / 4, 1 / 4]), emissive: 0x120a06 });
  m.rock = vc({ map: T(256, 256, (g, w, h) => PT.stone(g, w, h, { base: '#a86a4a', n: 5 })), emissive: 0x100604 });
  m.range = new THREE.MeshBasicMaterial({ map: T(2048, 512, rangeTex({ far: '#c8a0c0', mid: '#a8708a', near: '#c07a58' })), fog: false, transparent: true, depthWrite: false }); m.range.color.setScalar(0.96);
  m.rangeG = new THREE.MeshBasicMaterial({ map: T(2048, 512, rangeTex({ far: '#a87ab0', mid: '#7a4a78', near: '#9a4a46' })), fog: false, transparent: true, depthWrite: false }); m.rangeG.color.setScalar(0.96);
  m.leaf = vc(); m.bark = vc({ map: T(128, 256, (g, w, h) => PT.bark(g, w, h, {})) });
  m.havasu = em(T(1024, 360, signTex(['LAKE HAVASU CITY', 'ARIZONA'], { bg: '#1e6a3a', cols: ['#f6f6ee', '#f6f6ee'], rim: '#f6f6ee', font: SANS, flat: 1, sizes: [0.34, 0.2] })), 0x103018); m.havasu.emissiveIntensity = 0.9;
  m.crate = em(T(256, 256, crateTex(['LONDON BRIDGE', 'FRAGILE'])), 0x201810); m.crate2 = em(T(256, 256, crateTex(['LONDON BRIDGE', 'LONG BEACH, CALIF.'])), 0x201810);
  m.crane = vc({ emissive: 0x2a1a04 }); m.truck = vc({ emissive: 0x0a0a10 });
  m.flagR = vc({ emissive: 0x300808, side: THREE.DoubleSide }); m.balloon = vc({ emissive: 0x201010 });
  m.panel = vc({ map: T(512, 512, (g, w, h) => PT.planks(g, w, h, { base: '#6a3e22', n: 6, seed: 41 })) }); m.carpet = vc({ map: T(256, 256, (g, w, h) => PT.fabric(g, w, h, { base: '#2a5a4a', seed: 7 })) });
  m.desk = vc({ map: T(512, 512, (g, w, h) => PT.planks(g, w, h, { base: '#5a3018', n: 4, seed: 9 })) }); m.cheque = em(T(1024, 460, chequeTex), 0x403a30); m.cheque.emissiveIntensity = 0.9;
  m.map = em(T(512, 512, mapTex), 0x302818); m.photo = em(T(512, 320, photoTex), 0x202020);
  m.winD = new THREE.MeshBasicMaterial({ map: T(1024, 512, rangeTex({ sky: 1, top: '#4a8ae0', hor: '#f8e0c0' })), fog: false }); m.winD.color.setScalar(0.92);
  m.winDusk = new THREE.MeshBasicMaterial({ map: T(1024, 512, rangeTex({ sky: 1, top: '#2a2a78', hor: '#ff9a6a', far: '#7a4a8a', mid: '#4a2a5a', near: '#6a2a3a' })), fog: false }); m.winDusk.color.setScalar(0.92);
  m.sold = em(T(512, 220, signTex(['SOLD!'], { bg: 'rgba(0,0,0,0)', col: '#d81e2a', rim: '#d81e2a', font: SANS, flat: 1 })), 0x400808); m.sold.transparent = true;
  m.concrete = vc({ map: T(256, 256, (g, w, h) => PT.stone(g, w, h, { base: '#b8b4a8', n: 4 })), emissive: 0x0e0e0c });
  m.blocks = []; for (const n of ['', '1-04-2', '2-11-6', '3-12-7', '4-03-9', '5-08-1', '2-06-3', '3-01-5', '1-09-8']) m.blocks.push(em(T(256, 160, blockTex(n)), 0x1a1814));
  m.jungle = new THREE.MeshBasicMaterial({ map: T(2048, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#4a8ae0'); gr.addColorStop(0.7, '#e8f0f0'); g.fillStyle = gr; g.fillRect(0, 0, w, h); const R = PT.rng(21);
    for (const [y0, col] of [[0.55, '#4a8a5a'], [0.68, '#2e6a3e'], [0.8, '#1e5030']]) { g.fillStyle = col; for (let x = 0; x < w; x += 18) { const r = 30 + R() * 50; g.beginPath(); g.arc(x, h * y0 + Math.sin(x * 0.004 + y0 * 9) * h * 0.08, r, 0, TAU); g.fill(); } g.fillRect(0, h * y0 + h * 0.05, w, h); } }), fog: false });
  m.hull = vc({ emissive: 0x08080c }); m.deck = vc({ map: T(512, 512, (g, w, h) => PT.planks(g, w, h, { base: '#8a5a3a', n: 10, seed: 23 })) });
  return m; }

// ---------------------------------------------------------------- the bridge (shared by thames + desert)
// modules: [abutL, arch0..arch4, abutR]; each a group so the desert build can drop them in. Pier centre lines split the arches.
function archLayout() { const xs = []; let x = BR.X0 + BR.AB; BR.SPANS.forEach((s, i) => { xs.push([x, x + s]); x += s + BR.PW; }); return xs; }
function faceGeo(xa, xb, hole, depth, bottom = -1.8) { const s = new THREE.Shape(); s.moveTo(xa, bottom); s.lineTo(xb, bottom); s.lineTo(xb, BR.DT - 0.35); s.lineTo(xa, BR.DT - 0.35); s.closePath();
  if (hole) { const [c, a, b, y0] = hole, p = new THREE.Path(); p.moveTo(c - a, bottom + 0.1); p.lineTo(c - a, y0); p.absellipse(c, y0, a, b, Math.PI, 0, true); p.lineTo(c + a, bottom + 0.1); p.closePath(); s.holes.push(p); }
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 28 }); g.translate(0, 0, -depth / 2); return g; }
function ringGeo(c, a, b, y0, t) { const s = new THREE.Shape(); s.absellipse(c, y0, a + t, b + t, Math.PI, 0, true); s.lineTo(c + a, y0); s.absellipse(c, y0, a, b, 0, Math.PI, false); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: 0.16, bevelEnabled: false, curveSegments: 28 }); return g; }
function buildBridge(root, o = {}) { const mods = [], L = archLayout(), W = BR.BW, DT = BR.DT, R = PT.rng(1831);
  const segs = [[BR.X0, L[0][0] - 0.0, null]]; L.forEach(([a, b], i) => { const xa = i === 0 ? a : a - BR.PW / 2, xb = i === L.length - 1 ? b : b + BR.PW / 2; segs.push([xa, xb, [(a + b) / 2, (b - a) / 2, (b - a) * 0.36, 0.3]]); }); segs.push([L[L.length - 1][1], BR.X1, null]);
  segs.forEach(([xa, xb, hole], i) => { const grp = new THREE.Group(); root.add(grp); const K = new Kit();
    const fm = mesh(grp, faceGeo(xa, xb, hole, W), o.warm ? M.graniteW : M.granite, 0, 0, 0, 0, 0, 0, true);
    if (hole) { const [c, a, b, y0] = hole; for (const z of [W / 2, -W / 2 - 0.16]) mesh(grp, ringGeo(c, a, b, y0, 0.42), M.ring, 0, 0, z, 0, 0, 0, true);
      // keystone
      for (const s of [1, -1]) K.box(M.stoneV, c - 0.22, c + 0.22, y0 + b - 0.05, y0 + b + 0.6, s > 0 ? W / 2 - 0.02 : -W / 2 - 0.22, s > 0 ? W / 2 + 0.22 : -W / 2 + 0.02, 0xc8c2b2, 0.03); }
    // cutwaters on the pier ends (each module owns its right-hand pier)
    if (hole && i < segs.length - 2) { const px = xb; for (const s of [1, -1]) { K.put(M.stoneV, cyl(BR.PW * 0.6, BR.PW * 0.6, 2.6, 3), px, -0.5, s * (W / 2 + 0.25), 0, s > 0 ? 0 : Math.PI, 0, 1, 1, 0.75, 0x9a968a); K.put(M.stoneV, new THREE.ConeGeometry(BR.PW * 0.6, 0.8, 3), px, 1.2, s * (W / 2 + 0.25), 0, s > 0 ? 0 : Math.PI, 0, 1, 1, 0.75, 0xa8a496); } }
    // cornice, parapet plinth, balusters, handrail, road + kerbs
    for (const s of [1, -1]) { K.box(M.stoneV, xa, xb, DT - 0.4, DT - 0.12, s > 0 ? W / 2 - 0.05 : -W / 2 - 0.25, s > 0 ? W / 2 + 0.25 : -W / 2 + 0.05, 0xb8b2a2, 0.03);
      K.box(M.stoneV, xa, xb, DT - 0.12, DT + 0.12, s > 0 ? W / 2 - 0.28 : -W / 2, s > 0 ? W / 2 : -W / 2 + 0.28, 0xaaa496, 0.02);
      for (let x = xa + 0.14; x < xb - 0.05; x += 0.27) K.put(M.stoneV, cyl(0.07, 0.085, 0.62, 8), x, DT + 0.43, s * (W / 2 - 0.14), 0, 0, 0, 1, 1, 1, 0xbab4a4);
      K.box(M.stoneV, xa, xb, DT + 0.74, DT + 0.9, s > 0 ? W / 2 - 0.3 : -W / 2 - 0.02, s > 0 ? W / 2 + 0.02 : -W / 2 + 0.3, 0xc4beae, 0.03); }
    K.box(M.road, xa, xb, DT - 0.14, DT - 0.02, -W / 2 + 0.75, W / 2 - 0.75, 0xffffff, 0.005); for (const s of [1, -1]) K.box(M.pave, xa, xb, DT - 0.14, DT + 0.04, s > 0 ? W / 2 - 0.75 : -W / 2 + 0.28, s > 0 ? W / 2 - 0.28 : -W / 2 + 0.75, 0xd0ccc0, 0.01);
    // lamp standards on the pier lines
    if (hole && i < segs.length - 2) for (const s of [1, -1]) { const x = xb, z = s * (W / 2 - 0.14); K.beam(M.paint, [x, DT + 0.9, z], [x, DT + 2.3, z], 0.05, 0x2a3a34, true, 8); K.put(M.paint, cyl(0.12, 0.08, 0.1, 8), x, DT + 2.32, z, 0, 0, 0, 1, 1, 1, 0x2a3a34); K.put(M.paint, cyl(0.09, 0.13, 0.28, 6), x, DT + 2.5, z, 0, 0, 0, 1, 1, 1, 0x2a3a34); K.put(M.lampG, sph(0.08, 8, 6), x, DT + 2.5, z, 0, 0, 0); }
    K.build(grp); mods.push(grp); });
  return { mods }; }

// ---------------------------------------------------------------- small shared props
function palm(K, x, z, s, R) { const top = [x + (R() - 0.5) * 0.8 * s, 5.2 * s, z + (R() - 0.5) * 0.8 * s]; K.beam(M.bark, [x, 0, z], top, 0.18 * s, 0x8a6a4a, true, 7);
  for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + R() * 0.3; K.put(M.leaf, sph(1, 8, 4), top[0] + Math.cos(a) * 1.1 * s, top[1] - 0.25 * s, top[2] + Math.sin(a) * 1.1 * s, 0, -a, 0.45, 1.5 * s, 0.08 * s, 0.32 * s, [0x3a7a3a, 0x4a8a3e, 0x2e6a34][i % 3]); } }
function bush(K, x, z, s, R, c = 0x7a8a4a) { for (let i = 0; i < 3; i++) K.put(M.leaf, lumpGeo(i + ((x * 7) | 0), 1, 0.35), x + (R() - 0.5) * 0.5 * s, 0.3 * s, z + (R() - 0.5) * 0.5 * s, 0, R() * 6, 0, 0.5 * s, 0.35 * s, 0.5 * s, c); }
function cab(K, x, z, ry, c = 0x1a1a20) { K.at(x, 0, z, ry, () => { K.box(M.paint, -0.9, 0.9, 0.18, 0.75, -0.42, 0.42, c, 0.12); K.box(M.paint, -0.45, 0.55, 0.75, 1.25, -0.4, 0.4, c, 0.12); K.box(M.paint, -0.4, 0.5, 0.85, 1.15, -0.41, 0.41, 0x4a5a7a, 0.04);
  for (const [wx, wz] of [[-0.6, 0.42], [0.6, 0.42], [-0.6, -0.42], [0.6, -0.42]]) K.put(M.paint, cyl(0.2, 0.2, 0.12, 12), wx, 0.2, wz, Math.PI / 2, 0, 0, 1, 1, 1, 0x141416); K.put(M.lampG, sph(0.07, 6, 4), 0.9, 0.55, 0.28, 0, 0, 0); K.put(M.lampG, sph(0.07, 6, 4), 0.9, 0.55, -0.28, 0, 0, 0); }); }

// ================================================================= THAMES
function buildThames(root) { const R = PT.rng(1960), K = new Kit(), DT = BR.DT;
  const water = mesh(root, planeUV(240, 500, 1, 1), M.water, 0, 0, 0, -Math.PI / 2, 0, 0, false); water.receiveShadow = true;
  const bridge = new THREE.Group(); root.add(bridge); const br = buildBridge(bridge, {});
  // quay walls + embankment pavement on both banks (x beyond the abutments)
  for (const s of [-1, 1]) { K.box(M.quay, s > 0 ? 22.5 : -140, s > 0 ? 140 : -22.5, -1, DT, -250, 250, 0xffffff, 0.02); K.box(M.pave, s > 0 ? 22.5 : -140, s > 0 ? 140 : -22.5, DT, DT + 0.05, -250, 250, 0xffffff, 0.01);
    for (let z = -60; z <= 110; z += 7) { K.beam(M.paint, [s * 23.2, DT, z], [s * 23.2, DT + 2.0, z], 0.05, 0x2a3a34, true, 6); K.put(M.lampG, sph(0.1, 6, 4), s * 23.2, DT + 2.1, z, 0, 0, 0); } }
  // bank buildings (Portland stone / brick / one 1960s tower), along both banks, set back from the quay
  const bl = (x0, x1, z0, z1, h, mat, c = 0xffffff) => { K.box(mat, x0, x1, DT, DT + h, z0, z1, c, 0.05); K.box(M.stoneV, x0 - 0.1, x1 + 0.1, DT + h, DT + h + 0.3, z0 - 0.1, z1 + 0.1, 0x8a8a8a, 0.03); };
  for (const s of [-1, 1]) for (let z = -80; z < 120; z += 9 + R() * 5) { const x0 = s * (27 + R() * 3), d = 6 + R() * 5, h = 7 + R() * 11; bl(Math.min(x0, x0 + s * d), Math.max(x0, x0 + s * d), z, z + 7 + R() * 2, h, R() < 0.55 ? M.bldgP : M.bldgB); }
  bl(-48, -38, -40, -30, 34, M.bldg60); bl(36, 44, 30, 38, 26, M.bldg60);
  // generic domed cathedral on the north bank (left, upstream)
  K.at(-46, DT, -20, 0, () => { K.box(M.graniteW, -6, 6, 0, 10, -9, 9, 0xe8e0cc, 0.1); K.put(M.stoneV, cyl(4.2, 4.6, 4, 24), 0, 12, 0, 0, 0, 0, 1, 1, 1, 0xe8e0cc); K.put(M.stoneV, sph(4.3, 24, 12), 0, 14, 0, 0, 0, 0, 1, 1.1, 1, 0x9aa8a8);
    K.put(M.stoneV, cyl(0.6, 0.8, 3, 10), 0, 19.6, 0, 0, 0, 0, 1, 1, 1, 0xe8e0cc); K.put(M.brass, sph(0.5, 10, 8), 0, 21.6, 0, 0, 0, 0, 1, 1, 1, 0xe8c050); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; K.beam(M.stoneV, [Math.cos(a) * 4.4, 10, Math.sin(a) * 4.4], [Math.cos(a) * 4.4, 13.8, Math.sin(a) * 4.4], 0.22, 0xf2ead8, true, 6); } });
  // Tower Bridge downstream (camera side, z +95): two gothic towers on piers, high walkways, bascule deck, side spans with pale-blue chains
  K.at(0, 0, 95, 0, () => { for (const s of [-1, 1]) { const x = s * 8; K.box(M.quay, x - 3.4, x + 3.4, -1, 3, -3.4, 3.4, 0xffffff, 0.05); K.box(M.graniteW, x - 2.4, x + 2.4, 3, 22, -2.6, 2.6, 0xe8e0d0, 0.05);
      for (const [dx, dz] of [[-2.2, -2.4], [2.2, -2.4], [-2.2, 2.4], [2.2, 2.4]]) { K.put(M.stoneV, cyl(0.5, 0.5, 21, 8), x + dx, 12.5, dz, 0, 0, 0, 1, 1, 1, 0xe8e0d0); K.put(M.blueSteel, new THREE.ConeGeometry(0.62, 2.6, 8), x + dx, 24.3, dz, 0, 0, 0, 1, 1, 1, 0x5a6a7a); }
      K.put(M.blueSteel, new THREE.ConeGeometry(2.0, 4.2, 4), x, 24.1, 0, 0, Math.PI / 4, 0, 1, 1, 1, 0x5a6a7a); for (const y of [8, 13, 18]) for (const dz of [-2.62, 2.62]) K.box(M.paint, x - 0.9, x + 0.9, y, y + 2.2, dz - 0.02, dz + 0.02, 0x2a3448, 0.02);
      // side span chains to the bank
      K.beam(M.blueSteel, [x + s * 2.4, 19, 2.2], [s * 24, 6, 2.2], 0.35, 0x8ac0e0); K.beam(M.blueSteel, [x + s * 2.4, 19, -2.2], [s * 24, 6, -2.2], 0.35, 0x8ac0e0); K.box(M.paint, Math.min(x + s * 2.4, s * 24), Math.max(x + s * 2.4, s * 24), DT - 0.3, DT, -2.4, 2.4, 0x8ac0e0, 0.02); }
    for (const y of [19.5, 21.2]) K.box(M.blueSteel, -5.6, 5.6, y - 0.5, y + 0.5, -1.8, 1.8, 0x8ac0e0, 0.04); for (let x = -5.2; x < 5.5; x += 0.8) K.beam(M.blueSteel, [x, 19, 1.8], [x + 0.8, 21.7, 1.8], 0.08, 0x8ac0e0);
    K.box(M.paint, -5.6, 5.6, DT - 0.3, DT, -2.4, 2.4, 0x8ac0e0, 0.02); });
  // red double-decker + two cabs on the deck (moved by setTraffic)
  const bus = new THREE.Group(); bridge.add(bus); { const KB = new Kit(); KB.box(M.paint, -2.0, 2.0, 0.25, 0.55, -0.62, 0.62, 0x2a1a1a, 0.05); for (const wx of [-1.4, 1.3]) for (const wz of [0.6, -0.6]) KB.put(M.paint, cyl(0.32, 0.32, 0.2, 14), wx, 0.34, wz, Math.PI / 2, 0, 0, 1, 1, 1, 0x141416); KB.build(bus); mesh(bus, new THREE.BoxGeometry(4.0, 2.2, 1.24), M.bus, 0, 1.55, 0, 0, 0, 0, true); }
  const cabs = new THREE.Group(); bridge.add(cabs); { const KC = new Kit(); cab(KC, 0, 0, 0); cab(KC, -6, -1.1, Math.PI, 0x2a2a34); KC.build(cabs); }
  K.build(root);
  const sky = mesh(root, plane(900, 120), M.sky1, 0, DT + 40, -300, 0, 0, 0, false); nond(sky); const sky2 = mesh(root, plane(900, 120), M.sky1, 0, DT + 40, 330, 0, Math.PI, 0, false); nond(sky2);
  const sale = mesh(root, plane(6.4, 2.5), M.sale, 0, DT - 0.35, BR.BW / 2 + 0.32, 0, 0, 0, false); sale.visible = false;
  return { water, bridge, br, bus, cabs, sale };
}

// ================================================================= DESERT
function buildDesert(root) { const R = PT.rng(1971), K = new Kit(), DT = BR.DT, CH = BR.CH, ZL = -70;
  // ground both sides of the channel, channel bed + walls, the lake beyond
  for (const s of [-1, 1]) { const g = mesh(root, planeUV(400, 500, 400 / 6, 500 / 6), M.sand, s * (CH + 200), 0, ZL + 250, -Math.PI / 2, 0, 0, false); g.receiveShadow = true; K.box(M.rock, s > 0 ? CH : -CH - 0.6, s > 0 ? CH + 0.6 : -CH, -1.8, 0.05, ZL, 260, 0xc89a7a, 0.08); }
  mesh(root, planeUV(2 * CH, 330, 2 * CH / 4, 330 / 4), M.sandW, 0, -1.75, ZL + 165, -Math.PI / 2, 0, 0, false).receiveShadow = true;
  const lake = mesh(root, planeUV(1600, 700, 60, 26), M.waterD, 0, -0.18, ZL - 350, -Math.PI / 2, 0, 0, false); lake.receiveShadow = true;
  const fg = new THREE.BoxGeometry(2 * CH, 1.8, 330); { const uv = fg.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 2 * CH / 6, uv.getY(i) * 330 / 6); } const fill = mesh(root, fg, M.sand, 0, -0.9, ZL + 165, 0, 0, 0, true);
  const chan = mesh(root, planeUV(2 * CH, 330, 1, 14), M.waterD, 0, -0.18, ZL + 165, -Math.PI / 2, 0, 0, false); chan.receiveShadow = true;
  const bridge = new THREE.Group(); bridge.position.y = -1.6 + 1.6; root.add(bridge); const br = buildBridge(bridge, { warm: 1 });
  // approach ramps / plazas at both ends
  for (const s of [-1, 1]) { K.box(M.sand, s > 0 ? 22.5 : -60, s > 0 ? 60 : -22.5, 0, DT - 0.14, -6, 6, 0xe0b880, 0.2); K.box(M.road, s > 0 ? 22.5 : -60, s > 0 ? 60 : -22.5, DT - 0.14, DT - 0.02, -1.25, 1.25, 0xffffff, 0.01); }
  // palms, creosote, low buildings, a highway along z +60 with a sign
  for (let i = 0; i < 26; i++) { const s = i % 2 ? 1 : -1, x = s * (16 + R() * 40), z = -30 + R() * 80; if (Math.abs(z) < 8 && Math.abs(x) < 44) continue; palm(K, x, z, 0.9 + R() * 0.5, R); }
  for (let i = 0; i < 140; i++) { const x = (R() - 0.5) * 260, z = -60 + R() * 220; if (Math.abs(x) < CH + 1.5) continue; bush(K, x, z, 0.7 + R() * 0.8, R, [0x7a8a4a, 0x6a7a42, 0x8a9a5a][i % 3]); }
  for (const [x, z, w, d, h] of [[-52, -18, 12, 8, 4.5], [-70, 6, 9, 7, 3.6], [48, -24, 14, 9, 5], [66, 2, 10, 8, 3.4], [-36, 30, 8, 6, 3.2], [40, 34, 9, 7, 3.4]]) { K.box(M.bldgD, x - w / 2, x + w / 2, 0, h, z - d / 2, z + d / 2, 0xffffff, 0.08); K.box(M.paint, x - w / 2 - 0.3, x + w / 2 + 0.3, h, h + 0.3, z - d / 2 - 0.3, z + d / 2 + 0.3, 0xc8643a, 0.05); }
  K.box(M.road, -260, 260, 0.01, 0.06, 57, 63, 0xffffff, 0.005); for (let x = -250; x < 250; x += 6) K.box(M.paint, x, x + 3, 0.06, 0.07, 59.9, 60.1, 0xf2d040, 0.002);
  K.beam(M.paint, [-5.9, 0, 55.5], [-5.9, 5.2, 55.5], 0.08, 0x9aa0a8, true); K.beam(M.paint, [-1.7, 0, 55.5], [-1.7, 5.2, 55.5], 0.08, 0x9aa0a8, true);
  // lattice crane (build shot) on the right bank
  const crane = new THREE.Group(); root.add(crane); { const KC = new Kit(), x = 17.5, z = -7.5, H2 = 16; for (const [dx, dz] of [[-0.6, -0.6], [0.6, -0.6], [-0.6, 0.6], [0.6, 0.6]]) KC.beam(M.crane, [x + dx, 0, z + dz], [x + dx, H2, z + dz], 0.12, 0xf0b020);
    for (let y = 0; y < H2; y += 1.2) for (const [a, b] of [[[-0.6, -0.6], [0.6, 0.6]], [[0.6, -0.6], [-0.6, 0.6]]]) KC.beam(M.crane, [x + a[0], y, z + a[1]], [x + b[0], y + 1.2, z + b[1]], 0.05, 0xf0b020);
    KC.box(M.crane, x - 14, x + 4, H2, H2 + 0.8, z - 0.4, z + 0.4, 0xf0b020, 0.05); KC.box(M.crane, x + 2.5, x + 4.5, H2 - 1.4, H2, z - 0.8, z + 0.8, 0x6a6a72, 0.05); KC.box(M.crane, x - 1, x + 1, H2 + 0.8, H2 + 2.0, z - 0.6, z + 0.6, 0x2a6a9a, 0.06); KC.build(crane); }
  const hook = new THREE.Group(); crane.add(hook); { const KH = new Kit(); KH.beam(M.paint, [0, 0, 0], [0, 6, 0], 0.03, 0x2a2a30); KH.box(M.graniteW, -0.6, 0.6, -0.8, 0, -0.35, 0.35, 0xd8ccb4, 0.04); KH.build(hook); }
  // flatbed truck with numbered blocks (moved by setTruck along the highway)
  const truck = new THREE.Group(); root.add(truck); { const KT = new Kit(); KT.box(M.truck, -1.0, 1.4, 0.6, 2.6, -1.1, 1.1, 0xe8e4da, 0.15); KT.box(M.truck, 1.4, 1.9, 0.6, 1.7, -1.05, 1.05, 0xe8e4da, 0.12); KT.box(M.paint, 0.9, 1.42, 1.6, 2.3, -1.0, 1.0, 0x3a4a6a, 0.04);
    KT.box(M.truck, -9.5, -1.1, 0.7, 1.0, -1.2, 1.2, 0x4a4a52, 0.04); for (const wx of [1.0, -3.5, -5.0, -8.0]) for (const wz of [1.05, -1.05]) KT.put(M.paint, cyl(0.5, 0.5, 0.36, 14), wx, 0.5, wz, Math.PI / 2, 0, 0, 1, 1, 1, 0x18181c);
    KT.box(M.paint, 1.85, 1.95, 0.7, 1.4, -0.9, 0.9, 0xc8ccd4, 0.02); KT.put(M.lampG, sph(0.1, 6, 4), 1.95, 1.3, 0.75, 0, 0, 0); KT.put(M.lampG, sph(0.1, 6, 4), 1.95, 1.3, -0.75, 0, 0, 0); KT.build(truck);
    for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) { const b = mesh(truck, new THREE.BoxGeometry(1.25, 0.75, 0.95), M.blocks[1 + ((i + j * 3) % 8)], -8.6 + i * 1.32, 1.4 + j * 0.78, 0.1 * (j ? -1 : 1), 0, 0, 0, true); b.rotation.y = (j ? -0.04 : 0.03); } }
  // opening-day bunting + balloons along the parapet
  const party = new THREE.Group(); bridge.add(party); { const KP = new Kit(); for (const s of [1, -1]) for (let x = -22; x < 22; x += 0.5) { const sag = 0.25 * Math.sin(((x + 22) % 4.6) / 4.6 * Math.PI); KP.put(M.flagR, new THREE.ConeGeometry(0.14, 0.34, 3), x, DT + 1.75 - sag, s * (BR.BW / 2 - 0.1), Math.PI, 0, 0, 1, 1, 0.3, [0xd8282a, 0xf6f2ea, 0x2a4ab8][(((x * 2) | 0) + 99) % 3]); }
    for (let i = 0; i < 24; i++) { const x = -20 + i * 1.75, z = (i % 2 ? 1 : -1) * (BR.BW / 2 - 0.12), y = DT + 2.6 + (i % 3) * 0.3; KP.beam(M.paint, [x, DT + 0.9, z], [x, y, z], 0.008, 0xf6f6f6); KP.put(M.balloon, sph(0.22, 10, 8), x, y + 0.2, z, 0, 0, 0, 1, 1.15, 1, [0xd8282a, 0xf6f2ea, 0x2a6ad8, 0xf0c030][i % 4]); } KP.build(party); }
  K.build(root);
  const rng = mesh(root, plane(3200, 340), M.range, 0, 120, -560, 0, 0, 0, false); nond(rng); rng.renderOrder = -1; const rngB = mesh(root, plane(3200, 340), M.range, 0, 120, 600, 0, Math.PI, 0, false); nond(rngB); rngB.renderOrder = -1;
  const sign = mesh(root, plane(5.2, 1.8), M.havasu, -3.8, 4.4, 55.6, 0, 0, 0, false);
  return { bridge, br, fill, chan, lake, crane, hook, truck, party, rng, rngB, sign };
}

// ================================================================= OFFICE (1968)
function buildOffice(root) { const R = PT.rng(1968), K = new Kit(), X = 5, ZB = -3.5, HT = 3.2;
  K.box(M.carpet, -X, X, -0.1, 0, ZB, 4, 0xffffff, 0.01); K.box(M.paint, -X, X, HT, HT + 0.1, ZB, 4, 0xe8e0d0, 0.01);
  K.box(M.panel, -X, X, 0, HT, ZB - 0.1, ZB, 0xffffff, 0.01); K.box(M.panel, -X - 0.1, -X, 0, HT, ZB, 4, 0xffffff, 0.01); K.box(M.panel, X, X + 0.1, 0, HT, ZB, 4, 0xffffff, 0.01);
  // window (back wall, right) onto the desert + lake
  const win = mesh(root, plane(3.0, 1.7), M.winD, 2.4, 1.75, ZB + 0.02, 0, 0, 0, false); K.box(M.paint, 0.85, 3.95, 0.86, 0.94, ZB, ZB + 0.16, 0xe8e2d4, 0.02); K.box(M.paint, 0.85, 3.95, 2.58, 2.66, ZB, ZB + 0.1, 0xe8e2d4, 0.02); for (const x of [0.9, 2.4, 3.9]) K.box(M.paint, x - 0.05, x + 0.05, 0.9, 2.62, ZB, ZB + 0.1, 0xe8e2d4, 0.01);
  // desk + chair + phone + papers + lamp
  K.box(M.desk, -1.3, 1.3, 0.74, 0.8, -1.9, -0.9, 0xffffff, 0.03); K.box(M.desk, -1.25, -0.55, 0, 0.74, -1.85, -0.95, 0xffffff, 0.02); K.box(M.desk, 0.55, 1.25, 0, 0.74, -1.85, -0.95, 0xffffff, 0.02);
  K.box(M.paint, -0.25, 0.1, 0.8, 0.88, -1.7, -1.45, 0x1a1a20, 0.03); K.put(M.paint, cyl(0.05, 0.05, 0.32, 8), -0.08, 0.92, -1.58, 0, 0, Math.PI / 2, 1, 1, 1, 0x1a1a20); K.box(M.plaster, 0.3, 0.75, 0.8, 0.81, -1.5, -1.15, 0xf6f2e6, 0.002);
  K.put(M.brass, cyl(0.1, 0.12, 0.03, 12), -0.95, 0.815, -1.65, 0, 0, 0, 1, 1, 1, 0xc89a3a); K.beam(M.brass, [-0.95, 0.8, -1.65], [-0.95, 1.2, -1.65], 0.015, 0xc89a3a); K.put(M.paint, cyl(0.08, 0.18, 0.16, 14, true), -0.95, 1.24, -1.62, 0, 0, 0, 1, 1, 1, 0x2a6a4a);
  K.box(M.carpet, -0.35, 0.35, 0.45, 0.55, -2.6, -2.1, 0x3a2a2a, 0.06); K.box(M.carpet, -0.35, 0.35, 0.55, 1.4, -2.7, -2.6, 0x3a2a2a, 0.06);
  // easel for the cheque (left), map board (left wall), framed bridge photo (back wall)
  K.beam(M.desk, [-2.6, 0, -1.2], [-2.35, 2.2, -1.5], 0.05, 0xffffff); K.beam(M.desk, [-1.4, 0, -1.2], [-1.65, 2.2, -1.5], 0.05, 0xffffff); K.beam(M.desk, [-2.0, 0, -2.1], [-2.0, 2.2, -1.55], 0.05, 0xffffff); K.box(M.desk, -2.7, -1.3, 0.95, 1.02, -1.42, -1.22, 0xffffff, 0.01);
  K.box(M.paint, -1.1, 0.6, 1.25, 2.45, ZB, ZB + 0.05, 0xb88a3a, 0.02); K.box(M.paint, -X, -X + 0.05, 1.0, 2.6, -2.4, -0.2, 0x5a3a24, 0.02);
  // credenza with a globe-free model of the bridge (5 tiny arches)
  K.box(M.desk, 2.0, 4.4, 0, 0.7, -3.4, -2.9, 0xffffff, 0.02); for (let i = 0; i < 5; i++) K.put(M.graniteW, new THREE.TorusGeometry(0.12, 0.05, 6, 12, Math.PI), 2.6 + i * 0.3, 0.72, -3.15, 0, 0, 0, 1, 0.8, 1); K.box(M.graniteW, 2.45, 4.0, 0.86, 0.9, -3.22, -3.08, 0xffffff, 0.01);
  for (const [x, z] of [[-4, 2.5], [4, 2.6]]) { K.put(M.paint, cyl(0.25, 0.2, 0.5, 12), x, 0.25, z, 0, 0, 0, 1, 1, 1, 0xc8643a); for (let i = 0; i < 5; i++) K.put(M.leaf, sph(0.3, 8, 6), x + Math.cos(i * 1.3) * 0.2, 0.8 + i * 0.12, z + Math.sin(i * 1.3) * 0.2, 0, i, 0, 0.6, 1.4, 0.4, 0x3a7a3a); }
  K.build(root);
  mesh(root, plane(1.6, 1.0), M.photo, -0.25, 1.85, ZB + 0.06, 0, 0, 0, false); mesh(root, plane(2.2, 1.6), M.map, -X + 0.06, 1.8, -1.3, 0, Math.PI / 2, 0, false);
  const cheque = mesh(root, plane(1.9, 0.86), M.cheque, -2.0, 1.48, -1.28, -0.12, 0, 0, false);
  const sold = mesh(root, plane(1.2, 0.52), M.sold, -1.8, 1.7, -1.2, -0.12, 0, -0.22, false); sold.visible = false;
  const lampG = glowAt(root, [-0.95, 1.15, -1.55], 1.0, '#ffd890', 0.4); const shaft = shaftAt(root, [2.4, 1.6, -2.2], 2.6, 3.4, 0.35, 0.5, 0.16, 0xfff0d0); const dust = motes(root, 50, [-2, 3, 0.5, 2.6, -3, 0], 61, 0.009);
  return { win, cheque, sold, lampG, shaft, dust };
}

// ================================================================= YARD (1968 stone yard)
function buildYard(root) { const R = PT.rng(1967), K = new Kit();
  const gr = mesh(root, planeUV(300, 300, 50, 50), M.concrete, 0, 0, -100, -Math.PI / 2, 0, 0, false); gr.receiveShadow = true;
  // rows of pallets with blocks; front faces (numbered) are separate planes so setNum can reveal them
  const faces = []; const P = []; for (let r = 0; r < 3; r++) for (let i = -5; i <= 5; i++) { const x = i * 1.55 + (r % 2) * 0.5, z = -1.2 - r * 2.2; P.push([x, z, r]); }
  for (const [x, z, r] of P) { K.box(M.desk, x - 0.7, x + 0.7, 0, 0.14, z - 0.55, z + 0.55, 0x9a7a4a, 0.01); const n = 1 + (R() * 2 | 0); for (let k = 0; k < n; k++) { const y = 0.14 + k * 0.62; K.box(M.graniteW, x - 0.62, x + 0.62, y, y + 0.6, z - 0.48, z + 0.48, 0xd8d0c0, 0.03);
      const f = mesh(root, plane(1.2, 0.56), M.blocks[1 + ((faces.length * 5) % 8)], x, y + 0.3, z + 0.49, 0, 0, 0, false); f.userData.k = R(); faces.push(f); } }
  // the block being painted, front and centre
  K.box(M.graniteW, -0.65, 0.65, 0, 0.62, 1.2, 2.1, 0xe0d8c8, 0.03); const hero = mesh(root, plane(1.26, 0.58), M.blocks[3], 0, 0.31, 2.11, 0, 0, 0, false); faces.push(hero); hero.userData.k = 0.05;
  // gantry hoist with a hanging block
  for (const x of [-7, 7]) for (const z of [-8, 1.5]) K.beam(M.crane, [x, 0, z], [x, 6, z], 0.18, 0x2a6aa8); for (const z of [-8, 1.5]) K.box(M.crane, -7.3, 7.3, 6, 6.5, z - 0.2, z + 0.2, 0x2a6aa8, 0.05); K.box(M.crane, -7, 7, 6.2, 6.6, -3.5, -3.1, 0xf0b020, 0.05);
  for (const [x, z, m] of [[-9, -1, M.crate], [-9.6, 1.2, M.crate2], [9.2, -0.5, M.crate], [9.8, 1.6, M.crate2]]) K.box(m, x - 0.9, x + 0.9, 0, 1.4, z - 0.8, z + 0.8, 0xffffff, 0.02);
  K.build(root);
  const hook = new THREE.Group(); root.add(hook); { const KH = new Kit(); KH.beam(M.paint, [0, 0, 0], [0, 4, 0], 0.025, 0x2a2a30); KH.box(M.graniteW, -0.6, 0.6, -0.65, 0, -0.45, 0.45, 0xd8d0c0, 0.03); KH.build(hook); mesh(hook, plane(1.2, 0.6), M.blocks[6], 0, -0.33, 0.46, 0, 0, 0, false); }
  const sky = mesh(root, plane(500, 80), M.sky1, 0, 18, -120, 0, 0, 0, false); nond(sky);
  const dust = motes(root, 60, [-6, 6, 0.3, 4, -6, 3], 41, 0.012);
  return { faces, hook, dust };
}

// ================================================================= CANAL (Panama lock, ship foredeck)
function buildCanal(root) { const R = PT.rng(1969), K = new Kit(), WX = 8.5;
  const water = mesh(root, planeUV(2 * WX, 400, 4, 80), M.waterC, 0, 0, -100, -Math.PI / 2, 0, 0, false); water.receiveShadow = true;
  for (const s of [-1, 1]) { K.box(M.concrete, s > 0 ? WX : -WX - 6, s > 0 ? WX + 6 : -WX, -2, 6, -300, 100, 0xd8d4c8, 0.05); K.box(M.paint, s > 0 ? WX + 1.2 : -WX - 2.2, s > 0 ? WX + 2.2 : -WX - 1.2, 6, 6.12, -300, 100, 0x6a6a72, 0.01);
    // towing locomotive on the wall
    K.at(s * (WX + 1.7), 6.1, -14 + s * 6, 0, () => { K.box(M.paint, -0.9, 0.9, 0.3, 1.9, -2.2, 2.2, 0xc8c4b8, 0.15); K.box(M.paint, -0.8, 0.8, 1.9, 2.5, -1.2, 1.2, 0xb8b0a0, 0.1); K.box(M.paint, -0.92, 0.92, 1.1, 1.6, -2.0, 2.0, 0x2a3a5a, 0.03); K.box(M.paint, -0.92, 0.92, 0.3, 0.5, -2.2, 2.2, 0xd8b020, 0.02); });
    for (let z = -260; z < 80; z += 16) K.beam(M.paint, [s * (WX + 4.5), 6, z], [s * (WX + 4.5), 9, z], 0.06, 0x7a7a80, true);
    for (let i = 0; i < 18; i++) palm(K, s * (WX + 8 + R() * 18), -200 + R() * 260, 1.0 + R() * 0.4, R); }
  // mitre gates ahead (z -70), half open
  for (const s of [-1, 1]) K.put(M.paint, new THREE.BoxGeometry(WX + 0.4, 7.6, 0.6), s * WX / 2, 2.0, -70, 0, s * 0.18, 0, 1, 1, 1, 0x4a4e58); K.box(M.paint, -WX, WX, 5.6, 6.0, -71, -69, 0xd8b020, 0.05);
  // ship foredeck: bow toward -z; deck y 3.2; crates
  const DY = 3.2; K.box(M.hull, -4.2, 4.2, -2.5, DY, -12, 30, 0x2a2e3a, 0.2); K.put(M.hull, shapeGeo([[-4.2, 0], [4.2, 0], [0, 6]], 5.7, 0), 0, -2.5, -12, 0, 0, 0, 1, 1, 1, 0x2a2e3a); K.box(M.hull, -4.25, 4.25, 0.1, 0.45, -12, 30, 0xc8322a, 0.02);
  K.box(M.deck, -4.0, 4.0, DY - 0.05, DY + 0.05, -11, 30, 0xffffff, 0.01); for (const s of [-1, 1]) K.box(M.paint, s > 0 ? 3.9 : -4.2, s > 0 ? 4.2 : -3.9, DY, DY + 0.9, -11, 30, 0xe8e4da, 0.03);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) for (let k = 0; k < 2 - (i === 0 ? 1 : 0); k++) K.box(j % 2 ? M.crate : M.crate2, -2.9 + j * 2.0 - 0.85, -2.9 + j * 2.0 + 0.85, DY + k * 1.5, DY + 1.45 + k * 1.5, -4 + i * 2.4 - 1.0, -4 + i * 2.4 + 1.0, 0xffffff, 0.02);
  K.beam(M.paint, [0, DY, 12], [0, DY + 9, 12], 0.2, 0xe8e4da, true); K.box(M.paint, -3.6, 3.6, DY, DY + 3.2, 20, 27, 0xf2efe6, 0.1);
  K.build(root);
  const hills = mesh(root, plane(1200, 260), M.jungle, 0, 60, -500, 0, 0, 0, false); nond(hills);
  return { water };
}

// ================================================================= lights, grades, API
const SET_LIGHT = {
  thamesDay: { top: '#3a78d0', hor: '#d8e4f0', fog: '#c8d8e8', fogN: 60, fogF: 420, sky: '#a8c0f0', ground: '#5a5a60', hemiI: 0.74, fillCol: '#7d93e6', fillI: 0.36, sunCol: '#fff0d8', sunI: 3.6, az: 40, el: 38, disc: '#fffbe8', discSize: 0.002, clouds: true, stars: 0, cardTint: '#ffffff', fxTint: '#ffffff', shafts: 0 },
  thamesGold: { top: '#3a4aa8', hor: '#ffc08a', fog: '#f0c0a0', fogN: 50, fogF: 380, sky: '#9a90d8', ground: '#5a4a48', hemiI: 0.86, fillCol: '#6a70d8', fillI: 0.34, sunCol: '#ffb070', sunI: 3.4, az: 60, el: 14, disc: '#fff0c8', discSize: 0.004, clouds: true, stars: 0, cardTint: '#fff0e0', fxTint: '#fff6ea', shafts: 0.3 },
  thamesBlue: { top: '#1a2a78', hor: '#ff9a7a', fog: '#8a7aa8', fogN: 50, fogF: 380, sky: '#7a80c8', ground: '#3a3048', hemiI: 0.78, fillCol: '#6a78e0', fillI: 0.42, sunCol: '#ffb090', sunI: 2.8, az: -60, el: 10, disc: '#fff0d8', discSize: 0.004, clouds: true, stars: 0, cardTint: '#f4eef8', fxTint: '#ffffff', shafts: 0 },
  desertDay: { top: '#2a6ad8', hor: '#f6e0c0', fog: '#f0e0c8', fogN: 80, fogF: 600, sky: '#a8c8f0', ground: '#8a6a48', hemiI: 0.72, fillCol: '#7d93e6', fillI: 0.34, sunCol: '#fff0d0', sunI: 4.0, az: 35, el: 44, disc: '#fffbe8', discSize: 0.002, clouds: true, stars: 0, cardTint: '#ffffff', fxTint: '#ffffff', shafts: 0 },
  desertBuild: { top: '#2a6ad8', hor: '#f8e4c8', fog: '#f4e2c8', fogN: 80, fogF: 600, sky: '#a8c8f0', ground: '#8a6a48', hemiI: 0.7, fillCol: '#7d93e6', fillI: 0.3, sunCol: '#fff4dc', sunI: 4.2, az: -30, el: 58, disc: '#fffbe8', discSize: 0.002, clouds: false, stars: 0, cardTint: '#ffffff', fxTint: '#ffffff', shafts: 0 },
  desertGold: { top: '#3a4ab0', hor: '#ffb878', fog: '#f8c8a0', fogN: 70, fogF: 520, sky: '#9a90d8', ground: '#6a4a40', hemiI: 0.9, fillCol: '#6a70d8', fillI: 0.34, sunCol: '#ffae68', sunI: 3.8, az: 55, el: 15, disc: '#fff0c8', discSize: 0.004, clouds: true, stars: 0, cardTint: '#fff0e0', fxTint: '#fff6ea', shafts: 0.3 },
  office: { top: '#000000', hor: '#2a2018', fog: '#2a2018', fogN: 10, fogF: 40, sky: '#ffe8c8', ground: '#4a3a30', hemiI: 0.85, fillCol: '#7a80c8', fillI: 0.34, sunCol: '#fff0d0', sunI: 2.4, az: -35, el: 32, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff4e8', fxTint: '#ffffff', shafts: 0 },
  officeDusk: { top: '#000000', hor: '#1a1428', fog: '#1a1428', fogN: 10, fogF: 40, sky: '#a8a0d8', ground: '#3a2a30', hemiI: 0.75, fillCol: '#6a70d0', fillI: 0.42, sunCol: '#ffb890', sunI: 2.0, az: -35, el: 20, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#f4eef8', fxTint: '#ffffff', shafts: 0 },
  yard: { top: '#4a78c0', hor: '#d8e0e8', fog: '#c8d0dc', fogN: 40, fogF: 300, sky: '#a8b8e0', ground: '#5a5a60', hemiI: 0.78, fillCol: '#7d93e6', fillI: 0.38, sunCol: '#fff0dc', sunI: 3.4, az: -40, el: 36, disc: '#fffbe8', discSize: 0.002, clouds: true, stars: 0, cardTint: '#ffffff', fxTint: '#ffffff', shafts: 0 },
  canal: { top: '#2a72d8', hor: '#e8f0f0', fog: '#d8e8e8', fogN: 60, fogF: 520, sky: '#a8c8f0', ground: '#4a5a48', hemiI: 0.72, fillCol: '#7d93e6', fillI: 0.34, sunCol: '#fff4d8', sunI: 4.0, az: 25, el: 50, disc: '#fffbe8', discSize: 0.002, clouds: true, stars: 0, cardTint: '#ffffff', fxTint: '#ffffff', shafts: 0 },
};
// [LD] premium look: deep shadows, rich color, clean highlights (no milky lift), warm/cool split
const DAYG = { satS: 0.95, satH: 0.92, piv: 0.4, lift: [0.008, 0.007, 0.014], exp: 1.02, con: 1.32, sat: 1.26, tS: ['#2a3a8a', 0.14], tH: ['#ffe8c8', 0.05], bloom: [0.4, 0.84], vig: [0.26, 0.5, '#2a2a4a'] };
const SET_GRADE = {
  thamesDay: { look: 'day', over: { ...DAYG } },
  thamesGold: { look: 'golden', over: { satS: 0.92, satH: 0.92, piv: 0.4, lift: [0.008, 0.007, 0.014], exp: 1.04, con: 1.32, sat: 1.12, tS: ['#2a3a8a', 0.18], tH: ['#ffc890', 0.1], bloom: [0.44, 0.76], hal: [0.24, '#ffa860'], vig: [0.32, 0.48, '#1a1838'] } },
  thamesBlue: { look: 'golden', over: { satS: 0.95, satH: 0.92, piv: 0.4, lift: [0.006, 0.007, 0.02], exp: 1.08, con: 1.32, sat: 1.18, tS: ['#1a2a8a', 0.24], tH: ['#ffb0a0', 0.1], bloom: [0.48, 0.72], hal: [0.28, '#ff8a70'], vig: [0.36, 0.44, '#0e0c2a'] } },
  desertDay: { look: 'day', over: { ...DAYG, sat: 1.3, tH: ['#ffe0b0', 0.06] } },
  desertBuild: { look: 'day', over: { ...DAYG, exp: 1.0, con: 1.34, sat: 1.28, tH: ['#ffe0b0', 0.08] } },
  desertGold: { look: 'golden', over: { satS: 0.95, satH: 0.92, piv: 0.4, lift: [0.008, 0.007, 0.014], exp: 1.05, con: 1.32, sat: 1.18, tS: ['#2a3a8a', 0.2], tH: ['#ffc090', 0.1], bloom: [0.46, 0.74], hal: [0.28, '#ff9a60'], vig: [0.32, 0.46, '#1a1430'] } },
  office: { look: 'office', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.10, con: 1.34, sat: 1.22, lift: [0.012, 0.008, 0.016], tS: ['#3a2a6a', 0.18], tH: ['#ffc888', 0.1], bloom: [0.42, 0.78], hal: [0.26, '#ff9a50'], vig: [0.34, 0.46, '#2a1420'] } },
  officeDusk: { look: 'night', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.14, con: 1.32, sat: 1.18, lift: [0.009, 0.010, 0.021], tS: ['#1a2a7a', 0.24], tH: ['#ffc0a0', 0.1], bloom: [0.5, 0.68], hal: [0.3, '#ff9a80'], vig: [0.42, 0.42, '#08081a'] } },
  yard: { look: 'day', over: { ...DAYG, sat: 1.22 } },
  canal: { look: 'day', over: { ...DAYG, sat: 1.3, tS: ['#1a4a6a', 0.14] } },
};

export function buildLD(ctx) {
  initDoh(ctx); ({ THREE, PT } = H); M = materials();
  const ST = { mood: 'thamesDay', water: 1, sink: 0 };
  let th, de, of, yd, cn;
  const API = makeAPI(ctx, { prefix: 'ld_', origin: LD_ORIGIN, groupOf: GROUP_OF, light: SET_LIGHT, grade: SET_GRADE,
    base: { thamesDay: 'day', thamesGold: 'day', thamesBlue: 'day', desertDay: 'day', desertBuild: 'day', desertGold: 'day', office: 'office', officeDusk: 'office', yard: 'day', canal: 'day' },
    practicals: (name, F, W3) => { const fl = 1 + 0.04 * Math.sin(F * 0.7);
      if (name === 'office') return [{ p: W3('office', [-0.95, 1.2, -1.5]), col: '#ffd890', I: 3.2 * fl, d: 5 }, { p: W3('office', [2.4, 2.0, -2.6]), col: '#fff0d0', I: 3.0, d: 7 }, { p: W3('office', [-2.0, 2.4, 1.0]), col: '#ffe0b0', I: 2.2, d: 6 }];
      if (name === 'officeDusk') return [{ p: W3('office', [-0.95, 1.2, -1.5]), col: '#ffc070', I: 4.0 * fl, d: 5 }, { p: W3('office', [2.4, 2.0, -2.6]), col: '#ff9a7a', I: 2.6, d: 7 }, { p: W3('office', [-2.5, 2.4, 1.5]), col: '#8a90ff', I: 2.4, d: 7 }];
      return []; },
    tick: (f, cur) => { const T = f / 30;
      if (cur === 'thames' && th) { th.water.material.map.offset.set(T * 0.01, T * 0.03); th.bridge.position.y = -ST.sink; }
      if (cur === 'desert' && de) { de.chan.material.map.offset.set(T * 0.006, T * 0.02); const gold = ST.mood === 'desertGold'; de.rng.material = gold ? M.rangeG : M.range; de.rngB.material = gold ? M.rangeG : M.range; }
      if (cur === 'canal' && cn) { cn.water.material.map.offset.set(0, T * 0.02); }
      if (cur === 'yard' && yd) { tickMotes(yd.dust, f, 0.4); yd.hook.position.set(0.4 * Math.sin(T * 0.8), 4.8 + 0.5 * Math.sin(T * 0.6), -3.3); yd.hook.rotation.y = 0.2 * Math.sin(T * 0.5); }
      if (cur === 'office' && of) { tickMotes(of.dust, f, 0.3); of.win.material = ST.mood === 'officeDusk' ? M.winDusk : M.winD; of.shaft.visible = ST.mood === 'office'; } },
    glows: {},
    mood: (name) => { ST.mood = name; },
    apply: (v) => { if (v.build != null) API.setBuild(v.build); if (v.dug != null) API.setDug(v.dug); if (v.water != null) API.setWater(v.water); if (v.sale != null) API.setSale(v.sale); if (v.num != null) API.setNum(v.num); if (v.party != null) API.setParty(v.party); if (v.truck != null) API.setTruck(v.truck); if (v.crane != null) API.setCrane(v.crane); } });
  th = buildThames(API.groups.thames); de = buildDesert(API.groups.desert); of = buildOffice(API.groups.office); yd = buildYard(API.groups.yard); cn = buildCanal(API.groups.canal);
  API.parts = { th, de, of, yd, cn };
  // thames
  API.setTraffic = (x) => { th.bus.position.set(-14 + x, BR.DT - 0.02, -0.6); th.cabs.position.set(12 - x * 1.3, BR.DT - 0.02, 0.7); };
  API.setSale = (t) => { th.sale.visible = t > 0.01; th.sale.scale.set(1, Math.max(0.01, t), 1); th.sale.position.y = BR.DT + 0.9 - 1.25 * Math.max(0.01, t); };
  API.setSink = (k) => { ST.sink = k; };
  // desert: build 0..1 (modules drop in left to right), fill dug 0..1, water 0..1, crane visibility, truck x, party
  API.setBuild = (t) => { const ms = de.br.mods, n = ms.length; ms.forEach((m, i) => { const k = clamp01(t * n - i); m.visible = k > 0.02; m.position.y = 6 * (1 - k) * (1 - k); }); };
  API.setDug = (t) => { de.fill.visible = t < 0.99; de.fill.scale.y = Math.max(0.01, 1 - t); de.fill.position.y = -1.8 + 0.9 * (1 - t); };
  API.setWater = (t) => { de.chan.visible = t > 0.01; de.chan.position.y = -1.75 + 1.57 * t; };
  API.setCrane = (on, f = 0) => { de.crane.visible = !!on; const T = f / 30; de.hook.position.set(17.5 - 8 + 0.3 * Math.sin(T), 9.5 + 0.6 * Math.sin(T * 0.7), -7.5); };
  API.setTruck = (x) => { de.truck.position.set(x, 0.02, 59); };
  API.setParty = (on) => { de.party.visible = !!on; };
  // office: cheque slides up 0..1, SOLD stamp
  API.setCheque = (t) => { of.cheque.position.y = 1.48 - 1.6 * (1 - t); of.cheque.visible = t > 0.02; };
  API.setSold = (on) => { of.sold.visible = !!on; };
  // yard: numbers appear (faces sorted by a random key) 0..1
  API.setNum = (t) => { yd.faces.forEach((fc) => { fc.material = fc.userData.k < t ? (fc.userData.m || (fc.userData.m = fc.material)) : M.blocks[0]; }); };
  API.glows = { thames: [], desert: [], office: [of.lampG], yard: [], canal: [] };
  API.face = () => { const cam = H.CAM; if (!cam) return; for (const g of API.glows[API.cur] || []) g.quaternion.copy(cam.quaternion); };
  const V = API.V;
  API.views = [
    V('desertDay', [6, 5.5, 26], [0, 3, 0], 44, 1.0, [0, 3, 0], { water: 1, dug: 1, build: 1 }), // 0 hook: bridge over the channel
    V('thamesDay', [10, 4.5, 30], [0, 3.2, 0], 44, 1.0, [0, 3, 0]), // 1 thames wide
    V('thamesDay', [2, 1.2, 9], [0, 2.4, 0], 50, 1.4, [0, 2, 2]), // 2 arch close
    V('thamesBlue', [0, 4, 70], [0, 14, 95], 44, 1.0, [0, 10, 95]), // 3 tower bridge
    V('office', [1.2, 1.6, 2.6], [-0.6, 1.3, -2.0], 48, 1.4, [-0.6, 1.2, -1.4]), // 4 office
    V('yard', [1.5, 2.2, 7], [0, 0.8, -2], 46, 1.2, [0, 0.6, 0], { num: 1 }), // 5 yard
    V('canal', [2.5, 6.5, 20], [0, 4.5, -30], 52, 1.0, [0, 4, -4]), // 6 canal
    V('desertBuild', [-8, 4, 64], [4, 2, 58], 46, 1.0, [0, 1.5, 59], { truck: 0 }), // 7 truck + sign
    V('desertBuild', [18, 6, 26], [0, 2, 0], 46, 1.0, [0, 2, 0], { build: 0.6, dug: 0, water: 0, crane: 1 }), // 8 build over dry land
    V('desertGold', [8, 6.5, 22], [0, 4, 0], 46, 1.0, [0, 4, 0], { water: 1, dug: 1, build: 1, party: 1 }), // 9 opening
  ];
  API.setTraffic(0); API.setSale(0); API.setBuild(1); API.setDug(1); API.setWater(1); API.setCrane(0); API.setTruck(0); API.setParty(0); API.setCheque(1); API.setSold(0); API.setNum(1); API.tick(0);
  return API;
}
