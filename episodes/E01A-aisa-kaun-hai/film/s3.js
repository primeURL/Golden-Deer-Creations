/* lines 49-65: the vanaras, then Hanuman in Lanka */
const tara = (p, u, o) => p.add('mandodari', u, Object.assign({ skin: '#d9a070', skirt: C.green, veil: C.yellow }, o));
scroll({ from: st(49) - .3, to: st(59) - .3, panels: [
  [49, 'day', p => { S.water(p.b, { x0: p.x(0), x1: p.x(1840), y: 770, h: 60, kind: 'river', fish: 4, fx0: p.x(100), fx1: p.x(1700) }); S.ground(p.b, { x0: p.x(0), x1: p.x(1840), y: 828, color: C.green, flowers: 8, h: 200, fx0: p.x(60), fx1: p.x(1780) });
    S.mountain(p.b, { x: p.x(1500), floor: 770, w: 480, h: 380, seed: 7 });
    const r = p.add('ram_exile', 420, { scale: .86 }), l = p.add('lakshman_exile', 220, { scale: .78 }), h = p.add('hanuman', 820, { facing: -1, scale: .8 }), su = p.add('sugriv', 1300, { facing: -1, scale: .8 });
    return t => { to(h, t, .8, 'namaste'); h.speak(t > 1 && t < 2.6); show(su.root, M.seg(t, 3.2, 4)); if (t > 3) to(h, t, 3, 'point', .5, 'namaste'); to(r, t, 4.4, 'bless'); to(su, t, 4.6, 'namaste'); }; }],
  [50, 'night', p => { S.yajna(p.a, { x: p.x(900), y: 850, s: 1.9, seed: 2 }); const r = p.add('ram_exile', 560, { scale: .86 }), su = p.add('sugriv', 1240, { facing: -1, scale: .82 }); p.add('lakshman_exile', 260, { scale: .76 }); const h = p.add('hanuman', 1520, { facing: -1, scale: .72 });
    return t => { r.speak(t < 3.4); to(r, t, .3, 'offer'); to(su, t, 2, 'offer'); if (t > 3.8) { to(r, t, 3.8, { armF: [78, 20], gripF: 'open' }, .8, 'offer'); to(su, t, 3.8, { armF: [78, 20], gripF: 'open' }, .8, 'offer'); } h.pose(POSES.namaste); }; }],
  [51, 'night', p => { const su = p.add('sugriv', 640, { scale: .84, lower: 'sit' }), r = p.add('ram_exile', 1040, { facing: -1, lower: 'sit', scale: .88 });
    const m = medal(p.a, p.x(1420), 330, 150, a => { cast.vali(a, { scale: .42 }).set({ x: 0, floor: 150 }); }, C.ochre);
    return t => { su.pose(POSES.grieve); su.speak(t < 3.6); r.pose(POSES.lap); m.pop((t - 2.2) / .6); }; }],
  [52, 'open', p => { const r = p.add('ram_exile', 640, { scale: .9 }), su = p.add('sugriv', 1180, { facing: -1, scale: .82 }); S.mountain(p.b, { x: p.x(1580), floor: 800, w: 420, h: 340, seed: 9 });
    return t => { to(r, t, .5, 'raise'); r.speak(t < 2); if (t > 3) to(su, t, 3, 'think'); su.pose({ head: 6 * Math.sin(t * 2.4) * M.seg(t, 3.4, 4) }); }; }],
  [53, 'open', p => { const bn = g(p.a); bones(bn); const r = p.add('ram_exile', 560, { scale: .86 }), su = p.add('sugriv', 1480, { facing: -1, scale: .8 });
    return t => { const k = M.seg(t, 6.6, 8.6, 'out'); bn.setAttribute('transform', `translate(${p.x(900) + 1300 * k},${FL - 560 * Math.sin(k * Math.PI * .7)}) rotate(${520 * k}) scale(${1 - .7 * k})`);
      show(bn, 1 - M.seg(t, 8.2, 8.8)); to(su, t, 1, 'point'); r.pose({ expr: t > 3.8 ? 'joy' : 'calm', head: 10 * M.env(t, 3, 3.8, 5, 5.6) });
      const kick = M.env(t, 6.0, 6.55, 6.8, 7.6); if (r.legF) r.legF.pose(3 + 55 * kick, -10 * kick); if (t > 8.4) su.pose({ expr: 'fear' }); }; }],
  [54, 'dusk', p => { for (let i = 0; i < 7; i++) S.tree(p.b, { x: p.x(760 + i * 118), floor: 800, kind: 'palm', s: .95, seed: i }); S.mountain(p.b, { x: p.x(1720), floor: 800, w: 240, h: 360, seed: 2 });
    const r = p.add('ram_exile', 330, { scale: .88 }), su = p.add('sugriv', 150, { scale: .72, floor: 830 }); const bow = PH.bowRig(r, { side: 'F', len: 125 });
    PH.arrowFly(p.a, { from: [p.x(430), 560], to: [p.x(1760), 555], t0: p.local(2.0), t1: p.local(2.7), arc: 0, glow: true });
    const flash = FX.glow(p.a, { x: p.x(1200), y: 520, r: 560, kind: 'soft', op: 0, flicker: false });
    return t => { r.pose(POSES.draw_bow); bow.draw = M.seg(t, .4, 1.8) * (1 - M.seg(t, 2.0, 2.08)); bow.arrow = t < 2.0; flash.el.setAttribute('opacity', (.8 * M.env(t, 2.5, 2.8, 3.1, 4)).toFixed(3));
      if (t > p.L(55)) { to(su, t, p.L(55), 'bow_down', .7); su.pose({ expr: 'joy' }); r.pose(POSES.bless); } }; }],
  [56, 'day', p => { S.mountain(p.b, { x: p.x(1350), floor: 800, w: 900, h: 560, seed: 12 }); S.door(p.b, { x: p.x(1350), floor: 800, w: 240, h: 330, dark: true });
    const su = p.add('sugriv', 760, { scale: .84 }), va = p.add('vali', 1350, { facing: -1, scale: .86 }), ta = tara(p, 1560, { facing: -1, scale: .7 }); const r = p.add('ram_exile', 160, { scale: .66, floor: 815 });
    return t => { su.speak(t > 1.4 && t < 3); to(su, t, 1.4, 'raise', .5); show(ta.root, M.seg(t, 3, 3.6)); show(va.root, M.seg(t, 2.8, 3.4)); to(ta, t, 3.6, 'namaste');
      if (t > 5.6) walk(va, t, 5.6, 6.8, p.x(1350), p.x(930)); const fight = M.seg(t, 6.8, 7.2); if (fight > 0) { va.pose(mix(POSES.angry, { armF: [100, 20], armB: [60, 60] }, .5 + .5 * Math.sin(t * 13))); su.pose(mix(POSES.angry, { armF: [100, 20], armB: [60, 60] }, .5 - .5 * Math.sin(t * 13))); } }; }],
  [57, 'day', p => { S.forest(p.b, { x0: p.x(40), x1: p.x(500), floor: 800, n: 3, s: .9, seed: 6 }); const r = p.add('ram_exile', 330, { scale: .8 }); const bow = PH.bowRig(r, { side: 'F', len: 115 });
    const w = tip(p.a), va = p.add('vali', 1040, { layer: w, facing: -1, scale: .86 }), su = p.add('sugriv', 800, { scale: .84 });
    PH.arrowFly(p.a, { from: [p.x(430), 580], to: [p.x(1010), 570], t0: p.local(.9), t1: p.local(1.25), glow: true });
    const crown = medal(p.a, p.x(1420), 320, 100, EMB.crown);
    return t => { r.pose(POSES.draw_bow); bow.draw = 1 - M.seg(t, .9, 1); bow.arrow = t < .9; w.fall(84 * M.seg(t, 1.3, 2.3, 'in'), p.x(1070), FL); va.pose(t < 1.25 ? POSES.angry : POSES.grieve);
      if (t > 2.6) { walk(su, t, 2.6, 3.8, p.x(800), p.x(1420)); if (t > 3.8) { su.set({ facing: -1 }); su.pose(POSES.namaste); } } crown.pop((t - 3.0) / .6); }; }],
  [58, 'open', p => { const su = p.add('sugriv', 920, { scale: .86 }); const v = [0, 1, 2, 3, 4, 5].map(i => p.add('vanara', 920, { scale: .52, floor: i % 2 ? 800 : 870, facing: i < 3 ? -1 : 1, seed: 40 + i }));
    return t => { to(su, t, .2, 'point', .5); su.speak(t < 1.6); v.forEach((x, i) => { const d = i < 3 ? -1 : 1, j = i % 3; walk(x, t, .8 + j * .3, p.dur + 1, p.x(920 + d * (170 + j * 130)), p.x(920 + d * (1100 + j * 130)), { stride: 36 }); }); }; }],
] });
scroll({ from: st(59) - .3, to: st(66) - .3, panels: [
  [59, 'sea', p => { const h0 = g(p.a); S.mountain(h0, { x: p.x(120), floor: 700, w: 440, h: 300, seed: 5 }); S.lanka(p.b, { x0: p.x(1480), x1: p.x(1830), floor: 620, h: 200 });
    const sam = beasts.bird(p.a, { kind: 'jatayu', scale: .6, color: C.brownLt }).set({ x: p.x(200), floor: 410 });
    const h = p.add('hanuman', 0, { scale: .72 });
    return t => { sam.head.rot(8 * Math.sin(t * 5)); const k = M.seg(t, 2.6, 7.0, 'inOut'); h.set({ x: p.x(M.mix(320, 1520, k)), floor: M.mix(560, 560, k) - 330 * Math.sin(Math.PI * k) });
      h.pose(k > .01 && k < .99 ? POSES.fly : POSES.stand); show(h.root, M.seg(t, 1.2, 1.8)); }; }],
  [60, 'night', p => { S.lanka(p.b, { x0: p.x(0), x1: p.x(700), floor: 790, h: 260 }); for (let i = 0; i < 4; i++) S.tree(p.b, { x: p.x(820 + i * 300), floor: 810, kind: 'ashoka', s: 1.05, seed: i + 3, flowers: true });
    const s_ = p.add('sita_exile', 1180, { facing: -1, lower: 'sit', scale: .84 }), gd = [0, 1].map(i => p.add('rakshasa', 380 + i * 200, { scale: .55, floor: 820 })), au = FX.aura(p.b, { x: p.x(1180), y: 700, r: 170, level: .5 });
    return t => { s_.pose(POSES.grieve); gd.forEach((x, i) => x.pose({ armF: [40 + 10 * Math.sin(t + i), 60] })); au.level = .3 + .4 * M.seg(t, 1, 3); }; }],
  [61, 'night', p => { for (let i = 0; i < 3; i++) S.tree(p.b, { x: p.x(120 + i * 330), floor: 810, kind: 'ashoka', s: 1.0, seed: i, flowers: true });
    const gate = tip(p.a); S.door(gate, { x: p.x(1500), floor: 820, w: 280, h: 460 });
    const s_ = p.add('sita_exile', 620, { lower: 'sit', scale: .84 }), h = p.add('hanuman', 960, { facing: -1, scale: .7, lower: 'kneel' }), h2 = p.add('hanuman', 1250, { scale: .8 });
    const ring = g(p.a); ring.appendChild(props.ring());
    return t => { h.pose(POSES.namaste); h.speak(t > .5 && t < 4.4); const k = M.seg(t, 2.0, 3.2); show(ring, M.env(t, 1.6, 2.0, 5.6, 6.0)); ring.setAttribute('transform', `translate(${p.x(M.mix(860, 740, k))},650) scale(1.8)`);
      s_.pose(mix(POSES.grieve, POSES.offer, M.seg(t, 2, 3))); s_.pose({ expr: t > 3 ? 'joy' : 'sad' });
      show(h.root, 1 - M.seg(t, 5.8, 6.2)); show(h2.root, M.seg(t, 6.0, 6.4)); to(h2, t, 6.6, { armF: [110, 10], armB: [100, 30], gripF: 'open', gripB: 'open', torso: 18, expr: 'angry' }, .5);
      gate.fall(80 * M.seg(t, 7.3, 8.3, 'in'), p.x(1640), 820); }; }],
  [62, 'dusk', p => { S.lanka(p.b, { x0: p.x(1150), x1: p.x(1840), floor: 790, h: 280 }); const h = p.add('hanuman', 620, { scale: .98 }); const mace = h.hold('F', props.mace(), { upright: true });
    const foes = [0, 1, 2].map(i => { const w = tip(p.a); const f = p.add(i === 2 ? 'indrajit' : 'rakshasa', 1000 + i * 240, { layer: w, facing: -1, scale: i === 2 ? .74 : .7 }); return { w, f, x: p.x(1040 + i * 240), hit: 1.0 + i * 2.0 }; });
    const rope = g(p.a); for (let i = 0; i < 5; i++) { shape(rope, `M${-80},${-270 + i * 34} Q0,${-240 + i * 34} 80,${-280 + i * 34} l0,14 Q0,${-222 + i * 34} -80,${-256 + i * 34} Z`, C.green, { w: 2.4 }); }
    return t => { const bound = M.seg(t, 8.4, 9.0); if (t < 6.8) h.pose(mix(POSES.raise, { armF: [60, 20] }, .5 + .5 * Math.sin(t * 6))); else h.pose(POSES.stand);
      foes.forEach(o => { if (o.f.o && 0) return; const down = M.seg(t, o.hit, o.hit + .7, 'in'); o.f.pose(down > 0 ? POSES.grieve : POSES.angry); o.w.fall(80 * down, o.x, FL); show(o.w, 1 - M.seg(t, o.hit + 1, o.hit + 1.6)); });
      rope.setAttribute('transform', `translate(${p.x(620)},${FL})`); show(rope, bound); mace.style.opacity = 1 - M.seg(t, 7.4, 8); }; }],
  [63, 'court', p => { S.throne(p.b, { x: p.x(1420), floor: FL, s: 1.05 }); const rv = p.add('ravan', 1414, { facing: -1, lower: 'seat', scale: .82 }); const h = p.add('hanuman', 600, { scale: .86 });
    const rk = [0, 1].map(i => p.add('rakshasa', 220 + i * 130, { scale: .66 }));
    const rope = g(p.a, { transform: `translate(${p.x(600)},${FL})` }); for (let i = 0; i < 5; i++) shape(rope, `M-72,${-240 + i * 30} Q0,${-212 + i * 30} 72,${-250 + i * 30} l0,13 Q0,${-196 + i * 30} -72,${-227 + i * 30} Z`, C.brownLt, { w: 2.4 });
    const au = FX.aura(p.b, { x: p.x(600), y: 560, r: 210, level: 0 });
    return t => { au.level = M.env(t, .2, 1.2, 3.6, 4.4); h.pose({ head: -6, expr: 'calm' }); rv.pose(POSES.lap); rv.speak(t > 4.5); rk.forEach(x => to(x, t, 3.4, 'point')); }; }],
  [64, 'night', p => { S.lanka(p.b, { x0: p.x(500), x1: p.x(1840), floor: 790, h: 330 }); const fires = g(p.a); [700, 960, 1230, 1500, 1720].forEach((u, i) => S.fire(fires, { x: p.x(u), y: 560 + (i % 2) * 90, w: 170, h: 250, seed: i + 1 }));
    for (let i = 0; i < 3; i++) S.tree(p.b, { x: p.x(80 + i * 170), floor: 800, kind: 'ashoka', s: .8, seed: i }); p.add('sita_exile', 240, { lower: 'sit', scale: .66, floor: 840 });
    const h = p.add('hanuman', 1000, { scale: .7 });
    return t => { show(fires, M.seg(t, 1.0, 3.0)); const k = (t * .33) % 1; h.set({ x: p.x(M.mix(600, 1700, M.seg(t, 0, 4.6, 'lin'))), floor: 520 - 130 * Math.abs(Math.sin(t * 2.2)) }); h.pose(POSES.fly); show(h.root, 1 - M.seg(t, 4.4, 5.0)); }; }],
  [65, 'forest', p => { const r = p.add('ram_exile', 1120, { facing: -1, scale: .92 }), l = p.add('lakshman_exile', 1420, { facing: -1, scale: .8 }), h = p.add('hanuman', 660, { scale: .82, lower: 'kneel' }); p.add('sugriv', 280, { scale: .74 });
    const au = FX.aura(p.b, { x: p.x(1120), y: 580, r: 230, level: 0 });
    return t => { h.pose(POSES.namaste); h.speak(t > .3 && t < 2.6); au.level = M.seg(t, 1.2, 2.2); r.pose({ expr: t > 1.6 ? 'joy' : 'calm', head: 4 }); to(r, t, 1.8, 'bless'); }; }],
] });
