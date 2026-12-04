# [SB] estimated word timings (no voice yet): ~0.33 s per word, +0.18 s after , and +0.3 s after . ? : -> words_est.json
import json, re
T = re.sub(r'-', ' ', open('script_tts.txt').read()).split(); t = 0.12; W = []
for w in T:
    d = 0.33 if len(re.sub(r'\W', '', w)) > 2 else 0.22; W.append({'w': w, 's': round(t, 3), 'e': round(t + d * 0.9, 3)}); t += d
    if re.search(r'[.?:!]$', w): t += 0.3
    elif w.endswith(','): t += 0.15
json.dump(W, open('words_est.json', 'w'), indent=0); print(len(W), 'words, est', round(t, 2), 's')
