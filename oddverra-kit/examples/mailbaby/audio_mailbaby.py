# [MB-audio] Stems for "This little girl got mailed. With stamps." (Parcel Post, Idaho, Feb 1914). Beat frames from ../web/mb_beats.js.
# Music (all our own): a bouncy major pizzicato + glockenspiel hook (it re-enters for "But not before..." so the loop is seamless), a
# light 1913 ragtime for Parcel Post, a tiptoe for "the rules never said", a bright march for the family walk and the post office, a
# chugging train shuffle (brushed snare on the off-beats) for the ride, a warm music-box waltz for the grandparents, and a stern minor
# pizzicato for the ban with a soft "dun-dun" on "banned".
# SFX: whooshes at every cut, snowy wind, footsteps, the counter bell, rubber-stamp thunks, stamp licks/pats, the scale clank, steam
# chuffs + wheel clacks + a whistle for the train, paper shuffles in the mail car, a crate knock, sack swish, a giggle-free cheerful
# "hurrah" at the arrival, and a hammer on the notice.
import json, re
import numpy as np
from dsp import SR, ns, tt, rng, lp, hp, bp, pan, place, fades, write_wav, phase
import instruments as I
import sfx_gen as G
from audio import ting, gentle_whoosh, paper, boom, bonk
JS = open('../web/mb_beats.js').read()
Bt = json.loads(re.search(r'export const B = (\{.*?\});', JS).group(1)); NFR = int(re.search(r'export const NF = (\d+)', JS).group(1))
DUR = NFR / 30.0; N = ns(DUR); m2f = I.m2f
F = lambda fr: fr / 30.0
b = lambda k: F(Bt[k])
BPM = 60 / 132
CUTS = ['with', 'on', 'y1913', 'parcel', 'and', 'couldnt', 'so', 'her', 'postage', 'fifty', 'little2', 'she', 'seventy', 'looked', 'no', 'no2', 'just', 'the', 'seven', 'then', 'mailing', 'but']
STOPS = [(b('kid') - 0.08, b('kid') + 0.22), (b('banned') - 0.1, b('banned') + 0.1)]
def silent(t): return any(a <= t < c for a, c in STOPS)
SEC = [(0, 'hook'), (Bt['on'], 'rag'), (Bt['and'], 'sneak'), (Bt['so'], 'march'), (Bt['she'], 'train'), (Bt['the'], 'warm'), (Bt['then'], 'stern'), (Bt['but'], 'hook')]
def sec(t):
    fr = t * 30; cur = None
    for a, n in SEC:
        if fr >= a: cur = n
    return cur
def kickd(vel, f0=58):
    t = tt(0.4); return fades(np.sin(phase(f0 * (1 + 1.4 * np.exp(-t / 0.03)))) * np.exp(-t / 0.14) * vel, 0.0, 0.03)

def music():
    buf = np.zeros((2, N)); r = rng(1914)
    C, F_, G7, Am, D7, Dm, E7 = [48, 52, 55], [41, 45, 48], [43, 47, 50, 53], [45, 48, 52], [50, 54, 57, 60], [50, 53, 57], [40, 44, 47, 50]
    HOOK = [72, 76, 79, 76, 77, 74, 71, 74, 72, 76, 79, 84, 83, 79, 74, 79]   # our own hook tune
    RAG = [76, 75, 76, 79, 81, 79, 76, 72, 74, 72, 69, 72, 71, 74, 79, 77]    # our own little rag
    WAL = [79, 84, 83, 81, 79, 76, 77, 79, 81, 77, 74, 76, 72, 74, 76, 79]
    t, k = 0.0, 0
    while t < DUR - 0.2:
        s = sec(t); bar = (k // 4) % 8; beat = k % 4
        if s and not silent(t):
            if s == 'hook':
                ch = [C, F_, G7, C][bar % 4]
                place(buf, pan(kickd(0.26 if beat in (0, 2) else 0.1), 0), t)
                place(buf, pan(I.pluck(m2f(ch[0] - 12), 0.16, r, dur=0.3, bright=0.35, pos=0.25), -0.1), t)
                place(buf, pan(I.pluck(m2f(ch[(beat + 1) % len(ch)] + 12), 0.08, r, dur=0.2, bright=0.7, pos=0.12), 0.25), t + BPM / 2)
                place(buf, pan(I.glock(m2f(HOOK[k % 16]), 0.06, r, dur=0.6), 0.12), t)
                if beat == 0: place(buf, I.pad([m2f(n + 12) for n in ch[:3]], BPM * 4, 0.04, r, att=0.3, rel=0.5, warm=1300), t)
            elif s == 'rag':
                ch = [C, Am, Dm, G7][bar % 4]
                if beat in (0, 2): place(buf, pan(I.pluck(m2f(ch[0] - 12), 0.18, r, dur=0.35, bright=0.4, pos=0.25), -0.1), t)
                if beat in (1, 3): place(buf, pan(I.pluck(m2f(ch[1] + 12), 0.08, r, dur=0.2, bright=0.7, pos=0.12), 0.25), t); place(buf, pan(I.pluck(m2f(ch[2] + 12), 0.07, r, dur=0.2, bright=0.7, pos=0.12), -0.25), t)
                place(buf, pan(I.glock(m2f(RAG[k % 16]), 0.05, r, dur=0.5), 0.1), t); place(buf, pan(I.glock(m2f(RAG[(k + 5) % 16]), 0.03, r, dur=0.35), -0.1), t + BPM / 2)
            elif s == 'sneak':
                nn = [48, 52, 55, 54][k % 4]
                place(buf, pan(I.pluck(m2f(nn), 0.18 if beat % 2 == 0 else 0.1, r, dur=0.22, bright=0.35, pos=0.3), 0.15 if beat % 2 else -0.15), t)
                if beat == 3: place(buf, pan(I.vibes(m2f(79 if bar % 2 else 78), 0.05, r, dur=0.7), -0.2), t)
            elif s == 'march':
                ch = [C, F_, D7, G7][bar % 4]
                place(buf, pan(kickd(0.22 if beat in (0, 2) else 0.0), 0), t); place(buf, pan(I.snare(0.05, r, dur=0.12), 0.05), t + BPM / 2)
                place(buf, pan(I.pluck(m2f(ch[0] - 12 + (7 if beat % 2 else 0)), 0.16, r, dur=0.3, bright=0.4, pos=0.25), 0), t)
                place(buf, pan(I.glock(m2f(HOOK[(k + 8) % 16]), 0.045, r, dur=0.45), 0.15), t)
                if beat == 0: place(buf, pan(I.brass(m2f(ch[1]), BPM * 1.6, 0.05, r, kind='horn'), -0.1), t)
            elif s == 'train':
                ch = [C, Am, F_, G7][bar % 4]
                place(buf, pan(kickd(0.24 if beat in (0, 2) else 0.12), 0), t)
                for e in range(2): place(buf, pan(I.snare(0.035 if e else 0.05, r, dur=0.1), 0.1 if e else -0.1), t + BPM * (0.5 + e * 0.25))
                place(buf, pan(I.pluck(m2f(ch[beat % 3] - 12), 0.15, r, dur=0.25, bright=0.4, pos=0.25), 0), t)
                place(buf, pan(I.glock(m2f(RAG[(k * 3) % 16] + 0), 0.04, r, dur=0.4), 0.15), t + BPM / 2)
                if beat == 0: place(buf, I.pad([m2f(n + 12) for n in ch[:3]], BPM * 4, 0.035, r, att=0.4, rel=0.6, warm=1100), t)
            elif s == 'warm':
                b3 = k % 3
                if b3 == 0: place(buf, pan(I.pluck(m2f([48, 45, 41, 43][(k // 3) % 4]), 0.15, r, dur=0.6, bright=0.4, pos=0.2), 0), t)
                else: place(buf, pan(I.pluck(m2f([C, Am, F_, G7][(k // 3) % 4][b3] + 12), 0.07, r, dur=0.3, bright=0.5, pos=0.15), -0.2 if b3 == 1 else 0.2), t)
                place(buf, pan(I.musicbox(m2f(WAL[k % 16]), 0.08, r, dur=1.0), 0.15), t)
                if k % 6 == 0: place(buf, I.pad([m2f(n + 12) for n in [C, Am, F_, G7][(k // 3) % 4][:3]], BPM * 6, 0.05, r, att=0.6, rel=0.9, warm=1300), t)
            elif s == 'stern':
                nn = [45, 48, 52, 51][k % 4]
                place(buf, pan(I.pluck(m2f(nn), 0.18 if beat % 2 == 0 else 0.1, r, dur=0.22, bright=0.4, pos=0.3), 0.2 if beat % 2 else -0.2), t)
                if beat == 0: place(buf, I.pad([m2f(n + 12) for n in Am], BPM * 4, 0.04, r, att=0.5, rel=0.8, warm=1000), t)
        t += BPM; k += 1
    st = lambda notes, t0, gap=0.1, v=0.2, kind='horn': [place(buf, pan(I.brass(m2f(nn), 0.22 if i < len(notes) - 1 else 0.8, v, r, kind=kind), 0), t0 + i * gap) for i, nn in enumerate(notes)]
    for i, nn in enumerate([72, 76, 79, 84]): place(buf, pan(I.glock(m2f(nn), 0.08, r, dur=0.9), 0), b('mailed') + i * 0.06)      # mailed sparkle
    place(buf, I.cymbal(0.04, r, dur=1.0), b('mailed'))
    st([60, 64, 67], b('y1913'), 0.08, 0.1)                                                                                         # 1913 fanfare
    place(buf, pan(I.triangle(0.08, r) if hasattr(I, 'triangle') else I.glock(m2f(96), 0.06, r, dur=0.8), 0), b('kid') + 0.2)      # "a kid?!"
    st([67, 72, 76], b('cheaper'), 0.06, 0.09)
    for i, nn in enumerate([79, 84, 88]): place(buf, pan(I.glock(m2f(nn), 0.07, r, dur=0.8), 0), b('coat') + i * 0.07)
    st([55, 60, 64, 67], b('seventy'), 0.07, 0.1)
    place(buf, pan(I.timpani(m2f(33), 0.45, r), 0), b('banned')); place(buf, pan(I.timpani(m2f(28), 0.5, r, dur=2), 0), b('banned') + 0.3)
    return buf

def chuff(r, dur=0.22):
    t = tt(dur); x = bp(r.standard_normal(len(t)), 300, 3000) * np.exp(-t / 0.07) + lp(r.standard_normal(len(t)), 200) * np.exp(-t / 0.05); return fades(x * 0.5, 0.004, 0.05)
def clack(r):
    t = tt(0.1); x = np.sin(2 * np.pi * 900 * t) * np.exp(-t / 0.01) * 0.4 + bp(r.standard_normal(len(t)), 1500, 6000) * np.exp(-t / 0.006); return fades(x * 0.5, 0.0003, 0.02)
def steam_whistle(r, dur=1.2):
    t = tt(dur); env = np.minimum(1, t / 0.08) * np.minimum(1, (dur - t) / 0.25); f = [440, 554, 659]; x = sum(np.sin(2 * np.pi * ff * (1 + 0.004 * np.sin(2 * np.pi * 5.5 * t)) * t) for ff in f) / 3
    x = x + bp(r.standard_normal(len(t)), 600, 4000) * 0.25; return fades(x * env * 0.5, 0.01, 0.1)
def rstamp(r):
    t = tt(0.2); x = np.sin(phase(140 * (1 + 0.8 * np.exp(-t / 0.02)))) * np.exp(-t / 0.05) + lp(r.standard_normal(len(t)), 1800) * np.exp(-t / 0.015) * 0.6; return fades(x * 0.7, 0.0005, 0.04)
def counter_bell(r):
    t = tt(1.6); x = sum(a * np.sin(2 * np.pi * 1760 * m * t) * np.exp(-t / d) for m, a, d in [(1, 0.6, 0.7), (2.4, 0.25, 0.3), (3.9, 0.1, 0.15)]); return fades(x * 0.5, 0.0005, 0.2)
def pat(r):
    t = tt(0.08); return fades(lp(r.standard_normal(len(t)), 1200) * np.exp(-t / 0.012) * 0.6, 0.0005, 0.02)

def sfx():
    buf = np.zeros((2, N)); r = rng(73)
    def P(x, t, g=1.0, p=0.0):
        x = np.asarray(x, float); place(buf, (pan(x, p) if x.ndim == 1 else x) * g, t)
    for c in CUTS: P(gentle_whoosh(r, dur=0.4), b(c) - 0.18, 0.2)
    # hook (and its loop re-entry): platform air, idle steam hiss, a cheerful ting on "mailed"
    for t0, t1 in [(0, b('on')), (b('but'), DUR)]:
        P(G.breeze(t1 - t0 + 0.2, r, 0.45), t0, 0.05)
        for i in range(int((t1 - t0) / 0.9)): P(chuff(r, 0.5), t0 + 0.2 + i * 0.9, 0.05, 0.3)
    P(ting(r, 2637), b('mailed') + 0.05, 0.1); for_i = [P(pat(r), b('stamps') + i * 0.1, 0.25, 0.1) for i in range(3)]
    # calendar flip + counter bell + rubber stamps
    P(paper(r), b('first') - 0.1, 0.25)
    P(G.breeze(b('parcel') - b('y1913'), r, 0.5), b('y1913'), 0.06); [P(G.stroll_step(r), b('y1913') + 0.1 + i * 0.36, 0.06, -0.2) for i in range(3)]
    P(counter_bell(r), b('parcel') - 0.05, 0.14); P(rstamp(r), b('began'), 0.4); P(rstamp(r), b('began') + 0.35, 0.3)
    P(paper(r), b('rules'), 0.2); P(paper(r), b('never') + 0.2, 0.15)
    P(bonk(r), b('kid'), 0.12)
    # walk in the snow, depot hiss, the scale clank
    for i in range(int((b('her') - b('so')) / 0.33)): P(G.stroll_step(r, 0.8), b('so') + 0.05 + i * 0.33, 0.07, (i % 2 - 0.5) * 0.3)
    P(G.breeze(b('postage') - b('so'), r, 0.6), b('so'), 0.06); P(chuff(r, 0.6), b('her') + 0.4, 0.06, 0.4)
    P(G.clink(r) if hasattr(G, 'clink') else bonk(r), b('postage') + 0.1, 0.2)
    # stamps on the coat: pat pat pat pat
    for i in range(4): P(pat(r), b('cents') + i * 0.32, 0.35, (i % 2 - 0.5) * 0.3)
    # the train: whistle, chuffs speeding up, wheel clacks through the ride
    P(steam_whistle(r, 1.1), b('she'), 0.16)
    tq, gap = b('she') + 0.2, 0.42
    while tq < b('the') + 0.8:
        inside = b('looked') <= tq < b('the')
        P(chuff(r), tq, 0.05 if inside else 0.12, 0.3); tq += gap; gap = max(0.2, gap * 0.97)
    tq = b('seventy')
    while tq < b('the'):
        for d in (0, 0.12): P(clack(r), tq + d, 0.06 if b('looked') <= tq else 0.1, -0.2)
        tq += 0.62
    for i in range(5): P(paper(r), b('looked') + 0.2 + i * 0.35, 0.1, (i % 2 - 0.5) * 0.4)
    P(G.push_thump(r) if hasattr(G, 'push_thump') else bonk(r), b('box'), 0.25)
    P(gentle_whoosh(r, dur=0.5), b('sack') - 0.1, 0.18)
    # arrival: brakes hiss, whistle, a happy hurrah, chimney crackle
    P(steam_whistle(r, 0.8), b('the') - 0.4, 0.1); P(chuff(r, 0.9), b('the') + 0.2, 0.12)
    P(G.hurrah(r, 220, 1.2, kid=True), b('postal') + 0.25, 0.05); P(G.crickets(b('then') - b('the'), r, 2), b('the'), 0.015)
    # ban: hammer on the notice
    for i in range(3): P(G.hammer_hit(r, 0.8), b('then') + 0.25 + i * 0.22, 0.22)
    P(rstamp(r), b('banned'), 0.4)
    P(paper(r), b('mailing'), 0.15)
    return buf

if __name__ == "__main__":
    m, s = music(), sfx(); m /= np.abs(m).max() * 1.12; s /= np.abs(s).max() * 1.12; write_wav("music.wav", m[:, :N]); write_wav("sfx.wav", s[:, :N]); print("stems", m.shape, DUR)
