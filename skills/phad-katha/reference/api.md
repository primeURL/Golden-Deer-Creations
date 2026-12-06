# phad-katha API

Load order (copy the `<head>` of templates/scene-short.html):
`lib/core.js, lib/puppets.js, lib/sets.js, lib/phad-base.js, lib/phad-figure.js, lib/phad-cast.js, lib/phad-props.js,
lib/phad-beasts.js, lib/phad-sets.js`. Engine on `window.PK`, Phad on `window.PH`.
Times are seconds. In `update(sh, t, p, T)` `t` is shot-local, `p` 0..1 progress, `T` film time. Tickers made with
`sh.tick(fn)` or by library objects get `fn(t_local, T, sh)` and run after `update`, in creation order.
Never use `Math.random()` or `Date`: frames must be reproducible (`PK.M.rand(i, seed)`, `PK.M.noise(x, seed)`).

## Film, shots, frame

```js
const F = PH.Film({ format: 'short' | 'long' | 'square', seconds, title, fps: 24, grain: .07, paper: .16, vignette: .45 });
//  short 720x1280 window [30,40,660,1000]   long 1920x1080 window [40,36,1840,860]   square 1080x1080
F.shot({ from, to, transition: 'cut' | 'fade' | 'dip', tdur: .5,
  camKeys: [[t, cx, cy, zoom, rot?, ease?], ...],   // camera centre in world units; ease inOut|out|in|lin|back|smooth
  build(sh) { const L = sh.layer(depth); ...; PH.frame(sh, {...}); },   // depth 1 action, <1 farther, >1 nearer, 0 = fixed on screen
  update(sh, t, p, T) { ... } });
PH.frame(sh, { tag: 'RAMAYANA · EP 4', lampKeys: [[t, x, y], ...], dark: 0..1, band: false })  // LAST in build; returns the fixed layer
F.captions([[t0, t1, 'text with *gold keyword*', { y, size, mode: 'phrase' | 'words' }], ...])  // defaults sit in the red band
F.fade([[t, opacity], ...]);  F.warm([[t, 0..1], ...]);  F.cue(t, type, gain, { dur });  F.ready()  // ready = last line
```
Cue types for score.py: `drone, night, swell, shimmer, bell, boom, drum, step, hit, flute, silence`.
Open a scene in a browser: space = play, arrows = step, `?t=4.5` jumps.

Maths `PK.M`: `clamp, mix, seg(t,a,b,ease?), env(t,a,b,c,d), keys(t,[[t,v,ease?],...])` (v number|array|object),
`lerp(a,b,k)` (numbers, arrays, pose objects; strings switch at .5), `noise, rand, flicker, deg, rad`.

## Palette `PH.C`

ink, red, redDk, yellow, gold, ochre, ochreDk, orange, saffron, green, greenDk, leaf, blue, blueLt, sky, water, waterLt,
cream, white, wall, pink, skin, skinM, skinDk, brown, brownLt, clay, earth, stone, grey, indigo, night, purple,
and character skins ram, krishna, yama, ravan, demon, hanuman, vanara, bear.

## Figures

```js
const f = PH.cast.ram(layer, { scale: .95, facing: 1, seed: 1, lower: 'stand', idle: 1 }).set({ x, floor });
const g = PH.figure(layer, { gender: 'm', build: 'broad', skin: PH.C.skinM, turban: PH.C.red, ... });  // custom character
```
**Figure options** (cast presets set most of these; any can be overridden):

| group | options |
|---|---|
| body | `gender 'm'|'f'`, `child` (bool), `build 'slim'|'broad'|'heavy'|'child'|'woman'|'girl'`, `kind 'human'|'monkey'|'bear'|'demon'`, `skin`, `muzzle` (monkey/bear face) |
| lower | `lower 'stand'|'kneel'|'seat' (on a throne/stool, feet on the floor)|'sit' (cross-legged)` |
| men's clothes | `dhoti` colour, `dhotiLen 'short'|'long'`, `border`, `patka` (sash end, false = none), `bark` (bark-cloth stripes), `jama` colour (long court frock), `top 'bare'|'jama'|'armor'|'bark'`, `stole` (false = none), `armor` colour, `sash`, `necklace`, `thread` (sacred thread), `anklet` |
| women's clothes | `skirt`, `border`, `blouse`, `veil` (false = no odhni), `veilBorder`, `midriff`, `skirtDots`, `bangle` |
| head | `crown` (true or tiers 2-5), `crownColor`, `plume`, `turban` colour, `jata` (matted bun), `bun`, `longHair`, `hairColor`, `beard 'black'|'white'|colour`, `moustache 'curl'|'thin'|false`, `tilak` (true or colour), `halo`, `horns`, `fangs`, `sclera`, `nose` |
| extras | `tenHeads` (Ravan), `tail` (+`tailColor`), `quiver`, `garland` |
| rig | `scale`, `facing 1|-1`, `seed`, `idle 0..1` (breathing/nod), `blinkEvery`, `pose` (initial pose object) |

**Figure methods**
```js
f.set({ x, floor, facing, k })            // facing animates through 0 = the cut-out flips
f.pose({ torso, head, hip, armF: [a1, a2], armB: [a1, a2], legF: [a1, a2], legB: [a1, a2],
         gripF/gripB: 'fist'|'open'|'point', expr: 'calm'|'angry'|'sad'|'joy'|'fear', eye: 0..1, look: [x, y], mouth: 0..1 })
f.reach('F'|'B'|'legF'|'legB', [x, y], { bend: 1|-1, ext })   // IK this frame, target in the figure's layer
f.walk(phase, { stride: 22, arm: 14, arms: true, armF, armB, lowerF, lowerB, torso })   f.run(phase)   f.stand()
f.speak(true|false)                        // mouth flaps until false
f.hold('F'|'B', prop, { upright, rot, at: [x, y], s, behind }) -> g    f.drop('F')
f.point(f.torso, [x, y]) -> {x, y}         // a body point in layer coords (read in a ticker or late in update)
f.torso, f.hip, f.armF/.armB/.legF/.legB (.up, .lo, .end joints), f.head, f.heads (all heads), f.tail {sway, curl}
f.eyeOpen, f.idle, f.state
```
Body points (figure local, before scale): neck ~ `[6, -146]` on `f.torso` (men), hand = `[0, 0]` of `f.armF.end`.
Heights at scale 1: man with crown ~560, woman ~470, child ~380; seated (`seat`) ~440; kneeling ~360; cross-legged ~300.

**Poses** `PH.POSES`: stand, namaste, bless, point, offer, hold_bow, draw_bow, raise, both_up, grieve, think, angry,
lap, fly, carry, bow_down. Merge: `f.pose(Object.assign({}, POSES.stand, POSES.bless))`.

**Cast** `PH.cast.*` (see reference/ramayana-cast.md for who is who):
ram, ram_exile, ram_child, sita, sita_exile, lakshman, lakshman_exile, bharat, bharat_ascetic, shatrughna, dashrath,
kaushalya, kaikeyi, sumitra, manthara, urmila, janak, vishwamitra, vasishtha, valmiki, agastya, sage, shabari,
hanuman, sugriv, vali, angad, vanara, jambavan, ravan, ravan_sadhu, kumbhakaran, vibhishan, indrajit, mandodari,
surpanakha, mareech, rakshasa, trijata, guha, kevat, villager, village_woman, soldier, courtier, king, yama, brahmin.

## Props

All drawn upright (up = -y), grip at (0,0). `f.hold('F', PH.props.x(), { upright: true })`.
`bow({len, color})` (`.tips`), `pinaka({len})` (Shiva's bow, `.snap(0..1)` breaks it), `arrow({len})`, `mace()`,
`sword()`, `trident()`, `noose()`, `lotus()`, `garland({r, n})` (varmala), `kalash()`, `taper(len)` (`.tip`),
`umbrella({color})` (chhatra), `chamar()`, `conch()`, `flag({color, mark, seed})`, `paduka()`, `ring()`,
`mountain({s})` (Dronagiri), `torch()` (`.tip`), `scroll()`, `pot()`, `fruits()` (Shabari's basket).

```js
const r = PH.bowRig(ram, { side: 'F', len: 120 });   // bow in the front hand with a live string
r.draw = 0..1; r.arrow = true;   // pull the string to the other hand, show a nocked arrow; r.nock, r.grip, r.aim read back
PH.arrowFly(layer, { from: [x, y], to: [x, y], t0, t1, arc: 40, glow: true });   // flying arrow + trail + spark on hit
const fl = PH.flame(L, x, y, s, seed); fl.level = 0..1; fl.follow = () => f.point(f.armF.end, [0, -60]);
const d = PH.diya(L, { x, y, s, lit, dir, r, op }); d.light(0..1); d.wick
```

## Animals `PH.beasts`

```js
const d = PH.beasts.deer(L, { scale, color }).set({ x, floor });   d.walk(ph) d.run(ph) d.leap(0..1) d.stand() d.look(deg)
const h = PH.beasts.horse(L, { color, cloth, mane, plume });       h.walk(ph) h.run(ph) h.rear(0..1) h.stand()
const e = PH.beasts.elephant(L, { color, cloth, howdah, tusks });  e.walk(ph) e.stand()  e.trunk.curl = 0..1
const b = PH.beasts.bird(L, { kind: 'jatayu'|'garuda'|'crow' });   b.flap(ph) b.spread(0..1) b.fold() b.fall(0..1)
```
Methods apply the pose and the body lift at once. Parts: `.body`, `.head`, `.neck`, legs `.legFF .legFB .legHF .legHB`, bird `.wingF .wingB`.

## Sets `PH.S` (world units)

| call | options |
|---|---|
| `S.sky(L, o)` | `mode 'day'|'dusk'|'night'|'ochre', x0,x1,y0,y1, sun:{x,y,r}, moon:{x,y,r}, stars, clouds, sx0,sx1,ys,ye, seed` |
| `S.sun(L,x,y,r)`, `S.moon(L,x,y,r)`, `S.star(L,x,y,r,seed)`, `S.cloud(L,x,y,s,seed)` | sun has a face and turns slowly |
| `S.ground(L, o)` | `y, color, x0,x1, h, flowers, fx0,fx1,fh, grass, seed` |
| `S.wall(L, o)` | `x0,x1,y0,y1, color, band (y), sprigs (n), sx0,sx1,sy0,sy1` |
| `S.band(L, o)` | `y, x0, x1, color` red frieze with triangles |
| `S.door(L, o)` -> `{glow}` | `x, floor, w, h, glow, dark, leaves, frame` |
| `S.niche(L, x, y, s, lit)` -> diya | wall niche with a lamp |
| `S.chhatri(L, cx, top, s, {wall, dome, flag})` | dome pavilion |
| `S.house(L, o)` -> `{glow}` | `x, floor, w, h, doorX, doorW, doorH, windows:[x], wall, domes, flags, dark` |
| `S.palace(L, o)` | `x, floor, w, h, wall, gate, gateW, gateH, flags` |
| `S.pavilion(L, o)` | `x0, x1, floor, h, n, pillar, canopy` court canopy on pillars |
| `S.throne(L, o)` -> `{seatY}` | `x, floor, s, color`; seat a figure with `lower:'seat'` at the same floor, x + 6 |
| `S.hut(L, o)` | `x, floor, s, wall, roof` (kutiya) |
| `S.tree(L, o)` | `x, floor, kind 'mango'|'peepal'|'kadamb'|'ashoka'|'banana'|'palm', s, birds, flowers, fruit, seed` (sways) |
| `S.forest(L, o)` | `x0, x1, floor, n, s, seed, kinds` |
| `S.bush(L, x, floor, s, seed)`, `S.tulsi(L, x, floor, s)`, `S.rangoli(L, x, y, r)`, `S.step(L, x, floor, w, h)` | |
| `S.toran(L, {x0, x1, y})` | mango-leaf garland |
| `S.water(L, o)` | `x0,x1,y,h, kind 'river'|'sea', fish, lotus, fx0,fx1` waves move |
| `S.boat(L, {x, y, s})` | bobs on the waterline |
| `S.mountain(L, o)` | `x, floor, w, h, color, color2, seed, trees` |
| `S.fire(L, o)` -> `{g, glow}` | `x, y, w, h, seed` (Lanka burning, pyre) |
| `S.yajna(L, {x, y, s, seed})` | fire altar |
| `S.lanka(L, {x0, x1, floor, h})` | golden fort with towers and flags |
| `S.bridge(L, {x0, x1, y, n, mark})` | Ram Setu stones marked राम, floating |
| `S.panels(L, {y0, y1, panels: [{x0, x1, bg}]})` | scroll panels with red dotted dividers (scroll-pan) |

## Effects `PH.FX`

Engine light: `FX.glow(L, {x, y, r, kind 'warm'|'soft'|'cool', op, sx, flicker: seed|false})` -> `{el, level, base}`
(`flicker:false` = static: animate with `el.setAttribute('opacity')`), `FX.rays(L, {x, y, w, len, angle, spread, n, op})`,
`FX.motes(L, {x0, x1, y0, y1, n})`, `FX.tint(L, color, mode, op)` -> rect.
Phad: `FX.petals(L, {x0, x1, y0, y1, n, t0, t1, seed})` flower rain; `FX.aura(L, {x, y, r, level, t0, t1})` ->
`{x, y, level, g}` spinning divine ring + glow; `FX.title(sh, frameLayer, {title, sub, t0, t1, y})` title cartouche.

## Primitives (for new characters or sets)

`PH.shape(parent, d, fill, {w, op, stroke})`, `PH.line(p, d, color, w)`, `PH.dots(p, d, color, gap, r)`,
`PH.circle(p, cx, cy, r, fill)`, `PH.limb(p, pts, fill, w)`, `PH.g(p)`, `PH.joint(p, [x, y])` (`.rot(deg)`),
`PH.chain(p, at, {L1, L2, w, skin, foot, hand})` (`.pose .reach .raw .grip`), `PH.head(p, at, k, opts)`
(`.blink .look .expr .mouth .nod`), `PH.arch(x, floor, w, h)` path, `PH.starPath(n, r0, r1)`, `PH.toLayer(node, pt, L)`.
New ids in `<defs>`: use `PK.uid('ph-...')`.
