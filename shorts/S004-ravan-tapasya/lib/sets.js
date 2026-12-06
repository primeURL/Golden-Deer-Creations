/* putli-katha sets, props and light. Everything is drawn in world units (the frame is 720 x 1280 at camera zoom 1).
   Each builder takes (layer, options) and returns a handle; animated pieces register their own tickers. */
(function (G) {
  'use strict';
  const { el, M, PAL, uid, shade } = G.PK;
  const INK = PAL.ink;
  const tick = fn => { const F = G.PK.activeFilm; if (F) F.tickNow(fn); return fn; };
  const stroke = (w = 2) => ({ stroke: INK, 'stroke-width': w, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' });
  const dotsAttr = (color, gap, r) => ({ fill: 'none', stroke: color, 'stroke-width': r * 2, 'stroke-linecap': 'round', 'stroke-dasharray': `0 ${gap}` });
  const S = {}, FX = {};

  // ------------------------------------------------------------ light
  /** additive glow. o: {x,y,r, kind:'warm'|'soft'|'cool', op, flicker:seed|false, sx} */
  FX.glow = function (L, o) {
    const fill = { warm: 'url(#pk-glow)', soft: 'url(#pk-glowSoft)', cool: 'url(#pk-glowCool)' }[o.kind || 'warm'];
    const c = el('ellipse', { cx: o.x, cy: o.y, rx: o.r * (o.sx || 1), ry: o.r, fill, opacity: o.op ?? .8, style: 'mix-blend-mode:screen', 'pointer-events': 'none' }, L);
    const h = { el: c, level: 1, base: o.op ?? .8, r: o.r };
    if (o.flicker !== false) tick(t => { const k = M.flicker(t, o.flicker ?? (o.x * .37 + o.y * .11), .9); c.setAttribute('opacity', (h.base * h.level * (0.85 + .15 * k)).toFixed(3)); c.setAttribute('ry', (h.r * (0.97 + .03 * k)).toFixed(1)); c.setAttribute('rx', (h.r * (o.sx || 1) * (0.97 + .03 * k)).toFixed(1)); });
    return h;
  };
  /** floating dust in the light. o: {x0,x1,y0,y1,n,seed,color,size} */
  FX.motes = function (L, o) {
    const g = el('g', { style: 'mix-blend-mode:screen', 'pointer-events': 'none' }, L), n = o.n ?? 24, seed = o.seed ?? 4, ps = [];
    for (let i = 0; i < n; i++) ps.push({ c: el('circle', { r: (o.size ?? 1.6) * (0.5 + M.rand(i, seed + 2)), fill: o.color || '#ffe9b8' }, g), x: M.rand(i, seed), y: M.rand(i, seed + 1), s: .3 + M.rand(i, seed + 3) });
    tick(t => ps.forEach((p, i) => {
      const x = o.x0 + (o.x1 - o.x0) * ((p.x + M.noise(t * .08 * p.s + i, seed) * .08 + 1) % 1), y = o.y0 + (o.y1 - o.y0) * ((p.y - t * .012 * p.s + 10) % 1);
      p.c.setAttribute('cx', x.toFixed(1)); p.c.setAttribute('cy', y.toFixed(1)); p.c.setAttribute('opacity', (.25 + .55 * (.5 + .5 * Math.sin(t * 1.3 * p.s + i))).toFixed(2));
    }));
    return g;
  };
  /** soft light beams from a source (door, window). o: {x,y,w,len,angle,spread,n,op} */
  FX.rays = function (L, o) {
    const g = el('g', { style: 'mix-blend-mode:screen', opacity: o.op ?? .5, 'pointer-events': 'none' }, L); const n = o.n ?? 5, rs = [];
    for (let i = 0; i < n; i++) {
      const a = (o.angle ?? 0) + ((i / (n - 1 || 1)) - .5) * (o.spread ?? 40), w = (o.w ?? 40) * (0.6 + M.rand(i, 7) * .8), len = o.len ?? 500;
      rs.push(el('path', { d: `M${-w * .2},0 L${w * .2},0 L${w},${len} L${-w},${len} Z`, fill: 'url(#pk-ray)', transform: `translate(${o.x},${o.y}) rotate(${-a})` }, g));
    }
    tick(t => rs.forEach((r, i) => r.setAttribute('opacity', (.55 + .45 * M.noise(t * .5 + i * 3, 21)).toFixed(2))));
    return g;
  };
  /** a full-frame tint over a layer (warm lamp light, cold moonlight). Returns element; set opacity yourself */
  FX.tint = (L, color = '#ff9a3c', mode = 'soft-light', op = 0) => el('rect', { x: -2000, y: -2000, width: 5000, height: 5000, fill: color, opacity: op, style: `mix-blend-mode:${mode}`, 'pointer-events': 'none' }, L);

  // ------------------------------------------------------------ walls, floors, architecture
  /** painted wall. o: {x0,x1,y0,y1, top, mid, bot, mottle} */
  S.wall = function (L, o = {}) {
    const x0 = o.x0 ?? -400, x1 = o.x1 ?? 1120, y0 = o.y0 ?? -400, y1 = o.y1 ?? 900;
    const gid = uid('pk-wall'); const gr = el('linearGradient', { id: gid, x1: 0, y1: 0, x2: 0, y2: 1 }, L);
    el('stop', { offset: 0, 'stop-color': o.top || '#123430' }, gr); el('stop', { offset: .55, 'stop-color': o.mid || PAL.wall }, gr); el('stop', { offset: 1, 'stop-color': o.bot || '#1a4a43' }, gr);
    return el('rect', { x: x0, y: y0, width: x1 - x0, height: y1 - y0, fill: `url(#${gid})`, filter: o.mottle === false ? null : 'url(#pk-mottle)' }, L);
  };
  /** decorative band: gold rule + dotted rule + vine with leaves. o: {x0,x1,y, vine, gold, color} */
  S.band = function (L, o = {}) {
    const x0 = o.x0 ?? -400, x1 = o.x1 ?? 1120, y = o.y, g = el('g', {}, L), gold = o.gold || PAL.gold;
    el('rect', { x: x0, y: y - 2.5, width: x1 - x0, height: 5, fill: gold }, g);
    el('path', Object.assign({ d: `M${x0},${y + 9} L${x1},${y + 9}` }, dotsAttr(PAL.goldLt, 7, 1.1)), g);
    if (o.vine !== false) {
      let d = `M${x0},${y + 24}`; for (let x = x0; x <= x1; x += 6) d += ` L${x},${(y + 24 + Math.sin(x * .09) * 4).toFixed(1)}`;
      el('path', { d, fill: 'none', stroke: o.color || '#d2a64a', 'stroke-width': 1.2, opacity: .85 }, g);
      for (let x = x0 + 8; x <= x1; x += 35) { const yy = y + 24 + Math.sin(x * .09) * 4; el('path', { d: `M${x},${yy} q4,-7 9,-5 q-3,5 -9,5z M${x + 14},${yy} q4,7 9,5 q-3,-5 -9,-5z`, fill: o.color || '#d2a64a', opacity: .85 }, g); }
    }
    return g;
  };
  S.floor = function (L, o = {}) {
    const y = o.y ?? 905, gid = uid('pk-floor'); const gr = el('linearGradient', { id: gid, x1: 0, y1: 0, x2: 0, y2: 1 }, L);
    el('stop', { offset: 0, 'stop-color': o.top || '#3a2c1d' }, gr); el('stop', { offset: 1, 'stop-color': o.bot || '#130e09' }, gr);
    const g = el('g', {}, L);
    el('rect', { x: o.x0 ?? -400, y, width: (o.x1 ?? 1120) - (o.x0 ?? -400), height: (o.y1 ?? 1700) - y, fill: `url(#${gid})` }, g);
    el('path', { d: `M${o.x0 ?? -400},${y} L${o.x1 ?? 1120},${y}`, stroke: '#0d0a07', 'stroke-width': 3 }, g);
    if (o.edge !== false) el('rect', { x: o.x0 ?? -400, y: y, width: (o.x1 ?? 1120) - (o.x0 ?? -400), height: 14, fill: '#000', opacity: .25 }, g);
    return g;
  };
  /** cusped (Rajput) arch path */
  function arch(x, floor, w, h, off = 0) {
    const l = x - w / 2 - off, r = x + w / 2 + off, top = floor - h - off, spring = top + (w / 2 + off) * 1.05;
    return `M${l},${floor} L${l},${spring} C${l},${top + (spring - top) * .25} ${x - (w / 2 + off) * .42},${top + 3} ${x},${top} C${x + (w / 2 + off) * .42},${top + 3} ${r},${top + (spring - top) * .25} ${r},${spring} L${r},${floor} Z`;
  }
  S.archPath = arch;
  /** doorway. o: {x, floor, w, h, inside:'glow'|'night'|'dark', toran, frame:'rich'|'simple', hangers:[{x,len,kind}] } */
  S.door = function (L, o) {
    const x = o.x ?? 360, fl = o.floor ?? 905, w = o.w ?? 220, h = o.h ?? 470, g = el('g', {}, L), H = { g };
    el('path', Object.assign({ d: arch(x, fl, w, h, 30), fill: o.recess || '#173f39' }, stroke(2)), g);
    el('path', { d: arch(x, fl, w, h, 20), fill: 'none', stroke: o.outer || '#d4832c', 'stroke-width': 6 }, g);
    el('path', { d: arch(x, fl, w, h, 11), fill: 'none', stroke: PAL.gold, 'stroke-width': 4 }, g);
    el('path', Object.assign({ d: arch(x, fl, w, h, 11) }, dotsAttr(PAL.cream, 9, 1.4)), g);
    const inside = o.inside || 'glow';
    const fill = inside === 'glow' ? 'url(#pk-door)' : inside === 'night' ? '#163a36' : '#0e1c1a';
    H.opening = el('path', Object.assign({ d: arch(x, fl, w, h, 0), fill }, stroke(2.4)), g);
    if (inside !== 'glow') el('path', { d: arch(x, fl, w, h, -6), fill: 'none', stroke: '#2d6a5f', 'stroke-width': 2, opacity: .6 }, g);
    H.inner = el('g', { 'clip-path': `url(#${clipFor(L, arch(x, fl, w, h, 0))})` }, g);
    if (inside === 'glow') { el('ellipse', { cx: x, cy: fl - h * .45, rx: w * .45, ry: h * .45, fill: '#fffaf0', opacity: .55, filter: 'url(#pk-blur20)' }, H.inner); }
    if (o.toran !== false) H.toran = S.toran(L, { x0: x - w / 2 - 6, x1: x + w / 2 + 6, y: fl - h + 18, sag: 14 });
    if (o.hangers) o.hangers.forEach(hh => S.hanging(H.inner, Object.assign({ top: fl - h - 10 }, hh)));
    if (inside === 'glow' && o.glow !== false) H.glow = FX.glow(L, { x, y: fl - h * .45, r: Math.max(w, h) * .9, kind: 'soft', op: .55, flicker: false });
    return H;
  };
  const _clips = new Map();
  function clipFor(L, d) { const svg = L.ownerSVGElement; const defs = svg.querySelector('defs'); const id = uid('pk-clip'); const cp = el('clipPath', { id }, defs); el('path', { d }, cp); return id; }
  /** wall niche with a brass lamp stand. o: {x, y (bottom), w, h, lit, item:'lamp'|'none'} */
  S.niche = function (L, o) {
    const x = o.x, yb = o.y, w = o.w ?? 92, h = o.h ?? 190, g = el('g', {}, L), H = { g };
    el('path', Object.assign({ d: arch(x, yb, w, h, 7), fill: 'none' }, { stroke: PAL.gold, 'stroke-width': 3.5 }), g);
    el('path', Object.assign({ d: arch(x, yb, w, h, 0), fill: o.fill || '#0f2b26' }, stroke(2)), g);
    el('path', { d: `M${x - w / 2},${yb - 2} L${x + w / 2},${yb - 2}`, stroke: '#071512', 'stroke-width': 4, opacity: .6 }, g);
    if ((o.item ?? 'lamp') === 'lamp') H.lamp = S.lampStand(g, { x, floor: yb - 3, h: h * .62, lit: o.lit ?? true, s: o.s ?? 1 });
    if (o.lit ?? true) H.glow = FX.glow(L, { x, y: yb - h * .62, r: w * .9, op: .55 });
    return H;
  };
  /** brass deepstambh. o: {x, floor, h, lit, s} */
  S.lampStand = function (L, o) {
    const x = o.x, f = o.floor, h = o.h ?? 110, g = el('g', {}, L), s = o.s ?? 1, H = { g };
    const b = (d) => el('path', Object.assign({ d, fill: 'url(#pk-brass)' }, stroke(1.3)), g);
    b(`M${x - 17 * s},${f} L${x + 17 * s},${f} L${x + 11 * s},${f - 7 * s} L${x - 11 * s},${f - 7 * s} Z`);
    b(`M${x - 4 * s},${f - 7 * s} L${x + 4 * s},${f - 7 * s} L${x + 3.4 * s},${f - h + 12 * s} L${x - 3.4 * s},${f - h + 12 * s} Z`);
    for (const u of [.3, .55, .8]) b(`M${x - 7 * s},${f - h * u} L${x + 7 * s},${f - h * u} L${x + 5.4 * s},${f - h * u - 5 * s} L${x - 5.4 * s},${f - h * u - 5 * s} Z`);
    b(`M${x - 15 * s},${f - h + 12 * s} Q${x},${f - h + 22 * s} ${x + 15 * s},${f - h + 12 * s} L${x + 12 * s},${f - h + 7 * s} L${x - 12 * s},${f - h + 7 * s} Z`);
    if (o.lit ?? true) H.flame = flame(g, x, f - h + 8 * s, .8 * s, x * 3.1);
    return H;
  };
  /** a flame that flickers on its own; returns <g> (set opacity / scale via handle.level) */
  function flame(L, x, y, s = 1, seed = 0, rot = 0) {
    const g = el('g', {}, L); const u = el('use', { href: '#pk-flameShape' }, g); const h = { g, level: 1 };
    tick(t => { const k = M.flicker(t, seed, 1.2), sw = M.noise(t * 3, seed + 4) * 7; g.setAttribute('transform', `translate(${x},${y}) rotate(${(rot + sw).toFixed(2)}) scale(${(s * h.level / Math.sqrt(k)).toFixed(3)},${(s * h.level * k).toFixed(3)})`); g.setAttribute('opacity', h.level > .02 ? 1 : 0); });
    return h;
  }
  S.flame = flame;
  /** clay diya. o: {x, y (base), s, lit, glow, dir:1|-1 (wick side), seed} -> {g, flame, glow, light(level)} */
  S.diya = function (L, o) {
    const x = o.x, y = o.y, s = o.s ?? 1, dir = o.dir ?? 1, g = el('g', { transform: `translate(${x},${y}) scale(${s * dir},${s})` }, L), H = { g };
    el('path', Object.assign({ d: 'M-21,-7 Q-19,8 0,9 Q17,8 25,-7 L31,-12 L24,-8 Q14,-4 0,-4 Q-14,-4 -21,-7Z', fill: 'url(#pk-clay)' }, stroke(1.5)), g);
    el('path', { d: 'M-17,-5.4 Q0,-1.6 22,-6.4', fill: 'none', stroke: '#e08a54', 'stroke-width': 1.1, opacity: .8 }, g);
    el('path', { d: 'M-18,-6.4 Q2,-4.4 22,-7', fill: 'none', stroke: '#2b120a', 'stroke-width': 2.2, opacity: .7 }, g);
    H.flame = flame(L, x + 27 * s * dir, y - 12 * s, .72 * s, o.seed ?? x, dir * 8);
    H.flame.level = (o.lit ?? true) ? 1 : 0;
    if (o.glow !== false) H.glow = FX.glow(o.glowLayer || L, { x: x + 26 * s * dir, y: y - 22 * s, r: (o.r ?? 110) * s, op: o.op ?? .75, flicker: o.seed ?? x });
    H.light = lv => { H.flame.level = lv; if (H.glow) H.glow.level = lv; };
    H.light(H.flame.level);
    return H;
  };
  /** row of diyas along a line. o: {x0,x1,y,n,s,lit,glow} -> array of diya handles */
  S.diyaRow = function (L, o) {
    const n = o.n ?? 9, out = [];
    for (let i = 0; i < n; i++) { const u = n === 1 ? .5 : i / (n - 1); out.push(S.diya(L, { x: M.mix(o.x0, o.x1, u), y: o.y + (o.jitter ?? 4) * Math.sin(i * 2.3), s: o.s ?? 1, lit: o.lit ?? true, glow: o.glow, r: o.r, op: o.op, seed: i * 13 + (o.seed || 0) })); }
    return out;
  };
  /** diya on a little wall shelf. o: {x,y,s,lit} */
  S.wallDiya = function (L, o) {
    el('path', Object.assign({ d: `M${o.x - 28},${o.y} L${o.x + 28},${o.y} L${o.x + 22},${o.y + 7} L${o.x - 22},${o.y + 7} Z`, fill: PAL.stoneDk }, stroke(1.4)), L);
    return S.diya(L, { x: o.x - 4, y: o.y - 2, s: (o.s ?? .8), lit: o.lit ?? true, op: .7, r: 130 });
  };
  /** mango-leaf toran. o: {x0,x1,y,sag,n} */
  S.toran = function (L, o) {
    const g = el('g', {}, L), sag = o.sag ?? 12, n = o.n ?? Math.round((o.x1 - o.x0) / 19);
    const yAt = x => o.y + sag * (1 - Math.pow((x - (o.x0 + o.x1) / 2) / ((o.x1 - o.x0) / 2), 2));
    el('path', { d: `M${o.x0},${o.y} Q${(o.x0 + o.x1) / 2},${o.y + sag * 2} ${o.x1},${o.y}`, fill: 'none', stroke: '#c9762c', 'stroke-width': 3.4 }, g);
    for (let i = 0; i <= n; i++) {
      const x = M.mix(o.x0 + 8, o.x1 - 8, i / n), y = yAt(x);
      el('path', Object.assign({ d: `M${x},${y} Q${x - 6.4},${y + 15} ${x},${y + 31} Q${x + 6.4},${y + 15} ${x},${y}Z`, fill: i % 2 ? PAL.leaf : '#3d7a2e' }, stroke(1.2)), g);
      el('path', { d: `M${x},${y + 3} L${x},${y + 27}`, stroke: '#b9d48a', 'stroke-width': .7, opacity: .7 }, g);
      if (i % 2 === 0) el('circle', { cx: x, cy: y + 1, r: 2.6, fill: PAL.orange, stroke: INK, 'stroke-width': .7 }, g);
    }
    return g;
  };
  /** teal pillar with gold capital. o: {x, y0, y1, w, color} */
  S.pillar = function (L, o) {
    const g = el('g', {}, L), w = o.w ?? 34, c = o.color || '#3f9a4a', gid = uid('pk-pil');
    const gr = el('linearGradient', { id: gid, x1: 0, y1: 0, x2: 1, y2: 0 }, L);
    el('stop', { offset: 0, 'stop-color': shade(c, -.25) }, gr); el('stop', { offset: .45, 'stop-color': shade(c, .12) }, gr); el('stop', { offset: 1, 'stop-color': shade(c, -.3) }, gr);
    el('rect', Object.assign({ x: o.x - w / 2, y: o.y0, width: w, height: o.y1 - o.y0, fill: `url(#${gid})` }, stroke(2)), g);
    el('rect', Object.assign({ x: o.x - w / 2 - 7, y: o.y0 - 4, width: w + 14, height: 16, fill: PAL.gold }, stroke(1.6)), g);
    el('rect', Object.assign({ x: o.x - w / 2 - 4, y: o.y0 - 12, width: w + 8, height: 8, fill: PAL.goldLt }, stroke(1.4)), g);
    el('rect', Object.assign({ x: o.x - w / 2 - 6, y: o.y1 - 12, width: w + 12, height: 12, fill: PAL.gold }, stroke(1.6)), g);
    el('path', Object.assign({ d: `M${o.x},${o.y0 + 16} L${o.x},${o.y1 - 16}` }, dotsAttr(PAL.goldLt, 12, 1)), g);
    return g;
  };
  /** outline arcade (palace) behind the action. o: {x0, x1, floor, h, w, n, color} */
  S.arcade = function (L, o) {
    const g = el('g', {}, L), n = o.n ?? 3, span = (o.x1 - o.x0) / n;
    for (let i = 0; i < n; i++) {
      const x = o.x0 + span * (i + .5);
      el('path', { d: arch(x, o.floor, o.w ?? span * .72, o.h ?? 360, 0), fill: o.fill || 'rgba(0,0,0,.12)', stroke: o.color || '#c9a24a', 'stroke-width': 2.4 }, g);
      el('path', { d: arch(x, o.floor, o.w ?? span * .72, o.h ?? 360, -8), fill: 'none', stroke: o.color || '#c9a24a', 'stroke-width': 1, opacity: .5 }, g);
    }
    return g;
  };
  /** house exterior with tiled roof, window, door and string lights. o: {x, floor, w, h, wall, roof, door, lights} */
  S.house = function (L, o) {
    const x = o.x ?? 360, fl = o.floor ?? 905, w = o.w ?? 460, h = o.h ?? 640, g = el('g', {}, L), H = { g }, top = fl - h;
    const gid = uid('pk-hw'); const gr = el('linearGradient', { id: gid, x1: 0, y1: 0, x2: 0, y2: 1 }, L);
    el('stop', { offset: 0, 'stop-color': shade(o.wall || '#2a6b60', -.2) }, gr); el('stop', { offset: 1, 'stop-color': o.wall || '#2a6b60' }, gr);
    el('rect', Object.assign({ x: x - w / 2, y: top, width: w, height: h, fill: `url(#${gid})`, filter: 'url(#pk-mottle)' }, stroke(2.4)), g);
    const rc = o.roof || '#7d3427';
    el('path', Object.assign({ d: `M${x - w / 2 - 40},${top + 10} L${x - w / 2 + 40},${top - 70} L${x + w / 2 - 40},${top - 70} L${x + w / 2 + 40},${top + 10} Z`, fill: rc }, stroke(2.4)), g);
    for (let k = 1; k < 4; k++) { const yy = top - 70 + k * 20; const dx = 40 - k * 20; el('path', { d: `M${x - w / 2 + dx - 0},${yy} L${x + w / 2 - dx},${yy}`, stroke: shade(rc, -.35), 'stroke-width': 1.4 }, g); }
    for (let xx = x - w / 2 + 10; xx < x + w / 2; xx += 22) el('path', { d: `M${xx},${top - 66} L${xx - 14},${top + 8}`, stroke: shade(rc, -.25), 'stroke-width': 1, opacity: .7 }, g);
    el('rect', Object.assign({ x: x - w / 2 - 42, y: top + 8, width: w + 84, height: 9, fill: shade(rc, -.3) }, stroke(1.6)), g);
    if (o.window !== false) {
      const wx = o.windowX ?? x + w * .2, wy = top + 110;
      el('rect', Object.assign({ x: wx - 30, y: wy - 34, width: 60, height: 68, fill: '#f3dca0' }, stroke(2)), g);
      el('rect', { x: wx - 30, y: wy - 34, width: 60, height: 68, fill: 'none', stroke: '#7a4a24', 'stroke-width': 5 }, g);
      H.windowGlow = FX.glow(L, { x: wx, y: wy, r: 90, kind: 'soft', op: .5, flicker: false });
    }
    if (o.lights !== false) H.lights = S.stringLights(L, { x0: x - w / 2 - 40, x1: x + w / 2 + 40, y: top + 30, sag: 16 });
    if (o.door !== false) H.door = S.door(L, Object.assign({ x: o.doorX ?? x - w * .12, floor: fl, w: 130, h: 260 }, o.door || {}));
    return H;
  };
  /** fairy lights on a wire. o: {x0,x1,y,sag,n} */
  S.stringLights = function (L, o) {
    const g = el('g', {}, L), n = o.n ?? Math.round((o.x1 - o.x0) / 26), bulbs = [];
    el('path', { d: `M${o.x0},${o.y} Q${(o.x0 + o.x1) / 2},${o.y + (o.sag ?? 14) * 2} ${o.x1},${o.y}`, fill: 'none', stroke: '#0c1a17', 'stroke-width': 1.4 }, g);
    for (let i = 0; i <= n; i++) {
      const u = i / n, x = M.mix(o.x0, o.x1, u), y = o.y + (o.sag ?? 14) * 4 * u * (1 - u) + 3;
      bulbs.push(el('circle', { cx: x, cy: y, r: 3, fill: '#ffe08f', filter: 'url(#pk-propGlow)' }, g));
    }
    tick(t => bulbs.forEach((b, i) => b.setAttribute('opacity', (.45 + .55 * Math.max(0, Math.sin(t * 2.2 + i * 1.7))).toFixed(2))));
    return g;
  };
  /** night sky with twinkling stars. o: {x0,x1,y0,y1,n,seed,moon:{x,y,r}} */
  S.sky = function (L, o = {}) {
    const x0 = o.x0 ?? -400, x1 = o.x1 ?? 1120, y0 = o.y0 ?? -400, y1 = o.y1 ?? 500, g = el('g', {}, L), gid = uid('pk-sky');
    const gr = el('linearGradient', { id: gid, x1: 0, y1: 0, x2: 0, y2: 1 }, L);
    el('stop', { offset: 0, 'stop-color': o.top || '#0a1416' }, gr); el('stop', { offset: 1, 'stop-color': o.bot || '#16302d' }, gr);
    el('rect', { x: x0, y: y0, width: x1 - x0, height: y1 - y0, fill: `url(#${gid})` }, g);
    const st = []; const n = o.n ?? 70, sd = o.seed ?? 5;
    for (let i = 0; i < n; i++) { const big = M.rand(i, sd + 3) > .86; const x = M.mix(x0, x1, M.rand(i, sd)), y = M.mix(y0, y1, M.rand(i, sd + 1) * .9);
      st.push(big ? star(g, x, y, 5 + M.rand(i, sd + 4) * 4) : el('circle', { cx: x, cy: y, r: .8 + M.rand(i, sd + 2) * 1.2, fill: '#f6e6b8' }, g)); }
    tick(t => st.forEach((s, i) => s.setAttribute('opacity', (.45 + .55 * (.5 + .5 * Math.sin(t * (1 + M.rand(i, sd + 6) * 2) + i))).toFixed(2))));
    if (o.moon) S.moon(g, o.moon);
    return g;
  };
  function star(L, x, y, r) {
    let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; d += (i ? 'L' : 'M') + (x + Math.cos(a) * rr).toFixed(2) + ',' + (y + Math.sin(a) * rr).toFixed(2); }
    return el('path', { d: d + 'Z', fill: '#f2c94c', stroke: INK, 'stroke-width': Math.max(.6, r * .1), filter: 'url(#pk-propGlow)' }, L);
  }
  S.star = star;
  S.moon = function (L, o) {
    const r = o.r ?? 22; const g = el('g', { transform: `translate(${o.x},${o.y}) rotate(${o.rot ?? -20})`, filter: 'url(#pk-propGlow)' }, L);
    el('path', { d: `M0,${-r} A${r},${r} 0 1,0 0,${r} A${r * .72},${r} 0 1,1 0,${-r}Z`, fill: '#f6edd2', stroke: INK, 'stroke-width': 1.6 }, g);
    el('path', { d: `M${-r * .55},${-r * .7} A${r * .9},${r * .9} 0 0,0 ${-r * .55},${r * .7}`, fill: 'none', stroke: '#d9c89c', 'stroke-width': 1.2 }, g);
    return g;
  };
  /** a star / moon / bell hanging on a thread (stage prop), swinging. o: {x, top, len, kind:'star'|'moon'|'bell', size, swing} */
  S.hanging = function (L, o) {
    const g = el('g', {}, L), len = o.len ?? 120, sz = o.size ?? 10;
    el('path', { d: `M0,0 L0,${len - sz}`, stroke: '#0b1512', 'stroke-width': 1, opacity: .8 }, g);
    if ((o.kind || 'star') === 'star') star(g, 0, len, sz);
    else if (o.kind === 'moon') S.moon(g, { x: 0, y: len + sz * .6, r: sz * 1.8, rot: -15 });
    else el('path', Object.assign({ d: `M-6,${len} Q-6,${len - 12} 0,${len - 13} Q6,${len - 12} 6,${len} L8,${len + 3} L-8,${len + 3} Z`, fill: PAL.gold }, stroke(1)), g);
    const seed = o.seed ?? o.x;
    tick(t => g.setAttribute('transform', `translate(${o.x},${o.top}) rotate(${((o.swing ?? 2.2) * Math.sin(t * (1.3 + M.rand(seed, 2) * .6) + seed)).toFixed(2)})`));
    return g;
  };
  /** dotted rangoli. o: {x,y,rx,ry} */
  S.rangoli = function (L, o) {
    const g = el('g', { opacity: o.op ?? .45 }, L), rx = o.rx ?? 200, ry = o.ry ?? 40;
    [1, .74, .48].forEach((k, i) => el('ellipse', Object.assign({ cx: o.x, cy: o.y, rx: rx * k, ry: ry * k }, dotsAttr('#f3e2bd', 7 - i, 1.2)), g));
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; const x = o.x + Math.cos(a) * rx * .62, y = o.y + Math.sin(a) * ry * .62; el('ellipse', { cx: x, cy: y, rx: 7, ry: 2.4, fill: 'none', stroke: '#f3e2bd', 'stroke-width': 1, transform: `rotate(${M.deg(a)} ${x} ${y})` }, g); }
    return g;
  };
  /** stone steps up to a door. o: {x, floor, w, n, h} */
  S.steps = function (L, o) {
    const g = el('g', {}, L), n = o.n ?? 2, h = o.h ?? 26, w = o.w ?? 300;
    for (let i = 0; i < n; i++) {
      const ww = w - i * 40, y = o.floor - (i + 1) * h;
      el('rect', Object.assign({ x: o.x - ww / 2, y, width: ww, height: h, fill: i === n - 1 ? '#5d5248' : shade('#4e443b', -i * .05) }, stroke(1.8)), g);
      el('path', { d: `M${o.x - ww / 2 + 2},${y + 3} L${o.x + ww / 2 - 2},${y + 3}`, stroke: '#8a7c6c', 'stroke-width': 1.4, opacity: .6 }, g);
    }
    return g;
  };
  /** heap of gold coins and jewels. o: {x, floor, w, h, kalash, seed} */
  S.goldPile = function (L, o) {
    const g = el('g', {}, L), w = o.w ?? 180, h = o.h ?? 80, x = o.x, f = o.floor, sd = o.seed ?? 3;
    el('path', Object.assign({ d: `M${x - w / 2},${f} C${x - w * .4},${f - h * .7} ${x - w * .18},${f - h} ${x},${f - h} C${x + w * .18},${f - h} ${x + w * .4},${f - h * .7} ${x + w / 2},${f} Z`, fill: '#d9a634' }, stroke(2)), g);
    for (let i = 0; i < (o.n ?? 70); i++) {
      const u = M.rand(i, sd) * 2 - 1, top = f - h * (1 - u * u) * .95; const y = M.mix(top + 6, f - 4, M.rand(i, sd + 1)); const cx = x + u * w / 2 * (0.15 + .85 * Math.sqrt(Math.max(0, (f - y) / h) ? 1 - (f - y) / h * .4 : 1)) * .92;
      const k = M.rand(i, sd + 2);
      if (k < .72) el('ellipse', { cx, cy: y, rx: 5.6, ry: 3.4, fill: k < .4 ? '#f0cc5c' : '#e2b23e', stroke: '#8a5d14', 'stroke-width': .9 }, g);
      else if (k < .86) el('ellipse', { cx, cy: y, rx: 6.4, ry: 4, fill: 'none', stroke: '#f6dd86', 'stroke-width': 1.6 }, g);
      else el('circle', { cx, cy: y, r: 2.2, fill: k < .93 ? '#c8352a' : '#2e8a6a', stroke: INK, 'stroke-width': .6 }, g);
    }
    el('path', Object.assign({ d: `M${x - w * .3},${f - h * .45} Q${x},${f - h * .2} ${x + w * .3},${f - h * .5}` }, dotsAttr(PAL.pearl, 3.6, 1.3)), g);
    if (o.kalash !== false) { const k = el('g', { transform: `translate(${x},${f - h - 22})` }, g); el('path', Object.assign({ d: 'M-12,0 C-26,6 -26,26 -12,32 L12,32 C26,26 26,6 12,0 Z', fill: 'url(#pk-brass)' }, stroke(1.6)), k); el('path', Object.assign({ d: 'M-8,0 L-10,-7 L10,-7 L8,0Z', fill: PAL.gold }, stroke(1.2)), k); el('path', { d: 'M-18,12 Q0,16 18,12', stroke: '#8c6118', 'stroke-width': 1.4, fill: 'none' }, k); }
    return g;
  };
  /** north-Indian horoscope chart. o: {x,y,size,rot} */
  S.kundli = function (L, o) {
    const s = o.size ?? 300, g = el('g', { transform: `translate(${o.x},${o.y}) rotate(${o.rot ?? -4})` }, L), h = s / 2;
    el('rect', Object.assign({ x: -h - 14, y: -h - 14, width: s + 28, height: s + 28, fill: PAL.gold }, stroke(2)), g);
    el('rect', Object.assign({ x: -h - 7, y: -h - 7, width: s + 14, height: s + 14 }, dotsAttr(PAL.cream, 9, 1.4)), g);
    el('rect', Object.assign({ x: -h, y: -h, width: s, height: s, fill: '#efe2c2', filter: 'url(#pk-mottle)' }, stroke(1.6)), g);
    const ln = '#9a4a2a';
    el('path', { d: `M${-h + 10},${-h + 10} L${h - 10},${h - 10} M${h - 10},${-h + 10} L${-h + 10},${h - 10} M0,${-h + 10} L${h - 10},0 L0,${h - 10} L${-h + 10},0 Z`, fill: 'none', stroke: ln, 'stroke-width': 3 }, g);
    el('rect', { x: -h + 10, y: -h + 10, width: s - 20, height: s - 20, fill: 'none', stroke: ln, 'stroke-width': 3 }, g);
    const marks = [[0, -h * .5, '#2a1a10'], [-h * .5, -h * .72, PAL.gold], [h * .5, -h * .72, '#2a1a10'], [-h * .72, -h * .2, '#c8352a'], [h * .72, h * .2, '#c8352a'], [0, h * .5, '#2a1a10'], [-h * .5, h * .72, PAL.green], [h * .5, h * .72, PAL.gold]];
    marks.forEach(([mx, my, c]) => { el('path', { d: `M${mx - 9},${my - 4} q3,-4 6,0 t6,0 t6,0`, fill: 'none', stroke: '#7a4a2a', 'stroke-width': 1.3 }, g); el('circle', { cx: mx, cy: my + 6, r: 2.6, fill: c }, g); });
    return g;
  };
  /** wooden bed (palang). o: {x, floor, w} */
  S.bed = function (L, o) {
    const g = el('g', {}, L), w = o.w ?? 300, x = o.x, f = o.floor;
    for (const lx of [x - w / 2 + 10, x + w / 2 - 10]) el('path', Object.assign({ d: `M${lx - 5},${f} L${lx + 5},${f} L${lx + 4},${f - 30} Q${lx + 9},${f - 36} ${lx + 4},${f - 42} L${lx - 4},${f - 42} Q${lx - 9},${f - 36} ${lx - 4},${f - 30} Z`, fill: PAL.gold }, stroke(1.4)), g);
    el('rect', Object.assign({ x: x - w / 2, y: f - 62, width: w, height: 20, fill: '#b23a3a' }, stroke(1.8)), g);
    el('path', Object.assign({ d: `M${x - w / 2 + 4},${f - 47} L${x + w / 2 - 4},${f - 47}` }, dotsAttr(PAL.goldLt, 6, 1)), g);
    el('rect', Object.assign({ x: x - w / 2 - 4, y: f - 44, width: w + 8, height: 6, fill: PAL.gold }, stroke(1.4)), g);
    el('path', Object.assign({ d: `M${x - w / 2 + 6},${f - 62} C${x - w / 2 + 4},${f - 80} ${x - w / 2 + 50},${f - 82} ${x - w / 2 + 52},${f - 62} Z`, fill: '#f3ecd8' }, stroke(1.4)), g);
    el('path', Object.assign({ d: `M${x - w / 2 - 6},${f - 42} L${x - w / 2 - 6},${f - 96} Q${x - w / 2 - 6},${f - 106} ${x - w / 2 + 4},${f - 104}`, fill: 'none' }, { stroke: PAL.gold, 'stroke-width': 5 }), g);
    return g;
  };
  /** potted reeds / tulsi. o: {x, floor, kind:'reeds'|'tulsi'} */
  S.plant = function (L, o) {
    const g = el('g', {}, L), x = o.x, f = o.floor;
    if (o.kind === 'tulsi') {
      el('path', Object.assign({ d: `M${x - 34},${f} L${x + 34},${f} L${x + 30},${f - 60} L${x - 30},${f - 60} Z`, fill: '#b8653a' }, stroke(1.8)), g);
      el('path', Object.assign({ d: `M${x - 40},${f - 60} L${x + 40},${f - 60} L${x + 40},${f - 72} L${x - 40},${f - 72} Z`, fill: '#c97a4a' }, stroke(1.6)), g);
      el('path', { d: `M${x - 20},${f - 40} Q${x},${f - 52} ${x + 20},${f - 40}`, fill: 'none', stroke: PAL.white, 'stroke-width': 2 }, g);
      for (let i = 0; i < 18; i++) { const a = -150 + i * 7, r = 30 + M.rand(i, 4) * 26; const lx = x + Math.cos(M.rad(a)) * r * .8, ly = f - 74 + Math.sin(M.rad(a)) * r; el('path', { d: `M${x},${f - 72} Q${(x + lx) / 2},${ly + 10} ${lx},${ly}`, fill: 'none', stroke: '#2f5e2a', 'stroke-width': 1.4 }, g); el('ellipse', { cx: lx, cy: ly, rx: 4, ry: 2.4, fill: '#4f8f3a', stroke: INK, 'stroke-width': .6, transform: `rotate(${a} ${lx} ${ly})` }, g); }
    } else {
      el('path', Object.assign({ d: `M${x - 30},${f} L${x + 30},${f} L${x + 34},${f - 46} L${x - 34},${f - 46} Z`, fill: '#7a5a3a' }, stroke(1.8)), g);
      for (let i = 0; i < 9; i++) { const xx = x - 20 + i * 5; el('path', { d: `M${xx},${f - 46} Q${xx + (i - 4) * 2},${f - 90} ${xx + (i - 4) * 4},${f - 140 + M.rand(i, 6) * 30}`, fill: 'none', stroke: i % 2 ? '#5f9a52' : '#4a7f40', 'stroke-width': 2 }, g); }
    }
    return g;
  };
  /** silhouette foliage in the foreground (palm fronds), for depth. o: {x, y, s, flip} */
  S.frond = function (L, o) {
    const g = el('g', { transform: `translate(${o.x},${o.y}) scale(${(o.s ?? 1) * (o.flip ? -1 : 1)},${o.s ?? 1})`, opacity: o.op ?? .9 }, L);
    el('path', { d: 'M0,0 C40,-40 120,-70 220,-80', fill: 'none', stroke: '#0a0c08', 'stroke-width': 4 }, g);
    for (let i = 0; i < 12; i++) { const u = i / 11, x = 220 * u, y = -80 * Math.pow(u, .8) - 6 * u; el('path', { d: `M${x},${y} q${-10 - u * 10},${-30 + u * 6} ${-30 - u * 10},${-46 + u * 10} M${x},${y} q${4 + u * 6},${26} ${-8},${44}`, fill: 'none', stroke: '#0a0c08', 'stroke-width': 3.4, 'stroke-linecap': 'round' }, g); }
    return g;
  };

  /** a flame (+ glow) that rides a point on a puppet, always upright: taper, torch, lamp in hand.
      Create it AFTER the puppet so it reads the hand after the puppet has moved. o: {s, glow, r, op, seed} -> {level} */
  FX.flameOn = function (L, puppet, part, local, o = {}) {
    const g = el('g', {}, L); el('use', { href: '#pk-flameShape' }, g); const H = { g, level: 1 };
    if (o.glow !== false) H.glow = FX.glow(L, { x: 0, y: 0, r: o.r ?? 70, op: o.op ?? .6, flicker: o.seed ?? 33 });
    tick(t => {
      const p = puppet.point(part, local), k = M.flicker(t, o.seed ?? 33, 1.2), sc = (o.s ?? .5) * H.level;
      g.setAttribute('transform', `translate(${p[0].toFixed(2)},${p[1].toFixed(2)}) rotate(${(M.noise(t * 3, 5) * 8).toFixed(2)}) scale(${(sc / Math.sqrt(k)).toFixed(3)},${(sc * k).toFixed(3)})`);
      g.setAttribute('opacity', H.level > .02 ? 1 : 0);
      if (H.glow) { H.glow.level = H.level; H.glow.el.setAttribute('cx', p[0]); H.glow.el.setAttribute('cy', p[1] - 8); }
    });
    return H;
  };

  // ------------------------------------------------------------ quick scene kits
  /** interior: wall + band + floor + rangoli. o: {floor, band, wall:{...}} returns {floorY} */
  S.interior = function (L, o = {}) {
    const fl = o.floor ?? 905;
    S.wall(L, Object.assign({ y1: fl }, o.wall || {}));
    if (o.band !== false) S.band(L, { y: o.band ?? 330 });
    S.floor(L, { y: fl });
    return { floor: fl };
  };

  Object.assign(G.PK, { S, FX });
})(window);
