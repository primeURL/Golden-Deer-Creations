"""Narration lines -> voice.wav, data.js, captions.js (word times from Whisper, run once per line)."""
import difflib, json, pathlib, re, subprocess, unicodedata, numpy as np
HERE = pathlib.Path(__file__).parent; SR = 48000
N = json.loads((HERE / 'voice' / 'narration.json').read_text())
ROMAN = [
 'Ravan ke janm se pehle hi pita ne keh diya tha... beta kroor hoga.',
 'Rakshas Sumali ki beti thi, Kaikasi.',
 'Pita ne kaha, "Rishi Vishrava se vivah karo, tumhare bete taaqatvar honge."',
 'Kaikasi shaam ko pahunchi, jab rishi pooja mein the.',
 'Rishi bole, "Tum galat samay aayi ho. Tumhare bete kroor honge."',
 'Woh pairon par gir padi. Rishi bole, "Par sabse chhota beta dharmatma hoga."',
 'Phir janma ek baalak. Das sir. Bees bhujayein.',
 'Dharti kaanp uthi. Aasmaan se khoon barsa.',
 'Pita ne naam rakha... Dashgreev, yaani das gardan wala. Yahi aage chalkar Ravan kehlaya.',
 'Phir Kumbhakarna, Shurpanakha, aur sabse chhote, Vibhishan.',
 'Ek din sautela bhai Kuber, Pushpak vimaan se aaya.',
 'Maa boli, "Dekho apne bhai ko. Aur khud ko dekho."',
 'Dashgreev ne kasam khaayi, "Main isse bhi bada banunga!"',
 'Aur woh tapasya karne nikal pada.',
]
KEY = {'gardan', 'ravan', 'kroor', 'sumali', 'kaikasi', 'vishrava', 'galat', 'dharmatma', 'das', 'bees', 'khoon', 'dashgreev', 'kumbhakarna', 'shurpanakha', 'vibhishan', 'kuber', 'pushpak', 'kasam', 'bada', 'tapasya'}
def key(x):
    x = re.sub(r'[।॥!?,…."“”:\-]|़', '', unicodedata.normalize('NFC', x)); return re.sub(r'[ा-्ँ-ः]', '', x) or x
t, audio, lines, caps = .3, [np.zeros(int(.3 * SR), np.float32)], [None], []
for k, (l, roman) in enumerate(zip(N, ROMAN), 1):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(HERE / 'voice' / 'lines' / f"{l['id']}.wav"), '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    a = np.frombuffer(raw, np.float32); dur = len(a) / SR; s, e = t, t + dur; lines.append({'s': round(s, 3), 'e': round(e, 3)})
    toks = re.sub(r'\[[^\]]*\]\s*', '', l['text']).split()
    rom = roman.split() if roman else toks
    assert len(rom) == len(toks), (k, len(rom), len(toks), toks)
    W = json.loads((HERE / 'voice' / 'line-words' / f"{l['id']}.json").read_text(errors='ignore'))['transcription']
    hs = [(w['text'].strip(), s + w['offsets']['from'] / 1000) for w in W if w['text'].strip()]
    times = [None] * len(toks)
    for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(a=[key(x) for x in toks], b=[key(h[0]) for h in hs], autojunk=False).get_opcodes():
        if tag == 'equal' or (tag == 'replace' and i2 - i1 == j2 - j1):
            for q in range(i2 - i1): times[i1 + q] = hs[j1 + q][1]
    known = [(-1, s)] + [(i, min(max(x, s), e - .1)) for i, x in enumerate(times) if x is not None] + [(len(toks), e)]
    for (i, x), (j, y) in zip(known, known[1:]):
        if i >= 0: times[i] = x
        lo = x if i >= 0 else s; span = sum(len(w) for w in toks[max(i, 0):j]) or 1; acc = len(toks[i]) if i >= 0 else 0
        for q in range(i + 1, j): times[q] = lo + (y - lo) * acc / span; acc += len(toks[q])
    for q in range(1, len(times)): times[q] = max(times[q], times[q - 1] + .04)
    words = [[rom[i], round(times[i], 2), int(rom[i].strip('",.?!…:').lower() in KEY)] for i in range(len(toks))]
    groups, g = [], []
    if True:
        for i, w in enumerate(words):
            g.append(w); text = ' '.join(x[0] for x in g); rest = len(words) - i - 1
            stop = w[0].rstrip('"').endswith(('.', '?', '!'))
            if rest == 0 or (stop and len(text) > 12 and rest > 1) or (w[0].endswith(',') and len(text) > 18 and rest > 1) or (len(text) > 30 and rest > 1):
                groups.append(g); g = []
    for i, gr in enumerate(groups):
        c = {'k': k, 'w': gr, 't0': round(gr[0][1] - .05 if i else s - .05, 2), 't1': round(groups[i + 1][0][1] - .05 if i + 1 < len(groups) else e + min(.45, l['pause']), 2)}
        caps.append(c)
    audio += [a, np.zeros(int(l['pause'] * SR), np.float32)]; t = e + int(l['pause'] * SR) / SR
v = np.concatenate(audio)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-i', '-', str(HERE / 'voice.wav')], input=v.tobytes(), check=True)
end = int(t * 24 + 1) / 24
(HERE / 'data.js').write_text(f'window.END={end};window.LINES=' + json.dumps(lines) + ';\n')
(HERE / 'captions.js').write_text('window.CAPS=' + json.dumps(caps, ensure_ascii=False) + ';\n')
print('seconds', end, 'cards', len(caps))
for i, x in enumerate(lines[1:], 1): print(i, x['s'], x['e'])
