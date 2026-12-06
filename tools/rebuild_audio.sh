#!/bin/bash
# The repo keeps the ElevenLabs .mp3 lines but not the .wav files. Rebuild the wavs (no credits spent).
# Usage: bash tools/rebuild_audio.sh shorts/S004-ravan-tapasya
set -e
D="${1:?usage: rebuild_audio.sh <short or episode folder>}"
n=0; for m in $(find "$D" -path '*voice*' -name '*.mp3'); do
  w="${m%.mp3}.wav"; [ -f "$w" ] || { ffmpeg -v error -y -i "$m" "$w"; n=$((n+1)); }
done
echo "wavs rebuilt: $n.  Next, inside the folder:  python3 build.py && python3 mix.py && bash render.sh"
