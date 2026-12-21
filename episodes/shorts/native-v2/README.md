# Native 9:16 Shorts, v2

One 1080x1920 MP4 per story for both YouTube Shorts and Instagram Reels. Every frame is drawn for the
vertical frame; nothing is cropped from a 16:9 episode. No platform wording, handles or arrows.

| id | Story | Narration taken from |
| --- | --- | --- |
| `s04_come_back` | Manu and Meera: a pause that comes with "I will come back" | Series 04 |
| `g06_best_version` | Sajna and Faisal each hide the hard part on calls | General 06 |
| `m01_worry_time` | Bindu gives her night worries a fixed time | Mind Toolkit 01 |
| `g03_silent_table` | Anu and Jithin do not fight; the water still rises | General 03 |
| `g04_postman` | Arun stops carrying complaints between two rooms | General 04 |
| `g05_fever_medicine` | The forgotten medicine, said two ways | General 05 |
| `g05_kuthuvakku` | The joke that says "I am above you" | General 05 |
| `s01_two_worlds` | Rajan and Leela, one roof, two worlds | Series 01 redo |
| `s02_wet_towel` | Arjun traces his anger back to the office | Series 02 redo |
| `s03_ok` | Sneha reads one "OK" all afternoon | Series 03 |
| `k01_empty_rooms` | Leela teacher lights four empty bedrooms | Kerala 01 |

General 01 is left out until its wrong lines are fixed.

## Files

- `stories.json`: which approved Amal takes each story uses, the pauses and the caption phrases.
- `build_audio.py`: joins whole takes (1.25x, never cut inside a take) and writes `data/<id>.json`. Uses no ElevenLabs credits.
- `kit.js`: characters, expressions, lip sync, props, captions, safe-zone guide.
- `stories/<id>.js`: the scenes, drawn as a pure function of time.
- `render.cjs`: stills and MP4. Refuses to run on Windows, because renders are cloud only.
- `make_srt.py`: subtitle files from the caption times.

## Rebuild (cloud)

```
VOICE_ROOT=<copy of the PC videos folder> OUT=<dir> python3 build_audio.py [id ...]
node render.cjs still <id> <dir> 1,5,9 guide     # guide shows x 70-920, y 220-1480
node render.cjs video <id> <OUT>
python3 make_srt.py <OUT>/srt
```
