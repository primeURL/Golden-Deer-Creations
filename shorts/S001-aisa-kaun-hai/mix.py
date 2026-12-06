"""Short: cut narration + the shared sound library -> mix.wav (-14 LUFS)."""
import pathlib, re
HERE = pathlib.Path(__file__).parent
part1 = (HERE.parents[1] / 'episodes' / 'E01A-aisa-kaun-hai' / 'film' / 'mix.py').read_text()
helpers = part1[:part1.index('# music by part of the story')]
# same mixing helpers as Part 1, with this Short's timings
a = helpers.index('L = json.loads('); b = helpers.index('def load(p):')
helpers = helpers[:a] + """D = (HERE / 'data.js').read_text()
END = float(re.search(r'END=([0-9.]+)', D)[1]); RAM = float(re.search(r'RAM=([0-9.]+)', D)[1])
L = json.loads(D[D.index('LINES=') + 6:].rstrip().rstrip(';'))
N = int(END * SR)
""" + helpers[b:]
helpers = helpers.replace("HERE.parents[2] / 'sound-library'", "HERE.parents[1] / 'sound-library'")
exec(helpers)
st = lambda k: L[k]['s']
bed('flute_bansuri', 0, st(9), -31)
bed('sitar_tanpura', st(9) - .8, RAM - .3, -30)
bed('veena_kanada', RAM, END, -25, fade=.6)
bed('birds_morning', 0, st(9), -38, 'sfx')
one('shimmer', 3.1, -25)
one('temple_bell', st(8) + 2.6, -27)
one('shimmer', st(9) - .3, -26)
one('boom_impact', RAM - .05, -22)
one('temple_bell', RAM, -21)
one('conch', RAM + .5, -29, 3.0, 1.2)
voice = np.zeros((N, 2), np.float32)
place(voice, load(HERE / 'voice.wav'), 0)
tail = part1[part1.index('# duck the music under the voice'):]
exec(tail)
