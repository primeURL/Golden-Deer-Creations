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
bed('sitar_tanpura', 0, st(7) - .3, -31, fade=1.0)
bed('epic_trailer', st(7) - .3, st(10) - .3, -29, fade=.6)
bed('sitar_tanpura', st(10) - .5, st(13) - .2, -31)
bed('epic_trailer', st(13) - .2, END, -29, fade=.6)
bed('fire_crackling', st(4) - .2, st(7) - .3, -37, 'sfx', .8)
one('boom_impact', .05, -25)
one('temple_bell', st(4, .1), -27)
one('shimmer', st(6, 3.6), -26)
one('boom_impact', st(7, .1), -20)
one('thunder_storm', st(8), -25, 4.0, 1.2)
one('conch', st(9, .6), -28, 2.6, 1.0)
one('shimmer', st(11, .1), -25)
one('boom_impact', st(13, .1), -23)
voice = np.zeros((N, 2), np.float32)
place(voice, load(HERE / 'voice.wav'), 0)
exec(part1[part1.index('# duck the music under the voice'):])
