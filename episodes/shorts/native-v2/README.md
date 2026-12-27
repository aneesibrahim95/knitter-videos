# Native 9:16 Shorts, v2

**Finished set. Do not make new Shorts from this template:** they would all look alike. Follow `design/make-a-short.md`.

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
| `s04_one_word` | "At least today": he hears an accusation, she means a broken promise | Series 04 |
| `s04_real_sorry` | "I was angry" is an explanation, not yet an apology | Series 04 |
| `s04_five_seconds` | The noise game: a five-second wait turns the volume down | Series 04 |
| `g05_the_wall` | Silence after a fight is a wall; a return time makes it a break | General 05 |
| `g05_always_never` | Two words turn a complaint into a verdict on a person | General 05 |
| `g05_ninety_four` | Where the "94% divorce prediction" really came from | General 05 |
| `g04_one_sentence` | The son says it: love and the limit in one sentence | General 04 |
| `g04_who_moves` | Who used to move house after a wedding, and who does now | General 04 |
| `g06_new_bride` | Faisal remembers the bride he left seven years ago | General 06 |
| `g06_one_more_year` | "One more year" on two clocks | General 06 |
| `k01_who_sleeps` | Anoop counted rooms, not who would sleep in them | Kerala 01 |
| `k01_hostel_lottery` | The hostel draw: the building did not decide happiness | Kerala 01 |
| `s01_missing_line` | The line missing from Rajan's health report | Series 01 redo |
| `s01_at_eighty` | What at fifty predicted a healthy eighty | Series 01 redo |
| `s02_porutham` | Matching temperaments explain under one per cent | Series 02 redo |
| `s03_ball` | The online ball game where nobody throws to you | Series 03 |
| `g03_one_boat` | One couple, one boat: hull, weather, rowing | General 03 |
| `g03_headline` | "30,000 divorces" counts petitions, not divorces | General 03 |

General 01 is left out until its wrong lines are fixed. Kerala 02 is left out because its narration exists only as
chapter-long takes, and takes are never cut. General 05 captions follow `episodes/general-05/narration_final.tsv`.

## Files

- `stories.json`: which approved Amal takes each story uses, the pauses and the caption phrases.
- `build_audio.py`: joins whole takes (1.25x, never cut inside a take) and writes `data/<id>.json`. Uses no ElevenLabs credits.
- `kit.js`: characters, expressions, lip sync, props, captions, safe-zone guide.
- `cast.js`: looks and set pieces shared by the second batch (everything after `g03_for_the_child`).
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
