import sys; sys.path.insert(0, "../_lemo")
from sfx import *
st = lambda k: S[k]["start"]
add(0, thud(), 1.2); add(0, crack(), .6); add(.03, ding(1568), .45)
whooshes()
def falso(k, w): add(W(k, w), crack(), .9); add(W(k, w), thud(), .9)
def close(wc): add(st("cierre") + .05, sweep(.5), .3); add(W("cierre", wc), thud(), .9); add(W("cierre", wc), pop(), .7); add(W("cierre", wc + 1), ding(2093), .6)
add(W('hook', 6), thud(), .7); [add(W('hook', 9) + i * .12, pop(), .6) for i in range(4)]
for i in (4, 5, 6): add(W('pausa', i), thud(), .7); add(W('pausa', i) + .02, ding(1046), .3)
for k, cw in (('uno', 10), ('dos', 7), ('tres', 11), ('cuatro', 7)):
    add(st(k), pop(), .7); add(W(k, 2), thud(), .8); add(W(k, 2) + .03, ding(1568), .45); add(W(k, cw), pop(), .6)
add(W('cuatro', 3), crackle(1.0), .4)
close(5)
write_mix(drops=(st('uno'),))
