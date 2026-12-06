#!/bin/bash
# Start the next Short from an existing one (code only, no voice or video).
# Usage: bash tools/new_short.sh S006-name shorts/S004-ravan-tapasya
set -e
REPO="$(cd "$(dirname "$0")/.." && pwd)"
N="${1:?usage: new_short.sh <new-folder-name> <template short>}"; T="${2:?template folder}"
D="$REPO/shorts/$N"; [ -e "$D" ] && { echo "$D exists"; exit 1; }
mkdir -p "$D/voice/lines" "$D/voice/line-words"
cp -R "$REPO/$T/lib" "$D/lib"
for f in draw.js look.js build.py mix.py render.sh scene.html short.js thumb.html thumb.js hook.js; do cp "$REPO/$T/$f" "$D/$f"; done
echo "created $D. Now write script.src.txt, voice/narration.json, then edit build.py (ROMAN, KEY), short.js, render.sh (names), thumb.js."
