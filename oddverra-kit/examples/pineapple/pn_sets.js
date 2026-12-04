// pn_sets.js [PN-sets]: sets for "People used to RENT pineapples" (Oddverra short, 18th-century Britain).
//   party  : a candlelit Georgian dining room: teal panelled walls with white mouldings, tall night windows with crimson drapes, a marble
//            fireplace + mirror, a brass chandelier, a long white-clothed table with silver candelabra, fruit, glasses and a silver
//            epergne whose top holds the hero pineapple (setCenter 0 empty / 1 whole / 2 sliced on a plate). Moods 'party', 'feast'.   (-200000,0,0)
//   pinery : a lean-to pineapple glasshouse: brick back wall with a flue and a coal furnace (setFire), sloping glazed roof, a brick
//            pit of tan bark with rows of spiky pineapple plants (some fruiting), coal heap, shovel, thermometer. Moods 'pineryDay',
//            'pineryNight' (furnace-lit).                                                                                        (-200000,0,800)
//   shop   : a Georgian fruiterer & confectioner: fruit shelves, sweet jars, a counter with the hero pineapple under a glass dome on a
//            velvet cushion, brass scales, a coin pile (setCoins), a chalk slate PINEAPPLE FOR HIRE, a small-paned street window.
//            Moods 'shop', 'shopMorning'.                                                                                         (-200000,0,1600)
//   dunmore: our own stylization of the Dunmore Pineapple (Stirlingshire): a stone garden pavilion whose octagonal top becomes a giant
//            carved stone pineapple, on a long walled-garden wall with glass lean-to hothouses and urn chimneys; a lawn, a gravel walk
//            and a gateway whose two posts carry stone pineapple finials. Moods 'dunmoreGold', 'dunmoreDay'.                  (-202500,0,0)
// Each set: local frame, camera side +z. Test flag ?pnview=N (main.js).
import { H, TAU, clamp01, sm, SERIF, SANS, cyl, sph, plane, planeUV, mesh, nond, lumpGeo, lathe, txt, glowAt, shaftAt, motes, tickMotes, makeAPI, initDoh } from './doh_kit.js';
import { Kit } from './world.js';

export const PN_ORIGIN = { party: [-200000, 0, 0], pinery: [-200000, 0, 800], shop: [-200000, 0, 1600], dunmore: [-202500, 0, 0] };
const GROUP_OF = { party: 'party', feast: 'party', pineryDay: 'pinery', pineryNight: 'pinery', shop: 'shop', shopMorning: 'shop', dunmoreGold: 'dunmore', dunmoreDay: 'dunmore' };
// hero prop spots (set-local)
export const PN_SPOT = { center: [0, 1.06, -0.55], dome: [1.15, 0.97, -1.1], pav: [0, 0, -8], gate: [2.2, 0, 9] };
let THREE, PT, M;

// ---------------------------------------------------------------- painters
function signTex(lines, o = {}) { return (g, w, h) => { g.fillStyle = o.bg || '#f2e8cc'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.92 + 0.1 * PT.fbm(u, v, 6, 2, 3, 7)); g.strokeStyle = o.rim || '#3a2414'; g.lineWidth = h * 0.05; g.strokeRect(h * 0.05, h * 0.05, w - h * 0.1, h - h * 0.1);
  lines.forEach((s, i) => txt(g, s, w / 2, h * (lines.length === 1 ? 0.54 : (0.5 - 0.17 * (lines.length - 1)) + i * 0.34), w * 0.86, h * (lines.length === 1 ? 0.5 : 0.26), { col: (o.cols || [])[i] || o.col || '#3a2414', font: o.font || SERIF })); }; }
// pineapple skin: golden diamonds with green-brown seams and a tiny spike each
function skinTex(o = {}) { return (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, o.top || '#7a8a2a'); gr.addColorStop(0.25, o.mid || '#e8a830'); gr.addColorStop(0.8, o.low || '#d07a1a'); gr.addColorStop(1, o.bot || '#8a4a14'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const nx = 10, ny = 9, dw = w / nx, dh = h / ny;
  for (let j = -1; j <= ny; j++) for (let i = -1; i <= nx; i++) { const cx = (i + (j % 2 ? 0.5 : 0)) * dw, cy = (j + 0.5) * dh;
    g.beginPath(); g.moveTo(cx, cy - dh * 0.55); g.lineTo(cx + dw * 0.5, cy); g.lineTo(cx, cy + dh * 0.55); g.lineTo(cx - dw * 0.5, cy); g.closePath();
    g.fillStyle = o.hi || 'rgba(255,230,140,0.28)'; g.fill(); g.lineWidth = dw * 0.09; g.strokeStyle = o.seam || 'rgba(70,60,20,0.85)'; g.stroke();
    g.fillStyle = o.eye || 'rgba(90,50,20,0.9)'; g.beginPath(); g.ellipse(cx, cy + dh * 0.12, dw * 0.09, dh * 0.07, 0, 0, TAU); g.fill();
    g.fillStyle = 'rgba(255,245,200,0.45)'; g.beginPath(); g.ellipse(cx - dw * 0.12, cy - dh * 0.18, dw * 0.12, dh * 0.06, -0.6, 0, TAU); g.fill(); } }; }
function stoneSkinTex(g, w, h) { g.fillStyle = '#c8b89a'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.86 + 0.2 * PT.fbm(u, v, 8, 8, 4, 21));
  const nx = 12, ny = 10, dw = w / nx, dh = h / ny;
  for (let j = -1; j <= ny; j++) for (let i = -1; i <= nx; i++) { const cx = (i + (j % 2 ? 0.5 : 0)) * dw, cy = (j + 0.5) * dh;
    g.beginPath(); g.moveTo(cx - dw * 0.46, cy + dh * 0.05); g.quadraticCurveTo(cx, cy + dh * 0.75, cx + dw * 0.46, cy + dh * 0.05); g.lineWidth = dw * 0.1; g.strokeStyle = 'rgba(70,58,44,0.7)'; g.stroke();          // leaf-scale lower lip shadow
    g.beginPath(); g.moveTo(cx - dw * 0.4, cy); g.quadraticCurveTo(cx, cy + dh * 0.55, cx + dw * 0.4, cy); g.lineWidth = dw * 0.06; g.strokeStyle = 'rgba(255,248,228,0.55)'; g.stroke(); } }
function panelTex(o = {}) { return (g, w, h) => { g.fillStyle = o.base || '#3f7a78'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.92 + 0.1 * PT.fbm(u, v, 3, 3, 3, 5));
  const R = (x, y, ww, hh) => { g.strokeStyle = o.line || 'rgba(250,246,234,0.95)'; g.lineWidth = 6; g.strokeRect(x, y, ww, hh); g.strokeStyle = 'rgba(20,40,40,0.35)'; g.lineWidth = 3; g.strokeRect(x + 6, y + 6, ww - 12, hh - 12); };
  R(w * 0.12, h * 0.08, w * 0.76, h * 0.5); R(w * 0.12, h * 0.68, w * 0.76, h * 0.24); }; }
function portraitTex(seed, o = {}) { return (g, w, h) => { const R = PT.rng(seed); const gr = g.createRadialGradient(w * 0.5, h * 0.4, 10, w * 0.5, h * 0.5, w * 0.8); gr.addColorStop(0, o.bg0 || '#6a5a3a'); gr.addColorStop(1, o.bg1 || '#1e1610'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = o.coat || ['#3a2a5a', '#6a1a22', '#1e3a2a'][seed % 3]; g.beginPath(); g.ellipse(w * 0.5, h * 0.98, w * 0.42, h * 0.36, 0, 0, TAU); g.fill();
  g.fillStyle = '#f2ece0'; g.beginPath(); g.moveTo(w * 0.42, h * 0.66); g.lineTo(w * 0.58, h * 0.66); g.lineTo(w * 0.5, h * 0.8); g.closePath(); g.fill();
  g.fillStyle = '#e8c0a0'; g.beginPath(); g.ellipse(w * 0.5, h * 0.48, w * 0.15, h * 0.15, 0, 0, TAU); g.fill();
  g.fillStyle = o.hair || '#e8e4dc'; g.beginPath(); g.ellipse(w * 0.5, h * 0.38, w * 0.19, h * 0.1, 0, Math.PI, TAU); g.fill(); for (const s of [-1, 1]) { g.beginPath(); g.ellipse(w * (0.5 + s * 0.17), h * 0.48, w * 0.05, h * 0.07, 0, 0, TAU); g.fill(); }
  g.fillStyle = 'rgba(255,230,180,0.08)'; for (let i = 0; i < 300; i++) g.fillRect(R() * w, R() * h, 2, 2); }; }
function nightTex(g, w, h) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0a1238'); gr.addColorStop(1, '#2a3a7a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); const R = PT.rng(9); g.fillStyle = '#fff'; for (let i = 0; i < 60; i++) g.fillRect(R() * w, R() * h * 0.6, 2, 2);
  g.fillStyle = '#f8f0d0'; g.beginPath(); g.arc(w * 0.7, h * 0.2, w * 0.08, 0, TAU); g.fill(); g.fillStyle = '#141a3a'; for (let i = 0; i < 9; i++) { const x = i * w / 8, hh = h * (0.18 + 0.1 * R()); g.fillRect(x - w * 0.05, h - hh, w * 0.1, hh); } }
function streetTex(g, w, h) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#8ac0f0'); gr.addColorStop(1, '#f4e8d8'); g.fillStyle = gr; g.fillRect(0, 0, w, h); const R = PT.rng(17);
  for (let i = 0; i < 5; i++) { const x = i * w / 4.5 - 20, ww = w / 4.6, top = h * (0.12 + 0.12 * R()); g.fillStyle = ['#a85a3a', '#c8a080', '#9a4a32', '#d8c0a0', '#b86a48'][i]; g.fillRect(x, top, ww, h); g.fillStyle = '#5a3a2a'; g.fillRect(x - 4, top - 10, ww + 8, 12);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const wx = x + ww * (0.12 + c * 0.3), wy = top + 30 + r * h * 0.17; g.fillStyle = '#f4f0e8'; g.fillRect(wx - 3, wy - 3, ww * 0.2 + 6, h * 0.11 + 6); g.fillStyle = r === 3 && c === 1 ? '#3a2a2a' : '#2a3a5a'; g.fillRect(wx, wy, ww * 0.2, h * 0.11); } }
  g.fillStyle = '#7a7268'; g.fillRect(0, h * 0.9, w, h * 0.1); }
function hillsTex(o = {}) { return (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, o.top || '#3a4aa0'); gr.addColorStop(0.7, o.hor || '#ffc890'); gr.addColorStop(1, o.hor || '#ffc890'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const ridge = (y0, amp, col, seed) => { const R2 = PT.rng(seed); g.fillStyle = col; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += w / 24) g.lineTo(x, y0 - amp * (0.4 + 0.6 * Math.sin(x / w * 5 + seed) * 0.5 + 0.3 * R2())); g.lineTo(w, h); g.closePath(); g.fill(); };
  ridge(h * 0.8, h * 0.22, o.far || '#9a88b0', 3); ridge(h * 0.9, h * 0.14, o.mid || '#5a6a6a', 8); ridge(h * 0.98, h * 0.1, o.near || '#2e4a34', 13);
  if (o.clouds) { g.fillStyle = o.clouds; const R = PT.rng(5); for (let i = 0; i < 9; i++) { const cx = R() * w, cy = h * (0.1 + R() * 0.3); for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(cx + k * 26 - 50, cy + Math.sin(k) * 8, 60, 18, 0, 0, TAU); g.fill(); } } } }; }
function slateTex(g, w, h) { g.fillStyle = '#23262a'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.85 + 0.3 * PT.fbm(u, v, 5, 5, 3, 4)); g.strokeStyle = '#8a5a30'; g.lineWidth = 22; g.strokeRect(11, 11, w - 22, h - 22);
  txt(g, 'PINEAPPLE', w / 2, h * 0.24, w * 0.8, h * 0.15, { col: '#f6f2e6', font: SERIF }); txt(g, 'FOR HIRE', w / 2, h * 0.47, w * 0.8, h * 0.17, { col: '#ffd860', font: SERIF });
  txt(g, 'BY THE EVENING', w / 2, h * 0.7, w * 0.8, h * 0.1, { col: '#f6f2e6', font: SERIF }); g.strokeStyle = 'rgba(246,242,230,0.8)'; g.lineWidth = 4; g.beginPath(); g.moveTo(w * 0.25, h * 0.82); g.lineTo(w * 0.75, h * 0.82); g.stroke(); }
function clockTex(g, w, h) { g.fillStyle = '#f4ecd8'; g.beginPath(); g.arc(w / 2, h / 2, w * 0.48, 0, TAU); g.fill(); g.strokeStyle = '#3a2414'; g.lineWidth = 8; g.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; txt(g, ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'][i], w / 2 + Math.sin(a) * w * 0.38, h / 2 - Math.cos(a) * h * 0.38, w * 0.14, w * 0.07, { col: '#2a1a10' }); } }
function ashlarTex(o = {}) { return (g, w, h) => { g.fillStyle = o.base || '#d2c2a4'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.9 + 0.14 * PT.fbm(u, v, 5, 5, 4, o.seed || 13)); g.fillStyle = 'rgba(255,250,235,0.08)'; for (let i = 0; i < 40; i++) g.fillRect(0, (i / 40) * h, w, 1); }; }
function checkTex(g, w, h) { const n = 8; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = (i + j) % 2 ? '#2a2628' : '#ece4d4'; g.fillRect(i * w / n, j * h / n, w / n, h / n); } PT.modulate(g, w, h, (u, v) => 0.9 + 0.12 * PT.fbm(u, v, 6, 6, 3, 3)); }
function thermoTex(g, w, h) { g.fillStyle = '#f2ead6'; g.fillRect(0, 0, w, h); g.strokeStyle = '#5a3a20'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8); g.fillStyle = '#c82a1a'; g.fillRect(w * 0.45, h * 0.18, w * 0.1, h * 0.66); g.beginPath(); g.arc(w / 2, h * 0.86, w * 0.12, 0, TAU); g.fill();
  for (let i = 0; i < 9; i++) { g.fillStyle = '#3a2414'; g.fillRect(w * 0.6, h * (0.2 + i * 0.075), w * 0.15, 3); } txt(g, 'HOT', w * 0.5, h * 0.1, w * 0.8, h * 0.07, { col: '#c82a1a', font: SANS }); }

function materials() { const { toon, mkTex: T } = H, C = H.M, m = { ...C }, vc = C.vc, em = C.em;
  m.skin = toon({ map: T(512, 512, skinTex({})), emissive: 0x2a1404 }); m.leafP = vc({ emissive: 0x0c3012 }); m.stoneP = toon({ map: T(1024, 1024, stoneSkinTex), emissive: 0x1a140c }); m.stoneV = vc({ map: T(256, 256, ashlarTex({ base: '#d8c8a8', seed: 5 })) });
  m.floor = vc({ map: T(512, 512, (g, w, h) => PT.planks(g, w, h, { base: '#8a5430', n: 12, seed: 17 })) }); m.panel = vc({ map: T(256, 512, panelTex({})) }); m.white = vc({ emissive: 0x141410 });
  m.cloth = vc({ map: T(256, 256, (g, w, h) => PT.fabric(g, w, h, { base: '#e8e2d8', seed: 4 })) }); m.drape = vc({ map: T(256, 256, (g, w, h) => { g.fillStyle = '#9a1a2a'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u) => 0.7 + 0.42 * (0.5 + 0.5 * Math.sin(u * TAU * 9)) ** 2); }) });
  m.silver = vc({ emissive: 0x20222a }); m.gilt = vc({ emissive: 0x3a2406 }); m.marble = vc({ map: T(256, 256, ashlarTex({ base: '#f2ece2', seed: 9 })) }); m.mirror = toon({ color: 0x9ab0c8, emissive: 0x2a3448 });
  m.night = new THREE.MeshBasicMaterial({ map: T(512, 512, nightTex), fog: false }); m.night.color.setScalar(0.95);
  m.portraits = [0, 1, 2].map((i) => em(T(256, 320, portraitTex(i + 3)), 0x140e0a)); m.rug = vc({ map: T(512, 512, (g, w, h) => PT.fabric(g, w, h, { base: '#6a2030', stripes: '#d8a848', nStripes: 6, seed: 7 })) });
  m.glass = toon({ color: 0xd8f0ff, transparent: true, opacity: 0.22, depthWrite: false, emissive: 0x203040 }); m.wine = toon({ color: 0x8a1030, emissive: 0x30040c });
  m.fruit = vc({ emissive: 0x2a1406 }); m.grape = vc({ emissive: 0x14041a });
  m.brick = vc({ map: T(512, 512, (g, w, h) => PT.brick(g, w, h, { base: '#a05a3a', rows: 16, cols: 6, seed: 9 })) }); m.bark = vc({ map: T(512, 512, (g, w, h) => PT.dirt(g, w, h, { base: '#8a5a30' }), [1 / 2, 1 / 2]) });
  m.iron = vc({ emissive: 0x08080a }); m.fireHole = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xff8a2a).multiplyScalar(1.6), fog: false }); m.fireOff = vc({ emissive: 0x100404 });
  m.thermo = em(T(128, 320, thermoTex), 0x302010); m.coalM = vc({ emissive: 0x040406 });
  m.shopWall = vc({ map: T(256, 256, ashlarTex({ base: '#efe0c0', seed: 7 })) }); m.tiles = vc({ map: T(256, 256, checkTex) }); m.wood = vc({ map: T(512, 512, (g, w, h) => PT.planks(g, w, h, { base: '#7a4a2a', n: 8, seed: 33 })) });
  m.velvet = vc({ map: T(128, 128, (g, w, h) => PT.fabric(g, w, h, { base: '#a01a3a', seed: 2 })) }); m.coin = vc({ emissive: 0x4a3008 });
  m.shopSign = em(T(1024, 200, signTex(['FRUITERER & CONFECTIONER'], { bg: '#1e3a2e', col: '#f0d070', rim: '#f0d070' })), 0x303020); m.shopSign.emissiveIntensity = 0.9;
  m.slate = em(T(512, 640, slateTex), 0x2a2a2a); m.slate.emissiveIntensity = 0.75; m.clock = em(T(256, 256, clockTex), 0x302818); m.street = new THREE.MeshBasicMaterial({ map: T(512, 512, streetTex), fog: false }); m.street.color.setScalar(1.0);
  m.jarC = toon({ color: 0xe8f4ff, transparent: true, opacity: 0.3, depthWrite: false, emissive: 0x203040 }); m.sweet = vc({ emissive: 0x2a1020 }); m.ledger = em(T(256, 200, signTex(['HIRE BOOK'], { bg: '#e8dcc0', col: '#5a2a1a' })), 0x201810);
  m.grass = toon({ map: T(512, 512, (g, w, h) => PT.grass(g, w, h, { base: '#4a8a3a' }), [1 / 6, 1 / 6]) }); m.gravel = toon({ map: T(512, 512, (g, w, h) => PT.dirt(g, w, h, { base: '#c8b490' }), [1 / 3, 1 / 3]) });
  m.wallS = vc({ map: T(512, 512, ashlarTex({})) }); m.hedge = vc({ emissive: 0x061206 });
  m.hills = new THREE.MeshBasicMaterial({ map: T(1024, 512, hillsTex({ clouds: 'rgba(255,220,200,0.55)' })), fog: false });
  m.hillsDay = new THREE.MeshBasicMaterial({ map: T(1024, 512, hillsTex({ top: '#3a78d0', hor: '#d8e8f4', far: '#8aa0c0', mid: '#5a7a6a', near: '#2e5a34', clouds: 'rgba(255,255,255,0.8)' })), fog: false });
  m.winDark = toon({ color: 0x1a2240, emissive: 0x0a0e1a }); m.winLit = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffc870).multiplyScalar(1.3), fog: false });
  return m; }

// ---------------------------------------------------------------- shared props
// a pineapple (kit-baked): egg body with the diamond skin + a crown of stiff leaves. (x,y,z) = base of the fruit, s = height in m.
function pine3(K, x, y, z, s, R, stone = false) { const r = s * 0.36;
  K.put(stone ? M.stoneP : M.skin, sph(1, 20, 16), x, y + s * 0.5, z, 0, R() * 6, 0, r, s * 0.52, r, 0xffffff);
  const n = stone ? 16 : 13; for (let i = 0; i < n; i++) { const a = i / n * TAU + R() * 0.3, tier = i % 3, L = s * (0.55 + 0.25 * (2 - tier) / 2) * (stone ? 0.8 : 1), tilt = 0.25 + tier * 0.3;
    K.put(stone ? M.stoneV : M.leafP, new THREE.ConeGeometry(s * 0.06, L, 4), x + Math.sin(a) * r * 0.15, y + s * 0.98 + L * 0.4 * Math.cos(tilt), z + Math.cos(a) * r * 0.15, tilt, a, 0, 1, 1, 0.35, stone ? 0xd0c0a0 : [0x3a8a3a, 0x2a6a30, 0x5a9a3a][tier]); } }
// a pineapple plant: rosette of long spiky leaves (+ a fruit on a stalk)
function plant(K, x, y, z, s, R, fruit) { for (let i = 0; i < 16; i++) { const a = i / 16 * TAU + R() * 0.4, L = s * (0.5 + R() * 0.35), tilt = 0.5 + R() * 0.6;
  K.put(M.leafP, new THREE.ConeGeometry(s * 0.045, L, 4), x + Math.sin(a) * L * 0.42 * Math.sin(tilt), y + L * 0.5 * Math.cos(tilt), z + Math.cos(a) * L * 0.42 * Math.sin(tilt), tilt, a, 0, 1, 1, 0.3, [0x4aa850, 0x5ab84a, 0x3a9a58, 0x7ab85a][i % 4]); }
  if (fruit) { K.beam(M.leafP, [x, y, z], [x, y + s * 0.4, z], s * 0.025, 0x5a7a3a); pine3(K, x, y + s * 0.38, z, s * 0.3, R); } }
const flameAt = (root, p, s = 0.06) => { const f = nond(mesh(root, plane(s, s * 2), M.flame, p[0], p[1] + s * 0.8, p[2], 0, 0, 0, false)); f.renderOrder = 6; return f; };
function candle(K, root, x, y, z, flames, glows) { K.put(M.white, cyl(0.012, 0.012, 0.12, 8), x, y + 0.06, z, 0, 0, 0, 1, 1, 1, 0xf8f2e0); flames.push(flameAt(root, [x, y + 0.12, z], 0.045)); glows.push(glowAt(root, [x, y + 0.16, z], 0.32, '#ffc870', 0.55)); }

// ================================================================= PARTY
function buildParty(root) { const R = PT.rng(1761), K = new Kit(), X = 5.5, ZB = -4, HT = 4.4; const flames = [], glows = [];
  K.box(M.floor, -X, X, -0.1, 0, ZB, 5, 0xffffff, 0.01); K.box(M.white, -X, X, HT, HT + 0.1, ZB, 5, 0xf0e8dc, 0.01);
  for (const [w, x, ry] of [[2 * X, 0, 0], [9, -X, Math.PI / 2], [9, X, -Math.PI / 2]]) { const p = mesh(root, planeUV(w, HT, w / 1.6, 1), M.panel, x === 0 ? 0 : x + (x < 0 ? 0.01 : -0.01), HT / 2, x === 0 ? ZB + 0.01 : 0.5, 0, ry, 0, false); p.receiveShadow = true; }
  K.box(M.white, -X, X, 0, 0.18, ZB, ZB + 0.05, 0xf4efe4, 0.01); K.box(M.white, -X, X, 1.02, 1.08, ZB, ZB + 0.06, 0xf4efe4, 0.01); K.box(M.white, -X, X, HT - 0.3, HT, ZB, ZB + 0.14, 0xf4efe4, 0.02);
  for (const s of [-1, 1]) { K.box(M.white, s * X - 0.05, s * X + 0.05, 1.02, 1.08, -4, 5, 0xf4efe4, 0.01); K.box(M.white, s * X - 0.12, s * X + 0.12, HT - 0.3, HT, -4, 5, 0xf4efe4, 0.02); }
  for (const x of [-4.6, -1.8, 1.8, 4.6]) K.box(M.white, x - 0.16, x + 0.16, 0, HT - 0.3, ZB, ZB + 0.12, 0xf8f4ec, 0.02);  // pilasters
  // tall windows with night + crimson drapes, either side of the fireplace
  for (const x of [-3.2, 3.2]) { mesh(root, plane(1.3, 2.4), M.night, x, 2.1, ZB + 0.02, 0, 0, 0, false); K.box(M.white, x - 0.72, x + 0.72, 0.84, 0.92, ZB, ZB + 0.18, 0xf4efe4, 0.02); K.box(M.white, x - 0.72, x + 0.72, 3.3, 3.4, ZB, ZB + 0.12, 0xf4efe4, 0.02);
    for (const dx of [-0.66, -0.22, 0.22, 0.66]) K.box(M.white, x + dx - 0.025, x + dx + 0.025, 0.9, 3.3, ZB, ZB + 0.06, 0xf4efe4, 0.005); for (const y of [1.5, 2.1, 2.7]) K.box(M.white, x - 0.66, x + 0.66, y - 0.02, y + 0.02, ZB, ZB + 0.06, 0xf4efe4, 0.005);
    for (const s of [-1, 1]) K.put(M.drape, cyl(0.2, 0.32, 3.5, 12), x + s * 0.85, 1.75, ZB + 0.25, 0, 0, s * 0.03, 1, 1, 0.6, 0xffffff); K.box(M.gilt, x - 1.15, x + 1.15, 3.5, 3.62, ZB, ZB + 0.3, 0xd8a840, 0.02); }
  // fireplace + mirror
  K.box(M.marble, -1.0, 1.0, 0, 1.25, ZB, ZB + 0.35, 0xffffff, 0.02); K.box(M.coalM, -0.6, 0.6, 0.05, 0.85, ZB + 0.3, ZB + 0.36, 0x1a1210, 0.01); K.box(M.marble, -1.15, 1.15, 1.25, 1.35, ZB, ZB + 0.45, 0xffffff, 0.02);
  mesh(root, plane(1.4, 1.5), M.mirror, 0, 2.3, ZB + 0.03, 0, 0, 0, false); K.box(M.gilt, -0.82, 0.82, 1.48, 1.56, ZB, ZB + 0.08, 0xe0b048, 0.02); K.box(M.gilt, -0.82, 0.82, 3.04, 3.14, ZB, ZB + 0.08, 0xe0b048, 0.02); for (const s of [-1, 1]) K.box(M.gilt, s * 0.78 - 0.04, s * 0.78 + 0.04, 1.5, 3.1, ZB, ZB + 0.08, 0xe0b048, 0.02);
  const fireG = glowAt(root, [0, 0.4, ZB + 0.5], 1.4, '#ff9a40', 0.5); flames.push(flameAt(root, [-0.15, 0.1, ZB + 0.33], 0.3), flameAt(root, [0.18, 0.1, ZB + 0.33], 0.24));
  // portraits on the side walls
  [[-X + 0.03, 2.5, -1.8, Math.PI / 2, 0], [-X + 0.03, 2.5, 1.6, Math.PI / 2, 1], [X - 0.03, 2.5, -1.0, -Math.PI / 2, 2]].forEach(([x, y, z, ry, i]) => { mesh(root, plane(0.9, 1.1), M.portraits[i], x + (x < 0 ? 0.04 : -0.04), y, z, 0, ry, 0, false); K.at(x, y, z, ry, () => { K.box(M.gilt, -0.55, 0.55, -0.66, -0.56, 0, 0.06, 0xd8a840, 0.01); K.box(M.gilt, -0.55, 0.55, 0.56, 0.66, 0, 0.06, 0xd8a840, 0.01); K.box(M.gilt, -0.55, -0.45, -0.66, 0.66, 0, 0.06, 0xd8a840, 0.01); K.box(M.gilt, 0.45, 0.55, -0.66, 0.66, 0, 0.06, 0xd8a840, 0.01); }); });
  K.put(M.rug, cyl(1, 1, 0.01, 4), 0, 0.006, -0.4, 0, Math.PI / 4, 0, 3.6, 1, 2.2);
  // dining table: white cloth, legs, chairs
  const TY = 0.78; K.box(M.cloth, -2.4, 2.4, TY - 0.05, TY, -1.25, 0.15, 0xffffff, 0.02); K.box(M.cloth, -2.45, 2.45, TY - 0.32, TY - 0.02, -1.3, 0.2, 0xf4f0e8, 0.02);
  for (const [x, z] of [[-2.25, -1.1], [2.25, -1.1], [-2.25, 0], [2.25, 0]]) K.box(M.wood, x - 0.05, x + 0.05, 0, TY - 0.32, z - 0.05, z + 0.05, 0x5a3420, 0.01);
  for (const x of [-1.6, -0.5, 0.6, 1.7]) { K.at(x, 0, -1.75, 0, () => { K.box(M.wood, -0.24, 0.24, 0.44, 0.5, -0.22, 0.22, 0x6a3a22, 0.02); K.box(M.velvet, -0.22, 0.22, 0.5, 0.56, -0.2, 0.2, 0xffffff, 0.03); K.box(M.wood, -0.24, 0.24, 0.5, 1.15, -0.24, -0.18, 0x6a3a22, 0.03); for (const [a, b] of [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]]) K.box(M.wood, a - 0.025, a + 0.025, 0, 0.44, b - 0.025, b + 0.025, 0x5a3020, 0.01); }); }
  // table dressing: plates, glasses, fruit bowls, candelabra
  for (const x of [-1.9, -1.0, 1.0, 1.9]) for (const z of [-0.95, -0.05]) { K.put(M.white, cyl(0.13, 0.11, 0.015, 20), x, TY + 0.008, z, 0, 0, 0, 1, 1, 1, 0xfaf6ee); K.put(M.gilt, new THREE.TorusGeometry(0.115, 0.006, 4, 24), x, TY + 0.018, z, Math.PI / 2, 0, 0, 1, 1, 1, 0xd8a840); K.put(M.silver, cyl(0.006, 0.006, 0.18, 6), x + 0.18, TY + 0.01, z, Math.PI / 2, 0, 0, 1, 1, 1, 0xd8dce4); }
  const glassM = []; for (const x of [-1.7, -0.8, 1.2, 2.1]) for (const z of [-1.08, 0.08]) { K.put(M.silver, cyl(0.03, 0.035, 0.01, 10), x, TY + 0.005, z, 0, 0, 0, 1, 1, 1, 0xd8dce4); K.put(M.silver, cyl(0.004, 0.004, 0.08, 6), x, TY + 0.05, z, 0, 0, 0, 1, 1, 1, 0xd8dce4); K.put(M.wine, sph(0.028, 10, 6), x, TY + 0.11, z, 0, 0, 0, 1, 0.8, 1); }
  for (const [x, z] of [[-1.35, -0.5], [1.35, -0.5]]) { K.put(M.silver, cyl(0.16, 0.06, 0.08, 20), x, TY + 0.05, z, 0, 0, 0, 1, 1, 1, 0xd8dce4); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; K.put(M.fruit, sph(0.05, 10, 8), x + Math.cos(a) * 0.08 * (i % 2 ? 1 : 0.4), TY + 0.13 + (i % 3) * 0.03, z + Math.sin(a) * 0.08, 0, 0, 0, 1, 1, 1, [0xf08a20, 0xe83a2a, 0xf0d040][i % 3]); }
    for (let i = 0; i < 8; i++) K.put(M.grape, sph(0.022, 8, 6), x + 0.12 + (i % 3) * 0.03, TY + 0.1 + Math.floor(i / 3) * 0.03, z + 0.08 - (i % 2) * 0.03, 0, 0, 0, 1, 1, 1, 0x6a2a7a); }
  for (const x of [-0.75, 0.75]) { K.put(M.silver, cyl(0.07, 0.09, 0.03, 14), x, TY + 0.015, -0.55, 0, 0, 0, 1, 1, 1, 0xdcdfe8); K.beam(M.silver, [x, TY, -0.55], [x, TY + 0.42, -0.55], 0.018, 0xdcdfe8, true, 8);
    for (const s of [-1, 0, 1]) { const cx = x + s * 0.16, cy = TY + 0.42 + (s === 0 ? 0.08 : 0); if (s) K.beam(M.silver, [x, TY + 0.38, -0.55], [cx, cy, -0.55], 0.01, 0xdcdfe8, true, 6); K.put(M.silver, cyl(0.03, 0.02, 0.03, 10), cx, cy, -0.55, 0, 0, 0, 1, 1, 1, 0xdcdfe8); candle(K, root, cx, cy + 0.015, -0.55, flames, glows); } }
  // the silver epergne (stand for the centrepiece)
  const [ex, , ez] = PN_SPOT.center; K.put(M.silver, cyl(0.2, 0.24, 0.04, 24), ex, TY + 0.02, ez, 0, 0, 0, 1, 1, 1, 0xe4e8f0); K.put(M.silver, lathe('eperg', [[0.02, 0], [0.05, 0.02], [0.025, 0.1], [0.03, 0.2], [0.07, 0.24], [0.16, 0.26], [0.17, 0.28], [0.0, 0.28]], 24), ex, TY + 0.02, ez, 0, 0, 0, 1, 1, 1, 0xe4e8f0);
  for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + 0.4; K.beam(M.silver, [ex, TY + 0.12, ez], [ex + Math.cos(a) * 0.3, TY + 0.2, ez + Math.sin(a) * 0.3], 0.008, 0xe4e8f0, true, 6); K.put(M.silver, cyl(0.07, 0.03, 0.03, 14), ex + Math.cos(a) * 0.3, TY + 0.21, ez + Math.sin(a) * 0.3, 0, 0, 0, 1, 1, 1, 0xe4e8f0); for (let k = 0; k < 3; k++) K.put(M.fruit, sph(0.03, 8, 6), ex + Math.cos(a) * 0.3 + (k - 1) * 0.025, TY + 0.25, ez + Math.sin(a) * 0.3, 0, 0, 0, 1, 1, 1, [0xe83a2a, 0xf0a020, 0x8a2a8a][(i + k) % 3]); }
  // chandelier
  K.beam(M.gilt, [0, HT, -0.5], [0, 3.35, -0.5], 0.015, 0xd8a840); K.put(M.gilt, sph(0.1, 12, 8), 0, 3.3, -0.5, 0, 0, 0, 1, 1.3, 1, 0xe0b048); K.put(M.gilt, new THREE.TorusGeometry(0.55, 0.02, 6, 32), 0, 3.15, -0.5, Math.PI / 2, 0, 0, 1, 1, 1, 0xe0b048);
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; const cx = Math.cos(a) * 0.55, cz = -0.5 + Math.sin(a) * 0.55; candle(K, root, cx, 3.17, cz, flames, glows); for (let k = 0; k < 3; k++) K.put(M.jar, sph(0.018, 6, 4), cx * (0.8 - k * 0.15), 3.05 - k * 0.06, -0.5 + (cz + 0.5) * (0.8 - k * 0.15), 0, 0, 0, 1, 1.4, 1); }
  K.build(root);
  // the hero pineapple on the epergne, and a sliced version on a plate (setCenter)
  const whole = new THREE.Group(); { const KP = new Kit(); pine3(KP, 0, 0, 0, 0.4, PT.rng(5)); KP.build(whole); } whole.position.set(ex, TY + 0.29, ez); root.add(whole);
  const sliced = new THREE.Group(); { const KP = new Kit(); KP.put(M.silver, cyl(0.2, 0.17, 0.02, 24), 0, 0.01, 0, 0, 0, 0, 1, 1, 1, 0xe4e8f0);
    for (let i = 0; i < 5; i++) KP.put(M.fruit, cyl(0.075, 0.075, 0.02, 16), -0.1 + i * 0.05, 0.035 + i * 0.002, 0.02 * (i % 2), 0.2 - i * 0.12, 0, Math.PI / 2 - 0.5, 1, 1, 1, 0xf8d850);
    pine3(KP, 0.12, 0.02, -0.04, 0.16, PT.rng(8)); KP.build(sliced); } sliced.position.set(ex, TY + 0.29, ez); root.add(sliced); sliced.visible = false;
  const dust = motes(root, 60, [-3, 3, 0.8, 3.4, -3, 1.5], 71, 0.008);
  return { flames, glows: [...glows, fireG], whole, sliced, dust };
}

// ================================================================= PINERY
function buildPinery(root) { const R = PT.rng(1764), K = new Kit(), X = 7, ZB = -3, HT = 4.2, ZF = 3, HF = 1.4;
  const gr = mesh(root, planeUV(200, 200, 200 / 6, 200 / 6), M.grass, 0, -0.01, -40, -Math.PI / 2, 0, 0, false); gr.receiveShadow = true;
  K.box(M.gravel, -X, X, -0.05, 0.0, ZB, ZF, 0xb8a888, 0.01);
  K.box(M.brick, -X - 0.3, X + 0.3, 0, HT + 0.4, ZB - 0.4, ZB, 0xffffff, 0.02); K.box(M.brick, -X - 0.3, X + 0.3, HT + 0.4, HT + 0.55, ZB - 0.5, ZB + 0.1, 0xd8c0a0, 0.02);
  K.box(M.brick, -X, X, 0, 0.6, ZF, ZF + 0.3, 0xffffff, 0.02); // front dwarf wall
  // flue along the back wall
  K.box(M.brick, -X + 0.4, X - 0.4, 0, 0.5, ZB, ZB + 0.45, 0xe8c8b0, 0.02);
  // glazing: roof slope from (HT, ZB) to (HF, ZF), front glass ZF from 0.6 to HF, end walls
  const roofL = Math.hypot(ZF - ZB, HT - HF), roofA = Math.atan2(HT - HF, ZF - ZB);
  const roof = mesh(root, plane(2 * X, roofL), M.glass, 0, (HT + HF) / 2, (ZB + ZF) / 2, -Math.PI / 2 + roofA, 0, 0, false); roof.renderOrder = 4; roof.castShadow = false;
  const front = mesh(root, plane(2 * X, HF - 0.6), M.glass, 0, (HF + 0.6) / 2, ZF + 0.15, 0, 0, 0, false); front.renderOrder = 4; front.castShadow = false;
  for (let x = -X; x <= X + 0.01; x += 0.7) { K.beam(M.white, [x, HT, ZB], [x, HF, ZF], 0.035, 0xf4f0e6); K.beam(M.white, [x, HF, ZF + 0.15], [x, 0.6, ZF + 0.15], 0.03, 0xf4f0e6); }
  K.beam(M.white, [-X, HF, ZF + 0.12], [X, HF, ZF + 0.12], 0.06, 0xf4f0e6); K.beam(M.white, [-X, (HT + HF) / 2, (ZB + ZF) / 2], [X, (HT + HF) / 2, (ZB + ZF) / 2], 0.04, 0xf4f0e6);
  for (const s of [-1, 1]) { const ew = mesh(root, plane(ZF - ZB, HT), M.glass, s * X, HT / 2, (ZB + ZF) / 2, 0, Math.PI / 2, 0, false); ew.renderOrder = 4; ew.castShadow = false; K.beam(M.white, [s * X, 0, ZB], [s * X, HT, ZB], 0.06, 0xf4f0e6); K.beam(M.white, [s * X, 0, ZF], [s * X, HF, ZF], 0.06, 0xf4f0e6); }
  // the bark pit: brick kerb + tan bark + rows of plants
  K.box(M.brick, -3.6, 6.4, 0, 0.55, -1.9, 1.7, 0xffffff, 0.02); K.box(M.bark, -3.4, 6.2, 0.55, 0.6, -1.7, 1.5, 0xffffff, 0.01);
  for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) { const x = -2.9 + i * 1.15 + (j % 2) * 0.5, z = -1.3 + j * 1.25; plant(K, x, 0.6, z, 0.8 + R() * 0.2, R, (i + j) % 3 !== 1); }
  // furnace in the back wall (left) + coal heap + shovel; thermometer
  const FX = -5.9; K.box(M.brick, FX - 0.7, FX + 0.7, 0, 1.4, ZB, ZB + 0.6, 0xe0b8a0, 0.02); K.box(M.iron, FX - 0.32, FX + 0.32, 0.25, 0.8, ZB + 0.6, ZB + 0.64, 0x2a2a30, 0.01);
  const hole = mesh(root, plane(0.44, 0.34), M.fireHole, FX, 0.52, ZB + 0.66, 0, 0, 0, false); const fireG = glowAt(root, [FX, 0.55, ZB + 0.8], 1.1, '#ff8a30', 0.6);
  for (let i = 0; i < 26; i++) { const a = R() * TAU, d = R() * 0.5; K.put(M.coalM, lumpGeo(i, 0, 0.3), FX + 1.3 + Math.cos(a) * d, 0.06 + (0.5 - d) * 0.4 * R(), ZB + 1.1 + Math.sin(a) * d * 0.6, 0, R() * 6, 0, 0.1, 0.08, 0.1, 0x1a1a22); }
  K.beam(M.wood, [FX + 0.9, 0, ZB + 0.7], [FX + 0.75, 1.2, ZB + 0.25], 0.025, 0x7a5030); K.box(M.iron, FX + 0.82, FX + 1.02, 0, 0.04, ZB + 0.6, ZB + 0.9, 0x3a3a40, 0.01);
  K.build(root);
  const thermo = mesh(root, plane(0.22, 0.55), M.thermo, 1.2, 1.9, ZB + 0.02, 0, 0, 0, false);
  const sky = mesh(root, plane(400, 160), M.hillsDay, 0, 40, -150, 0, 0, 0, false);
  const steam = motes(root, 90, [-5.5, 5.5, 0.7, 3.4, -1.8, 1.6], 33, 0.012); const shafts = [-3, 0, 3].map((x) => shaftAt(root, [x, 2.2, 0.2], 1.6, 4.4, 0, 0.5, 0.0, 0xfff0c0));
  return { hole, fireG, thermo, sky, steam, shafts };
}

// ================================================================= SHOP
function buildShop(root) { const R = PT.rng(1770), K = new Kit(), X = 4.6, ZB = -3.4, HT = 3.5; const glows = [];
  const fl = mesh(root, planeUV(2 * X, 8, 2 * X / 1.2, 8 / 1.2), M.tiles, 0, 0.001, 0.6, -Math.PI / 2, 0, 0, false); fl.receiveShadow = true;
  K.box(M.shopWall, -X, X, 0, HT, ZB - 0.1, ZB, 0xffffff, 0.01); K.box(M.shopWall, -X - 0.1, -X, 0, HT, ZB, 4.6, 0xffffff, 0.01); K.box(M.white, -X, X, HT, HT + 0.1, ZB, 4.6, 0xe8dcc4, 0.01);
  K.box(M.wood, X, X + 0.1, 0, HT, ZB, 4.6, 0x6a3a22, 0.01);
  for (let x = -X + 0.3; x < X; x += 1.2) K.box(M.wood, x - 0.06, x + 0.06, HT - 0.12, HT, ZB, 4.6, 0x5a3420, 0.01); // ceiling beams
  // back shelving with fruit and sweet jars
  K.box(M.wood, -3.8, 3.8, 0, 2.7, ZB, ZB + 0.5, 0xb88050, 0.02); for (const y of [0.9, 1.5, 2.1]) K.box(M.wood, -3.75, 3.75, y, y + 0.05, ZB + 0.02, ZB + 0.62, 0xd09a60, 0.01);
  K.box(M.wood, -3.7, 3.7, 0.1, 2.65, ZB + 0.01, ZB + 0.03, 0xb07a4a, 0.005);
  for (let i = 0; i < 10; i++) { const x = -3.4 + i * 0.75; for (const y of [0.95, 1.55]) { const kind = (i + (y > 1 ? 1 : 0)) % 4; K.box(M.wood, x - 0.3, x + 0.3, y + 0.05, y + 0.16, ZB + 0.08, ZB + 0.58, 0xe0b078, 0.01);
    for (let k = 0; k < 9; k++) K.put(kind === 3 ? M.grape : M.fruit, sph(kind === 3 ? 0.045 : 0.075, 10, 8), x - 0.21 + (k % 4) * 0.14, y + 0.22 + Math.floor(k / 4) * 0.07, ZB + 0.3 + (k % 2) * 0.16, 0, 0, 0, 1, 1, 1, [0xf08a20, 0xe83a2a, 0xf0e040, 0x6a2a7a][kind]); } }
  for (let i = 0; i < 9; i++) { const x = -3.3 + i * 0.82; K.put(M.sweet, cyl(0.1, 0.1, 0.22, 12), x, 2.27, ZB + 0.3, 0, 0, 0, 1, 1, 1, [0xff6a9a, 0x6ad0ff, 0xffd040, 0x9aff6a][i % 4]); K.put(M.jarC, cyl(0.13, 0.13, 0.36, 14), x, 2.3, ZB + 0.3, 0, 0, 0); K.put(M.gilt, cyl(0.1, 0.12, 0.05, 14), x, 2.5, ZB + 0.3, 0, 0, 0, 1, 1, 1, 0xd8a840); }
  // counter
  K.box(M.wood, -2.6, 2.6, 0, 0.92, -1.45, -0.75, 0x9a6038, 0.02); K.box(M.wood, -2.7, 2.7, 0.92, 0.97, -1.5, -0.7, 0xc08850, 0.02); for (let x = -2.3; x <= 2.31; x += 0.92) K.box(M.wood, x - 0.36, x + 0.36, 0.15, 0.8, -0.76, -0.72, 0x7a4528, 0.02);
  // dome, cushion (the pineapple is a separate group), scales, coins, ledger
  const [dx, dy, dz] = PN_SPOT.dome; K.put(M.velvet, cyl(0.2, 0.22, 0.08, 20), dx, dy + 0.04, dz, 0, 0, 0, 1, 1, 1, 0xffffff); K.put(M.gilt, new THREE.TorusGeometry(0.21, 0.012, 6, 24), dx, dy + 0.08, dz, Math.PI / 2, 0, 0, 1, 1, 1, 0xd8a840);
  K.put(M.wood, cyl(0.26, 0.27, 0.03, 24), dx, dy + 0.015, dz, 0, 0, 0, 1, 1, 1, 0x4a2a18);
  const SX = -1.5; K.put(M.gilt, cyl(0.12, 0.14, 0.03, 16), SX, dy + 0.015, dz, 0, 0, 0, 1, 1, 1, 0xd8a840); K.beam(M.gilt, [SX, dy, dz], [SX, dy + 0.45, dz], 0.014, 0xd8a840, true, 8); K.beam(M.gilt, [SX - 0.25, dy + 0.45, dz], [SX + 0.25, dy + 0.45, dz], 0.01, 0xd8a840, true, 6);
  for (const s of [-1, 1]) { for (const d of [-1, 1]) K.beam(M.gilt, [SX + s * 0.25, dy + 0.45, dz], [SX + s * 0.25 + d * 0.06, dy + 0.2, dz], 0.003, 0xd8a840); K.put(M.gilt, cyl(0.08, 0.05, 0.02, 14), SX + s * 0.25, dy + 0.2, dz, 0, 0, 0, 1, 1, 1, 0xe0b048); }
  K.put(M.ledger, new THREE.BoxGeometry(0.3, 0.03, 0.22), -0.6, dy + 0.015, -1.0, 0, 0.2, 0);
  // slate on the left wall, clock + sign on the back
  K.box(M.wood, -2.8, 2.8, 2.78, 3.2, ZB, ZB + 0.06, 0x2a1a10, 0.01); K.build(root);
  mesh(root, plane(5.4, 0.38), M.shopSign, 0, 2.99, ZB + 0.08, 0, 0, 0, false);
  const slate = mesh(root, plane(0.9, 1.12), M.slate, -X + 0.03, 1.75, -1.6, 0, Math.PI / 2, 0, false);
  const clock = mesh(root, plane(0.42, 0.42), M.clock, 3.2, 3.0, ZB + 0.08, 0, 0, 0, false); const hands = [0, 1].map((i) => { const h = mesh(root, new THREE.BoxGeometry(0.012, i ? 0.17 : 0.12, 0.005), M.coalM, 3.2, 3.0, ZB + 0.1, 0, 0, 0, false); h.geometry.translate(0, i ? 0.08 : 0.055, 0); return h; });
  // the street window in the left wall (small panes)
  mesh(root, plane(2.6, 2.0), M.street, -X + 0.02, 1.6, 1.6, 0, Math.PI / 2, 0, false); { const KW = new Kit(); for (let z = 0.3; z <= 2.91; z += 0.43) KW.box(M.white, -X, -X + 0.06, 0.6, 2.6, z - 0.025, z + 0.025, 0xf4efe4, 0.005); for (let y = 0.6; y <= 2.61; y += 0.4) KW.box(M.white, -X, -X + 0.06, y - 0.025, y + 0.025, 0.3, 2.9, 0xf4efe4, 0.005); KW.build(root); }
  // the hero pineapple under its glass dome
  const pine = new THREE.Group(); { const KP = new Kit(); pine3(KP, 0, 0, 0, 0.34, PT.rng(5)); KP.build(pine); } pine.position.set(dx, dy + 0.085, dz); root.add(pine);
  const dome = mesh(root, new THREE.SphereGeometry(0.24, 24, 12, 0, TAU, 0, Math.PI / 2), M.jarC, dx, dy + 0.08, dz, 0, 0, 0, false); dome.scale.set(1, 2.1, 1); dome.renderOrder = 5; dome.castShadow = false;
  const coins = new THREE.Group(); { const KC = new Kit(); for (let i = 0; i < 9; i++) { const a = i * 2.4, d = 0.05 + 0.06 * Math.sqrt(i), n = 9 - i; for (let k = 0; k < n; k++) KC.put(M.coin, cyl(0.035, 0.035, 0.012, 14), Math.cos(a) * d + (R() - 0.5) * 0.006, 0.006 + k * 0.013, Math.sin(a) * d, (R() - 0.5) * 0.1, 0, (R() - 0.5) * 0.1, 1, 1, 1, 0xf0c040); } KC.build(coins); }
  coins.position.set(-1.05, dy, -1.05); root.add(coins);
  const shafts = [shaftAt(root, [-3.2, 1.6, 0.8], 1.6, 3.6, Math.PI / 2, -0.5, 0.0, 0xfff0c8), shaftAt(root, [-3.2, 1.6, 2.2], 1.4, 3.6, Math.PI / 2, -0.5, 0.0, 0xfff0c8)];
  const dust = motes(root, 70, [-4, 2, 0.4, 3, -2.5, 2.5], 41, 0.009);
  return { pine, dome, coins, slate, clock, hands, shafts, dust };
}

// ================================================================= DUNMORE
function buildDunmore(root) { const R = PT.rng(1761), K = new Kit(), WZ = -8;
  const gr = mesh(root, planeUV(400, 400, 400 / 6, 400 / 6), M.grass, 0, 0, -100, -Math.PI / 2, 0, 0, false); gr.receiveShadow = true;
  mesh(root, planeUV(3, 30, 3 / 3, 30 / 3), M.gravel, 0, 0.01, 4, -Math.PI / 2, 0, 0, false).receiveShadow = true;
  // the long garden wall with hothouse lean-tos and urn chimneys
  K.box(M.wallS, -40, 40, 0, 4.2, WZ - 0.6, WZ, 0xffffff, 0.02); K.box(M.wallS, -40, 40, 4.2, 4.4, WZ - 0.7, WZ + 0.1, 0xd8c8a8, 0.02);
  for (const x of [-34, -27, -20, -13, 13, 20, 27, 34]) { K.box(M.wallS, x - 0.35, x + 0.35, 4.4, 4.7, WZ - 0.5, WZ - 0.1, 0xd0c0a0, 0.02); K.put(M.stoneV, lathe('urn', [[0.0, 0], [0.18, 0], [0.12, 0.15], [0.3, 0.45], [0.26, 0.75], [0.16, 0.85], [0.0, 0.9]], 16), x, 4.7, WZ - 0.3, 0, 0, 0, 1, 1, 1, 0xe0d0b0); }
  for (const s of [-1, 1]) { const x0 = s * 6.5, x1 = s * 30; const a = Math.min(x0, x1), b = Math.max(x0, x1); K.box(M.wallS, a, b, 0, 0.7, WZ, WZ + 2.6, 0xc8b898, 0.02);
    for (let x = a; x <= b + 0.01; x += 1.0) K.beam(M.white, [x, 3.6, WZ], [x, 0.7, WZ + 2.6], 0.03, 0xf0ece0); K.beam(M.white, [a, 0.7, WZ + 2.6], [b, 0.7, WZ + 2.6], 0.05, 0xf0ece0); }
  // the pavilion: terrace, base block with arched doorway and pilasters, octagonal drum, the giant stone pineapple
  K.box(M.wallS, -6, 6, 0, 0.45, WZ - 1, WZ + 4.2, 0xd8c8a8, 0.02); K.box(M.wallS, -5.6, 5.6, 0.45, 0.6, WZ - 1, WZ + 3.8, 0xe0d0b0, 0.02);
  K.box(M.wallS, -4.2, 4.2, 0.6, 4.4, WZ - 1, WZ + 3.2, 0xe8dcc0, 0.02); K.box(M.wallS, -4.5, 4.5, 4.4, 4.75, WZ - 1.2, WZ + 3.5, 0xf0e4c8, 0.03); K.box(M.wallS, -4.6, 4.6, 4.75, 4.9, WZ - 1.3, WZ + 3.6, 0xd8c8a8, 0.02);
  for (const x of [-3.7, -2.3, 2.3, 3.7]) K.box(M.wallS, x - 0.22, x + 0.22, 0.6, 4.4, WZ + 3.2, WZ + 3.4, 0xf4ead2, 0.03);
  K.box(M.coalM, -0.85, 0.85, 0.6, 2.9, WZ + 3.18, WZ + 3.22, 0x2a2420, 0.01); K.put(M.coalM, cyl(0.85, 0.85, 0.04, 20, false), 0, 2.9, WZ + 3.2, Math.PI / 2, 0, 0, 1, 1, 1, 0x2a2420);
  K.put(M.wallS, new THREE.TorusGeometry(0.98, 0.14, 6, 20, Math.PI), 0, 2.9, WZ + 3.26, 0, 0, 0, 1, 1, 1, 0xf6ecd4); for (const s of [-1, 1]) K.box(M.wallS, s * 0.98 - 0.14, s * 0.98 + 0.14, 0.6, 2.9, WZ + 3.2, WZ + 3.34, 0xf6ecd4, 0.02);
  K.put(M.wallS, cyl(0.12, 0.12, 0.3, 12), 0, 3.95, WZ + 3.3, 0, 0, 0, 1, 1, 1, 0xf6ecd4); // keystone
  for (const s of [-1, 1]) { K.box(M.winDark, s * 3.0 - 0.35, s * 3.0 + 0.35, 2.0, 3.4, WZ + 3.18, WZ + 3.22, 0x1a2240, 0.01); K.box(M.wallS, s * 3.0 - 0.45, s * 3.0 + 0.45, 3.4, 3.55, WZ + 3.18, WZ + 3.3, 0xf6ecd4, 0.01); }
  K.put(M.wallS, cyl(2.6, 2.8, 1.7, 8), 0, 5.75, WZ + 1.1, 0, Math.PI / 8, 0, 1, 1, 1, 0xe8dcc0); K.put(M.wallS, cyl(2.75, 2.75, 0.2, 8), 0, 6.6, WZ + 1.1, 0, Math.PI / 8, 0, 1, 1, 1, 0xf0e4c8);
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + Math.PI / 8 + Math.PI / 8; if (Math.cos(a) < -0.3) continue; K.put(M.winDark, new THREE.BoxGeometry(0.5, 0.9, 0.05), Math.sin(a) * 2.62, 5.7, WZ + 1.1 + Math.cos(a) * 2.62, 0, a, 0, 1, 1, 1, 0x1a2240); }
  // the fruit: lathe egg, stone diamond skin; stone sepal leaves at the foot curling out; the crown on top
  K.put(M.stoneP, lathe('dunfruit', [[0.0, 0], [1.6, 0.15], [2.45, 1.4], [2.7, 3.0], [2.45, 4.6], [1.7, 5.8], [0.7, 6.4], [0.0, 6.55]], 32), 0, 6.7, WZ + 1.1, 0, 0, 0, 1, 1, 1, 0xffffff);
  for (let i = 0; i < 20; i++) { const a = i / 20 * TAU; K.put(M.stoneV, new THREE.ConeGeometry(0.32, 1.6, 4), Math.sin(a) * 2.1, 7.0, WZ + 1.1 + Math.cos(a) * 2.1, 1.35, a, 0, 1, 1, 0.3, 0xe4d6b8); }
  for (let t = 0; t < 3; t++) for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + t * 0.26, L = 2.6 - t * 0.6, tilt = 0.25 + (2 - t) * 0.28;
    K.put(M.stoneV, new THREE.ConeGeometry(0.28, L, 4), Math.sin(a) * (0.4 + 0.3 * Math.sin(tilt)), 13.1 + L * 0.45 * Math.cos(tilt), WZ + 1.1 + Math.cos(a) * (0.4 + 0.3 * Math.sin(tilt)), tilt, a, 0, 1, 1, 0.35, [0xe8dcc0, 0xd8caac, 0xf0e4cc][t]); }
  // clipped yews, gateway with pineapple-topped posts and an iron gate
  for (const [x, z] of [[-4.5, 2], [4.5, 2], [-4.5, 7], [4.5, 7], [-9, -3], [9, -3]]) { K.put(M.hedge, new THREE.ConeGeometry(0.75, 2.6, 10), x, 1.3, z, 0, 0, 0, 1, 1, 1, 0x2a5a2e); }
  const [gx, , gz] = PN_SPOT.gate; for (const s of [-1, 1]) { const px = s * gx; K.box(M.wallS, px - 0.45, px + 0.45, 0, 2.6, gz - 0.45, gz + 0.45, 0xe0d2b4, 0.03); K.box(M.wallS, px - 0.55, px + 0.55, 2.6, 2.8, gz - 0.55, gz + 0.55, 0xf0e4c8, 0.03); K.box(M.wallS, px - 0.38, px + 0.38, 2.8, 2.95, gz - 0.38, gz + 0.38, 0xe0d2b4, 0.02);
    pine3(K, px, 2.95, gz, 1.0, R, true); K.box(M.wallS, px + s * 0.45, px + s * 9, 0, 1.2, gz - 0.2, gz + 0.2, 0xd0c0a0, 0.02); }
  for (let x = -gx + 0.5; x <= gx - 0.5 + 0.01; x += 0.14) K.beam(M.iron, [x, 0, gz], [x, 1.9 + 0.25 * Math.cos(x / gx * 1.5), gz], 0.018, 0x1a1a22, true, 5);
  for (const y of [0.25, 1.6]) K.beam(M.iron, [-gx + 0.45, y, gz], [gx - 0.45, y, gz], 0.03, 0x1a1a22);
  // trees behind the wall
  for (let i = 0; i < 22; i++) { const x = (R() - 0.5) * 90, z = -16 - R() * 30; if (Math.abs(x) < 7 && z > -22) continue; const s = 2 + R() * 2; K.beam(M.wood, [x, 0, z], [x, 2.5 * s, z], 0.15 * s, 0x4a3a2a, true, 6); K.put(M.hedge, lumpGeo(i, 1, 0.3), x, 3.2 * s, z, 0, R() * 6, 0, 1.6 * s, 1.3 * s, 1.6 * s, [0x2e5a34, 0x3a6a3a, 0x24482a][i % 3]); }
  K.build(root);
  const hills = [-1, 0, 1].map((i) => { const a = i * 0.6; return mesh(root, plane(560, 280), M.hills, Math.sin(a) * 320, 60, -320 * Math.cos(a), 0, -a, 0, false); });
  const lit = [-1, 1].map((s) => mesh(root, plane(0.66, 1.34), M.winLit, s * 3.0, 2.7, WZ + 3.24, 0, 0, 0, false));
  const pollen = motes(root, 70, [-8, 8, 0.3, 5, -4, 12], 19, 0.014);
  return { hills, lit, pollen };
}

// ================================================================= lights, grades, API
const SET_LIGHT = {
  party: { top: '#000000', hor: '#1a1020', fog: '#1a1020', fogN: 10, fogF: 40, sky: '#ffe8d0', ground: '#2a2030', hemiI: 0.8, fillCol: '#5a70e0', fillI: 0.5, sunCol: '#fff0e0', sunI: 2.0, az: -30, el: 48, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff0e0', fxTint: '#ffffff', shafts: 0 },
  feast: { top: '#000000', hor: '#201018', fog: '#201018', fogN: 10, fogF: 40, sky: '#ffcc88', ground: '#3a2018', hemiI: 0.82, fillCol: '#6a5ad0', fillI: 0.4, sunCol: '#ffc888', sunI: 2.4, az: 30, el: 46, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff0dc', fxTint: '#ffffff', shafts: 0 },
  pineryDay: { top: '#3a7ad8', hor: '#d8ecf8', fog: '#d8ecf4', fogN: 30, fogF: 300, sky: '#a8c8f0', ground: '#5a5a38', hemiI: 0.82, fillCol: '#7a90e0', fillI: 0.36, sunCol: '#fff0d0', sunI: 3.6, az: 20, el: 50, disc: '#fffbe8', discSize: 0.002, clouds: true, stars: 0, cardTint: '#ffffff', fxTint: '#ffffff', shafts: 0.5 },
  pineryNight: { top: '#04081e', hor: '#18245a', fog: '#121a40', fogN: 14, fogF: 120, sky: '#5a6ab8', ground: '#2a1a20', hemiI: 0.62, fillCol: '#4a5ad0', fillI: 0.5, sunCol: '#9ab0ff', sunI: 1.3, az: 40, el: 40, disc: '#000000', clouds: false, shadow: true, stars: 1, cardTint: '#f0e8f0', fxTint: '#ffffff', shafts: 0 },
  shop: { top: '#000000', hor: '#3a2a24', fog: '#3a2a24', fogN: 12, fogF: 40, sky: '#fff0d8', ground: '#4a3a30', hemiI: 1.15, fillCol: '#7a88d0', fillI: 0.36, sunCol: '#ffe0b0', sunI: 2.8, az: -70, el: 34, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff4e8', fxTint: '#ffffff', shafts: 0 },
  shopMorning: { top: '#000000', hor: '#2a3040', fog: '#2a3040', fogN: 12, fogF: 40, sky: '#e8f0ff', ground: '#3a3a40', hemiI: 1.12, fillCol: '#7a90e0', fillI: 0.4, sunCol: '#fff4dc', sunI: 3.0, az: -80, el: 22, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#f8f6ff', fxTint: '#ffffff', shafts: 0 },
  dunmoreGold: { top: '#3a4aa0', hor: '#ffc890', fog: '#f0c0a0', fogN: 40, fogF: 380, sky: '#9a90d8', ground: '#4a4a38', hemiI: 0.86, fillCol: '#6a78d8', fillI: 0.36, sunCol: '#ffd0a0', sunI: 3.4, az: 55, el: 22, disc: '#fff0c8', discSize: 0.004, clouds: true, stars: 0, cardTint: '#fff0e0', fxTint: '#fff6ea', shafts: 0.4 },
  dunmoreDay: { top: '#3a78d0', hor: '#d0e4f4', fog: '#d8e8f4', fogN: 40, fogF: 380, sky: '#a8c0f0', ground: '#5a6a48', hemiI: 0.8, fillCol: '#7d93e6', fillI: 0.36, sunCol: '#ffecc8', sunI: 3.8, az: 35, el: 38, disc: '#fffbe8', discSize: 0.002, clouds: true, stars: 0, cardTint: '#ffffff', fxTint: '#ffffff', shafts: 0 },
};
// premium look: deep shadows (small lift), strong contrast + saturation, warm highlights / cool shadows
const SET_GRADE = {
  party: { look: 'office', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.02, con: 1.36, sat: 1.22, lift: [0.010, 0.007, 0.014], tS: ['#1e2a6a', 0.24], tH: ['#ffd8a8', 0.06], bloom: [0.42, 0.8], hal: [0.2, '#ff9a50'], vig: [0.4, 0.44, '#1a0a14'] } },
  feast: { look: 'office', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.04, con: 1.36, sat: 1.28, lift: [0.012, 0.007, 0.010], tS: ['#3a1a5a', 0.2], tH: ['#ffd090', 0.14], bloom: [0.5, 0.7], hal: [0.32, '#ffb050'], vig: [0.42, 0.44, '#1a0808'] } },
  pineryDay: { look: 'day', over: { satS: 0.95, satH: 0.92, piv: 0.4, lift: [0.01, 0.008, 0.014], exp: 1.02, con: 1.30, sat: 1.30, tS: ['#2a4a7a', 0.14], tH: ['#fff0c8', 0.06], bloom: [0.42, 0.82], vig: [0.26, 0.5, '#1a2a3a'] } },
  pineryNight: { look: 'night', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.06, con: 1.34, sat: 1.24, lift: [0.008, 0.008, 0.022], tS: ['#1a2a8a', 0.26], tH: ['#ffb070', 0.14], bloom: [0.55, 0.64], hal: [0.36, '#ff7a30'], vig: [0.48, 0.4, '#04040e'] } },
  shop: { look: 'office', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.2, con: 1.32, sat: 1.24, lift: [0.012, 0.008, 0.012], tS: ['#3a2a6a', 0.18], tH: ['#ffd090', 0.1], bloom: [0.42, 0.78], hal: [0.24, '#ffa050'], vig: [0.34, 0.46, '#2a1420'] } },
  shopMorning: { look: 'office', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.2, con: 1.30, sat: 1.2, lift: [0.010, 0.010, 0.016], tS: ['#2a3a7a', 0.2], tH: ['#fff0d0', 0.08], bloom: [0.44, 0.76], hal: [0.22, '#ffd0a0'], vig: [0.32, 0.46, '#141a2a'] } },
  dunmoreGold: { look: 'golden', over: { satS: 0.92, satH: 0.92, piv: 0.4, lift: [0.01, 0.008, 0.016], exp: 1.04, con: 1.32, sat: 1.12, tS: ['#3a3a8a', 0.18], tH: ['#ffc890', 0.1], bloom: [0.44, 0.76], hal: [0.26, '#ffa860'], vig: [0.3, 0.48, '#1e1a3a'] } },
  dunmoreDay: { look: 'day', over: { satS: 0.95, satH: 0.92, piv: 0.4, lift: [0.01, 0.008, 0.016], exp: 1.01, con: 1.30, sat: 1.26, tS: ['#3a4a8a', 0.14], tH: ['#ffe8c8', 0.05], bloom: [0.4, 0.84], vig: [0.24, 0.5, '#3a3a5a'] } },
};

export function buildPN(ctx) {
  initDoh(ctx); ({ THREE, PT } = H); M = materials();
  const ST = { mood: 'party', fire: 0.5, coins: 0, hour: 9 };
  let pa, pi, sh, du;
  const API = makeAPI(ctx, { prefix: 'pn_', origin: PN_ORIGIN, groupOf: GROUP_OF, light: SET_LIGHT, grade: SET_GRADE,
    base: { party: 'office', feast: 'office', pineryDay: 'day', pineryNight: 'office', shop: 'office', shopMorning: 'office', dunmoreGold: 'day', dunmoreDay: 'day' },
    practicals: (name, F, W3) => { const fl = 1 + 0.06 * Math.sin(F * 0.7) + 0.04 * Math.sin(F * 1.9);
      if (name === 'party' || name === 'feast') { const k = name === 'feast' ? 1.15 : 1; return [{ p: W3('party', [0, 3.0, -0.5]), col: '#ffe2c0', I: 4.5 * fl * k, d: 9 }, { p: W3('party', [0.6, 1.9, 0.8]), col: '#ffe0b8', I: 1.4 * fl * k, d: 4 }, { p: W3('party', [0, 0.6, -3.3]), col: '#ff9a4a', I: 1.8 * fl, d: 5 }, { p: W3('party', [3.5, 2.6, 3]), col: '#8a9aff', I: 1.6, d: 9 }]; }
      if (name === 'pineryDay') return [{ p: W3('pinery', [0, 3.2, 1]), col: '#fff8e0', I: 2.4, d: 12 }, { p: W3('pinery', [-5.9, 0.6, -1.8]), col: '#ff8a3a', I: 2.0 * ST.fire * fl, d: 4 }];
      if (name === 'pineryNight') return [{ p: W3('pinery', [-5.9, 0.9, -1.4]), col: '#ff8a3a', I: 7 * ST.fire * fl, d: 7 }, { p: W3('pinery', [3, 3.4, 2]), col: '#7a8aff', I: 3.0, d: 12 }, { p: W3('pinery', [-2, 2.2, 1.5]), col: '#ffb060', I: 2.2 * fl, d: 6 }];
      if (name === 'shop' || name === 'shopMorning') return [{ p: W3('shop', [-3.2, 2.2, 1.6]), col: name === 'shop' ? '#ffe0b0' : '#fff4e0', I: 10, d: 10 }, { p: W3('shop', [0.4, 2.3, 0.2]), col: '#ffd8a0', I: 8, d: 7 }, { p: W3('shop', [2.6, 2.4, 2.2]), col: '#8a9aff', I: 4, d: 9 }, { p: W3('shop', [-0.5, 2.5, -1.9]), col: '#ffd8a8', I: 7, d: 5 }];
      if (name === 'dunmoreGold') return [{ p: W3('dunmore', [0, 2.2, -4.0]), col: '#ffc870', I: 3.0, d: 6 }];
      return []; },
    tick: (f, cur) => { const T = f / 30;
      if (cur === 'party' && pa) { tickMotes(pa.dust, f, 0.25); pa.flames.forEach((m, i) => { m.scale.set(1 + 0.08 * Math.sin(f * 0.9 + i), 1 + 0.15 * Math.sin(f * 1.3 + i * 2), 1); }); pa.glows.forEach((g, i) => (g.material.opacity = (g.userData.op || 0.5) * (0.9 + 0.1 * Math.sin(f * 0.8 + i)))); }
      if (cur === 'pinery' && pi) { tickMotes(pi.steam, f, 0.35); const fl = 0.85 + 0.15 * Math.sin(f * 0.9) + 0.05 * Math.sin(f * 2.3); pi.fireG.material.opacity = (ST.mood === 'pineryNight' ? 0.85 : 0.45) * ST.fire * fl; pi.hole.material = ST.fire > 0.1 ? M.fireHole : M.fireOff;
        pi.shafts.forEach((s, i) => (s.material.opacity = ST.mood === 'pineryDay' ? 0.16 + 0.03 * Math.sin(f * 0.05 + i) : 0)); pi.sky.material = ST.mood === 'pineryDay' ? M.hillsDay : M.night; }
      if (cur === 'shop' && sh) { tickMotes(sh.dust, f, 0.3); sh.shafts.forEach((s, i) => (s.material.opacity = ST.mood === 'shopMorning' ? 0.22 + 0.03 * Math.sin(f * 0.05 + i) : 0.1)); sh.coins.scale.set(1, Math.max(0.001, ST.coins), 1); sh.coins.visible = ST.coins > 0.01;
        const h = ST.hour + T * 0.02; sh.hands[0].rotation.z = -h / 12 * TAU; sh.hands[1].rotation.z = -(h % 1) * TAU; }
      if (cur === 'dunmore' && du) { tickMotes(du.pollen, f, 0.5); du.hills.forEach((m) => (m.material = ST.mood === 'dunmoreGold' ? M.hills : M.hillsDay)); du.lit.forEach((m) => (m.visible = ST.mood === 'dunmoreGold')); } },
    glows: {},
    mood: (name) => { ST.mood = name; },
    apply: (v) => { if (v.center != null) API.setCenter(v.center); if (v.fire != null) API.setFire(v.fire); if (v.coins != null) API.setCoins(v.coins); if (v.dome != null) API.setDome(v.dome); } });
  pa = buildParty(API.groups.party); pi = buildPinery(API.groups.pinery); sh = buildShop(API.groups.shop); du = buildDunmore(API.groups.dunmore);
  API.parts = { pa, pi, sh, du };
  // party: centrepiece 0 empty stand, 1 whole pineapple, 2 sliced on the plate; optional lift (y offset, m) for the placing moment
  API.setCenter = (k, lift = 0) => { pa.whole.visible = k === 1; pa.sliced.visible = k === 2; pa.whole.position.y = 0.78 + 0.29 + lift; };
  API.setFire = (k) => { ST.fire = clamp01(k); };
  API.setCoins = (k) => { ST.coins = clamp01(k); };
  API.setDome = (k) => { sh.pine.visible = k > 0; sh.dome.visible = k > 1; };   // 0 nothing on the cushion, 1 pineapple, 2 pineapple + glass dome
  API.setHour = (h) => { ST.hour = h; };
  API.glows = { party: pa.glows.concat(pa.flames), pinery: [pi.fireG], shop: [], dunmore: [] };
  API.face = () => { const cam = H.CAM; if (!cam) return; for (const g of API.glows[API.cur] || []) g.quaternion.copy(cam.quaternion); };
  const V = API.V, [cx, cy, cz] = PN_SPOT.center;
  API.views = [
    V('party', [0.9, 1.45, 2.6], [0, 1.05, -0.6], 44, 1.4, [0, 1.1, -0.55], { center: 1 }), // 0 party table + centrepiece
    V('party', [2.8, 2.2, 5.0], [-0.5, 1.5, -2.5], 54, 1.0, [0, 1.2, -0.5], { center: 1 }), // 1 room wide
    V('feast', [cx + 0.6, cy + 0.25, cz + 1.0], [cx, cy + 0.12, cz], 40, 2.0, [cx, cy + 0.12, cz], { center: 2 }), // 2 sliced close
    V('pineryDay', [2.2, 1.6, 2.4], [-0.5, 1.1, -1.5], 52, 1.2, [0, 1, -0.5], { fire: 0.4 }), // 3 pinery day
    V('pineryNight', [-3.4, 1.3, 1.8], [-5.8, 0.7, -2.4], 50, 1.4, [-5.8, 0.6, -2.4], { fire: 1 }), // 4 furnace night
    V('shop', [1.6, 1.55, 2.4], [0, 1.2, -1.6], 50, 1.2, [0.5, 1.1, -1.1], { dome: 2, coins: 1 }), // 5 shop counter
    V('shopMorning', [-2.0, 1.6, 2.2], [-4.4, 1.7, -1.4], 50, 1.2, [-4.4, 1.7, -1.6], { dome: 1 }), // 6 slate
    V('dunmoreGold', [5.2, 1.4, 20.5], [0, 6.6, -7], 46, 0.6, [0, 6, -7]), // 7 Dunmore wide
    V('dunmoreDay', [3.8, 2.6, 13.5], [2.2, 3.2, 9], 44, 1.4, [2.2, 3.3, 9]), // 8 gatepost finial
    V('dunmoreGold', [1.5, 9, 4], [0, 11, -7], 50, 0.8, [0, 11, -7]), // 9 stone fruit close
  ];
  API.setCenter(1); API.setFire(0.5); API.setCoins(0); API.setDome(2); API.tick(0);
  return API;
}
