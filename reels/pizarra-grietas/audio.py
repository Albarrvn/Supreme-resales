import sys; sys.path.insert(0, '../_lemo')
from sfx import *
st = lambda k: S[k]['start']
add(0, thud(), 1.2); add(0, crack(), .6); add(.03, ding(1568), .45)
whooshes()
add(.05, crack(), .8); add(W('hook', 2), sweep(.5), .35); add(W('hook', 7), sweep(.3), .4); add(W('hook', 9), pop(), .6)
add(st('frio'), pop(), .7); add(W('frio', 5), hiss(1.0), .4); add(W('frio', 15), crack(), .8); add(W('frio', 17), thud(), .8)
add(W('precalentar', 5), hiss(1.6), .45); add(W('precalentar', 6), thud(), .8); add(W('precalentar', 6) + .03, ding(1568), .4)
add(st('hidrogeno'), pop(), .7); add(W('hidrogeno', 5), pop(), .5); add(W('hidrogeno', 8), sweep(.8), .35); add(W('hidrogeno', 15), crack(), .8); add(W('hidrogeno', 17), thud(), .8)
add(st('horno') + .1, sweep(.8), .3); add(W('horno', 3), pop(), .6); add(W('horno', 10), thud(), .8); add(W('horno', 10) + .03, ding(1760), .45)
add(st('crater'), pop(), .7); add(W('crater', 3), crackle(1.5), .45); add(W('crater', 8), thud(), .6); add(W('crater', 14), crack(), .8); add(W('crater', 15), ding(2093), .55)
add(st('cierre') + .05, sweep(.5), .3); add(W('cierre', 6), thud(), .9); add(W('cierre', 6), pop(), .7); add(W('cierre', 7), ding(2093), .6)
write_mix()
