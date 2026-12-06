# Golden Deer Creations

Valmiki Ramayana video series (Instagram Shorts first, YouTube later), drawn entirely in code (HTML/SVG, Phad look), voiced with ElevenLabs, rendered with Playwright + ffmpeg. No AI image or video generation.

## Quick start (new machine)

```bash
git clone <repo-url> ~/Desktop/Golden_Deer_Creations
cd ~/Desktop/Golden_Deer_Creations
bash tools/install.sh          # links skills into ~/.claude/skills, makes .env, checks tools
# fill in .env (ElevenLabs key, R2 values from the owner)
bash tools/fetch_models.sh     # whisper model, about 3.1 GB, once
```

Then open the folder in Claude Code. `CLAUDE.md` and the skills load automatically.

### Option A: native on a Mac
`brew install ffmpeg node python whisper-cpp` then `npm i -g playwright && npx playwright install chromium` and `pip3 install numpy`.

### Option B: Docker (render toolchain only; Claude Code still runs on your machine)
```bash
tools/gdc build                                   # once, a few minutes
tools/gdc bash -lc 'cd S004-ravan-tapasya && python3 build.py && python3 mix.py && bash render.sh'
tools/gdc bash                                    # a shell inside, same paths as the host
```
Run `bash tools/fetch_models.sh` on the host first: the container sees the model through the mounted `models/` folder.
Chromium in Docker on Apple Silicon is slower than native; a Short takes longer to render.

## Making a Short
1. Read the sarga pages (`ramayana-index/`), write `script.src.txt`, show it with a coverage list and credit cost.
2. `bash tools/new_short.sh S006-name shorts/S004-ravan-tapasya`
3. `voice/narration.json` then, from `voice/`: `python3 ../../../voice-common/eleven.py narration.json lines` (spends ElevenLabs credits).
4. Word times: convert each line to 16 kHz and run `whisper-cli -m ~/.whisper-models/ggml-large-v3.bin -l hi -ml 1 -sow -oj <file>.wav`; copy the json to `voice/line-words/<line id>.json`.
5. `python3 build.py && python3 mix.py`, check stills with `still.cjs`, then `bash render.sh`.
Full detail: `skills/phad-katha/SKILL.md`.

## What is not in the repo, and how to get it back
| Not in git | Why | How to get it |
|---|---|---|
| `.env` | secrets | copy `.env.example`; the owner shares the R2 values privately |
| `*.mp4` rendered videos | too big (about 430 MB) | re-run `render.sh`; finished masters live in R2/Drive, not git |
| `*.wav` | too big (about 380 MB), built from the mp3 | `bash tools/rebuild_audio.sh shorts/<folder>` (free), then `build.py` and `mix.py` |
| whisper model | 3.1 GB | `bash tools/fetch_models.sh` |
| preview frames | scratch output | regenerate with `still.cjs` |

The ElevenLabs `.mp3` lines, `narration.json` and word-time json are committed, so nobody has to re-spend credits to re-render a Short.

## Notes
- The skills mention `~/Desktop/Golden_Deer_Creations`: clone there (or symlink it).
- Scenes load Google Fonts from the internet while rendering.
- `sound-library/` holds Pixabay audio: keep this repo **private**.
