---
name: phad-katha
description: Make Ramayana (and other Indian epic) videos in the Phad scroll-painting look of Rajasthan, the user's chosen look for their whole YouTube Ramayana series - flat red/yellow/green/ochre figures with one ink outline, profile faces with long kohl eyes, a painted scroll frame with a red caption band, scroll-pans from panel to panel - built entirely in HTML/SVG with a reusable library (48 Ramayana characters, animals, props, sets, walk/IK/poses, bow and arrow rigs, flower rain, title cards), rendered to MP4 (9:16 Shorts or 16:9 episodes) with a synthesised Indian score and optional narration. Use for any Ramayana / Phad / "naya look" / "phad wala" episode, short, trailer or scene, for a new character or set in this style, or when the user says "Ramayana ka agla episode banao".
---

# Phad Katha: Ramayana in the Phad scroll look, made in code

Chosen 2026-12-04 by the user and their team as the look of their entire Ramayana YouTube series (after comparing
it with a rod-puppet look and Madhubani). Everything here is original drawing in the *tradition* of Phad painting;
never copy a specific Phad scroll, a channel's script, art or episode structure. Write every line yourself.

## The look (what makes it Phad, keep all of it)

- **Flat colour, one outline.** Red `#c8281e`, yellow `#f2b62a`, green `#3f7d3a`, ochre ground `#f0c768`, orange,
  blue for Ram. No gradients on figures, no shading, no perspective. One dark ink line (`#1a1210`) round every shape.
- **Profile faces, big kohl eye.** Every face is in profile with a long almond eye whose kohl runs to the ear, a
  gold ear disc, a small red lip. Expression is in the brow, the eye and the body, not in a cartoon mouth.
- **Rank by size (hierarchic scale).** The most important figure in a scene is the largest: Ram > Lakshman > courtiers;
  Ravan is huge in Lanka. Use `scale` for this deliberately (see reference/style-guide.md table).
- **Patterned, decorated world.** Dotted borders on cloth, triangle friezes, flower sprigs on walls, Phad trees made of
  round leaf clusters, rocks as stacked lobes, water as wave rows with fish. Fill empty wall with sprigs or a band.
- **The scroll.** Every shot sits inside a painted frame (red/yellow dashed border) with a red caption band below
  (`PH.frame(sh)`), optional series cartouche top-left (`tag`). Long episodes use the **scroll-pan**: panels painted
  side by side and the camera glides from one to the next while the storyteller's lamp pool moves (`lampKeys`).
- **Motion is small and painterly.** Figures are jointed cut-outs: they walk, raise an arm, bow, turn (flip through
  `facing`), blink, breathe. Light, camera and a few big actions (the bow snapping, the arrow flying) carry drama.
- **Captions:** Yatra One (Devanagari + Latin), cream with gold keywords `*word*`, in the red band. Hinglish or Hindi.

## Files

```
lib/core.js, puppets.js, sets.js   the engine (film clock, shots, camera/parallax, captions, light FX, maths PK.M)
lib/phad-base.js     palette PH.C, primitives, joints + 2-bone IK, the Phad head, flame/diya, PH.Film, PH.frame
lib/phad-figure.js   PH.figure (men/women/children, monkey/bear/demon kinds, stand/kneel/seat/sit), POSES, walk, speak
lib/phad-cast.js     PH.cast.* : 48 Ramayana presets (ram, sita, lakshman, hanuman, ravan with 10 heads, ...)
lib/phad-props.js    PH.props.* (bow, pinaka, arrow, mace, sword, garland, paduka, mountain, ...), PH.bowRig, PH.arrowFly
lib/phad-beasts.js   PH.beasts.deer / horse / elephant / bird (jatayu, garuda, crow)
lib/phad-sets.js     PH.S.* sets (sky, ground, wall, palace, house, pavilion, throne, hut, tree, forest, water, boat,
                     mountain, fire, yajna, lanka, bridge, panels, ...) and PH.FX (glow, rays, motes, tint + petals, aura, title)
templates/scene-short.html   9:16 starter          templates/scene-long.html   16:9 starter with a 3-panel scroll-pan
examples/shiv-dhanush/       20 s Short: Ram breaks Shiva's bow, Sita's varmala (copy its patterns)
examples/cast-gallery.html   every cast preset on one sheet;  gallery-actions.html  props, animals, poses, seating modes
examples/gallery-sets.html   every set piece and effect
examples/previews/*.png      those three sheets already rendered: LOOK at them first to pick presets and sets
scripts/new-film.sh DIR [--long] [--demo]     film folder with its own lib copy + starter scene
scripts/still.cjs scene out 1 4.5 120f        PNG stills + contact.png, prints page errors
scripts/render.cjs scene out.mp4 [--voice v.wav] [--score auto|none|f.wav] [--from s --to s] [--lufs -14]
scripts/score.py cues.json out.wav            tanpura/bell/drum/flute/boom... from F.cue() calls
reference/api.md            every function and option            reference/style-guide.md  Phad rules, colours, rank, layouts
reference/ramayana-cast.md  who looks how, which preset, story order   reference/episode-guide.md  planning a series episode
reference/storytelling.md   how to write an episode script: fidelity to Valmiki, retention, coverage sheet
reference/series-order.md   the series telling order: Ravan (Uttar Kand) first, then Bal Kand ... Yuddh, rest of Uttar
```
Needs Node 18+, Playwright (`NODE_PATH=$(npm root -g)` for a global install), ffmpeg, python3 + numpy.
Fonts load from Google Fonts (Yatra One); offline, captions fall back to Kalam/Georgia - check stills if offline.

## Workflow (do all of it, in order)

0a. **Series order.** Read `reference/series-order.md`: Ravan's backstory (Uttar Kand E116-E126) is told FIRST, then Ram from E01A.
0. **Script rules.** For any series script read `reference/storytelling.md` first and make the coverage sheet.
1. **Story and format.** Short (9:16, 45-90 s) or episode (16:9, 3-12 min)? Read `reference/episode-guide.md`.
   Write the narration in the user's voice (Hinglish), then a **shot table**: for each line - panel/shot, who (preset,
   scale = rank), action (pose/walk/IK), light change, caption, sound cue. Every turning point is a visible action.
   For untold-story Shorts also follow the `ankahi-katha` skill for script and sources; this skill does the pictures.
2. `bash ~/.claude/skills/phad-katha/scripts/new-film.sh ~/Desktop/Golden_Deer_Creations/<episode> [--long]`. Read
   `reference/api.md`. Open `examples/cast-gallery.html` stills if you need to see a preset.
3. **One key shot first**, at final size: scale of the main figure (short: an adult hero ~ .9-1.0, others smaller;
   long: .75-.85), floor line, where the caption sits, empty wall filled. `still.cjs`, look at the PNG at full size.
4. Write the rest. Per shot: `build` (layers by depth, set, figures, props, lights, `frame(sh)` LAST) and `update`
   (poses by time with `M.seg/M.env/M.keys`). Add `F.cue()` for every sound moment (the user spends money on sound:
   leave clean cue points and silences for their sound designer).
5. Stills of every shot's start, action and end, and every transition midpoint. Fix and repeat until clean.
6. Render: `NODE_PATH=$(npm root -g) node scripts/render.cjs scene.html film.mp4 [--voice narration.wav]`
   (score from cues, ducked under the voice, -14 LUFS, frame count verified). ~0.3 s/frame at 720x1280,
   ~0.6 s/frame at 1920x1080: a 10-minute episode is ~2.5 h, so render long episodes in parts with `--from/--to`
   (run in the background) and join with ffmpeg concat.
7. Contact sheet of the MP4, look at it, hand over: MP4, scene folder, what was not checked (the mix by ear).

## Series sound and voice (shared, never per episode)

`~/Desktop/Golden_Deer_Creations/sound-library/` (music, sfx, manifest.json with descriptions) and `~/Desktop/Golden_Deer_Creations/voice-common/`
(narrator Shardul on ElevenLabs, tools, rules). Read their READMEs before scoring or voicing an episode.

## Motion rules

- Angles in degrees, **+ = forward** (toward the face). Arms `[upper, elbow]`, elbow + bends forward; legs `[thigh, knee]`,
  knee bends with a negative value. `torso` + leans forward, `head` + nods down.
- Blend: `fig.pose(M.lerp(POSES.stand, POSES.namaste, M.seg(t, 1, 1.8)))`; do-hold-undo with `M.env(t, a, b, c, d)`.
- Reach anything with IK every frame: `fig.reach('F', [x, y], { bend: -1, ext: 100 })` (`ext` = a held stick's length).
  To hold a world object with both hands, move the object in a ticker and reach both arms to its grips (see example).
- `fig.walk(phase)` with phase = distance / 130 (scale ~1); call `fig.stand()` when stopping. Women shuffle under the
  skirt (`walk(ph, { arms: false })` keeps their arm pose). Turning round: animate `facing` -1 -> 1 over ~.5 s.
- Props: `fig.hold('F', PH.props.mace(), { upright: true })`; a sword along the arm `{ rot: 180 }`; a prop that
  changes hands = two copies, toggle `style.display` at the handover frame.
- Speaking: `fig.speak(true)` flaps the mouth; `expr: 'angry'|'sad'|'joy'|'fear'|'calm'`, `eye: 0..1`, `look: [x, y]`.
- Anything that follows a hand reads it in a ticker made after the figure (`sh.tick`, or `flame.follow`), never in update.
- Drama: `FX.aura` behind a god, `FX.petals` (pushpa-vrishti) after a victory or wedding, `S.fire` for Lanka,
  `PH.arrowFly` for battle, `F.warm` keys for a lamp-lit mood, a 6-12 px camera shake for impacts.

## Composition rules

- Short window: x 30..690, y 40..1040 (camera centre (360, 640) at zoom 1 shows exactly the window). Put the floor
  line at y 860-960. Long window: x 40..1880, y 36..896, floor 760-880.
- Three depths: back wall/sky .5-.88, action 1, foreground 1.05-1.15 (petals, flash). Kings/crowds on a `mid` layer
  (.9-.95) and smaller. Keep faces off the frame edge at key moments; check the widest and tightest camera keys.
- Nothing important behind the caption band; the band is part of the painting, not an overlay.
- Do not leave big empty wall: `S.wall({ sprigs, band })`, a toran, a tree or a niche.

## Checklist before handing over

1. Every shot's still at full size: faces readable, hands on their targets, props in hand, nothing cut at a key moment.
2. still.cjs printed no page errors; render printed `OK`, the frame count and loudness.
3. Rank by size is right in every shot; Ram is always blue; each character matches reference/ramayana-cast.md.
4. Captions are the user's lines (Hinglish), keywords marked, no line runs past two rows.
5. Say what was not checked (the sound by ear; long renders done in parts).

## Lessons (add every correction here, the same turn)

- `PH.FX` merges the engine's light FX (glow, rays, motes, tint) with Phad effects; never overwrite it with only one.
- `FX.glow(..., { flicker: false })` has no ticker: set `glow.el.setAttribute('opacity', v)` directly to animate it.
- A torso points up, so its forward lean is a positive rotation (`torso: +`), the opposite sign of a hanging arm.
- Long hair to the waist hides the back arm and quiver: keep `longHair` at shoulder length (it is, in phad-base).
- A flame or garland that follows a hand must be positioned in a ticker created after the figure, or stills show it
  at (0,0) on the first frame.
- Lifting with both arms: keep the object in front of the face (not above the crown) - arms are ~125 units long.
- Caption keywords may be phrases: `*sone ka hiran*` stays one gold token (core.js tokenises `*...*` first;
  JS `\s` also matches a non-breaking space, so never rely on nbsp to glue words).
- `bowRig`: with the string at rest the nock and grip coincide, so the nocked arrow takes the figure's facing
  instead of the (undefined) nock-to-grip direction.
- A shape that must appear/disappear (Mareech replacing the deer): fade `fig.root.style.opacity` / `beast.root.style.opacity`.
- Long YouTube captions (user, 2026-12-04): Hinglish serif with gold keywords and a series tag top-left; **no big red
  caption rectangle** (picture runs to the bottom under a soft shade) and **no word-by-word reveal** (show a whole
  phrase, then the next). Word-by-word suits Instagram only. Reference: Ramayana series E01A `film/kit.js`, `make_captions.py`.
- Whisper word times can collapse at the end of a line (one phrase holds 8 s, the next flashes 0.3 s). Check every
  phrase's characters-per-second and re-time bad lines from the narration's real pauses (`silencedetect`).
- Update, same day: show the whole phrase **and turn the word being spoken gold** (colour only, no size/weight change).
  For word times run Whisper on each narration line wav separately (96% of words matched, against 78% for one pass
  over the full narration; no pause-based re-timing needed after that).
- Series look update (user, 2026-12-04): **no red painted border** (do not call `PH.frame`); full-bleed picture, top-left
  tag "VALMIKI RAMAYANA / BAAL KAND · PART n" small, with NO box behind it, on every part. Vertical example: `Golden_Deer_Creations/shorts/S001-aisa-kaun-hai/look.js`.
- **Easy language first (user, 2026-12-04): the main goal is that the viewer understands.** Everyday spoken Hindi
  ("शिकारी" not "निषाद", "प्यार से खेल रहे थे" not "प्रेम में मग्न"); say plainly who did what to whom and why it
  matters; one idea per sentence; explain any Sanskrit in simple words right after it. Read each line as a first-time
  listener who does not know the story. See `reference/storytelling.md`.
- **Short AND easy (user, same day):** easy must not mean longer - length costs video time and voice credits. Merge
  sentences ("तमसा नदी के किनारे पहुँचे", not "नदी किनारे गए। नदी का नाम था तमसा"), cut anything the picture already shows.
- **Do not drop important details (user, 2026-12-04).** Assume the viewer has never heard the Ramayana: who each person
  is and how they are related, what a name means, why something happens, and the familiar name (Dashagriv = Ravan).
  Shorts may run 90-120 s for this. Check every script against the sarga before voicing. Keep sentences tight, not content.
