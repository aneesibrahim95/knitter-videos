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
| `g02_two_doors` | One forwarded message lands in two neighbouring houses | General 02 |
| `g02_no_returns` | The umbrella shop that takes nothing back | General 02 |
| `g06_leave_week` | Three questions in the second week of leave | General 06 |
| `m01_two_am` | At 1:45 every worry is a door onto more doors | Mind Toolkit 01 |
| `g04_same_fear` | Mother and wife share one fear | General 04 |
| `g03_for_the_child` | "Bear it for the children", from the child's height | General 03 |

General 01 is left out until its wrong lines are fixed. Kerala 02 is left out because its narration exists only as
chapter-long takes, and takes are never cut. General 05 captions follow `episodes/general-05/narration_final.tsv`.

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
node render.cjs check <id>                       # text outside the safe zone
node render.cjs video <id> <OUT>
python3 make_srt.py <OUT>/srt
```
