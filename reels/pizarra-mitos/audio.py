import sys; sys.path.insert(0, "../_lemo")
from sfx import *
st = lambda k: S[k]["start"]
add(0, thud(), 1.2); add(0, crack(), .6); add(.03, ding(1568), .45)
whooshes()
def falso(k, w): add(W(k, w), crack(), .9); add(W(k, w), thud(), .9)
def close(wc): add(st("cierre") + .05, sweep(.5), .3); add(W("cierre", wc), thud(), .9); add(W("cierre", wc), pop(), .7); add(W("cierre", wc + 1), ding(2093), .6)
[add(W('hook', 8) + i * .2, pop(), .6) for i in range(3)]; add(W('hook', 13), thud(), .8)
add(st('leche'), pop(), .6); add(st('leche') + .8, hiss(1.5), .25); falso('leche', 8); add(W('leche', 20), ding(1568), .5)
add(st('lado'), crackle(2.0), .4); falso('lado', 10); add(W('lado', 12), sweep(.6), .4); add(W('lado', 16), crack(), .6)
add(st('gafas'), pop(), .6); falso('gafas', 7); add(W('gafas', 14), ding(1760), .5)
close(3)
write_mix(drops=(W('leche', 8), W('lado', 10), W('gafas', 7)))
