# General 22: who needs love more

Script: `scripts/general-22_who-needs-love-more/`. Anees approved the script, the look and the voice spend on 27 Dec 2026.

- `art/cast.js`, `art/sets.js`: the people, rooms and 16 approved still boards.
- `art/scenes.js`: every shot. The `SH22` table maps narration clips to shots, palettes and dissolves.
- `art/film.cjs` loads pravasi-03 to 05 and this episode inside nested functions, because some names repeat.
- `sfx.py`: quiet effects, tied to narration line ids.

**Voice: recorded. Never record it again.** 127 clips, one take each, no tone tags, 4,080.5 credits. The takes are not in this public repo. Anees has them as `general-22_voice-takes.zip`; unpack to `videos/general-22/voice/`, which gives `videos/general-22/voice/raw-final/*.mp3`. Any new or changed line needs Anees's yes to the text and credits first.

Render in the cloud, never on the laptop:

    python tools/make-video/submit_render.py general-22 --script general-22_who-needs-love-more --voice videos/general-22/voice/raw-final

Add `--stills mid.5` for one still per shot. The film runs 9:45. The last 6.3 seconds keep the right side empty for the end screen.

Anees approved the full cut without corrections. Published on 27 December 2026 with D3B and Malayalam captions. See [the release details](UPLOAD_KIT.md) and [the public video](https://youtu.be/UgCM7edRcz8).
