# Common voice tools (all Ramayana episodes)

- Narrator for the whole series: **Shardul** (ElevenLabs voice id `6EphsklDopDQ6eRkwNHT`), model `eleven_v3`. One narrator; no separate character voices (user's decision, 2026-12-04).
- Key: `Golden_Deer_Creations/.env` (`ELEVENLABS_API_KEY`). Never print or copy it.
- Tags: use sparingly, e.g. `[softly]`, `[slowly]`, `[voice breaking]`.
- Cost seen: about 0.4 credits per Devanagari character (160 credits for 402). Show the character count and get the user's OK before generating.

Run from an episode's `voice/` folder:
    python3 ../../../voice-common/eleven.py lines.json lines-eleven            # all lines
    python3 ../../../voice-common/eleven.py lines.json lines-eleven 6EphsklDopDQ6eRkwNHT E01-006   # redo one
    python3 ../../../voice-common/join.py lines-eleven narration.wav lines.json
`lines.json`: [{"id": "E01-001", "text": "...", "pause": 0.8}]

`shared-lines/` is for lines reused in many videos (e.g. "poori kahani YouTube pe"). Episode narration stays in the episode folder, because every episode's text is different.
