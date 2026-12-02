# [PT-audio] Stems for "How people were tricked into eating potatoes". Beat frames come from ../web/pt_beats.js (work/beats.py).
# Music (all our own): a tiptoe "heist" pizzicato + glock for the guarded field, a wary minor folk pluck for the village, a Prussian fife
# and snare march for Frederick and the royal field, sneaky night pizzicato for the theft (stops dead on "myth"), an elegant music-box
# minuet for Paris, a lonely night pad in the cell, a rising vibes "idea" for the trick, the heist again for the Paris night, a warm
# candlelit minuet for the potato dinners and the heist theme for the loop.
# SFX: whooshes at the cuts, crickets + lantern hum at night, marching boots, stamp thumps for the cards, the notice nailed up, quill
# scratch, shovels, sack rustles and potato thuds, a market murmur, birds by day, cutlery clinks, a door-cell clank, a wink "ting".
import json, re
import numpy as np
from dsp import SR, ns, tt, rng, lp, hp, bp, pan, place, fades, write_wav, phase
import instruments as I
import sfx_gen as G
from audio import ting, gentle_whoosh, paper, bonk, boom, scratch
JS = open('../web/pt_beats.js').read()
Bt = json.loads(re.search(r'export const B = (\{.*?\});', JS).group(1)); NFR = int(re.search(r'export const NF = (\d+)', JS).group(1))
DUR = NFR / 30.0; N = ns(DUR); m2f = I.m2f
F = lambda fr: fr / 30.0
b = lambda k: F(Bt[k])
BPM = 60 / 116
CUTS = ['fake', 'people', 'france', 'y1748', 'in56', 'prussias', 'ordered', 'peasants', 'legend', 'royal', 'so', 'and', 'historians', 'in2', 'who',
        'reportedly2', 'guards', 'gone', 'goes', 'he2', 'guests', 'nothing', 'andthat']
STOPS = [(b('myth') + 0.05, b('in2') - 0.05)]
def silent(t): return any(a <= t < c for a, c in STOPS)
SEC = [(0, 'heist'), (Bt['people'], 'folk'), (Bt['in56'], 'march'), (Bt['so'], 'sneak'), (Bt['in2'], 'minuet'), (Bt['who'], 'cell'), (Bt['reportedly2'], 'idea'),
       (Bt['gone'], 'sneak'), (Bt['he2'], 'dinner'), (Bt['nothing'], 'heist')]
def sec(t):
    fr = t * 30; cur = None
    for a, n in SEC:
        if fr >= a: cur = n
    return cur

def music():
    buf = np.zeros((2, N)); r = rng(1756)
    Am, Dm, E7, C, G7, F_ = [57, 60, 64], [50, 53, 57], [52, 56, 59, 62], [48, 52, 55], [43, 47, 50, 53], [53, 57, 60]
    HEIST = [69, 72, 76, 75, 76, 72, 69, 71, 72, 71, 69, 68, 69, 64, 69, 72]   # our own tiptoe tune
    MARCH = [72, 72, 76, 79, 77, 76, 74, 72, 71, 74, 79, 77, 76, 74, 72, 72]   # our own fife line
    MIN = [76, 74, 72, 74, 76, 79, 77, 76, 74, 72, 71, 72, 74, 71, 67, 72]     # our own minuet
    t, k = 0.0, 0
    while t < DUR - 0.2:
        s = sec(t); bar = (k // 4) % 8; beat = k % 4
        if s and not silent(t):
            if s in ('heist', 'sneak'):
                ch = [Am, Dm, E7, Am][bar % 4]; g = 1.0 if s == 'heist' else 0.9
                place(buf, pan(I.pluck(m2f(ch[0] - 12 + (7 if beat == 2 else 0)), 0.2 * g, r, dur=0.22, bright=0.35, pos=0.3), -0.1), t)
                place(buf, pan(I.pluck(m2f(ch[(beat + 1) % len(ch)] + 12), 0.08 * g, r, dur=0.16, bright=0.6, pos=0.12), 0.25), t + BPM / 2)
                if beat % 2 == 0: place(buf, pan(I.glock(m2f(HEIST[(k // 2) % 16] + 12), 0.045 * g, r, dur=0.5), 0.1), t)
                if beat == 0 and bar % 2 == 0: place(buf, I.pad([m2f(n) for n in ch], BPM * 8, 0.035 * g, r, att=0.6, rel=0.9, warm=900), t)
                if s == 'sneak' and beat == 3: place(buf, pan(I.vibes(m2f(76 if bar % 2 else 75), 0.04, r, dur=0.8), -0.2), t)
            elif s == 'folk':
                ch = [Am, E7, Am, Dm][bar % 4]
                place(buf, pan(I.pluck(m2f(ch[beat % 3] + (12 if beat else 0)), 0.13 if beat == 0 else 0.08, r, dur=0.35, bright=0.5, pos=0.18), 0.15 if beat % 2 else -0.15), t)
                if beat in (0, 2): place(buf, pan(I.musicbox(m2f(HEIST[(k + 3) % 16] + 7), 0.06, r, dur=0.8), 0.1), t)
                if beat == 0: place(buf, I.pad([m2f(n) for n in ch], BPM * 4, 0.04, r, att=0.4, rel=0.8, warm=1000), t)
            elif s == 'march':
                ch = [C, G7, C, F_, C, G7, C, G7][bar]
                if beat in (0, 2): place(buf, pan(I.brass(m2f(ch[0] - 12), BPM * 0.5, 0.14, r, kind='tuba'), 0), t)
                place(buf, pan(I.snare(0.07 if beat in (1, 3) else 0.04, r, dur=0.14), 0.05), t); place(buf, pan(I.snare(0.03, r, dur=0.1), 0.05), t + BPM * 0.75)
                place(buf, pan(I.fife(m2f(MARCH[k % 16] + 12), BPM * 0.9, 0.06, r), 0.15), t)
                if beat == 0: place(buf, pan(I.brass(m2f(ch[1] + 12), BPM * 1.8, 0.05, r, kind='horn'), -0.15), t)
            elif s in ('minuet', 'dinner'):
                ch = [C, F_, G7, C][bar % 4]; g = 1.0 if s == 'minuet' else 1.15
                place(buf, pan(I.pluck(m2f(ch[beat % 3] + 12), 0.08 * g, r, dur=0.25, bright=0.85, pos=0.08), 0.2), t)
                place(buf, pan(I.pluck(m2f(ch[(beat + 2) % 3] + 24), 0.05 * g, r, dur=0.2, bright=0.9, pos=0.07), -0.2), t + BPM / 2)
                if beat in (0, 2): place(buf, pan(I.musicbox(m2f(MIN[(k // 2 + bar) % 16]), 0.07 * g, r, dur=0.9), 0.1), t)
                if beat == 0: place(buf, pan(I.pluck(m2f(ch[0] - 12), 0.15 * g, r, dur=0.6, bright=0.4, pos=0.2), 0), t); place(buf, I.pad([m2f(n + 12) for n in ch], BPM * 4, 0.04 * g, r, att=0.5, rel=0.9, warm=1300), t)
                if s == 'dinner' and beat == 2: place(buf, pan(I.glock(m2f(MIN[(k + 5) % 16] + 12), 0.04, r, dur=1.0), -0.1), t)
            elif s == 'cell':
                if beat == 0: place(buf, I.pad([m2f(n) for n in ([57, 60, 64, 67] if bar % 2 == 0 else [53, 57, 60, 64])], BPM * 4, 0.06, r, att=0.8, rel=1.2, warm=900), t)
                if beat in (0, 2): place(buf, pan(I.musicbox(m2f(MIN[(k // 2) % 16] - 12 + 12), 0.07, r, dur=1.4), 0.1 if beat else -0.1), t)
            elif s == 'idea':
                ch = [C, F_, G7, C][bar % 4]
                if beat == 0: place(buf, I.pad([m2f(n + 12) for n in ch], BPM * 4, 0.05, r, att=0.4, rel=0.8, warm=1400), t)
                place(buf, pan(I.vibes(m2f(ch[beat % len(ch)] + 24), 0.05, r, dur=0.8), -0.15), t)
                if beat in (0, 2): place(buf, pan(I.pluck(m2f(ch[0] - 12), 0.14, r, dur=0.5, bright=0.4, pos=0.2), 0), t)
        t += BPM; k += 1
    st = lambda notes, t0, gap=0.1, v=0.2, kind='horn': [place(buf, pan(I.brass(m2f(nn), 0.25 if i < len(notes) - 1 else 0.9, v, r, kind=kind), 0), t0 + i * gap) for i, nn in enumerate(notes)]
    for i, nn in enumerate([84, 88]): place(buf, pan(I.glock(m2f(nn), 0.09, r, dur=0.8), 0), b('fake') + i * 0.06)                      # the wink
    place(buf, pan(I.brass(m2f(33), 0.8, 0.16, r, kind='tuba', fall=-3), 0), b('potatoes'))                                             # feared (wah)
    place(buf, pan(I.timpani(m2f(33), 0.4, r), 0), b('banned')); place(buf, I.cymbal(0.05, r, dur=0.8), b('banned'))                   # BANNED
    st([60, 64, 67, 72], b('y1756'), 0.08, 0.13)                                                                                          # 1756
    st([67, 72, 76, 79], b('great'), 0.08, 0.16); place(buf, I.cymbal(0.08, r, dur=1.4), b('great'))                                   # the Great
    place(buf, pan(I.brass(m2f(34), 1.0, 0.2, r, kind='tuba', fall=-6), 0), b('myth')); place(buf, pan(I.timpani(m2f(31), 0.5, r), 0), b('myth'))  # MYTH (deflate)
    for i, nn in enumerate([72, 76, 79, 84, 88]): place(buf, pan(I.vibes(m2f(nn), 0.08, r, dur=1.2), 0), b('trick') + i * 0.07)      # the trick
    st([67, 72, 76, 79, 84], b('dinners'), 0.08, 0.14)                                                                                    # potato dinners
    for i, nn in enumerate([79, 84, 88]): place(buf, pan(I.glock(m2f(nn), 0.08, r, dur=1.0), 0), b('franklin') + i * 0.07)            # Franklin
    for i, nn in enumerate([84, 88]): place(buf, pan(I.glock(m2f(nn), 0.08, r, dur=0.8), 0), b('guard2') + i * 0.06)                  # the wink again
    return buf

def hum(dur, r, f0=100):
    t = tt(dur); x = np.sin(2 * np.pi * f0 * t) * 0.3 + lp(r.standard_normal(len(t)), 300) * 0.2; return fades(x * 0.4, 0.3, 0.3)
def thud(r, f0=90):
    t = tt(0.25); x = np.sin(phase(f0 * (1 + 0.6 * np.exp(-t / 0.02)))) * np.exp(-t / 0.06) + lp(r.standard_normal(len(t)), 900) * np.exp(-t / 0.02) * 0.4; return fades(x * 0.7, 0.0005, 0.05)
def rustle(r, dur=0.4):
    t = tt(dur); x = bp(r.standard_normal(len(t)), 1200, 6000) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 9 * t))) * np.sin(np.pi * t / dur); return fades(x * 0.5, 0.01, 0.05)
def stampthump(r):
    return thud(r, 70) * 1.0 + np.pad(paper(r)[:ns(0.25)] * 0.4, (0, 0))[:ns(0.25)]
def clank(r):
    t = tt(0.6); x = sum(np.sin(2 * np.pi * f * t) * np.exp(-t / d) * a for f, a, d in ((420, 0.5, 0.2), (1130, 0.35, 0.12), (2380, 0.2, 0.06))) + bp(r.standard_normal(len(t)), 2000, 8000) * np.exp(-t / 0.01) * 0.5; return fades(x * 0.6, 0.0005, 0.1)

def sfx():
    buf = np.zeros((2, N)); r = rng(1772)
    def P(x, t, g=1.0, p=0.0):
        x = np.asarray(x, float); place(buf, (pan(x, p) if x.ndim == 1 else x) * g, t)
    for c in CUTS:
        if c in ('fake', 'y1748', 'prussias', 'ordered', 'royal', 'and', 'historians', 'guards', 'guests'): P(gentle_whoosh(r, dur=0.35), b(c) - 0.12, 0.14)
        else: P(gentle_whoosh(r), b(c) - 0.25, 0.26)
    nights = [(0, b('people')), (b('so'), b('in2')), (b('gone'), b('he2')), (b('nothing'), DUR)]
    for a, c in nights: P(G.crickets(c - a, r), a, 0.035); P(hum(c - a, r), a, 0.03)
    # cold open: tiptoes, sack rustles, the wink ting
    for i in range(6): P(G.stroll_step(r, 0.2), 0.2 + i * 0.42, 0.04, -0.3)
    for tt0 in (0.6, 1.7, 2.6): P(rustle(r), tt0, 0.22, 0.3)
    P(ting(r, 2637), b('fake') + 0.1, 0.12); P(bonk(r), b('guard'), 0.08)
    # village: market murmur, birds, the cart, the gasp; the notice is nailed up (three hammer hits), stamp thump
    P(G.babble(b('in56') - b('people'), r, 200, 1.0), b('people'), 0.03); P(G.bird_chirps(b('in56') - b('people'), r, 0.5), b('people'), 0.04)
    P(G.oof(r, 'ugh'), b('potatoes') + 0.2, 0.08)
    for i in range(3): P(G.hammer_hit(r, 0.6), b('banned') - 0.35 + i * 0.16, 0.12, -0.3)
    P(stampthump(r), b('y1748') + 0.08, 0.3)
    # palace: clock, quill scratch, stamp thumps on the cards
    k = 0
    while b('in56') + k * 0.5 < b('peasants'): P(G.clink(r, f0=2200 if k % 2 else 1800, dur=0.05), b('in56') + k * 0.5, 0.05, 0.4); k += 1
    P(stampthump(r), b('y1756') + 0.08, 0.28); P(scratch(r), b('officials'), 0.1); P(paper(r), b('officials') + 0.3, 0.15)
    # fields by day: birds, shovels, marching boots
    P(G.bird_chirps(b('so') - b('peasants'), r, 0.6), b('peasants'), 0.05); P(G.breeze(b('so') - b('peasants'), r, 0.4), b('peasants'), 0.04)
    for i in range(3): P(G.rattle(0.25, r), b('peasants') + 0.2 + i * 0.4, 0.08, -0.2)
    for i in range(int((b('so') - b('legend')) / 0.4)): P(G.boot(r, 0.8), b('legend') + i * 0.4, 0.1, 0.2 if i % 2 else -0.2)
    # theft: rustles, potato thuds, running steps, the STOLEN thump
    for i in range(4): P(rustle(r, 0.3), b('valuable') + 0.1 + i * 0.2, 0.18, 0.2)
    for i in range(6): P(thud(r, 110 + 20 * (i % 3)), b('and') + 0.1 + i * 0.12, 0.1, (i % 3 - 1) * 0.3)
    for i in range(6): P(G.stroll_step(r, 0.6), b('and') + i * 0.16, 0.07, 0.2)
    P(stampthump(r), b('stole') + 0.05, 0.25); P(stampthump(r), b('myth') + 0.05, 0.35)
    # Paris: birds by day; cell: drip + clank; the trick ting
    P(G.bird_chirps(b('who') - b('in2'), r, 0.5), b('in2'), 0.05)
    P(clank(r), b('who') + 0.05, 0.12); P(ting(r, 1760), b('ate') + 0.15, 0.06)
    P(G.bird_chirps(b('gone') - b('reportedly2'), r, 0.5), b('reportedly2'), 0.04)
    P(ting(r, 3136), b('trick') + 0.05, 0.12)
    for i in range(int((b('gone') - b('guards')) / 0.4)): P(G.boot(r, 0.8), b('guards') + i * 0.4, 0.09, 0.2 if i % 2 else -0.2)
    for i in range(6): P(G.boot(r, 0.5), b('gone') + 0.2 + i * 0.4, 0.07 * (1 - i / 7), 0.5)
    for i in range(5): P(rustle(r, 0.3), b('locals') + i * 0.18, 0.18, -0.2); P(stampthump(r), b('crop') + 0.05, 0.25)
    # dinner: cutlery clinks, glass ting, a murmur of delight
    P(G.babble(b('nothing') - b('he2'), r, 240, 1.1), b('he2'), 0.025)
    for i in range(9): P(G.clink(r, f0=2600 + 400 * (i % 3), dur=0.08), b('he2') + 0.2 + i * 0.33, 0.07, (i % 3 - 1) * 0.4)
    P(ting(r, 2093), b('franklin') + 0.1, 0.08)
    # finale: the guard's wink, then tiptoes into the loop
    P(ting(r, 2637), b('guard2') + 0.1, 0.12)
    for i in range(3): P(rustle(r), b('andthat') + 0.1 + i * 0.3, 0.18, 0.3)
    return buf

if __name__ == "__main__":
    m, s = music(), sfx(); m /= np.abs(m).max() * 1.12; s /= np.abs(s).max() * 1.12; write_wav("music.wav", m[:, :N]); write_wav("sfx.wav", s[:, :N]); print("stems", m.shape, DUR)
