# [CC-audio] Stems for "Carrots don't help you see in the dark". Beat frames come from ../web/cc_beats.js (work/beats.py).
# Music (all our own): a low pulsing night-flight pad with a ticking hi pluck for the cockpit, a perky wartime music-hall march (brass,
# snare, fife) for the propaganda posters and the press, a driving snare + low brass "scramble" for the airfield and the chase, a sneaky
# pizzicato + vibes for the secret and the radar, a questioning tuba for the enemy office, a jaunty glock + pluck market tune for the
# Ministry of Food and Doctor Carrot, a soft music box in the blackout, and the night-flight pad again for the loop.
# SFX: whooshes at the cuts, a droning twin-engine hum, radar pings, a press flash pop, gun rattle + a distant boom, stamp thumps for the
# cards, carrot crunches, crickets + a faint far siren at night, a market murmur + birds by day, the kid's bonk on the pillar box.
import json, re
import numpy as np
from dsp import SR, ns, tt, rng, lp, hp, bp, pan, place, fades, write_wav, phase
import instruments as I
import sfx_gen as G
from audio import ting, gentle_whoosh, paper, bonk, boom, engine
JS = open('../web/cc_beats.js').read()
Bt = json.loads(re.search(r'export const B = (\{.*?\});', JS).group(1)); NFR = int(re.search(r'export const NF = (\d+)', JS).group(1))
DUR = NFR / 30.0; N = ns(DUR); m2f = I.m2f
F = lambda fr: fr / 30.0
b = lambda k: F(Bt[k])
BPM = 60 / 118
CUTS = ['that', 'british', 'in40', 'raf', 'john', 'german', 'thepress', 'credited', 'his', 'anew', 'thecarrot', 'though', 'germans', 'meanwhile', 'plenty', 'so',
        'cartoon', 'promising', 'carrots3', 'but', 'night2', 'so2', 'remember']
SOFT = ('british', 'raf', 'john', 'credited', 'anew', 'thecarrot', 'germans', 'plenty', 'so', 'cartoon', 'but')
SEC = [(0, 'flight'), (Bt['that'], 'march'), (Bt['in40'], 'scramble'), (Bt['thepress'], 'march'), (Bt['his'], 'spy'), (Bt['though'], 'hq'),
       (Bt['meanwhile'], 'market'), (Bt['promising'], 'night'), (Bt['carrots3'], 'market'), (Bt['night2'], 'night'), (Bt['so2'], 'market'), (Bt['remember'], 'flight')]
def sec(t):
    fr = t * 30; cur = None
    for a, n in SEC:
        if fr >= a: cur = n
    return cur

def music():
    buf = np.zeros((2, N)); r = rng(1940)
    Dm, Bb, Gm, A7, C, F_, G7 = [50, 53, 57], [46, 50, 53], [43, 46, 50], [45, 49, 52, 55], [48, 52, 55], [53, 57, 60], [43, 47, 50, 53]
    MARCH = [72, 74, 76, 72, 79, 77, 76, 74, 72, 76, 79, 84, 83, 79, 77, 76]   # our own music-hall line
    TIP = [62, 65, 69, 68, 69, 65, 62, 64, 65, 64, 62, 61, 62, 57, 62, 65]     # our own sneaky line
    MKT = [79, 76, 72, 76, 77, 81, 79, 76, 74, 77, 76, 72, 74, 71, 72, 79]     # our own market jingle
    t, k = 0.0, 0
    while t < DUR - 0.2:
        s = sec(t); bar = (k // 4) % 8; beat = k % 4
        if s == 'flight':
            ch = [Dm, Bb, Gm, A7][bar % 4]
            if beat == 0: place(buf, I.pad([m2f(n) for n in ch], BPM * 4, 0.06, r, att=0.5, rel=1.0, warm=700), t)
            place(buf, pan(I.pluck(m2f(ch[0] - 12), 0.14, r, dur=0.3, bright=0.3, pos=0.3), 0), t); place(buf, pan(I.pluck(m2f(ch[0] - 12), 0.08, r, dur=0.2, bright=0.3, pos=0.3), 0), t + BPM / 2)
            place(buf, pan(I.pluck(m2f(ch[beat % len(ch)] + 24), 0.04, r, dur=0.15, bright=0.8, pos=0.1), 0.3), t + BPM / 4)
        elif s == 'march':
            ch = [C, G7, C, F_, C, G7, C, G7][bar]
            if beat in (0, 2): place(buf, pan(I.brass(m2f(ch[0] - 12), BPM * 0.5, 0.15, r, kind='tuba'), 0), t)
            if beat in (1, 3): place(buf, pan(I.brass(m2f(ch[1]), BPM * 0.3, 0.06, r, kind='stab'), -0.2), t)
            place(buf, pan(I.snare(0.06 if beat in (1, 3) else 0.035, r, dur=0.14), 0.05), t)
            place(buf, pan(I.fife(m2f(MARCH[k % 16]), BPM * 0.9, 0.05, r), 0.15), t)
        elif s == 'scramble':
            ch = [Dm, Dm, Bb, A7][bar % 4]
            place(buf, pan(I.snare(0.05, r, dur=0.1), 0.05), t); place(buf, pan(I.snare(0.03, r, dur=0.08), 0.05), t + BPM / 2); place(buf, pan(I.snare(0.025, r, dur=0.08), -0.05), t + BPM * 0.75)
            if beat in (0, 2): place(buf, pan(I.brass(m2f(ch[0] - 12), BPM * 0.8, 0.16, r, kind='tuba'), 0), t)
            if beat == 0: place(buf, pan(I.brass(m2f(ch[2] + 12), BPM * 1.6, 0.07, r, kind='horn'), -0.15), t); place(buf, I.timpani(m2f(ch[0] - 12), 0.12, r, dur=0.6), t)
        elif s == 'spy':
            ch = [Dm, A7, Dm, Gm][bar % 4]
            place(buf, pan(I.pluck(m2f(ch[0] - 12 + (7 if beat == 2 else 0)), 0.18, r, dur=0.22, bright=0.35, pos=0.3), -0.1), t)
            if beat % 2 == 0: place(buf, pan(I.vibes(m2f(TIP[(k // 2) % 16] + 12), 0.05, r, dur=0.7), 0.15), t)
            if beat == 0: place(buf, I.pad([m2f(n) for n in ch], BPM * 4, 0.035, r, att=0.6, rel=0.9, warm=800), t)
        elif s == 'hq':
            ch = [Dm, A7][bar % 2]
            if beat in (0, 2): place(buf, pan(I.brass(m2f(ch[0] - 12 - (0 if beat == 0 else 1)), BPM * 0.7, 0.15, r, kind='tuba'), 0), t)
            if beat == 0: place(buf, I.pad([m2f(n) for n in ch], BPM * 4, 0.04, r, att=0.4, rel=0.8, warm=700), t)
            if beat == 3: place(buf, pan(I.pluck(m2f(ch[1] + 12), 0.06, r, dur=0.3, bright=0.5, pos=0.15), 0.2), t)
        elif s == 'market':
            ch = [C, F_, G7, C][bar % 4]
            place(buf, pan(I.pluck(m2f(ch[beat % 3] + 12), 0.08, r, dur=0.25, bright=0.85, pos=0.08), 0.2), t)
            if beat in (0, 2): place(buf, pan(I.brass(m2f(ch[0] - 12), BPM * 0.4, 0.12, r, kind='tuba'), 0), t)
            if beat % 2 == 0: place(buf, pan(I.glock(m2f(MKT[(k // 2) % 16]), 0.05, r, dur=0.6), -0.1), t)
            place(buf, pan(I.snare(0.025, r, dur=0.08), 0.1), t + BPM / 2)
        elif s == 'night':
            if beat == 0: place(buf, I.pad([m2f(n) for n in ([57, 60, 64] if bar % 2 == 0 else [53, 57, 60])], BPM * 4, 0.05, r, att=0.7, rel=1.2, warm=900), t)
            if beat in (0, 2): place(buf, pan(I.musicbox(m2f(MKT[(k // 2) % 16] - 5), 0.06, r, dur=1.2), 0.1 if beat else -0.1), t)
        t += BPM; k += 1
    st = lambda notes, t0, gap=0.08, v=0.15, kind='horn': [place(buf, pan(I.brass(m2f(nn), 0.25 if i < len(notes) - 1 else 0.9, v, r, kind=kind), 0), t0 + i * gap) for i, nn in enumerate(notes)]
    place(buf, pan(I.timpani(m2f(38), 0.3, r), 0), b('dark'))                                                                     # the claim
    st([60, 64, 67, 72], b('propaganda'), 0.08, 0.15); place(buf, I.cymbal(0.05, r, dur=1.0), b('propaganda'))                   # PROPAGANDA
    st([62, 65, 69, 74], b('cunningham'), 0.07, 0.12)                                                                            # the ace
    for i, nn in enumerate([84, 88, 91]): place(buf, pan(I.glock(m2f(nn), 0.07, r, dur=1.0), 0), b('cats') + i * 0.06)           # Cat's Eyes
    for i, nn in enumerate([74, 78, 81, 86]): place(buf, pan(I.vibes(m2f(nn), 0.09, r, dur=1.4), 0), b('radar') + i * 0.07)       # RADAR reveal
    place(buf, pan(I.brass(m2f(38), 0.9, 0.16, r, kind='tuba', fall=-2), 0), b('fell'))                                          # fell for it? (wah)
    st([67, 72, 76, 79, 84], b('doctor'), 0.07, 0.14); place(buf, I.cymbal(0.06, r, dur=1.2), b('doctor'))                       # Doctor Carrot
    for i, nn in enumerate([76, 79, 84]): place(buf, pan(I.glock(m2f(nn), 0.07, r, dur=0.9), 0), b('vitamin') + i * 0.06)          # vitamin A
    place(buf, pan(I.brass(m2f(36), 1.0, 0.18, r, kind='tuba', fall=-5), 0), b('deficient'))                                     # deficient (deflate)
    return buf

def crunch(r):
    t = tt(0.22); x = bp(r.standard_normal(len(t)), 1500, 7000) * (0.6 + 0.4 * (r.random(len(t)) > 0.7)) * np.exp(-t / 0.06); return fades(x * 0.8, 0.001, 0.03)
def ping(r, f=1320):
    t = tt(0.7); x = np.sin(2 * np.pi * f * t) * np.exp(-t / 0.18) + 0.3 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t / 0.08); return fades(x * 0.5, 0.002, 0.1)
def pop(r):
    t = tt(0.5); x = hp(r.standard_normal(len(t)), 1500) * np.exp(-t / 0.02) * 0.9 + np.sin(phase(3200 - 2400 * t)) * np.exp(-t / 0.12) * 0.15; return fades(x, 0.0005, 0.05)
def stampthump(r):
    t = tt(0.25); x = np.sin(phase(70 * (1 + 0.6 * np.exp(-t / 0.02)))) * np.exp(-t / 0.06) + lp(r.standard_normal(len(t)), 900) * np.exp(-t / 0.02) * 0.4
    return fades(x * 0.7, 0.0005, 0.05) + paper(r)[:ns(0.25)] * 0.4
def siren(dur, r):
    t = tt(dur); f = 420 + 160 * np.sin(2 * np.pi * 0.18 * t); x = np.sin(np.cumsum(2 * np.pi * f / SR)) * 0.5 + 0.25 * np.sin(np.cumsum(2 * np.pi * f * 1.5 / SR)); return fades(lp(x, 1200), 0.6, 0.6)

def sfx():
    buf = np.zeros((2, N)); r = rng(1941)
    def P(x, t, g=1.0, p=0.0):
        x = np.asarray(x, float); place(buf, (pan(x, p) if x.ndim == 1 else x) * g, t)
    for c in CUTS:
        if c in SOFT: P(gentle_whoosh(r, dur=0.35), b(c) - 0.12, 0.14)
        else: P(gentle_whoosh(r), b(c) - 0.25, 0.26)
    # engine drone in the air / on the field; crickets + far siren at night on the street
    for a, c in [(0, b('that')), (b('his'), b('though')), (b('remember'), DUR)]: P(engine(c - a + 0.1, r, rate=19), a, 0.07)
    P(engine(b('thepress') - b('raf'), r, rate=15), b('raf'), 0.09); P(engine(b('thepress') - b('german'), r, rate=21), b('german'), 0.07, 0.3)
    for a, c in [(b('that'), b('in40')), (b('thepress'), b('his')), (b('promising'), b('carrots3')), (b('night2'), b('so2'))]: P(G.crickets(c - a, r), a, 0.03); P(siren(c - a, r), a, 0.012, -0.4)
    # cold open: radar pings + carrot crunches (also in the loop)
    for t0 in (0.3, 1.5, b('remember') + 0.1): P(ping(r), t0, 0.07, -0.4)
    for t0 in (0.55, 0.8, b('that') - 0.5, b('remember') + 0.35): P(crunch(r), t0, 0.22, 0.15)
    P(stampthump(r), b('myth') + 0.05, 0.25); P(stampthump(r), b('propaganda') + 0.05, 0.3); P(stampthump(r), b('nineteen') + 0.05, 0.25)
    # chase: gun rattle, distant boom
    P(G.rattle(0.35, r, density=60), b('bombers'), 0.14, 0.2); P(G.rattle(0.3, r, density=60), b('dark2') - 0.2, 0.14, 0.2); P(boom(r, 0.7, 1.6), b('dark2') + 0.1, 0.18, -0.2)
    # press: flash pops, stamp, paper rustle, crunch on carrots
    P(pop(r), b('called') + 0.07, 0.22, 0.3); P(pop(r), b('cats'), 0.24, 0.3); P(stampthump(r), b('cats') + 0.05, 0.22); P(paper(r), b('credited'), 0.15); P(stampthump(r), b('carrots1') + 0.05, 0.25)
    # secret: cloth slide + pings; radar reveal
    P(paper(r), b('airborne') - 0.1, 0.2, 0.2); for_ = [P(ping(r, 1320 + 220 * (i % 2)), b('radar') + i * 0.45, 0.08, -0.3) for i in range(5)]
    P(crunch(r), b('hide') + 0.05, 0.2)
    # hq: clock tick, paper, the "?" boing
    k = 0
    while b('though') + k * 0.5 < b('meanwhile'): P(G.clink(r, f0=2000 if k % 2 else 1700, dur=0.05), b('though') + k * 0.5, 0.04, 0.4); k += 1
    P(paper(r), b('germans'), 0.14); P(stampthump(r), b('fell') + 0.05, 0.25)
    # market: murmur + birds, crate knocks, Doctor Carrot pop-up ting, stamp
    for a, c in [(b('meanwhile'), b('promising')), (b('carrots3'), b('night2')), (b('so2'), b('remember'))]: P(G.babble(c - a, r, 200, 1.0), a, 0.025); P(G.bird_chirps(c - a, r, 0.5), a, 0.035)
    P(stampthump(r), b('carrots2') + 0.05, 0.22); P(ting(r, 2637), b('doctor') + 0.05, 0.12); P(stampthump(r), b('doctor') + 0.05, 0.2); P(stampthump(r), b('vitamin') + 0.05, 0.2)
    # blackout: footsteps + crunches; the kid bonks into the pillar box
    for i in range(6): P(G.stroll_step(r, 0.5), b('promising') + i * 0.32, 0.06, -0.2)
    for i in range(3): P(crunch(r), b('promising') + 0.4 + i * 0.5, 0.14, 0.2)
    for i in range(4): P(crunch(r), b('night2') + 0.1 + i * 0.3, 0.14, 0.2)
    P(bonk(r), b('deficient'), 0.18, 0.2); P(stampthump(r), b('vision') + 0.05, 0.22)
    return buf

if __name__ == "__main__":
    m, s = music(), sfx(); m /= np.abs(m).max() * 1.12; s /= np.abs(s).max() * 1.12; write_wav("music.wav", m[:, :N]); write_wav("sfx.wav", s[:, :N]); print("stems", m.shape, DUR)
