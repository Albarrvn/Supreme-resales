import sys; sys.path.insert(0, '../_lemo')
from sfx import *
add(0, thud(), 1.); add(0.02, crack(), .5); add(0, pop(), .8)                                       # hook hits on frame 0
add(W('hook', 8), ding(1568), .6); add(W('hook', 12), pop(), .6)
whooshes()
for i in range(6): add(W('esponja', 15) + i * .4, pop(), .35)                                       # droplets
add(W('esponja', 9), pop(), .7); add(W('esponja', 25), pop(), .7); add(W('esponja', 29), pop(), .6)
add(cut('hidro'), crackle(W('hidro', 20) - cut('hidro')), .35)
for i in range(6): add(W('hidro', 7) + i * .3, pop(), .4)
add(W('hidro', 19), thud(), .6); add(W('hidro', 22), crack(), .9); add(W('hidro', 22), thud(), .7)
add(W('compara', 3), pop(), .7); add(W('compara', 5), crackle(W('compara', 9) - W('compara', 5)), .35); add(W('compara', 7), ding(1568), .5)
add(W('compara', 9), pop(), .7); add(W('compara', 11), crackle(S['compara']['end'] - W('compara', 11)), .7); add(W('compara', 15), clank(), .6)
add(W('horno', 3), thud(), .8); add(W('horno', 3), ding(1318), .5); add(W('horno', 11), pop(), .7); add(W('horno', 16), pop(), .6); add(W('horno', 23), pop(), .7)
add(W('ojo', 5), clank(), .7); add(W('ojo', 5), thud(), .7); add(W('ojo', 10), pop(), .6)
add(W('cierre', 6), thud(), .9); add(W('cierre', 6), ding(1568), .6); add(W('cierre', 14), pop(), .7)
add(W('cierre', 26), thud(), .9); add(W('cierre', 26), ding(2093), .7)
write_mix(drops=[W('hidro', 22), W('ojo', 5), W('cierre', 6)])
