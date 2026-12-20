# Series 04 • opening only

Anees confirmed the native read-aloud on 20 December 2026 and approved one Amal Suresh – Calm take for each of 14 lines and one cloud render of this hook. No full episode, alternative takes, credit top-ups or publication. Check for existing matching takes and a completed MP4 before spending anything. Do not repeat paid calls.

## Claude cloud handoff

1. Use only [hook_v1.tsv](../hook-board-v1/hook_v1.tsv), two columns without header. Follow [the performance notes](../hook-board-v1/Plan.md). Keep the wording intact. Use the project's Malayalam ElevenLabs path, Amal Suresh – Calm, eleven_v4, ml. Read h_01 mid-argument with an abrupt final word, h_04–05 inwardly, h_07 tentatively, h_10 as a vulnerable question in the same voice. Remaining lines are the narrator. No extra spoken directions.
2. Supply original unsped, unpadded voice clips in a separate cloud directory. Exactly one WAV, MP3 or M4A per ID with lowercase extension. Check each exists and has audible speech. The supplied worker applies 1.25× once, keeps all internal pauses, measures each clip and inserts the three two-second reaction holds after h_01, h_07 and h_10. The actual duration follows delivery.
3. On Claude's existing Linux cloud worker with Python 3, FFmpeg, ffprobe, Playwright and Chromium, run from this folder with absolute cloud paths for RAW_CLIPS and OUTPUT_MP4. BE is optional for an existing Chromium binary.

```sh
KNITTER_CLAUDE_CLOUD=1 python cloud_hook.py "$RAW_CLIPS" "$OUTPUT_MP4"
```

4. Verify audible Malayalam and correct order, h_01 to h_17 with intentional omissions, the final question intact, and no music. Check the cut to Meera before the end of h_01, her upward glance before h_10 and the silent reverse shot. Return the private MP4 via the usual project delivery route to videos/series-04/hook-v1.mp4. Never commit media.

The 1280×720 30 fps animation uses the original kitchen art, procedural character motion, audio-level mouth opening for dialogue only and a filtered rain bed. It does not do phoneme matching. Do not use the older study exporters. Code checked with simulated cues only. No laptop rendering.
