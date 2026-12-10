import sys; sys.path.insert(0, '../_lemo')
from sfx import *
add(0, thud(), 1.2); add(0, crack(), .6); add(.03, ding(1568), .45)
for i in range(3): add(.15 + i * .12, pop(), .55)
add(W('hook', 4), pop(), .7); add(W('hook', 9), pop(), .7); add(W('hook', 9) + .03, ding(1760), .3)
whooshes()
for n, (h1, h2, q) in {1: (5, 8, 10), 2: (6, 9, 13), 3: (5, 8, 10)}.items():
    c, r = f'c{n}', f'r{n}'
    add(cut(c) + .1, pop(), .6); add(W(c, h1), pop(), .55); add(W(c, h2), pop(), .55)
    a, b = W(c, q), cut(r)
    for i in range(3): add(a + i * (b - a) / 3, ding(880), .35); add(a + i * (b - a) / 3, pop(), .4)
    add(cut(r) + .05, thud(), 1.1); add(cut(r) + .05, crack(), .4)
    for i, f in enumerate((1047, 1319, 1568, 2093)): add(cut(r) + .1 + i * .08, ding(f), .45)
    add(cut(r) + .15, clank(), .25)
for i in range(6): add(W('r1', 3) + i * .18, clank(), .35)
for i in range(3): add(W('cierre', 2 + i * 1.5), pop(), .6)
add(W('cierre', 7), pop(), .7); add(W('cierre', 8), thud(), .9); add(W('cierre', 8), ding(2093), .6)
write_mix(drops=[cut('r1') + .05])
