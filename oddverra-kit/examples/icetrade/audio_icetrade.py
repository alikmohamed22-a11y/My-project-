# [IT-audio] Stems for "This man shipped frozen pond ice to the tropics, and Boston laughed" (Frederic Tudor, the Ice King).
# Beat frames come from ../web/it_beats.js. Music (all original): a sunny steel-drum-ish pluck + glock hook for the tropics, a jaunty
# "laughing" bassoon-ish brass bounce for Boston, a crisp music-box winter for the pond, a rolling sea-shanty pluck for the brig, a
# deflating sad stretch for the melt and the debts, a sparse cell, a building "tinker" for the sawdust trick, a voyage build for 1833,
# a warm triumph for Calcutta and a crowned fanfare for the Ice King, then the hook reprise (loop).
# SFX: ice creaks and drips, harbour water, gull-ish birds, laughter babble, rope-and-pulley creak, newspaper rustle, sizzle-melt drips,
# a sad coin, paper bills, cell bars clang, sawdust pour, saw rasp, ship creak, Calcutta crowd + applause, coin cascade, whooshes at cuts.
import json, re
import numpy as np
from dsp import SR, ns, tt, rng, lp, hp, bp, pan, place, fades, write_wav, phase
import instruments as I
import sfx_gen as G
from audio import ting, gentle_whoosh, paper, boom
JS = open('../web/it_beats.js').read()
Bt = json.loads(re.search(r'export const B = (\{.*?\});', JS).group(1)); NFR = int(re.search(r'export const NF = (\d+)', JS).group(1))
DUR = NFR / 30.0; N = ns(DUR); m2f = I.m2f
F = lambda fr: fr / 30.0
b = lambda k: F(Bt[k])
BPM = 60 / 120
CUTS = ['ice', 'and', 'in', 'frederic', 'new', 'sailed', 'aboston', 'slippery', 'most', 'he', 'then', 'even', 'but', 'sawdust', 'from', 'in2', 'sailed2', 'calcutta', 'and180', 'about', 'theB', 'his2', 'and2', 'the', 'all']
STOPS = [(b('melted') + 0.05, b('melted') + 0.5), (b('king') - 0.2, b('king') + 0.02)]
def silent(t): return any(a <= t < c for a, c in STOPS)
SEC = [(0, 'hook'), (Bt['and'], 'jaunty'), (Bt['in'], 'winter'), (Bt['new'], 'shanty'), (Bt['sailed'], 'hook'), (Bt['aboston'], 'jaunty'), (Bt['most'], 'sad'),
       (Bt['then'], 'empty'), (Bt['but'], 'tinker'), (Bt['in2'], 'voyage'), (Bt['calcutta'], 'triumph'), (Bt['and180'], 'voyage'), (Bt['theB'], 'triumph'), (Bt['his2'], 'fanfare'), (Bt['all'], 'hook')]
def sec(t):
    fr = t * 30; cur = None
    for a, n in SEC:
        if fr >= a: cur = n
    return cur
def kickd(vel, f0=58):
    t = tt(0.4); return fades(np.sin(phase(f0 * (1 + 1.4 * np.exp(-t / 0.03)))) * np.exp(-t / 0.14) * vel, 0.0, 0.03)
def pan_(x, p): return pan(x, p)

def music():
    buf = np.zeros((2, N)); r = rng(1806)
    C, F_, G7, Am, Dm, E7 = [48, 52, 55], [53, 57, 60], [43, 47, 50, 53], [57, 60, 64], [50, 53, 57], [52, 56, 59, 62]
    MEL = [76, 79, 81, 79, 76, 74, 72, 74, 76, 79, 84, 81, 79, 76, 74, 79]   # our own sunny little tune
    WIN = [84, 83, 79, 76, 77, 76, 72, 71]                                       # music-box winter line (original)
    SHN = [67, 72, 72, 74, 76, 74, 72, 67]                                       # shanty-ish roll (original)
    t, k = 0.0, 0
    while t < DUR - 0.2:
        s = sec(t); bar = (k // 4) % 8; beat = k % 4; ch = [C, F_, G7, C][bar % 4]
        if s and not silent(t):
            if s == 'hook':
                if beat in (0, 2): place(buf, pan(I.pluck(m2f(ch[0] - 12), 0.2, r, dur=0.3, bright=0.4, pos=0.25), -0.1), t)
                for e in range(2): place(buf, pan(I.vibes(m2f(MEL[(k * 2 + e) % 16]), 0.05, r, dur=0.35, trem_depth=0.1), 0.2 - 0.4 * e), t + e * BPM / 2)
                if beat in (1, 3): place(buf, pan(I.brush(0.07, r), 0.15), t)
                place(buf, pan(kickd(0.14 if beat in (0, 2) else 0.05), 0), t)
                if beat == 0: place(buf, I.pad([m2f(n + 12) for n in ch], BPM * 4, 0.03, r, att=0.3, rel=0.8, warm=1600), t)
            elif s == 'jaunty':
                ch2 = [C, G7, C, G7][bar % 4]
                if beat in (0, 2): place(buf, pan(I.brass(m2f(ch2[0] - 12), BPM * 0.45, 0.14, r, kind='tuba'), 0), t)
                else: place(buf, pan(I.brass(m2f(ch2[1]), BPM * 0.3, 0.08, r, kind='horn'), 0.15), t)
                place(buf, pan(I.pluck(m2f(ch2[beat % len(ch2)] + 12), 0.08, r, dur=0.15, bright=0.7, pos=0.12), 0.3), t + BPM / 2)
                if beat in (1, 3): place(buf, pan(I.snare(0.05, r, dur=0.12), 0.05), t)
            elif s == 'winter':
                place(buf, pan(I.musicbox(m2f(WIN[k % 8]), 0.07, r, dur=1.2), 0.1), t)
                if beat == 0: place(buf, I.pad([m2f(n) for n in ([60, 64, 71] if bar % 2 == 0 else [57, 64, 69])], BPM * 4, 0.05, r, att=0.4, rel=1.0, warm=1200), t)
                place(buf, pan(I.triangle(0.03, r, dur=0.8), -0.3), t + BPM / 2) if beat == 1 else None
            elif s == 'shanty':
                for e in range(3): place(buf, pan(I.pluck(m2f(SHN[(k * 3 + e) % 8]), 0.09, r, dur=0.22, bright=0.6, pos=0.15), 0.25 - 0.25 * e), t + e * BPM / 3)
                if beat in (0, 2): place(buf, pan(I.pluck(m2f(ch[0] - 12), 0.18, r, dur=0.4, bright=0.35, pos=0.2), 0), t); place(buf, pan(kickd(0.14), 0), t)
            elif s == 'sad':
                if beat == 0: place(buf, I.pad([m2f(n) for n in ([57, 60, 64] if bar % 2 == 0 else [53, 57, 60])], BPM * 4, 0.05, r, att=0.4, rel=1.0, warm=900), t)
                if beat in (0, 2): place(buf, pan(I.pluck(m2f([69, 67, 65, 64][k // 2 % 4]), 0.1, r, dur=0.6, bright=0.4, pos=0.2), 0.1), t)
            elif s == 'empty':
                if beat == 0: place(buf, I.pad([m2f(45), m2f(52), m2f(57)], BPM * 4, 0.05, r, att=0.6, rel=1.0, warm=700), t)
                if beat in (0, 2): place(buf, pan(I.musicbox(m2f([76, 75, 72, 71][k // 2 % 4]), 0.05, r, dur=1.2), 0.1), t)
                if beat == 2: place(buf, pan(kickd(0.1, 46), 0), t)
            elif s == 'tinker':
                place(buf, pan(I.pluck(m2f([60, 64, 67, 72, 67, 64, 62, 67][k % 8]), 0.1, r, dur=0.2, bright=0.6, pos=0.15), 0.25 if beat % 2 else -0.25), t)
                if beat in (0, 2): place(buf, pan(I.pluck(m2f(ch[0] - 12), 0.15, r, dur=0.4, bright=0.4, pos=0.2), 0), t)
                if beat == 1: place(buf, pan(I.glock(m2f(MEL[k % 16]), 0.045, r, dur=0.7), -0.1), t)
            elif s == 'voyage':
                ch2 = [Am, F_, C, G7][bar % 4]
                place(buf, pan(kickd(0.2 if beat in (0, 2) else 0.1), 0), t)
                for e in range(2): place(buf, pan(I.pluck(m2f(ch2[(beat + e) % len(ch2)] + 12), 0.08, r, dur=0.2, bright=0.6, pos=0.12), 0.3 - 0.6 * e), t + e * BPM / 2)
                if beat == 0: place(buf, I.pad([m2f(n + 12) for n in ch2], BPM * 4, 0.05, r, att=0.3, rel=0.8, warm=1400), t)
                if beat in (1, 3): place(buf, pan(I.brush(0.08, r, swish=True), 0.1), t)
            elif s == 'triumph':
                ch2 = [C, F_, G7, C][bar % 4]
                if beat == 0: place(buf, I.pad([m2f(n + 12) for n in ch2], BPM * 4, 0.06, r, att=0.3, rel=0.8, warm=1800), t)
                place(buf, pan(I.glock(m2f(MEL[(k * 3) % 16]), 0.05, r, dur=0.6), 0.15), t)
                if beat in (0, 2): place(buf, pan(I.brass(m2f(ch2[0] - 12), BPM * 0.5, 0.12, r, kind='tuba'), 0), t); place(buf, pan(kickd(0.16), 0), t)
            elif s == 'fanfare':
                if beat == 0: place(buf, I.pad([m2f(n + 12) for n in ch], BPM * 4, 0.05, r, att=0.3, rel=0.8, warm=1700), t)
                if beat in (0, 2): place(buf, pan(I.pluck(m2f(ch[0] - 12), 0.16, r, dur=0.4, bright=0.5, pos=0.2), 0), t); place(buf, pan(kickd(0.16), 0), t)
                place(buf, pan(I.glock(m2f(MEL[(k * 2) % 16]), 0.06, r, dur=0.6), 0.15), t)
        t += BPM; k += 1
    st = lambda notes, t0, gap=0.1, v=0.2, kind='horn': [place(buf, pan(I.brass(m2f(nn), 0.25 if i < len(notes) - 1 else 0.9, v, r, kind=kind), 0), t0 + i * gap) for i, nn in enumerate(notes)]
    for i, nn in enumerate([84, 88, 91]): place(buf, pan(I.glock(m2f(nn), 0.08, r, dur=0.9), 0), b('tropics') + i * 0.07)           # tropics!
    place(buf, pan(I.brass(m2f(43), 0.35, 0.16, r, kind='tuba'), 0), b('laughed')); place(buf, pan(I.brass(m2f(47), 0.35, 0.14, r, kind='tuba'), 0), b('laughed') + 0.2)  # ha-ha bassoon
    place(buf, pan(I.timpani(m2f(36), 0.4, r), 0), b('y1806')); place(buf, I.cymbal(0.05, r, dur=1.0), b('y1806'))                  # 1806
    st([60, 64, 67, 72], b('martinique'), 0.07, 0.13)                                                                                 # Martinique
    place(buf, pan(I.brass(m2f(40), 1.0, 0.2, r, kind='tuba', fall=-6), 0), b('melted'))                                            # melted (deflating wah)
    place(buf, pan(I.brass(m2f(38), 0.8, 0.16, r, kind='tuba', fall=-4), 0), b('money'))                                            # lost money
    place(buf, pan(I.timpani(m2f(29), 0.6, r), 0), b('prison'))                                                                      # prison
    st([60, 67, 72], b('sawdust'), 0.07, 0.14); place(buf, I.cymbal(0.06, r, dur=1.2), b('sawdust'))                                # SAWDUST!
    st([62, 66, 69, 74], b('y1833'), 0.08, 0.15); place(buf, I.cymbal(0.07, r, dur=1.4), b('y1833'))                               # 1833
    for i, nn in enumerate([79, 84, 88]): place(buf, pan(I.glock(m2f(nn), 0.08, r, dur=1.0), 0), b('calcutta') + i * 0.07)         # Calcutta
    for i, nn in enumerate([72, 76, 79, 84]): place(buf, pan(I.vibes(m2f(nn), 0.07, r, dur=1.2), 0), b('survived') + i * 0.08)     # survived
    st([67, 72, 76, 79, 84], b('king'), 0.07, 0.2); place(buf, I.cymbal(0.12, r, dur=2.2), b('king')); place(buf, pan(I.timpani(m2f(36), 0.6, r), 0), b('king'))  # ICE KING
    for i, nn in enumerate([84, 88, 91, 96]): place(buf, pan(I.glock(m2f(nn), 0.06, r, dur=1.0), 0), b('because') + i * 0.07)      # because... (loops)
    return buf

def drip(r, f0=1100):
    t = tt(0.12); f = f0 * (1 + 0.8 * (t / 0.12)); x = np.sin(phase(f)) * np.exp(-t / 0.03); return fades(x * 0.5, 0.0005, 0.03)
def thud(r, vel=1.0):
    t = tt(0.35); x = np.sin(phase(90 * (1 + 1.2 * np.exp(-t / 0.02)))) * np.exp(-t / 0.08) + bp(r.standard_normal(len(t)), 300, 2500) * np.exp(-t / 0.015) * 0.6; return fades(x * vel, 0.0005, 0.05)
def icecrack(r, vel=1.0):
    n = ns(0.25); x = np.zeros(n)
    for i in range(14): j = int(r.random() * n * 0.8); L = int(0.002 * SR); x[j:j + L] += r.standard_normal(L) * np.exp(-np.arange(L) / (0.0005 * SR)) * (0.5 + r.random())
    return fades(bp(x, 1500, 9000) * vel, 0.0005, 0.04)
def clang(r, f0=180):
    t = tt(1.0); x = sum(np.sin(2 * np.pi * f0 * m * t) * np.exp(-t / (0.5 / m)) / m for m in (1, 2.76, 5.4, 8.9)) + bp(r.standard_normal(len(t)), 800, 4000) * np.exp(-t / 0.01) * 0.6; return fades(x * 0.5, 0.0005, 0.2)
def pour(dur, r):
    n = ns(dur); x = bp(r.standard_normal(n), 2000, 7000) * (0.6 + 0.4 * np.abs(np.sin(np.arange(n) / SR * 17))); return fades(np.stack([x, np.roll(x, 90)]) * 0.3, 0.08, 0.15)
def saw(dur, r):
    t = tt(dur); s = (np.sin(2 * np.pi * 2.2 * t) > 0).astype(float); x = bp(r.standard_normal(len(t)), 900, 4000) * (0.4 + 0.6 * s); return fades(x * 0.5, 0.05, 0.1)

def sfx():
    buf = np.zeros((2, N)); r = rng(1833)
    def P(x, t, g=1.0, p=0.0):
        x = np.asarray(x, float); place(buf, (pan(x, p) if x.ndim == 1 else x) * g, t)
    for c in CUTS:
        if c in ('ice', 'slippery', 'he', 'sailed2', 'about', 'the', 'all'): P(gentle_whoosh(r, dur=0.4), b(c) - 0.15, 0.16)
        else: P(gentle_whoosh(r), b(c) - 0.25, 0.22)
    # hook: tropical sea + birds, ice crackles and drips on the hot quay
    P(G.water_bed(b('and'), r, close=0.4), 0, 0.06); P(G.bird_chirps(b('and'), r, 0.5), 0, 0.04)
    P(icecrack(r), F(3), 0.3); [P(drip(r, 1000 + 150 * i), 0.4 + i * 0.55, 0.12, (i % 3 - 1) * 0.3) for i in range(5)]
    # Boston laughs: a little crowd of laughs (babble) + water
    P(G.babble(b('in') - b('laughed') + 0.2, r, 150, 1.1, rate=6.0), b('laughed') - 0.1, 0.07); P(G.water_bed(b('in') - b('and'), r, close=0.5), b('and'), 0.05)
    # 1806 pond: winter wind, an ice crack, the saw
    P(G.breeze(b('new') - b('in'), r, 0.7), b('in'), 0.08); P(icecrack(r, 1.2), b('y1806') + 0.1, 0.3); P(saw(0.9, r), b('frederic') + 0.3, 0.06)
    # wharf: water, rope + pulley creak as the block rises, a thump on deck
    P(G.water_bed(b('sailed') - b('new'), r, close=0.5), b('new'), 0.06); P(G.creak(1.0, r, rate0=50, rate1=90), b('new') + 0.05, 0.12); P(thud(r, 0.6), b('sailed') - 0.2, 0.2)
    # arrival: sea, birds, a happy bell
    P(G.water_bed(b('aboston') - b('sailed'), r, close=0.4), b('sailed'), 0.06); P(G.bird_chirps(b('aboston') - b('sailed'), r, 0.6), b('sailed'), 0.05); P(ting(r, 1760), b('martinique'), 0.1)
    # the paper: rustle, a chuckle; slippery: a sliding squeak
    P(paper(r), b('aboston') + 0.1, 0.25); P(paper(r), b('joked'), 0.18); P(G.babble(0.8, r, 150, 1.1, rate=6.5), b('speculation') - 0.2, 0.06)
    P(G.swing_squeak(r, 0.8), b('slippery') + 0.05, 0.12)
    # melt: drips speeding up, a sizzle; lost money: one sad coin
    for i in range(10): P(drip(r, 900 + 90 * (i % 4)), b('most') + 0.1 + i * 0.14, 0.12, (i % 3 - 1) * 0.3)
    P(hp(r.standard_normal(ns(1.0)), 4000) * np.exp(-np.arange(ns(1.0)) / SR / 0.4) * 0.15, b('melted'), 0.4)
    P(G.clink(r, f0=2600), b('money') + 0.1, 0.16); P(G.clink(r, f0=2400), b('money') + 0.35, 0.08)
    # debts: papers flutter; prison: the bars clang shut, a low drone
    for i in range(3): P(paper(r), b('then') + 0.1 + i * 0.3, 0.2, (i - 1) * 0.3)
    P(clang(r), b('prison') - 0.05, 0.3); P(boom(r, 0.4), b('prison'), 0.2)
    # the trick: a pop of an idea; sawdust pour; sawmill rasp
    P(ting(r, 2093), b('pack'), 0.08); P(pour(b('from') - b('sawdust') + 0.2, r), b('sawdust') - 0.05, 0.4); P(saw(b('in2') - b('from'), r), b('from'), 0.08)
    # 1833 office: map pins / quill; voyage: ship creak + waves
    P(G.creak(1.4, r, rate0=30, rate1=50), b('sailed2'), 0.1); P(G.water_bed(b('calcutta') - b('sailed2'), r, close=0.6), b('sailed2'), 0.07)
    # Calcutta: birds + a crowd, hold: ice clinks; survived: chimes
    P(G.bird_chirps(b('and180') - b('calcutta'), r, 0.6), b('calcutta'), 0.05); P(G.babble(b('and180') - b('calcutta'), r, 160, 1.0), b('calcutta'), 0.04)
    for i in range(4): P(G.clink(r, f0=2200 + 300 * i), b('and180') + 0.2 + i * 0.25, 0.1, (i % 3 - 1) * 0.3)
    for i in range(4): P(icecrack(r, 0.6), b('about') + 0.2 + i * 0.25, 0.12)
    # British thrilled: glasses clink, applause
    P(G.applause(b('his2') - b('thrilled') + 0.3, r, people=20), b('thrilled'), 0.08); for_ = [P(G.clink(r, f0=3000 + 200 * i), b('thrilled') + 0.05 + i * 0.1, 0.14) for i in range(3)]
    # worldwide: a sweep; rich: coin cascade; king: sparkle
    P(gentle_whoosh(r, dur=0.8), b('worldwide') - 0.1, 0.16)
    for i in range(14): P(G.clink(r, f0=2200 + 180 * (i % 5)), b('rich') - 0.1 + i * 0.06, 0.08, (i % 3 - 1) * 0.4)
    for i, nn in enumerate([88, 91, 96]): P(ting(r, 440 * 2 ** ((nn - 69) / 12)), b('king') + 0.05 + i * 0.08, 0.06)
    # loop: back to the hot quay (sea + an ice crackle into the hook)
    P(G.water_bed(DUR - b('all'), r, close=0.4), b('all'), 0.06); P(icecrack(r, 0.8), b('because'), 0.2)
    return buf

if __name__ == "__main__":
    m, s = music(), sfx(); m /= np.abs(m).max() * 1.12; s /= np.abs(s).max() * 1.12; write_wav("music.wav", m[:, :N]); write_wav("sfx.wav", s[:, :N]); print("stems", m.shape, DUR)
