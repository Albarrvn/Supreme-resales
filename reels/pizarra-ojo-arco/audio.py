import sys; sys.path.insert(0, '../_lemo')
from sfx import *
st = lambda k: S[k]['start']
add(0, thud(), 1.2); add(0, crack(), .6); add(.03, ding(1568), .45)
whooshes()
add(.1, crackle(1.0), .3); add(W('hook', 3), pop(), .6); add(W('hook', 8), ding(880), .45); add(W('hook', 13), hiss(.8), .35); add(W('hook', 17), sweep(.5), .3)
add(st('luz') + .4, crackle(3.5), .4); add(W('luz', 5), pop(), .6); add(W('luz', 7), sweep(.8), .4); add(W('luz', 11), thud(), .6)
add(st('quema') + .1, sweep(.7), .3); add(W('quema', 2), hiss(1.2), .4); add(W('quema', 12), pop(), .6); add(W('quema', 13), ding(1319), .4)
add(W('tarde', 3), pop(), .5); add(W('tarde', 9), thud(), .9); add(W('tarde', 9), crack(), .5); add(W('tarde', 13), ding(660), .4)
add(st('otros') + .3, crackle(3.5), .35); add(W('otros', 8), pop(), .6); add(W('otros', 15), pop(), .6)
for w, f in ((3, 1319), (7, 1568), (10, 2093)): add(W('arreglo', w) + .1, ding(f), .5)
add(W('arreglo', 15), thud(), .8)
add(st('cierre') + .05, sweep(.5), .3); add(W('cierre', 6), thud(), .9); add(W('cierre', 6), pop(), .7); add(W('cierre', 7), ding(2093), .6)
write_mix()
