"""Narration lines -> voice.wav, data.js, captions.js (word times from Whisper, run once per line)."""
import difflib, json, pathlib, re, subprocess, unicodedata, numpy as np
HERE = pathlib.Path(__file__).parent; SR = 48000
N = json.loads((HERE / 'voice' / 'narration.json').read_text())
ROMAN = [
 'Apna sir kaatkar... Ravan ne kya maanga?',
 'Dashgreev, yaani Ravan, aur uske bhai Kumbhakarna aur Vibhishan, tapasya karne lage.',
 'Kumbhakarna garmi mein aag ke beech baitha, baarish mein khule mein, sardi mein paani mein.',
 'Vibhishan paanch hazaar saal ek pair par khade rahe, phir paanch hazaar saal Surya ki pooja ki.',
 'Aur Dashgreev? Das hazaar saal bhookha raha.',
 'Har hazaar saal par, apna ek sir aag mein chadhata.',
 'Nau sir chadh gaye. Dasvaan kaatne wala tha... ki Brahma ji aa gaye.',
 'Dashgreev ne maanga, "Mujhe amar kar do." Brahma bole, "Yeh nahin ho sakta."',
 'Toh usne kaha, "Devta, daitya, daanav, rakshas, yaksh, naag, Garud... koi mujhe na maar sake."',
 '"Aur insaan? Ve toh tinke barabar hain."',
 'Brahma ne var diya. Sir laut aaye, aur manchaha roop lene ki shakti bhi mili.',
 'Vibhishan ne maanga, "Museebat mein bhi dharm na chhodun, aur bina seekhe Brahmastra aa jaye."',
 'Brahma ne yeh diya, aur amar bhi kar diya.',
 'Kumbhakarna ki baari aayi, toh devta dar gaye, "Yeh apsaraon, rishiyon aur insaanon ko kha chuka hai. Var mila toh sabko kha jayega!"',
 'Tab Devi Saraswati Kumbhakarna ki jeebh par baith gayin.',
 'Uske munh se nikla, "Main barson tak sota rahun." Brahma bole, "Tathastu!"',
 'Baad mein woh pachhtaya, "Yeh maine kya maang liya?"',
 'Par ek bhool Dashgreev ne bhi ki thi... usne insaan se bachne ka var nahin maanga.',
]
KEY = {'sir', 'ravan', 'dashgreev', 'kumbhakarna', 'vibhishan', 'tapasya', 'aag', 'paani', 'pair', 'surya', 'bhookha', 'nau', 'dasvaan', 'brahma', 'amar', 'devta', 'daitya', 'daanav', 'rakshas', 'yaksh', 'naag', 'garud', 'insaan', 'insaanon', 'tinke', 'roop', 'dharm', 'brahmastra', 'saraswati', 'jeebh', 'sota', 'tathastu', 'bhool'}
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
