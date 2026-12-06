#!/bin/bash
# new-film.sh <project_dir> [--demo]
# Creates a film folder with its own copy of the puppet library (so later library edits never break an old film)
# and a starter scene. --demo copies the Yama Deepam example instead of the blank template.
set -e
SKILL="$(cd "$(dirname "$0")/.." && pwd)"
DIR="$1"; [ -z "$DIR" ] && { echo "usage: new-film.sh <project_dir> [--demo]"; exit 2; }
mkdir -p "$DIR"
rm -rf "$DIR/lib"; cp -R "$SKILL/lib" "$DIR/lib"
[ -f "$SKILL/fonts/Cinzel.ttf" ] && mkdir -p "$DIR/fonts" && cp "$SKILL/fonts/Cinzel.ttf" "$DIR/fonts/"
if [ -f "$DIR/scene.html" ]; then echo "scene.html exists: kept (lib refreshed)";
elif [ "$2" = "--demo" ]; then cp "$SKILL/examples/yama-deepam/scene.html" "$DIR/scene.html";
else cp "$SKILL/templates/scene.html" "$DIR/scene.html"; fi
echo "$DIR ready: edit scene.html, then"
echo "  node \"$SKILL/scripts/still.cjs\" \"$DIR/scene.html\" \"$DIR/stills\" 1 4 8"
echo "  node \"$SKILL/scripts/render.cjs\" \"$DIR/scene.html\" \"$DIR/film.mp4\""
