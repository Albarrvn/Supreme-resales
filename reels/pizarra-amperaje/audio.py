import sys; sys.path.insert(0, "../_lemo")
from sfx import *
st = lambda k: S[k]["start"]
add(0, thud(), 1.2); add(0, crack(), .6); add(.03, ding(1568), .45)
whooshes()
def falso(k, w): add(W(k, w), crack(), .9); add(W(k, w), thud(), .9)
def close(wc): add(st("cierre") + .05, sweep(.5), .3); add(W("cierre", wc), thud(), .9); add(W("cierre", wc), pop(), .7); add(W("cierre", wc + 1), ding(2093), .6)
add(.1, sweep(.8), .3); add(W('hook', 5), thud(), .8)
add(st('regla'), pop(), .6); add(W('regla', 2), sweep(.4), .3); add(W('regla', 9), thud(), .9); add(W('regla', 9) + .03, ding(1568), .45)
add(W('ejemplo', 4), pop(), .6); add(W('ejemplo', 11), sweep(.8), .4); add(W('ejemplo', 11) + .7, thud(), 1.0); add(W('ejemplo', 11) + .73, ding(2093), .55)
[add(W('otros', w), pop(), .6) for w in (2, 5, 9, 12)]
add(W('ajusta', 2), pop(), .6); add(W('ajusta', 8), sweep(.4), .35); add(W('ajusta', 8), ding(1760), .4); add(W('ajusta', 13), sweep(.4), .35); add(W('ajusta', 13), ding(880), .4)
close(8)
write_mix(drops=(W('ejemplo', 11) + .7,))
