---
name: putli-katha
description: Make mythology/history Shorts in the rod-puppet cut-out style the user loved (the Diwali "one lamp faces south" reel) - jointed paper puppets with gold pins and visible rods, flat Indian-miniature colours on teal walls, glowing diyas, shadow-puppet silhouettes on the wall, small-caps serif captions with teal keywords - built entirely in HTML/SVG with a reusable rig library (IK, blink, walk, shadows), rendered to MP4 with a synthesised Indian score. Use when the user asks for a puppet / kathputli / putli / cut-out / "us diwali video jaisa" animation, a story told with jointed figures, or wants to reuse this library for a new episode.
---

# Putli Katha: rod-puppet cut-out films in code

Built 2026-12-03 from the user's reference reel (`~/Desktop/दीवाली पर, घर के बाहर, एक दीया…mp4`, 86 s, 720x1280, 30 fps).
Never copy that reel's script, art or name its maker; write original lines and scenes.

## What the style is (what to reproduce)

- **Medium:** cut-out puppets like Tholu Bommalata / Togalu Gombeyaata (leather shadow-puppets) mixed with
  Rajasthani kathputli: every limb is a separate flat piece joined by a **visible gold pin**, moved by **thin light
  rods** that run from a hand and the back down out of frame. Motion is small and puppet-like: a forearm lifts,
  the head tilts, the whole figure rocks a little on its rod. Never smooth "cartoon" acting.
- **Drawing:** flat fills, one dark-brown outline (`#2a1a10`), profile faces with a big almond eye, brow running
  into the nose, a **large round ear disc** (gold/red/gold rings), dotted gold borders on cloth, bangles, armlets.
  A soft cream **halo** hugs each puppet (as if lit against a screen).
- **World:** teal painted walls with mottling, gold rule + vine band, cusped Rajput arches with orange/gold/dotted
  frames, mango-leaf toran, brass lamp stands in niches, dark brown floor, rows of clay diyas, stars and moons
  **hanging on threads** like stage props, string lights. Warm light pools from every flame.
- **Drama device:** gods/death appear first as a **huge blurred silhouette on the wall** (shadow puppet), then
  the puppet itself.
- **Captions:** Cinzel-like small caps, cream, one or two words in **teal** (`*word*`), a phrase at a time, placed
  in empty wall space (top third), never over a face.
- **Grade:** paper grain, vignette, warm soft-light lift when a lamp catches. Slow camera push/pan with parallax.

## Files

```
lib/core.js      Film clock, shots, camera + parallax layers, captions, fades, grade, maths (M.*), palette (PAL)
lib/puppets.js   Puppet rig (parts, pins, IK, blink, idle sway, rods, shadow twins, props in hands)
                 + characters: human (presets: bride, queen, village_woman, girl, king, prince, sage, yama,
                   blue_god, villager), serpent (cobra, coil/rise/slither), beast (buffalo/cow/horse) + walkPose, POSES, props
lib/sets.js      S.* sets/props (wall, band, floor, door, niche, lampStand, diya, diyaRow, wallDiya, toran, pillar,
                 arcade, house, stringLights, sky, moon, star, hanging, rangoli, steps, goldPile, kundli, bed, plant, frond)
                 FX.* light (glow, flameOn, motes, rays, tint)
templates/scene.html          blank one-shot starter
examples/yama-deepam/         16 s, 3-shot demo (lighting the south lamp, Yama's shadow, bow, return) - copy its patterns
examples/gallery.html         the whole cast on one sheet: open it to see every preset
scripts/new-film.sh DIR [--demo]   make a film folder with its own lib copy
scripts/still.cjs scene out_dir 1 4.5 120f ...   PNG stills + contact.png, prints page errors
scripts/render.cjs scene out.mp4 [--voice v.wav] [--score auto|none|f.wav] [--from s --to s]
scripts/score.py cues.json out.wav   tanpura/bell/crickets/boom/steps/drum/shimmer/flute from F.cue() calls
reference/api.md                 full API with every option - read it before writing a scene
```

Needs Node 18+, Playwright (global install works: run node with `NODE_PATH=$(npm root -g)`), ffmpeg, python3 + numpy.

## Workflow (do all of it, in order)

1. **Story first.** If it is an untold-mythology episode, follow the `ankahi-katha` skill for the script, voice parts
   and sources; this skill replaces only its picture-making. Write a shot table: for each line - who, doing what,
   where, which puppet pose, which light changes, which sound cue. Every turning point gets its own visible action
   (the lamp catches, the shadow rises, the god bows). 3-6 s per shot; 60-80 s for a reel.
2. `bash scripts/new-film.sh ~/Desktop/Golden_Deer_Creations/<film> ` (or `--demo` to start from the example). Work in that
   folder's `scene.html`; read `reference/api.md`.
3. **Build one key shot first**, at final size, and check it with `still.cjs` before writing the rest:
   puppet scale (an adult close-up = scale 1.4-1.6, a full figure in a wide = 0.9-1.2), where the face sits,
   where the caption goes. Look at the stills at full size, not only the contact sheet.
4. Write the remaining shots. Per shot: `build` (layers, set, puppets, props, lights) and `update` (poses by time).
   Keep motion puppet-like (see "Motion rules"). Add `F.cue()` for every sound moment.
5. Stills of every shot's key moments (start, the action, the end) + the transitions. Fix, repeat.
6. Render: `node scripts/render.cjs scene.html film.mp4 [--voice narration.wav]`. It synthesises the score from the
   cues, ducks it under the voice, masters to -14 LUFS and verifies frame count. ~0.26 s per frame (16 s = 100 s).
7. Contact sheet of the MP4 (`ffmpeg -vf "select=...,tile=6x2"`), look at it, then hand over: the MP4, the
   scene folder, and what was not checked (you cannot hear the mix: say so).

## Motion rules (the puppet feel)

- Poses are angles in degrees, **positive = forward** (toward the face). Elbows bend +, knees bend − (shin negative).
- Blend poses with `M.lerp(poseA, poseB, M.seg(t, a, b))`; use `M.env(t, a, b, c, d)` for "do it, hold, undo".
- Reach for things with IK: `p.reach('F', [x, y], { end: [1, 87] })` every frame (`end` = the tip of what the hand
  holds, in lower-arm units: wrist is [0,54]). Never hand-tune arm angles to touch a target.
- Let the rig's idle life run (breathing, sway, blink every ~3.4 s, rod wobble). Set `idle: 0` only for statues.
- Walks: `walkPose(phase)` + `walkPose.bob`; advance phase by distance (≈150 px per cycle at scale 1.5).
- Turning around: animate `facing` from -1 to 1 over ~0.5 s - the figure flattens and flips like a real cut-out.
- A flame in a hand: `FX.flameOn(layer, puppet, 'handF', [1, 32])`, created after the puppet.
- Shadow on the wall: `p.shadow({ layer: wallLayer, x: s => s.x - 150, y: s => s.y - 250, sx: 1.6, sy: 1.6, opacity: () => k })`.
- Light tells the story: `diya.light(0..1)` for ignition, `F.warm()` keys for the grade, `FX.tint` for a cold death-light.

## Composition rules

- 720x1280 vertical. Wall/floor line around y 900-1060; captions in the top fifth (`y: .12-.2`) over plain wall.
- Three depths per shot: back wall 0.85-0.9, action 1, foreground diya row 1.12-1.15 (blurred bottom glow frames
  the picture like the reference).
- Keep faces off the caption band and off the frame edge; rods may run out of frame (they should).
- One dominant light per shot; everything else dimmer.

## Checklist before handing over

1. Every shot's still looked at full size: faces readable, hands on their targets, no puppet cut by the frame
   at a key moment, caption not over a face or a busy band.
2. `still.cjs` printed no page errors; the render printed `OK`, the frame count and loudness.
3. The turning point of each shot is visible (not only said in a caption).
4. Transitions checked at their midpoint (crossfades must not show two copies of the same puppet badly).
5. Say what wasn't checked (the mix by ear).

## Lessons (add every new correction here, the same turn)

- SVG ids share one namespace: a gradient and a shape both called `pk-flame` made every flame invisible.
  The flame shape is `#pk-flameShape`; the gradient is `#pk-flame`. New defs get a unique `pk-` id.
- Anything that follows a hand must read the hand after IK (puppet tickers run after the shot's `update`); use
  `FX.flameOn` or a ticker created after the puppet, never `p.point()` inside `update`.
- Props that should stay upright (mace, lamp, lotus) use `hold(..., { upright: 0 })`.
- Wide skies need `y1` past the wall line, or parallax shows black gaps beside a house.
- `loudnorm` alone lands ~1 dB off on short films; the renderer measures and trims to target.
