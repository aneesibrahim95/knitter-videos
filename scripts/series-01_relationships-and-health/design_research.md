# Series 01: design research (7 Dec 2026)

## 1. Fact checks
All 21 claims are in the claims table in `script.md`. 19 are verified against the paper, an official report or the university's own news office. Two still need a check before voice: the NFHS-6 Kerala 60+ share (20.7%, from a news report of the fact sheet) and the "4 hugs / 12 hugs" line (attributed to Virginia Satir, with no study found). Claims dropped from the source video: the orphanage death rate, 8-second hugs, Tylenol and rejection, and the ICU anecdote.

Evidence grades as narrated: 🟢 Holt-Lunstad 2010 meta-analysis (the association), 🟢 Robles 2014 (marital quality, small effect). 🟡 Harvard study (one cohort, men only at the start, the director's summary), 🟡 the "15 cigarettes" comparison, 🟡 the three experiments (16, 276 and 42 people), 🟡 the stress mechanism. 🔴 the hug-count quote.

## 2. Reference scan (YouTube via Chrome, 7 Dec 2026)
| Video | Channel | Views / age | Note |
|---|---|---|---|
| What Makes a Good Life? Lessons from the Longest Study on Happiness | TED (Waldinger) | 30M / 10 yr | Talking head. Proves demand for the topic; no visuals to borrow. |
| What actually makes a good life, according to 85 years of data | Big Think | 1.2M / 11 mo | Interview with chapters. Uses "85 years" framing. |
| Harvard psychiatrist on happiness: positive vs toxic relationships | Big Think | 415K / 2 yr | The toxic-relationship angle performs too, which backs our section 4. |
| സന്തോഷത്തിന്റെ രഹസ്യം കണ്ടെത്തി! Harvard Happiness Study Malayalam, Happy Relationships EP 01 | small Malayalam channel | 2.4K / 6 days | A direct competitor started a similar series last week. Title and thumbnail should not look like it. |
| Harvard University Happiness Study Malayalam | RGL Home Care | 2.1K / 8 yr | Thin Malayalam coverage. |

Read: huge English demand, almost no good Malayalam version. None of these show the evidence or the limits, and none tie it to the body (cold, wound, brain). That is our gap. Visual techniques were not inspected frame by frame; the table records search-page data only.

## 3. Script anatomy
- Arc: calm, familiar scene (check-up) → unease (the blank row) → awe (88 years, 3 lakh people) → surprise (cold ×4, wounds slower) → correction (bad marriages hurt; living alone is not the same as lonely) → honesty (limits, a myth torn up) → relief and action (the list of five).
- Numbers that need a visual: 724 men; 148 studies / 3,08,849 people; ~50%; 1 in 6 and 8,71,000 a year; 16 / 276 / 42 people; ~4x; 60% healing rate; 126 studies; 20.7% Kerala 60+; 88% vs 11% Western samples.
- Metaphors: the health report's missing row (frame); the road from milestone 50 to 80; a balance scale; the pressure-cooker whistle (stress release); the paper boat leading to episode 2.
- Sensitive: loneliness and old age, abuse (one line). No identifiable people; no real photos of Waldinger, Vaillant or JFK (name only).

## 4. Story frames
| Frame | Why it fits | Risk |
|---|---|---|
| **A. The missing line on the report** (drafted) | Turns "relationships are a health issue" into one object every Malayali knows. The report returns at the end and the blank row is filled. | A composite man; the label "ഒരു ഉദാഹരണം" covers it. |
| B. Two roads from 50 to 80 | Two composite men followed for 30 years in one Kerala town; one has ties, one drifts. Very emotional. | Reads as fiction proving a point; the data are averages, not destinies. Needs more character animation than code art does well. |
| C. The 88-year archive | A documentary look: files, index cards, lamps; every study is a drawer opened. | Smartest and most "evidence-first", but colder; the cold open is weaker. |

## 5. Design directions (log: G01 silhouette teal-orange, G02 paper-cut warm paper)
1. **Chart-paper line art** (recommended): ink line drawings with flat colour on off-white medical-chart paper (faint grid, report typography), one accent colour per scene, grade lamps in true green/amber/red. Fits frame A and the evidence-first series. New for the channel. All code-drawable.
2. **Isometric miniature Kerala**: a tilted toy-world (the hospital, the house, the lab, a kitchen with the cooker); the camera glides over it. Distinct and warm. Doable in SVG; buildings are more work than figures.
3. **Silhouette parallax at night** (G01 family): proven, but repeats G01.

Attention check: all three keep data inside the scene (temporal contiguity), one idea per shot, and no slide cards. Direction 1 risks looking "too clean"; counter with grain, hand-drawn line wobble and camera moves.

## 6. Feasibility and cost
- All three directions are built in code with Remotion; no paid assets.
- Voice: ~9,500 Malayalam characters. ElevenLabs cost will be checked on the PC before generating; nothing is spent without Anees's go.
- Render: PC at --concurrency=8.

## 7. Series-level question (new)
This is episode 1 of 30. A series sells the next episode better when every episode looks like part of a set. Proposal: a fixed series package (episode label, grade lamps, "try this week" card, next-episode boat) with scenes designed per episode.
