#!/bin/bash
# One-time setup on a Mac/Linux host: link the skills into ~/.claude/skills and check the tools.
# Usage: bash tools/install.sh
set -e
REPO="$(cd "$(dirname "$0")/.." && pwd)"
mkdir -p ~/.claude/skills
for s in "$REPO"/skills/*/; do
  n=$(basename "$s"); t=~/.claude/skills/$n
  if [ -L "$t" ]; then rm "$t"
  elif [ -e "$t" ]; then mv "$t" "$t.backup.$(date +%s)"; echo "existing $n moved to $t.backup.*"; fi
  ln -s "$s" "$t"; echo "linked skill: $n"
done
echo; echo "Repo is at: $REPO"
EXPECT="$HOME/Desktop/Golden_Deer_Creations"
if [ "$REPO" != "$EXPECT" ]; then
  echo "NOTE: the skills mention ~/Desktop/Golden_Deer_Creations. Either clone there, or run:  ln -s \"$REPO\" \"$EXPECT\""
fi
[ -f "$REPO/.env" ] || { cp "$REPO/.env.example" "$REPO/.env"; echo "created .env from .env.example: fill in your keys"; }
echo; echo "Checking tools:"
for c in ffmpeg node python3 whisper-cli; do command -v $c >/dev/null && echo "  ok      $c" || echo "  MISSING $c"; done
command -v node >/dev/null && { NODE_PATH=$(npm root -g) node -e "require('playwright')" 2>/dev/null && echo "  ok      playwright" || echo "  MISSING playwright  (npm i -g playwright && npx playwright install chromium)"; }
python3 -c "import numpy" 2>/dev/null && echo "  ok      numpy" || echo "  MISSING numpy  (pip3 install numpy)"
[ -f "$REPO/models/ggml-large-v3.bin" ] && echo "  ok      whisper model" || echo "  MISSING whisper model  (bash tools/fetch_models.sh)"
echo; echo "Mac install hints:  brew install ffmpeg node python whisper-cpp   then   npm i -g playwright && npx playwright install chromium"
