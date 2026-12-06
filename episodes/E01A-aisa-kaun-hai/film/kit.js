/* E01A helpers: timing, panels on a scroll, captions, and the few new drawings this part needs. */
const { el, M } = PK;
const { C, S, FX, cast, props, POSES, frame, beasts, shape, line, dots, circle, g, tick, figure, arch } = PH;
const END = Math.ceil((LINES[89].e + 2.5) * 24) / 24;
const F = PH.Film({ format: 'long', seconds: END, title: 'E01A Aisa kaun hai' });
const PW = 1840, FL = 850;
F.win = [40, 36, 1840, 1008]; // picture runs to the bottom, no caption band (user, 2026-12-04)
const st = n => LINES[n].s, en = n => LINES[n].e;
const P = (name) => POSES[name];
const mix = (a, b, k) => M.lerp(Object.assign({}, POSES.stand, a), Object.assign({}, POSES.stand, b), k);
/** blend from stand (or `from`) to a pose over [a, a+d] */
const to = (f, t, a, name, d = .9, from = 'stand') => f.pose(mix(typeof from === 'string' ? POSES[from] : from, typeof name === 'string' ? POSES[name] : name, M.seg(t, a, a + d)));
const walk = (f, t, a, b, x0, x1, w) => { f.set({ x: M.mix(x0, x1, M.seg(t, a, b, 'lin')) }); if (t > a && t < b) f.walk(Math.abs(f.x - x0) / (130 * f.k + 20), w); else f.stand(); };
/** a group that can tip over about a point (falls, kicks) */
function tip(L) { const w = g(L); w.fall = (deg, x, y) => w.setAttribute('transform', `rotate(${deg.toFixed(2)},${x},${y})`); return w; }
const show = (node, v) => { node.style.opacity = M.clamp(v).toFixed(3); };

// ------------------------------------------------------------- new drawings
function narad(L, o = {}) {
  const f = figure(L, Object.assign({ gender: 'm', build: 'slim', skin: C.skinM, jata: true, hairColor: '#1a1210', beard: false, moustache: false, dhoti: C.saffron, dhotiLen: 'long', stole: C.pink, necklace: true, tilak: C.red, garland: true, patka: false }, o));
  if (o.veena !== false) {
    const v = g(f.torso, { transform: 'translate(30,-62) rotate(-52)' });
    shape(v, 'M-150,-7 L140,-7 L140,7 L-150,7 Z', C.brownLt, { w: 2.6 });
    for (const x of [-128, 92]) { circle(v, x, 22, 30, C.orange, { w: 3 }); circle(v, x, 22, 17, C.yellow, { w: 2 }); circle(v, x, 22, 5, C.red, { w: 1 }); }
    line(v, 'M-146,-3 L136,-3 M-146,2 L136,2', C.cream, 1.4); shape(v, 'M140,-10 q26,-4 24,18 q-12,-10 -24,-2 Z', C.red, { w: 2 });
  }
  return f;
}
/** krauncha: a tall crane with a copper-red head */
function crane(L, x, floor, s = 1, facing = 1) {
  const r = g(L), b = { root: r, x, floor };
  b.set = (nx, ny = b.floor) => { b.x = nx; b.floor = ny; r.setAttribute('transform', `translate(${nx.toFixed(1)},${ny.toFixed(1)}) scale(${facing * s},${s})`); };
  line(r, 'M-8,-90 L-14,-44 L-8,0 M14,-90 L10,-46 L18,0', C.ink, 6); line(r, 'M-8,0 l20,0 M18,0 l20,0', C.ink, 4);
  shape(r, 'M-86,-96 C-60,-150 20,-156 46,-126 C56,-102 24,-80 -20,-82 C-48,-82 -66,-88 -86,-96 Z', '#b9b6ac', { w: 3 });
  shape(r, 'M-30,-128 C-50,-110 -80,-102 -112,-88 C-80,-92 -40,-90 -6,-100 Z', C.grey, { w: 2.4 });
  line(r, 'M34,-126 C66,-140 40,-186 62,-212', C.ink, 19); line(r, 'M34,-126 C66,-140 40,-186 62,-212', '#d8d4c8', 13);
  circle(r, 66, -216, 17, '#b5532a', { w: 3 }); shape(r, 'M80,-222 L124,-210 L80,-208 Z', C.yellow, { w: 2 }); circle(r, 70, -220, 3.4, C.ink, { w: 0 });
  b.set(x); return b;
}
function cow(L, x, floor, s = 1, facing = 1, col = C.white) {
  const r = g(L, { transform: `translate(${x},${floor}) scale(${facing * s},${s})` });
  for (const lx of [-56, -34, 36, 58]) line(r, `M${lx},-70 L${lx},-4`, C.ink, 17), line(r, `M${lx},-70 L${lx},-6`, col, 11);
  shape(r, 'M-82,-112 C-60,-140 -20,-128 0,-130 C30,-150 70,-128 72,-100 C74,-66 40,-56 0,-60 C-50,-54 -84,-70 -82,-112 Z', col, { w: 3 });
  line(r, 'M-82,-108 C-100,-90 -92,-60 -100,-40', C.ink, 5);
  shape(r, 'M56,-124 C76,-156 108,-154 116,-130 L132,-100 C128,-90 114,-92 108,-100 L86,-96 Z', col, { w: 3 });
  shape(r, 'M84,-148 q-4,-26 14,-32 q-8,14 2,28 Z M100,-148 q10,-20 28,-20 q-14,8 -16,24 Z', C.yellow, { w: 2 });
  circle(r, 100, -128, 3.5, C.ink, { w: 0 }); dots(r, 'M60,-100 L84,-86', C.red, 9, 4);
  return r;
}
/** Ravan's flying car */
function vimana(L, s = 1, col = C.gold) {
  const r = g(L), v = { root: r };
  const b = g(r, { transform: `scale(${s})` });
  shape(b, 'M-190,0 C-150,60 150,60 190,0 L150,-10 L-150,-10 Z', col, { w: 3.6 }); dots(b, 'M-150,22 C-60,44 60,44 150,22', C.red, 18, 5);
  for (const x of [-130, 130]) line(b, `M${x},-10 L${x},-190`, C.red, 12);
  shape(b, 'M-160,-188 C-130,-250 130,-250 160,-188 Z', C.red, { w: 3 }); circle(b, 0, -242, 14, C.yellow);
  shape(b, 'M-190,0 C-240,-30 -250,10 -300,-6 C-260,34 -220,26 -170,26 Z', C.cream, { w: 2.4 });
  v.front = g(b);
  v.set = (x, y) => r.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})`);
  return v;
}
/** Kabandha: no head, one eye and a great mouth on the belly, very long arms */
function kabandh(L, x, floor, s = 1) {
  const r = g(L, { transform: `translate(${x},${floor}) scale(${s})` }), skin = '#4a3a5e';
  for (const lx of [-60, 60]) shape(r, `M${lx - 30},-90 L${lx + 30},-90 L${lx + 36},0 L${lx - 40},0 Z`, skin);
  const arms = [-1, 1].map(d => { const a = g(r); line(a, `M${d * 130},-270 C${d * 280},-300 ${d * 330},-200 ${d * 300},-90`, C.ink, 40); line(a, `M${d * 130},-270 C${d * 280},-300 ${d * 330},-200 ${d * 300},-90`, skin, 31); circle(a, d * 300, -84, 30, skin, { w: 3 }); return a; });
  shape(r, 'M-150,-80 C-190,-220 -150,-370 0,-380 C150,-370 190,-220 150,-80 Z', skin);
  shape(r, 'M-70,-300 Q0,-356 70,-300 Q0,-248 -70,-300 Z', C.cream, { w: 4 }); circle(r, 0, -300, 24, C.red); circle(r, 0, -300, 9, C.ink);
  shape(r, 'M-96,-210 Q0,-232 96,-210 Q60,-106 0,-104 Q-60,-106 -96,-210 Z', C.redDk, { w: 4 });
  for (let i = 0; i < 6; i++) shape(r, `M${-74 + i * 26},-213 l12,30 l12,-30 Z`, C.cream, { w: 1.6 });
  r.arms = arms; return r;
}
/** the great heap of Dundubhi's bones */
function bones(L) {
  const r = g(L);
  const skull = 'M-70,-80 C-60,-130 60,-130 70,-80 L40,-30 L-40,-30 Z';
  for (let i = 0; i < 16; i++) { const x = -190 + M.rand(i, 3) * 380, y = -10 - M.rand(i, 4) * 120, a = M.rand(i, 5) * 180; const b = g(r, { transform: `translate(${x},${y}) rotate(${a})` }); line(b, 'M-48,0 L48,0', C.ink, 17); line(b, 'M-48,0 L48,0', C.cream, 11); circle(b, -50, 0, 10, C.cream, { w: 2 }); circle(b, 50, 0, 10, C.cream, { w: 2 }); }
  const sk = g(r, { transform: 'translate(10,-90)' }); shape(sk, skull, C.cream); circle(sk, -28, -76, 13, C.ink); circle(sk, 28, -76, 13, C.ink);
  shape(sk, 'M-66,-96 C-150,-100 -150,-170 -110,-190 C-130,-140 -100,-120 -56,-116 Z M66,-96 C150,-100 150,-170 110,-190 C130,-140 100,-120 56,-116 Z', C.ochreDk, { w: 3 });
  return r;
}
function lamp(L, x, y, s = 1) { const d = PH.diya(L, { x, y, s, lit: 1 }); return d; }
/** round painted frame holding a small emblem; returns {g, pop(k)} */
function medal(L, x, y, r, draw, bg = C.cream) {
  const o = g(L), inner = g(o);
  circle(inner, 0, 0, r + 12, C.red, { w: 3 }); dots(inner, `M${-r - 6},0 A${r + 6},${r + 6} 0 1 1 ${r + 6},0 A${r + 6},${r + 6} 0 1 1 ${-r - 6},0`, C.yellow, 17, 3.4);
  circle(inner, 0, 0, r, bg, { w: 3 });
  draw(g(inner, { transform: `scale(${r / 100})` }));
  const m = { g: o, pop: k => { const s = Math.max(.001, M.ease.back(M.clamp(k))); o.setAttribute('transform', `translate(${x},${y}) scale(${s.toFixed(3)})`); o.style.opacity = M.clamp(k * 3); } };
  m.pop(0); return m;
}
const EMB = {
  sea: a => { for (let i = 0; i < 5; i++) line(a, `M-80,${-30 + i * 22} q20,-16 40,0 t40,0 t40,0 t40,0`, i % 2 ? C.water : C.waterLt, 11); },
  hill: a => { shape(a, 'M-80,60 L-20,-60 L10,-10 L34,-44 L80,60 Z', C.stone); shape(a, 'M-38,-24 L-20,-60 L-2,-30 L-18,-22 Z', C.white, { w: 2 }); },
  moon: a => { circle(a, 0, 0, 52, C.white); circle(a, 24, -10, 44, C.indigo, { w: 0 }); },
  conch: a => { shape(a, 'M-50,40 C-80,-20 -20,-70 30,-40 C70,-14 60,30 20,40 C-10,44 -20,20 0,6 C14,0 24,10 18,20', C.white); line(a, 'M-50,40 L-76,60', C.ink, 6); },
  fire: a => { shape(a, 'M0,-70 C40,-20 56,10 40,40 C24,66 -30,66 -44,38 C-56,10 -30,-6 -30,-34 C-10,-20 -8,-8 -4,0 C8,-22 8,-46 0,-70 Z', C.orange); shape(a, 'M0,-10 C24,14 24,40 0,50 C-22,42 -22,18 0,-10 Z', C.yellow, { w: 2 }); },
  earth: a => { circle(a, 0, 4, 56, C.green); shape(a, 'M-40,-20 q26,-20 44,4 q-6,26 -34,20 Z M6,22 q30,-10 38,8 q-20,26 -38,-8 Z', C.water, { w: 2 }); shape(a, 'M-4,-54 q14,-24 30,-16 q-10,18 -30,16 Z', C.leaf, { w: 2 }); },
  gold: a => { shape(a, 'M-50,-14 C-70,60 70,60 50,-14 L30,-30 L-30,-30 Z', C.orange); for (let i = 0; i < 9; i++) circle(a, -32 + (i % 5) * 16, -36 - (i > 4 ? 14 : 0), 11, C.yellow, { w: 2 }); dots(a, 'M-40,14 L40,14', C.red, 16, 5); },
  scale: a => { line(a, 'M0,-60 L0,56 M-60,-40 L60,-40 M-30,56 L30,56', C.brown, 9); for (const x of [-60, 60]) { line(a, `M${x},-40 L${x - 22},4 M${x},-40 L${x + 22},4`, C.ink, 3); shape(a, `M${x - 28},4 Q${x},34 ${x + 28},4 Z`, C.yellow); } },
  book: a => { shape(a, 'M-66,-34 L66,-34 L66,34 L-66,34 Z', C.cream); shape(a, 'M-72,-40 L-58,-40 L-58,40 L-72,40 Z M58,-40 L72,-40 L72,40 L58,40 Z', C.red, { w: 2 }); for (let i = 0; i < 4; i++) line(a, `M-46,${-18 + i * 13} L46,${-18 + i * 13}`, C.ink, 3); },
  bow: a => { line(a, 'M-20,-70 C60,-40 60,40 -20,70', C.brown, 11); line(a, 'M-20,-70 L-20,70', C.ink, 2.4); line(a, 'M-60,0 L58,0', C.ink, 5); shape(a, 'M58,-10 L80,0 L58,10 Z', C.yellow, { w: 2 }); },
  lotus: a => { for (const d of [-60, -30, 0, 30, 60]) shape(g(a, { transform: `rotate(${d},0,30)` }), 'M0,30 C-24,0 -18,-34 0,-52 C18,-34 24,0 0,30 Z', C.pink, { w: 2.6 }); shape(a, 'M-60,36 Q0,60 60,36 Z', C.green, { w: 2 }); },
  crown: a => { shape(a, 'M-56,30 L-60,-34 L-28,-6 L0,-56 L28,-6 L60,-34 L56,30 Z', C.yellow); dots(a, 'M-40,14 L40,14', C.red, 20, 6); },
};

// ------------------------------------------------------------- backgrounds (one window-wide panel at offset X)
const BG = {
  day:    (b, X) => { S.sky(b, { mode: 'day', x0: X, x1: X + PW, y0: -40, y1: 800, sun: { x: X + 1620, y: 170, r: 50 }, clouds: 2, sx0: X + 100, sx1: X + 1400, ys: 110, ye: 260 }); S.ground(b, { x0: X, x1: X + PW, y: 780, color: C.green, fx0: X + 40, fx1: X + PW - 40, flowers: 14, h: 320 }); },
  dusk:   (b, X) => { S.sky(b, { mode: 'dusk', x0: X, x1: X + PW, y0: -40, y1: 800 }); S.ground(b, { x0: X, x1: X + PW, y: 780, color: C.greenDk, fx0: X + 40, fx1: X + PW - 40, flowers: 8, h: 320 }); },
  night:  (b, X) => { S.sky(b, { mode: 'night', x0: X, x1: X + PW, y0: -40, y1: 800, stars: 30, sx0: X + 60, sx1: X + PW - 60, ys: 80, ye: 340, moon: { x: X + 1600, y: 170, r: 44 } }); S.ground(b, { x0: X, x1: X + PW, y: 780, color: C.earth, h: 320, flowers: 0 }); },
  forest: (b, X) => { PH.shape(b, `M${X},-40 H${X + PW} V820 H${X} Z`, C.ochre, { w: 0 }); S.forest(b, { x0: X + 40, x1: X + PW - 40, floor: 800, n: 9, s: .82, seed: 3 + Math.round(X / PW) }); S.ground(b, { x0: X, x1: X + PW, y: 786, color: C.greenDk, fx0: X + 40, fx1: X + PW - 40, flowers: 18, h: 320 }); },
  open:   (b, X) => { PH.shape(b, `M${X},-40 H${X + PW} V820 H${X} Z`, C.ochre, { w: 0 }); S.ground(b, { x0: X, x1: X + PW, y: 780, color: C.green, fx0: X + 40, fx1: X + PW - 40, flowers: 16, h: 320 }); },
  court:  (b, X) => { S.wall(b, { x0: X, x1: X + PW, y1: 900, band: 170, color: C.wall, sprigs: 22, sx0: X + 80, sx1: X + PW - 80, sy0: 230, sy1: 480 }); S.pavilion(b, { x0: X + 40, x1: X + PW - 40, floor: 800, h: 680, n: 6, canopy: C.green }); S.ground(b, { x0: X, x1: X + PW, y: 800, color: '#8e1a12', flowers: 0, h: 300 }); },
  sea:    (b, X) => { S.sky(b, { mode: 'day', x0: X, x1: X + PW, y0: -40, y1: 640, sun: { x: X + 200, y: 160, r: 46 } }); S.water(b, { x0: X, x1: X + PW, y: 600, h: 460, kind: 'sea', fish: 7, fx0: X + 80, fx1: X + PW - 80 }); },
  gold:   (b, X) => { PH.shape(b, `M${X},-40 H${X + PW} V1100 H${X} Z`, C.wall, { w: 0 }); for (let i = 0; i < 40; i++) { const x = X + 80 + M.rand(i, 2) * (PW - 160), y = 90 + M.rand(i, 8) * 740; PH.shape(b, `M${x},${y - 9} L${x + 9},${y} L${x},${y + 9} L${x - 9},${y} Z`, C.ochreDk, { w: 0 }); } },
};
const shore = (b, X) => { PH.shape(b, `M${X},720 C${X + 300},700 ${X + 560},760 ${X + 720},1060 L${X},1060 Z`, C.ochreDk); };

// ------------------------------------------------------------- a scroll of panels
/** scroll({from, to, panels: [[line, bg, build(p) -> update(t, T)], ...]}) */
function scroll(o) {
  const defs = o.panels.map((d, i) => ({ at: Math.max(o.from, i ? st(d[0]) - .3 : o.from), bg: d[1], make: d[2] }));
  defs.forEach((d, i) => d.end = i < defs.length - 1 ? defs[i + 1].at : o.to);
  const cx = i => 960 + i * PW, keys = [[0, cx(0), 540, 1]];
  defs.forEach((d, i) => {
    const a = d.at - o.from, b = d.end - o.from;
    if (i) keys.push([a + .75, cx(i), 540, 1.0, 'inOut']);
    keys.push([Math.max(b - .75, a + .8), cx(i) + (i % 2 ? -14 : 14), 540 - 6, 1.045]);
  });
  F.shot({ from: o.from, to: o.to, transition: o.transition || 'fade', tdur: .6, camKeys: keys,
    build(sh) {
      const back = sh.layer(1), act = sh.layer(1);
      sh.ps = defs.map((d, i) => {
        const X = 40 + i * PW, b = g(back), a = g(act), id = PK.uid('clip');
        const cp = el('clipPath', { id }, F.defs); el('rect', { x: X, y: -200, width: PW, height: 1400 }, cp);
        b.setAttribute('clip-path', `url(#${id})`); a.setAttribute('clip-path', `url(#${id})`);
        BG[d.bg](b, X);
        const p = { sh, b, a, X, x: u => X + u, at: d.at, dur: d.end - d.at,
          /** film time of a line start, as panel-local seconds */
          L: n => st(n) - d.at, local: s => s + d.at - o.from,
          add(name, u, opts = {}) { const f = (name === 'narad' ? narad : cast[name])(opts.layer || a, Object.assign({ scale: .78, seed: u % 97 + 1 }, opts)); f.set({ x: X + u, floor: opts.floor ?? FL }); return f; } };
        d.up = d.make(p) || (() => {});
        const edge = g(act); if (i) { line(edge, `M${X},-60 V1000`, C.red, 20); dots(edge, `M${X},-60 V1000`, C.yellow, 22, 4.5); }
        return { b, a, d };
      });
      frame(sh, { band: false }); seriesTag(sh);
    },
    update(sh, t, pr, T) {
      sh.ps.forEach(({ b, a, d }) => {
        const on = T > d.at - 1.2 && T < d.end + 1.2;
        b.style.display = on ? '' : 'none'; a.style.display = on ? '' : 'none';
        if (on) d.up(T - d.at, T);
      });
    },
  });
}

// ------------------------------------------------------------- captions: Ankahi font and gold names, one phrase at a time
function captions() {
  const css = document.createElement('style');
  css.textContent = `#cap{position:absolute;left:70px;right:70px;top:988px;transform:translateY(-50%);text-align:center;white-space:nowrap;font:600 58px 'Cormorant Garamond',Georgia,serif;color:#fff;text-shadow:0 0 3px #000,0 0 6px #000e,0 2px 4px #000,0 0 22px #000b}
    #cap b{font-weight:700;font-style:italic;font-size:1.1em;color:#ffcf9a}
    #cap .on{color:#ffcf9a}`;
  document.head.appendChild(css);
  const box = document.createElement('div'); box.id = 'cap'; document.getElementById('pk-stage').appendChild(box);
  // the whole phrase appears at once and holds; the word being spoken turns gold (user, 2026-12-04)
  let cur = null;
  F.tickers.push(t => {
    const c = CAPS.find(c => t >= c.t0 && t < c.t1);
    if (c !== cur) { cur = c; box.innerHTML = !c ? '' : c.w.map(([w, , key]) => key ? `<b>${w}</b>` : `<span>${w}</span>`).join(' '); }
    box.style.opacity = c ? (M.seg(t, c.t0, c.t0 + .12) * (1 - M.seg(t, c.t1 - .08, c.t1))).toFixed(3) : 0;
    if (!c) return;
    let i = 0; while (i + 1 < c.w.length && t >= c.w[i + 1][1]) i++;
    [...box.children].forEach((el, j) => el.classList.toggle('on', j === i));
  });
}
/** Ankahi-style series tag, top left, on every shot */
function seriesTag(sh) {
  const L = sh.layer(0), id = PK.uid('shade');
  const gr = el('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, F.defs);
  el('stop', { offset: 0, 'stop-color': '#000', 'stop-opacity': 0 }, gr); el('stop', { offset: 1, 'stop-color': '#000', 'stop-opacity': .55 }, gr);
  el('rect', { x: 47, y: 892, width: 1826, height: 145, fill: `url(#${id})` }, L);
  el('rect', { x: 56, y: 52, width: 470, height: 108, rx: 10, fill: '#120a06', opacity: .62 }, L);
  el('text', { x: 78, y: 100, 'font-family': "'Poppins','Avenir Next',sans-serif", 'font-weight': 600, 'font-size': 36, 'letter-spacing': '.3em', fill: '#fbf1dc', text: 'RAMAYAN' }, L);
  line(L, 'M80,134 h34', '#ffcf9a', 5);
  el('text', { x: 128, y: 143, 'font-family': "'Poppins','Avenir Next',sans-serif", 'font-weight': 500, 'font-size': 24, 'letter-spacing': '.16em', fill: '#ffcf9a', text: 'BHAAG 1 · AISA KAUN HAI' }, L);
}
