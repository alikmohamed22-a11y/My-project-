# [UT-audio] Stems for "Ancient Rome taxed pee". Beat frames come from ../web/ut_beats.js (work/beats.py).
# Music (all our own): a regal lyre-and-horn "palace" theme (plucked lyre arpeggios, warm pad, low horn) for the throne room,
# a jaunty street tune (pizzicato bass, glock line, light snare) for the Roman street and the fullery (with a trotting tuba), a sly
# pizzicato + vibes for the coin-to-the-nose moment, a soft music box for the modern dusk street, and the palace theme again for the loop.
# SFX: whooshes at the cuts, coin clinks and a coin ting, clay jar knocks, water sloshes in the treading vats, street murmur + birds,
# brazier crackle in the hall, stamp thumps for the cards, a comic sniff, a tuba "wah" on "objected", a gong-like swell on PECUNIA NON OLET.
import json, re
import numpy as np
from dsp import SR, ns, tt, rng, lp, hp, bp, pan, place, fades, write_wav, phase
import instruments as I
import sfx_gen as G
from audio import ting, gentle_whoosh, paper, bonk, boom
JS = open('../web/ut_beats.js').read()
Bt = json.loads(re.search(r'export const B = (\{.*?\});', JS).group(1)); NFR = int(re.search(r'export const NF = (\d+)', JS).group(1))
DUR = NFR / 30.0; N = ns(DUR); m2f = I.m2f
b = lambda k: Bt[k] / 30.0
BPM = 60 / 112
CUTS = ['in0', 'vespasian', 'urine0', 'why', 'urine1', 'so', 'togas', 'tanners', 'buyers', 'paid', 'according', 'his', 'so2', 'coin', 'nose', 'titus2', 'yet', 'thats', 'stink', 'andF', 'italy', 'named', 'all']
SOFT = ('togas', 'paid', 'so2', 'coin', 'nose', 'titus2', 'yet', 'thats')
SEC = [(0, 'palace'), (Bt['in0'], 'street'), (Bt['according'], 'palace'), (Bt['so2'], 'sly'), (Bt['thats'], 'palace'), (Bt['andF'], 'modern'), (Bt['all'], 'palace')]
def sec(t):
    fr = t * 30; cur = None
    for a, n in SEC:
        if fr >= a: cur = n
    return cur

def music():
    buf = np.zeros((2, N)); r = rng(69)
    Dm, Gm, A7, Bb, C, F_ = [50, 53, 57], [43, 46, 50], [45, 49, 52, 55], [46, 50, 53], [48, 52, 55], [53, 57, 60]
    LYRE = [62, 65, 69, 74, 69, 65, 62, 57]
    TUNE = [74, 72, 70, 69, 70, 72, 74, 77, 76, 74, 72, 70, 69, 67, 69, 74]     # our own street line
    SLY = [62, 65, 64, 62, 61, 62, 57, 58]
    t, k = 0.0, 0
    while t < DUR - 0.2:
        s = sec(t); bar = (k // 4) % 8; beat = k % 4
        if s == 'palace':
            ch = [Dm, Bb, Gm, A7][bar % 4]
            if beat == 0: place(buf, I.pad([m2f(n) for n in ch], BPM * 4, 0.05, r, att=0.4, rel=0.9, warm=900), t); place(buf, pan(I.brass(m2f(ch[0] - 12), BPM * 1.8, 0.09, r, kind='horn'), -0.1), t)
            for j in range(2): place(buf, pan(I.pluck(m2f(LYRE[(k * 2 + j) % 8] + (ch[0] - 50)), 0.07, r, dur=0.5, bright=0.6, pos=0.12), 0.25 if j else -0.25), t + j * BPM / 2)
        elif s == 'street':
            ch = [F_, C, Dm, C][bar % 4]
            place(buf, pan(I.pluck(m2f(ch[0] - 24 + (7 if beat % 2 else 0)), 0.16, r, dur=0.22, bright=0.35, pos=0.3), 0), t)
            if beat in (0, 2): place(buf, pan(I.brass(m2f(ch[0] - 12), BPM * 0.4, 0.1, r, kind='tuba'), 0), t)
            place(buf, pan(I.glock(m2f(TUNE[k % 16]), 0.045, r, dur=0.6), -0.15), t)
            place(buf, pan(I.snare(0.03 if beat in (1, 3) else 0.018, r, dur=0.1), 0.1), t + BPM / 2)
        elif s == 'sly':
            ch = [Dm, A7][bar % 2]
            place(buf, pan(I.pluck(m2f(ch[0] - 12 + (7 if beat == 2 else 0)), 0.17, r, dur=0.22, bright=0.35, pos=0.3), -0.1), t)
            if beat % 2 == 0: place(buf, pan(I.vibes(m2f(SLY[(k // 2) % 8] + 12), 0.05, r, dur=0.7), 0.15), t)
        elif s == 'modern':
            if beat == 0: place(buf, I.pad([m2f(n) for n in ([57, 60, 64] if bar % 2 == 0 else [53, 57, 60])], BPM * 4, 0.05, r, att=0.6, rel=1.0, warm=900), t)
            place(buf, pan(I.musicbox(m2f(TUNE[k % 16] - 2), 0.05, r, dur=1.0), 0.1 if beat % 2 else -0.1), t)
        t += BPM; k += 1
    st = lambda notes, t0, gap=0.08, v=0.14, kind='horn': [place(buf, pan(I.brass(m2f(nn), 0.25 if i < len(notes) - 1 else 0.9, v, r, kind=kind), 0), t0 + i * gap) for i, nn in enumerate(notes)]
    st([62, 66, 69, 74], b('pee'), 0.07, 0.15); place(buf, I.cymbal(0.05, r, dur=1.0), b('pee'))                                   # PEE!
    st([57, 62, 66, 69], b('vespasian'), 0.07, 0.11)                                                                                # the emperor
    for i, nn in enumerate([81, 86, 90]): place(buf, pan(I.glock(m2f(nn), 0.07, r, dur=1.0), 0), b('ammonia') + i * 0.06)           # ammonia sparkle
    place(buf, pan(I.brass(m2f(40), 0.9, 0.16, r, kind='tuba', fall=-3), 0), b('objected'))                                        # objected (wah)
    for i, nn in enumerate([76, 79, 83, 88]): place(buf, pan(I.vibes(m2f(nn), 0.08, r, dur=1.4), 0), b('coin') + i * 0.07)          # the coin
    place(buf, pan(I.brass(m2f(38), 0.6, 0.14, r, kind='tuba'), 0), b('no'))
    st([62, 69, 74, 78, 81], b('thats') + 0.1, 0.08, 0.13); place(buf, I.timpani(m2f(38), 0.25, r), b('thats') + 0.1)               # pecunia non olet
    for i, nn in enumerate([79, 83, 86]): place(buf, pan(I.glock(m2f(nn), 0.07, r, dur=0.9), 0), b('named') + i * 0.06)             # named after him
    return buf

def clink(r, f=3200):
    t = tt(0.45); x = sum(np.sin(2 * np.pi * f * m * t) * np.exp(-t / (0.12 / m)) * a for m, a in [(1, 1), (2.76, 0.5), (5.4, 0.25)]); return fades(x * 0.5, 0.001, 0.05)
def knock(r):
    t = tt(0.25); x = np.sin(phase(180 * (1 + 0.3 * np.exp(-t / 0.01)))) * np.exp(-t / 0.05) + bp(r.standard_normal(len(t)), 300, 1500) * np.exp(-t / 0.015) * 0.5; return fades(x * 0.7, 0.0005, 0.04)
def slosh(dur, r):
    t = tt(dur); x = bp(r.standard_normal(len(t)), 250, 1800) * (0.5 + 0.5 * np.sin(2 * np.pi * 1.6 * t) ** 2); return fades(x * 0.4, 0.05, 0.1)
def sniff(r):
    t = tt(0.5); x = bp(r.standard_normal(len(t)), 1800, 6000) * np.minimum(1, t / 0.05) * np.exp(-np.maximum(0, t - 0.3) / 0.05) * (0.6 + 0.4 * np.sin(2 * np.pi * 9 * t)); return fades(x * 0.5, 0.01, 0.05)
def crackle(dur, r):
    x = np.zeros(ns(dur)); idx = r.integers(0, len(x) - 200, int(dur * 25)); 
    for i in idx: x[i:i + 60] += hp(r.standard_normal(60), 2000) * np.exp(-np.arange(60) / 12) * r.random()
    return x * 0.4 + lp(r.standard_normal(len(x)), 400) * 0.05
def stampthump(r):
    t = tt(0.25); x = np.sin(phase(70 * (1 + 0.6 * np.exp(-t / 0.02)))) * np.exp(-t / 0.06) + lp(r.standard_normal(len(t)), 900) * np.exp(-t / 0.02) * 0.4
    return fades(x * 0.7, 0.0005, 0.05) + paper(r)[:ns(0.25)] * 0.4

def sfx():
    buf = np.zeros((2, N)); r = rng(70)
    def P(x, t, g=1.0, p=0.0):
        x = np.asarray(x, float); place(buf, (pan(x, p) if x.ndim == 1 else x) * g, t)
    for c in CUTS:
        if c in SOFT: P(gentle_whoosh(r, dur=0.35), b(c) - 0.12, 0.14)
        else: P(gentle_whoosh(r), b(c) - 0.25, 0.24)
    # beds: brazier crackle in the hall, murmur + birds outside, water in the fullery, crickets at dusk
    for a, c in [(0, b('in0')), (b('vespasian'), b('urine0')), (b('according'), b('stink')), (b('all'), DUR)]: P(crackle(c - a, r), a, 0.05, -0.3)
    for a, c in [(b('in0'), b('vespasian')), (b('urine0'), b('why')), (b('buyers'), b('according')), (b('stink'), b('andF'))]: P(G.babble(c - a, r, 180, 1.0), a, 0.025); P(G.bird_chirps(c - a, r, 0.5), a, 0.03)
    P(slosh(b('buyers') - b('why'), r), b('why'), 0.08, 0.2)
    P(G.crickets(DUR - b('andF') - (DUR - b('all')), r), b('andF'), 0.03)
    # hook (and the loop): coin ting + clinks
    for t0 in (0.35, b('pee') + 0.05, b('all') + 0.25): P(ting(r, 2637), t0, 0.1, 0.3)
    P(stampthump(r), b('pee') + 0.05, 0.22); P(stampthump(r), b('first') + 0.05, 0.22); P(stampthump(r), b('taxed2') + 0.05, 0.25)
    P(knock(r), b('urinals0'), 0.22, -0.2); P(knock(r), b('urinals0') + 0.18, 0.18, 0.2)
    P(stampthump(r), b('why') + 0.05, 0.22); P(stampthump(r), b('ammonia') + 0.05, 0.24)
    for i in range(6): P(G.stroll_step(r, 0.4), b('so') + i * 0.3, 0.05, 0.1)
    P(stampthump(r), b('togas') + 0.05, 0.2); P(paper(r), b('leather'), 0.16)
    for i in range(4): P(G.stroll_step(r, 0.5), b('buyers') + i * 0.32, 0.06, -0.2)
    P(knock(r), b('pots'), 0.24, 0.2); P(knock(r), b('pots') + 0.2, 0.18, 0.3)
    for i in range(3): P(clink(r, 3000 + 300 * i), b('tax') + i * 0.08, 0.14, 0.2)
    P(stampthump(r), b('tax') + 0.05, 0.22)
    P(paper(r), b('according'), 0.18); P(stampthump(r), b('objected') + 0.05, 0.24)
    P(clink(r, 3400), b('held'), 0.16); P(ting(r, 3136), b('coin') + 0.05, 0.12)
    P(sniff(r), b('nose') + 0.1, 0.3, -0.1); P(sniff(r), b('smelled'), 0.22, -0.1)
    P(stampthump(r), b('no') + 0.05, 0.22)
    P(stampthump(r), b('thats') + 0.18, 0.26); P(boom(r, 0.5, 1.6), b('thats') + 0.15, 0.1)
    P(sniff(r), b('stink') - 0.05, 0.26, 0.1); P(ting(r, 2637), b('stink') + 0.3, 0.1)
    P(stampthump(r), b('france') + 0.05, 0.22); P(stampthump(r), b('italy') + 0.05, 0.22)
    for i in range(6): P(G.stroll_step(r, 0.5), b('andF') + i * 0.34, 0.05, -0.2)
    P(ting(r, 2637), b('named') + 0.1, 0.1)
    return buf

if __name__ == "__main__":
    m, s = music(), sfx(); m /= np.abs(m).max() * 1.12; s /= np.abs(s).max() * 1.12; write_wav("music.wav", m[:, :N]); write_wav("sfx.wav", s[:, :N]); print("stems", m.shape, DUR)
