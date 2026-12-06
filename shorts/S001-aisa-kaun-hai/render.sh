#!/bin/bash
# Silent video in 2 parts at once, then join and add mix.wav.  Usage: bash render.sh
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g); mkdir -p parts
R=~/.claude/skills/phad-katha/scripts/render.cjs
node "$R" scene.html parts/p0.mp4 --from 0 --to 47.5 --score none --crf 18 > parts/p0.log 2>&1 &
node "$R" scene.html parts/p1.mp4 --from 47.5 --score none --crf 18 > parts/p1.log 2>&1 &
wait
grep -h -E "OK|FAILED|PAGE ERROR|frames" parts/p*.log | tail -6
printf "file 'parts/p0.mp4'\nfile 'parts/p1.mp4'\n" > parts.txt
ffmpeg -v error -y -f concat -safe 0 -i parts.txt -c copy video.mp4 && ffmpeg -v error -y -i video.mp4 -i mix.wav -c:v copy -af "volume=1dB,alimiter=limit=0.84:level=false" -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart S001-aisa-kaun-hai.mp4 && rm -rf video.mp4 parts parts.txt
ffprobe -v error -show_entries stream=codec_type,width,height,nb_frames:format=duration,size -of compact S001-aisa-kaun-hai.mp4
ffmpeg -hide_banner -nostats -i S001-aisa-kaun-hai.mp4 -vn -af ebur128=peak=true:framelog=quiet -f null - 2>&1 | grep -E "I:|Peak:"
