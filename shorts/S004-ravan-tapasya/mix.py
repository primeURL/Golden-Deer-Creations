"""Voice + the shared sound library -> mix.wav (-14 LUFS). Same helpers as long Part 1."""
import pathlib, re
HERE = pathlib.Path(__file__).parent
part1 = (HERE.parents[1] / 'episodes' / 'E01A-aisa-kaun-hai' / 'film' / 'mix.py').read_text()
h = part1[:part1.index('# music by part of the story')]
a = h.index('L = json.loads('); b = h.index('def load(p):')
h = h[:a] + """D = (HERE / 'data.js').read_text()
END = float(re.search(r'END=([0-9.]+)', D)[1])
L = json.loads(D[D.index('LINES=') + 6:].rstrip().rstrip(';'))
N = int(END * SR)
""" + h[b:]
exec(h.replace("HERE.parents[2] / 'sound-library'", "HERE.parents[1] / 'sound-library'"))
st = lambda k, d=0: L[k]['s'] + d
import json
C = json.loads((HERE / 'captions.js').read_text().split('=', 1)[1].rstrip().rstrip(';'))
WT = lambda k, i: [w for c in C if c['k'] == k for w in c['w']][i][1]
bed('sitar_tanpura', 0, st(5) - .3, -31, fade=1.0)
bed('epic_trailer', st(5) - .3, WT(7, 8) - .2, -29, fade=.8)
bed('veena_kanada', WT(7, 8) - .4, st(14) - .2, -31, fade=.8)
bed('sitar_tanpura', st(14) - .4, st(18) - .2, -31)
bed('epic_trailer', st(18) - .2, END, -29, fade=.6)
bed('fire_crackling', st(3) - .2, WT(3, 7), -37, 'sfx', .5)
bed('river_flowing', WT(3, 11) - .2, st(4) - .2, -37, 'sfx', .4)
bed('fire_crackling', st(5) - .2, WT(7, 8), -34, 'sfx', .8)
one('boom_impact', .05, -25)
one('thunder_storm', WT(3, 7) - .2, -30, 1.8, .5)
one('birds_morning', st(4), -33, 3.0, .8)
one('shimmer', WT(4, 7), -28)
one('boom_impact', st(7), -25)
one('conch', WT(7, 8), -27, 2.6, 1.0)
one('shimmer', WT(11, 4), -25)
one('temple_bell', WT(13, 4), -27)
one('boom_impact', WT(14, 8), -25)
one('shimmer', st(15), -26)
one('temple_bell', WT(16, 10), -25)
one('boom_impact', WT(18, 7), -22)
voice = np.zeros((N, 2), np.float32)
place(voice, load(HERE / 'voice.wav'), 0)
exec(part1[part1.index('# duck the music under the voice'):])
