// mb_sets.js [MB-sets]: sets for "This little girl got mailed" (Parcel Post, Idaho, Feb 1914). Our own stylization, no logos.
//   town    : a snowy 1914 prairie main street (false-front wooden shops, a brick POST OFFICE with a PARCEL POST banner), boardwalks, and at
//             the east end a depot platform with a little steam train: locomotive, tender and a RAILWAY POST OFFICE car. Rolling snowy
//             hills + far blue mountains. Moods 'townDay', 'townGold' (late light for the hook / loop).            origin (-218000,0,0)
//   office  : the post office lobby: service counter with brass grilles, a wall of brass PO boxes, a platform parcel scale, wall calendar
//             (setCal), the PARCEL POST REGULATIONS book on the counter, a notice board (setBan shows the "NO PEOPLE" notice). Moods
//             'office', 'officeBan'.                                                                                (-218000,0,1600)
//   railcar : inside the railway mail car: pigeonhole sorting cases, sack rack, sorting table, stool, pot-belly stove, oil lamps, windows
//             with the prairie scrolling past (setScroll). A shipping crate for the "No box" gag. Mood 'railcar'.  (-220500,0,0)
//   line    : the mail train running across the prairie toward Lewiston (setTrain x), mile posts, the grandparents' white house
//             with a porch near the line, a LEWISTON depot board. Moods 'lineDay', 'lineGold'.                  (-220500,0,1600)
// Each set: local frame, camera side +z. Test flag ?mbview=N (main.js).
import { H, TAU, clamp01, sm, SERIF, SANS, cyl, sph, plane, planeUV, mesh, nond, txt, glowAt, shaftAt, motes, tickMotes, makeAPI, initDoh } from './doh_kit.js';
import { Kit } from './world.js';

export const MB_ORIGIN = { town: [-218000, 0, 0], office: [-218000, 0, 1600], railcar: [-220500, 0, 0], line: [-220500, 0, 1600] };
const GROUP_OF = { townDay: 'town', townGold: 'town', office: 'office', officeBan: 'office', railcar: 'railcar', lineDay: 'line', lineGold: 'line' };
// the parked train at the depot (town local): RPO car spans x 40..52, its door at x 46 faces +z
export const DEPOT = { track: -1.2, plat: 0.55, car: [40, 52], door: 46 };
let THREE, PT, M;

// ---------------------------------------------------------------- painters
function signTex(lines, o = {}) { return (g, w, h) => { g.fillStyle = o.bg || '#2a1a14'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.9 + 0.12 * PT.fbm(u, v, 6, 2, 3, 7)); g.strokeStyle = o.rim || '#d8b060'; g.lineWidth = h * 0.06; g.strokeRect(h * 0.05, h * 0.05, w - h * 0.1, h - h * 0.1);
  lines.forEach((s, i) => txt(g, s, w / 2, h * (lines.length === 1 ? 0.54 : (0.5 - 0.17 * (lines.length - 1)) + i * 0.34), w * 0.84, h * (lines.length === 1 ? 0.5 : 0.28), { col: (o.cols || [])[i] || o.col || '#f2e2b8', font: o.font || SERIF })); }; }
function snowTex(g, w, h) { g.fillStyle = '#e8eef8'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.9 + 0.12 * PT.fbm(u, v, 5, 5, 4, 3)); const R = PT.rng(4);
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${R() < 0.5 ? '150,170,210' : '255,255,255'},${0.15 + R() * 0.3})`; g.beginPath(); g.ellipse(R() * w, R() * h, 3 + R() * 14, 1 + R() * 3, 0, 0, TAU); g.fill(); } }
function streetTex(g, w, h) { snowTex(g, w, h); const R = PT.rng(8); for (const y0 of [0.3, 0.42, 0.58, 0.7]) { g.strokeStyle = 'rgba(120,96,80,0.55)'; g.lineWidth = h * 0.03; g.beginPath(); g.moveTo(0, h * y0); for (let x = 0; x <= w; x += 16) g.lineTo(x, h * y0 + (R() - 0.5) * 4); g.stroke(); }
  g.fillStyle = 'rgba(130,100,80,0.3)'; for (let i = 0; i < 120; i++) g.fillRect(R() * w, h * (0.3 + R() * 0.42), 2 + R() * 4, 2 + R() * 3); }
// a wooden false front: clapboard, two windows, door, cornice + a big sign board
function frontTex(o) { return (g, w, h) => { PT.siding(g, w, h, { base: o.wood, seed: o.seed });
  const sy = h * 0.08, sh = h * 0.2; g.fillStyle = '#1e1416'; g.fillRect(w * 0.06, sy - 6, w * 0.88, sh + 12); g.fillStyle = o.board || '#f2e6c8'; g.fillRect(w * 0.08, sy, w * 0.84, sh);
  txt(g, o.sign, w / 2, sy + sh * 0.55, w * 0.78, sh * 0.62, { col: o.ink || '#6a1a14', font: SERIF });
  for (const x of [0.1, 0.62]) { const X = w * x, Y = h * 0.52, ww = w * 0.28, hh = h * 0.34; g.fillStyle = '#2a2026'; g.fillRect(X - 6, Y - 6, ww + 12, hh + 12); const gr = g.createLinearGradient(X, Y, X + ww, Y + hh); gr.addColorStop(0, '#f6c878'); gr.addColorStop(1, '#a8602a'); g.fillStyle = gr; g.fillRect(X, Y, ww, hh);
    g.fillStyle = 'rgba(255,255,255,0.3)'; g.beginPath(); g.moveTo(X + ww * 0.1, Y); g.lineTo(X + ww * 0.35, Y); g.lineTo(X, Y + hh * 0.5); g.lineTo(X, Y + hh * 0.2); g.fill(); g.fillStyle = '#2a2026'; g.fillRect(X + ww / 2 - 3, Y, 6, hh); g.fillRect(X, Y + hh * 0.5 - 3, ww, 6);
    g.fillStyle = 'rgba(255,255,255,0.85)'; g.fillRect(X - 6, Y + hh + 4, ww + 12, h * 0.02); }
  g.fillStyle = '#3a2418'; g.fillRect(w * 0.42, h * 0.5, w * 0.16, h * 0.5); g.fillStyle = '#d8b060'; g.beginPath(); g.arc(w * 0.55, h * 0.76, 5, 0, TAU); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.92)'; g.fillRect(0, 0, w, h * 0.025); for (let x = 0; x < w; x += 18) { g.beginPath(); g.arc(x + 9, h * 0.025, 9, 0, Math.PI); g.fill(); } }; }
function poFrontTex(g, w, h) { PT.brick(g, w, h, { base: '#9a4a34', rows: 34, cols: 8, seed: 31 });
  g.fillStyle = '#e8dcc4'; g.fillRect(0, h * 0.06, w, h * 0.2); g.fillStyle = '#1e2a48'; g.fillRect(w * 0.06, h * 0.08, w * 0.88, h * 0.16); txt(g, 'POST OFFICE', w / 2, h * 0.165, w * 0.8, h * 0.1, { col: '#f4e2a8', font: SERIF });
  g.fillStyle = '#c8323c'; g.fillRect(w * 0.08, h * 0.3, w * 0.84, h * 0.1); txt(g, 'PARCEL POST HERE', w / 2, h * 0.352, w * 0.78, h * 0.065, { col: '#fff4dc', font: SANS });
  for (const x of [0.08, 0.66]) { const X = w * x, Y = h * 0.48, ww = w * 0.26, hh = h * 0.3; g.fillStyle = '#e8dcc4'; g.fillRect(X - 8, Y - 8, ww + 16, hh + 16); const gr = g.createLinearGradient(X, Y, X, Y + hh); gr.addColorStop(0, '#ffd890'); gr.addColorStop(1, '#b86a2a'); g.fillStyle = gr; g.fillRect(X, Y, ww, hh);
    g.fillStyle = '#e8dcc4'; for (let k = 1; k < 3; k++) g.fillRect(X + ww * k / 3 - 2, Y, 4, hh); g.fillRect(X, Y + hh / 2 - 2, ww, 4); g.fillStyle = 'rgba(255,255,255,0.9)'; g.fillRect(X - 8, Y + hh + 8, ww + 16, h * 0.02); }
  g.fillStyle = '#e8dcc4'; g.fillRect(w * 0.38, h * 0.46, w * 0.24, h * 0.54); g.fillStyle = '#2a3a5a'; g.fillRect(w * 0.41, h * 0.5, w * 0.18, h * 0.5); g.fillStyle = '#ffd890'; g.fillRect(w * 0.43, h * 0.53, w * 0.14, h * 0.14);
  g.fillStyle = 'rgba(255,255,255,0.92)'; g.fillRect(0, 0, w, h * 0.03); }
function depotTex(g, w, h) { PT.siding(g, w, h, { base: '#d8b86a', seed: 44 }); g.fillStyle = '#5a2a1a'; g.fillRect(w * 0.06, h * 0.12, w * 0.88, h * 0.18); txt(g, 'GRANGEVILLE', w / 2, h * 0.215, w * 0.8, h * 0.13, { col: '#f6e6b8', font: SERIF });
  for (const x of [0.1, 0.7]) { g.fillStyle = '#3a2a22'; g.fillRect(w * x, h * 0.45, w * 0.2, h * 0.3); g.fillStyle = '#ffd890'; g.fillRect(w * x + 6, h * 0.45 + 6, w * 0.2 - 12, h * 0.3 - 12); }
  g.fillStyle = '#5a2a1a'; g.fillRect(w * 0.42, h * 0.42, w * 0.16, h * 0.58); g.fillStyle = '#f2e2b8'; g.fillRect(w * 0.36, h * 0.34, w * 0.28, h * 0.06); txt(g, 'TICKETS', w / 2, h * 0.372, w * 0.26, h * 0.045, { col: '#5a2a1a', font: SANS }); }
// railway post office car side: dark green, gold lettering, windows, a sliding door
function rpoTex(g, w, h) { g.fillStyle = '#1e4a36'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.88 + 0.16 * PT.fbm(u, v, 6, 3, 3, 12)); g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 2; for (let x = 0; x < w; x += 14) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  g.fillStyle = '#d8b048'; g.fillRect(0, h * 0.06, w, h * 0.02); g.fillRect(0, h * 0.92, w, h * 0.02);
  txt(g, 'U.S. MAIL', w * 0.26, h * 0.3, w * 0.36, h * 0.17, { col: '#f2d270', font: SERIF, shadow: 'rgba(0,0,0,0.5)' }); txt(g, 'RAILWAY POST OFFICE', w * 0.26, h * 0.5, w * 0.4, h * 0.08, { col: '#f2d270', font: SERIF });
  for (const x of [0.62, 0.86]) { g.fillStyle = '#d8b048'; g.fillRect(w * x - 4, h * 0.18 - 4, w * 0.08 + 8, h * 0.24 + 8); g.fillStyle = '#ffd890'; g.fillRect(w * x, h * 0.18, w * 0.08, h * 0.24); g.fillStyle = '#1e4a36'; g.fillRect(w * x + w * 0.04 - 2, h * 0.18, 4, h * 0.24); }
  g.fillStyle = '#16382a'; g.fillRect(w * 0.46, h * 0.14, w * 0.1, h * 0.78); g.strokeStyle = '#d8b048'; g.lineWidth = 3; g.strokeRect(w * 0.46, h * 0.14, w * 0.1, h * 0.78); g.fillStyle = '#d8b048'; g.fillRect(w * 0.47, h * 0.52, w * 0.02, h * 0.05);
  g.fillStyle = '#fbf3e2'; g.fillRect(w * 0.2, h * 0.64, w * 0.12, h * 0.2); g.fillStyle = '#c8323c'; g.fillRect(w * 0.215, h * 0.67, w * 0.09, h * 0.14); }
function boxDoorsTex(g, w, h) { g.fillStyle = '#4a2a18'; g.fillRect(0, 0, w, h); const n = 10, m = 8;
  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) { const x = c * w / n + 4, y = r * h / m + 4, ww = w / n - 8, hh = h / m - 8; const gr = g.createLinearGradient(x, y, x + ww, y + hh); gr.addColorStop(0, '#f2cc6a'); gr.addColorStop(1, '#9a6a24'); g.fillStyle = gr; g.fillRect(x, y, ww, hh);
    g.fillStyle = '#2a1a10'; g.fillRect(x + ww * 0.2, y + hh * 0.2, ww * 0.6, hh * 0.3); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(x + ww * 0.22, y + hh * 0.22, ww * 0.25, hh * 0.08); g.fillStyle = '#3a2a14'; g.beginPath(); g.arc(x + ww * 0.5, y + hh * 0.72, ww * 0.08, 0, TAU); g.fill();
    txt(g, String(100 + r * n + c), x + ww * 0.5, y + hh * 0.9, ww * 0.6, hh * 0.13, { col: '#3a2410', font: SANS }); } }
function pigeonTex(g, w, h) { g.fillStyle = '#7a4a2a'; g.fillRect(0, 0, w, h); const n = 8, m = 6, R = PT.rng(66);
  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) { const x = c * w / n + 5, y = r * h / m + 5, ww = w / n - 10, hh = h / m - 10; g.fillStyle = '#2a1810'; g.fillRect(x, y, ww, hh);
    const k = (R() * 5) | 0; for (let i = 0; i < k; i++) { g.fillStyle = ['#f4ecd8', '#e8dcc0', '#f8f0e0', '#d8e0f0'][i % 4]; g.fillRect(x + 4 + i * 3, y + hh * 0.25 + i * 2, ww - 8 - i * 6, hh * 0.7 - i * 2); g.fillStyle = '#c8323c'; g.fillRect(x + ww - 16 - i * 3, y + hh * 0.3 + i * 2, 8, 6); }
    g.fillStyle = '#f2e2b8'; g.fillRect(x + ww * 0.25, y + hh + 1, ww * 0.5, 7); } }
function calTex(year) { return (g, w, h) => { g.fillStyle = '#fbf6ea'; g.fillRect(0, 0, w, h); g.fillStyle = '#c8323c'; g.fillRect(0, 0, w, h * 0.3); txt(g, year[0], w / 2, h * 0.11, w * 0.8, h * 0.12, { col: '#fff4dc', font: SERIF }); txt(g, year[1], w / 2, h * 0.23, w * 0.6, h * 0.1, { col: '#fff4dc', font: SERIF });
  for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) { const d = r * 7 + c - (year[2] || 2) + 1, x = w * (0.1 + c * 0.13), y = h * (0.38 + r * 0.12); if (d < 1 || d > 31) continue; if (d === (year[3] || 1)) { g.strokeStyle = '#c8323c'; g.lineWidth = 6; g.beginPath(); g.arc(x, y, w * 0.06, 0, TAU); g.stroke(); }
    txt(g, String(d), x, y, w * 0.1, h * 0.06, { col: '#2a2030', font: SANS }); } }; }
function posterTex(g, w, h) { g.fillStyle = '#f4e6c4'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.92 + 0.1 * PT.fbm(u, v, 4, 4, 3, 9)); g.strokeStyle = '#1e2a48'; g.lineWidth = 12; g.strokeRect(12, 12, w - 24, h - 24);
  txt(g, 'PARCEL', w / 2, h * 0.14, w * 0.8, h * 0.11, { col: '#c8323c', font: SERIF }); txt(g, 'POST', w / 2, h * 0.26, w * 0.6, h * 0.11, { col: '#c8323c', font: SERIF }); txt(g, 'BEGINS JAN. 1, 1913', w / 2, h * 0.37, w * 0.84, h * 0.055, { col: '#1e2a48', font: SANS });
  g.save(); g.translate(w / 2, h * 0.64); const p = new Path2D(); p.rect(-w * 0.28, -h * 0.13, w * 0.56, h * 0.26); g.fillStyle = '#c89a62'; g.fill(p); g.lineWidth = 6; g.strokeStyle = '#3a2418'; g.stroke(p); g.strokeStyle = '#f4ecd8'; g.lineWidth = 8; g.beginPath(); g.moveTo(0, -h * 0.13); g.lineTo(0, h * 0.13); g.moveTo(-w * 0.28, 0); g.lineTo(w * 0.28, 0); g.stroke(); g.restore();
  txt(g, 'PACKAGES BY MAIL', w / 2, h * 0.88, w * 0.8, h * 0.05, { col: '#1e2a48', font: SANS }); }
function banTex(g, w, h) { g.fillStyle = '#fbf6ea'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.93 + 0.08 * PT.fbm(u, v, 4, 4, 3, 19)); g.strokeStyle = '#2a2030'; g.lineWidth = 10; g.strokeRect(14, 14, w - 28, h - 28);
  txt(g, 'NOTICE', w / 2, h * 0.13, w * 0.7, h * 0.1, { col: '#2a2030', font: SERIF }); txt(g, 'PARCEL POST', w / 2, h * 0.25, w * 0.7, h * 0.06, { col: '#2a2030', font: SANS });
  txt(g, 'NO PEOPLE', w / 2, h * 0.45, w * 0.84, h * 0.13, { col: '#c8222a', font: SANS }); txt(g, 'BY MAIL', w / 2, h * 0.6, w * 0.7, h * 0.12, { col: '#c8222a', font: SANS });
  g.fillStyle = 'rgba(60,50,60,0.5)'; for (let i = 0; i < 4; i++) g.fillRect(w * 0.16, h * (0.74 + i * 0.045), w * (0.68 - (i === 3 ? 0.3 : 0)), h * 0.014); }
function bookTex(g, w, h) { g.fillStyle = '#fbf3e0'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(w / 2 - 3, 0, 6, h); const R = PT.rng(5);
  txt(g, 'PARCEL POST', w * 0.25, h * 0.12, w * 0.4, h * 0.08, { col: '#1e2a48', font: SERIF }); txt(g, 'REGULATIONS', w * 0.25, h * 0.22, w * 0.4, h * 0.07, { col: '#1e2a48', font: SERIF });
  for (const x0 of [0.05, 0.55]) for (let i = 0; i < 9; i++) { const y = h * ((x0 < 0.5 ? 0.34 : 0.1) + i * 0.075); if (y > h * 0.92) continue; g.fillStyle = 'rgba(50,40,60,0.55)'; g.fillRect(w * x0, y, w * (0.38 - R() * 0.1), h * 0.02); }
  txt(g, 'WEIGHT LIMIT: 50 LBS', w * 0.75, h * 0.83, w * 0.4, h * 0.045, { col: '#1e2a48', font: SANS }); g.strokeStyle = '#c8323c'; g.lineWidth = 4; g.strokeRect(w * 0.55, h * 0.79, w * 0.4, h * 0.08); }
function landTex(g, w, h) { // window view: sky, far blue mountains, snowy prairie, fence posts (tiles horizontally)
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#5a94e0'); gr.addColorStop(0.45, '#cfe2f6'); gr.addColorStop(0.46, '#e8eef8'); gr.addColorStop(1, '#f4f6fa'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#7a8ac0'; g.beginPath(); g.moveTo(0, h * 0.46); for (let x = 0; x <= w; x += w / 16) g.lineTo(x, h * (0.3 + 0.12 * Math.abs(Math.sin(x / w * TAU * 3 + 1)) + 0.04 * Math.sin(x / w * TAU * 7))); g.lineTo(w, h * 0.46); g.fill();
  g.fillStyle = '#f4f8ff'; g.beginPath(); g.moveTo(0, h * 0.46); for (let x = 0; x <= w; x += w / 16) g.lineTo(x, h * (0.34 + 0.12 * Math.abs(Math.sin(x / w * TAU * 3 + 1)) + 0.04 * Math.sin(x / w * TAU * 7)) + h * 0.05); g.lineTo(w, h * 0.46); g.fill();
  g.fillStyle = '#dfe8f4'; g.beginPath(); g.moveTo(0, h * 0.56); for (let x = 0; x <= w; x += 8) g.lineTo(x, h * (0.5 + 0.04 * Math.sin(x / w * TAU * 2))); g.lineTo(w, h); g.lineTo(0, h); g.fill();
  const R = PT.rng(21); for (let i = 0; i < 9; i++) { const x = R() * w, y = h * (0.5 + R() * 0.04); g.fillStyle = '#2a4a3a'; g.beginPath(); g.moveTo(x, y - h * 0.08); g.lineTo(x - h * 0.03, y); g.lineTo(x + h * 0.03, y); g.fill(); }
  for (let x = 0; x < w; x += w / 10) { g.fillStyle = '#5a3a2a'; g.fillRect(x, h * 0.62, 6, h * 0.14); } g.strokeStyle = '#5a3a2a'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, h * 0.66); g.lineTo(w, h * 0.66); g.stroke(); }
function sackTex(g, w, h) { PT.fabric(g, w, h, { base: '#c8b088', seed: 4 }); txt(g, 'U.S. MAIL', w / 2, h * 0.5, w * 0.8, h * 0.16, { col: '#3a2418', font: SERIF }); }
function crateTex(g, w, h) { PT.planks(g, w, h, { base: '#b88a54', n: 5, seed: 71 }); g.strokeStyle = '#5a3a1e'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10); g.beginPath(); g.moveTo(5, 5); g.lineTo(w - 5, h - 5); g.stroke();
  txt(g, 'FRAGILE', w / 2, h * 0.3, w * 0.6, h * 0.12, { col: '#8a2a1a', font: SANS, rot: 0 }); }
function houseTex(g, w, h) { PT.siding(g, w, h, { base: '#f4f0e6', seed: 52 }); for (const x of [0.12, 0.66]) { const X = w * x, Y = h * 0.28, ww = w * 0.22, hh = h * 0.32; g.fillStyle = '#2a4a6a'; g.fillRect(X - 14, Y - 4, 10, hh + 8); g.fillRect(X + ww + 4, Y - 4, 10, hh + 8);
  const gr = g.createLinearGradient(X, Y, X, Y + hh); gr.addColorStop(0, '#ffe0a0'); gr.addColorStop(1, '#c8783a'); g.fillStyle = gr; g.fillRect(X, Y, ww, hh); g.fillStyle = '#f4f0e6'; g.fillRect(X + ww / 2 - 3, Y, 6, hh); g.fillRect(X, Y + hh / 2 - 3, ww, 6); }
  g.fillStyle = '#8a2a2a'; g.fillRect(w * 0.42, h * 0.5, w * 0.16, h * 0.5); g.fillStyle = '#ffd890'; g.fillRect(w * 0.45, h * 0.54, w * 0.1, h * 0.12); }

function materials() { const { toon, mkTex: T } = H, C = H.M, m = { ...C }, vc = C.vc, em = C.em;
  m.snow = toon({ map: T(512, 512, snowTex, [1 / 6, 1 / 6]), emissive: 0x0a1020, color: 0xc4d0e6 }); m.snowF = vc({ emissive: 0x141c30 }); m.street = toon({ map: T(512, 512, streetTex, [1 / 8, 1 / 3]), emissive: 0x141820 });
  m.wood = vc({ map: T(512, 512, (g, w, h) => PT.planks(g, w, h, { base: '#8a5a36', n: 8, seed: 51 })) }); m.trim = vc({ emissive: 0x161210 }); m.iron = vc({ emissive: 0x050508 }); m.steel = vc({ emissive: 0x08080c });
  m.brass = vc({ emissive: 0x3a2808 }); m.green = vc({ emissive: 0x041008 }); m.red = vc({ emissive: 0x200404 }); m.cloth = vc({ emissive: 0x18141a });
  const FR = [['#b8784a', 'MERCANTILE', '#6a1a14', 11], ['#7a8a9a', 'HOTEL', '#1e2a48', 12], ['#c89a5a', 'DRUGS', '#2a4a3a', 13], ['#8a5a4a', 'HARDWARE', '#5a2a1a', 14], ['#a8a070', 'BAKERY', '#7a2a3a', 15], ['#6a7a5a', 'SALOON', '#2a1a14', 16]];
  m.fronts = FR.map(([wd, s, ink, seed]) => em(T(512, 640, frontTex({ wood: wd, sign: s, ink, seed })), 0x1a1410));
  m.poFront = em(T(512, 640, poFrontTex), 0x1a1410); m.depot = em(T(512, 384, depotTex), 0x1a1410); m.rpo = em(T(1024, 384, rpoTex), 0x0a1a12);
  m.banner = em(T(512, 96, signTex(['PARCEL POST BEGINS JAN. 1'], { bg: '#c8323c', col: '#fff4dc', rim: '#f4e2a8', font: SANS })), 0x401010);
  m.boxes = em(T(640, 512, boxDoorsTex), 0x2a1a08); m.pigeon = em(T(512, 384, pigeonTex), 0x1a1008);
  m.cal13 = em(T(256, 320, calTex(['JANUARY', '1913', 3, 1])), 0x2a2420); m.cal14 = em(T(256, 320, calTex(['FEBRUARY', '1914', 7, 19])), 0x2a2420);
  m.poster = em(T(384, 512, posterTex), 0x2a2018); m.ban = em(T(384, 512, banTex), 0x2a2420); m.book = em(T(512, 384, bookTex), 0x2a2420);
  m.land = new THREE.MeshBasicMaterial({ map: T(1024, 256, landTex), fog: false }); m.land.map.wrapS = THREE.RepeatWrapping; m.land.map.repeat.set(1, 1); m.land.color.setScalar(0.82);
  m.sack = vc({ map: T(256, 256, sackTex) }); m.crate = em(T(256, 256, crateTex), 0x1a1208); m.house = em(T(512, 384, houseTex), 0x202020);
  m.floorW = vc({ map: T(512, 512, (g, w, h) => PT.planks(g, w, h, { base: '#a8743e', n: 10, seed: 91 })) }); m.ceil = toon({ color: 0xd8c8a8, emissive: 0x3a2c1c, side: THREE.DoubleSide }); m.plaster = vc({ emissive: 0x100c08 }); m.wainscot = vc({ map: T(512, 512, (g, w, h) => PT.planks(g, w, h, { base: '#8a5230', n: 12, seed: 93 })) });
  m.roofS = vc({ map: T(256, 256, (g, w, h) => PT.shingles(g, w, h, { base: '#5a4a5a', seed: 3 })) });
  m.winC = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xfff2d8).multiplyScalar(1.2), fog: false });
  m.sign = (lines, o) => em(T(512, 128, signTex(lines, o)), 0x302418);
  m.smoke = toon({ color: 0xf4f4f8, emissive: 0x3a3a44, transparent: true, opacity: 0.85, depthWrite: false });
  m.wheel = toon({ color: 0xa8282a, emissive: 0x200404 }); m.wheelD = toon({ color: 0x2a2a30 });
  m.pine = vc({ emissive: 0x041008 }); m.mtn = vc({ emissive: 0x1a2040 });
  return m; }

// ---------------------------------------------------------------- shared builders
function pine(K, x, z, s, snow = true) { K.beam(M.trim, [x, 0, z], [x, 1.2 * s, z], 0.12 * s, 0x4a2a1a, true, 5); for (let i = 0; i < 3; i++) { const y = (1.0 + i * 1.1) * s, r = (1.5 - i * 0.4) * s; K.put(M.pine, new THREE.ConeGeometry(r, 1.8 * s, 9), x, y + 0.6 * s, z, 0, i, 0, 1, 1, 1, 0x1e4a32);
  if (snow) K.put(M.snowF, new THREE.ConeGeometry(r * 0.72, 0.7 * s, 9), x, y + 1.25 * s, z, 0, i, 0, 1, 1, 1, 0xf0f4fc); } }
function hills(K, R, x0, x1, z0, z1, n, col = 0xeef2fa) { for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * R(), z = z0 + (z1 - z0) * R(), r = 14 + R() * 30; K.put(M.snowF, sph(1, 16, 10), x, -r * 0.82, z, 0, 0, 0, r * 1.6, r, r, col); } }
function mountains(K, R, x0, x1, z) { for (let x = x0; x < x1; x += 40 + R() * 30) { const h = 60 + R() * 70, w = 70 + R() * 60; K.put(M.mtn, new THREE.ConeGeometry(w, h, 6), x, h / 2 - 4, z + R() * 40, 0, R() * 3, 0, 1, 1, 0.6, 0x6a7ab8);
  K.put(M.snowF, new THREE.ConeGeometry(w * 0.38, h * 0.38, 6), x, h - h * 0.19 - 4, z + R() * 2, 0, R() * 3, 0, 1, 1, 0.6, 0xf4f8ff); } }
// track along x at z (local), from x0 to x1: ballast, ties, two rails
function track(K, x0, x1, z) { K.box(M.trim, x0, x1, -0.05, 0.12, z - 1.4, z + 1.4, 0x6a6058, 0.02, 4); for (let x = x0; x < x1; x += 0.62) K.box(M.wood, x, x + 0.24, 0.12, 0.22, z - 1.25, z + 1.25, 0x5a3a26, 0.01);
  for (const d of [-0.72, 0.72]) K.box(M.steel, x0, x1, 0.22, 0.34, z + d - 0.05, z + d + 0.05, 0x8a8a96, 0.01, 6); }
// the train: RPO car (local x 0..12), tender (13..17), loco (17..26) facing +x; returns { g, wheels, stack, puff }
function buildTrain(parent) { const g = new THREE.Group(); parent.add(g); const K = new Kit(), wheels = [];
  // RPO car body
  K.box(M.trim, 0, 12, 1.0, 1.25, -1.45, 1.45, 0x2a2420, 0.02); K.box(M.green, 0, 12, 1.25, 3.5, -1.4, 1.4, 0x1e4a36, 0.04, 2); K.box(M.trim, -0.15, 12.15, 3.5, 3.6, -1.55, 1.55, 0x2a2a26, 0.02);
  K.put(M.trim, cyl(1.55, 1.55, 12.3, 18, false), 6, 3.5, 0, 0, 0, Math.PI / 2, 0.25, 1, 0.94, 0x3a3a3e); K.box(M.trim, 2, 10, 3.8, 4.12, -0.75, 0.75, 0x34343a, 0.04); // clerestory
  for (const s of [-1, 1]) K.box(M.iron, s > 0 ? 12 : -0.6, s > 0 ? 12.6 : 0, 1.0, 2.8, -1.0, 1.0, 0x2a2a2a, 0.02); // end platforms
  // tender
  K.box(M.steel, 13, 17, 0.9, 2.7, -1.35, 1.35, 0x1e1e24, 0.04); K.box(M.trim, 13.2, 16.8, 2.7, 3.0, -1.2, 1.2, 0x141418, 0.06); K.put(M.trim, sph(1, 10, 6), 15, 2.9, 0, 0, 0, 0, 1.6, 0.4, 1.1, 0x101014);
  // locomotive: boiler, smokebox, stack, dome, cab, cowcatcher, headlamp
  K.put(M.steel, cyl(1.05, 1.05, 6.4, 20), 21.6, 2.1, 0, 0, 0, Math.PI / 2, 1, 1, 1, 0x1c1c22); K.put(M.steel, cyl(1.1, 1.1, 1.2, 20), 24.6, 2.1, 0, 0, 0, Math.PI / 2, 1, 1, 1, 0x2a2a30);
  K.put(M.brass, cyl(0.55, 0.55, 0.12, 20), 25.25, 2.1, 0, 0, 0, Math.PI / 2, 1, 1, 1, 0xd8b048);
  K.put(M.steel, cyl(0.55, 0.32, 1.4, 14), 24.4, 3.7, 0, 0, 0, 0, 1, 1, 1, 0x1a1a20); K.put(M.brass, sph(0.45, 14, 10), 21.8, 3.15, 0, 0, 0, 0, 1, 0.9, 1, 0xd8b048); K.put(M.brass, cyl(0.3, 0.38, 0.6, 12), 20.2, 3.3, 0, 0, 0, 0, 1, 1, 1, 0xd8b048);
  K.box(M.red, 17.0, 19.6, 1.2, 4.0, -1.35, 1.35, 0x8a1e1e, 0.04); K.box(M.trim, 16.8, 19.8, 4.0, 4.25, -1.5, 1.5, 0x1a1a1e, 0.04); for (const s of [-1, 1]) K.box(M.trim, 17.6, 19.0, 2.6, 3.5, s * 1.36 - 0.02, s * 1.36 + 0.02, 0xffd890, 0.01);
  K.box(M.trim, 17, 25.6, 0.85, 1.15, -1.3, 1.3, 0x1a1a1e, 0.02); K.put(M.red, new THREE.ConeGeometry(1.3, 1.2, 4), 26.2, 0.8, 0, 0, Math.PI / 4, -Math.PI / 2, 1, 1, 0.9, 0xa8282a);
  K.box(M.brass, 25.0, 25.7, 3.0, 3.6, -0.32, 0.32, 0xd8b048, 0.05); for (const s of [-1, 1]) K.box(M.red, 17.0, 26, 1.15, 1.22, s * 1.3 - 0.06, s * 1.3 + 0.06, 0xc8323c, 0.01);
  K.build(g);
  // headlamp lens + wheels (rotatable)
  mesh(g, plane(0.5, 0.45), M.lampGlass, 25.72, 3.3, 0, 0, Math.PI / 2, 0, false);
  const WH = [[2, 0.55], [4, 0.55], [8, 0.55], [10, 0.55], [14, 0.5], [16, 0.5], [19, 0.85], [21.4, 0.85], [23.6, 0.85], [25, 0.45]];
  for (const [x, r] of WH) for (const s of [-1, 1]) { const w = new THREE.Group(); w.position.set(x, r, s * 0.95); g.add(w); mesh(w, cyl(r, r, 0.14, 16), M.wheel, 0, 0, 0, Math.PI / 2, 0, 0, true);
    mesh(w, new THREE.BoxGeometry(r * 1.7, 0.08, 0.16), M.wheelD, 0, 0, s * 0.02, 0, 0, 0, false); wheels.push(w); }
  // RPO side cards (both sides)
  for (const s of [-1, 1]) mesh(g, plane(12, 2.25), M.rpo, 6, 2.37, s * 1.42, 0, s > 0 ? 0 : Math.PI, 0, false);
  // smoke puffs
  const PN = 12, puff = []; for (let i = 0; i < PN; i++) { const p = nond(mesh(g, sph(0.6, 10, 8), M.smoke, 24.4, 4.6, 0, 0, 0, 0, false)); p.renderOrder = -1; puff.push(p); }
  return { g, wheels, puff }; }
function tickTrain(T, x, f, speed = 0) { T.g.position.x = x; T.wheels.forEach((w) => (w.rotation.z = -x / 0.7)); T.puff.forEach((p, i) => { const ph = ((f * 0.03 + i / T.puff.length) % 1); p.position.set(24.4 - ph * (2 + speed * 18), 4.4 + ph * 3.4, Math.sin(i * 2.1) * ph * 0.8); p.scale.setScalar(0.5 + ph * 2.2); p.visible = ph > 0.04; }); }

// ================================================================= TOWN
function buildTown(root) { const R = PT.rng(1914), K = new Kit();
  mesh(root, planeUV(220, 18, 220 / 10, 1), M.street, 0, 0.002, 0, -Math.PI / 2, 0, 0, false).receiveShadow = true;
  mesh(root, planeUV(600, 400, 1, 1), M.snow, 0, -0.01, -150, -Math.PI / 2, 0, 0, false).receiveShadow = true; mesh(root, planeUV(600, 200, 1, 1), M.snow, 0, -0.01, 108, -Math.PI / 2, 0, 0, false).receiveShadow = true;
  for (const s of [-1, 1]) K.box(M.wood, -70, 24, 0, 0.18, s > 0 ? 7 : -9, s > 0 ? 9 : -7, 0xa07a54, 0.02, 2); // boardwalks
  // north row (faces +z): false fronts, the post office at x = -2
  const fronts = [], XS = []; for (let x = -68; x < -7.5; x += 7.5) XS.push([x, 7.4, 6.6 + R() * 2.4, false]); XS.push([-6.5, 9, 8.5, true]); for (let x = 2.6; x < 22; x += 7.6) XS.push([x, 7.5, 6.6 + R() * 2.4, false]);
  XS.forEach(([xx, w, ht, po], i) => {
    K.box(po ? M.trim : M.wood, xx, xx + w - 0.1, 0, ht - 1.2, -18, -9.1, po ? 0x9a4a34 : 0x9a7048, 0.03); K.box(M.trim, xx - 0.1, xx + w, ht, ht + 0.3, -9.4, -8.9, 0xe8dcc4, 0.03);
    fronts.push([xx + w / 2 - 0.05, ht, w - 0.1, po ? -1 : i]);
    K.box(M.wood, xx + 0.2, xx + w - 0.3, 2.9, 3.0, -9.1, -7.4, 0x7a5236, 0.01); for (const d of [0.4, w - 0.6]) K.beam(M.wood, [xx + d, 0.18, -7.5], [xx + d, 2.95, -7.5], 0.1, 0x7a5236); // porch roofs
    K.box(M.snowF, xx + 0.1, xx + w - 0.2, 3.0, 3.18, -9.1, -7.3, 0xf4f8ff, 0.08); });
  // south row (behind camera, faces -z)
  for (let x2 = -66; x2 < 22; x2 += 8.5) { const ht = 6 + R() * 3; K.box(M.wood, x2, x2 + 8.2, 0, ht, 9.1, 17, [0x9a7048, 0x8a6a5a, 0xb08a5a][Math.floor(R() * 3)], 0.03); K.box(M.snowF, x2 - 0.1, x2 + 8.3, ht, ht + 0.3, 9, 17.1, 0xf4f8ff, 0.1); }
  // hitching rails, barrels, lamp posts, telegraph poles
  for (let x3 = -60; x3 < 20; x3 += 14) { K.beam(M.wood, [x3, 0.9, -6.6], [x3 + 2.4, 0.9, -6.6], 0.08, 0x6a4a2a); for (const d of [0, 2.4]) K.beam(M.wood, [x3 + d, 0, -6.6], [x3 + d, 0.95, -6.6], 0.08, 0x6a4a2a); }
  for (let x3 = -64; x3 < 30; x3 += 12) { K.beam(M.trim, [x3, 0, 6.6], [x3, 7.5, 6.6], 0.12, 0x4a3426, true, 6); K.beam(M.trim, [x3 - 0.9, 7.0, 6.6], [x3 + 0.9, 7.0, 6.6], 0.08, 0x4a3426); }
  for (let x3 = -64; x3 < 18; x3 += 12) K.beam(M.iron, [x3, 7.0, 6.6], [x3 + 12, 6.85, 6.6], 0.012, 0x1a1a1e);
  // the PO flag pole
  K.beam(M.iron, [-2, 8.8, -9.2], [-2, 12.5, -9.2], 0.05, 0xd8d8e0, true, 6);
  // depot area (x 26..80): platform, track, depot building, water tower
  K.box(M.wood, 24, 78, 0, DEPOT.plat, 0.2, 4.6, 0xa88a64, 0.02, 3); K.box(M.snowF, 24, 78, DEPOT.plat, DEPOT.plat + 0.04, 3.6, 4.6, 0xf4f8ff, 0.01);
  track(K, 22, 200, DEPOT.track);
  K.box(M.wood, 28, 37, DEPOT.plat, 4.6, -7.6, -3.2, 0xd8b86a, 0.03); K.put(M.roofS, new THREE.ConeGeometry(6.8, 2.2, 4), 32.5, 5.7, -5.4, 0, Math.PI / 4, 0, 1, 1, 0.66, 0x6a4a5a); K.put(M.snowF, new THREE.ConeGeometry(6.4, 1.2, 4), 32.5, 6.3, -5.4, 0, Math.PI / 4, 0, 1, 1, 0.66, 0xf4f8ff);
  K.put(M.wood, cyl(1.6, 1.6, 3.2, 14), 72, 6.4, -5.5, 0, 0, 0, 1, 1, 1, 0x8a5a36); for (const [dx, dz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) K.beam(M.wood, [72 + dx * 1.2, 0, -5.5 + dz * 1.2], [72 + dx, 4.8, -5.5 + dz], 0.14, 0x6a4a2a); K.put(M.roofS, new THREE.ConeGeometry(1.9, 1.1, 14), 72, 8.55, -5.5, 0, 0, 0, 1, 1, 1, 0x5a4a5a);
  // luggage cart + mail sacks on the platform (sacks only, nobody in them)
  K.box(M.wood, 54, 56.4, DEPOT.plat + 0.5, DEPOT.plat + 0.62, 2.4, 3.6, 0x8a5a36, 0.01); for (const dx of [54.3, 56.1]) K.put(M.iron, new THREE.TorusGeometry(0.28, 0.05, 6, 14), dx, DEPOT.plat + 0.3, 2.35, 0, 0, 0, 1, 1, 1, 0x2a2a2a);
  for (let k = 0; k < 3; k++) K.put(M.sack, sph(0.36, 10, 8), 54.6 + k * 0.6, DEPOT.plat + 0.95, 3.0, 0.2, k, 0, 1, 1.4, 1, 0xffffff);
  // nature: hills, pines, mountains
  hills(K, R, -200, 260, -160, -40, 26); hills(K, R, -200, 260, 40, 160, 10); mountains(K, R, -300, 400, -330);
  for (let k = 0; k < 40; k++) { const px = -100 + R() * 300, pz = -26 - R() * 60; if (px > 20 && px < 85 && pz > -14) continue; pine(K, px, pz, 1.4 + R() * 1.6); }
  K.build(root, 40);
  for (const [cx, ht, w, i2] of fronts) { const m = mesh(root, plane(w, ht), i2 < 0 ? M.poFront : M.fronts[i2 % M.fronts.length], cx, ht / 2, -9.04, 0, 0, 0, false); m.receiveShadow = true; }
  mesh(root, plane(7.4, 1.1), M.banner, -2, 3.8, -7.25, 0, 0, 0, false); const flag = mesh(root, plane(1.6, 1.0), M.sign(['★ ★ ★'], { bg: '#2a3a7a', col: '#fbf3e2', rim: '#c8323c', font: SANS }), -1.15, 11.9, -9.2, 0, 0, 0, false);
  mesh(root, plane(8.6, 4.2), M.depot, 32.5, 2.85, -3.17, 0, 0, 0, false);
  const train = buildTrain(root); train.g.position.set(40, 0, DEPOT.track);
  const glows = [glowAt(root, [-2, 3.5, -6.8], 5, '#ffd890', 0.3)];
  const dust = motes(root, 120, [-30, 80, 0.3, 9, -8, 8], 61, 0.035);  // falling snow flakes
  return { train, flag, glows, dust };
}

// ================================================================= OFFICE (lobby: customers at +z, counter at z = -1.6, clerks behind)
function buildOffice(root) { const K = new Kit(), X = 6.5, ZB = -5.5, HT = 4.4;
  K.box(M.floorW, -X, X, -0.1, 0, ZB, 6, 0xffffff, 0.01); mesh(root, plane(2 * X, 11.5), M.ceil, 0, HT, 0.25, Math.PI / 2, 0, 0, false);
  K.box(M.plaster, -X, X, 0, HT, ZB - 0.2, ZB, 0xd8e0d0, 0.02); for (const s of [-1, 1]) K.box(M.plaster, s > 0 ? X : -X - 0.2, s > 0 ? X + 0.2 : -X, 0, HT, ZB, 6, 0xd8e0d0, 0.02);
  for (const s of [-1, 1]) K.box(M.wainscot, s > 0 ? X - 0.06 : -X, s > 0 ? X : -X + 0.06, 0, 1.2, ZB, 6, 0xffffff, 0.01);
  // counter + grille + clerk side wall of brass boxes
  K.box(M.wainscot, -X, X, 0, 1.12, -1.9, -1.3, 0xffffff, 0.02); K.box(M.trim, -X, X, 1.12, 1.2, -2.0, -1.2, 0x5a2e1a, 0.02);
  for (let x = -X; x < X; x += 0.12) if (Math.abs(x - 0.1) > 0.7 && Math.abs(x + 3.4) > 0.6) K.beam(M.brass, [x, 1.2, -1.55], [x, 2.4, -1.55], 0.022, 0xd8b048, true, 5);
  K.box(M.brass, -X, X, 2.4, 2.5, -1.62, -1.48, 0xd8b048, 0.02); K.box(M.trim, -X, X, 2.5, 3.0, -1.6, -1.5, 0x4a2a18, 0.02);
  K.box(M.trim, -X, X, 0, HT, ZB, ZB + 0.06, 0x4a2a18, 0.01);
  // parcel scale (customer side): platform, column, beam, weights
  K.box(M.iron, 2.6, 3.8, 0, 0.16, -0.9, 0.3, 0x2a2a30, 0.03); K.box(M.brass, 2.65, 3.75, 0.16, 0.2, -0.85, 0.25, 0xd8b048, 0.02); K.beam(M.iron, [3.2, 0.16, -0.75], [3.2, 1.8, -0.75], 0.12, 0x2a2a30); K.box(M.brass, 2.6, 3.9, 1.76, 1.86, -0.8, -0.7, 0xd8b048, 0.01); K.put(M.iron, cyl(0.1, 0.1, 0.16, 10), 3.6, 1.7, -0.75, 0, 0, 0, 1, 1, 1, 0x2a2a30);
  // stove, bench, window frames
  K.put(M.iron, cyl(0.4, 0.45, 1.1, 14), -4.6, 0.55, 5.0, 0, 0, 0, 1, 1, 1, 0x1a1a1e); K.beam(M.iron, [-4.6, 1.1, 5.0], [-4.6, HT, 5.0], 0.1, 0x1a1a1e, true, 8);
  K.box(M.wood, -X + 0.1, -X + 0.6, 0.45, 0.52, -0.6, 1.6, 0x7a4a2a, 0.02);
  for (const z of [0.2, 3.2]) K.box(M.trim, X - 0.1, X - 0.02, 1.4, 3.6, z - 0.8, z + 0.8, 0x3a2216, 0.02);
  for (const z of [-3.5, 0, 3.5]) { K.beam(M.iron, [0, HT, z], [0, HT - 0.8, z], 0.015, 0x2a2a2a); K.put(M.lampGlass, sph(0.22, 12, 8), 0, HT - 0.95, z, 0, 0, 0); }
  K.build(root);
  mesh(root, plane(2 * X - 0.4, 3.0), M.boxes, 0, 1.9, ZB + 0.08, 0, 0, 0, false);
  for (const z of [0.2, 3.2]) mesh(root, plane(1.5, 2.1), M.winC, X - 0.12, 2.5, z, 0, -Math.PI / 2, 0, false);
  const cal13 = mesh(root, plane(0.85, 1.06), M.cal13, -3.6, 2.6, -1.46, 0, 0, 0, false), cal14 = mesh(root, plane(0.85, 1.06), M.cal14, -3.6, 2.6, -1.46, 0, 0, 0, false);
  mesh(root, plane(1.1, 1.46), M.poster, -X + 0.08, 2.4, -0.2, 0, Math.PI / 2, 0, false);
  const ban = mesh(root, plane(1.1, 1.46), M.ban, -X + 0.08, 2.4, 2.0, 0, Math.PI / 2, 0, false);
  const book = mesh(root, plane(0.9, 0.62), M.book, 0.1, 1.215, -1.6, -Math.PI / 2 + 0.25, 0, 0, false);
  const shafts = [0.2, 3.2].map((z) => shaftAt(root, [X - 1.6, 1.6, z - 0.6], 1.6, 4.2, -Math.PI / 2 + 0.5, -0.5, 0.2, 0xfff4e0));
  const glows = [-3.5, 0, 3.5].map((z) => glowAt(root, [0, HT - 0.95, z], 1.3, '#ffd890', 0.45));
  const dust = motes(root, 80, [-5, 5, 0.5, 3.8, -1, 4], 71, 0.01);
  return { cal13, cal14, ban, book, shafts, glows, dust };
}

// ================================================================= RAILCAR interior (car along x, -6..6; width z -1.45..1.45; camera inside at +z)
function buildRailcar(root) { const K = new Kit(), L = 6, Wd = 1.45, HT = 2.7;
  K.box(M.floorW, -L, L, -0.1, 0, -Wd, Wd, 0xffffff, 0.01); mesh(root, plane(2 * L, 2 * Wd), M.ceil, 0, HT, 0, Math.PI / 2, 0, 0, false);
  // back wall (z = -Wd) with three windows; front wall behind camera
  const WX = [-3.6, 0, 3.6];
  K.box(M.wainscot, -L, L, 0, 1.0, -Wd - 0.05, -Wd, 0xffffff, 0.01);
  for (let k = 0; k < 4; k++) { const xa = k === 0 ? -L : WX[k - 1] + 0.7, xb = k === 3 ? L : WX[k] - 0.7; K.box(M.trim, xa, xb, 1.0, HT, -Wd - 0.05, -Wd, 0x2a4a3a, 0.01); }
  for (const x of WX) { K.box(M.trim, x - 0.7, x + 0.7, 2.0, HT, -Wd - 0.05, -Wd, 0x2a4a3a, 0.01); K.box(M.brass, x - 0.72, x + 0.72, 0.98, 1.04, -Wd, -Wd + 0.06, 0xd8b048, 0.01); }
  K.box(M.trim, -L, L, 0, HT, Wd, Wd + 0.05, 0x2a4a3a, 0.01); for (const s of [-1, 1]) K.box(M.trim, s > 0 ? L : -L - 0.05, s > 0 ? L + 0.05 : -L, 0, HT, -Wd, Wd, 0x2a4a3a, 0.01);
  // pigeonhole case on the left end, sack rack on the right, sorting table under the middle window, stool, stove, crate
  K.box(M.wood, -5.9, -4.5, 0, 2.3, -Wd + 0.02, -0.7, 0x7a4a2a, 0.02);
  K.box(M.iron, 4.0, 5.8, 1.9, 1.96, -1.3, 1.2, 0x3a3a40, 0.01); for (const z of [-1.3, 1.2]) for (const x of [4.0, 5.8]) K.beam(M.iron, [x, 0, z], [x, 1.96, z], 0.04, 0x3a3a40, true, 6);
  K.box(M.wood, -1.3, 1.3, 0.85, 0.92, -Wd + 0.02, -0.7, 0x8a5a36, 0.02); for (const x of [-1.2, 1.2]) K.beam(M.wood, [x, 0, -0.8], [x, 0.85, -0.8], 0.06, 0x6a4a2a);
  K.put(M.wood, cyl(0.24, 0.24, 0.06, 14), -3.6, 0.62, 0.6, 0, 0, 0, 1, 1, 1, 0x8a5a36); for (const a of [0, 2.1, 4.2]) K.beam(M.wood, [-3.6 + Math.cos(a) * 0.12, 0.6, 0.6 + Math.sin(a) * 0.12], [-3.6 + Math.cos(a) * 0.24, 0, 0.6 + Math.sin(a) * 0.24], 0.035, 0x6a4a2a);
  K.put(M.iron, cyl(0.3, 0.36, 0.8, 14), -2.3, 0.4, 0.9, 0, 0, 0, 1, 1, 1, 0x1a1a1e); K.beam(M.iron, [-2.3, 0.8, 0.9], [-2.3, HT, 0.9], 0.07, 0x1a1a1e, true, 8);
  for (const x of [-3, 0, 3]) K.put(M.brass, cyl(0.08, 0.12, 0.22, 10), x, HT - 0.18, 0.4, 0, 0, 0, 1, 1, 1, 0xd8b048);
  K.build(root);
  mesh(root, plane(1.38, 2.2), M.pigeon, -5.2, 1.3, -0.68, 0, 0, 0, false);
  const sacks = []; for (let k = 0; k < 4; k++) { const s = mesh(root, sph(0.32, 12, 10), M.sack, 4.3 + k * 0.45, 1.35, -0.4 + (k % 2) * 0.5, 0, k, 0, true); s.scale.set(0.7, 1.3, 0.7); sacks.push(s); }
  const crate = mesh(root, new THREE.BoxGeometry(0.8, 0.7, 0.7), M.crate, 2.6, 0.35, -0.6, 0, 0.3, 0, true);
  // the window view: a long band of landscape outside, scrolled with setScroll
  const view = mesh(root, plane(2 * L + 4, 2.4), M.land, 0, 1.8, -Wd - 1.2, 0, 0, 0, false);
  for (const x of [-3, 0, 3]) mesh(root, sph(0.1, 10, 8), M.lampGlass, x, HT - 0.32, 0.4, 0, 0, 0, false);
  const shafts = WX.map((x) => shaftAt(root, [x + 0.3, 1.3, -0.6], 1.3, 2.6, 0.15, 0.55, 0.22, 0xfff4e0));
  const glows = [-3, 0, 3].map((x) => glowAt(root, [x, HT - 0.32, 0.4], 0.9, '#ffd890', 0.5));
  const dust = motes(root, 70, [-5, 5, 0.4, 2.4, -1.2, 1.2], 73, 0.008);
  return { view, sacks, crate, shafts, glows, dust };
}

// ================================================================= LINE (open prairie, track along x at z = 0; Lewiston house at x ~ 70)
function buildLine(root) { const R = PT.rng(73), K = new Kit();
  mesh(root, planeUV(900, 600, 1, 1), M.snow, 0, -0.01, -100, -Math.PI / 2, 0, 0, false).receiveShadow = true;
  track(K, -300, 300, 0);
  hills(K, R, -300, 300, -220, -30, 30); hills(K, R, -300, 300, 30, 220, 14); mountains(K, R, -400, 500, -380);
  for (let k = 0; k < 60; k++) { const px = -280 + R() * 560, pz = (R() < 0.6 ? -1 : 1) * (8 + R() * 60); if ((px > 55 && px < 90 && pz > 0 && pz < 30) || (pz > 0 && pz < 26)) continue; pine(K, px, pz, 1.2 + R() * 1.8); }
  // fence + telegraph poles along the line
  for (let x = -300; x < 300; x += 3) K.beam(M.trim, [x, 0, -4.2], [x, 1.1, -4.2], 0.06, 0x5a3a2a); K.beam(M.trim, [-300, 0.9, -4.2], [300, 0.9, -4.2], 0.025, 0x5a3a2a);
  for (let x = -300; x < 300; x += 14) { K.beam(M.trim, [x, 0, -5.6], [x, 7, -5.6], 0.11, 0x4a3426, true, 6); K.beam(M.trim, [x - 0.8, 6.6, -5.6], [x + 0.8, 6.6, -5.6], 0.07, 0x4a3426); }
  // mile posts
  const posts = []; for (const [x, n] of [[-60, '20'], [-10, '50'], [40, '73']]) { K.beam(M.trim, [x, 0, 2.6], [x, 1.4, 2.6], 0.1, 0xf4f0e6); posts.push([x, n]); }
  // the grandparents' house (Lewiston): white, porch facing -z (toward the track), picket fence, smoke chimney
  const HX = 72, HZ = 12;
  K.box(M.trim, HX - 4, HX + 4, 0, 4.2, HZ - 2, HZ + 4, 0xf4f0e6, 0.04); K.put(M.roofS, new THREE.ConeGeometry(6.2, 2.6, 4), HX, 5.5, HZ + 1, 0, Math.PI / 4, 0, 1, 1, 0.8, 0x6a3a3a); K.put(M.snowF, new THREE.ConeGeometry(5.8, 1.4, 4), HX, 6.2, HZ + 1, 0, Math.PI / 4, 0, 1, 1, 0.8, 0xf4f8ff);
  K.box(M.wood, HX - 4, HX + 4, 0, 0.5, HZ - 4.2, HZ - 2, 0xc8a878, 0.02); K.box(M.trim, HX - 4.2, HX + 4.2, 3.0, 3.15, HZ - 4.4, HZ - 2, 0x8a3a3a, 0.02); for (const dx of [-3.8, -1, 1, 3.8]) K.beam(M.wood, [HX + dx, 0.5, HZ - 4.1], [HX + dx, 3.0, HZ - 4.1], 0.1, 0xf4f0e6, true, 6);
  K.box(M.snowF, HX - 4.2, HX + 4.2, 3.15, 3.3, HZ - 4.4, HZ - 2, 0xf4f8ff, 0.06); K.box(M.trim, HX + 2, HX + 2.8, 4.2, 7.0, HZ + 1.6, HZ + 2.4, 0x8a3a2a, 0.02);
  // Lewiston halt: little platform + board near the house
  K.box(M.wood, 62, 82, 0, 0.5, 1.6, 4.4, 0xa88a64, 0.02); K.beam(M.trim, [77, 0.5, 4], [77, 2.8, 4], 0.08, 0x3a2a20); K.beam(M.trim, [81, 0.5, 4], [81, 2.8, 4], 0.08, 0x3a2a20);
  K.build(root, 60);
  mesh(root, plane(8, 4.2), M.house, HX, 2.1, HZ - 2.03, 0, Math.PI, 0, false); mesh(root, plane(8, 4.2), M.house, HX, 2.1, HZ - 2.03 + 0.001, 0, 0, 0, false).visible = true;
  mesh(root, plane(4.2, 0.8), M.sign(['LEWISTON'], { bg: '#f2e6c8', col: '#6a1a14', rim: '#6a1a14' }), 79, 2.5, 4.05, 0, 0, 0, false);
  for (const [x, n] of posts) mesh(root, plane(0.5, 0.5), M.sign([n], { bg: '#f4f0e6', col: '#1e2a48', rim: '#1e2a48', font: SANS }), x, 1.2, 2.66, 0, 0, 0, false);
  const train = buildTrain(root); train.g.position.set(0, 0, 0);
  const chim = []; for (let i = 0; i < 6; i++) { const p = nond(mesh(root, sph(0.4, 10, 8), M.smoke, HX + 2.4, 7.2, HZ + 2, 0, 0, 0, false)); chim.push(p); }
  const glows = [glowAt(root, [HX, 2.2, HZ - 2.2], 4, '#ffd890', 0.25)];
  const dust = motes(root, 100, [-30, 30, 0.3, 8, -8, 8], 63, 0.035);
  return { train, chim, HX, HZ, glows, dust };
}

// ---------------------------------------------------------------- lights + grades
const SET_LIGHT = {
  townDay: { top: '#2a6ad8', hor: '#d8e8fa', fog: '#cfe0f4', fogN: 80, fogF: 520, sky: '#9ac0f4', ground: '#8a90a8', hemiI: 0.9, fillCol: '#6a8ae6', fillI: 0.5, sunCol: '#ffe0b0', sunI: 4.0, az: -30, el: 40, disc: '#fff6e0', discSize: 0.002, clouds: true, stars: 0, cardTint: '#ffffff', fxTint: '#ffffff', shafts: 0 },
  townGold: { top: '#3a6ad0', hor: '#ffd8b0', fog: '#f0d8c0', fogN: 70, fogF: 480, sky: '#b8b8f0', ground: '#8a8098', hemiI: 0.9, fillCol: '#6a78d8', fillI: 0.55, sunCol: '#ffc890', sunI: 4.0, az: -60, el: 16, disc: '#fff0d0', discSize: 0.003, clouds: true, stars: 0, cardTint: '#fff4ea', fxTint: '#ffffff', shafts: 0.3 },
  office: { top: '#000000', hor: '#2a2018', fog: '#2a2018', fogN: 12, fogF: 50, sky: '#ffe8c0', ground: '#6a4a30', hemiI: 1.3, fillCol: '#7a88d0', fillI: 0.55, sunCol: '#fff0d0', sunI: 3.0, az: 80, el: 28, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff4e8', fxTint: '#ffffff', shafts: 0 },
  officeBan: { top: '#000000', hor: '#1a1a28', fog: '#1a1a28', fogN: 12, fogF: 50, sky: '#d8e0ff', ground: '#3a2a28', hemiI: 0.7, fillCol: '#6a78e0', fillI: 0.5, sunCol: '#e8f0ff', sunI: 2.4, az: 80, el: 24, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#f4f0ff', fxTint: '#ffffff', shafts: 0 },
  railcar: { top: '#000000', hor: '#2a2018', fog: '#2a2018', fogN: 10, fogF: 40, sky: '#ffe8c0', ground: '#4a3020', hemiI: 0.9, fillCol: '#7a88d0', fillI: 0.4, sunCol: '#fff4e0', sunI: 2.8, az: -170, el: 30, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff4e8', fxTint: '#ffffff', shafts: 0 },
  lineDay: { top: '#2a6ad8', hor: '#d8e8fa', fog: '#cfe0f4', fogN: 90, fogF: 600, sky: '#9ac0f4', ground: '#8a90a8', hemiI: 0.9, fillCol: '#6a8ae6', fillI: 0.5, sunCol: '#ffe0b0', sunI: 4.0, az: -20, el: 30, disc: '#fff6e0', discSize: 0.002, clouds: true, stars: 0, cardTint: '#ffffff', fxTint: '#ffffff', shafts: 0 },
  lineGold: { top: '#3a62c8', hor: '#ffe4c0', fog: '#e4e0d8', fogN: 80, fogF: 520, sky: '#a8c0f0', ground: '#8a8898', hemiI: 0.95, fillCol: '#6a80d8', fillI: 0.55, sunCol: '#ffd8a8', sunI: 4.0, az: -60, el: 24, disc: '#fff0d0', discSize: 0.003, clouds: true, stars: 0, cardTint: '#fff6ec', fxTint: '#ffffff', shafts: 0.2 },
};
// premium look: deep shadows, punchy S-curve, rich colour (postal red + green against snow blue); highlights kept below clip so white snow keeps detail
const SET_GRADE = {
  townDay: { look: 'stadium', over: { satS: 0.96, satH: 0.9, piv: 0.42, exp: 1.0, con: 1.3, sat: 1.22, lift: [0.008, 0.008, 0.016], k: [0.07, 0.07, 1.3, 0.0], tS: ['#2a3a8a', 0.2], tH: ['#ffd8b0', 0.06], bloom: [0.5, 0.6], hal: [0.2, '#ff9a50'], vig: [0.32, 0.46, '#141a30'] } },
  townGold: { look: 'golden', over: { satS: 0.96, satH: 0.9, piv: 0.42, exp: 1.02, con: 1.3, sat: 1.18, lift: [0.01, 0.008, 0.016], k: [0.07, 0.07, 1.25, 0.0], tS: ['#2a2a7a', 0.22], tH: ['#ffc890', 0.1], bloom: [0.46, 0.7], hal: [0.26, '#ff9060'], vig: [0.36, 0.44, '#120c20'] } },
  office: { look: 'office', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.1, con: 1.32, sat: 1.22, lift: [0.012, 0.008, 0.014], tS: ['#2a2a6a', 0.2], tH: ['#ffd090', 0.1], bloom: [0.44, 0.76], hal: [0.26, '#ffa050'], vig: [0.36, 0.44, '#1a0c10'] } },
  officeBan: { look: 'office', over: { satS: 0.92, satH: 0.9, piv: 0.4, exp: 1.06, con: 1.36, sat: 1.06, lift: [0.008, 0.008, 0.02], tS: ['#1a2a7a', 0.26], tH: ['#e8eeff', 0.06], bloom: [0.46, 0.7], hal: [0.2, '#ff7060'], vig: [0.44, 0.4, '#0a0a1a'] } },
  railcar: { look: 'office', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.1, con: 1.32, sat: 1.22, lift: [0.012, 0.008, 0.014], tS: ['#2a2a6a', 0.2], tH: ['#ffd090', 0.1], bloom: [0.46, 0.72], hal: [0.26, '#ffa050'], vig: [0.36, 0.44, '#1a0c10'] } },
  lineDay: { look: 'stadium', over: { satS: 0.96, satH: 0.9, piv: 0.42, exp: 1.0, con: 1.3, sat: 1.22, lift: [0.008, 0.008, 0.016], k: [0.07, 0.07, 1.3, 0.0], tS: ['#2a3a8a', 0.2], tH: ['#ffd8b0', 0.06], bloom: [0.5, 0.6], hal: [0.2, '#ff9a50'], vig: [0.32, 0.46, '#141a30'] } },
  lineGold: { look: 'stadium', over: { satS: 0.96, satH: 0.9, piv: 0.42, exp: 1.0, con: 1.3, sat: 1.18, lift: [0.01, 0.008, 0.016], k: [0.07, 0.07, 1.25, 0.0], tS: ['#2a3a8a', 0.2], tH: ['#ffd8a8', 0.08], bloom: [0.48, 0.66], hal: [0.22, '#ff9a60'], vig: [0.34, 0.44, '#141a30'] } },
};

export function buildMB(ctx) {
  initDoh(ctx); ({ THREE, PT } = H); M = materials();
  const ST = { mood: 'townDay', trainX: { town: 40, line: 0 }, speed: 0 }; let tw, of, rc, ln;
  const API = makeAPI(ctx, { prefix: 'mb_', origin: MB_ORIGIN, groupOf: GROUP_OF, light: SET_LIGHT, grade: SET_GRADE,
    base: { townDay: 'day', townGold: 'day', office: 'office', officeBan: 'office', railcar: 'office', lineDay: 'day', lineGold: 'day' },
    practicals: (name, F, W3) => { const fl = 1 + 0.04 * Math.sin(F * 0.7) + 0.02 * Math.sin(F * 1.9);
      if (name === 'office' || name === 'officeBan') return [{ p: W3('office', [0, 3.3, -3.5]), col: '#ffd890', I: 3.0 * fl, d: 8 }, { p: W3('office', [0, 3.3, 0.5]), col: '#ffd890', I: 2.6 * fl, d: 8 }, { p: W3('office', [5.5, 2.5, 1.5]), col: name === 'officeBan' ? '#c8d8ff' : '#fff4e0', I: 2.6, d: 10 }, { p: W3('office', [-4, 2, 4]), col: '#8a9aff', I: 1.4, d: 8 }];
      if (name === 'railcar') return [{ p: W3('railcar', [-3, 2.3, 0.6]), col: '#ffc878', I: 2.4 * fl, d: 5 }, { p: W3('railcar', [0, 2.3, 0.6]), col: '#ffc878', I: 2.4 * fl, d: 5 }, { p: W3('railcar', [3, 2.3, 0.6]), col: '#ffc878', I: 2.2 * fl, d: 5 }, { p: W3('railcar', [0, 1.6, -1.0]), col: '#dce8ff', I: 2.0, d: 5 }];
      if (name === 'townGold' || name === 'lineGold') return [{ p: W3(GROUP_OF[name], [0, 5, 8]), col: '#ffb870', I: 1.6, d: 22 }, { p: W3(GROUP_OF[name], [10, 5, -4]), col: '#7a8aff', I: 1.4, d: 22 }];
      return [{ p: W3(GROUP_OF[name], [0, 6, 8]), col: '#ffe8c8', I: 1.0, d: 22 }]; },
    tick: (f, cur) => { const sp = ST.speed;
      if (cur === 'town' && tw) { tickMotes(tw.dust, f, 2.2); tickTrain(tw.train, ST.trainX.town, f, sp); tw.flag.rotation.y = 0.15 * Math.sin(f * 0.2); }
      if (cur === 'line' && ln) { tickMotes(ln.dust, f, 2.2); tickTrain(ln.train, ST.trainX.line, f, sp); ln.chim.forEach((p, i) => { const ph = ((f * 0.02 + i / 6) % 1); p.position.set(ln.HX + 2.4 + ph * 1.5, 7.2 + ph * 3, ln.HZ + 2); p.scale.setScalar(0.4 + ph * 1.6); }); }
      if (cur === 'office' && of) tickMotes(of.dust, f, 0.3); if (cur === 'railcar' && rc) { tickMotes(rc.dust, f, 0.3); rc.sacks.forEach((s, i) => (s.rotation.z = 0.06 * Math.sin(f * 0.15 + i))); } },
    glows: {},
    mood: (name) => { ST.mood = name; },
    apply: (v) => { if (v.train) API.setTrain(v.train[0], v.train[1], v.train[2] || 0); if (v.scroll != null) API.setScroll(v.scroll); if (v.cal) API.setCal(v.cal); if (v.ban != null) API.setBan(v.ban); } });
  tw = buildTown(API.groups.town); of = buildOffice(API.groups.office); rc = buildRailcar(API.groups.railcar); ln = buildLine(API.groups.line); API.parts = { tw, of, rc, ln };
  API.setTrain = (where, x, speed = 0) => { ST.trainX[where] = x; ST.speed = speed; };
  API.setScroll = (u) => { M.land.map.offset.x = u; };
  API.setCal = (y) => { of.cal13.visible = y === 1913; of.cal14.visible = y !== 1913; };
  API.setBan = (k) => { of.ban.visible = k > 0; of.ban.scale.setScalar(Math.max(0.001, k)); };
  API.setCrate = (vis) => { rc.crate.visible = vis; };
  API.glows = { town: tw.glows, office: of.glows, railcar: rc.glows, line: ln.glows };
  const V = API.V;
  API.views = [
    V('townDay', [-14, 1.7, 5.5], [2, 3, -8], 46, 1.0, [-2, 2.5, -8]), // 0 main street + post office
    V('townDay', [44, 1.6, 7.5], [46, 2.2, -1], 44, 1.0, [46, 2, -1], { train: ['town', 40, 0] }), // 1 platform + RPO car door
    V('townGold', [30, 3.0, 14], [55, 2.5, -2], 46, 1.0, [50, 2, -1], { train: ['town', 40, 0] }), // 2 depot wide, gold
    V('office', [0, 1.5, 4.8], [0, 1.6, -4], 50, 1.2, [0, 1.4, -1.5], { cal: 1913, ban: 0 }), // 3 office lobby
    V('officeBan', [-3.5, 1.7, 1.8], [-6.5, 2.4, 2.0], 44, 1.3, [-6.4, 2.4, 2.0], { ban: 1 }), // 4 ban notice
    V('railcar', [1.6, 1.3, 1.2], [-0.8, 1.2, -1.4], 58, 1.3, [0, 1.1, -0.8], { scroll: 0.3 }), // 5 railcar interior
    V('lineDay', [-12, 3.0, 16], [12, 2.0, 0], 46, 1.0, [8, 2, 0], { train: ['line', -4, 0.5] }), // 6 train on the prairie
    V('lineGold', [58, 1.8, 2.8], [74, 2.2, 10], 48, 1.2, [72, 1.6, 9], { train: ['line', 40, 0] }), // 7 Lewiston house
    V('townDay', [20, 90, 60], [20, 0, -10], 50, 0.0, [20, 0, -10]), // 8 overhead layout check
    V('townDay', [46, 4.5, 16], [46, 2.5, -1], 40, 0.0, [46, 2.5, -1], { train: ['town', 40, 0] }), // 9 train side check
  ];
  API.setTrain('town', 40); API.setTrain('line', 0); API.setScroll(0); API.setCal(1913); API.setBan(0); API.tick(0);
  return API;
}
