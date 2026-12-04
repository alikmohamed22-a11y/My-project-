# [GS-audio] Stems for "The Great Stink of London, summer 1858". Beat frames come from ../web/gs_beats.js (work/beats.py).
# Music (our own tunes): a jaunty Victorian music-hall oom-pah for the hook and its reprise, a cool modern shimmer for the tunnels of today,
# a lazy heat-haze tuba waltz for summer 1858, sneaky pizzicato for the river and WHIFF, a pompous brass march for Parliament, a tiptoe for
# "moving out", a fast ragtime for "moved fast", a tick-tock for the 18 days, a heroic build for Bazalgette and the map, a hopeful pad for
# "bigger than needed" and the shimmer again for "still in use today".
# SFX: whooshes at the cuts, WHIFF's boing and "pfft" puffs, river lapping and plopping bubbles, a heat sizzle, the curtain soaking (bucket
# slosh + drips), MPs' "ugh"s and murmur, an "aye!" cheer, calendar flips, pick clinks and brick clacks, a crane creak, pen scratches on the
# map, tunnel echo drips, modern water flow, a flush-like gurgle on "good call".
import json, re
import numpy as np
from dsp import SR, ns, tt, rng, lp, hp, bp, pan, place, fades, write_wav, phase
import instruments as I
import sfx_gen as G
from audio import ting, gentle_whoosh, paper, bonk, boom, scratch
JS = open('../web/gs_beats.js').read()
Bt = json.loads(re.search(r'export const B = (\{.*?\});', JS).group(1)); NFR = int(re.search(r'export const NF = (\d+)', JS).group(1))
DUR = NFR / 30.0; N = ns(DUR); m2f = I.m2f
F = lambda fr: fr / 30.0
b = lambda k: F(Bt[k])
BPM = 60 / 116
CUTS = ['sewer', 'summer', 'thames', 'heatwave', 'mps', 'they', 'chloride', 'didnt', 'they2', 'so2', 'funding', 'engineer', 'eightytwo', 'giant', 'over', 'he', 'good', 'all']
STOPS = [(b('didnt') - 0.05, b('help') + 0.25)]   # music drops out for "Didn't help."
def silent(t): return any(a <= t < c for a, c in STOPS)
SEC = [(0, 'hall'), (Bt['sewer'], 'now'), (Bt['summer'], 'heat'), (Bt['thames'], 'sneak'), (Bt['mps'], 'march'), (Bt['they2'], 'tiptoe'), (Bt['so2'], 'rag'),
       (Bt['funding'], 'tick'), (Bt['engineer'], 'hero'), (Bt['he'], 'hope'), (Bt['good'], 'now'), (Bt['all'], 'hall')]
def sec(t):
    fr = t * 30; cur = None
    for a, n in SEC:
        if fr >= a: cur = n
    return cur
def kickd(vel, f0=58):
    t = tt(0.4); return fades(np.sin(phase(f0 * (1 + 1.4 * np.exp(-t / 0.03)))) * np.exp(-t / 0.14) * vel, 0.0, 0.03)

def music():
    buf = np.zeros((2, N)); r = rng(1858)
    C, F_, G7, Am, Dm, E7 = [48, 52, 55], [53, 57, 60], [43, 47, 50, 53], [57, 60, 64], [50, 53, 57], [52, 56, 59, 62]
    HALL = [67, 72, 76, 72, 74, 71, 67, 71, 72, 76, 79, 77, 76, 74, 72, 67]   # our own music-hall tune
    SNK = [57, 60, 64, 63, 62, 60, 57, 56]
    t, k = 0.0, 0
    while t < DUR - 0.2:
        s = sec(t); bar = (k // 4) % 8; beat = k % 4; ch = [C, Am, Dm, G7][bar % 4]
        if s and not silent(t):
            if s == 'hall':
                if beat in (0, 2): place(buf, pan(I.brass(m2f(ch[0] - 12), BPM * 0.5, 0.15, r, kind='tuba'), 0), t)
                if beat in (1, 3): place(buf, pan(I.pluck(m2f(ch[1] + 12), 0.09, r, dur=0.2, bright=0.7, pos=0.12), 0.25), t); place(buf, pan(I.pluck(m2f(ch[2] + 12), 0.07, r, dur=0.2, bright=0.7, pos=0.12), -0.25), t)
                place(buf, pan(I.glock(m2f(HALL[k % 16]), 0.06, r, dur=0.6), 0.1), t)
                if beat == 0: place(buf, pan(I.brass(m2f(HALL[(k + 2) % 16]), BPM * 1.5, 0.05, r, kind='horn'), -0.1), t)
            elif s == 'now':
                if beat == 0: place(buf, I.pad([m2f(n) for n in ([57, 60, 64, 71] if bar % 2 == 0 else [53, 57, 60, 67])], BPM * 4, 0.07, r, att=0.4, rel=1.2, warm=2200), t)
                for e in range(2): place(buf, pan(I.vibes(m2f(([69, 72, 76, 79] if bar % 2 == 0 else [65, 69, 72, 76])[(beat * 2 + e) % 4] + 12), 0.04, r, dur=0.9), 0.3 if e else -0.3), t + e * BPM / 2)
                if beat in (0, 2): place(buf, pan(kickd(0.14), 0), t)
            elif s == 'heat':
                if beat == 0: place(buf, pan(I.brass(m2f(ch[0] - 12), BPM * 0.9, 0.16, r, kind='tuba', fall=-1), 0), t)
                if beat in (1, 2): place(buf, pan(I.pluck(m2f(ch[beat] + 12), 0.07, r, dur=0.3, bright=0.4, pos=0.2), 0.2 * (beat - 1.5)), t)
                if beat == 0 and bar % 2 == 0: place(buf, I.pad([m2f(n + 12) for n in ch], BPM * 8, 0.05, r, att=0.8, rel=0.9, warm=900, trem=5.5), t)
            elif s == 'sneak':
                nn = SNK[k % 8] - 12
                place(buf, pan(I.pluck(m2f(nn), 0.2 if beat % 2 == 0 else 0.12, r, dur=0.25, bright=0.35, pos=0.3), 0.15 if beat % 2 else -0.15), t)
                if beat == 3: place(buf, pan(I.vibes(m2f(76 if bar % 2 else 75), 0.05, r, dur=0.8), -0.2), t)
                if beat == 0 and bar % 2 == 0: place(buf, I.pad([m2f(45), m2f(52), m2f(60)], BPM * 8, 0.05, r, att=0.6, rel=0.9, warm=900), t)
            elif s == 'march':
                place(buf, pan(I.snare(0.06 if beat % 2 else 0.09, r, dur=0.15), 0.05), t)
                if beat in (0, 2): place(buf, pan(I.brass(m2f(ch[0] - 12), BPM * 0.5, 0.15, r, kind='tuba'), 0), t); place(buf, pan(kickd(0.18), 0), t)
                place(buf, pan(I.brass(m2f(HALL[(k * 3) % 16] - 12), BPM * 0.8, 0.07, r, kind='horn'), 0.15), t)
            elif s == 'tiptoe':
                place(buf, pan(I.pluck(m2f([60, 64, 67, 64][beat] + (bar % 2) * 2), 0.09, r, dur=0.15, bright=0.6, pos=0.12), 0.3 if beat % 2 else -0.3), t)
                if beat in (0, 2): place(buf, pan(I.pluck(m2f(ch[0] - 12), 0.14, r, dur=0.2, bright=0.4, pos=0.25), 0), t)
            elif s == 'rag':
                ch2 = [C, Am, Dm, G7, C, E7, Am, G7][bar]
                place(buf, pan(kickd(0.26 if beat in (0, 2) else 0.12), 0), t)
                if beat in (0, 2): place(buf, pan(I.brass(m2f(ch2[0] - 12), BPM * 0.5, 0.13, r, kind='tuba'), 0), t)
                if beat in (1, 3): place(buf, pan(I.snare(0.06, r, dur=0.15), 0.05), t)
                for e in range(2): place(buf, pan(I.pluck(m2f(ch2[(beat + e) % len(ch2)] + 12), 0.08, r, dur=0.2, bright=0.7, pos=0.12), 0.3), t + e * BPM / 2)
                place(buf, pan(I.glock(m2f(HALL[(k * 3) % 16]), 0.04, r, dur=0.4), -0.15), t + BPM / 2)
            elif s == 'tick':
                place(buf, pan(I.pluck(m2f(76 if beat % 2 == 0 else 71), 0.08, r, dur=0.15, bright=0.7, pos=0.1), 0.3 if beat % 2 else -0.3), t)
                if beat in (0, 2): place(buf, pan(I.pluck(m2f([45, 41, 43, 45][bar % 4]), 0.16, r, dur=0.4, bright=0.4, pos=0.2), 0), t)
            elif s == 'hero':
                if beat == 0: place(buf, I.pad([m2f(n + 12) for n in ch], BPM * 4, 0.06, r, att=0.3, rel=0.8, warm=1600), t)
                place(buf, pan(kickd(0.22 if beat in (0, 2) else 0.1), 0), t)
                if beat in (0, 2): place(buf, pan(I.brass(m2f(ch[0] - 12), BPM * 0.6, 0.14, r, kind='tuba'), 0), t)
                if beat in (1, 3): place(buf, pan(I.snare(0.05, r, dur=0.15), 0.05), t)
                place(buf, pan(I.brass(m2f(HALL[(k * 2) % 16]), BPM * 0.9, 0.06, r, kind='horn'), 0.15), t)
            elif s == 'hope':
                if beat == 0: place(buf, I.pad([m2f(n + 12) for n in ch], BPM * 4, 0.06, r, att=0.4, rel=0.8, warm=1400), t)
                place(buf, pan(I.vibes(m2f(ch[beat % len(ch)] + 24), 0.05, r, dur=0.8), -0.15), t)
                if beat in (0, 2): place(buf, pan(I.pluck(m2f(ch[0] - 12), 0.14, r, dur=0.5, bright=0.4, pos=0.2), 0), t)
        t += BPM; k += 1
    st = lambda notes, t0, gap=0.1, v=0.2, kind='horn': [place(buf, pan(I.brass(m2f(nn), 0.25 if i < len(notes) - 1 else 0.9, v, r, kind=kind), 0), t0 + i * gap) for i, nn in enumerate(notes)]
    place(buf, pan(I.brass(m2f(34), 0.9, 0.2, r, kind='tuba', fall=-5), 0), b('bad'))                                                         # so BAD (wah)
    for i, nn in enumerate([72, 76, 79, 84]): place(buf, pan(I.vibes(m2f(nn), 0.08, r, dur=1.2), 0), b('today') + i * 0.07)                    # still working today
    st([60, 64, 67], b('eighteen'), 0.08, 0.12)                                                                                                # 1858
    place(buf, pan(I.brass(m2f(36), 0.9, 0.18, r, kind='tuba', fall=-5), 0), b('sewer2'))                                                    # open sewer (wah)
    place(buf, pan(I.timpani(m2f(31), 0.4, r), 0), b('cooked')); place(buf, I.cymbal(0.05, r, dur=1.0), b('cooked'))                            # cooked
    place(buf, pan(I.brass(m2f(33), 1.2, 0.2, r, kind='tuba', fall=-7), 0), b('help'))                                                       # didn't help (deflating wah, in the gap)
    st([60, 64, 67, 72], b('fast'), 0.06, 0.16); place(buf, I.cymbal(0.08, r, dur=1.6), b('fast'))                                           # FAST!
    for i, nn in enumerate([84, 79, 76, 72, 67]): place(buf, pan(I.glock(m2f(nn), 0.07, r, dur=0.6), 0), b('days') + i * 0.08)              # 18 days
    st([67, 72, 76, 79, 84], b('baz'), 0.08, 0.18); place(buf, I.cymbal(0.1, r, dur=2.0), b('baz')); place(buf, pan(I.timpani(m2f(36), 0.6, r), 0), b('baz'))  # Bazalgette!
    place(buf, pan(I.timpani(m2f(31), 0.6, r), 0), b('giant')); place(buf, I.cymbal(0.07, r, dur=1.4), b('giant'))                             # giant
    for i, nn in enumerate([72, 76, 79, 84, 88]): place(buf, pan(I.vibes(m2f(nn), 0.07, r, dur=1.2), 0), b('case') + i * 0.07)               # just in case
    st([67, 72, 76, 79, 84], b('today2'), 0.08, 0.16); place(buf, I.cymbal(0.1, r, dur=2.0), b('today2'))                                    # still in use today
    return buf

def boing(r):
    t = tt(0.5); f = 220 * (1 + 0.6 * np.exp(-t / 0.08)) * (1 + 0.08 * np.sin(2 * np.pi * 14 * t)); return fades(np.sin(phase(f)) * np.exp(-t / 0.18) * 0.7, 0.002, 0.08)
def pfft(r, dur=0.5):   # WHIFF's puff: a soft breathy burst
    t = tt(dur); x = bp(r.standard_normal(len(t)), 300, 2200) * np.exp(-t / (dur * 0.35)) * np.minimum(1, t / 0.02); return fades(x * 0.6, 0.002, 0.08)
def sizzle(dur, r):
    t = tt(dur); x = hp(r.standard_normal(len(t)), 4000) * (0.6 + 0.4 * (r.random(len(t)) > 0.97)) * 0.3; return fades(np.stack([x, np.roll(x, 300)]), 0.2, 0.3)
def tick(r, hi=True):
    t = tt(0.08); x = bp(r.standard_normal(len(t)), 2500 if hi else 1600, 7000) * np.exp(-t / 0.006) + np.sin(2 * np.pi * (1900 if hi else 1400) * t) * np.exp(-t / 0.012) * 0.4; return fades(x * 0.6, 0.0005, 0.02)
def clack(r):
    t = tt(0.15); x = bp(r.standard_normal(len(t)), 500, 2500) * np.exp(-t / 0.01) + np.sin(2 * np.pi * 220 * t) * np.exp(-t / 0.03) * 0.5; return fades(x * 0.7, 0.0005, 0.03)
def drip(r, f=1400):
    t = tt(0.25); return fades(np.sin(phase(f * (1 + 0.6 * t / 0.25))) * np.exp(-t / 0.05) * 0.5, 0.001, 0.05)
def flowbed(dur, r):
    n = ns(dur); x = np.stack([lp(r.standard_normal(n), 900), lp(r.standard_normal(n), 900)]) * 0.25 + np.stack([bp(r.standard_normal(n), 1500, 4000)] * 2) * 0.06; return fades(x, 0.25, 0.3)
def gurgle(r, dur=1.2):   # flush-like swirl: noise swept down + bubble plinks
    t = tt(dur); x = bp(r.standard_normal(len(t)), 400, 2600) * np.minimum(1, t / 0.1) * np.exp(-np.maximum(0, t - 0.5) / 0.25) * (0.7 + 0.3 * np.sin(2 * np.pi * 7 * t)); return fades(x * 0.6, 0.01, 0.2)

def sfx():
    buf = np.zeros((2, N)); r = rng(1865)
    def P(x, t, g=1.0, p=0.0):
        x = np.asarray(x, float); place(buf, (pan(x, p) if x.ndim == 1 else x) * g, t)
    for c in CUTS: P(gentle_whoosh(r), b(c) - 0.25, 0.24)
    # hook: river lapping, WHIFF boing + pfft, flies-free heat sizzle; reprise at the end so the loop seam is continuous
    for t0, t1 in ((0, b('sewer')), (b('all'), DUR)): P(G.water_bed(t1 - t0, r, close=0.6, slosh_rate=0.6), t0, 0.06); P(sizzle(t1 - t0, r), t0, 0.04)
    P(boing(r), b('bad'), 0.3); P(pfft(r), b('bad') + 0.1, 0.25)
    # tunnels of today: flow + drips
    P(flowbed(b('summer') - b('sewer'), r), b('sewer'), 0.1); P(drip(r), b('still'), 0.15); P(drip(r, 1700), b('today') + 0.3, 0.12)
    # summer 1858: heat sizzle swell, lapping, bubbles plopping when it cooks
    P(sizzle(b('mps') - b('summer'), r), b('summer'), 0.07); P(G.water_bed(b('mps') - b('summer'), r, close=1.0, slosh_rate=0.8), b('summer'), 0.08)
    P(G.bubbles(b('mps') - b('heatwave'), r, 7.0), b('heatwave'), 0.18); P(pfft(r, 0.7), b('cooked'), 0.25)
    P(pfft(r), b('river'), 0.2)
    # chamber: murmur, bucket slosh + drips on "soaked", ughs on "didn't help"
    P(G.babble(b('they2') - b('they'), r, 120, 1.0), b('they'), 0.04); P(G.babble(b('engineer') - b('so2'), r, 140, 1.0), b('so2'), 0.04)
    sp = np.asarray(G.splash_big(r)); sp = sp[..., :ns(1.0)] * np.linspace(1, 0, ns(1.0)) ** 2; P(sp, b('soaked') + 0.05, 0.12)
    for i in range(5): P(drip(r, 1200 + 150 * i), b('curtains') + 0.3 + i * 0.22, 0.12, 0.2)
    P(pfft(r), b('lime') + 0.2, 0.2); P(G.oof(r, 'ugh'), b('help') + 0.1, 0.16); P(G.oof(r, 'ugh', base=170), b('help') + 0.35, 0.12, 0.3)
    # moving out: footsteps on the quay, a creaky fingerpost
    for i in range(int((b('so2') - b('they2')) / 0.42)): P(G.stroll_step(r), b('they2') + 0.2 + i * 0.42, 0.07, (i % 2 - 0.5) * 0.4)
    P(G.creak(0.6, r), b('out'), 0.06)
    # moved fast: a quick "aye!" crowd
    for i in range(6): P(G.hurrah(r, 110 + 25 * i, 1.0), b('fast') + 0.03 * i, 0.06, (i - 2.5) * 0.15)
    # 18 days: page flips + clock ticks
    for i in range(10): P(paper(r), b('passed') + 0.1 + i * (b('days') + 0.1 - b('passed')) / 10, 0.16, -0.2)
    k = 0
    while b('funding') + k * 0.5 < b('engineer'): P(tick(r, k % 2 == 0), b('funding') + k * 0.5, 0.1, 0.3); k += 1
    # Bazalgette at the works: pick clinks, brick clacks, crane creak
    for i in range(7): P(G.clink(r, f0=2400), b('engineer') + 0.2 + i * 0.36, 0.08, -0.3)
    for i in range(5): P(clack(r), b('built') + i * 0.18, 0.12, 0.3)
    P(G.creak(0.9, r), b('embank'), 0.07)
    # the map: pen scratches as the lines draw
    for kk in ('eightytwo', 'over', 'eleven', 'hundred', 'street'): P(scratch(r), b(kk), 0.14)
    # tunnel (1860s): echoey boom on "giant", drips, picks
    P(boom(r, 0.6), b('giant') + 0.05, 0.12)
    for i in range(6): P(drip(r, 900 + 200 * (i % 3)), b('he') + 0.3 + i * 0.45, 0.1, (i % 2 - 0.5) * 0.6)
    P(ting(r), b('case') + 0.1, 0.12)
    # still in use today: the flow + a flush-like gurgle on "good call", WHIFF's last pfft as it flees
    P(flowbed(b('all') - b('good'), r), b('good'), 0.1); P(gurgle(r), b('call'), 0.22); P(pfft(r, 0.6), b('use'), 0.2)
    return buf

if __name__ == "__main__":
    m, s = music(), sfx(); m /= np.abs(m).max() * 1.12; s /= np.abs(s).max() * 1.12; write_wav("music.wav", m[:, :N]); write_wav("sfx.wav", s[:, :N]); print("stems", m.shape, DUR)
