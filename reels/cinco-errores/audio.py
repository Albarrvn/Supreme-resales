import sys, json; sys.path.insert(0, '../_lemo')
from sfx import *
CD = json.load(open('timing.json'))['countdown']
def tick(f=2400): t = tt(.06); return np.sin(2 * np.pi * f * t) * env(.06, .001, 60) * .8
add(0, thud(), 1.); add(0.02, crack(), .5); add(0, crackle(CD[0]), .3)                   # hook hits on frame 0
add(W('hook', 13), thud(), .8); add(W('hook', 13), clank(), .4)
for i in range(5): add(CD[0] + i, tick(), .9); add(CD[0] + i + .5, tick(1800), .5)          # countdown tick-tock
add(CD[1] - .05, ding(1760), .7); add(CD[1] - .05, thud(), .6)
for k in ('e1', 'e2', 'e3', 'e4', 'e5'):
    st = S[k]['start']; add(st - .4, sweep(.5), .6); add(W(k, 1), clank(), .5); add(W(k, 2), pop(), .8)
    add(S[k]['end'] - .6, ding(1568), .6)                                                       # mistake fixed
add(W('e2', 9), crackle(1.2), .5); add(W('e3', 13), crack(), .6); add(W('e4', 10), hiss(1), .4); add(W('e5', 8), crackle(1.5), .6); add(W('e5', 13), crack(), .7)
add(S['cierre']['start'] - .2, sweep(.5), .6)
for i in range(5): add(S['cierre']['start'] + .1 + i * .12, pop(), .7)
for i in range(5): add(W('cierre', 2) + i * .08, pop(), .5)
add(W('cierre', 6), pop(), .7); add(W('cierre', 13), thud(), .9); add(W('cierre', 13), ding(2093), .7)
write_mix(drops=[W('hook', 13), CD[0]])
