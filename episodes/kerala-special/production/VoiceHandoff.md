# Knitter · Kerala special · v7 voice handoff

22 Dec 2026 · Anees confirmed the native read-aloud and approved all 54 lines of v1 unchanged. He authorised Claude alone to record one take per chapter, six takes maximum, 7,000 ElevenLabs credits total, no retries. No takes or charges were made by Codex. Check for existing recordings before any spend.

## Source and scope

Use the 54 rows of cues_v1.tsv in file order. Display text matches script v1 on claude/project-thread-q4pft5 and StoryStrip_v7.html. Claude owns the source script merge. The only spoken differences are the four supplied pronunciation substitutions. Keep the narrator’s delivery notes outside the spoken text. No imitation or interview audio.

| Chapter | Cues | Characters before tags | Delivery |
|---|---:|---:|---|
| h | 5 | 549 | A lived observation, then a question |
| s | 10 | 1,084 | Even pace through the work history |
| m | 7 | 910 | Give m_05 room. Let m_06 land without a sting |
| d | 14 | 1,988 | Keep the study populations and outcomes distinct |
| w | 14 | 1,594 | Let each question sound conversational |
| e | 4 | 369 | Let the last question hang |

## Claude’s cloud recording path

1. Check the actual available balance and cost including the tag. Never exceed 7,000 credits across all six chapters. One take each in h, s, m, d, w, e order. Start with h for the voiced hook review. Never regenerate any take. Stop if any take fails, cost is uncertain or the cap would be exceeded.
2. Amal Suresh – Calm, eleven_v4, ml, stability 0.50, similarity 0.80. One direction tag for the entire video. Within each chapter join only the spoken column using one newline between rows. Preserve all raw takes.
3. Apply 1.10× only to speech. At detected silences use short fades and rebuild pauses per the Kerala method. Measure cue starts and ends against the final joined voice master, including chapter offsets. Do not infer line times by character count.
4. Return a separate cues_timed.tsv with take ID repeated per chapter and actual charge on the first row only. Set approval to approved only after confirmation. Record the listener in heard_by after mix review. Use absolute seconds in start_s and end_s. Supply the processed master and six raw chapter files outside Git.
5. Run python check_cues.py cues_timed.tsv --voice-duration SECONDS from this folder with measured seconds. The validator checks text, order, take IDs and time bounds. It does not listen to the recording.

## Picture and review

Keep the V7 setting, palette 15 and ensemble composition. No climbing, faceless heads, cropped torsos, public-figure likenesses or endorsement cues. Keep the anonymous customer as a static illustration in the biographical passages. Use the fictional listeners and surrounding activity for motion. Preserve the sole mask reveal at m_02, the admission at m_05 and the four guide actions. Plan 13 seconds after the last question with the right third clear. No music. Use crows, glass and shop ambience only where motivated. Keep the admission clear. Do not add a knife strike without a matching shot.

After the timed master arrives, check actual line alignment, scene transitions, picture-only continuity, audio intelligibility, speech-to-text and loudness before release QC. Anees’s native full first watch and the h_03 fact recheck remain outstanding.
