/* S003 "Ravan ka janm" (Uttar Kand sarga 9): the problem is born. */
const F = PH.Film({ format: 'short', seconds: END, title: 'S003 Ravan janm' });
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
    build(sh) { const back = sh.layer(1), act = sh.layer(1); build(sh, back, act, from); overlay(sh, F, 3, light); },
    update(sh, t) { update && update(sh, t + from); } });
}
const sky = (b, mode, extra = {}) => S.sky(b, Object.assign({ mode, x0: -80, x1: 1160, y0: -80, y1: 1300 }, extra));
const ground = (b, y = 1215, color = C.green) => S.ground(b, { x0: -80, x1: 1160, y, color, fx0: 30, fx1: 1050, flowers: 20, h: 1990 - y });
const night = (b) => { sky(b, 'night', { stars: 34, sx0: 40, sx1: 1040, ys: 260, ye: 700 }); ground(b, 1215, C.earth); };
const wall = (b) => { shape(b, 'M-80,-80 H1160 V1990 H-80 Z', C.wall, { w: 0 }); ground(b, 1225); };

const vishrava = (L, o) => cast.sage(L, Object.assign({ scale: 1.2, seed: 21, dhoti: C.cream, stole: C.red }, o));
const sumali = (L, o) => figure(L, Object.assign({ gender: 'm', kind: 'demon', build: 'heavy', skin: '#5a3b55', crown: 3, crownColor: C.gold, moustache: 'curl', beard: 'white', dhoti: C.indigo, border: C.yellow, sash: C.red, scale: 1.1 }, o));
const kaikasi = (L, o) => figure(L, Object.assign({ gender: 'f', skin: C.skinDk, skirt: C.purple, blouse: C.red, veil: C.orange, veilBorder: C.yellow, scale: 1.1, seed: 6 }, o));
const kuber = (L, o) => figure(L, Object.assign({ gender: 'm', build: 'heavy', skin: C.skinM, crown: 5, crownColor: C.gold, longHair: true, moustache: 'curl', dhoti: C.yellow, border: C.red, stole: C.red, garland: true, tilak: C.red }, o));
/** the child born with ten heads and twenty arms */
function dashgreev(L, x, floor, s, o = {}) {
  const root = g(L), arms = g(root);
  for (const d of [-1, 1]) for (let i = 0; i < 9; i++) {
    const a = (-70 + i * 17) * Math.PI / 180, sx = x + d * 40 * s, sy = floor - 270 * s, ex = x + d * (90 + 190 * Math.cos(a)) * s, ey = sy + 190 * Math.sin(a) * s;
    const path = `M${sx},${sy} Q${x + d * 150 * s},${sy + 40 * s} ${ex},${ey}`;
    line(arms, path, C.ink, 24 * s); line(arms, path, C.ravan, 17 * s); circle(arms, ex, ey, 14 * s, C.ravan, { w: 2.4 });
  }
  if (o.arms === false) arms.style.display = 'none';
  const f = cast.ravan(root, Object.assign({ scale: s, garland: false, stole: false }, o)).set({ x, floor });
  return { root, f, arms };
}
function fire(L, x, y, s = 1) {
  const r = g(L); shape(r, `M${x - 90 * s},${y} h${180 * s} l${-20 * s},${44 * s} h${-140 * s} Z`, C.brown, { w: 3 });
  const flames = [[-45, .7, C.orange], [40, .8, C.orange], [0, 1.15, C.red], [-5, .8, C.yellow]].map(([dx, k, col]) => ({ p: shape(r, 'M0,-120 C34,-66 56,-40 40,-12 C26,10 -26,10 -40,-12 C-56,-40 -24,-62 0,-120 Z', col, { w: 2.4 }), dx, k }));
  PH.tick(t => flames.forEach((f, i) => f.p.setAttribute('transform', `translate(${x + f.dx * s},${y}) scale(${(f.k * s * (1 + .06 * Math.sin(t * 11 + i))).toFixed(3)},${(f.k * s * (1 + .16 * Math.sin(t * 9 + i * 2))).toFixed(3)})`)));
  return r;
}
function rain(L, col) {
  const drops = Array.from({ length: 60 }, (_, i) => shape(L, 'M0,-18 C10,0 12,10 0,16 C-12,10 -10,0 0,-18 Z', col, { w: 1.6 }));
  return (t, on) => drops.forEach((d, i) => { const y = 100 + ((t * (.7 + M.rand(i, 4) * .5) + M.rand(i, 5)) % 1) * 1250; d.setAttribute('transform', `translate(${30 + M.rand(i, 2) * 1020},${y.toFixed(0)})`); show(d, on); });
}

// 1 · hook
scene(1, 2, [[0, 540, 1000, 1.14], [st(2), 540, 950, 1.0]],
  (sh, back, act) => {
    night(back);
    sh.aura = FX.aura(act, { x: 700, y: 790, r: 380, level: .5 });
    sh.d = dashgreev(act, 700, 1340, 1.15, {}); sh.d.f.root.style.filter = sh.d.arms.style.filter = 'brightness(.12)';
    sh.v = vishrava(act, { scale: 1.1 }).set({ x: 170, floor: 1370 });
  },
  (sh, t) => { sh.v.pose(mix(POSES.stand, POSES.point, M.seg(t, .3, 1))); sh.v.speak(t > .3 && t < en(1)); sh.aura.level = .85 + .15 * M.seg(t, 3, 4.5); show(sh.d.root, .85 + .15 * M.seg(t, 2.6, 4)); });

// 2-3 · Sumali sends his daughter
scene(2, 4, [[st(2) - .25, 540, 970, 1.06], [st(3), 540, 960, 1.0], [st(4), 520, 950, 1.06]],
  (sh, back, act) => {
    sky(back, 'dusk'); ground(back, 1215, C.greenDk); S.forest(back, { x0: -100, x1: 1180, floor: 1230, n: 6, s: .7, seed: 8 });
    sh.s = sumali(act).set({ x: 300, floor: 1370 });
    sh.k = kaikasi(act, { facing: -1 }).set({ x: 790, floor: 1370 });
    sh.m = [medal(act, 360, 520, 100, EMB.crown), medal(act, 700, 520, 100, EMB.bow)];
  },
  (sh, t) => {
    sh.s.pose(mix(POSES.stand, POSES.point, M.seg(t, st(3), st(3) + .7))); sh.s.speak(t > st(3) && t < en(3));
    sh.k.pose(mix(POSES.stand, POSES.namaste, M.seg(t, st(3) + 1.5, st(3) + 2.3)));
    sh.m.forEach((m, i) => m.pop((t - (en(3) - 2.2 + i * .5)) / .6));
  });

// 4-6 · the wrong hour
scene(4, 7, [[st(4) - .25, 540, 950, 1.0], [st(5), 500, 990, 1.14, 'inOut'], [st(6), 500, 1000, 1.16], [st(6) + 1.2, 540, 970, 1.04, 'inOut'], [st(7), 540, 960, 1.08]],
  (sh, back, act) => {
    sky(back, 'dusk'); ground(back, 1215, C.greenDk); S.forest(back, { x0: -120, x1: 360, floor: 1230, n: 3, s: .9, seed: 3 }); S.hut(back, { x: 150, floor: 1240, s: .9 });
    sh.dark = shape(back, 'M-80,-80 H1160 V1990 H-80 Z', '#120a2a', { w: 0 });
    sh.v = vishrava(act).set({ x: 300, floor: 1370 });
    fire(act, 540, 1330, 1.1);
    sh.k = kaikasi(act, { facing: -1 }).set({ x: 1200, floor: 1370 });
    sh.m = medal(act, 540, 480, 130, EMB.lotus);
  },
  (sh, t) => {
    const x = M.mix(1200, 820, M.seg(t, st(4), st(4) + 2.2, 'lin')); sh.k.set({ x }); if (t < st(4) + 2.2) sh.k.walk(Math.abs(x - 1200) / 130, 1); else sh.k.stand();
    sh.v.pose(mix(mix(POSES.offer, POSES.point, M.seg(t, st(5), st(5) + .6)), POSES.bless, M.seg(t, st(6) + 2.2, st(6) + 2.9)));
    sh.v.speak((t > st(5) && t < en(5)) || (t > st(6) + 2.2 && t < en(6)));
    show(sh.dark, .5 * M.env(t, st(5), st(5) + 1, st(6) + 2, st(6) + 3));
    if (t > st(4) + 2.2) sh.k.pose(mix(POSES.namaste, POSES.bow_down, M.seg(t, st(6), st(6) + .9)));
    sh.m.pop((t - (st(6) + 3.6)) / .7);
  });

// 7-8 · ten heads, twenty arms
scene(7, 9, [[st(7) - .25, 540, 1000, 1.3], [st(7) + 2.4, 540, 960, 1.0, 'inOut'], [st(8), 540, 960, 1.04], [st(8) + .1, 560, 940, 1.06], [st(8) + .25, 520, 975, 1.06], [st(8) + .4, 558, 950, 1.06], [st(8) + .55, 524, 968, 1.06], [st(8) + .7, 552, 946, 1.06], [st(8) + .9, 540, 960, 1.04], [st(9), 540, 960, 1.08]],
  (sh, back, act) => {
    night(back);
    sh.red = shape(back, 'M-80,-80 H1160 V1990 H-80 Z', '#7a0d08', { w: 0 });
    sh.aura = FX.aura(act, { x: 540, y: 880, r: 430, level: .8 });
    sh.d = dashgreev(act, 540, 1340, 1.25);
    sh.rain = rain(act, C.red);
  },
  (sh, t) => {
    show(sh.d.arms, M.seg(t, st(7) + 3.2, st(7) + 3.9));
    show(sh.red, .55 * M.seg(t, st(8), st(8) + .6));
    sh.rain(t, M.seg(t, st(8) + 1.4, st(8) + 1.9));
  });

// 9 · his name
scene(9, 10, [[st(9) - .25, 540, 960, 1.0], [st(10), 540, 950, 1.06]],
  (sh, back, act) => {
    wall(back);
    sh.v = vishrava(act, { scale: 1.0 }).set({ x: 175, floor: 1370 });
    sh.d = dashgreev(act, 660, 1360, .92);
    sh.m = medal(act, 540, 520, 210, a => el('text', { x: 0, y: 22, 'text-anchor': 'middle', 'font-family': "'Tiro Devanagari Sanskrit',serif", 'font-size': 62, fill: C.redDk, text: 'दशग्रीव' }, a));
  },
  (sh, t) => { sh.v.pose(mix(POSES.stand, POSES.bless, M.seg(t, st(9), st(9) + .6))); sh.v.speak(t > st(9) && t < st(9) + 4); sh.m.pop((t - (st(9) + 1.4)) / .7); }, true);

// 10 · the other children
scene(10, 11, [[st(10) - .25, 540, 1000, 1.0], [en(10), 540, 990, 1.02]],
  (sh, back, act) => {
    wall(back);
    sh.aura = FX.aura(act, { x: 950, y: 1130, r: 180, level: 0 });
    sh.d = dashgreev(act, 235, 1360, .72, { arms: false });
    sh.k = cast.kumbhakaran(act, { scale: 1.05 }).set({ x: 520, floor: 1360 });
    sh.s = cast.surpanakha(act, { scale: .75, facing: -1 }).set({ x: 755, floor: 1360 });
    sh.v = cast.vibhishan(act, { scale: .68, facing: -1 }).set({ x: 950, floor: 1360 });
  },
  (sh, t) => {
    const d = en(10) - st(10);
    [[sh.k.root, .15], [sh.s.root, .42], [sh.v.root, .8]].forEach(([n, f]) => show(n, M.seg(t, st(10) + d * f, st(10) + d * f + .4)));
    sh.aura.level = M.seg(t, st(10) + d * .8, st(10) + d); sh.v.pose(POSES.namaste);
  }, true);

// 11 · Kuber comes in the Pushpak
scene(11, 12, [[st(11) - .25, 540, 960, 1.0], [en(11), 540, 920, 1.06]],
  (sh, back, act) => {
    sky(back, 'day', { sun: { x: 900, y: 330, r: 56 }, clouds: 3, sx0: 60, sx1: 700, ys: 380, ye: 520 }); ground(back, 1215); S.forest(back, { x0: -100, x1: 1180, floor: 1230, n: 6, s: .6, seed: 15 });
    sh.vm = vimana(act, 1.4);
    kuber(sh.vm.front, { scale: .74 }).set({ x: 0, floor: -6 }).pose(POSES.bless);
    sh.d = dashgreev(act, 230, 1370, .66, { arms: false });
    sh.k = kaikasi(act, { scale: .95, facing: 1 }).set({ x: 430, floor: 1370 });
  },
  (sh, t) => { const k = M.seg(t, st(11), st(11) + 2.4, 'out'); sh.vm.set(M.mix(1350, 650, k), M.mix(420, 840, k) + 10 * Math.sin(t * 2)); sh.k.pose({ head: -16 }); });

// 12-13 · "look at your brother" and the oath
scene(12, 14, [[st(12) - .25, 480, 1020, 1.1], [st(13) - .2, 470, 1020, 1.14], [st(13) + 1, 470, 1000, 1.18, 'inOut'], [st(14), 465, 990, 1.22]],
  (sh, back, act) => {
    sky(back, 'dusk'); ground(back, 1215, C.greenDk);
    sh.vm = vimana(act, .6); sh.vm.set(820, 520);
    sh.aura = FX.aura(act, { x: 300, y: 940, r: 330, level: 0 });
    sh.d = dashgreev(act, 300, 1370, .98, { arms: false });
    sh.k = kaikasi(act, { facing: -1 }).set({ x: 740, floor: 1370 });
  },
  (sh, t) => {
    sh.k.pose(mix(mix(POSES.stand, POSES.raise, M.seg(t, st(12), st(12) + .6)), POSES.point, M.seg(t, st(12) + 2.2, st(12) + 2.8))); sh.k.speak(t > st(12) && t < en(12));
    sh.d.f.pose(mix(mix(POSES.stand, POSES.angry, M.seg(t, st(13), st(13) + .5)), POSES.raise, M.seg(t, st(13) + 1.8, st(13) + 2.3)));
    sh.aura.level = M.seg(t, st(13), st(13) + 1);
  });

// 14 · off to do tapasya
scene(14, 0, [[st(14) - .25, 540, 960, 1.0], [END, 560, 940, 1.1]],
  (sh, back, act) => {
    sky(back, 'dusk');
    shape(back, 'M-80,1215 L260,760 L440,1010 L720,600 L1160,1215 Z', '#5b3a52', { w: 4 }); shape(back, 'M648,708 L720,600 L806,718 L748,700 L710,736 Z', C.cream, { w: 3 });
    ground(back, 1215, C.greenDk);
    sh.d = dashgreev(act, 0, 1370, .8, { arms: false });
    sh.k = cast.kumbhakaran(act, { scale: .85 }).set({ x: -180, floor: 1370 });
    sh.v = cast.vibhishan(act, { scale: .62 }).set({ x: -340, floor: 1370 });
  },
  (sh, t) => {
    const a = st(14) - .25;
    [[sh.d.f, 330], [sh.k, 120], [sh.v, -60]].forEach(([f, x0]) => { const x = x0 + (t - a) * 95; f.set({ x }); f.walk((t - a) * 1.1, 1); });
  });
F.ready();
