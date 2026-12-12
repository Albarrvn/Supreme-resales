import sys; sys.path.insert(0, '../_lemo')
from sfx import *
st = lambda k: S[k]['start']
add(0, thud(), 1.2); add(0, crack(), .6); add(.03, ding(1568), .45)
whooshes()
for i in range(5): add(.05 + i * .1, sweep(.25), .25)
for i in range(5): add(W('hook', 8) + i * .08, pop(), .5)
for k in ('tope', 'te', 'esquina', 'solape', 'borde'):
    add(st(k) + .05, pop(), .8); add(st(k) + .2, sweep(.8), .3); add(W(k, 2), crackle(1.4), .45); add(W(k, 2) + 1.4, ding(1568), .35)
for k, w in (('tope', 5), ('tope', 8), ('te', 3), ('te', 6), ('esquina', 8), ('solape', 5), ('solape', 7), ('borde', 4), ('borde', 9)): add(W(k, w), pop(), .55)
add(W('esquina', 7), thud(), .7)
add(st('cierre') + .05, pop(), .7); add(W('cierre', 7), thud(), .9); add(W('cierre', 7), ding(2093), .6); add(W('cierre', 8), pop(), .7)
write_mix()
