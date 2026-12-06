/* lines 24-48: the exile, the forest, the abduction */
const queen = (p, u, o) => p.add('kaikeyi', u, o);
scroll({ from: st(24) - .3, to: st(36) - .3, panels: [
  [24, 'court', p => { S.throne(p.b, { x: p.x(560), floor: FL, s: .9 });
    const d = p.add('dashrath', 566, { lower: 'seat', scale: .84 }), r = p.add('ram', 1180, { facing: -1, scale: .86 });
    const c = [0, 1].map(i => p.add('courtier', 1450 + i * 150, { facing: -1, scale: .6, floor: 820 }));
    return t => { d.pose(mix(POSES.lap, POSES.bless, M.seg(t, 1.5, 2.5))); to(r, t, 2.6, 'namaste'); c.forEach(x => to(x, t, 4, 'both_up')); }; }],
  [25, 'court', p => { S.niche(p.b, p.x(300), 330, 1, true); S.throne(p.b, { x: p.x(560), floor: FL, s: .9 });
    const d = p.add('dashrath', 566, { lower: 'seat', scale: .84 }), k = queen(p, 1250, { facing: -1, scale: .84 }), m = p.add('manthara', 1560, { facing: -1, scale: .6 });
    const a = medal(p.a, p.x(900), 280, 95, a_ => S.tree(a_, { x: 0, floor: 70, s: .34, kind: 'mango' }), C.ochre), b = medal(p.a, p.x(1150), 280, 95, EMB.crown);
    return t => { to(k, t, 3.2, { armF: [96, 10], gripF: 'point' }); k.speak(t > 4.6); d.pose(mix(POSES.lap, POSES.grieve, M.seg(t, 6.5, 7.8))); a.pop((t - 5.6) / .6); b.pop((t - 7.2) / .6); }; }],
  [26, 'court', p => { S.door(p.b, { x: p.x(1500), floor: 800, w: 260, h: 420 }); S.throne(p.b, { x: p.x(380), floor: FL, s: .9 });
    const d = p.add('dashrath', 386, { lower: 'seat', scale: .84 }), r = p.add('ram_exile', 800, { scale: .86 });
    return t => { d.pose(POSES.grieve); r.set({ facing: M.mix(-1, 1, M.seg(t, 3.8, 4.4)) }); if (t < 3.8) to(r, t, 1.2, 'namaste'); else walk(r, t, 4.6, p.dur, p.x(800), p.x(1420)); }; }],
  [27, 'open', p => { S.sun(p.b, p.x(1600), 170, 50); S.forest(p.b, { x0: p.x(1100), x1: p.x(1800), floor: 800, n: 4, s: .8, seed: 5 });
    const r = p.add('ram_exile', 700, { scale: .86 }), s_ = p.add('sita_exile', 470, { scale: .76 }), l = p.add('lakshman_exile', 220, { scale: .8 });
    return t => { walk(r, t, 0, p.dur, p.x(640), p.x(1180)); walk(l, t, 2.2, p.dur, p.x(120), p.x(660)); walk(s_, t, 4.0, p.dur, p.x(280), p.x(920), { arms: false }); show(l.root, M.seg(t, 1.8, 2.6)); show(s_.root, M.seg(t, 3.6, 4.4)); }; }],
  [28, 'day', p => { S.palace(p.b, { x: p.x(260), floor: 800, w: 420, h: 330 });
    const crowd = [0, 1, 2, 3, 4].map(i => p.add(i % 2 ? 'village_woman' : 'villager', 360 + i * 130, { scale: .56, floor: 830 + (i % 2) * 24 }));
    const h = beasts.horse(p.a, { scale: .86 }).set({ x: p.x(1220), floor: FL }), cart = g(p.a);
    shape(cart, 'M-150,-150 h220 l30,70 h-270 Z', C.red); circle(cart, -50, -62, 60, C.yellow, { w: 4 }); line(cart, 'M-110,-62 h120 M-50,-122 v120', C.brown, 6); line(cart, 'M90,-110 L250,-130', C.brown, 9);
    const sum = p.add('courtier', 1000, { scale: .5, floor: 700 });
    return t => { crowd.forEach((c, i) => { walk(c, t, 0, p.dur, p.x(300 + i * 130), p.x(520 + i * 130), { arms: i % 2 === 0 }); if (i % 2 === 0) c.pose({ armF: [130, 40] }); });
      const x = p.x(1120) + t * 38; cart.setAttribute('transform', `translate(${x},${FL})`); h.set({ x: x + 300 }); h.walk(t * 1.2); sum.set({ x: x - 30, floor: 700 }); }; }],
  [29, 'day', p => { S.water(p.b, { x0: p.x(900), x1: p.x(1840), y: 770, h: 280, kind: 'river', fish: 4, fx0: p.x(940), fx1: p.x(1800) }); S.boat(p.b, { x: p.x(1350), y: 800, s: 1 });
    const gu = p.add('guha', 820, { facing: -1, scale: .78 }), r = p.add('ram_exile', 470, { scale: .86 }); p.add('sita_exile', 300, { scale: .74 }); p.add('lakshman_exile', 150, { scale: .78 });
    const sm = p.add('courtier', 660, { scale: .62, floor: 822 });
    return t => { to(gu, t, 1.2, 'namaste'); to(r, t, 1.8, 'bless'); if (t > 5) { sm.set({ facing: -1 }); walk(sm, t, 5, p.dur, p.x(660), p.x(1000)); sm.set({ facing: 1 }); show(sm.root, 1 - M.seg(t, 6, 7)); } }; }],
  [30, 'forest', p => { S.mountain(p.b, { x: p.x(1500), floor: 800, w: 520, h: 420, seed: 3, trees: 4 }); const hut = g(p.a); S.hut(hut, { x: p.x(1080), floor: 830, s: 1.2 });
    const bh = p.add('sage', 500, { facing: 1, scale: .7, floor: 820 }), r = p.add('ram_exile', 760, { facing: -1, scale: .84 }), s_ = p.add('sita_exile', 1380, { facing: -1, scale: .74 }), l = p.add('lakshman_exile', 1620, { facing: -1, scale: .78 });
    return t => { to(bh, t, 3.4, 'point'); show(bh.root, 1 - M.seg(t, 6, 6.6)); if (t > 6) { r.set({ facing: 1 }); walk(r, t, 6, 8.4, p.x(760), p.x(860)); } else to(r, t, 2.4, 'namaste'); show(hut, M.seg(t, 6.2, 7.4)); to(s_, t, 7.6, 'offer'); to(l, t, 6.4, 'carry'); }; }],
  [31, 'night', p => { S.palace(p.b, { x: p.x(1400), floor: 800, w: 620, h: 380 });
    const d = p.add('dashrath', 640, { lower: 'sit', scale: .84 }), k = p.add('kaushalya', 960, { lower: 'sit', facing: -1, scale: .76 }), l = lamp(p.a, p.x(330), 800, 1.6);
    return t => { d.pose(POSES.grieve); d.pose({ head: 18 + 16 * M.seg(t, 3.5, 5), eye: 1 - M.seg(t, 4, 5.2) }); d.speak(t < 3.2); k.pose(POSES.grieve); l.light(1 - M.seg(t, 4.2, 5.4)); }; }],
  [32, 'court', p => { S.throne(p.b, { x: p.x(1500), floor: FL, s: .9 });
    const v = p.add('vasishtha', 620, { scale: .82 }), b1 = p.add('brahmin', 380, { scale: .7 }), bh = p.add('bharat', 980, { facing: -1, scale: .84 });
    return t => { v.speak(t < 3.6); to(v, t, .8, 'point'); to(bh, t, 3.8, { head: 14, armF: [60, 100], armB: [50, 110], gripF: 'open', gripB: 'open', eye: .3, expr: 'sad' }); to(b1, t, .5, 'namaste'); }; }],
  [33, 'forest', p => { S.hut(p.b, { x: p.x(1450), floor: 820, s: 1.1 });
    const r = p.add('ram_exile', 1150, { facing: -1, scale: .88 }), bh = p.add('bharat', 520, { scale: .82, lower: 'kneel' });
    return t => { bh.pose(POSES.namaste); bh.speak(t > 2.2); to(r, t, 1, 'bless'); }; }],
  [34, 'forest', p => { S.hut(p.b, { x: p.x(1450), floor: 820, s: 1.1 });
    const r = p.add('ram_exile', 1050, { facing: -1, scale: .88 }), bh = p.add('bharat_ascetic', 660, { scale: .82, lower: 'kneel' });
    const pa = g(p.a); pa.appendChild(props.paduka());
    return t => { const k = M.seg(t, 3.4, 5.4); to(r, t, 2.6, 'offer'); to(bh, t, 3.8, 'offer'); pa.setAttribute('transform', `translate(${M.mix(p.x(930), p.x(790), k)},${M.mix(630, 650, k) - 60 * Math.sin(Math.PI * k)}) scale(1.5)`); }; }],
  [35, 'dusk', p => { S.hut(p.b, { x: p.x(1420), floor: 810, s: 1.2 }); S.throne(p.b, { x: p.x(900), floor: FL, s: .86 });
    const pa = g(p.a, { transform: `translate(${p.x(906)},690) scale(1.8)` }); pa.appendChild(props.paduka());
    const bh = p.add('bharat_ascetic', 520, { lower: 'sit', scale: .84 }); const au = FX.aura(p.b, { x: p.x(906), y: 640, r: 120, level: .8 }); lamp(p.a, p.x(1130), 820, 1.4);
    return t => { bh.pose(POSES.namaste); bh.pose({ eye: .35 }); au.level = .5 + .4 * M.seg(t, 1, 3); }; }],
] });
scroll({ from: st(36) - .3, to: st(49) - .3, panels: [
  [36, 'forest', p => { const r = p.add('ram_exile', 300, { scale: .84 }), s_ = p.add('sita_exile', 140, { scale: .72 }), l = p.add('lakshman_exile', -30, { scale: .78 });
    const v = [0, 1].map(i => p.add('villager', 60 - i * 130, { scale: .5, floor: 810 }));
    return t => { walk(r, t, 1.5, p.dur, p.x(420), p.x(1300)); walk(s_, t, 1.5, p.dur, p.x(240), p.x(1100), { arms: false }); walk(l, t, 1.5, p.dur, p.x(80), p.x(900)); v.forEach((x, i) => { to(x, t, .4, 'namaste'); show(x.root, 1 - M.seg(t, 3.5, 4.5)); }); }; }],
  [37, 'forest', p => { const w = tip(p.a), vi = p.add('rakshasa', 700, { layer: w, scale: 1.12, facing: -1 }), r = p.add('ram_exile', 280, { scale: .84 });
    const sg = ['sage', 'sage', 'agastya', 'sage'].map((c, i) => p.add(c, 1050 + i * 190, { facing: -1, scale: .68 }));
    PH.arrowFly(p.a, { from: [p.x(380), 560], to: [p.x(660), 540], t0: p.local(1.2), t1: p.local(1.6), glow: true });
    return t => { to(r, t, .4, 'draw_bow', .6); if (t > 2.2) to(r, t, 2.2, 'namaste', .8, 'draw_bow'); vi.pose(t < 1.6 ? POSES.angry : POSES.grieve); w.fall(86 * M.seg(t, 1.6, 2.5, 'in'), p.x(740), FL); show(w, 1 - M.seg(t, 2.8, 3.4));
      sg.forEach((x, i) => { show(x.root, M.seg(t, 3 + i * .8, 3.6 + i * .8)); x.pose(POSES.bless); }); }; }],
  [38, 'forest', p => { S.hut(p.b, { x: p.x(1480), floor: 820, s: 1.1 }); const ag = p.add('agastya', 1100, { facing: -1, scale: .84 }), r = p.add('ram_exile', 600, { scale: .86 });
    const m = [EMB.bow, a => { line(a, 'M-60,60 L56,-56', C.ink, 20); line(a, 'M-60,60 L56,-56', C.cream, 12); line(a, 'M-62,24 L-24,62', C.yellow, 13); }, a => { for (const x of [-30, 30]) { shape(a, `M${x - 20},-30 h40 l-6,90 h-28 Z`, C.brownLt); for (let i = 0; i < 3; i++) { line(a, `M${x - 12 + i * 12},-30 v-34`, C.brown, 4); shape(a, `M${x - 17 + i * 12},-62 l5,-14 l5,14 Z`, C.red, { w: 1.5 }); } } }]
      .map((d, i) => medal(p.a, p.x(560 + i * 360), 270, 100, d));
    return t => { to(ag, t, 1.2, 'offer'); to(r, t, 2, 'offer'); m[0].pop((t - 2.4) / .6); m[1].pop((t - 3.8) / .6); m[2].pop((t - 5.2) / .6); }; }],
  [39, 'forest', p => { const sg = [0, 1, 2, 3].map(i => p.add('sage', 880 + i * 190, { facing: -1, scale: .7 - i * .02 })), r = p.add('ram_exile', 480, { scale: .88 });
    return t => { sg.forEach((x, i) => { walk(x, t, 0, 2.2, p.x(1200 + i * 190), p.x(880 + i * 190)); if (t > 2.2) x.pose(POSES.namaste); x.speak(i === 0 && t > 2.2 && t < 3.8); }); to(r, t, 3.6, 'raise'); r.speak(t > 4 && t < 5); }; }],
  [40, 'forest', p => { const su = p.add('surpanakha', 1050, { facing: -1, scale: .84 }), r = p.add('ram_exile', 480, { scale: .84 }), s_ = p.add('sita_exile', 300, { scale: .72 }), l = p.add('lakshman_exile', 1500, { facing: -1, scale: .82 });
    const sw = l.hold('F', props.sword(), { rot: 180 });
    // told, not shown: the sword rises, she turns away covering her face
    return t => { su.speak(t < 3.4); walk(l, t, 4.6, 5.6, p.x(1500), p.x(1320)); to(l, t, 5.0, 'raise', .6);
      if (t > 6.2) { su.pose({ armF: [60, 150], armB: [50, 150], gripF: 'open', gripB: 'open', head: 20, expr: 'angry' }); su.set({ facing: 1 }); walk(su, t, 7.0, p.dur, p.x(1050), p.x(720), { arms: false }); show(su.root, 1 - M.seg(t, 8.2, 9.2)); } }; }],
  [41, 'dusk', p => { const r = p.add('ram_exile', 360, { scale: .92 }); const bow = PH.bowRig(r, { side: 'F', len: 120 });
    const foes = [0, 1, 2, 3, 4, 5].map(i => { const w = tip(p.a); const f = p.add('rakshasa', 960 + i * 150, { layer: w, facing: -1, scale: i < 3 ? .82 : .62, floor: i % 2 ? 826 : FL }); const hit = 2.4 + i * .85;
      PH.arrowFly(p.a, { from: [p.x(480), 560], to: [p.x(940 + i * 150), 570], t0: p.local(hit - .35), t1: p.local(hit), arc: 50 }); return { w, f, hit, x: p.x(990 + i * 150) }; });
    return t => { r.pose(POSES.draw_bow); bow.draw = .5 + .5 * Math.abs(Math.sin(t * 3.7)); bow.arrow = true;
      foes.forEach((o, i) => { if (t < o.hit) { o.f.pose(POSES.angry); } else o.f.pose(POSES.grieve); o.w.fall(80 * M.seg(t, o.hit, o.hit + .7, 'in'), o.x, FL); show(o.w, 1 - M.seg(t, o.hit + 1.0, o.hit + 1.7)); }); }; }],
  [42, 'night', p => { S.lanka(p.b, { x0: p.x(1000), x1: p.x(1840), floor: 790, h: 340 }); const rv = p.add('ravan', 560, { scale: .9 }), mr = p.add('mareech', 1300, { facing: -1, scale: .74 });
    return t => { to(rv, t, .8, 'angry', .5); rv.pose({ expr: 'angry' }); if (t > 3.4) { to(rv, t, 3.4, 'point', .6, 'angry'); rv.speak(t < 5.4); } show(mr.root, M.seg(t, 2.6, 3.4)); to(mr, t, 3.4, 'namaste'); }; }],
  [43, 'night', p => { const rv = p.add('ravan', 640, { scale: .88 }), mr = p.add('mareech', 1240, { facing: -1, scale: .78 });
    return t => { mr.speak(t > .4 && t < 5); mr.pose(mix(POSES.namaste, { armF: [70, 90], armB: [40, 100], gripF: 'open', gripB: 'open', expr: 'fear' }, M.seg(t, 1.5, 2.5))); to(rv, t, 5, 'angry', .5); if (t > 5) rv.speak(t < 6.8); }; }],
  [44, 'forest', p => { S.hut(p.b, { x: p.x(430), floor: 820, s: 1.1 }); const deer = beasts.deer(p.a, { scale: .8 }).set({ x: p.x(900), floor: FL });
    const r = p.add('ram_exile', 640, { scale: .76 }), l = p.add('lakshman_exile', 520, { scale: .72 }), s_ = p.add('sita_exile', 280, { scale: .74 });
    const vim = vimana(p.a, 1.15); const rv = p.add('ravan', 0, { layer: vim.front, scale: .52, floor: -6 }), sc = p.add('sita_exile', 0, { layer: vim.front, scale: .5, floor: -6, facing: -1 });
    rv.set({ x: -70 }); sc.set({ x: 100 });
    return t => { deer.set({ x: p.x(900 + t * 330) }); deer.run(t * 2.2); walk(r, t, .8, 3.6, p.x(640), p.x(2000), { stride: 34 }); walk(l, t, 2.2, 5.0, p.x(520), p.x(2000), { stride: 34 });
      const k = M.seg(t, p.L(44) + 4.6, p.L(44) + 6.2); const up = M.seg(t, 6.4, p.dur);
      show(vim.root, k); vim.set(p.x(M.mix(80, 330, k) + 900 * up), M.mix(700, 660, k) - 360 * up); show(s_.root, 1 - M.seg(t, 5.8, 6.2)); sc.pose(POSES.both_up); sc.pose({ expr: 'sad' }); }; }],
  [45, 'dusk', p => { const vim = vimana(p.a, 1.15); const rv = p.add('ravan', 0, { layer: vim.front, scale: .52, floor: -6 }), sc = p.add('sita_exile', 0, { layer: vim.front, scale: .5, floor: -6, facing: -1 }); rv.set({ x: -70 }); sc.set({ x: 100 });
    const ja = beasts.bird(p.a, { kind: 'jatayu', scale: .9 });
    return t => { const fall = M.seg(t, 3.0, 4.6, 'in'); vim.set(p.x(1150 + 60 * t), 420 - 10 * t); sc.pose(POSES.both_up); to(rv, t, 2.2, 'raise', .5);
      ja.set({ x: p.x(M.mix(300, 800, M.seg(t, 0, 2.4)) - 120 * fall), floor: M.mix(500, FL, fall) }); if (fall < .5) ja.flap(t * 1.6); ja.fall(fall); }; }],
  [46, 'dusk', p => { const ja = beasts.bird(p.a, { kind: 'jatayu', scale: .9 }).set({ x: p.x(1100), floor: FL }); const r = p.add('ram_exile', 600, { scale: .86, lower: 'kneel' }), l = p.add('lakshman_exile', 300, { scale: .78 });
    const pyre = g(p.a); S.yajna(pyre, { x: p.x(1120), y: 850, s: 1.9, seed: 4 });
    return t => { ja.fall(1); ja.head.rot(20 * M.seg(t, 1.5, 3)); r.pose(t < 3 ? { armF: [70, 60], armB: [40, 80], head: 12, expr: 'sad', gripF: 'open' } : POSES.grieve); to(l, t, 3, 'grieve');
      const k = M.seg(t, 6.4, 7.4); show(ja.root, 1 - k); show(pyre, k); if (t > 6.6) r.pose(POSES.namaste); }; }],
  [47, 'forest', p => { const kb = kabandh(p.a, p.x(1150), FL, .92); const r = p.add('ram_exile', 420, { scale: .86 }), l = p.add('lakshman_exile', 250, { scale: .78 }); const au = FX.aura(p.a, { x: p.x(1150), y: 400, r: 140, level: 0 });
    PH.arrowFly(p.a, { from: [p.x(520), 560], to: [p.x(1100), 560], t0: p.local(3.6), t1: p.local(4.0), glow: true });
    return t => { kb.arms.forEach((a, i) => a.setAttribute('transform', `rotate(${(i ? -1 : 1) * 8 * Math.sin(t * 2.4)},${(i ? 130 : -130)},-270)`)); if (t < 4.4) to(r, t, 3, 'draw_bow', .5); else r.pose(POSES.bless);
      show(kb, 1 - M.seg(t, 4.2, 6.2)); au.level = M.env(t, 5.4, 6.4, 9, 9.6); au.y = M.mix(640, 220, M.seg(t, 6, 9)); }; }],
  [48, 'forest', p => { S.hut(p.b, { x: p.x(1380), floor: 820, s: 1.25 }); const sb = p.add('shabari', 960, { facing: -1, scale: .8 }), r = p.add('ram_exile', 480, { scale: .86 }), l = p.add('lakshman_exile', 250, { scale: .78 });
    const fr = g(p.a, { transform: `translate(${p.x(800)},820) scale(1.3)` }); fr.appendChild(props.fruits()); lamp(p.a, p.x(1150), 830, 1.3);
    return t => { walk(r, t, 0, 3, p.x(260), p.x(560)); walk(l, t, 0, 3, p.x(60), p.x(300)); to(sb, t, 4.2, 'offer'); if (t > 6) to(r, t, 6, 'bless'); }; }],
] });
