# SFX for a pizarra story reel: impact on the hook, whoosh per cut, pop per shot, thud when each shot's box pops
# (box word read from story.js lines "key: { ... box: ['TEXT', 'word'] ..."), sweep + ding on the close. Run from the reel dir.
import sys, re, unicodedata, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '_lemo'))
from sfx import *
nm = lambda s: re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode())
def wi(k, w, n=0): h = [i for i, x in enumerate(S[k]['text'].split()) if nm(x) == nm(w)]; return h[n] if h else 0
boxes = dict(re.findall(r"^\s*(\w+): \{.*?box: \['[^']*', '([^']*)'", open('story.js', encoding='utf-8').read(), re.M))
add(0, thud(), 1.2); add(0, crack(), .6); add(.03, ding(1568), .45)
whooshes()
for k in KEYS[1:]: add(S[k]['start'], pop(), .5)
for k, w in boxes.items():
    if k in S: add(W(k, wi(k, w)), thud(), .75); add(W(k, wi(k, w)) + .03, ding(1568), .3)
add(S[KEYS[-1]]['start'] + .05, sweep(.5), .3); add(S[KEYS[-1]]['end'] - .3, ding(2093), .6)
write_mix(drops=(S[KEYS[1]]['start'],))
