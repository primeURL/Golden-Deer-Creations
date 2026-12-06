#!/bin/bash
# new-film.sh <project_dir> [--long] [--demo]
# Makes a film folder with its OWN copy of the phad-katha library (later library edits never break an old episode)
# and a starter scene: 9:16 Short by default, --long = 16:9 YouTube episode, --demo = the Shiv Dhanush example.
set -e
SKILL="$(cd "$(dirname "$0")/.." && pwd)"
DIR="$1"; [ -z "$DIR" ] && { echo "usage: new-film.sh <project_dir> [--long] [--demo]"; exit 2; }
mkdir -p "$DIR"
rm -rf "$DIR/lib"; cp -R "$SKILL/lib" "$DIR/lib"
if [ -f "$DIR/scene.html" ]; then echo "scene.html exists: kept (lib refreshed)";
elif [ "$2" = "--demo" ] || [ "$3" = "--demo" ]; then cp "$SKILL/examples/shiv-dhanush/scene.html" "$DIR/scene.html";
elif [ "$2" = "--long" ]; then cp "$SKILL/templates/scene-long.html" "$DIR/scene.html";
else cp "$SKILL/templates/scene-short.html" "$DIR/scene.html"; fi
echo "$DIR ready. Edit scene.html, then:"
echo "  NODE_PATH=\$(npm root -g) node \"$SKILL/scripts/still.cjs\" \"$DIR/scene.html\" \"$DIR/stills\" 1 4 8"
echo "  NODE_PATH=\$(npm root -g) node \"$SKILL/scripts/render.cjs\" \"$DIR/scene.html\" \"$DIR/film.mp4\""
