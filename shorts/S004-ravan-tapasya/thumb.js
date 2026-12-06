/* Thumbnail / cover: series name top centre, hook in the middle on a band, part number at the bottom.
   Text stays inside y 240..1680, which Instagram's profile grid keeps. */
const F = PH.Film({ format: 'short', seconds: 1, title: 'S004 thumbnail', grain: .04 });
F.shot({ from: 0, to: 1,
  build(sh) {
    const back = sh.layer(1), act = sh.layer(1), top = sh.layer(0);
    shape(back, 'M-50,-50 H1130 V1970 H-50 Z', '#1b2150', { w: 0 });
    for (let i = 0; i < 70; i++) { const x = 40 + M.rand(i, 2) * 1000, y = 60 + M.rand(i, 8) * 1200; circle(back, x, y, 2 + M.rand(i, 5) * 4, C.yellow, { w: 0 }); }
    S.ground(back, { x0: -50, x1: 1130, y: 1330, color: C.greenDk, fx0: 30, fx1: 1050, flowers: 18, h: 630 });
    const a = FX.aura(act, { x: 540, y: 800, r: 470, level: 1 }); a.level = 1;
    const r = cast.ravan(act, { scale: 1.12, garland: false }).set({ x: 540, floor: 1215 });
    r.pose(Object.assign({}, POSES.stand, { armF: [60, 110], armB: [20, 120], head: 4 }));
    const sw = g(act, { transform: 'translate(690,695) rotate(-72) scale(1.7)' }); sw.appendChild(props.sword());
    const text = (L, y, size, str, o = {}) => el('text', Object.assign({ x: 540, y, 'text-anchor': 'middle', 'font-size': size, text: str,
      'font-family': "'Cormorant Garamond',Georgia,serif", 'font-weight': 700, fill: '#fff6e4' }, o), L);
    const sans = { 'font-family': "'Poppins','Avenir Next',sans-serif", 'font-weight': 600 };
    const shadow = g(top, { style: 'filter:drop-shadow(0 4px 8px rgba(0,0,0,.85))' });
    text(shadow, 335, 66, 'VALMIKI', Object.assign({ 'letter-spacing': '.34em', dx: 11 }, sans));
    text(shadow, 445, 104, 'RAMAYANA', Object.assign({ 'letter-spacing': '.1em', dx: 5, fill: '#ffd27a' }, sans));
    // hook band
    el('rect', { x: 0, y: 1010, width: 1080, height: 380, fill: '#8e1a12', opacity: .95 }, top);
    for (const y of [1030, 1370]) line(top, `M0,${y} H1080`, C.yellow, 5);
    text(top, 1155, HOOK[2], HOOK[0]);
    text(top, 1308, 148, HOOK[1], { 'font-style': 'italic', fill: '#ffd27a' });
    text(shadow, 1555, 96, 'PART 4', Object.assign({ 'letter-spacing': '.12em', dx: 6 }, sans));
    text(shadow, 1640, 44, 'RAVAN KI KATHA', Object.assign({ 'letter-spacing': '.24em', dx: 5, fill: '#ffe09a' }, sans));
  }, update() {} });
F.ready();
