#!/usr/bin/env python3
"""Synthesise a small Indian-folk score from the film's cue list (numpy only, no samples).

usage: python3 score.py cues.json out.wav [--seconds 16] [--key D] [--seed 1]

cues.json is what the renderer dumps from window.film.cues: [{"t": 7.15, "type": "bell", "gain": 1, ...}, ...]
Cue types (t in seconds; optional "dur", "gain"):
  drone    tanpura (Pa Sa Sa Sa_low), plucked every ~1.3 s, for dur seconds
  night    crickets + soft wind, for dur seconds
  swell    low string-pad swell (~3.5 s)           shimmer  rising sparkle (lamp catches, magic)
  bell     temple bell (ghanti)                     boom     deep ominous hit (death, fate, arrival)
  drum     dholak stroke pair                       step     soft wooden puppet footstep
  hit      short percussive accent                  flute    a short bansuri phrase (dur)
  silence  duck everything for dur seconds (dramatic pause)
The renderer mixes this with narration (ducked) and normalises loudness to -14 LUFS.
"""
import json, sys, wave, argparse
import numpy as np

SR = 48000
NOTE = {'C': 130.81, 'C#': 138.59, 'D': 146.83, 'D#': 155.56, 'E': 164.81, 'F': 174.61, 'F#': 185.0, 'G': 196.0, 'G#': 207.65, 'A': 220.0, 'A#': 233.08, 'B': 246.94}


def env_exp(n, tau):
    return np.exp(-np.arange(n) / (tau * SR))


def lp_fast(x, cutoff):
    """cheap FFT low-pass (brick-ish with soft knee)"""
    n = len(x); N = 1 << int(np.ceil(np.log2(n + 1)))
    X = np.fft.rfft(x, N); f = np.fft.rfftfreq(N, 1 / SR)
    X *= 1 / (1 + (f / cutoff) ** 4)
    return np.fft.irfft(X, N)[:n]


def tanpura_pluck(f0, dur, rng):
    n = int(dur * SR); t = np.arange(n) / SR; out = np.zeros(n)
    for h in range(1, 16):
        amp = 1 / h ** .75 * (1 + .35 * np.sin(2 * np.pi * (0.6 + rng.random() * .4) * t + h))  # jawari shimmer
        det = 1 + (rng.random() - .5) * .0016
        out += amp * np.sin(2 * np.pi * f0 * h * det * t + rng.random() * 6.28) * np.exp(-t / (2.8 / (1 + h * .08)))
    att = np.minimum(1, t / .012)
    return out * att * .05


def bell(f0, dur=4.5):
    n = int(dur * SR); t = np.arange(n) / SR
    parts = [(1, 1, 3.2), (2.01, .55, 2.2), (2.76, .45, 1.6), (5.4, .25, .8), (8.93, .14, .45), (1.003, .6, 3.4)]
    out = sum(a * np.sin(2 * np.pi * f0 * r * t) * np.exp(-t / d) for r, a, d in parts)
    out += np.random.default_rng(3).normal(0, 1, n) * np.exp(-t / .004) * .3
    return out * .18


def shimmer(dur=2.4, base=587.33, seed=0):
    rng = np.random.default_rng(seed); n = int(dur * SR); out = np.zeros(n)
    scale = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3, 2, 9 / 4, 5 / 2, 3, 10 / 3, 4]
    for i, r in enumerate(scale):
        st = int(i * .07 * SR); m = n - st; t = np.arange(m) / SR
        out[st:] += np.sin(2 * np.pi * base * r * t) * np.exp(-t / .9) * (0.6 + .4 * rng.random()) * .05
    return out


def swell(dur=3.6, f0=146.83):
    n = int(dur * SR); t = np.arange(n) / SR; out = np.zeros(n)
    for r, a in [(1, 1), (1.5, .7), (2, .6), (.5, .8)]:
        for d in (-.004, .004):
            ph = (f0 * r * (1 + d) * t) % 1
            out += a * (2 * ph - 1)
    out = lp_fast(out, 900)
    e = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.6
    return out * e * .035


def boom(dur=3.2):
    n = int(dur * SR); t = np.arange(n) / SR
    f = 62 * np.exp(-t / .6) + 34
    ph = 2 * np.pi * np.cumsum(f) / SR
    out = np.sin(ph) * np.exp(-t / 1.1) * .9
    out += lp_fast(np.random.default_rng(5).normal(0, 1, n), 220) * np.exp(-t / .25) * .6
    return out * .5


def drum(dur=1.0):
    n = int(dur * SR); t = np.arange(n) / SR
    f = 110 * np.exp(-t / .09) + 70
    low = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .32)
    hi_t = t[:int(.25 * SR)]
    hi = np.zeros(n); k = int(.18 * SR)
    hi[k:k + len(hi_t)] = (np.sin(2 * np.pi * 420 * hi_t) * .5 + np.random.default_rng(7).normal(0, .3, len(hi_t))) * np.exp(-hi_t / .05)
    return (low + hi * .6) * .45


def step(seed=0):
    n = int(.22 * SR); t = np.arange(n) / SR
    rng = np.random.default_rng(seed)
    knock = np.sin(2 * np.pi * (180 + rng.random() * 40) * t) * np.exp(-t / .03)
    tap = lp_fast(rng.normal(0, 1, n), 1800) * np.exp(-t / .015)
    return (knock * .7 + tap * .5) * .35


def hit():
    n = int(.6 * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * 98 * t) * np.exp(-t / .18) + lp_fast(np.random.default_rng(9).normal(0, 1, n), 3000) * np.exp(-t / .03) * .5) * .4


def flute(dur=3.0, base=587.33, seed=0):
    rng = np.random.default_rng(seed); n = int(dur * SR); out = np.zeros(n)
    phrase = [1, 9 / 8, 5 / 4, 9 / 8, 1, 5 / 6, 1]
    seg = n // len(phrase); ph = 0.0
    for i, r in enumerate(phrase):
        m = seg if i < len(phrase) - 1 else n - seg * i; t = np.arange(m) / SR
        vib = 1 + .006 * np.sin(2 * np.pi * 5.2 * t) * np.minimum(1, t / .3)
        f = base * r * vib; phase = ph + 2 * np.pi * np.cumsum(f) / SR; ph = phase[-1]
        tone = np.sin(phase) + .18 * np.sin(2 * phase) + .05 * np.sin(3 * phase)
        breath = lp_fast(rng.normal(0, 1, m), 2500) * .06
        e = np.minimum(1, t / .06) * np.minimum(1, (m / SR - t) / .08 + .35)
        out[seg * i:seg * i + m] = (tone + breath) * e
    return out * .06


def night(dur, seed=0):
    rng = np.random.default_rng(seed); n = int(dur * SR); out = np.zeros(n)
    wind = lp_fast(rng.normal(0, 1, n), 380); wind *= .05 * (0.6 + .4 * np.sin(2 * np.pi * .07 * np.arange(n) / SR))
    out += wind
    t0 = 0.3
    while t0 < dur:
        f = 4300 + rng.random() * 900; pulses = 3 + int(rng.random() * 4)
        for p in range(pulses):
            st = int((t0 + p * .045) * SR); m = int(.028 * SR)
            if st + m >= n: break
            tt = np.arange(m) / SR
            out[st:st + m] += np.sin(2 * np.pi * f * tt) * np.sin(np.pi * tt / (m / SR)) * .012
        t0 += .5 + rng.random() * 1.4
    return out


def reverb(x, seconds=2.4, mix=.28, seed=2):
    rng = np.random.default_rng(seed); n = int(seconds * SR)
    ir = rng.normal(0, 1, n) * np.exp(-np.arange(n) / (seconds / 6.9 * SR)); ir[0] = 0
    ir = lp_fast(ir, 5000); ir /= np.sqrt(np.sum(ir ** 2)) + 1e-9
    N = 1 << int(np.ceil(np.log2(len(x) + n)))
    wet = np.fft.irfft(np.fft.rfft(x, N) * np.fft.rfft(ir, N), N)[:len(x)]
    return x * (1 - mix) + wet * mix * 1.4


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('cues'); ap.add_argument('out'); ap.add_argument('--seconds', type=float); ap.add_argument('--key', default='D'); ap.add_argument('--seed', type=int, default=1)
    a = ap.parse_args()
    data = json.load(open(a.cues))
    cues = data['cues'] if isinstance(data, dict) else data
    secs = a.seconds or (data.get('seconds') if isinstance(data, dict) else None) or (max([c['t'] + c.get('dur', 4) for c in cues] + [5]))
    n = int(secs * SR) + SR; L = np.zeros(n); R = np.zeros(n)
    sa = NOTE.get(a.key, 146.83); rng = np.random.default_rng(a.seed)
    duck = np.ones(n)

    def add(sig, t, gain=1.0, pan=0.0):
        st = int(t * SR); m = min(len(sig), n - st)
        if m <= 0 or st < 0: return
        L[st:st + m] += sig[:m] * gain * (1 - max(0, pan)); R[st:st + m] += sig[:m] * gain * (1 + min(0, pan))

    for c in cues:
        t, ty, g = c['t'], c['type'], c.get('gain', 1)
        if ty == 'drone':
            d = c.get('dur', secs - t); k = 0; tt = t
            strings = [sa * 1.5, sa * 2, sa * 2, sa]  # Pa Sa' Sa' Sa
            while tt < t + d:
                add(tanpura_pluck(strings[k % 4], 4.5, rng), tt, g * .9, pan=(-.25 if k % 2 else .25)); tt += 1.3; k += 1
        elif ty == 'night': add(night(c.get('dur', secs - t), a.seed), t, g)
        elif ty == 'swell': add(swell(c.get('dur', 3.6), sa / 2 if c.get('low') else sa), t, g)
        elif ty == 'shimmer': add(shimmer(2.4, sa * 4, a.seed), t, g, pan=.15)
        elif ty == 'bell': add(bell(c.get('f', sa * 3.5)), t, g, pan=-.1)
        elif ty == 'boom': add(boom(), t, g)
        elif ty == 'drum': add(drum(), t, g)
        elif ty == 'step': add(step(int(t * 100)), t, g, pan=.2)
        elif ty == 'hit': add(hit(), t, g)
        elif ty == 'flute': add(flute(c.get('dur', 3), sa * 4, a.seed), t, g, pan=.1)
        elif ty == 'silence':
            st, m = int(t * SR), int(c.get('dur', 1) * SR); ramp = int(.15 * SR)
            seg = np.ones(m); seg[:ramp] = np.linspace(1, .15, ramp); seg[ramp:] = .15; seg[-ramp:] = np.linspace(.15, 1, ramp)
            duck[st:st + m] = np.minimum(duck[st:st + m], seg[:len(duck[st:st + m])])
    L *= duck; R *= duck
    L = reverb(L, seed=2); R = reverb(R, seed=3)
    end = int(secs * SR); fade = int(.6 * SR)
    for ch in (L, R): ch[end - fade:end] *= np.linspace(1, 0, fade); ch[end:] = 0
    L, R = L[:end], R[:end]
    peak = max(np.max(np.abs(L)), np.max(np.abs(R)), 1e-9); L, R = L / peak * .89, R / peak * .89
    pcm = (np.stack([L, R], 1) * 32767).astype('<i2')
    with wave.open(a.out, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
    print(f'{a.out}: {secs:.2f}s, {len(cues)} cues')


if __name__ == '__main__':
    main()
