---
name: malayalam-video-studio
description: Make Anees's Malayalam YouTube explainer videos as a system. Research the story, setting and visuals, adapt the script, interview Anees on design, agree a brief and style frames, then produce with ElevenLabs and Remotion. Use when he asks to make a video.
---

> **Superseded, history only.** An old copy kept under the retired silhouette-video name. The current skill is `skills/malayalam-video-studio/`, and the house rules are in `design/story-and-craft.md` (21 Dec 2026).


# Malayalam video studio

A system, not a fixed template. Every video goes through six phases:

1. **Research**: story, setting and visual approach.
2. **Script adaptation**: rework the script so it plays as a story on screen.
3. **Design interview**: Anees decides.
4. **Design brief and style frames**: approve before building.
5. **Production.**
6. **Review and learn.**

Never skip phases 1–4. Two layers:
- **Brand layer** (`/mnt/project-files/design/brand.md`): constant in every video. It covers the Amal Suresh voice, evidence-first sources, story-led structure, the craft signature and the quality bar. There is no ident, logo, sign-off or fixed colour unless Anees adds one.
- **Per-video design**: everything else varies, decided in phases 1–4. Anees owns both.

Inputs: an approved script from the `malayalam-youtube-script` skill (`scripts/<set>-<NN>_<slug>/script*.md`, latest version). Read these first:
- `/mnt/project-files/design/style-profile.md`: current defaults, dislikes, and the per-video design log.
- The kit at `/mnt/project-files/tools/silhouette-video-kit/`, with its README. The PC copy is in `Desktop\Youtube project\tools\`.

## Phase 1. Research (Claude does this before asking anything)

The goal is to arrive at the interview with informed options, not blank questions. Write `scripts/<set>-<NN>_<slug>/design_research.md`. Keep it to about two pages.

1. **Story and setting research.** What world and story should carry this topic? Find:
   - Real Kerala and Malayali context for the topic: places, customs, eras, institutions, everyday scenes (a matrimony bureau, a Gulf departure at Kochi airport, a joint family home, a family court corridor, a campus).
   - Real, documented cases or news events that can serve as a hook. Cite them, and use only what is publicly reported, without naming private individuals.
   - Historical background that explains why things are as they are.
   - 2–3 **story frames** that could carry the whole video. For example:
     - follow one composite character through the problem
     - a then-vs-now journey across generations
     - a mystery with clues, where each chapter adds evidence
     - a day in the life
     - a myth put on trial
     - one object (a wedding sari, a letter, a phone) that travels through the story
   - For each frame: why it fits, which claims it can carry, and the risk (e.g. a composite could be mistaken for a real person).

2. **Script anatomy.**
   - The emotional arc: where tension, surprise, sadness and relief sit.
   - The 3–6 key numbers or claims that need a visual.
   - Candidate metaphors.
   - Places, people types and time periods that must be shown.
   - Sensitive content (divorce, abuse, mental health): faces and identifiable people may be inappropriate there.
3. **Reference scan.**
   - Find 3–5 well-performing videos on the same topic or format, both Malayalam and English. Use the person's Chrome; YouTube is blocked from the cloud.
   - For each, note: views and age, length, visual technique, how the hook works in the first 30 s, how numbers are shown, music and pacing, and what feels weak.
   - Record the evidence: channel, view count, date.
   - Never claim a tool or technique without evidence such as a description, credits or the channel's own statements. Say when something is an inference.
4. **Technique options.**
   - From the scan and the kit, list 2–3 **design directions** that fit this script. Each is one line of style plus one line of why it suits this topic.
   - Mix and vary across videos. Look at the design log so the channel doesn't repeat itself.
   - Options include, but are not limited to:
     - silhouette parallax (current default)
     - paper-cut layered collage
     - ink-wash or line-art on textured paper
     - flat-colour characters with simple faces
     - isometric miniature-world Kerala
     - infographic-led with bold typography
     - documentary-style map and archive look
     - mixed media (illustration with real photo textures the user supplies)
     - "the narrator's notebook" hand-drawn reveal
5. **Evidence check.** Apply the attention and learning rules (below) to each direction, and flag anything that would break them.
6. **Feasibility.**
   - For each direction, say plainly what Claude can draw and animate in Remotion code, and what needs external assets.
   - External assets include AI images, an illustrator, the user's photos, or a licensed music track. Give the cost and who must buy or download them. Claude never buys or downloads; the user does.

## Phase 2. Script adaptation (Claude may rewrite; Anees approves)

Anees allows changes to the script to make the video more gripping. Work on a copy, `script_vN+1.md` (never overwrite the approved one), and follow the `malayalam-youtube-script` skill's style rules: Science 4 Mass register, spoken Kerala Malayalam, Manglish for technical terms.

Allowed:
- Restructure around the chosen story frame.
- Write a stronger cold open from a concrete scene or a real reported event.
- Add a composite character or a recurring setting.
- Open and close curiosity loops per chapter.
- Turn abstract lines into scenes.
- Cut lines that have no visual or story job.
- Add short scene-setting narration.
- Shorten for pace.

Not allowed:
- Changing what a claim says.
- Adding numbers without a source.
- Presenting a composite or dramatised scene as a real person or event. Say "ഒരു ഉദാഹരണം" or "imagine…" on screen or in narration.
- Dropping the honesty and limits sections.
- Copying lines from reference videos.

Update the claims table: every new or moved claim keeps its source and VERIFY/DATED tags. New facts found in Phase 1 enter only with a source.

Write `CHANGES_vN+1.md`: each change and why (hook, clarity, story, pace), with the before and after of key lines. Anees approves the script together with the design brief in Phase 4. A human read-aloud of the new lines is still required before voice generation.

## Phase 3. Design interview (Anees decides)

Ask in **one message**, at most 11 numbered questions. Each question has:
- options drawn from the research
- a recommended option with a one-line reason
- the current default from the style profile

Anees can answer briefly ("1b, 2 default, 3: …") or say "defaults" to accept every recommendation. Use a `request_decision` card only for the single biggest choice: the story frame plus visual direction. Ask follow-ups only where an answer is ambiguous.

Question bank. Pick the ones that matter for this video. Skip any the style profile already settles, unless the research suggests changing it.

1. **Story frame and script changes**: which researched story frame (or none), and whether he accepts the proposed script changes, with a link to `CHANGES_vN+1.md` and the 3 biggest changes summarised.
2. **Visual direction**: which of the 2–3 researched directions, or a mix.
3. **Feel**: calm and reflective, urgent and investigative, warm and hopeful, or playful. This drives palette, music and camera speed.
4. **Characters**:
   - faceless silhouettes
   - simple faces
   - objects and symbols only, no people
   - an on-screen narrator figure
   - Anees himself on camera for intro and outro
5. **Colour**: suggested palette families for this topic, or one he names.
6. **Data style**:
   - people-as-units in the scene
   - objects (houses, boats, coins)
   - clean infographic moments
   - number-only typographic hits
   Also: keep or change the teal/amber gender coding.
7. **Recurring channel elements**:
   - opener or ident (idea options, e.g. nilavilakku lamp, a book opening, a Kerala map, his own voice line)
   - greeting
   - sign-off line
   - lower-third or source-tag style
8. **Text on screen**: minimal (numbers and places), or more (key terms, questions). Burned captions or YouTube SRT.
9. **Sound**:
   - voice tone (Amal Suresh calm, or a different read style or voice)
   - music mood and source: synth placeholder, or a track he downloads
   - ambience on or off
10. **Pace and length**: target minutes, cold-open length, chapter count.
11. **Anything to include or avoid**: references he likes, his photos or footage, sensitive points.

Record every answer in the design log of `style-profile.md`. When Anees says a choice should become permanent, move it into the defaults table.

## Phase 4. Design brief and style frames (approval gate)

1. Write `design_brief.md`: chosen story frame, chosen direction, palette, characters, data style, recurring elements, sound, pace, and the shot list (one row per narration sentence: scene type, palette, camera, data visual, on-screen text ≤5 words, transition, sound cue, gap).
2. Render **2–3 style frames**, full-quality stills of real moments from this script in the chosen direction. Attach them. A 10-second moving test is better when the direction is new to the channel.
3. Ask for approval of the adapted script and the frames together, or for changes. Do not generate the voice or start full production until both are approved.

## Phase 5. Production

**Voice.**
- `api.elevenlabs.io` is blocked from the cloud. Start Remote Control on `C:\Users\anees\Desktop\Youtube project`.
- Have it run `py tools\silhouette-video-kit\pc\tts_elevenlabs.py <narration.tsv> <out>`.
  - `narration.tsv` is `s01<TAB>text`, one sentence per line, with numbers written as spoken Malayalam words.
  - The key comes from the user env `ELEVENLABS_API_KEY`. Never print it.
- Cost: about 0.37 credits per character on eleven_v4. A 10-minute script is about 8–9 k of the 40 k monthly credits. Report what's left.
- Stop Remote Control, then `device_stage_files` the clips.
- **Anees must listen for mispronunciations** before animation timing is final. Regenerate only the bad lines with `--only s07,s12`. Fix a word by respelling it in the TSV.

**Assemble.**
- `cloud/assemble_voice.py` gives `voice.wav` and `timings.json`.
- Set the gap before each sentence: 0.3 s default, 0.5 before a reveal, 0.8–1.2 before a chapter.
- Compute all cuts and events from `timings.json`, never hard-coded seconds.

**Build.**
- Use Remotion 4.0.547. Copy the kit and run `npm ci`. Use `ExampleColdOpen.tsx` as the pattern: depth `Layer`, `Glow`, `Haze`, `BigNumber`, `LocationTag`, `Fade`, and the `setTiming(props)` approach.
- `art.tsx` is the motif library: people, palms, grass, hills, clouds, birds, hall, pandal, Kerala house, vallam, water, rain, stars, nilavilakku, phone glow, bus.
- A new direction needs new primitives. Build them as reusable components and test them on the Gallery composition.
- Save new motifs back to the kit so the library grows.
- Use seeded `random()` only.

**Music and mix.**
- Use the track Anees supplied, or `cloud/music_pad.py` (moods: tension, reflective, hopeful, night) as a placeholder.
- `cloud/mix.sh` sets voice −16 LUFS and music about −29 LUFS ducked.

**QA.**
- Render a contact sheet at every sentence start + 1 s, and check:
  - text is legible
  - nothing clipped
  - no figure blobs
  - counters end on the exact sourced number
  - a source tag is on every number
  - the brief is followed
  - the variety rules below hold
- Check with `ffprobe` that video and audio durations match.
- Claude cannot hear audio. Say so.

**Render.**
- `--codec=h264 --crf=22 --concurrency=4` with `/opt/pw-browsers` chrome-headless-shell.
- Delivery copy: CRF 25, AAC 160k, `+faststart`, under 25 MB per file for `device_commit_files`. Split if needed.
- Save to `/mnt/project-files/videos/<set>-<NN>/` and the PC's `Desktop\Youtube project\videos\<set>-<NN>\`, with the SRT.

## Phase 6. Review and learn

- After Anees watches it, ask two things: what to fix in this video, and what should change for future videos.
- Apply fixes. Log his feedback in `style-profile.md`, under dislikes or as new defaults.
- The next interview should be shorter because the profile has learned.

## Attention and learning rules (evidence-graded)

**Strong evidence** (Mayer 2023, APA chapter, median d from meta-analyses):
- **Temporal contiguity, d = 1.31.** The visual appears as the word is spoken. Key numbers land within ±0.3 s.
- **Coherence, d = 0.86.** Cut irrelevant decoration and facts.
- **Signaling, d = 0.70.** Highlight the one thing that matters.
- **Personalization, d = 1.00.** Use a conversational register.
- **Voice, d = 0.74.** A human-sounding voice beats a robotic one.
- **Redundancy, d = 0.10.** Little gain from text that repeats narration.

**Moderate evidence:**
- Guo, Kim & Rubin 2014 (6.9 M edX sessions): shorter videos and informal delivery hold attention. MOOC context, not YouTube.
- Loewenstein's information-gap theory: open a specific question the viewer can name, then close it.

**Weak evidence** (creator lore; test against our own retention graphs):
- The strongest concrete scene goes in the first 30 s.
- Change the visual every 4–8 s.
- Put a pattern interrupt every 60–90 s: palette change, silence beat, direct question, or a new scene type.

**Variety rules** (any direction):
- One idea per shot, 3–8 s.
- No shot over 10 s without a camera event.
- No scene type or palette twice in a row.
- At least 8 distinct scene types per 10 minutes.
- The big pull-back reveal at most 3 times.

## Honest limits (say them when they matter)

- Claude-drawn art is code-built vector, clean but simpler than a studio illustrator's. Characters can walk and sway, not act. Detailed faces and expressions need external illustration.
- No real people's likenesses, and no news footage (copyright).
- The synth music is a placeholder.
- Render time is about 2 minutes per 30 s.
- ElevenLabs Malayalam can mispronounce names, so a human listen is required.
