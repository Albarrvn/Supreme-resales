# Word times for build_voice.py: Whisper word timestamps on raw.wav, then each heard word is swapped for the
# script word it matches (difflib), so digits ("3") and misspellings line up with SHOTS.txt.
# usage (cbx venv): python asr_align.py REEL_DIR   -> REEL_DIR/raw_words.json  [[start, end, word], ...]
import sys, json, re, unicodedata, difflib, subprocess, numpy as np
from faster_whisper import WhisperModel
d = sys.argv[1]
nm = lambda s: re.sub(r'[^a-z0-9]', '', unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode())
script = [w for l in open(f'{d}/SHOTS.txt', encoding='utf-8') if '|' in l for w in l.split('|', 1)[1].split()]
segs, _ = WhisperModel('small', device='cpu', compute_type='int8').transcribe(np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{d}/raw.wav', '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32),  # decode with ffmpeg: the PyAV build here rejects faster_whisper's open() args
     language='es', word_timestamps=True, beam_size=5)
heard = [[w.start, w.end, w.word.strip()] for s in segs for w in s.words if w.word.strip()]
out = []
for op, a0, a1, b0, b1 in difflib.SequenceMatcher(None, [nm(w[2]) for w in heard], [nm(w) for w in script], autojunk=False).get_opcodes():
    if op == 'equal': out += [[heard[a0 + i][0], heard[a0 + i][1], script[b0 + i]] for i in range(a1 - a0)]
    elif b1 > b0:  # replaced or missing words share the heard time span of the gap
        s = heard[a0][0] if a0 < len(heard) else (out[-1][1] if out else 0); e = heard[a1 - 1][1] if a1 > a0 else s + .12 * (b1 - b0)
        st = (e - s) / (b1 - b0); out += [[s + i * st, s + (i + 1) * st, script[b0 + i]] for i in range(b1 - b0)]
for i in range(1, len(out)): out[i][0] = max(out[i][0], out[i - 1][1] - .01); out[i][1] = max(out[i][1], out[i][0] + .02)  # monotonic
assert len(out) == len(script), (len(out), len(script))
json.dump(out, open(f'{d}/raw_words.json', 'w')); print('aligned', len(out), 'of', len(heard), 'heard')
