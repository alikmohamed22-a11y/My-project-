// cc_sets.js [CC-sets]: sets for "Carrots don't help you see in the dark" (Oddverra short). Built on the [VC-sets]/[PT-sets] kit pattern.
//   cockpit : inside a twin-engine night fighter at night: canopy ribs, an instrument panel with luminous dials, and the secret: twin green
//             radar scopes (setScope: 0 dark, 1 searching, 2 target blip), a cloth cover (setCover 1..0 slides it off); outside, a moonlit
//             cloud deck and a bomber silhouette ahead (parts.ck.target).                                                (-168000,0,0)
//   airfield: a blacked-out RAF airfield: runway with dim edge lamps, a Nissen hangar, sandbags, a windsock, searchlights, the night
//             fighter parked nose-out (parts.af.plane), moon backdrop. Mood 'airfield'.                                  (-168000,0,800)
//   sky     : open night sky above a moonlit cloud sea: the fighter (parts.sk.fighter) and two bombers (parts.sk.b1/b2) move per frame
//             (story worldAt), tracer beams (parts.sk.tracer). Mood 'sky'.                                                 (-168000,0,1600)
//   street  : a London street in the blackout: brick terraces with taped windows, a hooded lamp, a pillar box, sandbags, a newsstand
//             (CAT'S EYES board), a poster hoarding with our own Doctor Carrot poster. Mood 'street'.                      (-170500,0,0)
//   hq      : a generic enemy-side office at night: panelled wall, wall map, desk with a green lamp and a newspaper. Mood 'hq'. (-170500,0,800)
//   market  : a wartime greengrocer's stall by day: striped awning, crates heaped with carrots, a carrot mountain, chalkboard,
//             the Doctor Carrot poster. Mood 'market'.                                                                    (-170500,0,1600)
// Each set: local frame, camera side +z. Test flag ?vcview=N (main.js keeps the [VC-sets] hook names).
import { H, TAU, clamp01, SERIF, SANS, cyl, sph, plane, planeUV, mesh, nond, lumpGeo, txt, glowAt, shaftAt, motes, tickMotes, makeAPI, initDoh } from './doh_kit.js';
import { Kit } from './world.js';
import { drawNibs } from './cc_cast.js';

export const CC_ORIGIN = { cockpit: [-168000, 0, 0], airfield: [-168000, 0, 800], sky: [-168000, 0, 1600], street: [-170500, 0, 0], hq: [-170500, 0, 800], market: [-170500, 0, 1600] };
const GROUP_OF = { cockpit: 'cockpit', airfield: 'airfield', sky: 'sky', street: 'street', hq: 'hq', market: 'market' };
let THREE, PT, M;

// ---------------------------------------------------------------- painters
function nightSky(o = {}) { return (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, o.top || '#03061c'); gr.addColorStop(0.6, o.mid || '#14205a'); gr.addColorStop(1, o.hor || '#2a3a86'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const R = PT.rng(o.seed || 7); g.fillStyle = '#fff'; for (let i = 0; i < 160; i++) { const s = R() < 0.1 ? 3 : 1.5; g.globalAlpha = 0.4 + 0.6 * R(); g.fillRect(R() * w, R() * h * 0.6, s, s); } g.globalAlpha = 1;
  const mx = w * (o.mx || 0.7), my = h * (o.my || 0.22), mr = h * (o.mr || 0.07), mg = g.createRadialGradient(mx, my, mr * 0.6, mx, my, mr * 5); mg.addColorStop(0, 'rgba(210,225,255,0.55)'); mg.addColorStop(1, 'rgba(210,225,255,0)'); g.fillStyle = mg; g.fillRect(mx - mr * 5, my - mr * 5, mr * 10, mr * 10);
  g.fillStyle = '#f6f4e8'; g.beginPath(); g.arc(mx, my, mr, 0, TAU); g.fill(); g.fillStyle = 'rgba(150,160,190,0.4)'; for (const [a, b, r] of [[-0.3, -0.2, 0.22], [0.25, 0.2, 0.15], [0.1, -0.35, 0.1]]) { g.beginPath(); g.arc(mx + a * mr, my + b * mr, r * mr, 0, TAU); g.fill(); }
  if (o.clouds) for (let i = 0; i < 9; i++) { const cx = R() * w, cy = h * (0.3 + R() * 0.35), cw = w * (0.12 + R() * 0.2); g.fillStyle = 'rgba(120,140,210,0.22)'; g.beginPath(); g.ellipse(cx, cy, cw, cw * 0.12, 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(200,215,255,0.12)'; g.beginPath(); g.ellipse(cx, cy - cw * 0.04, cw * 0.8, cw * 0.06, 0, 0, TAU); g.fill(); }
  if (o.city) { const base = h * 0.86; g.fillStyle = '#060818'; g.beginPath(); g.moveTo(0, h); let x = 0; while (x < w) { const bw = 20 + R() * 50, bh = 14 + R() * 50; g.lineTo(x, base - bh); g.lineTo(x + bw, base - bh); x += bw; } g.lineTo(w, h); g.closePath(); g.fill(); }
  if (o.ground) { g.fillStyle = o.ground; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += w / 30) g.lineTo(x, h * 0.86 - 8 * Math.sin(x / w * 11)); g.lineTo(w, h); g.closePath(); g.fill(); } }; }
function daySky(g, w, h) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3a74d8'); gr.addColorStop(1, '#f2e6cc'); g.fillStyle = gr; g.fillRect(0, 0, w, h); const R = PT.rng(4);
  for (let i = 0; i < 8; i++) { const x = R() * w, y = h * (0.15 + R() * 0.35), s = 40 + R() * 70; g.fillStyle = 'rgba(255,255,255,0.85)'; for (let j = 0; j < 4; j++) { g.beginPath(); g.ellipse(x + j * s * 0.5, y - (j % 2) * s * 0.2, s * 0.6, s * 0.32, 0, 0, TAU); g.fill(); } }
  g.fillStyle = '#7a6a70'; const base = h * 0.86; g.beginPath(); g.moveTo(0, h); let x = 0; while (x < w) { const bw = 40 + R() * 60, bh = 30 + R() * 70; g.lineTo(x, base - bh); g.lineTo(x + bw * 0.5, base - bh - 18); g.lineTo(x + bw, base - bh); x += bw; } g.lineTo(w, h); g.closePath(); g.fill();
  g.fillStyle = '#8a7a80'; for (let i = 0; i < 10; i++) { const bx = R() * w; g.beginPath(); g.ellipse(bx, h * (0.2 + R() * 0.2), 18, 8, 0, 0, TAU); g.fill(); } }
// one CRT scope face: green phosphor, graticule, vertical time base, optional blip
function scopeTex(mode) { return (g, w, h) => { g.fillStyle = '#010a04'; g.fillRect(0, 0, w, h); const cx = w / 2, cy = h / 2, r = w * 0.46;
  const gr = g.createRadialGradient(cx, cy, 0, cx, cy, r); gr.addColorStop(0, mode ? '#0e4a22' : '#06200e'); gr.addColorStop(1, '#02120a'); g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.fill();
  g.strokeStyle = 'rgba(90,255,140,0.35)'; g.lineWidth = 2; for (const k of [0.33, 0.66, 1]) { g.beginPath(); g.arc(cx, cy, r * k, 0, TAU); g.stroke(); } g.beginPath(); g.moveTo(cx - r, cy); g.lineTo(cx + r, cy); g.moveTo(cx, cy - r); g.lineTo(cx, cy + r); g.stroke();
  if (!mode) return; g.shadowColor = '#7aff9a'; g.shadowBlur = 18; g.strokeStyle = '#b8ffc8'; g.lineWidth = 6; g.beginPath(); g.moveTo(cx, cy + r * 0.9);
  const R = PT.rng(9); for (let y = cy + r * 0.9; y > cy - r * 0.9; y -= 6) { const n = (R() - 0.5) * 8 * (y > cy + r * 0.5 ? 2.2 : 1); g.lineTo(cx + n, y); } g.stroke();
  if (mode === 2) { g.lineWidth = 9; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx, cy - r * 0.18); g.lineTo(cx + s * r * 0.42, cy - r * 0.22); g.lineTo(cx, cy - r * 0.27); g.stroke(); } }
  g.shadowBlur = 0; }; }
function dialTex(g, w, h) { g.fillStyle = '#121216'; g.fillRect(0, 0, w, h); const R = PT.rng(3); const n = 3, m = 2;
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const cx = w * (i + 0.5) / n, cy = h * (j + 0.5) / m, r = Math.min(w / n, h / m) * 0.38; g.fillStyle = '#05060a'; g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.fill(); g.strokeStyle = '#8a8a92'; g.lineWidth = 4; g.stroke();
    g.strokeStyle = '#d8ffe0'; g.lineWidth = 2; for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; g.beginPath(); g.moveTo(cx + Math.cos(a) * r * 0.78, cy + Math.sin(a) * r * 0.78); g.lineTo(cx + Math.cos(a) * r * 0.92, cy + Math.sin(a) * r * 0.92); g.stroke(); }
    const a = R() * TAU; g.strokeStyle = '#f2ffe8'; g.lineWidth = 4; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * r * 0.75, cy + Math.sin(a) * r * 0.75); g.stroke(); } }
function roundelTex(g, w, h) { g.clearRect(0, 0, w, h); const c = w / 2; for (const [r, col] of [[0.48, '#f2d040'], [0.42, '#22306a'], [0.28, '#f2ece0'], [0.16, '#b8282a']]) { g.fillStyle = col; g.beginPath(); g.arc(c, c, w * r, 0, TAU); g.fill(); } }
function brickWinTex(g, w, h) { PT.brick(g, w, h, { base: '#7a3a2a' }); for (const x of [0.15, 0.6]) { const x0 = w * x, y0 = h * 0.2, ww = w * 0.25, hh = h * 0.32; g.fillStyle = '#0a0c18'; g.fillRect(x0, y0, ww, hh); g.strokeStyle = '#e8e0c8'; g.lineWidth = 7; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + ww, y0 + hh); g.moveTo(x0 + ww, y0); g.lineTo(x0, y0 + hh); g.stroke(); g.strokeStyle = '#2a2420'; g.lineWidth = 10; g.strokeRect(x0, y0, ww, hh); g.fillStyle = '#d8d0c0'; g.fillRect(x0 - 8, y0 + hh, ww + 16, 10); } }
// our own Doctor Carrot poster (drawn with the cast painter, not copied poster art)
function posterTex(lines, o = {}) { return (g, w, h) => { g.fillStyle = o.bg || '#f4e6c0'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.9 + 0.12 * PT.fbm(u, v, 4, 6, 3, 5));
  g.fillStyle = o.band || '#2a4a8a'; g.fillRect(0, 0, w, h * 0.2); txt(g, lines[0], w / 2, h * 0.1, w * 0.9, h * 0.1, { col: '#fff4d8', font: SANS });
  g.save(); g.translate(w * 0.5 - 300 * 0.36, h * 0.2); g.scale(0.36, 0.36); drawNibs(g, {}, { expr: 'happy', pose: 'wave', doctor: 1, t: 4 }); g.restore();
  lines.slice(1).forEach((s, i) => txt(g, s, w / 2, h * (0.62 + i * 0.1), w * 0.9, h * 0.08, { col: i === lines.length - 2 ? '#c8302a' : '#2a2420', font: SANS }));
  g.strokeStyle = '#2a2420'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10); }; }
function paperTex(head, sub) { return (g, w, h) => { g.fillStyle = '#efe8d8'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.9 + 0.1 * PT.fbm(u, v, 5, 5, 3, 2)); txt(g, 'THE DAILY NEWS', w / 2, h * 0.08, w * 0.8, h * 0.07, { col: '#1a1a1a', font: SERIF });
  g.fillStyle = '#1a1a1a'; g.fillRect(w * 0.05, h * 0.13, w * 0.9, 4); txt(g, head, w / 2, h * 0.26, w * 0.9, h * 0.15, { col: '#111', font: SANS }); txt(g, sub, w / 2, h * 0.42, w * 0.9, h * 0.1, { col: '#b8282a', font: SANS });
  g.fillStyle = 'rgba(40,40,40,0.5)'; for (let y = h * 0.52; y < h * 0.95; y += 14) g.fillRect(w * 0.06, y, w * 0.4, 6); for (let y = h * 0.52; y < h * 0.95; y += 14) g.fillRect(w * 0.54, y, w * 0.4, 6); }; }
function boardTex(lines, o = {}) { return (g, w, h) => { g.fillStyle = o.bg || '#1e2a22'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.9 + 0.15 * PT.fbm(u, v, 5, 3, 3, 9)); g.strokeStyle = o.rim || '#8a6040'; g.lineWidth = h * 0.06; g.strokeRect(0, 0, w, h);
  lines.forEach((s, i) => txt(g, s, w / 2, h * (0.5 - 0.16 * (lines.length - 1) + i * 0.32), w * 0.86, h * 0.24, { col: (o.cols || [])[i] || '#f4f0e0', font: o.font || SANS })); }; }
function mapTex(g, w, h) { g.fillStyle = '#c8d8d8'; g.fillRect(0, 0, w, h); const R = PT.rng(11); g.fillStyle = '#e8dcb0'; g.strokeStyle = '#6a5a3a'; g.lineWidth = 3;
  for (const [cx, cy, s] of [[0.3, 0.35, 0.18], [0.65, 0.55, 0.32], [0.2, 0.75, 0.12], [0.85, 0.2, 0.15]]) { g.beginPath(); for (let i = 0; i <= 18; i++) { const a = i / 18 * TAU, r = s * w * (0.7 + 0.3 * R()); g.lineTo(cx * w + Math.cos(a) * r, cy * h + Math.sin(a) * r * 0.8); } g.closePath(); g.fill(); g.stroke(); }
  g.strokeStyle = 'rgba(60,60,90,0.35)'; g.lineWidth = 1.5; for (let x = 0; x < w; x += w / 10) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += h / 7) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.fillStyle = '#c8302a'; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(w * (0.2 + R() * 0.6), h * (0.2 + R() * 0.6), 7, 0, TAU); g.fill(); } }
function stripeTex(c1, c2, n = 8) { return (g, w, h) => { for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? c2 : c1; g.fillRect(i * w / n, 0, w / n + 1, h); } }; }

function materials() { const { toon, mkTex: T } = H, C = H.M, m = { ...C }, vc = C.vc, em = C.em;
  m.grass = toon({ map: T(512, 512, (g, w, h) => PT.grass(g, w, h, { base: '#2e4a2a' }), [1 / 6, 1 / 6]) }); m.tarmac = vc({ map: T(256, 512, (g, w, h) => { g.fillStyle = '#2e3036'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.85 + 0.2 * PT.fbm(u, v, 6, 12, 3, 4)); g.fillStyle = 'rgba(230,230,220,0.55)'; g.fillRect(w * 0.48, 0, w * 0.04, h * 0.5); }, [1, 1]) });
  m.paint = vc(); m.dark = vc({ emissive: 0x040406 }); m.plane = vc({ emissive: 0x141a2c }); m.glass = toon({ color: 0x9ab8e8, transparent: true, opacity: 0.35, depthWrite: false, emissive: 0x1a2a4a });
  m.sand = vc({ map: T(256, 256, (g, w, h) => PT.fabric(g, w, h, { base: '#b8a070', seed: 4 })) }); m.wood = vc({ map: T(512, 512, (g, w, h) => PT.planks(g, w, h, { base: '#7a5638', n: 8, seed: 51 })) });
  m.metal = vc({ map: T(256, 256, (g, w, h) => PT.metal(g, w, h, { base: '#6a6e74' })) }); m.corr = vc({ map: T(512, 256, stripeTex('#5a6058', '#4a5048', 24)) });
  m.brick = vc({ map: T(512, 512, (g, w, h) => PT.brick(g, w, h, { base: '#7a3a2a' }), [1, 1]) }); m.brickWin = vc({ map: T(512, 512, brickWinTex) }); m.pave = toon({ map: T(512, 512, (g, w, h) => PT.stone(g, w, h, { base: '#5a5660' }), [1 / 1.2, 1 / 1.2]) });
  m.carrot = vc({ emissive: 0x2a0e00 }); m.leaf = vc({ emissive: 0x061206 }); m.crate = vc({ map: T(256, 256, (g, w, h) => PT.planks(g, w, h, { base: '#b08858', n: 4, seed: 7 })) });
  m.panel = vc({ map: T(512, 512, (g, w, h) => PT.planks(g, w, h, { base: '#4a2e22', n: 6, seed: 23 })) }); m.floor = vc({ map: T(512, 512, (g, w, h) => PT.planks(g, w, h, { base: '#5a3e2a', n: 10, seed: 31 })) });
  m.skyN = new THREE.MeshBasicMaterial({ map: T(1024, 512, nightSky({ clouds: 1, mx: 0.62, my: 0.3, mr: 0.08 })), fog: false });
  m.skyA = new THREE.MeshBasicMaterial({ map: T(1024, 512, nightSky({ ground: '#060a10', mx: 0.72, seed: 5 })), fog: false });
  m.skyS = new THREE.MeshBasicMaterial({ map: T(1024, 512, nightSky({ city: 1, mx: 0.3, my: 0.18, seed: 13, hor: '#1a2462' })), fog: false });
  m.skyD = new THREE.MeshBasicMaterial({ map: T(1024, 512, daySky), fog: false });
  m.scope0 = new THREE.MeshBasicMaterial({ map: T(256, 256, scopeTex(0)), fog: false }); m.scope1 = new THREE.MeshBasicMaterial({ map: T(256, 256, scopeTex(1)), fog: false }); m.scope2 = new THREE.MeshBasicMaterial({ map: T(256, 256, scopeTex(2)), fog: false });
  for (const k of ['scope1', 'scope2']) m[k].color.setScalar(1.25);
  m.dials = em(T(384, 256, dialTex), 0x606060); m.dials.emissiveIntensity = 0.9;
  m.roundel = new THREE.MeshBasicMaterial({ map: T(128, 128, roundelTex), transparent: true, fog: false }); m.roundel.color.setScalar(0.55);
  m.cloth = vc({ map: T(256, 256, (g, w, h) => PT.fabric(g, w, h, { base: '#3a4a34', seed: 3 })) });
  m.poster = em(T(400, 600, posterTex(['MINISTRY OF FOOD', 'CARROTS', 'keep you healthy', 'and help you SEE', 'in the BLACKOUT'])), 0x3a3020); m.poster.emissiveIntensity = 0.45;
  m.posterB = em(T(400, 600, posterTex(['DOCTOR CARROT', 'EAT MORE', 'CARROTS', 'the children\'s best friend', 'TODAY!'], { band: '#c8302a', bg: '#f6ecd0' })), 0x3a3020); m.posterB.emissiveIntensity = 0.45;
  m.paper = em(T(400, 560, paperTex('"CAT\'S EYES"', 'NIGHT ACE: CARROTS!')), 0x3a3830); m.paper.emissiveIntensity = 0.8;
  m.newsBoard = em(T(400, 300, boardTex(['NIGHT ACE', '"CAT\'S EYES"', 'EATS CARROTS'], { bg: '#f2ece0', cols: ['#1a1a1a', '#c8302a', '#1a1a1a'], rim: '#1a1a1a' })), 0x3a3830); m.newsBoard.emissiveIntensity = 0.35;
  m.chalk = em(T(512, 320, boardTex(['CARROTS', 'PLENTY!'], { cols: ['#ffb060', '#f4f0e0'] })), 0x202020); m.chalk.emissiveIntensity = 0.7;
  m.mapW = em(T(512, 384, mapTex), 0x202020); m.mapW.emissiveIntensity = 0.6;
  m.awn = vc({ map: T(512, 256, stripeTex('#2a7a4a', '#cfc4aa', 10)) }); m.red = vc({ emissive: 0x200404 });
  m.cloud = toon({ color: 0x5a6aa8, emissive: 0x1a2244, transparent: true, opacity: 0.92 }); m.beam = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffe080).multiplyScalar(2.2), fog: false });
  m.propDisc = new THREE.MeshBasicMaterial({ color: 0x9aa0b0, transparent: true, opacity: 0.07, depthWrite: false, side: THREE.DoubleSide });
  return m; }

// ---------------------------------------------------------------- shared props
function carrot3(K, x, y, z, s, R, rx = 0, ry = 0, rz = 0) { const tilt = [rx, ry + R() * 6, rz];
  K.put(M.carrot, new THREE.ConeGeometry(0.035 * s, 0.24 * s, 8), x, y, z, Math.PI + tilt[0], tilt[1], tilt[2], 1, 1, 1, [0xf27a1a, 0xe86a10, 0xff8a2a][(R() * 3) | 0]); }
function carrotPile(K, cx, cy, cz, sx, sz, n, R, s = 1) { for (let i = 0; i < n; i++) { const u = R() * 2 - 1, v = R() * 2 - 1, hgt = cy + 0.12 * s * (1 - Math.max(Math.abs(u), Math.abs(v))) * 2;
  carrot3(K, cx + u * sx, hgt, cz + v * sz, s, R, Math.PI / 2 + (R() - 0.5) * 0.8, 0, (R() - 0.5) * 0.6); if (i % 3 === 0) K.put(M.leaf, sph(0.03 * s, 6, 4), cx + u * sx, hgt + 0.02, cz + v * sz + 0.12 * s, 0, 0, 0, 1.4, 0.6, 1.4, 0x3a8a2a); } }
function sandbags(K, x, z, n, ry, R) { K.at(x, 0, z, ry, () => { for (let r = 0; r < 3; r++) for (let i = 0; i < n - r; i++) K.put(M.sand, lumpGeo(3 + i, 1, 0.12), (i - (n - r - 1) / 2) * 0.5, 0.13 + r * 0.22, 0, 0, R() * 0.3, 0, 0.26, 0.12, 0.17, 0xffffff); }); }
// a twin-engine aircraft built along +z (nose at +z), origin at the centre of the wing; kind 'fighter' (matte black night fighter,
// roundels) or 'bomber' (grey-green, glazed nose, no insignia). Returns { g, props }
function aircraft(parent, kind) { const g = new THREE.Group(); parent.add(g); const K = new Kit(), F = kind === 'fighter', col = F ? 0x3a3e4a : 0x5a6454, low = F ? 0x1a1c20 : 0x8a96a0, L = F ? 6.2 : 8.2, S = F ? 8.8 : 11.5;
  K.put(M.plane, cyl(F ? 0.42 : 0.5, F ? 0.2 : 0.22, L * 0.7, 14), 0, 0, -L * 0.2, Math.PI / 2, 0, 0, 1, 1, 1, col);
  K.put(M.plane, sph(F ? 0.42 : 0.5, 14, 10), 0, 0, L * 0.15, 0, 0, 0, 1, 1, F ? 1.6 : 1.3, col);
  if (!F) K.put(M.glass, sph(0.5, 14, 10), 0, 0.02, L * 0.24, 0, 0, 0, 0.92, 0.92, 1.0, 0xffffff);
  K.put(M.glass, sph(0.32, 12, 8), 0, F ? 0.36 : 0.44, L * (F ? 0.08 : 0.12), 0, 0, 0, 1, 0.7, 1.8, 0xffffff);
  K.box(M.plane, -S / 2, S / 2, -0.06, 0.06, -0.6, 0.6, col, 0.04); K.box(M.plane, -S / 2 - 0.02, S / 2 + 0.02, -0.07, -0.05, -0.62, 0.62, low, 0.02);
  K.box(M.plane, -S * 0.2, S * 0.2, -0.04, 0.04, -L * 0.55 - 0.4, -L * 0.55 + 0.25, col, 0.03); K.box(M.plane, -0.04, 0.04, 0, 1.2, -L * 0.55 - 0.45, -L * 0.55 + 0.3, col, 0.03);
  const props = [];
  for (const s of [-1, 1]) { const x = s * S * 0.2; K.put(M.plane, cyl(0.38, 0.26, 2.0, 14), x, -0.05, 0.25, Math.PI / 2, 0, 0, 1, 1, 1, col); K.put(M.plane, sph(0.38, 12, 8), x, -0.05, 1.25, 0, 0, 0, 1, 1, 0.7, col); K.put(M.metal, sph(0.12, 8, 6), x, -0.05, 1.5, 0, 0, 0, 1, 1, 1.4, 0x9aa0a8);
    const pg = new THREE.Group(); pg.position.set(x, -0.05, 1.55); g.add(pg); const pd = mesh(pg, new THREE.CircleGeometry(0.95, 28), M.propDisc, 0, 0, 0, 0, 0, 0, false); pd.renderOrder = 4;
    for (let b = 0; b < 3; b++) { const bl = mesh(pg, new THREE.BoxGeometry(0.1, 0.9, 0.03), M.plane, 0, 0.45, 0, 0, 0, 0, false); bl.position.set(Math.sin(b * TAU / 3) * 0.45, Math.cos(b * TAU / 3) * 0.45, 0); bl.rotation.z = -b * TAU / 3; bl.material = M.plane; }
    props.push(pg); }
  K.build(g);
  if (F) for (const s of [-1, 1]) { const r = mesh(g, plane(0.9, 0.9), M.roundel, s * S * 0.36, 0.075, 0, -Math.PI / 2, 0, 0, false); r.renderOrder = 3; const r2 = mesh(g, plane(0.6, 0.6), M.roundel, s * 0.43, 0.05, -L * 0.25, 0, s * Math.PI / 2, 0, false); r2.renderOrder = 3; }
  return { g, props }; }

// ================================================================= COCKPIT
function buildCockpit(root) { const R = PT.rng(1940), K = new Kit();
  // sky dome outside + cloud deck far below
  mesh(root, new THREE.SphereGeometry(220, 32, 16, 0, TAU, 0, Math.PI * 0.62), M.skyN, 0, -40, 0, 0, -1.2, 0, false).material.side = THREE.BackSide;
  for (let i = 0; i < 40; i++) { const a = R() * TAU, d = 30 + R() * 140; K.put(M.cloud, lumpGeo(i % 9, 1, 0.3), Math.cos(a) * d, -18 - R() * 6, Math.sin(a) * d - 40, 0, R() * 6, 0, 8 + R() * 14, 1.6 + R() * 1.5, 6 + R() * 10, 0xffffff); }
  // cockpit tub: side walls, floor, seat back, canopy ribs (the glazing itself is left open)
  for (const s of [-1, 1]) K.box(M.dark, s * 0.62 - 0.06, s * 0.62 + 0.06, 0, 1.18, -1.4, 1.2, 0x2a2c32, 0.03);
  K.box(M.dark, -0.6, 0.6, -0.02, 0.06, -1.4, 1.2, 0x1a1a1e, 0.02); K.box(M.dark, -0.32, 0.32, 0.3, 1.25, 0.65, 0.75, 0x3a3a40, 0.04);
  for (const z of [-1.3, -0.5, 0.4]) { const pts = []; for (let i = 0; i <= 10; i++) { const a = Math.PI * i / 10; pts.push([Math.cos(a) * 0.64, 1.18 + Math.sin(a) * 0.55, z]); } for (let i = 0; i < 10; i++) K.beam(M.dark, pts[i], pts[i + 1], 0.035, 0x18181c); }
  K.beam(M.dark, [0, 1.73, -1.3], [0, 1.73, 0.4], 0.035, 0x18181c);
  // nose + engine nacelles seen beyond the panel
  K.put(M.dark, sph(0.7, 14, 10), 0, 0.75, -2.3, 0, 0, 0, 0.9, 0.6, 1.6, 0x202228); for (const s of [-1, 1]) { K.put(M.dark, cyl(0.38, 0.3, 2.2, 14), s * 2.0, 0.65, -1.4, Math.PI / 2, 0, 0, 1, 1, 1, 0x24262c); K.box(M.dark, s * 0.6, s * 4.6, 0.62, 0.72, -1.5, -0.4, 0x24262c, 0.03); }
  // instrument panel with luminous dials, and the radar console: two scope hoods (the secret)
  K.box(M.dark, -0.6, 0.6, 0.72, 1.18, -1.02, -0.92, 0x1c1c22, 0.03);
  // radar console on the right wall, its two scopes facing the pilot (the secret)
  K.box(M.metal, 0.38, 0.58, 0.72, 1.2, -0.62, 0.02, 0x3a3e44, 0.03); for (const z of [-0.43, -0.17]) K.put(M.dark, cyl(0.12, 0.13, 0.08, 18, true), 0.36, 0.98, z, 0, 0, Math.PI / 2, 1, 1, 1, 0x101014);
  K.put(M.metal, cyl(0.02, 0.02, 0.5, 8), 0, 0.3, 0.1, 0.3, 0, 0, 1, 1, 1, 0x2a2a30); K.box(M.dark, -0.16, 0.16, 0.55, 0.6, 0.18, 0.22, 0x1a1a1e, 0.02);
  K.build(root);
  mesh(root, plane(1.12, 0.42), M.dials, 0, 0.95, -0.915, 0, 0, 0, false);
  const scopes = [-0.43, -0.17].map((z) => mesh(root, new THREE.CircleGeometry(0.11, 28), M.scope0, 0.315, 0.98, z, 0, -Math.PI / 2, 0, false));
  const sglow = [-0.43, -0.17].map((z) => glowAt(root, [0.3, 0.98, z], 0.26, '#60ff90', 0));
  // cloth cover over the scopes (slides off upward)
  const cover = new THREE.Group(); cover.position.set(0.36, 0.98, -0.3); root.add(cover); const K2 = new Kit(); K2.put(M.cloth, sph(0.3, 14, 8), 0, 0, 0, 0, 0, 0, 0.35, 0.62, 0.95, 0xffffff); K2.build(cover);
  // the bomber ahead (moonlit silhouette)
  const tgt = aircraft(root, 'bomber'); tgt.g.position.set(1.5, 2.6, -26); tgt.g.rotation.set(0.04, Math.PI, 0.05);
  const moonG = glowAt(root, [-30, 40, -110], 60, '#c8d8ff', 0.25);
  return { scopes, sglow, cover, target: tgt, moonG };
}

// ================================================================= AIRFIELD
function buildAirfield(root) { const R = PT.rng(604), K = new Kit();
  const gr = mesh(root, planeUV(300, 300, 50, 50), M.grass, 0, 0, -100, -Math.PI / 2, 0, 0, false); gr.receiveShadow = true;
  const rw = mesh(root, planeUV(9, 200, 3, 60), M.tarmac, 0.5, 0.01, -96, -Math.PI / 2, 0, 0, false); rw.receiveShadow = true;
  const lamps = []; for (let z = 4; z > -120; z -= 4.5) for (const s of [-1, 1]) { K.put(M.metal, cyl(0.05, 0.06, 0.18, 6), 0.5 + s * 4.7, 0.09, z, 0, 0, 0, 1, 1, 1, 0x2a2a2a); lamps.push([0.5 + s * 4.7, 0.2, z]); }
  // Nissen hangar (half cylinder) on the left, with a dark open mouth
  K.put(M.corr, new THREE.CylinderGeometry(4.2, 4.2, 14, 24, 1, true, -Math.PI / 2, Math.PI), -11, 0, -12, Math.PI / 2, 0, Math.PI / 2, 1, 1, 1, 0xffffff);
  K.box(M.dark, -15.2, -6.8, 0, 3.6, -5.2, -4.9, 0x0a0a0e, 0.02);
  // sandbag pens, fuel drums, a windsock, a searchlight post
  sandbags(K, 4.6, -1.2, 6, 0.4, R); sandbags(K, -3.8, 1.8, 5, -0.3, R);
  for (const [x, z] of [[5.6, 0.6], [6.1, 0.9], [5.8, 1.4]]) K.put(M.metal, cyl(0.3, 0.3, 0.9, 14), x, 0.45, z, 0, 0, 0, 1, 1, 1, [0x4a5a3a, 0x5a4a3a, 0x3a4a3a][(R() * 3) | 0]);
  K.beam(M.metal, [7.5, 0, -6], [7.5, 4.2, -6], 0.05, 0x8a8a8a, true, 6); K.put(M.red, new THREE.ConeGeometry(0.28, 1.2, 10, 1, true), 7.5 + 0.6, 4.0, -6, 0, 0, Math.PI / 2 + 0.25, 1, 1, 1, 0xd8602a);
  K.put(M.metal, cyl(0.6, 0.7, 0.5, 14), -6, 0.25, -26, 0, 0, 0, 1, 1, 1, 0x3a3a3a);
  for (let i = 0; i < 18; i++) { const x = (R() - 0.5) * 90, z = -40 - R() * 60; K.put(M.leaf, lumpGeo(i % 7, 1, 0.3), x, 2 + R(), z, 0, R() * 6, 0, 2 + R() * 2, 2 + R() * 1.5, 2 + R() * 2, 0x14201a); }
  K.build(root);
  const lampG = lamps.map((p) => glowAt(root, p, 0.7, '#ffcf70', 0.5));
  const plane3 = aircraft(root, 'fighter'); plane3.g.position.set(0.6, 1.25, -3.4); plane3.g.rotation.set(-0.12, 0.35, 0);
  const sky = []; for (let i = -1; i <= 1; i++) { const a = i * 0.6; sky.push(mesh(root, plane(400, 200), M.skyA, Math.sin(a) * 160, 60, -160 * Math.cos(a), 0, -a, 0, false)); }
  const beams = [shaftAt(root, [-12, 20, -60], 3, 70, 0, 0.35, 0.3, 0xdde6ff), shaftAt(root, [18, 20, -70], 3, 70, 0, -0.3, 0.26, 0xdde6ff)];
  return { lampG, plane: plane3, beams };
}

// ================================================================= SKY
function buildSky(root) { const R = PT.rng(1941), K = new Kit();
  mesh(root, new THREE.SphereGeometry(300, 32, 16), M.skyN, 0, 0, 0, 0, 0.6, 0, false).material.side = THREE.BackSide;
  for (let i = 0; i < 90; i++) { const x = (R() - 0.5) * 200, z = -R() * 200 + 40; K.put(M.cloud, lumpGeo(i % 9, 1, 0.3), x, -9 - R() * 5, z, 0, R() * 6, 0, 6 + R() * 12, 1.4 + R() * 1.8, 5 + R() * 9, R() < 0.5 ? 0xffffff : 0xd8e0ff); }
  for (let i = 0; i < 14; i++) { const x = (R() - 0.5) * 60, z = -20 - R() * 60; K.put(M.cloud, lumpGeo(i % 9, 1, 0.3), x, 2 + R() * 6, z, 0, R() * 6, 0, 3 + R() * 5, 0.5 + R() * 0.6, 2 + R() * 3, 0xd0d8ff); }
  K.build(root);
  const fighter = aircraft(root, 'fighter'), b1 = aircraft(root, 'bomber'), b2 = aircraft(root, 'bomber');
  const tracer = new THREE.Group(); root.add(tracer); for (let i = 0; i < 6; i++) { const t = nond(mesh(tracer, new THREE.BoxGeometry(0.05, 0.05, 1.6), M.beam, (i % 2 ? 1 : -1) * 0.25, 0, -i * 3.2, 0, 0, 0, false)); t.renderOrder = 6; } tracer.visible = false;
  const moonG = glowAt(root, [-60, 80, -200], 120, '#c8d8ff', 0.2);
  return { fighter, b1, b2, tracer, moonG };
}

// ================================================================= STREET
function buildStreet(root) { const R = PT.rng(1941), K = new Kit();
  const gr = mesh(root, planeUV(80, 60, 80 / 1.2, 60 / 1.2), M.pave, 0, 0, -10, -Math.PI / 2, 0, 0, false); gr.receiveShadow = true;
  // terrace facade along the back (two storeys of taped windows), doors with sandbags
  for (let i = -4; i <= 4; i++) { const x = i * 2.4; K.box(M.brickWin, x - 1.2, x + 1.2, 0, 3.2, -3.4, -3.0, 0xffffff, 0.01); K.box(M.brickWin, x - 1.2, x + 1.2, 3.2, 6.2, -3.4, -3.0, 0xffffff, 0.01);
    K.box(M.dark, x - 1.25, x + 1.25, 6.2, 6.45, -3.5, -2.9, 0x2a2420, 0.02); K.box(M.wood, x + 0.55, x + 1.05, 0, 1.9, -3.0, -2.95, [0x2a3a5a, 0x4a2a2a, 0x2a4a3a][(i + 4) % 3], 0.01); K.box(M.pave, x - 1.2, x + 1.2, 0, 0.12, -3.0, -2.2, 0x8a8690, 0.01);
    K.box(M.dark, x + 0.2, x + 0.3, 6.45, 7.1, -3.3, -3.1, 0x3a2a24, 0.02); }
  sandbags(K, 1.8, -2.6, 4, 0, R); sandbags(K, -4.8, -2.6, 4, 0, R);
  // hooded lamp post (blackout), pillar box, newsstand with the CAT'S EYES board, poster hoarding
  K.beam(M.metal, [-1.6, 0, -1.6], [-1.6, 3.6, -1.6], 0.06, 0x1e2a24, true, 8); K.beam(M.metal, [-1.6, 3.6, -1.6], [-1.15, 3.6, -1.6], 0.04, 0x1e2a24); K.put(M.metal, new THREE.ConeGeometry(0.22, 0.24, 10), -1.15, 3.5, -1.6, 0, 0, 0, 1, 1, 1, 0x1e2a24);
  for (const y of [0.15, 1.2]) K.box(M.paint, -1.62 - 0.05, -1.62 + 0.05, y, y + 0.25, -1.66, -1.54, 0xf2f2ea, 0.01);
  K.put(M.red, cyl(0.24, 0.26, 1.3, 16), 3.4, 0.65, -2.0, 0, 0, 0, 1, 1, 1, 0xc8202a); K.put(M.red, sph(0.25, 16, 8), 3.4, 1.3, -2.0, 0, 0, 0, 1, 0.5, 1, 0xc8202a); K.box(M.dark, 3.28, 3.52, 1.0, 1.05, -1.78, -1.74, 0x101010, 0.005);
  K.box(M.wood, 0.0, 1.2, 0, 1.0, -2.2, -1.6, 0x5a3a24, 0.02); K.box(M.wood, 0.05, 1.15, 1.0, 1.06, -2.25, -1.55, 0x4a2a1a, 0.02); for (let i = 0; i < 6; i++) K.box(M.paint, 0.1 + i * 0.17, 0.24 + i * 0.17, 1.06, 1.1, -2.1, -1.75, 0xeee8d8, 0.005);
  K.box(M.wood, -4.2, -2.2, 0.3, 2.9, -2.98, -2.9, 0x3a2a20, 0.02);
  K.build(root);
  const posters = [mesh(root, plane(0.85, 1.28), M.poster, -3.7, 1.6, -2.88, 0, 0, 0, false), mesh(root, plane(0.85, 1.28), M.posterB, -2.7, 1.6, -2.88, 0, 0, 0.02, false)];
  const board = mesh(root, plane(0.9, 0.68), M.newsBoard, 0.6, 0.55, -1.52, 0, 0, 0, false);
  const lampG = glowAt(root, [-1.15, 3.36, -1.6], 1.0, '#ffd890', 0.35);
  const sky = mesh(root, plane(300, 150), M.skyS, 0, 40, -90, 0, 0, 0, false);
  const beams = [shaftAt(root, [-10, 18, -60], 2.5, 60, 0, 0.3, 0.26, 0xdde6ff), shaftAt(root, [12, 18, -60], 2.5, 60, 0, -0.42, 0.22, 0xdde6ff)];
  const dust = motes(root, 40, [-4, 4, 0.5, 3.5, -3, 1], 41, 0.008);
  return { posters, board, lampG, beams, dust };
}

// ================================================================= HQ
function buildHQ(root) { const R = PT.rng(1940), K = new Kit();
  K.box(M.floor, -4, 4, -0.05, 0, -4, 3, 0xffffff, 0.01); K.box(M.panel, -4, 4, 0, 3.4, -3.1, -3.0, 0xffffff, 0.01); for (const s of [-1, 1]) K.box(M.panel, s * 3.9 - 0.05, s * 3.9 + 0.05, 0, 3.4, -3.1, 3, 0xffffff, 0.01);
  K.box(M.wood, -4, 4, 0.9, 0.98, -3.0, -2.95, 0x3a2018, 0.01);
  // desk with lamp, papers, telephone; chair; filing cabinet; window with night
  K.box(M.wood, -1.1, 1.1, 0.74, 0.8, -1.9, -1.0, 0x4a2a1a, 0.02); for (const [x, z] of [[-1.0, -1.8], [1.0, -1.8], [-1.0, -1.1], [1.0, -1.1]]) K.box(M.wood, x - 0.05, x + 0.05, 0, 0.74, z - 0.05, z + 0.05, 0x3a2014, 0.01);
  K.put(M.metal, cyl(0.08, 0.1, 0.03, 12), 0.75, 0.82, -1.65, 0, 0, 0, 1, 1, 1, 0x8a7a3a); K.beam(M.metal, [0.75, 0.82, -1.65], [0.75, 1.1, -1.65], 0.015, 0x8a7a3a); K.put(M.paint, cyl(0.06, 0.16, 0.12, 14, true), 0.75, 1.12, -1.6, 0.4, 0, 0, 1, 1, 1, 0x1a6a3a);
  K.box(M.paint, -0.6, -0.1, 0.8, 0.81, -1.7, -1.3, 0xf2ece0, 0.002); K.put(M.dark, sph(0.07, 10, 8), -0.85, 0.86, -1.65, 0, 0, 0, 1.3, 0.6, 1, 0x101010);
  K.box(M.metal, 2.6, 3.4, 0, 1.4, -2.9, -2.4, 0x5a5e58, 0.02); for (const y of [0.3, 0.75, 1.2]) K.box(M.metal, 2.9, 3.1, y, y + 0.04, -2.39, -2.37, 0xc8c8c0, 0.005);
  K.box(M.dark, -3.6, -2.0, 1.2, 2.8, -3.0, -2.98, 0x0a0c1a, 0.005); K.box(M.wood, -3.65, -1.95, 1.95, 2.05, -2.99, -2.95, 0x3a2018, 0.005); K.box(M.wood, -2.85, -2.75, 1.2, 2.8, -2.99, -2.95, 0x3a2018, 0.005);
  K.build(root);
  const map = mesh(root, plane(1.7, 1.25), M.mapW, 0.4, 2.0, -2.94, 0, 0, 0, false);
  const lampG = glowAt(root, [0.75, 1.05, -1.5], 1.2, '#ffd890', 0.55);
  const dust = motes(root, 30, [-2, 2, 0.8, 2.6, -2.5, 0], 21, 0.007);
  return { map, lampG, dust };
}

// ================================================================= MARKET
function buildMarket(root) { const R = PT.rng(1941), K = new Kit();
  const gr = mesh(root, planeUV(80, 60, 80 / 1.2, 60 / 1.2), M.pave, 0, 0, -10, -Math.PI / 2, 0, 0, false); gr.receiveShadow = true;
  // shop front backdrop: brick with big windows, awning on posts over the stall
  for (let i = -3; i <= 3; i++) { const x = i * 2.6; K.box(M.brick, x - 1.3, x + 1.3, 0, 5.4, -3.6, -3.2, 0xffffff, 0.01); K.box(M.dark, x - 0.9, x + 0.9, 0.6, 2.4, -3.2, -3.15, 0x1a2a3a, 0.01); K.box(M.wood, x - 1.0, x + 1.0, 2.4, 2.6, -3.2, -3.1, 0x2a5a3a, 0.01); }
  K.put(M.awn, new THREE.BoxGeometry(5.6, 0.05, 2.2), 0, 2.6, -1.9, -0.28, 0, 0, 1, 1, 1, 0xffffff); for (const x of [-2.7, 2.7]) K.beam(M.wood, [x, 0, -0.9], [x, 2.35, -0.9], 0.05, 0x3a2a1e, true, 6);
  for (let i = 0; i < 14; i++) K.put(M.awn, new THREE.ConeGeometry(0.2, 0.22, 3), -2.6 + i * 0.4, 2.2, -0.82, Math.PI, 0, 0, 1, 1, 1, i % 2 ? 0xf2ece0 : 0x2a7a4a);
  // stall: tiers of crates heaped with carrots, a big carrot mountain behind, sacks, a chalkboard
  for (const [x, y, z] of [[-1.7, 0, -1.2], [-0.55, 0, -1.2], [0.6, 0, -1.2], [1.75, 0, -1.2], [-1.15, 0.5, -1.9], [0.0, 0.5, -1.9], [1.15, 0.5, -1.9]]) { K.box(M.crate, x - 0.52, x + 0.52, y, y + 0.5, z - 0.32, z + 0.32, 0xffffff, 0.02); carrotPile(K, x, y + 0.5, z, 0.42, 0.24, 26, R, 1.1); }
  carrotPile(K, 0, 1.0, -2.6, 2.2, 0.4, 220, R, 1.5); for (let i = 0; i < 40; i++) carrot3(K, (R() - 0.5) * 3.6, 1.05 + R() * 0.22, -2.6 + (R() - 0.5) * 0.6, 1.6, R, Math.PI / 2 + (R() - 0.5), 0, (R() - 0.5));
  for (const [x, z] of [[-2.6, -0.6], [2.5, -0.5]]) K.put(M.sand, lumpGeo(5, 1, 0.15), x, 0.3, z, 0, R() * 3, 0, 0.3, 0.36, 0.3, 0xffffff);
  K.beam(M.wood, [2.2, 0, -0.2], [2.05, 1.1, -0.35], 0.04, 0x3a2a1e); K.beam(M.wood, [2.9, 0, -0.2], [3.05, 1.1, -0.35], 0.04, 0x3a2a1e);
  K.build(root);
  const chalk = mesh(root, plane(0.95, 0.6), M.chalk, 2.55, 0.85, -0.3, -0.18, -0.25, 0, false);
  const posters = [mesh(root, plane(0.9, 1.35), M.poster, -3.4, 1.55, -3.14, 0, 0, 0, false), mesh(root, plane(0.9, 1.35), M.posterB, 3.5, 1.55, -3.14, 0, 0, 0, false)];
  const sky = mesh(root, plane(300, 150), M.skyD, 0, 40, -60, 0, 0, 0, false);
  const dust = motes(root, 50, [-3, 3, 0.5, 3, -2.5, 1], 31, 0.009);
  return { chalk, posters, dust };
}

// ================================================================= lights, grades, API
const SET_LIGHT = {
  cockpit: { top: '#02040e', hor: '#0a1030', fog: '#0a1236', fogN: 40, fogF: 400, sky: '#5a70d0', ground: '#1a2030', hemiI: 0.62, fillCol: '#5a70e0', fillI: 0.5, sunCol: '#b0c4ff', sunI: 2.2, az: -40, el: 32, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#e8ecff', fxTint: '#ffffff', shafts: 0 },
  airfield: { top: '#03061c', hor: '#2a3a86', fog: '#101a44', fogN: 30, fogF: 300, sky: '#5a70d0', ground: '#14202a', hemiI: 0.8, fillCol: '#5a70e0', fillI: 0.6, sunCol: '#c8d4ff', sunI: 3.4, az: 40, el: 36, disc: '#000000', clouds: false, stars: 0, cardTint: '#e8ecff', fxTint: '#ffffff', shafts: 0 },
  sky: { top: '#03061c', hor: '#2a3a86', fog: '#141e50', fogN: 60, fogF: 500, sky: '#6a80e0', ground: '#2a3060', hemiI: 0.8, fillCol: '#6a78e0', fillI: 0.5, sunCol: '#c8d4ff', sunI: 2.8, az: -50, el: 40, disc: '#000000', clouds: false, stars: 0, cardTint: '#e8ecff', fxTint: '#ffffff', shafts: 0 },
  street: { top: '#03061c', hor: '#1a2462', fog: '#0e1440', fogN: 20, fogF: 160, sky: '#5a68d0', ground: '#1a1a2a', hemiI: 0.72, fillCol: '#5a68e0', fillI: 0.5, sunCol: '#aabcff', sunI: 2.3, az: 30, el: 38, disc: '#000000', clouds: false, stars: 0, cardTint: '#ecebff', fxTint: '#ffffff', shafts: 0 },
  hq: { top: '#000000', hor: '#1a1410', fog: '#1a1410', fogN: 8, fogF: 40, sky: '#ffd8a0', ground: '#2a2018', hemiI: 0.72, fillCol: '#6a70c0', fillI: 0.4, sunCol: '#ffd8a0', sunI: 1.7, az: -30, el: 40, disc: '#000000', clouds: false, shadow: true, stars: 0, cardTint: '#fff0e0', fxTint: '#ffffff', shafts: 0 },
  market: { top: '#3a74d8', hor: '#f2e6cc', fog: '#e8e0d8', fogN: 30, fogF: 200, sky: '#a8c0f0', ground: '#6a5a48', hemiI: 0.82, fillCol: '#7d93e6', fillI: 0.36, sunCol: '#fff0d0', sunI: 3.7, az: 35, el: 40, disc: '#fffbe8', discSize: 0.002, clouds: true, stars: 0, cardTint: '#ffffff', fxTint: '#ffffff', shafts: 0 },
};
// premium look: deep shadows (tiny lift), strong S-curve, rich saturation, warm/cool split tones (green radar glow, moonlit blue), no milky haze
const SET_GRADE = {
  cockpit: { look: 'night', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.2, con: 1.34, sat: 1.26, lift: [0.004, 0.009, 0.02], tS: ['#1a2a8a', 0.26], tH: ['#b8ffc8', 0.08], bloom: [0.52, 0.62], hal: [0.3, '#60ff90'], vig: [0.46, 0.4, '#020410'] } },
  airfield: { look: 'night', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.18, con: 1.34, sat: 1.22, lift: [0.006, 0.008, 0.022], tS: ['#1a2a8a', 0.26], tH: ['#ffd090', 0.12], bloom: [0.5, 0.66], hal: [0.3, '#ffb060'], vig: [0.4, 0.42, '#04061a'] } },
  sky: { look: 'night', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.16, con: 1.32, sat: 1.22, lift: [0.006, 0.008, 0.024], tS: ['#1a2a9a', 0.24], tH: ['#e0e8ff', 0.08], bloom: [0.48, 0.66], hal: [0.24, '#ffd080'], vig: [0.38, 0.44, '#04061a'] } },
  street: { look: 'night', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.2, con: 1.34, sat: 1.24, lift: [0.007, 0.007, 0.022], tS: ['#2a1a8a', 0.24], tH: ['#ffc890', 0.12], bloom: [0.5, 0.66], hal: [0.3, '#ff9a50'], vig: [0.4, 0.42, '#06041a'] } },
  hq: { look: 'office', over: { satS: 0.95, satH: 0.92, piv: 0.4, exp: 1.14, con: 1.34, sat: 1.2, lift: [0.012, 0.008, 0.012], tS: ['#2a1a4a', 0.2], tH: ['#ffd090', 0.12], bloom: [0.5, 0.7], hal: [0.32, '#ffb050'], vig: [0.44, 0.42, '#0a0604'] } },
  market: { look: 'day', over: { satS: 0.95, satH: 0.92, piv: 0.4, lift: [0.01, 0.008, 0.014], exp: 1.02, con: 1.30, sat: 1.28, tS: ['#3a3a7a', 0.14], tH: ['#ffe0b8', 0.07], bloom: [0.4, 0.82], vig: [0.26, 0.5, '#2a2a4a'] } },
};

export function buildCC(ctx) {
  initDoh(ctx); ({ THREE, PT } = H); M = materials();
  const ST = { scope: 0 };
  let ck, af, sk, stt, hq, mk;
  const API = makeAPI(ctx, { prefix: 'cc_', origin: CC_ORIGIN, groupOf: GROUP_OF, light: SET_LIGHT, grade: SET_GRADE,
    base: { cockpit: 'office', airfield: 'day', sky: 'day', street: 'day', hq: 'office', market: 'day' },
    practicals: (name, F, W3) => { const fl = 1 + 0.05 * Math.sin(F * 0.7) + 0.03 * Math.sin(F * 1.9);
      if (name === 'cockpit') return [{ p: W3('cockpit', [-0.05, 1.05, -0.3]), col: '#60ff90', I: (0.2 + 3.4 * Math.max(0, Math.min(1, ST.scope) - 0.3) / 0.7) * fl, d: 2.6 }, { p: W3('cockpit', [0, 1.1, -0.7]), col: '#c8ffd8', I: 1.2, d: 2.2 }, { p: W3('cockpit', [-1.5, 2.6, 1.2]), col: '#8aa0ff', I: 2.4, d: 6 }];
      if (name === 'airfield') return [{ p: W3('airfield', [-3, 2.5, 2]), col: '#ffc070', I: 3.2 * fl, d: 9 }, { p: W3('airfield', [3, 3.5, 3]), col: '#8aa0ff', I: 2.6, d: 10 }, { p: W3('airfield', [-2.5, 3.2, -1.0]), col: '#ffd890', I: 4.5, d: 9 }, { p: W3('airfield', [4.0, 2.0, -6.0]), col: '#9ab0ff', I: 3.5, d: 9 }];
      if (name === 'sky') return [];
      if (name === 'street') return [{ p: W3('street', [-1.15, 3.2, -1.4]), col: '#ffc070', I: 3.4 * fl, d: 6 }, { p: W3('street', [1.5, 3.2, 3]), col: '#8a98ff', I: 2.2, d: 9 }, { p: W3('street', [-3.2, 2.0, -1.8]), col: '#ffd8a0', I: 1.4, d: 3 }];
      if (name === 'hq') return [{ p: W3('hq', [0.75, 1.05, -1.45]), col: '#ffd890', I: 4.2 * fl, d: 5 }, { p: W3('hq', [-2.8, 2.2, -1.5]), col: '#6a78d0', I: 1.4, d: 5 }, { p: W3('hq', [1.5, 2.4, 1.6]), col: '#ffc890', I: 1.0, d: 6 }];
      if (name === 'market') return [{ p: W3('market', [0, 2.2, 1.2]), col: '#fff0d8', I: 2.2, d: 8 }, { p: W3('market', [0, 2.0, -1.0]), col: '#ffe8c8', I: 2.6, d: 5 }, { p: W3('market', [-1.5, 1.6, 0.5]), col: '#ffd8b0', I: 1.2, d: 5 }];
      return []; },
    tick: (f, cur) => {
      const spin = (P) => P.props.forEach((p, i) => (p.rotation.z = f * 1.7 + i));
      if (cur === 'cockpit' && ck) { const s = ST.scope; ck.scopes.forEach((m, i) => (m.material = s >= 1.5 ? (i ? M.scope2 : M.scope1) : s >= 0.5 ? M.scope1 : M.scope0)); ck.sglow.forEach((g, i) => (g.material.opacity = Math.min(1, s) * (0.5 + 0.08 * Math.sin(f * 0.9 + i)))); spin(ck.target); }
      if (cur === 'airfield' && af) { af.lampG.forEach((g, i) => (g.material.opacity = 0.42 + 0.06 * Math.sin(f * 0.5 + i))); spin(af.plane); af.beams.forEach((b, i) => (b.rotation.z = (i ? -0.3 : 0.35) + 0.25 * Math.sin(f * 0.02 + i * 2))); }
      if (cur === 'sky' && sk) { spin(sk.fighter); spin(sk.b1); spin(sk.b2); }
      if (cur === 'street' && stt) { tickMotes(stt.dust, f, 0.25); stt.beams.forEach((b, i) => (b.rotation.z = (i ? -0.42 : 0.3) + 0.3 * Math.sin(f * 0.018 + i * 2.5))); }
      if (cur === 'hq' && hq) { tickMotes(hq.dust, f, 0.2); hq.lampG.material.opacity = 0.5 + 0.04 * Math.sin(f * 0.7); }
      if (cur === 'market' && mk) tickMotes(mk.dust, f, 0.3); },
    glows: {},
    mood: () => {},
    apply: (v) => { if (v.scope != null) API.setScope(v.scope); if (v.cover != null) API.setCover(v.cover); } });
  ck = buildCockpit(API.groups.cockpit); af = buildAirfield(API.groups.airfield); sk = buildSky(API.groups.sky); stt = buildStreet(API.groups.street); hq = buildHQ(API.groups.hq); mk = buildMarket(API.groups.market);
  API.parts = { ck, af, sk, st: stt, hq, mk };
  API.setScope = (k) => { ST.scope = k; };
  API.setCover = (k) => { const t = clamp01(k); ck.cover.visible = t > 0.02; ck.cover.position.set(0.36 - 0.1 * (1 - t), 0.98 + 0.7 * (1 - t), -0.3 + 0.2 * (1 - t)); ck.cover.rotation.x = -1.0 * (1 - t); };
  // place a part (group-local position, YXZ rotation)
  API.place = (obj, p, r = [0, 0, 0]) => { obj.position.set(p[0], p[1], p[2]); obj.rotation.set(r[0], r[1], r[2], 'YXZ'); };
  API.glows = { cockpit: [...ck.sglow, ck.moonG], airfield: [...af.lampG], sky: [sk.moonG], street: [stt.lampG], hq: [hq.lampG], market: [] };
  API.face = () => { const cam = H.CAM; if (!cam) return; for (const g of API.glows[API.cur] || []) g.quaternion.copy(cam.quaternion); };
  const V = API.V;
  API.views = [
    V('cockpit', [0.25, 1.45, 1.0], [0, 1.0, -2], 50, 1.4, [0, 0.8, -0.6], { scope: 2, cover: 0 }),   // 0 cockpit over the shoulder
    V('airfield', [3.5, 1.6, 7.0], [0, 1.2, -3], 46, 1.0, [0.6, 1.2, -3.4]),                         // 1 airfield, fighter parked
    V('sky', [0, 1, 12], [0, 0, 0], 48, 0.8, [0, 0, 0]),                                              // 2 sky (planes at origin)
    V('street', [0.3, 1.6, 4.5], [-0.5, 1.4, -3], 50, 1.1, [-0.5, 1.2, -2]),                          // 3 blackout street
    V('hq', [0.3, 1.6, 2.4], [0, 1.1, -2.5], 50, 1.2, [0, 1.0, -1.6]),                               // 4 enemy office
    V('market', [0.3, 1.6, 4.4], [0, 1.0, -2], 50, 1.1, [0, 1.0, -1.2]),                             // 5 market stall
  ];
  // sky test default: fighter at origin, bombers ahead
  API.place(sk.fighter.g, [0, 0, 0], [0, 0.6, 0.1]); API.place(sk.b1.g, [-4, 2, -18], [0, Math.PI * 0.9, 0]); API.place(sk.b2.g, [6, 3, -30], [0, Math.PI * 0.9, 0]);
  API.setScope(0); API.setCover(1); API.tick(0);
  return API;
}
