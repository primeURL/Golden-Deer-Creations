/* phad kit: Rajasthani Phad-scroll look on top of the putli-katha engine (core.js + sets.js FX).
   Flat bold fills (red, yellow, green, ochre), one ink outline, profile faces with a long kohl eye,
   figures with simple joints (arms, legs, torso) so they can act, a fixed scroll frame with the caption band.
   Load after core.js, puppets.js, sets.js.  Everything on window.PH. */
(function () {
  const { el, M } = PK;
  const INK = '#1a1210';
  const C = {
    ink: INK, red: '#c8281e', redDk: '#8e1a12', yellow: '#f2b62a', ochre: '#f0c768', ochreDk: '#d9a441', orange: '#e8771e',
    green: '#3f7d3a', greenDk: '#2a5a28', blue: '#2c5fa8', cream: '#fbf1dc', wall: '#f3dca0', skin: '#efab5e', skinM: '#e59a52',
    brown: '#7a3e18', clay: '#b5532a', indigo: '#1d2450', yama: '#3f5a46', night: '#141a38',
  };
  const shape = (p, d, fill, o = {}) => el('path', { d, fill, stroke: INK, 'stroke-width': o.w ?? 3.6, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', 'vector-effect': 'non-scaling-stroke', opacity: o.op ?? 1 }, p);
  const line = (p, d, c = INK, w = 2.4, o = {}) => el('path', Object.assign({ d, fill: 'none', stroke: c, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, o), p);
  const dots = (p, d, c, gap, r) => el('path', { d, fill: 'none', stroke: c, 'stroke-width': r * 2, 'stroke-linecap': 'round', 'stroke-dasharray': `0 ${gap}` }, p);
  function limb(p, pts, fill, w) {
    const d = 'M' + pts.map(q => q.join(',')).join(' L');
    el('path', { d, fill: 'none', stroke: INK, 'stroke-width': w + 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, p);
    el('path', { d, fill: 'none', stroke: fill, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, p);
  }
  const tick = fn => PK.activeFilm.tickNow(fn);

  // ---------------------------------------------------------------- joints
  /** a pivot group: j.rot(deg) rotates it (SVG sense, clockwise) about its pivot */
  function joint(parent, at) {
    const g = el('g', { transform: `translate(${at[0]},${at[1]})` }, parent);
    g.at = at; g.r = 0;
    g.rot = r => { g.r = r; g.setAttribute('transform', `translate(${at[0]},${at[1]}) rotate(${r.toFixed(2)})`); return g; };
    return g;
  }
  /** a two-bone arm or leg drawn hanging down (+y). pose(a1, a2) in degrees, + = forward (toward the face).
      reach(target_in_layer, {ext, bend}) = IK; ext lengthens the forearm (a held stick). */
  function chain(parent, at, o) {
    const L1 = o.L1, L2 = o.L2, w = o.w, skin = o.skin;
    const up = joint(parent, at); limb(up, [[0, 0], [0, L1]], o.upper || skin, w);
    if (o.armlet) { line(up, `M${-w * .55},${L1 * .3} L${w * .55},${L1 * .3}`, C.yellow, 4); }
    const lo = joint(up, [0, L1]); limb(lo, [[0, 0], [0, L2]], o.lower || skin, w * .92);
    const end = joint(lo, [0, L2]);
    if (o.hand !== false) { el('circle', { r: w * .62, fill: skin, stroke: INK, 'stroke-width': 2.4, 'vector-effect': 'non-scaling-stroke' }, end); line(end, `M${-w * .5},${-w * .55} L${w * .5},${-w * .55}`, o.bangle || C.red, 3.4); }
    if (o.foot) { end.foot = joint(end, [0, 0]); shape(end.foot, `M${-w * .55},${-w * .3} L${w * .5},${-w * .3} C${w * 1.3},${-w * .1} ${w * 1.9},${w * .25} ${w * 1.7},${w * .55} L${-w * .6},${w * .55} Z`, skin, { w: 2.6 }); line(end.foot, `M${-w * .5},${-w * .1} L${w * .45},${-w * .1}`, C.yellow, 3); }
    const A = { up, lo, end, L1, L2, r1: 0, r2: 0 };
    A.raw = (r1, r2) => { A.r1 = r1; A.r2 = r2; up.rot(r1); lo.rot(r2); if (end.foot) end.foot.rot(-(r1 + r2)); return A; };
    A.pose = (a1, a2) => A.raw(-a1, -a2);
    A.reach = (T, ro = {}) => {
      // target from layer coords into this chain's parent frame
      const L = ro.layer; const svg = parent.ownerSVGElement;
      let p = svg.createSVGPoint(); p.x = T[0]; p.y = T[1];
      p = p.matrixTransform(L.getCTM()).matrixTransform(parent.getCTM().inverse());
      const l2 = L2 + (ro.ext || 0), dx = p.x - at[0], dy = p.y - at[1];
      const d = M.clamp(Math.hypot(dx, dy), Math.abs(L1 - l2) + 1, L1 + l2 - .5);
      const th = Math.atan2(-dx, dy);
      const a = Math.acos(M.clamp((L1 * L1 + d * d - l2 * l2) / (2 * L1 * d), -1, 1));
      const b = Math.acos(M.clamp((L1 * L1 + l2 * l2 - d * d) / (2 * L1 * l2), -1, 1));
      const bend = ro.bend ?? 1;
      return A.raw(M.deg(th + bend * a), -bend * M.deg(Math.PI - b));
    };
    return A;
  }

  // ---------------------------------------------------------------- head (profile, facing +x)
  /** at = neck base; o: {skin, fem, veil, crown, turban, moustache, beard, longHair, tilak} -> g with g.blink(k 0..1 open) */
  function head(parent, at, k, o) {
    const g = el('g', { transform: `translate(${at[0]},${at[1]}) scale(${k})` }, parent);
    const fem = o.fem;
    if (o.longHair) shape(g, 'M-14,-60 C-30,-50 -33,-20 -31,12 C-30,30 -26,44 -22,56 L-6,56 C-10,38 -12,18 -10,-14 Z', INK);
    const face = fem
      ? 'M-12,-16 C-24,-24 -26,-52 -12,-62 C-2,-68 14,-66 19,-54 C21,-50 21,-46 20,-43 L27,-31 Q28.4,-28 23,-27.6 Q24.2,-25.4 23.6,-24 L21.6,-22.8 Q23.4,-21.6 22,-19.8 C22,-16 19,-13 14,-12.6 C8,-12 2,-14 -2,-16 Z'
      : 'M-12,-15 C-26,-24 -27,-54 -12,-64 C0,-70 16,-66 20,-54 C21.4,-50 21.6,-47 21,-46 L29.4,-32 Q30,-28.4 24,-28.4 Q25,-26 24.6,-25.4 L22.6,-24 Q24.4,-22.6 23,-20.6 C24,-16 21,-11 15,-10.6 C8,-10 2,-13 -2,-15 Z';
    shape(g, 'M-8,8 L-7.4,-18 L8.6,-18 L10.6,8 Z', o.skin, { w: 3 });
    shape(g, face, o.skin, { w: 3.4 });
    shape(g, fem ? 'M18.4,-55 C14,-66 -4,-70 -16,-62 C-26,-54 -27,-34 -20,-20 L-12,-17 C-16,-28 -14,-38 -8,-44 C0,-50 10,-52 18.4,-55 Z'
      : 'M20,-54 C12,-64 -6,-66 -16,-58 C-24,-50 -25,-34 -20,-22 L-12,-18 C-15,-28 -13,-40 -6,-46 C2,-52 12,-53 20,-54 Z', INK, { w: 2 });
    const eye = el('g', {}, g);
    el('path', { d: 'M3,-40 Q12,-47 20,-41 Q12,-36 3,-40 Z', fill: o.sclera || '#fbf1dc', stroke: INK, 'stroke-width': 1.5 }, eye);
    const pupil = el('circle', { cx: 13.5, cy: -41.2, r: 2.6, fill: INK }, eye);
    line(eye, 'M3,-40 L-6,-38', INK, 1.6);
    line(g, 'M2,-47 Q12,-52.5 21,-47 Q22.6,-45 22,-43', INK, 2);
    el('path', { d: fem ? 'M20.4,-22.8 Q23.6,-25.2 24,-23.6 Q23.4,-22.6 23.6,-21.8 Q22.6,-19.8 20.4,-22 Z' : 'M21.4,-24.6 Q24.6,-26.4 24.8,-25 Q24,-23.8 24,-22.8 Q23,-21 21.4,-23 Z', fill: '#b5332c' }, g);
    el('circle', { cx: -3, cy: -30, r: 5.4, fill: C.yellow, stroke: INK, 'stroke-width': 1.4 }, g);
    el('circle', { cx: -3, cy: -30, r: 2.2, fill: C.red }, g);
    if (o.moustache) { shape(g, 'M24.6,-27.4 C19,-24 11,-24.6 4,-31 C1,-34 -2,-33 -1,-30 C4,-21 16,-20.4 24.6,-24 Z', INK, { w: 1 }); }
    if (fem) {
      el('circle', { cx: 19.4, cy: -48.6, r: 1.8, fill: C.red }, g);
      el('circle', { cx: 22.4, cy: -27, r: 3.8, fill: 'none', stroke: C.yellow, 'stroke-width': 1.3 }, g);
      shape(g, 'M20.4,-56 C18,-70 0,-77 -16,-71 C-33,-63 -37,-40 -35,-18 C-34,-4 -30,10 -26,24 L-12,24 C-17,8 -19.6,-6 -20,-20 C-22,-34 -18,-48 -6,-56 C4,-61 14,-60 20.4,-56 Z', o.veil || C.orange, { w: 3 });
      dots(g, 'M18,-59.4 C12,-63.6 2,-64.6 -8,-59.4 C-20,-51 -24.6,-36 -23.6,-20 C-23,-6 -20.6,8 -16.4,22', C.yellow, 4, 1.1);
    }
    if (o.crown) {
      for (let i = 0; i < 4; i++) { const w0 = 36 - i * 6.4, w1 = w0 - 5, yb = -60 - i * 10, yt = yb - 10; shape(g, `M${1 - w0 / 2},${yb} L${1 + w0 / 2},${yb} L${1 + w1 / 2},${yt} L${1 - w1 / 2},${yt} Z`, o.crownColor || C.yellow, { w: 2.6 }); el('circle', { cx: 1, cy: yb - 5, r: 2, fill: C.red }, g); }
      shape(g, 'M-3,-100 L1,-118 L5,-100 Z', o.crownColor || C.yellow, { w: 2.4 });
      el('circle', { cx: 1, cy: -120, r: 3.4, fill: C.red, stroke: INK, 'stroke-width': 1.2 }, g);
      shape(g, 'M-17,-60 L19,-60 L20,-54 L-16,-54 Z', o.crownColor || C.yellow, { w: 2.4 });
      if (o.tilak) line(g, 'M19.6,-58 L19.8,-49', o.tilak === true ? '#fbf1dc' : o.tilak, 2.2);
    }
    if (o.turban) { shape(g, 'M-19,-54 C-24,-70 -12,-81 4,-81 C19,-81 27,-70 22,-52 C10,-58 -6,-58 -19,-54 Z', o.turban, { w: 2.6 }); line(g, 'M-18,-62 Q2,-70 23,-60 M-16,-70 Q4,-77 21,-69', INK, 1.2); }
    if (o.beard) { shape(g, 'M24,-22 C27,-12 25,6 15,24 C9,32 -1,30 -5,18 C-7,6 -5,-8 -1,-14 C7,-12 15,-12 21,-17 Z', '#f3ecdc', { w: 2.4 }); }
    g.blink = kOpen => eye.setAttribute('transform', `translate(0,-41) scale(1,${Math.max(.08, kOpen).toFixed(3)}) translate(0,41)`);
    g.look = (dx, dy) => { pupil.setAttribute('cx', 13.5 + dx * 2.4); pupil.setAttribute('cy', -41.2 + dy * 1.2); };
    return g;
  }

  // ---------------------------------------------------------------- figures
  function figureBase(L, o) {
    const root = el('g', {}, L);
    const F = { root, x: 0, floor: 0, k: o.scale || 1, facing: o.facing ?? 1, lift: 0, seed: o.seed || 1, L };
    F.set = s => { Object.assign(F, s); const f = Math.abs(F.facing) < .04 ? .04 * Math.sign(F.facing || 1) : F.facing; root.setAttribute('transform', `translate(${F.x.toFixed(1)},${(F.floor + F.lift).toFixed(1)}) scale(${(f * F.k).toFixed(3)},${F.k})`); return F; };
    // automatic blink every ~3.4 s
    F.eyeOpen = 1;
    tick(t => { if (!F.head) return; const ph = (t + M.rand(1, F.seed) * 3) % 3.4; const b = ph < .14 ? Math.sin(ph / .14 * Math.PI) : 0; F.head.blink(F.eyeOpen * (1 - b)); });
    return F;
  }

  /** woman kneeling in profile (lights lamps, prays). Parts: torso (joint), armF/armB (chains, hand at .end), head */
  function woman(L, o = {}) {
    const F = figureBase(L, o), R = F.root;
    const skirt = o.skirt || C.red, blouse = o.blouse || C.green, veil = o.veil || C.orange, skin = o.skin || C.skin;
    // kneeling skirt mound
    shape(R, 'M-46,-112 C-78,-84 -112,-34 -124,0 L86,0 C94,-14 90,-36 70,-46 C50,-58 40,-84 38,-112 Z', skirt);
    line(R, 'M-118,-8 L84,-8', C.yellow, 7); dots(R, 'M-114,-8 L80,-8', C.red, 9, 1.8);
    dots(R, 'M-70,-60 L-20,-80 M-10,-40 L40,-60', C.yellow, 12, 2.2);
    shape(R, 'M-126,0 C-134,-6 -136,-16 -128,-18 L-112,-14 L-112,0 Z', skin, { w: 2.6 });
    const T = F.torso = joint(R, [0, -108]);
    F.armB = chain(T, [-4, -100], { L1: 54, L2: 52, w: 14, skin, bangle: C.green });
    shape(T, 'M-30,-112 C-48,-80 -52,-30 -46,4 L-20,4 C-26,-30 -24,-80 -14,-114 Z', veil, { w: 3 });
    shape(T, 'M-34,4 C-40,-30 -40,-80 -30,-112 Q0,-124 32,-110 C40,-80 38,-30 34,4 Z', blouse);
    dots(T, 'M-26,-100 Q4,-80 30,-100', C.yellow, 7, 2.2);
    F.head = head(T, [4, -110], 1.5, { skin, fem: true, veil });
    F.armF = chain(T, [12, -100], { L1: 54, L2: 52, w: 14, skin, bangle: C.green });
    F.set({});
    return F;
  }

  /** standing man who walks (Yama and others). o: {skin, dhoti, stole, crown, moustache, longHair}. Parts: legF/legB, torso, armF/armB, head */
  function man(L, o = {}) {
    const F = figureBase(L, o), R = F.root, skin = o.skin || C.skinM;
    F.hip = joint(R, [0, -180]);
    F.legB = chain(F.hip, [-8, 0], { L1: 88, L2: 86, w: 24, skin, hand: false, foot: true });
    F.legF = chain(F.hip, [8, 0], { L1: 88, L2: 86, w: 24, skin, hand: false, foot: true });
    shape(F.hip, 'M-46,-16 L50,-16 L58,84 L14,92 L2,52 L-12,92 L-54,84 Z', o.dhoti || C.red);
    line(F.hip, 'M-52,80 L-14,88 M16,88 L56,80', C.yellow, 7);
    const T = F.torso = joint(F.hip, [0, -12]);
    F.armB = chain(T, [-8, -136], { L1: 64, L2: 62, w: 21, skin, armlet: true, bangle: C.yellow });
    shape(T, 'M-40,4 C-48,-46 -50,-106 -38,-146 Q0,-162 40,-146 C54,-106 50,-46 44,4 Z', skin);
    line(T, 'M8,-104 Q30,-108 46,-98', INK, 2.4);
    shape(T, 'M-36,-144 L46,-28 L40,-12 L-44,-128 Z', o.stole || C.yellow, { w: 3 });
    shape(T, 'M-42,-6 L46,-6 L46,8 L-42,8 Z', C.yellow, { w: 3 });
    dots(T, 'M-22,-138 Q8,-104 36,-136', C.yellow, 7, 2.6);
    F.head = head(T, [6, -146], 1.9, { skin, crown: o.crown !== false, crownColor: o.crownColor, moustache: o.moustache, longHair: o.longHair, tilak: o.tilak, sclera: o.sclera });
    F.armF = chain(T, [18, -136], { L1: 64, L2: 62, w: 21, skin, armlet: true, bangle: C.yellow });
    F.walk = (phase, stride = 22) => {
      const s = Math.sin(phase * Math.PI * 2);
      const kneeF = -34 * Math.max(0, Math.sin(phase * Math.PI * 2 - 1.3)), kneeB = -34 * Math.max(0, Math.sin(phase * Math.PI * 2 + Math.PI - 1.3));
      F.legF.pose(stride * s, kneeF); F.legB.pose(-stride * s, kneeB);
      F.lift = -5 * Math.abs(Math.cos(phase * Math.PI * 2)) * F.k;
    };
    F.stand = () => { F.legF.pose(3, 0); F.legB.pose(-3, 0); F.lift = 0; };
    F.stand(); F.set({});
    return F;
  }

  // ---------------------------------------------------------------- props (drawn from the grip (0,0) along +y)
  const props = {
    taper(len = 58) { const g = el('g'); shape(g, `M-3,-6 L3,-6 L2.4,${len} L-2.4,${len} Z`, C.brown, { w: 2 }); return g; },
    mace() { const g = el('g'); shape(g, 'M-5,-120 L5,-120 L5,70 L-5,70 Z', C.yellow, { w: 2.6 }); line(g, 'M-5,-60 L5,-60 M-5,0 L5,0', C.red, 3); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; shape(g, `M${Math.cos(a) * 18},${-142 + Math.sin(a) * 18} L${Math.cos(a + .2) * 30},${-142 + Math.sin(a + .2) * 30} L${Math.cos(a + .4) * 18},${-142 + Math.sin(a + .4) * 18} Z`, C.yellow, { w: 2 }); } shape(g, 'M-22,-142 a22,22 0 1,0 44,0 a22,22 0 1,0 -44,0', C.yellow, { w: 3 }); el('circle', { cy: -142, r: 7, fill: C.red, stroke: INK, 'stroke-width': 1.6 }, g); return g; },
    noose() { const g = el('g'); const d = 'M0,0 C-8,30 -40,52 -36,90 C-32,124 30,124 34,90 C38,56 6,32 0,0'; line(g, d, INK, 9); line(g, d, '#d9a441', 4.5); line(g, d, '#8a5a2a', 1.4, { 'stroke-dasharray': '3 5' }); return g; },
  };
  /** put a prop in a chain's hand; upright keeps it vertical on screen (pass getRot = () => extra parent rotation) */
  function hold(A, prop, o = {}) {
    const g = el('g', {}, A.end); g.appendChild(prop);
    if (o.upright) tick(() => { const r = -((o.parentRot ? o.parentRot() : 0) + A.r1 + A.r2) + (o.rot || 0); g.setAttribute('transform', `rotate(${r.toFixed(2)})`); });
    else if (o.rot) g.setAttribute('transform', `rotate(${o.rot})`);
    return g;
  }

  // ---------------------------------------------------------------- light
  /** a flat Phad flame (yellow teardrop, red heart, ink line). returns {g, level} */
  function flame(L, x, y, s = 1, seed = 1) {
    const g = el('g', {}, L), inner = el('g', {}, g);
    shape(inner, 'M0,0 C-11,-5 -12,-22 0,-46 C12,-22 11,-5 0,0 Z', C.yellow, { w: 2.6 });
    shape(inner, 'M0,-3 C-5,-7 -6,-15 0,-26 C6,-15 5,-7 0,-3 Z', C.orange, { w: 1.4 });
    const H = { g, level: 1, x, y, s };
    tick(t => { if (H.follow) { const q = H.follow(); H.x = q.x; H.y = q.y; } const f = M.flicker(t, seed, 1); const lv = H.level; g.setAttribute('transform', `translate(${H.x},${H.y}) scale(${(H.s * lv * (0.94 + .06 * f)).toFixed(3)},${(H.s * lv * (0.88 + .14 * f)).toFixed(3)}) rotate(${(3 * M.noise(t * 2, seed)).toFixed(2)})`); g.setAttribute('opacity', lv > .02 ? 1 : 0); });
    return H;
  }
  /** clay diya with flat flame + warm glow. o: {x,y (base), s, lit, dir, r, op, glowLayer, seed} -> {light(k)} */
  function diya(L, o) {
    const s = o.s ?? 1, dir = o.dir ?? 1, g = el('g', { transform: `translate(${o.x},${o.y}) scale(${s * dir},${s})` }, L);
    const H = {};
    H.glow = PK.FX.glow(o.glowLayer || L, { x: o.x + 34 * s * dir, y: o.y - 34 * s, r: (o.r ?? 120) * s, op: o.op ?? .8, flicker: o.seed ?? 7 });
    shape(g, 'M-38,-10 Q-40,18 0,22 Q36,20 46,-8 L36,-14 L-30,-14 Q-40,-14 -38,-10 Z', C.clay);
    line(g, 'M-34,-4 Q0,4 40,-4', C.yellow, 4); dots(g, 'M-30,6 Q0,14 34,4', C.cream, 8, 1.8);
    shape(g, 'M-30,-14 Q0,-6 36,-14 L30,-18 L-24,-18 Z', '#5a2a12', { w: 2 });
    H.flame = flame(L, o.x + 40 * s * dir, o.y - 14 * s, .9 * s, o.seed ?? 7);
    H.light = k => { H.flame.level = k; H.glow.level = k; };
    H.wick = [o.x + 40 * s * dir, o.y - 16 * s];
    H.light(o.lit === false ? 0 : 1);
    return H;
  }

  // ---------------------------------------------------------------- sets
  const S = {};
  /** flat 8-point star, twinkles */
  S.star = (L, x, y, r, seed) => { const g = el('g', { transform: `translate(${x},${y})` }, L); let d = ''; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, rr = i % 2 ? r * .42 : r; d += (i ? 'L' : 'M') + (Math.cos(a) * rr).toFixed(1) + ',' + (Math.sin(a) * rr).toFixed(1); } shape(g, d + 'Z', C.yellow, { w: 1.6 }); tick(t => g.setAttribute('opacity', (.6 + .4 * Math.sin(t * 2 + seed)).toFixed(2))); return g; };
  S.sky = (L, o) => { el('rect', { x: o.x0 ?? -200, y: o.y0 ?? -200, width: (o.x1 ?? 920) - (o.x0 ?? -200), height: (o.y1 ?? 1000) - (o.y0 ?? -200), fill: C.indigo }, L); for (let i = 0; i < (o.n ?? 26); i++) S.star(L, (o.x0 ?? 0) + 40 + M.rand(i, 3) * ((o.x1 ?? 720) - (o.x0 ?? 0) - 80), (o.ys ?? 80) + M.rand(i, 5) * ((o.ye ?? 520) - (o.ys ?? 80)), 5 + M.rand(i, 8) * 5, i); if (o.moon) { const m = el('g', { transform: `translate(${o.moon.x},${o.moon.y})` }, L); shape(m, `M0,${-o.moon.r} A${o.moon.r},${o.moon.r} 0 1,0 0,${o.moon.r} A${o.moon.r * .72},${o.moon.r} 0 1,1 0,${-o.moon.r} Z`, C.cream, { w: 2.4 }); } };
  /** cusped Rajput arch path (opening) */
  const arch = (x, floor, w, h) => { const top = floor - h, sp = top + w * .55; return `M${x - w / 2},${floor} L${x - w / 2},${sp} C${x - w / 2},${top + w * .2} ${x - w * .2},${top + 12} ${x},${top} C${x + w * .2},${top + 12} ${x + w / 2},${top + w * .2} ${x + w / 2},${sp} L${x + w / 2},${floor} Z`; };
  S.arch = arch;
  /** painted wall + red band with triangles. o: {x0,x1,y0,y1,band, color} */
  S.wall = (L, o) => {
    el('rect', { x: o.x0 ?? -200, y: o.y0 ?? -200, width: (o.x1 ?? 920) - (o.x0 ?? -200), height: (o.y1 ?? 1000) - (o.y0 ?? -200), fill: o.color || C.wall, filter: 'url(#pk-mottle)' }, L);
    for (let i = 0; i < (o.sprigs || 0); i++) { const sx = (o.sx0 ?? 60) + M.rand(i, 21) * ((o.sx1 ?? 660) - (o.sx0 ?? 60)), sy = (o.sy0 ?? 100) + M.rand(i, 22) * ((o.sy1 ?? 800) - (o.sy0 ?? 100)); const g = el('g', { transform: `translate(${sx.toFixed(0)},${sy.toFixed(0)}) rotate(${(M.rand(i, 23) * 40 - 20).toFixed(0)})` }, L); line(g, 'M0,14 Q-2,0 0,-12', C.greenDk, 2.4); shape(g, 'M0,2 C8,-2 12,4 10,8 C4,8 1,6 0,2 Z', C.green, { w: 1.4 }); [[0, -16, C.red], [-8, -8, C.orange], [8, -8, C.red]].forEach(([a, b, c]) => el('circle', { cx: a, cy: b, r: 4.2, fill: c, stroke: INK, 'stroke-width': 1.3 }, g)); }
    if (o.band != null) { const y = o.band; el('rect', { x: o.x0 ?? -200, y: y - 26, width: (o.x1 ?? 920) - (o.x0 ?? -200), height: 52, fill: C.red, stroke: INK, 'stroke-width': 2.4 }, L); for (let x = (o.x0 ?? -200) + 10; x < (o.x1 ?? 920); x += 44) shape(L, `M${x},${y + 14} l16,-26 l16,26 Z`, C.yellow, { w: 2 }); line(L, `M${o.x0 ?? -200},${y + 34} L${o.x1 ?? 920},${y + 34}`, C.green, 8); }
  };
  /** door: frame, glowing inside, leaves. o: {x, floor, w, h, glow} -> {glow} */
  S.door = (L, o) => {
    const { x, floor, w, h } = o;
    shape(L, arch(x, floor, w + 44, h + 30), C.red, { w: 3 });
    dots(L, arch(x, floor, w + 22, h + 15).replace(/ Z$/, ''), C.yellow, 10, 2.6);
    shape(L, arch(x, floor, w, h), '#ffcf6a', { w: 3 });
    el('path', { d: arch(x, floor, w * .6, h * .7), fill: '#ffe9a8', opacity: .8 }, L);
    shape(L, `M${x - w / 2},${floor} L${x - w / 2},${floor - h * .62} L${x - w / 2 + w * .18},${floor - h * .6} L${x - w / 2 + w * .18},${floor} Z`, C.brown, { w: 2.6 });
    shape(L, `M${x + w / 2},${floor} L${x + w / 2},${floor - h * .62} L${x + w / 2 - w * .18},${floor - h * .6} L${x + w / 2 - w * .18},${floor} Z`, C.brown, { w: 2.6 });
    return { glow: PK.FX.glow(L, { x, y: floor - h * .45, r: Math.max(w, h) * .8, kind: 'soft', op: o.glow ?? .5, flicker: false }) };
  };
  /** small niche with a lit lamp */
  S.niche = (L, x, y, s = 1) => { shape(L, arch(x, y, 54 * s, 80 * s), '#5a2a12', { w: 2.6 }); return diya(L, { x: x - 8 * s, y: y - 8 * s, s: .42 * s, r: 160, op: .55, seed: x }); };
  /** Phad house: block with domes, arched door, windows. o: {x, floor, w, h, doorX} */
  S.house = (L, o) => {
    const { x, floor, w, h } = o, x0 = x - w / 2, top = floor - h;
    for (const dx of [-w * .32, w * .32]) { const cx = x + dx; shape(L, `M${cx - 50},${top} L${cx - 50},${top - 70} L${cx + 50},${top - 70} L${cx + 50},${top} Z`, C.wall); shape(L, `M${cx - 62},${top - 70} C${cx - 60},${top - 150} ${cx + 60},${top - 150} ${cx + 62},${top - 70} Z`, C.cream); line(L, `M${cx},${top - 150} L${cx},${top - 176}`, INK, 3); el('circle', { cx, cy: top - 180, r: 6, fill: C.yellow, stroke: INK, 'stroke-width': 1.6 }, L); for (const ax of [-28, 0, 28]) shape(L, arch(cx + ax, top - 8, 18, 46), '#5a2a12', { w: 2 }); }
    shape(L, `M${x0},${floor} L${x0},${top} L${x0 + w},${top} L${x0 + w},${floor} Z`, C.wall);
    el('rect', { x: x0, y: top, width: w, height: h, fill: '#000', opacity: .0 }, L);
    shape(L, `M${x0 - 14},${top} L${x0 + w + 14},${top} L${x0 + w + 8},${top + 30} L${x0 - 8},${top + 30} Z`, C.red, { w: 3 });
    for (let xx = x0; xx < x0 + w; xx += 36) shape(L, `M${xx + 6},${top + 26} l12,-20 l12,20 Z`, C.yellow, { w: 1.6 });
    line(L, `M${x0},${top + 44} L${x0 + w},${top + 44}`, C.green, 7);
    const H = S.door(L, { x: o.doorX ?? x, floor, w: o.doorW ?? 140, h: o.doorH ?? 250 });
    for (const wx of o.windows ?? []) { shape(L, arch(wx, top + 230, 70, 110), C.red, { w: 2.6 }); shape(L, arch(wx, top + 220, 50, 90), '#ffcf6a', { w: 2.4 }); line(L, `M${wx},${top + 220} L${wx},${top + 130} M${wx - 25},${top + 176} L${wx + 25},${top + 176}`, C.brown, 4); PK.FX.glow(L, { x: wx, y: top + 175, r: 70, kind: 'soft', op: .45, flicker: false }); }
    return H;
  };
  /** ground: dark earth band with little flowers */
  S.ground = (L, o) => { el('rect', { x: o.x0 ?? -200, y: o.y, width: (o.x1 ?? 920) - (o.x0 ?? -200), height: 600, fill: o.color || '#5a3418' }, L); line(L, `M${o.x0 ?? -200},${o.y} L${o.x1 ?? 920},${o.y}`, INK, 3); for (let i = 0; i < (o.n ?? 16); i++) { const x = (o.x0 ?? -100) + 60 + M.rand(i, 11) * ((o.x1 ?? 820) - (o.x0 ?? -100) - 120), y = o.y + 30 + M.rand(i, 12) * 160; el('circle', { cx: x, cy: y, r: 3.4, fill: i % 2 ? C.yellow : C.green, stroke: INK, 'stroke-width': 1 }, L); } };
  S.step = (L, x, floor, w, h = 26) => shape(L, `M${x - w / 2},${floor} L${x - w / 2},${floor - h} L${x + w / 2},${floor - h} L${x + w / 2},${floor} Z`, '#a5652e', { w: 3 });
  S.rangoli = (L, x, y, r) => { const g = el('g', { transform: `translate(${x},${y}) scale(1,.32)` }, L); [[r, C.red], [r * .78, C.yellow], [r * .55, C.green], [r * .32, C.orange]].forEach(([rr, c]) => el('circle', { r: rr, fill: c, stroke: INK, 'stroke-width': 2.4 }, g)); for (let i = 0; i < 12; i++) el('ellipse', { cx: 0, cy: -r * .9, rx: r * .08, ry: r * .1, fill: C.cream, stroke: INK, 'stroke-width': 1.6, transform: `rotate(${i * 30})` }, g); };
  S.tulsi = (L, x, floor, s = 1) => { const g = el('g', { transform: `translate(${x},${floor}) scale(${s})` }, L); for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * .3; shape(g, `M0,-100 Q${Math.cos(a) * 30},${-100 + Math.sin(a) * 40} ${Math.cos(a) * 60},${-100 + Math.sin(a) * 70} Q${Math.cos(a) * 30 + 10},${-100 + Math.sin(a) * 30} 0,-100 Z`, C.green, { w: 2 }); } shape(g, 'M-44,0 L-50,-100 L50,-100 L44,0 Z', C.red); for (let i = 0; i < 4; i++) shape(g, `M${-36 + i * 20},-30 l10,-30 l10,30 Z`, C.yellow, { w: 1.6 }); };

  // ---------------------------------------------------------------- the scroll frame (fixed, on top of the shot)
  /** call last in build: a depth-0 layer = the scroll window, frame and caption band. win = [x,y,w,h] */
  function frame(sh, o = {}) {
    const F = sh.layer(0), [x, y, w, h] = o.win || [30, 40, 660, 1000], H = sh.H, W = sh.W, defs = PK.activeFilm.defs;
    if (!document.getElementById('ph-lampvig')) { const g = el('radialGradient', { id: 'ph-lampvig', cx: .45, cy: .58, r: .7 }, defs); el('stop', { offset: 0, 'stop-color': '#000', 'stop-opacity': 0 }, g); el('stop', { offset: .6, 'stop-color': '#000', 'stop-opacity': .08 }, g); el('stop', { offset: 1, 'stop-color': '#0a0503', 'stop-opacity': .8 }, g); }
    el('rect', { x, y, width: w, height: h, fill: 'url(#ph-lampvig)', opacity: o.dark ?? 1 }, F);
    el('path', { d: `M-10,-10 H${W + 10} V${H + 10} H-10 Z M${x},${y} V${y + h} H${x + w} V${y} Z`, fill: '#120a06', 'fill-rule': 'evenodd' }, F);
    // caption band
    el('rect', { x, y: y + h + 14, width: w, height: H - (y + h) - 54, fill: C.red, filter: 'url(#pk-mottle)' }, F);
    for (let xx = x + 16; xx < x + w - 30; xx += 52) shape(F, `M${xx},${y + h + 52} l18,-26 l18,26 Z`, C.yellow, { w: 2 });
    const fr = (fx, fy, fw, fh) => { el('rect', { x: fx, y: fy, width: fw, height: fh, fill: 'none', stroke: C.red, 'stroke-width': 14 }, F); el('rect', { x: fx, y: fy, width: fw, height: fh, fill: 'none', stroke: C.yellow, 'stroke-width': 4, 'stroke-dasharray': '9 7' }, F); el('rect', { x: fx - 9, y: fy - 9, width: fw + 18, height: fh + 18, fill: 'none', stroke: INK, 'stroke-width': 2.4 }, F); };
    fr(x, y, w, h); fr(x, y + h + 14, w, H - (y + h) - 54);
    return F;
  }

  // captions in the Phad look (Yatra One, cream with gold keywords, on the red band)
  const css = document.createElement('style');
  css.textContent = `.pk-cap{font-family:'Yatra One',Georgia,serif!important;font-variant:normal!important;letter-spacing:.02em!important;color:#fbe7b5!important;text-shadow:0 2px 0 #5a0e08,0 0 12px #000a!important}
    .pk-cap b{color:#ffd25a!important;text-shadow:0 2px 0 #5a0e08,0 0 12px #000a!important}`;
  document.head.appendChild(css);

  window.PH = { C, INK, shape, line, dots, limb, joint, chain, head, woman, man, props, hold, flame, diya, S, frame };
})();
