# Synthesized SMAW arc sounds: 'bueno' (steady bacon-fry crackle), 'alto' (too much amperage: loud, violent spatter pops),
# 'largo' (arc too long: hissing buzz that wanders and sputters). Each is a crackle of many tiny arc-break impulses over a hiss.
import numpy as np, wave
SR = 48000

def onepole(x, a):  # vectorised one-pole lowpass via cumulative trick is unstable; small loop is fine for a few seconds
    y = np.empty_like(x); v = 0.
    for i in range(len(x)): v += a * (x[i] - v); y[i] = v
    return y
hp = lambda x, a: x - onepole(x, a)

def impulses(rng, d, rate, amp_sigma, dur_ms, gain=1.):
    """Poisson train of short decaying noise bursts (each burst = one tiny arc short / droplet transfer)."""
    n = int(d * SR); out = np.zeros(n); k = rng.poisson(rate * d)
    for t0 in rng.uniform(0, d, k):
        L = int(rng.uniform(*dur_ms) * SR / 1000) + 8; i = int(t0 * SR)
        if i + L >= n: continue
        burst = rng.standard_normal(L) * np.exp(-np.arange(L) / (L / 4)) * rng.lognormal(0, amp_sigma)
        out[i:i + L] += burst * gain
    return out

def slow(rng, d, hz, depth):  # slow random wobble 0..1
    n = int(d * SR); m = int(d * hz) + 3; pts = rng.uniform(1 - depth, 1, m)
    return np.interp(np.arange(n) / SR, np.linspace(0, d, m), pts)

def weld(kind, d=4.0, seed=1):
    rng = np.random.default_rng(seed); n = int(d * SR); t = np.arange(n) / SR
    if kind == 'bueno':
        x = impulses(rng, d, 380, .6, (.3, 1.2))                        # distinct, even crackle = frying bacon
        x = hp(x, .25) + .3 * hp(impulses(rng, d, 900, .3, (.2, .6)), .3) + .3 * onepole(impulses(rng, d, 120, .5, (1, 3)), .3)
        x += .06 * hp(rng.standard_normal(n), .4)                        # steady arc hiss
        x *= slow(rng, d, 6, .15)
    elif kind == 'alto':
        x = impulses(rng, d, 700, 1.0, (.3, 1.8), 1.4)                   # harsher, louder, irregular crackle
        x = hp(x, .2)
        pops = impulses(rng, d, 9, .4, (6, 18), 7.)                      # big spatter pops / bangs
        x += onepole(pops, .12) * 1.4 + .5 * hp(pops, .5)
        x += .18 * onepole(rng.standard_normal(n), .05)                  # low roar
        x += .08 * hp(rng.standard_normal(n), .35)
        x *= slow(rng, d, 10, .35)
    else:  # 'largo'
        hiss = hp(onepole(rng.standard_normal(n), .45), .12)             # band-limited hiss ~2-6 kHz
        wander = slow(rng, d, 7, .7)                                     # arc wandering
        buzz = sum(np.sin(2 * np.pi * 120 * h * t + rng.uniform(0, 6)) / h for h in range(1, 7)) * .09 * (.6 + .4 * np.sin(2 * np.pi * 3.3 * t))
        x = .5 * hiss * wander + buzz * wander + .5 * hp(impulses(rng, d, 140, .8, (.5, 3)), .25)
        gate = np.ones(n)                                                # arc goes out and re-strikes
        for t0 in rng.uniform(.4, d - .3, 4):
            i, L = int(t0 * SR), int(rng.uniform(.06, .16) * SR); gate[i:i + L] *= .04
            r = rng.standard_normal(600) * np.exp(-np.arange(600) / 120) * 4; x[i + L:i + L + 600] += r
        x *= gate
    a = int(.04 * SR); x[:a] *= np.linspace(0, 1, a); x[-a * 3:] *= np.linspace(1, 0, a * 3)   # strike in, fade out
    x = x / (np.sqrt((x ** 2).mean()) + 1e-9) * .16                     # equal loudness (RMS)
    return np.tanh(x * 1.4) / 1.4                                       # soft-clip the peaks

if __name__ == '__main__':
    for i, k in enumerate(['alto', 'bueno', 'largo'], 1):   # order in the reel: 1 = too hot, 2 = good, 3 = long arc
        y = weld(k, seed=i)
        assert np.isfinite(y).all() and np.abs(y).max() < 1
        with wave.open(f'weld_{i}_{k}.wav', 'wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((y * 32767).astype(np.int16).tobytes())
        print(k, 'rms', round(float(np.sqrt((y ** 2).mean())), 3), 'peak', round(float(np.abs(y).max()), 3))
