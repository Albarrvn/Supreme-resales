import sys; sys.path.insert(0, "../_lemo")
from sfx import *
st = lambda k: S[k]["start"]
add(0, thud(), 1.2); add(0, crack(), .6); add(.03, ding(1568), .45)
whooshes()
add(W('hook', 1), pop(), .6); add(W('hook', 10), thud(), .7); add(W('hook', 16), pop(), .6); add(W('hook', 17), pop(), .6); add(W('hook', 19), pop(), .6)
for i in (10, 11, 12): add(W('pausa', i), thud(), .7); add(W('pausa', i) + .02, ding(1046), .3)
add(st('a'), pop(), .7); add(W('a', 8), crackle(1.2), .45); add(W('a', 10), crack(), .8); add(W('a', 11), thud(), .8)
add(st('c'), pop(), .7); add(W('c', 9), crackle(1.4), .6); add(W('c', 10), crack(), .8); add(W('c', 11), thud(), .8)
add(W('b', 4), thud(), .9); add(W('b', 4) + .03, ding(1760), .55); add(W('b', 12), crackle(1.0), .35); add(W('b', 13), ding(2093), .45)
add(st('cierre') + .05, sweep(.5), .3); add(W('cierre', 2), thud(), .9); add(W('cierre', 2), pop(), .7); add(W('cierre', 5), ding(2093), .6)
write_mix(drops=(W('b', 4),))
