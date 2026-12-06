#!/usr/bin/env node
/* Quick stills: node still.cjs scene.html out_dir t1 t2 ...  (seconds; append f for frames, e.g. 120f)
   Writes PNGs + contact.png, prints page errors. Use it to check poses before a full render. */
const path = require('path'), fs = require('fs'), { execSync } = require('child_process');
function pw() { try { return require('playwright'); } catch (e) { return require(path.join(execSync('npm root -g').toString().trim(), 'playwright')); } }
(async () => {
  const [scene, out, ...times] = process.argv.slice(2);
  if (!scene || !out) { console.error('usage: still.cjs scene.html out_dir 0 2.5 120f ...'); process.exit(2); }
  fs.mkdirSync(out, { recursive: true });
  const { chromium } = pw();
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const p = await b.newPage({ viewport: { width: 720, height: 1280 } });
  await p.addInitScript(() => { window.__PK_RENDER = true; });
  let errs = 0; p.on('pageerror', e => { errs++; console.log('PAGE ERROR:', e.message); }); p.on('console', m => { if (m.type() === 'error') console.log('console:', m.text()); });
  await p.goto('file://' + path.resolve(scene) + '?still=1');
  await p.waitForFunction(() => window.film && window.showFrame, null, { timeout: 20000 });
  const film = await p.evaluate(() => window.film);
  await p.setViewportSize({ width: film.width, height: film.height });
  const files = [];
  for (const tt of (times.length ? times : ['0'])) {
    const n = tt.endsWith('f') ? parseInt(tt) : Math.round(parseFloat(tt) * film.fps);
    await p.evaluate(async n => { await window.showFrame(n); }, n);
    const f = path.join(out, `still_${String(n).padStart(5, '0')}.png`); await p.screenshot({ path: f }); files.push(f);
  }
  await b.close();
  if (files.length > 1) {
    const cols = Math.min(files.length, 4), w = Math.round(1600 / cols);
    const inputs = files.map(f => `-i "${f}"`).join(' ');
    const rows = Math.ceil(files.length / cols), pads = cols * rows - files.length;
    let fc = files.map((_, i) => `[${i}]scale=${w}:-2[s${i}]`).join(';');
    let labels = files.map((_, i) => `[s${i}]`).join('');
    if (pads) { fc += `;color=c=black:s=${w}x${Math.round(w * film.height / film.width / 2) * 2}:d=1[pad]`; for (let k = 0; k < pads; k++) labels += '[pad]'; fc = fc.replace('[pad]', pads > 1 ? '[padsrc]' : '[pad]'); if (pads > 1) { fc += `;[padsrc]split=${pads}` + Array.from({ length: pads }, (_, k) => `[p${k}]`).join(''); labels = labels.replace(/\[pad\]/g, (m, i) => ''); labels += Array.from({ length: pads }, (_, k) => `[p${k}]`).join(''); } }
    fc += `;${labels}xstack=inputs=${cols * rows}:layout=` + Array.from({ length: cols * rows }, (_, i) => { const c = i % cols, r = Math.floor(i / cols); return `${c ? Array.from({ length: c }, () => 'w0').join('+') : 0}_${r ? Array.from({ length: r }, () => 'h0').join('+') : 0}`; }).join('|');
    try { execSync(`ffmpeg -v error -y ${inputs} -filter_complex "${fc}" -frames:v 1 "${path.join(out, 'contact.png')}"`); } catch (e) { console.log('contact sheet failed:', e.message.split('\n')[0]); }
  }
  console.log(files.join('\n') + (errs ? `\n${errs} page error(s)` : ''));
})();
