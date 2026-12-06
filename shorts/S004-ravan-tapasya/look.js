/* Shorts look: 1080x1920, picture edge to edge (no painted border - user, 2026-12-04), series tag top left. */
const { el, M } = PK;

const { C, S, FX, cast, props, POSES, beasts, shape, line, dots, circle, g, figure } = PH;
PH.FORMATS.short = { width: 1080, height: 1920, win: [0, 0, 1080, 1920], cap: { size: 60, y: .76 } };
/** soft shade behind tag and captions, then the tag: call LAST in a shot's build */
/** light: true on pale backgrounds (second tag line turns dark brown) */
function overlay(sh, F, part, light) {
  const L = sh.layer(0), id = PK.uid('shade');
  const gr = el('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, F.defs);
  for (const [o, a] of [[0, 0], [.55, .6], [1, .75]]) el('stop', { offset: o, 'stop-color': '#000', 'stop-opacity': a }, gr);
  el('rect', { x: 0, y: 1260, width: 1080, height: 660, fill: `url(#${id})` }, L);
  const font = "'Poppins','Avenir Next',sans-serif";
  // small, no box behind it: the tag must not pull the eye (user, 2026-12-04)
  const T = g(L, { style: 'filter:drop-shadow(0 0 2px rgba(0,0,0,.9)) drop-shadow(0 1px 4px rgba(0,0,0,.6))', opacity: .85 });
  el('text', { x: 48, y: 160, 'font-family': font, 'font-weight': 600, 'font-size': 27, 'letter-spacing': '.18em', fill: '#fff6e4', text: 'VALMIKI RAMAYANA' }, T);
  // second line stays plain: no shadow or outline (user, 2026-12-04)
  el('text', { x: 48, y: 194, 'font-family': font, 'font-weight': 400, 'font-size': 20, 'letter-spacing': '.14em', fill: light ? '#3a2410' : '#fff6e4', opacity: .9, text: 'RAVAN KI KATHA · PART ' + part }, L);
}
