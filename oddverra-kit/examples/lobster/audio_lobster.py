# [LS-audio] Stems for "Lobster used to be poor people's food". Beat frames come from ../web/ls_beats.js (work/beats.py).
# Music (all our own): a sly low pizzicato + glock "gaol" hook, a lilting colonial fife-and-pluck sea tune for the shore, a bouncy
# folk jig for the field and dock, a mournful minor harpsichord-style pluck for the servants' table, a sneaky pizzicato "legend"
# theme, a night music-box pad for the archive, a chugging rail ragtime for the 1800s train and dining car (lifts on "exotic"),
# a mechanical tick-tock cannery groove that rises with the price chart, and a velvet lounge (vibes + pad) for the pricey claw.
# SFX: cell-door clang, candle, surf and gulls, lobsters thudding on sand, pitchfork thunks, a bait plop, plates clattering and a
# groan, quill scratch, a stamp thud, page flips, a steam whistle and chugs, a cloche "ting", can clinks, a register-style ding on
# "soared", restaurant murmur and the big CRACK of the claw; whooshes on every cut.
import json, re
import numpy as np
from dsp import SR, ns, tt, rng, lp, hp, bp, pan, place, fades, write_wav, phase
import instruments as I
import sfx_gen as G
from audio import ting, gentle_whoosh, paper, bonk, boom, scratch, chalk
JS = open('../web/ls_beats.js').read()
Bt = json.loads(re.search(r'export const B = (\{.*?\});', JS).group(1)); NFR = int(re.search(r'export const NF = (\d+)', JS).group(1))
DUR = NFR / 30.0; N = ns(DUR); m2f = I.m2f
F = lambda fr: fr / 30.0
b = lambda k: F(Bt[k])
BPM = 60 / 116
CUTS = ['in', 'lobsters', 'washed', 'piles', 'farmers', 'fishermen', 'and', 'apprentices', 'prisoners2', 'legend', 'limiting', 'but', 'find', 'then', 'served', 'whod', 'to3', 'canneries', 'made', 'and3', 'so', 'remember']
STOPS = [(b('single') + 0.05, b('then') - 0.1), (b('crack') - 0.05, b('crack') + 0.35)]
def silent(t): return any(a <= t < c for a, c in STOPS)
SEC = [(0, 'hook'), (Bt['in'], 'sea'), (Bt['farmers'], 'jig'), (Bt['and'], 'mourn'), (Bt['legend'], 'sneak'), (Bt['but'], 'night'), (Bt['then'], 'rail'),
       (Bt['canneries'], 'tick'), (Bt['made'], 'mourn2'), (Bt['and3'], 'rise'), (Bt['so'], 'lounge'), (Bt['remember'], 'hook')]
def sec(t):
    fr = t * 30; cur = None
    for a, n in SEC:
        if fr >= a: cur = n
    return cur
def kickd(vel, f0=58):
    t = tt(0.4); return fades(np.sin(phase(f0 * (1 + 1.4 * np.exp(-t / 0.03)))) * np.exp(-t / 0.14) * vel, 0.0, 0.03)

def music():
    buf = np.zeros((2, N)); r = rng(1630)
    Dm, Gm, A7, F_, C, Bb = [50, 53, 57], [55, 58, 62], [45, 49, 52, 55], [53, 57, 60], [48, 52, 55], [46, 50, 53]
    HOOK = [62, 65, 69, 65, 62, 61, 62, 57, 62, 65, 69, 72, 70, 69, 65, 62]      # our own sly "claw" motif
    SEA = [74, 72, 70, 69, 70, 72, 74, 77, 76, 74, 72, 70, 69, 67, 69, 74]       # lilting shore tune (fife)
    JIG = [74, 77, 81, 77, 74, 77, 79, 76, 72, 76, 79, 76, 74, 72, 69, 74]
    t, k = 0.0, 0
    while t < DUR - 0.2:
        s = sec(t); bar = (k // 4) % 8; beat = k % 4; ch = [Dm, Gm, A7, Dm][bar % 4]
        if s and not silent(t):
            if s == 'hook':
                if beat in (0, 2): place(buf, pan(I.pluck(m2f(ch[0] - 12), 0.22, r, dur=0.3, bright=0.35, pos=0.25), -0.1), t)
                place(buf, pan(I.pluck(m2f(ch[beat % 3] + 12), 0.08, r, dur=0.2, bright=0.6, pos=0.15), 0.2), t + BPM / 2)
                place(buf, pan(I.glock(m2f(HOOK[k % 16]), 0.05, r, dur=0.6), 0.1), t)
            elif s == 'sea':
                ch2 = [F_, C, Dm, C][bar % 4]
                if beat in (0, 2): place(buf, pan(I.pluck(m2f(ch2[0] - 12), 0.18, r, dur=0.6, bright=0.4, pos=0.2), 0), t)
                if beat in (1, 3): place(buf, pan(I.pluck(m2f(ch2[1] + 12), 0.08, r, dur=0.3, bright=0.6, pos=0.12), 0.25), t); place(buf, pan(I.pluck(m2f(ch2[2] + 12), 0.07, r, dur=0.3, bright=0.6, pos=0.12), -0.25), t + BPM / 3)
                place(buf, pan(I.fife(m2f(SEA[k % 16]), BPM * 0.9, 0.06, r), 0.1), t)
                if beat == 0: place(buf, I.pad([m2f(n + 12) for n in ch2], BPM * 4, 0.04, r, att=0.4, rel=0.8, warm=1300), t)
            elif s == 'jig':
                ch2 = [Dm, C, Bb, A7][bar % 4]
                place(buf, pan(kickd(0.18 if beat in (0, 2) else 0.08), 0), t)
                if beat in (0, 2): place(buf, pan(I.pluck(m2f(ch2[0] - 12), 0.16, r, dur=0.4, bright=0.4, pos=0.2), 0), t)
                for e in range(2): place(buf, pan(I.fife(m2f(JIG[(k * 2 + e) % 16]), BPM * 0.45, 0.05, r), 0.15), t + e * BPM / 2)
                if beat in (1, 3): place(buf, pan(I.pluck(m2f(ch2[1] + 12), 0.08, r, dur=0.2, bright=0.7, pos=0.12), -0.25), t)
            elif s in ('mourn', 'mourn2'):
                ch2 = [Dm, Gm, Dm, A7][bar % 4]
                for e in range(2): place(buf, pan(I.pluck(m2f(ch2[(beat * 2 + e) % len(ch2)] + 12), 0.08, r, dur=0.5, bright=0.75, pos=0.1), 0.2 if e else -0.2), t + e * BPM / 2)
                if beat == 0: place(buf, pan(I.pluck(m2f(ch2[0] - 12), 0.16, r, dur=0.9, bright=0.35, pos=0.2), 0), t); place(buf, I.pad([m2f(n) for n in ch2], BPM * 4, 0.05, r, att=0.6, rel=1.0, warm=900), t)
            elif s == 'sneak':
                nn = [50, 53, 57, 56][k % 4]
                place(buf, pan(I.pluck(m2f(nn), 0.2 if beat % 2 == 0 else 0.12, r, dur=0.25, bright=0.35, pos=0.3), 0.15 if beat % 2 else -0.15), t)
                if beat == 0 and bar % 2 == 0: place(buf, I.pad([m2f(50), m2f(57), m2f(65)], BPM * 8, 0.05, r, att=0.6, rel=0.9, warm=900), t)
                if beat == 3: place(buf, pan(I.vibes(m2f(74 if bar % 2 else 73), 0.05, r, dur=0.8), -0.2), t)
            elif s == 'night':
                if beat == 0: place(buf, I.pad([m2f(n) for n in ([50, 53, 57, 60] if bar % 2 == 0 else [46, 50, 53, 57])], BPM * 4, 0.06, r, att=0.8, rel=1.2, warm=900), t)
                if beat in (0, 2): place(buf, pan(I.musicbox(m2f(HOOK[(k // 2) % 16] + 12), 0.07, r, dur=1.4), 0.1 if beat else -0.1), t)
            elif s == 'rail':
                ch2 = [F_, C, Dm, A7, F_, C, Bb, A7][bar]
                place(buf, pan(kickd(0.24 if beat in (0, 2) else 0.12), 0), t)
                if beat in (0, 2): place(buf, pan(I.brass(m2f(ch2[0] - 12), BPM * 0.5, 0.12, r, kind='tuba'), 0), t)
                for e in range(2): place(buf, pan(I.brush(0.08 if e else 0.05, r, dur=0.2), 0.1), t + e * BPM / 2)
                for e in range(2): place(buf, pan(I.pluck(m2f(ch2[(beat + e) % len(ch2)] + 12), 0.08, r, dur=0.2, bright=0.7, pos=0.12), 0.3), t + e * BPM / 2)
                if t >= b('to3'): place(buf, pan(I.glock(m2f(SEA[(k * 3) % 16]), 0.05, r, dur=0.5), -0.15), t + BPM / 2)
            elif s == 'tick':
                place(buf, pan(I.pluck(m2f(76 if beat % 2 == 0 else 69), 0.07, r, dur=0.15, bright=0.7, pos=0.1), 0.3 if beat % 2 else -0.3), t)
                if beat in (0, 2): place(buf, pan(I.pluck(m2f([50, 46, 45, 50][bar % 4]), 0.16, r, dur=0.4, bright=0.4, pos=0.2), 0), t)
                place(buf, pan(I.snare(0.03, r, dur=0.08, tune=1.6), 0.2), t + BPM / 2)
            elif s == 'rise':
                u = (t - b('and3')) / max(0.1, b('so') - b('and3')); nn = 50 + int(u * 12)
                place(buf, pan(I.pluck(m2f(nn), 0.16, r, dur=0.3, bright=0.5, pos=0.2), 0), t); place(buf, pan(I.pluck(m2f(nn + 12), 0.08, r, dur=0.2, bright=0.7, pos=0.12), 0.25), t + BPM / 2)
                place(buf, pan(kickd(0.2), 0), t)
            elif s == 'lounge':
                ch2 = [[50, 53, 57, 60], [55, 58, 62, 65], [45, 49, 52, 55], [50, 53, 57, 60]][bar % 4]
                if beat == 0: place(buf, I.pad([m2f(n + 12) for n in ch2], BPM * 4, 0.05, r, att=0.5, rel=1.0, warm=1600), t)
                place(buf, pan(I.vibes(m2f(ch2[beat % 4] + 24), 0.05, r, dur=0.9), 0.2 if beat % 2 else -0.2), t + (BPM * 0.66 if beat % 2 else 0))
                if beat in (0, 2): place(buf, pan(I.pluck(m2f(ch2[0] - 12), 0.15, r, dur=0.5, bright=0.3, pos=0.25), 0), t)
                if beat in (1, 3): place(buf, pan(I.brush(0.06, r, dur=0.3, swish=True), 0.1), t)
        t += BPM; k += 1
    st = lambda notes, t0, gap=0.1, v=0.2, kind='horn': [place(buf, pan(I.brass(m2f(nn), 0.25 if i < len(notes) - 1 else 0.9, v, r, kind=kind), 0), t0 + i * gap) for i, nn in enumerate(notes)]
    place(buf, pan(I.brass(m2f(38), 0.8, 0.18, r, kind='tuba', fall=-3), 0), b('prisoners'))                                             # prisoners (wah)
    place(buf, pan(I.timpani(m2f(31), 0.4, r), 0), b('high')); place(buf, I.cymbal(0.06, r, dur=1.0), b('high'))                          # 2 feet high
    st([62, 65, 69], b('fertilizer'), 0.07, 0.12)                                                                                         # fertilizer
    place(buf, pan(I.brass(m2f(36), 0.9, 0.16, r, kind='tuba', fall=-5), 0), b('servants'))                                              # servants (sad wah)
    for i, nn in enumerate([69, 74, 77]): place(buf, pan(I.glock(m2f(nn), 0.08, r, dur=0.9), 0), b('contracts') + i * 0.07)          # contract!
    for i, nn in enumerate([81, 77, 74, 69, 65]): place(buf, pan(I.glock(m2f(nn), 0.07, r, dur=0.6), 0), b('single') + i * 0.08)     # none found
    st([65, 69, 72, 77], b('railroads'), 0.07, 0.14)                                                                                      # railroads
    st([65, 69, 72, 77, 81], b('exotic'), 0.08, 0.18); place(buf, I.cymbal(0.1, r, dur=2.0), b('exotic'))                                # EXOTIC!
    place(buf, pan(I.brass(m2f(34), 1.0, 0.18, r, kind='tuba', fall=-6), 0), b('scarce'))                                                # scarce (deflating wah)
    st([62, 65, 69, 74, 77], b('soared'), 0.08, 0.18); place(buf, I.cymbal(0.1, r, dur=2.0), b('soared'))                                # soared
    return buf

# ---- signature sounds
def crack(r, vel=1.0):   # the claw: a shell snap (sharp click + woody crunch + crumbs)
    t = tt(0.5); x = bp(r.standard_normal(len(t)), 1500, 9000) * np.exp(-t / 0.012) * 1.2 + np.sin(phase(380 * np.exp(-t / 0.05) + 140)) * np.exp(-t / 0.04) * 0.6
    for i in range(8):
        k = int((0.03 + 0.03 * i + 0.02 * r.random()) * SR); L = int(0.006 * SR)
        if k + L < len(x): x[k:k + L] += bp(r.standard_normal(L), 2000, 8000) * np.exp(-np.arange(L) / (0.0015 * SR)) * (0.6 - 0.06 * i)
    return fades(x * vel, 0.0005, 0.05)
def thud(r, vel=1.0):    # a lobster landing on wet sand
    t = tt(0.25); x = np.sin(phase(110 * (1 + 0.6 * np.exp(-t / 0.02)))) * np.exp(-t / 0.06) * 0.7 + bp(r.standard_normal(len(t)), 300, 2500) * np.exp(-t / 0.02) * 0.4
    return fades(x * vel, 0.0005, 0.04)
def clatter(r):          # a shell rattle (claws clicking)
    out = np.zeros(ns(0.4))
    for i in range(7):
        k = int((i * 0.05 + 0.01 * r.random()) * SR); L = int(0.01 * SR)
        if k + L < len(out): out[k:k + L] += bp(r.standard_normal(L), 2500, 9000) * np.exp(-np.arange(L) / (0.002 * SR)) * 0.7
    return fades(out, 0.0005, 0.05)
def clang(r):            # iron cell door
    t = tt(1.4); x = sum(np.sin(2 * np.pi * f * t) * np.exp(-t / d) * a for f, d, a in [(180, 0.5, 0.5), (437, 0.35, 0.35), (1210, 0.2, 0.2), (2630, 0.1, 0.12)]) + bp(r.standard_normal(len(t)), 800, 5000) * np.exp(-t / 0.01) * 0.5
    return fades(x * 0.6, 0.0005, 0.2)
def whistle(r, dur=1.0): # steam whistle: two detuned breathy tones
    t = tt(dur); f = np.minimum(1, t / 0.08); x = (np.sin(2 * np.pi * 523 * t) + 0.8 * np.sin(2 * np.pi * 659 * t) + 0.5 * np.sin(2 * np.pi * 784 * t)) * f + bp(r.standard_normal(len(t)), 500, 3000) * 0.3
    return fades(x * 0.25 * np.exp(-np.maximum(0, t - dur * 0.7) / 0.1), 0.02, 0.1)
def chug(r):
    t = tt(0.18); x = bp(r.standard_normal(len(t)), 120, 1200) * np.exp(-t / 0.05); return fades(x * 0.8, 0.002, 0.04)
def ding(r):             # a bright register-style bell
    t = tt(1.2); x = (np.sin(2 * np.pi * 2093 * t) + 0.5 * np.sin(2 * np.pi * 4186 * t) + 0.3 * np.sin(2 * np.pi * 3136 * t)) * np.exp(-t / 0.35); return fades(x * 0.4, 0.001, 0.2)
def plop(r):
    t = tt(0.3); x = np.sin(phase(900 * np.exp(-t / 0.03) + 200)) * np.exp(-t / 0.05) * 0.6 + bp(r.standard_normal(len(t)), 1000, 5000) * np.exp(-t / 0.03) * 0.3; return fades(x, 0.001, 0.05)
def hiss(dur, r, level=1.0):
    n = ns(dur); out = np.stack([hp(r.standard_normal(n), 3000), hp(r.standard_normal(n), 3000)]) * 0.15 * level; return fades(out, 0.2, 0.3)

def sfx():
    buf = np.zeros((2, N)); r = rng(1880)
    def P(x, t, g=1.0, p=0.0):
        x = np.asarray(x, float); place(buf, (pan(x, p) if x.ndim == 1 else x) * g, t)
    for c in CUTS:
        if c in ('washed', 'piles', 'apprentices', 'limiting', 'find', 'whod', 'to3'): P(gentle_whoosh(r, dur=0.35), b(c) - 0.12, 0.16)
        else: P(gentle_whoosh(r), b(c) - 0.25, 0.24)
    # gaol: drips + a chain clink + candle; Pinch's claw-clatter; the clang on "prisoners"
    for i in range(4): P(G.clink(r, f0=2800 + 300 * i), 0.3 + i * 0.6, 0.04, -0.3)
    P(clatter(r), F(6), 0.25, -0.3); P(clang(r), b('prisoners'), 0.3, 0.2)
    # shore: surf bed, gulls, lobsters thudding in, the pile
    P(G.water_bed(b('farmers') - b('in'), r, close=0.8), b('in'), 0.12); P(G.bird_chirps(b('farmers') - b('in'), r, 0.3), b('in'), 0.04)
    P(G.splash_big(r), b('lobsters') + 0.1, 0.12)
    for i in range(12): P(thud(r, 0.8 + 0.2 * r.random()), b('plentiful') + i * (b('piles') - b('plentiful')) / 12, 0.22, (i % 3 - 1) * 0.3)
    P(clatter(r), b('two'), 0.2); P(boom(r, 0.4), b('high'), 0.1)
    # field: pitchfork thunks + breeze; dock: creak, reel, plop
    P(G.breeze(b('and') - b('farmers'), r, 0.5), b('farmers'), 0.05)
    for x in ('spread', 'fields', 'fertilizer'): P(G.push_thump(r), b(x) + 0.05, 0.2); P(thud(r, 0.7), b(x) + 0.12, 0.15)
    P(G.creak(0.6, r), b('fishermen'), 0.06); P(G.whoosh(0.4, r, peak=0.3), b('bait') - 0.3, 0.12); P(plop(r), b('bait') + 0.1, 0.3); P(G.water_bed(b('and') - b('fishermen'), r, close=1.0), b('fishermen'), 0.07)
    # hall: fire crackle, plates, a weary groan
    P(G.rattle(b('legend') - b('and'), r, density=6), b('and'), 0.04)
    for i in range(3): P(G.clink(r, f0=1800 + 400 * i), b('fed') + i * 0.12, 0.1, (i - 1) * 0.3)
    P(G.oof(r, 'ugh'), b('servants') + 0.2, 0.09); P(G.oof(r, 'ugh', base=300), b('apprentices') + 0.3, 0.07); P(clang(r), b('prisoners2') + 0.05, 0.2)
    # legend: quill scratch, paper, stamp thud; archive: page flips, the empty folder
    P(paper(r), b('legend'), 0.15); P(scratch(r), b('limiting'), 0.18); P(bonk(r), b('contracts'), 0.12); P(bonk(r), b('twice'), 0.15)
    for i in range(6): P(paper(r), b('but') + 0.2 + i * 0.22, 0.12, -0.2)
    P(boom(r, 0.5), b('single'), 0.12); P(bonk(r), b('single'), 0.16)
    # train: steam whistle, chugs, hiss; dining car: murmur, cloche ting, oohs
    P(whistle(r, 1.0), b('then') + 0.1, 0.22)
    k = 0
    while b('then') + k * 0.22 < b('canneries'): P(chug(r), b('then') + k * 0.22, 0.1 if b('then') + k * 0.22 < b('served') else 0.04, -0.2); k += 1
    P(hiss(1.0, r), b('railroads'), 0.2)
    P(G.babble(b('canneries') - b('served'), r, 220, 1.0), b('served'), 0.03); P(ting(r, 3136), b('served') + 0.4, 0.12); P(G.whoa(r), b('exotic') + 0.05, 0.1)
    # cannery: clinks, steam, the price climb ding
    for i in range(10): P(G.clink(r, f0=2400 + 150 * (i % 4)), b('canneries') + 0.1 + i * 0.16, 0.08, (i % 3 - 1) * 0.3)
    P(hiss(b('made') - b('canneries'), r, 0.6), b('canneries'), 0.08)
    # scarce: thin surf + a lone gull; prices: chalk squeak + ding
    P(G.water_bed(b('and3') - b('made'), r, close=0.5), b('made'), 0.06); P(G.breeze(b('and3') - b('made'), r, 0.6), b('made'), 0.05)
    P(chalk(r, 0.9), b('prices'), 0.1); P(ding(r), b('soared') + 0.05, 0.25)
    # bistro: murmur, glass clink, the CRACK, a mmm-ooh
    P(G.babble(b('remember') - b('so'), r, 200, 0.9, rate=3.0), b('so'), 0.025); P(G.clink(r, f0=3600), b('next'), 0.08)
    P(crack(r, 1.0), b('crack') + 0.02, 0.9); P(clatter(r), b('crack') + 0.2, 0.2)
    # loop: back into the gaol (Pinch's clatter leads into frame 0)
    P(clatter(r), b('remember') + 0.3, 0.2, -0.3)
    return buf

if __name__ == "__main__":
    m, s = music(), sfx(); m /= np.abs(m).max() * 1.12; s /= np.abs(s).max() * 1.12; write_wav("music.wav", m[:, :N]); write_wav("sfx.wav", s[:, :N]); print("stems", m.shape, DUR)
