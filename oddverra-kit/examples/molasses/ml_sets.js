// ml_sets.js [ML-sets]: sets for "The Great Boston Molasses Flood, 15 Jan 1919" (Oddverra short). Our own stylization, no logos.
//   street : Boston's North End waterfront, 1919: a cobbled street under a steel elevated railway (El), brick rowhouses with
//            Italian shopfronts, fire escapes and laundry lines, a wooden ENGINE HOUSE, a horse cart, a clock tower, the harbour,
//            and THE TANK: a 15 m tall, 27 m wide riveted steel tank (panels that leak, get painted brown, then burst open).
//            The molasses: a breaking wave mesh (setWave), a flood sheet (setFlood), spray blobs, a bulge out of the burst tank,
//            and amber "sweet smell" wisps for the decades-later summer (setScent). Moods 'streetDay' (winter noon),
//            'streetFlood' (after), 'streetSummer' (decades later: the tank is gone, a ball park in its place).   origin (-194000,0,0)
//   court  : a wood-panelled courtroom: high bench, two counsel tables, gallery rail, tall windows, two easels (a cartoon
//            "ANARCHISTS?" bomb sketch and the tank drawing). Mood 'court'.                                     (-194000,0,1600)
// Each set: local frame, camera side +z. Test flag ?mlview=N (main.js).
import { H, TAU, clamp01, sm, SERIF, SANS, cyl, sph, plane, planeUV, mesh, nond, txt, glowAt, shaftAt, motes, tickMotes, makeAPI, initDoh } from './doh_kit.js';
import { Kit } from './world.js';

export const ML_ORIGIN = { street: [-194000, 0, 0], court: [-194000, 0, 1600] };
const GROUP_OF = { streetDay: 'street', streetFlood: 'street', streetSummer: 'street', court: 'court' };
// the tank (street local): centre, radius, height, panel count
export const TANK = { C: [24, 0, -20], R: 13.5, HT: 15, N: 28 };
let THREE, PT, M;

// ---------------------------------------------------------------- painters
function signTex(lines, o = {}) { return (g, w, h) => { g.fillStyle = o.bg || '#2a1a14'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.9 + 0.12 * PT.fbm(u, v, 6, 2, 3, 7)); g.strokeStyle = o.rim || '#d8b060'; g.lineWidth = h * 0.06; g.strokeRect(h * 0.05, h * 0.05, w - h * 0.1, h - h * 0.1);
  lines.forEach((s, i) => txt(g, s, w / 2, h * (lines.length === 1 ? 0.54 : (0.5 - 0.17 * (lines.length - 1)) + i * 0.34), w * 0.84, h * (lines.length === 1 ? 0.5 : 0.28), { col: (o.cols || [])[i] || o.col || '#f2e2b8', font: o.font || SERIF })); }; }
function cobbleTex(g, w, h) { g.fillStyle = '#3a3230'; g.fillRect(0, 0, w, h); const R = PT.rng(19), n = 16, cw = w / n, ch = h / (n * 1.4);
  for (let r = 0; r < n * 1.4; r++) for (let c = -1; c < n + 1; c++) { const x = (c + (r % 2) * 0.5) * cw, y = r * ch, k = 0.75 + R() * 0.4; const col = [110, 98, 92].map((v) => Math.round(v * k));
    g.fillStyle = `rgb(${col})`; g.beginPath(); g.ellipse(x + cw / 2, y + ch / 2, cw * 0.44, ch * 0.42, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,240,220,0.14)'; g.beginPath(); g.ellipse(x + cw * 0.42, y + ch * 0.36, cw * 0.22, ch * 0.14, 0, 0, TAU); g.fill(); } }
// a rowhouse front: brick, window grid, shopfront with a sign and awning stripe
function facadeTex(o) { return (g, w, h) => { PT.brick(g, w, h, { base: o.brick, rows: o.floors * 14, cols: 10, seed: o.seed });
  const R = PT.rng(o.seed + 3), fh = h / (o.floors + 0.2), cols = o.cols;
  for (let fl = 1; fl < o.floors; fl++) for (let c = 0; c < cols; c++) { const x = (c + 0.22) * w / cols, y = h - (fl + 0.82) * fh, ww = w / cols * 0.56, hh = fh * 0.58;
    g.fillStyle = '#e8dcc4'; g.fillRect(x - ww * 0.08, y + hh, ww * 1.16, hh * 0.08); g.fillStyle = '#2a2026'; g.fillRect(x - 4, y - 4, ww + 8, hh + 8);
    const lit = R() < 0.25; const gr = g.createLinearGradient(x, y, x + ww, y + hh); gr.addColorStop(0, lit ? '#f0c070' : '#3a4a6a'); gr.addColorStop(1, lit ? '#b8702a' : '#1a2238'); g.fillStyle = gr; g.fillRect(x, y, ww, hh);
    g.fillStyle = 'rgba(220,230,255,0.25)'; g.beginPath(); g.moveTo(x + ww * 0.15, y); g.lineTo(x + ww * 0.35, y); g.lineTo(x, y + hh * 0.5); g.lineTo(x, y + hh * 0.25); g.fill();
    g.fillStyle = '#e8dcc4'; g.fillRect(x + ww / 2 - 2, y, 4, hh); g.fillRect(x, y + hh / 2 - 2, ww, 4);
    if (R() < 0.5) { g.fillStyle = ['#2a5a3a', '#7a2a2a', '#2a3a6a'][(R() * 3) | 0]; g.fillRect(x - ww * 0.32, y - 4, ww * 0.26, hh + 8); g.fillRect(x + ww * 1.06, y - 4, ww * 0.26, hh + 8); } }
  const sy = h - fh * 0.98; g.fillStyle = o.shop; g.fillRect(0, sy, w, fh * 0.98); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(0, sy, w, fh * 0.05);
  for (let c = 0; c < 2; c++) { const x = w * (0.08 + c * 0.5), gr = g.createLinearGradient(0, sy + fh * 0.32, 0, h); gr.addColorStop(0, '#f2c27a'); gr.addColorStop(1, '#8a4a1a'); g.fillStyle = gr; g.fillRect(x, sy + fh * 0.34, w * 0.34, fh * 0.6); g.strokeStyle = '#1a1214'; g.lineWidth = 6; g.strokeRect(x, sy + fh * 0.34, w * 0.34, fh * 0.6); }
  g.fillStyle = '#1e1416'; g.fillRect(w * 0.08, sy + fh * 0.06, w * 0.84, fh * 0.22); txt(g, o.sign, w / 2, sy + fh * 0.17, w * 0.78, fh * 0.15, { col: '#f0d48a', font: SERIF });
  PT.modulate(g, w, h, (u, v) => 0.86 + 0.2 * PT.fbm(u, v, 3, 5, 3, o.seed)); }; }
// tank steel: horizontal + vertical seams, rivet rows; painted brown or bare grey with dark leak streaks
function tankTex(o) { return (g, w, h) => { g.fillStyle = o.base; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.86 + 0.2 * PT.fbm(u, v, 4, 8, 3, 21)); const R = PT.rng(o.seed || 5);
  for (let r = 1; r < 6; r++) { const y = h * r / 6; g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(0, y - 2, w, 4); g.fillStyle = 'rgba(255,240,220,0.18)'; g.fillRect(0, y + 2, w, 2);
    for (let x = 6; x < w; x += 12) { g.fillStyle = 'rgba(0,0,0,0.45)'; g.beginPath(); g.arc(x + 1, y + 9, 3.2, 0, TAU); g.fill(); g.fillStyle = o.rivet; g.beginPath(); g.arc(x, y + 8, 3, 0, TAU); g.fill(); } }
  g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(0, 0, 3, h); g.fillRect(w - 3, 0, 3, h);
  if (o.leak) for (let i = 0; i < 26; i++) { const x = R() * w, y0 = h * Math.ceil(R() * 5) / 6, L = h * (0.06 + R() * 0.3), ww = 4 + R() * 8; const gr = g.createLinearGradient(0, y0, 0, y0 + L); gr.addColorStop(0, 'rgba(70,30,8,0.95)'); gr.addColorStop(1, 'rgba(110,50,10,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(x - ww / 2, y0); g.quadraticCurveTo(x - ww * 0.3, y0 + L, x, y0 + L); g.quadraticCurveTo(x + ww * 0.3, y0 + L, x + ww / 2, y0); g.fill(); }
  if (o.brush) { g.strokeStyle = 'rgba(40,18,6,0.18)'; g.lineWidth = 3; for (let i = 0; i < 80; i++) { const y = R() * h; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y + (R() - 0.5) * 6); g.stroke(); } } }; }
// molasses sheen: dark syrup with amber streaks (u along the wave, v across)
function sheenTex(g, w, h) { const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, '#f0a040'); gr.addColorStop(0.12, '#d07a24'); gr.addColorStop(0.3, '#8a4212'); gr.addColorStop(0.6, '#5a260a'); gr.addColorStop(1, '#4a1e08'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const R = PT.rng(33); for (let i = 0; i < 90; i++) { const y = R() * h, x0 = R() * w, L = w * (0.1 + R() * 0.4); g.strokeStyle = `rgba(255,${170 + (R() * 60) | 0},90,${0.18 + R() * 0.3})`; g.lineWidth = 1.5 + R() * 4; g.beginPath(); g.moveTo(x0, y); g.bezierCurveTo(x0 + L * 0.3, y + (R() - 0.5) * 20, x0 + L * 0.7, y + (R() - 0.5) * 20, x0 + L, y + (R() - 0.5) * 10); g.stroke(); }
  g.fillStyle = 'rgba(255,230,170,0.5)'; for (let i = 0; i < 60; i++) { g.beginPath(); g.ellipse(R() * w, R() * h, 2 + R() * 6, 1 + R() * 2, 0, 0, TAU); g.fill(); } }
function waterTex(g, w, h) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1a3a5a'); gr.addColorStop(1, '#2a5a78'); g.fillStyle = gr; g.fillRect(0, 0, w, h); const R = PT.rng(8); g.strokeStyle = 'rgba(220,235,255,0.35)'; g.lineWidth = 2; for (let i = 0; i < 160; i++) { const x = R() * w, y = R() * h; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 8, y - 3, x + 16, y); g.stroke(); } }
function clockTex(g, w, h) { g.fillStyle = '#f4ecd8'; g.beginPath(); g.arc(w / 2, h / 2, w * 0.48, 0, TAU); g.fill(); g.lineWidth = w * 0.04; g.strokeStyle = '#2a2026'; g.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; g.save(); g.translate(w / 2 + Math.sin(a) * w * 0.38, h / 2 - Math.cos(a) * w * 0.38); g.rotate(a); g.fillStyle = '#2a2026'; g.fillRect(-w * 0.012, -w * 0.05, w * 0.024, w * 0.1); g.restore(); } }
function wisp(g, w, h) { g.clearRect(0, 0, w, h); for (let k = 0; k < 3; k++) { g.beginPath(); for (let y = h; y >= 0; y -= 4) { const x = w / 2 + Math.sin(y / h * 7 + k * 2) * w * 0.28 * (1 - y / h * 0.4); y === h ? g.moveTo(x, y) : g.lineTo(x, y); }
  const gr = g.createLinearGradient(0, h, 0, 0); gr.addColorStop(0, 'rgba(255,200,110,0)'); gr.addColorStop(0.3, 'rgba(255,190,100,0.9)'); gr.addColorStop(1, 'rgba(255,220,160,0)'); g.strokeStyle = gr; g.lineWidth = w * (0.08 - k * 0.02); g.lineCap = 'round'; g.stroke(); } }
function panelWoodTex(g, w, h) { PT.planks(g, w, h, { base: '#6a3a22', n: 6, seed: 81 }); g.strokeStyle = 'rgba(20,10,6,0.5)'; g.lineWidth = 6; for (let x = 0; x < w; x += w / 3) for (let y = 0; y < h; y += h / 2) g.strokeRect(x + 14, y + 14, w / 3 - 28, h / 2 - 28); g.strokeStyle = 'rgba(255,200,140,0.2)'; g.lineWidth = 2; for (let x = 0; x < w; x += w / 3) for (let y = 0; y < h; y += h / 2) g.strokeRect(x + 20, y + 20, w / 3 - 40, h / 2 - 40); }
function bombTex(g, w, h) { g.fillStyle = '#f4ecd8'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.9 + 0.12 * PT.fbm(u, v, 4, 4, 3, 2)); g.strokeStyle = '#3a2a20'; g.lineWidth = 10; g.strokeRect(10, 10, w - 20, h - 20);
  txt(g, 'ANARCHISTS?', w / 2, h * 0.14, w * 0.84, h * 0.11, { col: '#a8221a', font: SANS }); g.fillStyle = '#1a1418'; g.beginPath(); g.arc(w * 0.46, h * 0.6, w * 0.24, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,0.3)'; g.beginPath(); g.arc(w * 0.38, h * 0.52, w * 0.07, 0, TAU); g.fill();
  g.fillStyle = '#3a3036'; g.fillRect(w * 0.56, h * 0.33, w * 0.1, h * 0.08); g.strokeStyle = '#6a4a2a'; g.lineWidth = 7; g.beginPath(); g.moveTo(w * 0.61, h * 0.33); g.quadraticCurveTo(w * 0.7, h * 0.22, w * 0.78, h * 0.27); g.stroke();
  g.fillStyle = '#ffb030'; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; g.beginPath(); g.moveTo(w * 0.79, h * 0.26); g.lineTo(w * 0.79 + Math.cos(a) * w * 0.06, h * 0.26 + Math.sin(a) * w * 0.06); g.lineWidth = 5; g.strokeStyle = '#ff8a20'; g.stroke(); }
  txt(g, '?', w * 0.82, h * 0.72, w * 0.2, h * 0.3, { col: '#a8221a', font: SANS }); }
function planTex(g, w, h) { g.fillStyle = '#1e3a6a'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(200,220,255,0.18)'; g.lineWidth = 1; for (let x = 0; x < w; x += 24) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 24) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.strokeStyle = '#e8f0ff'; g.lineWidth = 6; const x0 = w * 0.2, x1 = w * 0.8, y0 = h * 0.3, y1 = h * 0.82; g.strokeRect(x0, y0, x1 - x0, y1 - y0); g.beginPath(); g.ellipse(w / 2, y0, (x1 - x0) / 2, h * 0.05, 0, 0, TAU); g.stroke();
  g.lineWidth = 2; for (let r = 1; r < 6; r++) { g.beginPath(); g.moveTo(x0, y0 + (y1 - y0) * r / 6); g.lineTo(x1, y0 + (y1 - y0) * r / 6); g.stroke(); }
  g.strokeStyle = '#ff6a4a'; g.lineWidth = 5; g.beginPath(); g.moveTo(w * 0.42, y1); g.lineTo(w * 0.47, h * 0.66); g.lineTo(w * 0.43, h * 0.56); g.lineTo(w * 0.5, h * 0.44); g.stroke();
  txt(g, 'TANK DRAWING', w / 2, h * 0.12, w * 0.8, h * 0.08, { col: '#e8f0ff', font: SANS }); txt(g, '50 FT', w * 0.1, (y0 + y1) / 2, w * 0.16, h * 0.05, { col: '#e8f0ff', font: SANS, rot: -Math.PI / 2 }); txt(g, '90 FT', w / 2, h * 0.9, w * 0.2, h * 0.05, { col: '#e8f0ff', font: SANS }); }
function sealTex(g, w, h) { g.fillStyle = '#3a2216'; g.beginPath(); g.arc(w / 2, h / 2, w * 0.48, 0, TAU); g.fill(); g.strokeStyle = '#d8b060'; g.lineWidth = w * 0.03; g.stroke(); g.beginPath(); g.arc(w / 2, h / 2, w * 0.4, 0, TAU); g.stroke();
  g.strokeStyle = '#e8c870'; g.lineWidth = w * 0.025; g.beginPath(); g.moveTo(w / 2, h * 0.25); g.lineTo(w / 2, h * 0.72); g.moveTo(w * 0.28, h * 0.36); g.lineTo(w * 0.72, h * 0.36); g.moveTo(w * 0.38, h * 0.75); g.lineTo(w * 0.62, h * 0.75); g.stroke();
  for (const s of [-1, 1]) { g.beginPath(); g.arc(w / 2 + s * w * 0.2, h * 0.5, w * 0.09, 0, Math.PI); g.stroke(); g.beginPath(); g.moveTo(w / 2 + s * w * 0.2, h * 0.36); g.lineTo(w / 2 + s * w * 0.29, h * 0.5); g.moveTo(w / 2 + s * w * 0.2, h * 0.36); g.lineTo(w / 2 + s * w * 0.11, h * 0.5); g.stroke(); } }

function materials() { const { toon, mkTex: T } = H, C = H.M, m = { ...C }, vc = C.vc, em = C.em;
  m.cobble = toon({ map: T(512, 512, cobbleTex, [1 / 3.5, 1 / 3.5]) }); m.walk = vc({ map: T(256, 256, (g, w, h) => PT.stone(g, w, h, { base: '#9a9088' })) });
  m.brick = vc({ map: T(512, 512, (g, w, h) => PT.brick(g, w, h, { base: '#8a3e2a', rows: 16, cols: 6, seed: 7 })) }); m.steel = vc({ emissive: 0x08080c }); m.wood = vc({ map: T(512, 512, (g, w, h) => PT.planks(g, w, h, { base: '#7a5236', n: 8, seed: 51 })) });
  m.snow = vc({ emissive: 0x2a3040 }); m.iron = vc({ emissive: 0x050508 }); m.trim = vc({ emissive: 0x1a1410 }); m.grassF = vc({ emissive: 0x0a1a06 });
  const FAC = [['#9a3e28', 'PANETTERIA', '#2a4a3a', 11], ['#7a4a3a', 'SALUMERIA', '#6a2222', 12], ['#a85a3a', 'BARBIERE', '#2a3a5a', 13], ['#8a5040', 'CAFFÈ', '#5a2a3a', 14], ['#6a3a2e', 'SARTORIA', '#3a4a2a', 15], ['#9a4a32', 'FRUTTA', '#7a4a1a', 16]];
  m.fac = FAC.map(([b, s, sh, seed], i) => em(T(512, 768, facadeTex({ brick: b, sign: s, shop: sh, seed, floors: 4, cols: 3 })), 0x140c0a));
  m.tankG = toon({ map: T(512, 512, tankTex({ base: '#8a8e92', rivet: '#c8ccd0', leak: true, seed: 5 })), emissive: 0x0a0a0c, side: THREE.DoubleSide });
  m.tankB = toon({ map: T(512, 512, tankTex({ base: '#6a3a1e', rivet: '#9a6a44', brush: true, seed: 6 })), emissive: 0x120804, side: THREE.DoubleSide });
  m.tankW = toon({ map: T(512, 512, tankTex({ base: '#7a4a2a', rivet: '#a07a54', brush: true, seed: 7 })), emissive: 0x1e0e04, side: THREE.DoubleSide }); // wet fresh paint
  m.syrup = toon({ vertexColors: true, map: T(512, 256, sheenTex), emissive: 0x9a5018, side: THREE.DoubleSide }); m.syrup.emissiveMap = m.syrup.map; m.syrupFlat = toon({ map: T(512, 512, sheenTex, [24, 3]), emissive: 0x2a1206, color: 0xa07a5c }); m.syrupFlat.emissiveMap = m.syrupFlat.map;
  m.blob = toon({ color: 0x8a4410, emissive: 0x2a1004 }); m.rivM = toon({ color: 0x3a3a40, emissive: 0x08080a }); m.rivet = vc({ emissive: 0x101014 });
  m.water = new THREE.MeshBasicMaterial({ map: T(512, 512, waterTex, [8, 8]), fog: true }); m.water.color.setScalar(0.85);
  m.clock = em(T(256, 256, clockTex), 0x3a3428); m.clock.emissiveIntensity = 0.8; m.hand = new THREE.MeshBasicMaterial({ color: 0x1a1418 });
  m.engine = em(T(512, 128, signTex(['ENGINE HOUSE'], { bg: '#f2e2c0', col: '#8a1a14', rim: '#8a1a14' })), 0x302418); m.street = em(T(512, 128, signTex(['COMMERCIAL ST.'], { bg: '#1e3a2a', col: '#f2ead0', rim: '#f2ead0', font: SANS })), 0x101810);
  m.awn = [0xb83a2a, 0x2a6a4a, 0xd8a040, 0x2a4a8a].map((c) => vc({ emissive: 0x100804 }));
  m.wisp = new THREE.MeshBasicMaterial({ map: T(128, 512, wisp), transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
  m.cloth = vc({ emissive: 0x18141a }); m.lawn = toon({ map: T(256, 256, (g, w, h) => PT.grass(g, w, h, { base: '#5a9a3a' }), [1 / 4, 1 / 4]) }); m.dirtF = toon({ map: T(256, 256, (g, w, h) => PT.dirt(g, w, h, { base: '#b8865a' }), [1 / 4, 1 / 4]) });
  // court
  m.panelW = vc({ map: T(512, 512, panelWoodTex) }); m.floorC = vc({ map: T(512, 512, (g, w, h) => PT.planks(g, w, h, { base: '#5a3420', n: 10, seed: 91 })) }); m.plasterC = vc({ emissive: 0x100c08 });
  m.bomb = em(T(512, 640, bombTex), 0x282018); m.plan = em(T(512, 640, planTex), 0x101830); m.seal = em(T(256, 256, sealTex), 0x2a1a10);
  m.winC = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xfff2d8).multiplyScalar(1.25), fog: false }); m.green = vc({ emissive: 0x041008 });
  return m; }

// ---------------------------------------------------------------- the molasses wave: a breaking-wave sheet, front at local x=0, body trailing +x
const WP = [[0.9, 0], [0.35, 0.22], [0.02, 0.48], [-0.22, 0.7], [-0.42, 0.84], [-0.3, 0.97], [0.15, 1.04], [0.75, 1.0], [1.5, 0.9], [2.6, 0.74], [4.2, 0.58], [7, 0.44], [12, 0.34], [20, 0.26]];
const WN = 44, WV = 30, WZ = 9.5;
function waveGeo() { const g = new THREE.BufferGeometry(), n = (WN + 1) * (WV + 1), pos = new Float32Array(n * 3), uv = new Float32Array(n * 2), col = new Float32Array(n * 3), idx = [];
  for (let i = 0; i <= WN; i++) for (let j = 0; j <= WV; j++) { const k = i * (WV + 1) + j; uv[k * 2] = i / WN; uv[k * 2 + 1] = j / WV * 3; }
  for (let i = 0; i < WN; i++) for (let j = 0; j < WV; j++) { const a = i * (WV + 1) + j, b = a + WV + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  g.setIndex(idx); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); return g; }
// sample the profile at s in 0..1 (Catmull-Rom over WP)
function wprof(s) { const n = WP.length - 1, x = s * n, i = Math.min(n - 1, Math.floor(x)), t = x - i, p = (k) => WP[Math.max(0, Math.min(n, k))];
  const cr = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t * t * t);
  return [cr(p(i - 1)[0], p(i)[0], p(i + 1)[0], p(i + 2)[0]), cr(p(i - 1)[1], p(i)[1], p(i + 1)[1], p(i + 2)[1])]; }
function setWaveGeo(g, H, T, lipK) { const P = g.attributes.position, Cc = g.attributes.color, deep = [0.78, 0.62, 0.5], amber = [1.25, 1.05, 0.8];
  for (let i = 0; i <= WN; i++) { const s = i / WN, [px, py] = wprof(s);
    for (let j = 0; j <= WV; j++) { const v = j / WV, z = -WZ + 2 * WZ * v, taper = 1 - 0.32 * (z / WZ) ** 2, h = H * taper;
      const wob = Math.sin(z * 0.8 + T * 2.4 + s * 5) * 0.05 + Math.sin(z * 1.9 - T * 3.1 + s * 9) * 0.025, lip = s > 0.2 && s < 0.5 ? lipK : 1;
      const x = px * h * (px < 0 ? lip : 1) + Math.sin(z * 0.45 + T * 1.3) * 0.35 * h * (s < 0.5 ? 0.25 : 0.05), y = Math.max(0, py * h + wob * h);
      const k = i * (WV + 1) + j; P.setXYZ(k, x, y, z); const a = clamp01(1 - Math.abs(s - 0.3) / 0.2) * 0.85 + (s < 0.08 ? 0.35 : 0);
      Cc.setXYZ(k, deep[0] + (amber[0] - deep[0]) * a, deep[1] + (amber[1] - deep[1]) * a, deep[2] + (amber[2] - deep[2]) * a); } }
  P.needsUpdate = true; Cc.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere(); }

// ---------------------------------------------------------------- shared props
function lamp(K, x, z) { K.beam(M.iron, [x, 0, z], [x, 3.6, z], 0.06, 0x1a1a20, true, 6); K.put(M.iron, sph(0.12, 8, 6), x, 3.65, z, 0, 0, 0, 1, 1, 1, 0x1a1a20); K.put(M.lampGlass, sph(0.17, 10, 8), x, 3.85, z, 0, 0, 0, 1, 1.3, 1); K.put(M.iron, new THREE.ConeGeometry(0.26, 0.2, 8), x, 4.1, z, 0, 0, 0, 1, 1, 1, 0x1a1a20); }
function barrel(K, x, y, z, R, rx = 0) { K.put(M.wood, cyl(0.32, 0.32, 0.9, 12), x, y, z, rx, R() * 6, 0, 1, 1, 1, 0x8a5a34); for (const d of [-0.3, 0.3]) K.put(M.iron, new THREE.TorusGeometry(0.33, 0.025, 4, 16), x, y + d * Math.cos(rx), z + d * Math.sin(rx), Math.PI / 2 + rx, 0, 0, 1, 1, 1, 0x2a2a2a); }

// ================================================================= STREET
function buildStreet(root) { const R = PT.rng(1919), K = new Kit(), T = TANK;
  mesh(root, planeUV(140, 14, 140 / 2.2, 14 / 2.2), M.cobble, -15, 0.002, 0, -Math.PI / 2, 0, 0, false).receiveShadow = true;
  for (const s of [-1, 1]) K.box(M.walk, -85, 12, 0, 0.16, s > 0 ? 5 : -7, s > 0 ? 7 : -5, 0xb8b0a4, 0.02, 2);
  K.box(M.walk, -85, 60, -0.05, 0.0, -40, 40, 0x6a645e, 0.01, 4); // yard ground
  // north row (faces +z) and south row (faces -z)
  const fronts = [];
  for (const side of [-1, 1]) { let x = -82; let i = side > 0 ? 3 : 0; while (x < 8) { const w = 7 + R() * 2.5; if (side < 0 && x + w > -5.4 && x < 1.4) { if (x < -5.6) { const w2 = -5.4 - x; K.box(M.brick, x, x + w2, 0, 11, -16.2, -7.2, 0x8a4a38, 0.03); fronts.push([x + w2 / 2, 11, w2, -7.2, -1, i]); } x = 1.4; i++; continue; } const ht = 10 + R() * 5, z0 = side < 0 ? -7.2 : 7.2, d = 9;
    K.box(M.brick, x, x + w - 0.1, 0, ht, side < 0 ? z0 - d : z0, side < 0 ? z0 : z0 + d, [0xa85a40, 0x8a4a38, 0xb8684a, 0x7a4032][i % 4], 0.03);
    K.box(M.trim, x - 0.05, x + w - 0.05, ht, ht + 0.45, side < 0 ? z0 - 0.4 : z0 - 0.1, side < 0 ? z0 + 0.1 : z0 + 0.4, 0xd8c8a8, 0.03); // cornice
    fronts.push([x + w / 2 - 0.05, ht, w - 0.1, z0, side, i]);
    // awning
    K.put(M.awn[i % 4], new THREE.BoxGeometry(w * 0.8, 0.06, 1.3), x + w / 2, 2.85, z0 - side * 0.65, side * 0.32, 0, 0, 1, 1, 1, [0xb83a2a, 0x2a6a4a, 0xd8a040, 0x2a4a8a][i % 4]);
    if (i % 2 === 0) { const fz = z0 - side * 0.55; for (let fl = 1; fl < 4; fl++) { const y = ht * fl / 4.2 + 0.5; K.box(M.iron, x + 1, x + w - 1, y, y + 0.05, Math.min(fz, z0), Math.max(fz, z0), 0x1e1e24, 0.005); K.beam(M.iron, [x + 1, y + 0.9, fz], [x + w - 1, y + 0.9, fz], 0.03, 0x1e1e24); for (let k = 0; k <= 6; k++) K.beam(M.iron, [x + 1 + (w - 2) * k / 6, y, fz], [x + 1 + (w - 2) * k / 6, y + 0.9, fz], 0.015, 0x1e1e24); K.beam(M.iron, [x + 1.4, y, fz], [x + 2.6, y + ht / 4.2, fz], 0.03, 0x1e1e24); } }
    x += w; i++; } }
  // laundry lines across the street, high up
  for (const x of [-60, -44, -28]) { const y = 8.5; K.beam(M.cloth, [x, y, -7.3], [x + 1, y - 0.3, 7.3], 0.012, 0xe8e0d0); for (let k = 0; k < 8; k++) { const t = (k + 0.5) / 8, px = x + t, pz = -7.3 + 14.6 * t, py = y - 0.3 * t - 0.25 * Math.sin(Math.PI * t); K.put(M.cloth, new THREE.BoxGeometry(0.5, 0.65, 0.02), px, py - 0.33, pz, 0, Math.PI / 2, 0, 1, 1, 1, [0xf4f0e8, 0xd84a3a, 0x4a7ad8, 0xf0d060][k % 4]); } }
  // the El: two column rows, deck girders, rails, cross ties
  const el = new THREE.Group(); root.add(el); const KE = new Kit();
  for (let x = -84; x <= 4; x += 7) for (const z of [-5.9, -2.1]) { KE.beam(M.steel, [x, 0, z], [x, 5.4, z], 0.28, 0x2a3a3a); KE.box(M.steel, x - 0.35, x + 0.35, 0, 0.3, z - 0.35, z + 0.35, 0x2a3a3a, 0.02); KE.beam(M.steel, [x - 1.2, 5.4, z], [x, 4.4, z], 0.14, 0x2a3a3a); KE.beam(M.steel, [x + 1.2, 5.4, z], [x, 4.4, z], 0.14, 0x2a3a3a); }
  for (const z of [-5.9, -2.1]) { KE.box(M.steel, -84, 4, 5.4, 6.3, z - 0.22, z + 0.22, 0x34464a, 0.02, 2); for (let x = -84; x < 4; x += 1.4) KE.beam(M.steel, [x, 5.45, z + 0.24 * (z > -4 ? 1 : -1)], [x + 0.7, 6.25, z + 0.24 * (z > -4 ? 1 : -1)], 0.05, 0x26343a); }
  for (let x = -84; x < 4; x += 0.7) KE.box(M.wood, x, x + 0.25, 6.3, 6.45, -6.5, -1.5, 0x4a3426, 0.01); for (const z of [-5.0, -4.4, -3.6, -3.0]) KE.box(M.iron, -84, 4, 6.45, 6.56, z - 0.05, z + 0.05, 0x8a8a90, 0.01);
  KE.build(el);
  // clock tower (generic granite)
  K.box(M.walk, -46, -36, 0, 32, -32, -22, 0xc8bca8, 0.05, 3); K.box(M.trim, -46.5, -35.5, 32, 33, -32.5, -21.5, 0xb8ac98, 0.05); K.put(M.trim, new THREE.ConeGeometry(7.4, 9, 4), -41, 37.5, -27, 0, Math.PI / 4, 0, 1, 1, 1, 0x4a7a6a);
  for (let y = 4; y < 28; y += 3.2) for (const x of [-44, -41, -38]) K.box(M.iron, x - 0.6, x + 0.6, y, y + 2, -21.95, -21.9, 0x2a3048, 0.01);
  const clock = mesh(root, plane(5.2, 5.2), M.clock, -41, 29, -21.8, 0, 0, 0, false); const hh = new THREE.Group(), mh = new THREE.Group(); hh.position.set(-41, 29, -21.7); mh.position.set(-41, 29, -21.66); root.add(hh, mh);
  mesh(hh, new THREE.BoxGeometry(0.22, 1.5, 0.04), M.hand, 0, 0.62, 0, 0, 0, 0, false); mesh(mh, new THREE.BoxGeometry(0.16, 2.2, 0.04), M.hand, 0, 0.95, 0, 0, 0, 0, false);
  // engine house (wooden, can be knocked off its footing): group pivots at its back-bottom edge
  const eh = new THREE.Group(); eh.position.set(-2, 0, -16.6); root.add(eh); const KH = new Kit();
  KH.box(M.wood, -3, 3, 0, 6, 0, 8.6, 0xc8a070, 0.03, 2); KH.box(M.trim, -3.2, 3.2, 6, 6.4, -0.2, 8.8, 0x7a2a22, 0.03); KH.box(M.iron, -1.6, 1.6, 0, 3.6, 8.58, 8.66, 0x6a1a14, 0.02); for (const y of [1.2, 2.4]) KH.box(M.trim, -1.6, 1.6, y, y + 0.06, 8.66, 8.7, 0xf2e2c0, 0.01);
  for (const x of [-2.2, 2.2]) KH.box(M.iron, x - 0.45, x + 0.45, 4.2, 5.4, 8.58, 8.66, 0x2a3048, 0.01); KH.build(eh); mesh(eh, plane(4.2, 1.0), M.engine, 0, 5.4, 8.72, 0, 0, 0, false);
  // tank: N panels (each in a pivot at its bottom edge, so it can peel open), a roof cone, rivets; plus a ladder and scaffold
  const tk = new THREE.Group(); tk.position.set(...T.C); root.add(tk); const panels = [], dth = TAU / T.N;
  for (let i = 0; i < T.N; i++) { const th = -Math.PI + (i + 0.5) * dth, pv = new THREE.Group(); pv.position.set(Math.sin(th) * T.R, 0, Math.cos(th) * T.R); pv.rotation.y = th; tk.add(pv);
    const geo = new THREE.CylinderGeometry(T.R, T.R, T.HT, 3, 6, true, -dth / 2 - 0.002, dth + 0.004); geo.translate(0, T.HT / 2, -T.R);
    const p = mesh(pv, geo, M.tankG, 0, 0, 0, 0, 0, 0, true); panels.push({ pv, p, th }); }
  const roof = mesh(tk, new THREE.ConeGeometry(T.R + 0.3, 2.4, 40, 1, true), M.tankB, 0, T.HT + 1.2, 0, 0, 0, 0, true);
  const KT = new Kit(); // ladder
  { const th = 0.45, x = Math.sin(th) * (T.R + 0.3), z = Math.cos(th) * (T.R + 0.3); for (const d of [-0.3, 0.3]) KT.beam(M.iron, [x + Math.cos(th) * d, 0, z - Math.sin(th) * d], [x + Math.cos(th) * d, T.HT + 0.6, z - Math.sin(th) * d], 0.04, 0x2a2a30); for (let y = 0.3; y < T.HT; y += 0.4) KT.beam(M.iron, [x - Math.cos(th) * 0.3, y, z + Math.sin(th) * 0.3], [x + Math.cos(th) * 0.3, y, z - Math.sin(th) * 0.3], 0.025, 0x2a2a30); }
  KT.build(tk);
  // fresh-paint overlay (one panel wide, scaled from the top down)
  const ovg = new THREE.CylinderGeometry(T.R + 0.03, T.R + 0.03, T.HT, 3, 1, true, -dth / 2, dth); ovg.translate(0, T.HT / 2, 0); const ovp = new THREE.Group(); tk.add(ovp); const over = mesh(ovp, ovg, M.tankW, 0, 0, 0, 0, 0, 0, false);
  // scaffold for the painter (in front of the street-side face, th ~ -0.3)
  const scaf = new THREE.Group(); tk.add(scaf); { const KS = new Kit(), th = -0.32, rr = T.R + 1.0, cx = Math.sin(th) * rr, cz = Math.cos(th) * rr, ux = Math.cos(th), uz = -Math.sin(th);
    for (const d of [-2.2, 2.2]) for (const o of [0, 0.9]) KS.beam(M.wood, [cx + ux * d + Math.sin(th) * o, 0, cz + uz * d + Math.cos(th) * o], [cx + ux * d + Math.sin(th) * o, 7.2, cz + uz * d + Math.cos(th) * o], 0.08, 0x9a7048);
    for (const y of [2.4, 4.8]) { KS.put(M.wood, new THREE.BoxGeometry(4.8, 0.08, 1.0), cx + Math.sin(th) * 0.45, y, cz + Math.cos(th) * 0.45, 0, th, 0, 1, 1, 1, 0xb8885a); KS.beam(M.wood, [cx - ux * 2.2 + Math.sin(th) * 0.9, y + 0.9, cz - uz * 2.2 + Math.cos(th) * 0.9], [cx + ux * 2.2 + Math.sin(th) * 0.9, y + 0.9, cz + uz * 2.2 + Math.cos(th) * 0.9], 0.04, 0x9a7048); }
    for (let k = 0; k < 2; k++) KS.put(M.wood, cyl(0.2, 0.18, 0.32, 10), cx + ux * (k ? 1.4 : -1.5) + Math.sin(th) * 0.6, 4.84 + 0.16, cz + uz * (k ? 1.4 : -1.5) + Math.cos(th) * 0.6, 0, 0, 0, 1, 1, 1, 0x6a3a1e); KS.build(scaf); }
  // leak drips (slide down the seam in front of the scaffold)
  const drips = []; for (let i = 0; i < 9; i++) { const d = mesh(tk, sph(0.09, 8, 6), M.blob, 0, 0, 0, 0, 0, 0, false); d.scale.set(1, 1.5, 1); drips.push(d); }
  // rivets popping (instanced), the burst bulge
  const RIV = 70, riv = nond(new THREE.InstancedMesh(sph(0.09, 6, 4), M.rivet, RIV)); riv.material = M.rivM; root.add(riv); riv.visible = false;
  const bulge = mesh(tk, sph(1, 28, 18), M.blob, 0, 0, 0, 0, 0, 0, true); bulge.visible = false;
  // horse cart (the horse is a card actor)
  const cart = new THREE.Group(); cart.position.set(-16, 0, 2.6); root.add(cart); { const KC = new Kit(); KC.box(M.wood, -1.6, 1.6, 0.7, 0.9, -0.8, 0.8, 0x8a5a34, 0.02); for (const s of [-1, 1]) KC.box(M.wood, -1.6, 1.6, 0.9, 1.4, s * 0.8 - 0.04, s * 0.8 + 0.04, 0x7a4a2a, 0.01);
    for (const [x, z] of [[-1, -0.85], [-1, 0.85], [1, -0.85], [1, 0.85]]) KC.put(M.wood, new THREE.TorusGeometry(0.5, 0.06, 6, 18), x, 0.5, z, 0, 0, 0, 1, 1, 1, 0x5a3a22); for (const s of [-1, 1]) KC.beam(M.wood, [1.6, 0.85, s * 0.5], [3.6, 0.95, s * 0.5], 0.06, 0x7a4a2a);
    for (const [x, z] of [[-0.8, -0.35], [0, 0.3], [0.8, -0.3]]) barrel(KC, x, 1.35, z, R); KC.build(cart); }
  // floating barrels (shown with the flood)
  const floats = []; for (let i = 0; i < 6; i++) { const g = new THREE.Group(), KB = new Kit(); barrel(KB, 0, 0, 0, PT.rng(40 + i), Math.PI / 2); KB.build(g); root.add(g); g.visible = false; floats.push(g); }
  // snow heaps along the curbs (January)
  const snow = new THREE.Group(); root.add(snow); { const KN = new Kit(); for (let x = -80; x < 8; x += 2.2 + R() * 2) for (const z of [-5.3, 5.3]) if (R() < 0.6) KN.put(M.snow, sph(1, 10, 6), x, 0.05, z + (R() - 0.5) * 0.4, 0, R() * 3, 0, 0.6 + R() * 0.8, 0.22 + R() * 0.2, 0.4 + R() * 0.3, 0xe8eef8); KN.build(snow); }
  // lamps + street sign
  for (let x = -76; x < 8; x += 12) lamp(K, x, -5.6); K.beam(M.iron, [-9, 0, 5.6], [-9, 2.9, 5.6], 0.04, 0x1a1a20, true, 6); K.build(root, 30); mesh(root, plane(1.5, 0.38), M.street, -9, 2.6, 5.66, 0, 0, 0, false); mesh(root, plane(1.5, 0.38), M.street, -9, 2.6, 5.54, 0, Math.PI, 0, false);
  // facade cards (one texture per building front)
  for (const [cx, ht, w, z0, side, i] of fronts) { const m = mesh(root, plane(w, ht), M.fac[(i * 5 + (side > 0 ? 2 : 0)) % M.fac.length], cx, ht / 2, z0 - side * 0.02, 0, side > 0 ? Math.PI : 0, 0, false); m.receiveShadow = true; }
  // harbour, ships, far shore
  mesh(root, planeUV(900, 400, 1, 1), M.water, 60, -0.4, -240, -Math.PI / 2, 0, 0, false); mesh(root, planeUV(400, 900, 1, 1), M.water, 260, -0.41, 0, -Math.PI / 2, 0, 0, false);
  { const KS = new Kit(); for (const [x, z, s] of [[-10, -70, 1.6], [60, -64, 1.3], [110, -40, 1.8]]) { KS.box(M.trim, x - 14 * s, x + 14 * s, -0.4, 3 * s, z - 3 * s, z + 3 * s, 0x2a2a34, 0.1); KS.box(M.trim, x - 5 * s, x + 5 * s, 3 * s, 6 * s, z - 2 * s, z + 2 * s, 0xe8e0d0, 0.1); KS.put(M.trim, cyl(0.9 * s, 0.9 * s, 6 * s, 10), x + 2 * s, 8 * s, z, 0, 0, 0, 1, 1, 1, 0x1a1a20); KS.beam(M.trim, [x - 9 * s, 3 * s, z], [x - 9 * s, 16 * s, z], 0.25 * s, 0x4a3a2a); } KS.build(root); }
  // the decades-later ball park where the tank stood (summer mood only)
  const park = new THREE.Group(); root.add(park); { mesh(park, planeUV(40, 36, 10, 9), M.lawn, 24, 0.03, -22, -Math.PI / 2, 0, 0, false).receiveShadow = true; mesh(park, planeUV(12, 12, 3, 3), M.dirtF, 26, 0.04, -18, -Math.PI / 2, 0, Math.PI / 4, false);
    const KP = new Kit(); for (let x = 5; x < 44; x += 2.5) KP.beam(M.iron, [x, 0, -4.8], [x, 2.4, -4.8], 0.04, 0x2a4a3a, true, 5); KP.box(M.green, 5, 44, 2.3, 2.4, -4.85, -4.75, 0x2a4a3a, 0.01); for (let x = 5; x < 44; x += 0.5) KP.beam(M.iron, [x, 0.1, -4.8], [x + 0.5, 2.3, -4.8], 0.008, 0x6a7a70);
    for (const [x, z] of [[8, -10], [40, -8], [12, -36]]) { KP.beam(M.wood, [x, 0, z], [x, 2.6, z], 0.18, 0x5a3a22, true, 6); KP.put(M.grassF, sph(2.2, 10, 8), x, 4, z, 0, 0, 0, 1, 0.9, 1, 0x4a8a3a); } KP.build(park); }
  // molasses: wave, flood sheet, spray, wisps
  const wg = waveGeo(), wave = mesh(root, wg, M.syrup, 0, 0, 0, 0, 0, 0, true); wave.visible = false; wave.frustumCulled = false;
  const flood = mesh(root, plane(1, 14.6), M.syrupFlat, 0, 0.1, 0, -Math.PI / 2, 0, 0, false); flood.visible = false;
  const SPN = 46, spray = nond(new THREE.InstancedMesh(sph(0.22, 8, 6), M.blob, SPN)); spray.castShadow = true; root.add(spray); spray.visible = false;
  const wisps = []; for (let i = 0; i < 12; i++) { const w = nond(mesh(root, plane(1.3, 4.5), M.wisp.clone(), 0, 0, 0, 0, 0, 0, false)); w.renderOrder = 8; w.visible = false; wisps.push(w); }
  const glows = [glowAt(root, [-41, 29, -21.4], 7, '#ffe8b0', 0.25)];
  const dust = motes(root, 70, [-20, 10, 0.3, 6, -5, 5], 61, 0.02);
  return { el, clock, hh, mh, eh, tk, panels, roof, over, ovp, scaf, drips, riv, bulge, cart, floats, snow, park, wave, wg, flood, spray, wisps, glows, dust };
}

// ================================================================= COURT
function buildCourt(root) { const K = new Kit(), X = 7, ZB = -8, HT = 6.4;
  K.box(M.floorC, -X, X, -0.1, 0, ZB, 7, 0xffffff, 0.01); K.box(M.plasterC, -X, X, HT, HT + 0.2, ZB, 7, 0xe8dcc4, 0.01);
  K.box(M.plasterC, -X, X, 0, HT, ZB - 0.2, ZB, 0xe8dcc4, 0.02); K.box(M.panelW, -X, X, 0, 2.6, ZB, ZB + 0.08, 0xffffff, 0.01);
  for (const s of [-1, 1]) { K.box(M.plasterC, s > 0 ? X : -X - 0.2, s > 0 ? X + 0.2 : -X, 0, HT, ZB, 7, 0xe8dcc4, 0.02); K.box(M.panelW, s > 0 ? X - 0.08 : -X, s > 0 ? X : -X + 0.08, 0, 2.2, ZB, 7, 0xffffff, 0.01); }
  // the bench: raised dais, tall panelled desk, high chair
  K.box(M.panelW, -3.2, 3.2, 0, 0.6, ZB + 0.1, ZB + 3.0, 0xffffff, 0.02); K.box(M.panelW, -3.0, 3.0, 0.6, 1.45, ZB + 2.2, ZB + 2.7, 0xffffff, 0.02); K.box(M.trim, -3.1, 3.1, 1.45, 1.55, ZB + 2.1, ZB + 2.8, 0x4a2616, 0.02);
  K.box(M.trim, -0.6, 0.6, 0.6, 3.2, ZB + 0.6, ZB + 0.8, 0x3a1a12, 0.03); K.box(M.trim, -0.55, 0.55, 1.1, 1.25, ZB + 0.8, ZB + 1.4, 0x3a1a12, 0.02);
  // witness box, counsel tables, chairs, gallery rail + benches
  K.box(M.panelW, 3.8, 5.4, 0, 1.2, ZB + 2.6, ZB + 3.8, 0xffffff, 0.02);
  for (const s of [-1, 1]) { K.box(M.trim, s * 2.6 - 1.4, s * 2.6 + 1.4, 0.76, 0.84, -1.6, -0.4, 0x5a2e1a, 0.02); for (const [dx, dz] of [[-1.3, -1.5], [1.3, -1.5], [-1.3, -0.5], [1.3, -0.5]]) K.beam(M.trim, [s * 2.6 + dx, 0, dz], [s * 2.6 + dx, 0.76, dz], 0.05, 0x4a2616);
    for (const dx of [-0.6, 0.6]) { K.box(M.trim, s * 2.6 + dx - 0.25, s * 2.6 + dx + 0.25, 0.44, 0.5, 0.1, 0.6, 0x4a2616, 0.02); K.box(M.trim, s * 2.6 + dx - 0.25, s * 2.6 + dx + 0.25, 0.5, 1.05, 0.55, 0.6, 0x4a2616, 0.02); } }
  K.box(M.trim, -X, -0.8, 0.95, 1.05, 1.9, 2.0, 0x5a2e1a, 0.02); K.box(M.trim, 0.8, X, 0.95, 1.05, 1.9, 2.0, 0x5a2e1a, 0.02); for (let x = -X + 0.3; x < X; x += 0.35) if (Math.abs(x) > 0.85) K.beam(M.trim, [x, 0, 1.95], [x, 0.95, 1.95], 0.03, 0x6a3a22, true, 5);
  for (let r = 0; r < 3; r++) for (const s of [-1, 1]) { const z = 3 + r * 1.3; K.box(M.trim, s > 0 ? 1 : -X + 0.3, s > 0 ? X - 0.3 : -1, 0.44, 0.52, z, z + 0.45, 0x5a2e1a, 0.02); K.box(M.trim, s > 0 ? 1 : -X + 0.3, s > 0 ? X - 0.3 : -1, 0.52, 1.1, z + 0.4, z + 0.48, 0x5a2e1a, 0.02); }
  // tall windows (left wall), pendant globes, easels
  for (const z of [-5, -1.5, 2]) { K.box(M.trim, -X + 0.02, -X + 0.1, 2.4, 5.6, z - 0.9, z + 0.9, 0x3a2216, 0.02); }
  for (const z of [-4.5, 0, 4]) { K.beam(M.iron, [0, HT, z], [0, HT - 1.4, z], 0.015, 0x2a2a2a); K.put(M.lampGlass, sph(0.26, 12, 8), 0, HT - 1.6, z, 0, 0, 0); }
  const EZ = [[-4.6, -3.6, 0.35], [4.6, -3.2, -0.35]]; for (const [x, z, ry] of EZ) K.at(x, 0, z, ry, () => { K.beam(M.wood, [-0.6, 0, 0.3], [-0.45, 2.6, 0], 0.05, 0x7a5236); K.beam(M.wood, [0.6, 0, 0.3], [0.45, 2.6, 0], 0.05, 0x7a5236); K.beam(M.wood, [0, 0, -0.5], [0, 2.5, 0], 0.05, 0x7a5236); K.box(M.wood, -0.75, 0.75, 0.86, 0.94, 0.12, 0.32, 0x7a5236, 0.01); });
  K.build(root);
  for (const z of [-5, -1.5, 2]) mesh(root, plane(1.7, 3.1), M.winC, -X + 0.12, 4.0, z, 0, Math.PI / 2, 0, false);
  const bomb = mesh(root, plane(1.4, 1.75), M.bomb, 0, 0, 0, 0, 0, 0, false); bomb.position.set(EZ[0][0] + Math.sin(EZ[0][2]) * 0.2, 1.8, EZ[0][1] + Math.cos(EZ[0][2]) * 0.2); bomb.rotation.set(-0.1, EZ[0][2], 0, 'YXZ');
  const plan = mesh(root, plane(1.4, 1.75), M.plan, 0, 0, 0, 0, 0, 0, false); plan.position.set(EZ[1][0] + Math.sin(EZ[1][2]) * 0.2, 1.8, EZ[1][1] + Math.cos(EZ[1][2]) * 0.2); plan.rotation.set(-0.1, EZ[1][2], 0, 'YXZ');
  mesh(root, plane(1.6, 1.6), M.seal, 0, 4.4, ZB + 0.12, 0, 0, 0, false);
  const shafts = [-5, -1.5, 2].map((z) => shaftAt(root, [-4.2, 2.6, z + 0.6], 1.8, 6.2, Math.PI / 2 - 0.5, 0.55, 0.2, 0xfff0d0));
  const glows = [-4.5, 0, 4].map((z) => glowAt(root, [0, HT - 1.6, z], 1.6, '#ffd890', 0.45));
  const dust = motes(root, 90, [-6, 2, 0.5, 5, -7, 4], 71, 0.012);
  return { shafts, glows, dust };
}

// ---------------------------------------------------------------- lights + grades
const SET_LIGHT = {
  streetDay: { top: '#3a78d8', hor: '#d8e6f6', fog: '#c8d8ea', fogN: 60, fogF: 420, sky: '#9ab8f0', ground: '#5a5048', hemiI: 0.95, fillCol: '#6a88e6', fillI: 0.55, sunCol: '#ffe2b0', sunI: 3.9, az: -22, el: 36, disc: '#fff6e0', discSize: 0.002, clouds: true, stars: 0, cardTint: '#ffffff', fxTint: '#ffffff', shafts: 0 },
  streetFlood: { top: '#4a6aa8', hor: '#e8c8a0', fog: '#d8b898', fogN: 40, fogF: 300, sky: '#a8a0c8', ground: '#4a3a2e', hemiI: 0.95, fillCol: '#6a78c8', fillI: 0.5, sunCol: '#ffc890', sunI: 3.2, az: -40, el: 22, disc: '#fff0d0', discSize: 0.003, clouds: true, stars: 0, cardTint: '#fff2e8', fxTint: '#ffffff', shafts: 0.3 },
  streetSummer: { top: '#2a6ad8', hor: '#ffe8c0', fog: '#f0e0c0', fogN: 50, fogF: 380, sky: '#b0c0f0', ground: '#6a5a40', hemiI: 1.0, fillCol: '#7a88e0', fillI: 0.5, sunCol: '#ffd890', sunI: 4.2, az: -30, el: 50, disc: '#fffbe8', discSize: 0.003, clouds: true, stars: 0, cardTint: '#fff6ea', fxTint: '#ffffff', shafts: 0 },
  court: { top: '#000000', hor: '#2a2018', fog: '#2a2018', fogN: 12, fogF: 50, sky: '#ffe8c0', ground: '#4a3020', hemiI: 0.85, fillCol: '#7a80c8', fillI: 0.36, sunCol: '#fff0d0', sunI: 2.6, az: -70, el: 32, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff4e8', fxTint: '#ffffff', shafts: 0 },
};
// premium look: deep shadows (tiny lift), strong S-curve, rich saturation; amber molasses is the key hue, blue the complement
const SET_GRADE = {
  streetDay: { look: 'stadium', over: { satS: 0.96, satH: 0.92, piv: 0.4, exp: 1.12, con: 1.34, sat: 1.22, lift: [0.008, 0.008, 0.016], k: [0.07, 0.07, 1.3, 0.0], tS: ['#2a3a8a', 0.2], tH: ['#ffd0a0', 0.08], bloom: [0.4, 0.8], hal: [0.24, '#ff9a50'], vig: [0.32, 0.46, '#141a30'] } },
  streetFlood: { look: 'golden', over: { satS: 0.94, satH: 0.9, piv: 0.4, exp: 1.04, con: 1.32, sat: 0.96, lift: [0.01, 0.008, 0.016], k: [0.07, 0.07, 1.25, 0.0], tS: ['#2a2a6a', 0.22], tH: ['#ffc890', 0.1], bloom: [0.42, 0.78], hal: [0.26, '#ff9060'], vig: [0.42, 0.42, '#100a18'] } },
  streetSummer: { look: 'stadium', over: { satS: 0.96, satH: 0.92, piv: 0.4, exp: 1.12, con: 1.32, sat: 1.24, lift: [0.01, 0.008, 0.012], k: [0.08, 0.08, 1.2, 0.0], tS: ['#3a3a8a', 0.18], tH: ['#ffc880', 0.12], bloom: [0.46, 0.76], hal: [0.28, '#ffa050'], vig: [0.3, 0.48, '#1a1428'] } },
  court: { look: 'office', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.10, con: 1.34, sat: 1.2, lift: [0.012, 0.008, 0.014], tS: ['#2a2a6a', 0.2], tH: ['#ffd090', 0.1], bloom: [0.44, 0.76], hal: [0.26, '#ffa050'], vig: [0.36, 0.44, '#1a0c10'] } },
};

export function buildML(ctx) {
  initDoh(ctx); ({ THREE, PT } = H); M = materials();
  const ST = { mood: 'streetDay' }; let st, ct;
  const API = makeAPI(ctx, { prefix: 'ml_', origin: ML_ORIGIN, groupOf: GROUP_OF, light: SET_LIGHT, grade: SET_GRADE,
    base: { streetDay: 'day', streetFlood: 'day', streetSummer: 'day', court: 'office' },
    practicals: (name, F, W3) => { const fl = 1 + 0.04 * Math.sin(F * 0.7);
      if (name === 'court') return [{ p: W3('court', [0, 4.6, -4.5]), col: '#ffd890', I: 3.2 * fl, d: 9 }, { p: W3('court', [0, 4.6, 0]), col: '#ffd890', I: 2.8, d: 9 }, { p: W3('court', [-6, 3.5, -1.5]), col: '#fff4e0', I: 2.6, d: 10 }, { p: W3('court', [5, 3, 3]), col: '#8a9aff', I: 1.6, d: 9 }];
      if (name === 'streetFlood') return [{ p: W3('street', [-8, 4, 6]), col: '#ffb870', I: 2.2, d: 16 }, { p: W3('street', [6, 5, -2]), col: '#7a8aff', I: 2.0, d: 16 }];
      return [{ p: W3('street', [0, 6, 8]), col: '#ffe0b0', I: 1.2, d: 20 }]; },
    tick: (f, cur) => { if (cur === 'street' && st) { tickMotes(st.dust, f, 0.6); st.snow.visible = ST.mood === 'streetDay'; const sum = ST.mood === 'streetSummer'; st.park.visible = sum; st.tk.visible = !sum; } if (cur === 'court' && ct) tickMotes(ct.dust, f, 0.3); },
    glows: {},
    mood: (name) => { ST.mood = name; },
    apply: (v) => { if (v.paint != null) API.setPaint(v.paint); if (v.wave) API.setWave(v.wave); if (v.burst != null) API.setBurst(v.burst); if (v.flood != null) API.setFlood(v.flood, v.front ?? -90); if (v.scent != null) API.setScent(v.scent, v.f || 0); } });
  st = buildStreet(API.groups.street); ct = buildCourt(API.groups.court); API.parts = { st, ct };
  const T = TANK, dth = TAU / T.N;
  // paint progress k (0 bare .. 1 all brown): panels painted in order of angle from -PI; the boundary panel fills from the top
  API.setPaint = (k) => { const a = -Math.PI + k * TAU; st.panels.forEach((P) => (P.p.material = P.th + dth / 2 <= a ? M.tankB : M.tankG));
    const i = Math.floor((a + Math.PI) / dth); if (k <= 0 || k >= 1 || i >= T.N) { st.ovp.visible = false; return; } const P = st.panels[i], sub = ((a + Math.PI) / dth) - i;
    st.ovp.visible = sub > 0.02; st.ovp.position.set(0, 0, 0); st.ovp.rotation.y = P.th; st.over.scale.set(1, Math.max(0.001, sub), 1); };
  // leak drips: k 0..1 visibility, t frame; slide down the seam in front of the scaffold
  API.setDrips = (k, t = 0) => { st.drips.forEach((d, i) => { d.visible = k > 0; const th = -0.32 + (i - 4) * 0.035, ph = ((t * (0.012 + i * 0.002) + i * 0.37) % 1), y = T.HT * (0.86 - 0.8 * ph); d.position.set(Math.sin(th) * (T.R + 0.08), y, Math.cos(th) * (T.R + 0.08)); d.scale.set(1, 1.4 + ph, 1); }); };
  // burst b 0..1: street-side panels peel outward first, rivets fly, molasses bulges out
  API.setBurst = (b, t = 0) => { st.panels.forEach((P, i) => { const front = Math.cos(P.th - 0.2), k = clamp01(b * 1.4 - (1 - front) * 0.4); P.pv.rotation.set(0, P.th, 0); P.pv.rotateX(1.35 * k * k); });
    st.roof.position.y = T.HT + 1.2 + 3 * b * b; st.roof.rotation.z = 0.25 * b;
    st.bulge.visible = b > 0; st.bulge.scale.set(T.R * (0.7 + 0.5 * b), T.HT * (0.75 - 0.35 * b), T.R * (0.7 + 0.5 * b)); st.bulge.position.set(0, 0, 3 * b);
    st.riv.visible = b > 0 && b < 1; if (st.riv.visible) { const m4 = new THREE.Matrix4(), R = PT.rng(77); for (let i = 0; i < 70; i++) { const th = 0.2 + (R() - 0.5) * 1.6, y0 = R() * T.HT, sp = 8 + R() * 14, up = 3 + R() * 8, tt = b * 1.2; const x = T.C[0] + Math.sin(th) * (T.R + sp * tt), z = T.C[2] + Math.cos(th) * (T.R + sp * tt), y = y0 + up * tt - 9.8 * tt * tt * 0.6;
      m4.makeTranslation(x, Math.max(0.05, y), z); st.riv.setMatrixAt(i, m4); } st.riv.instanceMatrix.needsUpdate = true; } };
  // the wave: { on, x (front, street local), H (height m), t (frame), lip (0..1.3 curl amount) }
  API.setWave = (w) => { st.wave.visible = !!(w && w.on); st.spray.visible = st.wave.visible; if (!st.wave.visible) return; setWaveGeo(st.wg, w.H, w.t / 30, w.lip ?? 1); st.wave.position.set(w.x, 0, w.z || 0); st.wave.rotation.y = w.ry || 0;
    M.syrup.map.offset.set(0, -w.t * 0.01);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), v = new THREE.Vector3(), R = PT.rng(5);
    for (let i = 0; i < 46; i++) { const z = -WZ + R() * 2 * WZ, per = 18 + R() * 14, ph = ((w.t + R() * per) % per) / per, h0 = w.H * (0.75 + 0.25 * R()), vx = -(2 + R() * 4), vy = 0.5 + R() * 2.5;
      v.set(w.x - 0.3 * w.H + vx * ph * 1.2, Math.max(0.1, h0 + vy * ph - 9 * ph * ph), z + (w.z || 0)); s.setScalar((0.35 + R() * 0.6) * (1 - ph * 0.6)); m4.compose(v, q, s); st.spray.setMatrixAt(i, m4); }
    st.spray.instanceMatrix.needsUpdate = true; };
  // flood sheet: level (m), from local x = front back to the tank; barrels bob on it
  API.setFlood = (lv, front = -90, t = 0) => { st.flood.visible = lv > 0.01; const x1 = 40; st.flood.scale.set(x1 - front, 1, 1); st.flood.position.set((front + x1) / 2, lv, 0);
    st.floats.forEach((g, i) => { g.visible = lv > 0.2; g.position.set(-20 + i * 5.5 + Math.sin(t * 0.02 + i) * 0.4, lv + 0.05 * Math.sin(t * 0.1 + i), -3 + (i % 3) * 2.6); g.rotation.set(0.1 * Math.sin(t * 0.07 + i), i, Math.PI / 2 + 0.1 * Math.sin(t * 0.09 + i)); }); };
  // the engine house knocked off its footing (k 0..1), the El sag (k)
  API.setSmash = (k) => { st.eh.rotation.set(-0.5 * k, 0.15 * k, 0); st.eh.position.set(-2 - 2.5 * k, 0, -16.6 - 0 * k); st.el.rotation.set(0.0, 0, 0); };
  API.setClock = (hhmm) => { const h = Math.floor(hhmm), mm = (hhmm - h) * 100; st.hh.rotation.z = -((h % 12) + mm / 60) / 12 * TAU; st.mh.rotation.z = -mm / 60 * TAU; };
  API.setCart = (vis) => { st.cart.visible = vis; };
  API.setScaf = (vis) => { st.scaf.visible = vis; };
  API.setScent = (k, t = 0) => { const R = PT.rng(9); st.wisps.forEach((w, i) => { const x0 = -22 + R() * 26, z0 = -4 + R() * 8, ph = ((t * 0.012 + R()) % 1); w.visible = k > 0.02; w.position.set(x0 + Math.sin(t * 0.03 + i) * 0.5, 1.6 + ph * 3.5, z0); w.material.opacity = k * 0.85 * Math.sin(Math.PI * ph); w.scale.setScalar(0.8 + ph * 0.8); w.quaternion.copy(H.CAM.quaternion); }); };
  API.glows = { street: st.glows, court: ct.glows };
  const V = API.V;
  API.views = [
    V('streetDay', [-26, 1.7, 3], [10, 3, -4], 46, 1.0, [-4, 2, -2]), // 0 street toward the tank
    V('streetDay', [-6, 3, 14], [24, 8, -20], 50, 1.0, [20, 6, -10], { paint: 0.45 }), // 1 tank, half painted
    V('streetDay', [-10, 2, 4], [6, 4, 0], 50, 1.0, [0, 3, 0], { wave: { on: 1, x: 2, H: 7.6, t: 10 } }), // 2 wave
    V('streetFlood', [-24, 2.2, 5], [0, 0.6, -1], 46, 1.0, [-12, 0.6, 0], { flood: 0.6, wave: null }), // 3 after
    V('streetSummer', [-20, 1.6, 4], [0, 2.5, -4], 46, 1.0, [-10, 2, 0], { scent: 1 }), // 4 summer
    V('court', [0, 1.7, 5.5], [0, 1.6, -6], 50, 1.2, [0, 1.6, -3]), // 5 court
    V('streetDay', [-20, 1.0, 4], [-41, 26, -22], 40, 0.6, [-41, 26, -22]), // 6 clock
    V('streetDay', [8, 3, 6], [24, 6, -20], 52, 1.0, [20, 5, -8], { burst: 0.5, paint: 1 }), // 7 burst
    V('streetDay', [-20, 140, 70], [-10, 0, -10], 50, 0.0, [-10, 0, -10]), // 8 overhead layout check
  ];
  API.setPaint(0); API.setDrips(0); API.setBurst(0); API.setWave(null); API.setFlood(0); API.setSmash(0); API.setClock(12.3); API.setScent(0); API.tick(0);
  return API;
}
