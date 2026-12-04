# [ML-audio] Stems for "Boston once drowned in a tidal wave of molasses" (15 Jan 1919). Beat frames come from ../web/ml_beats.js (work/beats.py).
# Music (all our own): a low, driving minor pizzicato + taiko-kick ostinato under a rising rumble for the hook (it re-enters for "all because..."
# so the loop is seamless), a light 1919 waterfront ragtime-pizzicato for the date and the tank, a sneaky tiptoe for the leak and the brown
# paint, a ticking clock build for "just after noon", a big minor brass/timpani flood ostinato for the wave, a hushed pad and music box for the
# 21 people killed, a courtroom pizzicato for the anarchist claim with a heavy hit on "unsafe", and a warm summer music-box waltz for "sweet".
# SFX: a deep wave roar + sloshing, steel groans, a machine-gun of popping rivets, the burst boom, wood splintering, drip plops, paint-brush
# strokes, clock ticks + a noon bell, a gavel, a courtroom murmur, summer cicadas and gulls-free harbour air, whooshes at every cut.
import json, re
import numpy as np
from dsp import SR, ns, tt, rng, lp, hp, bp, pan, place, fades, write_wav, phase
import instruments as I
import sfx_gen as G
from audio import ting, gentle_whoosh, paper, boom
JS = open('../web/ml_beats.js').read()
Bt = json.loads(re.search(r'export const B = (\{.*?\});', JS).group(1)); NFR = int(re.search(r'export const NF = (\d+)', JS).group(1))
DUR = NFR / 30.0; N = ns(DUR); m2f = I.m2f
F = lambda fr: fr / 30.0
b = lambda k: F(Bt[k])
BPM = 60 / 120
CUTS = ['wave', 'january', 'nineteen', 'giant', 'held', 'gallons', 'it2', 'company', 'hide', 'then', 'it4', 'wave2', 'twentyfive', 'tore', 'miles', 'it5', 'swallowed', 'killed', 'company2', 'but', 'itself', 'and2', 'locals', 'sweet', 'all']
STOPS = [(b('burst') - 0.12, b('burst') + 0.35), (b('unsafe') - 0.1, b('unsafe') + 0.05)]
def silent(t): return any(a <= t < c for a, c in STOPS)
SEC = [(0, 'hook'), (Bt['january'], 'rag'), (Bt['it2'], 'sneak'), (Bt['then'], 'tick'), (Bt['burst'], 'flood'), (Bt['killed'], 'hush'), (Bt['company2'], 'court'), (Bt['and2'], 'sweet'), (Bt['all'], 'hook')]
def sec(t):
    fr = t * 30; cur = None
    for a, n in SEC:
        if fr >= a: cur = n
    return cur
def kickd(vel, f0=52):
    t = tt(0.5); return fades(np.sin(phase(f0 * (1 + 1.6 * np.exp(-t / 0.03)))) * np.exp(-t / 0.18) * vel, 0.0, 0.03)

def music():
    buf = np.zeros((2, N)); r = rng(1919)
    Am, F_, C, E7, Dm, G7 = [45, 48, 52], [41, 45, 48], [48, 52, 55], [40, 44, 47, 50], [50, 53, 57], [43, 47, 50, 53]
    OST = [57, 60, 64, 60, 59, 60, 64, 67]                                    # our own flood ostinato
    RAG = [72, 76, 79, 76, 74, 77, 81, 77, 76, 72, 74, 71, 72, 67, 69, 71]      # our own waterfront tune
    WAL = [76, 79, 84, 83, 81, 79, 77, 76, 74, 77, 81, 79, 76, 72, 74, 76]      # summer waltz line
    t, k = 0.0, 0
    while t < DUR - 0.2:
        s = sec(t); bar = (k // 4) % 8; beat = k % 4
        if s and not silent(t):
            if s == 'hook':
                ch = [Am, Am, F_, E7][bar % 4]
                place(buf, pan(kickd(0.34 if beat in (0, 2) else 0.16), 0), t); place(buf, pan(kickd(0.18), 0), t + BPM * 0.75)
                for e in range(2): place(buf, pan(I.pluck(m2f(ch[(beat + e) % len(ch)] + (12 if e else 0)), 0.14, r, dur=0.25, bright=0.35, pos=0.28), -0.25 if e else 0.25), t + e * BPM / 2)
                if beat == 0: place(buf, I.pad([m2f(n) for n in ch], BPM * 4, 0.07, r, att=0.3, rel=0.6, warm=700), t)
                if beat == 3: place(buf, pan(I.brass(m2f(ch[0] - 12), BPM * 0.8, 0.12, r, kind='tuba'), 0), t)
            elif s == 'rag':
                ch = [C, Am, Dm, G7][bar % 4]
                if beat in (0, 2): place(buf, pan(I.pluck(m2f(ch[0] - 12), 0.18, r, dur=0.35, bright=0.4, pos=0.25), -0.1), t)
                if beat in (1, 3): place(buf, pan(I.pluck(m2f(ch[1] + 12), 0.08, r, dur=0.2, bright=0.7, pos=0.12), 0.25), t); place(buf, pan(I.pluck(m2f(ch[2] + 12), 0.07, r, dur=0.2, bright=0.7, pos=0.12), -0.25), t)
                place(buf, pan(I.glock(m2f(RAG[k % 16]), 0.05, r, dur=0.6), 0.1), t); place(buf, pan(I.glock(m2f(RAG[(k + 3) % 16]), 0.03, r, dur=0.4), -0.1), t + BPM / 2)
            elif s == 'sneak':
                nn = [45, 48, 52, 51][k % 4]
                place(buf, pan(I.pluck(m2f(nn), 0.2 if beat % 2 == 0 else 0.12, r, dur=0.25, bright=0.35, pos=0.3), 0.15 if beat % 2 else -0.15), t)
                if beat == 0 and bar % 2 == 0: place(buf, I.pad([m2f(45), m2f(52), m2f(60)], BPM * 8, 0.05, r, att=0.6, rel=0.9, warm=900), t)
                if beat == 3: place(buf, pan(I.vibes(m2f(76 if bar % 2 else 75), 0.05, r, dur=0.8), -0.2), t)
            elif s == 'tick':
                place(buf, pan(I.pluck(m2f(76 if beat % 2 == 0 else 71), 0.09, r, dur=0.15, bright=0.7, pos=0.1), 0.3 if beat % 2 else -0.3), t)
                place(buf, pan(I.pluck(m2f(45 + (k % 8)), 0.14, r, dur=0.3, bright=0.4, pos=0.2), 0), t)
                if beat == 0: place(buf, I.pad([m2f(n + 12) for n in E7], BPM * 4, 0.05, r, att=0.4, rel=0.4, warm=1100), t)
            elif s == 'flood':
                ch = [Am, F_, Dm, E7][bar % 4]
                place(buf, pan(kickd(0.4 if beat in (0, 2) else 0.2), 0), t); place(buf, pan(I.snare(0.07, r, dur=0.15), 0.05), t + BPM / 2)
                if beat in (1, 3): place(buf, pan(I.snare(0.1, r, dur=0.2), -0.05), t)
                for e in range(2): place(buf, pan(I.pluck(m2f(OST[(k * 2 + e) % 8] - 12), 0.16, r, dur=0.2, bright=0.45, pos=0.25), 0.3 if e else -0.3), t + e * BPM / 2)
                if beat == 0: place(buf, pan(I.brass(m2f(ch[0] - 12), BPM * 3.5, 0.16, r, kind='tuba'), 0), t); place(buf, pan(I.brass(m2f(ch[1]), BPM * 3.5, 0.07, r, kind='horn'), 0.15), t)
            elif s == 'hush':
                if beat == 0: place(buf, I.pad([m2f(n + 12) for n in ([45, 48, 52, 55] if bar % 2 == 0 else [41, 45, 48, 52])], BPM * 4, 0.06, r, att=0.9, rel=1.2, warm=800), t)
                if beat in (0, 2): place(buf, pan(I.musicbox(m2f([76, 72, 69, 71][(k // 2) % 4]), 0.06, r, dur=1.6), 0.1 if beat else -0.1), t)
            elif s == 'court':
                nn = [50, 53, 57, 56][k % 4]
                place(buf, pan(I.pluck(m2f(nn), 0.18 if beat % 2 == 0 else 0.1, r, dur=0.22, bright=0.4, pos=0.3), 0.2 if beat % 2 else -0.2), t)
                if beat == 0: place(buf, I.pad([m2f(n + 12) for n in Dm], BPM * 4, 0.04, r, att=0.5, rel=0.8, warm=1000), t)
                if beat == 2: place(buf, pan(I.brass(m2f(nn - 12), BPM * 0.6, 0.08, r, kind='tuba'), 0), t)
            elif s == 'sweet':
                b3 = (k % 3)
                if b3 == 0: place(buf, pan(I.pluck(m2f([48, 45, 41, 43][(k // 3) % 4] - 12 + 12), 0.15, r, dur=0.6, bright=0.4, pos=0.2), 0), t)
                else: place(buf, pan(I.pluck(m2f([C, Am, F_, G7][(k // 3) % 4][b3] + 12), 0.07, r, dur=0.3, bright=0.5, pos=0.15), -0.2 if b3 == 1 else 0.2), t)
                place(buf, pan(I.musicbox(m2f(WAL[k % 16]), 0.08, r, dur=1.0), 0.15), t)
                if k % 6 == 0: place(buf, I.pad([m2f(n + 12) for n in [C, Am, F_, G7][(k // 3) % 4]], BPM * 6, 0.05, r, att=0.6, rel=0.9, warm=1300), t)
        t += BPM; k += 1
    st = lambda notes, t0, gap=0.1, v=0.2, kind='horn': [place(buf, pan(I.brass(m2f(nn), 0.25 if i < len(notes) - 1 else 0.9, v, r, kind=kind), 0), t0 + i * gap) for i, nn in enumerate(notes)]
    place(buf, pan(I.timpani(m2f(33), 0.6, r), 0), b('drowned')); place(buf, I.cymbal(0.07, r, dur=1.4), b('molasses'))                 # hook hits
    st([60, 64, 67], b('nineteen'), 0.08, 0.12)                                                                                             # 1919
    place(buf, pan(I.timpani(m2f(31), 0.5, r), 0), b('tank')); st([48, 55, 60], b('tank'), 0.06, 0.14, 'tuba')                             # giant tank
    for i, nn in enumerate([72, 76, 79, 84]): place(buf, pan(I.glock(m2f(nn), 0.08, r, dur=0.9), 0), b('million') + i * 0.07)            # 2.3 million
    place(buf, pan(I.brass(m2f(36), 0.9, 0.16, r, kind='tuba', fall=-4), 0), b('brown'))                                                  # painted brown (wah)
    place(buf, pan(I.timpani(m2f(28), 1.0, r, dur=3), 0), b('burst')); place(buf, I.cymbal(0.16, r, dur=2.6), b('burst'))                 # BURST
    st([57, 60, 64, 69], b('twentyfive'), 0.07, 0.16); st([57, 64, 69, 72], b('thirtyfive'), 0.07, 0.16)                                  # 25 ft / 35 mph
    place(buf, pan(I.timpani(m2f(31), 0.7, r), 0), b('smashed') + 0.13)
    place(buf, pan(I.timpani(m2f(33), 0.6, r, dur=3), 0), b('anarchists'))
    place(buf, pan(I.timpani(m2f(29), 0.9, r, dur=3), 0), b('unsafe')); st([50, 57, 62], b('unsafe'), 0.05, 0.2, 'tuba'); place(buf, I.cymbal(0.1, r, dur=2.0), b('unsafe'))
    for i, nn in enumerate([84, 88, 91, 96]): place(buf, pan(I.glock(m2f(nn), 0.07, r, dur=1.2), 0), b('sweet') + i * 0.08)              # sweet sparkle
    return buf

def rumble(dur, r, lvl=1.0):
    n = ns(dur); x = lp(r.standard_normal(n), 90) * 2.2 + lp(r.standard_normal(n), 400) * 0.3; x = np.stack([x, np.roll(x, 300)]); return fades(x * 0.5 * lvl, 0.3, 0.3)
def roar(dur, r, lvl=1.0):
    n = ns(dur); t = np.arange(n) / SR; x = lp(r.standard_normal(n), 160) * 1.6 + bp(r.standard_normal(n), 200, 1200) * 0.6 * (0.7 + 0.3 * np.sin(2 * np.pi * 0.9 * t))
    x = np.stack([x, np.roll(x, 500)]); return fades(x * 0.45 * lvl, 0.2, 0.4)
def plop(r, f=500):
    t = tt(0.25); f0 = f * (1 + 1.5 * (1 - np.exp(-t / 0.03))); x = np.sin(phase(f0)) * np.exp(-t / 0.05) + lp(r.standard_normal(len(t)), 900) * np.exp(-t / 0.01) * 0.5; return fades(x * 0.6, 0.001, 0.05)
def tick(r, hi=True):
    t = tt(0.08); x = bp(r.standard_normal(len(t)), 2500 if hi else 1600, 7000) * np.exp(-t / 0.006) + np.sin(2 * np.pi * (1900 if hi else 1400) * t) * np.exp(-t / 0.012) * 0.4; return fades(x * 0.6, 0.0005, 0.02)
def bell(r, f=330):
    t = tt(3.0); x = sum(a * np.sin(2 * np.pi * f * m * t) * np.exp(-t / d) for m, a, d in [(1, 0.6, 1.6), (2.0, 0.3, 1.0), (2.76, 0.25, 0.7), (5.4, 0.12, 0.3)]); return fades(x * 0.5, 0.002, 0.4)
def rivet(r):
    t = tt(0.12); x = np.sin(2 * np.pi * r.uniform(1800, 3200) * t) * np.exp(-t / 0.015) * 0.5 + bp(r.standard_normal(len(t)), 2000, 8000) * np.exp(-t / 0.006); return fades(x * 0.7, 0.0003, 0.03)
def gasp(r):
    return G.oof(r, 'oh')

def sfx():
    buf = np.zeros((2, N)); r = rng(1915)
    def P(x, t, g=1.0, p=0.0):
        x = np.asarray(x, float); place(buf, (pan(x, p) if x.ndim == 1 else x) * g, t)
    for c in CUTS: P(gentle_whoosh(r, dur=0.45), b(c) - 0.2, 0.22)
    # hook (and its loop re-entry): the wave roar and sloshing, a crowd gasp
    P(roar(b('january') + 0.3, r, 1.0), 0, 0.5); P(G.water_bed(b('january'), r, 1.0, 1.4), 0, 0.12); P(G.whoa(r), b('drowned'), 0.08)
    P(roar(DUR - b('all') + 0.1, r, 1.0), b('all') - 0.1, 0.5); P(G.water_bed(DUR - b('all'), r, 1.0, 1.4), b('all'), 0.12)
    # 1919 waterfront: harbour breeze, cart wheels, a distant train on the El
    P(G.breeze(b('then') - b('january'), r, 0.5), b('january'), 0.05)
    for i in range(6): P(G.stroll_step(r), b('january') + 0.2 + i * 0.4, 0.05, 0.2)
    P(G.rattle(1.2, r, heavy=True), b('nineteen'), 0.05)
    P(G.creak(1.4, r, 60, 90), b('tank') + 0.2, 0.08)                                                    # the tank groans
    # leak + paint: plops, brush strokes
    for i in range(6): P(plop(r, 420 + 60 * (i % 3)), b('it2') + 0.15 + i * 0.22, 0.2, (i % 3 - 1) * 0.3)
    for i in range(7): P(I.brush(0.5, r, dur=0.3, swish=True), b('painted') - 0.1 + i * 0.27, 0.22, 0.1)
    # clock: ticks then the noon bell
    k = 0
    while b('then') + k * 0.5 < b('it4'): P(tick(r, k % 2 == 0), b('then') + k * 0.5, 0.14, 0.3); k += 1
    P(bell(r, 294), b('noon'), 0.18)
    # burst: steel groan, rivets machine-gun, boom, then the roar
    P(G.creak(0.8, r, 40, 70, scale=1.4), b('it4') - 0.1, 0.12)
    for i in range(22): P(rivet(r), b('burst') - 0.06 + i * 0.035 + r.uniform(0, 0.02), 0.3, r.uniform(-0.6, 0.6))
    P(boom(r, 1.4, 2.6), b('burst'), 0.6)
    P(roar(b('swallowed') - b('burst') + 0.6, r, 1.2), b('burst') + 0.1, 0.55); P(G.water_bed(b('killed') - b('burst'), r, 1.0, 1.6), b('burst') + 0.2, 0.14)
    P(G.splash_big(r), b('wave2') + 0.2, 0.18)
    P(G.whoa(r), b('twentyfive') + 0.4, 0.07); P(G.oof(r, 'oh'), b('tore') + 0.3, 0.07)
    # smash: splinter + tear; horse: gloopy slosh
    P(G.wood_crack(r), b('smashed') + 0.1, 0.4); P(G.timber_tear(r, 0.9), b('smashed') + 0.2, 0.3); P(boom(r, 0.6), b('smashed') + 0.15, 0.25)
    for i in range(4): P(plop(r, 220 + 40 * i), b('horses') + i * 0.18, 0.2, -0.2)
    # hush: harbour air + a few drips
    P(G.breeze(b('company2') - b('killed'), r, 0.4), b('killed'), 0.05)
    for i in range(3): P(plop(r, 520), b('twentyone') + 0.3 + i * 0.5, 0.1, 0.3)
    # court: murmur, gasp at "anarchists", the gavel on "found" and on "unsafe"
    P(G.babble(b('and2') - b('company2'), r, 140, 1.0), b('company2'), 0.03)
    P(G.oof(r, 'oh'), b('anarchists') + 0.3, 0.07)
    P(G.hammer_hit(r, 1.0), b('found'), 0.35); P(G.hammer_hit(r, 1.3), b('unsafe') + 0.02, 0.45)
    # summer: cicada-ish crickets and breeze
    P(G.crickets(b('all') - b('and2'), r, 4), b('and2'), 0.04); P(G.breeze(b('all') - b('and2'), r, 0.5), b('and2'), 0.05)
    for i, nn in enumerate([88, 91, 96]): P(ting(r, 440 * 2 ** ((nn - 69) / 12)), b('smelled') + 0.2 + i * 0.09, 0.05)
    return buf

if __name__ == "__main__":
    m, s = music(), sfx(); m /= np.abs(m).max() * 1.12; s /= np.abs(s).max() * 1.12; write_wav("music.wav", m[:, :N]); write_wav("sfx.wav", s[:, :N]); print("stems", m.shape, DUR)
