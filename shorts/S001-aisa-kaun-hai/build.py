"""Cut the Short's narration from the Part 1 line recordings (no new voice) -> voice.wav, data.js, captions.js"""
import json, pathlib, subprocess, numpy as np
HERE = pathlib.Path(__file__).parent; SRC = HERE.parents[1] / 'episodes' / 'E01A-aisa-kaun-hai'
SR = 48000
# (Part 1 line number, pause after it). The name "Ram" (line 14) is moved to the end.
ORDER = [(2, .8), (6, .55), (7, .55), (8, .55), (9, .55), (10, .9), (12, .5), (13, .9),
         (17, .45), (18, .45), (19, .45), (20, .4), (21, .45), (22, 1.0), (14, 2.8)]
js = lambda p: json.loads(p.read_text().split('=', 1)[1].rstrip().rstrip(';'))
OLD = js(SRC / 'film' / 'data.js'); CAPS = js(SRC / 'film' / 'captions.js')
KEY = {'kaun', 'poora', 'gunvaan', 'veer', 'dharm', 'sach', 'vachan', 'vidvaan', 'mann', 'krodh', 'yuddh', 'devta', 'suniye', 'narad', 'dhanurved', 'buddhimaan', 'saagar', 'kaushalya', 'himalaya',
       'vishnu', 'chandrama', 'agni', 'dharti', 'kuber', 'satya', 'dharmaraj', 'ikshvaku', 'ram', 'durlabh'}
t, audio, lines, caps = .25, [np.zeros(int(.25 * SR), np.float32)], [None], []
for n, pause in ORDER:
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(SRC / 'voice' / 'lines' / f'E01A-{n:03d}.wav'), '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    a = np.frombuffer(raw, np.float32); dur = len(a) / SR
    k = len(lines); lines.append({'s': round(t, 3), 'e': round(t + dur, 3), 'src': n})
    words = [[w[0], round(w[1] - OLD[n]['s'] + t, 2)] for c in CAPS if c['line'] == n for w in c['w']]
    group = []
    for i, w in enumerate(words):
        group.append(w); text = ' '.join(x[0] for x in group); rest = len(words) - i - 1
        stop = w[0].rstrip('"').endswith(('.', '?', '!'))
        if rest == 0 or (stop and len(text) > 12 and rest > 1) or (w[0].endswith(',') and len(text) > 20 and rest > 1) or (len(text) > 30 and rest > 1):
            caps.append({'k': k, 'w': [[x[0], x[1], int(x[0].strip('",.?!…:').lower() in KEY)] for x in group]}); group = []
    audio += [a, np.zeros(int(pause * SR), np.float32)]; t += dur + int(pause * SR) / SR
for i, c in enumerate(caps):
    end = lines[c['k']]['e'] + .45
    c['t0'] = round(c['w'][0][1] - .05, 2)
    c['t1'] = round(min(end, caps[i + 1]['w'][0][1] - .05) if i + 1 < len(caps) else t, 2)
# the last word gets its own card
last = caps[-1]; ram = last['w'].pop(); assert ram[0].startswith('Ram'), ram
last['t1'] = round(ram[1] - .05, 2)
caps.append({'k': len(lines) - 1, 't0': last['t1'], 't1': round(t, 2), 'big': 1, 'w': [ram]})
v = np.concatenate(audio)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-i', '-', str(HERE / 'voice.wav')], input=v.tobytes(), check=True)
end = int(t * 24 + 1) / 24
(HERE / 'data.js').write_text(f'window.END={end};window.RAM={ram[1]};window.LINES=' + json.dumps(lines) + ';\n')
(HERE / 'captions.js').write_text('window.CAPS=' + json.dumps(caps, ensure_ascii=False) + ';\n')
print('seconds', end, 'ram at', ram[1], 'phrases', len(caps))
for i, l in enumerate(lines[1:], 1): print(i, l['src'], l['s'], l['e'])
for c in caps: print(c['t0'], ' '.join(w[0] for w in c['w']))
