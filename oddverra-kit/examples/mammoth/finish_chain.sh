#!/bin/bash
# [MM 38s rework, Dec 2026: 35-40 s loop format; NF = last word end + 15 (~38.5 s)] wait for Velcro DONE/FAILED (keeps waiting while /root/shorts/velcro/chain_status.txt is missing) AND for audio/VOICE_READY
# (written by voice_in.sh once the ElevenLabs take is processed); NF and the shot boundaries are read from the word-keyed story. Render at
# RS=2 (2160x3840, JPGQ 0.92 to save disk, resume + PIL verify, up to 60 passes of timeout 1200), -14 LUFS two-pass audio,
# 1080x1920 deliverables encoded straight from the frames (libx264 slower, two-pass 5.5M, maxrate 8M; no 4K masters: disk is tight),
# full-video QA (qa.txt, qa_sheet.jpg, boundary stills), free disk (frames deleted), DONE
cd /root/shorts/mammoth
mkdir -p out
SP=/tmp/claude-0/-home-user-My-project-/5013cad0-c1cd-5679-af03-9cd8e9e7d838/scratchpad
NAME=Mammoth; TITLE="Mammoths Were Still Alive When the Great Pyramid Was Built"
st() { cat "$1" 2>/dev/null | head -c 7; }
echo "WAITING for velcro $(date)" > chain_status.txt  # RESUME: frames already in frames/ are kept (render.mjs RESUME=1)
while true; do
  b=$(st /root/shorts/velcro/chain_status.txt)
  case "$b" in DONE*|FAILED*) break;; esac
  timeout 60 tail -f /dev/null
done
while [ ! -f audio/VOICE_READY ]; do echo "WAITING for voice (audio/VOICE_READY) $(date)" > chain_status.txt; timeout 60 tail -f /dev/null; done
NF=$(cd web && node --input-type=module -e "import('./mm_words.js').then(m => console.log(m.WORDS[m.WORDS.length - 1][2] + 15))"); LAST=$((NF - 1))
BOUNDS=$(cd web && node --input-type=module -e "import('./mm_words.js').then(({ WORDS: W }) => { const g = (w, k = 0) => { let n = 0; for (let i = 0; i < W.length; i++) if (W[i][0] === w && n++ === k) return Math.round((W[i - 1][2] + W[i][1]) / 2); }; console.log([g('when'), g('not'), g('on'), g('about'), g('rising'), g('stranding'), g('scientists'), g('no'), g('while'), g('this'), g('about', 1), g('then'), g('they'), g('hunters'), g('people'), g('a', 1), g('one'), g('rain'), g('could'), g('so'), g('ancient')].flatMap((b) => [b - 1, b]).join(' ')); })")
echo "NF $NF bounds $BOUNDS" 
echo "RENDERING 0/$NF $(date)" > chain_status.txt
for pass in $(seq 1 60); do
  if [ -d frames ]; then
    python3 - <<'PY'
import os
from PIL import Image
bad = 0
for f in sorted(os.listdir('frames')):
    p = 'frames/' + f
    try:
        with Image.open(p) as im: im.verify()
        with Image.open(p) as im: im.load()
    except Exception:
        os.remove(p); bad += 1
print('removed broken', bad)
PY
  fi
  n=$(ls frames 2>/dev/null | grep -c '^f[0-9]*\.jpg$')
  echo "pass $pass: $n/$NF frames, disk free $(df -h / | awk 'NR==2{print $4}') $(date)"
  echo "RENDERING $n/$NF $(date)" > chain_status.txt
  [ "$n" -ge $NF ] && break
  free_kb=$(df --output=avail / | tail -1)
  if [ "$free_kb" -lt 300000 ]; then echo "FAILED disk full ($n frames)" > chain_status.txt; exit 1; fi
  JPGQ=0.92 RESUME=1 RS=2 WORKERS=2 nice timeout 1200 node render.mjs frames "0-$LAST" 2>&1 | grep -vE "willReadFrequently" | tail -n 40
done
n=$(ls frames | grep -c '^f[0-9]*\.jpg$')
if [ "$n" -lt $NF ]; then echo "FAILED frames $n" > chain_status.txt; exit 1; fi
echo "ENCODING audio $(date)" > chain_status.txt
( cd audio && python3 - <<'PY'
import numpy as np
from dsp import read_wav, write_wav, integrated
from mix import cap_peaks
x,_ = read_wav("mix.wav"); L = integrated(x); g = 10 ** ((-14 - L) / 20); y = cap_peaks(x * g, 10 ** (-1 / 20))
for _ in range(2):
    L2 = integrated(y); g *= 10 ** ((-14 - L2) / 20); y = cap_peaks(x * g, 10 ** (-1 / 20))
print(f"mix {L:.1f} LUFS -> {integrated(y):.2f} LUFS, peak {20*np.log10(np.abs(y).max()):.2f} dBFS")
write_wav("final.wav", y)
PY
) || { echo "FAILED audio" > chain_status.txt; exit 1; }
# 1080x1920 deliverables straight from the frames
mkdir -p "$SP"
# 1440x2560 deliverables (YouTube gives >=1440p Shorts its higher-quality encode); bitrate sized to stay under ~47 MB
VBR=$(python3 -c "print(min(9500, int(47*8000/($NF/30)) - 220))")
for v in no_captions captions; do
  echo "ENCODING 1440 $v $(date)" > chain_status.txt
  vf="scale=1440:2560:flags=lanczos"; [ $v = captions ] && vf="$vf,ass=work/captions.ass:fontsdir=/root/shorts/fonts"
  O="$SP/${NAME}_$v.mp4"
  nice ffmpeg -v error -y -framerate 30 -i frames/f%04d.jpg -vf "$vf" -c:v libx264 -preset slower -b:v ${VBR}k -maxrate $((VBR*3/2))k -bufsize $((VBR*2))k -pix_fmt yuv420p -pass 1 -passlogfile out/x264_$v -an -f null /dev/null &&
  nice ffmpeg -v error -y -framerate 30 -i frames/f%04d.jpg -i audio/final.wav -vf "$vf" -c:v libx264 -preset slower -b:v ${VBR}k -maxrate $((VBR*3/2))k -bufsize $((VBR*2))k -pix_fmt yuv420p -pass 2 -passlogfile out/x264_$v -c:a aac -b:a 192k -movflags +faststart -metadata title="$TITLE" -shortest "$O" || { echo "FAILED encode $v" > chain_status.txt; exit 1; }
done
rm -f out/x264_*
ok=1; for v in captions no_captions; do s=$(stat -c %s "$SP/${NAME}_$v.mp4" 2>/dev/null || echo 0); [ "$s" -gt 1000000 ] && [ "$s" -lt 52428800 ] || ok=0; done
if [ $ok != 1 ]; then echo "FAILED size" > chain_status.txt; exit 1; fi
rm -rf frames
# QA on the captioned deliverable: probe, freeze/black, loudness, mpdecimate runs of 3+, sheet, stills at every shot boundary
echo "QA $(date)" > chain_status.txt
Q="$SP/${NAME}_captions.mp4"
{ ls -la "$SP"/${NAME}_*.mp4
  ffprobe -v error -show_entries format=duration:stream=width,height,codec_name,bit_rate -of compact "$Q"
  echo "freeze/black:"; ffmpeg -hide_banner -i "$Q" -vf freezedetect=n=0.002:d=0.4,blackdetect=d=0.1 -an -f null - 2>&1 | grep -E "freeze_(start|duration)|black_start" || echo none
  ffmpeg -hide_banner -i "$Q" -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
  echo "mpdecimate drops:"; ffmpeg -i "$Q" -vf "scale=270:480,mpdecimate=hi=64*4:lo=64:frac=0.1" -f null - -loglevel debug 2>&1 | grep " drop " | grep -o "pts_time:[0-9.]*" | cut -d: -f2 > out/drops.txt
  python3 - <<'PY'
ts = [float(x) for x in open('out/drops.txt').read().split()]
fr = sorted(round(t * 30) for t in ts); runs = []; s = None
for i, f in enumerate(fr):
    if s is None: s = f
    if i + 1 == len(fr) or fr[i + 1] != f + 1:
        if f - s + 1 >= 3: runs.append((s, f))
        s = None
print(len(fr), 'dropped frames; runs of 3+ repeats:', runs if runs else 'none')
PY
} > out/qa.txt 2>&1
ffmpeg -v error -y -i "$Q" -vf "fps=1/2,scale=180:-1,tile=8x4" -frames:v 1 out/qa_sheet.jpg
mkdir -p out/boundaries; for b in $BOUNDS; do
  ffmpeg -v error -y -ss $(python3 -c "print($b/30+0.001)") -i "$Q" -frames:v 1 -vf scale=270:480 out/boundaries/b$b.jpg; done
echo DONE > chain_status.txt
