# Channel style profile

> **Brand layer first:** read `design/brand.md` before any phase. Its constants (voice, typeface, recognisable Kerala moment, readable faces, off-screen evidence, practical help, no music) and the **quality bar** in `quality-control.md` apply to EVERY video, whatever the visual direction. The per-video design interview only varies things *inside* that layer. Do not ask the brand questions again once brand.md is approved.

This is the living record of Anees's design choices. The `malayalam-video-studio` skill reads it before the design interview and appends to it after each video. It holds **defaults, not rules**: Anees can change any of them for any video.

## Current defaults (last updated 21 Dec 2026)

House story and craft rules: `story-and-craft.md`.

| Area | Default | Status |
|---|---|---|
| Voice | ElevenLabs Amal Suresh – Calm (`9vXHtvwThRIkqqC4GqoK`), eleven_v4, ml | Chosen by Anees, 30 Nov 2026 |
| Visual language | Designed per script. Cinemagic is the starting reference only: "inspired but not the same" (Anees, 30 Nov 2026). Each brief states how the video departs from it. | Per video |
| Characters, accent colour, verdict devices | Designed per script | Per video (Anees, 30 Nov 2026) |
| Characters | Expressive, readable faces at adult proportions whenever emotion carries the story; faceless silhouettes only when it doesn't | Anees, Series 04, 21 Dec 2026 |
| Data | Only when verified and it fits; inside the scene, never on cards | Series 04 / Kerala 02, 21 Dec 2026 |
| On-screen text | Short labels for time changes, resets and steps only; Noto Sans Malayalam 900; no slides, badges or series tag | Anees, 21 Dec 2026 |
| Camera | Stable blocking; each cut reveals something; action before camera move | Series 04, 21 Dec 2026 |
| Source tags | None on screen; sources in the YouTube description | Anees, 10 Dec 2026 (confident narration rule) |
| Captions | YouTube SRT, not burned in | Default |
| Opener / ident | None (Anees, 30 Nov 2026) | Fixed |
| Music | None. Voice-first mix with motivated sound effects | Anees, 4 Dec 2026, confirmed in Series 04 |
| Greeting and sign-off line | None (Anees, 30 Nov 2026) | Fixed |

## Things Anees has said he dislikes
- Slide-like videos: text cards and bar charts stacked like PowerPoint (General 01 draft, 29 Nov 2026).
- Robotic TTS (Sarvam Bulbul, 29 Nov 2026).
- A fixed, unchangeable signature imposed without asking him (30 Nov 2026).
- Copying the reference (Cinemagic) instead of improvising on it (30 Nov 2026).
- "Copy paste": recreating a past episode's room, split screen or layout, or only recolouring it. Also a look that "came from a different YouTube channel" (Series 04, Dec 2026).
- Adults drawn with child-like proportions; cluttered sets; a new decorative prop in every shot (Series 04 kitchen v1).
- Multiple timelines, alternate outcomes and unexplained returns (Series 04 Cut 1).
- A story that ends without practical help (Series 04 Cut 5), and a practical guide where nobody does anything (Cut 6).
- Formal study interruptions in the middle of an emotional exchange, and vague, generic advice (Series 04 Cuts 2-4).
- Dull, muted, low-contrast colouring (General 01 style frames, 30 Nov 2026). Use saturated, high-contrast palettes: rich sky gradients, near-black silhouettes, one strong warm light.

## Per-video design log
Add one entry per video, newest first: date, video, chosen direction, every answer that differed from the defaults, and Anees's feedback after review.

- **24-26 Dec 2026, Pravasi 04 to 07 and Kerala 04 ("look v2"):** Anees wanted faces between Pravasi 01 to 03 and Kerala 02. Result: `face4()` in `episodes/pravasi-04/art/cast.js` (solid dark eyes, one small nose, small mouth, head 13% larger). Approved on 25 Dec and used since. Each video has its own family, rooms, clothes and one story object (red notebook, blue suitcase, phone clock, churidar, nail and calendars). Pacing feedback: "a bit rushed" (Pravasi 07), "lacks a bit of emotional connect" (Kerala 04 v2).
- **23 Dec 2026, Pravasi 01 (empty daily call):** Anees chose bright cream by day (about two thirds) and night blue at night, in the clean geometric family of Series 04. No curled moustaches ("looks funny"). First episode drawn as plain SVG functions and browser frames instead of Remotion.

- **20-21 Dec 2026, Series 04 (emotional flooding), made by Codex:** composite couple Manu & Meera; one rainy evening in a Kerala kitchen at 8:30, told in order after a dialogue hook ("നിന്നെ കല്യാണം കഴിച്ചതാണ്..."); **clean geometric vector world** (Kurzgesagt used only as a reference for clarity), expressive faces (original pair A chosen from six in the same scene), adult proportions, simple kitchen, prop ledger (striped glasses, tea vessel); pill labels for time and steps; Amal for all voices at 1.25x; no music; rain, sink and steps. Cut 7, 7:40, public (youtu.be/9wn6xGOEmXY); cover "എന്നെ കെട്ടിയത് തെറ്റായോ?" with two faces; two Shorts (Regret, Dishes). Took 7 cuts; lessons are in `story-and-craft.md` and `_agents/chatgpt/knitter-handoff-v1/`. **Not a template.** Feedback: approved; retention not yet read.

- **15 Dec 2026, General 06 (pravasi marriage):** design questions asked with recommended defaults; Anees didn't answer, so the defaults were used. Composite couple Faisal (Dubai, 6-man room) & Sajna (Malappuram); new look **"Two time zones"**: a permanent split screen, Dubai room in cool blue (bunk beds, AC, tower lights) against a Kerala verandah in warm amber (tiled roof, palms, bulb), with both clocks shown. The split merges on leave, cracks in the hook, and goes dark when the call ends. Faceless rim-lit figures (G05 Figure), word slabs, no source tags; Amal 1.25x, no music, SFX (AC room, airport, video-call ring, suitcase, glass crack). Thumbnails are photo-real Gemini scenes with text added in the cloud. Feedback: pending.

- **13–14 Dec 2026, General 04 (mother vs wife):** made overnight while Anees slept, so NO interview; choices from past approvals (see scripts/general-04_mother-and-wife/design_brief.md): composite family Arun/Meera/Amma; new look **"cutaway house"** (Kerala home cut open, three rooms lit by who feels what), silhouettes with coloured rim light, teal-orange drawn directly; Amma = orange, Meera = teal-mint, Arun = cream; short captions, no source tags; hook question in first 5 s; Amal 1.25x, natural pauses, no music, SFX. Thumbnail in G03 A2 finish: one shaded worried male face, warm lamp left / teal right, "ഞാൻ നടുക്ക് / ആരുടെ ഭാഗം?". Feedback: pending.

- **10 Dec 2026, General 03 (science of divorce):** Anees said "Continue" = all recommended. Frame "the quiet house + the vallam" (composite couple Anu & Jithin, ഒരു ഉദാഹരണം; the boat model runs through every chapter); **ink-wash backwater** (watercolour washes, ink lines, cold-press paper; new kit file ink.tsx); colour **monsoon indigo + one amber lamp** (no teal-orange grade); faceless figures; text = numbers + helpline only, **no on-screen source tags** (10 Dec rule: sources go in the description); quiet, empathetic, hopeful ending; ~7.5 min, tight (no padding to 8 min); Amal 1.25x, gaps 0.6/1.0/1.8 s, no music, SFX: water, oars, rain, thunder, crickets, plates, phone taps. Departure from Cinemagic: painted watercolour instead of flat vector, one backwater as the set, data as boats. Feedback: pending.
- **10 Dec 2026, Series 02 (temperament / neuroticism):** Anees chose frame "Same evening, two homes" (7:40 pm, two Kochi flats; tired silent wife; one husband makes tea, the other reads it as anger; replayed at the end with the skill) + **Series chart-paper line art** with split-room device and a grey tinted-lens wash. Series package changed under his 10 Dec rule: no grade lamps (badge now a paper-boat glyph + SERIES 02/30), no on-screen source tags (sources in description). Other answers (length ~9 min, casting, colours, numbers, sound) pending. Frames: scripts/series-02_temperament-neuroticism/style_frames/. Feedback: pending.

- **7 Dec 2026, Series 01 (relationships and health):** Anees chose frame "the missing line on the report" (a composite 50-year-old's master health check-up) and **chart-paper line art** (ink lines with hand-drawn wobble, colour washes on ECG-style chart paper; new for the channel). Proposed, awaiting his answers: one series package for all 30 episodes (SERIES · 01 tag, green/amber/red grade lamps, "try this week" notepad, paper-boat lead-in), spoken grade lamps plus a short series intro, no series name on screen yet, faceless line figures, Amal 1.25x with 0.6/1.0/1.8 s pauses, SFX only. Frames: scripts/series-01_relationships-and-health/style_frames/. Feedback: pending.

- **7 Dec 2026, General 02 (arranged vs love marriage):** Anees chose frame "Two doors, one street" (two labelled composite couples, green door = arranged 1998, red door = love 2001, neighbouring houses; both end in the same place) and **paper-cut collage** (new for the channel), then "go with default" on the rest: script v2 per CHANGES_v2.md; colour = **warm paper** (picked from style frames over teal-and-orange, 7 Dec); feel = curious investigation; faceless figures; data in the scene with teal = men, amber = women; text = numbers, places, sources only; Amal at 1.25x, no music, scene SFX plus phone pings and paper sounds; about 9 min plus a 15 s end-screen hold. Departure from Cinemagic: cut-paper texture instead of silhouettes, one street as the whole set, data on doors and walls. Feedback: pending.
- **30 Nov 2026, General 01 (Kerala marriage crisis):** Anees said "continue" to the interview, which I took as all recommended. Choices: frame "The Queue" (one camp day, five labelled composite people); silhouette depth with one day's light (dawn to night) plus the application form as a paper layer; quiet, empathetic feel; faceless silhouettes; teal = men, amber = women; data inside the scene; text limited to numbers, places and sources; music from free YouTube Audio Library tracks plus ambient sound; about 10 min with one comment line; temple shown only as a generic pandal. Departure from Cinemagic: data in the art, source tags, Kerala settings, one continuous day, the form object. Colour: rejected muted, then rejected over-saturated violet/magenta; chose **teal and orange** grade (gradient map, data colours kept outside the grade) plus a lighting upgrade (rays, rim light, depth of field). Feedback on the video: pending.
