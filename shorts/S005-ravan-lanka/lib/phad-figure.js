/* phad-katha figures: one jointed builder for every character (men, women, children, vanaras, bears, rakshasas),
   standing / kneeling / seated on a throne / cross-legged, with walk, poses, IK, props in hands, blink, speech and idle life.
   Local units: floor y = 0, the figure faces +x, an adult man is ~560 units tall with a crown. */
(function (G) {
  'use strict';
  const { el, M } = G.PK;
  const { C, INK, tick, shape, line, dots, circle, g, joint, chain, head } = G.PH;

  const BUILDS = {
    //        shoulder waist belly torso  arm L1 L2 w    leg L1 L2 w   head k
    slim:   { sw: 38, ww: 34, belly: 0, tl: 150, a1: 64, a2: 62, aw: 20, l1: 88, l2: 86, lw: 22, hk: 1.9 },
    broad:  { sw: 48, ww: 40, belly: 4, tl: 152, a1: 66, a2: 64, aw: 26, l1: 88, l2: 86, lw: 27, hk: 1.9 },
    heavy:  { sw: 52, ww: 52, belly: 22, tl: 154, a1: 66, a2: 64, aw: 27, l1: 86, l2: 84, lw: 30, hk: 2.0 },
    child:  { sw: 27, ww: 24, belly: 2, tl: 100, a1: 44, a2: 42, aw: 15, l1: 60, l2: 58, lw: 16, hk: 1.7 },
    woman:  { sw: 32, ww: 26, belly: 0, tl: 136, a1: 56, a2: 54, aw: 15, l1: 84, l2: 82, lw: 18, hk: 1.75 },
    girl:   { sw: 24, ww: 20, belly: 0, tl: 96, a1: 40, a2: 38, aw: 13, l1: 58, l2: 56, lw: 14, hk: 1.6 },
  };

  /** PH.figure(layer, o) -> Fig. See reference/api.md for every option. */
  function figure(L, o = {}) {
    const fem = o.gender === 'f';
    const B = Object.assign({}, BUILDS[o.build || (fem ? (o.child ? 'girl' : 'woman') : (o.child ? 'child' : 'slim'))]);
    const kind = o.kind || 'human';
    const skin = o.skin || (fem ? C.skin : C.skinM);
    const F = { L, o, B, fem, kind, x: 0, floor: 0, k: o.scale ?? 1, facing: o.facing ?? 1, seed: o.seed ?? 1, idle: o.idle ?? 1, lift: 0, eyeOpen: 1, lower: o.lower || 'stand', state: {} };
    const root = F.root = g(L);
    F.set = s => { Object.assign(F, s); const f = Math.abs(F.facing) < .04 ? .04 * Math.sign(F.facing || 1) : F.facing; root.setAttribute('transform', `translate(${F.x.toFixed(1)},${(F.floor + F.lift).toFixed(1)}) scale(${(f * F.k).toFixed(3)},${F.k})`); return F; };

    // ---- hip height by lower-body mode
    const footH = B.lw * .5;
    const hipY = { stand: -(B.l1 + B.l2 + footH), kneel: -(B.l1 + footH * 1.2), seat: -(B.l2 + footH + 4), sit: -(B.lw * 2.2) }[F.lower];
    F.hipY = hipY;
    const hip = F.hip = joint(root, [0, hipY]);
    F.state.hip = 0;

    // ---- tail (vanaras): a live curve behind everything
    if (o.tail) {
      const tg = g(hip), tInk = line(tg, '', INK, 15), tCol = line(tg, '', o.tailColor || skin, 8);
      F.tail = { sway: 1, curl: 1 };
      tick(t => { const s = Math.sin(t * 1.7 + F.seed) * 14 * F.tail.sway, c = F.tail.curl; const d = `M-24,-8 C-90,${10 + s * .3} ${-140 - s},-30 ${-120 + s * .6},${-120 * c} C${-112 + s},${-150 * c} ${-86 + s},${-160 * c} ${-76 + s * 1.2},${-140 * c}`; tInk.setAttribute('d', d); tCol.setAttribute('d', d); });
    }

    // ---- legs and lower garments
    const dhotiC = o.dhoti || (fem ? null : C.red), border = o.border || C.yellow;
    if (!fem && F.lower !== 'sit') {
      F.legB = chain(hip, [-8, 0], { L1: B.l1, L2: B.l2, w: B.lw, skin, hand: false, foot: true, anklet: o.anklet });
      F.legF = chain(hip, [8, 0], { L1: B.l1, L2: B.l2, w: B.lw, skin, hand: false, foot: true, anklet: o.anklet });
    }
    if (!fem) {
      if (F.lower === 'stand' || F.lower === 'kneel') {
        if (o.jama) { // long flared court frock to mid-shin
          const hem = B.l1 + B.l2 * .55;
          shape(hip, `M${-B.ww - 6},-16 L${B.ww + 8},-16 C${B.ww + 24},${hem * .4} ${B.ww + 46},${hem * .8} ${B.ww + 58},${hem} L${-B.ww - 56},${hem} C${-B.ww - 44},${hem * .8} ${-B.ww - 22},${hem * .4} ${-B.ww - 6},-16 Z`, o.jama);
          line(hip, `M${-B.ww - 54},${hem - 8} L${B.ww + 56},${hem - 8}`, border, 8); dots(hip, `M${-B.ww - 50},${hem - 8} L${B.ww + 52},${hem - 8}`, C.red, 10, 2);
          line(hip, `M${-B.ww * .3},0 L${-B.ww * .7},${hem - 14} M${B.ww * .3},0 L${B.ww * .6},${hem - 14}`, INK, 1.3, { opacity: .6 });
        } else {
          const long = o.dhotiLen === 'long', hem = long ? B.l1 + B.l2 - 14 : B.l1 - 4;
          shape(hip, `M${-B.ww - 8},-16 L${B.ww + 10},-16 L${B.ww + 18},${hem} L${B.lw * .55},${hem + 8} L2,${hem * .55} L${-B.lw * .55},${hem + 8} L${-B.ww - 16},${hem} Z`, dhotiC);
          if (o.bark) for (let i = 1; i < 6; i++) line(hip, `M${-B.ww - 10},${-16 + i * (hem + 16) / 6} L${B.ww + 12},${-16 + i * (hem + 16) / 6}`, '#5a3418', 2, { opacity: .7 });
          line(hip, `M${-B.ww - 14},${hem - 4} L${-B.lw * .6},${hem + 4} M${B.lw * .6},${hem + 4} L${B.ww + 16},${hem - 4}`, border, 7);
          if (o.patka !== false) shape(hip, `M${B.ww - 6},-12 L${B.ww + 4},-12 L${B.ww + 10},${hem * .7} L${B.ww - 2},${hem * .72} Z`, o.patka || C.yellow, { w: 2.4 });
        }
      } else if (F.lower === 'seat') {
        const lap = B.l1 + 8, drop = B.l2 * .7;
        F.lapG = g(hip);
        shape(F.lapG, `M${-B.ww - 8},-16 L${lap},-14 L${lap + 8},${B.lw * .8} L${lap - 4},${B.lw * .8 + drop} L${lap - B.lw * 1.6},${B.lw * .8 + drop} L${lap - B.lw * 1.4},${B.lw * .9} L${-B.ww - 12},${B.lw * .9} Z`, o.jama || dhotiC);
        line(F.lapG, `M${lap - B.lw * 1.55},${B.lw * .8 + drop - 6} L${lap - 2},${B.lw * .8 + drop - 6}`, border, 6);
      } else if (F.lower === 'sit') {
        // cross-legged: one lens of cloth with two feet
        const wl = B.l1 * 1.05;
        shape(hip, `M${-wl},${-hipY - 4} C${-wl - 10},${-hipY - 50} ${-wl * .4},${-hipY - 70} 0,${-hipY - 70} C${wl * .6},${-hipY - 70} ${wl + 16},${-hipY - 46} ${wl + 6},${-hipY - 4} Z`, o.jama || dhotiC);
        line(hip, `M${-wl + 4},${-hipY - 10} L${wl + 2},${-hipY - 10}`, border, 7);
        shape(hip, `M${wl * .5},${-hipY - 22} C${wl * .7},${-hipY - 34} ${wl + 12},${-hipY - 30} ${wl + 16},${-hipY - 18} L${wl * .55},${-hipY - 12} Z`, skin, { w: 2.4 });
      }
    } else {
      // women: ghagra (stand), mound (kneel), cross-legged mound (sit), lap (seat)
      const sk = o.skirt || C.red, hb = o.border || C.yellow;
      F.feet = g(hip);
      if (F.lower === 'stand') {
        const hem = -hipY - 12;
        F.footF = g(F.feet); shape(F.footF, `M14,${hem - 2} L40,${hem - 2} C52,${hem + 2} 54,${hem + 10} 46,${hem + 12} L12,${hem + 12} Z`, skin, { w: 2.4 }); line(F.footF, `M16,${hem + 2} L36,${hem + 2}`, C.yellow, 2.6);
        F.footB = g(F.feet); shape(F.footB, `M-14,${hem - 2} L12,${hem - 2} C24,${hem + 2} 26,${hem + 10} 18,${hem + 12} L-16,${hem + 12} Z`, skin, { w: 2.4 });
        F.skirtG = g(hip);
        shape(F.skirtG, `M${-B.ww - 4},-18 L${B.ww + 6},-18 C${B.ww + 22},${hem * .35} ${B.ww + 50},${hem * .75} ${B.ww + 66},${hem} L${-B.ww - 70},${hem} C${-B.ww - 52},${hem * .75} ${-B.ww - 22},${hem * .35} ${-B.ww - 4},-18 Z`, sk);
        for (const px of [-.5, 0, .5]) line(F.skirtG, `M${px * B.ww},-4 L${px * (B.ww + 66) * 1.05},${hem - 18}`, INK, 1.3, { opacity: .55 });
        el('path', { d: `M${-B.ww - 68},${hem - 14} L${B.ww + 64},${hem - 14} L${B.ww + 66},${hem} L${-B.ww - 70},${hem} Z`, fill: hb, stroke: INK, 'stroke-width': 2 }, F.skirtG);
        dots(F.skirtG, `M${-B.ww - 62},${hem - 7} L${B.ww + 60},${hem - 7}`, C.red, 9, 2);
        if (o.skirtDots !== false) for (let i = 0; i < 14; i++) el('circle', { cx: (M.rand(i, 4) - .5) * (B.ww * 2 + 80) * (.3 + .7 * M.rand(i, 6)), cy: 20 + M.rand(i, 5) * (hem - 50), r: 2.6, fill: hb }, F.skirtG);
      } else if (F.lower === 'kneel') {
        const s = B.tl / 136, base = -hipY;
        F.skirtG = g(hip, { transform: `translate(0,${base}) scale(${s})` });
        shape(F.skirtG, 'M-46,-112 C-78,-84 -112,-34 -124,0 L86,0 C94,-14 90,-36 70,-46 C50,-58 40,-84 38,-112 Z', sk);
        line(F.skirtG, 'M-118,-8 L84,-8', hb, 7); dots(F.skirtG, 'M-114,-8 L80,-8', C.red, 9, 1.8);
        dots(F.skirtG, 'M-70,-60 L-20,-80 M-10,-40 L40,-60', hb, 12, 2.2);
        shape(F.skirtG, 'M-126,0 C-134,-6 -136,-16 -128,-18 L-112,-14 L-112,0 Z', skin, { w: 2.6 });
      } else if (F.lower === 'sit') {
        const base = -hipY;
        F.skirtG = g(hip);
        shape(F.skirtG, `M-110,${base - 2} C-116,${base - 50} -60,${base - 80} 0,${base - 82} C60,${base - 82} 116,${base - 56} 108,${base - 2} Z`, sk);
        line(F.skirtG, `M-104,${base - 9} L102,${base - 9}`, hb, 7); dots(F.skirtG, `M-100,${base - 9} L98,${base - 9}`, C.red, 9, 1.8);
      } else if (F.lower === 'seat') {
        const lap = B.l1 + 6, drop = B.l2 + footH;
        F.skirtG = g(hip);
        shape(F.skirtG, `M${-B.ww - 10},-18 L${lap},-14 C${lap + 14},10 ${lap + 22},${drop * .6} ${lap + 26},${drop - 10} L${lap - 70},${drop - 10} C${lap - 60},${drop * .5} ${-B.ww - 4},30 ${-B.ww - 16},20 Z`, sk);
        line(F.skirtG, `M${lap - 68},${drop - 18} L${lap + 24},${drop - 18}`, hb, 7);
        shape(F.skirtG, `M${lap - 10},${drop - 10} L${lap + 18},${drop - 10} C${lap + 30},${drop - 6} ${lap + 30},${drop + 2} ${lap + 24},${drop + 4} L${lap - 12},${drop + 4} Z`, skin, { w: 2.4 });
      }
    }

    // ---- torso
    const T = F.torso = joint(hip, [0, -12]);
    const tl = B.tl, sw = B.sw, ww = B.ww;
    const shB = [-sw * .25, -tl + 14], shF = [sw * .42, -tl + 14];
    const sleeve = o.top === 'jama' ? (o.jama || C.green) : null;
    F.armB = chain(T, shB, { L1: B.a1, L2: B.a2, w: B.aw, skin, upper: sleeve, lower: sleeve, armlet: !fem && !sleeve, bangle: o.bangle || (fem ? C.green : C.yellow) });
    if (o.quiver) { // on the back, arrows over the shoulder
      const qg = g(T, { transform: `translate(${-sw * .8},${-tl * .55}) rotate(24)` });
      for (let i = 0; i < 4; i++) { line(qg, `M${-6 + i * 4},-70 L${-6 + i * 4},-104`, C.brown, 2.4); shape(qg, `M${-9 + i * 4},-104 L${-6 + i * 4},-118 L${-3 + i * 4},-104 Z`, i % 2 ? C.red : C.cream, { w: 1.2 }); }
      shape(qg, 'M-13,-74 L13,-74 L10,40 L-10,40 Z', C.brownLt, { w: 3 }); line(qg, 'M-12,-60 L12,-60 M-11,20 L11,20', C.yellow, 5);
    }
    if (fem && o.veil !== false) shape(T, `M${-sw + 4},${-tl + 4} C${-sw - 16},${-tl * .5} ${-ww - 16},${-tl * .15} ${-ww - 14},10 L${-ww + 6},10 C${-ww - 2},${-tl * .2} ${-sw + 8},${-tl * .5} ${-sw * .3},${-tl - 2} Z`, o.veil || C.orange, { w: 3 });
    const belly = B.belly, bust = fem ? 10 : 0;
    const torsoD = `M${-ww},4 C${-ww - 8},${-tl * .31} ${-sw - 6},${-tl * .7} ${-sw + 4},${-tl * .97} Q0,${-tl * 1.08} ${sw + 4},${-tl * .97} C${sw + 16 + bust},${-tl * .7} ${ww + 10 + belly},${-tl * .31} ${ww + 4},4 Z`;
    const top = o.top || (fem ? 'choli' : 'bare');
    if (top === 'bare' || top === 'bark') {
      shape(T, torsoD, skin);
      line(T, `M${sw * .2},${-tl * .69} Q${sw * .8},${-tl * .72} ${sw + 8},${-tl * .65}`, INK, 2.2);
      if (belly) line(T, `M${ww * .2},${-tl * .18} Q${ww + belly * .6},${-tl * .2} ${ww + belly * .4},${-tl * .05}`, INK, 1.8);
      if (o.thread !== false && kind === 'human') line(T, `M${-sw * .6},${-tl * .92} L${ww * .9},-4`, C.cream, 2.4);
      if (top === 'bark') shape(T, `M${-sw - 2},${-tl * .96} L${sw * .8},${-tl * .3} L${sw * .7},${-tl * .18} L${-sw - 6},${-tl * .8} Z`, o.dhoti || C.brownLt, { w: 2.6 });
      else if (o.stole !== false) shape(T, `M${-sw + 2},${-tl * .96} L${ww + 6},${-tl * .19} L${ww},${-tl * .08} L${-sw - 6},${-tl * .85} Z`, o.stole || C.yellow, { w: 3 });
    } else if (top === 'jama') {
      shape(T, torsoD, o.jama || C.green);
      line(T, `M${-sw * .2},${-tl * .98} Q${sw * .6},${-tl * .6} ${sw * .2},${-tl * .1}`, INK, 1.6);
      dots(T, `M${-sw * .1},${-tl * .95} Q${sw * .62},${-tl * .6} ${sw * .25},${-tl * .1}`, C.yellow, 8, 1.8);
      if (o.patka !== false) shape(T, `M${-ww - 4},-10 L${ww + 6},-10 L${ww + 6},6 L${-ww - 4},6 Z`, o.patka || C.yellow, { w: 2.4 });
    } else if (top === 'armor') {
      shape(T, torsoD, skin);
      shape(T, `M${-sw + 2},${-tl * .9} Q0,${-tl * 1.0} ${sw + 6},${-tl * .9} L${ww + 6},${-tl * .2} L${-ww - 2},${-tl * .2} Z`, o.armor || C.yellow, { w: 3 });
      for (let r = 0; r < 4; r++) dots(T, `M${-sw + 8},${-tl * (.8 - r * .16)} L${sw},${-tl * (.8 - r * .16)}`, C.red, 9, 2);
    } else if (top === 'choli') {
      shape(T, torsoD, o.blouse || C.green);
      if (o.midriff !== false) shape(T, `M${-ww},4 L${ww + 4},4 L${ww + 2},${-tl * .2} L${-ww - 2},${-tl * .2} Z`, skin, { w: 2.6 });
      dots(T, `M${-sw * .6},${-tl * .9} Q${sw * .2},${-tl * .72} ${sw * .8},${-tl * .88}`, C.yellow, 7, 2.2);
      if (o.veil !== false) { shape(T, `M${-sw * .4},${-tl + 6} L${sw + 6},${-tl * .38} L${sw},${-tl * .24} L${-sw * .7},${-tl * .8} Z`, o.veil || C.orange, { w: 2.6 }); dots(T, `M${-sw * .3},${-tl + 12} L${sw + 2},${-tl * .34}`, o.veilBorder || C.yellow, 6, 1.4); }
    }
    if (!fem && o.necklace !== false && top !== 'jama') dots(T, `M${-sw * .55},${-tl * .92} Q${sw * .2},${-tl * .66} ${sw * .95},${-tl * .9}`, C.yellow, 7, 2.6);
    if (o.garland) { for (let i = 0; i < 13; i++) { const u = i / 12; const x = M.mix(-sw * .5, sw * .9, u) + Math.sin(u * 3.1) * 8, y = M.mix(-tl * .95, -tl * .28, Math.sin(u * Math.PI) * .9 + .1 * u); circle(T, x, y, 4.6, i % 2 ? C.orange : C.yellow, { w: 1.2 }); } }
    if (o.sash) shape(T, `M${-ww - 6},-12 L${ww + 8},-12 L${ww + 8},4 L${-ww - 6},4 Z`, o.sash, { w: 2.4 });

    // ---- extra heads (Ravan's ten), then the main head
    const neck = [sw * .15, -tl + 4];
    F.heads = [];
    const hopt = Object.assign({ skin, fem, kind }, o.head || {}, ['crown', 'crownColor', 'plume', 'turban', 'jata', 'longHair', 'hairColor', 'beard', 'moustache', 'tilak', 'halo', 'veil', 'veilBorder', 'horns', 'fangs', 'sclera', 'muzzle', 'bun'].reduce((a, kk) => { if (o[kk] !== undefined) a[kk] = o[kk]; return a; }, {}));
    if (o.tenHeads) {
      const sp = 40, hk2 = B.hk * .74, ex = Object.assign({}, hopt, { halo: false, longHair: false, crown: hopt.crown ? 2 : hopt.crown });
      const ofs = [-5, -4, -3, -2, -1, 1, 2, 3, 4];  // 9 + the main head = 10
      ofs.filter(i => i < 0).forEach(i => F.heads.push(head(T, [neck[0] + i * sp, neck[1] - 26 + Math.abs(i) * 3], hk2, ex)));
      ofs.filter(i => i > 0).reverse().forEach(i => F.heads.push(head(T, [neck[0] + i * sp, neck[1] - 26 + i * 3], hk2, ex)));
    }
    F.head = head(T, neck, B.hk, hopt);
    F.heads.push(F.head);
    F.armF = chain(T, shF, { L1: B.a1, L2: B.a2, w: B.aw, skin, upper: sleeve, lower: sleeve, armlet: !fem && !sleeve, bangle: o.bangle || (fem ? C.green : C.yellow) });
    F.armF.layer = L; F.armB.layer = L; if (F.legF) { F.legF.layer = L; F.legB.layer = L; }

    // ---- default pose by lower-body mode
    const base = POSES.stand;
    F.pose = p => {
      const s = F.state;
      for (const kk in p) s[kk] = p[kk];
      if (p.hip != null) hip.rot(p.hip);
      if (p.torso != null) T.rot(p.torso);
      if (p.armF) F.armF.pose(p.armF[0], p.armF[1]);
      if (p.armB) F.armB.pose(p.armB[0], p.armB[1]);
      if (p.legF && F.legF) F.legF.pose(p.legF[0], p.legF[1]);
      if (p.legB && F.legB) F.legB.pose(p.legB[0], p.legB[1]);
      if (p.gripF && F.armF.grip) F.armF.grip(p.gripF);
      if (p.gripB && F.armB.grip) F.armB.grip(p.gripB);
      if (p.head != null) F.heads.forEach(h => h.nod(p.head));
      if (p.look) F.heads.forEach(h => h.look(p.look[0], p.look[1]));
      if (p.expr) F.heads.forEach(h => h.expr(p.expr));
      if (p.eye != null) F.eyeOpen = p.eye;
      if (p.mouth != null) F.heads.forEach(h => h.mouth(p.mouth));
      return F;
    };
    F.reach = (side, target, ro = {}) => { const A = side === 'F' ? F.armF : side === 'B' ? F.armB : side === 'legF' ? F.legF : F.legB; A.reach(target, Object.assign({ layer: L }, ro)); return F; };
    /** walk cycle; phase advances 1 per stride pair (~150 units of travel at scale 1). Women shuffle under the skirt. */
    F.walk = (phase, w = {}) => {
      const s = Math.sin(phase * Math.PI * 2), stride = w.stride ?? 22, arm = w.arm ?? 14;
      if (!fem && F.legF) {
        const kF = -34 * Math.max(0, Math.sin(phase * Math.PI * 2 - 1.3)), kB = -34 * Math.max(0, Math.sin(phase * Math.PI * 2 + Math.PI - 1.3));
        F.legF.pose(stride * s, kF); F.legB.pose(-stride * s, kB);
      }
      if (fem && F.footF) { F.footF.setAttribute('transform', `translate(${(14 * s).toFixed(1)},${(-3 * Math.max(0, s)).toFixed(1)})`); F.footB.setAttribute('transform', `translate(${(-14 * s).toFixed(1)},${(-3 * Math.max(0, -s)).toFixed(1)})`); F.skirtG.setAttribute('transform', `skewX(${(-3 * s).toFixed(2)})`); }
      if (w.arms !== false) { F.armF.pose((w.armF ?? 10) - arm * s, w.lowerF ?? 18); F.armB.pose((w.armB ?? 6) + arm * s, w.lowerB ?? 18); }
      F.lift = -(fem ? 2 : 5) * Math.abs(Math.cos(phase * Math.PI * 2)) * F.k;
      if (w.torso != null) T.rot(w.torso);
      F.set({});
      return F;
    };
    F.run = (phase, w = {}) => F.walk(phase, Object.assign({ stride: 40, arm: 34, lowerF: 70, lowerB: 70, torso: 10 }, w));
    F.stand = () => { if (!fem && F.legF) { F.legF.pose(3, 0); F.legB.pose(-3, 0); } if (fem && F.footF) { F.footF.removeAttribute('transform'); F.footB.removeAttribute('transform'); F.skirtG.removeAttribute('transform'); } F.lift = 0; F.set({}); return F; };
    F.speak = on => { F._speak = on; return F; };
    /** put a prop in a hand. side 'F'|'B'. o: {upright: true keeps it vertical on screen, rot, at:[x,y], s, behind} */
    F.hold = (side, prop, ho = {}) => {
      const A = side === 'F' ? F.armF : F.armB;
      const hg = el('g', {}, A.end); if (ho.behind) A.end.insertBefore(hg, A.end.firstChild); hg.appendChild(prop);
      const at = ho.at || [0, 0], sc = ho.s ?? 1;
      const apply = () => { const r = ho.upright ? -(hip.r + T.r + A.r1 + A.r2) + (ho.rot || 0) : (ho.rot || 0); hg.setAttribute('transform', `translate(${at[0]},${at[1]}) rotate(${r.toFixed(2)}) scale(${sc})`); };
      apply(); if (ho.upright) tick(apply);
      A.held = hg; return hg;
    };
    F.drop = side => { const A = side === 'F' ? F.armF : F.armB; if (A.held) A.held.remove(); A.held = null; };
    F.point = (part, pt) => G.PH.toLayer(part, pt, L);

    // ---- default pose for the mode
    if (F.lower === 'kneel' && !fem) F.pose({ legF: [80, -82], legB: [-4, -92] });
    if (F.lower === 'seat' && !fem) F.pose({ legF: [88, -88], legB: [84, -86] });
    if (F.lower === 'stand') F.stand();
    F.pose(Object.assign({}, base, o.pose || {}));
    F.set({});

    // ---- life: breathing, blink, speech
    F.state.torso = F.state.torso || 0;
    tick(t => {
      const s = F.state, id = F.idle;
      T.rot((s.torso || 0) + id * 1.1 * Math.sin(t * 1.25 + F.seed));
      const nod = (s.head || 0) + id * .9 * Math.sin(t * .8 + F.seed * 2);
      const ph = (t + M.rand(1, F.seed) * 3) % (o.blinkEvery || 3.4), b = ph < .14 ? Math.sin(ph / .14 * Math.PI) : 0;
      const m = F._speak ? M.clamp(.5 + .5 * M.noise(t * 9, F.seed) + .3 * Math.sin(t * 17), 0, 1) : (s.mouth || 0);
      F.heads.forEach((h, i) => { h.nod(nod + (i < F.heads.length - 1 ? Math.sin(t * 1.3 + i) * 2 : 0)); h.blink(F.eyeOpen * (1 - b)); h.mouth(m); });
    });
    return F;
  }

  /** pose library (degrees, + = forward). Blend with PK.M.lerp(POSES.a, POSES.b, k). */
  const POSES = {
    stand:    { torso: 0, head: 0, armF: [8, 12], armB: [-6, 10], gripF: 'fist', gripB: 'fist' },
    namaste:  { torso: 4, head: 6, armF: [22, 122], armB: [18, 128], gripF: 'open', gripB: 'open', eye: .5 },
    bless:    { armF: [8, 150], armB: [4, 30], gripF: 'open', gripB: 'fist' },
    point:    { armF: [84, 4], armB: [0, 14], gripF: 'point' },
    offer:    { torso: 8, head: 8, armF: [44, 48], armB: [38, 56], gripF: 'open', gripB: 'open' },
    hold_bow: { armF: [26, 40], armB: [0, 16], gripF: 'fist' },
    draw_bow: { torso: -2, armF: [90, 0], armB: [84, 150], gripF: 'fist', gripB: 'fist' },
    raise:    { armF: [168, 16], armB: [10, 20] },
    both_up:  { armF: [170, 10], armB: [176, 6], gripF: 'open', gripB: 'open', head: -10 },
    grieve:   { torso: 10, head: 18, armF: [30, 150], armB: [8, 30], gripF: 'open', eye: .2, expr: 'sad' },
    think:    { head: 6, armF: [20, 140], armB: [10, 60], gripF: 'fist', expr: 'calm' },
    angry:    { torso: 4, armF: [60, 30], armB: [14, 60], gripF: 'fist', expr: 'angry' },
    lap:      { armF: [14, 72], armB: [12, 76], gripF: 'open', gripB: 'open' },
    fly:      { torso: 62, head: -40, armF: [176, 0], armB: [150, 10], legF: [-20, -20], legB: [-40, -10], gripF: 'fist' },
    carry:    { armF: [150, 40], armB: [160, 34], gripF: 'open', gripB: 'open' },
    bow_down: { torso: 38, head: 20, armF: [40, 90], armB: [30, 100], gripF: 'open', gripB: 'open', eye: .3 },
  };

  G.PH = Object.assign(G.PH, { figure, POSES, BUILDS });
})(window);
