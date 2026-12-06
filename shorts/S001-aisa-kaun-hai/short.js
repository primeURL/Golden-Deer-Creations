/* S001 "Aisa kaun hai": Valmiki asks, Narad lists the qualities, the name comes last. */
const F = PH.Film({ format: 'short', seconds: END, title: 'S001 Aisa kaun hai' });
const st = k => LINES[k].s, en = k => LINES[k].e, at = (k, f = 0) => st(k) + (en(k) - st(k)) * f;
const mix = (a, b, k) => M.lerp(Object.assign({}, POSES.stand, a), Object.assign({}, POSES.stand, b), k);
const SPLIT = st(9) - .3; // question and answer on the ashram, then the qualities

// ---------------------------------------------------------------- captions: words arrive one by one (Instagram)
const css = document.createElement('style');
css.textContent = `.c{position:absolute;left:60px;right:60px;top:1470px;transform:translateY(-50%);text-align:center;font:600 74px/1.2 'Cormorant Garamond',Georgia,serif;color:#fff;text-shadow:0 0 4px #000,0 3px 6px #000,0 0 26px #000b;text-wrap:balance}
  .c span,.c b{opacity:0}.c b{font-weight:700;font-style:italic;font-size:1.12em;color:#ffcf9a}.c.big b{font-size:2.7em}`;
document.head.appendChild(css);
const box = document.createElement('div'); document.getElementById('pk-stage').appendChild(box);
let cur;
F.tickers.push(t => {
  const c = CAPS.find(c => t >= c.t0 && t < c.t1);
  if (c !== cur) { cur = c; box.className = 'c' + (c && c.big ? ' big' : ''); box.innerHTML = c ? c.w.map(([w, , k]) => (c.big ? w.replace(/"/g, '') : w)).map((w, i) => c.w[i][2] ? `<b>${w}</b>` : `<span>${w}</span>`).join(' ') : ''; }
  if (c) [...box.children].forEach((el, i) => el.style.opacity = M.seg(t, c.w[i][1] - .08, c.w[i][1] + .08).toFixed(3));
});

/** medallions that pop at t0 and leave at t1 */
const meds = (L, list) => list.map(([t0, t1, draw, x, y, bg, r = 68]) => ({ t0, t1, m: medal(L, x, y, r, draw, bg || C.cream) }));
const runMeds = (list, T) => list.forEach(o => { o.m.pop((T - o.t0) / .5); if (T > o.t1 - .2) o.m.g.style.opacity = 1 - M.seg(T, o.t1 - .2, o.t1 + .2); });

// ---------------------------------------------------------------- shot A: the ashram
F.shot({ from: 0, to: SPLIT,
  camKeys: [[0, 400, 1100, 1.5], [at(1, .5), 420, 1080, 1.45], [st(2) - .2, 540, 960, 1.0, 'inOut'], [en(6), 540, 960, 1.04], [st(7) + .4, 600, 1020, 1.14, 'inOut'], [SPLIT, 605, 1015, 1.18]],
  build(sh) {
    const back = sh.layer(1), act = sh.layer(1);
    S.sky(back, { mode: 'day', x0: -50, x1: 1130, y0: -50, y1: 1300, sun: { x: 900, y: 190, r: 62 }, clouds: 3, sx0: 80, sx1: 900, ys: 430, ye: 470 });
    S.ground(back, { x0: -50, x1: 1130, y: 1200, color: C.green, fx0: 30, fx1: 1050, flowers: 26, h: 760 });
    S.forest(back, { x0: -120, x1: 330, floor: 1215, n: 3, s: 1.0, seed: 11 });
    S.hut(back, { x: 880, floor: 1225, s: 1.15 });
    S.tulsi(back, 585, 1260, 1.0); S.rangoli(back, 560, 1340, 80);
    sh.val = cast.valmiki(act, { scale: 1.12, lower: 'sit', seed: 4 }).set({ x: 290, floor: 1335 });
    shape(act, 'M130,1338 h300 l18,26 h-336 Z', C.ochreDk);
    sh.aura = FX.aura(act, { x: 810, y: 960, r: 330, level: 0 });
    sh.nar = narad(act, { scale: 1.12, facing: -1, seed: 8 });
    const end = en(6) + .8, row = [470, 640];
    sh.meds = meds(act, [
      [at(2, .55), end, EMB.bow, 150, row[0]], [at(2, .85), end, EMB.crown, 410, row[0]],
      [at(3, .05), end, EMB.scale, 670, row[0]], [at(3, .45), end, EMB.conch, 930, row[0]],
      [at(4, .22), end, EMB.book, 150, row[1]], [at(4, .8), end, EMB.moon, 410, row[1], C.indigo],
      [at(5, .15), end, EMB.sea, 670, row[1]], [at(6, .55), end, EMB.fire, 930, row[1]],
    ]);
    overlay(sh, F, 1);
  },
  update(sh, t) {
    const down = M.seg(t, 3.0, 5.8, 'out'); // Narad comes down from the sky during the hook
    sh.nar.set({ x: 810, floor: M.mix(560, 1335, down) }); sh.nar.root.style.opacity = M.seg(t, 3.0, 3.8);
    sh.aura.level = .6 * M.env(t, 3.4, 4.2, 5.4, 6.6); sh.aura.y = M.mix(560, 1335, down) - 375;
    sh.val.pose(mix(POSES.lap, POSES.namaste, M.env(t, 5.2, 6.0, st(2) - .4, st(2) + .2)));
    const ask = M.env(t, st(2), st(2) + .8, en(6), en(6) + .6);
    if (ask > 0) sh.val.pose(mix(POSES.lap, { armF: [40, 96], armB: [14, 70], gripF: 'open' }, ask));
    sh.val.speak(t > st(2) && t < en(6));
    const bless = M.env(t, at(7, .6), at(7, .6) + .8, en(8) - .4, en(8) + .4);
    sh.nar.pose(mix(POSES.stand, POSES.bless, bless)); sh.nar.pose({ expr: t > at(7, .5) ? 'joy' : 'calm' });
    sh.nar.speak((t > at(7, .75) && t < en(7)) || (t > st(8) && t < en(8)));
    runMeds(sh.meds, t);
  },
});

// ---------------------------------------------------------------- shot B: the qualities round an unnamed figure, then the name
F.shot({ from: SPLIT, to: END, transition: 'fade', tdur: .6,
  camKeys: [[0, 540, 960, 1.0], [st(15) - SPLIT, 540, 995, 1.07], [RAM - SPLIT - .1, 540, 1000, 1.12, 'inOut'], [RAM - SPLIT + .5, 540, 995, 1.07, 'out'], [END - SPLIT, 540, 1000, 1.11]],
  build(sh) {
    const back = sh.layer(1), act = sh.layer(1);
    shape(back, 'M-50,-50 H1130 V1970 H-50 Z', C.wall, { w: 0 });
    for (let i = 0; i < 46; i++) { const x = 50 + M.rand(i, 2) * 980, y = 290 + M.rand(i, 8) * 880; shape(back, `M${x},${y - 11} L${x + 11},${y} L${x},${y + 11} L${x - 11},${y} Z`, C.ochreDk, { w: 0 }); }
    S.ground(back, { x0: -50, x1: 1130, y: 1230, color: C.green, fx0: 30, fx1: 1050, flowers: 22, h: 730 });
    sh.aura = FX.aura(act, { x: 540, y: 790, r: 440, level: .8 });
    sh.ram = cast.ram(act, { scale: 1.55, seed: 1 }).set({ x: 530, floor: 1325 });
    sh.ram.hold('F', props.bow({ len: 150 }), { upright: true });
    // spots: left and right of the figure
    const P = [[140, 450], [940, 450], [140, 700], [940, 700], [140, 950], [940, 950]];
    const m = (k, f, draw, i, until, bg) => [at(k, f), at(until, 0), draw, P[i][0], P[i][1], bg, 92];
    sh.meds = meds(act, [
      m(9, 0, EMB.scale, 0, 10), m(9, .55, EMB.book, 1, 10), m(9, .8, EMB.bow, 2, 10),
      m(10, 0, EMB.lotus, 3, 11), m(10, .45, EMB.conch, 4, 11),
      m(11, .1, EMB.sea, 5, 12), m(11, .6, EMB.sea, 4, 12),
      m(12, 0, EMB.lotus, 0, 13), m(12, .45, EMB.sea, 1, 13), m(12, .75, EMB.hill, 2, 13),
      m(13, 0, EMB.crown, 3, 14), m(13, .55, EMB.moon, 4, 14, C.indigo),
      m(14, 0, EMB.fire, 0, 15), m(14, .25, EMB.earth, 1, 15), m(14, .45, EMB.gold, 2, 15), m(14, .7, EMB.scale, 3, 15),
    ]);
    // petals fall once the name is spoken
    const petals = g(act);
    sh.petals = Array.from({ length: 70 }, (_, i) => shape(petals, 'M0,-14 C12,-6 12,8 0,14 C-12,8 -12,-6 0,-14 Z', [C.pink, C.red, C.orange, C.yellow][i % 4], { w: 1.4 }));
    sh.flash = el('rect', { x: -50, y: -50, width: 1180, height: 2020, fill: '#fff4cf', opacity: 0 }, sh.layer(0));
    overlay(sh, F, 1, true);
  },
  update(sh, t) {
    const T = t + SPLIT, r = M.seg(T, RAM - .05, RAM + .35, 'out');
    // a dark shape until the name is said
    sh.ram.root.style.filter = r >= 1 ? '' : `brightness(${(.08 + .92 * r * r).toFixed(3)})`;
    sh.ram.pose(POSES.hold_bow);
    sh.aura.level = .55 + .25 * M.seg(T, st(14), en(14)) + .5 * r;
    sh.flash.setAttribute('opacity', (.85 * M.env(T, RAM - .1, RAM, RAM + .05, RAM + .6)).toFixed(3));
    runMeds(sh.meds, T);
    sh.petals.forEach((p, i) => {
      const d = T - RAM - M.rand(i, 3) * 1.4, y = -40 + d * (320 + M.rand(i, 4) * 220), x = 40 + M.rand(i, 5) * 1000 + 30 * Math.sin(d * 2 + i);
      p.style.opacity = d > 0 && y < 1330 ? 1 : 0; p.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${(d * 90 + i * 40).toFixed(0)})`);
    });
  },
});
F.ready();
