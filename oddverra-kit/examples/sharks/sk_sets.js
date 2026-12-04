// sk_sets.js [SK-sets]: sets for "Sharks are older than trees" (Oddverra short). Our own designs, no logos.
//   sea    : a Late Ordovician sea (~450 million years ago): sand and rock floor, sea lilies (crinoids), horn and honeycomb corals,
//            sponges, trilobites, straight-shelled nautiloids drifting, a bright rippling surface above, light shafts, moving caustics,
//            plankton. A pool of 3D early sharks (setSharks). Moods 'seaHook' (vivid teal), 'seaDeep' (blue), 'seaDoom' (an extinction:
//            red surface glow, falling ash).                                                                     origin (-174000,0,0)
//   shore  : the land at the same time: bare rock and tide pools, only tiny moss-like mats, barren hills, no plants taller than an
//            ankle. A signpost: FOREST -> (pointing at nothing) and TREES: COMING SOON. Mood 'shore'.            (-174000,0,800)
//   forest : the first forests (~390 million years ago): slender palm-like trees with crowns of branching twigs (Calamophyton /
//            Wattieza style), low leafless sprigs, a misty golden light. Mood 'forest'.                          (-174000,0,1600)
//   hall   : a museum "Hall of Deep Time": a long timeline wall (450 .. 0 million years ago) with lit markers (setMarks: shark,
//            tree, dinosaur, ringed planet), a generic theropod skeleton on a plinth, spotlights. Mood 'hall'.  (-176500,0,0)
//   space  : Saturn with its rings over a starfield, and a generic probe drifting by. Mood 'space'.            (-176500,0,800)
//   park   : today: a big oak in a park, a pond at its foot, a bench. Mood 'park'.                               (-176500,0,1600)
// Each set: local frame, camera side +z. Test flag ?skview=N (main.js).
import { H, TAU, clamp01, sm, SERIF, SANS, cyl, sph, plane, planeUV, mesh, nond, lumpGeo, shapeGeo, txt, glowAt, shaftAt, motes, tickMotes, makeAPI, initDoh } from './doh_kit.js';
import { Kit } from './world.js';

export const SK_ORIGIN = { sea: [-174000, 0, 0], shore: [-174000, 0, 800], forest: [-174000, 0, 1600], hall: [-176500, 0, 0], space: [-176500, 0, 800], park: [-176500, 0, 1600] };
const GROUP_OF = { seaHook: 'sea', seaDeep: 'sea', seaDoom: 'sea', shore: 'shore', forest: 'forest', hall: 'hall', space: 'space', park: 'park' };
// timeline wall (hall local): x of a date in millions of years ago
export const TL = { x0: -6.2, x1: 6.2, z: -4.0, y: 1.9, my0: 480, my1: 0 };
export const tlx = (mya) => TL.x0 + (TL.x1 - TL.x0) * (TL.my0 - mya) / (TL.my0 - TL.my1);
let THREE, PT, M;

// ---------------------------------------------------------------- painters
function signTex(lines, o = {}) { return (g, w, h) => { g.fillStyle = o.bg || '#f2e8cc'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.9 + 0.12 * PT.fbm(u, v, 6, 2, 3, 7)); g.strokeStyle = o.rim || '#3a2414'; g.lineWidth = h * 0.06; g.strokeRect(h * 0.04, h * 0.04, w - h * 0.08, h - h * 0.08);
  lines.forEach((s, i) => txt(g, s, w / 2, h * (lines.length === 1 ? 0.54 : (0.5 - 0.17 * (lines.length - 1)) + i * 0.34), w * 0.86, h * (lines.length === 1 ? 0.5 : 0.28), { col: (o.cols || [])[i] || o.col || '#3a2414', font: o.font || SANS })); }; }
function waterTopTex(o = {}) { return (g, w, h) => { const gr = g.createRadialGradient(w * 0.5, h * 0.5, 0, w * 0.5, h * 0.5, w * 0.6); gr.addColorStop(0, o.c0 || '#eafcff'); gr.addColorStop(0.5, o.c1 || '#7ad8e8'); gr.addColorStop(1, o.c2 || '#1a7a9a'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const R = PT.rng(o.seed || 5); g.strokeStyle = o.line || 'rgba(255,255,255,0.55)'; for (let i = 0; i < 260; i++) { const x = R() * w, y = R() * h, r = 8 + R() * 26; g.lineWidth = 1 + R() * 2.5; g.beginPath(); g.ellipse(x, y, r, r * 0.45, R() * 3, 0, Math.PI * (0.6 + R())); g.stroke(); } }; }
function causticTex(g, w, h) { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); const R = PT.rng(9), P = Array.from({ length: 48 }, () => [R() * w, R() * h]);
  const d = g.getImageData(0, 0, w, h), D = d.data;
  for (let y0 = 0; y0 < h; y0++) for (let x0 = 0; x0 < w; x0++) { const x = x0 + 7 * Math.sin(y0 / h * TAU * 3) + 4 * Math.sin(y0 / h * TAU * 7), y = y0 + 7 * Math.sin(x0 / w * TAU * 2) + 4 * Math.sin(x0 / w * TAU * 5); let a = 1e9, b = 1e9; for (const [px, py] of P) { for (const ox of [-w, 0, w]) for (const oy of [-h, 0, h]) { const dd = (x - px - ox) ** 2 + (y - py - oy) ** 2; if (dd < a) { b = a; a = dd; } else if (dd < b) b = dd; } }
    const e = Math.sqrt(b) - Math.sqrt(a), v = Math.max(0, 1 - e / 6) ** 2.5 * 255, i = (y0 * w + x0) * 4; D[i] = v; D[i + 1] = v; D[i + 2] = v; D[i + 3] = 255; }
  g.putImageData(d, 0, 0); }
function sandTex(o = {}) { return (g, w, h) => { g.fillStyle = o.base || '#c8b48a'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.82 + 0.3 * PT.fbm(u, v, 8, 4, 4, o.seed || 3)); const R = PT.rng(o.seed || 3);
  for (let i = 0; i < 900; i++) { g.fillStyle = R() < 0.5 ? 'rgba(255,250,230,0.35)' : 'rgba(80,60,40,0.25)'; g.fillRect(R() * w, R() * h, 2, 2); }
  g.strokeStyle = 'rgba(90,70,50,0.18)'; g.lineWidth = 3; for (let y = 0; y < h; y += 22) { g.beginPath(); for (let x = 0; x <= w; x += 16) g.lineTo(x, y + 6 * Math.sin(x / 40 + y)); g.stroke(); } }; }
function rockTex(o = {}) { return (g, w, h) => { g.fillStyle = o.base || '#6a5a50'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.7 + 0.45 * PT.fbm(u, v, 4, 4, 5, o.seed || 8) + 0.12 * PT.fbm(u, v, 24, 24, 2, (o.seed || 8) + 3)); const R = PT.rng(o.seed || 8);
  for (let i = 0; i < 1400; i++) { g.fillStyle = R() < 0.5 ? 'rgba(255,240,220,0.22)' : 'rgba(30,20,20,0.25)'; g.fillRect(R() * w, R() * h, 1 + R() * 2, 1 + R() * 2); }
  g.strokeStyle = 'rgba(30,20,20,0.3)'; g.lineWidth = 1.5; for (let i = 0; i < 14; i++) { let x = R() * w, y = R() * h; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (R() - 0.5) * 40; y += (R() - 0.5) * 40; g.lineTo(x, y); } g.stroke(); } }; }
function hillsTex(o = {}) { return (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, o.top || '#5a8ad0'); gr.addColorStop(0.72, o.hor || '#f0d8b8'); gr.addColorStop(1, o.hor || '#f0d8b8'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const ridge = (y0, amp, col, seed) => { const R2 = PT.rng(seed); g.fillStyle = col; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += w / 24) g.lineTo(x, y0 - amp * (0.4 + 0.6 * R2()) * (0.6 + 0.4 * Math.sin(x / w * 5 + seed))); g.lineTo(w, h); g.closePath(); g.fill(); };
  ridge(h * 0.7, h * 0.3, o.far || '#b89a8a', 3); ridge(h * 0.82, h * 0.2, o.mid || '#8a6a5a', 7); ridge(h * 0.94, h * 0.12, o.near || '#5a4840', 13);
  if (o.volcano) { g.fillStyle = '#6a4a48'; g.beginPath(); g.moveTo(w * 0.62, h * 0.72); g.lineTo(w * 0.7, h * 0.46); g.lineTo(w * 0.73, h * 0.46); g.lineTo(w * 0.82, h * 0.72); g.fill(); g.fillStyle = 'rgba(220,210,200,0.55)'; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(w * (0.715 + i * 0.012), h * (0.42 - i * 0.05), w * (0.012 + i * 0.006), 0, TAU); g.fill(); } } }; }
function skyStarsTex(g, w, h) { g.fillStyle = '#03040c'; g.fillRect(0, 0, w, h); const R = PT.rng(31); for (let i = 0; i < 1400; i++) { const b = R(); g.fillStyle = b > 0.97 ? '#ffe8c8' : b > 0.93 ? '#c8d8ff' : '#ffffff'; g.globalAlpha = 0.3 + 0.7 * R(); const s = b > 0.985 ? 2.6 : 1.3; g.fillRect(R() * w, R() * h, s, s); } g.globalAlpha = 1;
  for (let i = 0; i < 3; i++) { const gr = g.createRadialGradient(w * (0.2 + i * 0.3), h * (0.3 + 0.2 * i), 0, w * (0.2 + i * 0.3), h * (0.3 + 0.2 * i), w * 0.25); gr.addColorStop(0, ['rgba(90,60,160,0.28)', 'rgba(40,90,160,0.22)', 'rgba(160,60,110,0.2)'][i]); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); } }
function saturnTex(g, w, h) { const B = ['#ecdcb4', '#e0c898', '#f2e6c4', '#d8b884', '#e8d4a8', '#ceac78', '#efe0bc', '#dcc090', '#eadab0'];
  let y = 0, i = 0; const R = PT.rng(6); while (y < h) { const bh = h * (0.03 + R() * 0.08); g.fillStyle = B[i++ % B.length]; g.fillRect(0, y, w, bh + 1); y += bh; }
  PT.modulate(g, w, h, (u, v) => 0.9 + 0.12 * Math.sin(v * 80 + 3 * Math.sin(u * 12)) * PT.fbm(u, v, 3, 12, 2, 4)); }
function ringTex(g, w, h) { g.clearRect(0, 0, w, h); const cx = w / 2, cy = h / 2, R0 = w * 0.5 * 7.5 / 14.5, R1 = w * 0.5, Rr = PT.rng(12);
  for (let r = R0; r < R1; r += 1.2) { const t = (r - R0) / (R1 - R0); let a = 0.55 + 0.35 * Math.sin(t * 90 + Rr() * 0.5) * Rr(); if (t > 0.62 && t < 0.67) a *= 0.08; /* a dark division */ if (t < 0.12) a *= 0.35;
    const c = t < 0.6 ? [236, 222, 190] : [214, 196, 160]; g.strokeStyle = `rgba(${c[0]},${c[1]},${c[2]},${a})`; g.lineWidth = 1.4; g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.stroke(); } }
function timelineTex(g, w, h) { // 2048 x 512: 480 .. 0 million years ago
  const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, '#103a5a'); gr.addColorStop(0.2, '#1a5a6a'); gr.addColorStop(0.36, '#2a6a3a'); gr.addColorStop(0.55, '#6a5a2a'); gr.addColorStop(0.8, '#6a2a3a'); gr.addColorStop(1, '#3a2a5a'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  PT.modulate(g, w, h, (u, v) => 0.85 + 0.2 * PT.fbm(u, v, 8, 2, 3, 21));
  g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(0, h * 0.64, w, h * 0.36);
  txt(g, 'DEEP TIME  ·  MILLIONS OF YEARS AGO', w / 2, h * 0.1, w * 0.7, h * 0.08, { col: '#f8eed8', font: SANS });
  const X = (my) => w * (480 - my) / 480; g.strokeStyle = '#f8eed8';
  for (let my = 450; my >= 0; my -= 10) { const big = my % 50 === 0; g.lineWidth = big ? 5 : 2; g.beginPath(); g.moveTo(X(my), h * 0.64); g.lineTo(X(my), h * (big ? 0.76 : 0.7)); g.stroke(); if (big) txt(g, String(my), X(my), h * 0.86, 140, h * 0.11, { col: '#fff4dc', font: SANS }); }
  g.lineWidth = 6; g.beginPath(); g.moveTo(0, h * 0.64); g.lineTo(w, h * 0.64); g.stroke();
  for (const [a, b, n] of [[485, 444, 'ORDOVICIAN'], [444, 419, 'SILURIAN'], [419, 359, 'DEVONIAN'], [359, 299, 'CARBONIFEROUS'], [299, 252, 'PERMIAN'], [252, 201, 'TRIASSIC'], [201, 145, 'JURASSIC'], [145, 66, 'CRETACEOUS'], [66, 0, 'CENOZOIC']]) {
    const x0 = Math.max(0, X(a)), x1 = X(b); g.fillStyle = 'rgba(255,255,255,0.08)'; g.fillRect(x0 + 3, h * 0.55, x1 - x0 - 6, h * 0.08); txt(g, n, (x0 + x1) / 2, h * 0.59, (x1 - x0) * 0.9, h * 0.05, { col: 'rgba(255,244,220,0.85)', font: SANS }); } }
function iconTex(kind) { return (g, w, h) => { g.clearRect(0, 0, w, h); const c = w / 2; g.fillStyle = '#fff8e8'; g.beginPath(); g.arc(c, c, w * 0.47, 0, TAU); g.fill(); g.lineWidth = w * 0.04; g.strokeStyle = '#2b1d4a'; g.stroke(); g.fillStyle = '#2b1d4a'; g.strokeStyle = '#2b1d4a';
  if (kind === 'shark') { g.beginPath(); g.moveTo(w * 0.16, c); g.quadraticCurveTo(w * 0.45, w * 0.3, w * 0.8, c - w * 0.02); g.lineTo(w * 0.86, c - w * 0.16); g.lineTo(w * 0.82, c + w * 0.02); g.lineTo(w * 0.88, c + w * 0.14); g.lineTo(w * 0.78, c + w * 0.05); g.quadraticCurveTo(w * 0.45, c + w * 0.16, w * 0.16, c); g.fill(); g.beginPath(); g.moveTo(w * 0.44, w * 0.38); g.lineTo(w * 0.52, w * 0.2); g.lineTo(w * 0.58, w * 0.38); g.fill(); g.fillStyle = '#fff8e8'; g.beginPath(); g.arc(w * 0.26, c - w * 0.03, w * 0.025, 0, TAU); g.fill(); }
  else if (kind === 'tree') { g.fillRect(c - w * 0.035, w * 0.4, w * 0.07, w * 0.42); for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.32; g.lineWidth = w * 0.035; g.beginPath(); g.moveTo(c, w * 0.42); g.quadraticCurveTo(c + Math.cos(a) * w * 0.18, w * 0.42 + Math.sin(a) * w * 0.12, c + Math.cos(a) * w * 0.3, w * 0.42 + Math.sin(a) * w * 0.26); g.stroke(); } }
  else if (kind === 'dino') { g.beginPath(); g.moveTo(w * 0.12, w * 0.52); g.quadraticCurveTo(w * 0.4, w * 0.36, w * 0.6, w * 0.36); g.lineTo(w * 0.66, w * 0.22); g.lineTo(w * 0.86, w * 0.24); g.lineTo(w * 0.86, w * 0.32); g.lineTo(w * 0.72, w * 0.36); g.quadraticCurveTo(w * 0.7, w * 0.56, w * 0.58, w * 0.6); g.lineTo(w * 0.6, w * 0.82); g.lineTo(w * 0.52, w * 0.82); g.lineTo(w * 0.5, w * 0.62); g.lineTo(w * 0.42, w * 0.62); g.lineTo(w * 0.42, w * 0.82); g.lineTo(w * 0.34, w * 0.82); g.lineTo(w * 0.34, w * 0.6); g.quadraticCurveTo(w * 0.2, w * 0.58, w * 0.12, w * 0.52); g.fill(); }
  else { g.beginPath(); g.arc(c, c, w * 0.16, 0, TAU); g.fill(); g.lineWidth = w * 0.045; g.beginPath(); g.ellipse(c, c, w * 0.34, w * 0.1, -0.35, 0, TAU); g.stroke(); } }; }
function sharkSkinTex(o = {}) { return (g, w, h) => { // u = around the body (belly at u 0.25), v = tail (0) .. nose (1)
  const top = new THREE.Color(o.top || '#4a6a8a'), bel = new THREE.Color(o.belly || '#eef0ea'), mid = new THREE.Color(o.mid || '#7a98b0');
  for (let x = 0; x < w; x++) { const u = x / w, k = 0.5 + 0.5 * Math.cos(TAU * (u - 0.25)), s = clamp01((k - 0.42) / 0.16); const c = top.clone().lerp(mid, clamp01(k * 1.6)).lerp(bel, s); g.fillStyle = '#' + c.getHexString(); g.fillRect(x, 0, 1, h); }
  PT.modulate(g, w, h, (u, v) => 0.88 + 0.16 * PT.fbm(u, v, 16, 24, 3, o.seed || 4));
  if (o.stripes) { g.fillStyle = 'rgba(30,40,60,0.28)'; for (let i = 0; i < 7; i++) { const y = h * (0.25 + i * 0.08); g.fillRect(w * 0.55, y, w * 0.4, h * 0.025); } }
  g.strokeStyle = 'rgba(30,30,50,0.55)'; g.lineWidth = 2.4; for (const uc of [0.02, 0.48]) for (let i = 0; i < 5; i++) { const y = h * (0.7 + i * 0.018); g.beginPath(); g.moveTo(w * uc, y); g.lineTo(w * (uc + 0.05), y + 3); g.stroke(); } }; }
function denticleTex(g, w, h) { const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); gr.addColorStop(0, '#5a7a9a'); gr.addColorStop(1, '#2a3a5a'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let row = -1; row < 12; row++) for (let c = -1; c < 10; c++) { const x = c * 62 + (row % 2) * 31, y = row * 46; g.save(); g.translate(x, y); g.rotate(-0.25);
    const p = new Path2D(); p.moveTo(-26, -8); p.quadraticCurveTo(-24, -30, 0, -32); p.quadraticCurveTo(24, -30, 26, -8); p.lineTo(34, 18); p.lineTo(12, 8); p.lineTo(0, 26); p.lineTo(-12, 8); p.lineTo(-34, 18); p.closePath();
    const sg = g.createLinearGradient(0, -32, 0, 26); sg.addColorStop(0, '#c8dcec'); sg.addColorStop(1, '#6a88a8'); g.fillStyle = sg; g.fill(p); g.lineWidth = 3; g.strokeStyle = '#1a2440'; g.stroke(p);
    g.strokeStyle = 'rgba(30,40,70,0.6)'; g.lineWidth = 2.4; for (const d of [-12, 0, 12]) { g.beginPath(); g.moveTo(d * 0.8, -24); g.lineTo(d, 12); g.stroke(); } g.restore(); } }
function stripeConeTex(g, w, h) { g.fillStyle = '#e8d8c0'; g.fillRect(0, 0, w, h); g.fillStyle = '#9a4a2a'; for (let y = 0; y < h; y += 26) g.fillRect(0, y, w, 11); PT.modulate(g, w, h, (u, v) => 0.85 + 0.2 * PT.fbm(u, v, 4, 8, 3, 2)); }
function barkTex(o = {}) { return (g, w, h) => { PT.bark(g, w, h, {}); g.fillStyle = o.tint || 'rgba(60,90,40,0.25)'; g.fillRect(0, 0, w, h); }; }
function hallWallTex(g, w, h) { g.fillStyle = '#16203a'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.85 + 0.2 * PT.fbm(u, v, 5, 5, 3, 3)); g.strokeStyle = 'rgba(255,220,160,0.08)'; g.lineWidth = 3; for (let x = 0; x < w; x += w / 6) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } }

function materials() { const { toon, mkTex: T } = H, C = H.M, m = { ...C }, vc = C.vc, em = C.em;
  m.sand = toon({ map: T(512, 512, sandTex({}), [1 / 5, 1 / 5]) }); m.rock = vc({ map: T(256, 256, rockTex({})) }); m.rockSea = vc({ map: T(256, 256, rockTex({ base: '#5a6a68', seed: 3 })) });
  m.waterTop = new THREE.MeshBasicMaterial({ map: T(1024, 1024, waterTopTex({}), [1 / 30, 1 / 30]), side: THREE.DoubleSide, fog: false }); m.waterTop.color.setScalar(0.88);
  m.waterDoom = new THREE.MeshBasicMaterial({ map: T(1024, 1024, waterTopTex({ c0: '#fff0c0', c1: '#ff7a3a', c2: '#5a1a2a', line: 'rgba(255,230,180,0.5)' }), [1 / 30, 1 / 30]), side: THREE.DoubleSide, fog: false });
  const ct = T(256, 256, causticTex, [1 / 3, 1 / 3]); m.caustic = new THREE.MeshBasicMaterial({ map: ct, color: 0x9af0ff, transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending, depthWrite: false, fog: true });
  m.caustic2 = m.caustic.clone(); m.caustic2.map = ct.clone(); m.caustic2.map.needsUpdate = true; m.caustic2.map.repeat.set(1 / 4.2, 1 / 4.2);
  m.life = vc(); m.lifeGlow = vc({ emissive: 0x2a0a2a }); m.shell = toon({ map: T(128, 256, stripeConeTex), emissive: 0x1a0a04 }); m.coral = vc({ emissive: 0x1a0808 });
  m.skin = toon({ map: T(256, 256, sharkSkinTex({})), emissive: 0x0a1420 }); m.skin2 = toon({ map: T(256, 256, sharkSkinTex({ top: '#5a5a6a', mid: '#8a8a90', belly: '#f2ece0', stripes: 1, seed: 9 })), emissive: 0x0e0e14 });
  m.fin = vc({ emissive: 0x08101a }); m.dent = new THREE.MeshBasicMaterial({ map: T(512, 512, denticleTex), fog: false }); m.dent.color.setScalar(1.1); m.lensRim = new THREE.MeshBasicMaterial({ color: 0xf2e6c8, fog: false }); m.eye = toon({ color: 0x0a0a12, emissive: 0x020204 }); m.eyeHi = new THREE.MeshBasicMaterial({ color: 0xffffff, fog: true });
  m.ground = toon({ map: T(512, 512, rockTex({ base: '#7e7670', seed: 12 }), [1 / 4, 1 / 4]) }); m.moss = vc({ emissive: 0x0a1a04 }); m.wood = vc({ map: T(256, 256, (g, w, h) => PT.planks(g, w, h, { base: '#8a6040', n: 4, seed: 5 })) });
  m.seaPlane = toon({ map: T(512, 512, waterTopTex({ c0: '#8ad8f0', c1: '#2a8ab8', c2: '#1a5a8a', line: 'rgba(255,255,255,0.35)' }), [1 / 12, 1 / 12]), emissive: 0x0a2a3a, transparent: true, opacity: 0.94 });
  m.hills = new THREE.MeshBasicMaterial({ map: T(1024, 512, hillsTex({ volcano: 1 })), fog: false }); m.hills.color.setScalar(0.95);
  m.signForest = em(T(512, 160, signTex(['FOREST  →'], { bg: '#f4e6c0', col: '#2a4a2a', rim: '#3a2414' })), 0x403020); m.signForest.emissiveIntensity = 0.9;
  m.signSoon = em(T(512, 220, signTex(['TREES:', 'COMING SOON'], { bg: '#f8d860', cols: ['#3a2414', '#a8321a'], rim: '#3a2414' })), 0x403010); m.signSoon.emissiveIntensity = 0.9;
  m.forestFloor = toon({ map: T(512, 512, (g, w, h) => { PT.dirt(g, w, h, { base: '#5a4a32' }); PT.modulate(g, w, h, (u, v) => 0.8 + 0.3 * PT.fbm(u, v, 6, 6, 3, 5)); }, [1 / 4, 1 / 4]) });
  m.trunk = vc({ map: T(128, 256, barkTex({})) }); m.twig = vc({ emissive: 0x0a1404 }); m.mist = new THREE.MeshBasicMaterial({ map: T(128, 128, (g, w, h) => { const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); gr.addColorStop(0, 'rgba(255,255,255,0.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }), color: 0xffe0b0, transparent: true, opacity: 0.35, depthWrite: false, fog: false });
  m.hallFloor = toon({ map: T(512, 512, (g, w, h) => { g.fillStyle = '#2a2430'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.8 + 0.3 * PT.fbm(u, v, 4, 4, 4, 2)); g.strokeStyle = 'rgba(255,230,200,0.12)'; g.lineWidth = 2; for (let x = 0; x <= w; x += w / 4) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); g.beginPath(); g.moveTo(0, x); g.lineTo(w, x); g.stroke(); } }, [1 / 2, 1 / 2]), emissive: 0x08060c });
  m.hallWall = toon({ map: T(512, 512, hallWallTex), emissive: 0x04060c }); m.timeline = em(T(2048, 512, timelineTex), 0x606060); m.timeline.emissiveIntensity = 0.55;
  m.bone = vc({ emissive: 0x2a2010 }); m.plinth = vc({ emissive: 0x0a0a10 });
  m.icon = {}; for (const k of ['shark', 'tree', 'dino', 'rings']) m.icon[k] = new THREE.MeshBasicMaterial({ map: T(256, 256, iconTex(k)), transparent: true, fog: false });
  m.stars = new THREE.MeshBasicMaterial({ map: T(2048, 1024, skyStarsTex), side: THREE.BackSide, fog: false });
  m.saturn = toon({ map: T(512, 512, saturnTex), emissive: 0x100c06 }); m.ring = new THREE.MeshBasicMaterial({ map: T(1024, 1024, ringTex), transparent: true, side: THREE.DoubleSide, depthWrite: false, fog: false }); m.ring.color.setScalar(1.1);
  m.probe = vc({ emissive: 0x0c0c10 }); m.gold = vc({ emissive: 0x3a2808 });
  m.grass = toon({ map: T(512, 512, (g, w, h) => PT.grass(g, w, h, { base: '#5a9a3a' }), [1 / 6, 1 / 6]) }); m.bark = vc({ map: T(128, 256, (g, w, h) => PT.bark(g, w, h, {})) }); m.leaf = vc({ emissive: 0x061004 });
  m.pond = toon({ map: T(512, 512, waterTopTex({ c0: '#bff0ff', c1: '#4aa8d0', c2: '#2a6a9a', line: 'rgba(255,255,255,0.45)' }), [1 / 3, 1 / 3]), emissive: 0x0a2a3a });
  return m; }

// ---------------------------------------------------------------- shared props
// a 3D early shark, length 1 along +x (nose at +x), origin at mid-body; parts: body (with eyes, fins) and tail (wags about y)
function buildShark(kind = 0) {
  const g = new THREE.Group(), body = new THREE.Group(), tail = new THREE.Group(); g.add(body); body.add(tail);
  const P = []; for (let i = 0; i <= 28; i++) { const t = i / 28; const r = 0.115 * (t < 0.68 ? 0.22 + 0.78 * sm(0, 0.55, t) : Math.sqrt(Math.max(0, 1 - ((t - 0.68) / 0.32) ** 2))); P.push(new THREE.Vector2(Math.max(0.002, r), t - 0.5)); }
  const bg = new THREE.LatheGeometry(P, 22); bg.rotateZ(-Math.PI / 2); const bm = new THREE.Mesh(bg, kind ? M.skin2 : M.skin); bm.scale.set(1, 0.95, 0.85); bm.castShadow = true; body.add(bm);
  const fin = (pts, depth, x, y, z, rx, ry, rz, col, parent = body) => { const m = new THREE.Mesh(shapeGeo(pts, depth, 0.004), M.fin); tintFin(m, col); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = true; parent.add(m); return m; };
  const dark = kind ? 0x7a7a86 : 0x6a8aaa;
  fin([[0, 0], [0.16, 0], [0.04, 0.2]], 0.012, 0.02, 0.085, -0.006, 0, 0, 0, dark); // dorsal
  if (kind) fin([[0, 0], [0.012, 0], [0.04, 0.22], [0.03, 0.22]], 0.008, 0.02, 0.09, -0.004, 0, 0, 0, 0xe8e0d0); // fin spine (some early sharks wore one)
  fin([[0, 0], [0.09, 0], [0.02, 0.1]], 0.01, -0.22, 0.06, -0.005, 0, 0, 0, dark); // 2nd dorsal
  for (const s of [-1, 1]) fin([[0, 0], [0.12, 0], [-0.05, 0.17]], 0.01, 0.2, -0.05, s * 0.07, s * 1.2, 0, Math.PI, dark); // pectorals (down and out)
  fin([[0, 0], [0.07, 0], [-0.02, 0.07]], 0.008, -0.18, -0.07, 0, 0, 0, Math.PI, dark); // anal
  tail.position.set(-0.47, 0, 0); // heterocercal tail: big upper lobe
  fin([[0.03, 0.0], [-0.2, 0.2], [-0.16, 0.16], [-0.04, 0.0], [-0.12, -0.1], [-0.02, -0.02]], 0.012, 0, 0, -0.006, 0, 0, 0, dark, tail);
  for (const s of [-1, 1]) { const e = new THREE.Mesh(sph(0.016, 10, 8), M.eye); e.position.set(0.36, 0.03, s * 0.055); body.add(e); const hi = new THREE.Mesh(sph(0.005, 6, 4), M.eyeHi); hi.position.set(0.372, 0.04, s * 0.068); body.add(hi); }
  g.userData = { body, tail }; return g; }
const tintFin = (m, hex) => { const c = new THREE.Color(hex), a = m.geometry.attributes.position.count, arr = new Float32Array(a * 3); for (let i = 0; i < a; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; } m.geometry.setAttribute('color', new THREE.Float32BufferAttribute(arr, 3)); };
function crinoid(K, x, z, s, R, col) { const top = [x + (R() - 0.5) * 0.3 * s, (0.9 + R() * 0.7) * s, z + (R() - 0.5) * 0.2 * s]; K.beam(M.life, [x, 0, z], top, 0.018 * s, 0xc8a8a0, true, 5);
  for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + R(), L = 0.32 * s; const tip = [top[0] + Math.cos(a) * L * 0.6, top[1] + L * (0.5 + R() * 0.4), top[2] + Math.sin(a) * L * 0.6]; K.beam(M.lifeGlow, top, tip, 0.016 * s, col, true, 4);
    for (let j = 1; j <= 3; j++) { const t = j / 4, p = [top[0] + (tip[0] - top[0]) * t, top[1] + (tip[1] - top[1]) * t, top[2] + (tip[2] - top[2]) * t]; K.beam(M.lifeGlow, p, [p[0] + Math.cos(a + 0.9) * 0.08 * s, p[1] + 0.05 * s, p[2] + Math.sin(a + 0.9) * 0.08 * s], 0.008 * s, col, true, 3); K.beam(M.lifeGlow, p, [p[0] + Math.cos(a - 0.9) * 0.08 * s, p[1] + 0.05 * s, p[2] + Math.sin(a - 0.9) * 0.08 * s], 0.008 * s, col, true, 3); } }
  K.put(M.lifeGlow, sph(0.06 * s, 8, 6), ...top, 0, 0, 0, 1, 0.8, 1, col); }
function trilobite(K, x, z, ry, s) { K.put(M.life, sph(0.1, 12, 8), x, 0.025 * s, z, 0, ry, 0, 1.6 * s, 0.35 * s, 1.0 * s, 0x8a6a4a); for (let i = -3; i <= 3; i++) K.put(M.life, cyl(0.012, 0.012, 0.2, 5), x + Math.cos(ry) * i * 0.035 * s, 0.05 * s, z - Math.sin(ry) * i * 0.035 * s, Math.PI / 2, ry + Math.PI / 2, 0, s, s * (1 - Math.abs(i) * 0.1), s, 0x6a4a32);
  K.put(M.life, sph(0.06, 10, 6), x + Math.cos(ry) * 0.15 * s, 0.03 * s, z - Math.sin(ry) * 0.15 * s, 0, ry, 0, 1.3 * s, 0.4 * s, 1.6 * s, 0x9a7a52); }
function rockLump(K, mat, x, y, z, s, R, c) { K.put(mat, lumpGeo(Math.round(R() * 30), 2, 0.3), x, y, z, R() * 3, R() * 6, 0, s * (1 + R() * 0.5), s * (0.5 + R() * 0.4), s, c); }

// ================================================================= SEA
function buildSea(root) { const R = PT.rng(450), K = new Kit();
  const floor = new THREE.PlaneGeometry(200, 200, 80, 80), fp = floor.attributes.position; for (let i = 0; i < fp.count; i++) { const x = fp.getX(i), y = fp.getY(i); const d = Math.hypot(x, y + 4); fp.setZ(i, 0.35 * Math.sin(x * 0.4) * Math.cos(y * 0.33) + Math.max(0, d - 10) * 0.12 + 0.6 * PT.fbm((x + 100) / 200, (y + 100) / 200, 6, 6, 3, 2)); }
  floor.computeVertexNormals(); const uv = floor.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 40, uv.getY(i) * 40);
  mesh(root, floor, M.sand, 0, -0.35, -10, -Math.PI / 2, 0, 0, false).receiveShadow = true;
  const cau = nond(mesh(root, planeUV(60, 60, 20, 20), M.caustic, 0, 0.03, -6, -Math.PI / 2, 0, 0, false)); cau.renderOrder = 4; const cau2 = nond(mesh(root, planeUV(60, 60, 14, 14), M.caustic2, 0, 0.04, -6, -Math.PI / 2, 0, 0, false)); cau2.renderOrder = 4;
  // rocks + reef mounds
  for (let i = 0; i < 40; i++) { const x = (R() - 0.5) * 40, z = -2 - R() * 30; if (Math.abs(x) < 2.2 && z > -6) continue; rockLump(K, M.rockSea, x, 0, z, 0.4 + R() * 1.4, R, [0x6a7a78, 0x5a6a70, 0x7a7068][i % 3]); }
  for (const [x, z, s] of [[-4.5, -5, 2.2], [5, -6.5, 2.6], [-9, -12, 3.5], [10, -14, 3.8], [0, -18, 4]]) rockLump(K, M.rockSea, x, -0.2, z, s, R, 0x5a6a6a);
  // crinoid meadows
  const CC = [0xe86a9a, 0xf0a040, 0xb86ae0, 0xf06a5a, 0xe8d050];
  for (let i = 0; i < 70; i++) { const x = (R() - 0.5) * 26, z = -1.5 - R() * 18; if (Math.abs(x) < 1.0 && z > -4) continue; crinoid(K, x, z, 0.8 + R() * 0.9, R, CC[i % CC.length]); }
  // horn corals, honeycomb corals, vase sponges
  for (let i = 0; i < 60; i++) { const x = (R() - 0.5) * 24, z = -0.5 - R() * 16; if (Math.abs(x) < 0.9 && z > -3) continue; const k = i % 3, s = 0.5 + R() * 0.7;
    if (k === 0) K.put(M.coral, new THREE.ConeGeometry(0.09 * s, 0.4 * s, 9, 1, true), x, 0.15 * s, z, 0.4 * (R() - 0.5) + Math.PI, R() * 6, 0.3, 1, 1, 1, [0xe8a060, 0xd86a4a][i % 2]);
    else if (k === 1) K.put(M.coral, lumpGeo(i % 20, 1, 0.12), x, 0.05, z, 0, R() * 6, 0, 0.35 * s, 0.22 * s, 0.35 * s, [0xc8b060, 0xe0905a, 0x9ac860][i % 3]);
    else K.put(M.coral, cyl(0.12 * s, 0.06 * s, 0.4 * s, 10, true), x, 0.2 * s, z, 0, 0, 0, 1, 1, 1, [0xf0c050, 0xc86ad0, 0x6ac8c0][i % 3]); }
  for (let i = 0; i < 26; i++) { const x = (R() - 0.5) * 12, z = 0.5 - R() * 9; if (Math.abs(x) < 0.6 && z > -2) continue; trilobite(K, x, z, R() * 6, 0.8 + R() * 0.8); }
  // algae strands
  for (let i = 0; i < 40; i++) { const x = (R() - 0.5) * 26, z = -2 - R() * 16, h = 0.6 + R() * 1.4; K.beam(M.life, [x, 0, z], [x + (R() - 0.5) * 0.3, h, z], 0.03, [0x5a8a3a, 0x6a7a2a, 0x8a6a2a][i % 3], true, 4); }
  K.build(root);
  // surface far above (seen from below), light shafts
  const top = mesh(root, planeUV(400, 400, 400, 400), M.waterTop, 0, 14, -40, Math.PI / 2, 0, 0, false);
  const shafts = []; for (let i = 0; i < 9; i++) shafts.push(shaftAt(root, [-8 + i * 2.1 + R(), 6, -4 - R() * 10], 1.4 + R() * 1.4, 16, R() * 0.6 - 0.3, 0.18 * (R() - 0.5), 0.12, 0xc8fff8));
  // straight-shelled nautiloids drifting (cone + tentacles), as groups
  const naut = []; for (let i = 0; i < 4; i++) { const n = new THREE.Group(), L = 1.0 + 0.5 * (i % 2); const cone = new THREE.Mesh(new THREE.ConeGeometry(0.1, L, 14), M.shell); cone.rotation.z = Math.PI / 2; cone.position.x = -L / 2; cone.castShadow = true; n.add(cone);
    const KN = new Kit(); for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; KN.beam(M.life, [0.02, Math.cos(a) * 0.05, Math.sin(a) * 0.05], [0.24 + 0.06 * Math.sin(k), Math.cos(a) * 0.1 - 0.03, Math.sin(a) * 0.1], 0.012, 0xd8a080, true, 4); } KN.put(M.eye, sph(0.022, 8, 6), 0.03, 0.05, 0.07); KN.put(M.eye, sph(0.022, 8, 6), 0.03, 0.05, -0.07); KN.build(n);
    root.add(n); naut.push(n); }
  // the shark pool
  const sharks = []; for (let i = 0; i < 12; i++) { const s = buildShark(i % 3 === 2 ? 1 : 0); s.visible = false; root.add(s); sharks.push(s); }
  const plankton = motes(root, 160, [-10, 10, 0.2, 9, -14, 4], 77, 0.018), ash = motes(root, 200, [-8, 8, 0, 10, -10, 4], 88, 0.022);
  const flash = glowAt(root, [3, 13, -30], 40, '#ffb060', 0);
  const lens = new THREE.Group(); lens.add(new THREE.Mesh(new THREE.CircleGeometry(0.5, 48), M.dent)); const rim = new THREE.Mesh(new THREE.RingGeometry(0.5, 0.56, 48), M.lensRim); rim.position.z = 0.002; lens.add(rim); lens.children.forEach((c) => (c.renderOrder = 8)); lens.visible = false; root.add(lens);
  return { lens, top, shafts, naut, sharks, plankton, ash, flash, cau, cau2 };
}

// ================================================================= SHORE
function buildShore(root) { const R = PT.rng(449), K = new Kit();
  const gnd = new THREE.PlaneGeometry(120, 120, 90, 90), gp = gnd.attributes.position; for (let i = 0; i < gp.count; i++) { const x = gp.getX(i), y = gp.getY(i); const zz = -y; let h = 0.25 * PT.fbm((x + 60) / 120, (y + 60) / 120, 10, 10, 4, 4) + 0.12 * Math.sin(x * 0.9) * Math.cos(y * 0.7); h += Math.max(0, -zz - 4) * 0.08; h -= Math.max(0, zz - 1.2) * 0.25; gp.setZ(i, h); }
  gnd.computeVertexNormals(); const uv = gnd.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 30, uv.getY(i) * 30);
  mesh(root, gnd, M.ground, 0, 0, -50, -Math.PI / 2, 0, 0, false).receiveShadow = true;
  const sea = mesh(root, planeUV(300, 120, 25, 10), M.seaPlane, 0, -0.08, 62, -Math.PI / 2, 0, 0, false); sea.receiveShadow = true;
  // boulders and slabs, tide pools
  for (let i = 0; i < 70; i++) { const x = (R() - 0.5) * 50, z = 1 - R() * 40; if (Math.abs(x) < 3.2 && z > -4.5) continue; rockLump(K, M.rock, x, 0, z, 0.2 + R() * (z < -12 ? 2.4 : 0.8), R, [0xb89a88, 0xa08a7a, 0xc8a890, 0x98806e][i % 4]); }
  for (let i = 0; i < 8; i++) K.put(M.life, new THREE.CircleGeometry(0.5 + R() * 0.6, 20), (R() - 0.5) * 12, 0.02, -1 - R() * 8, -Math.PI / 2, 0, 0, 1.4, 1, 1, 0x3a7a9a);
  // the only "plants": tiny moss-like mats hugging the ground near the water
  for (let i = 0; i < 1600; i++) { const cl = i % 40, cx = -3 + (cl % 8) * 0.9 + PT.rng(cl)() * 0.5, cz = 1.4 - Math.floor(cl / 8) * 1.4, x = cx + (R() - 0.5) * 0.7, z = cz + (R() - 0.5) * 0.6, sz = 0.012 + R() * 0.03; K.put(M.moss, lumpGeo(i % 16, 1, 0.3), x, 0.0, z, 0, R() * 6, 0, sz * (1 + R() * 0.6), sz * 0.75, sz, [0x4a8a2a, 0x6a9a32, 0x3a7a3a, 0x8aa83a][i % 4]); }
  // signpost: FOREST -> (pointing at nothing) and TREES: COMING SOON
  K.beam(M.wood, [0.3, -0.1, -0.6], [0.3, 2.1, -0.6], 0.07, 0x7a5a3a, true, 6); K.build(root);
  mesh(root, new THREE.BoxGeometry(1.1, 0.34, 0.04), M.signForest, 0.82, 1.82, -0.56, 0, 0, -0.05, true);
  mesh(root, new THREE.BoxGeometry(1.0, 0.44, 0.04), M.signSoon, 0.3, 1.25, -0.56, 0, 0, 0.04, true);
  const hills = []; for (let i = -1; i <= 1; i++) { const a = i * 0.55; hills.push(mesh(root, plane(520, 240), M.hills, Math.sin(a) * 300, 60, -300 * Math.cos(a), 0, -a, 0, false)); }
  const spray = motes(root, 60, [-6, 6, 0, 1.5, -1, 4], 13, 0.015);
  return { hills, spray, sea };
}

// ================================================================= FOREST
function wattieza(K, x, z, s, R) { const H2 = (4 + R() * 3) * s, top = [x + (R() - 0.5) * 0.3, H2, z + (R() - 0.5) * 0.3];
  K.put(M.trunk, cyl(0.1 * s, 0.26 * s, H2, 10), (x + top[0]) / 2, H2 / 2, (z + top[2]) / 2, 0, R() * 6, 0, 1, 1, 1, 0x8a7a5a);
  K.put(M.trunk, sph(0.34 * s, 10, 8), x, 0.12 * s, z, 0, 0, 0, 1, 0.5, 1, 0x7a6a4a); // bulbous foot
  for (let i = 0; i < 11; i++) { const a = i / 11 * TAU + R() * 0.3, up = 0.35 + R() * 0.5, L = (1.0 + R() * 0.6) * s; const tip = [top[0] + Math.cos(a) * L * Math.cos(up), top[1] + L * Math.sin(up) * 0.9 - 0.15 * s, top[2] + Math.sin(a) * L * Math.cos(up)];
    K.beam(M.twig, top, tip, 0.03 * s, [0x5a7a2a, 0x6a8a32, 0x4a6a28][i % 3], true, 4);
    for (let j = 0; j < 4; j++) { const t = 0.4 + j * 0.18, p = [top[0] + (tip[0] - top[0]) * t, top[1] + (tip[1] - top[1]) * t, top[2] + (tip[2] - top[2]) * t]; for (const d of [-1, 1]) K.beam(M.twig, p, [p[0] + Math.cos(a + d * 0.6) * 0.3 * s, p[1] - 0.12 * s, p[2] + Math.sin(a + d * 0.6) * 0.3 * s], 0.012 * s, [0x7a9a3a, 0x8aaa42][j % 2], true, 3); } } }
function buildForest(root) { const R = PT.rng(390), K = new Kit();
  mesh(root, planeUV(300, 300, 75, 75), M.forestFloor, 0, 0, -100, -Math.PI / 2, 0, 0, false).receiveShadow = true;
  for (let i = 0; i < 70; i++) { const x = (R() - 0.5) * 40, z = 2 - R() * 40; if (Math.abs(x) < 1.4 && z > -3) continue; wattieza(K, x, z, 0.8 + R() * 0.6, R); }
  for (const [x, z, s] of [[-2.3, -2.5, 1.2], [2.6, -3.2, 1.3], [-0.4, -6, 1.1], [3.8, 0.4, 1.0], [-4, 0.8, 1.1]]) wattieza(K, x, z, s, R);
  // low leafless sprigs and ferny ground cover
  for (let i = 0; i < 400; i++) { const x = (R() - 0.5) * 22, z = 3 - R() * 20, h = 0.1 + R() * 0.35; K.beam(M.twig, [x, 0, z], [x + (R() - 0.5) * 0.1, h, z + (R() - 0.5) * 0.1], 0.01, [0x6a9a3a, 0x8aa83a, 0x5a8a2a][i % 3], true, 3); }
  for (let i = 0; i < 40; i++) rockLump(K, M.rock, (R() - 0.5) * 24, 0, 2 - R() * 20, 0.2 + R() * 0.4, R, 0x6a5a48);
  K.build(root, 12);
  const shafts = []; for (let i = 0; i < 6; i++) shafts.push(shaftAt(root, [-5 + i * 2.2, 4, -4 - R() * 6], 1.2 + R(), 12, 0.3, -0.35, 0.14, 0xffe0a0));
  const mist = []; for (let i = 0; i < 10; i++) { const m = nond(mesh(root, plane(10, 3), M.mist, (R() - 0.5) * 20, 0.8 + R() * 1.5, -6 - R() * 18, 0, 0, 0, false)); m.renderOrder = 5; mist.push(m); }
  const spores = motes(root, 120, [-6, 6, 0.3, 5, -8, 3], 31, 0.014);
  return { shafts, mist, spores };
}

// ================================================================= HALL
function skeleton(K, x, z, s) { const B = 0xe8dcc0, sp = []; for (let i = 0; i <= 18; i++) { const t = i / 18; sp.push([x + (t - 0.55) * 3.4 * s, (1.55 + 0.35 * Math.sin(t * Math.PI * 1.1) - (t < 0.3 ? (0.3 - t) * 2.2 : 0)) * s, z]); }
  sp.forEach((p, i) => { K.put(M.bone, sph(0.065 * s * (i > 4 && i < 14 ? 1.2 : 0.8), 8, 6), ...p, 0, 0, 0, 1, 1, 1, B); if (i) K.beam(M.bone, sp[i - 1], p, 0.035 * s, B, true, 5); });
  for (let i = 8; i <= 13; i++) { const p = sp[i]; for (const d of [-1, 1]) { const m = [p[0], p[1] - 0.28 * s, p[2] + d * 0.24 * s], e = [p[0] + 0.04 * s, p[1] - 0.52 * s, p[2] + d * 0.06 * s]; K.beam(M.bone, p, m, 0.022 * s, B, true, 4); K.beam(M.bone, m, e, 0.02 * s, B, true, 4); } }
  const nk = sp[18]; const head = [nk[0] + 0.3 * s, nk[1] + 0.18 * s, z]; K.beam(M.bone, nk, head, 0.04 * s, B, true, 5);
  K.cb(M.bone, 0.62 * s, 0.24 * s, 0.2 * s, head[0] + 0.2 * s, head[1] + 0.04 * s, z, B, 0, 0, -0.1, 0.05);
  K.cb(M.bone, 0.52 * s, 0.07 * s, 0.17 * s, head[0] + 0.2 * s, head[1] - 0.14 * s, z, B, 0, 0, 0.12, 0.03);
  for (let i = 0; i < 7; i++) K.put(M.bone, new THREE.ConeGeometry(0.014 * s, 0.06 * s, 5), head[0] + (0.02 + i * 0.065) * s, head[1] - 0.1 * s, z + 0.07 * s, Math.PI, 0, 0, 1, 1, 1, 0xfff6e0);
  for (const d of [-1, 1]) { const hip = [sp[6][0], sp[6][1] - 0.05 * s, z + d * 0.16 * s], knee = [hip[0] + 0.25 * s, 0.75 * s, hip[2]], ank = [hip[0] - 0.1 * s, 0.2 * s, hip[2]], toe = [ank[0] + 0.3 * s, 0.03 * s, hip[2]];
    K.beam(M.bone, hip, knee, 0.05 * s, B, true, 5); K.beam(M.bone, knee, ank, 0.04 * s, B, true, 5); K.beam(M.bone, ank, toe, 0.03 * s, B, true, 5); K.put(M.bone, sph(0.06 * s, 8, 6), ...knee, 0, 0, 0, 1, 1, 1, B);
    const sh = sp[14], el = [sh[0] + 0.15 * s, sh[1] - 0.3 * s, z + d * 0.18 * s]; K.beam(M.bone, sh, el, 0.022 * s, B, true, 4); K.beam(M.bone, el, [el[0] + 0.16 * s, el[1] - 0.06 * s, el[2]], 0.018 * s, B, true, 4); }
  for (const p of [sp[6], sp[12]]) K.beam(M.metal, [p[0], 0.4 * s, z], p, 0.012, 0x3a3a44, true, 4); }
function buildHall(root) { const R = PT.rng(230), K = new Kit(), X = 9, ZB = -4.3, HT = 4.5;
  mesh(root, planeUV(2 * X, 16, 2 * X / 2, 8), M.hallFloor, 0, 0, ZB + 8, -Math.PI / 2, 0, 0, false).receiveShadow = true;
  mesh(root, plane(2 * X, HT), M.hallWall, 0, HT / 2, ZB, 0, 0, 0, false).receiveShadow = true;
  for (const s of [-1, 1]) mesh(root, plane(16, HT), M.hallWall, s * X, HT / 2, ZB + 8, 0, -s * Math.PI / 2, 0, false);
  mesh(root, plane(2 * X, 16), M.hallWall, 0, HT, ZB + 8, Math.PI / 2, 0, 0, false);
  // the timeline wall panel (12.4 m wide), frame, markers on posts
  mesh(root, plane(TL.x1 - TL.x0 + 0.4, 3.1), M.timeline, 0, TL.y, TL.z + 0.06, 0, 0, 0, false);
  K.box(M.gold, TL.x0 - 0.3, TL.x1 + 0.3, TL.y + 1.55, TL.y + 1.62, TL.z, TL.z + 0.1, 0xc8a050, 0.01); K.box(M.gold, TL.x0 - 0.3, TL.x1 + 0.3, TL.y - 1.62, TL.y - 1.55, TL.z, TL.z + 0.1, 0xc8a050, 0.01);
  // the theropod skeleton on a plinth (right), a stone plinth with a fossil slab (left)
  K.box(M.plinth, 1.6, 6.4, 0, 0.3, -2.6, -1.0, 0x3a3440, 0.03); skeleton(K, 4.0, -1.8, 1.0);
  K.box(M.plinth, -6.0, -3.6, 0, 0.9, -2.6, -1.4, 0x3a3440, 0.03); K.box(M.rock, -5.8, -3.8, 0.9, 1.0, -2.4, -1.6, 0x8a7a68, 0.02);
  for (const x of [-7.6, 7.6]) { K.box(M.plinth, x - 0.3, x + 0.3, 0, HT, ZB, ZB + 0.4, 0x2a2834, 0.02); }
  K.build(root);
  const icons = {}; for (const [k, my] of [['shark', 450], ['tree', 390], ['dino', 230], ['rings', 55]]) { const m = mesh(root, new THREE.CircleGeometry(0.42, 32), M.icon[k], tlx(my), TL.y + 0.6, TL.z + 0.14, 0, 0, 0, false); m.material = M.icon[k].clone(); icons[k] = m; }
  const marks = {}; for (const [k, my] of [['shark', 450], ['tree', 390], ['dino', 230], ['rings', 55]]) marks[k] = glowAt(root, [tlx(my), TL.y + 0.6, TL.z + 0.2], 1.8, '#ffd890', 0);
  const spots = [glowAt(root, [4, 4.2, -1.8], 2.4, '#ffe8c0', 0.25), glowAt(root, [-4.8, 4.2, -2], 2.4, '#ffe8c0', 0.25)];
  for (const x of [-4.8, 4.0]) shaftAt(root, [x, 2.2, -1.8], 2.2, 4.4, 0, 0, 0.1, 0xffe8c0);
  const dust = motes(root, 90, [-7, 7, 0.3, 4, -4, 3], 19, 0.01);
  return { icons, marks, spots, dust };
}

// ================================================================= SPACE
function buildSpace(root) { const K = new Kit();
  mesh(root, new THREE.SphereGeometry(400, 32, 16), M.stars, 0, 0, 0, 0, 0, 0, false);
  const sat = new THREE.Group(); sat.position.set(1.5, 3.2, -26); sat.rotation.set(0.45, 0, -0.32); root.add(sat);
  const ball = new THREE.Mesh(new THREE.SphereGeometry(6, 64, 40), M.saturn); sat.add(ball);
  const ring = new THREE.Mesh(new THREE.RingGeometry(7.5, 14.5, 128, 1), M.ring); ring.rotation.x = -Math.PI / 2; ring.renderOrder = 3; sat.add(ring);
  // a generic probe: body, high-gain dish, boom, RTG struts (not a replica)
  const probe = new THREE.Group(); root.add(probe); const KP = new Kit();
  KP.put(M.probe, cyl(0.28, 0.28, 0.9, 16), 0, 0, 0, 0, 0, 0, 1, 1, 1, 0x8a8a92); KP.put(M.gold, cyl(0.3, 0.3, 0.35, 16), 0, -0.4, 0, 0, 0, 0, 1, 1, 1, 0xd8a840);
  KP.put(M.probe, new THREE.SphereGeometry(0.85, 24, 8, 0, TAU, 0, 0.55), 0, 0.9, 0, Math.PI, 0, 0, 1, 1, 1, 0xf2f2f4); KP.beam(M.probe, [0, 0.4, 0], [0, 1.05, 0], 0.03, 0x6a6a72, true, 5);
  KP.beam(M.probe, [0, -0.1, 0], [2.2, -0.3, 0.2], 0.02, 0x9a9aa2, true, 4); KP.put(M.probe, cyl(0.06, 0.06, 0.4, 8), 2.25, -0.3, 0.2, 0, 0, Math.PI / 2, 1, 1, 1, 0x5a5a62);
  for (const a of [2.2, 4.2]) KP.beam(M.probe, [0, -0.2, 0], [Math.cos(a) * 0.9, -0.5, Math.sin(a) * 0.9], 0.025, 0x7a7a82, true, 4); KP.build(probe);
  const sun = glowAt(root, [-40, 14, -60], 30, '#fff4dc', 0.6), dust = motes(root, 40, [-5, 5, -2, 6, -6, 2], 5, 0.01);
  return { sat, ball, ring, probe, sun, dust };
}

// ================================================================= PARK (today)
function buildPark(root) { const R = PT.rng(2026), K = new Kit();
  mesh(root, planeUV(300, 300, 50, 50), M.grass, 0, 0, -100, -Math.PI / 2, 0, 0, false).receiveShadow = true;
  // the oak: thick trunk, big limbs, a leafy crown of lumps
  const T0 = [0, 0, -2.2]; K.put(M.bark, cyl(0.32, 0.5, 3.0, 14), T0[0], 1.5, T0[2], 0, 0, 0, 1, 1, 1, 0x7a6048);
  const LIMB = [[-1.7, 3.6, -1.7], [1.8, 3.9, -1.5], [-1.0, 4.2, -3.4], [1.2, 4.3, -3.2], [0.2, 4.6, -1.0], [2.6, 1.75, -0.8]];
  for (const p of LIMB) K.beam(M.bark, [T0[0], p === LIMB[5] ? 1.25 : 2.7, T0[2]], p, p === LIMB[5] ? 0.18 : 0.15, 0x6a5240, true, 10);
  for (let i = 0; i < 26; i++) { const a = R() * TAU, r = 1.0 + R() * 2.2, y = 4.1 + R() * 2.0; K.put(M.leaf, lumpGeo(i % 18, 2, 0.25), T0[0] + Math.cos(a) * r, y, T0[2] - 0.6 + Math.sin(a) * r * 0.8, 0, R() * 6, 0, 1.1 + R() * 0.7, 0.9 + R() * 0.5, 1.1 + R() * 0.7, [0x3a7a2a, 0x4a8a32, 0x2e6a24, 0x5a9a3a][i % 4]); }
  for (let i = 0; i < 18; i++) { const x = (R() - 0.5) * 70, z = -14 - R() * 40; K.beam(M.bark, [x, 0, z], [x, 2.4, z], 0.18, 0x6a5240, true, 6); K.put(M.leaf, lumpGeo(i % 12, 2, 0.25), x, 3.6, z, 0, R() * 6, 0, 2.2, 1.8, 2.2, [0x4a8a32, 0x3a7a2a][i % 2]); }
  // pond at the foot (front right), a bench (left)
  K.put(M.rock, new THREE.TorusGeometry(1.5, 0.14, 6, 30), 2.2, 0.03, 0.9, -Math.PI / 2, 0, 0, 1.3, 1, 1, 0x8a8078);
  K.box(M.wood, -3.6, -2.0, 0.42, 0.5, -0.6, -0.15, 0x9a6a3a, 0.02); K.box(M.wood, -3.6, -2.0, 0.55, 0.85, -0.66, -0.6, 0x9a6a3a, 0.02); for (const x of [-3.5, -2.1]) K.box(M.metal, x - 0.03, x + 0.03, 0, 0.45, -0.6, -0.2, 0x3a3a40, 0.01);
  for (let i = 0; i < 120; i++) K.put(M.leaf, sph(0.05, 5, 4), (R() - 0.5) * 14, 0.05, (R() - 0.5) * 10 - 2, 0, 0, 0, 1, 1, 1, [0xf8f0f8, 0xf0d040, 0xe070a0][i % 3]);
  K.build(root);
  const pond = mesh(root, new THREE.CircleGeometry(1.5, 40), M.pond, 2.2, 0.035, 0.9, -Math.PI / 2, 0, 0, false); pond.scale.x = 1.3;
  const pollen = motes(root, 60, [-5, 5, 0.3, 4, -4, 3], 7, 0.012);
  return { pond, pollen, LIMB };
}

// ================================================================= lights, grades, API
const SET_LIGHT = {
  seaHook: { top: '#0a5a7a', hor: '#0e8a9a', fog: '#0f7a8e', fogN: 4, fogF: 34, sky: '#8af0ff', ground: '#3a6a6a', hemiI: 0.95, fillCol: '#3aa8d8', fillI: 0.5, sunCol: '#e8fff8', sunI: 3.0, az: 20, el: 70, disc: '#000000', discSize: 0.0, clouds: false, stars: 0, cardTint: '#e8fbff', fxTint: '#ffffff', shafts: 0 },
  seaDeep: { top: '#06304e', hor: '#0a5a7e', fog: '#0a4a6e', fogN: 3, fogF: 28, sky: '#7ad0ff', ground: '#2a4a5a', hemiI: 0.9, fillCol: '#3a7ae0', fillI: 0.5, sunCol: '#d8f4ff', sunI: 2.6, az: -20, el: 72, disc: '#000000', discSize: 0.0, clouds: false, stars: 0, cardTint: '#e0f2ff', fxTint: '#ffffff', shafts: 0 },
  seaDoom: { top: '#3a0a14', hor: '#7a2a1a', fog: '#4a1a1e', fogN: 3, fogF: 26, sky: '#ff9a6a', ground: '#3a1a1a', hemiI: 0.8, fillCol: '#6a3ab8', fillI: 0.42, sunCol: '#ffb080', sunI: 2.6, az: 30, el: 65, disc: '#000000', discSize: 0.0, clouds: false, stars: 0, cardTint: '#fff0e8', fxTint: '#ffffff', shafts: 0 },
  shore: { top: '#3a7ad8', hor: '#f0d0a8', fog: '#e8c8a8', fogN: 30, fogF: 300, sky: '#9ab8f0', ground: '#6a5048', hemiI: 0.8, fillCol: '#7a8ae0', fillI: 0.36, sunCol: '#ffe0b8', sunI: 3.8, az: 55, el: 30, disc: '#fff6e0', discSize: 0.003, clouds: true, stars: 0, cardTint: '#fff6ee', fxTint: '#ffffff', shafts: 0 },
  forest: { top: '#4a6aa8', hor: '#ffd8a0', fog: '#d8c090', fogN: 6, fogF: 60, sky: '#c8d0a0', ground: '#4a4028', hemiI: 0.85, fillCol: '#6a8ad0', fillI: 0.38, sunCol: '#ffcc80', sunI: 3.4, az: 40, el: 22, disc: '#fff0c8', discSize: 0.004, clouds: false, stars: 0, cardTint: '#fff2e0', fxTint: '#ffffff', shafts: 0.6 },
  hall: { top: '#000000', hor: '#14182a', fog: '#14182a', fogN: 10, fogF: 40, sky: '#ffe0c0', ground: '#2a2430', hemiI: 0.95, fillCol: '#6a70d0', fillI: 0.4, sunCol: '#ffe0b8', sunI: 2.2, az: -30, el: 50, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff0e4', fxTint: '#ffffff', shafts: 0 },
  space: { top: '#000000', hor: '#05060f', fog: '#05060f', fogN: 200, fogF: 900, sky: '#8a90c0', ground: '#101018', hemiI: 0.35, fillCol: '#5a6ad8', fillI: 0.3, sunCol: '#fff4e0', sunI: 4.2, az: -60, el: 18, disc: '#000000', clouds: false, shadow: false, stars: 0, cardTint: '#f4f0ff', fxTint: '#ffffff', shafts: 0 },
  park: { top: '#3a80e0', hor: '#d8ecfa', fog: '#d8e8f4', fogN: 40, fogF: 380, sky: '#a8c8f0', ground: '#5a6a48', hemiI: 0.8, fillCol: '#7d93e6', fillI: 0.36, sunCol: '#fff0d0', sunI: 3.8, az: -35, el: 40, disc: '#fffbe8', discSize: 0.002, clouds: true, stars: 0, cardTint: '#ffffff', fxTint: '#ffffff', shafts: 0 },
};
// premium look: deep shadows (tiny lift), strong contrast, rich saturation, shadow/highlight tints, a little bloom
const SET_GRADE = {
  seaHook: { look: 'day', over: { satS: 0.95, satH: 0.9, piv: 0.4, lift: [0.004, 0.012, 0.016], exp: 1.06, con: 1.34, sat: 1.32, tS: ['#0a2a5a', 0.22], tH: ['#e8fff0', 0.08], bloom: [0.5, 0.7], hal: [0.24, '#7af0ff'], vig: [0.36, 0.46, '#021622'] } },
  seaDeep: { look: 'night', over: { satS: 0.95, satH: 0.9, piv: 0.4, lift: [0.004, 0.010, 0.020], exp: 1.12, con: 1.34, sat: 1.28, tS: ['#0a1a6a', 0.26], tH: ['#d8f8ff', 0.08], bloom: [0.52, 0.66], hal: [0.3, '#6ad0ff'], vig: [0.42, 0.42, '#010a1a'] } },
  seaDoom: { look: 'night', over: { satS: 0.95, satH: 0.9, piv: 0.4, lift: [0.014, 0.006, 0.008], exp: 1.12, con: 1.36, sat: 1.24, tS: ['#3a0a2a', 0.26], tH: ['#ffb070', 0.14], bloom: [0.55, 0.62], hal: [0.34, '#ff7a3a'], vig: [0.46, 0.4, '#1a0408'] } },
  shore: { look: 'golden', over: { satS: 0.92, satH: 0.9, piv: 0.4, lift: [0.01, 0.008, 0.014], exp: 1.03, con: 1.30, sat: 1.18, tS: ['#2a3a7a', 0.16], tH: ['#ffd8a8', 0.08], bloom: [0.42, 0.78], hal: [0.22, '#ffb070'], vig: [0.3, 0.48, '#1a1430'] } },
  forest: { look: 'golden', over: { satS: 0.92, satH: 0.9, piv: 0.4, lift: [0.01, 0.008, 0.012], exp: 1.05, con: 1.32, sat: 1.22, tS: ['#1a3a4a', 0.2], tH: ['#ffd090', 0.12], bloom: [0.46, 0.74], hal: [0.28, '#ffb060'], vig: [0.34, 0.46, '#14140a'] } },
  hall: { look: 'office', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.2, con: 1.34, sat: 1.22, lift: [0.008, 0.006, 0.014], tS: ['#2a2a6a', 0.2], tH: ['#ffd8a0', 0.1], bloom: [0.46, 0.72], hal: [0.28, '#ffb060'], vig: [0.38, 0.44, '#0a0a1a'] } },
  space: { look: 'night', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.10, con: 1.30, sat: 1.22, lift: [0.004, 0.004, 0.010], tS: ['#1a1a5a', 0.2], tH: ['#ffe8c0', 0.08], bloom: [0.5, 0.7], hal: [0.26, '#ffd090'], vig: [0.4, 0.44, '#000006'] } },
  park: { look: 'day', over: { satS: 0.95, satH: 0.92, piv: 0.4, lift: [0.01, 0.008, 0.016], exp: 1.02, con: 1.30, sat: 1.26, tS: ['#2a3a8a', 0.14], tH: ['#ffe8c8', 0.06], bloom: [0.4, 0.84], vig: [0.26, 0.5, '#2a2a4a'] } },
};

export function buildSK(ctx) {
  initDoh(ctx); ({ THREE, PT } = H); M = materials();
  const ST = { mood: 'seaHook', marks: {}, flash: 0 };
  let se, sh, fo, ha, sp, pk;
  const API = makeAPI(ctx, { prefix: 'sk_', origin: SK_ORIGIN, groupOf: GROUP_OF, light: SET_LIGHT, grade: SET_GRADE,
    base: { seaHook: 'day', seaDeep: 'day', seaDoom: 'day', shore: 'day', forest: 'day', hall: 'office', space: 'office', park: 'day' },
    practicals: (name, F, W3) => { const fl = 1 + 0.04 * Math.sin(F * 0.5);
      if (name === 'seaHook') return [{ p: W3('sea', [0, 5, 2]), col: '#c8fff4', I: 3.0 * fl, d: 14 }, { p: W3('sea', [-3, 1.5, -2]), col: '#3ab8ff', I: 2.2, d: 10 }, { p: W3('sea', [3, 1.2, 2]), col: '#ffd0a0', I: 1.6, d: 8 }];
      if (name === 'seaDeep') return [{ p: W3('sea', [0, 6, 1]), col: '#a8e8ff', I: 2.6 * fl, d: 14 }, { p: W3('sea', [3, 1.5, -1]), col: '#6a7aff', I: 2.4, d: 10 }, { p: W3('sea', [-3, 1, 2]), col: '#ffb8a0', I: 1.4, d: 8 }];
      if (name === 'seaDoom') return [{ p: W3('sea', [2, 7, -4]), col: '#ff7a3a', I: (4 + 10 * ST.flash) * fl, d: 20 }, { p: W3('sea', [-3, 1.5, 1]), col: '#6a5aff', I: 2.2, d: 9 }, { p: W3('sea', [2, 1, 2]), col: '#ffb070', I: 1.4, d: 7 }];
      if (name === 'forest') return [{ p: W3('forest', [1.5, 3, 1]), col: '#ffd8a0', I: 2.4, d: 10 }, { p: W3('forest', [-3, 2, -2]), col: '#8ab0ff', I: 1.6, d: 9 }, { p: W3('forest', [0, 1, 3]), col: '#ffe8c8', I: 1.2, d: 6 }];
      if (name === 'hall') { const L = [{ p: W3('hall', [4, 4, -0.8]), col: '#ffe0b0', I: 6, d: 8 }, { p: W3('hall', [-4.8, 4, -1]), col: '#ffe0b0', I: 4, d: 8 }]; const lit = Object.entries(ST.marks).filter(([, v]) => v > 0.05); L.push({ p: W3('hall', [lit.length ? tlx({ shark: 450, tree: 390, dino: 230, rings: 55 }[lit[lit.length - 1][0]]) : 0, 2.6, -2.8]), col: '#ffd890', I: 4 * (lit.length ? 1 : 0), d: 5 }); return L; }
      if (name === 'space') return [{ p: W3('space', [-2, 2, 4]), col: '#c8d0ff', I: 1.6, d: 10 }, { p: W3('space', [2, 1, 2]), col: '#ffd8a0', I: 1.4, d: 8 }];
      if (name === 'park') return [{ p: W3('park', [2, 2, 2]), col: '#fff0d0', I: 1.4, d: 8 }];
      if (name === 'shore') return [{ p: W3('shore', [0, 2, 3]), col: '#ffe8c8', I: 1.2, d: 8 }];
      return []; },
    tick: (f, cur) => { const T = f / 30;
      if (cur === 'sea' && se) { const doom = ST.mood === 'seaDoom'; tickMotes(se.plankton, f, 0.4); se.plankton.im.visible = !doom; se.ash.im.visible = doom; if (doom) tickMotes(se.ash, -f * 3, 1.0);
        se.top.material = doom ? M.waterDoom : M.waterTop; se.top.material.map.offset.set(T * 0.004, T * 0.003);
        M.caustic.map.offset.set(T * 0.03, T * 0.017); M.caustic2.map.offset.set(-T * 0.021, T * 0.026); M.caustic.opacity = doom ? 0.05 : 0.13; M.caustic2.opacity = doom ? 0.04 : 0.08; M.caustic.color.set(doom ? '#ff9a6a' : '#9af0ff'); M.caustic2.color.set(doom ? '#ff9a6a' : '#9af0ff');
        se.shafts.forEach((s, i) => { s.material.opacity = (doom ? 0.06 : 0.22) * (0.75 + 0.25 * Math.sin(T * 0.8 + i * 1.7)); s.material.color.set(doom ? '#ff9a60' : '#c8fff8'); });
        se.flash.material.opacity = 0.9 * ST.flash;
        se.naut.forEach((n, i) => { const x = ((T * (0.25 + 0.05 * i) + i * 4.3) % 16) - 8; n.position.set(x, 2.2 + i * 0.8 + 0.15 * Math.sin(T + i), -5 - i * 2.4); n.rotation.set(0, 0, 0.08 * Math.sin(T * 0.7 + i)); n.scale.setScalar(0.9 + 0.15 * i); }); }
      if (cur === 'shore' && sh) tickMotes(sh.spray, f, 0.6);
      if (cur === 'forest' && fo) { tickMotes(fo.spores, f, 0.3); fo.mist.forEach((m, i) => (m.position.x += 0)); }
      if (cur === 'hall' && ha) { tickMotes(ha.dust, f, 0.2); for (const k in ha.marks) { const v = ST.marks[k] || 0; ha.marks[k].material.opacity = 0.55 * v * (0.9 + 0.1 * Math.sin(f * 0.3)); ha.icons[k].material.color.setScalar(0.45 + 0.75 * v); ha.icons[k].scale.setScalar(1 + 0.25 * v); } }
      if (cur === 'space' && sp) { tickMotes(sp.dust, f, 0.2); sp.ball.rotation.y = T * 0.05; const t = (T * 0.12) % 1; sp.probe.position.set(-4 + 0.3 * Math.sin(T * 0.2), 2.4 + 0.15 * Math.sin(T * 0.3), -8); sp.probe.rotation.set(0.3 + 0.1 * Math.sin(T * 0.3), T * 0.1, 0.4); }
      if (cur === 'park' && pk) { tickMotes(pk.pollen, f, 0.4); M.pond.map.offset.set(T * 0.01, T * 0.007); } },
    glows: {},
    mood: (name) => { ST.mood = name; },
    apply: (v) => { if (v.marks) API.setMarks(v.marks); if (v.sharks) API.setSharks(v.sharks); if (v.doom != null) API.setDoom(v.doom); } });
  se = buildSea(API.groups.sea); sh = buildShore(API.groups.shore); fo = buildForest(API.groups.forest); ha = buildHall(API.groups.hall); sp = buildSpace(API.groups.space); pk = buildPark(API.groups.park);
  API.parts = { se, sh, fo, ha, sp, pk };
  // sea: sharks: list of [x, y, z, heading (ry, 0 = +x), scale, wag phase, pitch] in sea-local coords
  API.setSharks = (L = [], f = 0) => { se.sharks.forEach((s, i) => { const p = L[i]; s.visible = !!p; if (!p) return; s.position.set(p[0], p[1], p[2]); s.rotation.set(0, p[3] || 0, p[6] || 0); s.scale.setScalar(p[4] || 1);
    const w = Math.sin(f * 0.32 + (p[5] || 0)); s.userData.tail.rotation.y = 0.45 * w; s.userData.body.rotation.y = -0.08 * w; }); };
  API.setMarks = (o = {}) => { ST.marks = o; };
  // sea: the magnifier showing the scales (denticles): k 0 hides, p sea-local
  API.setLens = (k, p = [0, 0, 0]) => { se.lens.visible = k > 0.01; se.lens.scale.setScalar(Math.max(0.001, k)); se.lens.position.set(...p); };
  API.setDoom = (k) => { ST.flash = clamp01(k); };
  API.glows = { sea: [se.flash, se.lens], shore: [], forest: [], hall: [...Object.values(ha.marks), ...ha.spots], space: [sp.sun], park: [] };
  API.face = () => { const cam = H.CAM; if (!cam) return; for (const g of API.glows[API.cur] || []) g.quaternion.copy(cam.quaternion); };
  const V = API.V;
  API.views = [
    V('seaHook', [0.4, 1.4, 4.2], [0, 1.2, -2], 50, 1.2, [0, 1.2, 0], { sharks: [[-1, 1.5, -1.5, 0.2, 1.6, 0], [2, 2.4, -4, 2.9, 1.4, 2], [0.5, 0.9, -6, 0.1, 1.8, 4]] }), // 0 sea hook
    V('seaDeep', [0, 1.0, 5.5], [0, 2.4, -4], 56, 1.0, [0, 1.5, 0]), // 1 sea deep wide
    V('seaDoom', [0, 1.6, 5], [0, 3, -4], 52, 1.0, [0, 1.5, 0], { doom: 0.6 }), // 2 doom
    V('shore', [0.4, 1.0, 4.4], [0.4, 1.1, -2], 46, 1.0, [0.4, 1.2, -0.6]), // 3 shore + sign
    V('shore', [-2, 0.35, 2.6], [-1, 0.05, -1], 40, 2.0, [-1, 0.05, 0.2]), // 4 moss close
    V('forest', [0.2, 1.4, 5], [0, 3.4, -4], 52, 1.0, [0, 2, -1]), // 5 forest
    V('hall', [0, 1.8, 4.2], [0, 1.9, -4], 52, 1.0, [0, 1.9, -4], { marks: { shark: 1, tree: 1, dino: 1, rings: 1 } }), // 6 hall timeline
    V('hall', [2.6, 1.5, 2.2], [4.2, 1.5, -1.8], 46, 1.4, [4.2, 1.5, -1.8]), // 7 skeleton
    V('space', [0, 1.5, 6], [1, 3, -26], 50, 1.0, [0, 1.5, 0]), // 8 saturn
    V('park', [0.6, 1.4, 6], [0, 2.4, -2], 50, 1.0, [0, 1.8, -1]), // 9 park oak
  ];
  API.setSharks([]); API.setLens(0); API.setMarks({}); API.setDoom(0); API.tick(0);
  return API;
}
