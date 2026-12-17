import sys; sys.path.insert(0, "../_lemo")
from sfx import *
st = lambda k: S[k]["start"]
add(0, thud(), 1.2); add(0, crack(), .6); add(.03, ding(1568), .45)
whooshes()
def falso(k, w): add(W(k, w), crack(), .9); add(W(k, w), thud(), .9)
def close(wc): add(st("cierre") + .05, sweep(.5), .3); add(W("cierre", wc), thud(), .9); add(W("cierre", wc), pop(), .7); add(W("cierre", wc + 1), ding(2093), .6)
[add(W('hook', 9) + i * .15, pop(), .6) for i in range(3)]; add(W('hook', 12), thud(), .7)
for k in ('dcmas', 'dcmenos', 'ac'): add(st(k), thud(), .7); add(st(k) + .6, crackle(2.0), .35); add(W(k, 5), pop(), .6)
add(W('dcmas', 7), thud(), .8); add(W('dcmas', 11), ding(1568), .45)
add(W('dcmenos', 7), crackle(1.2), .45); add(W('dcmenos', 11), pop(), .6); add(W('dcmenos', 15), ding(1318), .45)
add(W('ac', 1), sweep(1.0), .35); add(W('ac', 8), pop(), .6); add(W('ac', 14), ding(1760), .5)
[add(W('cierre', w), pop(), .6) for w in (5, 7, 9)]; close(10)
write_mix(drops=(st('dcmas'),))
