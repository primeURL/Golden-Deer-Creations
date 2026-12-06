/* phad-katha props. Each prop is a <g> drawn UPRIGHT in its own frame (up = -y) with the grip at (0,0).
   Hold it: fig.hold('F', PH.props.mace(), { upright: true })   -> stays vertical on screen
            fig.hold('F', PH.props.sword(), { rot: 180 })      -> points out along the forearm (forearm = +y)
   Bow with a live string: PH.bowRig(fig).  Arrow in flight: PH.arrowFly(layer, {...}).  */
(function (G) {
  'use strict';
  const { el, M } = G.PK;
  const { C, INK, tick, shape, line, dots, circle, g, toLayer, starPath } = G.PH;
  const props = {
    /** bow (dhanush): curved limbs, grip at 0, tips at ±len. The string is drawn by bowRig (or plain: o.string) */
    bow(o = {}) { const p = g(), l = o.len ?? 120, c = o.color || C.brown; shape(p, `M0,${-l} C${l * .32},${-l * .7} ${l * .3},${-l * .2} 6,-8 L6,8 C${l * .3},${l * .2} ${l * .32},${l * .7} 0,${l} C${l * .22},${l * .66} ${l * .2},${l * .2} -4,8 L-4,-8 C${l * .2},${-l * .2} ${l * .22},${-l * .66} 0,${-l} Z`, c, { w: 3 }); shape(p, 'M-6,-12 L8,-12 L8,12 L-6,12 Z', C.red, { w: 2 }); dots(p, `M2,${-l * .9} C${l * .26},${-l * .6} ${l * .24},${-l * .25} 4,-16`, C.yellow, 9, 1.6); if (o.string) line(p, `M0,${-l} L0,${l}`, C.cream, 1.6); p.tips = [[0, -l], [0, l]]; return p; },
    /** Shiva's great bow (Pinaka) for the swayamvar: heavy, gold, with a snap(k) to break it */
    pinaka(o = {}) { const p = g(), l = o.len ?? 260; const A = g(p), B = g(p); shape(A, `M-4,0 C-6,${-l * .3} ${l * .36},${-l * .55} ${l * .1},${-l}  L${l * .02},${-l * .98} C${l * .26},${-l * .58} -14,${-l * .3} -14,0 Z`, C.gold, { w: 3.4 }); shape(B, `M-4,0 C-6,${l * .3} ${l * .36},${l * .55} ${l * .1},${l}  L${l * .02},${l * .98} C${l * .26},${l * .58} -14,${l * .3} -14,0 Z`, C.gold, { w: 3.4 }); [A, B].forEach((h, i) => dots(h, `M-9,${(i ? 1 : -1) * 20} C-8,${(i ? 1 : -1) * l * .3} ${l * .28},${(i ? 1 : -1) * l * .55} ${l * .07},${(i ? 1 : -1) * l * .95}`, C.red, 12, 2.4)); p.snap = k => { A.setAttribute('transform', `rotate(${(-28 * k).toFixed(1)},-8,0) translate(${(-6 * k).toFixed(1)},0)`); B.setAttribute('transform', `rotate(${(28 * k).toFixed(1)},-8,0) translate(${(-6 * k).toFixed(1)},0)`); }; return p; },
    arrow(o = {}) { const p = g(), l = o.len ?? 120; line(p, `M0,${l * .2} L0,${-l * .8}`, INK, 5); line(p, `M0,${l * .2} L0,${-l * .8}`, C.brownLt, 2.4); shape(p, `M-6,${-l * .78} L0,${-l} L6,${-l * .78} Z`, C.grey, { w: 1.6 }); shape(p, `M0,${l * .12} L-8,${l * .26} L-8,${l * .1} Z M0,${l * .12} L8,${l * .26} L8,${l * .1} Z`, C.red, { w: 1.2 }); return p; },
    mace(o = {}) { const p = g(), s = o.s ?? 1; shape(p, `M-5,-120 L5,-120 L5,70 L-5,70 Z`, C.yellow, { w: 2.6 }); line(p, 'M-5,-60 L5,-60 M-5,0 L5,0', C.red, 3); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; shape(p, `M${Math.cos(a) * 18},${-142 + Math.sin(a) * 18} L${Math.cos(a + .2) * 30},${-142 + Math.sin(a + .2) * 30} L${Math.cos(a + .4) * 18},${-142 + Math.sin(a + .4) * 18} Z`, C.yellow, { w: 2 }); } shape(p, 'M-22,-142 a22,22 0 1,0 44,0 a22,22 0 1,0 -44,0', o.color || C.yellow, { w: 3 }); circle(p, 0, -142, 7, C.red, { w: 1.6 }); if (s !== 1) p.setAttribute('transform', `scale(${s})`); return p; },
    sword() { const p = g(); shape(p, 'M-5,-10 L5,-10 C8,-60 10,-120 0,-160 C-4,-120 -8,-60 -5,-10 Z', '#dfe4e8', { w: 2.4 }); shape(p, 'M-16,-12 L16,-12 L16,-4 L-16,-4 Z', C.yellow, { w: 2 }); shape(p, 'M-4,-4 L4,-4 L4,22 L-4,22 Z', C.red, { w: 2 }); circle(p, 0, 26, 5, C.yellow); return p; },
    trident() { const p = g(); line(p, 'M0,80 L0,-120', INK, 7); line(p, 'M0,80 L0,-120', C.brownLt, 3.6); shape(p, 'M-26,-110 C-28,-140 -20,-160 -16,-170 C-14,-150 -12,-132 -4,-122 L0,-176 L4,-122 C12,-132 14,-150 16,-170 C20,-160 28,-140 26,-110 Z', '#dfe4e8', { w: 2.4 }); shape(p, 'M-10,-108 L10,-108 L10,-100 L-10,-100 Z', C.red, { w: 1.6 }); return p; },
    noose() { const p = g(); const d = 'M0,0 C-8,30 -40,52 -36,90 C-32,124 30,124 34,90 C38,56 6,32 0,0'; line(p, d, INK, 9); line(p, d, '#d9a441', 4.5); line(p, d, '#8a5a2a', 1.4, { 'stroke-dasharray': '3 5' }); return p; },
    lotus(o = {}) { const p = g(); line(p, 'M0,30 Q-6,0 0,-40', C.greenDk, 4); for (let i = -2; i <= 2; i++) shape(p, `M0,-40 C${i * 10 - 10},-50 ${i * 12},-70 ${i * 6},-80 C${i * 14 + 8},-66 ${i * 8 + 8},-50 0,-40 Z`, i % 2 ? C.pink : '#f39ac0', { w: 1.8 }); circle(p, 0, -44, 5, C.yellow, { w: 1.2 }); return p; },
    /** varmala: an open garland hanging from both hands (hold in one hand; it hangs down) */
    garland(o = {}) { const p = g(), r = o.r ?? 44, n = o.n ?? 22; for (let i = 0; i < n; i++) { const a = Math.PI * (.08 + i / (n - 1) * .84); circle(p, Math.cos(a) * r - r * .1, Math.sin(a) * r * 1.6, 5.6, i % 2 ? C.orange : C.yellow, { w: 1.4 }); } return p; },
    kalash() { const p = g(); shape(p, 'M-24,-10 C-34,-24 -30,-46 -14,-52 L-10,-62 L10,-62 L14,-52 C30,-46 34,-24 24,-10 C16,0 -16,0 -24,-10 Z', C.gold, { w: 2.6 }); line(p, 'M-28,-30 L28,-30', C.red, 4); for (let i = -2; i <= 2; i++) shape(p, `M${i * 6},-62 C${i * 12 - 6},-76 ${i * 14},-86 ${i * 16},-88 C${i * 14 + 6},-80 ${i * 8 + 4},-70 ${i * 6},-62 Z`, C.leaf, { w: 1.4 }); circle(p, 0, -74, 9, C.brownLt, { w: 1.6 }); return p; },
    taper(len = 100) { const p = g(); shape(p, `M-3,6 L3,6 L2.4,${-len} L-2.4,${-len} Z`, C.brown, { w: 2 }); p.tip = [0, -len - 2]; return p; },
    /** chhatra: royal parasol on a pole (held upright by an attendant) */
    umbrella(o = {}) { const p = g(); line(p, 'M0,60 L0,-200', INK, 7); line(p, 'M0,60 L0,-200', C.brownLt, 3.4); shape(p, 'M-90,-190 C-80,-240 80,-240 90,-190 Z', o.color || C.red, { w: 3 }); for (let i = 0; i < 9; i++) shape(p, `M${-90 + i * 20},-190 l10,16 l10,-16 Z`, C.yellow, { w: 1.4 }); circle(p, 0, -238, 7, C.gold, { w: 1.6 }); return p; },
    chamar() { const p = g(); shape(p, 'M-4,0 L4,0 L4,-50 L-4,-50 Z', C.gold, { w: 2 }); shape(p, 'M-4,-50 C-30,-70 -26,-120 0,-150 C26,-120 30,-70 4,-50 Z', C.white, { w: 2.2 }); line(p, 'M0,-56 L0,-140 M-8,-62 L-14,-120 M8,-62 L14,-120', '#d6ccb4', 1.4); return p; },
    conch() { const p = g(); shape(p, 'M0,0 C-20,-6 -26,-30 -14,-46 C-4,-58 14,-56 18,-40 C22,-24 14,-6 0,0 Z M18,-40 L28,-52 L22,-36 Z', C.white, { w: 2.4 }); line(p, 'M-12,-30 Q0,-36 10,-28 M-10,-18 Q0,-22 8,-16', '#c9b896', 1.4); return p; },
    flag(o = {}) { const p = g(); line(p, 'M0,60 L0,-220', INK, 7); line(p, 'M0,60 L0,-220', C.brownLt, 3.4); const f = shape(p, 'M2,-220 L96,-200 L70,-180 L96,-160 L2,-150 Z', o.color || C.saffron, { w: 2.6 }); if (o.mark !== false) circle(p, 40, -186, 11, C.yellow, { w: 1.6 }); tick(t => f.setAttribute('transform', `skewY(${(4 * Math.sin(t * 3 + (o.seed || 0))).toFixed(2)})`)); return p; },
    /** Ram's paduka (wooden sandals), carried on the head or held */
    paduka() { const p = g(); for (const dx of [-18, 18]) { shape(p, `M${dx - 12},-60 C${dx - 16},-30 ${dx - 14},-8 ${dx},0 C${dx + 14},-8 ${dx + 16},-30 ${dx + 12},-60 C${dx + 8},-72 ${dx - 8},-72 ${dx - 12},-60 Z`, C.brownLt, { w: 2.4 }); circle(p, dx, -48, 5, C.gold, { w: 1.4 }); } return p; },
    /** Ram's signet ring (mudrika), large enough to read */
    ring() { const p = g(); el('circle', { cx: 0, cy: -16, r: 14, fill: 'none', stroke: INK, 'stroke-width': 9 }, p); el('circle', { cx: 0, cy: -16, r: 14, fill: 'none', stroke: C.gold, 'stroke-width': 5 }, p); shape(p, 'M-9,-34 L0,-46 L9,-34 L0,-26 Z', C.red, { w: 1.6 }); return p; },
    /** Dronagiri: the mountain Hanuman carries (hold with { upright: true } above the head) */
    mountain(o = {}) { const p = g(), s = o.s ?? 1; const sh = (d, c) => shape(p, d, c, { w: 3 }); sh(`M${-130 * s},0 C${-120 * s},${-90 * s} ${-60 * s},${-150 * s} 0,${-160 * s} C${70 * s},${-150 * s} ${126 * s},${-80 * s} ${130 * s},0 Z`, C.brownLt); sh(`M${-80 * s},${-30 * s} C${-70 * s},${-90 * s} ${-20 * s},${-120 * s} ${20 * s},${-118 * s} C${60 * s},${-100 * s} ${80 * s},${-60 * s} ${70 * s},${-30 * s} Z`, C.stone); for (let i = 0; i < 7; i++) { const x = (-100 + i * 32) * s, y = (-50 - 60 * Math.sin(i / 6 * Math.PI)) * s; shape(p, `M${x},${y} c-14,-10 -10,-30 0,-34 c10,4 14,24 0,34 Z`, i % 2 ? C.leaf : C.green, { w: 1.6 }); circle(p, x + 8 * s, y - 20 * s, 3.4, i % 2 ? C.yellow : C.cream, { w: 1 }); } return p; },
    torch() { const p = g(); shape(p, 'M-4,40 L4,40 L6,-40 L-6,-40 Z', C.brown, { w: 2 }); shape(p, 'M-10,-40 L10,-40 L8,-52 L-8,-52 Z', C.grey, { w: 2 }); p.tip = [0, -54]; return p; },
    scroll() { const p = g(); shape(p, 'M-30,-20 L30,-20 L30,20 L-30,20 Z', C.cream, { w: 2.4 }); circle(p, -30, 0, 8, C.red, { w: 1.6 }); circle(p, 30, 0, 8, C.red, { w: 1.6 }); line(p, 'M-18,-8 L18,-8 M-18,2 L18,2 M-18,10 L8,10', C.brown, 1.4); return p; },
    pot() { const p = g(); shape(p, 'M-26,-6 C-36,-30 -24,-54 -12,-58 L12,-58 C24,-54 36,-30 26,-6 C18,4 -18,4 -26,-6 Z', C.clay, { w: 2.6 }); line(p, 'M-30,-30 L30,-30', C.yellow, 3); return p; },
    fruits() { const p = g(); shape(p, 'M-40,-6 L40,-6 L32,8 L-32,8 Z', C.brownLt, { w: 2.4 }); [[-22, -16, C.red], [-6, -20, C.yellow], [10, -16, C.orange], [24, -14, C.red], [2, -30, C.yellow]].forEach(([x, y, c]) => circle(p, x, y, 10, c, { w: 1.6 })); return p; },
  };

  /** a bow in a figure's hand with a live string. r.draw = 0..1 pulls the string to the other hand; r.arrow = true shows a nocked arrow.
      o: {side:'F' (bow hand), pull:'B' (string hand), len, color} -> {bow, draw, arrow, tipPoint()} */
  function bowRig(fig, o = {}) {
    const side = o.side || 'F', pull = o.pull || (side === 'F' ? 'B' : 'F'), L = fig.L;
    const bow = props.bow({ len: o.len ?? 120, color: o.color });
    fig.hold(side, bow, { upright: true, rot: o.rot || 0 });
    const sg = g(L); const sInk = line(sg, '', INK, 3.2), sCol = line(sg, '', C.cream, 1.6);
    const ar = g(L); const arrowG = props.arrow({ len: 150 }); ar.appendChild(arrowG);
    const R = { bow, draw: 0, arrow: false, fig };
    const PA = pull === 'F' ? fig.armF : fig.armB;
    tick(() => {
      const a = toLayer(bow, bow.tips[0], L), b = toLayer(bow, bow.tips[1], L), grip = toLayer(bow, [0, 0], L), hand = toLayer(PA.end, [0, 0], L);
      const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, n = { x: M.mix(mid.x, hand.x, R.draw), y: M.mix(mid.y, hand.y, R.draw) };
      const d = `M${a.x.toFixed(1)},${a.y.toFixed(1)} L${n.x.toFixed(1)},${n.y.toFixed(1)} L${b.x.toFixed(1)},${b.y.toFixed(1)}`;
      sInk.setAttribute('d', d); sCol.setAttribute('d', d);
      ar.style.display = R.arrow ? '' : 'none';
      if (R.arrow) { const far = Math.hypot(grip.x - n.x, grip.y - n.y) > 12, fx = fig.facing >= 0 ? 1 : -1, ang = far ? M.deg(Math.atan2(grip.y - n.y, grip.x - n.x)) + 90 : (fx > 0 ? 90 : -90); ar.setAttribute('transform', `translate(${n.x.toFixed(1)},${n.y.toFixed(1)}) rotate(${ang.toFixed(1)}) translate(0,${-150 * .2})`); }
      R.nock = n; R.grip = grip; R.aim = M.deg(Math.atan2(grip.y - n.y, grip.x - n.x));
    });
    return R;
  }

  /** an arrow flying from -> to between shot-local times t0..t1, with a bright trail and a spark on arrival.
      o: {from:[x,y], to:[x,y], t0, t1, arc (px of lift), glow (divine arrow), len} -> handle {hitAt} */
  function arrowFly(L, o) {
    const ag = g(L), trail = line(ag, '', o.glow ? '#ffe9a8' : C.cream, o.glow ? 7 : 3, { opacity: .7 }), body = g(ag); body.appendChild(props.arrow({ len: o.len ?? 130 }));
    const sp = g(L); shape(sp, starPath(8, 30, 10), C.yellow, { w: 2 });
    const hal = o.glow ? G.PK.FX.glow(L, { x: 0, y: 0, r: 90, op: 0, flicker: false }) : null;
    tick(t => {
      const k = (t - o.t0) / (o.t1 - o.t0), on = k >= 0 && k <= 1;
      ag.style.display = on ? '' : 'none';
      const kk = M.clamp(k), x = M.mix(o.from[0], o.to[0], kk), y = M.mix(o.from[1], o.to[1], kk) - (o.arc || 0) * Math.sin(kk * Math.PI);
      const k2 = M.clamp(kk + .02), x2 = M.mix(o.from[0], o.to[0], k2), y2 = M.mix(o.from[1], o.to[1], k2) - (o.arc || 0) * Math.sin(k2 * Math.PI);
      const ang = M.deg(Math.atan2(y2 - y, x2 - x)) + 90;
      body.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${ang.toFixed(1)})`);
      const kt = M.clamp(kk - .25), xt = M.mix(o.from[0], o.to[0], kt), yt = M.mix(o.from[1], o.to[1], kt) - (o.arc || 0) * Math.sin(kt * Math.PI);
      trail.setAttribute('d', `M${xt.toFixed(1)},${yt.toFixed(1)} L${x.toFixed(1)},${y.toFixed(1)}`);
      const s = M.env(t, o.t1 - .02, o.t1 + .08, o.t1 + .2, o.t1 + .45);
      sp.setAttribute('transform', `translate(${o.to[0]},${o.to[1]}) scale(${(s * 1.4).toFixed(3)}) rotate(${(t * 90).toFixed(1)})`); sp.style.display = s > .01 ? '' : 'none';
      if (hal) { hal.el.setAttribute('cx', x); hal.el.setAttribute('cy', y); hal.el.setAttribute('opacity', on ? .8 : 0); }
    });
    return { hitAt: o.t1 };
  }

  G.PH = Object.assign(G.PH, { props, bowRig, arrowFly });
})(window);
