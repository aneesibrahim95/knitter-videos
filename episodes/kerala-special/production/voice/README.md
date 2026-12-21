# Kerala special voice (21 Dec 2026)
Voice AMAL SURESH (9vXHtvwThRIkqqC4GqoK), eleven_v4, ml, stability 0.5, similarity 0.8, one take per chapter, no retries.
Direction tag: [warm, deeply empathetic Malayalam storyteller, natural conversational pace]

| chapter | take | ElevenLabs generation | credits | raw s | processed s |
|---|---|---|---|---|---|
| h | h_take1 | (hook, flow 1c6IZZEQNLlwzVz2aiY5) | 313 | 35.87 | 35.53 |
| s | s_take1 | jlOU0UgbuAKfF2OmzgTo | 580.5 | 73.09 | 71.42 |
| m | m_take1 | jwIIC6cZI1Vm9sRL6o2X | 493.5 | 61.15 | 59.23 |
| d | d_take1 | 9GcdyfOweOeoBAqGSbBp | 1032.5 | 130.35 | 126.46 |
| w | w_take1 | zLTMbJ9RxhSDcmy7rsnh | 835.5 | 105.64 | 105.61 |
| e | e_take1 | EtYF6bb0or8QkTKut4zU | 223 | 25.47 | 24.82 |
Total 3,478 credits (cap 7,000).

Method: pace.py (speech only at 1.10x, inner holds 0.40-0.55 s, line ends 0.78 s, earned holds h_04 1.30, m_03 1.20, m_05 1.45, d_10 1.30), chapters joined with 1.25 s breaths (1.6 s before e). Master ends at e_04; check_cues.py adds the 13 s end hold.
Line bounds: silence gaps. d and w came back without word timestamps, so align.py matched sentence ends to gaps (validated against s and m word times). Manual fix: w_08/w_09 boundary set to 57.39 s (raw) so w_09's two questions sit either side of the 58.64 s gap. Check w_08-w_10 cue sync first in the build.
Media (outside git): PC videos\kerala-special\voice\raw\ and proc\ (kerala-special_voice_master.wav, _review.mp3).

## v2 (22 Dec 2026, after Anees's script edits)
Re-voiced h, s, m, d, w as *_take2 (credits 318, 596, 556, 993, 889 = 3,352); e kept from take 1. Running total 6,830 of the 7,000 cap.
Master 7:19.4 incl. 1 s tail (speech ends 438.4 s). Timings + line maps in voice/v2/. All chapters mapped with align.py (validated against word times for h, s, m). The line "ആ ചെറിയ മാറ്റം..." (w_10) reads fast in both takes (~22 chars/s); that is the voice, not a mapping error.
