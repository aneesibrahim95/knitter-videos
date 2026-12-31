# TASKS.md: task board

Each agent adds and updates **its own rows**. Claude keeps the rest. Everyone works in `C:\Users\anees\Desktop\Youtube project\` on branch `main`.
Agents: work only in your own set's folders (AGENTS.md section 1a) or on rows where you are the owner.
Report status in your `_agents/<name>/NOTES.md`. Status values: `assigned` → `in-progress` → `ready-for-claude` → `done` (or `blocked`).

## Set ownership (Anees, 2026-12-20, for now)

General = Claude · Series = ChatGPT/Codex · Kerala society explained = Antigravity · Mind Toolkit = Claude (unassigned) · Shorts = Claude · Pravasi = Claude.
Anees can ask any agent for any episode. Add a row before you start.

## Active

| # | Task | Owner | Status | Files / folders allowed | Assigned | Updated | Notes |
|---|------|-------|--------|-------------------------|----------|---------|-------|
| 15 | Full video `movie-01` (ആടുതോമ / Spadikam — "Learn Psychology with Malayalam Movies" #1, Versions A & B) | Antigravity | ready-for-claude | scripts/movie-01_aadu-thoma/, episodes/movie-01/ (no `art/film/`), videos/movie-01/, _agents/antigravity/ | 2026-12-31 | 2026-12-31 | **Both full captions-only MP4s built locally** (`"approved"` local exception, **0 ElevenLabs credits spent**; balance `30,748` left). `movie-01_A_full_v1.mp4` (`32.84 MB`), `movie-01_B_full_v1.mp4` (`84.15 MB`), both `405.2s`, `1920×1080`, `24 fps`, `bad=0`, `-18.1 LUFS`, `TP -1.4 dBFS`, + `movie-01_ml.srt` (74 blocks). 7 film dialogue cuts (`d1–d6`, `e3`) in `mix.wav`. Pending Anees's full watch + ear check + read-aloud/voice cap + cover/title/upload kit. |
| 14 | Full video `film-love-01` ("96 and Past Lives" — relationships through movies 1) | Antigravity | ready-for-claude | scripts/film-love-01_96-past-lives/, episodes/film-love-01/, videos/film-love-01/, _agents/antigravity/ | 2026-12-31 | 2026-12-31 | **Cloud render COMPLETE (`success`, 34.7 MB `result` artifact):** run `52983224965` (`film-love-01.mp4`, `film-love-01_ml.srt`, `timings.json`; expires 3 Jan 2027). **2,817 ElevenLabs credits spent** (116/116 takes). Covers A/B: run `52980217601` (1.26 MB). Pending Anees downloading both zips, full watch/listen QC, final chapters from `timings.json` & Mitra 181 recheck on upload day. |
| 13 | Native 9:16 Shorts batch (30 total — 3 high-impact Shorts per post-Dec-22 video, **0 ElevenLabs credits** reusing existing approved audio) | Antigravity | ready-for-claude | scripts/short-{kerala-special,pravasi-01,pravasi-02,pravasi-03,pravasi-04,pravasi-05,pravasi-06,pravasi-07,kerala-04,general-22}_*, episodes/short-*, videos/short-*, _agents/antigravity/ | 2026-12-31 | 2026-12-31 | **30/30 MP4s + 30 SRTs + 60 covers rendered locally** (Anees approved local exception: `"2."` for 3 pilots, then `"THis is good. Now build the rest"`). **0 ElevenLabs credits spent** (231 approved Amal Suresh clips reused). All `badSvg=0`, loudness `-14.4` to `-15.0 LUFS`, all `work/` dirs cleaned. Index: `videos/short-batch-2026-12-31/INDEX.md`. Pending Anees's full watch/listen + optional cover polish for `new-churidar`, `who-hurts-longer`, `ask-twice-chai`. |
| 12 | One test Short and cover | ChatGPT / Codex | in-progress | scripts/short-{family-photo,free-delivery,first-interview}/plan.csv and chosen Short only | 2026-12-27 | 2026-12-27 | short-family-photo script approved. Revised Knitter-style plan awaiting approval before drawing. No voice or publishing approval. |
| 10 | General 22, who needs love more (test video for men) | ChatGPT / Codex | Published publicly with D3B and Malayalam captions | scripts/general-22*, episodes/general-22, videos/general-22 | 2026-12-27 | 2026-12-27 | https://youtu.be/UgCM7edRcz8 |
| 11 | Series 05, when an apology turns into reassurance | ChatGPT | proposed | scripts/series-05_apology, episodes/series-05, videos/series-05 | 2026-12-27 | 2026-12-27 | Awaiting topic approval |
| 3 | Read AGENTS.md; write 3 task proposals for the Series set in NOTES.md; commit and push only `_agents/chatgpt/` | ChatGPT | assigned | _agents/chatgpt/ | 2026-12-20 | 2026-12-20 | Smoke test. Use local Codex on this folder, not Codex cloud |
| 4 | Take over the Series set: S01 and S02 redo (G03/G06 pattern) and S03. Read code and scripts, write state + next steps in NOTES.md | ChatGPT | assigned | scripts/series-*, episodes/series-*, videos/series-* | 2026-12-20 | 2026-12-20 | Handover from Claude. Code: episodes/series-01-redo, series-02-redo (src-extracted/), series-03. S03 is public. No renders or narration: "Ready for Claude" |
| 7 | Put Kerala 02 under git: copy the v5 source from `remotion-workspace/src/k02/` (FullK02V5.tsx, fullV5.js, K02Short.tsx, helpers, render scripts) into `episodes/kerala-02/remotion-src/`; commit that plus `scripts/kerala-02_children-leaving/` and `episodes/kerala-02/*.py` in one `kerala-02:` commit | Antigravity | assigned | scripts/kerala-02*, episodes/kerala-02, _agents/antigravity | 2026-12-21 | 2026-12-21 | `remotion-workspace/` is git-ignored, so the only copy of the K02 code is on the laptop. Copy, don't move. v5 SRT is now at `videos/kerala-02/upload/kerala-02_v5_ml.srt` (moved by Claude from series-04/cut-7) |
| 8 | Kerala 03 (drugs and children, Season 1 #3): research, claims table, Malayalam `script.md` + `narration.tsv` draft for Anees's read-aloud | Antigravity | assigned | scripts/kerala-03*, _agents/antigravity | 2026-12-21 | 2026-12-21 | Proposal 1 in your NOTES.md. No voice, no renders. Read `design/production-gotchas.md`. Rule changes from your K02 handoff are pending Anees's confirmation: follow AGENTS.md as it stands until it changes |
| 6 | General set, Mind Toolkit, Shorts | Claude | in-progress | scripts/general-*, mind-*, episodes/general-*, mind-*, shorts, videos/ same | 2026-12-20 | 2026-12-20 | Mind Toolkit stays with Claude until Anees assigns it |

## Done

| # | Task | Owner | Output paths | Finished |
|---|------|-------|--------------|----------|
| 9 | Series 04 learnings merged into house rules (Codex handoff knitter-handoff-v1). All agents: read design/story-and-craft.md, quality-control.md and episode-worksheet.md before your next episode | Claude | AGENTS.md §5/§6/§8/§9/§11, design/story-and-craft.md, quality-control.md, episode-worksheet.md, brand.md, style-profile.md | 2026-12-21 |
| 2 | Rulebook read + 3 Kerala proposals | Antigravity | _agents/antigravity/NOTES.md | 2026-12-21 |
| 5 | Kerala 01 handover audit | Antigravity | _agents/antigravity/NOTES.md | 2026-12-21 |
| 1 | Set up shared repo, shared folder and multi-agent rulebook | Claude | AGENTS.md, TASKS.md, README.md, _agents/ | 2026-12-20 |
