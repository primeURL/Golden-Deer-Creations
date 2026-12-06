# Phad style guide (how to keep every episode looking like one painted scroll)

## What Phad is

Phad (फड़) is a scroll painting from Shahpura and Bhilwara in Rajasthan: a long cloth, painted in flat mineral
colours, that a travelling storyteller (bhopa) unrolls and sings from at night, lighting one panel at a time with a
lamp. Our series borrows its grammar - flat colour, profile figures, rank by size, a scroll read panel by panel by
lamplight - and draws everything new. Credit it as "inspired by the Phad painting tradition of Rajasthan" in the
channel's About text and video descriptions. Never trace or copy a real scroll.

## Colour

| role | colour | use |
|---|---|---|
| ground | ochre `#f0c768` / wall `#f3dca0` | the default background of panels and walls |
| main red | `#c8281e` | friezes, frames, the caption band, skirts, throne cloth |
| yellow | `#f2b62a` | crowns, borders, dots, the lamp, triangles |
| green | `#3f7d3a` | ground, canopies, blouses, trees |
| blue | `#2c5fa8` | Ram's skin only (and water). Never dress a minor figure in this blue |
| dark skins | ravan `#2f4a3a`, demon `#4a3a5e`, yama `#3f5a46` | rakshasas; Ravan stays dark green |
| ink | `#1a1210` | the one outline, eyes, hair |

At most 4-5 colours in a figure. Neighbouring figures should not share a garment colour (kings in a row: red, green,
purple, blue jama). Night = an indigo sky panel, never a black screen; the lamp vignette in `PH.frame` darkens edges.

## Figures

- Faces always in profile, facing the action. Characters who talk face each other (`facing: -1` for the right one).
- **Rank by size** (scale in a short at the same depth):

| figure | scale | note |
|---|---|---|
| Ram (any scene he leads) | .95-1.0 | the largest human in his scene |
| Ravan in Lanka / the war | 1.0-1.2 | ten heads make him wider; give him room |
| Sita, Lakshman, Hanuman, Bharat | .82-.9 | |
| kings, sages, queens (secondary) | .8-.86 | Dashrath on his throne .86 |
| courtiers, soldiers, villagers, crowd | .45-.65 | on a `mid` layer behind |
| Kumbhakaran | 1.4-1.8 | the giant; can break the frame top |

- Gods and divine moments: `FX.aura` behind the figure, `halo: true` for Vishnu/Shiva forms.
- Ram is always blue with a yellow pitambar in Ayodhya; bark-cloth (`ram_exile`) from the exile onward until the
  coronation. Sita's colours change with the story (red/green in Ayodhya, ochre/brown in exile).
- Monkeys stand like men (vanaras) with tails; Hanuman is sindoor-orange with a red dhoti and gold crown.

## Composition

- One story beat per panel; 2-5 figures per panel. Leave air round the main figure.
- Floor line in the bottom third; the caption band is below the window, so feet can sit near the window edge.
- Fill walls: frieze band (`band`), flower sprigs (`sprigs`), a toran, a niche lamp, trees. Phad hates empty space,
  but keep the area behind faces plain enough to read them.
- Scroll-pan (long episodes): lay out the panels of a sequence side by side; hold on each 3-8 s while the narration
  covers it, then glide (1.5-2 s, `inOut`) to the next. Inside a panel, small camera pushes (zoom 1.0 -> 1.1).
- Cuts and fades (shorts): `fade` .4-.5 s between places, `cut` within one place, `dip` for time passing.

## Motion

- Small and clear: one action at a time per figure (walk, then stop, then raise the arm). 0.5-1.2 s per gesture.
- Every figure breathes and blinks (`idle`), so a still panel is never dead; crowds can have `idle: .5`.
- Big story actions get big moves: the bow lifting and snapping, the arrow's flight, Hanuman's leap, fire. Back them
  with a sound cue, a camera shake and a flash/aura.

## Captions and text

- Hinglish by default (the user's choice); Devanagari works (Yatra One has it). One phrase per caption, 2 rows max.
- Keywords in gold with `*word*`: names of key objects or turning-point verbs, one per caption.
- Episode cartouche: `frame(sh, { tag: 'RAMAYANA · EP 7' })` on every shot of the episode.

## Sound (the user's budget goes here)

Leave room: put `F.cue()` on every action so the sound designer gets a cue sheet (`<film>.cues.json`), keep 0.5-1 s
of silence before big moments (`silence` cue), and render a version with `--score none` if they want to score it
themselves.
