/* putli-katha puppets: jointed rod-puppet rig + characters (woman, man, serpent, beast) + hand props.
   Units: an adult stands ~330 units tall (hip at 0, floor at +148, head top ~ -170). Faces right (+x); facing:-1 mirrors.
   Angle convention (degrees): positive = swing FORWARD (toward the face). torso/head + = lean forward.
   Knees bend with NEGATIVE shin angles; elbows bend with POSITIVE lower-arm angles. */
(function (G) {
  'use strict';
  const { el, M, PAL, uid } = G.PK;

  // ---------------------------------------------------------------- rig
  class Puppet {
    constructor(opt = {}) {
      this.opt = opt; this.kind = opt.kind || 'puppet'; this.seed = opt.seed ?? Math.floor(M.rand(_seedCounter++, 3) * 1000);
      this.shadowMode = !!opt.shadow;
      this.lw = opt.lw ?? 1.7;
      this.parts = {}; this.order = []; this.base = {}; this.final = {}; this.state = {};
      this.variants = {}; this.switches = {};
      this.x = 0; this.y = 0; this.s = opt.scale ?? 1; this.facing = opt.facing ?? 1; this.rot = 0;
      this.idle = opt.idle ?? 1; this.rodSpecs = []; this.ik = {}; this.followers = [];
      this.g = el('g', { class: 'pk-puppet' });
      const filt = this.shadowMode ? `url(#pk-blur${opt.blur ?? 7})` : (opt.halo === false ? null : (opt.halo === 'strong' ? 'url(#pk-haloStrong)' : 'url(#pk-halo)'));
      this.fx = el('g', { filter: filt }, this.g);
      this.rootBack = el('g', {}, this.fx);
      this.rootBody = el('g', {}, this.fx);
      this.rootFront = el('g', {}, this.fx);
      if (this.shadowMode) this.g.setAttribute('opacity', opt.opacity ?? .6);
    }
    // ---- drawing helpers (respect shadow mode) ----
    col(c) { return this.shadowMode ? (this.opt.shadowColor || '#06120f') : c; }
    path(parent, d, fill, o = {}) {
      const a = { d, fill: fill === 'none' ? 'none' : this.col(fill) };
      if (!this.shadowMode && o.stroke !== false) { a.stroke = o.strokeColor || PAL.ink; a['stroke-width'] = o.lw ?? this.lw; a['stroke-linejoin'] = 'round'; a['stroke-linecap'] = 'round'; }
      if (o.opacity != null) a.opacity = o.opacity;
      return el('path', a, parent);
    }
    circ(parent, cx, cy, r, fill, o = {}) {
      const a = { cx, cy, r, fill: fill === 'none' ? 'none' : this.col(fill) };
      if (!this.shadowMode && o.stroke !== false) { a.stroke = o.strokeColor || PAL.ink; a['stroke-width'] = o.lw ?? this.lw; }
      if (o.opacity != null) a.opacity = o.opacity;
      return el('circle', a, parent);
    }
    /** stroke-only line (borders, folds). Hidden in shadow mode unless keep */
    line(parent, d, color, w = 1, o = {}) {
      if (this.shadowMode && !o.keep) return null;
      return el('path', { d, fill: 'none', stroke: this.col(color), 'stroke-width': w, 'stroke-linecap': o.cap || 'round', 'stroke-linejoin': 'round', opacity: o.opacity, 'stroke-dasharray': o.dash }, parent);
    }
    /** a row of dots along a path (the reference's dotted borders) */
    dots(parent, d, color = PAL.cream, gap = 4.2, r = .85, o = {}) {
      if (this.shadowMode) return null;
      return el('path', { d, fill: 'none', stroke: color, 'stroke-width': r * 2, 'stroke-linecap': 'round', 'stroke-dasharray': `0 ${gap}`, opacity: o.opacity ?? .95 }, parent);
    }
    pin(parent, x = 0, y = 0, r = 2.3) {
      if (this.shadowMode) return;
      el('circle', { cx: x, cy: y, r, fill: PAL.goldLt, stroke: PAL.ink, 'stroke-width': .9 }, parent);
      el('circle', { cx: x, cy: y, r: r * .38, fill: PAL.ink }, parent);
    }
    // ---- parts ----
    /** part(name, parent|null, pivot, {dir, behind, host}) ; host = ancestor part whose BACK layer holds this part (to hide it behind the body) */
    part(name, parent, pivot, o = {}) {
      const P = parent ? this.parts[parent] : null;
      let host = o.host !== undefined ? o.host : parent;
      const hostP = host ? this.parts[host] : null;
      let container;
      if (host !== parent) container = hostP ? hostP.back : this.rootBack;
      else container = P ? (o.behind ? P.back : P.front) : (o.behind ? this.rootBack : this.rootFront);
      const g = el('g', {}, container);
      const p = { name, parent, host, g, back: el('g', {}, g), body: el('g', {}, g), front: el('g', {}, g), pivot: pivot || [0, 0], dir: o.dir ?? -1, angle: 0, off: [0, 0], local: '' };
      this.parts[name] = p; this.order.push(name); this._apply(p);
      return p;
    }
    _apply(p) {
      p.local = `translate(${p.pivot[0] + p.off[0]},${p.pivot[1] + p.off[1]}) rotate(${(p.dir * p.angle).toFixed(3)})`;
      if (p.host !== p.parent) {
        // compose the logical parent chain up to the host
        let chain = '', q = p.parent ? this.parts[p.parent] : null;
        while (q && q.name !== p.host) { chain = q.local + ' ' + chain; q = q.parent ? this.parts[q.parent] : null; }
        p.g.setAttribute('transform', chain + p.local);
      } else p.g.setAttribute('transform', p.local);
    }
    _applyAll() { for (const n of this.order) this._apply(this.parts[n]); }
    /** register switchable groups: variant(key, name) -> group; pose({key:name}) shows one */
    variant(key, name, parent) { const g = el('g', {}, parent); (this.variants[key] ||= {})[name] = g; return g; }
    _setVariant(key, name) {
      const vs = this.variants[key]; if (!vs) return;
      for (const k in vs) vs[k].setAttribute('display', k === name ? 'inline' : 'none');
      this.state[key] = name;
    }
    // ---- public API ----
    /** placement. {x, y, floor, s|scale, facing (1|-1|any number for a turn), rot} */
    set(o) {
      if (o.s != null) this.s = o.s; if (o.scale != null) this.s = o.scale;
      if (o.x != null) this.x = o.x; if (o.y != null) this.y = o.y;
      if (o.facing != null) this.facing = o.facing; if (o.rot != null) this.rot = o.rot;
      if (o.floor != null) { this._floor = o.floor; }
      if (this._floor != null && o.y == null) this.y = this._floor - this.floorOffset() * this.s;
      this._place(0, 0);
      return this;
    }
    floorOffset() { return (this.floorOffsets && this.floorOffsets[this.state.lower || 'stand']) ?? 148; }
    _place(bob, wob) {
      this.g.setAttribute('transform', `translate(${this.x.toFixed(2)},${(this.y + bob).toFixed(2)}) rotate(${(this.rot + wob).toFixed(3)}) scale(${(this.s * this.facing).toFixed(4)},${this.s.toFixed(4)})`);
    }
    /** pose: angles by part name + states (eye, look, mouth, brow, gripF, gripB, lower, ...). Merges into the base pose. */
    pose(o) {
      for (const k in o) {
        const v = o[k];
        if (this.variants[k]) { this.base[k] = v; this._setVariant(k, v); if (k === 'lower' && this._floor != null) this.set({}); }
        else this.base[k] = v;
      }
      return this;
    }
    /** move a hand/foot to a point in the puppet's layer space this frame. side: 'F'|'B' (arms) or 'legF'|'legB'. o: {bend:+1|-1} */
    reach(side, target, o = {}) { this.ik[side] = { target, o }; return this; }
    /** rods: [{part, at:[x,y], lean}] ; default set by the builder */
    rods(list) { this.rodSpecs = list || []; return this; }
    /** world (layer) point of a part-local point */
    point(partName, local = [0, 0]) {
      const p = this.parts[partName]; const layer = this.g.parentNode;
      const lc = layer && layer.getCTM && layer.getCTM(), pc = p && p.g.getCTM();
      if (!lc || !pc) return [0, 0];
      const m = lc.inverse().multiply(pc);
      return [m.a * local[0] + m.c * local[1] + m.e, m.b * local[0] + m.d * local[1] + m.f];
    }
    /** attach a prop group to a part (e.g. hand). o: {at:[x,y], rot, s, behind} */
    hold(partName, propG, o = {}) {
      const p = this.parts[partName];
      const g = el('g', { transform: `translate(${(o.at || [0, 0]).join(',')}) rotate(${o.rot || 0}) scale(${o.s || 1})` }, o.behind ? p.back : p.front);
      g.appendChild(propG); (this.held ||= []).push({ g, part: partName, o }); return g;
    }
    /** let go of everything held by a part (or all) */
    drop(partName) { (this.held || []).filter(h => !partName || h.part === partName).forEach(h => h.g.remove()); this.held = (this.held || []).filter(h => partName && h.part !== partName); }
    _cumAngle(name) { let a = 0, q = this.parts[name]; while (q) { a += q.dir * q.angle; q = q.parent ? this.parts[q.parent] : null; } return a; }
    _upright() {
      (this.held || []).forEach(h => {
        if (h.o.upright == null) return;
        const rot = h.o.upright - this._cumAngle(h.part);
        h.g.setAttribute('transform', `translate(${(h.o.at || [0, 0]).join(',')}) rotate(${rot.toFixed(2)}) scale(${h.o.s || 1})`);
      });
    }
    _solveIK(side) {
      const spec = this.ik[side]; if (!spec) return;
      const names = this.chains[side]; if (!names) return;
      const [uN, lN, endLocal] = names; const U = this.parts[uN], L = this.parts[lN];
      const parentName = U.parent; const layer = this.g.parentNode; if (!layer || !layer.getCTM()) return;
      const Pm = parentName ? this.parts[parentName].g.getCTM() : this.g.getCTM(); if (!Pm) return;
      const toLocal = layer.getCTM().inverse().multiply(Pm).inverse();
      const T = spec.target, tx = toLocal.a * T[0] + toLocal.c * T[1] + toLocal.e, ty = toLocal.b * T[0] + toLocal.d * T[1] + toLocal.f;
      const S = U.pivot, L1 = Math.hypot(L.pivot[0], L.pivot[1]), end = spec.o.end || endLocal, L2 = Math.hypot(end[0], end[1]);
      const dx = tx - S[0], dy = ty - S[1]; const D = M.clamp(Math.hypot(dx, dy), Math.abs(L1 - L2) + 1e-3, (L1 + L2) * .9995);
      const base = Math.atan2(dx, dy);
      const beta = Math.acos(M.clamp((L1 * L1 + D * D - L2 * L2) / (2 * L1 * D), -1, 1));
      const gam = Math.acos(M.clamp((L1 * L1 + L2 * L2 - D * D) / (2 * L1 * L2), -1, 1));
      const bend = spec.o.bend ?? (side.startsWith('leg') ? -1 : 1);
      const delta = Math.atan2(end[0], end[1]);
      // our angle convention: positive = forward = toward +x in the part's parent frame (dir -1 parts)
      const a1 = bend > 0 ? base - beta : base + beta;
      const a2 = (bend > 0 ? (Math.PI - gam) : -(Math.PI - gam)) - delta;
      this.base[uN] = M.deg(a1); this.base[lN] = M.deg(a2);
      U.angle = this.base[uN]; this._apply(U); L.angle = this.base[lN]; this._apply(L);
    }
    blinkAt(t) {
      const per = this.opt.blinkEvery ?? 3.4; let c = 1;
      const k0 = Math.floor(t / per);
      for (let k = k0 - 1; k <= k0 + 1; k++) {
        const bt = k * per + M.rand(k, this.seed) * per * .6;
        const d = Math.abs(t - bt); if (d < .11) c = Math.min(c, M.ss(d / .11) * .9 + .1);
      }
      return c;
    }
    /** called every frame (auto when built inside a shot): idle life, IK, eyes, rods */
    update(t) {
      const b = this.base, idle = this.idle, sd = this.seed;
      const breathe = Math.sin(t * 1.9 + sd) * .9 * idle;
      const sway = M.noise(t * .45, sd) * 1.6 * idle;
      for (const n of this.order) {
        const p = this.parts[n]; let a = b[n] || 0;
        if (n === 'torso') a += breathe * .5 + sway * .6;
        else if (n === 'head') a += M.noise(t * .37, sd + 5) * 1.6 * idle - breathe * .3;
        else if (/^upper|^lower/.test(n)) a += M.noise(t * .6, sd + n.length * 7) * 1.4 * idle;
        else if (n.startsWith('tail')) a += Math.sin(t * 2.2 + sd) * 6 * idle;
        p.angle = a; this.final[n] = a;
        const so = b['off_' + n]; p.off = so || [0, 0];
        this._apply(p);
      }
      this._place(Math.sin(t * 1.9 + sd) * .5 * idle * this.s, M.noise(t * .3, sd + 9) * .7 * idle);
      for (const side in this.ik) this._solveIK(side);
      for (const side in this.ik) { this.final[this.chains[side][0]] = this.base[this.chains[side][0]]; this.final[this.chains[side][1]] = this.base[this.chains[side][1]]; }
      this.ik = {};
      // face
      if (this.eyes) {
        const open = M.clamp((b.eye ?? 1) * (this.opt.blink === false ? 1 : this.blinkAt(t)), .06, 1);
        const look = b.look || [0, 0];
        this.eyes.forEach(E => {
          E.g.setAttribute('transform', `translate(${E.c[0]},${E.c[1]}) scale(1,${open.toFixed(3)}) translate(${-E.c[0]},${-E.c[1]})`);
          if (E.iris) E.iris.setAttribute('transform', `translate(${(look[0] * 2.2).toFixed(2)},${(look[1] * 1.3).toFixed(2)})`);
        });
        this.final.eye = open;
      }
      if (this.mouth) {
        const m = M.clamp(b.mouth ?? 0);
        this.mouth.open.setAttribute('transform', `translate(${this.mouth.c[0]},${this.mouth.c[1]}) scale(1,${m.toFixed(3)}) translate(${-this.mouth.c[0]},${-this.mouth.c[1]})`);
        this.mouth.open.setAttribute('opacity', m > .05 ? 1 : 0);
      }
      if (this.brows && b.brow != null) this.brows.forEach(B => B.setAttribute('transform', `rotate(${(b.brow * -9).toFixed(2)} ${B._c})`));
      if (this.onUpdate) this.onUpdate(t, b);
      this._upright();
      this._rods();
      this.followers.forEach(f => f(t));
    }
    _rods() {
      if (this.shadowMode || !this.rodSpecs.length || this.opt.rods === false) return;
      const layer = this.g.parentNode; if (!layer) return;
      if (!this.rodG) { this.rodG = el('g', { class: 'pk-rods', 'pointer-events': 'none' }); layer.insertBefore(this.rodG, this.g.nextSibling); this.rodEls = []; }
      const bottom = this.opt.rodBottom ?? 1700;
      this.rodSpecs.forEach((r, i) => {
        let R = this.rodEls[i];
        if (!R) {
          const gid = uid('pk-rodg'); const gr = el('linearGradient', { id: gid, gradientUnits: 'userSpaceOnUse' }, this.rodG);
          el('stop', { offset: 0, 'stop-color': '#f6e3b8', 'stop-opacity': .75 }, gr); el('stop', { offset: .55, 'stop-color': '#f6e3b8', 'stop-opacity': .45 }, gr); el('stop', { offset: 1, 'stop-color': '#f6e3b8', 'stop-opacity': 0 }, gr);
          R = this.rodEls[i] = { gr, glow: el('line', { stroke: '#ffe7b0', 'stroke-width': 4.5, opacity: .1, 'stroke-linecap': 'round' }, this.rodG), ln: el('line', { stroke: `url(#${gid})`, 'stroke-width': r.w ?? 1.5, 'stroke-linecap': 'round' }, this.rodG) };
        }
        const a = this.point(r.part, r.at || [0, 0]); const lean = (r.lean ?? 0) * Math.sign(this.facing || 1);
        const b2 = [a[0] + (bottom - a[1]) * lean, bottom];
        [R.glow, R.ln].forEach(l => { l.setAttribute('x1', a[0]); l.setAttribute('y1', a[1]); l.setAttribute('x2', b2[0]); l.setAttribute('y2', b2[1]); });
        R.gr.setAttribute('x1', a[0]); R.gr.setAttribute('y1', a[1]); R.gr.setAttribute('x2', b2[0]); R.gr.setAttribute('y2', b2[1]);
        const vis = this.g.getAttribute('display') === 'none' ? 0 : (r.opacity ?? 1) * (this.rodOpacity ?? 1);
        this.rodG.setAttribute('opacity', vis);
      });
    }
    /** a blurred silhouette twin that copies this puppet every frame. o: {layer, dx, dy, sx, sy, skew, opacity, blur, color} (sx/sy multiply the source scale) */
    shadow(o = {}) {
      const twin = this.builder(Object.assign({}, this.opt, { shadow: true, noTick: true, blur: o.blur ?? 7, opacity: 1, shadowColor: o.color, halo: false, rods: false, lower: this.state.lower }));
      (o.layer || this.g.parentNode).insertBefore(twin.g, o.layer ? null : this.g);
      const self = this;
      this.followers.push(function () {
        for (const n of self.order) { const p = twin.parts[n]; if (!p) continue; p.angle = self.final[n] ?? self.base[n] ?? 0; p.off = self.parts[n].off; twin._apply(p); }
        for (const k in self.variants) if (self.state[k]) twin._setVariant(k, self.state[k]);
        const sx = o.sx ?? 1.4, sy = o.sy ?? 1.4, X = o.x != null ? (typeof o.x === 'function' ? o.x(self) : o.x) : self.x + (o.dx || 0), Y = o.y != null ? (typeof o.y === 'function' ? o.y(self) : o.y) : self.y + (o.dy || 0);
        twin.g.setAttribute('transform', `translate(${X},${Y}) rotate(${o.rot || 0}) skewX(${typeof o.skew === 'function' ? o.skew(self) : (o.skew || 0)}) scale(${self.s * sx * self.facing},${self.s * sy})`);
        twin.g.setAttribute('opacity', typeof o.opacity === 'function' ? o.opacity() : (o.opacity ?? .55) * (twin.visible ?? 1));
      });
      return twin;
    }
  }
  let _seedCounter = 1;

  // ---------------------------------------------------------------- shared pieces
  const SK = { f: PAL.skin, m: PAL.skin };
  function arm(P, side, shoulder, c, host) {
    const behind = side === 'B';
    const U = P.part('upper' + side, 'torso', shoulder, { dir: -1, host: behind ? null : undefined, behind });
    const skin = c.skin, skinDk = c.skinDk;
    const sh = behind ? skinDk : skin;
    P.circ(U.body, 0, 0, 10.2, sh);
    P.path(U.body, 'M-9,0 C-10,20 -8.4,40 -6.6,58 L6.6,58 C8.4,40 10,20 9,0 Z', sh);
    if (c.sleeve) { P.path(U.body, 'M-10.6,-5 Q0,-13.5 10.6,-5 L9.8,15 Q0,18.5 -9.8,15 Z', behind ? c.sleeveDk || c.sleeve : c.sleeve); P.dots(U.body, 'M-9,14.6 Q0,17.5 9,14.6', PAL.goldLt, 3.4, .75); }
    if (c.armlet !== false) { P.path(U.body, 'M-8.7,22 L8.7,22 L8.4,26.5 L-8.4,26.5 Z', PAL.gold, { lw: 1 }); P.path(U.body, 'M-2.6,22 L0,17.5 L2.6,22 Z', PAL.gold, { lw: .9 }); P.circ(U.body, 0, 20.8, 1, PAL.red, { stroke: false }); }
    P.pin(U.front, 0, 0, 2.4);
    const L = P.part('lower' + side, 'upper' + side, [0, 58], { dir: -1 });
    P.circ(L.body, 0, 0, 7, sh);
    P.path(L.body, 'M-6.6,0 C-6.6,18 -5.6,36 -4.7,54 L4.7,54 C5.6,36 6.6,18 6.6,0 Z', sh);
    if (c.bangles) { const cols = c.bangleColors || [PAL.red, PAL.gold, PAL.green, PAL.gold]; cols.forEach((bc, i) => P.path(L.body, `M-5.6,${40 + i * 3.2} L5.6,${40 + i * 3.2} L5.4,${42.6 + i * 3.2} L-5.4,${42.6 + i * 3.2} Z`, bc, { lw: .7 })); }
    else P.path(L.body, 'M-5.3,46 L5.3,46 L5.1,50 L-5.1,50 Z', PAL.gold, { lw: .8 });
    P.pin(L.front, 0, 0, 2);
    const H = P.part('hand' + side, 'lower' + side, [0, 54], { dir: -1 });
    const hs = c.hand || skin;
    const grips = {
      open: g => { P.path(g, 'M-5,-1 C-6.6,6 -6.6,12 -5,17 Q-3,22.5 1,22.4 Q5.2,21.6 5.6,16 L5.2,1 Z', behind ? skinDk : hs); P.path(g, 'M4.6,3 C9.4,6 10.2,10.4 8.1,13.4 Q6,12.6 5,9.4 Z', behind ? skinDk : hs, { lw: 1.1 }); P.line(g, 'M-2,12.5 L-2.2,20.5 M1.2,12.5 L1.3,21.6', PAL.ink, .7); },
      hold: g => { P.path(g, 'M-5.6,-1 C-7.2,5 -7.2,13 -4.2,17.2 Q0,19.4 4.6,16.4 C7.2,12 7.2,4 5.6,-1 Z', behind ? skinDk : hs); P.line(g, 'M-5.4,7 Q0,8.4 5.6,7 M-5.2,11.4 Q0,12.8 5.4,11.4', PAL.ink, .7); P.path(g, 'M5.4,3.6 Q9.4,7.6 4.6,11.4', 'none', { lw: 1 }); },
      bless: g => { P.path(g, 'M-6,0 C-7,6 -7,10 -6.4,13 L-6.8,23 Q-5.2,25.4 -3.6,23 L-3.1,15 L-1.6,25.6 Q0,27.6 1.6,25.6 L2.1,15 L3.6,24.4 Q5.2,26 6.3,23.4 L6.2,13 C9.2,9.4 11.2,6.2 10.2,3.4 Q8.4,2 6.2,4.2 L6,0 Z', behind ? skinDk : hs); P.circ(g, 0, 8, 2, PAL.red, { stroke: false, opacity: .8 }); P.line(g, 'M-3,13 Q0,15 3.6,13', PAL.ink, .6); },
      point: g => { P.path(g, 'M-5.6,-1 C-7.2,5 -7.2,12 -4.2,15.6 Q0,17.4 4.6,15 C7.2,11 7.2,4 5.6,-1 Z', behind ? skinDk : hs); P.path(g, 'M-1.6,13 L-1.4,27 Q0,29 1.4,27 L1.8,13 Z', behind ? skinDk : hs, { lw: 1 }); P.line(g, 'M-5.4,7 Q0,8.4 5.6,7', PAL.ink, .7); },
      flat: g => { P.path(g, 'M-3.2,0 L-3.8,24 Q0,27.4 3.6,23.6 L3.2,0 Z', behind ? skinDk : hs); P.line(g, 'M-.2,6 L-.2,22', PAL.ink, .6); },
      fist: g => { P.path(g, 'M-5.6,-1 C-7.4,5 -7,12 -3.6,14.6 Q1,16.2 5,13.2 C7.2,9 7,3 5.6,-1 Z', behind ? skinDk : hs); P.line(g, 'M-5.4,7 Q0,8.4 5.6,7', PAL.ink, .7); },
    };
    for (const k in grips) grips[k](P.variant('grip' + side, k, H.body));
    P._setVariant('grip' + side, 'open');
    return { U, L, H };
  }
  function eye(P, parent, cx, cy, w, o = {}) {
    const g = el('g', {}, parent);
    const hw = w / 2, h = o.h ?? w * .36;
    const almond = `M${cx - hw},${cy} Q${cx},${cy - h * 1.25} ${cx + hw},${cy - h * .1} Q${cx},${cy + h * .8} ${cx - hw},${cy}Z`;
    let iris = null;
    if (!P.shadowMode) {
      const cid = uid('pk-eye'); const cp = el('clipPath', { id: cid }, g); el('path', { d: almond }, cp);
      el('path', { d: almond, fill: o.sclera || '#fff6e4' }, g);
      iris = el('g', { 'clip-path': `url(#${cid})` }, g);
      const ig = el('g', {}, iris);
      el('circle', { cx: cx + hw * .18, cy: cy - h * .2, r: h * .95, fill: o.iris || '#1b120d' }, ig);
      if (o.ring) el('circle', { cx: cx + hw * .18, cy: cy - h * .2, r: h * .95, fill: 'none', stroke: o.ring, 'stroke-width': .9 }, ig);
      el('circle', { cx: cx + hw * .32, cy: cy - h * .5, r: h * .25, fill: '#fff', opacity: .85 }, ig);
      iris = ig;
      el('path', { d: `M${cx - hw - .6},${cy + .2} Q${cx},${cy - h * 1.36} ${cx + hw + .6},${cy - h * .16}`, fill: 'none', stroke: PAL.ink, 'stroke-width': o.lid ?? 1.7, 'stroke-linecap': 'round' }, g);
      el('path', { d: `M${cx - hw - .4},${cy + .1} L${cx - hw - (o.wing ?? 3.6)},${cy - 1.4}`, fill: 'none', stroke: PAL.ink, 'stroke-width': 1.3, 'stroke-linecap': 'round' }, g);
      el('path', { d: `M${cx - hw + 1},${cy + .3} Q${cx},${cy + h * .95} ${cx + hw - .4},${cy - h * .05}`, fill: 'none', stroke: PAL.ink, 'stroke-width': .7, opacity: .7 }, g);
    }
    (P.eyes ||= []).push({ g, c: [cx, cy - h * .2], iris });
    return g;
  }
  function earDisc(P, parent, x, y, r, o = {}) {
    P.circ(parent, x, y, r, PAL.gold, { lw: 1 });
    P.circ(parent, x, y, r * .66, o.inner || PAL.red, { lw: .8 });
    P.circ(parent, x, y, r * .27, PAL.goldLt, { lw: .6 });
    P.dots(parent, `M${x - r * .83},${y} A${r * .83},${r * .83} 0 1,1 ${x + r * .83},${y} A${r * .83},${r * .83} 0 1,1 ${x - r * .83},${y}`, PAL.cream, 2.6, .5);
    if (o.drop) { P.path(parent, `M${x - 2.6},${y + r + 3.8} Q${x},${y + r - .4} ${x + 2.6},${y + r + 3.8} L${x + 3.2},${y + r + 7.2} L${x - 3.2},${y + r + 7.2} Z`, PAL.gold, { lw: .8 }); P.dots(parent, `M${x - 2.6},${y + r + 9} L${x + 2.6},${y + r + 9}`, PAL.pearl, 2.6, .9); }
  }

  // ---------------------------------------------------------------- human
  /**
   * PK.human(opt): opt = {
   *   gender:'f'|'m', skin, skinDk, hair, lower:'stand'|'kneel'|'sit',
   *   saree, sareeDk, border, blouse, pattern:true  (women)
   *   dhoti, dhotiDk, sash, stole, stoleDk          (men)
   *   head:'ghoonghat'|'bun'|'mukut'|'jata'|'turban'|'hair', tiara, plume, beard:'sage'|'short', moustache:'curl'|'thin', tilak:'dot'|'tripundra'|'vaishnav'
   *   garland, jewels:true, eye:{iris, sclera, ring}, scale, facing, halo, rods, idle, seed }
   */
  function human(opt = {}) {
    const P = new Puppet(Object.assign({ kind: 'human' }, opt));
    P.builder = human;
    const f = (opt.gender || 'f') === 'f';
    const c = {
      skin: opt.skin || PAL.skin, skinDk: opt.skinDk || shade(opt.skin || PAL.skin, -.16), hair: opt.hair || PAL.hair,
      cloth: opt.saree || opt.dhoti || (f ? PAL.pink : '#e9dcc0'), clothDk: opt.sareeDk || opt.dhotiDk || shade(opt.saree || opt.dhoti || (f ? PAL.pink : '#e9dcc0'), -.22),
      border: opt.border || PAL.gold, blouse: opt.blouse || '#e2b33a', sash: opt.sash || PAL.red, stole: opt.stole, stoleDk: opt.stoleDk,
    };
    c.sleeve = f ? c.blouse : opt.sleeve; c.sleeveDk = shade(c.blouse, -.2); c.bangles = f || opt.bangles;
    const lw = P.lw;
    P.floorOffsets = { stand: 148, kneel: 56, sit: 44 };

    // ---- legs (men: visible; women: hidden under the skirt, feet only) ----
    if (!f) {
      for (const side of ['B', 'F']) {
        const x = side === 'F' ? 5 : -5, dk = side === 'B';
        const T = P.part('thigh' + side, null, [x, 2], { dir: -1, behind: dk });
        const skin = dk ? c.skinDk : c.skin, cloth = dk ? c.clothDk : c.cloth;
        const S = P.part('shin' + side, 'thigh' + side, [0, 70], { dir: -1, behind: true });
        P.circ(S.body, 0, 0, 8, skin);
        P.path(S.body, 'M-6.4,0 C-11.4,18 -9.4,42 -4.4,66 L4.2,66 C6,42 7.4,18 6.6,0 Z', skin);
        P.path(S.body, 'M-5,59.5 L4.9,59.5 L4.6,63.4 L-4.8,63.4 Z', PAL.gold, { lw: .8 }); P.dots(S.body, 'M-4.4,61.5 L4.4,61.5', PAL.cream, 2.4, .55);
        const Ft = P.part('foot' + side, 'shin' + side, [0, 66], { dir: -1 });
        P.path(Ft.body, 'M-6,-2 C-8.4,4 -7.4,8.6 -3.4,9.4 L22,9.4 C25.4,8.6 25.4,5.4 22.4,4 C14.4,2 8.4,-2 4.4,-5.6 Z', skin);
        P.line(Ft.body, 'M17,5 L17.4,9 M20,5 L20.3,9', PAL.ink, .6);
        // dhoti over the thigh
        P.path(T.body, 'M-13,-6 L13.5,-6 C14.4,20 13.6,44 12.4,66 Q0,72 -12.6,67 C-13.6,44 -14,20 -13,-6 Z', cloth);
        P.line(T.body, 'M-6,6 Q-3,34 -7,62 M4,10 Q8,36 5,64', shade(cloth, -.3), .8, { opacity: .7 });
        P.line(T.body, 'M-12.4,63.5 Q0,69 12.4,62.5', c.border, 2.4); P.dots(T.body, 'M-11,59 Q0,64 11,58.4', PAL.cream, 3.2, .7);
        P.pin(T.front, 0, 0, 2.6); P.pin(S.front, 0, 0, 2);
      }
      // pelvis + kachha pleats + sash
      P.path(P.rootBody, 'M-21,-8 L23,-8 L22.4,14 Q0,21 -22.4,14 Z', c.cloth);
      P.line(P.rootBody, 'M-21,-5 L23,-5', c.border, 2.2);
      const front = el('g', {}, P.rootFront); P._pelvisFront = front;
      P.path(front, 'M12,-4 L20.4,-4 L29,58 L20.6,63 L11,38 Z', c.clothDk); P.line(front, 'M16,0 L24.6,59', c.border, 1.6); P.dots(front, 'M14.6,6 L22,58', PAL.cream, 3.6, .6);
      if (opt.sash !== false) { P.path(front, 'M17.4,-2 L25,-2 L27,44 L19.6,47 Z', c.sash); P.line(front, 'M19.4,40.6 L26.6,38.4', c.border, 2); P.line(front, 'M19.8,47 L19.6,51 M22.2,46 L22.2,50 M24.6,45 L24.8,49', c.border, .8); }
      // seated / kneeling mounds (legs hidden)
      const kn = P.variant('lower', 'kneel', P.rootFront);
      P.path(kn, 'M-22,-6 C-32,6 -42,28 -44,56 L82,56 C84,42 76,28 58,20 C42,12 30,4 23,-6 Z', c.cloth);
      P.line(kn, 'M-10,10 Q24,22 66,28 M-30,34 Q10,40 50,46', shade(c.cloth, -.3), .9, { opacity: .7 });
      P.line(kn, 'M-44,51 L82,51', c.border, 3); P.dots(kn, 'M-42,47 L80,47', PAL.cream, 4, .7);
      P.path(kn, 'M-46,42 Q-58,44 -60,54 L-44,56 Z', c.skinDk);
      const st = P.variant('lower', 'sit', P.rootFront);
      P.path(st, 'M-23,-6 C-44,8 -62,28 -66,44 L74,44 C72,26 52,8 25,-6 Z', c.cloth);
      P.line(st, 'M-50,30 Q4,18 62,30', shade(c.cloth, -.3), 1, { opacity: .8 });
      P.path(st, 'M26,22 Q42,16 52,26 L50,31 L30,32 Z', c.skin); P.line(st, 'M46,24 L47,30', PAL.ink, .6);
      P.line(st, 'M-66,40 L74,40', c.border, 3); P.dots(st, 'M-63,36.6 L71,36.6', PAL.cream, 4, .7);
      P.variant('lower', 'stand', P.rootFront);
      P._setVariant('lower', 'stand');
    } else {
      // feet peeking under the hem (parts so they can step)
      for (const side of ['B', 'F']) {
        const x = side === 'F' ? 16 : -4;
        const Ft = P.part('foot' + side, null, [x, 144], { dir: -1, behind: side === 'B' });
        P.path(Ft.body, 'M-6,-4 C-8,1 -7,4 -3,4.4 L18,4.6 C21,4 21,1.4 18.6,.4 C12,-1.4 7,-4 3,-7 Z', side === 'B' ? c.skinDk : c.skin);
        P.line(Ft.body, 'M13,1 L13.2,4.2', PAL.ink, .5); P.dots(Ft.body, 'M-5,-2.4 L2,-3.4', PAL.goldLt, 2.2, .7);
      }
      const skirtFill = opt.pattern ? P.F_dots(PAL.goldLt, c.cloth) : c.cloth;
      const sd = P.variant('lower', 'stand', P.rootBody);
      P.path(sd, 'M-22,-6 C-26,30 -34,90 -41,146 L46,146 C41,96 32,40 24,-6 Z', skirtFill);
      P.path(sd, 'M16,34 L32,146 L8,146 C10,110 12,70 16,34 Z', c.clothDk);
      P.line(sd, 'M13,60 L15,146 M19.6,56 L23.4,146 M25,60 L29,146', shade(c.cloth, -.38), .8, { opacity: .8 });
      P.line(sd, 'M-38,128 C-10,131 20,131 44,128', c.border, 1.4);
      P.path(sd, 'M-40.6,134 C-10,137 20,137 45.4,134 L46,146 L-41,146 Z', c.border, { lw: 1.1 });
      P.dots(sd, 'M-39,140 C-10,142.6 20,142.6 44,140', PAL.red, 4, .9);
      P.dots(sd, 'M-37,124 C-10,126.4 20,126.4 42,124', PAL.goldLt, 6, .9);
      const kn = P.variant('lower', 'kneel', P.rootBody);
      P.path(kn, 'M-22,-6 C-34,8 -44,30 -46,56 L86,56 C88,40 78,26 60,18 C44,10 30,4 24,-6 Z', skirtFill);
      P.path(kn, 'M62,22 L96,56 L64,56 Z', c.clothDk);
      P.line(kn, 'M8,10 Q40,20 72,30 M-30,30 Q0,38 44,44', shade(c.cloth, -.35), .9, { opacity: .75 });
      P.path(kn, 'M-46,46 C0,48 50,48 96,46 L96,56 L-46,56 Z', c.border, { lw: 1 }); P.dots(kn, 'M-43,51 L93,51', PAL.red, 4, .9);
      P.path(kn, 'M-47,40 Q-59,42 -61,52 L-45,54 Z', c.skinDk); P.dots(kn, 'M-55,44 L-58,50', PAL.goldLt, 2.4, .6);
      const st = P.variant('lower', 'sit', P.rootBody);
      P.path(st, 'M-24,-6 C-46,10 -62,30 -66,44 L76,44 C72,26 52,8 26,-6 Z', skirtFill);
      P.line(st, 'M-50,28 Q4,16 62,28', shade(c.cloth, -.35), 1, { opacity: .8 });
      P.path(st, 'M-66,34 C-10,36 30,36 76,34 L76,44 L-66,44 Z', c.border, { lw: 1 }); P.dots(st, 'M-63,39 L73,39', PAL.red, 4, .9);
      P.path(st, 'M28,22 Q44,16 54,26 L52,31 L32,32 Z', c.skin);
      P._setVariant('lower', 'stand');
      P.onLower = v => {
        for (const s of ['F', 'B']) P.parts['foot' + s].g.setAttribute('display', v === 'stand' ? 'inline' : 'none');
        if (P._drape) { P._drape.long.setAttribute('display', v === 'stand' ? 'inline' : 'none'); P._drape.short.setAttribute('display', v === 'stand' ? 'none' : 'inline'); }
      };
    }

    // ---- torso ----
    const Tq = P.part('torso', null, [0, -4], { dir: 1 });
    const tb = Tq.body, tback = Tq.back;
    if (f) {
      // saree tail hanging behind the back (part of the back layer so it hides behind the body)
      const dl = el('g', {}, tback), ds = el('g', { display: 'none' }, tback);
      P.path(dl, 'M-12,-98 C-32,-92 -40,-62 -40,-24 C-40,14 -44,50 -50,92 L-28,96 C-26,52 -23,12 -19,-30 Z', c.cloth);
      P.line(dl, 'M-38,-60 C-40,-20 -42,30 -48,90', c.border, 2.6);
      P.path(ds, 'M-12,-98 C-32,-92 -40,-62 -40,-30 C-40,-6 -42,20 -46,46 L-26,48 C-24,20 -22,-6 -19,-30 Z', c.cloth);
      P.line(ds, 'M-38,-60 C-40,-26 -41,10 -44,44', c.border, 2.6);
      P._drape = { long: dl, short: ds };
      P.path(tb, 'M-20,2 C-22,-16 -23,-34 -22,-48 L24,-48 C23,-34 21,-16 21,2 Z', c.skin);
      P.line(tb, 'M17,-20 Q19,-17 18.4,-14', PAL.ink, .7, { opacity: .8 });
      P.path(tb, 'M-22,-47 C-23,-64 -22,-82 -19.4,-94 Q-4,-102.4 14,-98.4 C22.4,-90 30.4,-72 29.4,-60 C28.6,-53 25.6,-48.6 24,-47 Z', c.blouse);
      P.line(tb, 'M4,-64 Q16,-58 27,-58', shade(c.blouse, -.35), .8, { opacity: .8 });
      P.dots(tb, 'M-21,-50 L23.6,-50', PAL.cream, 3.6, .7);
      // pallu across the chest
      P.path(tb, 'M25,3 L9,3 C-1,-30 -12,-70 -22,-93 L-9,-101 C1,-74 14,-36 25,3 Z', c.cloth);
      P.line(tb, 'M24.4,2 C13.6,-36 .6,-74 -9.6,-100', c.border, 3.2); P.dots(tb, 'M20.4,1 C10,-36 -2.6,-72 -13,-97', PAL.red, 3.8, .75);
      P.line(tb, 'M14,-8 C6,-36 -4,-66 -14,-90', shade(c.cloth, -.3), .7, { opacity: .7 });
      // waist belt
      P.path(tb, 'M-21,-2.6 L22,-2.6 L22.4,2.6 L-21.4,2.6 Z', PAL.gold, { lw: .9 }); P.dots(tb, 'M-20,0 L21,0', PAL.red, 3.4, .8);
      // jewels
      P.line(tb, 'M1,-97.4 Q11,-91 18.4,-97', PAL.gold, 3.4); P.dots(tb, 'M2,-96.6 Q11,-90.6 17.6,-96.4', PAL.red, 2.8, .7);
      P.line(tb, 'M3,-96 Q13,-74 26,-68', PAL.gold, 1.5); P.circ(tb, 25.4, -66.4, 2.8, PAL.gold, { lw: .8 }); P.circ(tb, 25.4, -66.4, 1.2, PAL.red, { stroke: false });
      if (opt.garland) { const pts = 11; for (let i = 0; i < pts; i++) { const u = i / (pts - 1); const x = M.mix(-6, 27, u) + Math.sin(u * 3.1) * 6, y = M.mix(-97, -8, u); P.circ(tb, x, y, 3.3, i % 2 ? PAL.orange : PAL.saffron, { lw: .8 }); } }
    } else {
      const stole = c.stole;
      if (stole) { P.path(tback, 'M-12,-98 C-30,-90 -36,-64 -36,-36 C-36,-12 -38,10 -42,36 L-26,38 C-24,10 -22,-14 -19,-36 Z', c.stoleDk || shade(stole, -.15)); P.line(tback, 'M-34,-56 C-36,-24 -38,8 -40,34', c.border, 2.4); }
      P.path(tb, 'M-20,2 C-22.4,-30 -24.4,-70 -20.4,-94 Q-2,-104.4 16,-98.4 C26.4,-86 30.4,-66 27.4,-50 C25.4,-30 22.4,-12 21,2 Z', c.skin);
      P.line(tb, 'M8,-70 Q21,-65 27,-57', PAL.ink, .9, { opacity: .85 }); P.line(tb, 'M17,-34 Q21.6,-24 19.6,-12', PAL.ink, .8, { opacity: .7 }); P.line(tb, 'M17.2,-18 Q19.4,-16 18.8,-13.6', PAL.ink, .7);
      if (opt.janeu !== false) P.line(tb, 'M-14,-96 C-2,-60 10,-28 21,-1', PAL.cream, 1.4);
      if (opt.strap) { P.path(tb, 'M-18,-94 L-8,-98 L22,-6 L14,-2 Z', opt.strap); P.dots(tb, 'M-11,-94 L17,-6', PAL.goldLt, 4, .6); }
      if (stole) { P.path(tb, 'M24,0 L8,2 C-2,-30 -12,-70 -22,-93 L-9,-101 C1,-74 14,-36 24,0 Z', stole); P.line(tb, 'M23.4,-1 C13,-36 .6,-74 -9.6,-100', c.border, 3); P.dots(tb, 'M19.8,-1.6 C9.6,-36 -2.6,-72 -13,-97', PAL.cream, 3.8, .7); }
      P.path(tb, 'M-21,-3 L22,-3 L22.4,3 L-21.4,3 Z', PAL.gold, { lw: .9 }); P.dots(tb, 'M-20,0 L21,0', PAL.red, 3.4, .8);
      if (opt.jewels !== false) {
        P.dots(tb, 'M1,-96 Q13,-84 22.6,-92', PAL.pearl, 2.6, 1.1);
        P.line(tb, 'M2,-95 Q15,-70 26.6,-64', PAL.gold, 1.6); P.circ(tb, 26.2, -62.4, 3, PAL.gold, { lw: .8 }); P.circ(tb, 26.2, -62.4, 1.3, PAL.red, { stroke: false });
      }
      if (opt.garland) { const pts = 11; for (let i = 0; i < pts; i++) { const u = i / (pts - 1); const x = M.mix(-6, 27, u) + Math.sin(u * 3.1) * 6, y = M.mix(-97, -8, u); P.circ(tb, x, y, 3.3, i % 2 ? PAL.orange : PAL.saffron, { lw: .8 }); } }
    }
    P.pin(Tq.front, 0, 0, 2.6);

    // ---- arms (back arm hidden behind the whole body via host=null) ----
    arm(P, 'B', [-6, -92], c, null);
    // head comes before the front arm so a raised hand passes in front of the face
    const Hd = P.part('head', 'torso', [4, -100], { dir: 1 });
    buildHead(P, Hd, f, c, opt);
    arm(P, 'F', [8, -92], c);
    P.pin(P.parts.head.front, 0, -2, 2.2);

    P.chains = { F: ['upperF', 'lowerF', [0, 54 + 14]], B: ['upperB', 'lowerB', [0, 54 + 14]] };
    if (!f) { P.chains.legF = ['thighF', 'shinF', [0, 66]]; P.chains.legB = ['thighB', 'shinB', [0, 66]]; }
    P.rods([{ part: 'handF', at: [0, 12], lean: .16 }, { part: 'torso', at: [-16, -66], lean: -.1 }]);
    P.pose({ upperF: 4, lowerF: 6, upperB: -3, lowerB: 4 });
    const origVariant = P._setVariant.bind(P);
    P._setVariant = (k, v) => { origVariant(k, v); if (k === 'lower') { if (!f) for (const s of ['F', 'B']) for (const pn of ['thigh', 'shin', 'foot']) { const pp = P.parts[pn + s]; pp && pp.g.setAttribute('display', v === 'stand' ? 'inline' : 'none'); } if (P._pelvisFront) P._pelvisFront.setAttribute('display', v === 'stand' ? 'inline' : 'none'); P.onLower && P.onLower(v); } };
    if (opt.lower) P.pose({ lower: opt.lower });
    if (opt.props) opt.props(P);
    registerPuppet(P);
    return P;
  }

  function buildHead(P, Hd, f, c, opt) {
    const hb = Hd.body, hback = Hd.back, hf = Hd.front;
    const skin = c.skin, hair = c.hair;
    // neck
    P.path(hback, 'M-8,8 L-7.4,-18 L8.6,-18 L10.6,8 Z', skin);
    const headStyle = opt.head || (f ? 'ghoonghat' : 'hair');
    // hair / bun behind
    if (f) {
      if (headStyle !== 'ghoonghat') { P.circ(hback, -25, -34, 11, hair); P.dots(hback, 'M-36.4,-34 A11.4,11.4 0 1,1 -13.6,-34 A11.4,11.4 0 1,1 -36.4,-34', PAL.white, 3, 1.2); }
      if (opt.braid) { P.path(hback, 'M-20,-24 C-26,0 -24,40 -22,90 L-14,90 C-15,40 -16,0 -12,-20 Z', hair); P.dots(hback, 'M-18,-14 L-18,86', '#3a2a22', 5, 1.5); P.circ(hback, -18, 94, 3, PAL.red); }
    } else if (headStyle !== 'jata' && opt.longHair !== false) {
      P.path(hback, 'M-14,-60 C-28,-50 -31,-20 -29,10 C-28,30 -24,46 -20,58 L-6,58 C-10,40 -12,20 -10,-14 Z', hair);
    }
    if (headStyle === 'jata') { P.path(hback, 'M-14,-58 C-30,-46 -32,-16 -30,12 C-29,26 -26,36 -22,44 L-10,42 C-12,26 -12,8 -10,-14 Z', opt.hair || '#6f665e'); }
    // face
    const face = f
      ? 'M-12,-16 C-24,-24 -26,-52 -12,-62 C-2,-68 14,-66 19,-54 C21,-50 21,-46 20,-43 L27,-31 Q28.4,-28 23,-27.6 Q24.2,-25.4 23.6,-24 L21.6,-22.8 Q23.4,-21.6 22,-19.8 C22,-16 19,-13 14,-12.6 C8,-12 2,-14 -2,-16 Z'
      : 'M-12,-15 C-26,-24 -27,-54 -12,-64 C0,-70 16,-66 20,-54 C21.4,-50 21.6,-47 21,-46 L29.4,-32 Q30,-28.4 24,-28.4 Q25,-26 24.6,-25.4 L22.6,-24 Q24.4,-22.6 23,-20.6 C24,-16 21,-11 15,-10.6 C8,-10 2,-13 -2,-15 Z';
    P.path(hb, face, skin);
    if (!f) P.line(hb, 'M12,-14 Q16,-18 20,-17', PAL.ink, .6, { opacity: .5 });
    P.line(hb, f ? 'M22.4,-29.6 Q24,-28.8 24.6,-30.4' : 'M24,-30 Q26,-29 27,-30.8', PAL.ink, .8);
    // lips
    const lipC = f ? '#b5332c' : shade(skin, -.3);
    P.path(hb, f ? 'M20.4,-22.8 Q23.6,-25.2 24,-23.6 Q23.4,-22.6 23.6,-21.8 Q22.6,-19.8 20.4,-22 Z' : 'M21.4,-24.6 Q24.6,-26.4 24.8,-25 Q24,-23.8 24,-22.8 Q23,-21 21.4,-23 Z', lipC, { lw: .6 });
    if (!P.shadowMode) {
      const mo = el('g', { opacity: 0 }, hb); el('ellipse', { cx: f ? 22.2 : 23, cy: f ? -22.4 : -23.8, rx: 1.4, ry: 1.9, fill: '#3a0f0c' }, mo);
      P.mouth = { open: mo, c: [f ? 22.2 : 23, f ? -22.4 : -23.8] };
    }
    // eye + brow
    const eo = Object.assign({}, opt.eye || {});
    eye(P, hb, f ? 11 : 12, f ? -40 : -41, f ? 12.4 : 11.6, Object.assign({ lid: f ? 1.8 : 2 }, eo));
    if (!P.shadowMode) {
      const br = el('path', { d: f ? 'M3.6,-46 Q11,-50.6 19.2,-46.6 Q20.8,-45 20.4,-43.4' : 'M3.6,-47.4 Q12,-52.6 20.8,-47.6 Q21.6,-46.6 21.4,-45.4', fill: 'none', stroke: PAL.ink, 'stroke-width': f ? 1.8 : 2.4, 'stroke-linecap': 'round' }, hb);
      br._c = f ? '11 -48' : '12 -49'; P.brows = [br];
    }
    // hair front / hairline
    if (headStyle !== 'jata' || f) {
      if (f) {
        P.path(hb, 'M18.4,-55 C14,-66 -4,-70 -16,-62 C-26,-54 -27,-34 -20,-20 L-12,-17 C-16,-28 -14,-38 -8,-44 C0,-50 10,-52 18.4,-55 Z', hair);
        P.line(hb, 'M14,-60 C4,-66 -10,-64 -18,-54', '#3b3a3a', .8, { opacity: .7 });
        P.line(hb, 'M17.6,-56.4 C12,-62 4,-65 -4,-66', '#c8281f', 1.6);
      } else {
        P.path(hb, 'M20,-54 C12,-64 -6,-66 -16,-58 C-24,-50 -25,-34 -20,-22 L-12,-18 C-15,-28 -13,-40 -6,-46 C2,-52 12,-53 20,-54 Z', hair);
        P.path(hb, 'M-4,-30 C-3,-24 -1,-20 2,-18 L0,-30 Z', hair, { lw: .7 });
      }
    }
    // moustache / beard
    if (!f && opt.beard === 'sage') {
      const bc = opt.beardColor || '#ece6da';
      P.path(hb, 'M24,-22 C27,-12 25,6 15,24 C9,32 -1,30 -5,18 C-7,6 -5,-8 -1,-14 C7,-12 15,-12 21,-17 Z', bc);
      P.line(hb, 'M16,-10 Q18,4 10,20 M8,-10 Q8,6 2,20 M2,-12 Q0,2 -2,14', '#b3aa9a', .7);
      P.path(hb, 'M24,-27.4 C18,-28 12,-25 9,-19 C12,-21 16,-23 23.4,-24 Z', bc);
    } else if (!f && opt.moustache) {
      const mc = opt.moustacheColor || hair;
      if (opt.moustache === 'curl') P.path(hb, 'M24.4,-27.6 C19,-28 15,-26 12.6,-22 C10.6,-18.4 6.4,-18 4.6,-21 C7.8,-20 10,-22 11.6,-25.4 C14.6,-29.6 19.6,-30.2 24.6,-29 Z', mc, { lw: .8 });
      else P.path(hb, 'M24.4,-27.6 C20,-28 16,-26.4 13,-23.4 C17,-25.6 20.4,-26.4 24.2,-26 Z', mc, { lw: .6 });
      if (opt.beard === 'short') P.path(hb, 'M22,-19 C22,-12 18,-8 12,-8 C4,-8 -2,-12 -4,-16 C2,-13 8,-11.6 14,-12 C18,-12.4 20,-15 22,-19 Z', mc, { lw: .7 });
    }
    // tilak / bindi
    if (f) { P.circ(hb, 19.4, -48.6, 1.7, '#c4261d', { stroke: false }); }
    if (opt.tilak === 'tripundra') P.line(hb, 'M8,-52.6 L19.6,-52 M8,-55 L19,-54.6 M8.6,-57.4 L18.4,-57', PAL.white, 1.1);
    if (opt.tilak === 'vaishnav') { P.line(hb, 'M19.4,-58 L19.6,-48', PAL.white, 2); P.line(hb, 'M19.5,-57 L19.6,-49', '#c4261d', .8); }
    if (opt.tilak === 'dot') P.circ(hb, 19.8, -49, 1.6, '#c4261d', { stroke: false });
    // ear jewellery
    if (f) {
      earDisc(P, hb, -3, -31, 6.4, { drop: true });
      P.circ(hb, 22.6, -27, 4.2, 'none', { strokeColor: PAL.gold, lw: 1.2 }); P.circ(hb, 22.6, -22.8, 1.1, PAL.pearl, { stroke: false });
      P.dots(hb, 'M19,-30 Q8,-35 -1,-38.6', PAL.goldLt, 2.4, .55);
    } else earDisc(P, hb, -3, -32, opt.head === 'jata' ? 5 : 6.6, { inner: opt.earInner || PAL.red });
    // head wear
    if (headStyle === 'ghoonghat') {
      P.path(hf, 'M20.4,-56 C18,-70 0,-77 -16,-71 C-33,-63 -37,-40 -35,-18 C-34,-4 -30,10 -26,24 L-12,24 C-17,8 -19.6,-6 -20,-20 C-22,-34 -18,-48 -6,-56 C4,-61 14,-60 20.4,-56 Z', c.cloth);
      P.line(hf, 'M20.4,-56 C14,-60 4,-61 -6,-56 C-18,-48 -22,-34 -20,-20 C-19.6,-6 -17,8 -12,24', c.border, 3.4);
      P.dots(hf, 'M18,-59.4 C12,-63.6 2,-64.6 -8,-59.4 C-20,-51 -24.6,-36 -23.6,-20 C-23,-6 -20.6,8 -16.4,22', PAL.red, 3.8, .8);
      P.line(hf, 'M-2,-70 C-20,-66 -28,-46 -28,-24', shade(c.cloth, -.3), .8, { opacity: .7 });
      P.dots(hf, 'M14,-58 Q6,-65 -4,-66', PAL.goldLt, 2.4, .6);
      P.path(hf, 'M14.4,-58.4 L16.4,-52.6 L12.4,-52.6 Z', PAL.gold, { lw: .7 }); P.circ(hf, 14.4, -51.4, 1.4, PAL.red, { stroke: false });
    }
    if (opt.tiara) { P.path(hf, 'M-2,-66 L0,-75 L4.6,-69.4 L8.6,-78 L12.6,-69.4 L17,-74.4 L17.6,-63 C10,-66 4,-66.6 -2,-66 Z', PAL.gold, { lw: .9 }); P.dots(hf, 'M0,-67.4 L16.4,-65.6', PAL.red, 3.4, .8); }
    if (headStyle === 'mukut') {
      const cx = opt.crownX ?? 1, base = -58, gold = PAL.gold;
      if (opt.plume !== false) {
        const pc = opt.plumeColor || '#c8352a';
        P.path(hf, `M${cx - 12},${base - 10} C${cx - 26},${base - 22} ${cx - 38},${base - 26} ${cx - 48},${base - 22} C${cx - 38},${base - 16} ${cx - 26},${base - 12} ${cx - 14},${base - 6} Z`, pc);
        P.path(hf, `M${cx - 12},${base - 14} C${cx - 22},${base - 30} ${cx - 30},${base - 40} ${cx - 40},${base - 42} C${cx - 34},${base - 32} ${cx - 24},${base - 20} ${cx - 14},${base - 10} Z`, shade(pc, .15));
        P.dots(hf, `M${cx - 16},${base - 10} C${cx - 26},${base - 18} ${cx - 36},${base - 21} ${cx - 44},${base - 21}`, PAL.goldLt, 3, .6);
      }
      P.path(hf, `M${cx - 18},${base + 2} L${cx + 21},${base + 2} L${cx + 20},${base - 7} L${cx - 17},${base - 7} Z`, gold);
      P.dots(hf, `M${cx - 15},${base - 2.4} L${cx + 18},${base - 2.4}`, PAL.red, 4, 1.1);
      const tiers = opt.tiers ?? 4;
      for (let i = 0; i < tiers; i++) {
        const w0 = 33 - i * 5.6, w1 = w0 - 4.4, yb = base - 7 - i * 9.4, yt = yb - 9.4;
        P.path(hf, `M${cx - w0 / 2},${yb} L${cx + w0 / 2},${yb} L${cx + w1 / 2},${yt} L${cx - w1 / 2},${yt} Z`, i % 2 ? PAL.goldLt : gold, { lw: 1.1 });
        P.dots(hf, `M${cx - w0 / 2 + 2.4},${yb - 4.7} L${cx + w0 / 2 - 2.4},${yb - 4.7}`, i % 2 ? PAL.red : PAL.cream, 3.4, .7);
      }
      const ytop = base - 7 - tiers * 9.4;
      P.path(hf, `M${cx - 3.6},${ytop} L${cx},${ytop - 15} L${cx + 3.6},${ytop} Z`, gold, { lw: 1 });
      P.circ(hf, cx, ytop - 16.4, 2.4, PAL.goldLt, { lw: .8 });
      P.path(hf, `M${cx - 18},${base + 2} C${cx - 24},${base + 10} ${cx - 22},${base + 18} ${cx - 14},${base + 22} L${cx - 10},${base + 6} Z`, gold, { lw: .9 });
    }
    if (headStyle === 'turban') {
      const tc = opt.turbanColor || PAL.saffron;
      P.path(hf, 'M-19,-54 C-24,-70 -12,-81 4,-81 C19,-81 27,-70 22,-52 C10,-58 -6,-58 -19,-54 Z', tc);
      P.line(hf, 'M-18,-62 Q2,-70 23,-60 M-16,-70 Q4,-77 21,-69', shade(tc, -.3), 1.1);
      P.circ(hf, 18, -64, 2.6, PAL.gold, { lw: .8 }); P.path(hf, 'M18,-66 C14,-80 6,-88 -2,-92 C6,-84 12,-76 16,-64 Z', PAL.white, { lw: .8 });
    }
    if (headStyle === 'jata') {
      const hc = opt.hair || '#6f665e';
      P.path(hf, 'M-16,-58 C-14,-66 -6,-68 2,-68 C10,-68 18,-64 20,-55 C10,-58 -4,-58 -16,-58 Z', hc);
      P.path(hf, 'M-9,-64 C-12,-82 -6,-95 3,-95 C12,-95 17,-82 13,-64 Z', hc);
      P.line(hf, 'M-9,-72 Q2,-76 14,-72 M-8,-80 Q2,-84 14,-80 M-6,-88 Q3,-91 12,-88', shade(hc, -.35), 1);
      P.dots(hf, 'M-10,-66 Q2,-70 14,-66', '#7a2f1e', 3.2, 1.3);
    }
    if (headStyle === 'hair' && !f) {
      P.path(hf, 'M20,-54 C12,-64 -6,-67 -16,-59 C-12,-66 4,-71 14,-66 C18,-63 20,-58 20,-54 Z', hair);
    }
    return Hd;
  }

  // ---------------------------------------------------------------- serpent (segmented cobra)
  /** PK.serpent(opt): {color, colorDk, belly, hood:'#d4572e', n:34, segLen:13, width:14, scale, facing}
   *  each frame: s.body(points) with a centreline (tail -> head) in local units, or use s.shape(name, t, params) */
  function serpent(opt = {}) {
    const P = new Puppet(Object.assign({ kind: 'serpent', halo: opt.halo ?? true }, opt));
    P.builder = serpent;
    const n = opt.n ?? 40, segLen = opt.segLen ?? 13, W0 = opt.width ?? 22;
    const col = opt.color || '#4a524a', colDk = opt.colorDk || '#353b35', hoodIn = opt.hood || '#d4572e';
    const bodyG = el('g', {}, P.rootBody); const segs = [];
    for (let i = 0; i < n; i++) {
      const g = el('g', {}, bodyG); const u = i / (n - 1); const w = W0 * (0.32 + 0.68 * Math.pow(Math.min(1, u * 1.6), .6)) * (u > .92 ? 1 - (u - .92) * 3 : 1);
      P.path(g, `M${-segLen * .62},${-w / 2} Q0,${-w / 2 - 1.6} ${segLen * .62},${-w / 2} L${segLen * .62},${w / 2} Q0,${w / 2 + 1.6} ${-segLen * .62},${w / 2} Z`, i % 2 ? col : colDk, { lw: 1.2 });
      P.path(g, `M${-segLen * .55},${w * .18} L${segLen * .55},${w * .18} L${segLen * .55},${w / 2 - .4} L${-segLen * .55},${w / 2 - .4} Z`, opt.belly || '#8c8a6e', { stroke: false, opacity: .75 });
      if (i % 2 === 0) P.dots(g, `M${-segLen * .4},${-w * .12} L${segLen * .4},${-w * .12}`, PAL.cream, 4.4, .7, { opacity: .7 });
      segs.push({ g, w });
    }
    // head + hood (seen from the front, like the reference)
    const head = el('g', {}, P.rootFront); const hoodG = el('g', {}, head);
    P.path(hoodG, 'M0,-34 C14,-34 24,-22 24,-6 C24,8 16,18 9,24 L-9,24 C-16,18 -24,8 -24,-6 C-24,-22 -14,-34 0,-34 Z', col);
    P.path(hoodG, 'M0,-26 C9,-26 15,-18 15,-6 C15,6 10,14 6,20 L-6,20 C-10,14 -15,6 -15,-6 C-15,-18 -9,-26 0,-26 Z', hoodIn, { lw: 1 });
    for (let k = 0; k < 5; k++) P.line(hoodG, `M-10,${-14 + k * 7} Q0,${-10 + k * 7} 10,${-14 + k * 7}`, PAL.cream, 1.1, { opacity: .85 });
    P.dots(hoodG, 'M-19,-8 C-19,-22 -10,-30 0,-30 C10,-30 19,-22 19,-8', PAL.cream, 3.6, .8);
    const skull = el('g', {}, head);
    P.path(skull, 'M0,-46 C8,-46 12,-40 11,-33 C10,-28 5,-25 0,-25 C-5,-25 -10,-28 -11,-33 C-12,-40 -8,-46 0,-46 Z', colDk);
    P.circ(skull, -5, -37, 2, '#f1c64c', { lw: .7 }); P.circ(skull, 5, -37, 2, '#f1c64c', { lw: .7 });
    P.circ(skull, -5, -37, .8, PAL.ink, { stroke: false }); P.circ(skull, 5, -37, .8, PAL.ink, { stroke: false });
    const tongue = P.line(skull, 'M0,-25 L0,-18 L-2,-15 M0,-18 L2,-15', '#c8281f', 1.1);
    P.serpentParts = { segs, head, hoodG, tongue, segLen };
    /** centreline: array of [x,y] points (tail->head), any count; resampled to n segments */
    P.body = function (pts, o = {}) {
      const res = resample(pts, n + 1);
      for (let i = 0; i < n; i++) {
        const a = res[i], b = res[i + 1]; const ang = M.deg(Math.atan2(b[1] - a[1], b[0] - a[0]));
        const sx = M.clamp(Math.hypot(b[0] - a[0], b[1] - a[1]) * 1.32 / (segLen * 1.24), .25, 3);
        segs[i].g.setAttribute('transform', `translate(${((a[0] + b[0]) / 2).toFixed(2)},${((a[1] + b[1]) / 2).toFixed(2)}) rotate(${ang.toFixed(2)}) scale(${sx.toFixed(3)},1)`);
      }
      const h = res[n], hp = res[n - 2]; const tang = M.deg(Math.atan2(h[0] - hp[0], -(h[1] - hp[1])));
      const tilt = M.clamp(tang * .35, -35, 35) + (o.tilt || 0);
      head.setAttribute('transform', `translate(${h[0].toFixed(2)},${(h[1] - 20).toFixed(2)}) rotate(${tilt.toFixed(2)}) scale(${o.headScale || 1})`);
      hoodG.setAttribute('transform', `scale(${M.mix(.35, 1, o.hood ?? 1).toFixed(3)},1)`);
      if (tongue) tongue.setAttribute('opacity', o.tongue ?? 0);
      head.setAttribute('display', o.hideHead ? 'none' : 'inline');
    };
    P.rods([]);
    registerPuppet(P);
    return P;
  }
  /** ready-made serpent centrelines (local units; floor at y=0, x grows toward the head) */
  serpent.coiled = function (t, o = {}) {
    // a stacked coil on the ground (like a pile of rope), neck rising in an S to height h, swaying
    const pts = [], turns = o.turns ?? 2.6, R = o.r ?? 58, h = o.h ?? 150, step = o.step ?? 17, sway = (o.sway ?? 1);
    const coilN = 90;
    for (let i = 0; i <= coilN; i++) { const u = i / coilN, a = Math.PI + u * turns * Math.PI * 2; const r = R * (1 - u * .42); pts.push([Math.cos(a) * r, Math.sin(a) * r * .3 - u * turns * step - 4]); }
    const last = pts[pts.length - 1];
    for (let i = 1; i <= 30; i++) { const u = i / 30; pts.push([last[0] + Math.sin(u * Math.PI * 1.25) * 26 * (1 - u * .5) + sway * Math.sin(t * 1.3) * 12 * u * u + (o.lean || 0) * u * u, last[1] - u * h]); }
    return pts;
  };
  serpent.slither = function (t, o = {}) {
    // travels along +x on the floor; head raised a little at the end
    const pts = [], len = o.len ?? 420, A = o.amp ?? 14, k = o.waves ?? 2.2, sp = o.speed ?? 3;
    for (let i = 0; i <= 40; i++) { const u = i / 40; pts.push([u * len, Math.sin(u * k * Math.PI * 2 - t * sp) * A * (0.3 + u * .7) - Math.pow(Math.max(0, u - .82) / .18, 2) * (o.lift ?? 40)]); }
    return pts;
  };
  serpent.rise = function (t, o = {}) {
    // S-curve standing up from the floor (strike pose when o.strike = 0..1)
    const pts = [], h = o.h ?? 190, s = o.strike ?? 0;
    for (let i = 0; i <= 40; i++) { const u = i / 40; const x = -120 + u * 140 + Math.sin(u * Math.PI * 2.2 + t * 1.2) * 18 * (1 - u) + s * u * u * 80; const y = -Math.pow(u, 1.6) * h * (1 - s * .25); pts.push([x, y]); }
    return pts;
  };
  function resample(pts, n) {
    const d = [0]; for (let i = 1; i < pts.length; i++) d.push(d[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const L = d[d.length - 1], out = []; let j = 0;
    for (let i = 0; i < n; i++) { const s = L * i / (n - 1); while (j < d.length - 2 && d[j + 1] < s) j++; const u = (s - d[j]) / ((d[j + 1] - d[j]) || 1); out.push([M.mix(pts[j][0], pts[j + 1][0], u), M.mix(pts[j][1], pts[j + 1][1], u)]); }
    return out;
  }

  // ---------------------------------------------------------------- beast (buffalo / cow / horse)
  /** PK.beast(opt): {kind:'buffalo'|'cow'|'horse', color, colorDk, cloth, clothBorder, scale, facing}. Hip/root at body centre; floor at +118. */
  function beast(opt = {}) {
    const P = new Puppet(Object.assign({ kind: 'beast' }, opt));
    P.builder = beast;
    const kind = opt.kind || 'buffalo';
    const col = opt.color || (kind === 'buffalo' ? '#2f3437' : kind === 'cow' ? '#efe6d2' : '#7a4a2a');
    const dk = opt.colorDk || shade(col, kind === 'cow' ? -.15 : -.25);
    P.floorOffsets = { stand: 118 };
    const legs = [['HB', -46, true], ['FB', 44, true], ['HF', -54, false], ['FF', 52, false]];
    for (const [nm, x, back] of legs) {
      const T = P.part('thigh' + nm, null, [x, 4], { dir: -1, behind: back });
      const c = back ? dk : col;
      P.path(T.body, 'M-17,-14 C-19,14 -14,36 -9,54 L9,54 C14,36 18,14 16,-14 Z', c);
      const S = P.part('shin' + nm, 'thigh' + nm, [0, 54], { dir: -1 });
      P.circ(S.body, 0, 0, 9, c);
      P.path(S.body, 'M-8,0 C-8.4,18 -7,36 -6.4,50 L6.4,50 C7,36 8.4,18 8,0 Z', c);
      P.path(S.body, 'M-7.4,50 L7.4,50 L8.6,60 L-8.2,60 Z', '#1a1512', { lw: 1 });
      if (!back) P.line(S.body, 'M-6,44 L6,44', PAL.gold, 2.2);
      P.pin(T.front, 0, 0, 2.4); P.pin(S.front, 0, 0, 2);
    }
    // tail
    const Tl = P.part('tail', null, [-70, -10], { dir: -1, behind: true });
    P.path(Tl.body, 'M-2,0 C-4,24 -3,48 -1,70 L2,70 C3,48 3,24 2,0 Z', col, { lw: 1.2 });
    P.path(Tl.body, 'M-1,66 C-6,74 -6,82 0,88 C5,82 6,74 2,66 Z', '#1a1512', { lw: 1 });
    // body
    P.path(P.rootBody, 'M-76,-30 C-86,-6 -80,26 -60,38 C-20,50 22,50 56,38 C78,28 86,-4 76,-34 C62,-58 22,-60 0,-58 C-32,-58 -66,-52 -76,-30 Z', col);
    P.line(P.rootBody, 'M-50,26 Q0,40 48,26', dk, 1.2, { opacity: .7 });
    if (opt.cloth !== false) {
      const cl = opt.cloth || PAL.red, cb = opt.clothBorder || PAL.gold;
      P.path(P.rootBody, 'M-40,-48 C-10,-52 20,-52 40,-48 L46,8 C20,14 -20,14 -46,8 Z', cl);
      P.line(P.rootBody, 'M-46,6 C-20,12 20,12 46,6', cb, 3.4); P.dots(P.rootBody, 'M-42,1 C-20,6 20,6 42,1', PAL.cream, 4, .8);
      P.circ(P.rootBody, 0, -22, 9, 'none', { strokeColor: cb, lw: 1.4 }); P.dots(P.rootBody, 'M-6,-22 A6,6 0 1,1 6,-22 A6,6 0 1,1 -6,-22', PAL.cream, 3, .8);
      for (let i = -3; i <= 3; i++) P.path(P.rootBody, `M${i * 12},10 L${i * 12 + 3},10 L${i * 12 + 1.5},18 Z`, cb, { lw: .6 });
    }
    // neck + head
    const N = P.part('head', null, [62, -24], { dir: 1 });
    P.path(N.back, 'M-10,-20 C10,-30 26,-20 30,0 L16,22 C4,24 -8,16 -12,6 Z', col);
    const hb = N.body;
    if (kind === 'horse') {
      P.path(hb, 'M14,-20 C26,-36 42,-38 50,-30 L70,8 C72,16 64,20 58,16 L34,2 C24,0 16,-6 14,-20 Z', col);
      P.path(hb, 'M12,-22 C18,-40 30,-46 40,-42 L30,-28 Z', '#1a1512', { lw: 1 });
      P.path(hb, 'M40,-34 L44,-46 L48,-34 Z', col, { lw: 1 });
    } else {
      P.path(hb, 'M4,-22 C20,-34 42,-30 54,-14 C64,0 68,18 64,30 C60,40 46,42 38,34 C26,22 10,6 4,-22 Z', col);
      P.path(hb, 'M50,24 C56,20 64,22 64,30 C62,38 52,40 46,34 Z', shade(col, kind === 'cow' ? -.15 : .18), { lw: 1 });
      P.circ(hb, 56, 31, 1.4, PAL.ink, { stroke: false });
      P.path(hb, 'M14,-12 C4,-8 -6,-10 -10,-16 C-4,-22 6,-20 14,-12 Z', dk, { lw: 1 });
    }
    if (kind === 'buffalo') {
      P.path(hb, 'M22,-26 C6,-44 -22,-50 -40,-38 C-46,-34 -46,-26 -40,-22 C-36,-30 -24,-34 -12,-32 C0,-30 10,-24 18,-18 Z', '#d8cfb8', { lw: 1.3 });
      P.line(hb, 'M8,-30 L4,-24 M-4,-34 L-7,-28 M-16,-36 L-18,-30', '#9a917c', 1);
    } else if (kind === 'cow') {
      P.path(hb, 'M26,-24 C22,-36 24,-44 30,-50 C30,-42 30,-32 32,-24 Z', '#e8dcc0', { lw: 1 });
      P.dots(hb, 'M20,0 Q36,8 50,4', PAL.red, 4, 1.2);
    }
    eye(P, hb, kind === 'horse' ? 42 : 32, kind === 'horse' ? -22 : -10, 9, { h: 2.8, wing: 1.2, lid: 1.4 });
    if (opt.bells !== false) { P.line(N.body, 'M8,12 Q20,30 32,22', PAL.gold, 2.4); P.circ(N.body, 20, 27, 4.2, PAL.gold, { lw: .8 }); }
    P.chains = { legFF: ['thighFF', 'shinFF', [0, 60]], legHF: ['thighHF', 'shinHF', [0, 60]] };
    P.rods([{ part: 'head', at: [20, -10], lean: .12 }, { part: null, at: [-40, -20], lean: -.12 }].filter(r => r.part));
    /** walk cycle: phase in turns; stride in degrees */
    P.walk = function (phase, stride = 16) {
      const s = a => Math.sin((phase + a) * Math.PI * 2);
      P.pose({ thighFF: s(0) * stride, shinFF: -Math.max(0, s(.25)) * stride * 1.1, thighHB: s(0) * stride, shinHB: -Math.max(0, s(.25)) * stride,
        thighFB: s(.5) * stride, shinFB: -Math.max(0, s(.75)) * stride * 1.1, thighHF: s(.5) * stride, shinHF: -Math.max(0, s(.75)) * stride, head: s(.1) * 3 });
    };
    registerPuppet(P);
    return P;
  }

  // ---------------------------------------------------------------- human walk helper
  /** man walk pose at phase (turns). Use with x moving at ~ stride*1.6 units per turn * scale */
  function walkPose(phase, o = {}) {
    const st = o.stride ?? 20, s = a => Math.sin((phase + a) * Math.PI * 2);
    return {
      thighF: s(0) * st, shinF: -Math.max(0, s(-.2)) * st * 1.3, footF: Math.max(0, -s(0)) * 10,
      thighB: s(.5) * st, shinB: -Math.max(0, s(.3)) * st * 1.3, footB: Math.max(0, -s(.5)) * 10,
      upperF: (o.armF ?? s(.5) * st * .5), lowerF: o.lowerF ?? 10, upperB: (o.armB ?? s(0) * st * .5), lowerB: o.lowerB ?? 8,
      torso: o.torso ?? 3, off_footF: o.gender === 'f' ? [s(0) * 8, 0] : undefined, off_footB: o.gender === 'f' ? [s(.5) * 8, 0] : undefined,
    };
  }
  /** vertical bob for a walk (px in puppet units) */
  walkPose.bob = phase => -Math.abs(Math.cos(phase * Math.PI * 2)) * 2.4;

  // ---------------------------------------------------------------- poses
  const POSES = {
    stand: { torso: 0, head: 0, upperF: 4, lowerF: 6, handF: 0, upperB: -3, lowerB: 4, handB: 0, thighF: 2, shinF: 0, thighB: -2, shinB: 0, lower: 'stand' },
    namaste: { upperF: 18, lowerF: 118, handF: 30, gripF: 'flat', upperB: 14, lowerB: 120, handB: 30, gripB: 'flat' },
    bless: { upperF: 30, lowerF: 112, handF: -10, gripF: 'bless' },
    point: { upperF: 70, lowerF: 14, handF: 4, gripF: 'point' },
    offer: { upperF: 40, lowerF: 60, handF: -20, gripF: 'open', upperB: 30, lowerB: 64, handB: -20 },
    kneel: { lower: 'kneel', torso: 4, upperF: 30, lowerF: 30, upperB: 20, lowerB: 30 },
    sit: { lower: 'sit', torso: 0, upperF: 16, lowerF: 50, handF: 10, upperB: 8, lowerB: 54, handB: 8 },
    grieve: { torso: 18, head: 24, upperF: 30, lowerF: 120, handF: 40, gripF: 'flat', eye: .25, brow: 1 },
    look_up: { head: -22, look: [.6, -1] },
    hold_high: { upperF: 150, lowerF: 10, gripF: 'hold' },
  };

  // ---------------------------------------------------------------- hand props (grip point at 0,0, pointing along +y like the hand)
  const props = {
    taper(lit = true) { const g = el('g'); el('path', { d: 'M-1,-4 L1,-4 L1.2,22 L-1.2,22 Z', fill: '#f2e2bc', stroke: PAL.ink, 'stroke-width': .6 }, g); if (lit) { const f = el('g', { transform: 'translate(0,22) rotate(180) scale(.42)' }, g); el('use', { href: '#pk-flameShape' }, f); g._flame = f; } return g; },
    diya(lit = true) { const g = el('g'); el('path', { d: 'M-15,0 Q-13,10 0,11 Q12,10 17,0 L11,-2 Q9,2 0,3 Q-9,2 -15,0Z', fill: 'url(#pk-clay)', stroke: PAL.ink, 'stroke-width': 1.1 }, g); if (lit) { const f = el('g', { transform: 'translate(13,-1) scale(.5)' }, g); el('use', { href: '#pk-flameShape' }, f); g._flame = f; } return g; },
    noose() { const g = el('g'); el('ellipse', { cx: 0, cy: 34, rx: 22, ry: 26, fill: 'none', stroke: '#c79a3c', 'stroke-width': 4.2 }, g); el('ellipse', { cx: 0, cy: 34, rx: 22, ry: 26, fill: 'none', stroke: '#7a5a1c', 'stroke-width': 4.2, 'stroke-dasharray': '1.2 3.2' }, g); el('path', { d: 'M0,0 L0,10', stroke: '#c79a3c', 'stroke-width': 4 }, g); el('path', { d: 'M-2,58 L0,74 L2,58', fill: PAL.red, stroke: PAL.ink, 'stroke-width': .7 }, g); return g; },
    mace() { const g = el('g'); el('path', { d: 'M-2.4,-40 L2.4,-40 L2.4,40 L-2.4,40 Z', fill: 'url(#pk-brass)', stroke: PAL.ink, 'stroke-width': 1 }, g); el('ellipse', { cx: 0, cy: -54, rx: 15, ry: 17, fill: 'url(#pk-brass)', stroke: PAL.ink, 'stroke-width': 1.2 }, g); el('path', { d: 'M-15,-54 L15,-54 M0,-71 L0,-37', stroke: '#8c6118', 'stroke-width': 1.2 }, g); el('path', { d: 'M-2,-71 L0,-80 L2,-71 Z', fill: PAL.gold, stroke: PAL.ink, 'stroke-width': .8 }, g); return g; },
    lotus() { const g = el('g'); el('path', { d: 'M0,0 L0,14', stroke: PAL.greenDk, 'stroke-width': 1.6 }, g); [-34, -12, 12, 34].forEach(a => el('path', { d: 'M0,0 C-5,-8 -4,-18 0,-22 C4,-18 5,-8 0,0Z', transform: `rotate(${a})`, fill: '#f2a3bf', stroke: PAL.ink, 'stroke-width': .8 }, g)); return g; },
    bow() { const g = el('g'); el('path', { d: 'M0,-70 C22,-40 22,40 0,70', fill: 'none', stroke: '#8a5a2a', 'stroke-width': 4 }, g); el('path', { d: 'M0,-70 L0,70', stroke: PAL.cream, 'stroke-width': .8 }, g); return g; },
    kalash() { const g = el('g'); el('path', { d: 'M-10,0 C-18,6 -18,22 -8,28 L8,28 C18,22 18,6 10,0 Z', fill: 'url(#pk-brass)', stroke: PAL.ink, 'stroke-width': 1 }, g); el('path', { d: 'M-6,0 L-7,-5 L7,-5 L6,0Z', fill: PAL.gold, stroke: PAL.ink, 'stroke-width': .8 }, g); return g; },
  };

  // ---------------------------------------------------------------- utils
  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const f = c => Math.round(M.clamp(amt < 0 ? c * (1 + amt) : c + (255 - c) * amt, 0, 255));
    return '#' + [f(r), f(g), f(b)].map(v => v.toString(16).padStart(2, '0')).join('');
  }
  function registerPuppet(P) {
    const F = G.PK.activeFilm;
    if (F && !P.opt.noTick) F.tickNow((lt) => P.update(lt));
  }
  Puppet.prototype.F_dots = function (fg, bg) { const F = G.PK.activeFilm; return F ? F.dots(fg, bg, 10, .9) : bg; };
  /** add the puppet's group to a layer (keeps rods & shadows beside it) */
  Puppet.prototype.addTo = function (layer) { layer.appendChild(this.g); return this; };

  // presets: ready characters (override any option)
  const presets = {
    bride: o => human(Object.assign({ gender: 'f', saree: '#c94f8a', sareeDk: '#9a2d63', blouse: '#e2b33a', head: 'ghoonghat', tiara: true, garland: true }, o)),
    queen: o => human(Object.assign({ gender: 'f', saree: '#2f8d7c', sareeDk: '#1e6457', blouse: '#e2b33a', head: 'ghoonghat', tiara: true }, o)),
    village_woman: o => human(Object.assign({ gender: 'f', saree: '#3a8f84', sareeDk: '#23655c', blouse: '#e6b94a', head: 'bun', braid: true }, o)),
    girl: o => human(Object.assign({ gender: 'f', saree: '#e58a2e', sareeDk: '#b8641a', blouse: '#3a8f84', head: 'bun', braid: true, scale: .72 }, o)),
    king: o => human(Object.assign({ gender: 'm', dhoti: '#e9dcc0', sash: '#9b2a2a', head: 'mukut', moustache: 'curl', stole: '#2f7c3c' }, o)),
    prince: o => human(Object.assign({ gender: 'm', dhoti: '#f1e7cf', sash: '#9b2a2a', head: 'mukut', tiers: 4, plume: true }, o)),
    sage: o => human(Object.assign({ gender: 'm', dhoti: '#f0e9da', dhotiDk: '#cfc6b2', sash: false, head: 'jata', beard: 'sage', tilak: 'tripundra', stole: '#d77a2a', jewels: false, skin: '#c99a63' }, o)),
    yama: o => human(Object.assign({ gender: 'm', skin: PAL.yama, skinDk: PAL.yamaDk, dhoti: '#7a1e22', dhotiDk: '#561417', sash: '#2a1a10', head: 'mukut', tiers: 5, moustache: 'curl', strap: '#1f2a28', eye: { iris: '#5a0f0c', ring: '#c8281f', sclera: '#f3e6c4' }, janeu: false }, o)),
    blue_god: o => human(Object.assign({ gender: 'm', skin: PAL.blueSkin, skinDk: PAL.blueSkinDk, dhoti: '#f0b53a', dhotiDk: '#c58a1e', sash: '#9b2a2a', head: 'mukut', tiers: 4, plumeColor: '#2e8a6a', stole: '#c94f8a', tilak: 'vaishnav' }, o)),
    villager: o => human(Object.assign({ gender: 'm', dhoti: '#efe6d2', head: 'turban', turbanColor: '#e0892e', moustache: 'thin', jewels: false, stole: '#9b2a2a' }, o)),
  };

  Object.assign(G.PK, { Puppet, human, serpent, beast, walkPose, POSES, props, presets, shade });
})(window);
