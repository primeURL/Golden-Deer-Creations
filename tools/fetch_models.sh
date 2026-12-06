#!/bin/bash
# Download the whisper model used for caption word timing (about 3.1 GB, once). It is NOT in git.
# Whisper runs locally and is free. This is the only model the project needs; narration voice is ElevenLabs (online API).
set -e
REPO="$(cd "$(dirname "$0")/.." && pwd)"
mkdir -p "$REPO/models" ~/.whisper-models
F="$REPO/models/ggml-large-v3.bin"
[ -f "$F" ] || curl -L --fail -o "$F" https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-large-v3.bin
ln -sf "$F" ~/.whisper-models/ggml-large-v3.bin
ls -lh "$F"
