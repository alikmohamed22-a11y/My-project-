# [PN-audio] Stems for "People used to RENT pineapples". Beat frames come from ../web/pn_beats.js (work/beats.py).
# Music (our own): a bright harpsichord minuet in 3/4 (plucked, high-bright) for the Georgian party, a sunny pastoral music-box line in
# the pinery, a low pizzicato ostinato at the furnace, a sly pizzicato for the price and the hire, a minuet reprise for the party, a
# comic tiptoe for "nobody ate it", a grand brass + glock fanfare for the Dunmore Pineapple and a soft reprise into the loop.
# SFX: party murmur + glass clinks, gasps, a stinger "ting" on RENT, pinery birds, furnace roar + crackle + coal shovel, a coin cascade
# on THOUSANDS, the shop door bell, a hand-slap on "nobody ate it", a crunchy chomp on "finally ate it", stone thuds, whooshes at cuts.
import json, re
import numpy as np
from dsp import SR, ns, tt, rng, lp, hp, bp, pan, place, fades, write_wav, phase
import instruments as I
import sfx_gen as G
from audio import ting, gentle_whoosh, paper, bonk, boom
JS = open('../web/pn_beats.js').read()
Bt = json.loads(re.search(r'export const B = (\{.*?\});', JS).group(1)); NFR = int(re.search(r'export const NF = (\d+)', JS).group(1))
DUR = NFR / 30.0; N = ns(DUR); m2f = I.m2f
F = lambda fr: fr / 30.0
b = lambda k: F(Bt[k])
BPM = 60 / 138                     # minuet crotchet; 3 beats a bar
CUTS = ['in', 'a1', 'they', 'furnaces', 'one1', 'so1', 'youd', 'next', 'and2', 'one3', 'so2', 'remember']
STOPS = [(b('nobody') + 0.02, b('ate1') + 0.45)]
def silent(t): return any(a <= t < c for a, c in STOPS)
SEC = [(0, 'minuet'), (Bt['they'], 'pastoral'), (Bt['furnaces'], 'ostinato'), (Bt['one1'], 'sly'), (Bt['youd'], 'minuet'), (Bt['nobody'], 'tiptoe'), (Bt['next'], 'sly'),
       (Bt['and2'], 'minuet'), (Bt['one3'], 'grand'), (Bt['so2'], 'reprise')]
def sec(t):
    fr = t * 30; cur = None
    for a, n in SEC:
        if fr >= a: cur = n
    return cur
def hpsi(f, vel, r, dur=0.5):   # harpsichord-ish: bright pluck + an octave jangle
    a = I.pluck(f, vel, r, dur=dur, bright=0.85, pos=0.08); o = I.pluck(f * 2, vel * 0.35, r, dur=dur * 0.6, bright=0.9, pos=0.06); a = a.copy(); a[..., :o.shape[-1]] += o; return a

def music():
    buf = np.zeros((2, N)); r = rng(1761)
    G_, D7, Em, C_, Am, D_ = [43, 47, 50], [38, 42, 45, 48], [40, 43, 47], [36, 40, 43], [45, 48, 52], [38, 42, 45]
    PROG = [G_, D7, G_, C_, Am, D7, G_, D_]
    MEL = [79, 81, 83, 84, 83, 81, 79, 78, 76, 74, 76, 78, 79, 83, 81, 79, 78, 74, 76, 79, 83, 81, 79, 78]   # our own minuet line (8 bars x 3)
    t, k = 0.0, 0
    while t < DUR - 0.2:
        s = sec(t); bar = (k // 3) % 8; beat = k % 3; ch = PROG[bar]
        if s and not silent(t):
            if s in ('minuet', 'reprise'):
                g = 1.0 if s == 'minuet' else 0.8
                place(buf, pan(hpsi(m2f(MEL[k % 24]), 0.11 * g, r), 0.15), t)
                if beat == 0: place(buf, pan(I.pluck(m2f(ch[0] - 12), 0.2 * g, r, dur=0.6, bright=0.45, pos=0.2), -0.1), t)
                else: place(buf, pan(hpsi(m2f(ch[1 + beat % 2] + 12), 0.06 * g, r, dur=0.3), -0.25), t)
                if beat == 0 and bar % 2 == 0: place(buf, I.pad([m2f(n + 12) for n in ch], BPM * 6, 0.035 * g, r, att=0.5, rel=0.8, warm=1500), t)
                if s == 'reprise' and beat == 1: place(buf, pan(I.glock(m2f(MEL[(k + 7) % 24] + 12), 0.04, r, dur=0.9), 0.2), t)
            elif s == 'pastoral':
                if beat == 0: place(buf, I.pad([m2f(n + 12) for n in ch], BPM * 3, 0.05, r, att=0.4, rel=0.9, warm=1300), t)
                place(buf, pan(I.musicbox(m2f(MEL[k % 24]), 0.09, r, dur=0.9), 0.1), t)
                if beat == 0: place(buf, pan(I.pluck(m2f(ch[0] - 12), 0.16, r, dur=0.5, bright=0.4, pos=0.2), 0), t)
            elif s == 'ostinato':
                nn = [43, 50, 46, 50][k % 4]
                place(buf, pan(I.pluck(m2f(nn - 12), 0.22, r, dur=0.3, bright=0.3, pos=0.3), 0), t)
                place(buf, pan(I.pluck(m2f(nn), 0.08, r, dur=0.2, bright=0.5, pos=0.2), 0.3), t + BPM / 2)
                if beat == 0: place(buf, I.pad([m2f(43), m2f(50), m2f(55)], BPM * 3, 0.05, r, att=0.3, rel=0.8, warm=700), t)
            elif s == 'sly':
                nn = [55, 59, 62, 61][k % 4]
                place(buf, pan(I.pluck(m2f(nn - 12), 0.18 if beat == 0 else 0.1, r, dur=0.25, bright=0.4, pos=0.3), 0.15 if beat % 2 else -0.15), t)
                if beat == 2: place(buf, pan(I.vibes(m2f(nn + 12), 0.05, r, dur=0.7), -0.2), t)
                if beat == 0 and bar % 2 == 0: place(buf, pan(hpsi(m2f(MEL[(k * 2) % 24]), 0.06, r, dur=0.3), 0.25), t + BPM / 2)
            elif s == 'tiptoe':
                place(buf, pan(I.pluck(m2f([67, 71, 74][beat]), 0.07, r, dur=0.15, bright=0.7, pos=0.1), 0.3 if beat % 2 else -0.3), t)
            elif s == 'grand':
                if beat == 0: place(buf, I.pad([m2f(n + 12) for n in ch], BPM * 3, 0.06, r, att=0.25, rel=0.9, warm=1700), t)
                if beat == 0: place(buf, pan(I.brass(m2f(ch[0]), BPM * 1.6, 0.1, r, kind='horn'), 0), t); place(buf, pan(I.timpani(m2f(ch[0] - 12), 0.18, r, dur=1.0), 0), t)
                place(buf, pan(I.glock(m2f(MEL[k % 24]), 0.05, r, dur=0.7), 0.15), t)
        t += BPM; k += 1
    st = lambda notes, t0, gap=0.1, v=0.2, kind='horn': [place(buf, pan(I.brass(m2f(nn), 0.25 if i < len(notes) - 1 else 0.9, v, r, kind=kind), 0), t0 + i * gap) for i, nn in enumerate(notes)]
    st([67, 71, 74, 79], b('rent'), 0.07, 0.16); place(buf, I.cymbal(0.07, r, dur=1.4), b('rent'))                                              # RENT
    st([71, 74, 79], b('flex'), 0.07, 0.16); place(buf, pan(I.timpani(m2f(31), 0.4, r), 0), b('flex'))                                           # flex
    for i, nn in enumerate([79, 83, 86, 91]): place(buf, pan(I.glock(m2f(nn), 0.08, r, dur=1.0), 0), b('thousands') + i * 0.06)               # thousands
    place(buf, pan(I.brass(m2f(36), 0.8, 0.16, r, kind='tuba', fall=-4), 0), b('buy') + 0.1)                                                     # couldn't buy (wah)
    st([67, 71, 74], b('hired'), 0.06, 0.13)                                                                                                       # hired
    place(buf, pan(I.brass(m2f(33), 0.9, 0.16, r, kind='tuba', fall=-5), 0), b('back') + 0.1)                                                    # back it went
    for i, nn in enumerate([74, 79, 83, 86]): place(buf, pan(I.vibes(m2f(nn), 0.07, r, dur=1.2), 0), b('richer') + i * 0.07)                    # richer
    st([55, 62, 67, 71, 74, 79], b('dunmore') - 0.1, 0.08, 0.2); place(buf, I.cymbal(0.12, r, dur=2.4), b('pine2')); place(buf, pan(I.timpani(m2f(31), 0.6, r), 0), b('pine2'))  # THE DUNMORE PINEAPPLE
    return buf

def chomp(r):
    t = tt(0.25); x = bp(r.standard_normal(len(t)), 800, 5000) * (np.exp(-t / 0.02) + 0.6 * np.exp(-((t - 0.09) / 0.02) ** 2)); return fades(x * 0.8, 0.001, 0.04)
def slap(r):
    t = tt(0.18); x = bp(r.standard_normal(len(t)), 900, 6000) * np.exp(-t / 0.008) + np.sin(2 * np.pi * 180 * t) * np.exp(-t / 0.02) * 0.4; return fades(x * 0.9, 0.0005, 0.03)
def roar(dur, r):
    n = ns(dur); x = lp(r.standard_normal(n), 300) * 1.2 + lp(r.standard_normal(n), 900) * 0.3; t = np.arange(n) / SR; x *= 0.8 + 0.2 * np.sin(2 * np.pi * 0.7 * t); return fades(x * 0.5, 0.3, 0.3)
def coin(r, f=None):
    f = f or 3200 + 1600 * r.random(); t = tt(0.3); x = (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 2.76 * t)) * np.exp(-t / 0.06) + bp(r.standard_normal(len(t)), 4000, 9000) * np.exp(-t / 0.004); return fades(x * 0.35, 0.0005, 0.05)
def doorbell(r):
    out = np.zeros(ns(1.4))
    for i, f in enumerate([1568, 1318, 1568, 1318]):
        t = tt(0.9); x = (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * f * 2.4 * t)) * np.exp(-t / 0.25); s0 = int(i * 0.12 * SR); out[s0:s0 + len(x)] += x[:len(out) - s0]
    return fades(out * 0.35, 0.001, 0.2)

def sfx():
    buf = np.zeros((2, N)); r = rng(1764)
    def P(x, t, g=1.0, p=0.0):
        x = np.asarray(x, float); place(buf, (pan(x, p) if x.ndim == 1 else x) * g, t)
    for c in CUTS: P(gentle_whoosh(r), b(c) - 0.25, 0.24)
    # party: murmur + clinks + gasps; RENT stinger
    for a, c in ((0, b('they')), (b('youd'), b('next')), (b('and2'), b('one3')), (b('remember'), DUR)):
        P(G.babble(c - a, r, 200, 1.0), a, 0.03);
        for i in range(int((c - a) / 1.1)): P(G.clink(r, f0=2600 + 600 * (i % 3)), a + 0.4 + i * 1.1, 0.05, (i % 3 - 1) * 0.4)
    P(ting(r, 1760), b('rent'), 0.1); P(G.whoa(r), b('pineapples') + 0.1, 0.08); P(G.whoa(r), b('flex') + 0.15, 0.09)
    # pinery: birds/breeze; furnace roar, crackle, coal shovel
    P(G.bird_chirps(b('furnaces') - b('they'), r, 0.6), b('they'), 0.05); P(G.breeze(b('furnaces') - b('they'), r, 0.4), b('they'), 0.04)
    P(roar(b('one1') - b('furnaces') + 0.3, r), b('furnaces') - 0.1, 0.16); P(G.rattle(b('one1') - b('furnaces'), r, density=14.0), b('furnaces'), 0.05)
    for x in ('stoked', 'day', 'night'): P(G.rattle(0.35, r, heavy=True), b(x), 0.14); P(boom(r, 0.3), b(x) + 0.05, 0.06)
    # shop: door bell, coins cascade on thousands, purse jingle, hire sparkle
    P(doorbell(r), b('one1') + 0.05, 0.12)
    for i in range(22): P(coin(r), b('thousands') + i * 0.035 + 0.02 * r.random(), 0.22, (r.random() - 0.5) * 0.8)
    P(coin(r, 2400), b('buy') + 0.15, 0.15); P(ting(r, 2093), b('hired'), 0.08)
    for i, nn in enumerate([88, 91, 96]): P(ting(r, 440 * 2 ** ((nn - 69) / 12)), b('evening') + i * 0.08, 0.05)
    # crown: plate set-down clink; nobody ate it: slap + oof; morning bell; chomp
    P(G.clink(r, f0=2200), b('table') + 0.05, 0.14); P(slap(r), b('ate1'), 0.4); P(G.oof(r, 'oof'), b('ate1') + 0.12, 0.1)
    P(doorbell(r), b('next') + 0.1, 0.1); P(G.bird_chirps(b('and2') - b('next'), r, 0.4), b('next'), 0.03)
    P(coin(r, 2800), b('rented') + 0.2, 0.12); P(coin(r, 3400), b('rented') + 0.3, 0.12)
    P(chomp(r), b('ate2'), 0.45); P(chomp(r), b('ate2') + 0.32, 0.3); P(G.oof(r, 'ugh'), b('ate2') + 0.5, 0.06)
    # Dunmore: birds + breeze, stone thuds on GIANT / STONE
    P(G.bird_chirps(DUR - b('one3'), r, 0.5), b('one3'), 0.05); P(G.breeze(b('remember') - b('one3'), r, 0.5), b('one3'), 0.05)
    P(boom(r, 0.6), b('giant'), 0.2); P(boom(r, 0.6), b('stone'), 0.24)
    P(ting(r, 1760), b('remember') + 0.02, 0.06)
    return buf

if __name__ == "__main__":
    m, s = music(), sfx(); m /= np.abs(m).max() * 1.12; s /= np.abs(s).max() * 1.12; write_wav("music.wav", m[:, :N]); write_wav("sfx.wav", s[:, :N]); print("stems", m.shape, DUR)
