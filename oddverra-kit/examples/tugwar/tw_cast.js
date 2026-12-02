// [TW-cast] "Tug-of-war was an Olympic sport" (Oddverra short): outfit table (merged into ODD by main.js) + the tug pose options.
//   Pullers are ordinary Oddverra people seen side-on (view 'sideR' = facing +x, 'sideL' = facing -x) with op.tug (both arms forward,
//   hands at belt height on the rope) and a backward card roll for the lean (story_tugwar.js). All team kits are our own generic designs:
//   no crests, badges, insignia or logos. Hat 'custodian' (a plain dark police helmet with a blank silver plate) is drawn in oddverra_next.js.
export const TW_ODD = {};
const HAIR = [['short', '#2a1e18'], ['side', '#6a4026'], ['short', '#a86a3a'], ['side', '#1e1612'], ['short', '#4a3020'], ['side', '#8a5a32']];
const SKIN = ['#f0c4a0', '#e8b08a', '#f2c8a4', '#d8986a', '#f0c0a0', '#e0a882'];
const HEAD = ['wide', 'egg', 'round', 'wide', 'tall', 'round'];
const STACHE = [true, false, true, true, false, true];
const team = (key, base, n = 6) => { for (let i = 0; i < n; i++) { const [hair, hc] = HAIR[i % 6]; TW_ODD[key + i] = { hair, hairCol: hc, brow: hc, skin: SKIN[i % 6], head: HEAD[i % 6], build: i % 3 === 1 ? 'adult' : 'stout',
  ...(STACHE[i % 6] ? { moustache: hc, stache: i % 2 ? 'bushy' : undefined } : {}), noButtons: true, ...base }; } };
// 1908 City of London Police: navy jerseys, dark trousers, belts (gold medal)
team('TW_CITY', { shirt: '#1c2a52', pants: '#22222c', belt: '#5a3a22', shoes: '#16120f', boots: true, collar: '#1c2a52', cuff: '#1c2a52' });
// 1908 Liverpool Police: white shirts, rolled sleeves, dark braces, dark trousers, heavy black duty boots (silver)
team('TW_LIV', { shirt: '#f2eee4', rolled: true, suspenders: '#2a2a3a', pants: '#26262e', shoes: '#0e0c0c', boots: true });
// the American team: royal-blue athletic vests with a white sash, red belts, light trousers
team('TW_USA', { shirt: '#2a4aa8', short: true, sash: '#f6f4ee', pants: '#e8e4d8', belt: '#c8283a', shoes: '#f0ece2' });
// 1900 Paris: the mixed Swedish/Danish team (blue + yellow sash and red + white sash, alternating) and the French club side
for (let i = 0; i < 6; i++) { const [hair, hc] = HAIR[(i + 2) % 6]; TW_ODD['TW_SCAN' + i] = { hair, hairCol: hc === '#1e1612' ? '#d8b070' : hc, brow: hc, skin: SKIN[(i + 1) % 6], head: HEAD[(i + 3) % 6], build: 'stout',
  shirt: i % 2 ? '#c8283a' : '#2a5aa8', sash: i % 2 ? '#f6f4ee' : '#f2c830', short: true, pants: '#efe8d8', belt: '#3a2a1a', shoes: '#3a2618', noButtons: true, ...(i % 3 === 0 ? { moustache: hc, stache: 'bushy' } : {}) }; }
team('TW_FRA', { shirt: '#f4f2ec', stripe: true, stripeCol: '#2a5aa8', short: true, pants: '#2a2a3a', shoes: '#2a2020' });
// a club side in hooped jerseys (the "clubs" line)
team('TW_CLUB', { shirt: '#2a7a4a', stripe: true, stripeCol: '#f2e8c8', short: true, pants: '#efe8d8', belt: '#3a2a1a', shoes: '#3a2618' });
Object.assign(TW_ODD, {
  // a constable in uniform (the "police" line): high-collared tunic, helmet
  TW_BOBBY: { coat: true, shirt: '#1a2040', pants: '#1a2040', collar: '#1a2040', cuff: '#1a2040', button: '#d8dce6', belt: '#121418', hat: 'custodian', hatCol: '#161a30',
    hair: 'short', hairCol: '#4a3020', brow: '#4a3020', moustache: '#4a3020', stache: 'bushy', build: 'stout', head: 'wide', skin: '#f0c4a0', shoes: '#0e0c0c', boots: true },
  TW_BOBBY2: { coat: true, shirt: '#1a2040', pants: '#1a2040', collar: '#1a2040', cuff: '#1a2040', button: '#d8dce6', belt: '#121418', hat: 'custodian', hatCol: '#161a30',
    hair: 'side', hairCol: '#a86a3a', brow: '#a86a3a', build: 'adult', head: 'egg', skin: '#f2c8a4', shoes: '#0e0c0c', boots: true },
  // the judge: Edwardian official in a blazer and straw boater
  TW_JUDGE: { coat: true, shirt: '#2a3a6a', pants: '#efe8d8', collar: '#f6f3ea', cuff: '#2a3a6a', neck: 'tie', neckCol: '#c8283a', hat: 'straw', hatCol: '#e8cc84', bandCol: '#2a3a6a',
    hair: 'short', hairCol: '#8a8a90', brow: '#6a6a70', moustache: '#8a8a90', stache: 'curl', build: 'stout', head: 'round', skin: '#f2c4a8', shoes: '#2a1e18' },
  // the American team manager who lodges the protest (dark suit, bowler)
  TW_USMGR: { coat: true, shirt: '#2a2a34', pants: '#2a2a34', collar: '#f4f1e8', cuff: '#2a2a34', neck: 'bow', neckCol: '#c8283a', waistcoat: '#3a3a46', hat: 'bowler', hatCol: '#1e1a22',
    hair: 'short', hairCol: '#2a1e18', brow: '#2a1e18', moustache: '#2a1e18', build: 'thin', head: 'tall', skin: '#f0c0a0', shoes: '#1a1618' },
});
const TW_OPS = ['tug'];
export const twOpts = (op) => { const r = {}; for (const k of TW_OPS) if (op[k] !== undefined) r[k] = op[k]; return r; };
