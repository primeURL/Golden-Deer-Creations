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
HIT = st(4, 1.9)
bed('flute_bansuri', 0, HIT - .2, -31, fade=1.0)
bed('sad_emotional', HIT + .2, st(6) - .2, -28, fade=.8)
bed('sitar_tanpura', st(6) - .5, st(10) - .2, -30)
bed('veena_kanada', st(10) - .5, st(14) - .3, -29, fade=1.2)
bed('sitar_tanpura', st(14) - .5, END, -29, fade=.6)
bed('river_flowing', st(2) - .3, st(6) - .3, -36, 'sfx', .8)
bed('birds_morning', st(2) - .3, HIT - .5, -38, 'sfx', .6)
one('boom_impact', .05, -26)
one('bow_draw', HIT - 1.4, -23, 1.1)
one('arrow_release_hit', HIT - .3, -18)
one('crane_calls', st(5, .1), -27, 3.2, 1.0)
one('temple_bell', st(6, -.3), -24)
one('shimmer', st(9, .8), -24)
one('conch', st(10, -.1), -28, 3.0, 1.2)
one('shimmer', st(12, .4), -27)
one('temple_bell', st(14, .9), -24)
voice = np.zeros((N, 2), np.float32)
place(voice, load(HERE / 'voice.wav'), 0)
exec(part1[part1.index('# duck the music under the voice'):])
