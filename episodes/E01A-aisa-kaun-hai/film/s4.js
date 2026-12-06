/* lines 66-89: the war, the return, what is still to come, the answer */
scroll({ from: st(66) - .3, to: st(76) - .3, panels: [
  [66, 'sea', p => { shore(p.b, p.X); const r = p.add('ram_exile', 330, { scale: .9 }), su = p.add('sugriv', 130, { scale: .72 }); const bow = PH.bowRig(r, { side: 'F', len: 125 });
    for (let i = 0; i < 5; i++) PH.arrowFly(p.a, { from: [p.x(430), 540], to: [p.x(900 + i * 180), 700 + (i % 2) * 60], t0: p.local(3.6 + i * .5), t1: p.local(4.2 + i * .5), arc: 160, glow: true });
    const flash = FX.glow(p.a, { x: p.x(1300), y: 700, r: 520, kind: 'warm', op: 0, flicker: false });
    return t => { if (t < 2.6) to(r, t, .2, 'namaste'); else { r.pose(POSES.draw_bow); bow.arrow = true; bow.draw = .4 + .6 * Math.abs(Math.sin(t * 4)); } flash.el.setAttribute('opacity', (.7 * M.seg(t, 4.2, 6.4)).toFixed(3)); }; }],
  [67, 'sea', p => { shore(p.b, p.X); const sa = p.add('king', 760, { skin: C.waterLt, facing: -1, jama: C.water, turban: C.white, scale: .94, floor: 900 }); const r = p.add('ram_exile', 330, { scale: .88 });
    const br = g(p.a); S.bridge(br, { x0: p.x(900), x1: p.x(1840), y: 760, n: 8, mark: true }); const stones = [...br.querySelectorAll('g')];
    const nal = p.add('vanara', 640, { scale: .6, floor: 830 });
    return t => { const up = M.seg(t, 0, 1.4, 'out'); sa.set({ floor: M.mix(1250, 880, up) }); to(sa, t, 1.4, 'namaste'); sa.speak(t > 1.6 && t < 2.8); show(sa.root, 1 - M.seg(t, 2.6, 3.0)); show(nal.root, M.seg(t, 2.9, 3.3)); to(nal, t, 3.1, 'carry'); show(br, M.seg(t, 2.9, 4.2)); br.setAttribute('transform', `translate(${p.x(900)},${760 + 60 * (1 - M.seg(t, 2.9, 4.2))}) scale(1.0,1.9) translate(${-p.x(900)},-760)`); r.pose(POSES.bless); }; }],
  [68, 'dusk', p => { S.lanka(p.b, { x0: p.x(1100), x1: p.x(1840), floor: 790, h: 300 }); const r = p.add('ram_exile', 380, { scale: .92 }); const bow = PH.bowRig(r, { side: 'F', len: 125 });
    const w = tip(p.a), rv = p.add('ravan', 1180, { layer: w, facing: -1, scale: .92 });
    PH.arrowFly(p.a, { from: [p.x(480), 550], to: [p.x(1170), 560], t0: p.local(1.5), t1: p.local(1.95), arc: 20, glow: true });
    return t => { r.pose(POSES.draw_bow); bow.draw = 1 - M.seg(t, 1.5, 1.58); bow.arrow = t < 1.5; rv.pose(t < 1.95 ? POSES.angry : POSES.grieve); w.fall(82 * M.seg(t, 2.0, 2.9, 'in'), p.x(1240), FL); }; }],
  [69, 'court', p => { const r = p.add('ram_exile', 560, { scale: .9 }), s_ = p.add('sita_exile', 1260, { facing: -1, scale: .82 });
    const crowd = [0, 1, 2, 3].map(i => p.add(['vanara', 'vibhishan', 'jambavan', 'vanara'][i], 760 + i * 120, { scale: .46, floor: 805, facing: i < 2 ? -1 : 1 }));
    return t => { r.pose({ head: 16 * M.seg(t, .6, 1.8) * (1 - M.seg(t, 3, 3.6)), expr: t > 3 ? 'angry' : 'calm' }); if (t > 3) { r.set({ facing: -1 }); r.speak(t < 6); } s_.pose(mix(POSES.namaste, POSES.grieve, M.seg(t, 4.2, 5.4))); }; }],
  [70, 'night', p => { const fire = g(p.a); const s_ = p.add('sita_exile', 640, { scale: .84 }); S.fire(fire, { x: p.x(1250), y: 860, w: 420, h: 520, seed: 9 });
    // told, not shown: Sita walks toward the fire; the light takes the frame before they meet
    const flash = FX.glow(p.a, { x: p.x(1100), y: 560, r: 900, kind: 'warm', op: 0, flicker: false });
    return t => { to(s_, t, 0, 'namaste', .6); s_.set({ x: M.mix(p.x(640), p.x(1000), M.seg(t, 1.4, 3.8)) }); if (t > 1.4 && t < 3.8) s_.walk(t * .9, { arms: false }); show(s_.root, 1 - M.seg(t, 3.4, 4.3)); flash.el.setAttribute('opacity', (M.seg(t, 2.8, 4.4)).toFixed(3)); }; }],
  [71, 'gold', p => { S.fire(p.a, { x: p.x(640), y: 880, w: 300, h: 330, seed: 3 });
    const ag = p.add('king', 640, { skin: C.orange, jama: C.red, turban: C.yellow, scale: .94 }), s_ = p.add('sita', 930, { scale: .82 }), r = p.add('ram_exile', 1300, { facing: -1, scale: .9 });
    const au = FX.aura(p.b, { x: p.x(930), y: 580, r: 220, level: 1 }); FX.petals(p.a, { x0: p.x(100), x1: p.x(1700), y0: 40, y1: 820, n: 40, t0: p.local(4.5), t1: 1e9 });
    return t => { to(ag, t, .4, 'offer'); ag.speak(t > .6 && t < 3); to(s_, t, .5, 'namaste'); to(r, t, 3, 'offer'); r.pose({ expr: 'joy' }); }; }],
  [72, 'court', p => { S.throne(p.b, { x: p.x(1220), floor: FL, s: .95 }); const v = p.add('vibhishan', 1214, { lower: 'seat', facing: -1, scale: .86 }), r = p.add('ram_exile', 720, { scale: .9 }), s_ = p.add('sita', 460, { scale: .8 });
    const dev = [0, 1, 2].map(i => p.add('king', 420 + i * 480, { skin: C.skin, jama: [C.pink, C.yellow, C.green][i], scale: .38, floor: 380 }));
    const au = dev.map((_, i) => FX.aura(p.b, { x: p.x(420 + i * 480), y: 290, r: 100, level: .7 }));
    return t => { dev.forEach(d => d.pose(POSES.bless)); v.pose(POSES.lap); to(r, t, 2.6, 'bless'); to(v, t, 3.4, 'namaste', .8, 'lap'); s_.pose(POSES.namaste); }; }],
  [73, 'day', p => { const v = [0, 1, 2, 3].map(i => { const w = tip(p.a); return { w, f: p.add('vanara', 200 + i * 190, { layer: w, scale: .56, seed: 60 + i }), x: p.x(200 + i * 190) }; });
    const vim = vimana(p.a, 1.1); const r = p.add('ram_exile', 0, { layer: vim.front, scale: .44, floor: -6 }), s_ = p.add('sita', 0, { layer: vim.front, scale: .4, floor: -6, facing: -1 }), l = p.add('lakshman_exile', 0, { layer: vim.front, scale: .4, floor: -6 }); r.set({ x: -10 }); s_.set({ x: 100 }); l.set({ x: -130 });
    return t => { v.forEach((o, i) => { const k = M.seg(t, .8 + i * .3, 1.8 + i * .3, 'back'); o.w.fall(82 * (1 - k), o.x, FL); if (t > 2.6) o.f.pose(POSES.both_up); });
      const up = M.seg(t, 4.2, p.dur, 'inOut'); vim.set(p.x(1350 + 100 * up), 720 - 400 * up); }; }],
  [74, 'forest', p => { S.hut(p.b, { x: p.x(1400), floor: 820, s: 1.2 }); const bh = p.add('sage', 1100, { facing: -1, scale: .78 }), r = p.add('ram_exile', 700, { scale: .88 }), h = p.add('hanuman', 360, { scale: .76 });
    return t => { to(bh, t, .3, 'bless'); to(r, t, .5, 'namaste'); if (t > 2.4) { r.set({ facing: -1 }); r.pose(POSES.point); const k = M.seg(t, 3.2, 4.8, 'in'); h.set({ x: p.x(360 - 500 * k), floor: FL - 500 * k, facing: -1 }); h.pose(k > .02 ? POSES.fly : POSES.namaste); } }; }],
  [75, 'court', p => { S.toran(p.b, { x0: p.x(120), x1: p.x(1720), y: 190 }); S.throne(p.b, { x: p.x(900), floor: FL, s: 1.0 });
    const ex = p.add('ram_exile', 906, { lower: 'seat', scale: .88 }), r = p.add('ram', 906, { lower: 'seat', scale: .88, quiver: false }), s_ = p.add('sita', 1150, { facing: -1, scale: .8 });
    const bro = [['bharat', 380], ['lakshman', 560], ['shatrughna', 1440]].map(([n, u]) => p.add(n, u, { scale: .76, facing: u > 900 ? -1 : 1 }));
    FX.petals(p.a, { x0: p.x(100), x1: p.x(1700), y0: 40, y1: 820, n: 50, t0: p.local(5.4), t1: 1e9 });
    return t => { const k = M.seg(t, 4.0, 4.8); show(ex.root, 1 - k); show(r.root, k); ex.pose(POSES.lap); r.pose(mix(POSES.lap, POSES.bless, M.seg(t, 5.6, 6.6))); bro.forEach(b => b.pose(POSES.namaste)); s_.pose(POSES.namaste); }; }],
] });
// shot: line 76, Narad turns to the future
F.shot({ from: st(76) - .3, to: st(77) - .3, transition: 'dip', tdur: .8, camKeys: [[0, 1000, 580, 1.18], [st(77) - st(76), 1040, 540, 1.06]],
  build(sh) { const act = ashram(sh); sh.val = cast.valmiki(act, { scale: .86, lower: 'sit', seed: 4 }).set({ x: 640, floor: 860 }); sh.nar = narad(act, { scale: .88, facing: -1, seed: 8 }).set({ x: 1180, floor: 860 }); frame(sh, { band: false }); seriesTag(sh); },
  update(sh, t) { sh.val.pose(POSES.namaste); sh.nar.speak(t > .4); sh.nar.set({ facing: t > 2.8 ? 1 : -1 }); sh.nar.pose(mix(POSES.stand, POSES.point, M.seg(t, 3, 3.8))); } });
const family = (p, u, s = .62) => [p.add('villager', u, { scale: s }), p.add('village_woman', u + 150, { scale: s * .96, facing: -1 }), p.add('villager', u + 75, { scale: s * .6, build: 'child', child: true, turban: C.yellow, moustache: false })];
scroll({ from: st(77) - .3, to: st(84) - .3, panels: [
  [77, 'day', p => { S.house(p.b, { x: p.x(300), floor: 800, w: 380, h: 300 }); S.house(p.b, { x: p.x(1540), floor: 800, w: 380, h: 300 }); const f = [...family(p, 620), ...family(p, 1060)];
    return t => f.forEach((x, i) => { x.pose({ expr: 'joy', armF: [20 + 40 * Math.max(0, Math.sin(t * 2 + i * 2)), 60] }); }); }],
  [78, 'dusk', p => { S.house(p.b, { x: p.x(920), floor: 800, w: 520, h: 360 }); const old = p.add('villager', 460, { scale: .72, beard: 'white' }), son = p.add('villager', 720, { scale: .76, facing: -1 }), w = p.add('village_woman', 1180, { scale: .74 }), hu = p.add('villager', 1420, { scale: .76, facing: -1 });
    return t => { to(son, t, .6, 'namaste'); to(old, t, 1.4, 'bless'); to(w, t, 3, 'namaste'); to(hu, t, 3.4, 'bless'); }; }],
  [79, 'day', p => { S.water(p.b, { x0: p.x(1100), x1: p.x(1840), y: 800, h: 240, kind: 'river', fish: 3, fx0: p.x(1140), fx1: p.x(1800) }); const h = g(p.b); S.house(h, { x: p.x(380), floor: 800, w: 460, h: 330 }); S.yajna(p.a, { x: p.x(760), y: 850, s: 1.0 });
    const w = p.add('village_woman', 960, { scale: .72 }), c = p.add('villager', 1500, { scale: .6, floor: 880 }); const pot = w.hold('F', props.pot(), { upright: true }); const f = family(p, 260);
    return t => { w.pose({ armF: [40, 70] }); c.pose({ armF: [60 + 30 * Math.sin(t * 3), 40], expr: 'joy' }); f.forEach(x => x.pose({ expr: 'joy' })); }; }],
  [80, 'day', p => { S.palace(p.b, { x: p.x(920), floor: 800, w: 900, h: 420 }); for (let i = 0; i < 9; i++) { const k = g(p.a, { transform: `translate(${p.x(200 + i * 62 + (i > 4 ? 1100 : 0) - (i > 4 ? 300 : 0))},${850 - (i % 2) * 26}) scale(1.5)` }); k.appendChild(props.pot()); }
    const v = [p.add('villager', 780, { scale: .7 }), p.add('village_woman', 1040, { scale: .68, facing: -1 })]; const au = FX.aura(p.b, { x: p.x(920), y: 260, r: 160, level: .6 });
    return t => { v.forEach(x => to(x, t, 1, 'offer')); au.level = .4 + .5 * M.seg(t, 2.5, 4); }; }],
  [81, 'open', p => { S.yajna(p.a, { x: p.x(560), y: 850, s: 2.0, seed: 6 }); const r = p.add('ram', 320, { scale: .86, quiver: false, lower: 'kneel' }); const br = [p.add('brahmin', 820, { facing: -1, scale: .72 }), p.add('sage', 990, { facing: -1, scale: .72 })];
    const cows = [0, 1, 2].map(i => cow(p.a, p.x(1240 + i * 220), i % 2 ? 820 : 870, .9, -1, i === 1 ? C.ochreDk : C.white)); const gold = medal(p.a, p.x(880), 300, 100, EMB.gold);
    return t => { to(r, t, .4, 'offer'); br.forEach(x => to(x, t, 1.4, 'bless')); cows.forEach((c, i) => show(c, M.seg(t, 2.6 + i * .5, 3.2 + i * .5))); gold.pop((t - 5.4) / .6); }; }],
  [82, 'court', p => { const kings = [0, 1, 2].map(i => p.add('king', 260 + i * 190, { scale: .56, floor: 815, turban: [C.yellow, C.white, C.orange][i], jama: [C.red, C.green, C.purple][i] }));
    const four = [p.add('brahmin', 940, { scale: .74, facing: -1 }), p.add('soldier', 1170, { scale: .74, facing: -1 }), p.add('villager', 1400, { scale: .74, facing: -1, turban: C.yellow }), p.add('kevat', 1630, { scale: .74, facing: -1 })];
    four[0].hold('F', props.scroll(), { upright: true }); four[1].hold('F', props.sword(), { rot: 180 }); four[2].hold('F', props.pot(), { upright: true });
    return t => { kings.forEach((k, i) => show(k.root, M.seg(t, .3 + i * .5, .9 + i * .5))); four.forEach((x, i) => { show(x.root, M.seg(t, 2.6 + i * .4, 3.2 + i * .4)); x.pose({ armF: [36, 60] }); }); }; }],
  [83, 'night', p => { const au = FX.aura(p.b, { x: p.x(920), y: 560, r: 300, level: 1 }); const r = p.add('ram', 920, { scale: .94, quiver: false }); FX.petals(p.a, { x0: p.x(100), x1: p.x(1700), y0: 40, y1: 820, n: 40, t0: p.local(1), t1: 1e9 });
    return t => { to(r, t, .6, 'bless'); const up = M.seg(t, 2.4, 5.2); r.set({ floor: FL - 190 * up }); au.y = 560 - 190 * up; show(r.root, 1 - .5 * M.seg(t, 3.8, 5.4)); }; }],
] });
scroll({ from: st(84) - .3, to: st(87) - .3, panels: [
  [84, 'gold', p => { lamp(p.a, p.x(620), 830, 1.7); const rd = p.add('brahmin', 900, { lower: 'sit', scale: .96 }); const sc = rd.hold('F', props.scroll(), { upright: true, s: 1.4 }); const au = FX.aura(p.b, { x: p.x(920), y: 640, r: 260, level: .7 });
    return t => { rd.pose({ armF: [44, 70], armB: [34, 80], head: 10 }); rd.speak(t > .3); }; }],
  [85, 'gold', p => { const old = p.add('brahmin', 760, { scale: .8, beard: 'white', hairColor: '#e8e2d2' }), w = p.add('village_woman', 1000, { scale: .76, facing: -1 }), c = p.add('villager', 880, { scale: .46, child: true, build: 'child', moustache: false }), s2 = p.add('villager', 520, { scale: .78 });
    const au = FX.aura(p.b, { x: p.x(780), y: 560, r: 300, level: 0 });
    return t => { au.level = M.seg(t, 2, 3.5); [old, w, c, s2].forEach(x => { to(x, t, 2.4, 'namaste'); x.pose({ expr: 'joy' }); }); }; }],
  [86, 'gold', p => { const four = [p.add('brahmin', 360, { scale: .8 }), p.add('king', 760, { scale: .8 }), p.add('villager', 1160, { scale: .8, turban: C.yellow }), p.add('kevat', 1560, { scale: .8 })];
    const sy = [EMB.book, EMB.earth, EMB.gold, EMB.lotus].map((d, i) => medal(p.a, p.x(360 + i * 400), 250, 90, d));
    const at = [0, 2.0, 4.0, 6.3];
    return t => four.forEach((x, i) => { show(x.root, M.seg(t, at[i], at[i] + .5)); sy[i].pop((t - at[i] - .4) / .6); to(x, t, at[i] + .6, 'namaste'); }); }],
] });
// shot: lines 87-88, the answer
F.shot({ from: st(87) - .3, to: st(89) - .3, transition: 'dip', tdur: .8, camKeys: [[0, 960, 540, 1.0], [st(89) - st(87), 960, 520, 1.2]],
  build(sh) { const back = sh.layer(.92), act = sh.layer(1); BG.night(back, 40); sh.aura = FX.aura(act, { x: 960, y: 540, r: 330, level: 0 }); sh.ram = cast.ram(act, { scale: 1.02 }).set({ x: 950, floor: 862 });
    sh.bow = sh.ram.hold('F', props.bow({ len: 150 }), { upright: true }); FX.petals(act, { x0: 100, x1: 1800, y0: 40, y1: 860, n: 60, t0: st(88) - st(87) + .3, t1: 1e9 });
    sh.q = [EMB.bow, EMB.scale, EMB.sea, EMB.hill, EMB.moon, EMB.fire, EMB.earth, EMB.lotus].map((d, i) => { const a = i / 8 * Math.PI * 2 - Math.PI / 2; return medal(act, 960 + 520 * Math.cos(a), 470 + 300 * Math.sin(a), 70, d, d === EMB.moon ? C.indigo : C.cream); }); frame(sh, { band: false }); seriesTag(sh); },
  update(sh, t) { const k = st(88) - st(87) + .3; sh.ram.root.style.opacity = M.seg(t, k - .4, k + .8); sh.q.forEach((m, i) => { m.pop((t - .4 - i * .35) / .5); if (t > k - .5) m.g.style.opacity = 1 - M.seg(t, k - .5, k + .3); }); sh.aura.level = M.seg(t, k, k + 1.2); sh.ram.pose(mix(POSES.hold_bow, POSES.bless, M.seg(t, k + .6, k + 1.6))); } });
// shot: line 89, the Tamsa, the pair of cranes, someone in the bushes
F.shot({ from: st(89) - .3, to: END, transition: 'fade', tdur: .8, camKeys: [[0, 900, 540, 1.0], [LINES[89].e - st(89), 900, 560, 1.1], [END - st(89) + .3, 1100, 600, 1.28]],
  build(sh) { const back = sh.layer(.9), act = sh.layer(1); S.sky(back, { mode: 'dusk', x0: -200, x1: 2120, y0: -100, y1: 760 }); S.forest(back, { x0: -100, x1: 2000, floor: 730, n: 9, s: .66, seed: 21 });
    S.water(back, { x0: -200, x1: 2120, y: 720, h: 400, kind: 'river', fish: 6, fx0: 60, fx1: 1860 }); shape(act, 'M300,1000 C420,810 720,790 960,812 C1250,800 1500,840 1620,1000 Z', C.green);
    sh.a = crane(act, 800, 842, 1.15, 1); sh.b = crane(act, 1040, 846, 1.05, -1);
    S.bush(act, 1560, 860, 1.7, 4); sh.eyes = g(act); const bw = g(sh.eyes, { transform: 'translate(1500,770)' }); line(bw, 'M10,-80 C-60,-40 -60,40 10,80', C.brown, 11); line(bw, 'M10,-80 L10,80', C.ink, 2.4);
    S.bush(act, 1640, 880, 2.0, 9); S.tree(act, { x: 130, floor: 900, kind: 'kadamb', s: 1.1 }); sh.val = cast.valmiki(act, { scale: .62 }).set({ x: 330, floor: 850 });
    frame(sh, { band: false }); seriesTag(sh); },
  update(sh, t) { sh.a.set(800 + 16 * Math.sin(t * .9), 842 + 4 * Math.sin(t * 2.2)); sh.b.set(1040 - 14 * Math.sin(t * .8 + 1), 846 + 4 * Math.sin(t * 2.0 + 2)); sh.eyes.style.opacity = M.seg(t, 4.5, 6.5); sh.val.pose(POSES.stand); } });

captions();
F.fade([[0, 1], [.6, 0], [END - 1.2, 0], [END, 1]]);
F.ready();
