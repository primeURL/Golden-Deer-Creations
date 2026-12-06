/* One Ramayana moment (Ram breaks Shiva's bow at Sita's swayamvar) drawn in two folk looks.
   window.LOOK = 'phad' | 'madhu'. Same composition, so only the look differs. */
(function () {
  const { Film, el, M } = PK;
  const LOOK = window.LOOK || 'phad';
  const PH = LOOK === 'phad';
  const F = Film({ width: 720, height: 1280, fps: 24, seconds: 2, title: LOOK, grain: PH ? .07 : .05, paper: PH ? .16 : .2, vignette: PH ? 1 : .35 });
  const css = document.createElement('style');
  css.textContent = PH
    ? `.pk-cap{font-family:'Yatra One',Georgia,serif!important;font-variant:normal!important;letter-spacing:.02em!important;color:#fbe7b5!important;text-shadow:0 2px 0 #5a0e08,0 0 12px #000a!important}
       .pk-cap b{color:#ffd25a!important;text-shadow:0 2px 0 #5a0e08,0 0 12px #000a!important}`
    : `.pk-cap{font-family:'Kalam',Georgia,serif!important;font-weight:700!important;font-variant:normal!important;letter-spacing:.01em!important;color:#161211!important;text-shadow:none!important}
       .pk-cap b{color:#c0322a!important;text-shadow:none!important}`;
  document.head.appendChild(css);

  const INK = PH ? '#1a1210' : '#161211', PAPER = '#f1e4c3';
  const defs = F.defs;
  // ---------- patterns (Madhubani fills) ----------
  function pat(id, bg, fg, kind, s = 7, w = 1.4) {
    const p = el('pattern', { id, width: s, height: s, patternUnits: 'userSpaceOnUse', patternTransform: kind === 'hatch' ? 'rotate(35)' : kind === 'vhatch' ? 'rotate(-35)' : '' }, defs);
    el('rect', { width: s, height: s, fill: bg }, p);
    if (kind === 'hatch' || kind === 'vhatch') el('line', { x1: 0, y1: 0, x2: 0, y2: s, stroke: fg, 'stroke-width': w }, p);
    if (kind === 'cross') { el('line', { x1: 0, y1: 0, x2: s, y2: s, stroke: fg, 'stroke-width': w * .8 }, p); el('line', { x1: s, y1: 0, x2: 0, y2: s, stroke: fg, 'stroke-width': w * .8 }, p); }
    if (kind === 'dots') { el('circle', { cx: s / 2, cy: s / 2, r: w, fill: fg }, p); }
    if (kind === 'scale') { el('path', { d: `M0,${s} A${s / 2},${s / 2} 0 0 1 ${s},${s}`, fill: 'none', stroke: fg, 'stroke-width': w * .8 }, p); }
    return `url(#${id})`;
  }
  const C = PH ? {
    skinRam: '#2c5fa8', skinSita: '#efab5e', skinJanak: '#e59a52', hair: INK, crown: '#f2b62a', dhoti: '#f2b62a', stole: '#c8281e',
    saree: '#c8281e', blouse: '#3f7d3a', ghoonghat: '#e8771e', bow: '#7a3e18', garland: '#e8771e', robe: '#3f7d3a', throne: '#c8281e', leaf: '#3f7d3a',
  } : {
    skinRam: pat('m-ram', '#9db8e0', '#2c4f8f', 'hatch', 6, 1.3), skinSita: '#f2c48e', skinJanak: '#eebb84', hair: INK,
    crown: pat('m-crown', '#e9b530', '#c0322a', 'dots', 8, 1.4), dhoti: pat('m-dhoti', '#e9b530', '#c0322a', 'scale', 9, 1.4),
    stole: pat('m-stole', '#3f8a4a', '#161211', 'cross', 7, 1.2), saree: pat('m-saree', '#d24a3a', '#7a1612', 'hatch', 6, 1.5),
    blouse: '#e9b530', ghoonghat: pat('m-gh', '#e07ba6', '#161211', 'dots', 7, 1.1), bow: pat('m-bow', '#b9773a', '#161211', 'vhatch', 5, 1.1),
    garland: '#e07a2c', robe: pat('m-robe', '#3f8a4a', '#e9b530', 'dots', 8, 1.5), throne: pat('m-throne', '#c0322a', '#161211', 'cross', 8, 1.1), leaf: pat('m-leaf', '#3f8a4a', '#161211', 'vhatch', 5, 1),
  };

  // ---------- drawing primitives: same geometry, two treatments ----------
  function shape(parent, d, fill, o = {}) {
    if (PH) return el('path', { d, fill, stroke: INK, 'stroke-width': o.w ?? 3.6, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', 'vector-effect': 'non-scaling-stroke' }, parent);
    const g = el('g', {}, parent);
    el('path', { d, fill, stroke: 'none' }, g);
    el('path', { d, fill: 'none', stroke: INK, 'stroke-width': o.w2 ?? 7, 'stroke-linejoin': 'round', 'vector-effect': 'non-scaling-stroke' }, g);
    el('path', { d, fill: 'none', stroke: PAPER, 'stroke-width': (o.w2 ?? 7) - 4.2, 'stroke-linejoin': 'round', 'vector-effect': 'non-scaling-stroke' }, g);
    return g;
  }
  function limb(parent, pts, fill, w) {
    const d = 'M' + pts.map(p => p.join(',')).join(' L');
    if (PH) { el('path', { d, fill: 'none', stroke: INK, 'stroke-width': w + 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, parent); el('path', { d, fill: 'none', stroke: fill, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, parent); return; }
    el('path', { d, fill: 'none', stroke: INK, 'stroke-width': w + 11, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, parent);
    el('path', { d, fill: 'none', stroke: PAPER, 'stroke-width': w + 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, parent);
    el('path', { d, fill: 'none', stroke: fill, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, parent);
  }
  const line = (parent, d, c = INK, w = 2.4, o = {}) => el('path', Object.assign({ d, fill: 'none', stroke: c, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, o), parent);
  const dots = (parent, d, c, gap, r) => el('path', { d, fill: 'none', stroke: c, 'stroke-width': r * 2, 'stroke-linecap': 'round', 'stroke-dasharray': `0 ${gap}` }, parent);

  // a profile head. at = neck base, k = scale; female or male
  function head(parent, at, k, o) {
    const g = el('g', { transform: `translate(${at[0]},${at[1]}) scale(${k})` }, parent);
    const fem = o.fem;
    if (o.longHair) shape(g, 'M-14,-60 C-30,-50 -33,-20 -31,12 C-30,30 -26,44 -22,56 L-6,56 C-10,38 -12,18 -10,-14 Z', C.hair);
    const face = fem
      ? 'M-12,-16 C-24,-24 -26,-52 -12,-62 C-2,-68 14,-66 19,-54 C21,-50 21,-46 20,-43 L27,-31 Q28.4,-28 23,-27.6 Q24.2,-25.4 23.6,-24 L21.6,-22.8 Q23.4,-21.6 22,-19.8 C22,-16 19,-13 14,-12.6 C8,-12 2,-14 -2,-16 Z'
      : 'M-12,-15 C-26,-24 -27,-54 -12,-64 C0,-70 16,-66 20,-54 C21.4,-50 21.6,-47 21,-46 L29.4,-32 Q30,-28.4 24,-28.4 Q25,-26 24.6,-25.4 L22.6,-24 Q24.4,-22.6 23,-20.6 C24,-16 21,-11 15,-10.6 C8,-10 2,-13 -2,-15 Z';
    shape(g, 'M-8,8 L-7.4,-18 L8.6,-18 L10.6,8 Z', o.skin, { w: 3, w2: 6 });
    shape(g, face, o.skin, { w: 3.4, w2: 6.4 });
    // hair cap
    shape(g, fem ? 'M18.4,-55 C14,-66 -4,-70 -16,-62 C-26,-54 -27,-34 -20,-20 L-12,-17 C-16,-28 -14,-38 -8,-44 C0,-50 10,-52 18.4,-55 Z'
      : 'M20,-54 C12,-64 -6,-66 -16,-58 C-24,-50 -25,-34 -20,-22 L-12,-18 C-15,-28 -13,-40 -6,-46 C2,-52 12,-53 20,-54 Z', C.hair, { w: 2, w2: 5 });
    // eye: Phad = long almond with kohl to the ear; Madhubani = big fish eye
    if (PH) {
      el('path', { d: 'M3,-40 Q12,-47 20,-41 Q12,-36 3,-40 Z', fill: '#fbf1dc', stroke: INK, 'stroke-width': 1.5 }, g);
      el('circle', { cx: 13.5, cy: -41.2, r: 2.6, fill: INK }, g);
      line(g, 'M3,-40 L-6,-38', INK, 1.6); line(g, 'M2,-47 Q12,-52.5 21,-47 Q22.6,-45 22,-43', INK, 2);
    } else {
      el('path', { d: 'M1,-41 Q11,-50 22,-42 Q12,-34 1,-41 Z M1,-41 L-5,-45 L-4,-37 Z', fill: '#fbf1dc', stroke: INK, 'stroke-width': 1.8 }, g);
      el('circle', { cx: 12.5, cy: -42, r: 4, fill: INK }, g); el('circle', { cx: 13.6, cy: -43.2, r: 1.1, fill: '#fbf1dc' }, g);
      line(g, 'M0,-49 Q11,-55 22,-48', INK, 2.2); line(g, 'M2,-52 Q11,-57.4 21,-51.6', INK, 1);
    }
    el('path', { d: fem ? 'M20.4,-22.8 Q23.6,-25.2 24,-23.6 Q23.4,-22.6 23.6,-21.8 Q22.6,-19.8 20.4,-22 Z' : 'M21.4,-24.6 Q24.6,-26.4 24.8,-25 Q24,-23.8 24,-22.8 Q23,-21 21.4,-23 Z', fill: '#b5332c' }, g);
    // ear ornament
    el('circle', { cx: -3, cy: -30, r: 5.4, fill: PH ? '#f2b62a' : '#e9b530', stroke: INK, 'stroke-width': 1.4 }, g);
    el('circle', { cx: -3, cy: -30, r: 2.2, fill: '#c8281e' }, g);
    if (fem) {
      el('circle', { cx: 19.4, cy: -48.6, r: 1.8, fill: '#c8281e' }, g);
      el('circle', { cx: 22.4, cy: -27, r: 3.8, fill: 'none', stroke: '#e9b530', 'stroke-width': 1.3 }, g);
      shape(g, 'M20.4,-56 C18,-70 0,-77 -16,-71 C-33,-63 -37,-40 -35,-18 C-34,-4 -30,10 -26,24 L-12,24 C-17,8 -19.6,-6 -20,-20 C-22,-34 -18,-48 -6,-56 C4,-61 14,-60 20.4,-56 Z', C.ghoonghat, { w: 3, w2: 6 });
      dots(g, 'M18,-59.4 C12,-63.6 2,-64.6 -8,-59.4 C-20,-51 -24.6,-36 -23.6,-20 C-23,-6 -20.6,8 -16.4,22', PH ? '#f2b62a' : INK, 4, 1.1);
    }
    if (o.crown) {
      const tiers = 4;
      for (let i = 0; i < tiers; i++) { const w0 = 36 - i * 6.4, w1 = w0 - 5, yb = -60 - i * 10, yt = yb - 10; shape(g, `M${1 - w0 / 2},${yb} L${1 + w0 / 2},${yb} L${1 + w1 / 2},${yt} L${1 - w1 / 2},${yt} Z`, C.crown, { w: 2.6, w2: 5 }); if (PH) el('circle', { cx: 1, cy: yb - 5, r: 2, fill: '#c8281e' }, g); }
      shape(g, 'M-3,-100 L1,-118 L5,-100 Z', C.crown, { w: 2.4, w2: 5 });
      el('circle', { cx: 1, cy: -120, r: 3.4, fill: '#c8281e', stroke: INK, 'stroke-width': 1.2 }, g);
      shape(g, 'M-17,-60 L19,-60 L20,-54 L-16,-54 Z', C.crown, { w: 2.4, w2: 5 });
      if (o.tilak) line(g, 'M19.6,-58 L19.8,-49', '#fbf1dc', 2.2);
    }
    if (o.turban) { shape(g, 'M-19,-54 C-24,-70 -12,-81 4,-81 C19,-81 27,-70 22,-52 C10,-58 -6,-58 -19,-54 Z', o.turban, { w: 2.6, w2: 5.4 }); line(g, 'M-18,-62 Q2,-70 23,-60 M-16,-70 Q4,-77 21,-69', INK, 1.2); }
    if (o.beard) { shape(g, 'M24,-22 C27,-12 25,6 15,24 C9,32 -1,30 -5,18 C-7,6 -5,-8 -1,-14 C7,-12 15,-12 21,-17 Z', '#f3ecdc', { w: 2.4, w2: 5 }); line(g, 'M16,-10 Q18,4 10,20 M8,-10 Q8,6 2,20', '#9a917c', .9); }
    return g;
  }

  // ---------- the composition (same in both looks) ----------
  F.shot({ from: 0, to: 2, camKeys: [[0, 360, 640, 1]], build(sh) {
    const L = sh.layer(1);
    if (PH) buildPhadGround(L); else buildMadhuGround(L);

    // Sita with the varmala
    const sx = 510;
    shape(L, `M${sx - 52},790 C${sx - 66},860 ${sx - 80},930 ${sx - 90},1000 L${sx + 84},1000 C${sx + 72},930 ${sx + 60},860 ${sx + 48},790 Z`, C.saree);
    if (PH) { line(L, `M${sx - 86},985 L${sx + 82},985`, '#f2b62a', 8); dots(L, `M${sx - 86},985 L${sx + 82},985`, '#c8281e', 9, 2); }
    else { line(L, `M${sx - 88},978 L${sx + 82},978`, INK, 2); line(L, `M${sx - 88},990 L${sx + 82},990`, INK, 2); dots(L, `M${sx - 84},984 L${sx + 80},984`, '#c0322a', 8, 2.4); }
    shape(L, `M${sx - 44},690 C${sx - 50},720 ${sx - 52},760 ${sx - 50},792 L${sx + 48},792 C${sx + 52},760 ${sx + 58},724 ${sx + 46},690 Q${sx},676 ${sx - 44},690 Z`, C.blouse);
    shape(L, `M${sx + 48},792 L${sx + 28},792 C${sx + 4},752 ${sx - 22},712 ${sx - 44},690 L${sx - 28},680 C${sx - 4},708 ${sx + 26},748 ${sx + 48},792 Z`, C.ghoonghat, { w: 3 });
    limb(L, [[sx + 30, 702], [sx + 64, 760], [sx + 104, 744]], C.skinSita, 15);
    limb(L, [[sx - 30, 702], [sx - 6, 770], [sx + 40, 780]], C.skinSita, 15);
    head(L, [sx + 6, 690], 1.7, { skin: C.skinSita, fem: true });
    // garland loop
    for (let i = 0; i < 26; i++) { const a = Math.PI * (.05 + i / 25 * .9); const x = sx + 72 + Math.cos(a) * 40, y = 760 + Math.sin(a) * 74; el('circle', { cx: x, cy: y, r: 6, fill: i % 2 ? C.garland : (PH ? '#f2b62a' : '#e9b530'), stroke: INK, 'stroke-width': PH ? 1.6 : 2 }, L); }

    // Ram breaking the bow overhead
    const rx = 250;
    limb(L, [[rx - 32, 845], [rx - 34, 960]], C.skinRam, 22);
    limb(L, [[rx + 30, 845], [rx + 38, 960]], C.skinRam, 22);
    shape(L, `M${rx - 52},966 L${rx - 16},966 L${rx - 12},984 L${rx - 54},984 Z`.replace(/./g, c => c) , C.skinRam, { w: 3 });
    shape(L, `M${rx + 22},966 L${rx + 74},968 C${rx + 80},976 ${rx + 74},984 ${rx + 66},984 L${rx + 20},984 Z`, C.skinRam, { w: 3 });
    shape(L, `M${rx - 58},700 L${rx + 62},700 L${rx + 72},848 L${rx + 30},856 L${rx},790 L${rx - 26},856 L${rx - 66},848 Z`, C.dhoti);
    if (PH) { line(L, `M${rx - 64},836 L${rx - 26},844 M${rx + 30},844 L${rx + 70},836`, '#c8281e', 7); }
    shape(L, `M${rx - 56},560 C${rx - 72},600 ${rx - 66},660 ${rx - 52},704 L${rx + 62},704 C${rx + 74},660 ${rx + 78},606 ${rx + 60},560 Q${rx},540 ${rx - 56},560 Z`, C.skinRam);
    line(L, `M${rx + 8},610 Q${rx + 40},604 ${rx + 64},616`, INK, 2.4); line(L, `M${rx + 46},650 Q${rx + 54},666 ${rx + 50},682`, INK, 2);
    shape(L, `M${rx - 54},566 L${rx + 64},688 L${rx + 60},704 L${rx - 62},584 Z`, C.stole, { w: 3 });
    shape(L, `M${rx - 58},698 L${rx + 64},698 L${rx + 64},712 L${rx - 58},712 Z`, C.crown, { w: 3 });
    dots(L, `M${rx - 30},572 Q${rx + 10},612 ${rx + 46},580`, PH ? '#f2b62a' : INK, 7, 2.6);
    // raised arms
    limb(L, [[rx - 42, 578], [rx - 92, 474], [rx - 70, 352]], C.skinRam, 24);
    limb(L, [[rx + 50, 578], [rx + 104, 470], [rx + 88, 350]], C.skinRam, 24);
    [[rx - 92, 474], [rx + 104, 470]].forEach(([x, y]) => { el('circle', { cx: x, cy: y + 26, r: 8, fill: 'none', stroke: PH ? '#f2b62a' : INK, 'stroke-width': 4 }, L); });
    head(L, [rx + 4, 556], 2.05, { skin: C.skinRam, crown: true, longHair: true, tilak: true });
    // the bow, snapping in the middle
    shape(L, `M${rx - 200},420 Q${rx - 110},300 ${rx - 6},292 L${rx - 2},308 Q${rx - 104},318 ${rx - 186},430 Z`, C.bow, { w: 3.4 });
    shape(L, `M${rx + 216},424 Q${rx + 126},300 ${rx + 22},292 L${rx + 18},308 Q${rx + 118},318 ${rx + 202},432 Z`, C.bow, { w: 3.4 });
    line(L, `M${rx - 196},426 L${rx + 210},428`, PH ? '#fbf1dc' : INK, 1.6, { 'stroke-dasharray': '10 7', opacity: .8 });
    shape(L, `M${rx - 74},336 a16,16 0 1,0 1,0 Z M${rx + 92},334 a16,16 0 1,0 1,0 Z`, C.skinRam, { w: 3 });
    // the crack: rays + splinters
    for (let i = 0; i < 12; i++) { const a = -Math.PI / 2 + (i - 5.5) * .26, r0 = 26, r1 = 70 + (i % 3) * 22; line(L, `M${rx + 8 + Math.cos(a) * r0},${300 + Math.sin(a) * r0} L${rx + 8 + Math.cos(a) * r1},${300 + Math.sin(a) * r1}`, PH ? '#f2b62a' : '#c0322a', i % 2 ? 4 : 2.4); }
    shape(L, `M${rx - 2},296 L${rx + 10},270 L${rx + 4},296 L${rx + 22},276 L${rx + 14},300 Z`, C.bow, { w: 2.4 });
  } });
  F.captions([[0, 2, PH ? 'Jab Ram ne *Shiv-dhanush* toda...' : 'Jab Ram ne *Shiv-dhanush* toda...', { y: PH ? .895 : .845, size: PH ? 36 : 38 }]]);
  F.ready();

  // ---------- Phad: one long scroll lit by the singer's lamp ----------
  function buildPhadGround(L) {
    el('rect', { x: -50, y: -50, width: 820, height: 1380, fill: '#120a06' }, L);
    el('rect', { x: 18, y: 40, width: 684, height: 1170, fill: '#f0c768', filter: 'url(#pk-mottle)' }, L);
    // red frame with yellow chevrons
    const fr = (x, y, w, h) => { el('rect', { x, y, width: w, height: h, fill: 'none', stroke: '#c8281e', 'stroke-width': 16 }, L); el('rect', { x, y, width: w, height: h, fill: 'none', stroke: '#f2b62a', 'stroke-width': 4, 'stroke-dasharray': '9 7' }, L); el('rect', { x: x - 10, y: y - 10, width: w + 20, height: h + 20, fill: 'none', stroke: INK, 'stroke-width': 2.4 }, L); };
    fr(30, 52, 660, 1146);
    // top register: the assembled kings (a strip of the scroll's next panel)
    el('rect', { x: 40, y: 62, width: 640, height: 150, fill: '#3f7d3a' }, L);
    line(L, 'M40,212 L680,212', '#c8281e', 12);
    for (let i = 0; i < 6; i++) {
      const x = 90 + i * 108;
      shape(L, `M${x - 26},200 L${x + 30},200 L${x + 24},150 L${x - 20},150 Z`, i % 2 ? '#c8281e' : '#e8771e', { w: 3 });
      head(L, [x + 2, 148], .9, { skin: '#e59a52', turban: i % 2 ? '#f2b62a' : '#f8ecd0' });
    }
    // red ground panel behind the main figures + pavilion arches
    el('path', { d: 'M48,232 L672,232 L672,1010 L48,1010 Z', fill: '#d9541f', opacity: .25 }, L);
    for (const x of [130, 590]) { line(L, `M${x - 70},1010 L${x - 70},420 Q${x},330 ${x + 70},420 L${x + 70},1010`, '#c8281e', 6); }
    // flower sprigs
    for (let i = 0; i < 14; i++) { const x = 60 + (i * 47) % 600, y = 250 + ((i * 131) % 160); el('circle', { cx: x, cy: y, r: 5, fill: i % 2 ? '#c8281e' : '#3f7d3a', stroke: INK, 'stroke-width': 1.4 }, L); }
    // ground line + bottom register strip
    el('rect', { x: 40, y: 1010, width: 640, height: 180, fill: '#c8281e' }, L);
    line(L, 'M40,1010 L680,1010', INK, 3);
    for (let i = 0; i < 9; i++) { const x = 70 + i * 72; shape(L, `M${x},1060 l18,-26 l18,26 Z`, '#f2b62a', { w: 2.4 }); }
    // the bhopa's lamp: warm pool, dark beyond (scroll storytelling by lamplight)
    const g = el('radialGradient', { id: 'ph-lamp', cx: .42, cy: .5, r: .62 }, defs);
    el('stop', { offset: 0, 'stop-color': '#000', 'stop-opacity': 0 }, g); el('stop', { offset: .55, 'stop-color': '#000', 'stop-opacity': .05 }, g); el('stop', { offset: 1, 'stop-color': '#0a0503', 'stop-opacity': .85 }, g);
    const glow = el('radialGradient', { id: 'ph-warm', cx: .42, cy: .5, r: .5 }, defs);
    el('stop', { offset: 0, 'stop-color': '#ffcf7a', 'stop-opacity': .35 }, glow); el('stop', { offset: 1, 'stop-color': '#ffcf7a', 'stop-opacity': 0 }, glow);
    setTimeout(() => {
      const top = el('g', { 'pointer-events': 'none' }, L);
      el('rect', { x: -50, y: -50, width: 820, height: 1380, fill: 'url(#ph-warm)', style: 'mix-blend-mode:soft-light' }, top);
      el('rect', { x: -50, y: -50, width: 820, height: 1380, fill: 'url(#ph-lamp)' }, top);
    }, 0);
  }

  // ---------- Madhubani: every gap filled, double lines, Mithila motifs ----------
  function buildMadhuGround(L) {
    el('rect', { x: -50, y: -50, width: 820, height: 1380, fill: PAPER }, L);
    // border: triangles + scallops between double lines
    const B = 34;
    line(L, `M${B},${B} H${720 - B} V${1280 - B} H${B} Z`, INK, 3); line(L, `M${B + 30},${B + 30} H${690 - B} V${1250 - B} H${B + 30} Z`, INK, 3);
    for (let x = B; x < 720 - B; x += 20) { shape(L, `M${x},${B + 30} l10,-28 l10,28 Z`, x % 40 ? '#c0322a' : '#161211', { w2: 3 }); shape(L, `M${x},${1250 - B} l10,28 l10,-28 Z`, x % 40 ? '#c0322a' : '#161211', { w2: 3 }); }
    for (let y = B + 30; y < 1250 - B; y += 20) { shape(L, `M${B + 30},${y} l-28,10 l28,10 Z`, y % 40 ? '#e9b530' : '#3f8a4a', { w2: 3 }); shape(L, `M${690 - B},${y} l28,10 l-28,10 Z`, y % 40 ? '#e9b530' : '#3f8a4a', { w2: 3 }); }
    // sun with a face (top left) and moon (top right)
    const sun = el('g', { transform: 'translate(150,190)' }, L);
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; shape(sun, `M${Math.cos(a) * 52},${Math.sin(a) * 52} L${Math.cos(a + .2) * 80},${Math.sin(a + .2) * 80} L${Math.cos(a + .38) * 52},${Math.sin(a + .38) * 52} Z`, i % 2 ? '#c0322a' : '#e9b530', { w2: 3.4 }); }
    shape(sun, 'M-50,0 a50,50 0 1,0 100,0 a50,50 0 1,0 -100,0', '#e9b530');
    el('path', { d: 'M-24,-8 Q-14,-18 -4,-8 Q-14,-2 -24,-8 Z M4,-8 Q14,-18 24,-8 Q14,-2 4,-8 Z', fill: '#fbf1dc', stroke: INK, 'stroke-width': 2 }, sun);
    el('circle', { cx: -14, cy: -9, r: 3, fill: INK }, sun); el('circle', { cx: 14, cy: -9, r: 3, fill: INK }, sun);
    line(sun, 'M0,-4 L-3,10 L3,10 M-12,22 Q0,30 12,22', INK, 2.2);
    const moon = el('g', { transform: 'translate(590,170)' }, L);
    shape(moon, 'M0,-46 A46,46 0 1,0 0,46 A34,46 0 1,1 0,-46 Z', pat('m-moon', '#f6eccd', '#2c4f8f', 'dots', 7, 1));
    // trees of life down both sides
    for (const [x, flip] of [[92, 1], [632, -1]]) {
      shape(L, `M${x - 10},1080 L${x + 10},1080 L${x + 6},520 L${x - 6},520 Z`, pat('m-trunk' + x, '#8a5a2a', INK, 'vhatch', 5, 1));
      for (let i = 0; i < 9; i++) { const y = 540 + i * 60, s = i % 2 ? 1 : -1; shape(L, `M${x},${y} C${x + s * 30},${y - 34} ${x + s * 58},${y - 20} ${x + s * 56},${y + 4} C${x + s * 40},${y + 16} ${x + s * 16},${y + 10} ${x},${y} Z`, i % 3 ? C.leaf : '#e9b530', { w2: 5 }); }
    }
    // pair of fish at the bottom (Mithila sign of fertility and luck)
    const fish = (cx, cy, flip, col) => { const g = el('g', { transform: `translate(${cx},${cy}) scale(${flip},1)` }, L); shape(g, 'M-70,0 C-40,-34 30,-34 60,0 C30,34 -40,34 -70,0 Z M60,0 L92,-24 L84,0 L92,24 Z', col); el('circle', { cx: -42, cy: -4, r: 7, fill: '#fbf1dc', stroke: INK, 'stroke-width': 2 }, g); el('circle', { cx: -42, cy: -4, r: 3, fill: INK }, g); line(g, 'M-24,-18 Q-14,0 -24,18', INK, 2); };
    fish(250, 1160, 1, pat('m-f1', '#e9b530', '#c0322a', 'scale', 9, 1.6)); fish(470, 1160, -1, pat('m-f2', '#d24a3a', '#161211', 'scale', 9, 1.4));
    // little flowers in every gap
    for (let i = 0; i < 40; i++) { const x = 110 + (i * 97) % 500, y = 300 + (i * 173) % 260; if (x > 220 && x < 520 && y > 330) continue; const g = el('g', { transform: `translate(${x},${y})` }, L); for (let k = 0; k < 5; k++) el('ellipse', { cx: 0, cy: -6, rx: 3, ry: 6, transform: `rotate(${k * 72})`, fill: k % 2 ? '#c0322a' : '#e9b530', stroke: INK, 'stroke-width': 1.2 }, g); el('circle', { r: 2.4, fill: INK }, g); }
    // ground band
    el('rect', { x: 66, y: 1010, width: 588, height: 14, fill: '#c0322a', stroke: INK, 'stroke-width': 2.4 }, L);
  }
})();
