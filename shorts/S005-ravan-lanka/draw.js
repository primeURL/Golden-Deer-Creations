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
