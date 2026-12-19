# General 03: design research

10 Dec 2026. Phase 1 of `malayalam-video-studio`. Script: [script_v2.md](script_v2.md) (adapted from script.md under the 10 Dec rule: confident expert narration, minimal study detail).

## 1. Story and setting
- **Kerala context.** Onmanorama (22 Sep 2025, High Court RTI): about 30,000 divorce petitions a year in family courts vs about 1.10 lakh marriages registered; most petitions come from couples married years earlier; Thiruvananthapuram leads, then Kollam; former judges say many couples separate after a lawyer's notice without filing. The "27 in 100 marriages fail" figure people get by dividing these two numbers is already a YouTube title (Bineesh Aravindhan, "100 ല്‍ 27 വിവാഹങ്ങളും പരാജയപ്പെടുന്ന കേരളം", 9k views, 7 months). That makes our one-line correction a real hook, not a strawman.
- **Settings that carry the topic:** a backwater house with a jetty (the vallam metaphor becomes literal), the dining table with two phones, an office in the city, a Gulf departure, a family court verandah, a child's room.
- **Story frames**
  1. **"The quiet house + the vallam" (recommended).** One labelled composite couple, Anu and Jithin (ഒരു ഉദാഹരണം), seen at month 6 and year 2. Their silent dinner is the cold open; their boat is the model in Section 2; their stress spillover is Section 4; the takeaway is what they can do. Fits because the core finding (silence, not fighting) is a scene, and the boat gives a recurring visual. Risk: a composite read as real; fixed by on-screen "ഒരു ഉദാഹരണം" and saying it in narration.
  2. **"The wedding album."** One album whose photos change over the years; each chapter is a page. Good for the slow drift; weaker for stress and the Kerala numbers.
  3. **"One monsoon."** The whole video is one season on the backwater: calm (honeymoon), clouds (stress), leak (disillusionment), storm, repair. Strong mood, but the children section fits poorly.

## 2. Script anatomy
- **Arc:** warm memory → unease (the silent table) → myth deflated (Kerala number) → understanding (boat) → the reveal (disillusionment, not fighting) → seriousness (violence line, helplines) → empathy (stress spillover) → hard question (kids) → hope (it can be caught early).
- **Visual numbers (kept few, per the new rule):** 30,000 petitions vs 1.10 lakh marriages; 168 couples / 13 years / 56 divorced; children 25 vs 10 in 100 (three in four fine).
- **Metaphors:** boat = marriage; hull cracks = vulnerabilities; weather = stress; rowing in rhythm = adaptation; water seeping in = disillusionment.
- **Sensitive:** divorce, violence, children. Faceless figures, no court-scene drama, helpline card in calm silence.

## 3. Reference scan (YouTube via Chrome, 10 Dec 2026; metadata only, not watched)
| Video | Channel | Views / age | Length | Note |
|---|---|---|---|---|
| വിവാഹമോചനം പെരുകുന്നോ? Thammil Thammil | 24 News | 1.07M / 9 mo | 63 min | TV debate; demand for the topic is high |
| മലയാളിയുടെ DIVORCE രഹസ്യങ്ങൾ | Pink Podcast | 1.30M / 1 yr | 69 min | Lawyer stories; anecdote-led |
| Why are Indian Women Leaving Men? | GetsetflySCIENCE | 1.58M / 1 yr | 45 min | Hindi explainer; "psychology explained" framing works |
| Why Marriages are Failing in India? | Open Letter | 1.96M / 1 yr | 16 min | Short-form explainer at scale |
| 100 ല്‍ 27 വിവാഹങ്ങളും പരാജയപ്പെടുന്ന കേരളം | Bineesh Aravindhan | 9k / 7 mo | 15 min | Uses the misread figure |
| Kerala divorce explainers | News18 Kerala | 8k / 1 yr | 9 min | News format, low reach |
Read: Malayalam demand is proven (1M+ for long talk formats), but nearly all of it is talk, debate or podcast. No animated, science-led Malayalam video on why marriages break showed in these searches. That gap is our angle. (Inference from search results, not a full survey.)

## 4. Design directions (design log: G01 silhouette + teal-orange, G02 paper-cut, S01 chart-paper line art)
- **A. Ink-wash backwater (recommended).** Watercolour and ink on textured paper: soft washes that bleed, ink outlines, monsoon light. New for the channel; water and weather are the video's metaphor, and wash is the natural medium for water. Code: SVG turbulence/displacement for bleeding edges, layered washes, paper grain. Slower render than flat art.
- **B. Silhouette depth, monsoon edition.** The G01 language (proven, approved) with a weather system: rain, lightning, mist, water reflections. Safest; risk of looking like G01 again.
- **C. Flat-colour characters with simple faces.** Two-tone figures with dot eyes and line mouths, so the cooling between Anu and Jithin can show on faces. Most emotional; Claude-drawn faces will be simple, not acted.

## 5. Evidence check
All three keep visual-with-word timing and one idea per shot. A and C risk decoration; keep the frame clean (coherence). The cold open is a concrete scene in the first 30 s.

## 6. Feasibility
All three are code-built in Remotion, no purchases. Boat, water, rain, house exist partly in art.tsx (vallam, water, rain, kerala house) and get upgraded. Ink-wash filters cost render time: expect roughly 3–4 h on the PC for 10 min; plan an overnight render with Sleep: Never.
