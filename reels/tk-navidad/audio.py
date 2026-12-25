# SFX for a pizarra story reel: impact on the hook, whoosh per cut, pop per shot, thud when each shot's box pops
# (box word read from story.js lines "key: { ... box: ['TEXT', 'word'] ..."), sweep + ding on the close. Run from the reel dir.
import sys, re, unicodedata, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '_lemo'))
from sfx import *
nm = lambda s: re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode())
def wi(k, w, n=0): h = [i for i, x in enumerate(S[k]['text'].split()) if nm(x) == nm(w)]; return h[n] if h else 0
boxes = dict(re.findall(r"^\s*(\w+): \{.*?box: \['[^']*', '([^']*)'", open('story.js', encoding='utf-8').read(), re.M))
add(0, thud(), 1.3); add(0, crack(), .7); add(.02, crackle(1.1), .5); add(.03, ding(1568), .45)  # hook: impact + arc buzz
whooshes()
for k in KEYS[1:]: add(S[k]['start'], pop(), .5)
for k, w in boxes.items():
    if k in S: add(W(k, wi(k, w)), clank() if k == KEYS[0] else thud(), .75); add(W(k, wi(k, w)) + .03, ding(1568), .3)
# extra hits: lines like "  key: { hits: ['w1', 'w2'], ..." -> pop + tick on each word (list items, crosses, ticks)
for k, ws in re.findall(r"^\s*(\w+): \{ hits: \[([^\]]*)\]", open('story.js', encoding='utf-8').read(), re.M):
    for w in re.findall(r"'([^']*)'", ws):
        if k in S: add(W(k, wi(k, w)) + .2, pop(), .7); add(W(k, wi(k, w)) + .22, ding(2349), .15)
add(S[KEYS[-1]]['start'] + .05, sweep(.5), .3); add(S[KEYS[-1]]['end'] - .3, ding(2093), .6)
# Christmas: sleigh bells on every 8th note (quiet bed) + a bell chord on the hook and on "Feliz Navidad"
def bells(): t = tt(.25); return sum(np.sin(2 * np.pi * f * t) for f in (2637, 3520, 4699, 5274)) * env(.25, .001, 22) * .25 + rng.standard_normal(len(t)) * env(.25, .001, 60) * .15
for i in range(int(DUR / .3)): add(i * .3 + (.03 if i % 2 else 0), bells(), .22 if i % 2 else .3)
for a in (0.05, W('final', 0)): [add(a + j * .12, ding(f), .5) for j, f in enumerate((1568, 1976, 2349, 3136))]
write_mix(drops=(S[KEYS[1]]['start'],))
