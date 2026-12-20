# Series 04 · പറയരുതെന്ന് അറിയാം. എന്നിട്ടും എന്തുകൊണ്ട് പറയുന്നു?

Anees approved the v2 body read-aloud and direct ElevenLabs narration. The delivered file is videos/series-04/episode-v1/Episode.html. It embeds all sound, artwork and controls. No credentials are needed for playback. Use Malayalam.srt alongside a future export at the default 1.25× timing only.

## Edit

- Use the 14 spoken lines of ../hook-board-v1/hook_v1.tsv and ../hook-preview-v1/acting.js unchanged. Then take k_01 through e_08 from scripts/series-04_emotional-flooding/narration_v2.tsv. See script_v2.md there for the claims table.
- All 99 additional recordings are complete. The replay at r_02 references k_06. Do not run body_voice.py again. The local voice folders contain per-line receipts. No media belongs in Git.
- episode.js selects the shot for each line, using its measured audio start, level and duration. The character mouth motion responds to speech amplitude on dialogue lines. letters.js contains the two Noto Sans Malayalam 900 emphasis outlines. The player uses a quiet procedural rain bed and the same steel sound in each replay.
- To refresh the player after editing the code, run python episodes/series-04/episode-v1/package_episode.py with both existing voice folders present. This only packages files. It reads MP3 gapless durations, validates transcript hashes and writes the player, timing.json and Malayalam.srt in the private media folder. No video encoding or network requests.
- Review the return at nine and the separate apology in sequence. The closing morning image is an illustrative follow-up. Captions are optional. The player is an offline cut for review, with no video upload or MP4 export.

