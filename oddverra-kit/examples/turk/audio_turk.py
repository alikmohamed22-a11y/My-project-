# [TK-audio] Stems for "The world's first chess robot was a man in a box" (the Mechanical Turk). Beat frames come from ../web/tk_beats.js.
# Music (all our own lines): a ticking music-box hook over a clockwork pulse, a plucked "harpsichord" minuet for the 1770 court, a held
# suspense pad for the doors, a whirring clockwork ostinato for the gears, a bright minuet reprise for the wins, a travelling waltz over
# the map, a snare-and-fife march for the officer, a low candle-lit pad for the secret, a showman's oom-pah for the stage, a mysterious
# vibes line for the essayist, low drums for the fire, a cool synth-ish vibes pulse for the laptop, and the music-box hook reprise.
# SFX: clockwork ticks and gear whirs, door creaks, chess-piece clacks, a checkmate chime, court murmur and applause, quill scratches on
# the map, ocean swell, the sliding seat rumble, candle flutter, stage applause, pen scratching, fire crackle and roar, keyboard clicks,
# whooshes at every cut.
import json, re
import numpy as np
from dsp import SR, ns, tt, rng, lp, hp, bp, pan, place, fades, write_wav, phase
import instruments as I
import sfx_gen as G
from audio import ting, gentle_whoosh, paper, bonk, boom
JS = open('../web/tk_beats.js').read()
Bt = json.loads(re.search(r'export const B = (\{.*?\});', JS).group(1)); NFR = int(re.search(r'export const NF = (\d+)', JS).group(1))
DUR = NFR / 30.0; N = ns(DUR); m2f = I.m2f
F = lambda fr: fr / 30.0
b = lambda k: F(Bt[k])
BPM = 60 / 116
CUTS = ['man', 'in1770', 'wolfgang', 'dazzle', 'before', 'nothing', 'then', 'for', 'toured', 'reportedly', 'benjamin', 'the2', 'hidden', 'gears2', 'later', 'and2', 'essay', 'in1854', 'fire', 'so', 'remember']
STOPS = [(b('nothing') - 0.05, b('nothing') + 0.25), (b('the2') - 0.05, b('secret') + 0.4), (b('destroyed') + 0.05, b('so') - 0.1)]
def silent(t): return any(a <= t < c for a, c in STOPS)
SEC = [(0, 'hook'), (Bt['in1770'], 'minuet'), (Bt['before'], 'susp'), (Bt['nothing'], 'clock'), (Bt['then'], 'minuet2'), (Bt['for'], 'waltz'), (Bt['reportedly'], 'march'),
       (Bt['the2'], 'dark'), (Bt['later'], 'show'), (Bt['and2'], 'myst'), (Bt['in1854'], 'fire'), (Bt['so'], 'modern'), (Bt['remember'], 'hook')]
def sec(t):
    fr = t * 30; cur = None
    for a, n in SEC:
        if fr >= a: cur = n
    return cur
def kickd(vel, f0=56):
    t = tt(0.4); return fades(np.sin(phase(f0 * (1 + 1.4 * np.exp(-t / 0.03)))) * np.exp(-t / 0.14) * vel, 0.0, 0.03)
def harpsi(f, vel, r, dur=0.5):  # bright, short plucks doubled an octave up: our "harpsichord"
    x = I.pluck(f, vel, r, dur=dur, bright=0.85, pos=0.09); y = I.pluck(f * 2, vel, r, dur=dur * 0.7, bright=0.9, pos=0.07); x[:len(y)] += 0.35 * y[:len(x)]; return x

def music():
    buf = np.zeros((2, N)); r = rng(1770)
    Dm, A7, Gm, C7, F_, Bb = [50, 53, 57], [45, 49, 52, 55], [43, 46, 50], [48, 52, 55, 58], [41, 45, 48], [46, 50, 53]
    HOOK = [74, 77, 81, 79, 77, 76, 74, 73, 74, 81, 79, 77, 76, 74, 73, 69]           # our own "automaton" tune (D minor)
    MIN = [74, 76, 77, 79, 81, 79, 77, 76, 77, 74, 76, 73, 74, 69, 70, 72]            # minuet line
    t, k = 0.0, 0
    while t < DUR - 0.2:
        s = sec(t); bar = (k // 4) % 8; beat = k % 4; ch = [Dm, Gm, A7, Dm, Bb, Gm, A7, A7][bar]
        if s and not silent(t):
            if s == 'hook':
                place(buf, pan(I.musicbox(m2f(HOOK[k % 16]), 0.1, r, dur=0.8), 0.1), t)
                if beat in (0, 2): place(buf, pan(I.pluck(m2f(ch[0] - 12), 0.18, r, dur=0.4, bright=0.35, pos=0.25), -0.1), t)
                place(buf, pan(I.pluck(m2f(96), 0.03, r, dur=0.05, bright=0.9, pos=0.05), 0.4 if beat % 2 else -0.4), t + BPM / 2)
                if beat == 0 and bar % 2 == 0: place(buf, I.pad([m2f(n + 12) for n in ch], BPM * 8, 0.04, r, att=0.6, rel=0.9, warm=1000), t)
            elif s in ('minuet', 'minuet2'):
                g = 1.0 if s == 'minuet' else 1.15
                place(buf, pan(harpsi(m2f(MIN[k % 16]), 0.09 * g, r), 0.15), t)
                if beat == 0: place(buf, pan(harpsi(m2f(ch[0] - 12), 0.12 * g, r, 0.8), -0.1), t)
                if beat in (1, 2): place(buf, pan(harpsi(m2f(ch[1]), 0.06 * g, r), -0.25), t); place(buf, pan(harpsi(m2f(ch[2]), 0.05 * g, r), 0.25), t)
                if beat == 0 and bar % 2 == 0: place(buf, I.pad([m2f(n + 12) for n in ch], BPM * 8, 0.035 * g, r, att=0.5, rel=0.9, warm=1300), t)
            elif s == 'susp':
                if beat == 0: place(buf, I.pad([m2f(50), m2f(53), m2f(56), m2f(62)], BPM * 4, 0.07, r, att=0.4, rel=0.9, warm=900), t)
                place(buf, pan(I.pluck(m2f(38), 0.14 if beat % 2 == 0 else 0.08, r, dur=0.3, bright=0.3, pos=0.3), 0), t)
            elif s == 'clock':
                place(buf, pan(I.pluck(m2f([62, 69, 65, 69][beat]), 0.08, r, dur=0.15, bright=0.8, pos=0.08), 0.3 if beat % 2 else -0.3), t); place(buf, pan(I.pluck(m2f(74), 0.04, r, dur=0.1, bright=0.9, pos=0.06), 0.2), t + BPM / 2)
                if beat == 0: place(buf, I.pad([m2f(50), m2f(57), m2f(62)], BPM * 4, 0.05, r, att=0.3, rel=0.8, warm=900), t)
            elif s == 'waltz':
                place(buf, pan(I.pluck(m2f(ch[0] - 12), 0.16, r, dur=0.5, bright=0.4, pos=0.2), 0), t)
                place(buf, pan(harpsi(m2f(ch[1] + 12), 0.06, r), 0.25), t + BPM / 3); place(buf, pan(harpsi(m2f(ch[2] + 12), 0.06, r), -0.25), t + 2 * BPM / 3)
                place(buf, pan(I.musicbox(m2f(HOOK[(k * 3) % 16]), 0.07, r, dur=1.0), 0.1), t)
                if beat == 0: place(buf, I.pad([m2f(n + 12) for n in ch], BPM * 4, 0.04, r, att=0.6, rel=0.9, warm=1400), t)
            elif s == 'march':
                place(buf, pan(I.snare(0.07 if beat % 2 else 0.1, r, dur=0.15), 0.05), t); place(buf, pan(I.snare(0.04, r, dur=0.1), 0.05), t + BPM / 2)
                if beat in (0, 2): place(buf, pan(kickd(0.22), 0), t); place(buf, pan(I.brass(m2f(ch[0] - 12), BPM * 0.5, 0.12, r, kind='tuba'), 0), t)
                place(buf, pan(I.fife(m2f(MIN[(k * 2) % 16] + 12), BPM * 0.45, 0.05, r), 0.2), t)
            elif s == 'dark':
                if beat == 0: place(buf, I.pad([m2f(n) for n in ([50, 53, 57, 60] if bar % 2 == 0 else [46, 50, 53, 57])], BPM * 4, 0.07, r, att=0.8, rel=1.2, warm=800), t)
                if beat in (0, 2): place(buf, pan(I.musicbox(m2f(HOOK[(k // 2) % 16] - 12), 0.07, r, dur=1.4), 0.1 if beat else -0.1), t)
                if beat == 3: place(buf, pan(I.pluck(m2f(38), 0.13, r, dur=0.5, bright=0.3, pos=0.25), 0), t)
            elif s == 'show':
                ch2 = [F_, C7, F_, Bb, F_, C7, F_, C7][bar]
                if beat in (0, 2): place(buf, pan(I.brass(m2f(ch2[0] - 12), BPM * 0.5, 0.14, r, kind='tuba'), 0), t); place(buf, pan(kickd(0.2), 0), t)
                if beat in (1, 3): place(buf, pan(I.snare(0.05, r, dur=0.12), 0.1), t); place(buf, pan(I.pluck(m2f(ch2[1] + 12), 0.08, r, dur=0.2, bright=0.7, pos=0.12), 0.25), t); place(buf, pan(I.pluck(m2f(ch2[2] + 12), 0.07, r, dur=0.2, bright=0.7, pos=0.12), -0.25), t)
                place(buf, pan(I.glock(m2f([77, 81, 84, 81, 79, 76, 72, 76][k % 8]), 0.04, r, dur=0.5), -0.15), t)
            elif s == 'myst':
                if beat == 0: place(buf, I.pad([m2f(n) for n in [50, 57, 60, 65]], BPM * 4, 0.06, r, att=0.6, rel=1.0, warm=1100), t)
                place(buf, pan(I.vibes(m2f([74, 77, 81, 80][beat]), 0.05, r, dur=0.9), 0.2 if beat % 2 else -0.2), t)
            elif s == 'fire':
                if beat in (0, 2): place(buf, pan(I.timpani(m2f(38), 0.22 if beat == 0 else 0.14, r, dur=1.2), 0), t)
                if beat == 0: place(buf, I.pad([m2f(38), m2f(45), m2f(50), m2f(53)], BPM * 4, 0.08, r, att=0.3, rel=0.9, warm=700), t)
                place(buf, pan(I.pluck(m2f(50), 0.08, r, dur=0.2, bright=0.4, pos=0.3), 0.2 if beat % 2 else -0.2), t + BPM / 2)
            elif s == 'modern':
                place(buf, pan(kickd(0.24 if beat in (0, 2) else 0.0 + 0.001), 0), t)
                if beat in (1, 3): place(buf, pan(I.snare(0.05, r, dur=0.1, snappy=1.4), 0.05), t)
                for e in range(2): place(buf, pan(I.vibes(m2f([62, 65, 69, 72][(beat * 2 + e) % 4] + 12), 0.04, r, dur=0.5, trem_depth=0.1), 0.3 if e else -0.3), t + e * BPM / 2)
                if beat == 0: place(buf, I.pad([m2f(n) for n in [50, 57, 62, 65]], BPM * 4, 0.05, r, att=0.2, rel=0.6, warm=2200), t)
        t += BPM; k += 1
    st = lambda notes, t0, gap=0.1, v=0.2, kind='horn': [place(buf, pan(I.brass(m2f(nn), 0.25 if i < len(notes) - 1 else 0.9, v, r, kind=kind), 0), t0 + i * gap) for i, nn in enumerate(notes)]
    place(buf, pan(I.timpani(m2f(38), 0.45, r), 0), b('box')); place(buf, I.cymbal(0.07, r, dur=1.2), b('box'))                                  # A MAN IN A BOX
    st([62, 66, 69], b('y1770'), 0.08, 0.12)                                                                                                     # 1770
    for i, nn in enumerate([74, 78, 81, 86]): place(buf, pan(I.glock(m2f(nn), 0.08, r, dur=0.9), 0), b('turk') + i * 0.07)                   # "the Turk"
    for i, nn in enumerate([81, 86, 89]): place(buf, pan(I.glock(m2f(nn), 0.07, r, dur=1.0), 0), b('theresa') + i * 0.08)                     # empress delighted
    place(buf, pan(I.brass(m2f(38), 0.8, 0.16, r, kind='tuba', fall=-3), 0), b('gears'))                                                       # nothing but gears?
    st([62, 66, 69, 74], b('won'), 0.07, 0.18); place(buf, I.cymbal(0.1, r, dur=1.8), b('won'))                                                 # CHECKMATE
    st([62, 69, 74], b('eighty'), 0.08, 0.12)                                                                                                    # 84 years
    for i, nn in enumerate([74, 78, 81, 86, 90]): place(buf, pan(I.vibes(m2f(nn), 0.07, r, dur=1.2), 0), b('america') + i * 0.07)             # America
    for i in range(6): place(buf, pan(I.snare(0.03 + 0.012 * i, r, dur=0.1), 0.05), b('napoleon') - 0.42 + i * 0.07)                               # drum roll for the officer
    place(buf, pan(I.timpani(m2f(33), 0.5, r), 0), b('secret')); place(buf, I.cymbal(0.05, r, dur=1.6, bright=0.6), b('secret'))              # the secret?
    for i, nn in enumerate([69, 74, 77, 81]): place(buf, pan(I.musicbox(m2f(nn), 0.08, r, dur=1.2), 0), b('candle') + i * 0.08)              # by candlelight
    st([65, 69, 72, 77], b('maelzel'), 0.07, 0.16); place(buf, I.cymbal(0.08, r, dur=1.4), b('maelzel'))                                       # Maelzel!
    for i, nn in enumerate([86, 81, 77, 74]): place(buf, pan(I.vibes(m2f(nn), 0.07, r, dur=1.2), 0), b('trick') + i * 0.08)                  # guessed it
    place(buf, pan(I.timpani(m2f(31), 0.6, r, dur=3.0), 0), b('destroyed')); place(buf, I.cymbal(0.12, r, dur=2.6, bright=0.7), b('destroyed'))  # destroyed
    place(buf, pan(I.brass(m2f(36), 1.0, 0.18, r, kind='tuba', fall=-6), 0), b('beats') + 0.05)                                                # computer wins (wah)
    return buf

def tick(r, hi=True):
    t = tt(0.08); x = bp(r.standard_normal(len(t)), 2500 if hi else 1600, 7000) * np.exp(-t / 0.006) + np.sin(2 * np.pi * (1900 if hi else 1400) * t) * np.exp(-t / 0.012) * 0.4; return fades(x * 0.6, 0.0005, 0.02)
def whir(dur, r, f0=90):
    t = tt(dur); x = np.sign(np.sin(2 * np.pi * f0 * t * (1 + 0.05 * np.sin(2 * np.pi * 0.7 * t)))) * 0.2 + bp(r.standard_normal(len(t)), 800, 3000) * 0.25 * (0.6 + 0.4 * np.sin(2 * np.pi * 9 * t) ** 2); return fades(lp(x, 2400) * 0.5, 0.1, 0.15)
def clack(r, wood=1.0):
    t = tt(0.14); x = bp(r.standard_normal(len(t)), 900, 4500) * np.exp(-t / 0.008) + np.sin(2 * np.pi * 1150 * t) * np.exp(-t / 0.02) * 0.5 * wood; return fades(x * 0.8, 0.0005, 0.03)
def crackle(dur, r, dens=40, level=1.0):
    n = ns(dur); x = np.zeros(n); k = int(dur * dens)
    for i in r.integers(0, max(1, n - 400), k): L = int(0.002 * SR + r.random() * 0.004 * SR); x[i:i + L] += (0.3 + r.random()) * r.standard_normal(L) * np.exp(-np.arange(L) / (0.0008 * SR))
    roar = lp(r.standard_normal(n), 300) * 0.6; y = hp(x, 1200) + roar * 0.5; return np.stack([y, np.roll(y, 200)]) * level * 0.5
def keys(r):
    t = tt(0.06); x = bp(r.standard_normal(len(t)), 2000, 8000) * np.exp(-t / 0.005); return fades(x * 0.5, 0.0005, 0.01)
def bloop(r, down=True):
    t = tt(0.5); f = 520 * np.exp(-t / 0.25) + 180 if down else 300 + 500 * t; return fades(np.sin(phase(f)) * np.exp(-t / 0.25) * 0.5, 0.005, 0.08)
def rumble(dur, r):
    t = tt(dur); x = lp(r.standard_normal(len(t)), 220) * (0.7 + 0.3 * np.sin(2 * np.pi * 11 * t)) + np.sin(2 * np.pi * 70 * t) * 0.2; return fades(x * 0.6, 0.06, 0.12)
def swell(dur, r):
    n = ns(dur); t = np.arange(n) / SR; x = lp(r.standard_normal(n), 700) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.6 * t) ** 2); return fades(np.stack([x, np.roll(x, 400)]) * 0.4, 0.4, 0.5)

def sfx():
    buf = np.zeros((2, N)); r = rng(1854)
    def P(x, t, g=1.0, p=0.0):
        x = np.asarray(x, float); place(buf, (pan(x, p) if x.ndim == 1 else x) * g, t)
    for c in CUTS:
        if c in ('man', 'hidden', 'gears2', 'essay', 'remember'): P(gentle_whoosh(r, dur=0.35), b(c) - 0.12, 0.16)
        else: P(gentle_whoosh(r), b(c) - 0.25, 0.24)
    # hook: clockwork ticks, a gear whir, a candle flutter; the reveal thud on "box"
    k = 0
    while k * 0.25 < b('in1770'): P(tick(r, k % 2 == 0), k * 0.25, 0.1, 0.25 if k % 2 else -0.25); k += 1
    P(whir(b('in1770') - 0.3, r), 0.05, 0.05); P(boom(r, 0.4), b('box') + 0.02, 0.14);
    # court: murmur, applause on the debut, the "Turk" glints, fan flutter
    P(G.babble(b('before') - b('in1770'), r, 200, 1.0), b('in1770'), 0.04); P(G.applause(1.6, r, people=30), b('y1770') + 0.2, 0.06)
    P(ting(r, 2637), b('turk') + 0.1, 0.08); P(ting(r, 3136), b('theresa') + 0.3, 0.07)
    # doors: two creaks; the gears: whir + ticks + a clank
    P(G.creak(0.6, r), b('opened') + 0.1, 0.2, -0.3); P(G.creak(0.55, r, rate0=130, rate1=200), b('doors') + 0.05, 0.2, 0.3)
    P(whir(b('then') - b('nothing'), r, 70), b('nothing'), 0.12)
    k = 0
    while b('nothing') + k * 0.2 < b('then'): P(tick(r, k % 2 == 0), b('nothing') + k * 0.2, 0.12, 0.3 if k % 2 else -0.3); k += 1
    P(G.clink(r, f0=1800), b('gears') + 0.05, 0.12)
    # play: arm whir, piece clacks, the checkmate chime, applause
    P(whir(0.6, r, 110), b('played') - 0.1, 0.1); P(clack(r), b('played') + 0.45, 0.35, 0.1); P(clack(r), b('usually') + 0.2, 0.3, -0.1); P(clack(r, 1.3), b('won') - 0.05, 0.45)
    P(ting(r, 3520), b('won') + 0.05, 0.12); P(G.applause(1.2, r, people=24), b('won') + 0.25, 0.07)
    # map: quill scratches, a page, the ocean swell and a ship bell
    P(paper(r), b('for') + 0.1, 0.15); for_ = [b('for') + 0.4 + i * 0.32 for i in range(6)]
    for t0 in for_: P(G.clink(r, f0=4200, dur=0.05, bright=0.4), t0, 0.05)
    P(swell(b('reportedly') - b('toured') + 0.3, r), b('toured') - 0.1, 0.12); P(ting(r, 1568), b('toured') + 0.4, 0.06)
    # officer: boots, a hard clack, a grumble; diplomat: a chuckle-free paper rustle
    P(G.boot(r), b('reportedly') + 0.15, 0.12); P(G.boot(r), b('reportedly') + 0.55, 0.12); P(clack(r, 1.3), b('napoleon') + 0.4, 0.4); P(G.oof(r, 'ugh'), b('napoleon') + 0.6, 0.08)
    P(clack(r), b('franklin') + 0.2, 0.3)
    # the secret: low hum, the seat rolling on its rails, candle flutter, levers
    P(G.breeze(b('later') - b('the2'), r, 0.3, bright=400), b('the2'), 0.05)
    P(rumble(b('gears2') - b('sliding') + 0.2, r), b('sliding') - 0.1, 0.2); P(G.creak(0.5, r, rate0=90, rate1=140), b('behind'), 0.12)
    for i in range(4): P(G.clink(r, f0=2200 + 300 * i, dur=0.08), b('playing2') + 0.15 + i * 0.25, 0.08, (i % 2 - 0.5) * 0.4)
    P(fades(bp(r.standard_normal(ns(0.9)), 300, 1500) * np.exp(-tt(0.9) / 0.4) * 0.5, 0.05, 0.2), b('candle') - 0.15, 0.1)
    # stage: crowd, applause, cane taps; essayist: pen scratching
    P(G.babble(b('essay') - b('later'), r, 230, 1.0), b('later'), 0.035); P(G.applause(1.8, r, people=40), b('show') - 0.1, 0.09)
    for i in range(3): P(bonk(r), b('maelzel') + 0.1 + i * 0.16, 0.06)
    for i in range(10): P(G.clink(r, f0=5200, dur=0.04, bright=0.3), b('wrote') + i * 0.13, 0.05, -0.2)
    P(paper(r), b('trick') - 0.05, 0.16)
    # museum: night hush, then the fire: crackle, roar, timber cracks
    P(G.crickets(b('fire') - b('in1854'), r), b('in1854'), 0.02)
    P(crackle(b('so') - b('fire') + 0.3, r, 50, 1.0), b('fire') - 0.1, 0.35); P(G.wood_crack(r), b('philly') + 0.2, 0.22); P(G.timber_tear(r, 0.8), b('destroyed') + 0.05, 0.26); P(boom(r, 0.8), b('destroyed'), 0.2)
    # modern: keyboard clicks, the defeat bloop
    for i in range(10): P(keys(r), b('so') + 0.1 + i * 0.11 + (i % 3) * 0.03, 0.22, 0.15)
    P(bloop(r), b('beats') + 0.02, 0.3)
    # loop back: ticks lead straight into frame 0
    k = 0
    while b('remember') + k * 0.25 < DUR: P(tick(r, k % 2 == 0), b('remember') + k * 0.25, 0.1, 0.25 if k % 2 else -0.25); k += 1
    return buf

if __name__ == "__main__":
    m, s = music(), sfx(); m /= np.abs(m).max() * 1.12; s /= np.abs(s).max() * 1.12; write_wav("music.wav", m[:, :N]); write_wav("sfx.wav", s[:, :N]); print("stems", m.shape, DUR)
