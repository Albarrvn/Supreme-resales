import sys, re, unicodedata; sys.path.insert(0, "../_lemo")
from sfx import *
st = lambda k: S[k]["start"]
nm = lambda s: re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode())
def wi(k, w, n=0): h = [i for i, x in enumerate(S[k]['text'].split()) if nm(x) == w]; return h[n] if h else 0
add(0, thud(), 1.2); add(0, crack(), .6); add(.03, ding(1568), .45)
whooshes()
qs = [k for k in KEYS if k[0] == 'q']
for k in qs:
    r = 'r' + k[1:]; n = S[k]['words']
    add(st(k), pop(), .6)
    for i in (3, 2, 1): add(W(k, n - i), thud(), .7); add(W(k, n - i) + .02, ding(1046), .3)
    add(st(r), ding(2093), .55); add(st(r), pop(), .7); add(W(r, 2), thud(), .6)
add(st("cierre") + .05, sweep(.5), .3)
add(W("cierre", wi("cierre", "comenta")), thud(), .9); add(W("cierre", wi("cierre", "comenta", -1)), pop(), .8); add(W("cierre", wi("cierre", "comenta", -1)) + .05, ding(2093), .6)
write_mix(drops=(st(qs[0]),))
