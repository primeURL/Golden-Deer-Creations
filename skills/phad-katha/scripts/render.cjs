#!/usr/bin/env node
/* putli-katha renderer: scene.html -> MP4 (H.264 High, yuv420p, BT.709, faststart) with score and/or narration.

   node render.cjs scene.html out.mp4 [--score auto|none|file.wav] [--voice narration.wav] [--key D]
                                      [--from 0 --to 16 (seconds)] [--crf 16] [--lufs -14]

   --score auto (default): dumps window.film.cues and synthesises a score with score.py (needs python3 + numpy).
   --voice: narration is laid on top; the score is ducked under it (sidechain) and the mix normalised to --lufs.
   Frames are captured losslessly from Chromium via Playwright; showFrame(n) is awaited for every frame. */
const path = require('path'), fs = require('fs'), { spawn, execSync, spawnSync } = require('child_process');
function pw() { try { return require('playwright'); } catch (e) { return require(path.join(execSync('npm root -g').toString().trim(), 'playwright')); } }
const args = process.argv.slice(2); const pos = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--')));
const opt = k => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : undefined; };
const [scene, out] = pos;
if (!scene || !out) { console.error('usage: render.cjs scene.html out.mp4 [--score auto|none|file.wav] [--voice v.wav] [--from s --to s] [--crf 16] [--lufs -14] [--key D]'); process.exit(2); }
const here = __dirname, base = out.replace(/\.mp4$/i, '');
function measureI(file) { try { const t = execSync(`ffmpeg -hide_banner -nostats -i "${file}" -af ebur128=framelog=quiet -f null - 2>&1`, { shell: '/bin/bash' }).toString(); const m = t.match(/I:\s+(-?[\d.]+) LUFS/g); return m ? parseFloat(m[m.length - 1].split(':')[1]) : null; } catch (e) { return null; } }
(async () => {
  const { chromium } = pw();
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const page = await browser.newPage({ viewport: { width: 720, height: 1280 }, deviceScaleFactor: 1 });
  await page.addInitScript(() => { window.__PK_RENDER = true; });
  let errors = 0; page.on('pageerror', e => { errors++; console.error('PAGE ERROR:', e.message); });
  await page.goto('file://' + path.resolve(scene) + '?still=1');
  await page.waitForFunction(() => window.film && window.showFrame, null, { timeout: 30000 });
  const film = await page.evaluate(() => window.film);
  await page.setViewportSize({ width: film.width, height: film.height });
  const from = Math.round((+opt('from') || 0) * film.fps), to = Math.min(film.frames, opt('to') ? Math.round(+opt('to') * film.fps) : film.frames);
  const seconds = (to - from) / film.fps;
  fs.writeFileSync(base + '.cues.json', JSON.stringify({ seconds: film.frames / film.fps, fps: film.fps, cues: film.cues || [] }, null, 1));

  // ---- score
  let score = opt('score') || 'auto', scoreWav = null;
  if (score === 'auto') {
    if ((film.cues || []).length) {
      const r = spawnSync('python3', [path.join(here, 'score.py'), base + '.cues.json', base + '.score.wav', '--key', opt('key') || 'D'], { stdio: 'inherit' });
      if (r.status === 0) scoreWav = base + '.score.wav'; else console.error('score.py failed; rendering without score');
    }
  } else if (score !== 'none') scoreWav = score;
  const voice = opt('voice');

  // ---- frames -> video
  const vtmp = base + '.video.mp4';
  const crf = opt('crf') || '16';
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(film.fps), '-c:v', 'png', '-i', '-',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', crf, '-pix_fmt', 'yuv420p', '-profile:v', 'high',
    '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', vtmp], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let n = from; n < to; n++) {
    await page.evaluate(async n => { await window.showFrame(n); }, n);
    const buf = await page.screenshot({ type: 'png' });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if ((n - from) % 48 === 0) process.stdout.write(`\rframe ${n - from + 1}/${to - from}  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await browser.close();
  process.stdout.write('\n');

  // ---- audio mix + mux
  const lufs = opt('lufs') || '-14';
  const offset = (from / film.fps).toFixed(3);
  if (scoreWav || voice) {
    const inputs = ['-i', vtmp]; let fc = '', idx = 1, music = null, vo = null;
    if (scoreWav) { inputs.push('-ss', offset, '-i', scoreWav); music = idx++; }
    if (voice) { inputs.push('-ss', offset, '-i', voice); vo = idx++; }
    if (music && vo) fc = `[${vo}:a]aformat=sample_rates=48000:channel_layouts=stereo,asplit[v][k];[${music}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=0.55[m];[m][k]sidechaincompress=threshold=0.03:ratio=8:attack=25:release=450[md];[md][v]amix=inputs=2:normalize=0[mx];[mx]loudnorm=I=${lufs}:TP=-1.5:LRA=11[a]`;
    else fc = `[${music || vo}:a]aformat=sample_rates=48000:channel_layouts=stereo,loudnorm=I=${lufs}:TP=-1.5:LRA=11[a]`;
    const r = spawnSync('ffmpeg', ['-v', 'error', '-y', ...inputs, '-filter_complex', fc, '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-t', seconds.toFixed(3), '-movflags', '+faststart', out], { stdio: 'inherit' });
    if (r.status !== 0) { console.error('audio mux failed'); process.exit(1); }
    // loudnorm is one-pass; trim the residual error with a plain gain so the master lands on target
    const I = measureI(out);
    if (I != null && Math.abs(I - +lufs) > .4) {
      const tmp = base + '.gain.mp4';
      spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', out, '-c:v', 'copy', '-af', `volume=${(+lufs - I).toFixed(2)}dB,alimiter=limit=0.84:level=false`, '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', tmp], { stdio: 'inherit' });
      fs.renameSync(tmp, out);
    }
    fs.unlinkSync(vtmp);
  } else fs.renameSync(vtmp, out);

  // ---- verify
  const probe = JSON.parse(execSync(`ffprobe -v error -count_frames -show_entries stream=codec_type,codec_name,width,height,nb_read_frames,sample_rate,channels:format=duration -of json "${out}"`).toString());
  const v = probe.streams.find(s => s.codec_type === 'video'), a = probe.streams.find(s => s.codec_type === 'audio');
  const ok = v && +v.nb_read_frames === to - from && +v.width === film.width && +v.height === film.height;
  console.log(`${out}\n  video ${v.width}x${v.height} ${film.fps}fps ${v.nb_read_frames}/${to - from} frames ${(+probe.format.duration).toFixed(2)}s` + (a ? `\n  audio ${a.codec_name} ${a.sample_rate}Hz ${a.channels}ch` : '\n  silent') + (errors ? `\n  ${errors} page error(s)!` : '') + (ok ? '\n  OK' : '\n  CHECK FAILED'));
  if (scoreWav || voice) { try { const r = execSync(`ffmpeg -hide_banner -nostats -i "${out}" -af ebur128=framelog=quiet -f null - 2>&1 | grep -E "I:|Peak" | head -2`, { shell: '/bin/bash' }).toString().trim(); console.log('  loudness ' + r.replace(/\s+/g, ' ')); } catch (e) { } }
  process.exit(ok && !errors ? 0 : 1);
})();
