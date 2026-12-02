# [TW-audio] Stems for "Tug-of-war was an Olympic sport". Beat frames come from ../web/tw_beats.js (work/beats.py).
# Music (our own tunes): an Edwardian brass-band march (tuba oom-pah, snare, a cornet-ish horn tune + fife) for the hook / 1908 London,
# a light plucked musette for Paris 1900, a snare-roll tension bed for "the wildest pull", a comic tuba fall when America loses the first
# pull, a sneaky pizzicato for the boot protest (stops dead on "rejected"), a full fanfare for the gold, a soft music-box dusk for
# "it was dropped", then the march pick-up again so the loop lands back on frame 0.
# SFX: whooshes at every cut, crowd murmur + applause, rope creak under strain, grunts, heavy boot thuds, a referee whistle, stamp thuds,
# a rope slap on the grass, cheers.
import json, re
import numpy as np
from dsp import SR, ns, tt, rng, lp, hp, bp, pan, place, fades, write_wav, phase
import instruments as I
import sfx_gen as G
from audio import ting, gentle_whoosh, paper, bonk, boom
JS = open('../web/tw_beats.js').read()
Bt = json.loads(re.search(r'export const B = (\{.*?\});', JS).group(1)); NFR = int(re.search(r'export const NF = (\d+)', JS).group(1))
DUR = NFR / 30.0; N = ns(DUR); m2f = I.m2f
F = lambda fr: fr / 30.0
b = lambda k: F(Bt[k])
BPM = 60 / 120
CUTS = ['real', 'from', 'teams', 'first', 'were', 'swedes', 'teams2', 'police', 'at', 'police2', 'wildest', 'liverpool', 'against', 'liverpool2',
        'americans', 'reportedly', 'barely', 'protest', 'and', 'then', 'beat', 'after', 'so']
STOPS = [(b('rejected') - 0.05, b('rejected') + 0.45)]
def silent(t): return any(a <= t < c for a, c in STOPS)
SEC = [(0, 'march'), (Bt['first'], 'musette'), (Bt['teams2'], 'march'), (Bt['wildest'], 'tense'), (Bt['liverpool2'], 'march'), (Bt['americans'], 'sneak'),
       (Bt['and'], 'march'), (Bt['then'], 'tense'), (Bt['beat'], 'fanfare'), (Bt['after'], 'dusk'), (Bt['so'], 'march')]
def sec(t):
    fr = t * 30; cur = None
    for a, n in SEC:
        if fr >= a: cur = n
    return cur
def kickd(vel, f0=58):
    t = tt(0.4); return fades(np.sin(phase(f0 * (1 + 1.4 * np.exp(-t / 0.03)))) * np.exp(-t / 0.14) * vel, 0.0, 0.03)

def music():
    buf = np.zeros((2, N)); r = rng(1908)
    Bb, Eb, F7, Gm, Cm = [46, 50, 53], [51, 55, 58], [41, 45, 48, 51], [43, 46, 50], [48, 51, 55]
    TUNE = [70, 70, 74, 77, 77, 74, 70, 72, 74, 75, 74, 72, 70, 69, 70, 65]   # our own march tune (Bb)
    MUS = [77, 79, 77, 74, 75, 74, 72, 70, 72, 74, 75, 77, 79, 77, 74, 72]
    t, k = 0.0, 0
    while t < DUR - 0.2:
        s = sec(t); bar = (k // 4) % 8; beat = k % 4; ch = [Bb, Eb, F7, Bb, Gm, Cm, F7, Bb][bar]
        if s and not silent(t):
            if s == 'march':
                if beat in (0, 2): place(buf, pan(I.brass(m2f(ch[0] - 12 if beat == 0 else ch[2] - 24), BPM * 0.5, 0.16, r, kind='tuba'), 0), t)
                if beat in (1, 3): place(buf, pan(I.pluck(m2f(ch[1] + 12), 0.08, r, dur=0.18, bright=0.7, pos=0.12), 0.25), t); place(buf, pan(I.brass(m2f(ch[2] + 12), BPM * 0.35, 0.05, r, kind='horn'), -0.25), t)
                place(buf, pan(I.snare(0.05 if beat % 2 else 0.035, r, dur=0.14), 0.05), t); place(buf, pan(I.snare(0.025, r, dur=0.1), 0.05), t + BPM * 0.75)
                place(buf, pan(I.brass(m2f(TUNE[k % 16]), BPM * 0.9, 0.08, r, kind='horn'), 0.1), t)
                if beat == 0: place(buf, pan(kickd(0.22), 0), t)
            elif s == 'musette':
                if beat == 0: place(buf, pan(I.pluck(m2f(ch[0] - 12), 0.16, r, dur=0.5, bright=0.4, pos=0.2), 0), t)
                if beat in (1, 2, 3): place(buf, pan(I.pluck(m2f(ch[beat % 3] + 12), 0.07, r, dur=0.25, bright=0.6, pos=0.15), -0.2), t)
                place(buf, pan(I.musicbox(m2f(MUS[k % 16]), 0.08, r, dur=0.8), 0.15), t); place(buf, pan(I.glock(m2f(MUS[(k + 3) % 16] + 12), 0.025, r, dur=0.4), -0.1), t + BPM / 2)
                if beat == 0 and bar % 2 == 0: place(buf, I.pad([m2f(n + 12) for n in ch], BPM * 8, 0.04, r, att=0.5, rel=0.9, warm=1300), t)
            elif s == 'tense':
                if beat == 0: place(buf, I.pad([m2f(n) for n in [46, 49, 53, 56]], BPM * 4, 0.06, r, att=0.4, rel=0.8, warm=1000), t)
                place(buf, pan(I.pluck(m2f(34), 0.18, r, dur=0.3, bright=0.3, pos=0.3), 0), t); place(buf, pan(kickd(0.2), 0), t)
            elif s == 'sneak':
                nn = [46, 49, 53, 52][k % 4]
                place(buf, pan(I.pluck(m2f(nn), 0.2 if beat % 2 == 0 else 0.12, r, dur=0.25, bright=0.35, pos=0.3), 0.15 if beat % 2 else -0.15), t)
                if beat == 3: place(buf, pan(I.vibes(m2f(77 if bar % 2 else 76), 0.05, r, dur=0.8), -0.2), t)
                if beat == 0 and bar % 2 == 0: place(buf, I.pad([m2f(46), m2f(53), m2f(61)], BPM * 8, 0.04, r, att=0.6, rel=0.9, warm=900), t)
            elif s == 'fanfare':
                if beat == 0: place(buf, I.pad([m2f(n + 12) for n in Bb], BPM * 4, 0.06, r, att=0.2, rel=0.8, warm=1600), t)
                if beat in (0, 2): place(buf, pan(I.brass(m2f(46 - 12), BPM * 0.5, 0.18, r, kind='tuba'), 0), t)
                place(buf, pan(I.brass(m2f([70, 74, 77, 82][beat]), BPM * 0.9, 0.09, r, kind='horn'), 0.1), t); place(buf, pan(I.snare(0.05, r, dur=0.14), 0.05), t)
            elif s == 'dusk':
                if beat == 0: place(buf, I.pad([m2f(n + 12) for n in ([46, 50, 53, 57] if bar % 2 == 0 else [43, 46, 50, 53])], BPM * 4, 0.05, r, att=0.7, rel=1.2, warm=900), t)
                if beat in (0, 2): place(buf, pan(I.musicbox(m2f(TUNE[(k // 2) % 16] + 12), 0.07, r, dur=1.4), 0.1 if beat else -0.1), t)
        t += BPM; k += 1
    st = lambda notes, t0, gap=0.1, v=0.2, kind='horn': [place(buf, pan(I.brass(m2f(nn), 0.25 if i < len(notes) - 1 else 0.9, v, r, kind=kind), 0), t0 + i * gap) for i, nn in enumerate(notes)]
    place(buf, pan(I.timpani(m2f(34), 0.4, r), 0), b('sport')); place(buf, I.cymbal(0.05, r, dur=1.2), b('sport'))                       # Olympic sport
    for i, nn in enumerate([82, 86, 89]): place(buf, pan(I.glock(m2f(nn), 0.09, r, dur=1.0), 0), b('real2') + i * 0.07)                 # for real (medal sparkle)
    st([58, 62, 65], b('n1900'), 0.07, 0.1); st([62, 65, 70], b('n1920'), 0.07, 0.12)                                                    # 1900 / 1920
    st([65, 70, 74, 77], b('gold'), 0.07, 0.13)                                                                                          # for gold
    for i, nn in enumerate([77, 81, 84]): place(buf, pan(I.glock(m2f(nn), 0.07, r, dur=0.8), 0), b('paris') + i * 0.07)                # Paris
    st([62, 65, 70], b('n1908'), 0.07, 0.12)                                                                                             # 1908
    for i, kk in enumerate(['all', 'three', 'medals']): place(buf, pan(I.glock(m2f([82, 86, 89][i]), 0.09, r, dur=1.0), 0), b(kk))      # medals ding
    place(buf, I.cymbal(0.06, r, dur=1.4), b('medals'))
    place(buf, pan(I.timpani(m2f(34), 0.5, r), 0), b('pull')); place(buf, pan(I.timpani(m2f(41), 0.4, r), 0), b('america'))
    place(buf, pan(I.brass(m2f(34), 1.0, 0.2, r, kind='tuba', fall=-6), 0), b('fast') + 0.1)                                             # America loses (wah)
    st([65, 70, 74, 77, 82], b('gold2'), 0.08, 0.2); place(buf, I.cymbal(0.12, r, dur=2.2), b('gold2')); place(buf, pan(I.timpani(m2f(34), 0.6, r), 0), b('gold2'))  # GOLD
    place(buf, pan(I.brass(m2f(39), 1.2, 0.14, r, kind='tuba', fall=-5), 0), b('dropped'))                                               # dropped (soft wah)
    return buf

def whistle_blow(r, dur=0.5):
    t = tt(dur); f = 2900 + 120 * np.sign(np.sin(2 * np.pi * 34 * t)); x = np.sin(phase(f)) * 0.5 + bp(r.standard_normal(len(t)), 2400, 4200) * 0.25
    return fades(x * (0.6 + 0.4 * np.minimum(1, t / 0.05)), 0.01, 0.06)
def thud(r, big=1.0):
    t = tt(0.4); x = np.sin(phase(62 * (1 + 0.6 * np.exp(-t / 0.02)))) * np.exp(-t / 0.09) * big + lp(r.standard_normal(len(t)), 900) * np.exp(-t / 0.02) * 0.5; return fades(x * 0.8, 0.0005, 0.05)
def rope_slap(r):
    t = tt(0.35); x = bp(r.standard_normal(len(t)), 300, 2500) * np.exp(-t / 0.03) + np.sin(phase(90 * (1 + np.exp(-t / 0.02)))) * np.exp(-t / 0.08) * 0.6; return fades(x * 0.7, 0.0005, 0.05)

def sfx():
    buf = np.zeros((2, N)); r = rng(1920)
    def P(x, t, g=1.0, p=0.0):
        x = np.asarray(x, float); place(buf, (pan(x, p) if x.ndim == 1 else x) * g, t)
    for c in CUTS: P(gentle_whoosh(r, dur=0.4), b(c) - 0.18, 0.2)
    # stadium crowd bed (murmur + bursts of applause), Paris park birds
    P(G.babble(b('first'), r, 200, 1.0), 0, 0.03); P(G.babble(b('after') - b('teams2'), r, 200, 1.0), b('teams2'), 0.03)
    P(G.bird_chirps(b('teams2') - b('first'), r, 0.5), b('first'), 0.05); P(G.breeze(b('teams2') - b('first'), r, 0.4), b('first'), 0.04)
    P(G.babble(DUR - b('so'), r, 200, 1.0), b('so'), 0.03)
    # rope strain: creaks under every pull, grunts
    for t0, t1 in [(0, b('real')), (b('from'), b('first')), (b('were'), b('teams2')), (b('wildest'), b('americans')), (b('then'), b('after'))]:
        k = t0
        while k < t1 - 0.3: P(G.creak(0.5, r, 90, 150, scale=0.8), k, 0.08, -0.2 + 0.4 * r.random()); k += 0.7
    for i, t0 in enumerate([0.3, b('sport'), b('pulled'), b('mixed'), b('pull'), b('fast') - 0.2, b('city'), b('beat')]): P(G.oof(r, 'ugh'), t0, 0.1, (i % 3 - 1) * 0.3)
    P(whistle_blow(r), 0.02, 0.1)
    # medals and badges
    P(ting(r), b('real2'), 0.08); P(G.applause(1.6, r), b('medals'), 0.08)
    # the first pull: a heave, feet skid, a burst of cheers
    P(G.rattle(0.5, r), b('fast') - 0.1, 0.1); P(G.applause(1.4, r), b('fast') + 0.2, 0.09)
    # protest: murmur rises, boots stomp heavily
    P(G.babble(1.4, r, 160, 1.1), b('protested'), 0.05)
    for i, t0 in enumerate([b('boots'), b('heavy') + 0.3, b('barely'), b('lift') + 0.1, b('feet') + 0.1]): P(G.boot(r, 1.3), t0, 0.35, -0.2 + 0.1 * i); P(thud(r, 0.8), t0, 0.12)
    # rejected: stamp thud; quit: rope slap on the grass, boo + laughter
    P(boom(r, 0.5), b('rejected'), 0.16); P(bonk(r), b('rejected') + 0.02, 0.12)
    P(rope_slap(r), b('americans2') + 0.15, 0.3); P(G.babble(1.0, r, 260, 1.2), b('quit'), 0.05)
    # final: whistle, heave, gold: cheers
    P(whistle_blow(r, 0.6), b('then') + 0.05, 0.12); P(G.applause(2.2, r, 60), b('gold2'), 0.14); P(G.hurrah(r, 140, 1.0), b('gold2') + 0.2, 0.08)
    # dusk: the rope drops (slap), crickets, distant breeze
    P(G.crickets(b('so') - b('after'), r), b('after'), 0.03); P(G.breeze(b('so') - b('after'), r, 0.5), b('after'), 0.04); P(rope_slap(r), b('dropped'), 0.3)
    return buf

if __name__ == "__main__":
    m, s = music(), sfx(); m /= np.abs(m).max() * 1.12; s /= np.abs(s).max() * 1.12; write_wav("music.wav", m[:, :N]); write_wav("sfx.wav", s[:, :N]); print("stems", m.shape, DUR)
