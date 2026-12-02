#!/bin/sh
# MJ vs LBJ: voices from ../voices/lebron41 (voice.py + asr.py lebron41), then frames → chiptune mix → master
set -e
LIB=${LIB:-/root/lemo-opuscar}; export LIB
HERE=$(cd "$(dirname "$0")" && pwd); mkdir -p "$HERE/out" "$HERE/voices"
VOICE=${VOICE:-lebron41_el}
rm -f "$HERE/voices/"*.wav
# TEMPO (default 1.06) keeps the 56 s take under a minute; pitch is kept; durations re-measured
for f in "$HERE/../voices/$VOICE/"*.wav; do ffmpeg -nostdin -v error -y -i "$f" -filter:a atempo=${TEMPO:-1.06} "$HERE/voices/$(basename "$f")"; done
python3 -c "import json,glob,os,subprocess as s; print(json.dumps({os.path.basename(f)[:-4]: float(s.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f])) for f in glob.glob('$HERE/voices/*.wav')}))" > "$HERE/voices/dur.json"
cp "$HERE/../reels/lebron41.json" "$HERE/reel.json"
cd "$LIB"
node core/render/events.mjs "$HERE" --size 1080x1920 --out "$HERE/out/events.json"
node core/render/video.mjs "$HERE" --size 1080x1920 --fps 24 --workers 4 --out "$HERE/out/video.mp4"
"$LIB/.venv/bin/python" "$HERE/mix.py"
sh "$HERE/../mux6.sh" "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/lebron-41.mp4"
