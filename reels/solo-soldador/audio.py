import sys; sys.path.insert(0, '../_lemo')
from sfx import *
add(0, thud(), 1.); add(0.02, crack(), .5); add(0, ding(1568), .5)                                  # hook hits on frame 0
add(W('hook', 4), pop(), .7)
whooshes()
for k in ('c1', 'c2', 'c3', 'c4', 'c5', 'c6'): add(S[k]['end'] - .4, ding(1760), .45)             # counter tick ✓
add(W('c1', 7), sweep(1.2), .5)
for i in range(6): add(W('c2', 4) + i * .12, pop(), .35)
add(W('c2', 6), thud(), .7); add(W('c2', 11), ding(1318), .4)
add(W('c3', 1), crackle(W('c3', 7) - W('c3', 1)), .3); add(W('c3', 7), hiss(.5), .6); add(W('c3', 10), thud(), .7)
for i in range(6): add(W('c3', 10) + i * .22, pop(), .4)
add(W('c4', 2), sweep(.5), .5); add(W('c4', 9), pop(), .7); add(W('c4', 16), thud(), .9); add(W('c4', 16), clank(), .4)
add(W('c5', 1) + .4, hiss(1.2), .9); add(W('c5', 1) + .4, thud(), .8); add(W('c5', 9), thud(), .8)
add(W('c6', 2), sweep(.8), .4); add(W('c6', 7), hiss(1.5), .3); add(W('c6', 9), pop(), .6)
for i in range(6): add(W('cierre', 4) + i * .08, pop(), .5)
add(W('cierre', 8), pop(), .7); add(W('cierre', 16), thud(), .9); add(W('cierre', 16), ding(2093), .7)
write_mix(drops=[W('c4', 16), W('c5', 1) + .4])
