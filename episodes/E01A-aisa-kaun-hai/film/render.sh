#!/bin/bash
# Silent video in 8 parts (2 at a time), then join and add mix.wav.  Usage: bash render.sh
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g); mkdir -p parts
R=~/.claude/skills/phad-katha/scripts/render.cjs
END=$(python3 -c "import json;L=json.loads(open('data.js').read().split('=',1)[1].rstrip(';\n'));print(int((L[89]['e']+2.5)*24+1)/24)")
python3 - "$END" > ranges.txt <<'PY'
import sys; end=float(sys.argv[1]); n=round(end*24); k=8
cut=[round(i*n/k) for i in range(k+1)]
for i in range(k): print(i, cut[i]/24, cut[i+1]/24)
PY
cat ranges.txt | xargs -P 2 -n 3 sh -c 'node "'"$R"'" scene.html parts/p$0.mp4 --from $1 --to $2 --score none --crf 18 > parts/p$0.log 2>&1; echo "part $0 exit $?"'
for i in 0 1 2 3 4 5 6 7; do echo "file 'parts/p$i.mp4'"; done > parts.txt
ffmpeg -v error -y -f concat -safe 0 -i parts.txt -c copy video.mp4 && ffmpeg -v error -y -i video.mp4 -i mix.wav -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart ../E01A-aisa-kaun-hai.mp4 && rm video.mp4
grep -h -E "OK|FAILED|PAGE ERROR" parts/p*.log | sort | uniq -c
ffprobe -v error -show_entries stream=codec_type,width,height,nb_frames:format=duration,size -of compact ../E01A-aisa-kaun-hai.mp4
