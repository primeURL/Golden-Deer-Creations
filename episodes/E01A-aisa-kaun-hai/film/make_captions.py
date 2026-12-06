"""Phrase-at-a-time Hinglish captions: Hindi script tokens get Whisper word times; Roman tokens (same count) inherit them."""
import difflib, json, re, unicodedata
LINES = json.loads(open('data.js').read().split('=', 1)[1].rstrip(';\n'))[1:]
ROMAN = open('captions_hinglish.txt').read().strip().split('\n')
def key(x):
    x = re.sub(r'[।!?,…."“”:\-]|़', '', unicodedata.normalize('NFC', x))
    return re.sub(r'[ा-्ँ-ः]', '', x) or x
KEY = re.compile(r'^"?(Ram|Sita|Ravan|Valmiki|Narad|Hanuman|Lakshman|Bharat|Sugriv|Vali|Dashrath|Jatayu|Kaikeyi|Lanka|Shabari|vanvaas|sawaal|shlok|Vibhishan|Maarich|Kabandh)\b')
out, heard, total = [], 0, 0
for n, (L, roman) in enumerate(zip(LINES, ROMAN), 1):
    toks, rom = L['x'].split(), roman.split()
    assert len(toks) == len(rom), n
    W = json.loads(open(f'../voice/line-words/E01A-{n:03d}.json', encoding='utf-8', errors='ignore').read())['transcription']
    hs = [(w['text'].strip(), L['s'] + w['offsets']['from'] / 1000, L['s'] + w['offsets']['to'] / 1000) for w in W if w['text'].strip()]
    times = [None] * len(toks)
    sm = difflib.SequenceMatcher(a=[key(t) for t in toks], b=[key(h[0]) for h in hs], autojunk=False)
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == 'equal' or (tag == 'replace' and i2 - i1 == j2 - j1):
            for k in range(i2 - i1): times[i1 + k] = hs[j1 + k][1]; heard += 1
    total += len(toks)
    known = [(-1, L['s'])] + [(i, min(max(t, L['s']), L['e'] - .1)) for i, t in enumerate(times) if t is not None] + [(len(toks), L['e'])]
    for (i, a), (j, b) in zip(known, known[1:]):
        if i >= 0: times[i] = a
        lo = a if i >= 0 else L['s']; span = sum(len(x) for x in toks[max(i, 0):j]) or 1; acc = len(toks[i]) if i >= 0 else 0
        for k in range(i + 1, j):
            times[k] = lo + (b - lo) * acc / span; acc += len(toks[k])
    for k in range(1, len(times)): times[k] = max(times[k], times[k - 1] + .04)
    # phrases: break on sentence ends, never longer than 50 characters, never leave one or two words alone
    groups, cur = [], []
    for i, w in enumerate(rom):
        cur.append(i)
        text = ' '.join(rom[k] for k in cur); rest = len(rom) - i - 1
        end = re.search(r'(\.\.\.|[.?!])"?$', w)
        if rest == 0 or (end and len(text) > 16 and rest > 2) or (w.endswith(',') and len(text) > 30 and rest > 2) or (len(text) > 40 and rest > 2):
            groups.append(cur); cur = []
    for gi, g in enumerate(groups):
        t0 = times[g[0]] - .08
        t1 = times[groups[gi + 1][0]] - .08 if gi + 1 < len(groups) else L['e'] + min(.5, L['p'])
        out.append({'line': n, 't0': round(t0, 2), 't1': round(t1, 2), 'w': [[rom[k], round(times[k] - .06, 2), 1 if KEY.match(rom[k]) else 0] for k in g]})
# join a quick phrase to its neighbour (same narration line) so nothing flashes past
i = 0
while i < len(out):
    c = out[i]
    for j in (i + 1, i - 1):
        if c['t1'] - c['t0'] < 1.5 and 0 <= j < len(out) and out[j]['line'] == c['line'] and len(' '.join(w[0] for w in c['w'] + out[j]['w'])) <= 62:
            x, y = out[min(i, j)], out[max(i, j)]
            out[min(i, j):max(i, j) + 1] = [{'t0': x['t0'], 't1': y['t1'], 'line': x['line'], 'w': x['w'] + y['w']}]
            i = max(min(i, j) - 1, -1)
            break
    i += 1
open('captions.js', 'w').write('window.CAPS=' + json.dumps(out, ensure_ascii=False) + ';\n')
print('words', total, 'matched to audio', heard, f'({100 * heard // total}%)', 'phrases', len(out), 'longest', max(len(' '.join(w[0] for w in c['w'])) for c in out), 'under_1.2s', sum(c['t1'] - c['t0'] < 1.2 for c in out), 'shortest', round(min(c['t1'] - c['t0'] for c in out), 2))
