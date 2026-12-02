# [MB] takeN_t.wav (silenceremove 0.18 s -42 dB + atempo, see voice_prep.sh) + beat pauses -> voice.wav (stereo) and ../work/words.json (fixed words, shifted times)
import json, numpy as np
from dsp import read_wav, write_wav
SR = 48000
import sys
TK = sys.argv[1] if len(sys.argv) > 1 else '1'
x, _ = read_wav(f'take{TK}_t.wav'); m = x.mean(0) if x.ndim > 1 else x
W = json.load(open(f'../work/words_take{TK}.json'))
# glue whisper's split hyphen tokens ("great" "-grandson") and tidy
G = []
for w in W:
    if w['w'].startswith('-') and G: G[-1]['w'] += w['w']; G[-1]['e'] = w['e']; continue
    G.append(dict(w))
FIX = {'mailed': 'mailed.', 'stamps.': 'stamps.', 'So,': 'So', 'Little': 'little', 'box,': 'box.', 'sack,': 'sack.', 'Then,': 'Then', 'people,': 'people.', 'before.': 'before...', 'post': 'Post', 'office': 'Office'}
W = [{'w': FIX.get(w['w'], w['w']), 's': w['s'], 'e': max(w['e'], w['s'] + 0.1)} for w in G]
# [MB] take the exact script wording (punctuation/case) when the token counts line up (years as digits for the captions)
SCR = open('../work/script_tts.txt').read().replace('nineteen thirteen', '1913').replace('nineteen fourteen', '1914').replace('January first', 'January 1st').split()
if len(SCR) == len(W): W = [{**w, 'w': t} for w, t in zip(W, SCR)]
else: print('WARN script/whisper token mismatch', len(SCR), len(W))
LEAD = 0.12
def after(word, k=0):
    hits = [w for w in W if w['w'].rstrip('.,!?').lower() == word]; return (hits[k]['e'] + W[W.index(hits[k]) + 1]['s']) / 2
INS = [(after('mailed'), 0.14), (after('stamps'), 0.28), (after('kid'), 0.16), (after('ticket'), 0.12), (after('coat'), 0.16), (after('clerk'), 0.12), (after('box'), 0.1), (after('sack'), 0.1), (after('passenger'), 0.22), (after('this', 1), 0.16), (after('people'), 0.26)]  # [MB] beat pauses
cut = []
for t, d in INS:
    i0, i1 = int((t - 0.12) * SR), int((t + 0.12) * SR); w = int(0.01 * SR)
    e = [np.abs(m[i:i + w]).mean() for i in range(i0, i1, w // 2)]; k = i0 + int(np.argmin(e)) * (w // 2) + w // 2
    cut.append((k, d))
cut.sort()
pieces, last = [np.zeros(int(LEAD * SR))], 0
for k, d in cut: pieces += [m[last:k], np.zeros(int(d * SR))]; last = k
pieces += [m[last:], np.zeros(int(0.45 * SR))]  # [VC-35s] short tail: the loop cuts straight back to frame 0
y = np.concatenate(pieces)
def shift(t): return t + LEAD + sum(d for k, d in cut if k / SR <= t)
for w in W: w['s'] = round(shift(w['s']), 3); w['e'] = round(shift(w['e'] - 0.001), 3)
write_wav('voice.wav', np.stack([y, y]))
json.dump(W, open('../work/words.json', 'w'), indent=0)
print('voice', len(y) / SR, 's; frames', int(np.ceil(len(y) / SR * 30)))
open('../work/words_frames.txt', 'w').write('\n'.join(f"{int(w['s']*30)} {w['w']}" for w in W))
