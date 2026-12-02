// ls_sets.js [LS-sets]: sets for "Lobster used to be poor people's food" (Oddverra short).
//   jail   : a colonial gaol cell at night: rough stone walls, a barred window with a moon shaft, iron bars at the front, straw, a
//            plank table with a wooden trencher heaped with red lobsters, a tin cup, a candle. Mood 'jail'.               origin (-210000,0,0)
//   coast  : colonial New England shore. Beach (x 0): sand, rocks, surf, live lobsters washing in (setWash) and a two-foot pile with
//            a measuring post (setPile shrinks it for the overfishing beat); clapboard houses on the left, a sloop offshore. Field
//            (x +40): furrows, a split-rail fence, a red barn, lobsters spread on the soil. Dock (x -30): a plank pier, a dory,
//            a bait bucket. Moods 'coastDawn', 'coastDay', 'coastDusk'.                                                       (-210000,0,800)
//   hall   : a colonial kitchen: stone hearth with fire, beams, a long trestle table with pewter plates of lobster, benches, a
//            window; a parchment contract on the front of the table. Mood 'hall'.                                           (-210000,0,1600)
//   archive: a modern archive at night: tall shelves of ledgers and boxes, a desk with a green lamp, an EMPTY folder. Mood 'archive'. (-212500,0,0)
//   rail   : 1800s prairie: golden grass, buttes, telegraph poles, a track; a steam locomotive + tender + dining car that runs past
//            (setTrain), smoke puffs. Mood 'prairie'.                                                                     (-212500,0,800)
//   diner  : inside the dining car: mahogany panels, an arched ceiling, brass lamps, white tablecloths, windows onto a scrolling
//            landscape (tick). Mood 'diner'.                                                                               (-212500,0,1600)
//   cannery: a Maine cannery shed: tin stacks with red LOBSTER labels, a steam kettle, a sorting table, crates, and a chalk PRICE
//            chart whose line climbs (setPrice). Mood 'cannery'.                                                          (-215000,0,0)
//   bistro : a modern upscale restaurant: dark panels, gold sconces, bokeh, a candlelit table, a MARKET PRICE menu card. Mood 'bistro'. (-215000,0,800)
// Each set: local frame, camera side +z. Test flag ?lsview=N (main.js).
import { H, TAU, clamp01, sm, SERIF, SANS, cyl, sph, plane, planeUV, mesh, nond, lumpGeo, txt, glowAt, shaftAt, motes, tickMotes, makeAPI, initDoh } from './doh_kit.js';
import { Kit, house } from './world.js';

export const LS_ORIGIN = { jail: [-210000, 0, 0], coast: [-210000, 0, 800], hall: [-210000, 0, 1600], archive: [-212500, 0, 0], rail: [-212500, 0, 800], diner: [-212500, 0, 1600], cannery: [-215000, 0, 0], bistro: [-215000, 0, 800] };
const GROUP_OF = { jail: 'jail', coastDawn: 'coast', coastDay: 'coast', coastDusk: 'coast', hall: 'hall', archive: 'archive', prairie: 'rail', diner: 'diner', cannery: 'cannery', bistro: 'bistro' };
// key positions other modules use (set-local)
export const LSP = { PILE: [0.2, 0, -2.6], POST: [-0.75, 0, -2.3], TABLE: 0.78, FIELD: [40, 0, 0], DOCK: [-30, 0, -6], CONTRACT: [0.0, 0.8, -0.55] };
let THREE, PT, M;
export const LIVE = 0x2f7c90, LIVE2 = 0x3a6a96, TIP = 0xe0743a, COOKED = 0xd8402a, COOKED2 = 0xb8301e;

// ---------------------------------------------------------------- painters
function signTex(lines, o = {}) { return (g, w, h) => { g.fillStyle = o.bg || '#f2e8cc'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.9 + 0.12 * PT.fbm(u, v, 6, 2, 3, 7)); g.strokeStyle = o.rim || '#3a2414'; g.lineWidth = h * 0.06; g.strokeRect(h * 0.04, h * 0.04, w - h * 0.08, h - h * 0.08);
  lines.forEach((s, i) => txt(g, s, w / 2, h * (lines.length === 1 ? 0.54 : (0.5 - 0.17 * (lines.length - 1)) + i * 0.34), w * 0.86, h * (lines.length === 1 ? 0.5 : 0.28), { col: (o.cols || [])[i] || o.col || '#3a2414', font: o.font || SERIF })); }; }
function skyBand(o = {}) { return (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, o.top || '#4a6ab8'); gr.addColorStop(0.7, o.hor || '#ffc890'); gr.addColorStop(1, o.hor || '#ffc890'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const R = PT.rng(o.seed || 3), ridge = (y0, amp, col, seed, flat) => { const R2 = PT.rng(seed); g.fillStyle = col; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += w / 24) { const mesa = flat ? (Math.sin(x / w * 9 + seed) > 0.3 ? 1 : 0.35) : 0.4 + R2() * 0.6; g.lineTo(x, y0 - amp * mesa); } g.lineTo(w, h); g.closePath(); g.fill(); };
  ridge(h * 0.8, h * 0.22, o.far || '#c88a7a', 5, o.mesa); ridge(h * 0.9, h * 0.14, o.mid || '#a86a5a', 9, o.mesa); ridge(h * 0.97, h * 0.06, o.near || '#8a6a3a', 13, false);
  if (o.clouds) { g.fillStyle = 'rgba(255,240,230,0.7)'; for (let i = 0; i < 9; i++) { const x = R() * w, y = h * (0.15 + R() * 0.3); for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + k * 26, y + Math.sin(k) * 6, 30 + R() * 20, 12, 0, 0, TAU); g.fill(); } } } }; }
function waterTex(o = {}) { return (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, o.a || '#1e5a7a'); gr.addColorStop(1, o.b || '#2a7a8a'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const R = PT.rng(5); for (let i = 0; i < 260; i++) { const x = R() * w, y = R() * h, L = 10 + R() * 40; g.strokeStyle = R() < 0.5 ? (o.hi || 'rgba(255,230,190,0.5)') : 'rgba(10,40,70,0.35)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + L / 2, y - 3, x + L, y); g.stroke(); } }; }
function foamTex(g, w, h) { g.clearRect(0, 0, w, h); const R = PT.rng(9); for (let i = 0; i < 400; i++) { const x = R() * w, y = h * (0.3 + 0.5 * R() * R()); g.fillStyle = `rgba(255,255,255,${0.4 + 0.5 * R()})`; g.beginPath(); g.ellipse(x, y, 6 + R() * 14, 3 + R() * 4, 0, 0, TAU); g.fill(); } g.fillStyle = 'rgba(255,255,255,0.9)'; g.fillRect(0, h * 0.3, w, h * 0.06); }
function sandTex(g, w, h) { g.fillStyle = '#cdb48c'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.9 + 0.16 * PT.fbm(u, v, 8, 8, 3, 3)); const R = PT.rng(4); for (let i = 0; i < 900; i++) { g.fillStyle = R() < 0.5 ? 'rgba(120,90,60,0.25)' : 'rgba(255,250,230,0.4)'; g.fillRect(R() * w, R() * h, 2, 2); } }
function furrowTex(g, w, h) { PT.dirt(g, w, h, { base: '#6a4a30' }); PT.modulate(g, w, h, (u, v) => 0.85 + 0.25 * PT.fbm(u, v, 6, 6, 3, 7)); }
function contractTex(g, w, h) { PT.paper(g, w, h, {}); g.fillStyle = 'rgba(120,80,30,0.12)'; g.fillRect(0, 0, w, h);
  txt(g, 'INDENTURE', w / 2, h * 0.09, w * 0.8, h * 0.07, { col: '#3a2414', font: SERIF });
  g.fillStyle = 'rgba(60,40,30,0.55)'; const R = PT.rng(12); for (let i = 0; i < 9; i++) { let x = w * 0.1; const y = h * (0.18 + i * 0.045); while (x < w * 0.9) { const ww = 14 + R() * 40; g.fillRect(x, y, Math.min(ww, w * 0.9 - x), 5); x += ww + 8; } }
  txt(g, 'Servant shall NOT be fed', w / 2, h * 0.64, w * 0.86, h * 0.055, { col: '#3a2414', font: SERIF });
  txt(g, 'LOBSTER', w / 2, h * 0.72, w * 0.7, h * 0.09, { col: '#b8322a', font: SERIF });
  txt(g, 'more than TWICE a week', w / 2, h * 0.8, w * 0.86, h * 0.055, { col: '#3a2414', font: SERIF });
  g.strokeStyle = 'rgba(40,30,60,0.8)'; g.lineWidth = 3; g.beginPath(); g.moveTo(w * 0.12, h * 0.92); g.bezierCurveTo(w * 0.2, h * 0.86, w * 0.3, h * 0.97, w * 0.42, h * 0.9); g.stroke();
  g.fillStyle = '#a8261a'; g.beginPath(); g.arc(w * 0.78, h * 0.91, h * 0.045, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,200,180,0.5)'; g.beginPath(); g.arc(w * 0.77, h * 0.9, h * 0.02, 0, TAU); g.fill(); }
function folderTex(g, w, h) { g.fillStyle = '#d8b878'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.92 + 0.1 * PT.fbm(u, v, 4, 4, 3, 3)); g.fillStyle = '#d8d0bc'; g.fillRect(w * 0.08, h * 0.12, w * 0.84, h * 0.8);
  g.strokeStyle = 'rgba(120,120,140,0.35)'; g.lineWidth = 2; for (let y = h * 0.2; y < h * 0.9; y += h * 0.06) { g.beginPath(); g.moveTo(w * 0.12, y); g.lineTo(w * 0.88, y); g.stroke(); }
  g.fillStyle = '#c8a060'; g.fillRect(w * 0.1, 0, w * 0.4, h * 0.1); txt(g, 'LOBSTER LIMIT CONTRACTS', w * 0.5, h * 0.3, w * 0.76, h * 0.07, { col: '#2a2a3a', font: SANS }); txt(g, '1600s - 1800s', w * 0.5, h * 0.42, w * 0.5, h * 0.06, { col: '#5a5a6a', font: SANS }); }
function shelfTex(g, w, h) { const R = PT.rng(4); g.fillStyle = '#2a1e18'; g.fillRect(0, 0, w, h); for (let r = 0; r < 4; r++) { let x = 0; const y0 = r * h / 4; while (x < w) { const bw = 10 + R() * 22, kind = R(); g.fillStyle = kind < 0.4 ? ['#6a2a2a', '#2a4a6a', '#3a5a3a', '#7a5a2a', '#4a3a5a'][(R() * 5) | 0] : '#c8b08a'; const bh = h / 4 * (0.7 + R() * 0.25); g.fillRect(x, y0 + h / 4 - bh, bw - 2, bh); if (kind >= 0.4) { g.fillStyle = 'rgba(40,30,20,0.4)'; g.fillRect(x + 3, y0 + h / 4 - bh * 0.6, bw - 8, 6); } x += bw; } g.fillStyle = '#4a3020'; g.fillRect(0, y0 + h / 4 - 6, w, 6); } }
function landTex(g, w, h) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#6aa0e8'); gr.addColorStop(0.55, '#f8d8a8'); gr.addColorStop(0.56, '#c8a058'); gr.addColorStop(1, '#8a7a3a'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const R = PT.rng(31); for (let i = 0; i < 14; i++) { const x = R() * w, s = 20 + R() * 50; g.fillStyle = '#b07a5a'; g.beginPath(); g.moveTo(x - s, h * 0.56); g.lineTo(x - s * 0.6, h * 0.56 - s * 0.7); g.lineTo(x + s * 0.6, h * 0.56 - s * 0.7); g.lineTo(x + s, h * 0.56); g.fill(); }
  for (let i = 0; i < 30; i++) { const x = R() * w; g.fillStyle = '#4a6a3a'; g.beginPath(); g.arc(x, h * (0.6 + R() * 0.35), 6 + R() * 10, 0, TAU); g.fill(); }
  for (let x = 0; x < w; x += w / 6) { g.fillStyle = '#5a3a2a'; g.fillRect(x, h * 0.4, 4, h * 0.2); } g.strokeStyle = '#3a2a2a'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(0, h * 0.42); for (let x = 0; x <= w; x += w / 6) g.quadraticCurveTo(x - w / 12, h * 0.46, x, h * 0.42); g.stroke(); }
function priceTex(k) { return (g, w, h) => { g.fillStyle = '#1e2a24'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.85 + 0.25 * PT.fbm(u, v, 5, 5, 3, 3)); g.strokeStyle = '#8a6a3a'; g.lineWidth = 18; g.strokeRect(0, 0, w, h);
  txt(g, 'LOBSTER PRICE', w / 2, h * 0.12, w * 0.8, h * 0.1, { col: '#f4f0e0', font: SANS }); g.strokeStyle = 'rgba(240,240,230,0.7)'; g.lineWidth = 4; g.beginPath(); g.moveTo(w * 0.12, h * 0.22); g.lineTo(w * 0.12, h * 0.88); g.lineTo(w * 0.9, h * 0.88); g.stroke();
  const N = 24, pts = []; for (let i = 0; i <= N; i++) { const u = i / N; if (u > k + 1e-6) break; const y = 0.84 - 0.6 * Math.pow(u, 2.2) + 0.02 * Math.sin(i * 2.1); pts.push([w * (0.12 + 0.76 * u), h * y]); }
  if (pts.length > 1) { g.strokeStyle = '#ff6a4a'; g.lineWidth = 12; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); const [x, y] = pts[pts.length - 1]; g.fillStyle = '#ff6a4a'; g.beginPath(); g.moveTo(x + 30, y - 18); g.lineTo(x - 6, y - 28); g.lineTo(x + 10, y + 12); g.fill(); }
  txt(g, '1840', w * 0.16, h * 0.94, w * 0.2, h * 0.05, { col: '#f4f0e0', font: SANS }); txt(g, '1900', w * 0.86, h * 0.94, w * 0.2, h * 0.05, { col: '#f4f0e0', font: SANS }); }; }
function canTex(g, w, h) { g.fillStyle = '#c8ccd4'; g.fillRect(0, 0, w, h); g.fillStyle = '#c8322a'; g.fillRect(0, h * 0.18, w, h * 0.64); g.fillStyle = '#f2e2b8'; g.fillRect(0, h * 0.24, w, h * 0.05); g.fillRect(0, h * 0.71, w, h * 0.05);
  for (let k = 0; k < 2; k++) txt(g, 'LOBSTER', w * (0.25 + 0.5 * k), h * 0.5, w * 0.42, h * 0.2, { col: '#fff4dc', font: SERIF }); }
function menuTex(g, w, h) { g.fillStyle = '#16141a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#d8b050'; g.lineWidth = 6; g.strokeRect(14, 14, w - 28, h - 28); txt(g, 'MAINE LOBSTER', w / 2, h * 0.36, w * 0.8, h * 0.11, { col: '#f4ead0', font: SERIF }); txt(g, 'MARKET PRICE', w / 2, h * 0.62, w * 0.74, h * 0.13, { col: '#e8c060', font: SERIF }); }
function moonWin(g, w, h) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0e1638'); gr.addColorStop(1, '#2a3a78'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#f8f2dc'; g.beginPath(); g.arc(w * 0.66, h * 0.32, w * 0.16, 0, TAU); g.fill(); g.fillStyle = '#fff'; const R = PT.rng(3); for (let i = 0; i < 30; i++) g.fillRect(R() * w, R() * h * 0.6, 2, 2); }

function materials() { const { toon, mkTex: T } = H, C = H.M, m = { ...C }, vc = C.vc, em = C.em;
  m.shell = vc({ emissive: 0x181010 }); m.shellHi = vc({ emissive: 0x201410 });
  m.stoneW = vc({ map: T(512, 512, (g, w, h) => PT.stone(g, w, h, { base: '#8a8a94' })) }); m.stoneF = vc({ map: T(512, 512, (g, w, h) => PT.stone(g, w, h, { base: '#6a645e' })) });
  m.wood = vc({ map: T(512, 512, (g, w, h) => PT.planks(g, w, h, { base: '#8a6040', n: 8, seed: 51 })) }); m.darkwood = vc({ map: T(512, 512, (g, w, h) => PT.planks(g, w, h, { base: '#5a2e1e', n: 10, seed: 53 })) });
  m.straw = vc({ map: T(256, 256, (g, w, h) => PT.hay(g, w, h, {})) }); m.iron = vc({ emissive: 0x08080c }); m.pewter = vc({ emissive: 0x1a1a22 });
  m.moon = new THREE.MeshBasicMaterial({ map: T(256, 256, moonWin), fog: false });
  m.sand = toon({ map: T(512, 512, sandTex, [1 / 5, 1 / 5]) }); m.grass = toon({ map: T(512, 512, (g, w, h) => PT.grass(g, w, h, { base: '#7a9a4a' }), [1 / 6, 1 / 6]) }); m.grassG = toon({ map: T(512, 512, (g, w, h) => PT.grass(g, w, h, { base: '#c8a050' }), [1 / 6, 1 / 6]) });
  m.water = toon({ map: T(512, 512, waterTex({}), [1 / 8, 1 / 8]), emissive: 0x0a2030, transparent: false }); m.waterD = toon({ map: T(512, 512, waterTex({ a: '#2a3a6a', b: '#6a5a8a', hi: 'rgba(255,170,150,0.5)' }), [1 / 8, 1 / 8]), emissive: 0x1a1020 });
  m.foam = new THREE.MeshBasicMaterial({ map: T(512, 128, foamTex, [4, 1]), transparent: true, depthWrite: false, fog: false }); m.foam.color.setScalar(1.05);
  m.rock = vc({ emissive: 0x0a0a10 }); m.furrowR = vc({ map: T(256, 256, (g, w, h) => PT.dirt(g, w, h, { base: '#7a5638' })) }); m.furrow = toon({ map: T(512, 512, furrowTex, [1 / 3, 1 / 3]) }); m.dirtPath = toon({ map: T(512, 512, (g, w, h) => PT.dirt(g, w, h, { base: '#b89a6a' }), [1 / 4, 1 / 4]) });
  m.sail = vc({ emissive: 0x2a2a24 }); m.paint = C.paint; m.barnRed = vc({ map: T(256, 256, (g, w, h) => PT.siding(g, w, h, { base: '#a83a2a' })) });
  m.plaster = vc({ map: T(256, 256, (g, w, h) => PT.stone(g, w, h, { base: '#efe6d2' })) }); m.beam = vc({ emissive: 0x0a0604 }); m.cloth = vc({ map: T(256, 256, (g, w, h) => PT.fabric(g, w, h, { base: '#f4f0e8', seed: 3 })) });
  m.contract = em(T(512, 640, contractTex), 0x1a140c); m.folder = em(T(512, 400, folderTex), 0x080604); m.shelf = vc({ map: T(512, 512, shelfTex), emissive: 0x0a0604 });
  m.lampGreen = toon({ color: 0x2a8a4a, emissive: 0x0a3a1a }); m.brass = C.brass; m.metal = C.metal; m.chrome = C.chrome;
  m.backdrop = new THREE.MeshBasicMaterial({ map: T(1024, 512, skyBand({ top: '#5a7ad0', hor: '#ffd8a0', far: '#d8a088', mid: '#b87a5a', near: '#9a7a3a', mesa: 1, clouds: 1 })), fog: false });
  m.land = new THREE.MeshBasicMaterial({ map: T(1024, 256, landTex, [1, 1]), fog: false }); m.land.color.setScalar(1.05);
  m.loco = vc({ emissive: 0x0a0a10 }); m.redPaint = vc({ emissive: 0x2a0606 }); m.smoke = toon({ color: 0xe8e4e8, emissive: 0x3a3840, transparent: true, opacity: 0.85 });
  m.diningSign = em(T(1024, 160, signTex(['DINING CAR'], { bg: '#5a1e1a', col: '#f0d070', rim: '#f0d070' })), 0x302010);
  m.can = vc({ map: T(256, 128, canTex), emissive: 0x1a0a08 }); m.brick = vc({ map: T(512, 512, (g, w, h) => PT.brick(g, w, h, { base: '#9a5a3a', rows: 16, cols: 6, seed: 7 })) });
  m.price = []; for (let i = 0; i <= 12; i++) m.price.push(em(T(512, 512, priceTex(i / 12)), 0x303030));
  m.cannerySign = em(T(1024, 200, signTex(['LOBSTER CANNERY', 'EST. 1840s'], { bg: '#2a3a4a', cols: ['#f0d070', '#e8dcc0'], rim: '#f0d070' })), 0x202020);
  m.menu = em(T(512, 300, menuTex), 0x302818); m.velvetWall = vc({ map: T(256, 256, (g, w, h) => PT.fabric(g, w, h, { base: '#4a1420', seed: 9 })) }); m.gold = vc({ emissive: 0x4a3008 });
  m.glass = toon({ color: 0xdff0ff, transparent: true, opacity: 0.35, emissive: 0x203040, depthWrite: false });
  m.bulb = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffe0a0).multiplyScalar(1.7), fog: false }); m.ember = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xff7a2a).multiplyScalar(1.6), fog: false });
  return m; }

// ---------------------------------------------------------------- the 3D lobster (head toward +x, ground at y 0, size s ~ body length 0.42 m)
// cooked = red; live = dark teal-olive with orange tips. curl bends the tail under; open spreads the claws.
function lobster3(K, x, y, z, s, ry, cooked, o = {}) { const c1 = cooked ? COOKED : (o.alt ? LIVE2 : LIVE), c2 = cooked ? COOKED2 : 0x22505a, tip = cooked ? 0xffb070 : TIP, cu = o.curl ?? 0.2, op = o.open ?? 0.25;
  K.at(x, y, z, ry, () => {
    K.put(M.shell, sph(1, 14, 10), 0.06, 0.075, 0, 0, 0, 0.08, 0.15, 0.075, 0.08, c1);                                              // carapace
    K.put(M.shell, new THREE.ConeGeometry(0.02, 0.07, 6), 0.22, 0.09, 0, 0, 0, -Math.PI / 2, 1, 1, 1, c2);                          // rostrum
    for (let i = 0; i < 5; i++) { const a = cu * i * 0.35, px = -0.08 - i * 0.05 * Math.cos(a), py = 0.07 - i * 0.05 * Math.sin(a) * 0.6; K.put(M.shell, sph(1, 10, 8), px, Math.max(0.03, py), 0, 0, 0, a, 0.035, 0.045 - i * 0.004, 0.068 - i * 0.005, i % 2 ? c1 : c2); }
    const fx = -0.33 + cu * 0.06, fy = Math.max(0.02, 0.07 - cu * 0.12); for (const a of [-0.6, -0.3, 0, 0.3, 0.6]) K.put(M.shell, new THREE.BoxGeometry(0.07, 0.008, 0.03), fx - 0.02 * Math.cos(a), fy, Math.sin(a) * 0.05, 0, a, 0, 1, 1, 1, c2);
    for (const sd of [-1, 1]) {
      K.beam(M.shell, [0.14, 0.08, sd * 0.04], [0.22, 0.07, sd * 0.11], 0.022, c1); K.beam(M.shell, [0.22, 0.07, sd * 0.11], [0.29, 0.07, sd * 0.13], 0.022, c1);
      K.put(M.shellHi, sph(1, 12, 8), 0.37, 0.075, sd * 0.15, 0, sd * 0.25, 0, 0.11, 0.05, 0.07, c1);                              // claw palm
      for (const fd of [-1, 1]) { K.put(M.shell, new THREE.ConeGeometry(0.022, 0.12, 6), 0.47, 0.07, sd * 0.15 + fd * 0.015 + fd * op * 0.03, 0, sd * 0.25 + fd * op * 0.4, -Math.PI / 2, 1, 1, 1, c1); K.put(M.shell, sph(0.01, 6, 4), 0.52, 0.07, sd * 0.16 + fd * 0.02 + fd * op * 0.05, 0, 0, 0, 1, 1, 1, tip); }
      K.beam(M.shell, [0.18, 0.1, sd * 0.02], [0.34, 0.2, sd * 0.1], 0.007, c2); K.beam(M.shell, [0.34, 0.2, sd * 0.1], [0.48, 0.2, sd * 0.2], 0.006, c2);   // antennae
      for (let l = 0; l < 4; l++) { const lx = 0.1 - l * 0.045; K.beam(M.shell, [lx, 0.05, sd * 0.05], [lx + 0.01, 0.035, sd * 0.12], 0.01, c1); K.beam(M.shell, [lx + 0.01, 0.035, sd * 0.12], [lx + 0.02, 0.0, sd * 0.15], 0.008, tip); }
      K.put(M.iron, sph(0.01, 6, 4), 0.18, 0.115, sd * 0.03, 0, 0, 0, 1, 1, 1, 0x0a0a10); }
  }, s / 0.42); }
// a movable lobster (own group)
function lobsterG(root, cooked, s = 0.42, o = {}) { const g = new THREE.Group(); root.add(g); const K = new Kit(); lobster3(K, 0, 0, 0, s, 0, cooked, o); K.build(g); return g; }
// a heap of lobsters on a mound (n layers), returns list of groups (one per layer) so the heap can shrink
function heap(root, cx, cz, R0, H0, n, R, cooked) { const layers = []; for (let L = 0; L < 4; L++) { const g = new THREE.Group(); root.add(g); const K = new Kit(); const r = R0 * (1 - L * 0.22), y = H0 * L / 4, cnt = Math.round(n * (1 - L * 0.25));
  for (let i = 0; i < cnt; i++) { const a = R() * TAU, d = r * Math.sqrt(R()); lobster3(K, cx + Math.cos(a) * d, y + R() * 0.05, cz + Math.sin(a) * d * 0.8, 0.36 + R() * 0.12, R() * TAU, cooked, { alt: R() < 0.4, curl: R() * 0.6, open: R() * 0.5 }); }
  K.build(g); layers.push(g); } return layers; }

// ================================================================= JAIL
function buildJail(root) { const R = PT.rng(1700), K = new Kit(), X = 3.2, ZB = -3, HT = 3.2, D = LSP.TABLE;
  K.box(M.stoneF, -X, X, -0.1, 0, ZB, 3, 0xffffff, 0.01); K.box(M.stoneW, -X, X, 0, HT, ZB - 0.3, ZB, 0xffffff, 0.02); K.box(M.stoneW, -X - 0.3, -X, 0, HT, ZB, 3, 0xffffff, 0.02); K.box(M.stoneW, X, X + 0.3, 0, HT, ZB, 3, 0xffffff, 0.02); K.box(M.beam, -X, X, HT, HT + 0.3, ZB, 3, 0x3a2a20, 0.02);
  for (let x = -X + 0.6; x < X; x += 1.6) K.box(M.beam, x - 0.1, x + 0.1, HT - 0.3, HT, ZB, 3, 0x4a3426, 0.02);
  // barred window on the back wall
  K.box(M.stoneW, 0.4, 1.8, 1.95, 2.05, ZB, ZB + 0.25, 0x9a9aa4, 0.02); for (let x = 0.55; x < 1.7; x += 0.22) K.beam(M.iron, [x, 2.05, ZB + 0.1], [x, 2.85, ZB + 0.1], 0.03, 0x2a2a30, true, 6);
  // front bars (cell door) at z 2.2
  for (let x = -X; x <= X; x += 0.28) K.beam(M.iron, [x, 0, 2.2], [x, HT, 2.2], 0.03, 0x2a2a30, true, 6); for (const y of [0.3, 1.6, 2.9]) K.beam(M.iron, [-X, y, 2.2], [X, y, 2.2], 0.04, 0x2a2a30);
  K.put(M.iron, new THREE.BoxGeometry(0.22, 0.2, 0.08), 1.2, 1.15, 2.2, 0, 0, 0, 1, 1, 1, 0x3a3a40);
  // table, stool, cup, trencher heaped with cooked lobsters, candle
  K.box(M.wood, -0.75, 0.75, D - 0.06, D, -1.6, -0.75, 0x8a6040, 0.02); for (const [x, z] of [[-0.68, -1.53], [0.68, -1.53], [-0.68, -0.82], [0.68, -0.82]]) K.box(M.wood, x - 0.04, x + 0.04, 0, D - 0.06, z - 0.04, z + 0.04, 0x5a3e28, 0.01);
  K.put(M.wood, cyl(0.2, 0.2, 0.04, 14), 1.05, 0.45, -0.4, 0, 0, 0, 1, 1, 1, 0x7a5434); for (const a of [0, 2.1, 4.2]) K.beam(M.wood, [1.05 + Math.cos(a) * 0.14, 0, -0.4 + Math.sin(a) * 0.14], [1.05 + Math.cos(a) * 0.1, 0.44, -0.4 + Math.sin(a) * 0.1], 0.03, 0x5a3e28);
  K.put(M.wood, cyl(0.34, 0.3, 0.06, 20), 0.0, D + 0.03, -1.15, 0, 0, 0, 1, 1, 0.75, 0x9a6a3a); K.put(M.pewter, cyl(0.05, 0.045, 0.12, 12), 0.5, D + 0.06, -1.35, 0, 0, 0, 1, 1, 1, 0x9a9aa8);
  lobster3(K, -0.12, D + 0.06, -1.1, 0.4, 0.4, true, { curl: 0.5 }); lobster3(K, 0.1, D + 0.07, -1.22, 0.38, 2.6, true, { curl: 0.3 }); lobster3(K, -0.05, D + 0.12, -1.18, 0.36, 1.4, true, { curl: 0.7 }); lobster3(K, 0.14, D + 0.06, -0.98, 0.34, -0.8, true, { curl: 0.4 }); lobster3(K, -0.2, D + 0.13, -1.25, 0.34, -2.2, true, { curl: 0.6 });
  K.put(M.wood, cyl(0.035, 0.04, 0.03, 10), -0.55, D + 0.015, -1.4, 0, 0, 0, 1, 1, 1, 0x3a3a40); K.put(M.cloth, cyl(0.02, 0.02, 0.14, 8), -0.55, D + 0.1, -1.4, 0, 0, 0, 1, 1, 1, 0xf4ecd8);
  // straw, chain, bucket
  for (let i = 0; i < 40; i++) K.put(M.straw, lumpGeo(i % 6 + 2, 1, 0.4), -2.4 + R() * 1.6, 0.02, -2.6 + R() * 1.6, 0, R() * 6, 0, 0.25 + R() * 0.2, 0.05, 0.2 + R() * 0.15, 0xd8b860);
  for (let i = 0; i < 7; i++) K.put(M.iron, new THREE.TorusGeometry(0.045, 0.012, 6, 12), -2.0, 2.2 - i * 0.08, ZB + 0.05, 0, i % 2 ? Math.PI / 2 : 0, 0, 1, 1, 1, 0x3a3a40);
  K.put(M.wood, cyl(0.16, 0.13, 0.3, 14, true), 2.3, 0.15, -2.4, 0, 0, 0, 1, 1, 1, 0x6a4a2a);
  K.build(root);
  mesh(root, plane(1.3, 0.78), M.moon, 1.1, 2.45, ZB + 0.02, 0, 0, 0, false);
  const flame = nond(mesh(root, plane(0.05, 0.1), M.flame, -0.55, D + 0.2, -1.4, 0, 0, 0, false)); const candleG = glowAt(root, [-0.55, D + 0.22, -1.36], 0.9, '#ffb060', 0.5);
  const shaft = shaftAt(root, [0.9, 1.4, -1.6], 1.4, 3.4, -0.3, 0.45, 0.2, 0x9ab0ff); const dust = motes(root, 50, [-1.5, 1.5, 0.4, 2.6, -2.6, 0.5], 61, 0.009);
  return { flame, candleG, shaft, dust };
}

// ================================================================= COAST (beach / field / dock)
function buildCoast(root) { const R = PT.rng(1630), K = new Kit();
  const sand = mesh(root, planeUV(300, 60, 300 / 5, 60 / 5), M.sand, 0, 0, 26, -Math.PI / 2, 0, 0, false); sand.receiveShadow = true;
  const sea = mesh(root, planeUV(600, 400, 600 / 8, 400 / 8), M.water, 0, -0.05, -204, -Math.PI / 2, 0, 0, false); sea.receiveShadow = true; sea.castShadow = false;
  // gentle wet slope into the sea
  mesh(root, planeUV(300, 6, 300 / 5, 6 / 5), M.sand, 0, -0.02, -4.5, -Math.PI / 2 + 0.03, 0, 0, false).material = M.sand;
  const foams = [0, 1, 2].map((i) => { const f = nond(mesh(root, plane(300, 1.6), M.foam, 0, 0.02 + i * 0.002, -5 - i * 2, -Math.PI / 2, 0, 0, false)); f.renderOrder = 4; return f; });
  // rocks
  for (let i = 0; i < 40; i++) { const x = (R() - 0.5) * 80, z = -2 - R() * 7; if ((Math.abs(x) < 3.2 && z > -5) || x > 28) continue; const s = 0.2 + R() * 0.9; K.put(M.rock, lumpGeo(i % 7 + 3, 1, 0.35), x, s * 0.3, z, 0, R() * 6, 0, s, s * 0.7, s, [0x6a6a74, 0x5a5a64, 0x7a7068][i % 3]); }
  for (const [x, z, s] of [[-6, -3.5, 1.6], [7, -4, 1.9], [-11, -2.5, 1.2], [12, -3, 1.4]]) K.put(M.rock, lumpGeo(Math.round(s * 7), 2, 0.3), x, s * 0.35, z, 0, x, 0, s, s * 0.7, s, 0x5e5e6a);
  // seaweed strands near the pile
  // dune grass strip + colonial houses on the left
  mesh(root, planeUV(80, 40, 80 / 6, 40 / 6), M.grass, -60, 0.03, 20, -Math.PI / 2, 0, 0, false).receiveShadow = true;
  for (const [x, z, w, d, ry, col] of [[-26, 6, 7, 6, 0.4, 0xe8e2d4], [-36, 2, 8, 6, 0.6, 0x8a5a3a], [-30, 16, 6, 5, 0.3, 0x7a8a9a], [-44, 10, 7, 6, 0.5, 0xd8cfbe]]) K.at(x, 0, z, ry, () => house(K, { w, d, floors: 2, wall: col, roof: 0x4a4440, porch: false, frontWin: 2, rise: 2.6 }));
  // the measuring post by the pile: '2 FT' marks
  const [px, , pz] = LSP.POST; K.beam(M.wood, [px, 0, pz], [px, 0.95, pz], 0.06, 0xe8dcc0); for (let i = 1; i <= 4; i++) K.box(M.paint, px - 0.05, px + 0.05, i * 0.1524 - 0.008, i * 0.1524 + 0.008, pz - 0.035, pz + 0.035, i % 2 ? 0x2a2a3a : 0xc8322a, 0.002);
  K.box(M.paint, px - 0.12, px + 0.12, 0.6, 0.63, pz - 0.04, pz + 0.04, 0xc8322a, 0.005);
  // offshore sloop
  K.at(18, 0, -40, -0.4, () => { K.put(M.wood, new THREE.BoxGeometry(5, 0.9, 1.6), 0, 0.3, 0, 0, 0, 0, 1, 1, 1, 0x5a3a2a); K.beam(M.wood, [0, 0.7, 0], [0, 7, 0], 0.09, 0x6a4a2a); K.put(M.sail, new THREE.BoxGeometry(0.04, 5.2, 3.2), 0, 4, -1.4, 0, 0, 0, 1, 1, 1, 0xf2ecd8); K.put(M.sail, new THREE.BoxGeometry(0.04, 4, 2), 0, 3.2, 1.5, 0, 0, -0.2, 1, 1, 1, 0xf2ecd8); });
  // ---- FIELD (x 40): furrows, fence, barn, lobsters on the soil, a wheelbarrow of lobsters
  const [fx, , fz] = LSP.FIELD;
  mesh(root, planeUV(16, 12, 16 / 3, 12 / 3), M.furrow, fx, 0.04, fz, -Math.PI / 2, 0, 0, false).receiveShadow = true;
  mesh(root, planeUV(60, 30, 10, 5), M.grass, fx, 0.035, fz + 10, -Math.PI / 2, 0, 0, false).receiveShadow = true;
  for (let x = fx - 7.8; x <= fx + 7.8; x += 0.42) K.put(M.furrowR, cyl(0.13, 0.13, 12, 8), x, 0.02, fz, Math.PI / 2, 0, 0, 1, 1, 0.34, 0x7a5a3c);
  for (let x = fx - 8; x <= fx + 8; x += 2.2) K.beam(M.wood, [x, 0, fz - 6], [x, 1.1, fz - 6], 0.07, 0x7a5a3a); for (const y of [0.5, 0.95]) K.beam(M.wood, [fx - 8, y, fz - 6], [fx + 8, y, fz - 6], 0.05, 0x8a6a48);
  K.at(fx + 9, 0, fz - 12, -0.3, () => { K.box(M.barnRed, -4, 4, 0, 4, -3, 3, 0xffffff, 0.03); for (const s of [-1, 1]) K.put(M.wood, new THREE.BoxGeometry(5.2, 0.25, 6.6), s * 2.1, 4.9, 0, 0, 0, -s * 0.65, 1, 1, 1, 0x4a3a32); K.box(M.paint, -1.2, 1.2, 0, 2.6, 3, 3.05, 0xf2ece0, 0.01); });
  for (let i = 0; i < 26; i++) lobster3(K, fx - 6 + R() * 10, 0.05, fz - 4 + R() * 8, 0.34 + R() * 0.1, R() * TAU, false, { alt: R() < 0.5, curl: R() * 0.5 });
  K.at(fx + 1.8, 0, fz - 0.5, 0.5, () => { K.box(M.wood, -0.45, 0.45, 0.35, 0.75, -0.3, 0.3, 0x8a6a48, 0.03); K.put(M.iron, new THREE.TorusGeometry(0.2, 0.04, 8, 16), 0.6, 0.2, 0, 0, 0, 0, 1, 1, 1, 0x3a3a40); K.beam(M.wood, [-0.45, 0.6, -0.25], [-1.2, 0.7, -0.3], 0.04, 0x6a4a2a); K.beam(M.wood, [-0.45, 0.6, 0.25], [-1.2, 0.7, 0.3], 0.04, 0x6a4a2a); });
  for (let i = 0; i < 6; i++) lobster3(K, fx + 1.7 + (R() - 0.5) * 0.5, 0.8 + R() * 0.08, fz - 0.5 + (R() - 0.5) * 0.3, 0.32, R() * TAU, false, { curl: 0.5 });
  // ---- DOCK (x -30): plank pier out over the sea, posts, a dory, a bait bucket of lobster pieces
  const [dx, , dz] = LSP.DOCK;
  K.box(M.wood, dx - 1.1, dx + 1.1, 0.75, 0.85, dz - 12, dz + 6, 0x9a7a5a, 0.02); for (let z = dz - 12; z <= dz + 6; z += 2) for (const s of [-1, 1]) K.beam(M.wood, [dx + s * 1.05, -1.5, z], [dx + s * 1.05, 1.5, z], 0.11, 0x5a4a3a, true, 8);
  K.beam(M.wood, [dx - 1.05, 1.2, dz - 12], [dx - 1.05, 1.2, dz + 6], 0.05, 0x6a5a48); K.put(M.wood, cyl(0.2, 0.17, 0.36, 14, true), dx + 0.6, 1.03, dz - 1.2, 0, 0, 0, 1, 1, 1, 0x7a8a9a);
  for (let i = 0; i < 4; i++) lobster3(K, dx + 0.6 + (R() - 0.5) * 0.2, 1.2, dz - 1.2 + (R() - 0.5) * 0.2, 0.22, R() * 6, false, { curl: 0.6 });
  K.at(dx + 2.6, 0, dz - 4, 0.1, () => { K.put(M.wood, new THREE.BoxGeometry(1.0, 0.4, 3.4), 0, 0.1, 0, 0, 0, 0, 1, 1, 1, 0x3a6a8a); K.put(M.wood, new THREE.BoxGeometry(0.9, 0.06, 0.3), 0, 0.3, 0.4, 0, 0, 0, 1, 1, 1, 0x8a6a48); });
  for (let i = 0; i < 6; i++) { const x = dx - 0.6 + (i % 3) * 0.25, z = dz + 1 + Math.floor(i / 3) * 0.4; K.put(M.wood, new THREE.BoxGeometry(0.6, 0.35, 0.4), x, 1.02, z, 0, 0, 0, 1, 1, 1, 0x7a5a3a); }
  K.build(root, 40);
  // moving pieces: the pile layers, washing-in lobsters, gulls
  const pile = heap(root, LSP.PILE[0], LSP.PILE[2], 1.1, 0.52, 22, R, false);
  const lone = lobsterG(root, false, 0.3, { curl: 0.2 }); lone.position.set(0.3, 0, -2.4); lone.rotation.y = 0.6; lone.visible = false;
  const wash = []; for (let i = 0; i < 12; i++) { const g = lobsterG(root, false, 0.38 + R() * 0.08, { alt: i % 3 === 0, curl: R() * 0.5 }); g.userData.a = [(R() - 0.5) * 5, -6.5 - R() * 2, R() * TAU, R()]; wash.push(g); }
  const gulls = []; for (let i = 0; i < 5; i++) { const g = new THREE.Group(); root.add(g); const KG = new Kit(); KG.put(M.sail, sph(1, 8, 6), 0, 0, 0, 0, 0, 0, 0.18, 0.08, 0.08, 0xf4f4f4); for (const s of [-1, 1]) KG.put(M.sail, new THREE.BoxGeometry(0.1, 0.01, 0.4), 0, 0.03, s * 0.22, s * 0.3, 0, 0, 1, 1, 1, 0xe8e8ec); KG.build(g); g.userData.a = [R() * 20 - 10, 5 + R() * 3, -8 - R() * 8, R() * 6]; gulls.push(g); }
  const sunG = glowAt(root, [6, 6, -120], 40, '#ffd8a0', 0.5); const dust = motes(root, 40, [-4, 4, 0.3, 3, -5, 2], 21, 0.01);
  return { pile, lone, wash, gulls, foams, sea, sunG, dust };
}

// ================================================================= HALL (colonial kitchen)
function buildHall(root) { const R = PT.rng(1690), K = new Kit(), X = 5, ZB = -3.5, HT = 3.0, D = LSP.TABLE;
  K.box(M.wood, -X, X, -0.1, 0, ZB, 3, 0xb89a74, 0.01); K.box(M.plaster, -X, X, 0, HT, ZB - 0.3, ZB, 0xe8dcc4, 0.02); K.box(M.plaster, -X - 0.3, -X, 0, HT, ZB, 3, 0xe8dcc4, 0.02); K.box(M.beam, -X, X, HT, HT + 0.2, ZB, 3, 0x3a2a20, 0.02);
  for (let x = -X + 0.5; x < X; x += 1.5) K.box(M.beam, x - 0.1, x + 0.1, HT - 0.25, HT, ZB, 3, 0x4a3020, 0.02); for (const x of [-3.6, 3.6]) K.box(M.beam, x - 0.1, x + 0.1, 0, HT, ZB, ZB + 0.12, 0x4a3020, 0.02);
  // hearth: stone surround, firebox, iron pot, mantel with pewter
  K.box(M.stoneW, -1.6, 1.6, 0, 2.3, ZB, ZB + 0.5, 0xb0a898, 0.03); K.box(M.stoneF, -1.1, 1.1, 0, 1.4, ZB + 0.3, ZB + 0.52, 0x2a2224, 0.02); K.box(M.beam, -1.8, 1.8, 2.3, 2.45, ZB, ZB + 0.65, 0x4a3020, 0.02);
  for (let i = 0; i < 5; i++) K.put(M.pewter, cyl(0.1, 0.1, 0.02, 14), -1.2 + i * 0.6, 2.6, ZB + 0.08, Math.PI / 2, 0, 0, 1, 1, 1, 0xb8b8c4);
  K.put(M.iron, sph(0.32, 14, 10), 0, 0.42, ZB + 0.75, 0, 0, 0, 1, 0.8, 1, 0x222228); K.beam(M.iron, [-0.6, 1.3, ZB + 0.75], [0.6, 1.3, ZB + 0.75], 0.03, 0x222228); K.beam(M.iron, [0, 1.3, ZB + 0.75], [0, 0.62, ZB + 0.75], 0.015, 0x222228);
  for (let i = 0; i < 4; i++) K.put(M.wood, cyl(0.06, 0.06, 0.7, 8), -0.4 + i * 0.27, 0.08, ZB + 0.8, 0, i, Math.PI / 2, 1, 1, 1, 0x4a2a1a);
  // window (left wall) with daylight
  K.box(M.paint, -X, -X + 0.08, 1.1, 2.4, -1.6, -0.2, 0xd8e8f8, 0.01); for (const z of [-1.6, -0.9, -0.2]) K.box(M.beam, -X, -X + 0.12, 1.1, 2.4, z - 0.04, z + 0.04, 0x4a3020, 0.01); for (const y of [1.1, 1.75, 2.4]) K.box(M.beam, -X, -X + 0.12, y - 0.04, y + 0.04, -1.6, -0.2, 0x4a3020, 0.01);
  // long trestle table along x, benches, pewter plates each with a red lobster, tankards, bread
  K.box(M.wood, -2.6, 2.6, D - 0.07, D, -1.3, -0.3, 0x9a6a40, 0.02); for (const x of [-2.2, 0, 2.2]) { K.box(M.wood, x - 0.06, x + 0.06, 0, D - 0.07, -1.1, -0.5, 0x6a4628, 0.01); K.box(M.wood, x - 0.06, x + 0.06, 0.05, 0.12, -1.2, -0.4, 0x6a4628, 0.01); }
  for (const z of [-1.75, 0.15]) { K.box(M.wood, -2.5, 2.5, 0.42, 0.48, z - 0.16, z + 0.16, 0x8a5e3a, 0.02); for (const x of [-2.2, 2.2]) K.box(M.wood, x - 0.05, x + 0.05, 0, 0.42, z - 0.12, z + 0.12, 0x6a4628, 0.01); }
  for (let i = 0; i < 6; i++) { const x = -2.1 + i * 0.84, z = i % 2 ? -0.55 : -1.05; K.put(M.pewter, cyl(0.2, 0.17, 0.025, 18), x, D + 0.012, z, 0, 0, 0, 1, 1, 1, 0xb8b8c4); lobster3(K, x - 0.05, D + 0.02, z, 0.34, R() * TAU, true, { curl: 0.5 }); K.put(M.pewter, cyl(0.045, 0.05, 0.13, 10), x + 0.3, D + 0.065, z + (i % 2 ? -0.25 : 0.25), 0, 0, 0, 1, 1, 1, 0x9a9aa8); }
  K.put(M.wood, cyl(0.36, 0.32, 0.08, 20), 1.9, D + 0.04, -0.8, 0, 0, 0, 1, 1, 0.8, 0x7a5434); for (let i = 0; i < 4; i++) lobster3(K, 1.8 + (i % 2) * 0.22, D + 0.1 + Math.floor(i / 2) * 0.06, -0.85 + (i % 2) * 0.1, 0.36, i * 1.7, true, { curl: 0.6 });
  // dresser with pewter on the right wall, hanging herbs, broom
  K.box(M.wood, 3.4, 4.8, 0, 1.0, ZB + 0.1, ZB + 0.7, 0x6a4628, 0.02); K.box(M.wood, 3.5, 4.7, 1.0, 2.4, ZB + 0.1, ZB + 0.3, 0x6a4628, 0.02); for (const y of [1.4, 1.9]) for (let i = 0; i < 4; i++) K.put(M.pewter, cyl(0.13, 0.13, 0.02, 14), 3.7 + i * 0.3, y, ZB + 0.33, Math.PI / 2 - 0.2, 0, 0, 1, 1, 1, 0xb8b8c4);
  for (let i = 0; i < 6; i++) K.put(M.straw, lumpGeo(i + 2, 1, 0.3), -2.6 + i * 0.5, 2.6, -1.0, 0, i, 0, 0.1, 0.22, 0.1, [0x6a8a3a, 0x8a7a3a][i % 2]);
  // the contract on the front of the table + quill + ink
  K.put(M.iron, cyl(0.04, 0.05, 0.07, 10), 0.55, D + 0.035, LSP.CONTRACT[2] - 0.05, 0, 0, 0, 1, 1, 1, 0x1a1a2a); K.beam(M.cloth, [0.55, D + 0.06, LSP.CONTRACT[2] - 0.05], [0.68, D + 0.34, LSP.CONTRACT[2] - 0.12], 0.012, 0xf4f0e8);
  K.build(root);
  const contract = mesh(root, plane(0.42, 0.53), M.contract, LSP.CONTRACT[0], D + 0.004, LSP.CONTRACT[2], -Math.PI / 2, 0.08, 0, false);
  const fire = [nond(mesh(root, plane(0.9, 0.9), M.flame, 0, 0.5, ZB + 0.6, 0, 0, 0, false)), nond(mesh(root, plane(0.6, 0.7), M.flame, -0.3, 0.4, ZB + 0.62, 0, 0, 0, false))];
  const fireG = glowAt(root, [0, 0.6, ZB + 0.9], 3.2, '#ff9a40', 0.55); const shaft = shaftAt(root, [-4.2, 1.6, -0.9], 1.4, 3.2, Math.PI / 2, 0.5, 0.2, 0xfff0d0); const dust = motes(root, 60, [-4, 3, 0.4, 2.6, -3, 1], 41, 0.01);
  return { contract, fire, fireG, shaft, dust };
}

// ================================================================= ARCHIVE
function buildArchive(root) { const K = new Kit(), X = 4, ZB = -3, HT = 3.4, D = LSP.TABLE;
  K.box(M.darkwood, -X, X, -0.1, 0, ZB, 3, 0xffffff, 0.01); K.box(M.plaster, -X, X, 0, HT, ZB - 0.3, ZB, 0x4a5a6a, 0.02);
  for (const x of [-3.0, -1.0, 1.0, 3.0]) { K.box(M.darkwood, x - 0.95, x + 0.95, 0, 3.1, ZB, ZB + 0.45, 0x4a2e1e, 0.02); K.put(M.shelf, new THREE.BoxGeometry(1.8, 2.9, 0.05), x, 1.5, ZB + 0.46, 0, 0, 0); }
  for (const s of [-1, 1]) { K.box(M.darkwood, s * 3.2 - 0.2, s * 3.2 + 0.2, 0, 3.1, -2.5, 1.0, 0x4a2e1e, 0.02); K.put(M.shelf, new THREE.BoxGeometry(0.05, 2.9, 3.4), s * 3.0, 1.5, -0.75, 0, 0, 0); }
  // desk with lamp, stacks of ledgers, magnifier, the folder
  K.box(M.wood, -1.1, 1.1, D - 0.05, D, -1.3, -0.4, 0x6a4028, 0.02); for (const [x, z] of [[-1.05, -1.25], [1.05, -1.25], [-1.05, -0.45], [1.05, -0.45]]) K.box(M.wood, x - 0.04, x + 0.04, 0, D - 0.05, z - 0.04, z + 0.04, 0x4a2e1e, 0.01);
  for (let i = 0; i < 6; i++) K.box(M.paint, -1.0, -0.6, D + i * 0.06, D + i * 0.06 + 0.055, -1.25 + (i % 2) * 0.03, -0.95, [0x6a2a2a, 0x2a4a6a, 0x3a5a3a, 0x7a5a2a][i % 4], 0.01);
  for (let i = 0; i < 4; i++) K.box(M.paint, 0.65, 1.0, D + i * 0.07, D + i * 0.07 + 0.065, -1.25, -1.0, 0xc8b08a, 0.01);
  K.put(M.brass, cyl(0.08, 0.1, 0.03, 14), 0.8, D + 0.015, -0.6, 0, 0, 0, 1, 1, 1, 0xc89a3a); K.beam(M.brass, [0.8, D, -0.6], [0.8, D + 0.34, -0.6], 0.012, 0xc89a3a); K.put(M.lampGreen, cyl(0.06, 0.14, 0.1, 14, true), 0.8, D + 0.38, -0.62, 0.2, 0, 0);
  K.put(M.brass, new THREE.TorusGeometry(0.07, 0.012, 8, 20), -0.35, D + 0.03, -0.55, Math.PI / 2, 0, 0, 1, 1, 1, 0xc89a3a); K.beam(M.darkwood, [-0.42, D + 0.02, -0.5], [-0.6, D + 0.02, -0.42], 0.022, 0x4a2a1a);
  K.build(root);
  const folder = mesh(root, plane(0.56, 0.44), M.folder, 0.05, D + 0.004, -0.85, -Math.PI / 2, 0.05, 0, false);
  const lampG = glowAt(root, [0.8, D + 0.3, -0.62], 0.9, '#ffd890', 0.4); const dust = motes(root, 60, [-2, 2, 0.4, 2.6, -2.6, 0.5], 71, 0.009);
  return { folder, lampG, dust };
}

// ================================================================= RAIL (prairie + locomotive)
function buildRail(root) { const R = PT.rng(1869), K = new Kit();
  mesh(root, planeUV(800, 400, 800 / 6, 400 / 6), M.grassG, 0, 0, -100, -Math.PI / 2, 0, 0, false).receiveShadow = true;
  const bd = mesh(root, new THREE.CylinderGeometry(300, 300, 120, 48, 1, true, Math.PI * 0.6, Math.PI * 0.8), M.backdrop, 0, 40, 0, 0, 0, 0, false); bd.material.side = THREE.BackSide; nond(bd);
  // track along x at z -2: ballast, ties, rails
  K.box(M.dirtPath, -200, 200, -0.02, 0.06, -3.0, -1.0, 0xa89070, 0.01); for (let x = -200; x <= 200; x += 0.7) K.box(M.wood, x - 0.12, x + 0.12, 0.06, 0.12, -2.9, -1.1, 0x5a3e28, 0.005);
  for (const z of [-2.5, -1.5]) K.box(M.iron, -200, 200, 0.12, 0.2, z - 0.04, z + 0.04, 0x7a7a84, 0.005);
  for (let x = -120; x <= 120; x += 14) { K.beam(M.wood, [x, 0, -4.5], [x, 5, -4.5], 0.1, 0x6a4a30); K.beam(M.wood, [x - 0.7, 4.6, -4.5], [x + 0.7, 4.6, -4.5], 0.06, 0x6a4a30); }
  for (let i = 0; i < 50; i++) { const x = (R() - 0.5) * 200, z = 2 + R() * 30; K.put(M.rock, lumpGeo(i % 5 + 2, 1, 0.5), x, 0.1, (R() < 0.5 ? -1 : 1) * z - (z < 0 ? 0 : 6), 0, R() * 6, 0, 0.3 + R() * 0.4, 0.25, 0.3 + R() * 0.4, [0x8a9a4a, 0x9a8a3a, 0x6a8a3a][i % 3]); }
  K.build(root, 60);
  // the train (own group, runs along x): locomotive (+x front), tender, dining car
  const train = new THREE.Group(); root.add(train); const T = new Kit();
  T.put(M.loco, cyl(0.62, 0.62, 4.2, 24), 0.4, 1.75, -2, 0, 0, Math.PI / 2, 1, 1, 1, 0x1e2228); for (let i = 0; i < 3; i++) T.put(M.brass, cyl(0.64, 0.64, 0.08, 24), -0.8 + i * 1.3, 1.75, -2, 0, 0, Math.PI / 2, 1, 1, 1, 0xc89a3a);
  T.put(M.redPaint, cyl(0.3, 0.18, 0.9, 16), 1.9, 2.95, -2, 0, 0, 0, 1, 1, 1, 0x2a2a30); T.put(M.redPaint, cyl(0.42, 0.3, 0.35, 16), 1.9, 3.55, -2, 0, 0, 0, 1, 1, 1, 0x2a2a30);
  T.put(M.brass, sph(0.26, 12, 8), 0.4, 2.45, -2, 0, 0, 0, 1, 1, 1, 0xd8a83a); T.put(M.brass, cyl(0.2, 0.22, 0.3, 14), 2.65, 2.2, -2, 0, 0, Math.PI / 2, 1, 1, 1, 0xd8a83a);
  T.box(M.redPaint, -2.9, -1.6, 1.2, 3.3, -2.9, -1.1, 0xa82a22, 0.04); T.box(M.loco, -3.0, -1.5, 3.3, 3.45, -3.0, -1.0, 0x1e2228, 0.03); T.box(M.paint, -2.7, -1.8, 2.3, 2.9, -1.12, -1.08, 0xffe8a8, 0.01);
  T.put(M.redPaint, new THREE.ConeGeometry(0.9, 0.8, 4), 2.85, 0.65, -2, 0, Math.PI / 4, -Math.PI / 2, 1, 1, 1, 0xa82a22); T.box(M.loco, -3, 2.7, 0.9, 1.2, -2.8, -1.2, 0x1e2228, 0.02);
  for (const x of [-2.1, -0.6, 0.9]) for (const z of [-2.75, -1.25]) { T.put(M.redPaint, cyl(0.62, 0.62, 0.1, 24), x, 0.74, z, Math.PI / 2, 0, 0, 1, 1, 1, 0xc8322a); T.put(M.brass, cyl(0.1, 0.1, 0.14, 10), x, 0.74, z, Math.PI / 2, 0, 0, 1, 1, 1, 0xd8a83a); }
  for (const x of [1.8, 2.4]) for (const z of [-2.7, -1.3]) T.put(M.loco, cyl(0.32, 0.32, 0.08, 16), x, 0.42, z, Math.PI / 2, 0, 0, 1, 1, 1, 0x2a2a30);
  T.beam(M.brass, [-2.1, 0.74, -1.18], [0.9, 0.74, -1.18], 0.05, 0xc8ccd4);
  T.box(M.loco, -6.4, -3.3, 0.7, 2.4, -2.9, -1.1, 0x2a2228, 0.04); T.box(M.redPaint, -6.3, -3.4, 2.2, 2.4, -2.92, -1.08, 0xa82a22, 0.01); for (const x of [-5.8, -3.9]) for (const z of [-2.75, -1.25]) T.put(M.loco, cyl(0.38, 0.38, 0.08, 16), x, 0.42, z, Math.PI / 2, 0, 0, 1, 1, 1, 0x2a2a30);
  T.box(M.redPaint, -17.6, -6.8, 0.8, 3.4, -3.0, -1.0, 0x7a2a1e, 0.05); T.put(M.loco, cyl(1.4, 1.4, 10.8, 20, false), -12.2, 2.9, -2, 0, 0, Math.PI / 2, 1, 0.42, 0.75, 0x3a2a24);
  for (let i = 0; i < 6; i++) T.box(M.paint, -16.8 + i * 1.6, -16.0 + i * 1.6, 1.8, 2.8, -0.99, -0.96, 0xffe0a0, 0.01);
  for (const x of [-16.6, -15.4, -9.0, -7.8]) for (const z of [-2.75, -1.25]) T.put(M.loco, cyl(0.38, 0.38, 0.08, 16), x, 0.42, z, Math.PI / 2, 0, 0, 1, 1, 1, 0x2a2a30);
  T.build(train); const sign = mesh(train, plane(4.2, 0.6), M.diningSign, -12.2, 3.05, -0.95, 0, 0, 0, false);
  const lamp = glowAt(train, [2.8, 2.2, -1.6], 1.6, '#fff0b0', 0.7);
  const puffs = []; for (let i = 0; i < 14; i++) { const p = nond(mesh(root, sph(1, 10, 8), M.smoke, 0, 0, 0, 0, 0, 0, false)); p.material = M.smoke.clone(); p.renderOrder = 3; puffs.push(p); }
  return { train, puffs, lamp, sign };
}

// ================================================================= DINER (dining car interior)
function buildDiner(root) { const K = new Kit(), X = 7, ZB = -1.35, HT = 2.5;
  K.box(M.darkwood, -X, X, -0.1, 0, ZB, 1.8, 0xffffff, 0.01); K.box(M.velvetWall, -X, X, -0.005, 0.004, -1.0, 1.2, 0x6a1e2a, 0.002);
  K.box(M.darkwood, -X, X, 0, 0.95, ZB - 0.1, ZB, 0x6a3020, 0.02); K.box(M.darkwood, -X, X, 1.95, HT, ZB - 0.1, ZB, 0x6a3020, 0.02);
  for (let x = -X; x <= X; x += 1.6) K.box(M.darkwood, x - 0.14, x + 0.14, 0.95, 1.95, ZB - 0.1, ZB + 0.02, 0x5a2618, 0.02);
  K.box(M.gold, -X, X, 0.93, 0.97, ZB - 0.05, ZB + 0.05, 0xd8a83a, 0.01); K.box(M.gold, -X, X, 1.93, 1.97, ZB - 0.05, ZB + 0.05, 0xd8a83a, 0.01);
  const ceil = mesh(root, new THREE.CylinderGeometry(1.6, 1.6, 2 * X, 24, 1, true, Math.PI * 1.5 - 0.8, 1.6), M.cloth, 0, 1.6, 0.2, 0, 0, Math.PI / 2, false); ceil.material = M.cloth.clone(); ceil.material.side = THREE.BackSide; ceil.material.color = new THREE.Color(0xe8d8b0);
  // tables with white cloth, chairs, place settings, a vase
  for (const x of [-3.2, 0, 3.2]) { K.box(M.cloth, x - 0.5, x + 0.5, 0.72, 0.76, ZB + 0.05, ZB + 0.95, 0xbcb2a0, 0.02); K.box(M.cloth, x - 0.52, x + 0.52, 0.45, 0.74, ZB + 0.03, ZB + 0.05, 0xbcb2a0, 0.01); K.beam(M.darkwood, [x, 0, ZB + 0.5], [x, 0.72, ZB + 0.5], 0.05, 0x3a1a10);
    for (const s of [-1, 1]) { K.box(M.velvetWall, x + s * 0.95 - 0.25, x + s * 0.95 + 0.25, 0.42, 0.52, ZB + 0.1, ZB + 0.9, 0x8a2030, 0.04); K.box(M.velvetWall, x + s * 1.18 - 0.06, x + s * 1.18 + 0.06, 0.5, 1.25, ZB + 0.1, ZB + 0.9, 0x8a2030, 0.03); }
    K.put(M.glass, cyl(0.03, 0.04, 0.2, 10), x, 0.86, ZB + 0.3, 0, 0, 0); K.put(M.paint, sph(0.05, 8, 6), x, 0.98, ZB + 0.3, 0, 0, 0, 1, 1, 1, 0xe85a7a);
    for (const s of [-1, 1]) { K.put(M.pewter, cyl(0.12, 0.1, 0.015, 16), x + s * 0.26, 0.77, ZB + 0.55, 0, 0, 0, 1, 1, 1, 0xf4f4f8); K.beam(M.chrome, [x + s * 0.43, 0.765, ZB + 0.45], [x + s * 0.43, 0.765, ZB + 0.65], 0.008, 0xd8dce6); } }
  for (const x of [-4.8, -1.6, 1.6, 4.8]) { K.put(M.brass, cyl(0.04, 0.04, 0.3, 8), x, 2.25, ZB + 0.08, Math.PI / 2, 0, 0, 1, 1, 1, 0xd8a83a); K.put(M.bulb, sph(0.07, 10, 8), x, 2.2, ZB + 0.24, 0, 0, 0); }
  K.build(root);
  const land = mesh(root, planeUV(2 * X, 1.0, 3, 1), M.land, 0, 1.45, ZB - 0.06, 0, 0, 0, false); land.castShadow = false;
  const glows = [-4.8, -1.6, 1.6, 4.8].map((x) => glowAt(root, [x, 2.2, ZB + 0.3], 0.9, '#ffd890', 0.45));
  return { land, glows };
}

// ================================================================= CANNERY
function buildCannery(root) { const R = PT.rng(1880), K = new Kit(), X = 6, ZB = -4, HT = 4;
  K.box(M.wood, -X, X, -0.1, 0, ZB, 4, 0x8a7a6a, 0.01); K.box(M.brick, -X, X, 0, HT, ZB - 0.3, ZB, 0xffffff, 0.02); K.box(M.brick, -X - 0.3, -X, 0, HT, ZB, 4, 0xffffff, 0.02); K.box(M.beam, -X, X, HT, HT + 0.2, ZB, 4, 0x3a2a20, 0.01);
  for (let x = -X + 1; x < X; x += 2.4) K.box(M.beam, x - 0.12, x + 0.12, HT - 0.4, HT, ZB, 4, 0x3a2a20, 0.02);
  for (const x of [-3.4, 3.8]) { K.box(M.paint, x - 0.7, x + 0.7, 1.4, 3.2, ZB, ZB + 0.06, 0xc8dcf0, 0.01); for (const xx of [x - 0.7, x, x + 0.7]) K.box(M.beam, xx - 0.04, xx + 0.04, 1.4, 3.2, ZB, ZB + 0.1, 0x3a3040, 0.01); for (const y of [1.4, 2.3, 3.2]) K.box(M.beam, x - 0.74, x + 0.74, y - 0.04, y + 0.04, ZB, ZB + 0.1, 0x3a3040, 0.01); }
  // sorting table with cooked lobsters, tins in rows on it
  K.box(M.wood, -2.4, 1.2, 0.86, 0.92, -1.6, -0.6, 0x9a7a58, 0.02); for (const [x, z] of [[-2.3, -1.5], [1.1, -1.5], [-2.3, -0.7], [1.1, -0.7]]) K.box(M.wood, x - 0.05, x + 0.05, 0, 0.86, z - 0.05, z + 0.05, 0x5a3e28, 0.01);
  for (let i = 0; i < 6; i++) lobster3(K, -2.1 + R() * 1.2, 0.93, -1.4 + R() * 0.6, 0.34, R() * TAU, true, { curl: R() * 0.6 });
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) K.put(M.can, cyl(0.07, 0.07, 0.11, 16), -0.6 + i * 0.18, 0.975, -1.4 + j * 0.2, 0, 0.5, 0);
  // tin pyramids (left and right)
  for (const [cx, cz] of [[-4.2, -2.6], [3.6, -2.2]]) for (let L = 0; L < 6; L++) for (let i = 0; i < 6 - L; i++) for (let j = 0; j < 2; j++) K.put(M.can, cyl(0.12, 0.12, 0.19, 16), cx + (i - (5 - L) / 2) * 0.25, 0.095 + L * 0.19, cz + j * 0.26, 0, i + j, 0);
  // steam kettle (right back) + crates
  K.put(M.metal, cyl(0.7, 0.7, 1.2, 20), 2.2, 0.9, -3.0, 0, 0, 0, 1, 1, 1, 0x7a7e88); K.put(M.metal, sph(0.7, 20, 10, 0), 2.2, 1.5, -3.0, 0, 0, 0, 1, 0.4, 1, 0x8a8e98); K.beam(M.metal, [2.2, 1.7, -3], [2.2, 4, -3], 0.08, 0x5a5e68, true, 10);
  for (const [x, z] of [[-3.0, 0.4], [-2.6, 1.0], [2.6, 0.6]]) { K.box(M.wood, x - 0.35, x + 0.35, 0, 0.5, z - 0.3, z + 0.3, 0x9a7048, 0.03); }
  K.build(root);
  mesh(root, plane(4.4, 0.86), M.cannerySign, -0.6, 3.55, ZB + 0.02, 0, 0, 0, false);
  const board = mesh(root, plane(1.5, 1.5), M.price[0], -0.1, 2.15, ZB + 0.03, 0, 0, 0, false);
  const steam = []; for (let i = 0; i < 8; i++) { const p = nond(mesh(root, sph(1, 10, 8), M.smoke, 0, 0, 0, 0, 0, 0, false)); p.material = M.smoke.clone(); p.renderOrder = 3; steam.push(p); }
  const shafts = [shaftAt(root, [-3.4, 2.2, -2.8], 1.4, 4.2, 0.3, 0.45, 0.16, 0xfff4e0), shaftAt(root, [3.8, 2.2, -2.8], 1.4, 4.2, -0.25, 0.45, 0.14, 0xfff4e0)];
  const dust = motes(root, 70, [-4, 4, 0.5, 3.4, -3.5, 1], 81, 0.011);
  return { board, steam, shafts, dust };
}

// ================================================================= BISTRO (modern, upscale)
function buildBistro(root) { const R = PT.rng(2026), K = new Kit(), X = 5, ZB = -3, HT = 3.2;
  K.box(M.darkwood, -X, X, -0.1, 0, ZB, 3, 0x6a4a3a, 0.01); K.box(M.velvetWall, -X, X, 0, HT, ZB - 0.3, ZB, 0x3a0e18, 0.02);
  for (let x = -X + 0.8; x < X; x += 1.6) { K.box(M.gold, x - 0.03, x + 0.03, 0, HT, ZB, ZB + 0.04, 0xd8a83a, 0.01); }
  // round table, cloth, plate with the lobster, wine glass, candle, cutlery, menu card
  K.put(M.cloth, cyl(0.62, 0.66, 0.76, 32), 0, 0.38, -0.9, 0, 0, 0, 1, 1, 1, 0xc8bcb0); K.put(M.pewter, cyl(0.26, 0.2, 0.02, 24), 0.0, 0.77, -0.7, 0, 0, 0, 1, 1, 1, 0xfafafc);
  lobster3(K, -0.05, 0.78, -0.72, 0.42, 0.3, true, { curl: 0.2, open: 0.3 });
  K.put(M.glass, cyl(0.04, 0.035, 0.14, 12), 0.38, 0.92, -1.05, 0, 0, 0); K.beam(M.glass, [0.38, 0.76, -1.05], [0.38, 0.85, -1.05], 0.008, 0xffffff); K.put(M.paint, cyl(0.035, 0.03, 0.05, 12), 0.38, 0.9, -1.05, 0, 0, 0, 1, 1, 1, 0xd8c878);
  K.put(M.cloth, cyl(0.025, 0.025, 0.12, 8), -0.35, 0.83, -1.1, 0, 0, 0, 1, 1, 1, 0xf8f0e0); K.put(M.glass, cyl(0.05, 0.05, 0.1, 12, true), -0.35, 0.82, -1.1, 0, 0, 0);
  for (const s of [-1, 1]) K.beam(M.chrome, [s * 0.32, 0.765, -0.55], [s * 0.32, 0.765, -0.85], 0.008, 0xe0e4ec);
  // background tables (soft), sconces
  for (const [x, z] of [[-2.8, -2.0], [2.6, -2.2], [-1.2, -2.6]]) { K.put(M.cloth, cyl(0.5, 0.52, 0.76, 24), x, 0.38, z, 0, 0, 0, 1, 1, 1, 0xeeeae2); K.put(M.bulb, sph(0.03, 8, 6), x, 0.84, z, 0, 0, 0); }
  for (const x of [-3.4, -0.8, 1.8, 4.2]) { K.put(M.gold, cyl(0.08, 0.12, 0.25, 12, true), x, 2.1, ZB + 0.12, 0, 0, 0, 1, 1, 1, 0xd8a83a); K.put(M.bulb, sph(0.05, 8, 6), x, 2.05, ZB + 0.12, 0, 0, 0); }
  K.build(root);
  const menu = mesh(root, plane(0.34, 0.2), M.menu, 0.33, 0.83, -0.62, -0.7, -0.25, 0, false);
  const flame = nond(mesh(root, plane(0.04, 0.08), M.flame, -0.35, 0.92, -1.1, 0, 0, 0, false)); const glows = [glowAt(root, [-0.35, 0.93, -1.08], 0.5, '#ffc070', 0.4)];
  for (const x of [-3.4, -0.8, 1.8, 4.2]) glows.push(glowAt(root, [x, 2.05, ZB + 0.2], 1.2, '#ffd090', 0.45));
  for (let i = 0; i < 16; i++) glows.push(glowAt(root, [(R() - 0.5) * 9, 0.6 + R() * 2.2, ZB + 0.1], 0.35 + R() * 0.5, ['#ffc070', '#ff9a70', '#ffe0a0'][i % 3], 0.35));
  return { menu, flame, glows };
}

// ================================================================= lights, grades, API
const SET_LIGHT = {
  jail: { top: '#000000', hor: '#0e1430', fog: '#0e1430', fogN: 8, fogF: 40, sky: '#8a9ad8', ground: '#2a2a3a', hemiI: 0.62, fillCol: '#5a6ad0', fillI: 0.42, sunCol: '#b8c8ff', sunI: 2.0, az: 30, el: 38, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#f0eef8', fxTint: '#ffffff', shafts: 0 },
  coastDawn: { top: '#3a5ab0', hor: '#ffc890', fog: '#f8d0b0', fogN: 40, fogF: 380, sky: '#a8a8e0', ground: '#6a5a48', hemiI: 0.86, fillCol: '#7088e0', fillI: 0.38, sunCol: '#ffc888', sunI: 3.8, az: -10, el: 18, disc: '#fff0c8', discSize: 0.004, clouds: true, stars: 0, cardTint: '#fff4ea', fxTint: '#ffffff', shafts: 0.5 },
  coastDay: { top: '#3a7ad8', hor: '#cfe6f8', fog: '#d8e8f4', fogN: 40, fogF: 380, sky: '#a8c8f0', ground: '#6a6a48', hemiI: 0.8, fillCol: '#7d93e6', fillI: 0.36, sunCol: '#fff0d0', sunI: 3.9, az: 40, el: 42, disc: '#fffbe8', discSize: 0.002, clouds: true, stars: 0, cardTint: '#ffffff', fxTint: '#ffffff', shafts: 0 },
  coastDusk: { top: '#34387e', hor: '#ffb898', fog: '#c8a0a8', fogN: 30, fogF: 320, sky: '#9a90d0', ground: '#4a4250', hemiI: 0.84, fillCol: '#6a78d8', fillI: 0.46, sunCol: '#ffc4a0', sunI: 2.3, az: 170, el: 9, disc: '#ffd0a0', discSize: 0.005, clouds: true, stars: 0, cardTint: '#ffeee8', fxTint: '#ffffff', shafts: 0.3 },
  hall: { top: '#000000', hor: '#2a1a14', fog: '#2a1a14', fogN: 10, fogF: 40, sky: '#ffd8b0', ground: '#4a3a30', hemiI: 0.82, fillCol: '#7a70c0', fillI: 0.34, sunCol: '#fff0d0', sunI: 2.6, az: -70, el: 30, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff0e0', fxTint: '#ffffff', shafts: 0 },
  archive: { top: '#000000', hor: '#0e1a24', fog: '#0e1a24', fogN: 8, fogF: 36, sky: '#7a9ab8', ground: '#2a2420', hemiI: 0.66, fillCol: '#4a78b0', fillI: 0.44, sunCol: '#d8e4ff', sunI: 1.3, az: 40, el: 40, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#f0f2f8', fxTint: '#ffffff', shafts: 0 },
  prairie: { top: '#3a6ad0', hor: '#ffd8a0', fog: '#f8d8b0', fogN: 60, fogF: 420, sky: '#a8b8e8', ground: '#6a5a38', hemiI: 0.84, fillCol: '#7a88d8', fillI: 0.34, sunCol: '#ffd8a0', sunI: 3.9, az: 60, el: 24, disc: '#fff0c8', discSize: 0.003, clouds: true, stars: 0, cardTint: '#fff4e8', fxTint: '#ffffff', shafts: 0.3 },
  diner: { top: '#000000', hor: '#3a2018', fog: '#3a2018', fogN: 10, fogF: 40, sky: '#ffe0b8', ground: '#4a2a20', hemiI: 0.84, fillCol: '#7a6ac0', fillI: 0.36, sunCol: '#fff0d0', sunI: 2.4, az: 10, el: 30, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff2e8', fxTint: '#ffffff', shafts: 0 },
  cannery: { top: '#000000', hor: '#2a3038', fog: '#2a3038', fogN: 12, fogF: 50, sky: '#e8f0ff', ground: '#3a3a40', hemiI: 0.86, fillCol: '#8090c8', fillI: 0.36, sunCol: '#fff4e0', sunI: 2.9, az: -25, el: 34, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#f8f6f4', fxTint: '#ffffff', shafts: 0 },
  bistro: { top: '#000000', hor: '#1a0810', fog: '#1a0810', fogN: 6, fogF: 30, sky: '#ffc8a0', ground: '#2a1418', hemiI: 0.7, fillCol: '#6a58c0', fillI: 0.4, sunCol: '#ffd8a8', sunI: 1.9, az: -30, el: 45, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff0e8', fxTint: '#ffffff', shafts: 0 },
};
// premium look: deep shadows (tiny lift), strong contrast, rich saturation, warm/cool split toning, vignettes
const SET_GRADE = {
  jail: { look: 'night', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.16, con: 1.34, sat: 1.24, lift: [0.008, 0.009, 0.02], tS: ['#1a2a7a', 0.26], tH: ['#ffc888', 0.12], bloom: [0.5, 0.66], hal: [0.3, '#ff9a50'], vig: [0.42, 0.42, '#08081a'] } },
  coastDawn: { look: 'golden', over: { satS: 0.95, satH: 0.92, piv: 0.4, lift: [0.01, 0.008, 0.016], exp: 1.04, con: 1.30, sat: 1.22, tS: ['#2a3a8a', 0.18], tH: ['#ffc890', 0.1], bloom: [0.44, 0.76], hal: [0.26, '#ffa860'], vig: [0.3, 0.48, '#1e1a3a'] } },
  coastDay: { look: 'day', over: { satS: 0.95, satH: 0.92, piv: 0.4, lift: [0.01, 0.008, 0.016], exp: 1.01, con: 1.30, sat: 1.26, tS: ['#3a4a8a', 0.14], tH: ['#ffe8c8', 0.05], bloom: [0.4, 0.84], vig: [0.24, 0.5, '#3a3a5a'] } },
  coastDusk: { look: 'golden', over: { satS: 0.95, satH: 0.92, piv: 0.4, lift: [0.01, 0.008, 0.018], exp: 1.04, con: 1.30, sat: 1.06, tS: ['#2a2a8a', 0.22], tH: ['#ffb898', 0.06], bloom: [0.46, 0.72], hal: [0.28, '#ff8a70'], vig: [0.38, 0.44, '#140e28'] } },
  hall: { look: 'office', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.10, con: 1.34, sat: 1.22, lift: [0.012, 0.008, 0.014], tS: ['#3a2a6a', 0.18], tH: ['#ffc888', 0.1], bloom: [0.44, 0.76], hal: [0.28, '#ff9a50'], vig: [0.34, 0.46, '#2a1420'] } },
  archive: { look: 'night', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.14, con: 1.32, sat: 1.18, lift: [0.008, 0.010, 0.018], tS: ['#14306a', 0.24], tH: ['#ffd8a0', 0.12], bloom: [0.5, 0.68], hal: [0.3, '#ffc070'], vig: [0.44, 0.42, '#060a14'] } },
  prairie: { look: 'golden', over: { satS: 0.95, satH: 0.92, piv: 0.4, lift: [0.01, 0.008, 0.016], exp: 1.03, con: 1.30, sat: 1.22, tS: ['#2a3a8a', 0.16], tH: ['#ffd090', 0.08], bloom: [0.42, 0.78], hal: [0.24, '#ffa860'], vig: [0.28, 0.48, '#1e1a3a'] } },
  diner: { look: 'office', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.10, con: 1.34, sat: 1.24, lift: [0.012, 0.007, 0.012], tS: ['#3a1a5a', 0.2], tH: ['#ffd0a0', 0.1], bloom: [0.48, 0.72], hal: [0.3, '#ffb060'], vig: [0.38, 0.44, '#1a0810'] } },
  cannery: { look: 'office', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.08, con: 1.32, sat: 1.2, lift: [0.01, 0.01, 0.016], tS: ['#1a3a6a', 0.18], tH: ['#ffe0b0', 0.08], bloom: [0.42, 0.78], hal: [0.22, '#ffb070'], vig: [0.32, 0.46, '#10141e'] } },
  bistro: { look: 'night', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.14, con: 1.36, sat: 1.26, lift: [0.012, 0.006, 0.01], tS: ['#2a0a3a', 0.24], tH: ['#ffc888', 0.12], bloom: [0.55, 0.62], hal: [0.34, '#ff9a50'], vig: [0.46, 0.4, '#0a0208'] } },
};

export function buildLS(ctx) {
  initDoh(ctx); ({ THREE, PT } = H); M = materials();
  const ST = { mood: 'jail', wash: 0, train: -40, price: 0, pile: 1 };
  let jl, co, hl, ar, rl, dn, cn, bs;
  const API = makeAPI(ctx, { prefix: 'ls_', origin: LS_ORIGIN, groupOf: GROUP_OF, light: SET_LIGHT, grade: SET_GRADE,
    base: { jail: 'office', coastDawn: 'day', coastDay: 'day', coastDusk: 'day', hall: 'office', archive: 'office', prairie: 'day', diner: 'office', cannery: 'office', bistro: 'office' },
    practicals: (name, F, W3) => { const fl = 1 + 0.06 * Math.sin(F * 0.7) + 0.04 * Math.sin(F * 1.9);
      if (name === 'jail') return [{ p: W3('jail', [-0.55, 1.15, -1.2]), col: '#ffb060', I: 5.5 * fl, d: 5 }, { p: W3('jail', [1.1, 2.6, -2.4]), col: '#8aa0ff', I: 3.0, d: 7 }, { p: W3('jail', [0.6, 1.8, 1.6]), col: '#ffd8b0', I: 1.6, d: 6 }];
      if (name === 'hall') return [{ p: W3('hall', [0, 0.8, -2.6]), col: '#ff9a40', I: 8 * fl, d: 7 }, { p: W3('hall', [-3.8, 2.0, -0.9]), col: '#fff0d0', I: 2.6, d: 8 }, { p: W3('hall', [1.5, 2.2, 1.2]), col: '#ffd8a8', I: 1.6, d: 7 }];
      if (name === 'archive') return [{ p: W3('archive', [0.8, 1.15, -0.6]), col: '#ffd890', I: 2.0 * fl, d: 4 }, { p: W3('archive', [-2.5, 2.6, 0.5]), col: '#5a8aff', I: 2.4, d: 7 }, { p: W3('archive', [1.5, 1.8, 1.4]), col: '#ffc8a0', I: 1.4, d: 5 }];
      if (name === 'diner') return [{ p: W3('diner', [-1.6, 2.1, -0.9]), col: '#ffd890', I: 2.4, d: 6 }, { p: W3('diner', [1.6, 2.1, -0.9]), col: '#ffd890', I: 2.4, d: 6 }, { p: W3('diner', [0, 1.4, 1.4]), col: '#fff0e0', I: 2.0, d: 5 }];
      if (name === 'cannery') return [{ p: W3('cannery', [-1, 3.2, -1]), col: '#fff4e0', I: 3.4, d: 9 }, { p: W3('cannery', [2.2, 2.0, -2.2]), col: '#a8c8ff', I: 2.2, d: 6 }, { p: W3('cannery', [0, 2, 2]), col: '#ffd8b0', I: 1.4, d: 7 }];
      if (name === 'bistro') return [{ p: W3('bistro', [-0.35, 1.1, -1.1]), col: '#ffb060', I: 1.8 * fl, d: 3 }, { p: W3('bistro', [0.6, 2.4, 0.4]), col: '#ffe0c0', I: 2.6, d: 5 }, { p: W3('bistro', [-2, 2.2, -2.6]), col: '#ff7a5a', I: 2.2, d: 6 }];
      return []; },
    tick: (f, cur) => { const T = f / 30;
      if (cur === 'jail' && jl) { tickMotes(jl.dust, f, 0.3); jl.candleG.material.opacity = 0.5 * (0.9 + 0.1 * Math.sin(f * 0.9)); jl.flame.scale.set(1, 0.9 + 0.12 * Math.sin(f * 1.3), 1); }
      if (cur === 'coast' && co) { tickMotes(co.dust, f, 0.5); co.sea.material = ST.mood === 'coastDusk' ? M.waterD : M.water; const mp = co.sea.material.map; mp.offset.set(T * 0.01, T * 0.02);
        co.foams.forEach((fm, i) => { const ph = (T * 0.35 + i / 3) % 1; fm.position.z = -6.5 - i * 0.4 + 2.6 * Math.sin(Math.PI * ph); fm.material.opacity = 0.9 * Math.sin(Math.PI * ph); });
        co.gulls.forEach((g, i) => { const a = g.userData.a, t = T * 0.4 + a[3]; g.position.set(a[0] + 4 * Math.sin(t), a[1] + 0.4 * Math.sin(t * 2.3), a[2] + 3 * Math.cos(t)); g.rotation.set(0, -t - Math.PI / 2, 0.3 * Math.sin(t * 6)); g.scale.setScalar(1.6); });
        co.wash.forEach((g, i) => { const a = g.userData.a, d = clamp01(ST.wash * 1.4 - (i / co.wash.length) * 0.5); g.visible = ST.wash > 0 && ST.wash < 2; const z = a[1] + (Math.abs(a[1]) - 2.4 + a[3] * 0.5) * sm(0, 1, d), roll = (1 - d) * 6 + a[2];
          g.position.set(a[0] * (0.4 + 0.6 * d) * 0.8 + 0.2, Math.max(0, 0.12 * Math.sin(Math.PI * d)) + 0.02, z); g.rotation.set(Math.sin(roll) * 0.8 * (1 - d), a[2] + roll * 0.4, Math.cos(roll) * 0.6 * (1 - d)); });
        const k = ST.pile; co.pile.forEach((L, i) => (L.visible = k > i / 4 + 0.01)); co.lone.visible = k < 0.01 && k > -0.5; co.sunG.visible = ST.mood !== 'coastDay'; }
      if (cur === 'hall' && hl) { tickMotes(hl.dust, f, 0.3); hl.fire.forEach((fm, i) => fm.scale.set(1 + 0.08 * Math.sin(f * 0.9 + i), 0.9 + 0.15 * Math.sin(f * 1.3 + i * 2), 1)); hl.fireG.material.opacity = 0.55 * (0.88 + 0.12 * Math.sin(f * 0.7)); }
      if (cur === 'archive' && ar) tickMotes(ar.dust, f, 0.2);
      if (cur === 'rail' && rl) { rl.train.position.x = ST.train; rl.puffs.forEach((p, i) => { const age = ((T * 1.6 + i / rl.puffs.length) % 1), x0 = ST.train + 1.9 - age * 6 * Math.min(1, Math.abs(ST.trainV || 0.4) * 3); p.position.set(x0, 3.8 + age * 2.6, -2 + Math.sin(i * 3) * 0.4 * age); p.scale.setScalar(0.35 + age * 1.3); p.material.opacity = 0.85 * (1 - age); }); }
      if (cur === 'diner' && dn) { dn.land.material.map.offset.x = (T * 0.45) % 1; dn.glows.forEach((g, i) => (g.material.opacity = 0.42 + 0.04 * Math.sin(f * 0.3 + i))); }
      if (cur === 'cannery' && cn) { tickMotes(cn.dust, f, 0.3); cn.steam.forEach((p, i) => { const age = ((T * 0.6 + i / cn.steam.length) % 1); p.position.set(2.2 + Math.sin(i * 2.3) * 0.3 * age, 4.0 + age * 1.8, -3 + Math.cos(i) * 0.3 * age); p.scale.setScalar(0.25 + age * 0.8); p.material.opacity = 0.6 * (1 - age); }); }
      if (cur === 'bistro' && bs) { bs.flame.scale.set(1, 0.9 + 0.12 * Math.sin(f * 1.3), 1); bs.glows.forEach((g, i) => (g.material.opacity = g.userData.op * (0.9 + 0.1 * Math.sin(f * 0.2 + i)))); } },
    glows: {},
    mood: (name) => { ST.mood = name; },
    apply: (v) => { if (v.wash != null) API.setWash(v.wash); if (v.train != null) API.setTrain(v.train); if (v.price != null) API.setPrice(v.price); if (v.pile != null) API.setPile(v.pile); } });
  jl = buildJail(API.groups.jail); co = buildCoast(API.groups.coast); hl = buildHall(API.groups.hall); ar = buildArchive(API.groups.archive); rl = buildRail(API.groups.rail); dn = buildDiner(API.groups.diner); cn = buildCannery(API.groups.cannery); bs = buildBistro(API.groups.bistro);
  API.parts = { jl, co, hl, ar, rl, dn, cn, bs };
  API.setWash = (t) => { ST.wash = t; };            // 0 = none, 0..1 lobsters tumble in with the surf and land on the sand
  API.setTrain = (x, v = 0.4) => { ST.train = x; ST.trainV = v; };
  API.setPrice = (k) => { ST.price = clamp01(k); cn.board.material = M.price[Math.round(ST.price * 12)]; };
  API.setPile = (k) => { ST.pile = k; };            // 1 full pile .. 0 one lone small lobster
  API.glows = { jail: [jl.candleG], coast: [co.sunG], hall: [hl.fireG], archive: [ar.lampG], rail: [rl.lamp], diner: dn.glows, cannery: [], bistro: bs.glows };
  API.face = () => { const cam = H.CAM; if (!cam) return; for (const g of API.glows[API.cur] || []) g.quaternion.copy(cam.quaternion); if (API.cur === 'jail') jl.flame.quaternion.copy(cam.quaternion); if (API.cur === 'bistro') bs.flame.quaternion.copy(cam.quaternion); };
  const V = API.V, P = LSP.PILE, FD = LSP.FIELD, DK = LSP.DOCK;
  API.views = [
    V('jail', [0.25, 1.3, 1.2], [0, 0.9, -1.2], 46, 1.4, [0, 0.9, -1.15]),                                 // 0 jail table
    V('coastDawn', [1.5, 1.6, 6], [0, 0.6, -4], 48, 1.0, [0, 0.4, -2.6]),                                  // 1 beach + pile
    V('coastDawn', [-1.2, 0.5, 0.2], [0.2, 0.3, -2.6], 44, 1.6, [0.2, 0.3, -2.6], { wash: 0.6 }),          // 2 surf + wash
    V('coastDay', [FD[0] - 2, 1.7, FD[2] + 6], [FD[0] + 1, 0.6, FD[2] - 2], 48, 1.0, [FD[0], 0.6, FD[2]]), // 3 field
    V('coastDay', [DK[0] + 2.5, 1.9, DK[2] + 2], [DK[0], 1.2, DK[2] - 3], 46, 1.0, [DK[0], 1.2, DK[2] - 1]), // 4 dock
    V('hall', [0.4, 1.5, 2.2], [0, 0.9, -1.2], 50, 1.2, [0, 0.9, -0.8]),                                   // 5 hall
    V('hall', [0.1, 1.35, 0.05], [0.0, 0.78, -0.55], 40, 2.2, [0.0, 0.78, -0.55]),                          // 6 contract close
    V('archive', [0.6, 1.5, 1.6], [0, 0.9, -1.4], 46, 1.4, [0, 0.9, -0.9]),                                 // 7 archive
    V('prairie', [6, 1.4, 6], [0, 2, -2], 46, 0.8, [0, 2, -2], { train: 2 }),                               // 8 train
    V('diner', [0.5, 1.4, 1.5], [0, 1.1, -1.0], 50, 1.4, [0, 1.0, -0.8]),                                  // 9 dining car
    V('cannery', [0.6, 1.6, 4.0], [-0.3, 1.4, -2], 50, 1.2, [-0.3, 1.2, -1], { price: 0.6 }),              // 10 cannery
    V('bistro', [0.3, 1.25, 0.6], [0, 0.8, -0.8], 42, 2.0, [0, 0.8, -0.72]),                               // 11 bistro
    V('coastDusk', [1.0, 1.2, 3.5], [0.2, 0.4, -3], 44, 1.2, [0.2, 0.3, -2.5], { pile: 0 }),                 // 12 empty dusk beach
  ];
  API.setWash(0); API.setTrain(-40); API.setPrice(0); API.setPile(1); API.tick(0);
  return API;
}
