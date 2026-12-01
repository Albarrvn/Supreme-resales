import sys, json; sys.path.insert(0, '../_lemo')
from sfx import *
from weld import weld
G = json.load(open('timing.json'))['gaps']
WELD = {1: weld('alto', seed=1) * 1.25, 2: weld('bueno', seed=2), 3: weld('largo', seed=3)}   # too-hot one plays a bit louder, like in real life
extra = np.zeros(len(sfx))
def put(t0, x, g=1.):
    i = int(t0 * SR); n = min(len(x), len(extra) - i)
    if n > 0: extra[i:i + n] += x[:n] * g
for n, k in ((1, 's1'), (2, 's2'), (3, 's3')): put(G[k][0], WELD[n], 1.5)                       # the test sounds, music muted
for n, k in ((1, 'r1'), (2, 'r2'), (3, 'r3')): put(S[k]['start'] + W(k, 2) - S[k]['start'], WELD[n][:int(1.8 * SR)] * np.linspace(1, 0, int(1.8 * SR)), .8)  # short replay at "ese…"
put(W('truco', 9), WELD[2][:int(1.5 * SR)] * np.linspace(1, 0, int(1.5 * SR)), .7)
add(0, thud(), 1.); add(0.02, ding(1318), .5)                                                       # hook hits on frame 0
for i in range(3): add(W('hook', 6) + i * .15, pop(), .7)
add(W('hook', 17), thud(), .6)
for k in ('s1', 's2', 's3'): add(S[k]['start'] - .3, sweep(.4), .6); add(S[k]['start'], thud(), .7)
def tick(f=2400): t = tt(.06); return np.sin(2 * np.pi * f * t) * env(.06, .001, 60) * .8
for i in range(3): add(G['voto'][0] + i, tick(), .9); add(G['voto'][0] + i + .5, tick(1800), .5)
for i in range(3): add(W('voto', 2 + i), pop(), .8)
add(G['voto'][1] - .05, ding(1760), .7); add(G['voto'][1] - .05, thud(), .7)
add(S['r1']['start'] + .2, crack(), .5); add(W('r1', 8), clank(), .6); add(W('r1', 11), pop(), .6)
add(S['r2']['start'] + .2, ding(1568), .7); add(W('r2', 12), ding(2093), .6)
add(S['r3']['start'] + .2, crack(), .5); add(W('r3', 10), clank(), .6); add(W('r3', 22), pop(), .6)
add(W('truco', 8), thud(), .8); add(W('truco', 8), ding(1760), .6)
for i in range(3): add(W('cierre', 2) + i * .1, pop(), .7)
add(W('cierre', 20), thud(), .9); add(W('cierre', 20), ding(2093), .7)
write_mix(drops=[S['r1']['start'], S['r2']['start'], S['r3']['start']], mutes=[(G[k][0], G[k][1]) for k in ('s1', 's2', 's3')], extra=extra)
