# AGENTS.md: rules for every AI agent working on Knitter

Project: **Knitter** (youtube.com/@knitterchannel). Malayalam 2D animated explainer videos on human psychology,
behaviour and relationships. Owner: **Anees**. Agents: **Claude** (lead), **Antigravity**, **ChatGPT / Codex**.
Written by Claude. If this file and something Anees tells you in your own chat disagree, Anees wins.
Tell Claude by writing it under "Notes for Claude" in your `_agents/<name>/NOTES.md`, so the rulebook gets updated.

**Asked to make a video? Read this file, then follow `design/make-a-video.md` step by step. For a Short or Reel, follow `design/make-a-short.md`.**

Read this whole file before your first task, and again whenever it changes (check the date at the bottom).

## 0. One shared folder (Anees, 20 Dec 2026)

**Everyone works in the same folder: `C:\Users\anees\Desktop\Youtube project\`.** Open that folder in Antigravity
and in Codex (the local Codex app / CLI / IDE extension, **not Codex cloud**). Claude works there through Remote
Control and in the cloud.

That folder is also the git working copy of the GitHub repo `aneesibrahim95/knitter-videos`, branch `main`.
Git keeps code, scripts, plans, design docs and rules. It does **not** keep media: video, audio, renders, voice clips,
node_modules and the old PC-only folders are ignored by `.gitignore` and stay on the PC only.
**The repo was public when last checked (27 Dec 2026), so treat everything you commit as readable by anyone.** No private details, no channel analytics, no unreleased media.

Because all three agents share **one** working copy, there is only one branch checked out for everyone (`main`).
Isolation comes from **folder ownership** (section 1a), not from branches.

---

## 1. Who does what

| Agent | Role |
|---|---|
| **Claude** | Lead. Assigns tasks in `TASKS.md`, reviews what lands in git, owns the shared files. May be away for days when its limit is used up; then nobody waits for it. |
| **Antigravity** | Makes full videos when Anees asks. Owns the **Kerala society explained** set. Scratch area: `_agents/antigravity/` |
| **ChatGPT / Codex** | Makes full videos when Anees asks. Owns the **Series** set. Scratch area: `_agents/chatgpt/` |
| **Anees** | Decides topics, design, final approval, uploads. Approves anything that costs money or credits. |

## 1a. Set ownership (Anees, 20 Dec 2026, "for now")

| Set | Owner | May write (own set only) |
|---|---|---|
| **General** (`general-NN`) | Claude | `scripts/general-*`, `episodes/general-*`, `videos/general-*` |
| **Series** (`series-NN`) | ChatGPT / Codex | `scripts/series-*`, `episodes/series-*`, `videos/series-*` (incl. `series-01-redo`, `series-02-redo`) |
| **Kerala society explained** (`kerala-NN`) | Antigravity | `scripts/kerala-*`, `episodes/kerala-*`, `videos/kerala-*` |
| **Pravasi** (`pravasi-NN`, പ്രവാസി ദാമ്പത്യം) | Claude, or whoever Anees asks | `scripts/pravasi-*`, `episodes/pravasi-*`, `videos/pravasi-*` |
| **Mind Toolkit** (`mind-NN`) | Claude (until Anees assigns it) | `scripts/mind-*`, `episodes/mind-*`, `videos/mind-*` |
| **Shorts** (`short-<slug>`) | Claude, or whoever Anees asks | `scripts/short-*`, `episodes/short-*`, `videos/short-*`, and your own new row in `design/shorts-ledger.csv` |

- **Anees can ask any agent for any episode in any set.** That request makes you the owner of that one episode's three folders. Add your row to `TASKS.md` first, so two agents never make the same video.
- Everyone may write in their own `_agents/<name>/` folder.
- **Shared and read-only for Antigravity and ChatGPT:** `tools/`, `design/`, `skills/`, `style-references/`, `plans/`,
  `transcripts/`, `AGENTS.md`, `TASKS.md`, `AGENT_PROMPT.txt`, `README.md`, `.gitignore`, and every other set's folders.
  Want a shared file changed? Put your proposed version in `_agents/<name>/proposals/` and note it in your NOTES.md. Claude merges it.
- Need a shared helper changed for your episode? Copy it into your episode folder and change the copy.
- **Whoever makes the episode also voices and draws it**, under the limits of sections 4 and 9. Nobody waits for Claude.
- Episode topics come from your set's plan in `plans/`; don't take a topic from another set's plan.
- Old PC-only folders (`studio/`, `remotion-workspace/`, `_cloud-export/`, `_cloud-pull-*/`, `_to_delete/`, `tests/`) are
  not part of the workflow. Don't build on them, don't delete them.

## 2. Git rules in the shared folder (hard rules)

1. **Never switch branches** and never run `git checkout <branch>`, `git switch`, `git reset`, `git restore`, `git clean`,
   `git stash`, `git rebase`, `git push --force`, or any command that rewrites files or history. In a shared folder these
   change or delete the other agents' work too.
2. **Commit only your own paths**, never `git add -A` or `git add .`:
   `git add scripts/series-04_x episodes/series-04 _agents/chatgpt` then `git commit -m "series-04: draft script"`.
   Check `git status` and `git diff --cached --stat` first: only your set's files may be staged.
3. **Before pushing:** `git pull --no-rebase origin main`, then `git push origin main`. If git reports a conflict in a file
   you don't own, stop and write it under "Conflicts" in your NOTES.md; don't fix it yourself.
4. Small, focused commits with clear messages: `kerala-02: add claims table`, not `update`.
5. **Never commit:** media (`.mp4 .mov .wav .mp3 .m4a .aac`), images over 1 MB except small `public/` assets, archives
   (`.tgz .zip .tar.*`), `node_modules/`, render output (`out/`, `frames/`, `build/`, `dist/`), `.env` files, API keys or tokens.
   `.gitignore` blocks most of these; don't override it or use `git add -f`.
6. **No secrets anywhere.** API keys live only in environment variables (e.g. `ELEVENLABS_API_KEY`). Never print, copy or commit them.
7. Claude reviews what lands in `main` and may revert anything that breaks these rules.

## 3. Tasks

1. **Work only inside your own set (section 1a) or on a task assigned to you in `TASKS.md`.** Don't touch files outside them.
2. **In `TASKS.md`, change only your own rows** (add one, update its status). Claude keeps the rest tidy. To propose a task, report status or ask for something, write it in your
   `_agents/<name>/NOTES.md` (sections: Doing now, Done, Ready for Claude, Proposals, Conflicts, Notes for Claude).
3. **New version = new file** for drafts (`script_v2.md`, `Thumb_B.tsx`) unless the task says to edit in place.
4. **Finish cleanly:** commit your own paths, push, and add a 1-3 line entry to your NOTES.md. Don't leave half-written files overnight without a note.
5. **If you touched another agent's file by mistake:** stop, note it under "Conflicts", don't try to fix their work.

## 3a. Folder map (`C:\Users\anees\Desktop\Youtube project\`)

```
  AGENTS.md            this rulebook (Claude edits only)
  TASKS.md             task board (each agent edits its own rows)
  AGENT_PROMPT.txt     the prompt Anees pastes into Antigravity / ChatGPT
  README.md            layout overview
  _agents/<name>/      each agent's scratch area + NOTES.md
  plans/               playlist plans (General, Series, Kerala society, Mind Toolkit)
  scripts/<set>-<NN>_<slug>/   narration .tsv, script.md (+ claims table), screenplay, design notes, style-frame .tsx
  episodes/<set>-<NN>/ newer episodes: art/ (JavaScript that draws SVG), sfx.py, UPLOAD_KIT.md;
                       older ones: remotion-src/                               [in git]
  videos/<set>-<NN>/   finished videos, voice clips, SFX, thumbnails            [PC only, not in git]
  design/              make-a-video.md (start here), make-a-short.md (Shorts and Reels), shorts-ledger.csv, channel-style-reference.jpg, story-and-craft.md (house pattern), quality-control.md, episode-worksheet.md, brand.md,
                       style-profile.md, thumbnail-playbook.md, malayalam-narration-patterns.md, production-gotchas.md,
                       g03-g06-pattern.md (evidence only), thumbnail-research/, knitter-channel/
  skills/              Claude skill texts (malayalam-video-studio, malayalam-youtube-script, ...)
  style-references/    Malayalam script style models
  tools/               make-video (voice, cloud drawing), make-short (starter, sameness check), voice-cues, silhouette-video-kit, remotion-lambda, delivery-analysis
  transcripts/         English reference transcripts                           [PC only]
```

Naming: sets are `general`, `series`, `kerala`, `mind`, `pravasi`; episodes `general-07_<slug>`, `series-04_<slug>`, `kerala-02_<slug>`, `mind-02_<slug>`.

## 4. The laptop rule (hard rule)

**Never render on this laptop.** No Remotion renders, no stills, no thumbnails renders, no ffmpeg batch encodes, no
`npm install` of big projects, no long jobs. It crashes (16 GB RAM, thin laptop; G02 was lost at 91%). All renders run in the cloud: `python tools/make-video/submit_render.py` (see `design/make-a-video.md`).
Writing and editing text/code files here is fine. `git pull`/`commit`/`push` are fine; `npm install` and renders are not. The voice script `tools/make-video/voice_takes.py` is fine on the laptop too, because it only downloads small files.

**Exceptions (Anees, 21 Dec 2026):** only when Anees asks for a local render or local voice for one specific task in your chat.
The exception covers that task only, never the next one. Log it in your NOTES.md (what, when, his words) and report credits used; Claude records it in TASKS.md.

## 5. Production pipeline

**The decision ladder (Anees, 21 Dec 2026).** Each step is approved before the next starts. Plan every episode in a copy of
`design\episode-worksheet.md` saved in `scripts\<ep>\`.

1. **Research and references.** Study the channel and comparable videos yourself; write 3 things to keep and 3 to avoid repeating. Don't ask Anees for screenshots.
2. **Promise.** One lived moment + the five entries (cover words, title, first line, what changes in the room, the question that carries the body). One recommendation with reasons.
3. **Script + claims table** → **native read-aloud by Anees** (mandatory).
4. **Look.** 2-3 clearly different treatments of the same moment, same scale. Character variants in one fixed scene, only the portrait changed. Stills only.
5. **Story strip.** One still per key time, place, emotional turn, guide step and the ending, each with its narration line.
6. **Voiced hook** (paid: only after Anees approves the cost of that exact text). Real voice, timing and sound.
7. **Full build** (paid) carrying the approved hook's proportions, acting and rhythm. Keep a cue ledger: id, display line, spoken form, take, cost, approval.
8. **QC** per `design\quality-control.md` (includes Anees's full first-time watch) → captions, thumbnail, upload kit → Anees uploads.

Ask Anees only about unresolved creative choices or authority. A direction he chose stays chosen unless he changes it or a real defect appears.

**Technical gotchas:** read `design\production-gotchas.md` before building audio, captions, Shorts or thumbnails (verified fixes for
Malayalam fonts, ffmpeg limiter, pronunciation, 4K exports).

Good jobs for Antigravity/ChatGPT: research and fact-checking with sources, script drafts, claims tables, thumbnail concepts
and title options, episode art, SRT/upload-kit drafts, analytics write-ups, and whole videos when Anees asks.

## 6. Story and craft (standing rule; full detail in `design\story-and-craft.md`)

Principles from G03, G06, Series 04 and Kerala 02. Past episodes are examples, never templates: **every story gets its own setting,
composition and visual treatment.**

- **Promise:** title, cover and first spoken line are written together; the first line pays them off within 5 s and works with the screen off.
- **Hook:** a lived moment from a Kerala home, recognised instantly. Form per story: dialogue, a question to the viewer ("...ഇല്ലേ?") or an action. No greeting, series talk, citation or question list in the first breath.
- **One story, in order:** after the hook, one clear reset, then forward in time. No alternate timelines, replays or second "real ending". Time changes must be clear from the voice alone.
- **Order: emotion first, then data and science, then solutions** (Anees, Kerala 02). Science arrives when the viewer asks why. 3-6 findings, said simply, almost no researcher names.
- **Kerala number** only when verified and it fits, after the person's story has landed. Never invent or force one.
- **Repair inside the story**, with follow-through. Then an explicit turn to the viewer.
- **Viewer guide:** each step = exact words + a visible action + a fallback; show how the other person experiences it; people act while viewers learn (no static guide). Safety line where coercion or danger is possible.
- **End:** helpline where relevant (spoken "ടെലി മനസ്സ്", written Tele-MANAS 14416), one plain moral line at most, one answerable question about the viewer's own home.
- **Length:** earned by clarity and practical value; usually 7-8.5 min. Never pad.
- **Look:** readable, expressive faces at adult proportions when emotion carries the story; simple sets; night allowed, blacked-out faces not. Continuity ledger for story props. Stable blocking; each cut reveals something; no perpetual zooms or drifts. No chart paper, diagrams or slide-like cards. Noto Sans Malayalam 900, never squeezed. Background people must not be clones.
- **No chapter announcement slides, no series/episode badges (`KNITTER / K02`) or tag, no thank-you end slide** (Anees, 21 Dec 2026). Short labels for a time change, a reset or a practical step are fine. Series identity lives only in the playlist and the end screen.

## 7. Narration and evidence on screen

- **Confident expert narration.** No evidence-grade colours, no on-screen study cards, minimal stats, simple literature mentions only ("ഒരു പഠനത്തിൽ കണ്ടത്..."). Still fact-check everything behind the scenes (claims table in `script.md`).
- Every claim must be traceable to a real source. Drop anything you can't trace. Never invent studies, numbers or quotes.

## 8. Malayalam script style

- **Original Malayalam writing, never a translation** of the English transcripts or of any other channel.
- Primary model: **Science 4 Mass** (calm, clear, evidence-led). Hooks only from JBI Tv / Aadhil Unais; sentence construction only from Sharique.
- Spoken Kerala register; Manglish for English/clinical terms where people actually say them in English. This holds **in narration and on screen**: keep the English a Kerala viewer would say or expect (`Zero Income Test`, `B.Com`, `FULL PRICE` / `DISCOUNT`, `California`) instead of literal Malayalam coinages (`പൂജ്യം വരുമാന ടെസ്റ്റ്` was rejected, 21 Dec 2026).
- Follow `design\malayalam-narration-patterns.md` exactly. Key points: general truths in -ും / -ആറുണ്ട് (not -ുന്നു); verbs, not -ൽ verb-nouns; no എന്നത്; no comma asides; show first, then "ഇതിനെയാണ് X എന്ന് വിളിക്കുന്നത്"; അഥവാ at most ~2 per video; more നമ്മൾ and -ആറില്ലേ?; most sentences one breath (about 7-12 words; keep a longer one when its rhythm works aloud); connector opens the sentence; clear beats short, so finish the thought (see "What Anees's own edits show").
- Label every line as narration, dialogue (whose), thought or "heard as" in production notes; labels never reach the TTS text. Name the person or time again when a pronoun could point two ways. Replace abstract advice with words a person can say or an action they can do.
- No greeting and no fixed sign-off unless Anees chooses one.
- **Explain it plainly** (Anees, 27 Dec 2026): no "8 out of 10" sentences, one finding at a time, name the person, no poetic hints, and every piece of advice is a new point with its reason. Rules and before/after lines: `design\malayalam-narration-patterns.md`.
- Format: `script.tsv` built into `narration.tsv` + `script.md` with a claims table (claim, source, link, status).
- **Native read-aloud by Anees is mandatory** before narration is generated.

## 9. Voice and audio

- Narrator: **ElevenLabs "Amal Suresh - Calm"**, model `eleven_v4`, language `ml`.
- **ElevenLabs credits are shared and limited.** Any agent may record narration, but only with `tools/make-video/voice_takes.py` (Claude also has the connector), and only after Anees has said yes in that agent's chat to the exact text and the exact number of credits. One yes covers one script. Never record a line twice unless Anees marked it.
- **Default for every set:** one clip per sentence. Speech sped to **1.25x** (ffmpeg atempo, pitch kept). Pauses between clips: at least 0.7 s, 0.85 s next to a character's line, 1.1 s after a question, 1.8 s at a chapter turn or before new advice (Anees called shorter ones "a bit rushed", 26 Dec 2026).
- **Kerala 02 only (a trial of 21 Dec 2026; Kerala 04 went back to the default):** one cohesive take per chapter
  (`eleven_v4`, stability 0.50, similarity_boost 0.80, one direction tag for the whole video, e.g. `[warm, deeply empathetic Malayalam storyteller, natural conversational pace]`),
  so the tone doesn't jump between clips. Speed **speech only** to **1.10x**; rebuild the pauses as contrast holds: 0.40-0.55 s for momentum, 0.65-0.85 s for normal beats,
  and only ~4 earned holds of 1.20-1.55 s. Reference: `episodes/kerala-02/build_v5_audio.py`. Cost: a one-word fix re-voices a whole chapter, so lock the text before voicing.
- **Cutting a take at its internal pauses:** only the chapter-take method above, which cuts at detected silences and adds short fades. Never hard-cut mid-phrase or without fades ("sounds awful", 18 Dec).
- **Display vs spoken spelling:** keep both in the cue ledger. Captions use the official name; the TTS input uses what Anees wants heard (e.g. written Tele-MANAS, spoken ടെലി മനസ്സ്). Confirm by listening in context.
- **Tone and cues in every script (Anees, 23 Dec 2026, standing rule: "The tone and cues should be there for all scripts"):** every long video and Short, before the read-aloud. Already voiced videos stay as they are.
  - **Tone** = how a line sounds. It is direction only. **Record without tone tags:** Anees compared both by ear and chose no tags (23 Dec 2026). To move the stress, reword the line. Dialogue and thoughts always have one; narration has one where the feeling changes.
  - **Cue** = how the line should land, plus the silence after it. It is never spoken and never sent to ElevenLabs.
  - Write `script.tsv`, then run `python tools/voice-cues/build_cues.py scripts/<folder>`. It makes `cues.csv` (the cue sheet), `tts.tsv` and `narration.tsv`, and stops if a spoken line has no tone or cue. A script without `cues.csv` is not finished.
  - How to choose tones and write cues: `design/malayalam-narration-patterns.md`, "Tone and cues".
- All characters are voiced by Amal unless Anees decides otherwise for an episode.
- **No background music.** Voice-first mix: low room tone for place and time, only motivated effects, nothing loud under emotional lines; a quiet beat may need no effect. Scene-matched sound effects are fine (ambience about -32 LUFS, one-shots about -24 LUFS, voice about -15 LUFS).

## 10. Images, thumbnails, titles

- **No Gemini and no AI image generators** for scene art or thumbnails. Draw with code: SVG / Remotion TSX / HTML-canvas.
- Every thumbnail follows `design\thumbnail-playbook.md`: one lived moment + the video's own characters in a lit scene (section 8, the newest rules) + 2-6 everyday Malayalam words; no big crying faces; no abstract metaphors or poetry; give the situation, not only the feeling; high contrast; must read at 168 px wide. Explainer look, not drama look. Anees rejected neon/bright looks and repeated face+text formats. He wants clickbait-style hooks tried, but honest to the video.
- **Look like the video (Anees, 26 Dec 2026):** use the episode's own characters, clothes and rooms, never a newly drawn face. Leave one open question that is clear without knowing the story. Strong in-video frames make good candidates.
- **Text never blocks the picture:** no chunky pill boxes over faces or key props. Borderless heavy-outlined Noto Sans Malayalam 900 over a soft dark bottom fade; lift characters above the text zone; keep the bottom-right duration badge clear; check at 168 px in dark and light mode.
- **Covers for Shorts** follow `design\make-a-short.md` section 6 instead of the bottom fade above, because the first 35 all have that fade.
- **Test & Compare (Anees, 21 Dec 2026):** one primary thumbnail per the playbook, plus at most one challenger that differs in the idea (not cosmetics), run in YouTube Test & Compare once impressions allow. **No split-screen thumbnails.**
- Titles: **Malayalam first** (the English part gets cut on mobile), naming the moment or the surprising claim, matching the thumbnail. State the thumbnail's question in the video's first 5 s.

## 11. Working with Anees

- Research and decide what you can from project evidence first; ask Anees only the unresolved creative choices (story frame, look, characters), with one recommendation and reasons. Show stills and same-scene comparisons, not descriptions. No imposed house signature beyond `design\brand.md`.
- **Never say a cut works or flows until Anees has done the full first-time watch** (`design\quality-control.md`). AI agents cannot hear audio: report exactly what was and wasn't checked.
- He wants direct, evidence-based answers and blunt truths. Tell him when something is wrong, including his idea.
- Anything that costs money or credits, publishes, or deletes: ask him first.

## 12. Reference-only material

- The Claude Duet research packs (`research-pack-2026-12-14`, `research-pack-2026-12-16`, in Claude's cloud folder) are **reference only**: research, concepts, pointers. Don't adopt their plans, scripts or decisions, and don't raise their open questions with Anees.
- `plans/30-episode-evidence-series.md` is an unused duplicate and is deliberately not in the repo.

---
Last updated: 27 Dec 2026 (Claude): Shorts get their own guide, `design/make-a-short.md`: new story, telling and cover each time, always in the channel's own drawing style (`design/channel-style-reference.jpg`). Earlier that day: any agent can make a full video: new `design/make-a-video.md`, cloud drawing for everyone, voice with Anees's yes, longer pauses, no tone tags, plain explanations, newest cover rules. Before that, 21 Dec 2026: Series 04 learnings merged as Anees approved (§5 decision ladder, §6 story-and-craft, §8 line labels, §9 spoken spelling + mix, §11 asking and QC). Earlier the same day: Kerala 02 learnings (§4 exceptions, §6 order + no slides/badges, §8 English words, §9 Kerala audio, §10 thumbnails).
