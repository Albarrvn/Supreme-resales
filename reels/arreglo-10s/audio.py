import sys; sys.path.insert(0, '../_lemo')
from sfx import *
D = {'poros': (4, [5, 8, 12, 18]), 'socav': (6, [7, 11]), 'salp': (6, [7, 10]), 'gordo': (8, [11, 15]), 'fino': (4, [7, 11])}
add(0, thud(), 1.2); add(0, crack(), .6); add(.03, ding(1568), .45)
for i in range(int(W('hook', 4) * 4)): add(i / 4, pop(), .25)
add(W('hook', 4), thud(), .8); add(W('hook', 4) + .03, ding(2093), .45); add(W('hook', 10), pop(), .7)
whooshes()
for i, (k, (nw, fx)) in enumerate(D.items()):
    a = cut(k); b = cut(list(D)[i + 1]) if i < 4 else cut('cierre')
    for j in range(10): add(a + j * (b - a) / 10, pop(), .12)
    add(W(k, nw), thud(), .8); add(W(k, nw) + .03, ding(440), .35)
    for w in fx: add(W(k, w), pop(), .6); add(W(k, w) + .03, ding(1568), .25)
    ft = min(W(k, fx[-1]) + .6, S[k]['end'] - .55); add(ft, sweep(.5), .5); add(ft + .3, ding(2093), .45); add(ft + .38, ding(2637), .3)
for i in range(5): add(cut('cierre') + .2 + i * .1, pop(), .5)
add(W('cierre', 6), pop(), .7); add(W('cierre', 7), thud(), .9); add(W('cierre', 7), ding(2093), .6)
write_mix(drops=[W('poros', 4)])
