/* lines 1-23: the ashram, the question, the qualities */
function ashram(sh) {
  const sky = sh.layer(.6), back = sh.layer(.86), act = sh.layer(1);
  S.sky(sky, { mode: 'day', x0: -300, x1: 2220, y0: -100, y1: 820, sun: { x: 1650, y: 190, r: 52 }, clouds: 3, sx0: 200, sx1: 1500, ys: 110, ye: 260 });
  S.ground(back, { x0: -300, x1: 2220, y: 770, color: C.green, fx0: 0, fx1: 1920, flowers: 26, h: 400 });
  S.forest(back, { x0: -200, x1: 520, floor: 780, n: 4, s: .86, seed: 11 });
  S.tree(back, { x: 1790, floor: 800, kind: 'peepal', s: 1.1, birds: 2 });
  S.hut(back, { x: 1500, floor: 800, s: 1.15 });
  S.tulsi(back, 1280, 830, .9); S.rangoli(back, 900, 872, 70);
  sh.deer = beasts.deer(back, { scale: .55 }).set({ x: 330, floor: 820 });
  return act;
}
// shot A: lines 1-14
F.shot({ from: 0, to: st(15) - .3,
  camKeys: [[0, 960, 540, 1.0], [st(3), 960, 540, 1.04], [st(4), 700, 600, 1.35, 'inOut'], [st(5) - .6, 700, 600, 1.35], [st(5) + .8, 960, 540, 1.0, 'inOut'],
    [st(7), 900, 590, 1.22, 'inOut'], [st(11) - .3, 900, 590, 1.26], [st(11) + .8, 960, 540, 1.04, 'inOut'], [st(14), 1050, 520, 1.1], [st(15) - .3, 1050, 520, 1.16]],
  build(sh) {
    const act = ashram(sh);
    sh.val = cast.valmiki(act, { scale: .86, lower: 'sit', seed: 4 }).set({ x: 640, floor: 860 });
    shape(act, 'M520,862 h250 l16,22 h-282 Z', C.ochreDk);
    sh.aura = FX.aura(act, { x: 1180, y: 560, r: 250, level: 0 });
    sh.nar = narad(act, { scale: .88, facing: -1, seed: 8 });
    sh.ramMedal = medal(act, 960, 300, 150, a => { cast.ram(a, { scale: .55, quiver: false }).set({ x: 0, floor: 190 }); }, C.ochre);
    const clip = el('clipPath', { id: 'medclip' }, F.defs); el('circle', { r: 100 }, clip); sh.ramMedal.g.firstChild.lastChild.setAttribute('clip-path', 'url(#medclip)');
    sh.asks = [[6, 0, EMB.bow], [7, .0, EMB.scale], [7, .55, EMB.book], [8, .0, EMB.lotus], [8, .5, EMB.moon], [9, .0, EMB.sea], [9, .55, EMB.hill], [10, .1, EMB.fire]]
      .map(([n, f, d], i) => ({ t0: st(n) + (en(n) - st(n)) * f, m: medal(act, 520 + i * 125 + (i % 2) * 6, 340 + (i % 2) * 70, 52, d, d === EMB.moon ? C.indigo : C.cream) }));
    const fl = frame(sh, { band: false }); seriesTag(sh);
    FX.title(sh, sh.layer(0), { title: 'ऐसा कौन है?', sub: 'रामायण · भाग १', t0: LINES[4].e + .15, t1: st(5) + .6, y: 330 });
  },
  update(sh, t) {
    // Narad comes down from the sky in the first line, then stands
    const k = M.seg(t, st(1) + 3.2, st(1) + 6.2, 'out');
    sh.nar.set({ x: 1180, floor: M.mix(250, 860, k) }); sh.nar.root.style.opacity = M.seg(t, st(1) + 3.0, st(1) + 3.8);
    sh.aura.level = M.env(t, st(1) + 3.0, st(1) + 3.8, st(2), st(2) + 1.5); sh.aura.y = M.mix(250, 860, k) - 280;
    sh.val.pose(mix(POSES.lap, POSES.namaste, M.env(t, st(1) + 5.4, st(1) + 6.4, st(2), st(2) + 1) + M.seg(t, st(5) + 3, st(5) + 4)));
    sh.val.pose({ head: 14 * M.env(t, st(2), st(2) + 1, st(3), st(3) + 1), eye: 1 - .5 * M.env(t, st(2), st(2) + 1, st(2) + 4, st(3)) });
    const asking = (t > st(6) && t < en(10)) || (t > st(11) && t < en(11));
    sh.val.speak(asking);
    if (t > st(6) && t < en(10)) sh.val.pose(mix(POSES.lap, { armF: [40, 96], armB: [14, 70], gripF: 'open' }, M.seg(t, st(6), st(6) + .8)));
    sh.nar.speak((t > st(12) + 3.6 && t < en(12)) || (t > st(13) && t < en(14)));
    sh.nar.pose(mix(POSES.stand, POSES.bless, M.env(t, st(12) + 2.6, st(12) + 3.4, en(14), en(14) + 1)));
    sh.nar.pose({ head: 6 * M.env(t, st(6), st(7), st(10), en(10)), expr: t > st(12) + 2 ? 'joy' : 'calm' });
    sh.ramMedal.pop((t - (en(14) - 1.0)) / .8);
    sh.deer.look(10 * Math.sin(t * .5));
    sh.asks.forEach(o => { o.m.pop((t - o.t0) / .6); if (t > en(10) + .3) o.m.g.style.opacity = 1 - M.seg(t, en(10) + .3, en(10) + 1); });
  },
});
// shot B: lines 15-22, Ram and the qualities appearing round them
F.shot({ from: st(15) - .3, to: st(23) - .3, transition: 'fade', tdur: .6,
  camKeys: [[0, 960, 540, 1.0], [st(23) - st(15), 960, 530, 1.08]],
  build(sh) {
    const back = sh.layer(.92), act = sh.layer(1), T0 = st(15) - .3;
    BG.gold(back, 40);
    S.ground(back, { x0: -100, x1: 2020, y: 820, color: C.green, flowers: 18, fx0: 80, fx1: 1840, h: 200 });
    sh.aura = FX.aura(act, { x: 960, y: 560, r: 300, level: .9 });
    sh.ram = cast.ram(act, { scale: 1.0, seed: 1 }).set({ x: 950, floor: 862 });
    sh.bow = sh.ram.hold('F', props.bow({ len: 150 }), { upright: true }); sh.bow.style.opacity = 0;
    const spot = [[330, 260], [330, 540], [620, 230], [1300, 230], [1590, 260], [1590, 540], [620, 560], [1300, 560]];
    const at = (n, f = 0) => st(n) + (en(n) - st(n)) * f - T0;
    const list = [
      [at(15, 0), 0, EMB.conch, at(17)], [at(15, .62), 1, EMB.lotus, at(17)], [at(16, .35), 6, EMB.bow, at(17)],
      [at(17, 0), 2, EMB.scale, at(19)], [at(17, .5), 3, EMB.book, at(19)], [at(18, 0), 4, EMB.lotus, at(19)],
      [at(19, 0), 5, EMB.sea, at(20)],
      [at(20, .35), 0, EMB.sea, at(22)], [at(20, .66), 4, EMB.hill, at(22)], [at(21, 0), 1, EMB.crown, at(22)], [at(21, .55), 5, EMB.moon, at(22), C.indigo],
      [at(22, 0), 0, EMB.fire, 1e9], [at(22, .26), 4, EMB.earth, 1e9], [at(22, .5), 1, EMB.gold, 1e9], [at(22, .74), 5, EMB.scale, 1e9],
    ];
    sh.meds = list.map(([t0, i, draw, t1, bg]) => ({ t0, t1, m: medal(act, spot[i][0], spot[i][1], 112, draw, bg) }));
    sh.kau = cast.kaushalya(act, { scale: .66, facing: 1, seed: 5 }).set({ x: 600, floor: 862 });
    sh.good = [0, 1, 2].map(i => cast.sage(act, { scale: .5, facing: -1, seed: 30 + i }).set({ x: 1900, floor: 862 }));
    frame(sh, { band: false }); seriesTag(sh);
  },
  update(sh, t) {
    const T = t + st(15) - .3;
    sh.meds.forEach(o => { o.m.pop((t - o.t0) / .6); if (t > o.t1 - .2) o.m.g.style.opacity = 1 - M.seg(t, o.t1 - .2, o.t1 + .3); });
    sh.bow.style.opacity = M.seg(T, st(16), st(16) + .5);
    sh.ram.pose(mix(POSES.hold_bow, POSES.bless, M.seg(T, st(17), st(17) + 1)));
    sh.ram.pose({ eye: 1 - .5 * M.env(T, st(18), st(18) + .6, st(18) + 3, st(18) + 3.6) });
    show(sh.kau.root, M.env(T, st(20), st(20) + .5, st(21) - .3, st(21) + .3)); to(sh.kau, T, st(20) + .6, 'namaste');
    sh.good.forEach((g_, i) => { walk(g_, T, st(19), st(19) + 3.6, 1900 + i * 150, 1180 + i * 150); show(g_.root, 1 - M.seg(T, st(20) - .4, st(20) + .1)); if (T > st(19) + 3.6) g_.pose(POSES.namaste); });
    sh.aura.level = .6 + .4 * M.seg(T, st(22), st(22) + 1);
  },
});
// shot C: line 23, back to the ashram
F.shot({ from: st(23) - .3, to: st(24) - .3, transition: 'fade', tdur: .6,
  camKeys: [[0, 1000, 580, 1.2], [st(24) - st(23), 940, 550, 1.06]],
  build(sh) {
    const act = ashram(sh);
    sh.val = cast.valmiki(act, { scale: .86, lower: 'sit', seed: 4 }).set({ x: 640, floor: 860 });
    sh.nar = narad(act, { scale: .88, facing: -1, seed: 8 }).set({ x: 1180, floor: 860 });
    frame(sh, { band: false }); seriesTag(sh);
  },
  update(sh, t) {
    sh.val.pose(POSES.namaste); sh.nar.speak(t > .5);
    sh.nar.pose(mix(POSES.stand, POSES.bless, M.seg(t, 3.0, 4.0)));
  },
});
