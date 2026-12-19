# General 02: design brief

7 Dec 2026. Phase 4 of `malayalam-video-studio`. Choices by Anees on 7 Dec 2026 (card + "go with default"). Script: [script_v2.md](script_v2.md). Style frames: [style_frames/](style_frames/).

## Choices
| Area | Choice |
|---|---|
| Story frame | **Two doors, one street.** Two composite couples, labelled "ഒരു ഉദാഹരണം": green door = arranged (1998), red door = love (2001). Neighbouring houses on one lane. Both end in the same place. |
| Visual direction | **Paper-cut collage**: torn-edge paper strips for sky and land, cut-paper houses with drop shadows, fibre grain, faceless paper figures, slight stop-motion boil (12 fps stepping on secondary layers). |
| Departure from Cinemagic | Cut paper instead of silhouettes; one street is the whole set; the data lives on doors, walls and windows; the forward is a physical paper slip. |
| Feel | Curious investigation: the forward is traced to its source, chapter by chapter. |
| Colour | **Warm paper** (Anees, 7 Dec 2026). No teal-orange grade. As in all frames, the two doors and all data colours stay outside the grade (the teal-orange grade otherwise turns the green and red doors into the same teal). |
| Data style | In the scene: 100 doors (IHDS), 25 + 25 paper couples, 1,000 doors from above (divorce), 10 + 10 figures (LFPR). Teal = men, amber = women. Choice data: red = self, slate + padlock = parents alone, gold + light = joint. |
| Text on screen | Numbers, places, short labels, and a source tag on every number (bottom-left). Labels on composite scenes. |
| Recurring elements | None (brand rule). The forward slip and the two doors recur inside this video only. |
| Sound | Amal Suresh – Calm, eleven_v4, ml, each clip at 1.25× (pitch kept), pauses ÷ 1.25. No music. SFX: evening birds, phone pings, paper rustle and unfold, pencil, shutter click, page turns, shop bell, padlock clicks, crickets, night ambience. Levels: voice −15/−16 LUFS, ambience −32, one-shots −24. |
| Pace and length | About 9 min speech + 15 s end-screen hold with the right third clear. Gaps: 0.3 s default, 0.5 s before a reveal, 0.8–1.2 s before a chapter (all ÷ 1.25). |
| Captions | YouTube SRT from narration_final.tsv + render timings (not burned in). |

## Scene types (variety rule: ≥ 8 distinct; no type twice in a row)
1. Lane at dusk, two houses (cold open, takeaway, end hold)
2. Flashback interiors: 1998 pennukaanal tea tray; 2001 campus corridor
3. Phone glow in windows + paper slip unfolding; slips multiplying over the town
4. Street of 100 doors (IHDS); Kerala outline 40 vs 18
5. 50 paper couples with wall lines that cross (Gupta & Singh)
6. Library shelf, tied journal, mismatched index cards (the sources disagree)
7. Photograph freeze, yellowing, blank houses (cross-sectional, survivorship, dated)
8. Flame vs foundation inside both houses (passionate vs companionate)
9. Other streets: US suburb with mailboxes, Chengdu lane with 586 windows (later studies)
10. 1,000 doors from above (divorce); shop counter with "no returns"
11. Padlocked doors with tags; 10 + 10 figures (LFPR)
12. Split-screen diorama: both interiors, the same four objects on both walls
13. Night, lamps lit, both doors open (takeaway and end hold)

Big pull-back reveals: three (cold open to the town; lane to 100 doors; lane to 1,000 doors from above).

## Shot list by beat
A per-sentence shot list (one row per narration line: scene, camera, data, text ≤ 5 words, transition, SFX, gap) is generated from narration.tsv when the voice is in, so timings come from timings.json and not from guesses. The beat-level plan is the `[VISUAL]` and `[SFX]` notes in script_v2.md.

## Feasibility
Everything is code-built in Remotion (new kit file `paper.tsx`: torn strips, paper houses, doors, padlocks, figures, the slip). No purchases. Figures turn, walk, lift arms and hand things over; no facial acting.

## Approval gate
Before voice generation Anees approves: (1) script_v2.md after reading it aloud, (2) one colour option on the style frames.
