# [FA-audio] Stems for "Fanta was invented because Coca-Cola syrup couldn't get into wartime Germany". Beat frames come from ../web/fa_beats.js.
# Music (all original): a fizzy pizzicato + glock hook, tense low pizzicato for the dock / embargo, a bouncy business swing for the plant,
# a sparse music box for "no syrup", a curious tinkering pizzicato for the lab, a hopeful vibes build for the naming, a fanfare for FANTA!,
# a quick Italian-flavoured run for 1955, and the hook reprise (loop). SFX: soda fizz and cap pops, harbour water, the barrier clank, the
# EMBARGO stamp thud, clock ticks, bottle clinks, gauge creak, the whey pour, cider-press creak, chalk, orange thumps, whooshes at every cut.
import json, re
import numpy as np
from dsp import SR, ns, tt, rng, lp, hp, bp, pan, place, fades, write_wav, phase
import instruments as I
import sfx_gen as G
from audio import ting, gentle_whoosh, paper, bonk, boom, chalk
JS = open('../web/fa_beats.js').read()
Bt = json.loads(re.search(r'export const B = (\{.*?\});', JS).group(1)); NFR = int(re.search(r'export const NF = (\d+)', JS).group(1))
DUR = NFR / 30.0; N = ns(DUR); m2f = I.m2f
F = lambda fr: fr / 30.0
b = lambda k: F(Bt[k])
BPM = 60 / 118
CUTS = ['couldnt', 'max', 'business', 'then', 'cut', 'no', 'no2', 'so', 'whey', 'apple', 'fibre', 'he2', 'in', 'salesman', 'fanta2', 'after', 'cocacola', 'then2', 'fanta3', 'made', 'so2', 'one']
STOPS = [(b('coke2') + 0.05, b('so') - 0.08), (b('fanta2') - 0.25, b('fanta2') + 0.05)]
def silent(t): return any(a <= t < c for a, c in STOPS)
SEC = [(0, 'hook'), (Bt['couldnt'], 'tense'), (Bt['max'], 'biz'), (Bt['then'], 'tense'), (Bt['no'], 'empty'), (Bt['so'], 'tinker'), (Bt['he2'], 'idea'), (Bt['fanta2'], 'fanfare'),
       (Bt['after'], 'biz'), (Bt['then2'], 'tarant'), (Bt['so2'], 'hook')]
def sec(t):
    fr = t * 30; cur = None
    for a, n in SEC:
        if fr >= a: cur = n
    return cur
def kickd(vel, f0=58):
    t = tt(0.4); return fades(np.sin(phase(f0 * (1 + 1.4 * np.exp(-t / 0.03)))) * np.exp(-t / 0.14) * vel, 0.0, 0.03)

def music():
    buf = np.zeros((2, N)); r = rng(1940)
    C, F_, G7, Am, Dm, E7 = [48, 52, 55], [53, 57, 60], [43, 47, 50, 53], [57, 60, 64], [50, 53, 57], [52, 56, 59, 62]
    MEL = [72, 79, 76, 79, 74, 77, 76, 72, 71, 74, 79, 74, 76, 72, 67, 72]   # our own fizzy little tune
    TAR = [76, 77, 79, 77, 76, 74, 72, 74, 76, 72, 69, 72, 74, 71, 67, 71]   # quick Italian-flavoured run (original)
    t, k = 0.0, 0
    while t < DUR - 0.2:
        s = sec(t); bar = (k // 4) % 8; beat = k % 4; ch = [C, Am, F_, G7][bar % 4]
        if s and not silent(t):
            if s == 'hook':
                if beat in (0, 2): place(buf, pan(I.pluck(m2f(ch[0] - 12), 0.2, r, dur=0.3, bright=0.4, pos=0.25), -0.1), t)
                place(buf, pan(I.pluck(m2f(ch[beat % 3] + 12), 0.08, r, dur=0.2, bright=0.6, pos=0.15), 0.2), t + BPM / 2)
                place(buf, pan(I.glock(m2f(MEL[k % 16]), 0.05, r, dur=0.6), 0.1), t)
                if beat == 0: place(buf, I.pad([m2f(n + 12) for n in ch], BPM * 4, 0.035, r, att=0.3, rel=0.8, warm=1500), t)
            elif s == 'tense':
                nn = [45, 46, 45, 43][k % 4]
                place(buf, pan(I.pluck(m2f(nn), 0.2 if beat % 2 == 0 else 0.12, r, dur=0.25, bright=0.35, pos=0.3), 0.15 if beat % 2 else -0.15), t)
                if beat == 0 and bar % 2 == 0: place(buf, I.pad([m2f(45), m2f(51), m2f(57)], BPM * 8, 0.06, r, att=0.6, rel=0.9, warm=800), t)
                if beat == 2: place(buf, pan(kickd(0.16, 50), 0), t)
            elif s == 'biz':
                ch2 = [C, Am, Dm, G7, C, E7, Am, G7][bar]
                place(buf, pan(kickd(0.22 if beat in (0, 2) else 0.1), 0), t)
                if beat in (0, 2): place(buf, pan(I.brass(m2f(ch2[0] - 12), BPM * 0.5, 0.12, r, kind='tuba'), 0), t)
                if beat in (1, 3): place(buf, pan(I.snare(0.05, r, dur=0.15), 0.05), t)
                for e in range(2): place(buf, pan(I.pluck(m2f(ch2[(beat + e) % len(ch2)] + 12), 0.08, r, dur=0.2, bright=0.7, pos=0.12), 0.3), t + e * BPM / 2)
                place(buf, pan(I.glock(m2f(MEL[(k * 3) % 16]), 0.04, r, dur=0.4), -0.15), t + BPM / 2)
            elif s == 'empty':
                if beat == 0: place(buf, I.pad([m2f(n) for n in ([57, 60, 64] if bar % 2 == 0 else [53, 57, 60])], BPM * 4, 0.05, r, att=0.5, rel=1.0, warm=800), t)
                if beat in (0, 2): place(buf, pan(I.musicbox(m2f([76, 74, 72, 71][k // 2 % 4]), 0.06, r, dur=1.2), 0.1), t)
            elif s == 'tinker':
                place(buf, pan(I.pluck(m2f([60, 64, 67, 64, 62, 65, 69, 65][k % 8]), 0.1, r, dur=0.2, bright=0.6, pos=0.15), 0.25 if beat % 2 else -0.25), t)
                if beat in (0, 2): place(buf, pan(I.pluck(m2f(ch[0] - 12), 0.15, r, dur=0.4, bright=0.4, pos=0.2), 0), t)
                if beat == 1: place(buf, pan(I.vibes(m2f(MEL[k % 16]), 0.045, r, dur=0.8), -0.1), t)
            elif s == 'idea':
                if beat == 0: place(buf, I.pad([m2f(n + 12) for n in ch], BPM * 4, 0.06, r, att=0.4, rel=0.8, warm=1400), t)
                place(buf, pan(I.vibes(m2f(ch[beat % len(ch)] + 24), 0.05, r, dur=0.8), -0.15), t)
                if beat in (0, 2): place(buf, pan(I.pluck(m2f(ch[0] - 12), 0.14, r, dur=0.5, bright=0.4, pos=0.2), 0), t)
            elif s == 'fanfare':
                if beat == 0: place(buf, I.pad([m2f(n + 12) for n in ch], BPM * 4, 0.05, r, att=0.3, rel=0.8, warm=1600), t)
                if beat in (0, 2): place(buf, pan(I.pluck(m2f(ch[0] - 12), 0.16, r, dur=0.4, bright=0.5, pos=0.2), 0), t)
                place(buf, pan(I.glock(m2f(MEL[(k * 2) % 16]), 0.06, r, dur=0.6), 0.15), t)
            elif s == 'tarant':
                ch2 = [Am, Am, Dm, E7][bar % 4]
                for e in range(3): place(buf, pan(I.pluck(m2f(TAR[(k * 3 + e) % 16]), 0.07, r, dur=0.15, bright=0.85, pos=0.08), 0.25), t + e * BPM / 3)
                if beat in (0, 2): place(buf, pan(I.pluck(m2f(ch2[0] - 12), 0.16, r, dur=0.3, bright=0.4, pos=0.2), 0), t); place(buf, pan(kickd(0.16), 0), t)
                if beat in (1, 3): place(buf, pan(I.pluck(m2f(ch2[1]), 0.08, r, dur=0.2, bright=0.6, pos=0.15), -0.25), t); place(buf, pan(I.brush(0.08, r), 0.1), t)
        t += BPM; k += 1
    st = lambda notes, t0, gap=0.1, v=0.2, kind='horn': [place(buf, pan(I.brass(m2f(nn), 0.25 if i < len(notes) - 1 else 0.9, v, r, kind=kind), 0), t0 + i * gap) for i, nn in enumerate(notes)]
    place(buf, pan(I.timpani(m2f(31), 0.4, r), 0), b('germany')); place(buf, I.cymbal(0.05, r, dur=1.0), b('germany'))              # wartime Germany
    st([60, 64, 67], b('keith'), 0.08, 0.12)                                                                                          # Max Keith
    place(buf, pan(I.timpani(m2f(29), 0.6, r), 0), b('embargo')); place(buf, pan(I.brass(m2f(34), 0.9, 0.18, r, kind='tuba', fall=-4), 0), b('embargo'))  # EMBARGO
    place(buf, pan(I.brass(m2f(36), 1.0, 0.2, r, kind='tuba', fall=-6), 0), b('coke2'))                                             # no Coke (deflating wah)
    st([60, 67, 72], b('leftovers'), 0.07, 0.14); place(buf, I.cymbal(0.06, r, dur=1.2), b('leftovers'))                            # leftovers!
    for i, nn in enumerate([76, 79, 84]): place(buf, pan(I.glock(m2f(nn), 0.08, r, dur=0.9), 0), b('whey') + i * 0.07)              # whey
    for i, nn in enumerate([72, 76, 79]): place(buf, pan(I.glock(m2f(nn), 0.08, r, dur=0.9), 0), b('pomace') + i * 0.07)            # pomace
    for i, nn in enumerate([72, 76, 79, 84]): place(buf, pan(I.vibes(m2f(nn), 0.08, r, dur=1.2), 0), b('imagination') + i * 0.08)  # imagination
    for i, nn in enumerate([79, 84, 88]): place(buf, pan(I.glock(m2f(nn), 0.08, r, dur=1.0), 0), b('fantasie') + i * 0.07)         # Fantasie
    st([67, 72, 76, 79, 84], b('fanta2'), 0.07, 0.2); place(buf, I.cymbal(0.12, r, dur=2.2), b('fanta2')); place(buf, pan(I.timpani(m2f(36), 0.6, r), 0), b('fanta2'))  # FANTA!
    st([60, 64, 67, 72], b('back'), 0.07, 0.14)                                                                                       # plant back
    st([69, 73, 76, 81], b('y1955'), 0.08, 0.16); place(buf, I.cymbal(0.08, r, dur=1.6), b('y1955'))                               # 1955
    for i, nn in enumerate([81, 84, 88]): place(buf, pan(I.glock(m2f(nn), 0.08, r, dur=0.9), 0), b('oranges') + i * 0.07)          # oranges
    for i, nn in enumerate([72, 76, 79, 84]): place(buf, pan(I.vibes(m2f(nn), 0.07, r, dur=1.2), 0), b('fact') + i * 0.07)        # one fact: (loops into the hook)
    return buf

# ---- the signature: hook-and-loop RRRIP (thousands of tiny hooks letting go) and the burr "thwip" stick
def rip(r, dur=0.55, vel=1.0, tear=1.0):
    n = ns(dur); t = np.arange(n) / SR; x = np.zeros(n)
    rate = 900 + 1400 * tear * np.sin(np.pi * np.minimum(1, t / dur)) ** 0.6           # clicks per second swell
    ph = np.cumsum(rate / SR); idx = np.nonzero(np.diff(np.floor(ph + r.random(n) * 0.35)) > 0)[0]
    for i in idx:
        L = int(0.0016 * SR); a = 0.4 + 0.6 * r.random()
        if i + L < n: x[i:i + L] += a * r.standard_normal(L) * np.exp(-np.arange(L) / (0.0004 * SR))
    env = np.minimum(1, t / 0.03) * np.exp(-np.maximum(0, t - dur * 0.75) / 0.05)
    x = bp(x * env, 900, 7000) + 0.25 * bp(r.standard_normal(n), 2000, 5000) * env
    x /= np.abs(x).max() + 1e-9; out = np.stack([x, np.roll(x, int(0.004 * SR))]); return fades(out * vel, 0.002, 0.04)
def thwip(r, vel=1.0):
    t = tt(0.16); x = np.sin(phase(1800 * np.exp(-t / 0.03) + 300)) * np.exp(-t / 0.035) * 0.6 + bp(r.standard_normal(len(t)), 2000, 6000) * np.exp(-t / 0.012) * 0.5
    return fades(x * vel, 0.0005, 0.03)
def boing(r):
    t = tt(0.5); f = 220 * (1 + 0.6 * np.exp(-t / 0.08)) * (1 + 0.08 * np.sin(2 * np.pi * 14 * t)); return fades(np.sin(phase(f)) * np.exp(-t / 0.18) * 0.7, 0.002, 0.08)
def tick(r, hi=True):
    t = tt(0.08); x = bp(r.standard_normal(len(t)), 2500 if hi else 1600, 7000) * np.exp(-t / 0.006) + np.sin(2 * np.pi * (1900 if hi else 1400) * t) * np.exp(-t / 0.012) * 0.4; return fades(x * 0.6, 0.0005, 0.02)
def clack(r):
    t = tt(0.15); x = bp(r.standard_normal(len(t)), 500, 2500) * np.exp(-t / 0.01) + np.sin(2 * np.pi * 220 * t) * np.exp(-t / 0.03) * 0.5; return fades(x * 0.7, 0.0005, 0.03)
def snip(r):
    t = tt(0.12); x = bp(r.standard_normal(len(t)), 3000, 9000) * (np.exp(-t / 0.006) + 0.7 * np.exp(-((t - 0.04) / 0.005) ** 2)); return fades(x * 0.7, 0.0005, 0.02)
def buzz(dur, r):
    t = tt(dur); x = (np.sign(np.sin(2 * np.pi * 100 * t)) * 0.3 + np.sin(2 * np.pi * 200 * t) * 0.3) * (0.8 + 0.2 * np.sin(2 * np.pi * 3 * t)); return fades(lp(x, 1200) * 0.4, 0.15, 0.2)
def beep(r, f=2500, dur=0.25):
    t = tt(dur); return fades(np.sin(2 * np.pi * f * t) * 0.4, 0.005, 0.02)
def pop(r, big=1.0):
    t = tt(0.6); x = np.sin(phase(70 * (1 + 2 * np.exp(-t / 0.02)))) * np.exp(-t / 0.12) * 0.5 * big + bp(r.standard_normal(len(t)), 1500, 8000) * np.exp(-t / 0.02) * 0.8; return fades(x, 0.001, 0.1)
def hiss(dur, r, level=1.0):
    n = ns(dur); out = np.stack([hp(r.standard_normal(n), 3000), hp(r.standard_normal(n), 3000)]) * 0.15 * level; return fades(out, 0.3, 0.3)
def hum(dur, r, f0=55):
    t = tt(dur); x = np.sin(2 * np.pi * f0 * t) * 0.4 + np.sin(2 * np.pi * f0 * 2.01 * t) * 0.2 + lp(r.standard_normal(len(t)), 200) * 0.3; return fades(x * 0.5, 0.4, 0.4)
def cowbell(r, f=520):
    t = tt(1.2); x = (np.sin(2 * np.pi * f * t) + 0.6 * np.sin(2 * np.pi * f * 1.48 * t) + 0.3 * np.sin(2 * np.pi * f * 2.1 * t)) * np.exp(-t / 0.35); return fades(x * 0.4, 0.002, 0.2)



def fizz(dur, r, level=1.0):
    return G.bubbles(dur, r, 60 * level, f_lo=1800, f_hi=7000, tau=(0.002, 0.008), rise=(6, 18))
def capPop(r):
    t = tt(0.25); x = np.sin(phase(900 * np.exp(-t / 0.02) + 300)) * np.exp(-t / 0.03) * 0.5 + bp(r.standard_normal(len(t)), 2000, 9000) * np.exp(-t / 0.01); return fades(x * 0.8, 0.0005, 0.05)
def thud(r, vel=1.0):
    t = tt(0.35); x = np.sin(phase(90 * (1 + 1.2 * np.exp(-t / 0.02)))) * np.exp(-t / 0.08) + bp(r.standard_normal(len(t)), 300, 2500) * np.exp(-t / 0.015) * 0.6; return fades(x * vel, 0.0005, 0.05)

def sfx():
    buf = np.zeros((2, N)); r = rng(1955)
    def P(x, t, g=1.0, p=0.0):
        x = np.asarray(x, float); place(buf, (pan(x, p) if x.ndim == 1 else x) * g, t)
    for c in CUTS:
        if c in ('no2', 'cut', 'whey', 'cocacola', 'made'): P(gentle_whoosh(r, dur=0.4), b(c) - 0.15, 0.18)
        else: P(gentle_whoosh(r), b(c) - 0.25, 0.24)
    # hook: soda fizz bed + a cap pop at the top, little glass clinks
    P(fizz(b('couldnt') + 0.2, r), 0, 0.12); P(capPop(r), F(2), 0.4); P(G.clink(r, f0=3200), b('invented'), 0.12); P(G.clink(r, f0=2600), b('syrup'), 0.1)
    # dock: harbour water, the boom barrier clanks down, Fizzy boings off it; the EMBARGO stamp thud
    P(G.water_bed(b('max') - b('couldnt'), r, close=0.5), b('couldnt'), 0.07); P(G.water_bed(b('no') - b('then'), r, close=0.5), b('then'), 0.07)
    P(G.clink(r, f0=900), b('couldnt') + 0.3, 0.22); P(boing(r), b('germany'), 0.3)
    P(boom(r, 0.5), b('embargo'), 0.3); P(thud(r), b('embargo') + 0.07, 0.4); P(paper(r), b('embargo') + 0.1, 0.25)
    P(paper(r), b('cut') + 0.05, 0.2)
    # office: clock ticks; bottling hall: bottle clinks on the belt
    k = 0
    while b('max') + k * 0.5 < b('business'): P(tick(r, k % 2 == 0), b('max') + k * 0.5, 0.1, 0.3); k += 1
    for i in range(int((b('then') - b('business')) / 0.18)): P(G.clink(r, f0=2400 + 300 * (i % 3)), b('business') + 0.05 + i * 0.18, 0.08, (i % 3 - 1) * 0.4)
    # no syrup: gauge needle creak, a low idle hum, a sad bubble deflates
    P(G.creak(0.6, r, rate0=60, rate1=30), b('no') + 0.1, 0.12); P(hum(b('so') - b('no'), r, 48), b('no'), 0.06)
    P(G.bubbles(0.5, r, 20, f_lo=300, f_hi=900), b('coke2') + 0.15, 0.12)
    # lab: glass clinks, sparkle on leftovers, the whey pour, the cider-press creak + squish
    for i in range(3): P(G.clink(r, f0=2800 + 400 * i), b('so') + 0.3 + i * 0.35, 0.1, 0.2)
    for i, nn in enumerate([88, 91, 96]): P(ting(r, 440 * 2 ** ((nn - 69) / 12)), b('leftovers') + 0.1 + i * 0.08, 0.06)
    P(G.bubbles(b('apple') - b('whey'), r, 40, f_lo=400, f_hi=1600), b('whey'), 0.1)
    P(G.creak(1.0, r, rate0=40, rate1=90), b('apple') + 0.1, 0.12); P(G.bubbles(0.5, r, 50, f_lo=200, f_hi=900), b('pomace'), 0.14)
    # naming: chalk, a murmur, the big FANTA! pop
    for x in ('told', 'in'): P(chalk(r, 0.4), b(x) + 0.1, 0.1)
    P(chalk(r, 0.7), b('fantasie') - 0.1, 0.14); P(chalk(r, 0.4), b('fanta2') + 0.2, 0.12)
    P(G.babble(b('fanta2') - b('salesman') - 0.3, r, 200, 1.0), b('salesman'), 0.03)
    P(capPop(r), b('fanta2'), 0.4); P(fizz(1.0, r), b('fanta2') + 0.05, 0.16)
    # after the war: the belt rolls again
    for i in range(int((b('then2') - b('after')) / 0.2)): P(G.clink(r, f0=2400 + 300 * (i % 3)), b('after') + 0.1 + i * 0.2, 0.08, (i % 3 - 1) * 0.4)
    # Italy: birds, breeze, oranges thump into the crate, bottles clink
    P(G.bird_chirps(b('so2') - b('then2'), r, 0.6), b('then2'), 0.06); P(G.breeze(b('so2') - b('then2'), r, 0.4), b('then2'), 0.04)
    for i in range(6): P(thud(r, 0.6), b('y1955') + 0.25 + i * 0.28, 0.12, (i % 3 - 1) * 0.3)
    for i in range(3): P(G.clink(r, f0=3000 + 200 * i), b('oranges') + 0.1 + i * 0.12, 0.12)
    # payoff: the fizz bed returns and loops into the hook
    P(fizz(DUR - b('so2'), r), b('so2'), 0.12); P(G.clink(r, f0=3200), b('fact'), 0.12)
    return buf

if __name__ == "__main__":
    m, s = music(), sfx(); m /= np.abs(m).max() * 1.12; s /= np.abs(s).max() * 1.12; write_wav("music.wav", m[:, :N]); write_wav("sfx.wav", s[:, :N]); print("stems", m.shape, DUR)
