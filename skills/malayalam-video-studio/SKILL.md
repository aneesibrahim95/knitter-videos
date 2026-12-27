---
name: "malayalam-video-studio"
description: "Make Anees's Malayalam Knitter explainer videos: research, promise, script and read-aloud, look stills, story strip, voiced hook, full build in Remotion with ElevenLabs, first-time-viewer QC and release."
---

# Malayalam video studio (Knitter)

Every episode is a new story with a new visual idea, built on a fixed identity. The rules live in the repo, so read them first, every time:

- `design/make-a-video.md`: the steps, commands and stops of the current toolchain (SVG art drawn in the cloud, no Remotion). It wins over the build notes below.
- `AGENTS.md`: ownership, git, costs, the laptop rule, voice settings, thumbnails.
- `design/story-and-craft.md`: what to make (promise, one story in order, science at the "why", repair, viewer guide, faces, camera, sound).
- `design/quality-control.md`: how a cut is judged. Includes Anees's full first-time watch.
- `design/episode-worksheet.md`: copy it to `scripts/<ep>/worksheet.md` and keep it current.
- `design/brand.md`, `design/style-profile.md` (defaults, dislikes, design log), `design/thumbnail-playbook.md`, `design/malayalam-narration-patterns.md`, `design/production-gotchas.md`.

Past episodes (G03 ink-wash, G06 two time zones, S04 geometric kitchen) are examples. **Never reuse one as a template.** Reusing one, or recolouring an old layout, counts as copying.

## The decision ladder

Each step needs Anees's approval before the next one starts. Ask only about choices that are still open, give one recommendation with reasons, and show pictures rather than descriptions. A direction he has chosen stays chosen unless he changes it or a real defect appears.

### 1. Research and references (before asking anything)

Write `scripts/<ep>/design_research.md`, about two pages:
- Real Kerala context for the topic: places, customs, everyday scenes, publicly reported cases. Never name private individuals.
- The lived moment and 2-3 candidate story frames, each with why it fits, which claims it can carry, and its risk.
- 3-5 comparable videos, studied yourself. Use Anees's Chrome, because YouTube is blocked from the cloud. For each, record the first spoken line, what the cover promises, when the promise is paid, how the first explanation arrives, and what the characters do meanwhile. Separate public views from CTR and retention. Never call a design a proven winner on taste.
- Three qualities to keep, and three compositions or devices to avoid repeating, checked against the design log.
- Feasibility: what can be drawn in code and what cannot. No image generators and no Gemini.

### 2. The promise

Fill in the worksheet's five entries: cover words and expression, title, first spoken line, what changes in the room, and the question that carries the body. The first line pays off the cover and title within 5 s and works with the screen off. Recommend one. If Anees asks for options, vary the emotional premise, not the colours.

**Choose the topic and the exact claim before any thumbnail styling.** In a random sample of 220 videos from 44 channels (26 Dec 2026), no thumbnail design trait reliably predicted views, and channels got hits and flops from the same template. Write 3 different claims for the video, each a specific event, result or question the video really answers. Pick one with Anees, then draw the cover.

### 3. Script and read-aloud

Use the `malayalam-youtube-script` skill. Keep the script chronological, label every line by type, and include a claims table. Before Anees sees it, check every science and guide line against "Explain it plainly" in the narration patterns. **Anees's native read-aloud is mandatory before any voice is generated.** Show changed lines together with their neighbours.

When adapting an existing script, work on a copy (`script_vN+1.md`, plus `CHANGES_vN+1.md` with the before and after of key lines).
- **Allowed:** restructure around the story, write a stronger cold open, add a composite character, turn abstract lines into scenes, cut lines with no story job, shorten for pace.
- **Not allowed:** changing what a claim says, adding unsourced numbers, presenting a composite as a real person ("ഒരു ഉദാഹരണം"), or copying lines from reference videos.

### 4. Look (stills only)

- Show 2-3 clearly different treatments of the same story moment, at the same scale.
- Show character variants in one fixed scene, with setting, camera, light, action and type held constant. Change only the portraits or proportions being judged.
- Check adult proportions with a full standing view beside a counter, a door and the partner.
- Draw everything in code: SVG, Remotion TSX or canvas. Render the stills in the cloud, never on the laptop.

### 5. Story strip

Make one still per key time, place, emotional turn, guide step and the ending. Give each its narration line and timecode. This catches confusion before any money is spent. Start the continuity ledger here.

### 6. Voiced hook (paid)

Get Anees's cost approval for the exact text first. Build the hook with the real voice, timing, animation and scene sound. A silent board does not prove emotional delivery.

### 7. Full build (paid)

Carry the approved hook's proportions, acting, lighting and rhythm through the middle and the ending.

**Voice** (cloud ElevenLabs connector, the default path):
- Run `account_get_usage` first and report the credits left.
- `creative_create_flow` once. Then, per sentence, `creative_generate_speech` with the Amal Suresh voice (`9vXHtvwThRIkqqC4GqoK`, confirm it via `creative_list_voices`), `eleven_v4`, `{"language_code":"ml"}`, `generations_count` 1 and the `flow_id`.
- Poll `creative_get_flow_run_status`. **Never re-call generate to retry**, because it charges again.
- Download through `fallback_download_url`.
- If the cloud connector is unavailable, fall back to the laptop over Remote Control (`tools/silhouette-video-kit/pc/tts_elevenlabs.py`). This is TTS only, never a render.

**Assemble:**
- Trim the leading and trailing silence of each clip, then apply `atempo=1.25`.
- Pauses go only between clips: at least 0.7 s, 0.85 s next to a character's line, 1.1 s after a question, 1.8 s at a chapter turn or before new advice. Adjust by ear.
- Never cut a clip at its internal pauses.

**Cue ledger:** id, speaker or line type, display line, spoken form, take, cost, approval, and whether it was heard in the mix. Reuse approved takes wherever the wording fits.

**Build:**
- Remotion 4.0.547.
- Derive all timing from the clip timings. Never hard-code seconds.
- Start from stable blocking. Each cut reveals a reaction, a detail, a new time or a changed relationship. Give people purposeful actions before moving the camera.
- Labels only for a time change, a reset or a step, in Noto Sans Malayalam 900, never squeezed.
- Keep the continuity ledger current.

**Mix:**
- No music.
- Low room tone, plus only motivated effects (generated with the ElevenLabs connector or the kit's `sfx_elevenlabs.py`).
- Voice about -16 LUFS, true peak at or below -1.5 dBTP.
- Follow the limiter note in `production-gotchas.md`.

**Render:** in the cloud only, using Remotion Lambda or the cloud box with `/opt/pw-browsers` chrome-headless-shell. Settings: `--codec=h264 --crf=22`. Deliver the master plus the SRT to `videos/<ep>/` on the PC.

### 8. QC, then release, then Shorts

- Run `design/quality-control.md`. You do the picture-only review, compare the final mix against the cue ledger with speech-to-text (`creative_transcribe_audio`), and run the technical checks. **Anees does the full first-time watch and the listening.** You cannot hear audio, so say so.
- Never write "flows well" or "works" before his watch.
- Keep a review log in `scripts/<ep>/review_log.md`.
- Release: final MP4, thumbnail (from the playbook: one primary, plus at most one Test & Compare challenger, never a split-screen), Malayalam-first title, description, chapters from the final timing, SRT, pinned comment and end screen. Uploading, publishing, pinning, replacing and deleting each need Anees's authority.
- Thumbnail pass or fail check: readable at 168 px wide, one idea, words a real person would say, honest to the video, clearly different from the channel's last thumbnails. Once it passes and Anees approves, stop restyling.
- Test & Compare: the challenger differs in the claim or the scene. The first design question worth testing is brightness on relationship and story videos: same scene and words, dark against clearly brighter.
- Shorts: at most two, each a different question that the episode answers, with a cover-worthy frame and Related video set to the episode.

## Review and learn

- After Anees watches, ask two things: what to fix in this video, and what should change for future ones.
- Log his answers in the design log in `style-profile.md`.
- Send rule changes to `story-and-craft.md` through a pull request. Separate permanent preferences from one-episode decisions.
- Read the 7-day retention, and record observed data separately from hypotheses.

## Attention and learning evidence

**Strong** (Mayer 2023, APA chapter, median d from meta-analyses):
- **Temporal contiguity, d = 1.31.** Show the visual as the word is spoken.
- **Coherence, d = 0.86.** Cut decoration and facts that don't serve the story.
- **Signaling, d = 0.70.** Highlight the one thing that matters.
- **Personalization, d = 1.00.** Use a conversational register.
- **Voice, d = 0.74.** A human-sounding voice beats a robotic one.
- **Redundancy, d = 0.10.** Little is gained from labels that repeat the narration.

**Moderate:**
- Guo, Kim & Rubin 2014: informal delivery and no padding hold attention. This is from MOOCs, not YouTube.
- Information gap: open a specific question the viewer can name, then close it.

**Thumbnails** (our own study, 26 Dec 2026: 220 random videos, each compared with its own channel's usual views; details in `design/thumbnail-playbook.md`):
- No reliable link with views was found for face size, strong emotion, word count, numbers, clutter, colour strength, or photo against illustration. Small effects can't be ruled out.
- Leads to test, not rules: dark backgrounds did worse on psychology and story videos (0.41 times the views, not significant after correction), and split layouts did worse (0.56 times, 16 videos).
- Views aren't click rate. Never call a look proven from views. Only Test & Compare on Knitter's own videos can show cause.

**Weak** (creator lore, so test it against our retention): the strongest concrete scene goes in the first 30 s. The old rules about changing the visual every 4-8 s, a camera event every 10 s, and a pattern interrupt every 60-90 s are **retired**. Stable blocking with purposeful action worked better (Series 04).

## Honest limits

- No real people's likenesses and no news footage.
- Art drawn in code is clean vector. Faces can act through eyes, brows, mouth, hands and posture, but it is simpler than a studio illustrator's work.
- AI agents cannot hear audio. The listening is Anees's.
- ElevenLabs Malayalam can mispronounce names, numbers and abbreviations. Keep the spoken form separate from the display form, and listen in context.
- Credits are limited (starter plan). Plan takes so that a fix stays cheap.
