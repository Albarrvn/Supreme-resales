import sys; sys.path.insert(0, "../_lemo")
from sfx import *
st = lambda k: S[k]["start"]
add(0, thud(), 1.2); add(0, crack(), .6); add(.03, ding(1568), .45)
whooshes()
add(W('hook', 2), crack(), .7); add(W('hook', 9), thud(), .8); add(W('hook', 11), thud(), .8); add(W('hook', 11) + .03, ding(1568), .4)
add(st('empujar'), pop(), .7); add(W('empujar', 2), crackle(3.0), .45); add(W('empujar', 18), ding(1318), .4)
add(st('jalar'), pop(), .7); add(W('jalar', 2), crackle(3.0), .45); add(W('jalar', 18), ding(1318), .4)
add(st('regla'), thud(), .8); add(W('regla', 3), ding(1760), .45); add(W('regla', 8), pop(), .6); add(W('regla', 14), pop(), .6)
add(W('mig', 7), pop(), .6); add(W('mig', 9), pop(), .6); add(W('mig', 11), ding(1568), .45)
add(st('cierre') + .05, sweep(.5), .3); add(W('cierre', 5), thud(), .9); add(W('cierre', 5), pop(), .7); add(W('cierre', 8), ding(2093), .6)
write_mix(drops=(st('regla'),))
