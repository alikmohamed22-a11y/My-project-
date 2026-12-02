# [HV-audio] Stems for "The first vending machine sold holy water". Beat frames come from ../web/hv_beats.js (work/beats.py).
# Music (our own themes): a shimmering temple hook (harp-like plucks in a bright modal scale over a warm pad + soft frame drum), an
# Alexandria dusk lyre groove, a clockwork pizzicato "mechanism" theme that ticks through the coin -> pan -> lever -> valve beats,
# a sparkling pour, a time-whoosh riser for "eighteen centuries", a Victorian music-box waltz for London, a bouncy ragtime for the
# New York el, a neon synth pad for the modern machine, and a temple reprise that loops into frame 0.
# SFX: the coin (slot clink, pan ting, slide + clink into the coin box), lever creak, valve thunk, water pour + splash, braziers,
# harbour waves + gulls, steam + platform bustle, the el train roar, gum drop, modern machine hum + clunk, whooshes at every cut.
import json, re
import numpy as np
from dsp import SR, ns, tt, rng, lp, hp, bp, pan, place, fades, write_wav, phase
import instruments as I
import sfx_gen as G
from audio import ting, gentle_whoosh, paper, bonk, boom
JS = open('../web/hv_beats.js').read()
Bt = json.loads(re.search(r'export const B = (\{.*?\});', JS).group(1)); NFR = int(re.search(r'export const NF = (\d+)', JS).group(1))
DUR = NFR / 30.0; N = ns(DUR); m2f = I.m2f
F = lambda fr: fr / 30.0
b = lambda k: F(Bt[k])
BPM = 60 / 108
CUTS = ['about', 'around', 'hero', 'described', 'drop', 'lands', 'pour', 'then', 'it2', 'we', 'modern', 'postcards', 'then2', 'elevated', 'before', 'before2']
STOPS = [(b('shuts') + 0.05, b('it2') - 0.1)]   # music drops out for the valve SHUT
def silent(t): return any(a <= t < c for a, c in STOPS)
SEC = [(0, 'temple'), (Bt['around'], 'alex'), (Bt['drop'], 'mech'), (Bt['pour'], 'pour'), (Bt['then'], 'mech'), (Bt['it2'], 'temple'), (Bt['we'], 'alex'),
       (Bt['modern'], 'rise'), (Bt['postcards'], 'london'), (Bt['then2'], 'rag'), (Bt['before'], 'neon'), (Bt['before2'], 'temple')]
def sec(t):
    fr = t * 30; cur = None
    for a, n in SEC:
        if fr >= a: cur = n
    return cur
def kickd(vel, f0=58):
    t = tt(0.4); return fades(np.sin(phase(f0 * (1 + 1.4 * np.exp(-t / 0.03)))) * np.exp(-t / 0.14) * vel, 0.0, 0.03)
def tar(vel, r):  # soft frame drum
    t = tt(0.3); return fades((np.sin(phase(110 * (1 + 0.5 * np.exp(-t / 0.02)))) * np.exp(-t / 0.08) * 0.7 + bp(r.standard_normal(len(t)), 800, 4000) * np.exp(-t / 0.02) * 0.3) * vel, 0.0, 0.03)

def music():
    buf = np.zeros((2, N)); r = rng(60)
    Dm, Gm, A7, Bb, C, F_ = [50, 53, 57], [55, 58, 62], [45, 49, 52, 55], [46, 50, 53], [48, 52, 55], [53, 57, 60]
    MOD = [62, 63, 66, 67, 69, 70, 73, 74]            # D, Eb, F#, G, A, Bb, C#, D: our own bright "temple" scale
    MEL = [0, 2, 4, 3, 4, 6, 7, 6, 4, 3, 2, 1, 2, 4, 3, 0]
    RAG = [72, 76, 79, 76, 77, 74, 71, 74, 72, 79, 76, 72, 74, 71, 67, 71]
    t, k = 0.0, 0
    while t < DUR - 0.2:
        s = sec(t); bar = (k // 4) % 8; beat = k % 4; ch = [Dm, Gm, A7, Dm][bar % 4]
        if s and not silent(t):
            if s == 'temple':
                place(buf, pan(I.pluck(m2f(MOD[MEL[k % 16]] + 12), 0.09, r, dur=0.9, bright=0.65, pos=0.12), 0.15), t)
                if beat % 2: place(buf, pan(I.pluck(m2f(MOD[MEL[(k + 3) % 16]] + 12), 0.05, r, dur=0.6, bright=0.7, pos=0.1), -0.2), t + BPM / 2)
                if beat == 0: place(buf, I.pad([m2f(n + 12) for n in [50, 57, 62]], BPM * 4, 0.05, r, att=0.5, rel=0.9, warm=1300), t); place(buf, pan(I.pluck(m2f(38), 0.16, r, dur=0.8, bright=0.3, pos=0.25), 0), t)
                place(buf, pan(tar(0.14 if beat in (0, 2) else 0.07, r), 0.05), t)
            elif s == 'alex':
                place(buf, pan(I.pluck(m2f(ch[beat % len(ch)] + 12), 0.09, r, dur=0.6, bright=0.55, pos=0.14), 0.25 if beat % 2 else -0.25), t)
                place(buf, pan(I.pluck(m2f(ch[(beat + 1) % len(ch)] + 24), 0.05, r, dur=0.4, bright=0.6, pos=0.12), 0.1), t + BPM / 2)
                if beat == 0: place(buf, I.pad([m2f(n + 12) for n in ch], BPM * 4, 0.045, r, att=0.6, rel=0.9, warm=1100), t); place(buf, pan(I.pluck(m2f(ch[0] - 12), 0.15, r, dur=0.7, bright=0.35, pos=0.2), 0), t)
                place(buf, pan(tar(0.1 if beat == 0 else 0.05, r), -0.05), t)
            elif s == 'mech':  # clockwork: staccato pizz on eighths + glock ticks
                for e in range(2): place(buf, pan(I.pluck(m2f([50, 57, 53, 57][(beat * 2 + e) % 4] + (12 if e else 0)), 0.11 if e == 0 else 0.07, r, dur=0.14, bright=0.6, pos=0.1), 0.3 if e else -0.3), t + e * BPM / 2)
                place(buf, pan(I.glock(m2f(86 if beat % 2 == 0 else 81), 0.03, r, dur=0.2), 0.2), t)
                if beat == 0: place(buf, I.pad([m2f(n + 12) for n in ch], BPM * 4, 0.03, r, att=0.4, rel=0.6, warm=900), t)
            elif s == 'pour':
                if beat == 0: place(buf, I.pad([m2f(n + 12) for n in [50, 57, 62, 66]], BPM * 4, 0.06, r, att=0.3, rel=1.0, warm=1800), t)
                for e in range(2): place(buf, pan(I.vibes(m2f([74, 78, 81, 86][(beat * 2 + e) % 4]), 0.05, r, dur=0.9), 0.3 if e else -0.3), t + e * BPM / 2)
            elif s == 'rise':
                if beat == 0: place(buf, I.pad([m2f(n + 12) for n in ch], BPM * 4, 0.05, r, att=0.2, rel=0.6, warm=1600), t)
                place(buf, pan(I.pluck(m2f(62 + 2 * (k % 8)), 0.08, r, dur=0.2, bright=0.7, pos=0.1), 0.2 if k % 2 else -0.2), t)
            elif s == 'london':  # music-box waltz feel in 4: dotted
                chL = [F_, C, Bb, C][bar % 4]
                place(buf, pan(I.musicbox(m2f(chL[beat % 3] + 24), 0.09, r, dur=0.8), 0.15), t)
                if beat == 0: place(buf, pan(I.pluck(m2f(chL[0] - 12), 0.15, r, dur=0.6, bright=0.4, pos=0.2), 0), t)
                if beat in (1, 2, 3): place(buf, pan(I.pluck(m2f(chL[1]), 0.06, r, dur=0.25, bright=0.5, pos=0.15), -0.2), t)
            elif s == 'rag':
                ch2 = [C, [45, 48, 52], [50, 53, 57], [43, 47, 50, 53]][bar % 4]
                place(buf, pan(kickd(0.24 if beat in (0, 2) else 0.1), 0), t)
                if beat in (0, 2): place(buf, pan(I.brass(m2f(ch2[0] - 12), BPM * 0.5, 0.12, r, kind='tuba'), 0), t)
                if beat in (1, 3): place(buf, pan(I.snare(0.06, r, dur=0.15), 0.05), t)
                for e in range(2): place(buf, pan(I.pluck(m2f(ch2[(beat + e) % len(ch2)] + 12), 0.08, r, dur=0.2, bright=0.7, pos=0.12), 0.3), t + e * BPM / 2)
                place(buf, pan(I.glock(m2f(RAG[k % 16]), 0.05, r, dur=0.4), -0.15), t + BPM / 2)
            elif s == 'neon':
                if beat == 0: place(buf, I.pad([m2f(n) for n in [57, 60, 64, 69]], BPM * 4, 0.07, r, att=0.3, rel=1.2, warm=2400), t)
                for e in range(2): place(buf, pan(I.vibes(m2f([81, 76, 72, 69][(beat * 2 + e) % 4]), 0.05, r, dur=0.6), 0.3 if e else -0.3), t + e * BPM / 2)
                place(buf, pan(kickd(0.18 if beat in (0, 2) else 0.06), 0), t)
        t += BPM; k += 1
    st = lambda notes, t0, gap=0.1, v=0.2, kind='horn': [place(buf, pan(I.brass(m2f(nn), 0.25 if i < len(notes) - 1 else 0.9, v, r, kind=kind), 0), t0 + i * gap) for i, nn in enumerate(notes)]
    for i, nn in enumerate([74, 78, 81, 86]): place(buf, pan(I.vibes(m2f(nn), 0.08, r, dur=1.2), 0), b('holy') + i * 0.06)                     # HOLY WATER
    place(buf, pan(I.timpani(m2f(38), 0.4, r), 0), b('two'))                                                                                    # 2,000 years
    st([62, 66, 69], b('century'), 0.08, 0.12)                                                                                                  # 1st century
    st([62, 66, 69, 74], b('hero'), 0.08, 0.14); place(buf, I.cymbal(0.05, r, dur=1.0), b('hero'))                                             # Hero!
    for i, nn in enumerate([74, 79, 83, 86]): place(buf, pan(I.glock(m2f(nn), 0.08, r, dur=0.9), 0), b('pneumatica') + i * 0.07)             # Pneumatica
    place(buf, pan(I.timpani(m2f(38), 0.35, r), 0), b('valve'))                                                                                 # valve opens
    for i, nn in enumerate([86, 81, 78, 74]): place(buf, pan(I.vibes(m2f(nn), 0.07, r, dur=1.0), 0), b('splash') + i * 0.06)                  # splash
    place(buf, pan(I.brass(m2f(38), 0.8, 0.16, r, kind='tuba', fall=-2), 0), b('not'))                                                         # not the machine
    st([62, 69, 74, 78, 81], b('more'), 0.07, 0.16); place(buf, I.cymbal(0.08, r, dur=1.6), b('more'))                                         # 18 centuries later
    st([72, 76, 79], b('y1888'), 0.08, 0.16)                                                                                                    # 1888
    return buf

# ---- the machine's sounds
def coin_ring(r, f=3100, vel=1.0):
    t = tt(0.5); x = sum(np.sin(2 * np.pi * f * m * t) * a * np.exp(-t / (0.12 / m ** 0.5)) for m, a in ((1, 0.6), (2.76, 0.3), (5.4, 0.15))); return fades(x * vel * 0.6, 0.0005, 0.05)
def creak(r, dur=0.35):
    t = tt(dur); f = 300 + 180 * t / dur; x = np.sign(np.sin(phase(f))) * (0.5 + 0.5 * r.random(len(t))) * 0.3; return fades(bp(x, 400, 2500), 0.02, 0.06)
def thunk(r, f0=90):
    t = tt(0.3); x = np.sin(phase(f0 * (1 + 0.6 * np.exp(-t / 0.02)))) * np.exp(-t / 0.06) + bp(r.standard_normal(len(t)), 300, 1800) * np.exp(-t / 0.015) * 0.5; return fades(x * 0.8, 0.0005, 0.04)
def pour(dur, r, level=1.0):
    n = ns(dur); x = bp(r.standard_normal(n), 400, 5000) * (0.7 + 0.3 * lp(r.standard_normal(n), 8) * 4); out = np.stack([x, np.roll(x, 90)]) * 0.25 * level; return fades(out, 0.08, 0.25)
def slide(r, dur=0.3):
    t = tt(dur); x = bp(r.standard_normal(len(t)), 2500, 8000) * 0.25 * np.minimum(1, t / 0.05); return fades(x, 0.01, 0.05)
def roar(dur, r):
    n = ns(dur); t = np.arange(n) / SR; env = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.5; x = lp(r.standard_normal(n), 500) * 1.2 + bp(r.standard_normal(n), 800, 3000) * 0.3
    clack = np.zeros(n);
    for k in range(int(dur / 0.18)): i = int((0.05 + k * 0.18) * SR); L = int(0.03 * SR); clack[i:i + L] += r.standard_normal(min(L, n - i)) * np.exp(-np.arange(min(L, n - i)) / (0.006 * SR))
    x = (x + bp(clack, 300, 2000) * 1.5) * env; return fades(np.stack([x, np.roll(x, int(0.01 * SR))]) * 0.5, 0.05, 0.2)
def hum(dur, r, f0=60):
    t = tt(dur); x = np.sin(2 * np.pi * f0 * t) * 0.4 + np.sin(2 * np.pi * f0 * 2.01 * t) * 0.2 + lp(r.standard_normal(len(t)), 200) * 0.3; return fades(x * 0.5, 0.3, 0.3)
def crackle(dur, r):
    n = ns(dur); x = np.zeros(n); idx = r.integers(0, n, int(dur * 40)); x[idx] = r.standard_normal(len(idx)); return fades(bp(x, 1500, 7000) * 0.6 + lp(r.standard_normal(n), 300) * 0.05, 0.2, 0.2)
def steam(dur, r):
    n = ns(dur); x = hp(r.standard_normal(n), 2500) * 0.2; return fades(np.stack([x, np.roll(x, 200)]), 0.1, 0.4)

def sfx():
    buf = np.zeros((2, N)); r = rng(1888)
    def P(x, t, g=1.0, p=0.0):
        x = np.asarray(x, float); place(buf, (pan(x, p) if x.ndim == 1 else x) * g, t)
    for c in CUTS:
        if c in ('lands', 'then', 'before2'): P(gentle_whoosh(r, dur=0.35), b(c) - 0.12, 0.18)
        else: P(gentle_whoosh(r), b(c) - 0.25, 0.24)
    # cold open: water already pouring into the basin, braziers crackle; the loop's last shot carries the same bed
    for a, c in ((0, b('about')), (b('before2'), DUR)): P(pour(c - a, r, 0.9), a, 0.5, 0.25); P(G.bubbles(c - a, r, 9), a, 0.12, 0.25)
    for a, c in ((0, b('around')), (b('drop'), b('we')), (b('before2'), DUR)): P(crackle(c - a, r), a, 0.12, -0.3)
    P(ting(r, 2637), b('holy'), 0.08)
    # Alexandria: waves + gulls, lamp flicker
    for a, c in ((b('around'), b('drop')), (b('we'), b('postcards'))): P(G.water_bed(c - a, r, 0.4), a, 0.08); P(G.bird_chirps(c - a, r, 0.25), a, 0.04)
    P(paper(r), b('described') + 0.1, 0.2); P(paper(r), b('pneumatica'), 0.15)
    # the mechanism
    P(coin_ring(r, 3300, 0.8), b('slot') + 0.05, 0.45, -0.1)                         # coin into the slot
    P(coin_ring(r, 2600, 1.0), b('pan') - 0.03, 0.55); P(bonk(r), b('pan') - 0.03, 0.1)  # lands on the pan
    P(creak(r, 0.45), b('tilts') - 0.05, 0.35, 0.1); P(creak(r, 0.3), b('opens') - 0.05, 0.3, 0.1)
    P(thunk(r, 140), b('valve') + 0.05, 0.5, 0.15); P(G.bubbles(0.7, r, 14), b('valve') + 0.1, 0.2, 0.2)
    P(pour(b('then') - b('pour'), r, 1.0), b('pour') + 0.05, 0.6, 0.25); P(G.bubbles(b('then') - b('pours'), r, 14), b('pours'), 0.18, 0.25)
    P(G.splash_big(r), b('splash'), 0.12, 0.2)
    P(slide(r, 0.35), b('slides') + 0.05, 0.5, -0.1); P(coin_ring(r, 2900, 0.9), F(Bt['off'] + 14), 0.5, -0.2); P(G.clink(r, f0=2400), F(Bt['off'] + 15), 0.3, -0.2)   # CLINK into the box
    P(creak(r, 0.3), b('valve2') - 0.05, 0.3, 0.1); P(pour(b('shuts') + 0.3 - b('shut'), r, 0.8), b('shut'), 0.45, 0.25); P(thunk(r, 110), b('shuts') - 0.02, 0.7, 0.1)
    # temples: murmur of worshippers
    P(G.babble(b('we') - b('it2'), r, 180, 1.0), b('it2'), 0.03)
    P(boom(r, 0.5), b('not'), 0.12)
    # eighteen centuries: rising whoosh + ticking
    P(gentle_whoosh(r, dur=1.6, peak=0.8), b('eighteen') - 0.2, 0.35)
    for i in range(12): P(ting(r, 1800 + 120 * i), b('eighteen') + i * (b('more') - b('eighteen')) / 12, 0.04)
    # London: steam, platform bustle, drawer + card
    P(steam(b('then2') - b('postcards'), r), b('postcards'), 0.25); P(G.babble(b('then2') - b('postcards'), r, 200, 1.0), b('postcards'), 0.03)
    P(coin_ring(r, 3000, 0.7), b('postcards') + 0.2, 0.3); P(G.clink(r, f0=1800), b('london') - 0.1, 0.2); P(paper(r), b('london'), 0.25)
    # New York: the el train roars past, gum drops
    P(G.clink(r, f0=2200), b('gum') + 0.1, 0.25); P(bonk(r), b('gum') + 0.25, 0.12)
    P(roar(b('before') - b('elevated') + 0.4, r), b('elevated') - 0.2, 0.55); P(G.whoa(r), b('train') + 0.2, 0.06)
    # modern: machine hum + clunk
    P(hum(b('before2') - b('before'), r), b('before'), 0.12); P(thunk(r, 70), b('snacks') + 0.2, 0.4)
    return buf

if __name__ == "__main__":
    m, s = music(), sfx(); m /= np.abs(m).max() * 1.12; s /= np.abs(s).max() * 1.12; write_wav("music.wav", m[:, :N]); write_wav("sfx.wav", s[:, :N]); print("stems", m.shape, DUR)
