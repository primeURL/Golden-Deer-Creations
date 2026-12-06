/* two still frames to approve the look: the question, and the reveal */
const F = PH.Film({ format: 'short', seconds: 4, title: 'S001 sample' });
const css = document.createElement('style');
css.textContent = `.c{position:absolute;left:60px;right:60px;top:1470px;transform:translateY(-50%);text-align:center;font:600 76px/1.2 'Cormorant Garamond',Georgia,serif;color:#fff;text-shadow:0 0 4px #000,0 3px 6px #000,0 0 26px #000b}
  .c b{font-weight:700;font-style:italic;font-size:1.12em;color:#ffcf9a}`;
document.head.appendChild(css);
const box = document.createElement('div'); box.className = 'c'; document.getElementById('pk-stage').appendChild(box);
F.tickers.push(t => box.innerHTML = t < 2 ? '"Aisa <b>kaun</b> hai, jo<br><b>gunvaan</b> ho aur veer ho?"' : 'Log unhe kehte hain...<br><b style="font-size:2.1em">Ram.</b>');

F.shot({ from: 0, to: 2,
  build(sh) {
    const back = sh.layer(1), act = sh.layer(1);
    S.sky(back, { mode: 'day', x0: -50, x1: 1130, y0: -50, y1: 1300, sun: { x: 900, y: 190, r: 62 }, clouds: 3, sx0: 80, sx1: 900, ys: 330, ye: 390 });
    S.ground(back, { x0: -50, x1: 1130, y: 1200, color: C.green, fx0: 30, fx1: 1050, flowers: 26, h: 760 });
    S.forest(back, { x0: -120, x1: 330, floor: 1215, n: 3, s: 1.0, seed: 11 });
    S.hut(back, { x: 880, floor: 1225, s: 1.15 });
    S.tulsi(back, 585, 1260, 1.0); S.rangoli(back, 560, 1340, 80);
    cast.valmiki(act, { scale: 1.12, lower: 'sit', seed: 4 }).set({ x: 290, floor: 1335 }).pose({ armF: [40, 96], armB: [14, 70], gripF: 'open' });
    shape(act, 'M130,1338 h300 l18,26 h-336 Z', C.ochreDk);
    narad(act, { scale: 1.12, facing: -1, seed: 8 }).set({ x: 810, floor: 1335 });
    [[EMB.bow, 170, 640], [EMB.scale, 355, 540], [EMB.book, 540, 500], [EMB.lotus, 725, 540], [EMB.moon, 910, 640, C.indigo]]
      .forEach(([d, x, y, bg]) => medal(act, x, y, 72, d, bg).pop(1));
    overlay(sh, F, 1);
  }, update() {} });

F.shot({ from: 2, to: 4,
  build(sh) {
    const back = sh.layer(1), act = sh.layer(1);
    shape(back, 'M-50,-50 H1130 V1970 H-50 Z', C.wall, { w: 0 });
    for (let i = 0; i < 46; i++) { const x = 50 + M.rand(i, 2) * 980, y = 320 + M.rand(i, 8) * 860; shape(back, `M${x},${y - 11} L${x + 11},${y} L${x},${y + 11} L${x - 11},${y} Z`, C.ochreDk, { w: 0 }); }
    S.ground(back, { x0: -50, x1: 1130, y: 1230, color: C.green, fx0: 30, fx1: 1050, flowers: 22, h: 730 });
    const a = FX.aura(act, { x: 540, y: 790, r: 440, level: 1 }); a.level = 1;
    const ram = cast.ram(act, { scale: 1.55, seed: 1 }).set({ x: 530, floor: 1325 });
    ram.hold('F', props.bow({ len: 150 }), { upright: true }); ram.pose(POSES.hold_bow);
    overlay(sh, F, 1, true);
  }, update() {} });
F.ready();
