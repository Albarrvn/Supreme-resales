#!/bin/bash
# Pizarra story reel, one step at a time (run from anywhere):
#   make.sh DIR voice   -> raw_words.json, voiceover.wav, timing.json/js, mix.wav   (needs cbx venv: $CBX/bin/python)
#   make.sh DIR page    -> <name>.html (prefix.inc + story.js + story.inc)
#   make.sh DIR sheet   -> sheet.jpg (2 stills per shot)
#   make.sh DIR final   -> <name>_final.mp4 (render + mix + end card) and miniatura.jpg
set -e; ME=$(readlink -f "$0"); D=$(cd "$1" && pwd); R=$(cd "$(dirname "$0")/.." && pwd); N=$(basename "$D"); CBX=${CBX:-/tmp/claude-0/s/781709238037/scratchpad/cbx}
cd "$D"; for f in render.js stills.js poppins800.ttf poppins900.ttf; do [ -f $f ] || cp "$R/pizarra-examen/$f" .; done
case $2 in
voice) "$CBX/bin/python" "$R/_lemo/voz/asr_align.py" . && python3 "$R/../shorts/build_voice.py" . --tempo 1.08 --gap 0.3 | tail -1
  cp src/timing.json timing.json && (echo -n "window.TIMING="; cat timing.json) > timing.js && python3 audio.py | tail -1 ;;
est) python3 -c "  # rough timing before the voice exists (0.4 s per word)
import json;t=.15;sh=[]
for l in open('SHOTS.txt',encoding='utf-8'):
  if '|' not in l: continue
  k,x=[s.strip() for s in l.split('|',1)];d=.4*len(x.split());sh.append(dict(key=k,start=round(t,2),end=round(t+d,2),words=len(x.split()),text=x));t+=d+.3
json.dump(dict(fps=30,duration=round(t+.5,2),shots=sh),open('timing.json','w'))"; (echo -n "window.TIMING="; cat timing.json) > timing.js ;;
page) cat "$R/_pizarra/prefix.inc" story.js "$R/_pizarra/story.inc" > $N.html ;;
sheet) "$ME" "$D" page; TS=$(python3 -c "
import json;d=json.load(open('timing.json'));print(' '.join(f\"{s['start']+.5*(s['end']-s['start']):.2f} {s['end']-.1:.2f}\" for s in d['shots']))")
  rm -f st_*.jpg; PAGE=$N.html node stills.js 0.02 $TS | grep ERR || true
  python3 -c "
import glob;from PIL import Image
f=sorted(glob.glob('st_*.jpg'),key=lambda x:float(x[3:-4]));c=8;r=(len(f)+c-1)//c;im=Image.new('RGB',(216*c,384*r))
for i,x in enumerate(f): im.paste(Image.open(x).resize((216,384)),((i%c)*216,(i//c)*384))
im.save('sheet.jpg')"; rm -f st_*.jpg ;;
final) "$ME" "$D" page; DUR=$(python3 -c "import json;print(json.load(open('timing.json'))['duration'])")
  PAGE=$N.html DUR=$DUR FPS=60 SCALE=2 CRF=16 OUT=video_hd.mp4 node render.js > render.log 2>&1
  ffmpeg -y -v error -i video_hd.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -shortest sin_cierre.mp4
  "$R/endcard/add_endcard.sh" sin_cierre.mp4 ${N}_final.mp4 && rm -f video_hd.mp4 sin_cierre.mp4
  TH=$(python3 -c "import json;print(round(json.load(open('timing.json'))['shots'][0]['end']-.1,2))")
  sed 's/^function render(t) {/function caption(){return "";}\nfunction render(t) {/' $N.html > th.html && PAGE=th.html node stills.js $TH >/dev/null && mv st_$TH.jpg miniatura.jpg && rm th.html
  echo FINAL_OK $N ;;
esac
