# Golden Deer Creations: working rules for Claude

Two people (and their Claude Code) make a **Valmiki Ramayana video series** together. These rules come from decisions the owner already made; follow them.

## What we make
- **Now: Instagram Shorts**, 9:16, **90-120 s**, one numbered series (Part 1, 2, 3...) in the **Phad scroll-painting look** (skill `phad-katha`). Long YouTube episodes wait until the Shorts get response.
- **Story order:** problem first. Parts 1-2 set up Valmiki and the first shloka; from Part 3 we tell **Ravan's backstory from the Uttar Kand**, and only then Dashrath and Ram's birth.
- **YouTube long-form order (8 seasons, 145 episodes):** Ravan ki Katha E116-E126 (Uttar Kand 1-36) -> Bal E01A-E22 -> Ayodhya E23-E42 -> Aranya E43-E60 -> Kishkindha E61-E74 -> Sundar E75-E87 -> Yuddh E88-E115 -> rest of Uttar E127-E144. Details: `skills/phad-katha/reference/series-order.md`.
- Source text: **Gita Press Valmiki Ramayana** (page images on veducation.world). The 145-episode index with page numbers is in `ramayana-index/`. **Read the sarga's pages before scripting**, and check the script against them before voicing.
- Do not copy the "Maya Effects" channel (art, scripts, structure) and never publish the puppet look.

## Scripts
- **Easy everyday Hindi**; the main goal is that a first-time viewer understands. Say who each person is, the relation, what a name means, why things happen.
- **Short AND easy**: cut words, never facts. **Never drop an important detail.** Shorts up to 120 s.
- **Hook pattern** (Ankahi style): 0-3 s a claim that breaks what viewers believe plus one concrete object; 3-7 s an authority line ("ye main nahi, Valmiki ke Uttar Kand mein likha hai"); then a promise and the source in one line; a re-hook question about the middle; end on an echo from the story and a pointer to the next part. **Never open with "sab jaante hain".** Hook question goes on the thumbnail, not over the first seconds.
- Show script + a point-by-point coverage list + the ElevenLabs credit cost, and **wait for approval before voicing**.

## Look and captions (Shorts)
- 1080x1920, full bleed, **no painted border**. Small top-left tag, **no box**: "VALMIKI RAMAYANA" and under it plain text "RAVAN KI KATHA · PART n".
- Captions: Hinglish in Roman script, serif, **words appear one by one**, gold bold-italic keywords, centred at y=1470. (Long YouTube videos instead show the whole phrase and turn the spoken word gold.)
- Thumbnail: "VALMIKI / RAMAYANA" top centre, hook in the middle on a red band, **PART n big** at the bottom with the series name smaller in light gold below it. Keep text within y 240-1680.
- Post captions, titles and **hashtags in English** (people search in English). Credit line: "Made with @claudeai (Claude Code + Skills)" and "Voice: @elevenlabs", plus a "Part n+1 coming" line.

## Voice and cost
- Narration: **ElevenLabs**, voice **Shardul** (`6EphsklDopDQ6eRkwNHT`), model `eleven_v3`, about 0.4 credits per character. **Say the character count and credit cost and get an OK before generating.** Local `whisper-cli` (model `ggml-large-v3.bin`) gives word times for captions (free).
- Sound comes from `sound-library/` (see its manifest). Do not use one stock track.

## Safety
- Keys live only in `.env` (git-ignored). **Never print, copy or commit them**, and never paste them in chat.
- Reply to the owner in English even if they write in Hindi.
- Before installing models or spending credits/GPU money, say where it runs and the cost, then wait.

## Where things are
- `skills/` the four skills (install with `tools/install.sh`): `phad-katha` (the engine and library), `ankahi-katha`, `putli-katha`, `animate`.
- `shorts/S00n-*/` one folder per Short (script, narration.json, scenes, build.py, mix.py, render.sh, thumbnail). Newest is the best template: copy it with `tools/new_short.sh`.
- `voice-common/`, `sound-library/`, `ramayana-index/`, `episodes/` (long-form work, on hold).
