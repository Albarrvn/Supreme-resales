import sys; sys.path.insert(0, "../_lemo")
from sfx import *
st = lambda k: S[k]["start"]
add(0, thud(), 1.2); add(0, crack(), .6); add(.03, ding(1568), .45)
whooshes()
add(W('hook', 5), pop(), .6); add(W('hook', 11), thud(), .8); add(W('hook', 11), sweep(.4), .3); add(W('hook', 15), pop(), .6)
add(st('zinc'), pop(), .6); add(W('zinc', 6), ding(1318), .4); add(W('zinc', 11), pop(), .6)
add(st('humo'), crackle(2.2), .5); add(W('humo', 6), hiss(1.4), .45); add(W('humo', 10), sweep(.9), .4)
add(W('fiebre', 7), thud(), 1.0); add(W('fiebre', 7) + .03, ding(880), .45); add(W('fiebre', 10), pop(), .6); add(W('fiebre', 11), pop(), .6); add(W('fiebre', 15), pop(), .6); add(W('fiebre', 16), thud(), .7)
add(W('proteger', 2), hiss(1.2), .35); add(W('proteger', 3), pop(), .6); add(W('proteger', 12), pop(), .6); add(W('proteger', 16), pop(), .6); add(W('proteger', 24), ding(1568), .45)
add(st('cierre') + .05, sweep(.5), .3); add(W('cierre', 8), thud(), .9); add(W('cierre', 8), pop(), .7); add(W('cierre', 10), ding(2093), .6)
write_mix(drops=(W('fiebre', 7),))
