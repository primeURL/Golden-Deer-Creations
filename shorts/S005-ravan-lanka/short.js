/* S004 "Tapasya aur vardaan" (Uttar Kand sarga 10). */
const F = PH.Film({ format: 'short', seconds: END, title: 'S004 Ravan tapasya' });
const st = k => LINES[k].s, en = k => LINES[k].e;
const mix = (a, b, k) => M.lerp(Object.assign({}, POSES.stand, a), Object.assign({}, POSES.stand, b), k);
const show = (n, v) => { n.style.opacity = M.clamp(v).toFixed(3); };
const css = document.createElement('style');
css.textContent = `.c{position:absolute;left:60px;right:60px;top:1470px;transform:translateY(-50%);text-align:center;font:600 74px/1.2 'Cormorant Garamond',Georgia,serif;color:#fff;text-shadow:0 0 4px #000,0 3px 6px #000,0 0 26px #000b;text-wrap:balance}
  .c span,.c b{opacity:0}.c b{font-weight:700;font-style:italic;font-size:1.12em;color:#ffcf9a}`;
document.head.appendChild(css);
const box = document.createElement('div'); box.className = 'c'; document.getElementById('pk-stage').appendChild(box);
let cur;
F.tickers.push(t => {
  const c = CAPS.find(c => t >= c.t0 && t < c.t1);
  if (c !== cur) { cur = c; box.innerHTML = c ? c.w.map(([w, , k]) => k ? `<b>${w}</b>` : `<span>${w}</span>`).join(' ') : ''; }
  if (c) [...box.children].forEach((e, i) => e.style.opacity = M.seg(t, c.w[i][1] - .08, c.w[i][1] + .08).toFixed(3));
});
function scene(a, b, cam, build, update, light) {
  const from = a === 1 ? 0 : st(a) - .25, to = b ? st(b) - .25 : END;
  F.shot({ from, to, transition: a === 1 ? 'cut' : 'fade', tdur: .45, camKeys: cam.map(k => [Math.max(0, k[0] - from), ...k.slice(1)]),
    build(sh) { const back = sh.layer(1), act = sh.layer(1); build(sh, back, act, from); overlay(sh, F, 4, light); },
    update(sh, t) { update && update(sh, t + from); } });
}
/** time the i-th word (0-based) of narration line k is spoken */
const WT = (k, i) => CAPS.filter(c => c.k === k).flatMap(c => c.w)[i][1];
const sky = (b, mode, extra = {}) => S.sky(b, Object.assign({ mode, x0: -80, x1: 1160, y0: -80, y1: 1300 }, extra));
const ground = (b, y = 1215, color = C.green) => S.ground(b, { x0: -80, x1: 1160, y, color, fx0: 30, fx1: 1050, flowers: 20, h: 1990 - y });
const night = b => { sky(b, 'night', { stars: 34, sx0: 40, sx1: 1040, ys: 260, ye: 700 }); ground(b, 1215, C.earth); };
const woods = (b, mode = 'dusk', seed = 5) => { sky(b, mode); ground(b, 1215, C.greenDk); S.forest(b, { x0: -100, x1: 1180, floor: 1230, n: 6, s: .65, seed }); };
const wash = (L, col) => shape(L, 'M-80,-80 H1160 V1990 H-80 Z', col, { w: 0 });
function fire(L, x, y, s = 1) {
  const r = g(L); shape(r, `M${x - 90 * s},${y} h${180 * s} l${-20 * s},${44 * s} h${-140 * s} Z`, C.brown, { w: 3 });
  const flames = [[-45, .7, C.orange], [40, .8, C.orange], [0, 1.15, C.red], [-5, .8, C.yellow]].map(([dx, k, col]) => ({ p: shape(r, 'M0,-120 C34,-66 56,-40 40,-12 C26,10 -26,10 -40,-12 C-56,-40 -24,-62 0,-120 Z', col, { w: 2.4 }), dx, k }));
  PH.tick(t => flames.forEach((f, i) => f.p.setAttribute('transform', `translate(${x + f.dx * s},${y}) scale(${(f.k * s * (1 + .06 * Math.sin(t * 11 + i))).toFixed(3)},${(f.k * s * (1 + .16 * Math.sin(t * 9 + i * 2))).toFixed(3)})`)));
  return r;
}
function drops(L, col, d, n = 70, speed = .8) {
  const a = Array.from({ length: n }, (_, i) => shape(L, d, col, { w: 1.6 }));
  return (t, on) => a.forEach((p, i) => { const y = 60 + ((t * speed * (.7 + M.rand(i, 4) * .6) + M.rand(i, 5)) % 1) * 1300; p.setAttribute('transform', `translate(${20 + M.rand(i, 2) * 1040},${y.toFixed(0)})`); show(p, on); });
}
const RAIN = 'M0,-18 C10,0 12,10 0,16 C-12,10 -10,0 0,-18 Z', FLOWER = 'M0,-12 Q6,-4 12,0 Q6,4 0,12 Q-6,4 -12,0 Q-6,-4 0,-12 Z';
/** name plate */
function plate(L, x, y, name, size = 58) {
  const o = g(L), w = name.length * size * .56 + 60;
  el('rect', { x: -w / 2, y: -size * .8, width: w, height: size * 1.55, rx: 16, fill: C.cream, stroke: C.red, 'stroke-width': 7 }, o);
  el('text', { x: 0, y: size * .3, 'text-anchor': 'middle', 'font-family': "'Tiro Devanagari Sanskrit',serif", 'font-size': size, fill: C.redDk, text: name }, o);
  const p = k => { const s = Math.max(.001, M.ease.back(M.clamp(k))); o.setAttribute('transform', `translate(${x},${y}) scale(${s.toFixed(3)})`); o.style.opacity = M.clamp(k * 3); };
  p(0); return { g: o, pop: p };
}
/** Dashagriv as an ascetic: ten heads, no crown */
const TAP = { crown: 0, longHair: false, bun: true, garland: false, stole: false, sash: false, dhoti: C.saffron, border: C.red };
const tapas = (L, o = {}) => cast.ravan(L, Object.assign({}, TAP, o));
/** order in which nine heads are offered (outermost first); the middle one stays */
const ORDER = [0, 5, 1, 6, 2, 7, 3, 8, 4];
const heads = (f, gone) => ORDER.forEach((h, i) => f.heads[h].style.display = i < gone ? 'none' : '');
/** one head arcs from the neck into the fire */
function flyer(L, x0, y0, x1, y1) {
  const o = g(L), i = g(o);
  PH.head(i, [0, 0], .9, { skin: C.ravan, kind: 'demon', moustache: 'curl', longHair: false });
  return k => { const on = k > 0 && k < 1; o.style.display = on ? '' : 'none'; if (!on) return; o.setAttribute('transform', `translate(${M.mix(x0, x1, k).toFixed(1)},${(M.mix(y0, y1, k) - 260 * Math.sin(Math.PI * k)).toFixed(1)}) rotate(${(k * 300).toFixed(0)}) scale(${(1 - .45 * k).toFixed(3)})`); };
}
function brahma(L, o = {}) {
  const f = figure(L, Object.assign({ gender: 'm', build: 'slim', skin: '#e8955c', facing: -1, scale: 1.12, crown: 4, beard: 'white', moustache: 'curl', hairColor: '#ece6d6', dhoti: C.red, border: C.yellow, stole: C.yellow, dhotiLen: 'long', garland: true, tilak: C.red }, o));
  const [, nx, ny, k] = f.head.getAttribute('transform').match(/translate\(([-\d.]+),([-\d.]+)\) scale\(([-\d.]+)\)/);
  const other = g(f.torso, { transform: `translate(${nx},${ny}) scale(-1,1)` });
  PH.head(other, [26, 2], +k * .92, { skin: '#e8955c', crown: 4, beard: 'white', moustache: 'curl', hairColor: '#ece6d6' });
  f.torso.insertBefore(other, f.head);
  return f;
}
const deva = (L, skin, dhoti, o = {}) => figure(L, Object.assign({ gender: 'm', build: 'slim', skin, crown: 4, crownColor: C.gold, longHair: true, dhoti, border: C.yellow, stole: C.cream, garland: true, tilak: C.red }, o));
const saraswati = L => figure(L, { gender: 'f', skin: C.skin, skirt: C.white, blouse: C.cream, veil: C.white, veilBorder: C.gold, crown: true, scale: 1 });
const ekpair = { legF: [78, -128], legB: [0, 0] };

// 1 · hook
scene(1, 2, [[0, 540, 1010, 1.22], [st(2), 540, 940, 1.04]],
  (sh, back, act) => {
    night(back);
    sh.aura = FX.aura(act, { x: 540, y: 900, r: 420, level: .7 });
    sh.d = tapas(act, { scale: 1.1 }).set({ x: 540, floor: 1300 });
    sh.sw = props.sword(); sh.d.hold ? sh.d.hold('F', sh.sw) : null;
    fire(act, 540, 1380, 1.15);
  },
  (sh, t) => { sh.d.pose(mix(POSES.stand, { armF: [60, 110], armB: [20, 120], head: 4 }, M.seg(t, .2, 1.4))); });

// 2 · the three brothers
scene(2, 3, [[st(2) - .25, 540, 970, 1.02], [st(3), 540, 960, 1.06]],
  (sh, back, act) => {
    woods(back, 'dusk', 8);
    sh.d = tapas(act, { scale: .82 }).set({ x: 235, floor: 1360 });
    sh.k = cast.kumbhakaran(act, { scale: 1.0 }).set({ x: 610, floor: 1360 });
    sh.v = cast.vibhishan(act, { scale: .72, facing: -1 }).set({ x: 930, floor: 1360 });
    sh.n = [plate(act, 235, 700, 'रावण'), plate(act, 600, 560, 'कुंभकर्ण'), plate(act, 905, 760, 'विभीषण')];
  },
  (sh, t) => {
    [0, 6, 8].forEach((w, i) => sh.n[i].pop((t - WT(2, w)) / .5));
    const k = M.seg(t, WT(2, 9), WT(2, 9) + .6); [sh.d, sh.k, sh.v].forEach(f => f.pose(mix(POSES.stand, POSES.namaste, k)));
  });

// 3 · Kumbhakarna: fire, rain, water
scene(3, 4, [[st(3) - .25, 540, 970, 1.04], [st(4), 540, 960, 1.1]],
  (sh, back, act) => {
    sky(back, 'day', { clouds: 0 }); sh.hot = wash(back, '#e8641c'); sh.wet = wash(back, '#3d4a68'); sh.cold = wash(back, '#16224a');
    sh.sun = g(back); S.sun(sh.sun, 850, 420, 100); sh.moon = S.moon(back, 850, 420, 80); ground(back, 1215, C.earth);
    sh.f0 = g(act); fire(sh.f0, 190, 1230, .9); fire(sh.f0, 890, 1230, .9);
    sh.k = cast.kumbhakaran(act, { scale: 1.2, lower: 'sit' }).set({ x: 540, floor: 1350 });
    sh.f1 = g(act); fire(sh.f1, 150, 1420, 1.05); fire(sh.f1, 930, 1420, 1.05);
    sh.w = g(act); S.water(sh.w, { x0: -80, x1: 1160, y: 1130, h: 860 });
    sh.rain = drops(act, C.waterLt, RAIN, 90, 1.1); sh.snow = drops(act, C.white, FLOWER, 50, .25);
  },
  (sh, t) => {
    const r = M.seg(t, WT(3, 7) - .2, WT(3, 7) + .3), w = M.seg(t, WT(3, 11) - .2, WT(3, 11) + .3);
    show(sh.hot, .7 * (1 - r)); show(sh.wet, r * (1 - w)); show(sh.cold, w); show(sh.moon, w); show(sh.sun, 1 - r); show(sh.f0, 1 - r); show(sh.f1, 1 - r); show(sh.w, w);
    sh.rain(t, r * (1 - w)); sh.snow(t, w); sh.k.pose(Object.assign({}, POSES.namaste, { eye: .1 }));
  });

// 4 · Vibhishan: one foot, then the sun
scene(4, 5, [[st(4) - .25, 540, 980, 1.08], [WT(4, 9), 540, 970, 1.1], [WT(4, 9) + 1.2, 540, 920, 1.0, 'inOut'], [st(5), 540, 910, 1.03]],
  (sh, back, act) => {
    sky(back, 'day', { clouds: 2, sx0: 60, sx1: 400, ys: 420, ye: 520 });
    sh.sun = g(back); S.sun(sh.sun, 800, 480, 105); ground(back, 1215);
    S.forest(back, { x0: -140, x1: 260, floor: 1230, n: 2, s: .9, seed: 4 });
    sh.v = cast.vibhishan(act, { scale: 1.12 }).set({ x: 500, floor: 1370 });
    sh.fl = drops(act, C.pink, FLOWER, 46, .35);
  },
  (sh, t) => {
    const k = M.seg(t, WT(4, 9) - .2, WT(4, 9) + .6);
    sh.v.pose(mix(Object.assign({}, POSES.namaste, ekpair), Object.assign({}, POSES.both_up, { legF: [0, 0], legB: [0, 0] }), k));
    show(sh.sun, M.seg(t, WT(4, 9), WT(4, 9) + 1));
    sh.fl(t, M.env(t, WT(4, 7), WT(4, 7) + .5, WT(4, 9), WT(4, 9) + .6));
  }, true);

// 5-7 · the heads go into the fire; Brahma stops the tenth
scene(5, 8, [[st(5) - .25, 540, 1000, 1.04], [st(6), 540, 990, 1.1, 'inOut'], [st(7), 540, 960, 1.04], [WT(7, 3), 520, 970, 1.12, 'inOut'], [WT(7, 8) - .3, 520, 970, 1.14], [WT(7, 8) + .7, 540, 940, 1.0, 'inOut'], [st(8), 540, 940, 1.03]],
  (sh, back, act) => {
    night(back); sh.gold = wash(back, '#f0b429');
    sh.aura = FX.aura(act, { x: 380, y: 900, r: 330, level: .5 });
    sh.d = tapas(act, { scale: 1.05, lower: 'sit' }).set({ x: 370, floor: 1370 });
    sh.sw = g(act); const sw = g(sh.sw, { transform: 'translate(500,1010) rotate(-72) scale(1.5)' }); sw.appendChild(props.sword());
    fire(act, 760, 1360, 1.2);
    sh.fly = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(() => flyer(act, 380, 880, 760, 1260));
    sh.br = brahma(act).set({ x: 860, floor: 760 });
  },
  (sh, t) => {
    // two heads while line 6 is spoken, the other seven in the first words of line 7
    const times = [WT(6, 4), WT(6, 8) - .1].concat([0, 1, 2, 3, 4, 5, 6].map(i => st(7) + i * (WT(7, 3) - st(7) - .5) / 6));
    let gone = 0; times.forEach((a, i) => { const d = i < 2 ? .9 : .55; if (t >= a) gone++; sh.fly[i]((t - a) / d); }); heads(sh.d, gone);
    const cut = M.seg(t, WT(7, 4), WT(7, 4) + .8), br = M.seg(t, WT(7, 8) - .2, WT(7, 8) + .8, 'out');
    sh.d.pose(mix(mix(POSES.namaste, { armF: [70, 100], armB: [20, 120], head: 8 }, cut), POSES.namaste, br));
    show(sh.sw, cut * (1 - br));
    sh.br.set({ floor: M.mix(560, 900, br) }); sh.br.pose(POSES.bless); show(sh.br.root, br); show(sh.gold, .35 * br);
  });

// 8-10 · the boon he asks
scene(8, 11, [[st(8) - .25, 540, 970, 1.04], [st(9) - .2, 540, 970, 1.06], [st(9) + .8, 540, 940, 1.0, 'inOut'], [st(10) - .2, 540, 940, 1.02], [st(10) + .9, 440, 1080, 1.22, 'inOut'], [st(11), 440, 1090, 1.26]],
  (sh, back, act) => {
    woods(back, 'dusk', 13); sh.dark = wash(back, '#1a0a14');
    sh.d = tapas(act, { scale: .9 }).set({ x: 300, floor: 1370 }); heads(sh.d, 9);
    sh.br = brahma(act).set({ x: 830, floor: 1370 });
    sh.man = cast.villager(act, { scale: .3, facing: -1 }).set({ x: 600, floor: 1370 });
    const pos = [[150, 500], [410, 500], [670, 500], [930, 500], [280, 720], [540, 720], [800, 720]];
    sh.m = ['देवता', 'दैत्य', 'दानव', 'राक्षस', 'यक्ष', 'नाग', 'गरुड़'].map((n, i) => medal(act, pos[i][0], pos[i][1], 96, a => el('text', { x: 0, y: 14, 'text-anchor': 'middle', 'font-family': "'Tiro Devanagari Sanskrit',serif", 'font-size': 50, fill: C.redDk, text: n }, a)));
  },
  (sh, t) => {
    const no = t > WT(8, 7) && t < en(8);
    sh.d.pose(mix(mix(POSES.namaste, POSES.offer, M.seg(t, st(9), st(9) + .5)), POSES.angry, M.seg(t, st(10), st(10) + .7)));
    sh.d.speak((t > st(8) && t < WT(8, 6)) || (t > st(9) && t < en(10)));
    sh.br.pose(no ? Object.assign({}, POSES.point, { armF: [60, 100], gripF: 'open', head: 5 * Math.sin(t * 9) }) : POSES.bless); sh.br.speak(no);
    const away = M.seg(t, st(10) - .2, st(10) + .3);
    [2, 3, 4, 5, 6, 7, 8].forEach((w, i) => { sh.m[i].pop((t - WT(9, w + 1)) / .45); sh.m[i].g.style.opacity = M.clamp((t - WT(9, w + 1)) / .15) * (1 - away); });
    show(sh.dark, .4 * away); show(sh.man.root, away); show(sh.br.root, 1 - .6 * away);
  });

// 11 · granted: heads return, any shape he wants
scene(11, 12, [[st(11) - .25, 540, 960, 1.04], [en(11), 520, 950, 1.1]],
  (sh, back, act) => {
    woods(back, 'dusk', 13);
    sh.aura = FX.aura(act, { x: 350, y: 940, r: 380, level: .9 });
    sh.d = tapas(act, { scale: .95 }).set({ x: 340, floor: 1370 });
    sh.s = cast.ravan_sadhu(act, { scale: 1.05 }).set({ x: 340, floor: 1370 });
    sh.br = brahma(act).set({ x: 850, floor: 1370 });
  },
  (sh, t) => {
    heads(sh.d, 9 - Math.floor(9 * M.seg(t, WT(11, 4), WT(11, 4) + 1.4, 'lin')));
    sh.br.pose(POSES.bless); sh.br.speak(t > st(11) && t < WT(11, 4)); sh.d.pose(POSES.namaste);
    const a = WT(11, 8), other = t > a && t < a + 1.5; show(sh.s.root, other ? 1 : 0); show(sh.d.root, other ? 0 : 1);
    sh.aura.level = .8 + .2 * M.env(t, a - .2, a, a + .2, a + .5) + .2 * M.env(t, a + 1.3, a + 1.5, a + 1.7, a + 2);
  });

// 12-13 · Vibhishan asks for dharma
scene(12, 14, [[st(12) - .25, 540, 970, 1.04], [st(13), 540, 960, 1.04], [st(13) + 1.4, 420, 990, 1.16, 'inOut'], [st(14), 420, 990, 1.2]],
  (sh, back, act) => {
    woods(back, 'day', 21);
    sh.aura = FX.aura(act, { x: 300, y: 960, r: 340, level: 0 });
    sh.v = cast.vibhishan(act, { scale: .95 }).set({ x: 300, floor: 1370 });
    sh.br = brahma(act).set({ x: 830, floor: 1370 });
    sh.m = [medal(act, 320, 520, 130, EMB.lotus), medal(act, 700, 520, 130, EMB.bow)];
    sh.n = [plate(act, 320, 705, 'धर्म', 50), plate(act, 700, 705, 'ब्रह्मास्त्र', 50)];
    sh.fl = drops(act, C.yellow, FLOWER, 40, .3);
  },
  (sh, t) => {
    sh.v.pose(POSES.namaste); sh.v.speak(t > st(12) && t < en(12)); sh.br.pose(POSES.bless); sh.br.speak(t > st(13) && t < en(13));
    [WT(12, 7), WT(12, 12)].forEach((a, i) => { sh.m[i].pop((t - a) / .6); sh.n[i].pop((t - a - .2) / .5); });
    const k = M.seg(t, WT(13, 4), WT(13, 4) + .8); sh.aura.level = .35 + .65 * k; sh.fl(t, k);
  }, true);

// 14 · the gods are afraid
scene(14, 15, [[st(14) - .25, 560, 960, 1.06], [WT(14, 8) - .2, 540, 960, 1.04], [WT(14, 8) + .8, 720, 940, 1.2, 'inOut'], [WT(14, 17) - .3, 730, 930, 1.24], [WT(14, 17) + .8, 540, 950, 1.0, 'inOut'], [st(15), 540, 950, 1.02]],
  (sh, back, act) => {
    woods(back, 'dusk', 2); sh.red = wash(back, '#7a0d08');
    sh.dv = [deva(act, C.skin, C.blue, { scale: .74 }).set({ x: 95, floor: 1330 }), deva(act, '#7aa6d8', C.yellow, { scale: .78 }).set({ x: 230, floor: 1380 })];
    sh.br = brahma(act, { scale: .98, facing: -1 }).set({ x: 420, floor: 1370 });
    sh.br.set({ facing: -1 });
    sh.k = cast.kumbhakaran(act, { scale: 1.35, facing: -1 }).set({ x: 830, floor: 1380 });
  },
  (sh, t) => {
    sh.dv.forEach((f, i) => { f.pose(POSES.namaste); f.speak(i === 1 && t > WT(14, 8) - .3 && t < en(14)); });
    sh.br.pose(POSES.think);
    sh.k.pose(mix(POSES.stand, POSES.angry, M.seg(t, WT(14, 8), WT(14, 8) + .6)));
    show(sh.red, .5 * M.seg(t, WT(14, 8), WT(14, 8) + 1));
  });

// 15 · Saraswati on his tongue
scene(15, 16, [[st(15) - .25, 540, 950, 1.0], [en(15), 640, 850, 1.28]],
  (sh, back, act) => {
    night(back);
    sh.k = cast.kumbhakaran(act, { scale: 1.35, facing: -1 }).set({ x: 760, floor: 1380 });
    sh.aura = FX.aura(act, { x: 250, y: 650, r: 260, level: .9 });
    sh.s = g(act); sh.f = saraswati(sh.s); sh.f.set({ x: 0, floor: 260 });
    sh.n = plate(act, 250, 1000, 'देवी सरस्वती', 52);
  },
  (sh, t) => {
    const k = M.seg(t, WT(15, 5) - .3, en(15) - .1);
    const s = M.mix(1, .08, k), x = M.mix(250, 705, k), y = M.mix(650, 800, k);
    sh.s.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${s.toFixed(3)})`); show(sh.s, 1 - M.seg(k, .85, 1));
    sh.f.pose(POSES.bless); sh.aura.level = .9 * (1 - k);
    sh.n.pop((t - WT(15, 1)) / .5); sh.n.g.style.opacity = M.clamp((t - WT(15, 1)) * 4) * (1 - M.seg(k, .1, .5));
    sh.k.pose({ head: -6 });
  });

// 16 · the sleep boon
scene(16, 17, [[st(16) - .25, 600, 960, 1.1], [WT(16, 9) - .3, 600, 960, 1.14], [WT(16, 9) + .5, 540, 960, 1.0, 'inOut'], [st(17), 540, 960, 1.03]],
  (sh, back, act) => {
    night(back);
    sh.br = brahma(act, { facing: 1 }).set({ x: 230, floor: 1370 });
    sh.k = cast.kumbhakaran(act, { scale: 1.35, facing: -1 }).set({ x: 750, floor: 1380 });
    sh.z = [0, 1, 2].map(i => el('text', { x: 0, y: 0, 'font-family': "'Cormorant Garamond',serif", 'font-weight': 700, 'font-size': 90 + i * 40, fill: C.cream, text: 'z' }, act));
  },
  (sh, t) => {
    const a = WT(16, 4);
    sh.k.speak(t > a && t < WT(16, 8)); sh.br.pose(mix(POSES.stand, POSES.bless, M.seg(t, WT(16, 10), WT(16, 10) + .5))); sh.br.speak(t > WT(16, 10) && t < en(16));
    sh.k.pose({ head: 16 * M.seg(t, WT(16, 7), WT(16, 7) + 1), eye: 1 - M.seg(t, WT(16, 7), WT(16, 7) + 1) });
    sh.z.forEach((z, i) => { z.setAttribute('x', 800 + i * 70); z.setAttribute('y', 640 - i * 110 + 10 * Math.sin(t * 2 + i)); show(z, M.seg(t, WT(16, 7) + i * .35, WT(16, 7) + i * .35 + .4)); });
  });

// 17 · regret
scene(17, 18, [[st(17) - .25, 600, 940, 1.12], [en(17), 620, 920, 1.22]],
  (sh, back, act) => {
    night(back);
    sh.s = g(act); const f = saraswati(sh.s); f.set({ x: 0, floor: 200 }); f.pose(POSES.bless);
    sh.k = cast.kumbhakaran(act, { scale: 1.35, facing: -1 }).set({ x: 700, floor: 1380 });
  },
  (sh, t) => {
    const k = M.seg(t, st(17) - .2, st(17) + 1.6);
    sh.s.setAttribute('transform', `translate(${M.mix(650, 180, k).toFixed(1)},${M.mix(800, 480, k).toFixed(1)}) scale(${M.mix(.1, .75, k).toFixed(3)})`); show(sh.s, M.env(t, st(17) - .2, st(17) + .2, st(17) + 1.4, st(17) + 2.2));
    sh.k.pose(mix(POSES.stand, POSES.grieve, M.seg(t, st(17), st(17) + .8))); sh.k.speak(t > WT(17, 4) && t < en(17));
  });

// 18 · the one mistake
scene(18, 0, [[st(18) - .25, 540, 970, 1.08], [WT(18, 7), 540, 960, 1.04], [END, 540, 940, 1.0]],
  (sh, back, act) => {
    sky(back, 'dusk'); sh.dark = wash(back, '#130b2a'); ground(back, 1215, C.earth);
    sh.aura = FX.aura(act, { x: 300, y: 940, r: 360, level: .8 });
    sh.d = cast.ravan(act, { scale: .98, garland: false }).set({ x: 330, floor: 1370 });
    sh.light = FX.aura(act, { x: 880, y: 1000, r: 300, level: 0 });
    sh.man = cast.villager(act, { scale: .66, facing: -1, turban: false, bun: true }).set({ x: 880, floor: 1370 });
    sh.bow = g(act); const b = g(sh.bow, { transform: 'translate(780,1130) scale(1.35)' }); b.appendChild(props.bow({ string: true }));
    sh.man.root.style.filter = sh.bow.style.filter = 'brightness(.1)';
  },
  (sh, t) => {
    const k = M.seg(t, WT(18, 7) - .2, WT(18, 7) + 1.4);
    sh.d.pose(POSES.angry); show(sh.dark, .35 + .35 * k); sh.light.level = k; show(sh.man.root, k); show(sh.bow, k);
  });
F.ready();
