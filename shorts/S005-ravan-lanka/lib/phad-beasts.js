/* phad-katha animals: golden deer, horse, elephant, great bird (Jatayu, Garuda, crows).
   Same conventions as figures: floor y = 0, facing +x, b.set({x, floor, facing, k}).
   Legs are joints; b.walk(phase) / b.run(phase) / b.leap(k) / b.flap(phase) animate them. */
(function (G) {
  'use strict';
  const { el, M } = G.PK;
  const { C, INK, tick, shape, line, dots, circle, g, joint, chain } = G.PH;

  function base(L, o) {
    const B = { L, o, x: 0, floor: 0, k: o.scale ?? 1, facing: o.facing ?? 1, lift: 0, seed: o.seed ?? 1 };
    B.root = g(L);
    B.set = s => { Object.assign(B, s); const f = Math.abs(B.facing) < .04 ? .04 * Math.sign(B.facing || 1) : B.facing; B.root.setAttribute('transform', `translate(${B.x.toFixed(1)},${(B.floor + B.lift).toFixed(1)}) scale(${(f * B.k).toFixed(3)},${B.k})`); return B; };
    return B;
  }
  function quadLegs(B, parent, o) {
    const mk = (x, col) => { const A = chain(parent, [x, 0], { L1: o.l1, L2: o.l2, w: o.w, skin: col, hand: false }); const h = joint(A.end, [0, 0]); shape(h, `M${-o.w * .6},${-2} L${o.w * .6},${-2} L${o.w * .8},${o.w * .7} L${-o.w * .7},${o.w * .7} Z`, o.hoof || INK, { w: 2 }); A.hoof = h; return A; };
    B.legHB = mk(-o.span, o.colDk); B.legFB = mk(o.span, o.colDk);
    return mk;
  }
  function quadWalk(B, phase, stride, knee, gallop) {
    const s = a => Math.sin((phase + a) * Math.PI * 2);
    const set = (A, a, kneeSign) => { if (!A) return; const v = s(a); A.pose(stride * v, kneeSign * knee * Math.max(0, -Math.cos((phase + a) * Math.PI * 2))); A.hoof.rot(-(A.r1 + A.r2)); };
    if (gallop) { set(B.legFF, 0, 1); set(B.legFB, .1, 1); set(B.legHF, .5, -1); set(B.legHB, .6, -1); }
    else { set(B.legFF, 0, 1); set(B.legHB, .0, -1); set(B.legFB, .5, 1); set(B.legHF, .5, -1); }
  }

  /** the golden deer (Maricha in disguise). o: {color, spots, scale, facing} b.leap(k 0..1) arcs the body */
  function deer(L, o = {}) {
    const B = base(L, o), col = o.color || C.gold, dk = '#c48a14';
    const body = B.body = joint(B.root, [0, -96]);
    const mk = quadLegs(B, body, { l1: 46, l2: 50, w: 9, span: 44, colDk: dk, hoof: INK });
    shape(body, 'M-70,-6 C-74,-34 -40,-44 0,-42 C40,-44 70,-36 74,-12 C76,10 50,22 0,20 C-50,22 -72,16 -70,-6 Z', col);
    for (let i = 0; i < 16; i++) circle(body, -56 + (i * 37) % 120, -32 + (i * 23) % 44, 4, i % 3 ? C.cream : '#fff6d8', { w: 1 });
    shape(body, 'M-70,-12 C-82,-22 -86,-10 -78,-2 Z', col, { w: 2 });
    B.neck = joint(body, [58, -26]);
    shape(B.neck, 'M-10,8 C-6,-30 4,-60 16,-74 L34,-66 C24,-50 16,-20 12,10 Z', col);
    const hd = B.head = joint(B.neck, [24, -70]);
    shape(hd, 'M-14,-6 C-12,-20 6,-24 20,-14 L42,2 C46,8 40,12 34,10 L6,8 C-6,8 -14,4 -14,-6 Z', col);
    el('path', { d: 'M8,-10 Q14,-15 20,-10 Q14,-6 8,-10 Z', fill: C.cream, stroke: INK, 'stroke-width': 1.4 }, hd); circle(hd, 15, -10, 2, INK, { w: 0 });
    shape(hd, 'M-8,-18 C-18,-30 -14,-40 -6,-34 Z', col, { w: 2 });
    for (const [dx, s] of [[-2, 1], [6, .86]]) { const ant = `M${dx},-20 C${dx - 4},-50 ${dx - 14},-70 ${dx - 22},-84 M${dx - 4},-44 L${dx + 10},-62 M${dx - 10},-62 L${dx - 2},-80 M${dx - 6},-52 L${dx - 24},-60`; line(hd, ant, INK, 6 * s); line(hd, ant, C.gold, 3 * s); }
    B.legFF = mk(48, col); B.legHF = mk(-40, col);
    B.walk = (ph, stride = 24) => { quadWalk(B, ph, stride, 40); B.lift = -3 * Math.abs(Math.sin(ph * Math.PI * 2)) * B.k;  B.set({}); };
    B.run = (ph, stride = 36) => { quadWalk(B, ph, stride, 60, true); B.lift = -10 * Math.abs(Math.sin(ph * Math.PI * 2)) * B.k;  B.set({}); };
    B.leap = k => { const a = Math.sin(k * Math.PI); body.rot(-14 * Math.cos(k * Math.PI)); [B.legFF, B.legFB].forEach(A => A.pose(60 * a, 70 * a)); [B.legHF, B.legHB].forEach(A => A.pose(-50 * a, -40 * a)); B.lift = -120 * a * B.k;  B.set({}); };
    B.stand = () => { [B.legFF, B.legFB, B.legHF, B.legHB].forEach(A => { A.pose(0, 0); A.hoof.rot(0); }); B.lift = 0; body.rot(0);  B.set({}); };
    B.look = deg => B.neck.rot(deg);
    B.stand(); B.set({});
    tick(t => { hd.rot(4 * Math.sin(t * 1.3 + B.seed)); });
    return B;
  }

  /** horse (chariot horse, Ashwamedha horse). o: {color, cloth, plume} */
  function horse(L, o = {}) {
    const B = base(L, o), col = o.color || C.white, dk = '#d9cfb8';
    const body = B.body = joint(B.root, [0, -128]);
    const mk = quadLegs(B, body, { l1: 62, l2: 62, w: 13, span: 62, colDk: dk, hoof: INK });
    shape(body, 'M-96,-10 C-100,-50 -50,-62 0,-58 C50,-62 96,-52 100,-14 C102,16 64,30 0,28 C-64,30 -98,20 -96,-10 Z', col);
    for (let i = 0; i < 10; i++) circle(body, -70 + (i * 41) % 150, -40 + (i * 29) % 50, 5, '#e8dcc0', { w: 0 });
    // tail
    const tl = joint(body, [-96, -26]); shape(tl, 'M0,0 C-30,10 -40,50 -30,100 C-20,70 -12,40 6,10 Z', o.tail || C.ink, { w: 2 }); B.tail = tl;
    // saddle cloth
    shape(body, 'M-40,-58 L40,-58 L44,16 L-44,16 Z', o.cloth || C.red, { w: 3 });
    line(body, 'M-42,10 L42,10', C.yellow, 6); dots(body, 'M-36,-40 L36,-40 M-36,-18 L36,-18', C.yellow, 10, 2.4);
    B.neck = joint(body, [78, -40]);
    shape(B.neck, 'M-16,14 C-10,-30 4,-66 26,-90 L52,-76 C36,-50 26,-16 22,16 Z', col);
    shape(B.neck, 'M-10,-10 C-6,-40 6,-70 24,-92 L18,-96 C0,-72 -14,-40 -18,-4 Z', o.mane || C.red, { w: 2 });
    const hd = B.head = joint(B.neck, [38, -86]);
    shape(hd, 'M-16,-6 C-14,-24 8,-30 26,-18 L60,6 C66,14 60,22 50,20 L10,16 C-6,14 -16,8 -16,-6 Z', col);
    el('path', { d: 'M6,-10 Q14,-16 22,-10 Q14,-5 6,-10 Z', fill: C.cream, stroke: INK, 'stroke-width': 1.4 }, hd); circle(hd, 15, -10, 2.2, INK, { w: 0 });
    shape(hd, 'M-6,-22 L-2,-40 L6,-24 Z', col, { w: 2 });
    line(hd, 'M-6,-4 L52,12 M20,-14 L22,14', C.red, 3);
    if (o.plume !== false) shape(hd, 'M-4,-24 C-10,-50 4,-64 14,-60 C8,-50 6,-38 4,-24 Z', o.plume || C.saffron, { w: 2 });
    B.legFF = mk(70, col); B.legHF = mk(-60, col);
    B.walk = (ph, stride = 22) => { quadWalk(B, ph, stride, 50); B.lift = -3 * Math.abs(Math.sin(ph * Math.PI * 2)) * B.k; tl.rot(6 * Math.sin(ph * Math.PI * 2));  B.set({}); };
    B.run = (ph, stride = 38) => { quadWalk(B, ph, stride, 70, true); B.lift = -12 * Math.abs(Math.sin(ph * Math.PI * 2)) * B.k; body.rot(-3 * Math.sin(ph * Math.PI * 2)); tl.rot(-20 + 10 * Math.sin(ph * Math.PI * 4));  B.set({}); };
    B.stand = () => { [B.legFF, B.legFB, B.legHF, B.legHB].forEach(A => { A.pose(0, 0); A.hoof.rot(0); }); B.lift = 0; body.rot(0);  B.set({}); };
    B.rear = k => { body.rot(-28 * k); B.legFF.pose(70 * k, 80 * k); B.legFB.pose(50 * k, 90 * k); B.lift = 0;  B.set({}); };
    B.stand(); B.set({});
    tick(t => hd.rot(3 * Math.sin(t * 1.1 + B.seed)));
    return B;
  }

  /** elephant (royal procession, Airavata). o: {color, cloth, howdah, tusks} */
  function elephant(L, o = {}) {
    const B = base(L, o), col = o.color || '#8d8a84', dk = '#77736c';
    const body = B.body = joint(B.root, [0, -150]);
    const mk = quadLegs(B, body, { l1: 70, l2: 60, w: 34, span: 70, colDk: dk, hoof: C.cream });
    shape(body, 'M-120,0 C-130,-80 -60,-120 10,-116 C80,-114 120,-80 118,-10 C116,36 70,50 0,48 C-70,50 -118,40 -120,0 Z', col);
    shape(body, 'M-120,-6 C-134,0 -138,30 -130,50 L-124,50 C-126,30 -122,10 -116,2 Z', col, { w: 2 });
    shape(body, 'M-60,-114 L60,-112 L70,30 L-70,30 Z', o.cloth || C.red, { w: 3 });
    el('path', { d: 'M-66,22 L66,22 L70,30 L-70,30 Z', fill: C.yellow, stroke: INK, 'stroke-width': 2 }, body);
    for (let i = 0; i < 6; i++) shape(body, `M${-64 + i * 22},30 l11,18 l11,-18 Z`, C.yellow, { w: 1.6 });
    dots(body, 'M-50,-80 L50,-80 M-56,-40 L56,-40 M-58,0 L58,0', C.yellow, 12, 3);
    if (o.howdah) { shape(body, 'M-50,-114 L50,-114 L44,-176 L-44,-176 Z', C.gold, { w: 3 }); shape(body, 'M-54,-176 C-40,-220 40,-220 54,-176 Z', C.red, { w: 3 }); for (const x of [-30, 0, 30]) shape(body, G.PH.arch(x, -122, 20, 44), C.redDk, { w: 2 }); circle(body, 0, -214, 6, C.gold, { w: 1.4 }); }
    const hd = B.head = joint(body, [112, -60]);
    shape(hd, 'M-30,-50 C-10,-80 40,-70 50,-30 C58,0 50,30 40,40 L10,40 C-10,30 -30,0 -30,-50 Z', col);
    shape(hd, 'M-24,-46 C-60,-40 -70,10 -40,40 C-20,50 -6,30 -10,0 C-12,-20 -16,-36 -24,-46 Z', dk, { w: 2.6 });
    shape(hd, 'M-6,-56 C10,-74 36,-70 44,-46 L30,-40 C22,-56 6,-58 -6,-50 Z', o.cloth || C.red, { w: 2 }); dots(hd, 'M0,-58 Q20,-70 38,-50', C.yellow, 8, 2);
    el('path', { d: 'M24,-28 Q32,-34 40,-28 Q32,-23 24,-28 Z', fill: C.cream, stroke: INK, 'stroke-width': 1.4 }, hd); circle(hd, 33, -28, 2.4, INK, { w: 0 });
    const trunkInk = line(hd, '', INK, 26), trunk = line(hd, '', col, 19);
    if (o.tusks !== false) shape(hd, 'M30,28 C50,44 70,44 84,30 C70,52 46,54 26,38 Z', C.cream, { w: 2.2 });
    B.trunk = { curl: 0 };
    tick(t => { const c = B.trunk.curl, s = Math.sin(t * 1.2 + B.seed) * 8; const d = `M40,20 C60,60 ${66 + s},${110 - 60 * c} ${56 + s + 30 * c},${150 - 110 * c} C${50 + s + 40 * c},${170 - 160 * c} ${40 + 30 * c},${172 - 170 * c} ${34 + 20 * c},${160 - 170 * c}`; trunkInk.setAttribute('d', d); trunk.setAttribute('d', d); });
    B.legFF = mk(82, col); B.legHF = mk(-70, col);
    B.walk = (ph, stride = 14) => { quadWalk(B, ph, stride, 18); B.lift = -2 * Math.abs(Math.sin(ph * Math.PI * 2)) * B.k; hd.rot(3 * Math.sin(ph * Math.PI * 2));  B.set({}); };
    B.stand = () => { [B.legFF, B.legFB, B.legHF, B.legHB].forEach(A => { A.pose(0, 0); A.hoof.rot(0); }); B.lift = 0;  B.set({}); };
    B.stand(); B.set({});
    return B;
  }

  /** great bird. o: {kind:'jatayu'|'garuda'|'crow', color, scale} b.flap(phase), b.spread(k), b.fall(k) */
  function bird(L, o = {}) {
    const B = base(L, o), kind = o.kind || 'jatayu';
    const col = o.color || { jatayu: C.brown, garuda: C.saffron, crow: C.ink }[kind], wing = o.wing || { jatayu: '#5a3418', garuda: C.red, crow: '#2a2420' }[kind];
    const body = B.body = joint(B.root, [0, -110]);
    B.wingB = joint(body, [-6, -36]); shape(B.wingB, 'M0,0 C-40,-60 -120,-100 -200,-100 C-170,-80 -150,-60 -140,-40 C-110,-30 -60,-10 0,10 Z', wing, { w: 3 });
    const legs = []; for (const x of [-6, 10]) { const lg = g(body); line(lg, `M${x},30 L${x + 4},100`, INK, 8); line(lg, `M${x},30 L${x + 4},100`, C.yellow, 4); shape(lg, `M${x + 4},100 l14,4 M${x + 4},100 l-10,6 M${x + 4},100 l2,10`, 'none', { w: 3 }); legs.push(lg); }
    B.legs = legs;
    shape(body, 'M-80,-10 C-60,-50 20,-60 60,-40 C80,-26 80,10 50,30 C10,46 -50,40 -110,20 C-120,10 -100,0 -80,-10 Z', col);
    for (let i = 0; i < 5; i++) line(body, `M${-60 + i * 22},${-20} q10,16 -2,30`, '#00000040', 2);
    shape(body, 'M-110,16 L-170,10 L-160,30 L-176,40 L-108,30 Z', wing, { w: 2.4 });
    const nk = B.neck = joint(body, [52, -36]);
    if (kind === 'jatayu') shape(nk, 'M-14,10 C-24,-10 -10,-30 6,-34 C20,-30 30,-14 22,8 Z', C.cream, { w: 2.4 });
    const hd = B.head = joint(nk, [10, -40]);
    shape(hd, 'M-14,6 C-18,-14 -4,-28 12,-26 C26,-22 30,-10 28,0 C20,10 -4,14 -14,6 Z', kind === 'jatayu' ? '#c8483a' : col, { w: 2.6 });
    shape(hd, 'M24,-14 C40,-14 50,-2 42,14 C40,6 34,2 24,4 Z', C.yellow, { w: 2.2 });
    el('path', { d: 'M4,-14 Q10,-19 16,-14 Q10,-10 4,-14 Z', fill: C.cream, stroke: INK, 'stroke-width': 1.4 }, hd); circle(hd, 11, -14, 2, INK, { w: 0 });
    if (kind === 'garuda') shape(hd, 'M-10,-20 L-4,-44 L4,-28 L10,-48 L14,-26 Z', C.yellow, { w: 2 });
    B.wingF = joint(body, [4, -30]); shape(B.wingF, 'M0,0 C-30,-70 -110,-130 -220,-140 C-180,-110 -160,-80 -150,-50 C-120,-34 -60,-10 0,14 Z', wing, { w: 3 });
    for (let i = 0; i < 6; i++) line(B.wingF, `M${-40 - i * 26},${-30 - i * 16} L${-60 - i * 26},${10 - i * 10}`, col, 3);
    B.flap = ph => { const s = Math.sin(ph * Math.PI * 2); B.wingF.rot(-30 + 50 * s); B.wingB.rot(-26 + 46 * s); B.lift = (-10 * s) * B.k;  B.set({}); };
    B.spread = k => { B.wingF.rot(-40 * k); B.wingB.rot(-34 * k);  B.set({}); };
    B.fold = () => { B.wingF.rot(40); B.wingB.rot(36); };
    B.fall = k => { body.rot(70 * k); B.wingF.rot(50 * k); B.wingB.rot(-60 * k);  B.set({}); };
    B.fold(); B.set({});
    tick(t => hd.rot(4 * Math.sin(t * 1.5 + B.seed)));
    return B;
  }

  G.PH = Object.assign(G.PH, { beasts: { deer, horse, elephant, bird } });
})(window);
