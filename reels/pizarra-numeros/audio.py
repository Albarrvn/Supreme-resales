import sys; sys.path.insert(0, "../_lemo")
from sfx import *
st = lambda k: S[k]["start"]
add(0, thud(), 1.2); add(0, crack(), .6); add(.03, ding(1568), .45)
whooshes()
def falso(k, w): add(W(k, w), crack(), .9); add(W(k, w), thud(), .9)
def close(wc): add(st("cierre") + .05, sweep(.5), .3); add(W("cierre", wc), thud(), .9); add(W("cierre", wc), pop(), .7); add(W("cierre", wc + 1), ding(2093), .6)
add(W('hook', 4), thud(), .8); add(W('hook', 17), pop(), .7)
add(st('e'), pop(), .6); add(W('e', 5), ding(1318), .4); add(W('e', 6), ding(1760), .4)
add(st('setenta'), pop(), .6); add(W('setenta', 5), thud(), .9); add(W('setenta', 5) + .03, ding(1568), .45); add(W('setenta', 7), sweep(.6), .4)
add(st('uno'), pop(), .6); add(W('uno', 7), sweep(.5), .3); [add(W('uno', w), pop(), .6) for w in (10, 11, 13)]
add(st('ocho'), pop(), .6); add(W('ocho', 7), thud(), .8); add(W('ocho', 11), hiss(1.2), .35); add(W('ocho', 14), ding(1760), .5)
[add(W('cierre', w), pop(), .6) for w in (2, 5, 9)]; close(10)
write_mix(drops=(W('setenta', 5),))
