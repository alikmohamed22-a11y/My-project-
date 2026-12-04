# [BY-audio] Stems for "Lord Byron's college banned dogs, so he got a bear". Beat frames come from ../web/by_beats.js (work/beats.py).
# Music (all our own): a cheeky Regency minuet (plucked harpsichord-like line over a string pad, in 3/4) for Byron's room, a stately
# brass + glock court theme for the college, a tiptoe pizzicato + vibes for the loophole, a pompous tuba + low pad in the hall (with a
# "wah" on "delighted them not"), a music box for the letter / "the finest in the world", warm horns at Newstead, the minuet again for the loop.
# SFX: whooshes at the cuts, fire crackle in the room, a quill scratch, a college bell, stamp thumps for the cards, bear paw steps and a
# soft grunt, crickets at dusk, birds at the abbey, footsteps on gravel, paper rustles, a big stone "thunk" for the monument.
import json, re
import numpy as np
from dsp import SR, ns, tt, rng, lp, hp, bp, pan, place, fades, write_wav, phase
import instruments as I
import sfx_gen as G
from audio import ting, gentle_whoosh, paper, scratch, boom
JS = open('../web/by_beats.js').read()
Bt = json.loads(re.search(r'export const B = (\{.*?\});', JS).group(1)); NFR = int(re.search(r'export const NF = (\d+)', JS).group(1))
DUR = NFR / 30.0; N = ns(DUR); m2f = I.m2f
F = lambda fr: fr / 30.0
b = lambda k: F(Bt[k])
BPM = 60 / 132
CUTS = ['so0', 'in1807', 'byron', 'trinity', 'therules', 'so1', 'rules2', 'kept', 'inletter', 'new', 'finest', 'asked', 'said', 'fellowship', 'that', 'wrote', 'later', 'newstead', 'where', 'got2', 'byrons2', 'andend']
SOFT = ('byron', 'trinity', 'therules', 'rules2', 'new', 'finest', 'said', 'fellowship', 'that', 'wrote', 'newstead', 'got2', 'byrons2')
SEC = [(0, 'minuet'), (Bt['so0'], 'court'), (Bt['so1'], 'tiptoe'), (Bt['kept'], 'court'), (Bt['inletter'], 'box'), (Bt['asked'], 'hall'), (Bt['later'], 'abbey'), (Bt['andend'], 'minuet')]
def sec(t):
    fr = t * 30; cur = None
    for a, n in SEC:
        if fr >= a: cur = n
    return cur

def music():
    buf = np.zeros((2, N)); r = rng(1807)
    D, G_, A7, Bm, Em, F7 = [50, 54, 57], [43, 47, 50], [45, 49, 52, 55], [47, 50, 54], [40, 43, 47], [42, 46, 49]
    MIN = [74, 73, 74, 76, 78, 76, 74, 71, 72, 74, 73, 69]           # our own minuet line (3/4)
    CRT = [69, 74, 78, 81, 79, 78, 76, 74]                           # our own court fanfare
    TIP = [62, 66, 69, 68, 69, 66, 62, 64]                           # our own tiptoe line
    BOX = [81, 78, 74, 78, 79, 76, 73, 76]                           # our own music-box line
    t, k = 0.0, 0
    while t < DUR - 0.2:
        s = sec(t)
        if s == 'minuet':
            bar = (k // 3) % 4; beat = k % 3; ch = [D, G_, A7, D][bar]
            if beat == 0: place(buf, I.pad([m2f(n) for n in ch], BPM * 3, 0.05, r, att=0.3, rel=0.8, warm=1200), t); place(buf, pan(I.pluck(m2f(ch[0] - 12), 0.16, r, dur=0.4, bright=0.5, pos=0.2), 0), t)
            else: place(buf, pan(I.pluck(m2f(ch[beat % len(ch)]), 0.08, r, dur=0.25, bright=0.7, pos=0.12), -0.15), t)
            place(buf, pan(I.pluck(m2f(MIN[k % 12] + 12), 0.07, r, dur=0.35, bright=0.9, pos=0.08), 0.2), t)
        elif s == 'court':
            bar = (k // 4) % 4; beat = k % 4; ch = [D, A7, G_, A7][bar]
            if beat in (0, 2): place(buf, pan(I.brass(m2f(ch[0] - 12), BPM * 0.6, 0.14, r, kind='tuba'), 0), t)
            if beat == 0: place(buf, pan(I.brass(m2f(ch[2]), BPM * 1.8, 0.06, r, kind='horn'), -0.2), t); place(buf, I.timpani(m2f(ch[0] - 12), 0.08, r, dur=0.5), t)
            if beat % 2 == 0: place(buf, pan(I.glock(m2f(CRT[(k // 2) % 8]), 0.05, r, dur=0.8), 0.15), t)
            place(buf, pan(I.snare(0.02, r, dur=0.08), 0.05), t + BPM / 2)
        elif s == 'tiptoe':
            beat = k % 4; ch = [Bm, F7][(k // 4) % 2]
            place(buf, pan(I.pluck(m2f(ch[0] - 12 + (7 if beat == 2 else 0)), 0.16, r, dur=0.2, bright=0.35, pos=0.3), -0.1), t)
            if beat % 2 == 0: place(buf, pan(I.vibes(m2f(TIP[(k // 2) % 8] + 12), 0.05, r, dur=0.7), 0.15), t)
        elif s == 'box':
            beat = k % 4; ch = [D, Bm, G_, A7][(k // 4) % 4]
            if beat == 0: place(buf, I.pad([m2f(n) for n in ch], BPM * 4, 0.05, r, att=0.5, rel=1.0, warm=1000), t)
            if beat % 2 == 0: place(buf, pan(I.musicbox(m2f(BOX[(k // 2) % 8]), 0.07, r, dur=1.2), 0.1 if beat else -0.1), t)
        elif s == 'hall':
            beat = k % 4; ch = [Bm, Em, F7, Bm][(k // 4) % 4]
            if beat in (0, 2): place(buf, pan(I.brass(m2f(ch[0] - 12), BPM * 0.8, 0.15, r, kind='tuba'), 0), t)
            if beat == 0: place(buf, I.pad([m2f(n) for n in ch], BPM * 4, 0.05, r, att=0.4, rel=0.8, warm=700), t)
            if beat == 3: place(buf, pan(I.pluck(m2f(ch[1] + 12), 0.06, r, dur=0.3, bright=0.5, pos=0.15), 0.2), t)
        elif s == 'abbey':
            beat = k % 4; ch = [D, G_, D, A7][(k // 4) % 4]
            if beat == 0: place(buf, I.pad([m2f(n) for n in ch], BPM * 4, 0.06, r, att=0.6, rel=1.2, warm=1100), t); place(buf, pan(I.brass(m2f(ch[1]), BPM * 3.5, 0.07, r, kind='horn'), -0.1), t)
            if beat == 2: place(buf, pan(I.brass(m2f(ch[2] + 12), BPM * 1.5, 0.05, r, kind='horn'), 0.15), t)
            place(buf, pan(I.pluck(m2f(ch[beat % 3] + 12), 0.05, r, dur=0.3, bright=0.7, pos=0.1), 0.2), t)
        t += BPM; k += 1
    st = lambda notes, t0, gap=0.08, v=0.15, kind='horn': [place(buf, pan(I.brass(m2f(nn), 0.25 if i < len(notes) - 1 else 0.9, v, r, kind=kind), 0), t0 + i * gap) for i, nn in enumerate(notes)]
    place(buf, pan(I.timpani(m2f(38), 0.25, r), 0), b('dogs0'))                                                                 # banned dogs
    st([62, 66, 69, 74], b('bear0'), 0.07, 0.15); place(buf, I.cymbal(0.05, r, dur=1.0), b('bear0'))                          # A BEAR!
    st([62, 69, 74], b('y1807'), 0.09, 0.1)                                                                                    # 1807
    place(buf, pan(I.brass(m2f(40), 0.5, 0.15, r, kind='tuba'), 0), b('no')); place(buf, pan(I.brass(m2f(39), 0.6, 0.15, r, kind='tuba'), 0), b('dogs1'))  # NO DOGS
    for i, nn in enumerate([74, 78, 81]): place(buf, pan(I.glock(m2f(nn), 0.07, r, dur=1.0), 0), b('bears') + i * 0.06)       # not mentioned
    for i, nn in enumerate([81, 85, 88, 93]): place(buf, pan(I.glock(m2f(nn), 0.07, r, dur=1.2), 0), b('world') + i * 0.07)   # finest in the world
    st([62, 66, 69, 74, 78], b('fellowship'), 0.07, 0.13); place(buf, I.cymbal(0.05, r, dur=1.2), b('fellowship'))            # fellowship
    place(buf, pan(I.brass(m2f(38), 1.0, 0.18, r, kind='tuba', fall=-4), 0), b('not'))                                        # delighted them not (wah)
    st([57, 62, 66, 69], b('abbey'), 0.08, 0.1)                                                                                # Newstead
    place(buf, pan(I.timpani(m2f(38), 0.22, r), 0), b('tomb'))                                                                 # tomb
    return buf

def thunk(r):
    t = tt(0.6); x = np.sin(phase(55 * (1 + 0.5 * np.exp(-t / 0.03)))) * np.exp(-t / 0.18) + lp(r.standard_normal(len(t)), 600) * np.exp(-t / 0.04) * 0.5; return fades(x * 0.8, 0.0005, 0.08)
def stampthump(r):
    t = tt(0.25); x = np.sin(phase(70 * (1 + 0.6 * np.exp(-t / 0.02)))) * np.exp(-t / 0.06) + lp(r.standard_normal(len(t)), 900) * np.exp(-t / 0.02) * 0.4
    return fades(x * 0.7, 0.0005, 0.05) + paper(r)[:ns(0.25)] * 0.4
def crackle(dur, r):
    t = tt(dur); x = lp(r.standard_normal(len(t)), 700) * 0.25; pops = (r.random(len(t)) > 0.9994).astype(float); x += bp(np.convolve(pops, np.exp(-np.arange(400) / 60), 'same') * r.standard_normal(len(t)), 1200, 6000) * 1.2
    return fades(x, 0.2, 0.3)
def bell(r, f=440):
    t = tt(2.4); x = sum(a * np.sin(2 * np.pi * f * m * t) * np.exp(-t / d) for m, a, d in [(1, 1, 1.4), (2.0, 0.5, 0.9), (2.76, 0.4, 0.6), (5.4, 0.2, 0.3)]); return fades(x * 0.4, 0.001, 0.3)
def grunt(r):
    t = tt(0.45); f = 95 + 30 * np.sin(np.pi * t / 0.45); x = np.sign(np.sin(np.cumsum(2 * np.pi * f / SR))) * 0.5 + lp(r.standard_normal(len(t)), 400) * 0.5
    return fades(lp(x, 700) * np.sin(np.pi * np.clip(t / 0.45, 0, 1)), 0.01, 0.05)
def pad_step(r):
    t = tt(0.18); x = lp(r.standard_normal(len(t)), 300) * np.exp(-t / 0.04) + np.sin(2 * np.pi * 70 * t) * np.exp(-t / 0.05) * 0.5; return fades(x * 0.7, 0.001, 0.03)
def woof(r):
    t = tt(0.32); f = 240 * (1 - 0.35 * t / 0.32); x = np.sign(np.sin(np.cumsum(2 * np.pi * f / SR))) * 0.5 + bp(r.standard_normal(len(t)), 300, 2500) * 0.4
    return fades(lp(x, 1600) * np.exp(-t / 0.12), 0.003, 0.05)

def sfx():
    buf = np.zeros((2, N)); r = rng(1808)
    def P(x, t, g=1.0, p=0.0):
        x = np.asarray(x, float); place(buf, (pan(x, p) if x.ndim == 1 else x) * g, t)
    for c in CUTS:
        if c in SOFT: P(gentle_whoosh(r, dur=0.35), b(c) - 0.12, 0.14)
        else: P(gentle_whoosh(r), b(c) - 0.25, 0.26)
    # room: fire crackle (also in the loop), a quill scratch
    for a, c in [(0, b('so0')), (b('inletter'), b('asked')), (b('andend'), DUR)]: P(crackle(c - a + 0.1, r), a, 0.05, -0.3)
    for t0 in (b('letter') - 0.2, b('called')): P(scratch(r), t0, 0.08, 0.2)
    P(paper(r), b('inletter'), 0.12)
    # court: dusk crickets, the college bell for 1807, footsteps, the bear's paws and a grunt
    for a, c in [(b('so0'), b('so1')), (b('kept'), b('inletter'))]: P(G.crickets(c - a, r), a, 0.025)
    P(bell(r, 392), b('y1807') - 0.05, 0.1, -0.2); P(bell(r, 392), b('y1807') + 0.8, 0.06, -0.2)
    for i in range(4): P(G.stroll_step(r, 0.5), b('byron') + i * 0.3, 0.06, 0.2)
    P(grunt(r), b('bear0') + 0.05, 0.16); P(stampthump(r), b('bear0') + 0.1, 0.2)
    for i in range(5): P(pad_step(r), b('kept') + i * 0.28, 0.1, -0.3); P(G.stroll_step(r, 0.5), b('kept') + 0.14 + i * 0.28, 0.05, 0.2)
    P(stampthump(r), b('y1807') + 0.05, 0.22); P(stampthump(r), b('no') + 0.05, 0.26); P(woof(r), b('dogs1') + 0.25, 0.08, 0.3)
    P(stampthump(r), b('tame') + 0.05, 0.22)
    # hall: paper flip on the statutes, stamps, a murmur of dons
    P(paper(r), b('rules2') - 0.1, 0.16); P(stampthump(r), b('bears') + 0.05, 0.24)
    P(G.babble(b('later') - b('asked'), r, 140, 1.0), b('asked'), 0.02)
    P(ting(r, 2637), b('fellowship') + 0.05, 0.1); P(stampthump(r), b('fellowship') + 0.05, 0.22); P(stampthump(r), b('delighted') + 0.05, 0.24)
    P(stampthump(r), b('finest') + 0.05, 0.2); P(ting(r, 3136), b('world'), 0.08)
    # abbey: birds, the bear's paws, Boatswain's woof, the monument thunk, the tomb stamp
    P(G.bird_chirps(b('andend') - b('later'), r, 0.5), b('later'), 0.035)
    for i in range(6): P(pad_step(r), b('later') + 0.2 + i * 0.3, 0.09, -0.2)
    P(woof(r), b('dog') + 0.1, 0.16, 0.2); P(woof(r), b('boatswain') + 0.2, 0.14, 0.2)
    P(thunk(r), b('monument'), 0.22); P(stampthump(r), b('tomb') + 0.05, 0.26)
    return buf

if __name__ == "__main__":
    m, s = music(), sfx(); m /= np.abs(m).max() * 1.12; s /= np.abs(s).max() * 1.12; write_wav("music.wav", m[:, :N]); write_wav("sfx.wav", s[:, :N]); print("stems", m.shape, DUR)
