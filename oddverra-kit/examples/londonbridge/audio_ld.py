# [LD-audio] Stems for "London Bridge is in the Arizona desert". Beat frames come from ../web/ld_beats.js (work/beats.py).
# Music (all our own tunes): a twangy desert-pluck + glock hook, a pompous London oom-pah march with a fife line for the 1960s bridge
# (stops dead with a gavel on "sale"), a cool 1960s vibes-and-brushes swing for the deal, a chugging journey ostinato for the yard /
# Panama / truck, a hammering build groove for "dry land" / dig / flood, sneaky pizzicato for the myth (deflating tuba on "denied"), and a
# golden fanfare reprise of the hook motif for the 1971 reopening that hands straight back into frame 0.
# SFX: whooshes at every cut, desert breeze + lake lapping, Thames water + bus engine + horn, a stone-grind + bubbles for "sinking", banner
# unroll + gavel, pen scratch, a cash-register "ka-ching", a SOLD stamp thud, paint-brush strokes + stone clinks + hoist chain, ship horn,
# truck engine + honk, crane clanks + block thuds, digging rumble, a big splash + rushing water, a buzzer on MYTH, a boing "nope",
# crowd applause, cheers and firework pops.
import json, re
import numpy as np
from dsp import SR, ns, tt, rng, lp, hp, bp, pan, place, fades, write_wav, phase
import instruments as I
import sfx_gen as G
from audio import ting, gentle_whoosh, paper, bonk, boom, engine, honk, horn, scratch, buzzer
JS = open('../web/ld_beats.js').read()
Bt = json.loads(re.search(r'export const B = (\{.*?\});', JS).group(1)); NFR = int(re.search(r'export const NF = (\d+)', JS).group(1))
DUR = NFR / 30.0; N = ns(DUR); m2f = I.m2f
F = lambda fr: fr / 30.0
b = lambda k: F(Bt[k])
BPM = 60 / 116
CUTS = ['arizona', 'by', 'londons', 'reportedly', 'so', 'in68', 'american', 'paid', 'million', 'workers', 'shipped', 'and1', 'lake', 'they', 'then', 'and2', 'a', 'tower', 'he3', 'it3', 'y1971', 'and3']
STOPS = [(b('sale') + 0.05, b('in68') - 0.02), (b('denied') + 0.1, b('it3') - 0.05)]
def silent(t): return any(a <= t < c for a, c in STOPS)
SEC = [(0, 'hook'), (Bt['by'], 'london'), (Bt['in68'], 'swing'), (Bt['workers'], 'journey'), (Bt['they'], 'build'), (Bt['a'], 'sneak'), (Bt['it3'], 'gold')]
def sec(t):
    fr = t * 30; cur = None
    for a, n in SEC:
        if fr >= a: cur = n
    return cur
def kickd(vel, f0=58):
    t = tt(0.4); return fades(np.sin(phase(f0 * (1 + 1.4 * np.exp(-t / 0.03)))) * np.exp(-t / 0.14) * vel, 0.0, 0.03)

def music():
    buf = np.zeros((2, N)); r = rng(1968)
    D, G_, A7, Bm, Em = [50, 54, 57], [43, 47, 50], [45, 49, 52, 55], [47, 50, 54], [52, 55, 59]
    HOOK = [74, 78, 81, 78, 76, 74, 71, 74, 76, 78, 74, 69, 71, 74, 78, 81]   # our own "bridge" motif (rise, arch, fall)
    MARCH = [74, 74, 76, 78, 76, 74, 73, 71, 69, 71, 73, 74, 76, 74, 73, 74]
    t, k = 0.0, 0
    while t < DUR - 0.2:
        s = sec(t); bar = (k // 4) % 8; beat = k % 4; ch = [D, Bm, G_, A7][bar % 4]
        if s and not silent(t):
            if s in ('hook', 'gold'):
                g = 1.0 if s == 'hook' else 1.2
                if beat in (0, 2): place(buf, pan(I.pluck(m2f(ch[0] - 12), 0.22 * g, r, dur=0.45, bright=0.35, pos=0.3), -0.1), t)
                for e in range(2): place(buf, pan(I.pluck(m2f(ch[(beat + e) % len(ch)] + 12), 0.08 * g, r, dur=0.25, bright=0.75, pos=0.12), 0.25 if e else -0.25), t + e * BPM / 2)
                place(buf, pan(I.glock(m2f(HOOK[k % 16]), 0.06 * g, r, dur=0.7), 0.1), t)
                if s == 'gold':
                    place(buf, pan(kickd(0.24 if beat in (0, 2) else 0.1), 0), t)
                    if beat == 0: place(buf, I.pad([m2f(n + 12) for n in ch], BPM * 4, 0.05, r, att=0.3, rel=0.8, warm=1600), t); place(buf, pan(I.brass(m2f(ch[2] + 12), BPM * 1.5, 0.08, r, kind='horn'), 0.1), t)
                    if beat in (1, 3): place(buf, pan(I.snare(0.05, r, dur=0.14), 0.05), t)
            elif s == 'london':
                if beat in (0, 2): place(buf, pan(I.brass(m2f(ch[0] - 12), BPM * 0.5, 0.16, r, kind='tuba'), 0), t)
                if beat in (1, 3): place(buf, pan(I.brass(m2f(ch[1]), BPM * 0.3, 0.06, r, kind='horn'), 0.2), t); place(buf, pan(I.snare(0.05, r, dur=0.12), -0.05), t)
                place(buf, pan(I.fife(m2f(MARCH[k % 16] + 12), BPM * 0.9, 0.05, r), 0.15), t)
                if beat == 0: place(buf, pan(kickd(0.18), 0), t)
            elif s == 'swing':
                ch2 = [Em, A7, D, Bm][bar % 4]
                place(buf, pan(I.pluck(m2f([ch2[0] - 12, ch2[1] - 12, ch2[2] - 12, ch2[1] - 12][beat]), 0.17, r, dur=0.35, bright=0.3, pos=0.3), 0), t)
                place(buf, pan(I.brush(0.08, r, dur=0.2, swish=beat % 2 == 0), 0.2), t); place(buf, pan(I.brush(0.05, r, dur=0.12), 0.2), t + BPM * 0.66)
                if beat in (0, 2): place(buf, pan(I.vibes(m2f(ch2[(beat // 2) % len(ch2)] + 24), 0.06, r, dur=0.9), -0.2), t + BPM * 0.33)
            elif s == 'journey':
                nn = [D, D, G_, A7][bar % 4]
                for e in range(2): place(buf, pan(I.pluck(m2f(nn[0] - 12 + (7 if e else 0)), 0.15 if e == 0 else 0.09, r, dur=0.22, bright=0.4, pos=0.25), -0.1), t + e * BPM / 2)
                place(buf, pan(I.snare(0.03 if beat % 2 else 0.05, r, dur=0.1), 0.1), t + BPM / 2)
                if beat == 0: place(buf, I.pad([m2f(n + 12) for n in nn], BPM * 4, 0.04, r, att=0.4, rel=0.8, warm=1300), t)
                place(buf, pan(I.glock(m2f(HOOK[(k * 3) % 16]), 0.035, r, dur=0.4), 0.2), t)
            elif s == 'build':
                ch2 = [D, G_, A7, D][bar % 4]
                place(buf, pan(kickd(0.26 if beat in (0, 2) else 0.14), 0), t)
                if beat in (1, 3): place(buf, pan(I.snare(0.07, r, dur=0.16), 0.05), t)
                place(buf, pan(I.brass(m2f(ch2[0] - 12), BPM * 0.45, 0.12, r, kind='tuba'), 0), t)
                place(buf, pan(I.pluck(m2f(ch2[beat % len(ch2)] + 12), 0.08, r, dur=0.2, bright=0.7, pos=0.12), 0.3), t + BPM / 2)
            elif s == 'sneak':
                nn = [47, 50, 54, 53][k % 4]
                place(buf, pan(I.pluck(m2f(nn), 0.2 if beat % 2 == 0 else 0.12, r, dur=0.25, bright=0.35, pos=0.3), 0.15 if beat % 2 else -0.15), t)
                if beat == 0 and bar % 2 == 0: place(buf, I.pad([m2f(47), m2f(54), m2f(62)], BPM * 8, 0.05, r, att=0.6, rel=0.9, warm=900), t)
                if beat == 3: place(buf, pan(I.vibes(m2f(78 if bar % 2 else 77), 0.05, r, dur=0.8), -0.2), t)
        t += BPM; k += 1
    st = lambda notes, t0, gap=0.1, v=0.2, kind='horn': [place(buf, pan(I.brass(m2f(nn), 0.25 if i < len(notes) - 1 else 0.9, v, r, kind=kind), 0), t0 + i * gap) for i, nn in enumerate(notes)]
    st([62, 66, 69, 74], b('bridge'), 0.07, 0.12); place(buf, I.cymbal(0.05, r, dur=1.2), b('bridge'))                                           # LONDON BRIDGE
    place(buf, pan(I.timpani(m2f(38), 0.5, r), 0), b('desert')); place(buf, I.cymbal(0.09, r, dur=1.6), b('desert'))                               # ARIZONA DESERT
    st([62, 66, 69], b('y1831'), 0.08, 0.1)                                                                                                         # 1831
    place(buf, pan(I.brass(m2f(33), 1.1, 0.2, r, kind='tuba', fall=-7), 0), b('sinking'))                                                          # sinking (glug wah)
    st([62, 69, 74, 78], b('sale'), 0.06, 0.16); place(buf, pan(I.timpani(m2f(38), 0.5, r), 0), b('sale'))                                         # FOR SALE
    for i, nn in enumerate([81, 86, 90, 93]): place(buf, pan(I.glock(m2f(nn), 0.08, r, dur=1.0), 0), b('money') + i * 0.06)                      # $2.46 million (sparkle)
    st([66, 69, 74], b('million'), 0.07, 0.12)
    st([62, 66, 69, 74], b('panama'), 0.08, 0.1)                                                                                                    # Panama Canal
    st([69, 74, 78], b('havasu'), 0.08, 0.12)                                                                                                       # Lake Havasu City
    st([62, 66, 69, 74, 78], b('dry'), 0.07, 0.14); place(buf, I.cymbal(0.06, r, dur=1.2), b('dry'))                                               # DRY LAND
    place(buf, pan(I.timpani(m2f(38), 0.6, r), 0), b('flooded')); place(buf, I.cymbal(0.1, r, dur=2.0), b('flooded'))                             # FLOODED
    for i, nn in enumerate([86, 81, 78]): place(buf, pan(I.vibes(m2f(nn), 0.07, r, dur=1.0), 0), b('tower') + i * 0.1)                          # Tower Bridge?
    place(buf, pan(I.brass(m2f(34), 1.0, 0.2, r, kind='tuba', fall=-6), 0), b('denied') + 0.05)                                                  # denied (deflating wah)
    st([62, 66, 69, 74, 78], b('reopened'), 0.08, 0.18); place(buf, I.cymbal(0.12, r, dur=2.2), b('reopened'))                                     # REOPENED
    st([69, 74, 78, 81], b('y1971'), 0.07, 0.18); place(buf, pan(I.timpani(m2f(38), 0.6, r), 0), b('y1971'))                                      # 1971
    return buf

def gull(r):
    t = tt(0.5); f = 1500 + 500 * np.sin(np.pi * np.minimum(1, t / 0.4)); x = np.sin(phase(f)) * np.exp(-t / 0.2) * (0.6 + 0.4 * np.sin(2 * np.pi * 28 * t)); return fades(bp(x, 900, 4000) * 0.5, 0.01, 0.1)
def grind(dur, r):
    n = ns(dur); t = np.arange(n) / SR; x = bp(r.standard_normal(n), 120, 900) * (0.6 + 0.4 * np.sin(2 * np.pi * 7 * t)) + np.sin(phase(np.full(n, 46.0))) * 0.3; return fades(x * 0.6, 0.08, 0.2)
def kaching(r):
    t = tt(0.9); x = sum(np.sin(2 * np.pi * f * t) * np.exp(-t / d) * a for f, d, a in [(2640, 0.3, 0.4), (3960, 0.22, 0.25), (5280, 0.15, 0.15)]); m = ns(0.06); x[:m] += bp(r.standard_normal(m), 2000, 8000) * 0.5
    return fades(x * 0.7, 0.001, 0.1)
def boing(r):
    t = tt(0.5); f = 220 * (1 + 0.6 * np.exp(-t / 0.08)) * (1 + 0.08 * np.sin(2 * np.pi * 14 * t)); return fades(np.sin(phase(f)) * np.exp(-t / 0.18) * 0.7, 0.002, 0.08)

def sfx():
    buf = np.zeros((2, N)); r = rng(1971)
    def P(x, t, g=1.0, p=0.0):
        x = np.asarray(x, float); place(buf, (pan(x, p) if x.ndim == 1 else x) * g, t)
    for c in CUTS:
        if c in ('arizona', 'reportedly', 'american', 'million', 'lake', 'and2', 'and3'): P(gentle_whoosh(r, dur=0.35), b(c) - 0.12, 0.14)
        else: P(gentle_whoosh(r), b(c) - 0.25, 0.24)
    # desert hook: breeze, lapping, a gull, a sparkle on "bridge"
    P(G.breeze(b('by'), r, 0.5), 0, 0.05); P(G.water_bed(b('by'), r, 0.4), 0, 0.05); P(gull(r), 0.5, 0.08, 0.4); P(ting(r), b('bridge'), 0.06)
    P(G.whoosh(1.0, r, peak=0.5), b('arizona') - 0.1, 0.22)
    # Thames: river, bus engine pass + horn, stone grind + bubbles on "sinking", banner unroll + gavel on "sale"
    P(G.water_bed(b('in68') - b('by'), r, 0.6), b('by'), 0.07); P(engine(b('reportedly') - b('by'), r, 9.0), b('by'), 0.05, 0.2); P(honk(r), b('s60') + 0.4, 0.07, 0.3)
    P(grind(b('so') - b('sinking'), r), b('sinking') - 0.1, 0.16); P(G.bubbles(b('so') - b('sinking'), r, 9), b('sinking'), 0.1)
    for i in range(4): P(paper(r), b('put') + i * 0.09, 0.14, 0.1)
    P(bonk(r), b('sale'), 0.3); P(bonk(r), b('sale') + 0.16, 0.18)
    # office: pen scratch, ka-ching, SOLD stamp thud, a handshake pat of applause
    P(scratch(r), b('paid') + 0.1, 0.14); P(kaching(r), b('money'), 0.3); P(boom(r, 0.35, 0.9), b('million') + 0.07, 0.2); P(G.applause(1.0, r, 6), b('million') + 0.3, 0.05)
    # yard: brush strokes, stone clinks, hoist chain
    for i in range(6): P(I.brush(0.5, r, dur=0.25, swish=True), b('numbered') + i * 0.26, 0.12, -0.2)
    for i in range(4): P(G.clink(r, f0=900), b('every') + i * 0.2, 0.08, 0.3)
    P(G.chain_groan(1.2, r), b('workers'), 0.05)
    # canal: ship horn, water
    P(G.water_bed(b('and1') - b('shipped'), r, 0.7), b('shipped'), 0.07); P(horn(0.9, r), b('panama') - 0.2, 0.12)
    # truck: engine + honk, arrival ting
    P(engine(b('they') - b('and1'), r, 13.0), b('and1'), 0.07, -0.1); P(honk(r), b('havasu'), 0.1, 0.2); P(ting(r), b('city2'), 0.05)
    # build: crane clanks + block thuds, digging rumble, splash + rushing water
    for i, x in enumerate(['rebuilt', 'dry', 'land']): P(G.hammer_hit(r, 0.9), b(x) + 0.05, 0.14, (i - 1) * 0.3); P(boom(r, 0.3, 0.8), b(x) + 0.08, 0.12)
    P(G.rattle(b('and2') - b('dug'), r, density=40, heavy=True), b('dug'), 0.07)
    P(G.splash_big(r), b('flooded'), 0.3); P(G.water_bed(b('a') - b('and2') + 0.2, r, 1.0, 1.6), b('and2'), 0.12); P(G.whoosh(0.8, r, peak=0.4), b('flooded') - 0.3, 0.2)
    # myth: crickets at dusk, a thought plink, MYTH buzzer, "nope" boing
    P(G.crickets(b('it3') - b('a'), r), b('a'), 0.03); P(ting(r, 1760), b('thought'), 0.05)
    P(buzzer(r, 0.45), b('tower_e') - 0.1, 0.12); P(boing(r), b('denied') + 0.1, 0.22)
    # reopening: applause, cheers, firework pops; then a shimmer back into frame 0
    P(G.applause(b('and3') - b('it3') + 0.4, r, 30), b('it3'), 0.1)
    for i in range(3): P(G.hurrah(r, 200 + 40 * i, 1.0), b('reopened') + 0.2 + i * 0.5, 0.06, (i - 1) * 0.4)
    for i, t0 in enumerate([b('reopened') + 0.15, b('reopened') + 0.5, b('october'), b('y1971'), b('y1971') + 0.4, b('y1971') + 0.8]): P(G.whoosh(0.3, r, peak=0.2), t0 - 0.3, 0.05); P(boom(r, 0.3, 0.7), t0, 0.07, (i % 3 - 1) * 0.4)
    P(G.breeze(DUR - b('and3'), r, 0.5), b('and3'), 0.05); P(G.whoosh(0.7, r, peak=0.6), DUR - 0.6, 0.16)
    return buf

if __name__ == "__main__":
    m, s = music(), sfx(); m /= np.abs(m).max() * 1.12; s /= np.abs(s).max() * 1.12; write_wav("music.wav", m[:, :N]); write_wav("sfx.wav", s[:, :N]); print("stems", m.shape, DUR)
