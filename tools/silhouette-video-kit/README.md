# Silhouette video kit

Starter kit for the channel's video style (used by the `malayalam-silhouette-video` skill).

- `remotion/` Remotion 4.0.547 project. `src/art.tsx` = motif library (people, palms, grass, hills, clouds, birds, hall, pandal, Kerala house, vallam, water, rain, stars, nilavilakku, phone glow, bus). `src/ExampleColdOpen.tsx` = the approved 30-s General 01 cold open (camera/Layer/Glow/Haze/BigNumber/LocationTag helpers live here). `src/demo/Gallery.tsx` = motif test sheet.
- `pc/tts_elevenlabs.py` ElevenLabs narration, one clip per sentence (run on the PC; Amal Suresh voice by default).
- `cloud/assemble_voice.py` joins clips with gaps, writes timings.json.
- `cloud/music_pad.py` synthesised pad (placeholder music) with moods.
- `cloud/mix.sh` voice + music mix at YouTube loudness.

Setup in a fresh container: `cd remotion && npm ci`. Render with `--browser-executable=/opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell`.
