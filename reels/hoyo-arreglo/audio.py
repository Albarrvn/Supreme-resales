import sys; sys.path.insert(0, '../_lemo')
from sfx import *
add(0, thud(), 1.); add(0.02, crack(), .5); add(0, crackle(W('hook', 9)), .45)                 # hook: arc burning the hole from frame 0
add(W('hook', 9), thud(), 1.); add(W('hook', 9), clank(), .6); add(W('hook', 11), ding(1568), .5)
whooshes()
add(W('porque', 4), pop(), .6); add(W('porque', 8), pop(), .6); add(W('porque', 14), thud(), .6)
add(W('paso1', 2), sweep(1.), .5); add(W('paso1', 6), ding(1760), .5)
add(W('paso2', 2), pop(), .6)
t0 = W('paso2', 6); n = 13; step = (S['paso2']['end'] - t0) / n
for i in range(n): add(t0 + i * step, crackle(step * .45), .45); add(t0 + i * step + step * .5, hiss(.25), .25)   # tack… cool… tack
add(W('paso3', 7), sweep(.7), .5); add(W('paso3', 11), clank(), .5); add(W('paso3', 12), pop(), .6); add(W('paso3', 19), ding(1760), .5)
for i in range(8): add(cut('cierre') + i * .2, crackle(.12), .35)
add(W('cierre', 6), ding(1568), .7); add(W('cierre', 12), pop(), .7); add(W('cierre', 16), pop(), .7)
add(W('cierre', 19), thud(), .9); add(W('cierre', 19), ding(2093), .7)
write_mix(drops=[W('hook', 9)])
