# putli-katha API

Load order in the scene: `lib/core.js`, `lib/puppets.js`, `lib/sets.js`. Everything lives on `window.PK`.
All times are **seconds**; inside a shot's `update(sh, t, p, T)` `t` is local to the shot, `p` its 0..1 progress, `T` film time.

## Film (core.js)

```js
const F = PK.Film({ width: 720, height: 1280, fps: 24, seconds: 60, title, grain: .085, paper: .1, vignette: 1 });
F.shot({
  from, to,                         // seconds
  transition: 'cut' | 'fade' | 'dip', tdur: .5,   // how THIS shot comes in
  camKeys: [[t, cx, cy, zoom, rot?, ease?], ...], // camera centre in world units; ease: inOut|out|in|lin|back|smooth
  build(sh) { const L = sh.layer(depth); ... },   // depth 1 = action plane; <1 farther, >1 nearer (parallax)
  update(sh, t, p, T) { ... },                    // every frame while visible
});
sh.tick(fn)                     // extra per-frame fn(t_local, T, sh), runs after update and after puppet tickers made earlier
F.captions([[t0, t1, 'text with *keyword*', { y: .16 | 'top'|'mid'|'low' | px, size: 34, mode: 'phrase'|'words', span, fadeIn, fadeOut }], ...]);
F.fade([[t, opacity], ...])     // black overlay keys
F.warm([[t, 0..1], ...])        // warm soft-light grade keys
F.cue(t, type, gain, { dur, f, low })   // sound cue for score.py (drone, night, swell, shimmer, bell, boom, drum, step, hit, flute, silence)
F.ready()                       // last line. ?t=4.5 or ?frame=108 in the URL opens at that time; space = play; arrows = step
F.dots(fg, bg, size, r)         // dotted fabric pattern fill url
```

Maths `PK.M`: `clamp, mix, ss, seg(t,a,b,ease?), env(t,a,b,c,d), keys(t, [[t,v,ease?],...])` (v may be number,
array or object = pose), `lerp(a,b,t)` (numbers, arrays, objects; strings switch at .5), `noise(x,seed)` (−1..1),
`rand(i,seed)`, `flicker(t,seed,amt)`, `ease.*`, `deg, rad`. Never use Math.random or Date.

Palette `PK.PAL`: ink, gold, goldLt, goldDk, cream, teal, wall, wallDk, floor, door, clay, pink, pinkDk, red, green,
leaf, orange, saffron, blue, stone, skin, skinDk, hair, white, pearl, yama, yamaDk, blueSkin, blueSkinDk.

## Puppets (puppets.js)

### Making and placing
```js
const p = PK.presets.bride({ scale: 1.5, seed: 3, lower: 'kneel', facing: 1 }).addTo(layer).set({ x, floor });
p.set({ x, y, floor, s, facing, rot })   // floor = the y where feet/knees touch; facing -1 mirrors, animate -1→1 to turn
p.floorOffset()                           // stand 148, kneel 56, sit 44 (units) * scale
```
Presets (all accept every `human` option): `bride, queen, village_woman, girl, king, prince, sage, yama, blue_god, villager`.

`PK.human(opt)`: `gender 'f'|'m'`, `skin, skinDk, hair`, women `saree, sareeDk, blouse, border, pattern (dotted saree),
braid, garland, tiara`, men `dhoti, dhotiDk, sash (false = none), stole, stoleDk, strap, janeu (false)`,
`head: 'ghoonghat'|'bun'|'hair'|'mukut'|'jata'|'turban'`, `tiers (crown), plume, plumeColor, turbanColor`,
`beard 'sage'|'short', beardColor, moustache 'curl'|'thin'`, `tilak 'dot'|'tripundra'|'vaishnav'`,
`eye: { iris, sclera, ring }`, `jewels (false)`, `lower 'stand'|'kneel'|'sit'`,
and rig options `scale, facing, seed, idle (0..1), halo (false|'strong'), rods (false), rodBottom (y), blink (false), blinkEvery, lw`.

### Parts and pose keys (degrees, + = forward)
`torso, head, upperF, lowerF, handF, upperB, lowerB, handB` (F = near side, B = far side, hidden behind the body),
men also `thighF, shinF, footF, thighB, shinB, footB` (knees bend with negative shin), women `footF, footB`.
State keys: `eye` 0..1 (open), `look` [x,y] −1..1, `mouth` 0..1, `brow` −1..1 (1 = sad/raised),
`gripF/gripB`: `'open'|'hold'|'bless'|'point'|'flat'|'fist'`, `lower`: `'stand'|'kneel'|'sit'`,
`off_<part>: [dx,dy]` to slide a part (women's feet in a walk).
```js
p.pose({ torso: 8, head: -10, upperF: 40, lowerF: 60, gripF: 'hold', eye: .5, look: [.6, -.4] });
p.pose(PK.POSES.namaste)     // stand, namaste, bless, point, offer, kneel, sit, grieve, look_up, hold_high
p.pose(PK.M.lerp(PK.POSES.stand, PK.POSES.bless, k));
p.pose(PK.walkPose(phase, { stride: 18, armF, armB, lowerF, lowerB, torso, gender }));  p.set({ y: base + PK.walkPose.bob(phase) * p.s });
p.reach('F'|'B'|'legF'|'legB', [x, y], { end: [0, 68], bend: +1|-1 })   // IK this frame; target in the layer's units
p.point('handF', [x, y])     // part-local point -> layer coords (read it in a ticker made after the puppet)
p.hold('handF', PK.props.noose(), { at: [1, 10], rot, s, behind, upright: 0 })  // upright keeps the prop vertical
p.drop('handF')
p.rods([{ part: 'handF', at: [0, 12], lean: .16 }, { part: 'torso', at: [-16, -66], lean: -.1 }])  // default for humans
p.rodOpacity = 0..1
p.shadow({ layer, x: s => s.x - 150, y: s => s.y - 250, sx: 1.6, sy: 1.6, skew, rot, blur: 9, color, opacity: () => k })  // returns the twin
p.idle = 0..1; p.onUpdate = (t, base) => {...}
```
Props (`PK.props`): `taper(lit), diya(lit), noose(), mace(), lotus(), bow(), kalash()`. Grip point is (0,0), prop points along +y.

### Serpent
```js
const s = PK.serpent({ scale, color, colorDk, belly, hood, n: 40, width: 22, segLen: 13 }).addTo(L).set({ x, y });
// in update: give a centreline (tail -> head, local units, floor y=0)
s.body(PK.serpent.coiled(t, { h: 150, r: 58, turns: 2.6, sway: 1, lean }), { hood: 0..1, tongue: 0|1, tilt, headScale, hideHead });
s.body(PK.serpent.rise(t, { h: 190, strike: 0..1 }));  s.body(PK.serpent.slither(t, { len: 420, amp, waves, speed, lift }));
```
### Beast
```js
const b = PK.beast({ kind: 'buffalo'|'cow'|'horse', scale, color, colorDk, cloth, clothBorder, bells }).addTo(L).set({ x, floor });
b.walk(phase, stride);  b.pose({ head: 12, tail: 10 });   // parts thighFF/shinFF (front near), FB, HF (hind near), HB, head, tail
```

## Sets and light (sets.js) - world units, the frame is 720x1280 at zoom 1

| call | key options |
|---|---|
| `S.wall(L, o)` | `x0,x1,y0,y1, top, mid, bot, mottle` |
| `S.band(L, o)` | `y, x0, x1, vine, gold, color` gold rule + dotted rule + vine |
| `S.floor(L, o)` | `y, top, bot, edge` |
| `S.door(L, o)` -> `{opening, inner, toran, glow}` | `x, floor, w, h, inside 'glow'|'night'|'dark', toran, hangers:[{x,len,kind}]` |
| `S.niche(L, o)` | `x, y (bottom), w, h, lit, item 'lamp'|'none'` |
| `S.lampStand(L, o)` | `x, floor, h, lit, s` |
| `S.diya(L, o)` -> `{flame, glow, light(0..1)}` | `x, y (base), s, lit, dir 1|-1 (wick side), r, op, glow, glowLayer, seed` |
| `S.diyaRow(L, o)` -> handles | `x0, x1, y, n, s, lit, jitter, seed` |
| `S.wallDiya(L, o)` | `x, y, s, lit` |
| `S.toran(L, o)` | `x0, x1, y, sag` |
| `S.pillar(L, o)`, `S.arcade(L, o)` | pillar `x, y0, y1, w, color`; arcade `x0, x1, floor, h, w, n` |
| `S.house(L, o)` | `x, floor, w, h, wall, roof, door:{...}, doorX, window, windowX, lights` |
| `S.stringLights(L, o)` | `x0, x1, y, sag, n` |
| `S.sky(L, o)` | `x0, x1, y0, y1, n, seed, top, bot, moon:{x,y,r}` |
| `S.hanging(L, o)` | `x, top, len, kind 'star'|'moon'|'bell', size, swing, seed` |
| `S.moon`, `S.star(L, x, y, r)` | |
| `S.rangoli(L, o)`, `S.steps(L, o)` | rangoli `x, y, rx, ry, op`; steps `x, floor, w, n, h` |
| `S.goldPile(L, o)`, `S.kundli(L, o)` | pile `x, floor, w, h, kalash, n, seed`; chart `x, y, size, rot` |
| `S.bed(L, o)`, `S.plant(L, o)`, `S.frond(L, o)` | bed `x, floor, w`; plant `x, floor, kind 'reeds'|'tulsi'`; frond `x, y, s, flip, op` |
| `S.interior(L, o)` | wall + band + floor in one call |
| `S.flame(L, x, y, s, seed, rot)` -> `{g, level}` | a free flame |
| `FX.glow(L, o)` -> `{el, level, base}` | `x, y, r, kind 'warm'|'soft'|'cool', op, sx, flicker (seed|false)` |
| `FX.flameOn(L, puppet, part, local, o)` -> `{level}` | flame riding a hand, upright; `s, r, op, glow, seed` |
| `FX.motes(L, o)`, `FX.rays(L, o)`, `FX.tint(L, color, mode, op)` | dust; beams `x,y,w,len,angle,spread,n,op`; colour wash |

Units: an adult human is ~330 units tall; at scale 1.5 that is ~500 px. Puppets' feet sit at `floor`.
