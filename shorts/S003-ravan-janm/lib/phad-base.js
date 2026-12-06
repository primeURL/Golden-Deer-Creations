/* phad-katha base: palette, drawing primitives, joints + 2-bone IK, the Phad head, light (flame, diya),
   the scroll frame with caption band, and PH.Film (short 9:16 or long 16:9).
   Load after lib/core.js, lib/puppets.js, lib/sets.js. Everything lives on window.PH. */
(function (G) {
  'use strict';
  const { el, M } = G.PK;
  const INK = '#1a1210';
  /** the Phad palette: a few strong flat colours, nothing shaded */
  const C = {
    ink: INK, red: '#c8281e', redDk: '#8e1a12', yellow: '#f2b62a', gold: '#e9a91c', ochre: '#f0c768', ochreDk: '#d9a441',
    orange: '#e8771e', saffron: '#f08a24', green: '#3f7d3a', greenDk: '#2a5a28', leaf: '#4f8f3a', blue: '#2c5fa8', blueLt: '#5d8fd0',
    sky: '#9cc3d9', water: '#2f6fb0', waterLt: '#6aa3d8', cream: '#fbf1dc', white: '#f7f0de', wall: '#f3dca0', pink: '#e07ba6',
    skin: '#efab5e', skinM: '#e59a52', skinDk: '#c9783c', brown: '#7a3e18', brownLt: '#a5652e', clay: '#b5532a', earth: '#5a3418',
    stone: '#b9a98a', grey: '#8d8a84', indigo: '#1d2450', night: '#141a38', purple: '#6b3a7a',
    // character skins
    ram: '#2c5fa8', krishna: '#2c5fa8', yama: '#3f5a46', ravan: '#2f4a3a', demon: '#4a3a5e', hanuman: '#d8571c', vanara: '#9a5a2a', bear: '#4a3a2e',
  };
  const tick = fn => { const F = G.PK.activeFilm; if (F) F.tickNow(fn); return fn; };

  // ---------------------------------------------------------------- primitives
  /** filled shape with the one ink outline (screen-constant width) */
  const shape = (p, d, fill, o = {}) => el('path', { d, fill, stroke: o.stroke || INK, 'stroke-width': o.w ?? 3.6, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', 'vector-effect': 'non-scaling-stroke', opacity: o.op, 'fill-rule': o.rule }, p);
  const line = (p, d, c = INK, w = 2.4, o = {}) => el('path', Object.assign({ d, fill: 'none', stroke: c, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, o), p);
  /** a row of round dots along a path (the Phad dotted border) */
  const dots = (p, d, c, gap, r) => el('path', { d, fill: 'none', stroke: c, 'stroke-width': r * 2, 'stroke-linecap': 'round', 'stroke-dasharray': `0 ${gap}` }, p);
  const circle = (p, cx, cy, r, fill, o = {}) => el('circle', { cx, cy, r, fill, stroke: o.stroke ?? INK, 'stroke-width': o.w ?? 2, 'vector-effect': 'non-scaling-stroke', opacity: o.op }, p);
  /** thick limb = ink stroke under a colour stroke */
  function limb(p, pts, fill, w) {
    const d = 'M' + pts.map(q => q.join(',')).join(' L');
    el('path', { d, fill: 'none', stroke: INK, 'stroke-width': w + 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, p);
    el('path', { d, fill: 'none', stroke: fill, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, p);
  }
  const g = (p, attrs) => el('g', attrs || {}, p);
  /** part-local point -> layer coords (call it in a ticker created after the figure) */
  function toLayer(node, pt, L) { const svg = node.ownerSVGElement; let q = svg.createSVGPoint(); q.x = pt[0]; q.y = pt[1]; return q.matrixTransform(node.getCTM()).matrixTransform(L.getCTM().inverse()); }
  /** a regular star / sun-ray polygon path */
  function starPath(n, r0, r1, rot = 0) { let d = ''; for (let i = 0; i < n * 2; i++) { const a = rot + i / (n * 2) * Math.PI * 2, r = i % 2 ? r1 : r0; d += (i ? 'L' : 'M') + (Math.cos(a) * r).toFixed(1) + ',' + (Math.sin(a) * r).toFixed(1); } return d + 'Z'; }
  /** cusped Rajput arch (an opening). x = centre, floor = bottom */
  function arch(x, floor, w, h) { const top = floor - h, sp = top + w * .55; return `M${x - w / 2},${floor} L${x - w / 2},${sp} C${x - w / 2},${top + w * .2} ${x - w * .2},${top + 12} ${x},${top} C${x + w * .2},${top + 12} ${x + w / 2},${top + w * .2} ${x + w / 2},${sp} L${x + w / 2},${floor} Z`; }

  // ---------------------------------------------------------------- joints and IK
  /** pivot group; j.rot(deg) = SVG rotation (clockwise) about the pivot */
  function joint(parent, at) {
    const j = el('g', { transform: `translate(${at[0]},${at[1]})` }, parent);
    j.at = at; j.r = 0; j.sx = 1;
    j.rot = r => { j.r = r; j.setAttribute('transform', `translate(${at[0]},${at[1]}) rotate(${r.toFixed(2)})${j.sx !== 1 ? ` scale(${j.sx},1)` : ''}`); return j; };
    return j;
  }
  /** a two-bone arm or leg hanging down (+y) from `at`.
      o: {L1, L2, w, skin, upper, lower (sleeve colours), hand (false = none), foot, bangle, armlet}
      A.pose(a1, a2): degrees, + = forward (toward the face); a2 is the elbow/knee relative to the upper bone.
      A.reach([x,y], {layer, ext, bend}): IK so the hand (plus `ext` along the forearm, e.g. a held stick) touches the point. */
  function chain(parent, at, o) {
    const L1 = o.L1, L2 = o.L2, w = o.w, skin = o.skin;
    const up = joint(parent, at); limb(up, [[0, 0], [0, L1]], o.upper || skin, w);
    if (o.armlet) { line(up, `M${-w * .55},${L1 * .28} L${w * .55},${L1 * .28}`, C.yellow, 4); dots(up, `M${-w * .45},${L1 * .28 + 6} L${w * .45},${L1 * .28 + 6}`, C.red, 5, 1.4); }
    const lo = joint(up, [0, L1]); limb(lo, [[0, 0], [0, L2]], o.lower || skin, w * .92);
    const end = joint(lo, [0, L2]);
    const A = { up, lo, end, L1, L2, r1: 0, r2: 0, w };
    if (o.hand !== false) {
      const hs = {};
      hs.fist = g(end); circle(hs.fist, 0, 0, w * .62, skin, { w: 2.4 });
      hs.open = g(end); shape(hs.open, `M${-w * .5},${-w * .3} L${w * .5},${-w * .3} C${w * .7},${w * .5} ${w * .5},${w * 1.5} ${w * .05},${w * 1.7} C${-w * .4},${w * 1.5} ${-w * .6},${w * .6} ${-w * .5},${-w * .3} Z M${w * .45},${w * .1} C${w * 1},${w * .1} ${w * 1.1},${w * .5} ${w * .7},${w * .7} Z`, skin, { w: 2.2 });
      hs.point = g(end); circle(hs.point, 0, 0, w * .6, skin, { w: 2.4 }); shape(hs.point, `M${w * .2},${w * .2} L${w * .45},${w * 1.9} L${w * .05},${w * 1.95} L${-w * .2},${w * .4} Z`, skin, { w: 2 });
      line(end, `M${-w * .5},${-w * .5} L${w * .5},${-w * .5}`, o.bangle || C.red, 3.6);
      A.grip = k => { for (const n in hs) hs[n].style.display = n === k ? '' : 'none'; A._grip = k; return A; };
      A.grip(o.grip || 'fist');
    }
    if (o.foot) { end.foot = joint(end, [0, 0]); shape(end.foot, `M${-w * .55},${-w * .3} L${w * .5},${-w * .3} C${w * 1.3},${-w * .1} ${w * 1.9},${w * .25} ${w * 1.7},${w * .55} L${-w * .6},${w * .55} Z`, skin, { w: 2.6 }); line(end.foot, `M${-w * .5},${-w * .1} L${w * .45},${-w * .1}`, o.anklet || C.yellow, 3); A.footFlat = true; }
    A.raw = (r1, r2) => { A.r1 = r1; A.r2 = r2; up.rot(r1); lo.rot(r2); if (end.foot) end.foot.rot(A.footFlat ? -(r1 + r2) : 0); return A; };
    A.pose = (a1, a2) => A.raw(-a1, -a2);
    A.reach = (T, ro = {}) => {
      const Lr = ro.layer || A.layer, svg = parent.ownerSVGElement;
      let p = svg.createSVGPoint(); p.x = T[0]; p.y = T[1];
      p = p.matrixTransform(Lr.getCTM()).matrixTransform(parent.getCTM().inverse());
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

  // ---------------------------------------------------------------- the Phad head (profile, facing +x)
  /** at = neck base. o: {skin, fem, veil, veilBorder, crown (true|tiers), crownColor, turban, turbanColor, jata, bun, longHair, hairColor,
        beard ('black'|'white'|colour), moustache ('curl'|'thin'), tilak (true|colour), sclera, kind ('human'|'monkey'|'demon'|'bear'),
        fangs, horns, halo, nose ('ring'), muzzle (monkey face colour)}
      returns g with g.blink(open 0..1), g.look(dx,dy), g.expr('calm'|'angry'|'sad'|'joy'|'fear'), g.mouth(0..1) */
  function head(parent, at, k, o) {
    const root = g(parent, { transform: `translate(${at[0]},${at[1]}) scale(${k})` });
    const H = g(root); // nod group (rotates about the neck)
    root.nod = deg => H.setAttribute('transform', `rotate(${deg.toFixed(2)},0,-10)`);
    const fem = o.fem, kind = o.kind || 'human', hairC = o.hairColor || INK;
    if (o.halo) { circle(H, 2, -52, 66, o.halo === true ? C.yellow : o.halo, { w: 3 }); dots(H, 'M2,-112 a60,60 0 1,0 .1,0', C.red, 9, 2.4); }
    if (o.longHair) shape(H, 'M-14,-60 C-28,-52 -32,-28 -30,-6 C-29,6 -26,14 -20,20 C-16,22 -10,18 -9,10 C-11,-2 -12,-10 -10,-16 Z', hairC);
    if (o.jata) { shape(H, 'M-10,-60 C-30,-58 -40,-30 -36,10 C-34,30 -30,46 -24,62 L-8,60 C-14,34 -14,10 -8,-20 Z', hairC); }
    let face;
    if (kind === 'monkey') face = 'M-12,-15 C-26,-24 -28,-56 -12,-66 C2,-72 16,-66 18,-56 L24,-50 C36,-46 40,-38 38,-30 C36,-22 30,-16 22,-14 C24,-10 20,-6 14,-6 C6,-6 0,-10 -2,-15 Z';
    else if (kind === 'bear') face = 'M-14,-15 C-30,-26 -30,-58 -12,-68 C2,-74 18,-66 20,-56 L34,-44 C42,-40 42,-30 34,-26 L22,-18 C20,-10 12,-8 4,-10 Z';
    else face = fem
      ? 'M-12,-16 C-24,-24 -26,-52 -12,-62 C-2,-68 14,-66 19,-54 C21,-50 21,-46 20,-43 L27,-31 Q28.4,-28 23,-27.6 Q24.2,-25.4 23.6,-24 L21.6,-22.8 Q23.4,-21.6 22,-19.8 C22,-16 19,-13 14,-12.6 C8,-12 2,-14 -2,-16 Z'
      : 'M-12,-15 C-26,-24 -27,-54 -12,-64 C0,-70 16,-66 20,-54 C21.4,-50 21.6,-47 21,-46 L29.4,-32 Q30,-28.4 24,-28.4 Q25,-26 24.6,-25.4 L22.6,-24 Q24.4,-22.6 23,-20.6 C24,-16 21,-11 15,-10.6 C8,-10 2,-13 -2,-15 Z';
    shape(H, 'M-8,8 L-7.4,-18 L8.6,-18 L10.6,8 Z', o.skin, { w: 3 });
    if (kind === 'monkey') shape(H, 'M-16,-30 C-24,-46 -20,-66 -4,-70 C10,-72 18,-62 18,-56 C26,-52 30,-48 28,-42 L-6,-40 Z', o.skin, { w: 3 });
    shape(H, face, kind === 'monkey' || kind === 'bear' ? (o.muzzle || o.skin) : o.skin, { w: 3.4 });
    if (kind === 'monkey') { shape(H, 'M-18,-40 C-26,-56 -16,-72 0,-72 C10,-72 16,-66 18,-58 C8,-60 -4,-56 -10,-42 Z', o.skin, { w: 2.4 }); line(H, 'M24,-24 Q30,-22 34,-26', INK, 2); el('circle', { cx: 32, cy: -38, r: 1.6, fill: INK }, H); }
    if (kind === 'bear') { el('circle', { cx: 36, cy: -38, r: 3, fill: INK }, H); line(H, 'M24,-26 Q30,-24 34,-28', INK, 2); shape(H, 'M-10,-62 C-14,-76 -4,-80 2,-70 Z', o.skin, { w: 2.4 }); }
    // hair cap (humans and demons)
    if (kind === 'human' || kind === 'demon') shape(H, fem ? 'M18.4,-55 C14,-66 -4,-70 -16,-62 C-26,-54 -27,-34 -20,-20 L-12,-17 C-16,-28 -14,-38 -8,-44 C0,-50 10,-52 18.4,-55 Z'
      : 'M20,-54 C12,-64 -6,-66 -16,-58 C-24,-50 -25,-34 -20,-22 L-12,-18 C-15,-28 -13,-40 -6,-46 C2,-52 12,-53 20,-54 Z', hairC, { w: 2 });
    if (kind === 'demon' && !o.crown) shape(H, 'M20,-54 C16,-70 0,-82 -20,-74 C-36,-66 -40,-44 -34,-22 L-22,-24 C-30,-40 -26,-56 -14,-60 Z', hairC, { w: 2 });
    // eye: long almond with kohl running to the ear
    const eye = g(H), ex = kind === 'monkey' ? 6 : 0, ey = kind === 'monkey' ? -2 : 0;
    eye.setAttribute('transform', `translate(${ex},${ey})`);
    const eyeIn = g(eye);
    el('path', { d: 'M3,-40 Q12,-47 20,-41 Q12,-36 3,-40 Z', fill: o.sclera || (kind === 'demon' ? '#f3c9a0' : '#fbf1dc'), stroke: INK, 'stroke-width': 1.5 }, eyeIn);
    const pupil = el('circle', { cx: 13.5, cy: -41.2, r: 2.6, fill: kind === 'demon' ? '#8e1a12' : INK }, eyeIn);
    if (kind === 'demon') el('circle', { cx: 13.5, cy: -41.2, r: 1.1, fill: INK }, eyeIn);
    line(eyeIn, 'M3,-40 L-6,-38', INK, 1.6);
    const lid = el('path', { d: 'M3,-40 Q12,-47 20,-41', fill: 'none', stroke: INK, 'stroke-width': 1.8, opacity: 0 }, eye);
    const brow = line(H, 'M2,-47 Q12,-52.5 21,-47 Q22.6,-45 22,-43', INK, 2);
    if (kind === 'demon') line(H, 'M2,-48 Q12,-55 22,-49', INK, 3.4);
    // mouth / lips
    const lips = el('path', { d: fem ? 'M20.4,-22.8 Q23.6,-25.2 24,-23.6 Q23.4,-22.6 23.6,-21.8 Q22.6,-19.8 20.4,-22 Z' : 'M21.4,-24.6 Q24.6,-26.4 24.8,-25 Q24,-23.8 24,-22.8 Q23,-21 21.4,-23 Z', fill: '#b5332c' }, H);
    if (kind === 'monkey' || kind === 'bear') lips.style.display = 'none';
    const mouthO = el('ellipse', { cx: kind === 'monkey' ? 26 : 22.6, cy: kind === 'monkey' ? -18 : -23, rx: 2.2, ry: 0, fill: '#5a0e08' }, H);
    // ear ornament
    if (kind !== 'monkey' && kind !== 'bear') { circle(H, -3, -30, 5.4, C.yellow, { w: 1.4 }); el('circle', { cx: -3, cy: -30, r: 2.2, fill: C.red }, H); }
    else { shape(H, 'M-10,-44 C-20,-48 -22,-34 -12,-32 Z', o.skin, { w: 2 }); }
    if (o.moustache === 'curl' || (kind === 'demon' && o.moustache !== false)) shape(H, 'M24.6,-27.4 C19,-24 11,-24.6 4,-31 C1,-34 -2,-33 -1,-30 C4,-21 16,-20.4 24.6,-24 Z', INK, { w: 1 });
    else if (o.moustache === 'thin') line(H, 'M24,-26 Q16,-24 9,-28', INK, 2);
    if (o.fangs || kind === 'demon') { shape(H, 'M20,-22 L21,-16 L23,-22 Z', '#fbf1dc', { w: 1 }); }
    if (o.horns) { shape(H, 'M-2,-64 C-6,-80 -2,-92 8,-98 C4,-86 6,-76 8,-66 Z', C.cream, { w: 2 }); }
    if (fem) {
      el('circle', { cx: 19.4, cy: -48.6, r: 1.8, fill: C.red }, H);
      if (o.nose !== false) circle(H, 22.4, -27, 3.8, 'none', { stroke: C.yellow, w: 1.3 });
      if (o.veil !== false) {
        shape(H, 'M20.4,-56 C18,-70 0,-77 -16,-71 C-33,-63 -37,-40 -35,-18 C-34,-4 -30,10 -26,24 L-12,24 C-17,8 -19.6,-6 -20,-20 C-22,-34 -18,-48 -6,-56 C4,-61 14,-60 20.4,-56 Z', o.veil || C.orange, { w: 3 });
        dots(H, 'M18,-59.4 C12,-63.6 2,-64.6 -8,-59.4 C-20,-51 -24.6,-36 -23.6,-20 C-23,-6 -20.6,8 -16.4,22', o.veilBorder || C.yellow, 4, 1.1);
      } else if (o.bun !== false) { shape(H, 'M-14,-60 C-30,-62 -34,-44 -24,-36 C-16,-32 -10,-40 -12,-50 Z', hairC, { w: 2 }); }
      if (o.crown) { shape(H, 'M-8,-66 L-4,-80 L2,-70 L8,-84 L13,-70 L19,-78 L19,-60 C10,-64 0,-66 -8,-66 Z', o.crownColor || C.yellow, { w: 2.2 }); }
    }
    if (o.crown && !fem) {
      const tiers = o.crown === true ? 4 : o.crown, cc = o.crownColor || C.yellow;
      for (let i = 0; i < tiers; i++) { const w0 = 36 - i * (25 / tiers), w1 = w0 - 5, yb = -60 - i * 10, yt = yb - 10; shape(H, `M${1 - w0 / 2},${yb} L${1 + w0 / 2},${yb} L${1 + w1 / 2},${yt} L${1 - w1 / 2},${yt} Z`, cc, { w: 2.6 }); el('circle', { cx: 1, cy: yb - 5, r: 2, fill: C.red }, H); }
      const top = -60 - tiers * 10;
      shape(H, `M-3,${top} L1,${top - 18} L5,${top} Z`, cc, { w: 2.4 });
      circle(H, 1, top - 20, 3.4, C.red, { w: 1.2 });
      shape(H, 'M-17,-60 L19,-60 L20,-54 L-16,-54 Z', cc, { w: 2.4 });
      if (o.plume) shape(H, `M-4,${top + 6} C-24,${top - 10} -40,${top - 4} -46,${top + 14} C-34,${top + 4} -20,${top + 6} -6,${top + 14} Z`, o.plume === true ? C.green : o.plume, { w: 2 });
    }
    if (o.turban) { shape(H, 'M-19,-54 C-24,-70 -12,-81 4,-81 C19,-81 27,-70 22,-52 C10,-58 -6,-58 -19,-54 Z', o.turban === true ? C.orange : o.turban, { w: 2.6 }); line(H, 'M-18,-62 Q2,-70 23,-60 M-16,-70 Q4,-77 21,-69', INK, 1.2); if (o.turbanJewel !== false) circle(H, 20, -64, 3, C.red, { w: 1 }); }
    if (o.jata) { shape(H, 'M-14,-58 C-20,-76 -8,-96 6,-94 C18,-92 22,-76 14,-60 C6,-64 -4,-63 -14,-58 Z', hairC, { w: 2.4 }); line(H, 'M-8,-66 Q4,-74 12,-66 M-6,-78 Q4,-86 12,-78', '#5a4636', 1.4); if (o.rudraksha !== false) dots(H, 'M-12,-62 Q2,-68 16,-62', C.brown, 5, 1.8); }
    if (o.beard) { const bc = o.beard === true || o.beard === 'black' ? INK : o.beard === 'white' ? '#f3ecdc' : o.beard; shape(H, 'M24,-22 C27,-12 25,6 15,24 C9,32 -1,30 -5,18 C-7,6 -5,-8 -1,-14 C7,-12 15,-12 21,-17 Z', bc, { w: 2.4 }); if (bc !== INK) line(H, 'M16,-10 Q18,4 10,20 M8,-10 Q8,6 2,20', '#9a917c', .9); }
    if (o.tilak && !o.turban && !(o.crown && !fem)) line(H, 'M19.6,-58 L19.8,-49', o.tilak === true ? C.red : o.tilak, 2.2);
    if (o.tilak && o.crown && !fem) line(H, 'M19.6,-58 L19.8,-49', o.tilak === true ? '#fbf1dc' : o.tilak, 2.2);
    // live controls
    let lastOpen = 1;
    root.blink = kOpen => { kOpen = M.clamp(kOpen, .06, 1); lastOpen = kOpen; eyeIn.setAttribute('transform', `translate(0,-41) scale(1,${kOpen.toFixed(3)}) translate(0,41)`); lid.setAttribute('opacity', kOpen < .3 ? 1 : 0); };
    root.look = (dx, dy) => { pupil.setAttribute('cx', (13.5 + dx * 2.4).toFixed(2)); pupil.setAttribute('cy', (-41.2 + dy * 1.2).toFixed(2)); };
    const BROWS = { calm: 'rotate(0)', angry: 'rotate(12,12,-49)', sad: 'rotate(-10,12,-49) translate(0,-1)', joy: 'translate(0,-1.6)', fear: 'translate(0,-3) rotate(-6,12,-49)' };
    root.expr = name => { brow.setAttribute('transform', BROWS[name] || ''); return root; };
    root.mouth = k => mouthO.setAttribute('ry', (k * 2.2).toFixed(2));
    root.H = H;
    return root;
  }

  // ---------------------------------------------------------------- light
  /** flat Phad flame: yellow teardrop, orange heart, ink line. -> {g, level, x, y, s, follow?()} */
  function flame(L, x, y, s = 1, seed = 1) {
    const fg = g(L), inner = g(fg);
    shape(inner, 'M0,0 C-11,-5 -12,-22 0,-46 C12,-22 11,-5 0,0 Z', C.yellow, { w: 2.6 });
    shape(inner, 'M0,-3 C-5,-7 -6,-15 0,-26 C6,-15 5,-7 0,-3 Z', C.orange, { w: 1.4 });
    const F = { g: fg, level: 1, x, y, s };
    tick(t => { if (F.follow) { const q = F.follow(); F.x = q.x; F.y = q.y; } const f = M.flicker(t, seed, 1), lv = F.level; fg.setAttribute('transform', `translate(${F.x.toFixed(1)},${F.y.toFixed(1)}) scale(${(F.s * lv * (0.94 + .06 * f)).toFixed(3)},${(F.s * lv * (0.88 + .14 * f)).toFixed(3)}) rotate(${(3 * M.noise(t * 2, seed)).toFixed(2)})`); fg.style.display = lv > .02 ? '' : 'none'; });
    return F;
  }
  /** clay diya with a flat flame and a warm glow. o: {x, y (base), s, lit, dir (wick side 1|-1), r, op, glowLayer, seed}
      -> {light(0..1), wick:[x,y], flame, glow} */
  function diya(L, o) {
    const s = o.s ?? 1, dir = o.dir ?? 1, dg = g(L, { transform: `translate(${o.x},${o.y}) scale(${s * dir},${s})` });
    const D = {};
    D.glow = G.PK.FX.glow(o.glowLayer || L, { x: o.x + 34 * s * dir, y: o.y - 34 * s, r: (o.r ?? 120) * s, op: o.op ?? .8, flicker: o.seed ?? 7 });
    shape(dg, 'M-38,-10 Q-40,18 0,22 Q36,20 46,-8 L36,-14 L-30,-14 Q-40,-14 -38,-10 Z', C.clay);
    line(dg, 'M-34,-4 Q0,4 40,-4', C.yellow, 4); dots(dg, 'M-30,6 Q0,14 34,4', C.cream, 8, 1.8);
    shape(dg, 'M-30,-14 Q0,-6 36,-14 L30,-18 L-24,-18 Z', '#5a2a12', { w: 2 });
    D.flame = flame(L, o.x + 40 * s * dir, o.y - 14 * s, .9 * s, o.seed ?? 7);
    D.light = k => { D.flame.level = k; D.glow.level = k; };
    D.wick = [o.x + 40 * s * dir, o.y - 16 * s];
    D.light(o.lit === false ? 0 : 1);
    return D;
  }

  // ---------------------------------------------------------------- film + scroll frame
  const FORMATS = {
    short: { width: 720, height: 1280, win: [30, 40, 660, 1000], cap: { size: 36, y: .9 } },
    long: { width: 1920, height: 1080, win: [40, 36, 1840, 860], cap: { size: 46, y: .913 } },
    square: { width: 1080, height: 1080, win: [36, 36, 1008, 860], cap: { size: 42, y: .913 } },
  };
  /** PH.Film({format:'short'|'long'|'square', seconds, title, fps}) -> a PK film with the Phad caption style */
  function Film(o = {}) {
    const fm = FORMATS[o.format || 'short'];
    const F = G.PK.Film(Object.assign({ width: fm.width, height: fm.height, fps: 24, grain: .07, paper: .16, vignette: .45 }, o, { width: fm.width, height: fm.height }));
    F.format = o.format || 'short'; F.win = o.win || fm.win; F.capStyle = fm.cap;
    const css = document.createElement('style');
    css.textContent = `.pk-cap{font-family:'Yatra One','Kalam',Georgia,serif!important;font-variant:normal!important;font-weight:400!important;letter-spacing:.02em!important;color:#fbe7b5!important;text-shadow:0 2px 0 #5a0e08,0 0 12px #000a!important}
      .pk-cap b{color:#ffd25a!important;font-weight:400!important;text-shadow:0 2px 0 #5a0e08,0 0 12px #000a!important}`;
    document.head.appendChild(css);
    // captions default into the band
    const cap = F.captions;
    F.captions = list => cap(list.map(c => [c[0], c[1], c[2], Object.assign({ y: fm.cap.y, size: fm.cap.size }, c[3] || {})]));
    return F;
  }

  /** the scroll window, painted frame and caption band, fixed on screen (a depth-0 layer). Call LAST in a shot's build.
      o: {tag: 'RAMAYANA · 1' (cartouche on the top edge), lampKeys: [[t, x, y],...] (the bhopa's lamp pool, screen units),
          dark: 0..1 lamp vignette strength, band: false (no caption band, window to the bottom)} -> layer */
  function frame(sh, o = {}) {
    const Fm = G.PK.activeFilm, W = sh.W, Hh = sh.H, L = sh.layer(0), defs = Fm.defs;
    let [x, y, w, h] = Fm.win || FORMATS.short.win; if (o.band === false) h = Hh - y - 40;
    const id = G.PK.uid('ph-vig');
    const rg = el('radialGradient', { id, cx: .45, cy: .55, r: .72 }, defs);
    el('stop', { offset: 0, 'stop-color': '#000', 'stop-opacity': 0 }, rg); el('stop', { offset: .6, 'stop-color': '#000', 'stop-opacity': .06 }, rg); el('stop', { offset: 1, 'stop-color': '#0a0503', 'stop-opacity': .78 }, rg);
    const vig = el('rect', { x, y, width: w, height: h, fill: `url(#${id})`, opacity: o.dark ?? 1 }, L);
    if (o.lampKeys) tick(t => { const k = M.keys(t, o.lampKeys.map(r => [r[0], [r[1], r[2]]])); rg.setAttribute('cx', ((k[0] - x) / w).toFixed(3)); rg.setAttribute('cy', ((k[1] - y) / h).toFixed(3)); });
    el('path', { d: `M-10,-10 H${W + 10} V${Hh + 10} H-10 Z M${x},${y} V${y + h} H${x + w} V${y} Z`, fill: '#120a06', 'fill-rule': 'evenodd' }, L);
    const fr = (fx, fy, fw, fh) => { el('rect', { x: fx, y: fy, width: fw, height: fh, fill: 'none', stroke: C.red, 'stroke-width': 14 }, L); el('rect', { x: fx, y: fy, width: fw, height: fh, fill: 'none', stroke: C.yellow, 'stroke-width': 4, 'stroke-dasharray': '9 7' }, L); el('rect', { x: fx - 9, y: fy - 9, width: fw + 18, height: fh + 18, fill: 'none', stroke: INK, 'stroke-width': 2.4 }, L); };
    fr(x, y, w, h);
    if (o.band !== false) {
      const by = y + h + 14, bh = Hh - by - 40 + (Fm.format === 'long' ? 14 : 0);
      el('rect', { x, y: by, width: w, height: bh, fill: C.red, filter: 'url(#pk-mottle)' }, L);
      const step = Fm.format === 'long' ? 64 : 52;
      if (Fm.format !== 'long') for (let xx = x + 16; xx < x + w - 30; xx += step) shape(L, `M${xx},${by + 38} l18,-26 l18,26 Z`, C.yellow, { w: 2 });
      fr(x, by, w, bh);
    }
    if (o.tag) {
      const tw = Math.max(150, o.tag.length * 13 + 50), tx = x + 26, ty = y - 18;
      shape(L, `M${tx},${ty} L${tx + tw},${ty} L${tx + tw + 16},${ty + 19} L${tx + tw},${ty + 38} L${tx},${ty + 38} L${tx - 16},${ty + 19} Z`, C.yellow, { w: 2.6 });
      el('text', { x: tx + tw / 2, y: ty + 27, 'text-anchor': 'middle', 'font-family': "'Yatra One',Georgia,serif", 'font-size': 21, fill: C.redDk, text: o.tag, 'letter-spacing': '.06em' }, L);
    }
    L.win = [x, y, w, h];
    return L;
  }

  G.PH = Object.assign(G.PH || {}, { C, INK, tick, shape, line, dots, circle, limb, g, toLayer, starPath, arch, joint, chain, head, flame, diya, Film, frame, FORMATS });
})(window);
