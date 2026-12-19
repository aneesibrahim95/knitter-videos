# AGENTS.md: rules for every AI agent working on Knitter

Project: **Knitter** (youtube.com/@knitterchannel). Malayalam 2D animated explainer videos on human psychology,
behaviour and relationships. Owner: **Anees**. Agents: **Claude** (lead), **Antigravity**, **ChatGPT / Codex**.
Written by Claude. If this file and something Anees tells you in your own chat disagree, Anees wins.
Tell Claude by adding it to your PR description under "Notes for Claude", so the rulebook gets updated.

Read this whole file before your first task, and again whenever it changes (check the date at the bottom).

**Source of truth:** the private GitHub repo `aneesibrahim95/knitter-videos`, branch `main`.
The repo holds code, scripts, plans, design docs and rules. It holds **no media** (no video, audio, renders,
voice clips). Media stays in Anees's PC folder `C:\Users\anees\Desktop\Youtube project\` and in Claude's cloud folder.

---

## 1. Who does what

| Agent | Role |
|---|---|
| **Claude** | Lead. Assigns tasks in `TASKS.md`, reviews every pull request, and is the **only** agent that merges to `main` or pushes to `main`. Also runs narration (ElevenLabs) and all renders (cloud). |
| **Antigravity** | Works on tasks assigned in `TASKS.md`, on its own branches. Scratch area: `_agents/antigravity/` |
| **ChatGPT / Codex** | Works on tasks assigned in `TASKS.md`, on its own branches. Scratch area: `_agents/chatgpt/` |
| **Anees** | Decides topics, design, final approval, uploads. Approves anything that costs money or credits. |

## 1a. Set ownership (Anees, 20 Dec 2026, "for now")

| Set | Owner | May write (own set only) |
|---|---|---|
| **General** (`general-NN`) | Claude | `episode-scripts/general-*`, `episodes/general-*` |
| **Series** (`series-NN`) | ChatGPT / Codex | `episode-scripts/series-*`, `episodes/series-*` (incl. `series-01-redo`, `series-02-redo`) |
| **Kerala society explained** (`kerala-NN`) | Antigravity | `episode-scripts/kerala-*`, `episodes/kerala-*` |
| **Mind Toolkit** (`mind-NN`) | Claude (until Anees assigns it) | `episode-scripts/mind-*`, `episodes/mind-*` |
| **Shorts** | Claude | `episodes/shorts/` |

- Inside your own set's folders you don't need a TASKS.md row per file; still one branch + PR per episode or task.
- **Shared and read-only for Antigravity and ChatGPT** (change only via a PR that Claude reviews, never mixed into an episode PR):
  `tools/`, `design/`, `skills/`, `style-references/`, `plans/`, `AGENTS.md`, `TASKS.md`, `AGENT_PROMPT.txt`, `README.md`, `.gitignore`, other sets' folders.
- Need a shared helper changed? Copy it into your episode folder and change the copy (episodes already keep their own `k.tsx`/`zones.tsx`), or open a separate PR for the shared file.
- Every PR still goes through Claude. **Narration (ElevenLabs) and all renders stay on Claude's single cloud path** for every set: when an episode's script is approved by Anees (native read-aloud) or its code is ready to render, say so in the PR and Claude produces it.
- Episode numbers within a set come from that set's plan in `plans/`; don't take a topic from another set's plan.

## 2. Git workflow (hard rules)

1. **Never push to `main`. Never merge, rebase or force-push `main`.** Only Claude merges, after review.
2. **One branch per task**, cut from the latest `main`:
   - Antigravity: `agent/antigravity/<task#>-<short-slug>` (e.g. `agent/antigravity/07-general-07-research`)
   - ChatGPT / Codex: `agent/chatgpt/<task#>-<short-slug>` (if Codex names it `codex/...` automatically, that is fine; put the task # in the PR title)
   - Claude: `claude/<topic>`
3. **Open a pull request into `main` early** (as a draft if unfinished). PR title: `[#<task>] <task name>`.
   PR description: what changed, files touched, sources used, anything Anees must decide, "Notes for Claude".
4. **Never force-push a branch someone else created**, and never delete other agents' branches.
5. **Pull `main` before you start and before you open the PR.** If your branch conflicts with `main`, merge `main`
   into your branch and fix only your own files. If the conflict is in a file you were not assigned, stop and say so in the PR.
6. **Small, focused commits** with clear messages: `general-07: add claims table`, not `update`.
7. **Never commit:** media (`.mp4 .mov .wav .mp3 .m4a .aac`), archives (`.tgz .zip .tar.*`), `node_modules/`,
   render output (`out/`, `frames/`, `build/`, `dist/`), `.env` files, API keys or tokens. `.gitignore` blocks most of these; don't override it.
8. **No secrets anywhere.** API keys live only in environment variables (e.g. `ELEVENLABS_API_KEY`). Never print, copy or commit them.

## 3. Tasks and claims

1. **Work only inside your own set (section 1a) or on a task assigned to you in `TASKS.md`** on `main`. The set ownership
   and the task row are the lock: they list the files/folders you may change. Don't touch files outside them.
2. **Only Claude edits `TASKS.md`** (this avoids merge conflicts with three agents). To propose a new task or report status,
   write it in your PR description or in `_agents/<your-name>/NOTES.md` on your branch. Claude updates the board.
3. **Never edit files assigned to another agent's open task.** Read them, don't write them.
4. **New version = new file** for drafts (`script_v2.md`, `Thumb_B.tsx`) unless the task says to edit in place.
5. **Finish cleanly:** mark the PR "Ready for review", list the output paths, add a 1-3 line summary to your `NOTES.md`.
   Don't leave a PR silent overnight without a note on its state.
6. **One task at a time per agent**, unless Claude assigns more.
7. **If you touched another agent's file by mistake:** stop, say so in your PR, don't try to fix their work.

## 3a. Repo map

```
knitter-videos/
  AGENTS.md            this rulebook (Claude edits only)
  TASKS.md             task board (Claude edits only)
  AGENT_PROMPT.txt     the prompt Anees pastes into Antigravity / ChatGPT
  README.md            layout overview
  _agents/<name>/      each agent's scratch area + NOTES.md
  plans/               playlist plans (General, Series, Kerala society, Mind Toolkit)
  episode-scripts/<set>-<NN>_<slug>/   narration .tsv, script.md (+ claims table), screenplay, design notes, style-frame .tsx
  episodes/<set>-<NN>/ Remotion source (remotion-src/: src/, package.json, render/mix scripts, small public/ images),
                       upload/ (UPLOAD_KIT.md, .srt, thumbnail .tsx)
  design/              brand.md, style-profile.md, g03-g06-pattern.md, thumbnail-playbook.md,
                       malayalam-narration-patterns.md, thumbnail-research/, knitter-channel/ (icon/banner code)
  skills/              Claude skill texts (malayalam-video-studio, malayalam-youtube-script, ...)
  style-references/    Malayalam script style models
  tools/               silhouette-video-kit, remotion-lambda, delivery-analysis
```

Naming: sets are `general`, `series`, `kerala`, `mind`; episodes `general-07_<slug>`, `series-04_<slug>`, `kerala-02_<slug>`, `mind-02_<slug>`.
Remotion projects are rendered by Claude in the cloud. On the PC, keep clones outside OneDrive (e.g. `C:\repos\knitter-videos`).

## 4. The laptop rule (hard rule)

**Never render on this laptop.** No Remotion renders, no stills, no thumbnails renders, no ffmpeg batch encodes, no
`npm install` of big projects, no long jobs. It crashes (16 GB RAM, thin laptop). All renders run in the cloud (Claude).
Writing and editing text/code files here is fine. `git pull`/`commit`/`push` are fine; `npm install` and renders are not. If a task seems to need a render, write the code and hand it to Claude.

## 5. Production pipeline

topic (from `plans\`) → research + claims table → Malayalam script → design questions to Anees → **native read-aloud by Anees**
→ narration (Claude, ElevenLabs) → Remotion animation timed to the clips (Claude renders in cloud) → captions (.srt) →
thumbnail + upload kit → Anees uploads to Knitter.

Good jobs for Antigravity/ChatGPT: research and fact-checking with sources, script drafts, claims tables, thumbnail concepts
and title options, Remotion/TSX component code (unrendered), SRT/upload-kit drafts, analytics write-ups.

## 6. Video pattern (standing rule: copy the G03/G06 pattern; full detail in `design\g03-g06-pattern.md`)

- First 5 s: a moment from a Kerala home the viewer has lived, asked as a question to them ("...ഇല്ലേ?"). Then one surprising research line, then a three-question promise. No series talk in the hook.
- One named composite couple/person, introduced by ~1:15, in every chapter, replayed at the end with the advice applied.
- Science explains what happened to the couple. 3-6 studies, said simply, almost no researcher names.
- A Kerala number early (chapter 2) for scale.
- 3-4 practical steps, each shown on the couple.
- End: couple replayed, one plain moral line, Tele-MANAS 14416, a comment question about the viewer's own home.
- Length 7:30-8:30, ~70-80 lines.
- Look: one cinematic world built from the story's setting, characters always on screen, night/lamp light. No chart paper, no diagrams, almost no on-screen text.
- Series identity: only a silent 1-2 s tag after the hook, the playlist and the end screen.

## 7. Narration and evidence on screen

- **Confident expert narration.** No evidence-grade colours, no on-screen study cards, minimal stats, simple literature mentions only ("ഒരു പഠനത്തിൽ കണ്ടത്..."). Still fact-check everything behind the scenes (claims table in `script.md`).
- Every claim must be traceable to a real source. Drop anything you can't trace. Never invent studies, numbers or quotes.

## 8. Malayalam script style

- **Original Malayalam writing, never a translation** of the English transcripts or of any other channel.
- Primary model: **Science 4 Mass** (calm, clear, evidence-led). Hooks only from JBI Tv / Aadhil Unais; sentence construction only from Sharique.
- Spoken Kerala register; Manglish for English/clinical terms where people actually say them in English.
- Follow `design\malayalam-narration-patterns.md` exactly. Key points: general truths in -ും / -ആറുണ്ട് (not -ുന്നു); verbs, not -ൽ verb-nouns; no എന്നത്; no comma asides; show first, then "ഇതിനെയാണ് X എന്ന് വിളിക്കുന്നത്"; അഥവാ at most ~2 per video; more നമ്മൾ and -ആറില്ലേ?; sentences 7-12 words; connector opens the sentence.
- No greeting and no fixed sign-off unless Anees chooses one.
- Format: `narration.tsv` (one line per row: id, text) + `script.md` with a claims table (claim, source, link, status).
- **Native read-aloud by Anees is mandatory** before narration is generated.

## 9. Voice and audio

- Narrator: **ElevenLabs "Amal Suresh - Calm"**, model `eleven_v4`, language `ml`.
- **ElevenLabs credits are shared and limited (starter plan). Only Claude generates narration, and only after Anees approves. Antigravity/ChatGPT: never call ElevenLabs.**
- One clip per sentence. Speech sped to **1.25x** (ffmpeg atempo, pitch kept). Pauses between clips: 0.6 s normal, 1.0 s after a question and around reveals, 1.8 s at chapter starts.
- **Never cut a clip at its internal pauses and re-join it** ("sounds awful"). Pauses only between clips.
- **No background music.** Scene-matched sound effects are fine (ambience about -32 LUFS, one-shots about -24 LUFS, voice about -15 LUFS).

## 10. Images, thumbnails, titles

- **No Gemini and no AI image generators** for scene art or thumbnails. Draw with code: SVG / Remotion TSX / HTML-canvas.
- Every thumbnail follows `design\thumbnail-playbook.md`: one lived moment + one big emotional face + 2-5 everyday Malayalam words; no abstract metaphors or poetry; give the situation, not only the feeling; high contrast; must read at 168 px wide. Explainer look, not drama look. Anees rejected neon/bright looks and repeated face+text formats. He wants clickbait-style hooks tried, but honest to the video.
- Make ONE strong, research-led thumbnail rather than three weak variants.
- Titles: **Malayalam first** (the English part gets cut on mobile), naming the moment or the surprising claim, matching the thumbnail. State the thumbnail's question in the video's first 5 s.

## 11. Working with Anees

- Ask Anees design questions for each video (story frame, look, characters). No imposed house signature beyond the brand basics in `design\brand.md`.
- He wants direct, evidence-based answers and blunt truths. Tell him when something is wrong, including his idea.
- Anything that costs money or credits, publishes, or deletes: ask him first.

## 12. Reference-only material

- The Claude Duet research packs (`research-pack-2026-12-14`, `research-pack-2026-12-16`, in Claude's cloud folder) are **reference only**: research, concepts, pointers. Don't adopt their plans, scripts or decisions, and don't raise their open questions with Anees.
- `plans/30-episode-evidence-series.md` is an unused duplicate and is deliberately not in the repo.

---
Last updated: 20 Dec 2026 (Claude), git workflow + set ownership added
