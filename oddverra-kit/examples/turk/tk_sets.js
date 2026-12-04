// tk_sets.js [TK-sets]: sets for "The world's first chess robot was a man in a box" (the Mechanical Turk, Oddverra short). All our own designs.
//   hall   : a generic rococo palace hall, 1770: black-and-white marble chequer floor, mint wall panels with gilt mouldings, tall arched
//            windows, two candle chandeliers, a red carpet, a velvet throne chair, and THE CABINET (the hero prop) centre stage.
//            Moods 'hallDay' (court debut) and 'hallNight' (candlelit games; also the frame-0 hook).                   origin (-200000,0,0)
//   inner  : inside the cabinet at 3x scale: wooden walls, brass gears that spin, the underside of the board (numbered squares,
//            dangling magnet discs), a sliding seat on rails (setSeat), a candle on a stand. Mood 'inner'.          (-200000,0,800)
//   map    : a parchment tour map on a lamp-lit table: Europe, the Atlantic, America, city dots; a red route that draws itself
//            (setRoute 0..1) with a tiny cabinet token and a ship crossing the ocean. Mood 'map'.                  (-200000,0,1600)
//   stage  : an 1830s theatre stage: proscenium, red curtains, footlights, a painted backdrop, a generic AUTOMATON poster, rows of
//            chairs; the cabinet centre stage. Mood 'stage'.                                                       (-202500,0,0)
//   museum : a dark museum hall at night (columns, glass cases, a skylight) with the cabinet under a dust sheet's glow; fire grows
//            through it (setFire 0..1). Moods 'museum' and 'fire'.                                                   (-202500,0,800)
//   modern : a kid's desk at night: laptop with a chess screen that flips to CHECKMATE (setScreen), lamp, shelf, city window.
//            Mood 'modern'.                                                                                         (-202500,0,1600)
// Cabinet API (each copy): setDoors(set, 0..1), setMove(set, 0..1) (the hero knight hops b1 -> c3), setGlowIn(set, k).
// Each set: local frame, camera side +z. Test flag ?tkview=N (main.js).
import { H, TAU, clamp01, sm, SERIF, SANS, cyl, sph, plane, planeUV, mesh, nond, lathe, shapeGeo, txt, glowAt, shaftAt, motes, tickMotes, makeAPI, initDoh } from './doh_kit.js';
import { Kit } from './world.js';

export const TK_ORIGIN = { hall: [-200000, 0, 0], inner: [-200000, 0, 800], map: [-200000, 0, 1600], stage: [-202500, 0, 0], museum: [-202500, 0, 800], modern: [-202500, 0, 1600] };
const GROUP_OF = { hallDay: 'hall', hallNight: 'hall', inner: 'inner', map: 'map', stage: 'stage', museum: 'museum', fire: 'museum', modern: 'modern' };
// cabinet dimensions (set-local, cabinet centred on its origin): top surface height and board centre
export const CAB = { W: 1.5, TOP: 0.94, D: 0.8, BOARD: 0.6, TURKZ: -0.62, TURKY: 0.5 };
// map points (map-local, table top at y = MAPY): city -> [x, z]
export const MAPY = 0.9;
export const CITY = { VIENNA: [1.55, -0.15], LEIPZIG: [1.2, -0.62], AMSTERDAM: [0.72, -0.78], LONDON: [0.38, -0.66], PARIS: [0.62, -0.18], 'NEW YORK': [-1.55, -0.42], BOSTON: [-1.28, -0.7], PHILADELPHIA: [-1.68, -0.16], RICHMOND: [-1.92, 0.22], HAVANA: [-1.95, 0.95] };
export const ROUTE = ['VIENNA', 'LEIPZIG', 'AMSTERDAM', 'LONDON', 'PARIS', 'NEW YORK', 'BOSTON', 'PHILADELPHIA', 'RICHMOND', 'HAVANA'];
let THREE, PT, M;

// ---------------------------------------------------------------- painters
function signTex(lines, o = {}) { return (g, w, h) => { g.fillStyle = o.bg || '#f2e8cc'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.92 + 0.1 * PT.fbm(u, v, 6, 2, 3, 7)); g.strokeStyle = o.rim || '#3a2414'; g.lineWidth = h * 0.05; g.strokeRect(h * 0.04, h * 0.04, w - h * 0.08, h - h * 0.08);
  lines.forEach((s, i) => txt(g, s, w / 2, h * (lines.length === 1 ? 0.54 : (0.5 - 0.17 * (lines.length - 1)) + i * 0.34), w * 0.86, h * (lines.length === 1 ? 0.5 : 0.28), { col: (o.cols || [])[i] || o.col || '#3a2414', font: o.font || SERIF })); }; }
function marbleTex(g, w, h) { const n = 2, s = w / n; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const dark = (x + y) % 2; g.fillStyle = dark ? '#1c1a22' : '#efeae0'; g.fillRect(x * s, y * s, s, s); }
  PT.modulate(g, w, h, (u, v) => 0.88 + 0.16 * PT.fbm(u, v, 5, 5, 4, 13)); const R = PT.rng(5); g.lineWidth = 1.4;
  for (let i = 0; i < 26; i++) { g.strokeStyle = i % 2 ? 'rgba(160,150,170,0.35)' : 'rgba(255,255,255,0.18)'; g.beginPath(); let x = R() * w, y = R() * h; g.moveTo(x, y); for (let k = 0; k < 8; k++) { x += (R() - 0.3) * 40; y += (R() - 0.5) * 40; g.lineTo(x, y); } g.stroke(); }
  g.strokeStyle = 'rgba(200,160,70,0.5)'; g.lineWidth = 2; for (let k = 0; k <= n; k++) { g.beginPath(); g.moveTo(k * s, 0); g.lineTo(k * s, h); g.stroke(); g.beginPath(); g.moveTo(0, k * s); g.lineTo(w, k * s); g.stroke(); } }
function panelTex(o = {}) { return (g, w, h) => { g.fillStyle = o.base || '#bfe0d2'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.93 + 0.08 * PT.fbm(u, v, 4, 4, 3, 5));
  const m = w * 0.1; g.strokeStyle = o.gilt || '#d8a838'; g.lineWidth = w * 0.025; g.strokeRect(m, m, w - 2 * m, h - 2 * m); g.lineWidth = w * 0.008; g.strokeRect(m * 1.5, m * 1.5, w - 3 * m, h - 3 * m);
  g.fillStyle = o.gilt || '#d8a838'; for (const [x, y] of [[m, m], [w - m, m], [m, h - m], [w - m, h - m]]) { g.beginPath(); g.arc(x, y, w * 0.035, 0, TAU); g.fill(); }
  g.beginPath(); g.ellipse(w / 2, h * 0.22, w * 0.12, w * 0.06, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(m * 1.6, m * 1.6, w * 0.04, h - 3.2 * m); }; }
function skyWinTex(o = {}) { return (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, o.top || '#5a9ae8'); gr.addColorStop(0.7, o.hor || '#e8f2fa'); gr.addColorStop(1, o.ground || '#5a8a4a'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const R = PT.rng(o.seed || 3); g.fillStyle = o.tree || '#3a6a3a'; for (let i = 0; i < 9; i++) { const x = R() * w, r = w * (0.08 + R() * 0.1); g.beginPath(); g.arc(x, h * 0.74, r, Math.PI, 0); g.fill(); }
  if (o.moon) { g.fillStyle = '#fff6d8'; g.beginPath(); g.arc(w * 0.7, h * 0.22, w * 0.09, 0, TAU); g.fill(); g.fillStyle = '#fff'; for (let i = 0; i < 40; i++) g.fillRect(R() * w, R() * h * 0.6, 2, 2); }
  g.strokeStyle = o.frame || '#f6f2e6'; g.lineWidth = w * 0.04; g.strokeRect(0, 0, w, h); g.lineWidth = w * 0.02; g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); for (let k = 1; k < 4; k++) { g.moveTo(0, h * k / 4); g.lineTo(w, h * k / 4); } g.stroke(); }; }
function boardTex(o = {}) { return (g, w, h) => { const b = w * 0.07, s = (w - 2 * b) / 8; g.fillStyle = '#6a3a18'; g.fillRect(0, 0, w, h); g.strokeStyle = '#e8b840'; g.lineWidth = b * 0.28; g.strokeRect(b * 0.4, b * 0.4, w - b * 0.8, h - b * 0.8);
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = (x + y) % 2 ? (o.dark || '#3a2014') : (o.light || '#f0dfb8'); g.fillRect(b + x * s, b + y * s, s, s); if (o.nums) txt(g, String(y * 8 + x + 1), b + x * s + s / 2, b + y * s + s / 2, s * 0.8, s * 0.42, { col: (x + y) % 2 ? '#f0dfb8' : '#3a2014', font: SANS }); }
  PT.modulate(g, w, h, (u, v) => 0.92 + 0.1 * PT.fbm(u, v, 6, 6, 3, 9)); }; }
function doorTex(g, w, h) { g.fillStyle = '#5a2a16'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.82 + 0.3 * PT.fbm(u * 1, v * 6, 3, 18, 4, 21));
  const m = w * 0.1; g.strokeStyle = '#e8b840'; g.lineWidth = w * 0.03; g.strokeRect(m, m, w - 2 * m, h - 2 * m); g.lineWidth = w * 0.012; g.strokeRect(m * 1.8, m * 1.8, w - 3.6 * m, h - 3.6 * m);
  g.fillStyle = '#e8b840'; g.beginPath(); g.arc(w / 2, h / 2, w * 0.09, 0, TAU); g.fill(); g.fillStyle = '#5a2a16'; g.beginPath(); g.arc(w / 2, h / 2, w * 0.05, 0, TAU); g.fill();
  for (const [x, y] of [[m, m], [w - m, m], [m, h - m], [w - m, h - m]]) { g.fillStyle = '#e8b840'; g.beginPath(); g.arc(x, y, w * 0.04, 0, TAU); g.fill(); } }
function mapTex(g, w, h) { g.fillStyle = '#c8b48a'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.8 + 0.22 * PT.fbm(u, v, 5, 3, 4, 31));
  const X = (x) => (x / 4.4 + 0.5) * w, Y = (z) => (z / 2.9 + 0.5) * h;
  g.fillStyle = 'rgba(60,110,140,0.32)'; g.fillRect(X(-1.2), 0, X(0.3) - X(-1.2), h);   // ocean band
  g.strokeStyle = 'rgba(60,110,140,0.4)'; g.lineWidth = 1.5; for (let k = 0; k < 14; k++) { const y = h * (k + 0.5) / 14; g.beginPath(); for (let x = X(-1.15); x < X(0.25); x += 8) g.lineTo(x, y + 3 * Math.sin(x * 0.05 + k)); g.stroke(); }
  const land = (pts, col) => { g.fillStyle = col; g.beginPath(); pts.forEach(([x, z], i) => (i ? g.lineTo(X(x), Y(z)) : g.moveTo(X(x), Y(z)))); g.closePath(); g.fill(); g.lineWidth = 3; g.strokeStyle = '#7a5a30'; g.stroke(); };
  land([[0.3, -1.45], [2.2, -1.45], [2.2, 1.45], [1.1, 1.45], [0.9, 0.7], [0.45, 0.5], [0.28, 0.12], [0.5, -0.4], [0.25, -0.55], [0.35, -1.0]], '#b89a62');          // Europe
  land([[0.05, -0.95], [0.25, -0.95], [0.3, -0.5], [0.1, -0.42], [0.02, -0.7]], '#b89a62');                                                            // British Isles
  land([[-2.2, -1.45], [-1.15, -1.45], [-1.05, -0.9], [-1.3, -0.55], [-1.4, -0.1], [-1.65, 0.35], [-1.75, 0.6], [-2.2, 0.75]], '#b89a62');           // North America
  land([[-2.2, 0.88], [-1.75, 0.92], [-1.6, 1.0], [-2.1, 1.04]], '#b89a62');                                                                           // Caribbean
  g.strokeStyle = '#7a5a30'; g.lineWidth = 2; g.beginPath(); g.arc(X(-0.45), Y(0.9), w * 0.05, 0, TAU); g.stroke(); for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; g.beginPath(); g.moveTo(X(-0.45), Y(0.9)); g.lineTo(X(-0.45) + Math.cos(a) * w * 0.06, Y(0.9) + Math.sin(a) * w * 0.06); g.stroke(); }
  for (const [n, [x, z]] of Object.entries(CITY)) { g.fillStyle = '#8a1a1a'; g.beginPath(); g.arc(X(x), Y(z), w * 0.006, 0, TAU); g.fill(); txt(g, n, X(x), Y(z) - h * 0.03, w * 0.14, h * 0.028, { col: '#3a2010', font: SERIF }); }
  txt(g, 'ATLANTIC', X(-0.45), Y(0.25), w * 0.2, h * 0.04, { col: 'rgba(40,70,100,0.7)', font: SERIF, italic: true });
  g.strokeStyle = '#7a5a30'; g.lineWidth = 8; g.strokeRect(6, 6, w - 12, h - 12); }
function backdropTex(g, w, h) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1a2050'); gr.addColorStop(1, '#5a3a6a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); const R = PT.rng(9);
  g.fillStyle = 'rgba(255,240,200,0.9)'; for (let i = 0; i < 90; i++) { const x = R() * w, y = R() * h * 0.7, r = 1 + R() * 2.5; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
  g.fillStyle = '#f6e8b8'; g.beginPath(); g.arc(w * 0.78, h * 0.2, w * 0.06, 0, TAU); g.fill(); g.fillStyle = '#1a2050'; g.beginPath(); g.arc(w * 0.76, h * 0.19, w * 0.055, 0, TAU); g.fill();
  g.fillStyle = '#2a1a3a'; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += w / 10) g.lineTo(x, h * (0.72 + 0.06 * Math.sin(x * 0.02))); g.lineTo(w, h); g.fill(); }
function curtainTex(g, w, h) { g.fillStyle = '#9a1424'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u) => 0.62 + 0.5 * (0.5 + 0.5 * Math.sin(u * TAU * 12)) ** 2); g.fillStyle = 'rgba(240,200,90,0.85)'; g.fillRect(0, h * 0.95, w, h * 0.05); }
function screenTex(mate) { return (g, w, h) => { g.fillStyle = '#10142a'; g.fillRect(0, 0, w, h); const s = h * 0.1, x0 = w * 0.08, y0 = h * 0.1;
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = (x + y) % 2 ? '#3a6a9a' : '#c8dcf0'; g.fillRect(x0 + x * s, y0 + y * s, s, s); }
  const pc = (x, y, col) => { g.fillStyle = col; g.beginPath(); g.arc(x0 + (x + 0.5) * s, y0 + (y + 0.62) * s, s * 0.3, Math.PI, 0); g.lineTo(x0 + (x + 0.82) * s, y0 + (y + 0.9) * s); g.lineTo(x0 + (x + 0.18) * s, y0 + (y + 0.9) * s); g.fill(); g.beginPath(); g.arc(x0 + (x + 0.5) * s, y0 + (y + 0.3) * s, s * 0.16, 0, TAU); g.fill(); };
  for (const [x, y] of [[1, 6], [2, 6], [5, 6], [6, 5], [4, 7], [3, 4]]) pc(x, y, '#f8f8ff'); for (const [x, y] of [[0, 1], [3, 1], [6, 1], [5, 2], [2, 2], [4, 0]]) pc(x, y, '#1a1a24');
  const px = w * 0.72; g.fillStyle = '#1e2448'; g.fillRect(px, h * 0.1, w * 0.24, h * 0.8); txt(g, 'MOVE 41', px + w * 0.12, h * 0.2, w * 0.2, h * 0.06, { col: '#a8c0ff', font: SANS }); for (let k = 0; k < 6; k++) { g.fillStyle = 'rgba(168,192,255,0.35)'; g.fillRect(px + w * 0.03, h * (0.3 + k * 0.08), w * 0.18, h * 0.03); }
  if (mate) { g.fillStyle = 'rgba(200,20,40,0.9)'; g.fillRect(0, h * 0.38, w, h * 0.24); txt(g, 'CHECKMATE', w / 2, h * 0.5, w * 0.8, h * 0.16, { col: '#ffffff', font: SANS }); } }; }

function materials() { const { toon, mkTex: T } = H, C = H.M, m = { ...C }, vc = C.vc, em = C.em;
  m.marble = toon({ map: T(512, 512, marbleTex, [1, 1]), emissive: 0x0a0a10 }); m.panel = toon({ map: T(256, 512, panelTex({})), emissive: 0x18241e }); m.panelN = m.panel;
  m.wood = vc({ map: T(512, 512, (g, w, h) => PT.planks(g, w, h, { base: '#7a4a2a', n: 8, seed: 51 })) }); m.mahog = vc({ map: T(256, 256, (g, w, h) => { g.fillStyle = '#5a2a16'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.8 + 0.3 * PT.fbm(u, v * 5, 3, 15, 4, 21)); }) });
  m.gilt = vc({ emissive: 0x4a3008 }); m.brass = vc({ emissive: 0x3a2408 }); m.velvet = vc({ map: T(256, 256, (g, w, h) => PT.fabric(g, w, h, { base: '#a81a2a', seed: 9 })) }); m.carpet = vc({ map: T(256, 256, (g, w, h) => PT.fabric(g, w, h, { base: '#9a1a2a', seed: 4 })) });
  m.winDay = new THREE.MeshBasicMaterial({ map: T(256, 512, skyWinTex({})), fog: false }); m.winDay.color.setScalar(0.95);
  m.winNight = new THREE.MeshBasicMaterial({ map: T(256, 512, skyWinTex({ top: '#0a1030', hor: '#2a3a7a', ground: '#101828', tree: '#0a1420', moon: 1, frame: '#b8b0c8' })), fog: false });
  m.door = toon({ map: T(256, 320, doorTex), emissive: 0x1a0a04 }); m.board = toon({ map: T(512, 512, boardTex({})), emissive: 0x1a1008 }); m.under = toon({ map: T(1024, 1024, boardTex({ nums: 1, light: '#c8b088', dark: '#4a2e1a' })), emissive: 0x2a1a0a, side: THREE.DoubleSide });
  m.ivory = vc({ emissive: 0x2a2418 }); m.ebony = vc({ emissive: 0x08060a }); m.cream = vc({ emissive: 0x1a140a });
  m.plank = vc({ map: T(512, 512, (g, w, h) => PT.planks(g, w, h, { base: '#8a5a34', n: 6, seed: 61 })) }); m.innerWall = vc({ map: T(512, 512, (g, w, h) => PT.planks(g, w, h, { base: '#6a3e22', n: 5, seed: 71 })) });
  m.map = toon({ map: T(1024, 680, mapTex), emissive: 0x0a0804 }); m.route = toon({ color: 0xd8202a, emissive: 0x6a0a10 }); m.table = vc({ map: T(512, 512, (g, w, h) => PT.planks(g, w, h, { base: '#4a2a18', n: 7, seed: 81 })) });
  m.curtain = toon({ map: T(512, 512, curtainTex), emissive: 0x200408 }); m.backdrop = new THREE.MeshBasicMaterial({ map: T(1024, 512, backdropTex), fog: false }); m.backdrop.color.setScalar(0.9);
  m.poster = em(T(400, 600, signTex(['THE', 'AUTOMATON', 'CHESS', 'PLAYER'], { bg: '#f2e2b0', cols: ['#3a2414', '#a8202a', '#3a2414', '#3a2414'], rim: '#a8202a' })), 0x403020); m.poster.emissiveIntensity = 0.9;
  m.stone = vc({ map: T(512, 512, (g, w, h) => PT.stone(g, w, h, { base: '#8a8478' })) }); m.brick = vc({ map: T(512, 512, (g, w, h) => PT.brick(g, w, h, { base: '#7a4a3a', rows: 16, cols: 6, seed: 7 })) });
  m.glass = toon({ color: 0xb8d8e8, transparent: true, opacity: 0.22, depthWrite: false, emissive: 0x10202a }); m.museumSign = em(T(1024, 200, signTex(['MUSEUM', 'CURIOSITIES & AUTOMATA'], { bg: '#2a2a3a', cols: ['#f0d070', '#e8dcc0'], rim: '#f0d070' })), 0x202020);
  m.soot = vc({ emissive: 0x050404 });
  m.screen0 = new THREE.MeshBasicMaterial({ map: T(640, 400, screenTex(false)), fog: false }); m.screen0.color.setScalar(1.05); m.screen1 = new THREE.MeshBasicMaterial({ map: T(640, 400, screenTex(true)), fog: false }); m.screen1.color.setScalar(1.05);
  m.wallMod = vc({ map: T(256, 256, (g, w, h) => { g.fillStyle = '#3a2a5a'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.9 + 0.12 * PT.fbm(u, v, 4, 4, 3, 5)); }) });
  m.city = new THREE.MeshBasicMaterial({ map: T(512, 512, (g, w, h) => { g.fillStyle = '#0a0c24'; g.fillRect(0, 0, w, h); const R = PT.rng(12); for (let i = 0; i < 26; i++) { const x = R() * w, bw = 20 + R() * 50, bh = h * (0.2 + R() * 0.5); g.fillStyle = '#141838'; g.fillRect(x, h - bh, bw, bh); g.fillStyle = 'rgba(255,220,140,0.8)'; for (let k = 0; k < 14; k++) if (R() < 0.5) g.fillRect(x + 4 + (k % 3) * (bw / 3), h - bh + 8 + Math.floor(k / 3) * 16, 5, 7); }
    g.strokeStyle = '#6a5a8a'; g.lineWidth = 10; g.strokeRect(0, 0, w, h); g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.stroke(); }), fog: false });
  m.sticky = vc({ emissive: 0x302a08 });
  return m; }

// ---------------------------------------------------------------- shared props
const gearGeo = (r, n, th = 0.05) => { const P = []; for (let i = 0; i < n * 2; i++) { const a0 = i / (n * 2) * TAU, a1 = (i + 1) / (n * 2) * TAU, rr = i % 2 ? r : r * 1.14; P.push([Math.cos(a0) * rr, Math.sin(a0) * rr], [Math.cos(a1 - 0.02) * rr, Math.sin(a1 - 0.02) * rr]); } const g = shapeGeo(P, th, 0.004); g.rotateX(Math.PI / 2); g.translate(0, 0, -th / 2); const c = new THREE.Color(0xd8a838), n2 = g.attributes.position.count, a = new Float32Array(n2 * 3); for (let i = 0; i < n2; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; } g.setAttribute('color', new THREE.Float32BufferAttribute(a, 3)); return g; };
const pieceGeo = (kind) => lathe('tkp' + kind, kind === 'king' ? [[0, 0], [0.3, 0], [0.3, 0.06], [0.2, 0.1], [0.14, 0.5], [0.22, 0.56], [0.12, 0.62], [0.16, 0.78], [0.05, 0.86], [0.05, 0.96], [0, 0.96]]
  : kind === 'rook' ? [[0, 0], [0.28, 0], [0.28, 0.06], [0.18, 0.12], [0.16, 0.5], [0.24, 0.54], [0.24, 0.7], [0, 0.7]]
  : [[0, 0], [0.26, 0], [0.26, 0.06], [0.16, 0.1], [0.1, 0.36], [0.18, 0.4], [0.08, 0.44], [0.15, 0.56], [0, 0.64]], 14);
// the cabinet: returns { doorL, doorR, knight, glowIn, gears }. Local: footprint centred on 0, front at +z, top at CAB.TOP.
function cabinet(root, R, o = {}) { const K = new Kit(), W = CAB.W / 2, D = CAB.D / 2, T0 = 0.16, TOP = CAB.TOP, g = new THREE.Group(); root.add(g); g.position.set(...(o.at || [0, 0, 0])); g.rotation.y = o.ry || 0;
  for (const [x, z] of [[-W + 0.06, -D + 0.06], [W - 0.06, -D + 0.06], [-W + 0.06, D - 0.06], [W - 0.06, D - 0.06]]) { K.put(M.gilt, cyl(0.035, 0.05, T0, 10), x, T0 / 2, z, 0, 0, 0, 1, 1, 1, 0xd8a838); K.put(M.brass, sph(0.05, 8, 6), x, 0.04, z, 0, 0, 0, 1, 1, 1, 0x8a6a2a); }
  K.box(M.mahog, -W, W, T0, T0 + 0.04, -D, D, 0xffffff, 0.01); K.box(M.mahog, -W, W, TOP - 0.05, TOP, -D - 0.02, D + 0.02, 0xffffff, 0.015); K.box(M.mahog, -W, W, T0, TOP, -D, -D + 0.03, 0x8a6a5a, 0.01);
  K.box(M.mahog, -W, -W + 0.03, T0, TOP, -D, D, 0xffffff, 0.01); K.box(M.mahog, W - 0.03, W, T0, TOP, -D, D, 0xffffff, 0.01); K.box(M.mahog, -0.07, -0.04, T0, TOP, -D, D, 0xb08a7a, 0.005);
  K.box(M.gilt, -W - 0.01, W + 0.01, TOP - 0.06, TOP - 0.04, D, D + 0.03, 0xe8b840, 0.005); K.box(M.gilt, -W - 0.01, W + 0.01, T0, T0 + 0.025, D, D + 0.03, 0xe8b840, 0.005);
  K.box(M.mahog, -0.42, 0.42, T0, TOP - 0.02, -D - 0.5, -D, 0x9a7a6a, 0.02); K.box(M.gilt, -0.44, 0.44, TOP - 0.04, TOP, -D - 0.52, -D, 0xe8b840, 0.01);   // the figure's bench behind
  K.box(M.mahog, -W, W, T0 + 0.025, T0 + 0.13, D - 0.02, D + 0.02, 0xc89a8a, 0.01); for (const x of [-0.4, 0.4]) K.put(M.gilt, sph(0.022, 8, 6), x, T0 + 0.08, D + 0.03, 0, 0, 0, 1, 1, 1, 0xe8b840);   // drawer
  // interior: left compartment packed with brass gearwork, right compartment dark velvet
  K.box(M.velvet, 0.0, W - 0.04, T0 + 0.04, TOP - 0.06, -D + 0.035, -D + 0.05, 0x6a1a2a, 0.005);
  const gears = []; for (const [x, y, r, n] of [[-0.5, 0.5, 0.16, 14], [-0.24, 0.62, 0.11, 10], [-0.32, 0.34, 0.1, 9], [-0.6, 0.78, 0.08, 8], [-0.18, 0.4, 0.07, 8], [-0.46, 0.22, 0.06, 7]]) {
    const m = mesh(g, gearGeo(r, n, 0.03), M.brass, x, y, -D + 0.12 + (gears.length % 2) * 0.08, 0, 0, 0); m.userData.sp = (gears.length % 2 ? -1 : 1) * 0.16 / r; gears.push(m); K.beam(M.brass, [x, y, -D + 0.04], [x, y, -D + 0.24], 0.012, 0x8a6a2a, true, 6); }
  for (let i = 0; i < 5; i++) K.beam(M.brass, [-0.7 + i * 0.13, T0 + 0.06, -D + 0.3], [-0.65 + i * 0.12, TOP - 0.1, -D + 0.32], 0.008, 0xc89a3a, true, 5);
  // board + pieces on the top
  mesh(g, plane(CAB.BOARD, CAB.BOARD), M.board, 0, TOP + 0.002, 0.05, -Math.PI / 2, 0, 0, false).receiveShadow = true; const sq = CAB.BOARD * 0.86 / 8, X = (c) => -CAB.BOARD * 0.43 + (c + 0.5) * sq, Z = (r) => 0.05 + CAB.BOARD * 0.43 - (r + 0.5) * sq;
  for (const [c, r, kind, white] of [[0, 0, 'rook', 1], [4, 0, 'king', 1], [5, 1, 'pawn', 1], [6, 1, 'pawn', 1], [3, 3, 'pawn', 1], [2, 2, 'pawn', 1], [7, 0, 'rook', 1], [4, 7, 'king', 0], [0, 7, 'rook', 0], [3, 6, 'pawn', 0], [5, 5, 'pawn', 0], [6, 6, 'pawn', 0], [4, 4, 'pawn', 0], [7, 7, 'rook', 0]])
    K.put(white ? M.ivory : M.ebony, pieceGeo(kind), X(c), TOP, Z(r), 0, 0, 0, sq * 0.55, sq * 0.75, sq * 0.55, white ? 0xf2e6c8 : 0x2a1a22);
  K.build(g);
  const knight = new THREE.Group(); g.add(knight); const KN = new Kit(); KN.put(M.ivory, pieceGeo('pawn'), 0, 0, 0, 0, 0, 0, sq * 0.6, sq * 0.55, sq * 0.6, 0xf2e6c8); KN.cb(M.ivory, sq * 0.22, sq * 0.36, sq * 0.42, 0.0, sq * 0.52, 0.02, 0xf2e6c8, -0.5, 0, 0, 0.01); KN.build(knight);
  knight.userData.a = [X(1), TOP, Z(0)]; knight.userData.b = [X(2), TOP, Z(2)]; knight.position.set(...knight.userData.a);
  // doors (pivot at the outer hinges)
  const door = (side) => { const p = new THREE.Group(); p.position.set(side * W, T0 + 0.13, D + 0.02); g.add(p); const w = W - 0.06; const d = mesh(p, plane(w, TOP - 0.06 - T0 - 0.13), M.door, -side * w / 2, (TOP - 0.06 - T0 - 0.13) / 2, 0.006, 0, 0, 0);
    const b = mesh(p, plane(w, TOP - 0.06 - T0 - 0.13), M.mahog, -side * w / 2, (TOP - 0.06 - T0 - 0.13) / 2, -0.002, 0, Math.PI, 0); b.material = M.mahog; void d; return p; };
  const doorL = door(-1), doorR = door(1);
  const glowIn = glowAt(g, [0.3, 0.62, -D + 0.08], 0.7, '#ffb860', 0);
  return { g, doorL, doorR, knight, glowIn, gears };
}

// ================================================================= HALL
function buildHall(root) { const R = PT.rng(1770), K = new Kit(), X = 7, ZB = -6, HT = 6.5;
  const fl = mesh(root, planeUV(30, 30, 15, 15), M.marble, 0, 0, 0, -Math.PI / 2, 0, 0, false); fl.receiveShadow = true;
  const bw = mesh(root, planeUV(2 * X, HT, 7, 1), M.panel, 0, HT / 2, ZB, 0, 0, 0, false); bw.receiveShadow = true;
  for (const s of [-1, 1]) { const sw = mesh(root, planeUV(16, HT, 8, 1), M.panel, s * X, HT / 2, 2, 0, -s * Math.PI / 2, 0, false); sw.receiveShadow = true; }
  K.box(M.gilt, -X, X, HT - 0.4, HT, ZB, ZB + 0.25, 0xe8c050, 0.04); K.box(M.gilt, -X, X, 0, 0.3, ZB, ZB + 0.08, 0xd8b048, 0.02); for (const s of [-1, 1]) K.box(M.gilt, s * X - 0.25, s * X + 0.25, HT - 0.4, HT, ZB, 10, 0xe8c050, 0.04);
  K.box(M.plank, -X, X, HT, HT + 0.1, ZB, 10, 0xf4ece0, 0.01);
  // tall windows with red swags on the back wall, pilasters between
  const wins = []; for (const x of [-4.6, -1.6, 1.6, 4.6]) { wins.push(mesh(root, plane(1.6, 3.6), M.winDay, x, 2.7, ZB + 0.03, 0, 0, 0, false)); K.box(M.gilt, x - 0.9, x + 0.9, 0.85, 0.95, ZB, ZB + 0.15, 0xe8c050, 0.02); K.box(M.gilt, x - 0.9, x + 0.9, 4.5, 4.62, ZB, ZB + 0.15, 0xe8c050, 0.02);
    for (const s of [-1, 1]) K.put(M.velvet, cyl(0.24, 0.32, 3.9, 10), x + s * 0.95, 2.7, ZB + 0.25, 0, 0, 0, 1, 1, 0.6, 0xa81a2a); K.put(M.velvet, cyl(0.25, 0.25, 2.0, 10), x, 4.62, ZB + 0.3, 0, 0, Math.PI / 2, 1, 1, 0.6, 0xa81a2a); }
  for (const x of [-6.1, -3.1, 0, 3.1, 6.1]) { K.box(M.gilt, x - 0.18, x + 0.18, 0, HT - 0.4, ZB, ZB + 0.22, 0xf0e8d8, 0.02); K.put(M.gilt, sph(0.22, 10, 8), x, HT - 0.55, ZB + 0.2, 0, 0, 0, 1, 0.6, 0.6, 0xe8c050); }
  // red carpet runner, throne chair, side benches, mirrors
  K.box(M.carpet, -0.9, 0.9, 0, 0.012, -1.4, 12, 0xffffff, 0.004); K.box(M.gilt, -0.95, -0.9, 0, 0.014, -1.4, 12, 0xe8c050, 0.002); K.box(M.gilt, 0.9, 0.95, 0, 0.014, -1.4, 12, 0xe8c050, 0.002);
  K.at(3.3, 0, -2.6, -0.5, () => { K.box(M.gilt, -0.5, 0.5, 0, 0.5, -0.4, 0.4, 0xe0b040, 0.04); K.box(M.velvet, -0.45, 0.45, 0.5, 0.62, -0.36, 0.36, 0xb81a2a, 0.05); K.box(M.gilt, -0.5, 0.5, 0.5, 1.9, -0.45, -0.3, 0xe0b040, 0.04); K.box(M.velvet, -0.4, 0.4, 0.65, 1.75, -0.32, -0.28, 0xb81a2a, 0.04); K.put(M.gilt, sph(0.18, 10, 8), 0, 2.0, -0.38, 0, 0, 0, 1.4, 1, 0.6, 0xe8c050);
    for (const s of [-1, 1]) K.box(M.gilt, s * 0.5 - 0.06, s * 0.5 + 0.06, 0.5, 0.9, -0.4, 0.4, 0xe0b040, 0.03); });
  for (const s of [-1, 1]) { K.at(s * 6.3, 0, -1, s * Math.PI / 2, () => { K.box(M.gilt, -1.0, 1.0, 0.0, 0.42, -0.3, 0.3, 0xe0b040, 0.03); K.box(M.velvet, -0.95, 0.95, 0.42, 0.52, -0.28, 0.28, 0x2a6a7a, 0.04); }); K.box(M.gilt, s * X - 0.05 * s - 0.05, s * X - 0.05 * s + 0.05, 1.6, 4.0, -3.4, -1.6, 0xe8c050, 0.02); }
  // chandeliers
  const glows = []; for (const [x, z] of [[-2.6, -1.8], [2.6, -1.8], [0, 1.6]]) { K.beam(M.gilt, [x, HT, z], [x, 4.6, z], 0.02, 0xd8a838); K.put(M.gilt, new THREE.TorusGeometry(0.6, 0.04, 6, 24), x, 4.4, z, Math.PI / 2, 0, 0, 1, 1, 1, 0xe8c050); K.put(M.gilt, sph(0.16, 10, 8), x, 4.3, z, 0, 0, 0, 1, 1.4, 1, 0xe8c050);
    for (let k = 0; k < 8; k++) { const a = k / 8 * TAU, cx = x + Math.cos(a) * 0.6, cz = z + Math.sin(a) * 0.6; K.put(M.cream, cyl(0.025, 0.025, 0.16, 6), cx, 4.52, cz, 0, 0, 0, 1, 1, 1, 0xf6eee0); glows.push(glowAt(root, [cx, 4.66, cz], 0.36, '#ffcf80', 0.7)); } }
  K.build(root);
  const cab = cabinet(root, R, { at: [0, 0, 0] });
  const dust = motes(root, 70, [-4, 4, 0.4, 4.5, -4, 3], 71, 0.01); const sh = [-4.6, -1.6, 1.6, 4.6].map((x) => shaftAt(root, [x + 0.6, 2.2, ZB + 2.2], 1.4, 5.5, 0.2, 0.32, 0.16, 0xfff0d0));
  return { cab, wins, glows, dust, sh };
}

// ================================================================= INNER (inside the cabinet, 3x)
function buildInner(root) { const R = PT.rng(64), K = new Kit(), X = 3.0, ZB = -2.4, HT = 3.4;
  K.box(M.innerWall, -X, X, -0.1, 0, ZB, 3, 0xffffff, 0.01); K.box(M.innerWall, -X, X, 0, HT, ZB - 0.1, ZB, 0x9a7a6a, 0.01); for (const s of [-1, 1]) K.box(M.innerWall, s * X - 0.1, s * X + 0.1, 0, HT, ZB, 3, 0xc8a090, 0.01);
  for (let x = -X + 0.4; x < X; x += 0.8) K.box(M.mahog, x - 0.05, x + 0.05, 0, HT, ZB, ZB + 0.08, 0x8a5a4a, 0.01);
  // rails + the sliding seat
  for (const z of [-0.3, 0.5]) K.beam(M.brass, [-X + 0.2, 0.08, z], [X - 0.2, 0.08, z], 0.035, 0xc89a3a, true, 6); K.build(root);
  const seat = new THREE.Group(); root.add(seat); const KS = new Kit(); KS.box(M.mahog, -0.4, 0.4, 0.42, 0.5, -0.4, 0.4, 0xffffff, 0.02); for (const [x, z] of [[-0.35, -0.35], [0.35, -0.35], [-0.35, 0.35], [0.35, 0.35]]) KS.beam(M.brass, [x, 0.1, z], [x, 0.42, z], 0.025, 0xc89a3a, true, 6);
  for (const [x, z] of [[-0.3, -0.3], [0.3, -0.3], [-0.3, 0.5], [0.3, 0.5]]) KS.put(M.brass, cyl(0.07, 0.07, 0.04, 12), x, 0.08, z - 0.05, 0, 0, Math.PI / 2, 1, 1, 1, 0x8a6a2a); KS.box(M.velvet, -0.38, 0.38, 0.5, 0.56, -0.38, 0.38, 0xa81a2a, 0.03); KS.build(seat);
  // the board's underside overhead: numbered squares and dangling magnet discs on threads
  const und = mesh(root, plane(3.6, 3.6), M.under, 0.4, HT - 0.01, -0.2, Math.PI / 2, 0, 0, false); void und;
  const discs = []; for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { if ((r * 8 + c) % 3) continue; const x = 0.4 - 1.55 + c * 0.443, z = -0.2 - 1.55 + r * 0.443, d = new THREE.Group(); d.position.set(x, HT - 0.02, z); root.add(d);
    const K2 = new Kit(); K2.beam(M.brass, [0, 0, 0], [0, -0.22, 0], 0.004, 0xd8d0c0); K2.put(M.brass, cyl(0.06, 0.06, 0.02, 12), 0, -0.23, 0, 0, 0, 0, 1, 1, 1, 0xc8c0b0); K2.build(d); d.userData.ph = r * 1.3 + c; discs.push(d); }
  // gearwork wall (left + back): spinning gears
  const gears = []; for (const [x, y, z, r, n] of [[-2.2, 1.8, -2.2, 0.7, 18], [-1.1, 2.4, -2.25, 0.45, 13], [-1.3, 1.2, -2.2, 0.38, 11], [-2.6, 0.9, -1.6, 0.5, 14], [0.2, 1.9, -2.25, 0.55, 15], [1.3, 2.6, -2.2, 0.32, 10], [2.2, 1.6, -2.25, 0.62, 16], [1.4, 0.9, -2.2, 0.3, 9], [-0.4, 0.7, -2.25, 0.28, 9]]) {
    const m = mesh(root, gearGeo(r, n, 0.08), M.brass, x, y, z, 0, 0, 0); m.material = M.brass; m.userData.sp = (gears.length % 2 ? -1 : 1) * 0.3 / r; gears.push(m); K.beam(M.brass, [x, y, ZB], [x, y, z + 0.12], 0.05, 0x8a6a2a, true, 8); }
  K.build(root);
  // the candle on a stand (by the seat) and the pantograph lever up to the board
  const KC = new Kit(); KC.beam(M.brass, [1.7, 0, -0.9], [1.7, 1.2, -0.9], 0.03, 0xc89a3a, true, 6); KC.put(M.brass, cyl(0.12, 0.14, 0.04, 14), 1.7, 1.2, -0.9, 0, 0, 0, 1, 1, 1, 0xd8a838); KC.put(M.cream, cyl(0.05, 0.05, 0.3, 10), 1.7, 1.37, -0.9, 0, 0, 0, 1, 1, 1, 0xf6eed8);
  KC.put(M.brass, cyl(0.2, 0.25, 0.05, 14), 1.7, 0.02, -0.9, 0, 0, 0, 1, 1, 1, 0xb88a2a); KC.build(root);
  const flame = nond(mesh(root, plane(0.12, 0.24), M.flame, 1.7, 1.62, -0.9, 0, 0, 0, false)); flame.renderOrder = 7; const candleG = glowAt(root, [1.7, 1.6, -0.88], 1.6, '#ffb860', 0.6);
  const lever = new THREE.Group(); root.add(lever); const KL = new Kit(); KL.beam(M.brass, [0, 0, 0], [0, 1.9, 0], 0.035, 0xc89a3a, true, 8); KL.put(M.brass, sph(0.08, 10, 8), 0, 1.9, 0, 0, 0, 0, 1, 1, 1, 0xe8b840); KL.put(M.ebony, cyl(0.06, 0.06, 0.16, 10), 0, 0.02, 0, 0, 0, 0, 1, 1, 1, 0x2a1a1a); KL.build(lever); lever.position.set(-0.5, 1.2, 0.2);
  const dust = motes(root, 60, [-2.5, 2.5, 0.3, 3.2, -2, 1.5], 64, 0.012);
  return { seat, discs, gears, flame, candleG, lever, dust };
}

// ================================================================= MAP
function buildMap(root) { const K = new Kit(), Y = MAPY;
  K.box(M.table, -2.6, 2.6, Y - 0.08, Y, -1.8, 1.8, 0xffffff, 0.03); for (const [x, z] of [[-2.4, -1.6], [2.4, -1.6], [-2.4, 1.6], [2.4, 1.6]]) K.box(M.table, x - 0.1, x + 0.1, 0, Y - 0.08, z - 0.1, z + 0.1, 0x6a4a30, 0.02);
  K.box(M.mahog, -12, 12, -0.1, 0, -12, 12, 0x3a2418, 0.01); K.box(M.brick, -12, 12, 0, 6, -6, -5.8, 0x8a6a5a, 0.01); K.build(root);
  const mp = mesh(root, plane(4.4, 2.9), M.map, 0, Y + 0.003, 0, -Math.PI / 2, 0, 0, false); mp.receiveShadow = true;
  // route: short segments between the cities (beams), each with its own visibility
  const segs = []; for (let i = 0; i < ROUTE.length - 1; i++) { const [ax, az] = CITY[ROUTE[i]], [bx, bz] = CITY[ROUTE[i + 1]], n = ROUTE[i] === 'PARIS' ? 22 : 8;
    for (let k = 0; k < n; k++) { const t0 = k / n, t1 = (k + 0.62) / n, arc = ROUTE[i] === 'PARIS' ? 0.6 : 0.12, cz = (t) => az + (bz - az) * t + arc * Math.sin(Math.PI * t) * 0.6;
      const g = new THREE.Group(); root.add(g); const KK = new Kit(); KK.beam(M.route, [ax + (bx - ax) * t0, Y + 0.012, cz(t0)], [ax + (bx - ax) * t1, Y + 0.012, cz(t1)], 0.022, 0xd8202a); KK.build(g); g.visible = false; segs.push({ g, i, t: (i + k / n) }); } }
  const token = new THREE.Group(); root.add(token); const KT = new Kit(); KT.box(M.mahog, -0.09, 0.09, 0, 0.11, -0.05, 0.05, 0xffffff, 0.01); KT.put(M.cream, sph(0.04, 10, 8), 0, 0.15, -0.02, 0, 0, 0, 1, 1, 1, 0xf2e8d2); KT.put(M.velvet, cyl(0.035, 0.045, 0.06, 10), 0, 0.12, -0.02, 0, 0, 0, 1, 1, 1, 0xa8202e); KT.build(token);
  const ship = new THREE.Group(); root.add(ship); const KP = new Kit(); KP.cb(M.mahog, 0.26, 0.06, 0.09, 0, 0.03, 0, 0x6a3a1a, 0, 0, 0, 0.02); KP.beam(M.wood, [0, 0.04, 0], [0, 0.32, 0], 0.012, 0x5a3a1a); KP.cb(M.cream, 0.004, 0.18, 0.14, 0, 0.2, 0, 0xf6f0e0, 0, Math.PI / 2, 0, 0.002); KP.build(ship); ship.visible = false;
  const lampG = glowAt(root, [1.9, Y + 1.3, -1.0], 1.6, '#ffd890', 0.35); const KL = new Kit(); KL.beam(M.brass, [2.3, Y, -1.3], [2.3, Y + 1.2, -1.3], 0.03, 0xc89a3a); KL.put(M.lampGlass, sph(0.14, 12, 8), 2.2, Y + 1.25, -1.2); KL.build(root);
  const dust = motes(root, 40, [-2, 2, 1, 2.4, -1.5, 1.5], 81, 0.008);
  return { segs, token, ship, lampG, dust };
}

// ================================================================= STAGE
function buildStage(root) { const R = PT.rng(1836), K = new Kit();
  K.box(M.plank, -6, 6, -0.1, 0.9, -4, 1.6, 0xffffff, 0.02); K.box(M.mahog, -14, 14, -0.2, 0, -4, 14, 0x3a2420, 0.01); K.box(M.gilt, -6, 6, 0.86, 0.92, 1.55, 1.65, 0xe8c050, 0.01);
  const bd = mesh(root, plane(12, 6), M.backdrop, 0, 3.6, -3.9, 0, 0, 0, false); void bd;
  for (const s of [-1, 1]) { const c = mesh(root, planeUV(3.2, 6.5, 1, 1), M.curtain, s * 4.6, 3.95, 0.9, 0, 0, s * 0.02, false); c.receiveShadow = true; K.box(M.gilt, s * 6 - 0.4, s * 6 + 0.4, 0, 7.4, 1.0, 1.4, 0xe0b040, 0.05); }
  const top = mesh(root, planeUV(12, 1.6, 4, 1), M.curtain, 0, 6.6, 1.0, 0, 0, 0, false); void top; K.box(M.gilt, -6.4, 6.4, 7.0, 7.6, 1.0, 1.4, 0xe0b040, 0.05); K.put(M.gilt, sph(0.6, 14, 10), 0, 7.4, 1.4, 0, 0, 0, 1.4, 0.8, 0.4, 0xe8c050);
  const fl = []; for (let x = -5.4; x <= 5.4; x += 0.6) { K.put(M.brass, cyl(0.08, 0.1, 0.1, 10), x, 0.95, 1.45, 0, 0, 0, 1, 1, 1, 0x8a6a2a); fl.push(glowAt(root, [x, 1.06, 1.45], 0.5, '#ffd890', 0.55)); }
  // poster on an easel (stage left), chairs in the stalls
  K.beam(M.wood, [-3.0, 0.9, 0.4], [-2.8, 2.6, 0.2], 0.04, 0x6a4a2a); K.beam(M.wood, [-2.4, 0.9, 0.4], [-2.6, 2.6, 0.2], 0.04, 0x6a4a2a); K.beam(M.wood, [-2.7, 0.9, -0.2], [-2.7, 2.5, 0.15], 0.04, 0x6a4a2a);
  for (let r = 0; r < 4; r++) for (let i = -6; i <= 6; i++) { if (i === 0) continue; const x = i * 0.9, z = 3.2 + r * 1.2; K.box(M.velvet, x - 0.3, x + 0.3, 0.4, 0.5, z - 0.25, z + 0.25, 0x8a1a2a, 0.03); K.box(M.velvet, x - 0.3, x + 0.3, 0.5, 1.05, z + 0.2, z + 0.3, 0x8a1a2a, 0.03); K.box(M.gilt, x - 0.28, x + 0.28, 0, 0.4, z - 0.2, z + 0.2, 0x5a3a2a, 0.02); }
  K.build(root);
  mesh(root, plane(1.0, 1.4), M.poster, -2.68, 1.95, 0.32, -0.16, 0.15, 0, false);
  const cab = cabinet(root, R, { at: [0.6, 0.9, -0.6] });
  const spot = shaftAt(root, [0.6, 4.2, -0.4], 2.4, 7, 0, 0, 0.2, 0xfff0d0); const dust = motes(root, 60, [-3, 4, 1, 5, -2, 2], 91, 0.01);
  return { cab, fl, spot, dust };
}

// ================================================================= MUSEUM (+ fire)
function buildMuseum(root) { const R = PT.rng(1854), K = new Kit(), X = 7, ZB = -6, HT = 6;
  K.box(M.stone, -X, X, -0.1, 0, ZB, 8, 0xc8c0b0, 0.01); const bw = mesh(root, planeUV(2 * X, HT, 6, 2.5), M.brick, 0, HT / 2, ZB, 0, 0, 0, false); bw.receiveShadow = true;
  for (const s of [-1, 1]) { const sw = mesh(root, planeUV(14, HT, 6, 2.5), M.brick, s * X, HT / 2, 1, 0, -s * Math.PI / 2, 0, false); sw.receiveShadow = true; }
  for (const x of [-4.5, -1.6, 1.6, 4.5]) { K.put(M.stone, cyl(0.32, 0.36, HT, 14), x, HT / 2, -3.6, 0, 0, 0, 1, 1, 1, 0xe8e0d0); K.box(M.stone, x - 0.45, x + 0.45, 0, 0.3, -4.05, -3.15, 0xd8d0c0, 0.02); K.box(M.stone, x - 0.45, x + 0.45, HT - 0.3, HT, -4.05, -3.15, 0xd8d0c0, 0.02); }
  for (const [x, z] of [[-4.2, -1.2], [4.2, -1.2], [-4.6, 2.2], [4.6, 2.2]]) { K.box(M.mahog, x - 0.6, x + 0.6, 0, 0.9, z - 0.4, z + 0.4, 0xffffff, 0.02); K.put(M.gilt, sph(0.18, 10, 8), x, 1.1, z, 0, 0, 0, 1, 1, 1, [0xd8a838, 0x6a8aa8, 0xa86a3a, 0x8aa86a][(x > 0) + (z > 0) * 2]); }
  K.box(M.plank, -X, X, HT, HT + 0.1, ZB, 8, 0x5a4a40, 0.01); K.build(root);
  for (const [x, z] of [[-4.2, -1.2], [4.2, -1.2], [-4.6, 2.2], [4.6, 2.2]]) mesh(root, new THREE.BoxGeometry(1.2, 0.8, 0.8), M.glass, x, 1.3, z, 0, 0, 0, false);
  mesh(root, plane(4.2, 0.82), M.museumSign, 0, 4.6, ZB + 0.05, 0, 0, 0, false);
  const cab = cabinet(root, R, { at: [0, 0, -0.4] });
  // fire: flame cards (camera-facing) around the room, smoke glows, embers
  const flames = []; for (let i = 0; i < 26; i++) { const a = Math.PI + R() * Math.PI, d = 1.6 + R() * 4.5, x = Math.cos(a) * d * 1.1, z = -1.4 + Math.sin(a) * d * 0.6, s = 0.7 + R() * 1.3; const f = nond(mesh(root, plane(0.8 * s, 1.8 * s), M.flame, x, 0.9 * s, z, 0, 0, 0, false)); f.renderOrder = 7; f.userData = { s, x, z, ph: R() * 6, d }; f.visible = false; flames.push(f); }
  for (let i = 0; i < 8; i++) { const f = nond(mesh(root, plane(1.4, 2.6), M.flame, -2.4 + i * 0.7, 1.4, ZB + 0.3, 0, 0, 0, false)); f.userData = { s: 1.5, x: -2.4 + i * 0.7, z: ZB + 0.3, ph: i, d: 6 }; f.visible = false; flames.push(f); }
  const fireG = [glowAt(root, [0, 2, -2], 9, '#ff7a20', 0), glowAt(root, [-3, 2.5, -4], 7, '#ff5a10', 0), glowAt(root, [3, 2.5, -4], 7, '#ff8a30', 0)];
  const smoke = []; for (let i = 0; i < 10; i++) { const m = H.M.glow.clone(); m.color.set('#000000'); m.blending = THREE.NormalBlending; m.opacity = 0; const s = nond(mesh(root, plane(3.2, 3.2), m, -4 + i * 0.9, 4.4 + (i % 3) * 0.4, -3 + (i % 2), 0, 0, 0, false)); s.renderOrder = 8; smoke.push(s); }
  const embers = motes(root, 120, [-5, 5, 0.2, 5, -4, 3], 54, 0.018); embers.material = H.M.dust.clone(); embers.material.color = new THREE.Color(0xff9a40).multiplyScalar(1.6); embers.material.opacity = 0; tickMotes(embers, 0, 1.6);
  const moon = shaftAt(root, [0, 3.2, -1.0], 2.4, 7, 0, 0, 0.18, 0x9ab0ff); const dust = motes(root, 40, [-3, 3, 0.5, 4, -3, 0.4], 55, 0.01);
  return { cab, flames, fireG, smoke, embers, moon, dust };
}

// ================================================================= MODERN
function buildModern(root) { const K = new Kit();
  K.box(M.plank, -4, 4, -0.1, 0, -3, 3, 0x6a5a6a, 0.01); const bw = mesh(root, planeUV(8, 3.2, 4, 2), M.wallMod, 0, 1.6, -2.0, 0, 0, 0, false); bw.receiveShadow = true;
  const win = mesh(root, plane(1.4, 1.2), M.city, 1.8, 1.8, -1.98, 0, 0, 0, false); void win;
  K.box(M.wood, -1.0, 1.0, 0.74, 0.78, -1.9, -1.1, 0x4a3a4a, 0.02); for (const x of [-0.95, 0.95]) K.box(M.wood, x - 0.03, x + 0.03, 0, 0.74, -1.85, -1.15, 0x3a2a3a, 0.01);
  K.box(M.metal, -0.33, 0.33, 0.78, 0.8, -1.6, -1.22, 0x9aa0b0, 0.006); K.put(M.metal, new THREE.BoxGeometry(0.66, 0.42, 0.015), 0, 1.0, -1.62, -0.22, 0, 0, 1, 1, 1, 0x7a8090);
  K.beam(M.metal, [-0.8, 0.78, -1.7], [-0.75, 1.25, -1.7], 0.015, 0x2a2a34); K.beam(M.metal, [-0.75, 1.25, -1.7], [-0.55, 1.35, -1.55], 0.015, 0x2a2a34); K.put(M.lampGlass, sph(0.05, 10, 8), -0.55, 1.33, -1.53);
  K.box(M.wood, -2.6, -1.6, 1.4, 1.44, -1.95, -1.7, 0x4a3a4a, 0.01); for (let i = 0; i < 6; i++) K.box(M.velvet, -2.55 + i * 0.15, -2.43 + i * 0.15, 1.44, 1.7 - (i % 3) * 0.05, -1.9, -1.72, [0x3a7ad8, 0xe0b040, 0x4aa86a, 0xd83a5a][i % 4], 0.01);
  K.put(M.ivory, pieceGeo('king'), 0.7, 0.78, -1.4, 0, 0, 0, 0.12, 0.16, 0.12, 0xf2e6c8); K.put(M.sticky, new THREE.BoxGeometry(0.1, 0.1, 0.005), 0.5, 1.5, -1.99, 0, 0, 0.1, 1, 1, 1, 0xf8e060);
  K.build(root);
  const scr0 = mesh(root, plane(0.6, 0.375), M.screen0, 0, 1.0, -1.6, -0.22, 0, 0, false), scr1 = mesh(root, plane(0.6, 0.375), M.screen1, 0, 1.0, -1.6, -0.22, 0, 0, false); scr1.visible = false;
  const scrG = glowAt(root, [0, 1.0, -1.45], 1.6, '#6a9aff', 0.45);
  return { scr0, scr1, scrG };
}

const SET_LIGHT = {
  hallDay: { top: '#000000', hor: '#e8e0d0', fog: '#e8e0d0', fogN: 14, fogF: 60, sky: '#fff4e0', ground: '#6a5a4a', hemiI: 0.92, fillCol: '#8aa0d8', fillI: 0.36, sunCol: '#fff0d8', sunI: 2.9, az: -35, el: 38, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff6ec', fxTint: '#ffffff', shafts: 0.4 },
  hallNight: { top: '#000000', hor: '#1a1430', fog: '#1a1430', fogN: 10, fogF: 40, sky: '#ffd8a0', ground: '#3a2a30', hemiI: 0.74, fillCol: '#5a68c8', fillI: 0.42, sunCol: '#ffc888', sunI: 1.9, az: 30, el: 42, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff0e0', fxTint: '#ffffff', shafts: 0 },
  inner: { top: '#000000', hor: '#1a0e08', fog: '#1a0e08', fogN: 6, fogF: 24, sky: '#ffc890', ground: '#3a2418', hemiI: 0.7, fillCol: '#5a60c0', fillI: 0.4, sunCol: '#ffb870', sunI: 1.6, az: 40, el: 50, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff0e0', fxTint: '#ffffff', shafts: 0 },
  map: { top: '#000000', hor: '#1a1018', fog: '#1a1018', fogN: 8, fogF: 30, sky: '#ffe0b0', ground: '#3a2a20', hemiI: 0.62, fillCol: '#6a70c0', fillI: 0.34, sunCol: '#ffe0b0', sunI: 1.7, az: -30, el: 55, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff4e8', fxTint: '#ffffff', shafts: 0 },
  stage: { top: '#000000', hor: '#1a0c18', fog: '#1a0c18', fogN: 12, fogF: 45, sky: '#ffd8b0', ground: '#3a2028', hemiI: 0.78, fillCol: '#7a6ac8', fillI: 0.38, sunCol: '#fff0d0', sunI: 2.6, az: 10, el: 55, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff0ec', fxTint: '#ffffff', shafts: 0 },
  museum: { top: '#000000', hor: '#0c1024', fog: '#0c1024', fogN: 10, fogF: 40, sky: '#8a9ae0', ground: '#2a2a38', hemiI: 0.66, fillCol: '#5a70d0', fillI: 0.42, sunCol: '#b8c8ff', sunI: 1.5, az: 75, el: 35, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#eef0ff', fxTint: '#ffffff', shafts: 0 },
  fire: { top: '#000000', hor: '#2a0c04', fog: '#3a1206', fogN: 6, fogF: 30, sky: '#ffa050', ground: '#3a1a10', hemiI: 0.78, fillCol: '#7a3a6a', fillI: 0.34, sunCol: '#ff9a40', sunI: 2.4, az: -80, el: 25, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff0e0', fxTint: '#ffffff', shafts: 0 },
  modern: { top: '#000000', hor: '#0e0a20', fog: '#0e0a20', fogN: 6, fogF: 22, sky: '#8a9aff', ground: '#2a2038', hemiI: 0.7, fillCol: '#6a5ad8', fillI: 0.45, sunCol: '#b8c8ff', sunI: 1.4, az: 15, el: 35, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#eef0ff', fxTint: '#ffffff', shafts: 0 },
};
// premium look: deep shadows (small lift), strong contrast, rich saturation, warm highlights / cool shadows
const G0 = { satS: 0.95, satH: 0.92, piv: 0.4 };
const SET_GRADE = {
  hallDay: { look: 'office', over: { ...G0, exp: 1.08, con: 1.32, sat: 1.24, lift: [0.012, 0.009, 0.014], tS: ['#2a3a6a', 0.16], tH: ['#ffd8a8', 0.08], bloom: [0.42, 0.8], hal: [0.22, '#ffb060'], vig: [0.3, 0.48, '#20141a'] } },
  hallNight: { look: 'office', over: { ...G0, exp: 1.12, con: 1.34, sat: 1.22, lift: [0.010, 0.008, 0.018], tS: ['#2a2a7a', 0.22], tH: ['#ffc888', 0.12], bloom: [0.5, 0.7], hal: [0.3, '#ff9a50'], vig: [0.38, 0.44, '#120818'] } },
  inner: { look: 'night', over: { ...G0, exp: 1.18, con: 1.34, sat: 1.24, lift: [0.012, 0.007, 0.010], tS: ['#2a1a5a', 0.2], tH: ['#ffb870', 0.14], bloom: [0.55, 0.64], hal: [0.36, '#ff8a40'], vig: [0.48, 0.4, '#0a0404'] } },
  map: { look: 'office', over: { ...G0, exp: 1.1, con: 1.32, sat: 1.2, lift: [0.012, 0.008, 0.012], tS: ['#3a2a6a', 0.18], tH: ['#ffd090', 0.1], bloom: [0.44, 0.76], hal: [0.26, '#ffa050'], vig: [0.42, 0.42, '#140a10'] } },
  stage: { look: 'office', over: { ...G0, exp: 1.1, con: 1.36, sat: 1.26, lift: [0.014, 0.007, 0.014], tS: ['#3a1a5a', 0.22], tH: ['#ffd8a0', 0.1], bloom: [0.5, 0.7], hal: [0.32, '#ffb060'], vig: [0.4, 0.44, '#1a0810'] } },
  museum: { look: 'night', over: { ...G0, exp: 1.14, con: 1.32, sat: 1.18, lift: [0.009, 0.010, 0.021], tS: ['#1a2a7a', 0.26], tH: ['#c0d0ff', 0.1], bloom: [0.5, 0.68], hal: [0.3, '#8090ff'], vig: [0.42, 0.42, '#08081a'] } },
  fire: { look: 'office', over: { ...G0, exp: 1.08, con: 1.38, sat: 1.28, lift: [0.014, 0.006, 0.006], tS: ['#3a0a2a', 0.2], tH: ['#ffb060', 0.14], bloom: [0.6, 0.6], hal: [0.4, '#ff6a20'], vig: [0.42, 0.42, '#100402'] } },
  modern: { look: 'night', over: { ...G0, exp: 1.14, con: 1.34, sat: 1.24, lift: [0.010, 0.008, 0.022], tS: ['#2a1a7a', 0.26], tH: ['#a8c0ff', 0.1], bloom: [0.55, 0.62], hal: [0.34, '#7a90ff'], vig: [0.46, 0.4, '#06041a'] } },
};

export function buildTK(ctx) {
  initDoh(ctx); ({ THREE, PT } = H); M = materials();
  const ST = { mood: 'hallDay', fire: 0, route: 0, screen: 0, glowIn: {}, gearSp: 1 };
  let hl, inr, mp, sg, mu, md;
  const API = makeAPI(ctx, { prefix: 'tk_', origin: TK_ORIGIN, groupOf: GROUP_OF, light: SET_LIGHT, grade: SET_GRADE,
    base: { hallDay: 'office', hallNight: 'office', inner: 'office', map: 'office', stage: 'office', museum: 'office', fire: 'office', modern: 'office' },
    practicals: (name, F, W3) => { const fl = 1 + 0.06 * Math.sin(F * 0.7) + 0.04 * Math.sin(F * 1.9), gi = (k) => ST.glowIn[k] || 0;
      if (name === 'hallDay') return [{ p: W3('hall', [0, 2.6, 1.2]), col: '#ffe8c0', I: 2.6, d: 9 }, { p: W3('hall', [0.35, 0.55, 0.0]), col: '#ffb060', I: 4 * gi('hall') * fl, d: 2.2 }, { p: W3('hall', [-3, 3.5, -3]), col: '#c8d8ff', I: 1.6, d: 10 }];
      if (name === 'hallNight') return [{ p: W3('hall', [-1.6, 2.2, 1.6]), col: '#ffc070', I: 3.8 * fl, d: 8 }, { p: W3('hall', [0.4, 0.75, 0.25]), col: '#ffb060', I: 1.3 * gi('hall') * fl, d: 1.6 }, { p: W3('hall', [2.6, 3.0, -3]), col: '#7a8aff', I: 2.4, d: 9 }];
      if (name === 'inner') return [{ p: W3('inner', [1.6, 1.75, -0.6]), col: '#ffb060', I: 4.2 * fl, d: 7 }, { p: W3('inner', [-2.4, 2.6, 1.6]), col: '#6a7aff', I: 2.2, d: 8 }, { p: W3('inner', [2.2, 0.8, 1.8]), col: '#ff9a50', I: 1.8, d: 6 }];
      if (name === 'map') return [{ p: W3('map', [1.9, MAPY + 1.3, -1.0]), col: '#ffd890', I: 2.6 * fl, d: 6 }, { p: W3('map', [-2.2, MAPY + 1.6, 1.4]), col: '#7a8aff', I: 1.8, d: 7 }, { p: W3('map', [0, MAPY + 2.5, 2.4]), col: '#ffe8c8', I: 1.4, d: 6 }];
      if (name === 'stage') return [{ p: W3('stage', [0.6, 4.0, 0.6]), col: '#fff0d0', I: 7, d: 9 }, { p: W3('stage', [0, 1.3, 2.0]), col: '#ffc880', I: 3.4 * fl, d: 6 }, { p: W3('stage', [0.95, 1.45, -0.6]), col: '#ffb060', I: 5 * gi('stage') * fl, d: 2.2 }];
      if (name === 'museum' || name === 'fire') { const k = ST.fire, f2 = 1 + 0.25 * Math.sin(F * 0.9) + 0.15 * Math.sin(F * 2.3); return [{ p: W3('museum', [-2.6, 3.4, 0.6]), col: '#a8b8ff', I: 2.4 * (1 - 0.6 * k), d: 9 }, { p: W3('museum', [-1.6, 1.4, -1.8]), col: '#ff7a20', I: 6 * k * f2, d: 8 }, { p: W3('museum', [2.2, 1.6, -1.2]), col: '#ffa040', I: 4.5 * k * f2, d: 7 }]; }
      if (name === 'modern') return [{ p: W3('modern', [0, 1.05, -1.3]), col: '#7aa0ff', I: 3.4 * (1 + 0.6 * ST.screen), d: 4 }, { p: W3('modern', [-0.55, 1.3, -1.4]), col: '#ffc070', I: 2.2, d: 4 }, { p: W3('modern', [1.8, 1.8, -1.6]), col: '#8a7aff', I: 1.6, d: 6 }];
      return []; },
    tick: (f, cur) => { const T = f / 30, spin = (gs) => gs.forEach((m) => (m.rotation.z = T * m.userData.sp * ST.gearSp));
      if (cur === 'hall' && hl) { tickMotes(hl.dust, f, 0.3); hl.wins.forEach((w) => (w.material = ST.mood === 'hallNight' ? M.winNight : M.winDay)); hl.glows.forEach((g, i) => (g.material.opacity = (ST.mood === 'hallNight' ? 0.8 : 0.45) * (0.9 + 0.1 * Math.sin(f * 0.6 + i)))); hl.sh.forEach((s) => (s.visible = ST.mood === 'hallDay')); spin(hl.cab.gears); }
      if (cur === 'inner' && inr) { tickMotes(inr.dust, f, 0.3); spin(inr.gears); inr.discs.forEach((d) => (d.rotation.z = 0.06 * Math.sin(T * 2 + d.userData.ph))); inr.flame.scale.set(1 + 0.08 * Math.sin(f * 0.9), 1 + 0.12 * Math.sin(f * 1.3), 1); inr.candleG.material.opacity = 0.32 + 0.05 * Math.sin(f * 0.8); }
      if (cur === 'map' && mp) { tickMotes(mp.dust, f, 0.2); }
      if (cur === 'stage' && sg) { tickMotes(sg.dust, f, 0.3); sg.fl.forEach((g, i) => (g.material.opacity = 0.5 + 0.06 * Math.sin(f * 0.4 + i))); spin(sg.cab.gears); }
      if (cur === 'museum' && mu) { const k = ST.fire; tickMotes(mu.dust, f, 0.2); mu.moon.visible = k < 0.5; mu.embers.material.opacity = k > 0.05 ? 0.8 : 0; tickMotes(mu.embers, f, 1.6);
        mu.flames.forEach((fl, i) => { const u = fl.userData, on = k * 1.25 - (u.d - 1.6) / 6; fl.visible = on > 0; if (!on) return; const s = Math.min(1, on * 1.6) * (0.85 + 0.15 * Math.sin(f * 0.7 + u.ph)), sy = s * (1 + 0.12 * Math.sin(f * 1.1 + u.ph)); fl.scale.set(s, sy, 1); fl.position.y = 0.9 * u.s * sy; if (H.CAM) fl.quaternion.copy(H.CAM.quaternion); });
        mu.fireG.forEach((g, i) => (g.material.opacity = 0.26 * k * (0.85 + 0.15 * Math.sin(f * 0.8 + i)))); mu.smoke.forEach((s, i) => { s.material.opacity = 0.45 * k; s.position.y = 4.2 + ((T * 0.3 + i * 0.37) % 1.6); }); }
      if (cur === 'modern' && md) { md.scr0.visible = ST.screen < 0.5; md.scr1.visible = ST.screen >= 0.5; md.scrG.material.opacity = 0.45 + 0.3 * ST.screen; } },
    glows: {},
    mood: (name) => { ST.mood = name; },
    apply: (v) => { if (v.doors != null) API.setDoors('hall', v.doors); if (v.fire != null) API.setFire(v.fire); if (v.route != null) API.setRoute(v.route); if (v.screen != null) API.setScreen(v.screen); if (v.seat != null) API.setSeat(v.seat); } });
  hl = buildHall(API.groups.hall); inr = buildInner(API.groups.inner); mp = buildMap(API.groups.map); sg = buildStage(API.groups.stage); mu = buildMuseum(API.groups.museum); md = buildModern(API.groups.modern);
  API.parts = { hl, inr, mp, sg, mu, md };
  const CABS = { hall: hl.cab, stage: sg.cab, museum: mu.cab };
  // cabinet: doors 0 (shut) .. 1 (wide open), the hero knight's hop (0 at b1 .. 1 at c3), a warm glow inside (the hidden candle)
  API.setDoors = (set, k) => { const c = CABS[set]; if (!c) return; const a = 1.95 * clamp01(k); c.doorL.rotation.y = -a; c.doorR.rotation.y = a; };
  API.setMove = (set, t) => { const c = CABS[set]; if (!c) return; const kn = c.knight, a = kn.userData.a, b = kn.userData.b, u = sm(0, 1, t); kn.position.set(a[0] + (b[0] - a[0]) * u, a[1] + 0.12 * Math.sin(Math.PI * clamp01(t)), a[2] + (b[2] - a[2]) * u); };
  API.setGlowIn = (set, k) => { const c = CABS[set]; if (!c) return; ST.glowIn[set] = k; c.glowIn.material.opacity = 0.3 * k; };
  API.setGears = (k) => { ST.gearSp = k; };
  // inner: seat position along the rails (x), lever tilt
  API.setSeat = (x) => { inr.seat.position.x = x; };
  API.setLever = (a) => { inr.lever.rotation.z = a; };
  // map: route progress 0..1 over the whole tour (token rides the head, ship on the ocean leg)
  API.setRoute = (t) => { ST.route = t; const L = ROUTE.length - 1, u = clamp01(t) * L; mp.segs.forEach((s) => (s.g.visible = s.t < u - 0.02)); const i = Math.min(L - 1, Math.floor(u)), fr = u - i, [ax, az] = CITY[ROUTE[i]], [bx, bz] = CITY[ROUTE[i + 1]], ocean = ROUTE[i] === 'PARIS';
    const x = ax + (bx - ax) * fr, z = az + (bz - az) * fr + (ocean ? 0.36 : 0.07) * Math.sin(Math.PI * fr); mp.token.position.set(x, MAPY + 0.01, z); mp.token.visible = !ocean || fr < 0.05 || fr > 0.95; mp.ship.visible = ocean && fr >= 0.05 && fr <= 0.95; mp.ship.position.set(x, MAPY + 0.01, z); mp.ship.rotation.set(0, Math.PI * 0.08 * Math.sin(t * 40), 0.08 * Math.sin(t * 60)); };
  API.setFire = (k) => { ST.fire = clamp01(k); };
  API.setScreen = (k) => { ST.screen = k; };
  API.glows = { hall: [...hl.glows, hl.cab.glowIn], inner: [inr.candleG], map: [mp.lampG], stage: [...sg.fl, sg.cab.glowIn], museum: [...mu.fireG, ...mu.smoke, mu.cab.glowIn], modern: [md.scrG] };
  API.face = () => { const cam = H.CAM; if (!cam) return; for (const g of API.glows[API.cur] || []) g.quaternion.copy(cam.quaternion); };
  const V = API.V;
  API.views = [
    V('hallDay', [0, 1.7, 5.5], [0, 1.2, -1], 46, 1.0, [0, 0.9, 0], { doors: 0 }),                 // 0 hall wide, cabinet
    V('hallNight', [0.1, 1.15, 2.6], [0.05, 0.78, 0], 42, 1.6, [0, 0.7, 0], { doors: 1 }),         // 1 hook framing: doors open
    V('inner', [0.3, 1.6, 4.2], [0, 1.6, -1], 54, 1.4, [0, 1.4, 0], { seat: -0.8 }),               // 2 inside the cabinet
    V('map', [0, MAPY + 2.6, 2.6], [0, MAPY, -0.2], 46, 1.0, [0, MAPY, 0], { route: 0.7 }),        // 3 map
    V('stage', [0.4, 2.2, 7.0], [0.4, 1.8, -1], 46, 1.0, [0.6, 1.4, -0.6]),                        // 4 stage
    V('fire', [0, 1.8, 5.0], [0, 1.3, -1], 46, 1.0, [0, 1, -0.4], { fire: 1 }),                    // 5 museum on fire
    V('museum', [0, 1.8, 5.0], [0, 1.3, -1], 46, 1.0, [0, 1, -0.4], { fire: 0 }),                  // 6 museum quiet
    V('modern', [0.2, 1.25, -0.2], [0, 1.0, -1.6], 48, 1.4, [0, 1.0, -1.6], { screen: 1 }),        // 7 laptop
  ];
  API.setDoors('hall', 0); API.setDoors('stage', 0); API.setDoors('museum', 0); API.setMove('hall', 0); API.setRoute(0); API.setFire(0); API.setScreen(0); API.setSeat(0); API.tick(0);
  return API;
}
