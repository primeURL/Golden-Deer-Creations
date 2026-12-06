/* S002 "Pehla shlok": two birds, a hunter, a curse that came out as the first shloka. */
const F = PH.Film({ format: 'short', seconds: END, title: 'S002 Pehla shlok' });
const st = k => LINES[k].s, en = k => LINES[k].e;
const mix = (a, b, k) => M.lerp(Object.assign({}, POSES.stand, a), Object.assign({}, POSES.stand, b), k);
const show = (n, v) => { n.style.opacity = M.clamp(v).toFixed(3); };

// ---------------------------------------------------------------- captions: words arrive one by one
const css = document.createElement('style');
css.textContent = `.c{position:absolute;left:60px;right:60px;top:1470px;transform:translateY(-50%);text-align:center;font:600 74px/1.2 'Cormorant Garamond',Georgia,serif;color:#fff;text-shadow:0 0 4px #000,0 3px 6px #000,0 0 26px #000b;text-wrap:balance}
  .c span,.c b{opacity:0}.c b{font-weight:700;font-style:italic;font-size:1.12em;color:#ffcf9a}.c.deva{font:400 70px/1.45 'Tiro Devanagari Sanskrit',serif;color:#ffd98a}`;
document.head.appendChild(css);
const box = document.createElement('div'); document.getElementById('pk-stage').appendChild(box);
let cur;
F.tickers.push(t => {
  const c = CAPS.find(c => t >= c.t0 && t < c.t1);
  if (c !== cur) { cur = c; box.className = 'c' + (c && c.deva ? ' deva' : ''); box.innerHTML = c ? c.w.map(([w, , k]) => k && !c.deva ? `<b>${w}</b>` : `<span>${w}</span>`).join(' ') : ''; }
  if (c) [...box.children].forEach((e, i) => e.style.opacity = M.seg(t, c.w[i][1] - .08, c.w[i][1] + .08).toFixed(3));
});

/** a shot that runs from just before line a to just before line b; update gets film time */
function scene(a, b, cam, build, update, light) {
  const from = a === 1 ? 0 : st(a) - .25, to = b ? st(b) - .25 : END;
  F.shot({ from, to, transition: a === 1 ? 'cut' : 'fade', tdur: .45,
    camKeys: cam.map(k => [k[0] - from, ...k.slice(1)]),
    build(sh) { const back = sh.layer(1), act = sh.layer(1); build(sh, back, act, from); overlay(sh, F, 2, light); },
    update(sh, t) { update && update(sh, t + from); } });
}
const sky = (b, mode, extra = {}) => S.sky(b, Object.assign({ mode, x0: -60, x1: 1140, y0: -60, y1: 1300 }, extra));
const ground = (b, y = 1200, color = C.green) => S.ground(b, { x0: -60, x1: 1140, y, color, fx0: 30, fx1: 1050, flowers: 22, h: 1980 - y });
function riverbank(b, mode) {
  sky(b, mode, mode === 'day' ? { sun: { x: 900, y: 330, r: 56 }, clouds: 2, sx0: 80, sx1: 600, ys: 420, ye: 480 } : {});
  S.forest(b, { x0: -80, x1: 1120, floor: 940, n: 7, s: .6, seed: 5 });
  S.water(b, { x0: -60, x1: 1140, y: 930, h: 300, kind: 'river', fish: 5, lotus: 3, fx0: 80, fx1: 1000 });
  ground(b, 1215);
}
function tipper(L) { const w = g(L); w.fall = (deg, x, y) => w.setAttribute('transform', `rotate(${deg.toFixed(2)},${x},${y})`); return w; }
function pair(L, mx = 560, fx = 850, floor = 1340) {
  const male = tipper(L), fem = tipper(L);
  crane(male, mx, floor, 1.35, 1); crane(fem, fx, floor, 1.25, -1);
  return { male, fem, mx, fx, floor };
}
const heart = (L) => { const h = g(L); shape(h, 'M0,20 C-44,-6 -30,-44 0,-22 C30,-44 44,-6 0,20 Z', C.red, { w: 3 }); return h; };
const hunter = (L, o) => figure(L, Object.assign({ gender: 'm', build: 'broad', skin: C.skinDk, hairColor: '#150d0a', longHair: true, moustache: 'curl', dhoti: C.greenDk, border: C.brown, necklace: false, patka: false, sash: C.brown }, o));
const sage = (L, o) => cast.valmiki(L, Object.assign({ seed: 4 }, o));

// 1 · hook: the curse
scene(1, 2, [[0, 540, 1000, 1.16], [st(2), 540, 970, 1.02]],
  (sh, back, act) => {
    sky(back, 'dusk'); ground(back, 1215, C.greenDk);
    sh.aura = FX.aura(act, { x: 470, y: 840, r: 400, level: .8 });
    sh.val = sage(act, { scale: 1.45 }).set({ x: 430, floor: 1370 });
    const c = tipper(act); crane(c, 870, 1370, 1.1, -1);
  },
  (sh, t) => { sh.val.pose(mix(POSES.stand, POSES.angry, M.seg(t, 0, .5))); sh.val.pose({ armF: [M.mix(60, 112, M.seg(t, 2.6, 3.3)), M.mix(30, 8, M.seg(t, 2.6, 3.3))] }); sh.aura.level = .5 + .5 * M.seg(t, 3.2, 4.2); });

// 2-3 · the river, the sage, the two birds
scene(2, 4, [[st(2) - .25, 540, 960, 1.0], [st(3) - .3, 540, 960, 1.04], [st(3) + 1.2, 690, 1120, 1.45, 'inOut'], [st(4), 700, 1120, 1.52]],
  (sh, back, act) => {
    riverbank(back, 'day');
    sh.dis = cast.sage(act, { scale: .72, seed: 9, beard: false, hairColor: '#1a1210' }).set({ x: -300, floor: 1350 });
    sh.val = sage(act, { scale: .95 }).set({ x: -120, floor: 1370 });
    sh.p = pair(act, 640, 880, 1330);
    sh.h = [0, 1, 2].map(() => heart(act));
  },
  (sh, t) => {
    const a = st(2) - .25, b = st(3) + .2;
    [[sh.val, -120, 290], [sh.dis, -300, 110]].forEach(([f, x0, x1]) => { const x = M.mix(x0, x1, M.seg(t, a, b, 'lin')); f.set({ x }); if (t < b) f.walk(Math.abs(x - x0) / 130, 1); else f.stand(); });
    const hop = Math.max(0, Math.sin(t * 5));
    sh.p.male.fall(6 * Math.sin(t * 3), sh.p.mx, sh.p.floor); sh.p.fem.fall(-6 * Math.sin(t * 3 + 1), sh.p.fx, sh.p.floor - 8 * hop);
    sh.h.forEach((h, i) => { const k = ((t - st(3)) * .45 + i / 3) % 1; h.setAttribute('transform', `translate(${760 + 30 * Math.sin(k * 6 + i)},${1040 - 220 * k}) scale(${.6 + .6 * k})`); show(h, t > st(3) ? 1 - k : 0); });
  });

// 4 · the arrow
const HIT = st(4) + 1.9;
scene(4, 5, [[st(4) - .25, 480, 1090, 1.16], [HIT, 580, 1100, 1.22, 'inOut'], [st(5), 660, 1130, 1.34]],
  (sh, back, act, from) => {
    riverbank(back, 'dusk');
    sh.p = pair(act, 660, 890, 1340);
    sh.hun = hunter(act, { scale: .98, seed: 12 }).set({ x: 250, floor: 1370 });
    sh.bow = PH.bowRig(sh.hun, { side: 'F', len: 130 });
    S.forest(act, { x0: -140, x1: 130, floor: 1420, n: 2, s: .55, seed: 21 });
    PH.arrowFly(act, { from: [410, 1075], to: [630, 1160], t0: HIT - .28 - from, t1: HIT - from, len: 150 });
    sh.stuck = props.arrow({ len: 120 }); const s = g(act, { transform: 'translate(580,1150) rotate(100)' }); s.appendChild(sh.stuck); sh.stuckG = s;
    sh.p.male.appendChild(s);
  },
  (sh, t) => {
    sh.hun.pose(mix(POSES.hold_bow, POSES.draw_bow, M.seg(t, st(4), HIT - .6)));
    sh.bow.arrow = t < HIT - .28; sh.bow.draw = t < HIT - .28 ? M.seg(t, st(4) + .4, HIT - .5) : 0;
    show(sh.stuckG, t >= HIT ? 1 : 0);
    const k = M.seg(t, HIT, HIT + .9, 'out');
    sh.p.male.fall(-82 * k, sh.p.mx - 20, sh.p.floor);
    sh.p.fem.fall(-14 * M.seg(t, HIT + .5, HIT + 1.3) + 3 * Math.sin(t * 9) * M.seg(t, HIT + 1, HIT + 1.4), sh.p.fx, sh.p.floor);
  });

// 5 · her cry, his anger
const SEE = st(5) + (en(5) - st(5)) * .36;
scene(5, 6, [[st(5) - .25, 630, 1150, 1.28], [SEE - .2, 630, 1150, 1.34], [SEE + .8, 440, 1060, 1.18, 'inOut'], [st(6), 440, 1050, 1.24]],
  (sh, back, act) => {
    riverbank(back, 'dusk');
    sh.val = sage(act, { scale: 1.0 }).set({ x: 210, floor: 1370 });
    sh.p = pair(act, 620, 840, 1340); sh.p.male.fall(-82, sh.p.mx - 20, sh.p.floor);
    sh.tears = [0, 1, 2].map(() => shape(act, 'M0,-12 C8,0 10,8 0,12 C-10,8 -8,0 0,-12 Z', C.waterLt, { w: 2 }));
  },
  (sh, t) => {
    sh.p.fem.fall(-24 + 4 * Math.sin(t * 8), sh.p.fx, sh.p.floor);
    sh.tears.forEach((d, i) => { const k = (t * 1.1 + i / 3) % 1; d.setAttribute('transform', `translate(${722 - 10 * i},${1075 + 150 * k})`); show(d, 1 - k); });
    const ang = M.seg(t, SEE + 1.5, SEE + 2.1);
    sh.val.pose(mix(mix(POSES.stand, POSES.grieve, M.seg(t, SEE, SEE + .6)), POSES.angry, ang));
    if (ang > 0) sh.val.pose({ armF: [M.mix(60, 100, ang), M.mix(30, 10, ang)] });
  });

// 6-7 · the shloka, and what it means
scene(6, 8, [[st(6) - .25, 430, 1000, 1.22], [en(6), 440, 960, 1.08], [st(7) + .8, 540, 960, 1.0, 'inOut'], [st(8), 560, 970, 1.04]],
  (sh, back, act) => {
    sky(back, 'night', { stars: 40, sx0: 40, sx1: 1040, ys: 260, ye: 700 }); ground(back, 1215, C.earth);
    sh.aura = FX.aura(act, { x: 340, y: 840, r: 380, level: .9 });
    sh.val = sage(act, { scale: 1.3 }).set({ x: 320, floor: 1370 });
    sh.hun = hunter(act, { scale: .92, facing: -1, seed: 12 }).set({ x: 870, floor: 1370 });
  },
  (sh, t) => {
    sh.val.pose(POSES.angry); sh.val.pose({ armF: [100, 10] }); sh.val.speak(t > st(6) && t < en(6));
    sh.aura.level = .7 + .3 * Math.sin((t - st(6)) * 2);
    const k = M.seg(t, st(7), st(7) + .6);
    show(sh.hun.root, k); sh.hun.pose(mix(POSES.stand, POSES.bow_down, M.seg(t, st(7) + .8, st(7) + 1.8)));
  });

// 8-9 · he is surprised: the words are like a song
scene(8, 10, [[st(8) - .25, 540, 1000, 1.18], [st(9) - .2, 540, 960, 1.02, 'inOut'], [st(10), 540, 950, 1.06]],
  (sh, back, act) => {
    shape(back, 'M-60,-60 H1140 V1980 H-60 Z', C.wall, { w: 0 }); ground(back, 1215);
    sh.waves = [0, 1, 2].map(i => line(back, '', [C.red, C.orange, C.green][i], 7, { opacity: .75 }));
    sh.val = sage(act, { scale: 1.3 }).set({ x: 430, floor: 1370 });
    sh.notes = Array.from({ length: 8 }, (_, i) => { const n = g(act); circle(n, 0, 0, 15, [C.red, C.green, C.indigo][i % 3], { w: 2 }); line(n, 'M14,-2 V-62 q22,6 20,28', C.ink, 6); return n; });
    sh.med = medal(act, 540, 520, 190, a => el('text', { x: 0, y: 26, 'text-anchor': 'middle', 'font-family': "'Tiro Devanagari Sanskrit',serif", 'font-size': 82, fill: C.redDk, text: 'श्लोक' }, a));
  },
  (sh, t) => {
    const w = M.seg(t, st(8) + 1.4, st(8) + 2.4);
    sh.val.pose(mix(POSES.think, POSES.namaste, M.seg(t, st(9), st(9) + .8))); sh.val.pose({ head: -10 * M.env(t, st(8), st(8) + .5, st(9) - .4, st(9)) });
    sh.waves.forEach((p, i) => { let d = ''; for (let x = -60; x <= 1140; x += 30) d += (d ? ' L' : 'M') + x + ',' + (700 + i * 55 + 34 * Math.sin(x * .012 - t * 3 + i)).toFixed(0); p.setAttribute('d', d); show(p, .75 * w); });
    sh.notes.forEach((n, i) => { const k = (t * .22 + i / 8) % 1; n.setAttribute('transform', `translate(${(1100 - 1150 * k).toFixed(0)},${(700 + (i % 3) * 55 + 34 * Math.sin(k * 14 - t * 3)).toFixed(0)})`); show(n, w); });
    sh.med.pop((t - (st(9) + .9)) / .7);
  }, true);

// 10-12 · Brahma
scene(10, 13, [[st(10) - .25, 540, 960, 1.0], [st(11), 560, 980, 1.08, 'inOut'], [st(12) - .2, 560, 980, 1.1], [st(12) + 1, 540, 960, 1.0, 'inOut'], [st(13), 540, 950, 1.03]],
  (sh, back, act) => {
    sky(back, 'day', { clouds: 2, sx0: 80, sx1: 400, ys: 420, ye: 480 }); ground(back, 1215);
    S.forest(back, { x0: -140, x1: 300, floor: 1230, n: 3, s: .95, seed: 11 }); S.hut(back, { x: 140, floor: 1240, s: .95 });
    sh.aura = FX.aura(act, { x: 780, y: 900, r: 360, level: .9 });
    sh.br = figure(act, { gender: 'm', build: 'slim', skin: '#e8955c', facing: -1, scale: 1.18, crown: 4, beard: 'white', moustache: 'curl', hairColor: '#ece6d6', dhoti: C.red, border: C.yellow, stole: C.yellow, dhotiLen: 'long', garland: true, tilak: C.red });
    const [, nx, ny, k] = sh.br.head.getAttribute('transform').match(/translate\(([-\d.]+),([-\d.]+)\) scale\(([-\d.]+)\)/);
    const other = g(sh.br.torso, { transform: `translate(${nx},${ny}) scale(-1,1)` });
    PH.head(other, [26, 2], +k * .92, { skin: '#e8955c', crown: 4, beard: 'white', moustache: 'curl', hairColor: '#ece6d6' });
    sh.br.torso.insertBefore(other, sh.br.head);
    sh.val = sage(act, { scale: 1.05 }).set({ x: 330, floor: 1370 });
    sh.m = [medal(act, 220, 560, 110, EMB.sea), medal(act, 540, 470, 110, EMB.hill)];
  },
  (sh, t) => {
    const k = M.seg(t, st(10), st(10) + 1.5, 'out'), y = M.mix(500, 1370, k);
    sh.br.set({ x: 780, floor: y }); show(sh.br.root, M.seg(t, st(10) - .1, st(10) + .5)); sh.aura.y = y - 420; sh.aura.level = .9 * M.seg(t, st(10), st(10) + .6);
    sh.br.pose(mix(POSES.stand, POSES.bless, M.seg(t, st(11), st(11) + .7))); sh.br.speak(t > st(11) + .2 && t < en(12));
    sh.val.pose(mix(POSES.stand, POSES.namaste, M.seg(t, st(10) + 1, st(10) + 1.8)));
    sh.m.forEach((m, i) => m.pop((t - (st(12) + .5 + i * .6)) / .6));
  });

// 13 · the Ramayan is written
scene(13, 14, [[st(13) - .25, 520, 1060, 1.12], [st(14), 520, 1030, 1.28]],
  (sh, back, act) => {
    sky(back, 'night', { stars: 36, sx0: 40, sx1: 1040, ys: 260, ye: 700, moon: { x: 880, y: 420, r: 54 } }); ground(back, 1215, C.earth);
    S.hut(back, { x: 880, floor: 1250, s: 1.0 });
    shape(act, 'M220,1372 h330 l20,30 h-370 Z', C.ochreDk);
    sh.val = sage(act, { scale: 1.25, lower: 'sit' }).set({ x: 340, floor: 1370 });
    shape(act, 'M520,1270 h300 v26 h-300 Z M560,1296 v90 M780,1296 v90', C.brown, { w: 4 });
    for (let i = 0; i < 5; i++) shape(act, `M${540 + i * 3},${1252 - i * 18} h240 v14 h-240 Z`, C.cream, { w: 2.4 });
    lamp(act, 860, 1300, 1.3);
  },
  (sh, t) => { sh.val.pose({ armF: [38 + 6 * Math.sin(t * 7), 62 + 5 * Math.sin(t * 9)], armB: [20, 60], head: 12, torso: 6 }); });

// 14 · who will sing it?
scene(14, 0, [[st(14) - .25, 540, 980, 1.0], [END, 540, 990, 1.12]],
  (sh, back, act) => {
    shape(back, 'M-60,-60 H1140 V1980 H-60 Z', C.wall, { w: 0 }); ground(back, 1230);
    const a = FX.aura(act, { x: 540, y: 950, r: 440, level: 1 }); a.level = 1;
    [[390, 1, 3], [700, -1, 8]].forEach(([x, facing, seed]) => { const f = cast.ram_child(act, { scale: 1.45, facing, seed, crown: 0, jata: true }).set({ x, floor: 1370 }); f.pose(POSES.namaste); f.root.style.filter = 'brightness(.08)'; });
    el('text', { x: 540, y: 520, 'text-anchor': 'middle', 'font-family': "'Cormorant Garamond',Georgia,serif", 'font-weight': 700, 'font-size': 260, fill: C.redDk, text: '?' }, act);
  }, null, true);
F.ready();
