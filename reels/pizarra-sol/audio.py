import sys; sys.path.insert(0, "../_lemo")
from sfx import *
st = lambda k: S[k]["start"]
add(0, thud(), 1.2); add(0, crack(), .6); add(.03, ding(1568), .45)
whooshes()
add(W('hook', 5), crackle(1.0), .5); add(W('hook', 10), thud(), .9); add(W('hook', 10) + .03, ding(1568), .4); add(W('hook', 14), pop(), .6)
add(st('sol'), sweep(.8), .3); add(W('sol', 5), pop(), .6); add(W('sol', 9), ding(1318), .45)
add(st('arco'), crackle(1.6), .5); add(W('arco', 6), sweep(.6), .4); add(W('arco', 9), thud(), .9); add(W('arco', 14), hiss(1.0), .4); add(W('arco', 17), ding(1760), .5)
add(st('acero'), pop(), .6); add(W('acero', 8), pop(), .6); add(W('acero', 14), thud(), 1.0); add(W('acero', 14) + .03, ding(2093), .55)
add(W('careta', 5), crack(), .7); add(W('careta', 11), pop(), .6); add(W('careta', 14), pop(), .6); add(W('careta', 15), ding(1568), .45)
add(st('cierre') + .05, sweep(.5), .3); add(W('cierre', 2), thud(), .9); add(W('cierre', 2), pop(), .7); add(W('cierre', 6), ding(2093), .6)
write_mix(drops=(W('acero', 14),))
