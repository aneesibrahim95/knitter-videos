# Series 01: design brief (7 Dec 2026)

**Status:** frame and look chosen by Anees (card, 7 Dec 2026). Questions 1–7 run on the recommended answers until he replies. Approval needed: this brief + style frames + script read-aloud.

## Choices
| Area | Choice |
|---|---|
| Story frame | "The missing line on the report": a composite 50-year-old's master health check-up; the blank last row returns at the end, filled with ബന്ധങ്ങൾ. |
| Look | **Chart-paper line art**: ink line drawings (hand-drawn wobble) with loose colour washes on off-white ECG-style chart paper; grain and a light vignette. New for the channel. |
| Departure from Cinemagic | No silhouettes, no parallax landscapes: a drawn-on-paper world where lines draw themselves as they are spoken, and the data and evidence grades sit on the paper. |
| Series package (proposed, Q1) | "SERIES · 01" tag with three lamps top-right; grade lamps green #2f9e5e / amber #e9a116 / red #d6443a; a "try this week" notepad; the report folding into a paper boat that leads to the next episode. Reused in all 30 episodes. |
| Palette | Paper #f6f0e3, ink #173b45, one wash per scene (teal, blue, amber, orange, rose); red only for warnings and myths. |
| Characters | Faceless line figures. "ഒരു ഉദാഹരണം" stamp on every composite. |
| Data | Objects and people in the scene (files stacking, rooms, calendars, a balance scale), counters landing on the spoken word; source tag bottom-left on every number. |
| Text | Numbers, short labels and sources only. Captions as YouTube SRT. |
| Sound | Amal Suresh at 1.25x; gaps 0.6 s normal, 1.0 s before reveals and after questions, 1.8 s at chapters. No music. SFX: token chime, ceiling fan, paper, pencil, typewriter, scanner hum, sneeze, muffled argument, cooker whistle, pin taps. |
| Length | ~10.5 min + 15 s end-screen hold. |

## Motion signature
- **Draw-on lines:** every new object draws itself (stroke-dashoffset) in 0.6–1.2 s, timed to its word.
- Camera never still over 2 s: slow pans across the paper, pushes into the report, a pull-back on the 3 lakh crowd.
- Washes bleed in after the lines (0.4 s later), like ink then watercolour.
- Pattern interrupts: the grade lamp lighting, the myth card tearing, the cooker whistle.

## Scene list (per-sentence shots go in shots.json once the voice timings exist)
| # | Section | Scene type | Wash | Key visual / data |
|---|---|---|---|---|
| 1 | Cold open | hospital corridor + report | teal / amber | rows tick; blank row glows; 3 vignettes inside the row |
| 2 | Series frame | three lamps | none | green, amber, red light in turn |
| 3 | Harvard 1938 | sepia campus, two lines of men | amber | 268 + 456 = 724 |
| 4 | Decades | files stacking, year ticker | teal | 1938 → 2026 |
| 5 | 50 to 80 road | road with milestones | green | cholesterol card fades; rings card arrives |
| 6 | Grade | lamp beside the file | amber | 🟡 |
| 7 | Meta-analysis | tower of files, crowd pull-back | blue | 148; 3,08,849; ~50% |
| 8 | Comparison | balance scale | orange | smoking, alcohol vs inactivity, obesity |
| 9 | 15 cigarettes | forwarded bubble | rose | 🟡 |
| 10 | WHO | globe + clock | blue | 1 in 6; 8,71,000; 100/hour |
| 11 | Hand | scanner, brain outline | blue | threat glow shrinking; 16 |
| 12 | Cold | quarantine rooms | rose / blue | 276; ≈4× |
| 13 | Wound | forearm, calendars | rose | 42; 60%; +2 days |
| 14 | Cooker | Kerala kitchen | teal / orange | whistle = release |
| 15 | Not every bond | cracked photo frame, dials | rose | 126; 72,000+ |
| 16 | Lonely vs alone | lit family house vs small flat | amber | WHO definition |
| 17 | Kerala | map, tharavadu, plane, phone | teal | 20.7% |
| 18 | Limits | desk lamp, index cards, world map | none | 88% vs 11% |
| 19 | Myth | forwarded card tears | rose | 🔴 |
| 20 | Takeaway | report, row filled; notepad | amber | list of five |
| 21 | Next | paper boat on dark water | night | ep 2 tease |

## Style frames
`style_frames/frame1_report.png`, `frame2_cold-experiment.png`, `frame3_pressure-cooker.png` (code: `chart.tsx` primitives + `Frames.tsx`).

Honest limits: stills look flatter than the video will, because draw-on motion and the camera carry much of this style. The figures are simple; they can gesture, not act.
