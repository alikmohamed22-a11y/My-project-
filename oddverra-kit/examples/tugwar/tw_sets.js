// tw_sets.js [TW-sets]: sets for "Tug-of-war was an Olympic sport" (Oddverra short). All designs are our own generic stylizations.
//   stadium: a 1908-style London athletics ground: striped mown infield, cinder track, white rail, a roofed grandstand packed with an
//            Edwardian crowd (painted tiers), bunting, pennant poles, a TUG OF WAR board. Centre line + two pull marks on the grass, the
//            3D rope (setRope: shift / slack / dropped) with a red centre rag. Offstage: a three-step podium with medals (setMedals) and
//            a hero duty boot (setBoot lift). Moods 'stadiumDay', 'stadiumGold' (the final), 'stadiumDusk' (dropped).   origin (-182000,0,0)
//   park   : Paris 1900: a lawn under chestnut trees, iron railings, a striped-awning pavilion, gas lamps, a PARIS 1900 board, a
//            rooftop skyline backdrop. Same rope rig (setRope works in whichever set is shown). Mood 'park'.            origin (-182000,0,800)
// Each set: local frame, rope along x at y = ROPE_Y, camera side +z.
import { H, TAU, clamp01, sm, SERIF, SANS, cyl, sph, plane, planeUV, mesh, nond, lumpGeo, txt, grain, glowAt, shaftAt, motes, tickMotes, makeAPI, initDoh } from './doh_kit.js';
import { Kit } from './world.js';

export const TW_ORIGIN = { stadium: [-182000, 0, 0], park: [-182000, 0, 800] };
const GROUP_OF = { stadiumDay: 'stadium', stadiumGold: 'stadium', stadiumDusk: 'stadium', park: 'park' };
export const ROPE_Y = 0.92;
export const PODIUM = [24, 0, 0]; export const BOOT = [-24, 0, 0];
let THREE, PT, M;

// ---------------------------------------------------------------- painters
function signTex(lines, o = {}) { return (g, w, h) => { g.fillStyle = o.bg || '#f2e8cc'; g.fillRect(0, 0, w, h); PT.modulate(g, w, h, (u, v) => 0.92 + 0.1 * PT.fbm(u, v, 6, 2, 3, 7)); g.strokeStyle = o.rim || '#3a2414'; g.lineWidth = h * 0.06; g.strokeRect(h * 0.05, h * 0.05, w - h * 0.1, h - h * 0.1);
  lines.forEach((s, i) => txt(g, s, w / 2, h * (lines.length === 1 ? 0.54 : (0.5 - 0.17 * (lines.length - 1)) + i * 0.34), w * 0.84, h * (lines.length === 1 ? 0.5 : 0.28), { col: (o.cols || [])[i] || o.col || '#3a2414', font: o.font || SERIF })); }; }
// mown stripes
function lawnTex(o = {}) { return (g, w, h) => { PT.grass(g, w, h, { base: o.base || '#4e8a3a' }); for (let i = 0; i < 4; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,220,0.10)' : 'rgba(0,30,0,0.10)'; g.fillRect(i * w / 4, 0, w / 4, h); } }; }
// an Edwardian crowd on a terrace riser: rows of heads, hats (boaters, bowlers, caps), dark coats, a few parasols and pale dresses
function crowdTex(seed, o = {}) { return (g, w, h) => { const R = PT.rng(seed); g.fillStyle = o.bg || '#2a2430'; g.fillRect(0, 0, w, h);
  const rows = 2, rh = h / rows; for (let r = 0; r < rows; r++) for (let x = -10; x < w + 20; x += 20 + R() * 8) { const y = r * rh + rh * 0.5 + (R() - 0.5) * 6, bodyC = ['#2a2a3a', '#3a3040', '#4a3a2e', '#e8e0d0', '#5a4a6a', '#3a4a5a', '#d8c8b0', '#6a2a2a'][(R() * 8) | 0];
    g.fillStyle = bodyC; g.beginPath(); g.ellipse(x, y + rh * 0.42, 13, rh * 0.38, 0, 0, TAU); g.fill();
    g.fillStyle = ['#f0c4a0', '#e8b08a', '#d8986a', '#f2c8a8'][(R() * 4) | 0]; g.beginPath(); g.arc(x, y, 8.5, 0, TAU); g.fill();
    const hat = R(); if (hat < 0.4) { g.fillStyle = '#e8cc84'; g.fillRect(x - 13, y - 9, 26, 4); g.fillRect(x - 8, y - 15, 16, 7); g.fillStyle = '#2a3a6a'; g.fillRect(x - 8, y - 11, 16, 2.5); }
    else if (hat < 0.7) { g.fillStyle = '#1e1a22'; g.beginPath(); g.ellipse(x, y - 9, 13, 3.5, 0, 0, TAU); g.fill(); g.beginPath(); g.arc(x, y - 10, 8, Math.PI, 0); g.fill(); }
    else if (hat < 0.85) { g.fillStyle = ['#c8a8d8', '#f0d0d8', '#e8e0c8'][(R() * 3) | 0]; g.beginPath(); g.ellipse(x, y - 9, 16, 5, 0, 0, TAU); g.fill(); g.fillStyle = '#c8283a'; g.beginPath(); g.arc(x + 6, y - 11, 3, 0, TAU); g.fill(); }
    if (R() < 0.05) { g.fillStyle = ['#f4f0e8', '#f0c8d0', '#d8e8f8'][(R() * 3) | 0]; g.beginPath(); g.arc(x + 4, y - 22, 22, Math.PI, 0); g.fill(); }
    if (R() < 0.12) { g.fillStyle = '#f4f0e8'; g.beginPath(); g.ellipse(x + 10, y - 16, 4, 6, 0.4, 0, TAU); g.fill(); } } // a waving hand / hat
  grain(g, w, h, 'rgba(0,0,0,0.5)', 300, seed + 1, 0.3); }; }
function buntingTex(g, w, h) { g.clearRect(0, 0, w, h); const n = 14; for (let i = 0; i < n; i++) { const x = i * w / n; g.fillStyle = ['#c8283a', '#f4f0e8', '#2a4a9a', '#f2c830'][i % 4]; g.beginPath(); g.moveTo(x + 2, 4); g.lineTo(x + w / n - 2, 4); g.lineTo(x + w / n / 2, h - 2); g.closePath(); g.fill(); g.strokeStyle = 'rgba(40,20,20,0.5)'; g.lineWidth = 2; g.stroke(); } g.fillStyle = '#efe6d0'; g.fillRect(0, 0, w, 5); }
function ropeTex(g, w, h) { g.fillStyle = '#c8a066'; g.fillRect(0, 0, w, h); for (let x = -h; x < w + h; x += 14) { g.strokeStyle = 'rgba(90,60,30,0.55)'; g.lineWidth = 4; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + h, h); g.stroke(); g.strokeStyle = 'rgba(255,240,200,0.35)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x + 5, 0); g.lineTo(x + 5 + h, h); g.stroke(); } grain(g, w, h, 'rgba(60,40,20,0.6)', 200, 9, 0.4); }
function skylineTex(g, w, h) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#6aa0e8'); gr.addColorStop(0.7, '#e8ecf4'); gr.addColorStop(1, '#f4ecdc'); g.fillStyle = gr; g.fillRect(0, 0, w, h); const R = PT.rng(1900);
  g.fillStyle = '#a8b0c8'; for (let x = 0; x < w; x += 40 + R() * 50) { const bh = h * (0.12 + R() * 0.1); g.fillRect(x, h - bh, 36 + R() * 30, bh); if (R() < 0.3) { g.beginPath(); g.arc(x + 30, h - bh, 18 + R() * 10, Math.PI, 0); g.fill(); } }
  g.fillStyle = '#8a92b0'; const tx = w * 0.72, base = h * 0.98; g.beginPath(); g.moveTo(tx - 46, base); g.quadraticCurveTo(tx - 10, h * 0.55, tx - 2, h * 0.18); g.lineTo(tx + 2, h * 0.18); g.quadraticCurveTo(tx + 10, h * 0.55, tx + 46, base); g.closePath(); g.fill(); // a distant iron tower silhouette
  g.fillStyle = '#e8ecf4'; g.beginPath(); g.arc(tx, base, 26, Math.PI, 0); g.fill(); }
function awningTex(g, w, h) { for (let x = 0; x < w; x += w / 12) { g.fillStyle = ((x / (w / 12)) | 0) % 2 ? '#f4f0e6' : '#c8283a'; g.fillRect(x, 0, w / 12 + 1, h); } PT.modulate(g, w, h, (u, v) => 0.86 + 0.18 * v); }

function materials() { const { toon, mkTex: T } = H, C = H.M, m = { ...C }, vc = C.vc, em = C.em;
  m.lawn = toon({ map: T(512, 512, lawnTex({}), [1 / 8, 1 / 8]) }); m.lawnP = toon({ map: T(512, 512, (g, w, h) => PT.grass(g, w, h, { base: '#5a9a42' }), [1 / 5, 1 / 5]) });
  m.cinder = toon({ map: T(512, 512, (g, w, h) => PT.dirt(g, w, h, { base: '#9a5a44' }), [1 / 4, 1 / 4]) }); m.gravel = toon({ map: T(512, 512, (g, w, h) => PT.dirt(g, w, h, { base: '#d8c8a0' }), [1 / 4, 1 / 4]) });
  m.chalk = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xf4f2ea).multiplyScalar(0.86) });
  m.wood = vc({ map: T(512, 512, (g, w, h) => PT.planks(g, w, h, { base: '#8a6040', n: 8, seed: 51 })) }); m.paint = vc(); m.iron = vc({ emissive: 0x08080c });
  m.roof = vc({ map: T(512, 512, (g, w, h) => PT.metal(g, w, h, { base: '#5a6a5a' })) }); m.leaf = vc(); m.bark = vc({ map: T(128, 256, (g, w, h) => PT.bark(g, w, h, {})) });
  m.crowd = [1, 2, 3, 4].map((s) => toon({ map: T(1024, 128, crowdTex(s * 7), [6, 1]), emissive: 0x141018 }));
  m.bunting = new THREE.MeshBasicMaterial({ map: T(512, 64, buntingTex), transparent: true, alphaTest: 0.3, side: THREE.DoubleSide }); m.bunting.color.setScalar(0.92);
  m.rope = toon({ map: T(256, 64, ropeTex, [24, 1]), emissive: 0x1a1208 }); m.rag = toon({ color: 0xd8283a, emissive: 0x3a0808, side: THREE.DoubleSide });
  m.board = em(T(1024, 256, signTex(['TUG OF WAR', 'LONDON  1908'], { bg: '#1e2a4a', cols: ['#f2d070', '#f4eee0'], rim: '#f2d070' })), 0x303040); m.board.emissiveIntensity = 1.0;
  m.paris = em(T(1024, 256, signTex(['PARIS  1900', 'TIR À LA CORDE'], { bg: '#f4ecd8', cols: ['#2a3a7a', '#c8283a'], rim: '#2a3a7a' })), 0x403830); m.paris.emissiveIntensity = 0.9;
  m.sky = new THREE.MeshBasicMaterial({ map: T(1024, 256, skylineTex), fog: false }); m.sky.color.setScalar(0.95);
  m.awning = toon({ map: T(512, 128, awningTex), emissive: 0x200808, side: THREE.DoubleSide }); m.plaster = vc({ map: T(256, 256, (g, w, h) => PT.stone(g, w, h, { base: '#efe6d2' })) });
  m.podium = vc({ map: T(256, 256, (g, w, h) => PT.planks(g, w, h, { base: '#f2ede0', n: 4, seed: 3 })) });
  m.num = [1, 2, 3].map((n) => em(T(256, 256, (g, w, h) => { g.fillStyle = '#1e2a4a'; g.fillRect(0, 0, w, h); txt(g, String(n), w / 2, h * 0.55, w * 0.8, h * 0.8, { col: '#f2d070', font: SANS }); }), 0x303040));
  m.gold = toon({ color: 0xf8d868, emissive: 0x3a2a06 }); m.silver = toon({ color: 0xdfe4ee, emissive: 0x30343c }); m.bronze = toon({ color: 0xd08a4a, emissive: 0x4a2408 }); m.ribbon = toon({ color: 0x2a4a9a, emissive: 0x0a1430, side: THREE.DoubleSide });
  m.leather = toon({ color: 0x2e2622, emissive: 0x0a0806 }); m.sole = toon({ color: 0x3a2a20, emissive: 0x0a0604 }); m.rimIron = toon({ color: 0x9aa0aa, emissive: 0x1a1c22 }); m.lace = toon({ color: 0x5a4a3a });
  m.lampGlass = C.lampGlass;
  return m; }

// ---------------------------------------------------------------- props
function tree(K, x, z, s, R) { K.beam(M.bark, [x, -0.1, z], [x, 2.4 * s, z], 0.16 * s, 0x5a4a3a, true, 7); for (let i = 0; i < 7; i++) { const a = R() * TAU, rr = (0.5 + R() * 0.8) * s; K.put(M.leaf, lumpGeo(i + Math.round(x * 3 + z), 1, 0.3), x + Math.cos(a) * rr, (2.8 + R() * 1.8) * s, z + Math.sin(a) * rr, 0, R() * 6, 0, 1.4 * s, 1.1 * s, 1.4 * s, [0x3a6a32, 0x4a7a3a, 0x2e5a2e, 0x5a8a3e][i % 4]); } }
function lamp(K, x, z) { K.beam(M.iron, [x, 0, z], [x, 3.0, z], 0.05, 0x1a1c22, true, 8); K.put(M.iron, cyl(0.12, 0.08, 0.1, 8), x, 3.05, z, 0, 0, 0, 1, 1, 1, 0x1a1c22); K.put(M.lampGlass, cyl(0.14, 0.1, 0.34, 8), x, 3.27, z); K.put(M.iron, new THREE.ConeGeometry(0.2, 0.16, 8), x, 3.52, z, 0, 0, 0, 1, 1, 1, 0x1a1c22); }
function marks(root) { mesh(root, plane(0.06, 3.2), M.chalk, 0, 0.014, 0, -Math.PI / 2, 0, 0, false).receiveShadow = true; for (const x of [-1.83, 1.83]) mesh(root, plane(0.05, 2.4), M.chalk, x, 0.014, 0, -Math.PI / 2, 0, 0, false).receiveShadow = true; }
function ropeRig(root) { const g = new THREE.Group(); root.add(g); const tube = new THREE.Mesh(new THREE.BufferGeometry(), M.rope); tube.castShadow = true; tube.receiveShadow = true; g.add(tube);
  const rag = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.3), M.rag); rag.castShadow = true; g.add(rag); const knot = new THREE.Mesh(sph(0.045, 10, 8), M.rag); g.add(knot); return { g, tube, rag, knot, key: '' }; }
function medal(root, mat) { const g = new THREE.Group(); root.add(g); const d = new THREE.Mesh(cyl(0.16, 0.16, 0.03, 32), mat); d.rotation.x = Math.PI / 2; d.castShadow = true; g.add(d);
  const r = new THREE.Mesh(cyl(0.12, 0.12, 0.034, 32), mat); r.rotation.x = Math.PI / 2; r.scale.set(1, 1, 1); g.add(r); const rim = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.012, 6, 32), mat); g.add(rim);
  for (const s of [-1, 1]) { const b = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.62), M.ribbon); b.position.set(s * 0.06, 0.44, -0.01); b.rotation.z = -s * 0.18; g.add(b); } g.visible = false; return g; }

// ================================================================= STADIUM
function buildStadium(root) { const R = PT.rng(1908), K = new Kit();
  const gr = mesh(root, planeUV(400, 400, 400 / 8, 400 / 8), M.lawn, 0, 0, -100, -Math.PI / 2, 0, 0, false); gr.receiveShadow = true;
  marks(root);
  // cinder track band in front of the stand, and behind the camera side
  for (const z of [-11.5, 13]) { const t = mesh(root, planeUV(200, 3.2, 200 / 4, 1), M.cinder, 0, 0.008, z, -Math.PI / 2, 0, 0, false); t.receiveShadow = true; }
  for (const z of [-9.8, 11.3]) { for (let x = -60; x <= 60; x += 2.5) K.beam(M.paint, [x, 0, z], [x, 0.9, z], 0.05, 0xf4f2ea, true, 6); for (const y of [0.88, 0.5]) K.beam(M.paint, [-60, y, z], [60, y, z], 0.045, 0xf4f2ea, true, 6); }
  // grandstand: 9 terraces rising behind the track, roof on iron columns, bunting along the fascia
  const ZS = -13.4, STEP = 0.75, RISE = 0.55, NT = 9, X = 58;
  const tiers = [];
  for (let i = 0; i < NT; i++) { const z0 = ZS - i * STEP, y = 0.6 + i * RISE; K.box(M.wood, -X, X, 0, y, z0 - STEP, z0, i % 2 ? 0x6a5a4e : 0x5e5046, 0.02);
    const cr = mesh(root, planeUV(2 * X, RISE * 1.85, 1, 1), M.crowd[i % 4], 0, y + RISE * 0.62, z0 - STEP * 0.35, 0, 0, 0, false); tiers.push(cr); }
  const RY = 0.6 + NT * RISE + 3.2, RZ0 = ZS + 0.6, RZ1 = ZS - NT * STEP - 0.4;
  for (let x = -X; x <= X; x += 6) { K.beam(M.iron, [x, 0.6, RZ0], [x, RY, RZ0], 0.09, 0x2a3a34, true, 8); K.beam(M.iron, [x, RY, RZ0], [x, RY + 0.8, RZ1], 0.07, 0x2a3a34, true, 6); }
  K.box(M.roof, -X - 1, X + 1, RY - 0.1, RY + 0.06, RZ1, RZ0 + 0.3, 0x4e5e52, 0.02); K.box(M.paint, -X - 1, X + 1, RY - 0.6, RY, RZ0 + 0.25, RZ0 + 0.36, 0xefe6d0, 0.02);
  K.box(M.wood, -X - 1, X + 1, 0, RY + 1.2, RZ1 - 0.4, RZ1, 0x4a3a32, 0.02);
  const bunt = mesh(root, planeUV(2 * X, 0.5, 2 * X / 8, 1), M.bunting, 0, RY - 0.85, RZ0 + 0.42, 0, 0, 0, false); nond(bunt);
  for (let x = -48; x <= 48; x += 12) { K.beam(M.paint, [x, RY, RZ0 - 0.5], [x, RY + 5, RZ0 - 0.5], 0.04, 0xf4f2ea, true, 6); }
  const pennants = []; for (let x = -48, i = 0; x <= 48; x += 12, i++) { const p = mesh(root, new THREE.PlaneGeometry(1.6, 0.8, 8, 1), new THREE.MeshBasicMaterial({ color: [0xc8283a, 0x2a4a9a, 0xf2c830, 0xf4f0e8][i % 4], side: THREE.DoubleSide }), x + 0.8, RY + 4.5, RZ0 - 0.5, 0, 0, 0, false); p.userData.x0 = x; pennants.push(p); }
  // scoreboard
  K.beam(M.iron, [-5, 0, -10.6], [-5, 3.3, -10.6], 0.07, 0x1a1c22, true, 8); K.beam(M.iron, [5, 0, -10.6], [5, 3.3, -10.6], 0.07, 0x1a1c22, true, 8);
  // stand-end blocks (side terraces) beyond the long stand
  for (const s of [-1, 1]) K.at(s * 70, 0, -20, -s * 0.9, () => { for (let i = 0; i < 6; i++) K.box(M.wood, -14, 14, 0, 0.6 + i * 0.55, -i * 0.75 - 0.75, -i * 0.75, 0x5e5046, 0.02); });
  // trees beyond the stand
  for (let i = 0; i < 24; i++) tree(K, (R() - 0.5) * 160, -34 - R() * 30, 2.2 + R() * 1.5, R);
  // PODIUM (offstage +x): 2 | 1 | 3
  const [px, , pz] = PODIUM; K.box(M.podium, px - 0.55, px + 0.55, 0, 0.9, pz - 0.6, pz + 0.6, 0xf2ede0, 0.03); K.box(M.podium, px - 1.75, px - 0.55, 0, 0.6, pz - 0.6, pz + 0.6, 0xe8e2d4, 0.03); K.box(M.podium, px + 0.55, px + 1.75, 0, 0.36, pz - 0.6, pz + 0.6, 0xe0dacc, 0.03);
  for (let x = -6; x <= 6; x += 2) K.beam(M.paint, [px + x, 0, pz - 4], [px + x, 1.0, pz - 4], 0.04, 0xf4f2ea, true, 6); K.beam(M.paint, [px - 6, 0.95, pz - 4], [px + 6, 0.95, pz - 4], 0.04, 0xf4f2ea, true, 6);
  // the hero boot (offstage -x): a heavy black duty boot with an iron-rimmed heel, laced high
  const boot = new THREE.Group(); root.add(boot); { const KB = new Kit(), s = 1;
    KB.box(M.sole, -0.17, 0.2, 0, 0.05, -0.065, 0.065, 0x2a1e18, 0.02); KB.box(M.rimIron, -0.17, -0.06, -0.006, 0.045, -0.07, 0.07, 0x9aa0aa, 0.01); KB.box(M.rimIron, 0.15, 0.205, -0.004, 0.04, -0.068, 0.068, 0x9aa0aa, 0.01);
    KB.put(M.leather, sph(1, 18, 12), 0.08, 0.075, 0, 0, 0, 0, 0.14, 0.07, 0.068, 0x1c1816); KB.box(M.leather, -0.16, 0.02, 0.04, 0.34, -0.064, 0.064, 0x1c1816, 0.05);
    KB.put(M.leather, cyl(0.065, 0.075, 0.12, 16), -0.07, 0.36, 0, 0, 0, 0, 1, 1, 1, 0x241e1a);
    for (let i = 0; i < 6; i++) { const y = 0.1 + i * 0.045, x = 0.04 - i * 0.012; KB.beam(M.lace, [x, y, -0.05], [x + 0.005, y + 0.02, 0.05], 0.006, 0x6a5a3a, true, 4); KB.put(M.rimIron, sph(0.008, 6, 4), x, y, 0.066); KB.put(M.rimIron, sph(0.008, 6, 4), x, y, -0.066); }
    KB.build(boot); } boot.position.set(...BOOT); boot.scale.setScalar(2.2);
  K.build(root, 20);
  mesh(root, plane(9.4, 2.35), M.board, 0, 3.6, -10.55, 0, 0, 0, false);
  const medals = [medal(root, M.gold), medal(root, M.silver), medal(root, M.bronze)];
  const lampsG = []; for (let x = -48; x <= 48; x += 16) lampsG.push(glowAt(root, [x, RY - 1.0, RZ0 + 0.6], 2.6, '#ffd890', 0));
  const dust = motes(root, 70, [-7, 7, 0.1, 2.2, -2, 2.5], 41, 0.014);
  return { tiers, pennants, medals, boot, lampsG, dust };
}

// ================================================================= PARK (Paris 1900)
function buildPark(root) { const R = PT.rng(1900), K = new Kit();
  const gr = mesh(root, planeUV(300, 300, 300 / 5, 300 / 5), M.lawnP, 0, 0, -80, -Math.PI / 2, 0, 0, false); gr.receiveShadow = true;
  marks(root);
  mesh(root, planeUV(120, 3.0, 120 / 4, 1), M.gravel, 0, 0.008, -8.5, -Math.PI / 2, 0, 0, false).receiveShadow = true;
  // iron railings along the gravel walk
  for (let x = -40; x <= 40; x += 0.3) K.beam(M.iron, [x, 0, -10.2], [x, 1.1, -10.2], 0.018, 0x1a1c22, true, 4); for (const y of [0.15, 1.0]) K.beam(M.iron, [-40, y, -10.2], [40, y, -10.2], 0.025, 0x1a1c22, true, 4);
  for (let x = -36; x <= 36; x += 6) lamp(K, x, -9.6);
  // chestnut trees: two rows behind, a few flanking
  for (let i = 0; i < 18; i++) tree(K, -48 + i * 5.6 + (R() - 0.5), -13 - (i % 2) * 3, 1.8 + R() * 0.5, R);
  for (const [x, z] of [[-11, -3], [11, -2.5], [-15, 4], [15, 5]]) tree(K, x, z, 1.9, R);
  for (let i = 0; i < 20; i++) tree(K, (R() - 0.5) * 140, -26 - R() * 20, 2.4 + R(), R);
  // pavilion with a striped awning (left back)
  K.at(-7, 0, -15, 0.15, () => { K.box(M.plaster, -3, 3, 0, 3.2, -2, 2, 0xefe6d2, 0.03); for (const x of [-2.2, 0, 2.2]) K.box(M.wood, x - 0.5, x + 0.5, 0.6, 2.4, 2, 2.05, 0x2a3040, 0.01); K.box(M.paint, -3.2, 3.2, 3.2, 3.5, -2.2, 2.2, 0xc8b898, 0.02); });
  K.build(root, 20);
  const aw = mesh(root, plane(6.6, 1.4), M.awning, -7.3, 2.75, -12.5, -0.7, 0.15, 0, false);
  K.beam(M.wood, [4.6, 0, -6.6], [4.6, 2.6, -6.6], 0.06, 0x5a3a24, true, 6); K.beam(M.wood, [8.4, 0, -6.6], [8.4, 2.6, -6.6], 0.06, 0x5a3a24, true, 6); K.build(root);
  mesh(root, plane(4.2, 1.05), M.paris, 6.5, 2.2, -6.55, 0, 0, 0, false);
  const sky = []; for (let i = -1; i <= 1; i++) { const a = i * 0.6; sky.push(mesh(root, plane(360, 90), M.sky, Math.sin(a) * 180, 22, -180 * Math.cos(a), 0, -a, 0, false)); }
  const dust = motes(root, 60, [-7, 7, 0.2, 2.4, -2, 2.5], 43, 0.012);
  return { aw, dust };
}

// ================================================================= lights, grades, API
const SET_LIGHT = {
  stadiumDay: { top: '#3a7ad8', hor: '#cfe0f4', fog: '#d4e2f2', fogN: 40, fogF: 300, sky: '#a8c0f0', ground: '#4a6a3a', hemiI: 0.72, fillCol: '#7d93e6', fillI: 0.42, sunCol: '#ffeccc', sunI: 3.9, az: 35, el: 38, disc: '#fffbe8', discSize: 0.002, clouds: true, stars: 0, cardTint: '#ffffff', fxTint: '#ffffff', shafts: 0 },
  stadiumGold: { top: '#3a5ab8', hor: '#ffc890', fog: '#f0c8a0', fogN: 30, fogF: 260, sky: '#a8a0e0', ground: '#5a5a40', hemiI: 0.98, fillCol: '#7884e0', fillI: 0.5, sunCol: '#ffbc80', sunI: 4.0, az: 40, el: 24, disc: '#fff0c8', discSize: 0.004, clouds: true, stars: 0, cardTint: '#fff0e0', fxTint: '#fff6ea', shafts: 0.5 },
  stadiumDusk: { top: '#141c4a', hor: '#e8906a', fog: '#6a5a7a', fogN: 25, fogF: 200, sky: '#5a60a8', ground: '#2a2a34', hemiI: 0.92, fillCol: '#6a78e0', fillI: 0.6, sunCol: '#ffa070', sunI: 3.0, az: -50, el: 10, disc: '#ffd0a0', discSize: 0.004, clouds: true, stars: 0, cardTint: '#ece4f4', fxTint: '#ffffff', shafts: 0.3 },
  park: { top: '#3a7ad8', hor: '#f0e4d0', fog: '#e8e0d0', fogN: 30, fogF: 220, sky: '#a8c0f0', ground: '#4a6a3a', hemiI: 0.74, fillCol: '#7d93e6', fillI: 0.4, sunCol: '#ffe4b8', sunI: 3.7, az: -30, el: 34, disc: '#fffbe8', discSize: 0.002, clouds: true, stars: 0, cardTint: '#fff8f0', fxTint: '#ffffff', shafts: 0.3 },
};
// premium look: deep shadows (tiny lift), strong contrast, rich saturation, warm highlights, cool shadows
const SET_GRADE = {
  stadiumDay: { look: 'day', over: { satS: 0.95, satH: 0.92, piv: 0.4, lift: [0.008, 0.007, 0.014], exp: 1.02, con: 1.32, sat: 1.3, tS: ['#2a3a8a', 0.16], tH: ['#ffe4c0', 0.06], bloom: [0.4, 0.84], vig: [0.28, 0.48, '#1e2240'] } },
  stadiumGold: { look: 'golden', over: { satS: 0.92, satH: 0.92, piv: 0.4, lift: [0.008, 0.007, 0.014], exp: 1.1, con: 1.3, sat: 1.16, tS: ['#2a2a8a', 0.18], tH: ['#ffc080', 0.12], bloom: [0.44, 0.76], hal: [0.26, '#ffa050'], vig: [0.32, 0.46, '#1a1430'] } },
  stadiumDusk: { look: 'golden', over: { satS: 0.95, satH: 0.92, piv: 0.4, lift: [0.006, 0.007, 0.018], exp: 1.2, con: 1.30, sat: 1.22, tS: ['#1a2a8a', 0.26], tH: ['#ffb890', 0.12], bloom: [0.5, 0.7], hal: [0.3, '#ff9a70'], vig: [0.4, 0.42, '#0a0a20'] } },
  park: { look: 'day', over: { satS: 0.95, satH: 0.92, piv: 0.4, lift: [0.009, 0.008, 0.013], exp: 1.03, con: 1.30, sat: 1.26, tS: ['#2a3a7a', 0.14], tH: ['#ffe0b0', 0.08], bloom: [0.42, 0.8], hal: [0.2, '#ffb070'], vig: [0.28, 0.48, '#1e2238'] } },
};

export function buildTW(ctx) {
  initDoh(ctx); ({ THREE, PT } = H); M = materials();
  const ST = { mood: 'stadiumDay' };
  let sd, pk;
  const API = makeAPI(ctx, { prefix: 'tw_', origin: TW_ORIGIN, groupOf: GROUP_OF, light: SET_LIGHT, grade: SET_GRADE,
    base: { stadiumDay: 'day', stadiumGold: 'day', stadiumDusk: 'day', park: 'day' },
    practicals: (name, F, W3) => { if (name === 'stadiumDusk') return [{ p: W3('stadium', [0, 6, -8]), col: '#ffd090', I: 6, d: 30 }, { p: W3('stadium', [-6, 3, 6]), col: '#8a9aff', I: 3, d: 20 }];
      if (name === 'stadiumGold') return [{ p: W3('stadium', [-4, 3, 5]), col: '#8a9aff', I: 2.4, d: 18 }]; return []; },
    tick: (f, cur) => { const T = f / 30;
      if (cur === 'stadium' && sd) { tickMotes(sd.dust, f, 0.6); sd.pennants.forEach((p, i) => { const a = p.geometry.attributes.position; for (let k = 0; k < a.count; k++) { const u = a.getX(k) + 0.8; a.setZ(k, 0.12 * u * Math.sin(T * 5 + u * 3 + i)); } a.needsUpdate = true; });
        sd.lampsG.forEach((g) => (g.material.opacity = ST.mood === 'stadiumDusk' ? 0.7 : 0)); }
      if (cur === 'park' && pk) tickMotes(pk.dust, f, 0.5); },
    glows: {},
    mood: (name) => { ST.mood = name; },
    apply: (v) => { if (v.rope) API.setRope(...v.rope); } });
  sd = buildStadium(API.groups.stadium); pk = buildPark(API.groups.park);
  const ropes = { stadium: ropeRig(API.groups.stadium), park: ropeRig(API.groups.park) };
  API.parts = { sd, pk };
  // rope: shift = x of the centre rag (set-local), slack 0 taut .. 1 sagging, dropped 0..1 lies on the grass (wavy), x0/x1 rope ends
  API.setRope = (set, shift = 0, slack = 0, dropped = 0, x0 = -7.5, x1 = 7.5, show = true) => { for (const k in ropes) ropes[k].g.visible = false; const r = ropes[set]; if (!r || !show) return; r.g.visible = true;
    const key = [shift, slack, dropped, x0, x1].map((v) => v.toFixed(3)).join('|'); if (key !== r.key) { r.key = key; const P = [];
      for (let i = 0; i <= 40; i++) { const u = i / 40, x = x0 + (x1 - x0) * u + shift, sag = slack * 0.25 * Math.sin(Math.PI * u), yA = ROPE_Y - sag, yD = 0.035, zD = dropped * 0.35 * Math.sin(u * 9 + 1) * (0.4 + 0.6 * u);
        P.push(new THREE.Vector3(x, yA + (yD - yA) * dropped, zD)); }
      r.tube.geometry.dispose(); r.tube.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 160, 0.03, 10, false); }
    const cy = ROPE_Y - slack * 0.25, y = cy + (0.035 - cy) * dropped; r.knot.position.set(shift, y, 0); r.rag.position.set(shift, y - 0.17 * (1 - dropped) + 0.02 * dropped, 0.0); r.rag.rotation.set(-Math.PI / 2 * dropped, 0, 0.08 * Math.sin(API.frame * 0.4)); };
  // medals: list of [i, x, y, z, spin] set-local in the stadium (i: 0 gold, 1 silver, 2 bronze); others hidden
  API.setMedals = (L = []) => { sd.medals.forEach((m) => (m.visible = false)); for (const [i, x, y, z, sp, s] of L) { const m = sd.medals[i]; m.visible = true; m.position.set(x, y, z); m.rotation.set(0, sp || 0, 0); m.scale.setScalar(s || 1); } };
  API.setBoot = (lift = 0, tilt = 0) => { sd.boot.position.set(BOOT[0], BOOT[1] + lift, BOOT[2]); sd.boot.rotation.set(0, 0.5, tilt); };
  API.face = () => { const cam = H.CAM; if (!cam) return; if (API.cur === 'stadium') for (const g of sd.lampsG) g.quaternion.copy(cam.quaternion); };
  const V = API.V;
  API.views = [
    V('stadiumDay', [0.5, 1.4, 7.5], [0, 1.2, -2], 44, 1.0, [0, 1.0, 0], { rope: ['stadium', 0, 0, 0] }),
    V('stadiumGold', [-3, 2.4, 12], [0, 2.4, -10], 46, 0.6, [0, 1, 0], { rope: ['stadium', 0.4, 0, 0] }),
    V('stadiumDusk', [2, 1.2, 6], [0, 0.4, -2], 44, 1.0, [0, 0.2, 0], { rope: ['stadium', 0, 0, 1] }),
    V('park', [0.5, 1.5, 8], [0, 1.4, -4], 46, 0.8, [0, 1.0, 0], { rope: ['park', 0, 0, 0] }),
    V('stadiumDay', [24, 1.4, 5], [24, 1.1, 0], 40, 1.2, [24, 1, 0]),
    V('stadiumDay', [-23.2, 0.5, 1.4], [-24, 0.35, 0], 40, 1.6, [-24, 0.35, 0]),
  ];
  API.setRope('stadium'); API.setMedals([]); API.setBoot(0); API.tick(0);
  return API;
}
