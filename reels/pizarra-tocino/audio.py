import sys; sys.path.insert(0, "../_lemo")
from sfx import *
st = lambda k: S[k]["start"]
add(0, thud(), 1.2); add(0, crack(), .6); add(.03, ding(1568), .45)
whooshes()
# featured weld sounds: own buffer at full level, music muted under each demo
fx = np.zeros_like(sfx)
def hissy(d): t = tt(d); return (hiss(d) * 1.6 + lp(rng.standard_normal(len(t)), .05) * 2) * np.minimum((d - t) / .2, 1)
def pops(d):
    o = np.zeros(int(d * SR))
    for x in np.sort(rng.random(9)) * (d - .3): i = int(x * SR); p = crack() * (.6 + rng.random() * .6); o[i:i + len(p)] += p[:len(o) - i]
    return o + crackle(d) * .6
add(W('hook', 10), crackle(2.2), .22, fx)
add(st('bien'), crackle(3.5), .25, fx); add(W('bien', 13), ding(1568), .45)
add(W('largo', 3), hissy(2.4), .14, fx); add(W('largo', 13), pop(), .6)
add(W('explota', 2), pops(2.6), .16, fx)
add(W('corto', 2), crackle(.5), .2, fx); add(W('corto', 3) + .1, thud(), 1.0); add(W('corto', 6), thud(), .9); add(W('corto', 6), crack(), .5)
add(st('cierre') + .05, sweep(.5), .3); add(W('cierre', 4), thud(), .9); add(W('cierre', 4), pop(), .7); add(W('cierre', 7), ding(2093), .6)
write_mix(mutes=((W('hook', 10), st('bien') + 3.5), (W('largo', 3), W('largo', 3) + 2.4), (W('explota', 2), W('explota', 2) + 2.6)), extra=fx)
