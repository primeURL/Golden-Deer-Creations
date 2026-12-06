---
name: ankahi-katha
description: Write and make "Ankahi" (untold) mythology Shorts in the style of the Urmila reel the user loved - a 60-80 s vertical story about an unsung person behind a famous moment, Hinglish word-by-word serif captions with gold bold-italic keywords, a series tag top-left, flat 2D frames (one reusable series character library, ankahi/characters) brought alive with moving light, small pose changes and eye stages (fxlib). Use when the user asks for an untold/ankahi Ramayana (or Mahabharata, history) story, a script or captions in this style, or story ideas and sources for it.
---

# Ankahi Katha (untold stories) — style learned from the Urmila reel

Reference studied 2026-11-30: "Urmila Devi #ramayana" (Instagram, 75 s, 720x1280, 30 fps, -14 LUFS). The story carries it,
but it is NOT still: light travels, poses change, eyes open in stages (section 3b). Reference media stays local (`~/Desktop/AI Classroom Daily/ref_urmila/`); never copy its art or name its maker in
published output.

## 0. STRICT checklist: read before every step, every time (the user's rule: "this is a very strict rule")

The user has had to correct each of these at least once. Half-finished work is the main complaint: never hand over a piece
that leaves the user to ask for the rest. Go through this list before showing anything.

**A script hand-over is complete only with ALL of these at once:**
0. **The story climbs to the biggest stake in the epic** (user, Shanta episode: "you don't know how to build a story"). Ask: what would NOT have happened without this person, at the scale of the whole Ramayana? Then write the chain that gets there, link by link, so the viewer feels it: for Shanta it is not "her husband's yagya gave four sons" but "Ravana was safe from every god → Vishnu decided to be born as a man, as Dasharath's son → Dasharath had no son → Shanta's husband did the yagya → the kheer carried Vishnu's part → Ram was born → Ram ended Ravana". Beat 5 of the formula is this chain; the flip question names the biggest result ("jiski vajah se Ram dharti par aaye?"), not a small one.
1. The script, checked as a viewer who knows only basic Ramayana: every person introduced by relation on first mention ("Ram ki maa Kaushalya", "Kaikeyi ke bete Bharat"; only Ram, Sita, Lakshman, Hanuman, Ravana need none), every event explained in a few words ("beton ke liye hue yagya ki kheer"). (Missed: Kausalya, Bharat, the kheer, Sumitra.) **And WHEN, in order:** when a story jumps across years, say it in words ("chaaron beton se barson pehle...", "saalon baad...") and keep the opening picture from suggesting the wrong time. (Missed: Shanta. The opening put her as a little girl right after the four boys, so the user thought she was born with Ram; the script never said she was born years before them.)
2. The ElevenLabs voice parts, numbered भाग 1-4, v3 tags only where needed, in `voice_parts.txt`. (Missed: Sumitra, "did you forget everything?")
3. The line-by-line shot table: who, what, where under every line; turning points (boon, wound, death, reveal) get their own clear shot. (Missed: Ram's arrow never hitting Kumbhakarna.)
4. Hinglish captions token-matched to the Hindi (checked by script), and sources with "kehte hain" on later tellings.

**Pictures:**
5. QwenHQ only (never the 8-step fast mode). Style B.
6. Size relations written into the prompt and checked on the contact sheet (a giant three times a man's height). (Missed: Kumbhakarna as small as Ravana.)
7. "Exactly ONE <name>" / "only two characters"; state spelled out (FAST ASLEEP, eyes closed); anachronisms banned by name (no globe).
8. A picture must not already contain what code will animate (an arrow painted in the sky + a code comet = two arrows): ask for the empty scene.
9. Variants (eye stages, poses) are edits of ONE original; never an edit of an edit (colours blow out).

**Motion and effects:**
10. Stills with zoom alone are not the style: plan the section 3b effects per shot before making pictures. (Missed: Sampati and Kumbhakarna v1.)
11. Every travelling light (star, arrow, orb) starts visibly at its source and lands visibly on its target. Never use an abstract effect in place of a story event. (Missed: the arrow star "came from somewhere, went somewhere".)
12. Time effects to the spoken words and check the gaps (eye stages need more than 0.2 s).

**Render and delivery:**
13. Captions read on any picture (outline + soft band); zoom 1.0 = the whole picture; −14 LUFS measured on the master; caption fonts checked for missing glyphs (- . ?).
14. Look at a contact sheet and full-size frames of every effect before sending; say what wasn't checked (I can't hear the mix).
15. When the user says "keep it as feedback, don't redo", write it into this skill and do not touch the video.
16. Prompt words the model ignores unless forced (Sumitra first batch, 6 of 15 re-rolled): "young queen" came out a little girl → "a grown adult woman, not a girl"; two babies came out one → "exactly two babies, one in each arm, both faces visible"; Ram came out a woman with no blue skin → "a MAN with clearly blue skin"; "seen from behind" came out facing the camera → "walk AWAY, we see only their backs"; "weeps" came out smiling → "CRYING, tears on her cheeks, eyes shut".
17. Don't edit a pose where a hand touches another person: the edit erased Lakshman's head when Sumitra's blessing hand was lifted. Keep such shots still, or plan the move in a picture where the hands are free.
18. More forced wordings (Shanta episode): little boys came out with moustaches → "small kids with soft round baby-like faces, completely clean-shaven like children"; an "empty cradle" came out as a chair, a bench, a birdcage → "a small EMPTY wooden baby cradle on curved rockers with a folded white baby blanket inside"; two blue boys → "the first boy has clearly blue skin, the other three warm wheat-brown skin"; one picture came out landscape with black bars → "full-bleed vertical 9:16, no black borders". Always try 2 seeds for group shots of children.
19. Before rendering, check every frame where the caption band (y 0.63-0.72) or the hook (top third) lands: never over a face (the babies' faces, Dasharath's face). Move the camera or the hook.
20. 'Faces in the upper half of the picture' made the model paint a giant floating head in the sky (Shabari sample): don't say where faces go that way; say "no giant face in the sky, no inset portrait, no double image" and move the camera in code instead.
21. **Gods must look graceful and divine, never cartoon** (user, Shabari, 2026-12-03: the big-eyed cartoon Ram "very bad looking"; reference = classical devotional painting). Use `~/Desktop/AI Classroom Daily/ankahi/shabari/ram.py` (STYLE/NEG/RAM): realistic adult proportions, natural-sized almond eyes, refined clean-shaven face, long wavy hair in a flower-ringed topknot, pearl necklaces; say "BLUE skin: whole body, face, arms and feet" and put "brown skin, moustache" in the negative or Ram comes out tan with a moustache. Hold every other character to the same realism so they match. Look at a face close-up of each god before sending.
21b. **The hook is never "ye sab jaante hain"**, and the end is never a "kaun yaad karta hai?" question (section 1 rules): open on a claim that breaks what the viewer believes + one concrete strange object; close on an echo from the story itself.
22. Every new correction goes into this checklist and section 7 straight away, in the same turn, and the reply says so.
23. **2D with the series character library** (user, 2026-12-05): from Shravan on, every person comes from `ankahi/characters/` (locked card + locked sheet), reused across episodes; scenes are edits from the sheet. Never invent a new face for someone already in the library (section 3).
23b. Forced wordings for 2D sheets (Shravan, 2026-12-05): "pale milky clouded eyes" for blind people came out as GLOWING white ghost eyes → "dull grey cloudy eyes, open and unseeing, NOT glowing, no light in the eyes" + negative "glowing eyes, light from eyes"; "bark-cloth" for a forest sage came out as a saffron robe → "plain brown bark-cloth, NOT saffron, NOT orange"; "beautiful proud queen of thirty" came out heavy and middle-aged → "young and slim, as beautiful as a film heroine" + negative "fat, heavy, middle-aged"; a TURN sheet sometimes gets 4-5 views or a back view → "exactly three views, no back view".
23c. **Scenes from the library (Shravan test, 2026-12-05):** passing whole 3-view TURN sheets as references made the model copy the sheet (people standing in a row on a plain background) and swap features (a crown on the sage). What works (`shravan/pics.py`): pass only each sheet's FRONT view (left third), put the scene description FIRST ("A full illustrated story scene with a complete background, not a character sheet..."), the reference sentence LAST, and "character sheet, turnaround, multiple views, white background" in the negative. Words-only (no references) gave strong emotion but lost every likeness. Emotion and set fixes (crying, sobbing, a grass hut, not a stone cabin) then go in as ONE edit of that original picture. New things an edit adds come out in daylight colours (a neon-green hut in a night scene): colour-match the edit to the original and darken/blue-shift the new part with a soft mask (`shravan/img/s14_final.png`). Asking for 'tears' gives thick cartoon-blue streams: say 'a few thin wet glints of tears' next time.
23d. Shot lessons (Shravan, 25 base shots, 2026-12-05): a full-body front-view reference makes the model draw a FULL BODY even when the prompt says "extreme close-up" (failed twice): make close-ups as push-ins in code on the 2176x3840 picture instead. Edits that change several things at once or a pose ("eyes closed AND queen asleep", "hand reaches out") often come back unchanged: one small change per edit. "Keep him seen from behind" must be said in a bow edit or he turns to face us with a new crown. "Pour/fill" got reversed once (water pouring out of the pot): pick the try that matches the line. In two-person shots the prince lost his crown (s11): check every library character's lock items on the contact sheet.
24b. **Stills must feel alive: every shot gets a living detail in code** (user, Shravan sample, 2026-12-05). Water always moves (`water()` in `shravan/reel.py`: water pixels sway in slow travelling waves, the moon's streak shimmers, nothing else moves; continuous and free, better than flipping a "wave" and a "still" frame). A lamp in the picture glows over the whole room and breathes with its flame, not just a dot. People blink or their eyes flutter: make ONE "same picture, eyes closed" edit and copy ONLY the eye pixels from it onto the original (`eye_mask`, so a lost moustache or moved head in the edit doesn't matter); if the edit moves the head (s03z did both times, and an old "eyes closed" edit came back as a whole new pose), close the eyes in code (`lid()`: skin over the white from the top, a dark lash line at the edge). Check a 500 px crop of the face at the blink time.
24c. **Actions must make physical sense** (user, Shravan sample: "teer aise thodi chalate hain... ghanta peeche hai"). An arrow leaves the bow along the line of the arrow on the string, toward a target IN FRONT of the archer, in the same frame: ask for a strict side profile, archer on one side, target on the other "at the same height, directly in the arrow's line" (`shravan/pics.py` s05s). A front-facing archer with the target to the side reads as shooting backwards. A model can't make a clean "arrow released" edit (one roll dropped the bow, one changed nothing): cut on the release to a close-up of the target from the same picture with the painted arrow removed in code, and fly a code arrow in from the bow's side; on a bright sky draw the arrow itself (dark shaft, gold point, white fletching), a gold glow alone vanishes. On the hit: flash, rings of sound, the target reacts (the bell swings, damped) and the real sound.
24d. **Break an action into beats, each its own short shot** (user, Shravan sample v2, 2026-12-05: "frames ko todo parts mein"). An arrow = (1) the archer with the arrow on the string, the release (bow_release sound); (2) ONLY the arrow, big, flying, speed lines over the scene smeared sideways (`speed_bg()`: a strip of the same picture with no person in it, blurred along x, mirrored, scrolled), a whoosh; (3) the target: the arrow strikes, flash, the target reacts, its real sound. Hard cuts between beats, each 0.3-0.5 s. Think this way for every action (a curse leaving a hand, a pot falling, a door closing): cause, the thing in motion, the effect.
24e. **Sound comes from the shared libraries, never one stock track** (user: "Ramayan short mein background music aur effects bahut acche daale hain, R2 mein hai, utilize karo, chahiye to batao"). Look first in `~/Desktop/Golden_Deer_Creations/sound-library/` (README.md; music: bansuri, sitar-tanpura, veena, sad_emotional, epic; sfx: bow_draw, bow_release, arrow hits, temple_bell, shimmer, conch, boom_impact, river, birds, thunder...; R2 `raw2reel/library/ramayana/`), whooshes in `~/Desktop/raw2reel-sounds/sfx/whoosh_*`, then `story_sfx/`. Mix like the Ramayana shorts (`Golden_Deer_Creations/shorts/S002-pehla-shlok/mix.py`): a boom on the first frame, Indian instrument beds that change with the mood, ambience under each place, an effect on every visible action, music ducked under the voice (sidechain). If a sound is missing, ask the user for it with Pixabay search words. Check where the hit is INSIDE each file: temple_bell.mp3 strikes 0.5 s in (and again at 3.0 s), so start it 0.5 s early and cut it before the second strike, or the ring lands late.
24f. **Music level** (user, Shravan, 2026-12-05: "background ki awaaz thodi kam hai... 10 hai to 20 kar do"): music beds sit at about -21/-22 dB before the final -14 LUFS normalise, ducked gently under the voice (sidechain threshold 0.05, ratio 3), not -26/-27. Effects stay where they were.
24g. **Light that dies, rain that shows** (Shravan full render): a painted lamp can go out on screen: remove the flame in code (`shravan/flame_out.py`: orange pixels row-filled from their neighbours, softened), dim the room about 30%, let a thin grey smoke wisp rise from the wick, and make the code glow gutter before it dies. fxlib's 1-px `rain()` is invisible on dark 2D night pictures: use the two-layer streak rain in `shravan/reel.py` (`rain()`), drawn AFTER the moving water so the streaks don't wobble with it.
24h. **Every hit lands where the story says, and the hurt shows** (user, Shravan full render, 2026-12-05). The night arrow went into open water; the boy was hidden behind bushes, so it must vanish into THICK reeds and bushes (a close target picture of its own if the scene's bushes are thin, `shravan/pics.py` s07r), the bushes shake, then the cry. After the hit, SHOW the result: the arrow stuck in him, a small red wound and a little blood (not gore: say "small red wound, a little red blood" and put "gore, lots of blood" in the negative). A wounded or dying person must never look like they are resting: limp, twisted, face in pain, the arrow visible in every shot of him after the hit. Check each shot against "what has just happened to this person?".
24i. **New sounds from the user go into BOTH libraries the same turn**: R2 `library/story_sfx/` with `story_sfx.py add` (run from `~/Desktop/raw2reel/backend`: `docker compose run --rm -T -v "$PWD":/app -w /app -e PYTHONPATH=/app worker-media python scripts/story_sfx.py add <file> <name> "<desc>" "<tags>" "<fits>" pixabay "<notes>"`), and `Golden_Deer_Creations/sound-library/sfx` + its manifest.json and README row; a copy in `AI Classroom Daily/story_sfx/`. Check length, loudness and onset first. Short loop tiles (rain_gentle_loop, 1.5 s) are looped with `-stream_loop -1` (reel.py does it for any file with "loop" in its name).
24k. **On-screen text** (superseded 2026-12-06 for reference-style episodes: NO bottom captions, a sticker on every line, see the lesson at the end) = our captions + selective stickers (user, Kaikeyi, 2026-12-05):
   - Our Hinglish word-by-word captions keep running on EVERY line, as before.
   - English keyword stickers (3c) come only where they hit hardest: hook claims, names, numbers, the turn, the
     mid-point question, the ending. That's about half the lines, marked YES in `stickers.txt`. Never on plain
     story lines.
   - Stickers go top-left BELOW the series tag (y about 0.12-0.20), so they never touch the tag or the caption band.
24l. **Pauses are part of the script** (user, 2026-12-05: "pauses proper hone chahiye"):
   - Write one phrase per line; every line end and "..." is a stop.
   - `voice_parts.txt` lists the pause lengths: "..." 0.5 s, line end 0.6 s, hook beats 0.8 s, around the mid
     question 1.0 s, max 1.2 s.
   - When the MP3 arrives, align.py ADDS silence where the voice ran on (never cuts speech) before timing anything.
   - Cuts and sound hits land on the start of the next phrase.
24. **Read the Valmiki text itself** before scripting a Valmiki story: Gita Press Hindi pages via `~/Desktop/Golden_Deer_Creations/ramayana-index/` (section 5). Facts the popular version adds (a name, the kanwar) get "kehte hain" / "log kehte hain".
24j. **A body action (drawing a bow, raising a hand) is a cut-out rig in code, not a new AI picture per pose** (user, 2026-12-05: "why go to the model every time"). Method and tools in `ankahi/characters/rigs/README.md` and `characters/rig.py`; first rig `shravan/rig_test.py` (young Dasharath draws and releases). Pick the pose so the moving piece only uncovers sky, ground or a flat colour; slide a limb along its own length (only a thin strip opens); strings, arrows and other thin props are removed from the plate and drawn in code; fill thin painted lines with a walk that keeps nearby edges straight (vertical across a sash's upright folds). AI "remove the arm" edits do NOT work (the model redraws a different body or changes nothing): fill holes in code. Check the plate at full size after release, when everything the props hid is visible.

## 1. The story formula (the whole point)

One unsung person paid the hidden price for a famous moment, one idea. **Length: 90-100 s, never 2 minutes** (user, Shravan, 2026-12-05: "2 minutes is too much, cut the unnecessary"): about **200 Hindi words** (narration runs ~2.1 words/s; Shabari 213 words = 103 s). Count the words before showing a script; cut side facts first (extra relations, a second detail of the same beat), never the hook, the turning point or the ending echo:

| beat | time | what it does | Urmila example |
|---|---|---|---|
| 1 Known fact, made strange | 0-6 s | a famous thing everyone "knows", with a cost nobody asks about | 14 saal ke vanvaas mein Lakshman ek raat bhi nahi soye |
| 2 The pivot | 6-12 s | "Par..." — the cost had to go somewhere | Par neend yun hi gayab nahi hoti. Kisi ko toh woh neend dhoni thi |
| 3 The reveal | 12-20 s | name the unsung person, one line who she/he is | Uska naam tha Urmila. Sita ki chhoti behen, Lakshman ki patni |
| 4 The deal / the sacrifice | 20-40 s | the exchange, with one short quoted line of dialogue | Nidra Devi... "Mujhe 14 saal ke liye chhod dijiye" ... Urmila ne haan kar di |
| 5 The famous consequence | 40-55 s | tie it to a moment everyone knows | Indrajeet ko sirf wahi maar sakta tha jo 14 saal na soya ho — Lakshman ke baan ne use gira diya |
| 6 The reframe | 55-65 s | give the credit back | Baan Lakshman ka tha, par uske peechhe ki taakat Urmila ki thi |
| 7 The flip question | 65-75 s | flip the famous line into a question; the payoff is the last word | Sabko yaad hai woh bhai jo kabhi nahi soya. Par us patni ko kaun yaad karta hai, jo uske liye soti rahi? |

Rules:
- **Every script opens with the 3-beat hook from the reference reel (3c), in our own words** (user, 2026-12-05: "write the script like his start"):
  - 0-3 s: a claim that breaks what everyone knows.
  - 3-7 s: authority. "Ye main nahi, Valmiki keh rahe hain" (or the exact text that says it).
  - 7-12 s: a bigger promise, ONLY if the story really has one; never fake one.
  - Then the exact source in one line.
  - Add a spoken re-hook question at about the middle.
  - End with a callback line the viewer can repeat, plus a pointer to the next episode when one is planned.
  - Each hook beat is its own short phrase with a pause after it.
- **Never open with "ye sab jaante hain" / "sab jaante hain"** (user, Shravan, 2026-12-05, angry: "it's boring... not everyone knows!"). It was used in every episode and it assumes the viewer already knows. Open with a claim that breaks what they think, plus a concrete strange object or image, in the first 3 seconds: "Raja Dashrath ki jaan Kaikeyi ne nahi li thi. Uske peechhe tha... paani se bhara ek mitti ka ghada." The opening picture is that object, and the reel ends on it again.
- **No "kaun yaad karta hai?" guilt question at the end** (user, Shravan, 2026-12-05: "are we doing people a favour by remembering? it can go"). The beat-7 flip question had become a formula. End instead on a mirror or echo that the story itself provides, ideally a line from the source: Dasharath dies calling "Haa beta! Tum kahan chale gaye?" (Valmiki 64.75) → "Barson pehle, Saryu kinaare, ek andhe pita ne bhi apne bete ko theek aise hi pukaara tha." Then hold on the opening object.
- **Never put a killing on someone who did not do it, and give the cause of death exactly as the text gives it** (user, Shravan, 2026-12-05, twice: "Kaikeyi didn't stab or poison him, you are blaming her"; then "is that what Valmiki says? he died of grief for Ram"). Kill/take-life verbs ("jaan li", "maar diya") only for whoever physically did it (Dasharath's arrow did kill the boy). Swapping the blame to another cause is the same mistake ("Dashrath gaye us teer ki vajah se" was also wrong). Valmiki (Ayodhya 64.54, 64.58-59, 64.78): Dasharath dies of GRIEF for his son Ram, and he himself says the old curse ("you too will die of grief for a son") has come to fruit. So write the chain as the text has it: the curse came years before → he dies of grief for his son, as the curse said. Before showing a script, check every hook and twist line against the source: who did what, what killed whom, in the text's own words.
- **Short spoken lines**, 3-8 words each, mostly "tha/thi/hai" plain Hindi; no rhymes, no poem lines, no essay sentences.
- **One quoted line** of dialogue in the middle (in quotes on screen).
- **The end is the start, changed** (open on Lakshman's sleepless eye, close on Urmila's closing eye).
- **Truth:** say "kehte hain" for folk/regional tellings (Urmila's sleep is not in Valmiki; it is a later/folk tradition). Name the tradition in the post caption when known. Never invent numbers or verses.

## 2. On-screen captions (exact look)

- **Language:** Hinglish in Roman script (what Instagram India reads fastest), e.g. "Par uske peechhe ki taakat Urmila ki thi."
- **Font:** a classic serif (Cormorant Garamond look) for body, white, soft dark drop shadow, no box.
- **Keywords** (the 1-2 words that carry the line: names, neend, vanvaas, baan, patni, bhai, soti): **bold italic serif, warm gold ~#E0A878** (measured 224,168,120), slightly bigger.
- **Size/place (9:16):** ~7.5% of frame width per letter height (≈80 px on 1080 wide), block in the lower-middle, baseline ≈ 70-77% of height; 1-2 lines, max ~6 words per line; lines can be staggered (second line starts left).
- **Reveal:** word by word on the voice (each word appears as it's spoken), the phrase holds, then the next phrase replaces it on a sentence boundary.
- **Hook question goes on the COVER, not on the video** (user, Shravan sample, 2026-12-05: "ye to banner pe lagega na, video chalu hote hi ye mat chipkao"). The reel opens straight on the picture and the spoken hook with normal captions; no text card on top of the first seconds.
- **Series tag, top-left, whole video:** letter-spaced caps sans "ANKAHI RAMAYAN" (≈3% height), and under it a short gold dash + small caps "URMILA · 14 SAAL KI NEEND" (episode name · hook phrase). Same position every episode = brand.

## 2b. End card (user, Shravan, 2026-12-05: "we never ask people to follow")
Every reel ends with a ~3 s end card after the last line: ANKAHI RAMAYAN, the episode name, the source (granth, kand, sarg, e.g. "Valmiki Ramayan / Ayodhya Kand, Sarg 63-64", plus "lagbhag 2,500 saal purana granth": the date of Valmiki is a scholars' estimate, never give an exact year) and a clear FOLLOW ask ("FOLLOW karo / aisi aur ankahi kahaniyon ke liye"). Made by `shravan/endcard.py`. **Picked: look C** (user, 2026-12-05): the reel's last picture stays sharp on top, a black panel below with ANKAHI RAMAYAN, then the kand and sarg (no separate "Valmiki Ramayan" line), the age line, then a modest FOLLOW KARO (76 px, low in the panel; 120 px was "far too big") with "aisi aur ankahi kahaniyon ke liye". Reuse it every episode: change only KAND/AGE and the top picture.

**Hook question** (user picked, Shravan; for the COVER/thumbnail only, never overlaid on the reel): a question the viewer can't answer and the reel answers, with no blame in it: "Dashrath ko unki **maut** ka shaap kisne diya?". The cover asks the same in Hindi. Keep text inside the centre, away from the bottom 20% where Instagram's buttons sit. Baskerville bold italic has no "→" and spaces "·" badly: use "—", "," or "|".

## 3. Picture

**Current look (user, 2026-12-05, from the Shravan episode on): flat 2D, NOT 3D, with ONE series character library reused in every episode.** 3D cost more (re-rolls, faces drifting each episode); in 2D a character is designed once and reused all over the series.
- **The library:** `~/Desktop/AI Classroom Daily/ankahi/characters/` holds `characters.md` (rules, the style/background/negative text word for word, a locked **card** per character, the library table), `chars.py` (makes turnaround sheets from the cards: `--list`, `SEEDS=5,11 ... keys`, `--lock key file`), `sheets/` (approved, read-only, never regenerated) and `tries/`.
- **The look** is the user's own Valmiki Ramayan bible (`~/Desktop/Valmiki Ramayana/00_bible/style.md`, approved 2026-12-03): clean 2D devotional illustration, thin dark-brown ink line art, soft cel shading, realistic adult proportions, natural almond eyes; backgrounds like a normal hand-made 2D TV series (flat matte colours, no glow/haze/rays/bokeh: those read as AI). Light and glow come from code effects, not the picture. Ram and Sita are that series' locked sheets, copied in unchanged.
- **Consistency rules** (the user's, from the Valmiki bible): card pasted word for word in every prompt; new poses and scenes are EDITS made with the locked sheet as the reference picture, never fresh rolls from words when the face must match; older/younger versions are edits of the locked sheet; edit from the original, never an edit of an edit; colour-match edits; "exactly ONE <name>".
- **Order per episode:** list who appears → reuse every locked sheet → write cards for new people into `characters.md` → 2 seeds per new sheet → user approves and they are locked → one finished test scene → then the shot pictures. Each new sheet costs ~$0.07-0.10 per roll (QwenHQ).
- The older 3D notes below (style B soft cinematic, bokeh, golden dust) applied up to Shabari; don't use them for 2D episodes. Keep faces above the caption band (y 0.63-0.72).

- 2.5D storybook illustration: flat soft shapes, gentle gradients, glowing light (moon, diya, magic dust), bokeh, warm reds/golds vs night blues. One consistent look per character (character sheet first).
- **It is NOT just still pictures with zoom** (user, 2026-11-30: "did you not see those subtle differences?"). The reference is light 2D cut-out animation: small pose changes, layered characters, light effects that travel between shots. Section 3b lists every effect and how we build it. 8-12 shots in 75 s, extreme close-ups of eyes and hands as motifs.
- **Picture quality is the budget** (user feedback 2026-11-30): use the Modal class `QwenHQ` (Qwen-Image-Edit-2509 without the 8-step Lightning LoRA, 40 steps, true CFG 4, native 1088x1920, Real-ESRGAN 2x -> 2176x3840). Never the fast `QwenImg` for these reels. About $0.07-0.10 per picture.
- **Look (style B, picked by the user):** premium 2.5D animated film still, NO black outlines, soft airbrushed shading, gentle 3D volume, warm rim light, bloom around lamps, golden dust, bokeh, shallow depth of field. Prompts and the negative prompt are in `~/Desktop/AI Classroom Daily/ankahi/kumbhakarna/pics.py`.
- Spell out "exactly ONE <character>" / "only two characters" — the model likes to add a second copy of the hero. A reference image makes the edit model copy its pose: for action poses, describe the character in words instead.
- Renderer: `~/Desktop/AI Classroom Daily/ankahi/<episode>/reel.py` (zoom 1.0 = the whole picture, slow push-ins, dissolves, dust, vignette, tag, captions with a dark outline + soft band so they read on white too, music by mood, effects, -14 LUFS). Copy it per episode and change SHOTS, TAG2, KEYS, HOOK, the music and effects.
- No Wan/H3. LTX first+last frame only for the 2-3 small pose moves (section 3b).

## 3b. Motion and effects in the reference (studied frame by frame, 2026-11-30)

What it does, and how we build each one. Code effects go in `reel.py` and cost nothing; GPU items are marked.
1. **A white star that travels** (Nidra Devi goes from Lakshman to Ayodhya): a bright 4-point star with bloom, flying along a curved arc across the night sky over 2-3 s, leaving a dotted sparkle trail that hangs and fades. Code: a bezier path, a star sprite with additive glow, trail particles spawned along the path with their own fade and twinkle.
2. **The orb as a carrier**: a glowing moon-white orb floats above an open palm, Urmila's face appears inside it, then the orb passes from one hand to another hand and later sits between two scenes. Code: a radial-glow orb sprite, a circle mask for the face inside, moved between keyframed points. The same light object joins shots.
3. **Split screen with light between them**: Lakshman on guard in the top half, Urmila asleep in the bottom half, the orb on the seam glowing brighter on her keyword. Code: two pictures stacked, a soft seam, the orb on top.
4. **White bloom flash as a transition**: on arrival the frame washes to a soft white-lilac glow and the next shot comes out of it. Code: an additive white radial bloom that peaks over ~6 frames, the cut hidden at the peak.
5. **Small pose changes**: Lakshman's hands come together in namaste; Urmila brings her palms together; a hand reaches toward another. GPU: make the two poses with Qwen-Image-Edit from the same picture (same seed, "now her palms are joined"), then LTX first+last frame for the in-between (~$0.10-0.20 per move). Cheap fallback: a 0.5 s crossfade with a slight push.
6. **Eyes**: a bloodshot open eye at the start; at the end a closed eyelid with a beam of sparkles falling onto it, then the eye opens in 3 stages (closed, half, open). GPU: Qwen-edit the same close-up into closed/half/open; code flips them over 0.4 s with a tiny settle. The sparkle beam is code (a vertical soft light column with falling glints).
7. **Sparkles that live on things**: glints along the closed eyelashes, stars on Nidra Devi's dress, a halo ring with a crescent moon. Code: twinkle points placed on a mask (bright pixels or a hand-drawn list of points), each fading in and out on its own phase.
8. **Lights coming on**: the palace roofline lights up lamp by lamp from left to right when the exile ends. Code: a row of small warm glows with staggered fade-ins.
9. **Layers / depth**: characters move a little against the background (parallax), a foreground hut or pillar edge slides faster. GPU-light: make the character on a plain background and cut it out (BiRefNet/rembg on Modal), or a depth map (Depth Anything, ~$0.01) and shift by depth. Push-ins are slow (~3-6% over a shot).
10. **Fine film grain over everything**: soft, fine, moving every frame, barely visible, which takes away the "clean AI picture" look. Code: small Gaussian noise at ~3-4% strength, new each frame, after the vignette.
11. **Bokeh + floating dust** in most shots (already in `reel.py`), stronger and warmer in the hand/orb close-ups.
12. **Captions hold while the picture changes**, so a pose change happens under a steady line.

**Built and tested (2026-11-30):** the effects live in the shared library `~/Desktop/AI Classroom Daily/ankahi/fxlib.py` (import it; `kumbhakarna/reel.py` is the worked example: `shot_buf()` draws each shot's effects into a float buffer before the dissolve, blooms on key words, grain last). First proven in `fx_test/fx.py`: `draw_star` (bezier flight + hanging sparkle trail), `bloom` (white flash hiding a cut), `draw_orb`, `twinkle_points`/`draw_twinkles` (sparkles on the picture's own warm highlights), `draw_beam` (light column + falling glints onto the eyes), eye stages with a 3-frame mix and a zoom bump, catch-light flare, `grain` (amt 4.5; 7 was too noisy). Effects add into a float buffer (additive light), before dust/vignette/captions; grain goes last. Render cost: ~1 min for 11 s on the Mac. Not yet built: split screen, lamps lighting in a row, LTX pose moves, depth parallax.
Eye stages recipe: edit the ORIGINAL picture into "eyes closed" and "eyes half open" (QwenHQ with the picture as reference, "keep everything identical, change ONLY the eyes and mouth"). Do not edit an edit for the third stage (it came out over-saturated); paste just the eye region of that edit onto the half-open picture with a feathered mask and colour matching (`fx_test/fix_open.py`). The original picture itself won't match the edits (its light and framing shift), so all stages come from edits.

Per-shot effect plan used in Kumbhakarna v2 (copy the pattern): twinkles on every shot's own gold highlights; embers from fires/torches found automatically (`fire_sources`); a light beam from a god to the hero's hands; a goddess arriving as a white star that settles as a small orb; lamps dimming as he sleeps; zoom bumps on "dhol baje / shankh baje"; eyes in 3 stages with a beam before; a gold comet for the arrow on an EMPTY sky picture (a picture that already has the arrow painted in would show two); petals on the death shot; bloom flashes on the turning words.
Time each effect to the words (`at(line, word)`), and check the spacing: "aankh khuli" is said in 0.2 s, too fast for three eye stages, so the half stage starts one word earlier.

Before scripting an episode, mark on the beat table which shots get which of these (aim: one moving light object that crosses the story, 2-3 pose moves, one eye moment, grain everywhere). Plan pictures in pairs where a pose changes.

## 3c. Reference study: "The Sita Ravan took was not the real Sita" (Ramayan Part 2, 132 s; user, 2026-12-05)
The user loves this reel's engagement. Learn the METHOD; never copy its art, words or layout one-to-one (media kept
local in `ref_sita/`: reel.mp4, frame sheets, words.json).
- **Hook = 3 beats in 12 s.**
  - (1) A myth-buster that flips what everyone knows, said in the first 3 s over the most famous picture of that
    moment ("the Sita Ravan took was not the real Sita").
  - (2) An authority line that kills "fake" doubt at once ("ye main nahi, Tulsidas ji keh rahe hain").
  - (3) An open loop promising a bigger place ("this story goes from the Ramayan straight to the Mahabharat").
  - Then the exact source (kand, which moment) before any story.
- **Re-hook at the middle:** a spoken question ("par sawal ye hai, wo chhaya thi kaun?"), then a new source opens.
- **Ending:**
  - A callback the viewer can use ("next time someone questions the Agni Pariksha, remember...").
  - A cliffhanger to the next part ("Draupadi ke paanch pati kyun? Agle part mein"), so it plays as a series.
- **Keyword stickers:** the main on-screen text is NOT a caption of the Hindi.
  - It's a 2-line English headline top-left (about x 0.045, y 0.07 to 0.12): a small grey condensed caps line of
    context, then a big condensed caps line with a soft glow.
  - Words pop in one by one as they're spoken (each about 0.2 s), 2 to 5 words a scene, cleared on every cut.
  - Line 2's colour has a meaning: gold = scripture/fact, red-orange = fire/danger, lavender = shadow/illusion.
- **Verse cards:**
  - A cream paper note pinned with a brass pin, slightly tilted, background blurred.
  - The Devanagari verse is highlighted word by word with an orange marker as it's recited.
  - Then a small quoted Hindi meaning, a thin red rule and the exact source ("Ramcharitmanas, Aranya Kand, after
    doha 23"; "Valmiki Ramayan, Uttar Kand 7.17.25").
- **Museum tags:** a small cream label with a red left edge, bottom-left, for every painting and source (artist,
  year, text name).
- **Objects as metaphors:** a warm spot-lit wall with a wooden shelf, used as an "archive" set. Each idea is a real
  object:
  - a mirror = the shadow Sita; a book on a stand = the Manas; two palm-leaf bundles joined by a drawn arc = Ramayan
    to Mahabharat;
  - three fire bowls lit one by one with name tags = "1 soul, 3 births";
  - the mirror cracks on "her shadow burned".
  - Cheap, reusable, and it reads as research.
- **Animation is small but always means something:**
  - a translucent lavender double of Sita stays behind as she fades into the fire;
  - a diya grows into a fire; sparks rise; fireflies;
  - a glowing Lakshman rekha arc is drawn;
  - a glow line runs along the book page; fire creeps up a saree hem;
  - a painting is tinted lavender on "Chhaya Sita".
  - A cut every 3 to 6 s, one visual idea per sentence.
- **Look:**
  - A case-file paper overlay over everything: binder holes down the left edge and a faint centre fold.
  - A warm, dark grade.
  - Mixed public-domain Raja Ravi Varma paintings (credited on a tag) with photoreal scenes. (We keep OUR flat 2D
    library; Ravi Varma is public domain, but mixing looks would break the series.)
- **Voice:** one male narrator, fast and conversational, verses recited in rhythm. Sound measured, not heard (see below).
- **Colour (copy it: a grade is not art; user, 2026-12-05: "copy the colour too, it's good")**, measured over the
  whole reel:
  - Dark and warm: frame brightness p5/median/p95 = 0.04 / 0.22 / 0.75, median saturation 0.58.
  - Blacks are warm brown, never neutral grey.
  - Heavy vignette: the corners are about 1/5 the brightness of the centre (wall centre #604217, corner #110d03).
  - Palette by area: #0c0603 22%, #1f140c 20%, #3a2511 13%, #5f3d1e 10%, #383334 7%, #5f564f 6%, #8d6030 6%,
    cream #dbcaa7 6%, #8f857a 5%, amber #c5914b 4%.
  - Night scenes go blue-black with warm firelight; day scenes keep a warm haze.
  - Do this as a code grade on our 2D frames (warm shadows, lowered mids, strong vignette), not in the picture prompt.
  - Text colours:
    - sticker line 1 grey about #a9a39c;
    - line 2 gold #c39f4b (core about #d4ae58), red-orange #cd5a36 or lavender #c0b2ca, each with a soft
      same-colour glow;
    - verse card paper #e4d1a7, ink #351900, marker #edc56d, source line in red.
- **Voice delivery (measured, ref_sita/words.json + bands.npz):**
  - Same overall speed as ours: about 2.1 words/s (Shravan 2.16).
  - The difference is the phrasing: short phrases of 1 to 2 s (3 to 6 words), each followed by a 0.4 to 0.8 s
    pause. About 97 pauses in 132 s, one every 1.3 s.
  - A clear 0.7 s stop after each hook beat.
  - Verses are recited in rhythm, with about a 1 s pause between the two halves.
  - So write the script one phrase per line, so the voice pauses at every line end. Ask the user to record with
    those line breaks, or join the parts with the gaps in align.py.
- **Sound (measured; nobody here can listen, so these are numbers):**
  - The bed is one very quiet tonal drone, a steady peak near 290 Hz (about D), about 20 dB under the voice.
  - In the pauses the mix drops about 21 dB, almost silence. The bed must not fill the pauses.
  - EVERY cut has a hit: a low boom (30 to 150 Hz rising 15 to 35 dB over the pause, peaking about level with
    the voice) plus a high whoosh (5 to 10 kHz). The sound marks each change of picture.
  - Mix -14.2 LUFS, loudness range 6 LU (steady, compressed).
- **What we take into Ankahi:**
  - the 3-beat hook with an authority line;
  - a mid-point question;
  - the callback plus a cliffhanger to the next episode;
  - word-synced keyword stickers in our own fonts and colours;
  - verse cards with marker highlight and exact source;
  - museum tags;
  - an object "archive" set for the source and summary beats.

**Built (Kaikeyi, 2026-12-06): `ankahi/kaikeyi/reel.py` is the template for this look.** Grade as a per-channel LUT
(gain R 1.03 / G 0.97 / B 0.84, power 1.45, warm lift in the blacks) times a strong radial vignette; paper overlay
(binder holes x 30-54 every 232 px, fold at 0.63 W, faint fibre noise); stickers in Oswald-Bold (line 1 grey 44 px at
y 300, line 2 up to 112 px with a blurred same-colour glow, words pop 1.25 -> 1.0 in 0.14 s on the trigger word, groups
split evenly over the triggers); verse card and museum tags are Hindi, so `sprites.py` renders them in Docker (Mac
Pillow has no raqm: Devanagari breaks) with Kohinoor Devanagari (`fonts/KohinoorDevanagari.ttc`, a local copy of the
macOS font); marker highlight drawn on the Mac from the word boxes in `card.json`. Hard cuts with a 0.08 s brightness
flash and a boom + whoosh on every cut. Without `words.json` the renderer estimates word times (2.1 words/s + the pause
table) and renders silent, so the look can be checked before the voice exists.

## 4. Sound

Soft cinematic pad/drone + a single instrument (flute/strings), drops to near silence before the flip question, a gentle hit on the payoff word. Voice: warm, intimate narrator, unhurried. Mix -14 LUFS.

Voice by API (user, 2026-12-05: "I have the ElevenLabs API key, we'll make it with that"): narrator Shardul (voice id `6EphsklDopDQ6eRkwNHT`, model `eleven_v3`, language `hi`), one MP3 per भाग. Helper: `~/Desktop/Golden_Deer_Creations/voice-common/eleven.py` (reads `ELEVENLABS_API_KEY` from `Golden_Deer_Creations/.env`; never print or copy the key). Cost is about 0.4 credits per Devanagari character: show the character count and get the user's OK before generating.

## 5. Where to find stories (check every one before scripting)

- **The user's Valmiki index (use first):** `~/Desktop/Golden_Deer_Creations/ramayana-index/` has every sarga's subject and Gita Press page number per kand (`kand-2-ayodhya.md` etc.). The Hindi pages are images: `curl https://media.veducation.world/converted-jpg/650ac5d2e25bd51f93dc77f8/<page>.jpg` (the page number in the index is the file number) into the scratchpad, then read them. Ankahi Shorts ideas are marked "Shorts:" in those files.
- **Primary texts (to verify):** Valmiki Ramayana verse-by-verse with translation — valmiki.iitk.ac.in; Griffith (Project Gutenberg), Shastri/Dutt prose (wisdomlib.org).
- **Later/regional Ramayanas (most "ankahi" episodes live here):** Adhyatma (Maya Sita), Ananda (Ravana's penance and boons), Adbhuta (Sita as Kali), Krittivasi/Bengali (Ahiravana/Mahiravana in Patala), Kamba Ramayanam/Tamil (tragic Ravana), Ranganatha/Telugu (the squirrel at the setu), Jagamohana/Odia (Shabari's berries), Ramcharitmanas, Eknath's Bhavartha Ramayana, Jain Paumachariya, Bundeli oral Ramayana (Shanta), Gond Ramayani (Lakshman-centred), Thai Ramakien, Malay Hikayat Seri Rama, Cambodian Reamker (Suvannamaccha the mermaid).
- **Retellings for leads:** Devdutt Pattanaik (Sita; The Book of Ram; devdutt.com), A.K. Ramanujan's essay "Three Hundred Ramayanas", Kavita Kané (Sita's Sister — Urmila; Lanka's Princess — Surpanakha), Anand Neelakantan (Asura), Chitra Banerjee Divakaruni (The Forest of Enchantments), Manini Anandani (Mandodari).
- **Lists to mine:** Wikipedia "Versions of the Ramayana", talkingmyths.com folktales from Ramayana, sanskritimagazine.com.

Starter list of unsung people/episodes: Urmila's sleep · Shanta, Ram's sister · Shrutakirti and Mandavi (Bharat/Shatrughna's wives) · Sumitra sending Lakshman with Ram · Sampati's burnt wings · Trijata's dream · Svayamprabha's cave · Shabari's waiting years · the squirrel at the setu · Ahalya's waiting · Kaikeyi's boon backstory (the chariot wheel) · Mandodari · Vibhishana's wife Sarama · Ravana the veena player · Kumbhakarna's sleep boon · Jatayu's last flight · Maya Sita · Ahiravana and Hanuman's son Makardhwaj · Sita's earth return · Lav-Kush singing to Ram.

## 6. Workflow

1. Pick the unsung person; find the episode in at least two sources; note which tradition it comes from.
2. Write to the formula (section 1), about 200 Hindi words (90-100 s), mark legend lines "kehte hain".
2a. **Who-is-who check (user, Sumitra episode: "who is Kausalya? I didn't understand this script").** The first time any person is named, say how they connect, in the same breath: "Ram ki maa Kaushalya", "Kaikeyi ke bete Bharat", "Jatayu ke bade bhai Sampati". Only Ram, Sita, Lakshman, Hanuman and Ravana need no introduction. Also explain any event the viewer may not know in a few words ("beton ke liye hue yagya ki kheer", not just "yagya ki kheer"). Read the script once as a viewer who knows only the basic Ramayana; any line that needs outside knowledge gets rewritten.
2b. **Scene check, before showing the script to the user (mandatory; the user has caught missed scenes more than once).** Under every script line write the picture that shows it: WHO is in frame, WHAT they do, WHERE. A line is only ready if a stranger watching with the sound off would understand that moment from the picture alone. Check hardest the turning points (a boon given, a wound, a death, a reveal): each gets its own clear shot. Never replace a story event with an abstract effect. Any effect that travels (star, arrow, orb) must start visibly at its source and end visibly at its target, ideally in the same shot or across a cut that shows both. Show the user this line-by-line shot table along with the script.
3. **Give the voice script ready for ElevenLabs, unasked:** numbered parts (भाग 1, 2, 3, 4: about 2 lines each, the flip question alone in the last part), ElevenLabs v3 tags only where they are needed (an [emotional] quote, a [softly] flip line), saved as `voice_parts.txt`. (User, Sumitra episode: "give the voice properly, 1 2 3 4, did you forget everything?") User voices it on ElevenLabs, one MP3 per part; time words (Whisper, see ~/Desktop/AI Classroom Daily/pieces/dev2028_en/voice_hi.py).
4. Character sheets → 6-10 stills → push-ins/particles → captions (section 2) → sound → -14 LUFS → look at frames.
5. Cover (give it with the caption, unasked): `shanta/thumb.py` (run in Docker for Hindi shaping): the unsung person's close-up, "ANKAHI RAMAYAN" tag, a Hindi question in three lines (small white / big white / big gold), all inside the centre 1080x1440 the profile grid shows. No ? . - in the Devanagari font.
6. Post caption: hook line + the flip question + tradition/source note + 15-20 hashtags.

## 7. Lessons and mistakes (read before every episode; add new ones at the end of every session)

Pictures:
- **Scale: a giant must look giant in every shot he shares with someone.** (User, Kumbhakarna episode: in the court shot he pointed at Ravana and looked the same size, "chhota sa hi lag raha tha".) In the prompt, give the size relation in plain terms ("Kumbhakarna is three times Ravana's height: his head nearly touches the ceiling, Ravana on his throne only reaches his knee"), frame wide enough to show it, and check scale on the contact sheet before rendering.
- Quality: never the 8-step fast mode for these reels; use `QwenHQ` (2176x3840). The Sampati stills (fast mode, 768x1344) looked soft next to the reference.
- Asking for "2.5D storybook" drifted into a Pixar 3D eagle; name the look exactly (style B text) and add "not 3D render" only if the chosen style is flat.
- The model adds a second copy of the hero (two Kumbhakarnas, two eagles, a ghost giant in the sky): say "exactly ONE <name>, only one figure in the picture"; for two people, "only two characters, nobody else".
- A reference image makes the edit model copy its pose and rock (the young brothers kept standing instead of flying): for poses that differ from the sheet, describe the character in words without the reference.
- Keep one species/design: old Sampati drawn separately came out as a pink-headed vulture while the young ones were eagles. Make the older version by editing the younger sheet.
- State the obvious about state: a character who must stay asleep needs "FAST ASLEEP, eyes closed" (he sat up awake during the drums); a dead/defeated one "lies flat on his back, eyes closed".
- Ban anachronisms by name when the scene invites them: "no planet, no globe, no modern objects" (a globe of the Earth appeared under the gods).
- Each picture made in one step from its own prompt or from one base frame; chains of edits drift (colours went psychedelic in a test).
- Redo budget: expect 3-6 of 14 pictures to need a re-roll; always try 2 seeds for the hard ones and pick.

Story to picture (user feedback, Kumbhakarna v2, 2026-11-30: "you never showed Ram's arrow hitting him; a star flies in from somewhere and goes somewhere, nobody can tell. You keep making this mistake; don't you check the scenes when you write the script?"):
- The arrow line "Ram ke baan se..." got an empty sky with a gold star crossing it, then a cut to him lying dead. No Ram, no Kumbhakarna, no hit. A travelling light with no visible source and target means nothing. The fix (not yet done; the user said to keep it as feedback): one shot of Ram drawing the bow and releasing it, the arrow flying across the frame with the gold trail, then a shot of the arrow reaching the giant (the impact as light, with no gore) before he falls.
- This is the same class of mistake as the small Kumbhakarna in the court: the picture didn't show what the line says. Step 2b of the workflow exists to stop it; run it every episode.

Sumitra episode (2026-11-30), what worked and what didn't:
- **Lamps lighting along a path** (built): make the LIT picture first, then edit it to "every diya unlit", and sweep a soft front from the bottom of the frame (near) to the far end (`sumitra/reel.py` shot_img s10). Give it about 2 s; 1 s looked like a flash.
- A light beam aimed at babies in a mother's lap ran its sparkles down her face: keep beams short (start just above the target) when a face is above it.
- LTX renders at 704x1280, too soft next to the 2176x3840 stills; don't use it for these reels unless the clip is upscaled and still matches.
- Caption phrases must never leave 1-2 words alone ("thi.", "hai..."): `phrases()` now only splits a long sentence when more than 2 words remain.
- Eye stages from one original worked first time for a closing eye with a tear (open, half, closed edits).

Shanta episode (2026-12-01):
- Whisper stretches a sentence's first word over the pause before it (फिर, सालों, तब, उसी: a second early), so captions showed up early. `shanta/align.py` fixes it: a word longer than 0.9 s starts 0.5 s before its end. Copy align.py from shanta/ for new episodes.
- A batch of pictures can stop silently (2 of 14 missing) or hang for an hour (Modal / laptop asleep): count the files after every batch, and stop and re-run anything that takes over 15 min.
- Dry → rain worked well: edit the drought picture into "the same place, raining, the same people raise their arms", crossfade, then code rain (`fxlib.rain`) from the clouds.
- The renderer's `ease()` was not clamped: past 1 it runs backwards, and the rain shot faded back to dry after a second. Fixed in all three reel.py files. Always look at a strip of frames across the WHOLE length of every effect, not only its start (the contact sheet at the shot's middle missed it).
- Shanta v2: added light vanishes on bright backgrounds (Vishnu's light on a golden sky). `draw_lit()` in shanta/reel.py darkens a little under the comet before adding it, and trails are drawn brighter (`trail_gain` 1.2). Turn twinkles OFF in a shot where a light travels: the twinkles on Ravana's gold looked like the arrow.
- One light object can carry the whole chain across cuts when it keeps its colour: Vishnu's blue-white light leaves his palm, comes down into the kheer pot, and baby Ram's glow is the same blue. That is the "moving light that crosses the story" from section 3b.
- Captions sit at 0.63-0.72 of the frame: a seated teacher's face (Vashishtha) landed under them; frame such shots higher (centre lower in the picture, a little zoom).
- When the painted picture lacks the small objects an effect needs (diyas beside each cradle), anchor the effect to the subject instead (a soft glow on each baby as its name is spoken) rather than re-rolling.

Shabari episode (2026-12-03):
- For a pose or character that keeps failing, EDIT a good approved picture instead of re-rolling: Ram eating a ber came from the approved ber scene, and Sugriva stayed a monkey only when edited from his own sheet picture (from words alone he turned human twice). Edited pictures come out oversaturated: colour-match them to the source (`shabari/colour.py`, per-channel mean/std).
- Hanuman/Sugriva turn human unless the prompt says "clear MONKEY face, monkey muzzle, fur on the face, long tail, NOT human". Ten-headed Ravana: "exactly TEN heads in one long row (five each side)". Berries: "tiny cherry-sized ber, no apples". Ravana abduction needs "evil menacing face" and Sita "CRYING, reaching down".
- Anchor every light to something visible: palm, diya, mountain peak, bowstring tip; read the positions off the picture with a marker overlay before rendering.
- An "age passing" shot works well: one doorstep picture, two edits (middle-aged, old), slow crossfades.

Captions and edit:
- **Stills + zoom alone are not the style** (Sampati and Kumbhakarna both missed it): the reference's life comes from moving light (star trail, orb, bloom flashes), small pose changes, eye stages and fine grain. Plan them per shot (section 3b) before making pictures.
- Hinglish captions are written token-for-token against the Hindi script (same word count per line, checked by script) so each Roman word gets the Hindi word's time.
- White captions vanish on white feathers/clothes: always the dark text outline + the soft band behind the caption area.
- Zoom 1.0 must be the whole picture (an extra 1.35x headroom cropped faces off the frame); centre each push-in on the face that matters.
- Single-pass loudnorm on a voice with pauses lands ~2 dB low (Kumbhakarna came out -16.3 LUFS): measure the master and correct to -14 (the renderer now does a second pass).
- Opening and closing callbacks work: return to the opening image for the "Sabko yaad hai..." line, then end on the unsung person.

Story:
- Folk and later tellings get "kehte hain" (Indrasan/Nidrasan, Urmila's sleep, Shabari's berries); Valmiki facts don't need it. Name the source in the post caption.

Shravan sample (2026-12-05, user's notes on the first 2D render):
- The hook question was pasted on the opening frames: it belongs on the cover only (checklist 2b note, item 84).
- Still pictures felt dead: moving water, a room-wide lamp glow, blinks and eye flutters added in code (24b).
- The arrow flew sideways from a front-facing archer to a bell beside him: remade as a side-profile shot with the bell in the arrow's line, then a hard cut to the bell close-up, code arrow, swing and rings (24c).
- Sample v2 notes: the arrow was one continuous shot; the user wants an action split into beats with a hard cut each (24d). The mix used Shivaji's stock tracks: use the Ramayana sound library and whooshes (24e). The bell rang 0.5 s after the hit because the file starts with silence: measure each effect's onset.
- Full render notes: the curse ember started on the father's forearm because the palm position was read off a small grid; check effect positions on a 400 px crop (the cover used the same point). Placing the ember points on full-size crops is part of the frame check.
- Cut-out rig test (Dasharath's bow): QwenHQ could not make a rig plate ("remove his right arm" gave a different, wider body or no change; "seen from his left side, right arm hidden" was ignored). The working plate came from code: one-sided fill from below to continue the quiver, a vertical walk for the neck and chest, thin props removed before the arm holes. Smears showed up only after the release (where the arrow lay along the arm's top edge, and where the string crossed the sash): remove only the prop's own pixels there (24j).
- Kaikeyi look build (2026-12-06): a cloth wave done with np.roll wrapped the banner's bottom edge to the top of its box (a floating sliver of cloth). Shift columns with clipped row indices so the edges repeat the sky, and keep the box well clear of the cloth. Captions over a wide shelf shot sat on the object itself: per-shot caption height (0.80 under the shelf). Painted-out diya flames re-drawn in code must sit on the wick: check on a full-size crop (the first try floated above the spout).
- User, 2026-12-06 (Kaikeyi look sample): "no need for the English captions down below: we narrate it, the main keywords are highlighted at the top." In the reference style the bottom Hinglish captions are OFF (reel.py `CAPTIONS=1` brings them back); then EVERY line gets a keyword sticker (stickers.txt all YES) so the screen is never empty, with a soft dark scrim behind the sticker so it reads over bright pictures; the verse card, museum tags and sticker colours stay. Keep faces and heads below y 0.30 of the frame in camera moves (the sticker sits at y 300-470), otherwise the sticker covers the face. This supersedes rule 24k's "captions on every line" for the reference-style episodes.
- User, 2026-12-06: I asked the user to record the Kaikeyi voice; they answered "can't you make the voice? I have ElevenLabs." The key is in Golden_Deer_Creations/.env and `ankahi/voice_gen.py <episode>` makes all parts from voice_parts.txt (state the character count; never print the key). Never wait for the user to record: generate, align, render.
- User, 2026-12-06 (Kaikeyi full render): (1) A shloka card on screen must be READ ALOUD by the narrator ("so the viewer feels Ramayan is playing"): put the verse in the script line and voice_parts, the marker follows each verse word. Whisper misses Sanskrit words, so the marker uses word END times (word k sweeps from the end of word k-1 to its own end) and align.py ends unheard words where the voice first goes quiet. (2) The card paper is about 40% transparent (alpha 0.62) so the faces behind show through; the picture under the card starts when the shloka starts, not later. (3) The film grain made the file 445 MB (noise does not compress): encode with crf 25 (about 80 MB, looks the same on a phone; the user compared both). (4) A sticker covered Kaikeyi's face on the "unconscious" shot: check sticker vs faces on EVERY shot's frame at its real time, not only on a sample. (5) Redoing one voice part: `python3 ankahi/voice_gen.py <episode> <part number>`; state credits first (about 0.4 per Devanagari character).
- User, 2026-12-06 (Kaikeyi cover): the first cover "looked AI-made": too bright and glossy next to the dim video, text too bold. Covers for this look are built from the video's own pieces: `thumb_base.py` (Mac: reel.py's grade, vignette, paper overlay and series tag on the picture, no text) then `thumb.py` (Docker: Hindi in Kohinoor Devanagari semibold, cream + the video's red with a soft glow, not Baloo ExtraBold). No model credits (Modal) are needed for cover changes: crop, text, picture choice and grade are all local.
