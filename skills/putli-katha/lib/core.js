/* putli-katha core: film clock, shots, camera + parallax layers, captions, overlays, maths.
   Everything is driven by showFrame(n): no wall-clock time, no Math.random (use M.rand/M.noise). */
(function (G) {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';

  // ---------- DOM ----------
  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    if (attrs) for (const k in attrs) {
      const v = attrs[k];
      if (v === undefined || v === null || v === false) continue;
      if (k === 'text') e.textContent = v; else e.setAttribute(k, v);
    }
    if (parent) parent.appendChild(e);
    return e;
  }
  let _uid = 0; const uid = p => (p || 'u') + (++_uid);

  // ---------- maths ----------
  const M = {};
  M.clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  M.mix = (a, b, t) => a + (b - a) * t;
  M.ss = x => { x = M.clamp(x); return x * x * (3 - 2 * x); };
  M.ease = {
    lin: x => M.clamp(x),
    inOut: x => { x = M.clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; },
    out: x => { x = M.clamp(x); return 1 - Math.pow(1 - x, 3); },
    in: x => { x = M.clamp(x); return x * x * x; },
    back: x => { x = M.clamp(x); const c = 1.6; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); },
    smooth: x => M.ss(x),
  };
  /** smooth 0..1 progress of t across [a,b] */
  M.seg = (t, a, b, e) => (e ? M.ease[e] : M.ss)((t - a) / (b - a || 1e-9));
  /** rises a..b, holds, falls c..d */
  M.env = (t, a, b, c, d) => M.seg(t, a, b) * (1 - M.seg(t, c, d));
  M.hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  M.rand = (i, seed = 0) => M.hash(i * 1.618 + seed * 31.7);
  /** smooth value noise in [-1,1] */
  M.noise = (x, seed = 0) => {
    const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
    return M.mix(M.rand(i, seed), M.rand(i + 1, seed), u) * 2 - 1;
  };
  /** flame flicker multiplier around 1 */
  M.flicker = (t, seed = 0, amt = 1) => 1 + amt * (.07 * M.noise(t * 9, seed) + .05 * Math.sin(t * 23 + seed * 3) + .03 * M.noise(t * 31, seed + 9));
  M.deg = r => r * 180 / Math.PI; M.rad = d => d * Math.PI / 180;
  /** keyframes: keys = [[t, value, ease?], ...] value = number | array | object of numbers (others switch at midpoint) */
  M.keys = (t, keys) => {
    if (t <= keys[0][0]) return keys[0][1];
    for (let i = 0; i < keys.length - 1; i++) {
      const A = keys[i], B = keys[i + 1];
      if (t <= B[0]) return M.lerp(A[1], B[1], (B[2] ? M.ease[B[2]] : M.ease.inOut)((t - A[0]) / (B[0] - A[0])));
    }
    return keys[keys.length - 1][1];
  };
  M.lerp = (a, b, t) => {
    if (typeof a === 'number' && typeof b === 'number') return a + (b - a) * t;
    if (Array.isArray(a)) return a.map((v, i) => M.lerp(v, b[i], t));
    if (a && typeof a === 'object') {
      const o = {};
      for (const k of new Set([...Object.keys(a), ...Object.keys(b || {})])) {
        if (!(k in a)) o[k] = b[k]; else if (!b || !(k in b)) o[k] = a[k]; else o[k] = M.lerp(a[k], b[k], t);
      }
      return o;
    }
    return t < .5 ? a : b;
  };

  // ---------- style / defs ----------
  const PAL = {
    ink: '#2a1a10', gold: '#d6a43c', goldLt: '#f0cf6a', goldDk: '#a87a22', cream: '#f6ead0', teal: '#8ee0cf',
    wall: '#1f5a52', wallDk: '#143d37', wallLt: '#2a6b60', floor: '#2d231a', floorDk: '#140f0a',
    door: '#fbeec4', doorDk: '#eccb7e', clay: '#a8482a', clayDk: '#62240f', flameA: '#ff6a1a', flameB: '#ffb43c', flameC: '#fff4c8',
    pink: '#c94f8a', pinkDk: '#982c62', red: '#9b2a2a', redDk: '#6a1a1c', green: '#3f9a4a', greenDk: '#2b6e34', leaf: '#4f8f3a',
    orange: '#e07a2c', saffron: '#f0a23a', blue: '#3e6fb0', night: '#0d1a1e', stone: '#5d5146', stoneDk: '#3e352d',
    skin: '#d8a26a', skinDk: '#b9814c', skinDeep: '#a86e40', hair: '#17110e', white: '#fbf3df', pearl: '#f4ecd8',
    yama: '#3b6a69', yamaDk: '#284b4b', blueSkin: '#4b7fc0', blueSkinDk: '#355f98',
  };

  function buildDefs(defs) {
    const g = (id, stops, attrs, radial) => {
      const e = el(radial ? 'radialGradient' : 'linearGradient', Object.assign({ id }, attrs), defs);
      stops.forEach(([o, c, a]) => el('stop', { offset: o, 'stop-color': c, 'stop-opacity': a == null ? 1 : a }, e));
      return e;
    };
    g('pk-glow', [[0, '#ffd27a', .95], [.3, '#ffa040', .38], [1, '#ff9030', 0]], {}, true);
    g('pk-glowSoft', [[0, '#ffe2a0', .6], [1, '#ffe2a0', 0]], {}, true);
    g('pk-glowCool', [[0, '#bff6ea', .5], [1, '#bff6ea', 0]], {}, true);
    g('pk-door', [[0, '#fff4d2'], [.6, '#f6dc98'], [1, '#e7c271']], { x1: 0, y1: 0, x2: 0, y2: 1 });
    g('pk-clay', [[0, '#b9572f'], [1, '#5e220e']], { x1: 0, y1: 0, x2: 0, y2: 1 });
    g('pk-brass', [[0, '#f3d27a'], [.5, '#d3a03c'], [1, '#8c6118']], { x1: 0, y1: 0, x2: 1, y2: 0 });
    g('pk-flame', [[0, '#ff5a12'], [.35, '#ff9d2e'], [.75, '#ffd774'], [1, '#fff8de']], { x1: 0, y1: 1, x2: 0, y2: 0 });
    g('pk-vig', [[.42, '#000', 0], [1, '#050403', .88]], { cx: .5, cy: .52, r: .78 }, true);
    g('pk-ray', [[0, '#ffe6a6', .32], [1, '#ffe6a6', 0]], { x1: 0, y1: 0, x2: 0, y2: 1 });
    g('pk-threadFade', [[0, '#e8d6a8', 0], [.25, '#e8d6a8', .55], [1, '#e8d6a8', .55]], { x1: 0, y1: 0, x2: 0, y2: 1 });
    // filters
    const f = (id, inner, attrs) => { const e = el('filter', Object.assign({ id, x: '-40%', y: '-40%', width: '180%', height: '180%', 'color-interpolation-filters': 'sRGB' }, attrs), defs); e.innerHTML = inner; return e; };
    // puppet halo: soft cream glow hugging the cut-out (the reference's "lit from the screen" look)
    f('pk-halo', `<feGaussianBlur in="SourceAlpha" stdDeviation="5" result="b"/><feFlood flood-color="#ffe9b8" flood-opacity=".5"/><feComposite in2="b" operator="in" result="h"/>
      <feMerge><feMergeNode in="h"/><feMergeNode in="SourceGraphic"/></feMerge>`);
    f('pk-haloStrong', `<feGaussianBlur in="SourceAlpha" stdDeviation="9" result="b"/><feFlood flood-color="#ffe2a0" flood-opacity=".75"/><feComposite in2="b" operator="in" result="h"/>
      <feMerge><feMergeNode in="h"/><feMergeNode in="SourceGraphic"/></feMerge>`);
    f('pk-propGlow', `<feGaussianBlur in="SourceAlpha" stdDeviation="3.5" result="b"/><feFlood flood-color="#ffe7a0" flood-opacity=".8"/><feComposite in2="b" operator="in" result="h"/>
      <feMerge><feMergeNode in="h"/><feMergeNode in="SourceGraphic"/></feMerge>`);
    [2, 4, 7, 12, 20].forEach(s => f('pk-blur' + s, `<feGaussianBlur stdDeviation="${s}"/>`));
    f('pk-grain', `<feTurbulence id="pk-turb" type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="1"/><feColorMatrix type="saturate" values="0"/>`, { x: 0, y: 0, width: '100%', height: '100%' });
    f('pk-paper', `<feTurbulence type="fractalNoise" baseFrequency=".011 .028" numOctaves="4" seed="7"/><feColorMatrix type="saturate" values="0"/>`, { x: 0, y: 0, width: '100%', height: '100%' });
    // painted-wall mottling: multiply a soft cloud over the fill
    f('pk-mottle', `<feTurbulence type="fractalNoise" baseFrequency=".006 .012" numOctaves="3" seed="12" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -.55 .32" result="d"/>
      <feComposite in="d" in2="SourceAlpha" operator="in" result="dd"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="dd"/></feMerge>`, { x: 0, y: 0, width: '100%', height: '100%' });
    // flame symbol: outer + inner core, base at (0,0), height 26
    const fl = el('g', { id: 'pk-flameShape' }, defs);
    el('path', { d: 'M0,0 Q-7,-5 -4.5,-13 Q-2,-19 0,-27 Q4,-19 5.5,-12 Q7.5,-4 0,0Z', fill: 'url(#pk-flame)' }, fl);
    el('path', { d: 'M0,-1 Q-2.6,-3 -1.6,-7.5 Q-.6,-10 0,-13 Q1.6,-9.5 2,-7 Q2.6,-2.5 0,-1Z', fill: '#fffbea', opacity: .9 }, fl);
  }
  const _pat = {};
  /** dotted fabric pattern, cached by colours */
  function dotPattern(defs, fg, bg, size = 9, r = 1.3) {
    const k = [fg, bg, size, r].join('|'); if (_pat[k]) return _pat[k];
    const id = uid('pk-dots'); const p = el('pattern', { id, width: size, height: size, patternUnits: 'userSpaceOnUse' }, defs);
    el('rect', { width: size, height: size, fill: bg }, p);
    el('circle', { cx: size / 2, cy: size / 2, r, fill: fg }, p); el('circle', { cx: 0, cy: 0, r: r * .8, fill: fg }, p); el('circle', { cx: size, cy: size, r: r * .8, fill: fg }, p);
    el('circle', { cx: size, cy: 0, r: r * .8, fill: fg }, p); el('circle', { cx: 0, cy: size, r: r * .8, fill: fg }, p);
    return (_pat[k] = `url(#${id})`);
  }

  // ---------- film ----------
  let CURRENT = null; // shot being built: lets props register tickers automatically

  function Film(opt) {
    const W = opt.width || 720, H = opt.height || 1280, FPS = opt.fps || 24, SEC = opt.seconds || 10;
    const FRAMES = Math.round(SEC * FPS);
    const css = document.createElement('style');
    css.textContent = `
      @font-face{font-family:PKCaption;src:local('Cinzel'),local('Cinzel Regular');font-weight:400 900;font-display:block}
      *{box-sizing:border-box}html,body{margin:0;background:#080705;overflow:hidden;height:100%}
      #pk-stage{position:absolute;width:${W}px;height:${H}px;left:50%;top:50%;transform:translate(-50%,-50%) scale(var(--pk-scale,1));overflow:hidden;background:#000}
      #pk-stage>svg{position:absolute;inset:0;width:${W}px;height:${H}px}
      .pk-cap{position:absolute;left:6%;right:6%;text-align:center;font-family:PKCaption,Cinzel,'Trajan Pro',Georgia,serif;font-weight:600;font-variant:small-caps;
        letter-spacing:.055em;color:${PAL.cream};text-shadow:0 0 14px #000c,0 2px 3px #000d,0 0 2px #000;white-space:pre-line}
      .pk-cap b{font-weight:700;color:${PAL.teal};text-shadow:0 0 12px #4fc9b388,0 2px 3px #000d,0 0 2px #000}
      .pk-cap span{display:inline-block;will-change:opacity,transform}
      #pk-ui{position:fixed;left:10px;bottom:10px;font:12px system-ui;color:#ccc;display:flex;gap:8px;align-items:center;z-index:9}
      #pk-ui input{width:360px}`;
    document.head.appendChild(css);
    const stage = document.createElement('div'); stage.id = 'pk-stage'; document.body.appendChild(stage);
    const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, xmlns: NS }, stage);
    const defs = el('defs', {}, svg); buildDefs(defs);
    const world = el('g', { id: 'pk-world' }, svg);
    const over = el('g', { id: 'pk-over', 'pointer-events': 'none' }, svg);
    el('rect', { width: W, height: H, filter: 'url(#pk-paper)', opacity: opt.paper ?? .1, style: 'mix-blend-mode:multiply' }, over);
    const grain = el('rect', { width: W, height: H, filter: 'url(#pk-grain)', opacity: opt.grain ?? .085, style: 'mix-blend-mode:overlay' }, over);
    const vig = el('rect', { width: W, height: H, fill: 'url(#pk-vig)', opacity: opt.vignette ?? 1 }, over);
    const warm = el('rect', { width: W, height: H, fill: '#ff9a3c', opacity: 0, style: 'mix-blend-mode:soft-light' }, over);
    const fade = el('rect', { width: W, height: H, fill: '#000', opacity: 0 }, over);
    const capBox = document.createElement('div'); stage.appendChild(capBox);

    function resize() { document.body.style.setProperty('--pk-scale', Math.min(innerWidth / W, innerHeight / H)); }
    addEventListener('resize', resize); resize();

    const F = { W, H, FPS, FRAMES, SEC, svg, defs, world, over, PAL, shots: [], caps: [], cues: [], tickers: [], fadeKeys: null, warmKeys: null };
    G.PK.activeFilm = F;
    F.dots = (fg, bg, size, r) => dotPattern(defs, fg, bg, size, r);

    /** add a shot. o = {from, to, transition:'cut'|'fade'|'dip', tdur, cam:[[t,x,y,zoom,rot?]...], build(S), update(S,t,p)} (seconds; t is local to the shot) */
    F.shot = function (o) {
      const S = Object.assign({ transition: 'cut', tdur: .5 }, o);
      S.g = el('g', { 'data-shot': F.shots.length }, world);
      S.layers = []; S.tickers = []; S.cam = { x: W / 2, y: H / 2, z: 1, r: 0 };
      S.F = F; S.W = W; S.H = H;
      /** parallax layer: depth 1 = the action plane; <1 farther (moves less), >1 nearer */
      S.layer = function (depth = 1, attrs) { const g = el('g', attrs || {}, S.g); g._depth = depth; S.layers.push(g); return g; };
      S.tick = fn => { S.tickers.push(fn); return fn; };
      S.dur = S.to - S.from;
      CURRENT = S; S.build && S.build(S); CURRENT = null;
      F.shots.push(S); return S;
    };
    F.tickNow = fn => (CURRENT ? CURRENT.tickers : F.tickers).push(fn);
    /** captions: [[t0,t1,'text with *keyword*', {y, size, mode:'phrase'|'words'}], ...] */
    F.captions = list => { F.caps = list.map(c => ({ t0: c[0], t1: c[1], text: c[2], o: c[3] || {} })); };
    /** audio cues for scripts/score.py: F.cue(t,'bell'|'boom'|'swell'|'shimmer'|'drum'|'hit', gain) */
    F.cue = (t, type, gain = 1, extra) => F.cues.push(Object.assign({ t, type, gain }, extra || {}));
    F.fade = keys => { F.fadeKeys = keys; };   // [[t,opacity],...] black overlay
    F.warm = keys => { F.warmKeys = keys; };   // [[t,0..1],...] warm grade

    function camTransform(S, g) {
      const d = g._depth, c = S.cam, z = Math.pow(c.z, d);
      const x = W / 2 + (c.x - W / 2) * d, y = H / 2 + (c.y - H / 2) * d;
      return `translate(${W / 2},${H / 2}) rotate(${(c.r || 0) * d}) scale(${z}) translate(${-x},${-y})`;
    }
    function visible(i, t) {
      const S = F.shots[i], N = F.shots[i + 1];
      let end = S.to; if (N && N.transition === 'fade') end = Math.max(end, N.from + N.tdur);
      if (t < S.from - 1e-6 || t >= end + 1e-6) return 0;
      if (S.transition === 'fade' && i > 0) return M.ss((t - S.from) / S.tdur);
      return 1;
    }
    function renderCaption(t) {
      let html = '';
      for (const c of F.caps) {
        if (t < c.t0 || t >= c.t1) continue;
        const o = c.o, size = o.size || 34, y = o.y ?? .2;
        const fin = o.fadeIn ?? .28, fout = o.fadeOut ?? .28;
        const op = M.seg(t, c.t0, c.t0 + fin) * (1 - M.seg(t, c.t1 - fout, c.t1));
        // tokens: a *multi-word key phrase* (with trailing punctuation) stays one gold token
        const words = c.text.match(/\*[^*]+\*[,.!?;:]*|[^\s*]+|\s+|\*/g) || [];
        const nW = words.filter(w => w.trim()).length; let wi = 0;
        const parts = words.map(w => {
          if (!w.trim()) return w;
          const kw = /^\*.*\*[,.!?;:]*$/.test(w) || /^\*[^*]+\*$/.test(w);
          const clean = w.replace(/\*/g, '');
          let wop = 1, dy = 0;
          if (o.mode === 'words') { const st = c.t0 + (wi / nW) * (o.span ?? Math.min(1.2, (c.t1 - c.t0) * .45)); wop = M.seg(t, st, st + .22); dy = (1 - wop) * 6; }
          wi++;
          const inner = kw ? `<b>${clean}</b>` : clean;
          return `<span style="opacity:${wop.toFixed(3)};transform:translateY(${dy.toFixed(2)}px)">${inner}</span>`;
        }).join('');
        const top = typeof y === 'number' ? (y <= 1 ? y * H : y) : ({ top: .18, mid: .45, low: .78 }[y] * H);
        html += `<div class="pk-cap" style="top:${top}px;font-size:${size}px;opacity:${op.toFixed(3)};transform:translateY(calc(-50% + ${((1 - op) * 8).toFixed(2)}px))">${parts}</div>`;
      }
      if (capBox.innerHTML !== html) capBox.innerHTML = html;
    }

    F.showFrame = async function (n) {
      if (F._fontsReady) await F._fontsReady;
      const t = n / FPS;
      F.t = t; F.n = n;
      F.shots.forEach((S, i) => {
        const v = visible(i, t);
        if (!v) { S.g.setAttribute('display', 'none'); return; }
        S.g.removeAttribute('display'); S.g.setAttribute('opacity', v.toFixed(4));
        const lt = t - S.from, p = M.clamp(lt / S.dur);
        if (S.camKeysArr) {
          const k = M.keys(lt, S.camKeysArr);
          S.cam.x = k[0]; S.cam.y = k[1]; S.cam.z = k[2]; S.cam.r = k[3];
        }
        S.layers.forEach(g => g.setAttribute('transform', camTransform(S, g)));
        S.update && S.update(S, lt, p, t);
        S.tickers.forEach(fn => fn(lt, t, S));
      });
      F.tickers.forEach(fn => fn(t));
      // overlays
      const turb = document.getElementById('pk-turb'); if (turb) turb.setAttribute('seed', 1 + (Math.floor(n / 2) % 43));
      fade.setAttribute('opacity', F.fadeKeys ? M.keys(t, F.fadeKeys) : 0);
      warm.setAttribute('opacity', F.warmKeys ? M.keys(t, F.warmKeys) : 0);
      // dip transitions
      let dip = 0;
      F.shots.forEach(S => { if (S.transition === 'dip') dip = Math.max(dip, 1 - M.seg(Math.abs(t - S.from), 0, S.tdur / 2, 'lin')); });
      if (dip > 0) fade.setAttribute('opacity', Math.max(+fade.getAttribute('opacity'), dip));
      renderCaption(t);
    };

    /** call once after all shots are added */
    F.ready = function () {
      // camKeys rows: [t, x, y, zoom, rot?, ease?]  (ease names: inOut | out | in | lin | back | smooth)
      F.shots.forEach(S => {
        if (!S.camKeys) return;
        S.camKeysArr = S.camKeys.map(r => {
          const e = typeof r[r.length - 1] === 'string' ? r[r.length - 1] : null, n = r.filter(v => typeof v === 'number');
          return [n[0], [n[1], n[2], n[3] ?? 1, n[4] || 0]].concat(e ? [e] : []);
        });
      });
      F._fontsReady = (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { F._fontsReady = null; });
      G.film = { width: W, height: H, fps: FPS, frames: FRAMES, cues: F.cues, title: opt.title || document.title };
      G.showFrame = F.showFrame;
      const q = new URLSearchParams(location.search);
      const start = q.has('t') ? Math.round(+q.get('t') * FPS) : (q.has('frame') ? +q.get('frame') : 0);
      F.showFrame(start);
      if (!G.__PK_RENDER && !q.has('still')) player(start);
      return F;
    };

    function player(start) {
      const ui = document.createElement('div'); ui.id = 'pk-ui';
      ui.innerHTML = `<button id="pk-play">▶</button><input id="pk-scrub" type="range" min="0" max="${FRAMES - 1}" value="${start}"><span id="pk-tc"></span>`;
      document.body.appendChild(ui);
      const sc = ui.querySelector('#pk-scrub'), tc = ui.querySelector('#pk-tc'), pb = ui.querySelector('#pk-play');
      let playing = false, t0 = 0, f0 = 0;
      const show = n => { F.showFrame(n); sc.value = n; tc.textContent = `${(n / FPS).toFixed(2)}s  f${n}`; };
      sc.oninput = () => { playing = false; pb.textContent = '▶'; show(+sc.value); };
      pb.onclick = () => { playing = !playing; pb.textContent = playing ? '❚❚' : '▶'; t0 = performance.now(); f0 = +sc.value; if (playing) requestAnimationFrame(loop); };
      addEventListener('keydown', e => { if (e.code === 'Space') { e.preventDefault(); pb.onclick(); } if (e.code === 'ArrowRight') show(Math.min(FRAMES - 1, +sc.value + 1)); if (e.code === 'ArrowLeft') show(Math.max(0, +sc.value - 1)); });
      function loop(now) { if (!playing) return; let n = f0 + Math.floor((now - t0) / 1000 * FPS); if (n >= FRAMES) { n = 0; f0 = 0; t0 = now; } show(n); requestAnimationFrame(loop); }
      show(start);
    }
    return F;
  }

  G.PK = { el, uid, M, PAL, Film, NS };
})(window);
