# Voz clonada del creador (@luisgabb17)

- `referencia.flac`: 21 s of the creator's ElevenLabs voice (v4, Dec 2026; silence trimmed, -18 LUFS). Older references: `referencia_v3.flac`, `referencia_vieja.flac`. Use only for this creator's own videos.
- `voz.py`: Chatterbox Multilingual (MIT license, free, runs on CPU, about 8x slower than real time). One take per line of `SHOTS.txt`; Whisper transcribes each take and retries up to 4 times until every word matches.
- Each take is also rejected if it runs longer than 0.6 s per word + 1.5 s, since Chatterbox sometimes adds babble that Whisper ignores.
- Energy: `EX=1.0` (default, energetic). 0.5 is calm. Above about 1.2 the intonation can turn odd. Then speed it up with `build_voice.py REEL --tempo 1.08`.

## Setup (once per new machine), in a venv outside the repo
```
python3 -m venv cbx && . cbx/bin/activate
pip install torch==2.6.0 torchaudio==2.6.0 --index-url https://download.pytorch.org/whl/cpu
pip install chatterbox-tts==0.1.7 faster-whisper --extra-index-url https://download.pytorch.org/whl/cpu
```

## Per reel
```
python reels/_lemo/voz/voz.py reels/_lemo/voz/referencia.flac reels/<reel>     # -> raw.wav
python3 shorts/build_voice.py reels/<reel> --tempo 1.08                       # -> voiceover.wav + src/timing.json
```
