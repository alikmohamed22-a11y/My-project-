// pt_sets.js [PT-sets]: sets for "How people were tricked into eating potatoes" (Oddverra short). Built on the [VC-sets] kit pattern.
//   field  : a guarded potato field: ridged rows of flowering potato plants, a rail fence, a KEEP OUT sign, a sentry box, lantern posts,
//            sacks and a potato pile, poplars. setPlace('prussia') = black-and-white chevron sentry box, ROYAL POTATOES sign, a rococo
//            hill palace + windmill backdrop; setPlace('paris') = slate-blue guard hut, GUARDED FIELD sign, a Paris skyline backdrop
//            (twin cathedral towers, a dome, rooftops). Moods 'fieldNight' (hook / theft), 'fieldDay', 'parisDay', 'parisNight'.  (-168000,0,0)
//   village: an 18th-century market square: half-timbered houses, cobbles, a cart heaped with potatoes, barrels, a well, a notice
//            board (setNotice: the NO POTATOES! notice). Mood 'village'.                                                 (-168000,0,800)
//   palace : a rococo study-hall: checker marble floor, pale green walls with gilt pilasters, tall windows with light shafts, a desk
//            with quill, papers and a potato on a red cushion, a chandelier. Mood 'palace'.                                (-168000,0,1600)
//   cell   : a stone prison cell: barred window with a moon shaft, straw, a bench, a bowl of potatoes, a candle. Mood 'cell'. (-170500,0,0)
//   dining : a candlelit dinner: panelled walls, a long table laid with potato dishes, candelabras, vases of potato flowers. Mood 'dining'. (-170500,0,800)
// Each set: local frame, camera side +z. Test flag ?vcview=N (main.js keeps the [VC-sets] hook names).
import { H, TAU, clamp01, SERIF, SANS, cyl, sph, plane, planeUV, mesh, nond, lumpGeo, txt, glowAt, shaftAt, motes, tickMotes, makeAPI, initDoh } from './doh_kit.js';
import { Kit } from './world.js';

export const PT_ORIGIN = { field: [-168000, 0, 0], village: [-168000, 0, 800], palace: [-168000, 0, 1600], cell: [-170500, 0, 0], dining: [-170500, 0, 800] };
const GROUP_OF = { fieldNight: 'field', fieldDay: 'field', parisDay: 'field', parisNight: 'field', village: 'village', palace: 'palace', cell: 'cell', dining: 'dining' };
let THREE, PT, M;

// ---------------------------------------------------------------- painters
function signTex(lines, o = {}) { return (g, w, h) => { g.fillStyle = o.bg || '#f2e8cc'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.9 + 0.12 * PT.fbm(u, v, 6, 2, 3, 7)); g.strokeStyle = o.rim || '#3a2414'; g.lineWidth = h * 0.06; g.strokeRect(h * 0.04, h * 0.04, w - h * 0.08, h - h * 0.08);
  lines.forEach((s, i) => txt(g, s, w / 2, h * (lines.length === 1 ? 0.54 : (0.5 - 0.17 * (lines.length - 1)) + i * 0.34), w * 0.86, h * (lines.length === 1 ? 0.5 : 0.28), { col: (o.cols || [])[i] || o.col || '#3a2414', font: o.font || SERIF })); }; }
// backdrop: sky gradient, hills, and either a hill palace + windmill (prussia) or a city skyline (paris)
function backTex(o = {}) { return (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, o.top); gr.addColorStop(0.7, o.hor); gr.addColorStop(1, o.hor); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const R = PT.rng(o.seed || 5), night = !!o.night;
  if (night) { g.fillStyle = '#fff'; for (let i = 0; i < 120; i++) { const s = R() < 0.1 ? 3 : 1.6; g.fillRect(R() * w, R() * h * 0.55, s, s); } const mx = w * 0.72, my = h * 0.2, mr = h * 0.06, mg = g.createRadialGradient(mx, my, mr * 0.5, mx, my, mr * 4); mg.addColorStop(0, 'rgba(220,230,255,0.5)'); mg.addColorStop(1, 'rgba(220,230,255,0)'); g.fillStyle = mg; g.fillRect(mx - mr * 4, my - mr * 4, mr * 8, mr * 8); g.fillStyle = '#f6f2e4'; g.beginPath(); g.arc(mx, my, mr, 0, TAU); g.fill(); g.fillStyle = 'rgba(160,160,190,0.35)'; g.beginPath(); g.arc(mx - mr * 0.3, my - mr * 0.2, mr * 0.25, 0, TAU); g.fill(); }
  const ridge = (y0, amp, col, seed) => { const R2 = PT.rng(seed); g.fillStyle = col; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += w / 24) g.lineTo(x, y0 - amp * (0.5 + 0.5 * Math.sin(x / w * 5 + seed)) - amp * 0.2 * R2()); g.lineTo(w, h); g.closePath(); g.fill(); };
  ridge(h * 0.7, h * 0.1, o.far, 3);
  if (o.kind === 'prussia') { // terraced hill with a long one-storey palace (green dome), a windmill to the right, poplars
    const cx = w * 0.38, base = h * 0.74; g.fillStyle = o.mid; g.beginPath(); g.moveTo(cx - w * 0.3, base + 10); g.quadraticCurveTo(cx, h * 0.5, cx + w * 0.3, base + 10); g.closePath(); g.fill();
    for (let k = 0; k < 5; k++) { const y = h * 0.56 + k * h * 0.035, hw = w * (0.08 + k * 0.035); g.fillStyle = k % 2 ? o.terrace : o.terrace2; g.fillRect(cx - hw, y, hw * 2, h * 0.012); }
    const py = h * 0.555, pw = w * 0.13; g.fillStyle = o.palace; g.fillRect(cx - pw, py - h * 0.04, pw * 2, h * 0.04); g.fillStyle = o.win; for (let i = -6; i <= 6; i++) if (i) g.fillRect(cx + i * pw / 7 - 3, py - h * 0.03, 6, h * 0.02);
    g.fillStyle = o.dome; g.beginPath(); g.ellipse(cx, py - h * 0.04, w * 0.022, h * 0.035, 0, Math.PI, TAU); g.fill(); g.fillRect(cx - 2, py - h * 0.09, 4, h * 0.02);
    const wx = w * 0.7, wy = h * 0.66; g.fillStyle = o.mill; g.beginPath(); g.moveTo(wx - 22, wy); g.lineTo(wx - 14, wy - 60); g.lineTo(wx + 14, wy - 60); g.lineTo(wx + 22, wy); g.fill(); g.beginPath(); g.moveTo(wx - 18, wy - 60); g.lineTo(wx, wy - 78); g.lineTo(wx + 18, wy - 60); g.fill();
    g.strokeStyle = o.mill; g.lineWidth = 5; for (let i = 0; i < 4; i++) { const a = 0.4 + i * Math.PI / 2; g.beginPath(); g.moveTo(wx, wy - 62); g.lineTo(wx + Math.cos(a) * 70, wy - 62 + Math.sin(a) * 70); g.stroke(); }
    for (let i = 0; i < 9; i++) { const x = w * (0.05 + i * 0.11) + R() * 20, y = h * 0.76; g.fillStyle = o.tree; g.beginPath(); g.ellipse(x, y - 40, 11, 46, 0, 0, TAU); g.fill(); } }
  else { // Paris skyline: rooftops, two square cathedral towers + spire, a dome, chimneys
    const base = h * 0.76; g.fillStyle = o.city; g.beginPath(); g.moveTo(0, h); let x = 0; while (x < w) { const bw = 30 + R() * 60, bh = 20 + R() * 40; g.lineTo(x, base - bh); g.lineTo(x + bw * 0.5, base - bh - 14); g.lineTo(x + bw, base - bh); x += bw; } g.lineTo(w, h); g.closePath(); g.fill();
    const tx = w * 0.42; for (const d of [-28, 28]) g.fillRect(tx + d - 18, base - 150, 36, 150); g.fillRect(tx - 30, base - 100, 60, 100); g.beginPath(); g.moveTo(tx + 60, base - 70); g.lineTo(tx + 66, base - 170); g.lineTo(tx + 72, base - 70); g.fill();
    const dx = w * 0.68; g.fillRect(dx - 36, base - 70, 72, 70); g.beginPath(); g.ellipse(dx, base - 70, 34, 46, 0, Math.PI, TAU); g.fill(); g.fillRect(dx - 3, base - 136, 6, 22);
    if (night) { g.fillStyle = 'rgba(255,200,110,0.85)'; for (let i = 0; i < 60; i++) g.fillRect(R() * w, base - R() * 50, 3, 4); } }
  g.fillStyle = o.near; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += w / 30) g.lineTo(x, h * 0.84 - 10 * Math.sin(x / w * 9)); g.lineTo(w, h); g.closePath(); g.fill(); }; }
function chevronTex(c1, c2) { return (g, w, h) => { g.fillStyle = c1; g.fillRect(0, 0, w, h); g.fillStyle = c2; for (let k = -h; k < w + h; k += 64) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k + 32, 0); g.lineTo(k + 32 - h, h); g.lineTo(k - h, h); g.closePath(); g.fill(); } }; }
function noticeTex(g, w, h) { g.fillStyle = '#f2e6c8'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.88 + 0.14 * PT.fbm(u, v, 5, 5, 3, 3)); g.strokeStyle = '#3a2414'; g.lineWidth = 8; g.strokeRect(14, 14, w - 28, h - 28);
  txt(g, 'NOTICE', w / 2, h * 0.13, w * 0.7, h * 0.08, { col: '#3a2414', font: SERIF }); txt(g, 'NO', w / 2, h * 0.3, w * 0.8, h * 0.14, { col: '#b8282a', font: SANS }); txt(g, 'POTATOES!', w / 2, h * 0.44, w * 0.86, h * 0.12, { col: '#b8282a', font: SANS });
  const cx = w / 2, cy = h * 0.66, r = h * 0.09; g.fillStyle = '#c8964e'; g.beginPath(); g.ellipse(cx, cy, r * 1.3, r * 0.9, 0.2, 0, TAU); g.fill(); g.strokeStyle = '#3a2414'; g.lineWidth = 5; g.stroke(); g.strokeStyle = '#b8282a'; g.lineWidth = 12; g.beginPath(); g.arc(cx, cy, r * 1.6, 0, TAU); g.stroke(); g.beginPath(); g.moveTo(cx - r * 1.1, cy - r * 1.1); g.lineTo(cx + r * 1.1, cy + r * 1.1); g.stroke();
  txt(g, '1748', w / 2, h * 0.86, w * 0.5, h * 0.09, { col: '#3a2414', font: SERIF }); }
function marbleTex(g, w, h) { const n = 8, s = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = (i + j) % 2 ? '#3a3a44' : '#efe8dc'; g.fillRect(i * s, j * s, s, s); } PT.modulate(g, w, h, (u, v) => 0.9 + 0.12 * PT.fbm(u, v, 6, 6, 3, 11)); g.strokeStyle = 'rgba(180,150,90,0.5)'; g.lineWidth = 2; for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, h); g.stroke(); g.beginPath(); g.moveTo(0, i * s); g.lineTo(w, i * s); g.stroke(); } }
function rococoTex(g, w, h) { g.fillStyle = '#9ac0a8'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.92 + 0.1 * PT.fbm(u, v, 4, 4, 3, 5)); g.strokeStyle = 'rgba(240,210,120,0.75)'; g.lineWidth = 4; for (let x = w * 0.1; x < w; x += w / 4) { g.strokeRect(x, h * 0.12, w * 0.15, h * 0.7); g.beginPath(); g.arc(x + w * 0.075, h * 0.12, w * 0.05, Math.PI, TAU); g.stroke(); } }
function landscapeTex(o = {}) { return (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, o.top || '#8ab0d8'); gr.addColorStop(1, o.hor || '#f0d8a8'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = o.hill || '#5a7a48'; g.beginPath(); g.moveTo(0, h); g.quadraticCurveTo(w * 0.3, h * 0.45, w * 0.6, h * 0.7); g.quadraticCurveTo(w * 0.8, h * 0.55, w, h * 0.65); g.lineTo(w, h); g.fill(); g.fillStyle = '#3a5a38'; g.beginPath(); g.ellipse(w * 0.3, h * 0.62, w * 0.08, h * 0.12, 0, 0, TAU); g.fill(); PT.modulate(g, w, h, (u, v) => 0.9 + 0.15 * PT.fbm(u, v, 9, 9, 3, 2)); }; }
function nightWinTex(g, w, h) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0a1440'); gr.addColorStop(1, '#3a4a90'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; const R = PT.rng(3); for (let i = 0; i < 40; i++) g.fillRect(R() * w, R() * h * 0.7, 2, 2); g.fillStyle = '#f6f2e4'; g.beginPath(); g.arc(w * 0.7, h * 0.3, w * 0.1, 0, TAU); g.fill(); }
function dayWinTex(g, w, h) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#7ab0f0'); gr.addColorStop(1, '#fff0d0'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,0.8)'; g.beginPath(); g.ellipse(w * 0.3, h * 0.3, w * 0.2, h * 0.05, 0, 0, TAU); g.fill(); g.fillStyle = '#6a9a5a'; g.fillRect(0, h * 0.82, w, h * 0.18); }

function materials() { const { toon, mkTex: T } = H, C = H.M, m = { ...C }, vc = C.vc, em = C.em;
  m.grass = toon({ map: T(512, 512, (g, w, h) => PT.grass(g, w, h, { base: '#4a7a3a' }), [1 / 6, 1 / 6]) }); m.soil = vc({ map: T(512, 512, (g, w, h) => PT.dirt(g, w, h, { base: '#7a5638' }), [1 / 2, 1 / 2]) });
  m.soilG = toon({ map: T(512, 512, (g, w, h) => PT.dirt(g, w, h, { base: '#6a4a30' }), [1 / 3, 1 / 3]) });
  m.leaf = vc(); m.bark = vc({ map: T(128, 256, (g, w, h) => PT.bark(g, w, h, {})) }); m.wood = vc({ map: T(512, 512, (g, w, h) => PT.planks(g, w, h, { base: '#8a6040', n: 8, seed: 51 })) });
  m.flower = vc({ emissive: 0x201820 }); m.spud = vc({ emissive: 0x1a1006 }); m.sack = vc({ map: T(256, 256, (g, w, h) => PT.fabric(g, w, h, { base: '#b8945a', seed: 4 })) });
  m.plaster = vc({ map: T(256, 256, (g, w, h) => PT.stone(g, w, h, { base: '#efe6d2' })) }); m.stone = vc({ map: T(256, 256, (g, w, h) => PT.stone(g, w, h, { base: '#a8a098' })) });
  m.cobble = toon({ map: T(512, 512, (g, w, h) => PT.stone(g, w, h, { base: '#9a9088' }), [1 / 1.5, 1 / 1.5]) }); m.roof = vc({ map: T(256, 256, (g, w, h) => PT.shingles(g, w, h, { base: '#9a4a32' })) });
  const B = (o) => new THREE.MeshBasicMaterial({ map: T(1024, 512, backTex(o)), fog: false });
  m.bkPD = B({ kind: 'prussia', top: '#3a7ad8', hor: '#f0e8d0', far: '#9ab0c8', mid: '#6a8a58', terrace: '#7a9a5a', terrace2: '#c8b070', palace: '#f0d060', win: '#4a5a7a', dome: '#5a9a7a', mill: '#5a4a3a', tree: '#3a5a38', near: '#3a5a30' });
  m.bkPN = B({ kind: 'prussia', night: 1, top: '#050a24', hor: '#2a3a80', far: '#1a2454', mid: '#18203a', terrace: '#202a48', terrace2: '#2a3050', palace: '#3a4060', win: '#ffd070', dome: '#2a3a50', mill: '#101428', tree: '#0c1228', near: '#0a1020', seed: 9 });
  m.bkFD = B({ kind: 'paris', top: '#4a7ad0', hor: '#ffd8a8', far: '#b8b0c8', city: '#8a7a8a', near: '#4a6a38' });
  m.bkFN = B({ kind: 'paris', night: 1, top: '#060a26', hor: '#30307a', far: '#1a1a44', city: '#14142a', near: '#0a1020', seed: 13 });
  m.signP = em(T(640, 300, signTex(['ROYAL POTATOES', 'KEEP OUT!'], { bg: '#f4e8c8', cols: ['#2a3a72', '#b8282a'], rim: '#2a3a72', font: SANS })), 0x3a3020); m.signP.emissiveIntensity = 0.9;
  m.signF = em(T(640, 300, signTex(['GUARDED FIELD', 'KEEP OUT!'], { bg: '#f4ecd8', cols: ['#2a3a8a', '#b8282a'], rim: '#b8282a', font: SANS })), 0x3a3020); m.signF.emissiveIntensity = 0.9;
  m.chevP = vc({ map: T(256, 512, chevronTex('#f2f0ea', '#16141a')) }); m.chevF = vc({ map: T(256, 512, chevronTex('#e8e4d8', '#3a5a9a')) });
  m.notice = em(T(400, 560, noticeTex), 0x302818); m.notice.emissiveIntensity = 0.7;
  m.marble = toon({ map: T(512, 512, marbleTex, [1 / 4, 1 / 4]) }); m.rococo = vc({ map: T(512, 256, rococoTex) }); m.gilt = vc({ emissive: 0x4a3008 }); m.velvet = vc({ map: T(256, 256, (g, w, h) => PT.fabric(g, w, h, { base: '#8a1a2a', seed: 9 })) });
  m.green = vc({ map: T(256, 256, (g, w, h) => PT.fabric(g, w, h, { base: '#2a6a4a', seed: 6 })) }); m.paper = vc({ emissive: 0x2a2820 });
  m.paintA = em(T(256, 200, landscapeTex({})), 0x202018); m.paintB = em(T(256, 200, landscapeTex({ top: '#d8a070', hor: '#f8e0b0', hill: '#6a6a40' })), 0x202018);
  m.dayWin = new THREE.MeshBasicMaterial({ map: T(256, 512, dayWinTex), fog: false }); m.dayWin.color.setScalar(1.05); m.nightWin = new THREE.MeshBasicMaterial({ map: T(256, 256, nightWinTex), fog: false });
  m.wall = vc({ map: T(512, 512, (g, w, h) => PT.stone(g, w, h, { base: '#8a7a68' })) }); m.hay = vc({ map: T(256, 256, (g, w, h) => PT.hay(g, w, h, {})) }); m.iron = vc({ emissive: 0x06060a });
  m.panel = vc({ map: T(512, 512, (g, w, h) => PT.planks(g, w, h, { base: '#5a2a22', n: 6, seed: 23 })) }); m.floor = vc({ map: T(512, 512, (g, w, h) => PT.planks(g, w, h, { base: '#6a4a30', n: 10, seed: 31 })) });
  m.cloth = vc({ emissive: 0x0a0806 }); m.mash = vc({ emissive: 0x3a3010 }); m.lampGlass = C.lampGlass;
  return m; }

// ---------------------------------------------------------------- shared props
function tree(K, x, z, s, R, kind = 'poplar') {
  if (kind === 'poplar') { K.beam(M.bark, [x, -0.1, z], [x, 1.0 * s, z], 0.1 * s, 0x5a4a3a, true, 6); K.put(M.leaf, sph(1, 10, 8), x, 2.6 * s, z, 0, R() * 6, 0, 0.55 * s, 2.0 * s, 0.55 * s, [0x2f5a3e, 0x3a6a46, 0x2a4e38][(R() * 3) | 0]); return; }
  K.beam(M.bark, [x, -0.1, z], [x, 1.8 * s, z], 0.13 * s, 0x6a5040, true, 6); for (let i = 0; i < 5; i++) { const a = R() * TAU, rr = (0.4 + R() * 0.5) * s; K.put(M.leaf, lumpGeo(i + Math.round(x * 3 + z), 1, 0.3), x + Math.cos(a) * rr * 0.8, (2.2 + R() * 1.0) * s, z + Math.sin(a) * rr * 0.8, 0, R() * 6, 0, 1.0 * s, 0.9 * s, 1.0 * s, [0x4a7a3a, 0x3a6a32, 0x5a8a44][i % 3]); } }
// one potato (3D lump)
function spud(K, x, y, z, r, R, c = 0xc8964e) { K.put(M.spud, lumpGeo(((R() * 9) | 0) + 20, 1, 0.18), x, y, z, R() * 3, R() * 6, R() * 3, r * 1.3, r * 0.9, r, c); }
// a potato plant: a leafy clump with a few white / lilac flowers
function plant(K, x, z, s, R) { for (let i = 0; i < 3; i++) { const a = R() * TAU, d = 0.06 * s; K.put(M.leaf, lumpGeo(30 + i, 1, 0.3), x + Math.cos(a) * d, 0.3 * s + i * 0.04, z + Math.sin(a) * d, 0, R() * 6, 0, 0.2 * s, 0.17 * s, 0.2 * s, [0x3a7a32, 0x4a8a3a, 0x2e6a2c][i]); }
  for (let i = 0; i < 3; i++) if (R() < 0.75) { const a = R() * TAU; K.put(M.flower, sph(0.035 * s, 6, 4), x + Math.cos(a) * 0.12 * s, 0.5 * s, z + Math.sin(a) * 0.12 * s, 0, 0, 0, 1, 1, 1, R() < 0.5 ? 0xf8f4f0 : 0xc8a0e8); } }
function lantern(K, x, y, z) { K.box(M.iron, x - 0.09, x + 0.09, y - 0.14, y + 0.14, z - 0.09, z + 0.09, 0x1a1a20, 0.01); K.put(M.lampGlass, new THREE.BoxGeometry(0.13, 0.2, 0.13), x, y, z); K.put(M.iron, new THREE.ConeGeometry(0.13, 0.1, 4), x, y + 0.19, z, 0, Math.PI / 4, 0, 1, 1, 1, 0x1a1a20); }
function candle(root, K, x, y, z, flames, s = 1) { K.put(M.plaster, cyl(0.018 * s, 0.018 * s, 0.16 * s, 8), x, y + 0.08 * s, z, 0, 0, 0, 1, 1, 1, 0xf6f0e0); const f = nond(mesh(root, plane(0.05 * s, 0.1 * s), M.flame, x, y + 0.2 * s, z, 0, 0, 0, false)); f.renderOrder = 7; flames.push(f); }

// ================================================================= FIELD
function buildField(root) { const R = PT.rng(1756), K = new Kit();
  const gr = mesh(root, planeUV(400, 400, 400 / 6, 400 / 6), M.grass, 0, 0, -150, -Math.PI / 2, 0, 0, false); gr.receiveShadow = true;
  const so = mesh(root, planeUV(14, 13, 14 / 3, 13 / 3), M.soilG, 0, 0.008, -7.1, -Math.PI / 2, 0, 0, false); so.receiveShadow = true;
  for (let z = -1.3; z > -13.4; z -= 0.8) { K.box(M.soil, -6.6, 6.6, 0, 0.2, z - 0.24, z + 0.24, 0x6a4a30, 0.09); for (let x = -6.3; x <= 6.3; x += 0.5 + R() * 0.12) plant(K, x, z, 0.9 + R() * 0.35, R); }
  // rail fence: back + sides + front (gap in the middle of the front for the gate)
  const post = (x, z) => K.beam(M.wood, [x, 0, z], [x, 1.05, z], 0.07, 0x6a4a2e, true, 5), rail = (a, b) => { for (const y of [0.5, 0.92]) K.beam(M.wood, [a[0], y, a[1]], [b[0], y, b[1]], 0.045, 0x7a5636); };
  for (let x = -7; x <= 7; x += 1.4) post(x, -13.8); rail([-7, -13.8], [7, -13.8]);
  for (const s of [-1, 1]) { for (let z = -13.8; z <= -0.6; z += 1.3) post(s * 7, z); rail([s * 7, -13.8], [s * 7, -0.6]); }
  for (const x of [-7, -5.6, -4.2, -2.8, -1.4, 1.4, 2.8, 4.2, 5.6, 7]) post(x, -0.6); rail([-7, -0.6], [-1.4, -0.6]); rail([1.4, -0.6], [7, -0.6]);
  // sign post (board planes added below), lantern posts
  K.beam(M.wood, [-2.3, 0, -0.35], [-2.3, 1.8, -0.35], 0.06, 0x5a3e28, true, 6);
  for (const x of [-4.4, 4.4]) { K.beam(M.wood, [x, 0, -0.3], [x, 2.0, -0.3], 0.05, 0x3a2a20, true, 6); K.beam(M.wood, [x, 1.95, -0.3], [x + 0.3 * Math.sign(-x), 1.95, -0.3], 0.03, 0x3a2a20); lantern(K, x + 0.3 * Math.sign(-x), 1.75, -0.3); }
  // sacks and a potato pile by the sentry box
  for (const [x, z, r] of [[3.0, 0.5, 0.26], [3.5, 0.2, 0.22], [2.7, 0.0, 0.2]]) K.put(M.sack, lumpGeo(7, 1, 0.15), x, r * 0.9, z, 0, R() * 3, 0, r, r * 1.2, r, 0xffffff);
  for (let i = 0; i < 26; i++) { const a = R() * TAU, d = R() * 0.45; spud(K, 3.7 + Math.cos(a) * d, 0.05 + (0.45 - d) * 0.35, 0.8 + Math.sin(a) * d * 0.6, 0.06, R); }
  // trees (poplars + round trees) around the field
  for (let i = 0; i < 30; i++) { const x = (R() - 0.5) * 70, z = -16 - R() * 34; tree(K, x, z, 1.2 + R() * 1.2, R, R() < 0.6 ? 'poplar' : 'round'); }
  for (const [x, z] of [[-10, -3], [-11.5, -7], [10.5, -4], [12, -8.5], [-13, 2], [13, 1.5]]) tree(K, x, z, 1.5, R, 'poplar');
  K.build(root);
  // place dressing: Prussia (chevron sentry box) / Paris (slate-blue hut)
  const pr = new THREE.Group(), fr = new THREE.Group(); root.add(pr); root.add(fr);
  const box = (g, mat, roofC) => { const K2 = new Kit(); K2.box(mat, 1.35, 2.25, 0, 2.2, -0.2, 0.6, 0xffffff, 0.03); K2.box(M.iron, 1.45, 2.15, 0.1, 1.9, 0.6, 0.62, 0x101014, 0.01); K2.put(M.wood, new THREE.ConeGeometry(0.72, 0.5, 4), 1.8, 2.45, 0.2, 0, Math.PI / 4, 0, 1, 1, 1, roofC); K2.build(g); };
  box(pr, M.chevP, 0x16141a); box(fr, M.chevF, 0x2a3a6a);
  mesh(pr, plane(1.3, 0.6), M.signP, -2.3, 1.5, -0.29, 0, 0, 0.03, false); mesh(fr, plane(1.3, 0.6), M.signF, -2.3, 1.5, -0.29, 0, 0, -0.03, false);
  // backdrops (curved card): four looks, swapped by mood
  const back = []; for (let i = -1; i <= 1; i++) { const a = i * 0.55; back.push(mesh(root, plane(520, 260), M.bkPD, Math.sin(a) * 300, 70, -300 * Math.cos(a), 0, -a, 0, false)); }
  const lg = [-4.1, 4.1].map((x) => glowAt(root, [x, 1.75, -0.2], 1.6, '#ffc060', 0.6));
  const fire = motes(root, 50, [-6, 6, 0.3, 1.6, -10, -0.5], 31, 0.014);
  return { pr, fr, back, lg, fire };
}

// ================================================================= VILLAGE
function house(K, x, z, w, d, h, ry, R, col) { K.at(x, 0, z, ry, () => {
  K.box(M.plaster, -w / 2, w / 2, 0, h, -d / 2, d / 2, col, 0.02);
  for (const xx of [-w / 2, -w / 6, w / 6, w / 2]) K.box(M.wood, xx - 0.06, xx + 0.06, 0, h, d / 2, d / 2 + 0.04, 0x4a2e1e, 0.01);
  for (const y of [0.05, h * 0.48, h - 0.06]) K.box(M.wood, -w / 2, w / 2, y - 0.06, y + 0.06, d / 2, d / 2 + 0.04, 0x4a2e1e, 0.01);
  K.beam(M.wood, [-w / 2, h * 0.48, d / 2 + 0.03], [-w / 6, h, d / 2 + 0.03], 0.08, 0x4a2e1e); K.beam(M.wood, [w / 2, h * 0.48, d / 2 + 0.03], [w / 6, h, d / 2 + 0.03], 0.08, 0x4a2e1e);
  for (const s of [-1, 1]) K.put(M.roof, new THREE.BoxGeometry(w + 0.5, 0.14, d * 0.62), 0, h + d * 0.24, s * d * 0.25, -s * 0.85, 0, 0, 1, 1, 1, 0xffffff);
  K.box(M.plaster, -w / 2 + 0.05, w / 2 - 0.05, h, h + 0.9, -0.02, 0.02, col, 0.01);
  for (const xx of [-w / 3, w / 3]) { K.box(M.iron, xx - 0.22, xx + 0.22, h * 0.62, h * 0.86, d / 2, d / 2 + 0.05, 0x22283a, 0.01); K.box(M.wood, xx - 0.36, xx - 0.24, h * 0.6, h * 0.88, d / 2, d / 2 + 0.07, 0x3a6a4a, 0.01); K.box(M.wood, xx + 0.24, xx + 0.36, h * 0.6, h * 0.88, d / 2, d / 2 + 0.07, 0x3a6a4a, 0.01); }
  K.box(M.wood, -0.3, 0.3, 0, h * 0.4, d / 2, d / 2 + 0.06, 0x5a3424, 0.01); K.box(M.stone, w * 0.25, w * 0.25 + 0.2, h + 0.4, h + 1.3, -0.3, -0.1, 0x8a7a70, 0.02); }); }
function buildVillage(root) { const R = PT.rng(1748), K = new Kit();
  const gr = mesh(root, planeUV(80, 80, 80 / 1.5, 80 / 1.5), M.cobble, 0, 0, -10, -Math.PI / 2, 0, 0, false); gr.receiveShadow = true;
  const cols = [0xf2e6c8, 0xf0d8b8, 0xe8e0d0, 0xf4dcc0, 0xe8d8b0];
  for (let i = 0; i < 5; i++) house(K, -5.6 + i * 2.8, -6.2, 2.6, 2.4, 2.6 + (i % 2) * 0.5, 0, R, cols[i]);
  house(K, -7.6, -2.0, 2.6, 2.4, 2.8, Math.PI / 2, R, cols[1]); house(K, 7.6, -2.4, 2.6, 2.4, 3.0, -Math.PI / 2, R, cols[3]);
  // market cart heaped with potatoes
  K.box(M.wood, -0.4, 1.6, 0.5, 0.62, -2.0, -1.0, 0x8a6040, 0.02); for (const s of [-1, 1]) K.box(M.wood, -0.4, 1.6, 0.62, 0.9, s > 0 ? -1.04 : -2.0, s > 0 ? -1.0 : -1.96, 0x7a5434, 0.01);
  for (const [x, z] of [[-0.1, -2.05], [-0.1, -0.95]]) K.put(M.wood, new THREE.TorusGeometry(0.42, 0.05, 6, 18), x + 0.6, 0.42, z, 0, 0, 0, 1, 1, 1, 0x5a3a24);
  K.beam(M.wood, [1.6, 0.56, -1.5], [2.8, 0.3, -1.5], 0.05, 0x7a5434);
  for (let i = 0; i < 70; i++) { const x = -0.3 + R() * 1.8, z = -1.9 + R() * 0.8, hgt = 0.65 + 0.3 * Math.sin((x + 0.3) / 1.8 * Math.PI) * Math.sin((z + 1.9) / 0.8 * Math.PI); spud(K, x, hgt, z, 0.08, R); }
  // notice board (left), barrels, crates, a well (right)
  for (const x of [-2.6, -1.4]) K.beam(M.wood, [x, 0, -2.8], [x, 2.1, -2.8], 0.06, 0x4a3020, true, 6); K.box(M.wood, -2.75, -1.25, 0.95, 2.05, -2.86, -2.8, 0x6a4a30, 0.02); K.put(M.roof, new THREE.BoxGeometry(1.8, 0.08, 0.4), -2.0, 2.12, -2.72, 0.3, 0, 0, 1, 1, 1, 0xffffff);
  for (const [x, z] of [[2.6, -2.8], [3.1, -2.5], [-3.6, -1.2]]) K.put(M.wood, cyl(0.28, 0.25, 0.7, 14), x, 0.35, z, 0, 0, 0, 1, 1, 1, 0x8a5a34);
  for (const [x, z] of [[2.2, -0.8], [2.4, -0.4]]) K.box(M.wood, x - 0.25, x + 0.25, 0, 0.42, z - 0.22, z + 0.22, 0x9a7048, 0.02);
  K.put(M.stone, cyl(0.7, 0.75, 0.7, 20, true), 4.4, 0.35, -4.0, 0, 0, 0, 1, 1, 1, 0x9a9088); for (const s of [-1, 1]) K.beam(M.wood, [4.4 + s * 0.6, 0.7, -4.0], [4.4 + s * 0.6, 1.9, -4.0], 0.05, 0x4a3020); K.put(M.roof, new THREE.BoxGeometry(1.6, 0.08, 1.0), 4.4, 2.0, -4.0, 0, 0, 0, 1, 1, 1, 0xffffff);
  // bunting across the square
  for (let i = 0; i < 16; i++) { const t = i / 15, x = -5 + 10 * t, y = 3.4 - 0.5 * Math.sin(Math.PI * t); K.put(M.flower, new THREE.ConeGeometry(0.1, 0.22, 3), x, y - 0.12, -3.6, Math.PI, 0, 0, 1, 1, 1, [0xd84a3a, 0xf0c040, 0x3a7ad8][i % 3]); }
  for (let i = 0; i < 10; i++) tree(K, -14 + i * 3.2, -12 - R() * 4, 1.6, R, 'round');
  K.build(root);
  const notice = mesh(root, plane(0.66, 0.92), M.notice, -2.0, 1.5, -2.78, 0, 0, 0.02, false); notice.visible = false;
  const dust = motes(root, 60, [-4, 4, 0.5, 3, -4, 1], 41, 0.01);
  const shafts = [shaftAt(root, [-1.5, 2.6, -3], 1.6, 5.0, 0.3, 0.45, 0.12, 0xfff0d0)];
  return { notice, dust, shafts };
}

// ================================================================= PALACE
function buildPalace(root) { const R = PT.rng(1740), K = new Kit(), X = 6, ZB = -4, HT = 4.6;
  mesh(root, planeUV(2 * X, 10, 2 * X / 4 * 4, 10 / 4 * 4), M.marble, 0, 0.001, 1, -Math.PI / 2, 0, 0, false).receiveShadow = true;
  K.box(M.gilt, -X, X, HT, HT + 0.2, ZB, 6, 0xf4ecd8, 0.01);
  const wp = mesh(root, planeUV(2 * X, HT, 3, 1), M.rococo, 0, HT / 2, ZB + 0.01, 0, 0, 0, false); wp.receiveShadow = true;
  for (const s of [-1, 1]) { const wl = mesh(root, planeUV(10, HT, 2.5, 1), M.rococo, s * X, HT / 2, 1, 0, -s * Math.PI / 2, 0, false); wl.receiveShadow = true; }
  // tall windows (day sky) with drapes, pilasters between
  for (const x of [-3.4, 0, 3.4]) { mesh(root, plane(1.4, 2.8), M.dayWin, x, 2.1, ZB + 0.02, 0, 0, 0, false); K.box(M.gilt, x - 0.78, x + 0.78, 0.66, 0.74, ZB, ZB + 0.12, 0xf4ecd8, 0.02); K.box(M.gilt, x - 0.78, x + 0.78, 3.5, 3.6, ZB, ZB + 0.12, 0xe0c060, 0.02);
    for (const xx of [x - 0.72, x, x + 0.72]) K.box(M.gilt, xx - 0.04, xx + 0.04, 0.7, 3.5, ZB, ZB + 0.08, 0xf4ecd8, 0.01); K.box(M.gilt, x - 0.74, x + 0.74, 2.05, 2.11, ZB, ZB + 0.06, 0xf4ecd8, 0.01);
    for (const s of [-1, 1]) K.box(M.green, x + s * 0.95 - 0.2, x + s * 0.95 + 0.2, 0.2, 3.8, ZB + 0.05, ZB + 0.3, 0xffffff, 0.08); }
  for (const x of [-5.1, -1.7, 1.7, 5.1]) K.box(M.gilt, x - 0.16, x + 0.16, 0, HT, ZB, ZB + 0.14, 0xe8c868, 0.03);
  // desk with papers, inkwell + quill, a potato on a red cushion; chair
  K.box(M.wood, -1.3, 1.1, 0.78, 0.86, -2.2, -1.3, 0x7a4a2a, 0.03); for (const [x, z] of [[-1.2, -2.1], [1.0, -2.1], [-1.2, -1.4], [1.0, -1.4]]) K.beam(M.gilt, [x, 0, z], [x, 0.78, z], 0.04, 0xd8b050, true, 6);
  K.box(M.paper, -0.9, -0.4, 0.86, 0.87, -1.95, -1.55, 0xf4eee0, 0.002); K.box(M.paper, -0.8, -0.3, 0.87, 0.88, -1.9, -1.5, 0xfaf4e6, 0.002);
  K.put(M.iron, cyl(0.05, 0.06, 0.08, 10), 0.6, 0.9, -1.9, 0, 0, 0, 1, 1, 1, 0x1a1a2a); K.beam(M.paper, [0.6, 0.92, -1.9], [0.72, 1.18, -1.98], 0.012, 0xf8f8f8);
  K.box(M.velvet, -0.05, 0.4, 0.86, 0.94, -1.9, -1.55, 0xffffff, 0.04); spud(K, 0.17, 1.0, -1.72, 0.1, R, 0xd8a058);
  // paintings on the side walls, a chandelier
  for (const s of [-1, 1]) { K.cb(M.gilt, 0.08, 1.0, 1.4, s * (X - 0.05), 2.4, -1.0, 0xd8b050, 0, 0, 0, 0.02); mesh(root, plane(1.2, 0.8), s < 0 ? M.paintA : M.paintB, s * (X - 0.1), 2.4, -1.0, 0, -s * Math.PI / 2, 0, false); }
  K.beam(M.gilt, [0, HT, -0.5], [0, HT - 0.7, -0.5], 0.015, 0xd8b050); K.put(M.gilt, new THREE.TorusGeometry(0.5, 0.03, 6, 20), 0, HT - 0.75, -0.5, Math.PI / 2, 0, 0, 1, 1, 1, 0xd8b050);
  const flames = []; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; candle(root, K, Math.cos(a) * 0.5, HT - 0.78, -0.5 + Math.sin(a) * 0.5, flames, 0.8); }
  K.build(root);
  const shafts = [-3.4, 0, 3.4].map((x) => shaftAt(root, [x * 0.9, 1.6, ZB + 1.4], 1.4, 4.4, 0, 0.35, 0.16, 0xfff0d0));
  const glows = [glowAt(root, [0, HT - 0.6, -0.5], 2.4, '#ffe0a0', 0.4)]; const dust = motes(root, 70, [-3, 3, 0.6, 3.6, -3.5, 1], 51, 0.009);
  return { shafts, glows, flames, dust };
}

// ================================================================= CELL
function buildCell(root) { const R = PT.rng(1757), K = new Kit(), X = 2.4, ZB = -2.4, HT = 3.2;
  K.box(M.stone, -X, X, -0.1, 0, ZB, 3, 0x8a8480, 0.01); K.box(M.wall, -X, X, HT, HT + 0.2, ZB, 3, 0x6a6460, 0.01);
  const bw = mesh(root, planeUV(2 * X, HT, 5, 3.4), M.wall, 0, HT / 2, ZB, 0, 0, 0, false); bw.receiveShadow = true;
  for (const s of [-1, 1]) { const w = mesh(root, planeUV(5.4, HT, 5.6, 3.4), M.wall, s * X, HT / 2, 0.3, 0, -s * Math.PI / 2, 0, false); w.receiveShadow = true; }
  // barred window high on the back wall, moonlit
  mesh(root, plane(0.9, 0.7), M.nightWin, 0.6, 2.35, ZB + 0.01, 0, 0, 0, false); K.box(M.stone, 0.1, 1.1, 1.95, 2.0, ZB, ZB + 0.18, 0x9a9490, 0.01);
  for (let x = 0.24; x < 1.0; x += 0.18) K.beam(M.iron, [x, 2.0, ZB + 0.06], [x, 2.7, ZB + 0.06], 0.022, 0x1a1a20, true, 6); K.beam(M.iron, [0.15, 2.35, ZB + 0.06], [1.05, 2.35, ZB + 0.06], 0.018, 0x1a1a20);
  // straw, bench, crate with a bowl of potatoes, candle
  mesh(root, planeUV(2.6, 1.6, 2, 1.2), M.hay, -0.6, 0.012, -1.2, -Math.PI / 2, 0, 0.2, false); for (let i = 0; i < 40; i++) { const x = -1.7 + R() * 2.2, z = -1.9 + R() * 1.3, a = R() * TAU; K.beam(M.hay, [x, 0.015, z], [x + Math.cos(a) * 0.18, 0.02, z + Math.sin(a) * 0.18], 0.006, 0xd8b860); }
  K.box(M.wood, -2.3, -1.2, 0.42, 0.5, -2.2, -1.6, 0x6a4a30, 0.02); for (const x of [-2.2, -1.3]) K.box(M.wood, x - 0.04, x + 0.04, 0, 0.42, -2.1, -1.7, 0x4a3020, 0.01);
  K.box(M.wood, 0.9, 1.5, 0, 0.5, -1.4, -0.9, 0x7a5434, 0.02); K.put(M.wood, cyl(0.17, 0.11, 0.09, 14, true), 1.2, 0.545, -1.15, 0, 0, 0, 1, 1, 1, 0x8a6a4a);
  for (let i = 0; i < 5; i++) spud(K, 1.2 + (R() - 0.5) * 0.18, 0.59 + i * 0.012, -1.15 + (R() - 0.5) * 0.16, 0.055, R, 0xd8a868);
  const flames = []; candle(root, K, 1.42, 0.5, -1.0, flames, 1.0);
  // cell door bars on the right wall
  for (let z = -1.0; z <= 0.8; z += 0.22) K.beam(M.iron, [X - 0.05, 0, z], [X - 0.05, 2.3, z], 0.025, 0x1a1a20, true, 6); for (const y of [0.4, 1.3, 2.25]) K.beam(M.iron, [X - 0.05, y, -1.05], [X - 0.05, y, 0.85], 0.022, 0x1a1a20);
  K.build(root);
  const shaft = shaftAt(root, [0.2, 1.2, ZB + 1.0], 0.9, 3.0, 0.2, -0.45, 0.24, 0xa8c0ff);
  const glows = [glowAt(root, [1.42, 0.72, -0.98], 0.9, '#ffb860', 0.6)]; const dust = motes(root, 50, [-1.5, 1.5, 0.4, 2.6, -2, 0.5], 61, 0.008);
  return { shaft, glows, flames, dust };
}

// ================================================================= DINING
function buildDining(root) { const R = PT.rng(1783), K = new Kit(), X = 5, ZB = -3.6, HT = 3.6;
  K.box(M.floor, -X, X, -0.1, 0, ZB, 4, 0xffffff, 0.01); K.box(M.gilt, -X, X, HT, HT + 0.2, ZB, 4, 0x3a2018, 0.01);
  const bw = mesh(root, planeUV(2 * X, HT, 2, 1), M.panel, 0, HT / 2, ZB + 0.01, 0, 0, 0, false); bw.receiveShadow = true;
  for (const s of [-1, 1]) { const w = mesh(root, planeUV(7.6, HT, 1.6, 1), M.panel, s * X, HT / 2, 0.2, 0, -s * Math.PI / 2, 0, false); w.receiveShadow = true; }
  K.box(M.gilt, -X, X, 1.0, 1.06, ZB, ZB + 0.06, 0xc8a048, 0.01); K.box(M.gilt, -X, X, HT - 0.3, HT - 0.24, ZB, ZB + 0.06, 0xc8a048, 0.01);
  // night window with red drapes, paintings
  mesh(root, plane(1.3, 1.9), M.nightWin, 0, 2.05, ZB + 0.02, 0, 0, 0, false); K.box(M.gilt, -0.72, 0.72, 1.06, 1.12, ZB, ZB + 0.1, 0xc8a048, 0.01); K.box(M.gilt, -0.72, 0.72, 3.0, 3.06, ZB, ZB + 0.1, 0xc8a048, 0.01);
  for (const s of [-1, 1]) K.box(M.velvet, s * 0.95 - 0.25, s * 0.95 + 0.25, 0.3, 3.3, ZB + 0.05, ZB + 0.3, 0xffffff, 0.08);
  for (const x of [-3, 3]) { K.box(M.gilt, x - 0.7, x + 0.7, 1.6, 2.7, ZB, ZB + 0.06, 0xc8a048, 0.02); mesh(root, plane(1.24, 0.94), x < 0 ? M.paintA : M.paintB, x, 2.15, ZB + 0.07, 0, 0, 0, false); }
  // the table: cloth, legs, chairs behind
  K.box(M.cloth, -3.2, 3.2, 0.74, 0.8, -2.0, -0.8, 0xb8b0a4, 0.03); K.box(M.cloth, -3.25, 3.25, 0.5, 0.78, -0.82, -0.78, 0xa8a094, 0.005); for (const [x, z] of [[-3.0, -1.9], [3.0, -1.9], [-3.0, -0.9], [3.0, -0.9]]) K.box(M.wood, x - 0.05, x + 0.05, 0, 0.74, z - 0.05, z + 0.05, 0x4a2a1a, 0.01);
  for (let x = -2.6; x <= 2.6; x += 1.3) { K.box(M.velvet, x - 0.24, x + 0.24, 0.44, 0.52, -2.6, -2.15, 0xffffff, 0.04); K.box(M.gilt, x - 0.24, x + 0.24, 0.52, 1.35, -2.64, -2.58, 0xc8a048, 0.03); }
  // place settings + potato dishes: roast potatoes on platters, mash domes, a big tureen
  for (let x = -2.6; x <= 2.6; x += 1.3) { K.put(M.cloth, cyl(0.17, 0.15, 0.02, 18), x, 0.81, -1.05, 0, 0, 0, 1, 1, 1, 0xfaf8f2); K.put(M.cloth, cyl(0.17, 0.15, 0.02, 18), x, 0.81, -1.75, 0, 0, 0, 1, 1, 1, 0xfaf8f2); K.put(M.gilt, cyl(0.03, 0.02, 0.12, 8), x + 0.24, 0.87, -1.05, 0, 0, 0, 1, 1, 1, 0xe8f0f4); }
  for (const [x, z] of [[-1.95, -1.4], [0.65, -1.4], [1.95, -1.42]]) { K.put(M.cloth, cyl(0.3, 0.26, 0.03, 20), x, 0.82, z, 0, 0, 0, 1, 1, 1, 0xf2f0ea); for (let i = 0; i < 9; i++) spud(K, x + (R() - 0.5) * 0.36, 0.88 + (i > 6 ? 0.05 : 0), z + (R() - 0.5) * 0.24, 0.06, R, 0xe8b058); }
  for (const [x, z] of [[-0.65, -1.4], [2.7, -1.35]]) { K.put(M.cloth, cyl(0.24, 0.2, 0.04, 18), x, 0.82, z, 0, 0, 0, 1, 1, 1, 0xf2f0ea); K.put(M.mash, sph(0.18, 14, 8), x, 0.84, z, 0, 0, 0, 1, 0.7, 1, 0xf8ecc0); }
  K.put(M.cloth, sph(0.22, 16, 10), -2.75, 0.94, -1.5, 0, 0, 0, 1, 0.8, 1, 0xf4f2ee); K.put(M.gilt, cyl(0.1, 0.12, 0.05, 12), -2.75, 0.82, -1.5, 0, 0, 0, 1, 1, 1, 0xd8b050);
  // vases of potato flowers
  for (const x of [-2.6, 2.6]) { K.put(M.cloth, cyl(0.06, 0.09, 0.24, 12), x, 0.92, -1.45, 0, 0, 0, 1, 1, 1, 0x3a6ab0); for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.06 + (i % 3) * 0.04, top = [x + Math.cos(a) * r, 1.22 + (i % 3) * 0.06, -1.45 + Math.sin(a) * r]; K.beam(M.leaf, [x, 1.0, -1.45], top, 0.008, 0x3a7a32); K.put(M.flower, sph(0.035, 6, 4), ...top, 0, 0, 0, 1, 1, 1, i % 2 ? 0xf8f4f0 : 0xc8a0e8); } }
  // candelabras
  const flames = []; for (const x of [-2.0, 0.0, 2.0]) { K.beam(M.gilt, [x, 0.8, -1.42], [x, 1.12, -1.42], 0.025, 0xd8b050, true, 8); K.beam(M.gilt, [x - 0.18, 1.12, -1.42], [x + 0.18, 1.12, -1.42], 0.015, 0xd8b050); for (const d of [-0.18, 0, 0.18]) candle(root, K, x + d, 1.12, -1.42, flames, 0.9); }
  K.build(root);
  const glows = [-2, 0, 2].map((x) => glowAt(root, [x, 1.32, -1.38], 1.5, '#ffc060', 0.5)); const dust = motes(root, 40, [-3, 3, 0.9, 2.8, -2.4, 0], 71, 0.008);
  return { glows, flames, dust };
}

// ================================================================= lights, grades, API
const SET_LIGHT = {
  fieldNight: { top: '#050a24', hor: '#2a3a80', fog: '#121a44', fogN: 30, fogF: 300, sky: '#5a70d0', ground: '#1a2030', hemiI: 0.74, fillCol: '#5a70e0', fillI: 0.5, sunCol: '#b0c4ff', sunI: 2.4, az: -35, el: 38, disc: '#000000', clouds: false, stars: 0, cardTint: '#e8ecff', fxTint: '#ffffff', shafts: 0 },
  fieldDay: { top: '#3a7ad8', hor: '#d8e8f6', fog: '#d8e4f0', fogN: 40, fogF: 380, sky: '#a8c0f0', ground: '#5a6a48', hemiI: 0.78, fillCol: '#7d93e6', fillI: 0.36, sunCol: '#ffecc8', sunI: 3.8, az: 35, el: 40, disc: '#fffbe8', discSize: 0.002, clouds: true, stars: 0, cardTint: '#ffffff', fxTint: '#ffffff', shafts: 0 },
  parisDay: { top: '#4a6ad0', hor: '#ffd8a8', fog: '#f0d0b0', fogN: 30, fogF: 320, sky: '#9a90d8', ground: '#5a4a40', hemiI: 0.86, fillCol: '#7078d8', fillI: 0.34, sunCol: '#ffc080', sunI: 3.6, az: 50, el: 20, disc: '#fff0c8', discSize: 0.004, clouds: true, stars: 0, cardTint: '#fff2e4', fxTint: '#fff6ea', shafts: 0.4 },
  parisNight: { top: '#060a26', hor: '#30307a', fog: '#141844', fogN: 30, fogF: 300, sky: '#6a6ad0', ground: '#1a1a30', hemiI: 0.72, fillCol: '#6a60e0', fillI: 0.5, sunCol: '#b8c0ff', sunI: 2.3, az: 30, el: 36, disc: '#000000', clouds: false, stars: 0, cardTint: '#ece8ff', fxTint: '#ffffff', shafts: 0 },
  village: { top: '#3a7ad8', hor: '#f0e8d8', fog: '#e8e0d8', fogN: 30, fogF: 200, sky: '#a8c0f0', ground: '#6a5a48', hemiI: 0.8, fillCol: '#7d93e6', fillI: 0.36, sunCol: '#fff0d0', sunI: 3.6, az: -40, el: 38, disc: '#fffbe8', discSize: 0.002, clouds: true, stars: 0, cardTint: '#ffffff', fxTint: '#ffffff', shafts: 0 },
  palace: { top: '#000000', hor: '#3a3a34', fog: '#3a3a34', fogN: 12, fogF: 50, sky: '#fff4e0', ground: '#4a4038', hemiI: 0.88, fillCol: '#8a90c8', fillI: 0.34, sunCol: '#fff0d0', sunI: 3.0, az: -20, el: 34, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff6ec', fxTint: '#ffffff', shafts: 0 },
  cell: { top: '#000000', hor: '#0a1030', fog: '#0a1030', fogN: 6, fogF: 26, sky: '#7a8ad8', ground: '#2a2a3a', hemiI: 0.66, fillCol: '#5a70e0', fillI: 0.46, sunCol: '#a8b8ff', sunI: 1.8, az: 20, el: 45, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#e8ecff', fxTint: '#ffffff', shafts: 0 },
  dining: { top: '#000000', hor: '#2a1810', fog: '#2a1810', fogN: 8, fogF: 40, sky: '#ffd8a0', ground: '#3a2418', hemiI: 0.78, fillCol: '#7068c0', fillI: 0.34, sunCol: '#ffd090', sunI: 1.8, az: -30, el: 40, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff0e0', fxTint: '#ffffff', shafts: 0 },
};
// premium look: deep shadows (tiny lift), strong S-curve, rich saturation, warm/cool split tones, no milky haze
const SET_GRADE = {
  fieldNight: { look: 'night', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.18, con: 1.34, sat: 1.24, lift: [0.006, 0.008, 0.022], tS: ['#1a2a8a', 0.26], tH: ['#ffd090', 0.12], bloom: [0.5, 0.66], hal: [0.32, '#ffa050'], vig: [0.4, 0.42, '#04061a'] } },
  fieldDay: { look: 'day', over: { satS: 0.95, satH: 0.92, piv: 0.4, lift: [0.01, 0.008, 0.016], exp: 1.01, con: 1.30, sat: 1.28, tS: ['#3a4a8a', 0.14], tH: ['#ffe8c8', 0.05], bloom: [0.4, 0.84], vig: [0.24, 0.5, '#3a3a5a'] } },
  parisDay: { look: 'golden', over: { satS: 0.92, satH: 0.92, piv: 0.4, lift: [0.01, 0.008, 0.016], exp: 1.04, con: 1.3, sat: 1.18, tS: ['#3a3a8a', 0.18], tH: ['#ffc890', 0.1], bloom: [0.42, 0.78], hal: [0.24, '#ffa860'], vig: [0.3, 0.48, '#1e1a3a'] } },
  parisNight: { look: 'night', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.18, con: 1.34, sat: 1.22, lift: [0.007, 0.007, 0.022], tS: ['#2a1a8a', 0.26], tH: ['#ffc890', 0.12], bloom: [0.5, 0.66], hal: [0.3, '#ff9a50'], vig: [0.4, 0.42, '#06041a'] } },
  village: { look: 'day', over: { satS: 0.95, satH: 0.92, piv: 0.4, lift: [0.01, 0.008, 0.014], exp: 1.02, con: 1.30, sat: 1.26, tS: ['#3a3a7a', 0.14], tH: ['#ffe0b8', 0.07], bloom: [0.4, 0.82], vig: [0.26, 0.5, '#2a2a4a'] } },
  palace: { look: 'office', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.08, con: 1.32, sat: 1.22, lift: [0.012, 0.01, 0.014], tS: ['#2a3a5a', 0.16], tH: ['#ffe0a8', 0.08], bloom: [0.44, 0.76], hal: [0.24, '#ffc070'], vig: [0.3, 0.48, '#1a1a24'] } },
  cell: { look: 'night', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.2, con: 1.34, sat: 1.2, lift: [0.007, 0.009, 0.024], tS: ['#1a2a8a', 0.28], tH: ['#ffc080', 0.14], bloom: [0.52, 0.64], hal: [0.34, '#ff9a40'], vig: [0.5, 0.38, '#04040e'] } },
  dining: { look: 'office', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.12, con: 1.34, sat: 1.24, lift: [0.014, 0.008, 0.012], tS: ['#3a1a5a', 0.2], tH: ['#ffc880', 0.12], bloom: [0.5, 0.7], hal: [0.32, '#ffa040'], vig: [0.4, 0.44, '#1a0806'] } },
};

export function buildPT(ctx) {
  initDoh(ctx); ({ THREE, PT } = H); M = materials();
  const ST = { mood: 'fieldNight', lan: 1, place: 'prussia' };
  let fd, vg, pl, cl, dn;
  const API = makeAPI(ctx, { prefix: 'pt_', origin: PT_ORIGIN, groupOf: GROUP_OF, light: SET_LIGHT, grade: SET_GRADE,
    base: { fieldNight: 'day', fieldDay: 'day', parisDay: 'day', parisNight: 'day', village: 'day', palace: 'office', cell: 'office', dining: 'office' },
    practicals: (name, F, W3) => { const fl = 1 + 0.06 * Math.sin(F * 0.7) + 0.04 * Math.sin(F * 1.9);
      if (name === 'fieldNight' || name === 'parisNight') return [{ p: W3('field', [-4.1, 1.75, 0.2]), col: '#ffb860', I: 5.0 * ST.lan * fl, d: 7 }, { p: W3('field', [4.1, 1.75, 0.2]), col: '#ffb860', I: 5.0 * ST.lan * fl, d: 7 }, { p: W3('field', [0, 3.5, 4]), col: '#8aa0ff', I: 2.2, d: 12 }];
      if (name === 'village') return [{ p: W3('village', [0, 3, 2]), col: '#fff0d8', I: 1.4, d: 10 }];
      if (name === 'palace') return [{ p: W3('palace', [0, 3.6, -0.5]), col: '#ffe0a0', I: 3.2 * fl, d: 7 }, { p: W3('palace', [0, 2.2, -3.2]), col: '#fff4e0', I: 2.6, d: 8 }, { p: W3('palace', [2.5, 2.4, 2]), col: '#ffd8a8', I: 1.8, d: 8 }];
      if (name === 'cell') return [{ p: W3('cell', [1.42, 0.8, -0.9]), col: '#ffa850', I: 4.5 * fl, d: 4.5 }, { p: W3('cell', [0.6, 2.3, -1.6]), col: '#8aa0ff', I: 3.0, d: 6 }, { p: W3('cell', [-1.4, 1.6, 1.4]), col: '#6a78d0', I: 1.2, d: 6 }];
      if (name === 'dining') return [{ p: W3('dining', [-2, 1.6, -1.0]), col: '#ffb860', I: 2.4 * fl, d: 5 }, { p: W3('dining', [0, 1.6, -1.0]), col: '#ffc070', I: 2.4 * fl, d: 5 }, { p: W3('dining', [1.0, 2.2, 1.5]), col: '#9aa0ff', I: 1.6, d: 7 }];
      return []; },
    tick: (f, cur) => {
      if (cur === 'field' && fd) { const night = ST.mood === 'fieldNight' || ST.mood === 'parisNight', pr = ST.place === 'prussia';
        fd.back.forEach((m) => (m.material = pr ? (night ? M.bkPN : M.bkPD) : (night ? M.bkFN : M.bkFD))); fd.pr.visible = pr; fd.fr.visible = !pr;
        fd.lg.forEach((g, i) => (g.material.opacity = night ? 0.62 * ST.lan * (0.92 + 0.08 * Math.sin(f * 0.8 + i)) : 0)); fd.fire.visible = night; if (night) tickMotes(fd.fire, f, 0.25); }
      if (cur === 'village' && vg) tickMotes(vg.dust, f, 0.3);
      if (cur === 'palace' && pl) { tickMotes(pl.dust, f, 0.3); pl.flames.forEach((m, i) => m.scale.set(1, 0.9 + 0.12 * Math.sin(f * 0.9 + i), 1)); }
      if (cur === 'cell' && cl) { tickMotes(cl.dust, f, 0.25); cl.flames.forEach((m) => m.scale.set(1, 0.88 + 0.14 * Math.sin(f * 0.8), 1)); cl.glows[0].material.opacity = 0.55 + 0.06 * Math.sin(f * 0.8); }
      if (cur === 'dining' && dn) { tickMotes(dn.dust, f, 0.25); dn.flames.forEach((m, i) => m.scale.set(1, 0.88 + 0.14 * Math.sin(f * 0.8 + i * 1.7), 1)); dn.glows.forEach((g, i) => (g.material.opacity = 0.46 + 0.05 * Math.sin(f * 0.7 + i))); } },
    glows: {},
    mood: (name) => { ST.mood = name; if (name === 'parisDay' || name === 'parisNight') ST.place = 'paris'; else if (name === 'fieldDay' || name === 'fieldNight') ST.place = 'prussia'; },
    apply: (v) => { if (v.notice != null) API.setNotice(v.notice); if (v.lan != null) API.setLanterns(v.lan); } });
  fd = buildField(API.groups.field); vg = buildVillage(API.groups.village); pl = buildPalace(API.groups.palace); cl = buildCell(API.groups.cell); dn = buildDining(API.groups.dining);
  API.parts = { fd, vg, pl, cl, dn };
  API.setNotice = (k) => { vg.notice.visible = k > 0.5; };
  API.setLanterns = (k) => { ST.lan = clamp01(k); };
  API.glows = { field: fd.lg, village: [], palace: [...pl.glows, ...pl.flames], cell: [...cl.glows, ...cl.flames], dining: [...dn.glows, ...dn.flames] };
  API.face = () => { const cam = H.CAM; if (!cam) return; for (const g of API.glows[API.cur] || []) g.quaternion.copy(cam.quaternion); };
  const V = API.V;
  API.views = [
    V('fieldNight', [0.4, 1.3, 5.2], [0, 0.9, -2], 46, 1.0, [0, 0.9, 0]),          // 0 hook: guarded field at night
    V('fieldDay', [-1.5, 1.8, 6.5], [0.5, 0.8, -4], 48, 0.9, [0, 0.8, -1]),          // 1 prussian field by day
    V('parisDay', [1.5, 1.6, 6.0], [-0.5, 1.0, -4], 48, 0.9, [0, 0.8, -1]),          // 2 paris field by day
    V('parisNight', [0.5, 1.4, 5.5], [0, 1.0, -3], 46, 0.9, [0, 0.9, -1]),           // 3 paris field at night
    V('village', [0.6, 1.6, 4.2], [0, 1.1, -3], 50, 1.1, [0.5, 0.9, -1.5], { notice: 1 }), // 4 village square
    V('palace', [0.4, 1.6, 3.2], [0, 1.3, -3], 50, 1.1, [0, 1.0, -1.7]),           // 5 palace hall
    V('cell', [-0.4, 1.4, 2.4], [0.6, 1.0, -2], 52, 1.4, [0.6, 0.6, -1]),           // 6 cell
    V('dining', [0.2, 1.6, 2.8], [0, 0.9, -1.6], 50, 1.2, [0, 0.9, -1.4]),          // 7 dinner
  ];
  API.setNotice(0); API.setLanterns(1); API.tick(0);
  return API;
}
