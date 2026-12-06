/* phad-katha cast: Ramayana characters as presets of PH.figure. Every preset accepts every figure option
   (scale, facing, seed, lower, pose, idle, ...) and overrides: PH.cast.ram(L, { lower: 'seat', scale: 1.1 }).
   Phad paints rank by size: give the hero of a scene the largest scale in it (see reference/style-guide.md). */
(function (G) {
  'use strict';
  const { C, figure } = G.PH;
  const P = (base) => (L, o = {}) => figure(L, Object.assign({}, base, o));
  const sage = { gender: 'm', build: 'slim', skin: C.skinM, jata: true, hairColor: '#e8e2d2', beard: 'white', dhoti: C.saffron, dhotiLen: 'long', stole: C.saffron, necklace: false, patka: false, tilak: C.red };
  const cast = {
    // ---- Ayodhya
    ram:        P({ gender: 'm', build: 'slim', skin: C.ram, crown: 4, longHair: true, tilak: true, dhoti: C.yellow, border: C.red, stole: C.red, patka: C.green, quiver: true }),
    ram_exile:  P({ gender: 'm', build: 'slim', skin: C.ram, jata: true, tilak: true, top: 'bark', dhoti: '#b98a4a', bark: true, border: C.brown, patka: false, quiver: true }),
    ram_child:  P({ gender: 'm', child: true, skin: C.ram, crown: 2, longHair: true, tilak: true, dhoti: C.yellow, border: C.red, stole: C.red }),
    sita:       P({ gender: 'f', skin: C.skin, skirt: C.red, blouse: C.green, veil: C.orange, crown: true }),
    sita_exile: P({ gender: 'f', skin: C.skin, skirt: '#b98a4a', border: C.brown, blouse: C.brownLt, veil: C.saffron, veilBorder: C.cream }),
    lakshman:   P({ gender: 'm', build: 'slim', skin: C.skinM, crown: 3, longHair: true, tilak: true, dhoti: C.red, border: C.yellow, stole: C.yellow, patka: C.green, quiver: true }),
    lakshman_exile: P({ gender: 'm', build: 'slim', skin: C.skinM, jata: true, tilak: true, top: 'bark', dhoti: '#a77a3e', bark: true, border: C.brown, patka: false, quiver: true }),
    bharat:     P({ gender: 'm', build: 'slim', skin: C.skinM, crown: 3, longHair: true, tilak: true, dhoti: C.orange, border: C.yellow, stole: C.green, patka: C.yellow }),
    bharat_ascetic: P({ gender: 'm', build: 'slim', skin: C.skinM, jata: true, top: 'bark', dhoti: '#a77a3e', bark: true, border: C.brown, patka: false, tilak: true }),
    shatrughna: P({ gender: 'm', build: 'slim', skin: C.skinM, crown: 3, longHair: true, tilak: true, dhoti: C.green, border: C.yellow, stole: C.orange, patka: C.yellow }),
    dashrath:   P({ gender: 'm', build: 'heavy', skin: C.skinM, crown: 5, beard: 'white', moustache: 'curl', top: 'jama', jama: C.green, patka: C.yellow, tilak: true }),
    kaushalya:  P({ gender: 'f', skin: C.skin, skirt: C.green, blouse: C.red, veil: C.yellow, veilBorder: C.red, crown: true }),
    kaikeyi:    P({ gender: 'f', skin: C.skin, skirt: C.purple, blouse: C.yellow, veil: C.red, crown: true }),
    sumitra:    P({ gender: 'f', skin: C.skin, skirt: C.orange, blouse: C.green, veil: C.red, crown: true }),
    manthara:   P({ gender: 'f', skin: C.skinDk, skirt: C.brown, blouse: C.ochreDk, veil: C.grey, veilBorder: C.cream, pose: { torso: 16, head: 10 }, idle: .6 }),
    urmila:     P({ gender: 'f', skin: C.skin, skirt: C.pink, blouse: C.green, veil: C.yellow, crown: true }),
    // ---- Mithila and the sages
    janak:      P({ gender: 'm', build: 'slim', skin: C.skinM, crown: 4, beard: 'white', moustache: 'curl', dhoti: C.cream, border: C.red, stole: C.saffron, tilak: true }),
    vishwamitra: P(Object.assign({}, sage, { dhoti: C.saffron })),
    vasishtha:  P(Object.assign({}, sage, { dhoti: C.cream, stole: C.cream })),
    valmiki:    P(Object.assign({}, sage, { dhoti: C.white, stole: C.ochreDk })),
    agastya:    P(Object.assign({}, sage, { dhoti: C.orange, stole: C.orange, build: 'heavy' })),
    sage:       P(sage),
    shabari:    P({ gender: 'f', skin: C.skinDk, skirt: C.brownLt, border: C.ochreDk, blouse: C.ochreDk, veil: C.white, veilBorder: C.brown, pose: { torso: 10, head: 6 } }),
    // ---- Kishkindha
    hanuman:    P({ gender: 'm', kind: 'monkey', build: 'broad', skin: C.hanuman, muzzle: '#f0a868', crown: 3, dhoti: C.red, border: C.yellow, stole: C.yellow, tail: true, tilak: false }),
    sugriv:     P({ gender: 'm', kind: 'monkey', build: 'broad', skin: '#a8682e', muzzle: '#e0b080', crown: 3, dhoti: C.green, border: C.yellow, stole: C.orange, tail: true }),
    vali:       P({ gender: 'm', kind: 'monkey', build: 'broad', skin: '#b8862e', muzzle: '#ecc58c', crown: 4, dhoti: C.red, border: C.yellow, stole: C.green, tail: true, garland: true }),
    angad:      P({ gender: 'm', kind: 'monkey', build: 'slim', skin: '#b07a30', muzzle: '#ecc58c', crown: 2, dhoti: C.orange, border: C.yellow, stole: C.green, tail: true }),
    vanara:     P({ gender: 'm', kind: 'monkey', build: 'slim', skin: C.vanara, muzzle: '#d8a878', dhoti: C.green, border: C.yellow, stole: false, tail: true }),
    jambavan:   P({ gender: 'm', kind: 'bear', build: 'heavy', skin: C.bear, muzzle: '#6b5240', crown: 2, dhoti: C.orange, border: C.yellow, stole: C.red, thread: false }),
    // ---- Lanka
    ravan:      P({ gender: 'm', kind: 'demon', build: 'heavy', skin: C.ravan, crown: 5, crownColor: C.gold, tenHeads: true, moustache: 'curl', dhoti: C.red, border: C.yellow, stole: C.yellow, sash: C.green, garland: true }),
    ravan_sadhu: P({ gender: 'm', kind: 'human', build: 'slim', skin: C.skinM, jata: true, hairColor: '#5a4636', beard: 'black', dhoti: C.saffron, dhotiLen: 'long', stole: C.saffron, necklace: false, patka: false, tilak: C.red }),
    kumbhakaran: P({ gender: 'm', kind: 'demon', build: 'heavy', skin: '#6b4a2e', crown: 2, crownColor: C.gold, horns: true, dhoti: C.green, border: C.yellow, stole: C.red }),
    vibhishan:  P({ gender: 'm', kind: 'human', build: 'slim', skin: C.demon, crown: 3, moustache: 'curl', tilak: true, dhoti: C.yellow, border: C.red, stole: C.green }),
    indrajit:   P({ gender: 'm', kind: 'demon', build: 'broad', skin: '#3a4a6a', crown: 4, crownColor: C.gold, top: 'armor', dhoti: C.red, border: C.yellow, quiver: true }),
    mandodari:  P({ gender: 'f', skin: '#e2a060', skirt: C.purple, blouse: C.yellow, veil: C.green, crown: true }),
    surpanakha: P({ gender: 'f', kind: 'demon', skin: C.demon, skirt: C.green, blouse: C.red, veil: false, longHair: true, bun: false }),
    mareech:    P({ gender: 'm', kind: 'demon', build: 'slim', skin: '#5a4a3a', moustache: 'curl', dhoti: C.orange, border: C.yellow, stole: false }),
    rakshasa:   P({ gender: 'm', kind: 'demon', build: 'broad', skin: C.demon, horns: true, dhoti: C.red, border: C.yellow, stole: false, necklace: true }),
    trijata:    P({ gender: 'f', kind: 'human', skin: '#8a6a5a', skirt: C.green, blouse: C.orange, veil: C.brownLt }),
    // ---- people
    guha:       P({ gender: 'm', build: 'broad', skin: C.skinDk, turban: C.white, moustache: 'curl', dhoti: C.white, border: C.red, stole: false }),
    kevat:      P({ gender: 'm', build: 'slim', skin: C.skinDk, turban: C.red, moustache: 'thin', dhoti: C.white, border: C.blue, stole: false }),
    villager:   P({ gender: 'm', build: 'slim', skin: C.skinM, turban: C.orange, moustache: 'curl', dhoti: C.white, border: C.red, stole: false }),
    village_woman: P({ gender: 'f', skin: C.skin, skirt: C.red, blouse: C.green, veil: C.orange }),
    soldier:    P({ gender: 'm', build: 'broad', skin: C.skinM, turban: C.red, moustache: 'curl', top: 'armor', dhoti: C.green, border: C.yellow }),
    courtier:   P({ gender: 'm', build: 'slim', skin: C.skinM, turban: C.yellow, moustache: 'curl', top: 'jama', jama: C.white, patka: C.red }),
    king:       P({ gender: 'm', build: 'broad', skin: C.skinM, turban: C.yellow, moustache: 'curl', top: 'jama', jama: C.red, patka: C.green }),
    yama:       P({ gender: 'm', build: 'broad', skin: C.yama, crown: 4, longHair: true, moustache: 'curl', dhoti: C.red, border: C.yellow, stole: C.yellow, sclera: '#f6d9b8' }),
    brahmin:    P({ gender: 'm', build: 'slim', skin: C.skinM, dhoti: C.white, border: C.red, stole: C.saffron, tilak: C.red, bun: true }),
  };
  G.PH.cast = cast;
})(window);
