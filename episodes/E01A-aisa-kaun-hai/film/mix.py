"""Voice + the shared sound library -> mix.wav (-14 LUFS). Times are tied to narration line numbers."""
import json, pathlib, subprocess, numpy as np
SR = 48000
HERE = pathlib.Path(__file__).parent; LIB = HERE.parents[2] / 'sound-library'
L = json.loads((HERE / 'data.js').read_text().split('=', 1)[1].rstrip(';\n'))
END = int((L[89]['e'] + 2.5) * 24 + 1) / 24
N = int(END * SR)
st = lambda n, d=0: L[n]['s'] + d
def load(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(p), '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
def level(a, db):
    """set the loudness of the sounding part to db RMS"""
    mono = a.mean(1); blocks = mono[: len(mono) // 2400 * 2400].reshape(-1, 2400) if len(mono) >= 2400 else mono[None]
    r = np.sqrt((blocks ** 2).mean(1)); r = r[r > r.max() * .1]
    return a * (10 ** (db / 20) / max(np.sqrt((r ** 2).mean()), 1e-6))
music = np.zeros((N, 2), np.float32); fx = np.zeros((N, 2), np.float32)
def place(bus, a, t, fin=.02, fout=.05):
    i = int(t * SR); a = a[: max(0, N - i)].copy()
    n1, n2 = min(len(a), int(fin * SR)), min(len(a), int(fout * SR))
    if n1: a[:n1] *= np.linspace(0, 1, n1)[:, None]
    if n2: a[-n2:] *= np.linspace(1, 0, n2)[:, None]
    bus[i:i + len(a)] += a
def bed(name, t0, t1, db, folder='music', fade=2.0):
    a = load(next((LIB / folder).glob(name + '.*'))); need = int((t1 - t0) * SR); x = int(2 * SR)
    while len(a) < need:  # crossfaded loop
        b = a[: len(a)]; ramp = np.linspace(0, 1, x)[:, None]
        a = np.concatenate([a[:-x], a[-x:] * (1 - ramp) + b[:x] * ramp, b[x:]])
    place(music, level(a[:need], db), t0, fade, fade)
def one(name, t, db, length=None, fout=.4):
    a = load(next((LIB / 'sfx').glob(name + '.*')))
    if length: a = a[: int(length * SR)]
    place(fx, level(a, db), t, .02, fout)
# music by part of the story
bed('flute_bansuri', 0, st(15), -31)
bed('sitar_tanpura', st(15) - 1, st(24), -32)
bed('flute_bansuri', st(24) - 1, st(31), -31)
bed('sad_emotional', st(31) - .5, st(36), -29)
bed('sitar_tanpura', st(36) - 1, st(40), -32)
bed('epic_trailer', st(40) - .5, st(46) - .5, -30)
bed('sad_emotional', st(46) - 1, st(49), -29)
bed('sitar_short', st(49) - .5, st(59), -31)
bed('epic_trailer', st(59) - .5, st(69) - .5, -30)
bed('sad_emotional', st(69) - 1, st(71), -28)
bed('flute_bansuri', st(71) - .5, st(77) - .5, -30)
bed('sitar_tanpura', st(77) - 1, st(87) - .5, -32)
bed('veena_kanada', st(88) - .3, st(89), -27, fade=1.0)
# places
bed('birds_morning', 0, st(15), -38, 'sfx')
bed('river_flowing', st(29) - .5, st(30), -34, 'sfx', .8)
bed('birds_morning', st(36), st(40), -40, 'sfx')
bed('river_flowing', st(89) - 1, END, -32, 'sfx', 1.0)
# moments
one('shimmer', st(1, 3.2), -24)
one('conch', st(4, 2.9), -27, 3.0, 1.2)
one('temple_bell', st(14, 4.2), -24)
for t in (st(25, 3.4), st(34, 5.0), st(75, 4.2), st(88, .4)): one('temple_bell', t, -27)
one('horse_gallop', st(28), -30, 4.0, 1.0)
one('footsteps_gravel', st(27), -33, 5.0, 1.0)
for t in (st(37, 1.1), st(47, 3.4), st(57, .8), st(68, 1.4)): one('arrow_release_hit', t, -21)
for i in range(6): one('arrow_release_hit', st(41, 1.9 + i * .85), -26)
one('sword_clash', st(40, 4.7), -30, 1.2)
one('fire_crackling', st(46, 6.2), -30, 3.0, 1.0)
one('fire_crackling', st(50), -34, 6.0, 1.0)
one('boom_impact', st(44, 5.4), -23)
one('boom_impact', st(53, 6.3), -23)
one('bow_draw', st(54, .5), -22); one('arrow_release_hit', st(54, 1.7), -19); one('boom_impact', st(54, 2.4), -24)
one('crowd_cheer', st(57, 2.8), -31)
one('boom_impact', st(61, 7.9), -25)
one('fire_crackling', st(64, 1.0), -25, 3.6, 1.0)
for i in range(5): one('arrow_release_hit', st(66, 3.4 + i * .5), -28)
one('fire_crackling', st(70, .8), -29, 3.6, 1.2)
one('shimmer', st(71, .2), -24)
one('crowd_cheer', st(75, 5.4), -30)
one('shimmer', st(83, 2.6), -27)
one('crane_calls', st(89, .2), -28, 6.0, 1.5)
one('boom_impact', L[89]['e'] + .25, -19)
voice = np.zeros((N, 2), np.float32)
place(voice, load(HERE.parent / 'voice' / 'part1-shardul.wav'), 0)
# duck the music under the voice
hop = 480
env = np.sqrt((voice[: N // hop * hop, 0].reshape(-1, hop) ** 2).mean(1))
on = (env > .01).astype(np.float32)
on = np.convolve(on, np.ones(45) / 45, 'same')  # ~450 ms smoothing
duck = 1 - .45 * np.clip(on * 1.6, 0, 1)
music *= np.interp(np.arange(N), np.arange(len(duck)) * hop, duck)[:, None]
mix = voice + music + fx
mix /= max(1.0, np.abs(mix).max())
tmp = HERE / 'mix_raw.f32'; mix.astype(np.float32).tofile(tmp)
raw = ['-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', str(tmp)]
subprocess.run(['ffmpeg', '-v', 'error', '-y', *raw, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', str(SR), str(HERE / 'mix.wav')], check=True)
tmp.unlink()
r = subprocess.run(f'ffmpeg -hide_banner -nostats -i "{HERE / "mix.wav"}" -af ebur128=peak=true:framelog=quiet -f null - 2>&1 | grep -E "I:|Peak:"', shell=True, capture_output=True, text=True).stdout
print('seconds', END, ' '.join(r.split()))
