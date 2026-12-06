# Planning an episode

## Formats

| | Short | Episode |
|---|---|---|
| `PH.Film({ format })` | `'short'` 720x1280 | `'long'` 1920x1080 |
| length | 45-90 s | 3-12 min (YouTube long-form earns the most) |
| structure | hook in the first 2 s, one story beat, end on a line that makes them want the next | cold open (15-30 s) -> title card -> 4-8 sequences -> cliffhanger + next-episode line |
| picture | shots with fades | scroll-pans across panels + some cut-in close shots |
| render | ~3 min | ~0.6 s/frame: render each sequence with `--from/--to` in the background, join with ffmpeg concat |

## The script

Series episodes follow `reference/storytelling.md` (it wins where the two differ).

1. Read the source episode first (Valmiki Ramayana; Ramcharitmanas for the popular version - say which one).
   Never borrow another channel's lines or order of scenes.
2. Write narration as the user speaks: short Hinglish sentences, 8-14 words, one image each.
3. Mark the 2-4 turning points of the episode: each gets a visible action and a sound hit.

## The shot table (write it before any code)

| # | time | panel/shot | caption | who (preset, scale) | action | light/FX | cue |
|---|---|---|---|---|---|---|---|
| 1 | 0-4.2 | Janakpur palace, day | (title) | - | title card | sun | drone, bell |
| 2 | 4.2-8 | court, wide | "Mithila ki sabha..." | ram .98, lakshman .84, janak .86 seat, kings .5 | Ram walks to the bow | - | steps |

## Narration and sound

- Record narration first if possible, then time captions and actions to it; render with `--voice narration.wav`
  (the score ducks under it automatically, -14 LUFS).
- Without narration yet: time to the captions (about 2.5 words per second), then the user records to the picture.
- Deliver `film.mp4` (with the synth score), `film.cues.json` (every sound moment for the sound designer), and if they
  want to score it themselves, a `--score none` render.

## Long render in parts

```bash
S=~/.claude/skills/phad-katha/scripts; export NODE_PATH=$(npm root -g)
node $S/render.cjs scene.html part1.mp4 --from 0 --to 120 --score none
node $S/render.cjs scene.html part2.mp4 --from 120 --to 240 --score none
printf "file 'part1.mp4'\nfile 'part2.mp4'\n" > parts.txt && ffmpeg -f concat -safe 0 -i parts.txt -c copy video.mp4
python3 $S/score.py scene.cues.json score.wav   # the cue sheet render.cjs wrote next to part1.mp4 (rename if needed)
ffmpeg -i video.mp4 -i score.wav -c:v copy -c:a aac -shortest final.mp4   # or add --voice mixing by hand
```
For a multi-minute episode split the scene into several HTML files (one per sequence, each its own `PH.Film`) if one
file grows past ~1500 lines; they share the episode's `lib` copy.
