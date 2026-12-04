# [SB-audio] Stems for "The U.S. government once banned sliced bread (1943)". Beat frames come from ../web/sb_beats.js (work/beats.py).
# Music (all our own): a bouncy 1940s radio-swing bakery tune (walking tuba, brushes, clarinet-ish fife, glock) for the bakery, a
# stiff official march (snare + low brass) for Washington and the order, a grumpy staccato tuba + pizzicato for the angry housewives,
# the knives and the letters, a newsreel brass fanfare for the mayor, a ticking clock + rising strings pad for "less than two months",
# a triumphant swing reprise when the ban is lifted, and the bakery tune again for the loop.
# SFX: whooshes at the cuts, the slicing machine whirr + blade chatter (stops on "stop slicing", restarts on "lifted"), wax-paper
# crinkles, stamp thumps for the cards, a cash-register ting, a till drawer, bread sawing, crumbs, kitchen clock, typewriter clatter and
# a letter avalanche, crowd murmur + camera pops at city hall, calendar page flips, a cheer.
import json, re
import numpy as np
from dsp import SR, ns, tt, rng, lp, hp, bp, pan, place, fades, write_wav, phase
import instruments as I
import sfx_gen as G
from audio import ting, gentle_whoosh, paper, bonk, boom
JS = open('../web/sb_beats.js').read()
Bt = json.loads(re.search(r'export const B = (\{.*?\});', JS).group(1)); NFR = int(re.search(r'export const NF = (\d+)', JS).group(1))
DUR = NFR / 30.0; N = ns(DUR); m2f = I.m2f
F = lambda fr: fr / 30.0
b = lambda k: F(Bt[k])
BPM = 60 / 124
CUTS = ['in', 'food', 'ordered', 'theofficial', 'wax', 'loaves', 'and0', 'keep', 'america', 'housewives', 'and1', 'complaint', 'even', 'less0', 'march', 'ban', 'wickard1', 'so', 'remember']
SOFT = ('wax', 'loaves', 'and0', 'keep', 'ban')
SEC = [(0, 'swing'), (Bt['in'], 'march'), (Bt['ordered'], 'march'), (Bt['wax'], 'swing'), (Bt['america'], 'grump'), (Bt['even'], 'fanfare'),
       (Bt['less0'], 'clock'), (Bt['ban'], 'swing'), (Bt['wickard1'], 'grump'), (Bt['so'], 'swing')]
def sec(t):
    fr = t * 30; cur = None
    for a, n in SEC:
        if fr >= a: cur = n
    return cur

def music():
    buf = np.zeros((2, N)); r = rng(1943)
    C, A7, Dm, G7, F_, Bb, E7, Am = [48, 52, 55], [45, 49, 52, 55], [50, 53, 57], [43, 47, 50, 53], [53, 57, 60], [46, 50, 53], [40, 44, 47, 50], [45, 48, 52]
    SWING = [76, 79, 81, 79, 76, 74, 72, 74, 76, 79, 84, 83, 81, 79, 76, 74]   # our own bakery line
    MARCH = [67, 67, 72, 71, 69, 67, 65, 64, 62, 64, 65, 67, 72, 67, 64, 60]   # our own official line
    GRUMP = [45, 45, 48, 47, 45, 44, 45, 40]                                    # our own grumpy bass
    t, k = 0.0, 0
    while t < DUR - 0.2:
        s = sec(t); bar = (k // 4) % 8; beat = k % 4
        if s == 'swing':
            ch = [C, A7, Dm, G7][bar % 4]; sw = BPM * 0.62
            place(buf, pan(I.brass(m2f(ch[beat % len(ch)] - 12), BPM * 0.7, 0.13, r, kind='tuba'), 0), t)
            place(buf, pan(I.brush(0.035, r) if hasattr(I, 'brush') else I.snare(0.03, r, dur=0.1), 0.1), t + sw)
            if beat in (1, 3): place(buf, pan(I.pluck(m2f(ch[1] + 12), 0.07, r, dur=0.2, bright=0.6, pos=0.2), -0.2), t)
            place(buf, pan(I.fife(m2f(SWING[k % 16]), BPM * 0.55, 0.045, r), 0.2), t); place(buf, pan(I.fife(m2f(SWING[(k + 3) % 16]), BPM * 0.3, 0.03, r), 0.2), t + sw)
            if beat == 0: place(buf, pan(I.glock(m2f(SWING[(k // 4) % 16] + 12), 0.035, r, dur=0.7), -0.1), t)
        elif s == 'march':
            ch = [C, G7, C, F_, C, G7, C, G7][bar]
            if beat in (0, 2): place(buf, pan(I.brass(m2f(ch[0] - 12), BPM * 0.5, 0.15, r, kind='tuba'), 0), t)
            if beat in (1, 3): place(buf, pan(I.brass(m2f(ch[1]), BPM * 0.3, 0.07, r, kind='stab'), -0.2), t)
            place(buf, pan(I.snare(0.06 if beat in (1, 3) else 0.035, r, dur=0.14), 0.05), t); place(buf, pan(I.snare(0.025, r, dur=0.08), 0.05), t + BPM * 0.75)
            if beat % 2 == 0: place(buf, pan(I.brass(m2f(MARCH[(k // 2) % 16]), BPM * 0.9, 0.05, r, kind='horn'), 0.15), t)
        elif s == 'grump':
            ch = [Am, E7][bar % 2]
            place(buf, pan(I.brass(m2f(GRUMP[k % 8] - 12), BPM * 0.35, 0.16, r, kind='tuba'), 0), t)
            place(buf, pan(I.pluck(m2f(ch[beat % 3] + 12), 0.08, r, dur=0.14, bright=0.4, pos=0.3), 0.2 if beat % 2 else -0.2), t + BPM / 2)
            if beat in (1, 3): place(buf, pan(I.snare(0.04, r, dur=0.1), 0.05), t)
        elif s == 'fanfare':
            ch = [Bb, F_][bar % 2]
            if beat == 0: place(buf, pan(I.brass(m2f(ch[0]), BPM * 1.8, 0.09, r, kind='horn'), -0.15), t); place(buf, I.timpani(m2f(ch[0] - 12), 0.12, r, dur=0.6), t)
            place(buf, pan(I.snare(0.05, r, dur=0.1), 0.05), t); place(buf, pan(I.snare(0.03, r, dur=0.08), 0.05), t + BPM / 2)
            if beat in (0, 2): place(buf, pan(I.brass(m2f(ch[0] - 12), BPM * 0.8, 0.14, r, kind='tuba'), 0), t)
        elif s == 'clock':
            if beat == 0: place(buf, I.pad([m2f(n) for n in ([57, 60, 64] if bar % 2 == 0 else [59, 62, 65])], BPM * 4, 0.05, r, att=0.5, rel=1.0, warm=900), t)
            place(buf, pan(I.pluck(m2f(81 if beat % 2 else 76), 0.05, r, dur=0.1, bright=0.9, pos=0.05), 0.3), t)
        t += BPM; k += 1
    st = lambda notes, t0, gap=0.08, v=0.15, kind='horn': [place(buf, pan(I.brass(m2f(nn), 0.25 if i < len(notes) - 1 else 0.9, v, r, kind=kind), 0), t0 + i * gap) for i, nn in enumerate(notes)]
    place(buf, pan(I.timpani(m2f(38), 0.3, r), 0), b('banned')); place(buf, pan(I.brass(m2f(36), 0.8, 0.16, r, kind='tuba', fall=-3), 0), b('bread0'))   # BANNED
    st([60, 64, 67, 72], b('claude'), 0.07, 0.12)                                                                                # the Food Administrator
    place(buf, pan(I.brass(m2f(38), 0.9, 0.18, r, kind='tuba', fall=-5), 0), b('stop')); place(buf, I.cymbal(0.05, r, dur=0.8), b('stop'))   # STOP SLICING (deflate)
    for i, nn in enumerate([84, 88, 91]): place(buf, pan(I.glock(m2f(nn), 0.07, r, dur=1.0), 0), b('wax') + i * 0.06)             # wax paper
    place(buf, pan(I.brass(m2f(40), 0.7, 0.15, r, kind='tuba', fall=-4), 0), b('down'))                                          # prices down
    place(buf, pan(I.brass(m2f(33), 1.0, 0.18, r, kind='tuba', fall=-2), 0), b('amused'))                                        # not amused
    st([70, 74, 77, 82], b('mayor'), 0.07, 0.12)                                                                                 # the mayor
    st([67, 72, 76, 79, 84], b('lifted'), 0.07, 0.15); place(buf, I.cymbal(0.07, r, dur=1.3), b('lifted'))                      # BAN LIFTED
    place(buf, pan(I.brass(m2f(36), 1.0, 0.16, r, kind='tuba', fall=-5), 0), b('expected'))                                      # less than expected
    for i, nn in enumerate([76, 79, 84]): place(buf, pan(I.glock(m2f(nn), 0.07, r, dur=0.9), 0), b('best') + i * 0.06)           # the best thing
    return buf

def whirr(dur, r):
    t = tt(dur); x = np.sin(phase(np.full(len(t), 95.0))) * 0.4 + 0.25 * np.sin(phase(np.full(len(t), 190.0))) + bp(r.standard_normal(len(t)), 1800, 5000) * 0.25 * (0.6 + 0.4 * np.sin(2 * np.pi * 22 * t))
    return fades(x * 0.6, 0.08, 0.12)
def chatter(r):
    t = tt(0.4); x = bp(r.standard_normal(len(t)), 2500, 8000) * (0.5 + 0.5 * (np.sin(2 * np.pi * 40 * t) > 0)) * np.exp(-t / 0.15); return fades(x * 0.6, 0.002, 0.05)
def crinkle(r, dur=0.5):
    t = tt(dur); x = hp(r.standard_normal(len(t)), 2500) * (r.random(len(t)) > 0.93) * 2.0; return fades(lp(x, 9000) * 0.6, 0.01, 0.1)
def saw(r):
    t = tt(0.32); f = 900 + 500 * np.sin(np.pi * t / 0.32); x = bp(r.standard_normal(len(t)), 600, 3500) * (0.5 + 0.5 * np.sin(phase(f) * 0.05)) * np.sin(np.pi * t / 0.32); return fades(x * 0.7, 0.01, 0.04)
def pop(r):
    t = tt(0.5); x = hp(r.standard_normal(len(t)), 1500) * np.exp(-t / 0.02) * 0.9 + np.sin(phase(3200 - 2400 * t)) * np.exp(-t / 0.12) * 0.15; return fades(x, 0.0005, 0.05)
def stampthump(r):
    t = tt(0.25); x = np.sin(phase(70 * (1 + 0.6 * np.exp(-t / 0.02)))) * np.exp(-t / 0.06) + lp(r.standard_normal(len(t)), 900) * np.exp(-t / 0.02) * 0.4
    return fades(x * 0.7, 0.0005, 0.05) + paper(r)[:ns(0.25)] * 0.4
def key(r):
    t = tt(0.08); x = bp(r.standard_normal(len(t)), 1500, 6000) * np.exp(-t / 0.01) + np.sin(phase(np.full(len(t), 1100.0))) * np.exp(-t / 0.015) * 0.3; return fades(x * 0.6, 0.0005, 0.02)

def sfx():
    buf = np.zeros((2, N)); r = rng(1944)
    def P(x, t, g=1.0, p=0.0):
        x = np.asarray(x, float); place(buf, (pan(x, p) if x.ndim == 1 else x) * g, t)
    for c in CUTS:
        if c in SOFT: P(gentle_whoosh(r, dur=0.35), b(c) - 0.12, 0.14)
        else: P(gentle_whoosh(r), b(c) - 0.25, 0.26)
    # the slicing machine: running in the cold open (and loop), stopped by the order, running again when the ban is lifted
    for a, c in [(0, b('in')), (b('lifted') - 0.1, b('wickard1')), (b('remember'), DUR)]: P(whirr(c - a + 0.05, r), a, 0.12, 0.15)
    for t0 in (0.2, 0.9, 1.6, b('remember') + 0.1): P(chatter(r), t0, 0.12, 0.2)
    P(whirr(0.5, r)[::-1] * np.linspace(1, 0, ns(0.5)), b('stop') - 0.1, 0.14, 0.15)
    P(stampthump(r), b('banned') + 0.03, 0.26); P(stampthump(r), b('nineteen') + 0.05, 0.24); P(stampthump(r), b('stop') + 0.05, 0.3)
    P(paper(r), b('claude'), 0.12); P(paper(r), b('ordered') + 0.1, 0.16)
    P(crinkle(r, 0.6), b('wax'), 0.2, 0.2); P(crinkle(r, 0.8), b('heavier'), 0.16, 0.2); P(stampthump(r), b('wax') + 0.05, 0.22)
    P(ting(r, 2637), b('reportedly'), 0.1); P(stampthump(r), b('prices') + 0.05, 0.22)
    P(stampthump(r), b('amused') + 0.05, 0.26)
    # street: footsteps hurrying, shop bell, murmur
    for i in range(10): P(G.stroll_step(r, 0.5), b('housewives') + i * 0.2, 0.07, 0.2 - 0.04 * i)
    P(ting(r, 3136), b('knives') - 0.1, 0.1); P(stampthump(r), b('knives') + 0.05, 0.22); P(G.babble(b('and1') - b('housewives'), r, 230, 1.1), b('housewives'), 0.025)
    # kitchen: bread sawing strokes, crumbs, the clock
    k = 0
    while b('sawed') + k * 0.3 < b('complaint') - 0.1: P(saw(r), b('sawed') + k * 0.3, 0.16, 0.1); k += 1
    P(stampthump(r), b('hand') + 0.05, 0.22)
    # newsroom: typewriters + the letter avalanche
    for i in range(int((b('even') - b('complaint')) / 0.09)): P(key(r), b('complaint') + i * 0.09 + 0.02 * r.random(), 0.07, 0.3)
    for i in range(6): P(paper(r), b('complaint') + 0.1 + i * 0.18, 0.12, -0.2 + 0.08 * i)
    P(stampthump(r), b('times') + 0.05, 0.22)
    # city hall: crowd murmur, camera pops
    P(G.babble(b('less0') - b('even'), r, 200, 1.0), b('even'), 0.03); P(pop(r), b('mayor') + 0.05, 0.16, 0.3); P(pop(r), b('complained'), 0.16, -0.3); P(stampthump(r), b('complained') + 0.05, 0.24)
    # calendar page flips, the tick, March 8 stamp
    for t0 in (b('months') - 0.1, b('later')): P(paper(r), t0, 0.2, -0.2)
    k = 0
    while b('less0') + k * 0.5 < b('ban'): P(G.clink(r, f0=2000 if k % 2 else 1700, dur=0.05), b('less0') + k * 0.5, 0.05, 0.4); k += 1
    P(stampthump(r), b('eighth') + 0.05, 0.24)
    # lifted: cheer, stamp
    P(G.hurrah(r, 220, 1.0), b('lifted') + 0.05, 0.12); P(stampthump(r), b('lifted') + 0.05, 0.26)
    P(bonk(r), b('expected'), 0.12, 0.2)
    P(ting(r, 2637), b('best'), 0.1); P(G.bird_chirps(b('remember') - b('so'), r, 0.5), b('so'), 0.03)
    return buf

if __name__ == "__main__":
    m, s = music(), sfx(); m /= np.abs(m).max() * 1.12; s /= np.abs(s).max() * 1.12; write_wav("music.wav", m[:, :N]); write_wav("sfx.wav", s[:, :N]); print("stems", m.shape, DUR)
