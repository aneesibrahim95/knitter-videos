# Knitter Instagram Reels v1 — Mandatory Quality Audit (All 39 Reels)

Audited 21 Dec 2026 directly against `episodes_cues.json` (1,817 approved SRT cues), original `script.md` claims tables (`general-01`, `series-01`), and `videos/shorts-batch-2026-12-21/DEPLOY_LOG.md`.

## Summary Counts
- **CTA balance:** SHARE `10` · SAVE `8` · FOLLOW `8` · COMMENT `8` · YOUTUBE `5` (total `39`)
- **Fixed / resolved in IG spec:** `11`
- **Flagged (minor dangling refs / verify notes):** `11`
- **Clean pass:** `17`
- **ElevenLabs credits used:** `0` (all fixes reuse complete approved sentences from the original long videos)

## Resolution of the 6 ChatGPT-Flagged Issues

1. **`general-04/g04_s1_stuck-in-middle`** — **CONFIRMED & FIXED.** Original ended mid-sentence on cue `[9]` (`'അതാണ്'`). Trimmed cleanly to `[[1, 8]]` (ends on `'കാരണം, ഈ വഴക്ക് യഥാർത്ഥത്തിൽ രണ്ട് സ്ത്രീകൾ തമ്മിലല്ല.'`).
2. **`general-05/g05_s1_four-habits`** — **CONFIRMED & FIXED.** Original jumped from habit #1 (`[34]`) to #3 (`[53]`), skipping #2. Added approved cue `[45]` (`'രണ്ടാമത്തേത് ഡിഫൻസീവ്നെസ്സ്, എന്ന് വെച്ചാൽ സ്വയം ന്യായീകരിക്കുക.'`). All 4 habits now present.
3. **`general-05/g05_s3_94-percent-myth`** — **CONFIRMED & FIXED.** Original ended with cues `[146-147]` asking viewers to pick `1–4` without listing the 4 options. Dropped `[146-147]` and replaced with a specific comment question (`'ഈ 94% കണക്ക് നിങ്ങൾ മുമ്പ് കേട്ടിട്ടുണ്ടോ?'`).
4. **`mind-01/m01_s1_lights-off`** — **CONFIRMED & FIXED.** Original ended on cue `[8]` promising a technique never delivered in the Short. Trimmed to `[[1, 7]]` and directed honestly to YouTube (`@knitterchannel`) for the full 'Worry Time' technique.
5. **`series-01-redo/s01r_s1_lab-report-normal`** — **CONFIRMED & CONTEXTUALIZED.** Added approved cues `[50-53]` (`3 ലക്ഷത്തിലധികം ആളുകൾ`, comparable to smoking & heavy drinking) plus an on-screen qualifier (`'ഏകദേശ താരതമ്യം • പാശ്ചാത്യ പഠനങ്ങൾ'`).
6. **`general-01/g01_s3_census-myth`** — **CONFIRMED & FLAGGED.** Checked `scripts/general-01_kerala-marriage-crisis/CHANGES_v2.md` and `OPEN_ITEMS.md`: Census 2011 C-14 matches `1,084` overall / `1,150` at ages 20–39; KMS 2023 matches ~22 lakh abroad (~80%+ men). However, pairing 2011 Census with 2023 KMS and assuming emigrant age profile (`#5b/#5c`) are marked `VERIFY` in `OPEN_ITEMS.md`. Softened hook (`'വിട്ടുപോകുന്നത്'`), added on-screen caveat badge (`'2011 സെൻസസ് vs 2023 മൈഗ്രേഷൻ സർവേ — ഏകദേശ താരതമ്യം'`), and kept flagged for Anees.

## Additional Issues Found Independently (Beyond ChatGPT's List)

- **`series-01-redo/s01r_s2_three-experiments`** — **FIXED.** Promised `'മൂന്ന് പരീക്ഷണങ്ങൾ'` (`[56]`) and `'ഈ മൂന്ന് പരീക്ഷണങ്ങളും'` (`[76]`) while skipping #2 (`[63-68]`, cold-virus experiment). Restored cues `[63-68]` (~68 s total, valid IG Reel).
- **`series-04/s04_s3_pause-time` (TEST #3)** — **FIXED.** Opened at `'രണ്ടാമത്തെ കാര്യം'` (`[83]`), missing #1. Prepended approved cues `[80-82]` so steps 1–2–3–4 are complete (~56 s).
- **`general-06/g06_s3_pravasi-loneliness` (TEST #1)** — **FIXED.** Removed trailing spoken `'കമന്റിൽ പറയൂ'` (`[131-132]`) to eliminate CTA conflict with SHARE.
- **`mind-01/m01_s3_worry-time-steps` (TEST #2)** — **FIXED.** Removed trailing spoken `'കമന്റിൽ പറയൂ'` (`[107-108]`) to eliminate CTA conflict with SAVE, and updated hook to `'വറി ടൈം: 3 സ്റ്റെപ്പുകൾ'` so `'ഇതിന്'` has frame-0 context.
- **`series-03/s03_s3_three-reasons`** — **FIXED.** Removed trailing `'കമന്റിൽ എഴുതുക'` (`[168]`) to match single SAVE CTA.
- **`kerala-01/k01_s3_ten-year-test`** — **FIXED.** Removed trailing `'കമന്റിൽ പറയൂ'` (`[118-119]`) to match single SAVE CTA.
- **`general-02/g02_s1_viral-50-couples`** — **FIXED.** Removed unexplained `'പച്ച വാതിലോ ചുവപ്പോ?'` from CTA.
- **`general-02/g02_s3_two-types-of-love`** — Flagged dangling `'മൂന്ന്:'` in cue `[80]` (cannot cut mid-sentence without risking pause cut).
- **`general-04/g04_s2_postman-trap`**, **`general-04/g04_s3_same-fear`**, **`series-01-redo/s01r_s3_alone-together`**, **`series-02-redo/s02r_s3_magic-sentence`** — Flagged dangling list numbers (`രണ്ട്.`, `നാല്.`, `മൂന്നാമത്തേത്,`, `രണ്ടാമത്തേത്,`) for Anees if he ever wants fresh re-voiced intros.
- **`general-01/g01_s1_queue-paradox`** — Flagged opening `'ഇതൊരു ജോലിക്കുള്ള ഇന്റർവ്യൂ ആയിരുന്നില്ല'` (visual shows queue; optional `[1-2]` prepend noted).
- **YouTube references removed across ALL 39:** zero `#shorts`, zero Subscribe/bell icons, zero downward YT arrows, zero `'ചാനൽ പേരിന് താഴെയുള്ള ലിങ്കിൽ'`. Only 5 Reels carry a clean `@knitterchannel` YouTube mention (no clickable link promised).

## Per-Reel Audit Status

| ID | Status | Notes |
|---|---|---|
| `g01_s1_queue-paradox` | `flagged_minor` | Cue [8] starts with 'ഇതൊരു ജോലിക്കുള്ള ഇന്റർവ്യൂ ആയിരുന്നില്ല' — 'ഇത്' refers to the Kozhikode camp queue. Visual shows the queue, but Anees may optionally add cues [1-2] later if more setup is wanted. |
| `g01_s2_marriage-squeeze` | `pass` | None. Verify note: Census 2011 cohort math assumes no post-2011 mortality/migration adjustments (disclosed in full episode). |
| `g01_s3_census-myth` | `flagged_verify` | Original script OPEN_ITEMS.md marks claim #5b/#5c as VERIFY (emigrant age-profile assumption; 2011 Census paired with 2023 KMS). On-screen caveat added; no new narration generated. |
| `g02_s1_viral-50-couples` | `flagged_minor` | Cue [56] says 'ഈ വീഡിയോയ്ക്ക് വേണ്ടി തിരഞ്ഞപ്പോൾ' — still natural on IG Reels. |
| `g02_s2_no-return-shop` | `pass` | None. |
| `g02_s3_two-types-of-love` | `flagged_minor` | Cue [80] opens with 'മൂന്ന്:' (dangling list number from full video) and cue [180] says 'ഏത് വാതിലിലൂടെ' (doors visual IS shown). Cannot trim 'മൂന്ന്:' cleanly without new voice/risking pause cut — flagged for Anees. |
| `g03_s1_silent-dinner` | `pass` | None. Keeps clean cliffhanger ending on 'ഡിവോഴ്സിന്റെ ഏറ്റവും വലിയ മുന്നറിയിപ്പ് വഴക്കല്ല.' |
| `g03_s2_stress-spillover` | `flagged_minor` | Cue [86] mentions 'വള്ളത്തിന് പുറത്തേക്കാണ്' (boat metaphor from full video; boat visual is on screen so still understandable). |
| `g03_s3_for-the-kids` | `pass` | None. |
| `g04_s1_stuck-in-middle` | `fixed` | Resolved incomplete ending ('അതാണ്' removed). Cue [9] and [10] ('ഇന്ന് നമ്മൾ നോക്കുന്നത്') omitted cleanly at sentence boundary. |
| `g04_s2_postman-trap` | `flagged_minor` | Cue [84] begins with 'രണ്ട്. പോസ്റ്റ്മാന്റെ ജോലി നിർത്തുക.' (dangling #2 without #1). Content is fully understandable, flagged for Anees. |
| `g04_s3_same-fear` | `flagged_minor` | Cue [39] says 'അതുകൊണ്ടാണ് പറഞ്ഞത്' and cue [92] opens with 'നാല്.' (dangling #4 from full video). Emotional payoff remains strong; flagged for Anees. |
| `g05_s1_four-habits` | `fixed` | Resolved missing second habit (cue [45] added from approved original episode). Est. duration ~50.1 s. |
| `g05_s2_stonewalling-secret` | `pass` | None. |
| `g05_s3_94-percent-myth` | `fixed` | Resolved unexplained '1-4' comment prompt. Crisp ~34 s standalone myth-buster. |
| `g06_s1_leave-week-fight` | `flagged_minor` | Cue [67] mentions 'ഫൈസൽ' and 'സജ്ന' without formal intro — still reads naturally as an example couple. |
| `g06_s2_idealization-expiry` | `pass` | None. |
| `g06_s3_pravasi-loneliness` | `fixed_test_sample` | Cue [92] says 'ഫൈസലിനെ പോലുള്ളവർ' — reads naturally as 'people like Faisal'. No blockers; ready for Claude cloud render. |
| `s01r_s1_lab-report-normal` | `fixed` | Most underlying studies in Holt-Lunstad 2010 are Western (disclosed in full episode). On-screen qualifier added. |
| `s01r_s2_three-experiments` | `fixed` | Resolved missing 2nd experiment. Duration ~68 s (fits comfortably in IG Reels). |
| `s01r_s3_alone-together` | `flagged_minor` | Cue [106] starts with 'മൂന്നാമത്തേത്,' (dangling #3) and cue [92] names Rajan & Leela without intro — still emotionally clear, flagged for Anees. |
| `s02r_s1_wet-towel` | `pass` | None. |
| `s02r_s2_smoke-alarm` | `pass` | None. |
| `s02r_s3_magic-sentence` | `flagged_minor` | Cue [91] begins with 'രണ്ടാമത്തേത്,' (dangling #2) — still clear in context, flagged for Anees. |
| `s03_s1_just-ok` | `pass` | None. |
| `s03_s2_cyberball` | `pass` | None. |
| `s03_s3_three-reasons` | `fixed` | None. Cue [168] removed to avoid competing Comment/Save CTAs. |
| `s04_s1_worst-sentence` | `pass` | None. |
| `s04_s2_flooding-body` | `pass` | None. |
| `s04_s3_pause-time` | `fixed_test_sample` | Est. duration ~56 s. Cue [84] says 'മീരേ' (natural example line). No blockers; ready for Claude cloud render. |
| `k01_s1_locked-houses` | `pass` | None. Note: 'ടീച്ചർ' in cue [31] reads clearly from context as an example elderly mother. |
| `k01_s2_harvard-dorms` | `pass` | None. |
| `k01_s3_ten-year-test` | `fixed` | None. |
| `k02_s1_2am-call` | `pass` | None. Note: parent video xSK_AEW9KL8 was scheduled on YouTube. |
| `k02_s2_california-illusion` | `pass` | None. |
| `k02_s3_sunk-cost` | `pass` | None. |
| `m01_s1_lights-off` | `fixed` | Resolved unfulfilled technique promise inside the Short. Ends on clean intrigue question. |
| `m01_s2_dont-think-trap` | `flagged_minor` | Cue [33] mentions 'ബിന്ദു' without intro — understandable as an example character. |
| `m01_s3_worry-time-steps` | `fixed_test_sample` | No blockers. Est. duration ~39.5 s; ready for Claude cloud render. |