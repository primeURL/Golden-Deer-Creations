/* phad-katha sets and effects. World units; the short-format window is x 30..690, y 40..1040 at zoom 1
   (long format: x 40..1880, y 36..896). All sets are flat Phad paintings: ink outline, strong flat fills, no perspective. */
(function (G) {
  'use strict';
  const { el, M } = G.PK;
  const { C, INK, tick, shape, line, dots, circle, g, arch, starPath, diya } = G.PH;
  const S = {};
  const X0 = o => o.x0 ?? -400, X1 = o => o.x1 ?? 2400;

  // ---------------------------------------------------------------- sky and ground
  /** sky. o: {mode:'day'|'dusk'|'night'|'ochre', x0,x1,y0,y1, sun:{x,y,r}, moon:{x,y,r}, stars:n, clouds:n, ys,ye (star band), seed} */
  S.sky = (L, o = {}) => {
    const mode = o.mode || 'day', y0 = o.y0 ?? -400, y1 = o.y1 ?? 1200;
    const fill = { day: C.sky, dusk: '#f2a24a', night: C.indigo, ochre: C.ochre }[mode];
    el('rect', { x: X0(o), y: y0, width: X1(o) - X0(o), height: y1 - y0, fill, filter: mode === 'ochre' ? 'url(#pk-mottle)' : null }, L);
    if (mode === 'dusk') el('rect', { x: X0(o), y: y0, width: X1(o) - X0(o), height: (y1 - y0) * .45, fill: '#d9541f', opacity: .55 }, L);
    if (o.sun) S.sun(L, o.sun.x, o.sun.y, o.sun.r ?? 50);
    if (o.moon) S.moon(L, o.moon.x, o.moon.y, o.moon.r ?? 30);
    const ns = o.stars ?? (mode === 'night' ? 26 : 0);
    for (let i = 0; i < ns; i++) S.star(L, (o.sx0 ?? 40) + M.rand(i, 3 + (o.seed || 0)) * ((o.sx1 ?? 680) - (o.sx0 ?? 40)), (o.ys ?? 80) + M.rand(i, 5 + (o.seed || 0)) * ((o.ye ?? 500) - (o.ys ?? 80)), 5 + M.rand(i, 8) * 5, i);
    for (let i = 0; i < (o.clouds ?? (mode === 'day' ? 3 : 0)); i++) S.cloud(L, (o.sx0 ?? 60) + M.rand(i, 11) * ((o.sx1 ?? 660) - (o.sx0 ?? 60)), (o.ys ?? 80) + M.rand(i, 13) * ((o.ye ?? 360) - (o.ys ?? 80)), .7 + M.rand(i, 17) * .6, i);
  };
  /** sun with a face (Surya) */
  S.sun = (L, x, y, r = 50) => { const sg = g(L, { transform: `translate(${x},${y})` }); shape(sg, starPath(14, r * 1.55, r * 1.08), C.orange, { w: 2.4 }); shape(sg, `M${-r},0 a${r},${r} 0 1,0 ${2 * r},0 a${r},${r} 0 1,0 ${-2 * r},0`, C.yellow, { w: 3 }); const k = r / 50; el('path', { d: `M${-24 * k},${-8 * k} Q${-14 * k},${-18 * k} ${-4 * k},${-8 * k} Q${-14 * k},${-2 * k} ${-24 * k},${-8 * k} Z M${4 * k},${-8 * k} Q${14 * k},${-18 * k} ${24 * k},${-8 * k} Q${14 * k},${-2 * k} ${4 * k},${-8 * k} Z`, fill: C.cream, stroke: INK, 'stroke-width': 1.6 }, sg); circle(sg, -14 * k, -9 * k, 3 * k, INK, { w: 0 }); circle(sg, 14 * k, -9 * k, 3 * k, INK, { w: 0 }); line(sg, `M0,${-4 * k} L${-3 * k},${10 * k} L${3 * k},${10 * k} M${-12 * k},${22 * k} Q0,${30 * k} ${12 * k},${22 * k}`, INK, 2); tick(t => sg.setAttribute('transform', `translate(${x},${y}) rotate(${(t * 4).toFixed(1)})`)); return sg; };
  S.moon = (L, x, y, r = 30) => { const mg = g(L, { transform: `translate(${x},${y})` }); shape(mg, `M0,${-r} A${r},${r} 0 1,0 0,${r} A${r * .72},${r} 0 1,1 0,${-r} Z`, C.cream, { w: 2.4 }); return mg; };
  S.star = (L, x, y, r, seed = 0) => { const sg = g(L, { transform: `translate(${x},${y})` }); shape(sg, starPath(8, r, r * .42), C.yellow, { w: 1.6 }); tick(t => sg.setAttribute('opacity', (.6 + .4 * Math.sin(t * 2 + seed)).toFixed(2))); return sg; };
  /** Phad cloud: a row of scallops with curls, drifts slowly */
  S.cloud = (L, x, y, s = 1, seed = 0) => { const cg = g(L); const d = `M-90,20 C-100,-4 -76,-20 -58,-10 C-56,-36 -22,-44 -8,-24 C2,-46 40,-44 44,-18 C66,-28 92,-10 82,16 Z`; shape(cg, d, C.white, { w: 2.6 }); line(cg, 'M-60,6 q8,-12 18,-2 M-6,-2 q10,-14 20,-2 M44,4 q8,-10 16,0', C.blueLt, 2); tick(t => cg.setAttribute('transform', `translate(${(x + 6 * Math.sin(t * .2 + seed)).toFixed(1)},${y}) scale(${s})`)); return cg; };
  /** ground band. o: {y, color, x0, x1, flowers n, grass true, seed} */
  S.ground = (L, o) => { el('rect', { x: X0(o), y: o.y, width: X1(o) - X0(o), height: o.h ?? 900, fill: o.color || C.green, filter: 'url(#pk-mottle)' }, L); line(L, `M${X0(o)},${o.y} L${X1(o)},${o.y}`, INK, 3); const n = o.flowers ?? 16, sx0 = o.fx0 ?? 40, sx1 = o.fx1 ?? 680; for (let i = 0; i < n; i++) { const x = sx0 + M.rand(i, 11 + (o.seed || 0)) * (sx1 - sx0), y = o.y + 24 + M.rand(i, 12 + (o.seed || 0)) * (o.fh ?? 160); if (o.grass !== false && i % 2) line(L, `M${x - 6},${y} q4,-14 6,-18 M${x},${y} q0,-16 2,-22 M${x + 6},${y} q-2,-14 4,-18`, C.greenDk, 2); else { circle(L, x, y, 4, i % 3 ? C.yellow : C.red, { w: 1.2 }); } } };

  // ---------------------------------------------------------------- walls and buildings
  /** painted wall with optional red band and flower sprigs. o: {x0,x1,y0,y1,color,band,sprigs, sx0,sx1,sy0,sy1} */
  S.wall = (L, o) => {
    el('rect', { x: X0(o), y: o.y0 ?? -400, width: X1(o) - X0(o), height: (o.y1 ?? 1100) - (o.y0 ?? -400), fill: o.color || C.wall, filter: 'url(#pk-mottle)' }, L);
    for (let i = 0; i < (o.sprigs || 0); i++) { const sx = (o.sx0 ?? 60) + M.rand(i, 21) * ((o.sx1 ?? 660) - (o.sx0 ?? 60)), sy = (o.sy0 ?? 100) + M.rand(i, 22) * ((o.sy1 ?? 800) - (o.sy0 ?? 100)); const sg = g(L, { transform: `translate(${sx.toFixed(0)},${sy.toFixed(0)}) rotate(${(M.rand(i, 23) * 40 - 20).toFixed(0)})` }); line(sg, 'M0,14 Q-2,0 0,-12', C.greenDk, 2.4); shape(sg, 'M0,2 C8,-2 12,4 10,8 C4,8 1,6 0,2 Z', C.green, { w: 1.4 }); [[0, -16, C.red], [-8, -8, C.orange], [8, -8, C.red]].forEach(([a, b, c]) => circle(sg, a, b, 4.2, c, { w: 1.3 })); }
    if (o.band != null) S.band(L, Object.assign({}, o, { y: o.band }));
  };
  /** red band with yellow triangles and a green rule (frieze) */
  S.band = (L, o) => { const y = o.y; el('rect', { x: X0(o), y: y - 26, width: X1(o) - X0(o), height: 52, fill: o.color || C.red, stroke: INK, 'stroke-width': 2.4 }, L); for (let x = X0(o) + 10; x < X1(o); x += 44) shape(L, `M${x},${y + 14} l16,-26 l16,26 Z`, C.yellow, { w: 2 }); line(L, `M${X0(o)},${y + 34} L${X1(o)},${y + 34}`, C.green, 8); };
  /** arched doorway with a glowing inside. o: {x, floor, w, h, glow (0..1), dark (true = dark inside), leaves} -> {glow} */
  S.door = (L, o) => {
    const { x, floor, w, h } = o;
    shape(L, arch(x, floor, w + 44, h + 30), o.frame || C.red, { w: 3 });
    dots(L, arch(x, floor, w + 22, h + 15).replace(/ Z$/, ''), C.yellow, 10, 2.6);
    shape(L, arch(x, floor, w, h), o.dark ? '#2a1a10' : '#ffcf6a', { w: 3 });
    if (!o.dark) el('path', { d: arch(x, floor, w * .6, h * .7), fill: '#ffe9a8', opacity: .8 }, L);
    if (o.leaves !== false) { shape(L, `M${x - w / 2},${floor} L${x - w / 2},${floor - h * .62} L${x - w / 2 + w * .18},${floor - h * .6} L${x - w / 2 + w * .18},${floor} Z`, C.brown, { w: 2.6 }); shape(L, `M${x + w / 2},${floor} L${x + w / 2},${floor - h * .62} L${x + w / 2 - w * .18},${floor - h * .6} L${x + w / 2 - w * .18},${floor} Z`, C.brown, { w: 2.6 }); }
    return { glow: o.dark ? null : G.PK.FX.glow(L, { x, y: floor - h * .45, r: Math.max(w, h) * .8, kind: 'soft', op: o.glow ?? .5, flicker: false }) };
  };
  S.niche = (L, x, y, s = 1, lit = true) => { shape(L, arch(x, y, 54 * s, 80 * s), '#5a2a12', { w: 2.6 }); return lit ? diya(L, { x: x - 8 * s, y: y - 8 * s, s: .42 * s, r: 160, op: .55, seed: x }) : null; };
  /** chhatri dome on a little pavilion */
  S.chhatri = (L, cx, top, s = 1, o = {}) => { const k = s; shape(L, `M${cx - 50 * k},${top} L${cx - 50 * k},${top - 70 * k} L${cx + 50 * k},${top - 70 * k} L${cx + 50 * k},${top} Z`, o.wall || C.wall); shape(L, `M${cx - 62 * k},${top - 70 * k} C${cx - 60 * k},${top - 150 * k} ${cx + 60 * k},${top - 150 * k} ${cx + 62 * k},${top - 70 * k} Z`, o.dome || C.cream); line(L, `M${cx},${top - 150 * k} L${cx},${top - 176 * k}`, INK, 3); circle(L, cx, top - 180 * k, 6 * k, C.yellow, { w: 1.6 }); for (const ax of [-28, 0, 28]) shape(L, arch(cx + ax * k, top - 8 * k, 18 * k, 46 * k), '#5a2a12', { w: 2 }); if (o.flag) { line(L, `M${cx},${top - 176 * k} L${cx},${top - 236 * k}`, INK, 3); const f = shape(L, `M${cx},${top - 236 * k} L${cx + 50 * k},${top - 224 * k} L${cx + 36 * k},${top - 214 * k} L${cx + 50 * k},${top - 204 * k} L${cx},${top - 200 * k} Z`, o.flag === true ? C.saffron : o.flag, { w: 2 }); tick(t => f.setAttribute('transform', `skewY(${(4 * Math.sin(t * 3 + cx)).toFixed(2)})`)); } };
  /** a haveli / house. o: {x, floor, w, h, doorX, doorW, doorH, windows:[x..], wall, domes (true), flags} -> {glow} */
  S.house = (L, o) => {
    const { x, floor, w, h } = o, x0 = x - w / 2, top = floor - h;
    if (o.domes !== false) for (const dx of [-w * .32, w * .32]) S.chhatri(L, x + dx, top, o.domeScale ?? 1, { wall: o.wall, flag: o.flags });
    shape(L, `M${x0},${floor} L${x0},${top} L${x0 + w},${top} L${x0 + w},${floor} Z`, o.wall || C.wall);
    shape(L, `M${x0 - 14},${top} L${x0 + w + 14},${top} L${x0 + w + 8},${top + 30} L${x0 - 8},${top + 30} Z`, C.red, { w: 3 });
    for (let xx = x0; xx < x0 + w - 20; xx += 36) shape(L, `M${xx + 6},${top + 26} l12,-20 l12,20 Z`, C.yellow, { w: 1.6 });
    line(L, `M${x0},${top + 44} L${x0 + w},${top + 44}`, C.green, 7);
    const H = S.door(L, { x: o.doorX ?? x, floor, w: o.doorW ?? 140, h: o.doorH ?? 250, dark: o.dark });
    for (const wx of o.windows ?? []) { shape(L, arch(wx, top + 230, 70, 110), C.red, { w: 2.6 }); shape(L, arch(wx, top + 220, 50, 90), o.dark ? '#2a1a10' : '#ffcf6a', { w: 2.4 }); line(L, `M${wx},${top + 220} L${wx},${top + 130} M${wx - 25},${top + 176} L${wx + 25},${top + 176}`, C.brown, 4); if (!o.dark) G.PK.FX.glow(L, { x: wx, y: top + 175, r: 70, kind: 'soft', op: .45, flicker: false }); }
    return H;
  };
  /** a palace front: wide, three storeys of arches, many domes. o: {x, floor, w, h, wall, gate:true} */
  S.palace = (L, o) => {
    const { x, floor, w, h } = o, x0 = x - w / 2, top = floor - h, n = Math.max(3, Math.round(w / 110));
    for (let i = 0; i < n; i++) S.chhatri(L, x0 + w * (i + .5) / n, top, i === Math.floor(n / 2) ? 1.25 : .85, { wall: o.wall, flag: i % 2 === 0 ? (o.flags ?? true) : false });
    shape(L, `M${x0},${floor} L${x0},${top} L${x0 + w},${top} L${x0 + w},${floor} Z`, o.wall || C.wall);
    for (let r = 0; r < 2; r++) { const yb = top + 50 + r * (h - 60) / 2.4; S.band(L, { x0: x0 - 10, x1: x0 + w + 10, y: yb - 10 }); }
    for (let i = 0; i < n * 2; i++) { const ax = x0 + w * (i + .5) / (n * 2); if (Math.abs(ax - x) < w * .1 && o.gate !== false) continue; shape(L, arch(ax, top + h * .62, 34, 64), C.red, { w: 2.2 }); shape(L, arch(ax, top + h * .6, 22, 50), '#ffcf6a', { w: 1.8 }); }
    return o.gate !== false ? S.door(L, { x, floor, w: o.gateW ?? 150, h: o.gateH ?? h * .45 }) : null;
  };
  /** open court pavilion: pillars + scalloped canopy (for court scenes, the swayamvar, the coronation). o: {x0,x1,floor,h,n} */
  S.pavilion = (L, o) => {
    const { x0, x1, floor } = o, h = o.h ?? 600, n = o.n ?? 4, top = floor - h;
    for (let i = 0; i < n; i++) { const px = x0 + (x1 - x0) * i / (n - 1); shape(L, `M${px - 14},${floor} L${px - 14},${top + 40} L${px + 14},${top + 40} L${px + 14},${floor} Z`, o.pillar || C.red, { w: 3 }); dots(L, `M${px},${floor - 10} L${px},${top + 50}`, C.yellow, 14, 3); shape(L, `M${px - 22},${top + 40} L${px + 22},${top + 40} L${px + 16},${top + 60} L${px - 16},${top + 60} Z`, C.yellow, { w: 2 }); }
    shape(L, `M${x0 - 40},${top + 40} L${x1 + 40},${top + 40} L${x1 + 20},${top - 20} L${x0 - 20},${top - 20} Z`, o.canopy || C.green, { w: 3 });
    for (let x = x0 - 36; x < x1 + 36; x += 36) shape(L, `M${x},${top + 40} q18,30 36,0 Z`, C.yellow, { w: 1.8 });
    dots(L, `M${x0 - 10},${top + 10} L${x1 + 10},${top + 10}`, C.yellow, 12, 3);
  };
  /** throne (simhasan). o: {x, floor, s, color} -> {seatY}: put a seated figure (lower:'seat') at floor = this floor, x a bit forward */
  S.throne = (L, o) => {
    const { x, floor } = o, s = o.s ?? 1, k = s;
    shape(L, `M${x - 70 * k},${floor} L${x - 70 * k},${floor - 300 * k} C${x - 70 * k},${floor - 360 * k} ${x - 20 * k},${floor - 380 * k} ${x - 30 * k},${floor - 330 * k} L${x - 40 * k},${floor - 110 * k} L${x + 90 * k},${floor - 110 * k} L${x + 90 * k},${floor} Z`, o.color || C.gold, { w: 3 });
    shape(L, `M${x - 60 * k},${floor - 110 * k} L${x + 96 * k},${floor - 110 * k} L${x + 96 * k},${floor - 94 * k} L${x - 60 * k},${floor - 94 * k} Z`, C.red, { w: 2.4 });
    dots(L, `M${x - 56 * k},${floor - 290 * k} L${x - 56 * k},${floor - 130 * k}`, C.red, 14, 3);
    shape(L, `M${x - 60 * k},${floor - 60 * k} L${x + 86 * k},${floor - 60 * k}`, 'none', { w: 2 });
    for (const lx of [x - 60 * k, x + 80 * k]) shape(L, `M${lx},${floor} l-6,-40 l14,-6 l6,46 Z`, C.gold, { w: 2 });
    return { seatY: floor - 110 * k };
  };
  /** forest hut (kutiya): mud wall, thatched roof */
  S.hut = (L, o) => { const { x, floor } = o, k = o.s ?? 1; shape(L, `M${x - 110 * k},${floor} L${x - 110 * k},${floor - 140 * k} L${x + 110 * k},${floor - 140 * k} L${x + 110 * k},${floor} Z`, o.wall || '#c98a4a'); shape(L, `M${x - 150 * k},${floor - 130 * k} L${x},${floor - 290 * k} L${x + 150 * k},${floor - 130 * k} Z`, o.roof || C.ochreDk); for (let i = 0; i < 9; i++) line(L, `M${x - 140 * k + i * 35 * k},${floor - 136 * k} L${x},${floor - 284 * k}`, '#8a5a2a', 2); shape(L, arch(x, floor, 70 * k, 110 * k), '#2a1a10', { w: 2.6 }); dots(L, `M${x - 100 * k},${floor - 24 * k} L${x + 100 * k},${floor - 24 * k}`, C.cream, 12, 2.4); };

  // ---------------------------------------------------------------- nature
  /** Phad tree. o: {x, floor, kind:'mango'|'banana'|'palm'|'peepal'|'kadamb'|'ashoka', s, birds, flowers, seed} */
  S.tree = (L, o) => {
    const { x, floor } = o, k = o.s ?? 1, kind = o.kind || 'mango', tg = g(L, { transform: `translate(${x},${floor}) scale(${k})` }), sd = o.seed ?? x;
    if (kind === 'palm') {
      shape(tg, 'M-10,0 C-6,-120 6,-250 14,-360 L28,-358 C20,-250 12,-120 12,0 Z', C.brown);
      for (let i = 0; i < 8; i++) line(tg, `M${-6 + i * 2},${-40 - i * 40} l20,-6`, '#5a3418', 2);
      for (let i = 0; i < 7; i++) { const a = -Math.PI * (.08 + i / 6 * .84); shape(tg, `M20,-360 Q${20 + Math.cos(a) * 90},${-360 + Math.sin(a) * 90 - 20} ${20 + Math.cos(a) * 160},${-360 + Math.sin(a) * 100 + 60} Q${20 + Math.cos(a) * 90},${-360 + Math.sin(a) * 60 + 10} 20,-350 Z`, C.green, { w: 2.2 }); }
      return tg;
    }
    if (kind === 'banana') {
      shape(tg, 'M-12,0 L-10,-200 L12,-200 L14,0 Z', C.leaf);
      for (let i = 0; i < 6; i++) { const s = i % 2 ? 1 : -1, y = -170 - i * 18; shape(tg, `M0,${y} C${s * 40},${y - 60} ${s * 110},${y - 60} ${s * 140},${y + 10} C${s * 100},${y - 10} ${s * 50},${y + 6} 0,${y + 14} Z`, i % 3 ? C.green : C.leaf, { w: 2.2 }); line(tg, `M0,${y + 6} Q${s * 70},${y - 30} ${s * 136},${y + 8}`, C.greenDk, 1.6); }
      return tg;
    }
    // trunk with branches
    shape(tg, 'M-16,0 C-10,-60 -12,-120 -30,-170 L-14,-176 C-2,-140 2,-120 6,-150 C10,-170 22,-190 34,-200 L46,-190 C28,-170 20,-130 18,-90 C18,-50 20,-20 22,0 Z', o.trunk || C.brown);
    const canopy = { mango: C.green, peepal: C.leaf, kadamb: C.greenDk, ashoka: C.green }[kind];
    const R = kind === 'peepal' ? 150 : 130, cy = -250;
    // the canopy: a ring of round leaf-clusters, each with a leaf pattern (the Phad tree)
    const blobs = [[0, cy - 40, R * .55], [-R * .62, cy, R * .5], [R * .62, cy, R * .5], [-R * .3, cy + 50, R * .45], [R * .34, cy + 50, R * .45], [-R * .35, cy - 70, R * .42], [R * .38, cy - 66, R * .42], [0, cy + 20, R * .5]];
    blobs.forEach(([bx, by, br], i) => { circle(tg, bx, by, br, canopy, { w: 3 }); });
    blobs.forEach(([bx, by, br], i) => { for (let j = 0; j < 7; j++) { const a = j / 7 * Math.PI * 2 + i; const lx = bx + Math.cos(a) * br * .55, ly = by + Math.sin(a) * br * .55; if (kind === 'peepal') shape(tg, `M${lx},${ly + 10} C${lx - 10},${ly} ${lx - 8},${ly - 12} ${lx},${ly - 16} C${lx + 8},${ly - 12} ${lx + 10},${ly} ${lx},${ly + 10} Z`, C.green, { w: 1.2 }); else line(tg, `M${lx - 8},${ly + 4} Q${lx},${ly - 8} ${lx + 8},${ly + 4}`, C.greenDk, 2); } });
    if (kind === 'mango' || o.fruit) for (let i = 0; i < 10; i++) circle(tg, (M.rand(i, sd) - .5) * R * 1.6, cy - 60 + M.rand(i, sd + 1) * 150, 7, kind === 'kadamb' ? C.orange : C.yellow, { w: 1.4 });
    if (kind === 'ashoka' || o.flowers) for (let i = 0; i < 12; i++) circle(tg, (M.rand(i, sd + 2) - .5) * R * 1.7, cy - 80 + M.rand(i, sd + 3) * 160, 6, C.red, { w: 1.2 });
    if (o.birds) for (let i = 0; i < o.birds; i++) { const bx = (M.rand(i, sd + 4) - .5) * R * 1.4, by = cy - 40 + M.rand(i, sd + 5) * 80; const bg = g(tg, { transform: `translate(${bx},${by})` }); shape(bg, 'M-14,0 C-10,-12 8,-12 14,-4 L22,-6 L16,2 C8,8 -8,8 -14,0 Z M-14,0 L-24,-6 L-22,4 Z', i % 2 ? C.green : C.blue, { w: 1.6 }); circle(bg, 10, -5, 1.6, INK, { w: 0 }); }
    tick(t => tg.setAttribute('transform', `translate(${x},${floor}) scale(${k}) skewX(${(1.2 * Math.sin(t * .9 + sd)).toFixed(2)})`));
    return tg;
  };
  /** a strip of forest. o: {x0, x1, floor, n, s, seed, kinds} */
  S.forest = (L, o) => { const n = o.n ?? 5, kinds = o.kinds || ['mango', 'peepal', 'kadamb', 'banana', 'ashoka', 'palm']; for (let i = 0; i < n; i++) { const x = o.x0 + (o.x1 - o.x0) * (i + .5) / n + (M.rand(i, o.seed || 1) - .5) * 40; S.tree(L, { x, floor: o.floor + (i % 2) * 14, kind: kinds[Math.floor(M.rand(i, (o.seed || 1) + 7) * kinds.length)], s: (o.s ?? .8) * (.85 + M.rand(i, (o.seed || 1) + 3) * .3), seed: i * 7 + (o.seed || 1), birds: i % 3 === 0 ? 2 : 0 }); } };
  /** bushes / flowering shrubs along a floor */
  S.bush = (L, x, floor, s = 1, seed = 0) => { const bg = g(L, { transform: `translate(${x},${floor}) scale(${s})` }); [[-30, -24, 30], [0, -40, 36], [30, -24, 30]].forEach(([a, b, r]) => circle(bg, a, b, r, C.leaf, { w: 2.6 })); for (let i = 0; i < 6; i++) circle(bg, -40 + M.rand(i, seed) * 80, -50 + M.rand(i, seed + 1) * 40, 5, i % 2 ? C.red : C.yellow, { w: 1.2 }); return bg; };
  /** water (river Sarayu / Ganga, the ocean). o: {x0,x1,y,h, kind:'river'|'sea', fish n, lotus n} animated waves */
  S.water = (L, o) => {
    const y = o.y, h = o.h ?? 300, wg = g(L), sea = o.kind === 'sea';
    el('rect', { x: X0(o), y, width: X1(o) - X0(o), height: h, fill: sea ? '#245a96' : C.water }, wg);
    line(wg, `M${X0(o)},${y} L${X1(o)},${y}`, INK, 3);
    const rows = []; for (let r = 0; r < Math.ceil(h / 40); r++) { let d = ''; for (let x = X0(o) - 80; x < X1(o) + 80; x += 40) d += `M${x},${y + 24 + r * 40} q10,-14 20,0 q10,14 20,0 `; rows.push(line(wg, d, r % 2 ? C.waterLt : C.cream, 2.2, { opacity: .8 })); }
    tick(t => rows.forEach((rw, i) => rw.setAttribute('transform', `translate(${((t * (sea ? 26 : 16) * (i % 2 ? -1 : 1)) % 40).toFixed(1)},0)`)));
    for (let i = 0; i < (o.fish ?? 4); i++) { const fx = (o.fx0 ?? 60) + M.rand(i, 31) * ((o.fx1 ?? 660) - (o.fx0 ?? 60)), fy = y + 50 + M.rand(i, 32) * (h - 80), fg = g(wg); shape(fg, 'M-24,0 C-14,-12 10,-12 20,0 C10,12 -14,12 -24,0 Z M20,0 L32,-9 L29,0 L32,9 Z', i % 2 ? C.orange : C.yellow, { w: 1.8 }); circle(fg, -14, -2, 2.4, INK, { w: 0 }); tick(t => fg.setAttribute('transform', `translate(${(fx + 30 * Math.sin(t * .6 + i)).toFixed(1)},${(fy + 4 * Math.sin(t * 2 + i)).toFixed(1)}) scale(${Math.cos(t * .6 + i) >= 0 ? 1 : -1},1)`)); }
    for (let i = 0; i < (o.lotus ?? 0); i++) { const lx = (o.fx0 ?? 60) + M.rand(i, 41) * ((o.fx1 ?? 660) - (o.fx0 ?? 60)), ly = y + 20 + M.rand(i, 42) * 60; el('ellipse', { cx: lx, cy: ly + 6, rx: 26, ry: 8, fill: C.leaf, stroke: INK, 'stroke-width': 1.6 }, wg); for (let j = -2; j <= 2; j++) shape(wg, `M${lx},${ly} C${lx + j * 8 - 6},${ly - 10} ${lx + j * 8},${ly - 22} ${lx + j * 5},${ly - 26} C${lx + j * 10 + 6},${ly - 16} ${lx + j * 6 + 6},${ly - 6} ${lx},${ly} Z`, C.pink, { w: 1.2 }); }
    return wg;
  };
  /** boat (Kevat's boat). o: {x, y (waterline), s} -> g that bobs */
  S.boat = (L, o) => { const bg = g(L), k = o.s ?? 1; shape(bg, 'M-170,-30 L170,-30 C150,10 110,30 0,30 C-110,30 -150,10 -170,-30 Z', C.brownLt, { w: 3 }); line(bg, 'M-160,-20 L160,-20', C.yellow, 5); dots(bg, 'M-140,0 L140,0', C.red, 16, 3); shape(bg, 'M150,-30 C170,-50 190,-60 200,-58 C190,-46 176,-36 164,-26 Z', C.brownLt, { w: 2.4 }); tick(t => bg.setAttribute('transform', `translate(${o.x},${(o.y + 4 * Math.sin(t * 1.6)).toFixed(1)}) rotate(${(1.5 * Math.sin(t * 1.3)).toFixed(2)}) scale(${k})`)); return bg; };
  /** Phad rocks / mountain: stacked rounded lobes. o: {x, floor, w, h, color, seed, trees} */
  S.mountain = (L, o) => {
    const { x, floor } = o, w = o.w ?? 400, h = o.h ?? 400, mg = g(L), rows = 4, sd = o.seed || 2;
    for (let r = rows - 1; r >= 0; r--) { // top row first, lower rows overlap it
      const rw = w * (1 - r / (rows + .6)), n = Math.max(2, Math.round(5 - r)), rr = rw / n / 2 * 1.15, py = floor - r * h / rows;
      for (let i = 0; i < n; i++) {
        const px = x - rw / 2 + rw * (i + .5) / n + (M.rand(i + r * 9, sd) - .5) * rr * .4, top = py - rr * (1.1 + .3 * M.rand(i, sd + r));
        shape(mg, `M${px - rr},${floor} L${px - rr},${py - rr * .2} C${px - rr},${top} ${px + rr},${top} ${px + rr},${py - rr * .2} L${px + rr},${floor} Z`, (r + i) % 2 ? (o.color || C.stone) : (o.color2 || '#a8936a'), { w: 2.6 });
        line(mg, `M${px - rr * .5},${py - rr * .35} q${rr * .3},-${rr * .3} ${rr * .7},0`, INK, 1.4, { opacity: .5 });
      }
    }
    if (o.trees) for (let i = 0; i < o.trees; i++) S.tree(L, { x: x - w * .3 + w * .6 * i / Math.max(1, o.trees - 1), floor: floor - h * .55, kind: 'kadamb', s: .3 });
    return mg;
  };
  /** flat Phad fire (Lanka burning, the yajna). o: {x, y (base), w, h, seed} */
  S.fire = (L, o) => { const fg = g(L), n = Math.max(3, Math.round((o.w ?? 120) / 34)), tongues = []; for (let i = 0; i < n; i++) { const tgg = g(fg); shape(tgg, 'M-18,0 C-26,-30 -10,-60 0,-100 C10,-60 26,-30 18,0 Z', i % 2 ? C.orange : C.red, { w: 2.2 }); shape(tgg, 'M-8,0 C-12,-20 -4,-40 0,-60 C4,-40 12,-20 8,0 Z', C.yellow, { w: 1.4 }); tongues.push(tgg); } const glow = G.PK.FX.glow(L, { x: o.x, y: o.y - (o.h ?? 100) * .5, r: (o.w ?? 120) * 1.4, op: .9, flicker: o.seed ?? 3 }); tick(t => tongues.forEach((tgg, i) => { const f = M.flicker(t * 1.3, i + (o.seed || 0), 2.4); tgg.setAttribute('transform', `translate(${(o.x - (o.w ?? 120) / 2 + (i + .5) * (o.w ?? 120) / n).toFixed(1)},${o.y}) scale(${(.8 + .2 * f).toFixed(3)},${((o.h ?? 100) / 100 * (.8 + .3 * f) * (i % 2 ? .8 : 1)).toFixed(3)}) skewX(${(6 * M.noise(t * 3, i)).toFixed(1)})`); })); return { g: fg, glow }; };
  /** yajna kund: a stepped square pit with fire */
  S.yajna = (L, o) => { const { x, y } = o, k = o.s ?? 1; const f = S.fire(L, { x, y: y - 20 * k, w: 90 * k, h: 110 * k, seed: o.seed }); shape(L, `M${x - 80 * k},${y} L${x + 80 * k},${y} L${x + 66 * k},${y - 30 * k} L${x - 66 * k},${y - 30 * k} Z`, C.clay, { w: 3 }); line(L, `M${x - 70 * k},${y - 14 * k} L${x + 70 * k},${y - 14 * k}`, C.yellow, 4); return f; };
  /** golden Lanka: fort wall with battlements and towers. o: {x0,x1,floor,h} */
  S.lanka = (L, o) => { const { x0, x1, floor } = o, h = o.h ?? 320, top = floor - h; for (let tx = x0 + 60; tx < x1; tx += 220) { shape(L, `M${tx - 50},${floor} L${tx - 50},${top - 120} L${tx + 50},${top - 120} L${tx + 50},${floor} Z`, C.gold); S.chhatri(L, tx, top - 120, .8, { wall: C.gold, dome: C.yellow, flag: C.red }); } shape(L, `M${x0},${floor} L${x0},${top} L${x1},${top} L${x1},${floor} Z`, C.gold); for (let x = x0; x < x1; x += 34) shape(L, `M${x + 4},${top} L${x + 4},${top - 20} L${x + 24},${top - 20} L${x + 24},${top} Z`, C.gold, { w: 2 }); for (let r = 0; r < 3; r++) dots(L, `M${x0 + 10},${top + 40 + r * h / 3.4} L${x1 - 10},${top + 40 + r * h / 3.4}`, C.red, 18, 3); };
  /** Ram Setu: floating stones with 'Ram' marks. o: {x0,x1,y,n} */
  S.bridge = (L, o) => { const n = o.n ?? 8; for (let i = 0; i < n; i++) { const x = o.x0 + (o.x1 - o.x0) * (i + .5) / n, bg = g(L); shape(bg, 'M-36,0 C-40,-24 -20,-34 0,-34 C24,-34 40,-22 36,0 C30,10 -30,10 -36,0 Z', C.stone, { w: 2.6 }); el('text', { x: 0, y: -10, 'text-anchor': 'middle', 'font-family': "'Yatra One',serif", 'font-size': 18, fill: C.red, text: o.mark ?? 'राम' }, bg); tick(t => bg.setAttribute('transform', `translate(${x.toFixed(1)},${(o.y + 3 * Math.sin(t * 1.4 + i)).toFixed(1)})`)); } };
  S.rangoli = (L, x, y, r) => { const rg = g(L, { transform: `translate(${x},${y}) scale(1,.32)` }); [[r, C.red], [r * .78, C.yellow], [r * .55, C.green], [r * .32, C.orange]].forEach(([rr, c]) => circle(rg, 0, 0, rr, c, { w: 2.4 })); for (let i = 0; i < 12; i++) el('ellipse', { cx: 0, cy: -r * .9, rx: r * .08, ry: r * .1, fill: C.cream, stroke: INK, 'stroke-width': 1.6, transform: `rotate(${i * 30})` }, rg); return rg; };
  S.tulsi = (L, x, floor, s = 1) => { const tg = g(L, { transform: `translate(${x},${floor}) scale(${s})` }); for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * .3; shape(tg, `M0,-100 Q${Math.cos(a) * 30},${-100 + Math.sin(a) * 40} ${Math.cos(a) * 60},${-100 + Math.sin(a) * 70} Q${Math.cos(a) * 30 + 10},${-100 + Math.sin(a) * 30} 0,-100 Z`, C.green, { w: 2 }); } shape(tg, 'M-44,0 L-50,-100 L50,-100 L44,0 Z', C.red); for (let i = 0; i < 4; i++) shape(tg, `M${-36 + i * 20},-30 l10,-30 l10,30 Z`, C.yellow, { w: 1.6 }); return tg; };
  S.step = (L, x, floor, w, h = 26) => shape(L, `M${x - w / 2},${floor} L${x - w / 2},${floor - h} L${x + w / 2},${floor - h} L${x + w / 2},${floor} Z`, C.brownLt, { w: 3 });
  /** a row of hanging mango-leaf toran */
  S.toran = (L, o) => { line(L, `M${o.x0},${o.y} L${o.x1},${o.y}`, C.red, 5); for (let x = o.x0 + 12; x < o.x1; x += 26) shape(L, `M${x},${o.y} C${x - 8},${o.y + 14} ${x - 4},${o.y + 30} ${x},${o.y + 38} C${x + 4},${o.y + 30} ${x + 8},${o.y + 14} ${x},${o.y} Z`, (x / 26) % 2 < 1 ? C.green : C.leaf, { w: 1.6 }); };
  /** scroll panels side by side (for a scroll-pan). panels: [{x0, x1, bg}] y0..y1. Draws backgrounds + red dotted dividers */
  S.panels = (L, o) => { for (const p of o.panels) { el('rect', { x: p.x0, y: o.y0, width: p.x1 - p.x0, height: o.y1 - o.y0, fill: p.bg || C.ochre, filter: 'url(#pk-mottle)' }, L); } for (const p of o.panels.slice(1)) { el('rect', { x: p.x0 - 10, y: o.y0, width: 20, height: o.y1 - o.y0, fill: C.red, stroke: INK, 'stroke-width': 2 }, L); dots(L, `M${p.x0},${o.y0 + 10} L${p.x0},${o.y1 - 10}`, C.yellow, 14, 3); } };

  // ---------------------------------------------------------------- effects
  const FX = {};
  /** pushpa-vrishti: flowers raining from the sky. o: {x0,x1,y0,y1,n, t0, t1 (shot-local), seed} */
  FX.petals = (L, o) => { const pg = g(L), n = o.n ?? 40, ps = []; for (let i = 0; i < n; i++) { const pp = g(pg); if (i % 3) shape(pp, 'M0,-7 C6,-6 7,4 0,8 C-7,4 -6,-6 0,-7 Z', i % 2 ? C.red : C.orange, { w: 1.2 }); else { for (let j = 0; j < 5; j++) el('ellipse', { cx: 0, cy: -5, rx: 2.6, ry: 5, fill: C.yellow, stroke: INK, 'stroke-width': 1, transform: `rotate(${j * 72})` }, pp); } ps.push({ pp, x: M.rand(i, o.seed || 5), y: M.rand(i, (o.seed || 5) + 1), s: .5 + M.rand(i, (o.seed || 5) + 2) }); } tick(t => { const a = M.seg(t, o.t0 ?? 0, (o.t0 ?? 0) + .6) * (1 - M.seg(t, o.t1 ?? 1e9, (o.t1 ?? 1e9) + .8)); pg.setAttribute('opacity', a.toFixed(2)); if (a <= 0) return; ps.forEach((p, i) => { const y = o.y0 + ((p.y + (t - (o.t0 ?? 0)) * .12 * p.s) % 1) * (o.y1 - o.y0), x = o.x0 + p.x * (o.x1 - o.x0) + 20 * Math.sin(t * 1.4 * p.s + i); p.pp.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${(t * 90 * p.s + i * 40).toFixed(0)}) scale(${(.8 + .6 * p.s).toFixed(2)})`); }); }); return pg; };
  /** divine radiance behind a figure: spinning sun-ray ring + glow. o: {x, y, r, t0, t1} -> {level} */
  FX.aura = (L, o) => { const ag = g(L), h = { level: o.level ?? 1, x: o.x, y: o.y, g: ag }; shape(ag, starPath(24, o.r ?? 120, (o.r ?? 120) * .78), C.yellow, { w: 2.2, op: .9 }); circle(ag, 0, 0, (o.r ?? 120) * .74, C.orange, { w: 2.4 }); circle(ag, 0, 0, (o.r ?? 120) * .6, C.yellow, { w: 2 }); const gl = G.PK.FX.glow(L, { x: o.x, y: o.y, r: (o.r ?? 120) * 2.2, op: .8, flicker: false }); h.glow = gl; tick(t => { const lv = h.level * (o.t0 != null ? M.seg(t, o.t0, o.t0 + .6) * (1 - M.seg(t, o.t1 ?? 1e9, (o.t1 ?? 1e9) + .6)) : 1); ag.setAttribute('transform', `translate(${h.x},${h.y}) rotate(${(t * 12).toFixed(1)}) scale(${(.6 + .4 * lv).toFixed(3)})`); ag.setAttribute('opacity', lv.toFixed(3)); gl.el.setAttribute('cx', h.x); gl.el.setAttribute('cy', h.y); gl.el.setAttribute('opacity', (.8 * lv).toFixed(3)); }); return h; };
  /** a full-scroll title card on the frame layer. o: {title, sub, t0, t1, y} (shot-local seconds) */
  FX.title = (sh, frameLayer, o) => { const W = sh.W, y = o.y ?? sh.H * .42, tg = g(frameLayer), tw = Math.min(W * .86, Math.max(360, o.title.length * (sh.W > 1000 ? 40 : 30) + 120)), th = o.sub ? 190 : 140; shape(tg, `M${W / 2 - tw / 2},${y - th / 2} L${W / 2 + tw / 2},${y - th / 2} L${W / 2 + tw / 2 + 40},${y} L${W / 2 + tw / 2},${y + th / 2} L${W / 2 - tw / 2},${y + th / 2} L${W / 2 - tw / 2 - 40},${y} Z`, C.red, { w: 3 }); shape(tg, `M${W / 2 - tw / 2 + 14},${y - th / 2 + 14} L${W / 2 + tw / 2 - 14},${y - th / 2 + 14} L${W / 2 + tw / 2 + 20},${y} L${W / 2 + tw / 2 - 14},${y + th / 2 - 14} L${W / 2 - tw / 2 + 14},${y + th / 2 - 14} L${W / 2 - tw / 2 - 20},${y} Z`, 'none', { stroke: C.yellow, w: 3 }); el('text', { x: W / 2, y: y + (o.sub ? -8 : 18), 'text-anchor': 'middle', 'font-family': "'Yatra One',serif", 'font-size': sh.W > 1000 ? 72 : 54, fill: '#fbe7b5', text: o.title }, tg); if (o.sub) el('text', { x: W / 2, y: y + 52, 'text-anchor': 'middle', 'font-family': "'Yatra One',serif", 'font-size': sh.W > 1000 ? 36 : 28, fill: C.yellow, text: o.sub }, tg); tick(t => { const a = M.seg(t, o.t0 ?? 0, (o.t0 ?? 0) + .5) * (1 - M.seg(t, o.t1 ?? 3, (o.t1 ?? 3) + .5)); tg.setAttribute('opacity', a.toFixed(3)); tg.setAttribute('transform', `translate(0,${((1 - a) * 20).toFixed(1)})`); }); return tg; };

  G.PH = Object.assign(G.PH, { S, FX: Object.assign({}, G.PK.FX, FX) });  // PH.FX = engine light (glow, rays, motes, tint) + Phad effects
})(window);
