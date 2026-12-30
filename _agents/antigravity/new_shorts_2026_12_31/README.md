# Native 9:16 Shorts Batch — 10 Post-Dec-22 Videos (2026-12-31)

Requested by Anees in chat (31 Dec 2026):
> *"After this set was done, I have made a few more videos. I want you to make shots from those videos and finalise that work. Make the visuals very interesting, and people should feel like they should watch the original video"*

## What's built

One standalone, Knitter-style native `1080×1920` Short per new full-length episode made after the first 35 Shorts set:

| # | Short Slug | Parent Episode | Spoken Chars | Clips | Est. Dur | Format / Look / Cover |
|---|---|---|---:|---:|---:|---|
| 1 | `short-kerala-special_three-masks` | `kerala-special` | 570 | 9 | 39.1 s | `viewer-guesses-then-answer` / `hot-noon-cream` / `one-word-very-large` |
| 2 | `short-pravasi-01_one-minute-forty` | `pravasi-01` | 415 | 12 | 33.2 s | `overheard-talk` / `seen-through-door` / `a-phone-screen-only` |
| 3 | `short-pravasi-02_tap-running` | `pravasi-02` | 530 | 12 | 38.5 s | `one-unbroken-shot` / `rainy-blue-with-one-lamp` / `one-object-close-up` |
| 4 | `short-pravasi-03_father-in-phone` | `pravasi-03` | 376 | 8 | 27.9 s | `object-tells-it` / `golden-evening` / `two-hands` |
| 5 | `short-pravasi-04_last-page-notebook` | `pravasi-04` | 460 | 7 | 32.3 s | `backwards` / `very-close-on-hands` / `a-question-inside-the-scene` |
| 6 | `short-pravasi-05_when-going-back` | `pravasi-05` | 466 | 9 | 33.6 s | `overheard-talk` / `top-down-table` / `wide-empty-place-small-figure` |
| 7 | `short-pravasi-06_typing-vanished` | `pravasi-06` | 426 | 10 | 32.0 s | `screen-story` / `blue-glow-one-room` / `a-phone-screen-only` |
| 8 | `short-pravasi-07_new-churidar` | `pravasi-07` | 482 | 9 | 35.1 s | `viewer-guesses-then-answer` / `one-long-street` / `one-object-close-up` |
| 9 | `short-kerala-04_forty-thousand` | `kerala-04` | 493 | 9 | 35.6 s | `one-number-made-visible` / `early-morning-mist` / `a-question-inside-the-scene` |
| 10 | `short-general-22_thumb-over-send` | `general-22` | 558 | 8 | 37.9 s | `one-unbroken-shot` / `golden-evening` / `two-hands` |

**Total spoken characters (no tone tags):** **4,776** (`eleven_v4`, `ml`, narrator Amal Suresh - Calm).
- Zero `#shorts`, Subscribe, Follow, bell, arrows, or handles inside any video or cover.
- All 10 pass cumulative `tools/make-short/check_variety.py` across the 35 existing Shorts + all 10 new Shorts sequentially.
- All 10 keep Knitter's flat-vector channel style (`design/channel-style-reference.jpg`) using each parent episode's own `cast.js` characters (`face4()` and `head()`).
- Zero local renders performed. Zero ElevenLabs credits spent.

## Mandatory stop gates (per `design/make-a-short.md` §5)

1. **Native read-aloud** of all 10 `scripts/short-*/script.tsv` (and check `script.md` claims tables).
2. **Pick look (A vs B)** and **cover (A vs B)** from the GitHub Actions board/cover renders.
3. **Approve ElevenLabs credits** (exact spoken character count: **4,776 chars** total, or approve per-Short batches).
   - Once approved: run `tools/make-video/voice_takes.py`, then `python tools/make-video/submit_render.py short-<slug> --script short-<slug> --voice videos/short-<slug>/voice/raw-final`.
4. **Watch with sound** (AI agents cannot hear audio) and run `python tools/make-short/check_variety.py short-<slug> --add` when finished.
