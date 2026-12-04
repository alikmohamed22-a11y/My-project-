# [SK-audio] Stems for "Sharks are older than trees". Beat frames come from ../web/sk_beats.js (work/beats.py).
# Music (our own): a deep-sea "adventure" hook (low pizzicato pulse, glassy vibes, a music-box motif), a sparse dry-land plink for the
# bare Ordovician shore, a warm rising pad for the first forests, a bouncy museum march for the timeline (sixty-million-year head start,
# dinosaurs), a floating space pad with vibes arpeggios for Saturn, low drums + drones for the extinctions (four hits), a bright
# reprise for "still here" and the park, then the hook's pre-roll so the loop is seamless.
# SFX: underwater bubble beds, sonar-like plinks on the scale magnifier, waves + wind on the shore, a sign "thunk", forest breeze,
# museum room tone and a projector click for each lit marker, a soft space hum + radio beeps, four rumbling impacts, kid giggle-free park
# birds and a splash, whooshes at every cut, stamp pops on the big beats.
import json, re
import numpy as np
from dsp import SR, ns, tt, rng, lp, hp, bp, pan, place, fades, write_wav, phase
import instruments as I
import sfx_gen as G
from audio import ting, gentle_whoosh, paper, bonk, boom
JS = open('../web/sk_beats.js').read()
Bt = json.loads(re.search(r'export const B = (\{.*?\});', JS).group(1)); NFR = int(re.search(r'export const NF = (\d+)', JS).group(1))
DUR = NFR / 30.0; N = ns(DUR); m2f = I.m2f
F = lambda fr: fr / 30.0
b = lambda k: F(Bt[k])
BPM = 60 / 108
CUTS = ['sci', 'around', 'ancient', 'on', 'no', 'earths', 'only', 'thats', 'sharks2', 'over', 'and', 'cassini', 'sharks3', 'theyve', 'four2', 'and2', 'so', 'remember']
SEC = [(0, 'sea'), (Bt['on'], 'land'), (Bt['earths'], 'forest'), (Bt['thats'], 'march'), (Bt['and'], 'space'), (Bt['theyve'], 'doom'), (Bt['and2'], 'bright'), (Bt['remember'], 'sea')]
STOPS = [(b('shade') + 0.1, b('earths') - 0.05)]
def silent(t): return any(a <= t < c for a, c in STOPS)
def sec(t):
    fr = t * 30; cur = None
    for a, n in SEC:
        if fr >= a: cur = n
    return cur
def kickd(vel, f0=56):
    t = tt(0.4); return fades(np.sin(phase(f0 * (1 + 1.4 * np.exp(-t / 0.03)))) * np.exp(-t / 0.14) * vel, 0.0, 0.03)

def music():
    buf = np.zeros((2, N)); r = rng(450)
    Am, F_, C, G_, Dm, E = [45, 48, 52], [41, 45, 48], [48, 52, 55], [43, 47, 50], [50, 53, 57], [40, 44, 47]
    MOT = [69, 72, 76, 74, 72, 69, 67, 69, 72, 76, 79, 76, 74, 72, 74, 76]   # our own "deep time" motif
    t, k = 0.0, 0
    while t < DUR - 0.2:
        s = sec(t); bar = (k // 4) % 8; beat = k % 4; ch = [Am, F_, C, G_][bar % 4]
        if s and not silent(t):
            if s == 'sea':
                place(buf, pan(I.pluck(m2f(ch[0] - 12), 0.2 if beat in (0, 2) else 0.11, r, dur=0.4, bright=0.3, pos=0.3), 0), t)
                if beat == 0: place(buf, I.pad([m2f(n + 12) for n in ch], BPM * 4, 0.06, r, att=0.5, rel=1.0, warm=1100), t)
                place(buf, pan(I.vibes(m2f(MOT[k % 16]), 0.06, r, dur=1.0), 0.15 if k % 2 else -0.15), t)
                if beat == 3: place(buf, pan(I.musicbox(m2f(MOT[(k + 3) % 16] + 12), 0.05, r, dur=0.8), 0.3), t + BPM / 2)
            elif s == 'land':
                if beat in (0, 2): place(buf, pan(I.pluck(m2f([45, 43][bar % 2]), 0.16, r, dur=0.6, bright=0.35, pos=0.25), 0), t)
                if beat == 1: place(buf, pan(I.musicbox(m2f(MOT[(k // 2) % 16]), 0.07, r, dur=1.2), 0.25), t)
                if beat == 0 and bar % 2 == 0: place(buf, I.pad([m2f(45), m2f(52), m2f(57)], BPM * 8, 0.04, r, att=0.8, rel=1.0, warm=800), t)
            elif s == 'forest':
                if beat == 0: place(buf, I.pad([m2f(n + 12) for n in [F_, C, G_, Am][bar % 4]], BPM * 4, 0.07, r, att=0.4, rel=0.9, warm=1500), t)
                place(buf, pan(I.glock(m2f([F_, C, G_, Am][bar % 4][beat % 3] + 24), 0.04, r, dur=0.9), -0.2 if beat % 2 else 0.2), t)
                if beat in (0, 2): place(buf, pan(I.pluck(m2f([F_, C, G_, Am][bar % 4][0] - 12), 0.15, r, dur=0.5, bright=0.4, pos=0.2), 0), t)
            elif s == 'march':
                ch2 = [C, G_, Am, F_, C, G_, F_, G_][bar]
                place(buf, pan(kickd(0.24 if beat in (0, 2) else 0.1), 0), t)
                if beat in (0, 2): place(buf, pan(I.brass(m2f(ch2[0] - 12), BPM * 0.5, 0.12, r, kind='tuba'), 0), t)
                if beat in (1, 3): place(buf, pan(I.snare(0.06, r, dur=0.15), 0.05), t)
                for e in range(2): place(buf, pan(I.pluck(m2f(ch2[(beat + e) % 3] + 12), 0.08, r, dur=0.2, bright=0.7, pos=0.12), 0.3), t + e * BPM / 2)
                place(buf, pan(I.glock(m2f(MOT[(k * 3) % 16] + 7), 0.04, r, dur=0.4), -0.15), t + BPM / 2)
            elif s == 'space':
                if beat == 0: place(buf, I.pad([m2f(n) for n in ([57, 60, 64, 71] if bar % 2 == 0 else [53, 57, 60, 67])], BPM * 4, 0.06, r, att=0.9, rel=1.4, warm=1800), t)
                for e in range(2): place(buf, pan(I.vibes(m2f(([69, 72, 76, 83] if bar % 2 == 0 else [65, 69, 72, 79])[(beat * 2 + e) % 4]), 0.04, r, dur=1.0), 0.3 if e else -0.3), t + e * BPM / 2)
            elif s == 'doom':
                if beat == 0: place(buf, I.pad([m2f(33), m2f(40), m2f(45)], BPM * 4, 0.08, r, att=0.3, rel=1.0, warm=500), t)
                place(buf, pan(kickd(0.18 if beat in (0, 2) else 0.08, 48), 0), t)
                if beat in (1, 3): place(buf, pan(I.pluck(m2f(45 + (1 if bar % 2 else 0)), 0.12, r, dur=0.3, bright=0.3, pos=0.3), 0.2), t)
            elif s == 'bright':
                ch2 = [C, G_, Am, F_][bar % 4]
                if beat == 0: place(buf, I.pad([m2f(n + 12) for n in ch2], BPM * 4, 0.06, r, att=0.3, rel=0.8, warm=1600), t)
                place(buf, pan(I.pluck(m2f(ch2[beat % 3] + 12), 0.09, r, dur=0.25, bright=0.7, pos=0.12), 0.25), t)
                place(buf, pan(I.glock(m2f(MOT[(k * 2) % 16] + 12), 0.05, r, dur=0.6), -0.1), t)
                if beat in (0, 2): place(buf, pan(kickd(0.16), 0), t)
        t += BPM; k += 1
    st = lambda notes, t0, gap=0.1, v=0.2, kind='horn': [place(buf, pan(I.brass(m2f(nn), 0.25 if i < len(notes) - 1 else 0.9, v, r, kind=kind), 0), t0 + i * gap) for i, nn in enumerate(notes)]
    place(buf, pan(I.timpani(m2f(33), 0.45, r), 0), b('trees')); place(buf, I.cymbal(0.07, r, dur=1.4), b('trees'))                          # ...older than TREES
    for i, nn in enumerate([76, 81, 84]): place(buf, pan(I.glock(m2f(nn), 0.08, r, dur=0.9), 0), b('scales') + i * 0.07)                    # scales (magnifier)
    st([57, 64, 69], b('fifty'), 0.08, 0.14); place(buf, pan(I.timpani(m2f(33), 0.35, r), 0), b('fifty'))                                     # 450 million
    place(buf, pan(I.brass(m2f(33), 0.9, 0.16, r, kind='tuba', fall=-4), 0), b('shade'))                                                      # no shade (wah)
    st([53, 60, 65, 69], b('trees2'), 0.08, 0.16); place(buf, I.cymbal(0.08, r, dur=1.8), b('trees2'))                                       # the first true trees
    st([60, 64, 67, 72], b('head'), 0.07, 0.16)                                                                                                 # head start
    place(buf, pan(I.timpani(m2f(31), 0.5, r), 0), b('dinos')); place(buf, pan(I.brass(m2f(31), 0.6, 0.18, r, kind='tuba'), 0), b('dinos'))  # DINOSAURS
    for i, nn in enumerate([72, 76, 79, 84, 88]): place(buf, pan(I.vibes(m2f(nn), 0.07, r, dur=1.4), 0), b('rings') + i * 0.08)              # rings
    st([67, 72, 76, 79], b('too'), 0.08, 0.16); place(buf, I.cymbal(0.07, r, dur=1.6), b('too'))                                             # ...too
    st([60, 64, 67, 72, 76], b('still'), 0.08, 0.18); place(buf, I.cymbal(0.1, r, dur=2.0), b('here'))                                       # STILL HERE
    return buf

def blip(r, f=1800, dur=0.3):
    t = tt(dur); return fades(np.sin(2 * np.pi * f * t) * np.exp(-t / 0.08) * 0.5 + np.sin(2 * np.pi * f * 1.5 * t) * np.exp(-t / 0.04) * 0.2, 0.002, 0.05)
def pop(r, big=1.0):
    t = tt(0.5); x = np.sin(phase(90 * (1 + 2 * np.exp(-t / 0.02)))) * np.exp(-t / 0.1) * 0.5 * big + bp(r.standard_normal(len(t)), 1500, 8000) * np.exp(-t / 0.015) * 0.6; return fades(x, 0.001, 0.08)
def hum(dur, r, f0=55):
    t = tt(dur); x = np.sin(2 * np.pi * f0 * t) * 0.4 + np.sin(2 * np.pi * f0 * 2.01 * t) * 0.2 + lp(r.standard_normal(len(t)), 200) * 0.3; return fades(x * 0.5, 0.4, 0.4)
def underwater(dur, r):
    n = ns(dur); x = lp(r.standard_normal(n), 300) * 0.6; x = x * (0.75 + 0.25 * np.sin(2 * np.pi * 0.2 * np.arange(n) / SR)); return fades(np.stack([x, np.roll(x, 900)]) * 0.5, 0.3, 0.3)
def rumble(r, dur=1.6):
    t = tt(dur); x = lp(r.standard_normal(len(t)), 120) * np.exp(-t / 0.6) * 1.2 + np.sin(phase(38 * (1 + 0.5 * np.exp(-t / 0.1)))) * np.exp(-t / 0.5); return fades(x, 0.005, 0.3)
def thunk(r):
    t = tt(0.25); x = bp(r.standard_normal(len(t)), 300, 1600) * np.exp(-t / 0.02) + np.sin(2 * np.pi * 160 * t) * np.exp(-t / 0.05) * 0.6; return fades(x * 0.7, 0.0005, 0.04)

def sfx():
    buf = np.zeros((2, N)); r = rng(390)
    def P(x, t, g=1.0, p=0.0):
        x = np.asarray(x, float); place(buf, (pan(x, p) if x.ndim == 1 else x) * g, t)
    for c in CUTS: P(gentle_whoosh(r), b(c) - 0.25, 0.24)
    # sea: underwater bed + bubbles (hook, the loop's last shot, still here)
    for a, e in ((0, b('on')), (b('theyve'), b('so')), (b('remember'), DUR)):
        P(underwater(e - a, r), a, 0.14); P(G.bubbles(e - a, r, 6), a, 0.05)
    P(G.bubbles(0.8, r, 30), b('ancient') + 0.1, 0.08)                     # rising to the surface
    for i in range(3): P(blip(r, 1500 + 300 * i), b('scales') + 0.05 + i * 0.12, 0.08)
    P(pop(r), b('fifty'), 0.14)
    # shore: waves + wind, sign thunk
    P(G.water_bed(b('earths') - b('on'), r, close=0.6), b('on'), 0.07); P(G.breeze(b('earths') - b('on'), r, 0.6), b('on'), 0.06)
    P(thunk(r), b('forests'), 0.25); P(pop(r), b('shade'), 0.14)
    # forest: breeze and creaks (no birds yet: they came much later)
    P(G.breeze(b('thats') - b('earths'), r, 0.8), b('earths'), 0.07)
    for i in range(3): P(G.creak(0.5, r, rate0=60, rate1=90), b('earths') + 0.6 + i * 1.1, 0.04)
    P(pop(r), b('ninety'), 0.14)
    # hall: room tone, marker clicks, stamps
    P(hum(b('and') - b('thats'), r, 60), b('thats'), 0.03)
    for x in ('thats', 'sixty', 'dinos', 'two'): P(G.clink(r, f0=2400), b(x), 0.12)
    P(pop(r), b('head'), 0.14); P(pop(r, 1.2), b('dinos'), 0.16)
    # space: hum, probe beeps
    P(hum(b('theyve') - b('and'), r, 45), b('and'), 0.05)
    P(blip(r, 2525, 0.25), b('cassini') + 0.1, 0.07); P(blip(r, 2475, 0.25), b('cassini') + 0.45, 0.07); P(pop(r), b('too'), 0.12)
    # extinctions: four impacts with rumbles
    for x in ('survived', 'least', 'four2', 'ext'): P(boom(r, 0.6, 1.6), b(x), 0.22); P(rumble(r), b(x) + 0.05, 0.2)
    P(pop(r), b('still'), 0.14)
    # park: birds, breeze, a splash as Sharky pops up in the pond
    P(G.bird_chirps(b('remember') - b('so'), r, 0.7), b('so'), 0.06); P(G.breeze(b('remember') - b('so'), r, 0.4), b('so'), 0.04)
    P(G.bubbles(0.5, r, 40), b('so') + 0.2, 0.08)
    return buf

if __name__ == "__main__":
    m, s = music(), sfx(); m /= np.abs(m).max() * 1.12; s /= np.abs(s).max() * 1.12; write_wav("music.wav", m[:, :N]); write_wav("sfx.wav", s[:, :N]); print("stems", m.shape, DUR)
