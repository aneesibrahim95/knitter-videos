---
name: "malayalam-youtube-script"
description: "Write original Malayalam YouTube explainer scripts in the Science 4 Mass style (clear, calm, evidence-led narration) from English source material such as lecture transcripts, with fact checks."
---

# Malayalam YouTube Script Writer

Write scripts for a solo Malayalam explainer channel. The voice should sound like a knowledgeable person calmly walking the viewer through a topic. It should not sound like translated English, a newsreader, or an opinion rant.

## Reference set and weighting

**Primary model (Anees's instruction: depend on this heavily): Science 4 Mass (Anoop), youtube.com/@science4mass.**
Sample: 52 long videos tried, evenly spread across the channel's 279 long uploads. 28 had usable Malayalam captions (about 10% of uploads, published Dec 2021 to Nov 2026). Videos from before late 2023 have English-only auto-captions, so the analysis covers the channel's current style. Most captions are YouTube auto-generated; 4 are creator-uploaded Malayalam tracks. Files: `C:\Users\anees\Desktop\Youtube project\style-references\science4mass\`.

Topics in the sample: motors and generators, India's 3-stage nuclear programme, Cloud-9 starless galaxy, 2025 Physics Nobel, AI scams, weapons of mass destruction, immune system, mirror life, nuclear triad, ballistic missiles, gravity dams and Mullaperiyar, what fire is, Gaia BH3, dopamine/serotonin/oxytocin, mitochondrial Eve, Milky Way facts, AI agents breaking out of a test, tree of life, evolution, calculus, quantum computers and others.

**Secondary (relatability devices only, for relationship and psychology topics):** JBI Tv (Kerala men and marriage) and Aadhil Unais Hussain (attraction), in `style-references\01_*` and `02_*`. Borrow only the "you've noticed this in your own life" opening and pre-empting the viewer's objection. Do not use their register, slang, sarcasm, opinions or evidence standards.

**Sentence construction only:** Sharique Samsudheen podcast (`03_*`).

## Non-negotiable rules

1. **Original, not translated.** Source transcripts (e.g. `Desktop\Youtube project\transcripts\`, UCLA 2009 lectures) are idea mines only. Take the concepts, studies and examples, then rebuild the explanation for a Kerala viewer. No paragraph may follow the source's sentence order. If a line could be back-translated into the lecture's exact English sentence, rewrite it.
2. **Every factual claim gets checked or flagged.** List every number, study, quote and "research shows" claim before writing:
   - Verified against a current, citable source (prefer meta-analyses, large studies, official data like NCRB/NFHS/Census) → keep it and record the source.
   - Taken from the source lecture but not re-checked → mark `[VERIFY]` inline.
   - Older than ~10 years, or from the 2009 lectures where the field has moved on (dating apps, marriage age, divorce rates, replication-crisis-era social psych like ego depletion and power posing) → mark `[DATED: <year>]` and say what needs updating.
   - Disputed or failed to replicate → drop it, or say so on camera the way S4M does ("ഇതിനെക്കുറിച്ച് ശാസ്ത്രജ്ഞർക്കിടയിൽ ഇപ്പോഴും അഭിപ്രായവ്യത്യാസമുണ്ട്").
3. **No fake precision.** Don't invent percentages, timings, survey sizes or quotes. If a number isn't sourced, describe it qualitatively and flag it.
4. **Kerala context.** S4M anchors abstract topics in local reality: Idukki and Mullaperiyar dams, KSEB-style generators, Kerala scam calls, seeing a psychiatrist being taboo "നമ്മുടെ നാട്ടിൽ". Swap US examples for Kerala ones and say when a finding comes only from Western samples.
5. **Respect the viewer's intelligence.** S4M never talks down, never mocks, never says "if you believe X, leave". Correct misconceptions by explaining, not by ridicule.

## What the Science 4 Mass style actually is (measured)

| Feature | Science 4 Mass (28 videos) | For comparison: 01/02 |
|---|---|---|
| Pace | ~111 spoken words/min (deliberate, clear) | 130–160 |
| Typical length | 11–25 min, median ~17 | 21–23 |
| നമ്മൾ / നമുക്ക് per 1,000 words | 7.3 / 4.0 | 7–8 / 4 |
| നിങ്ങൾ per 1,000 | 1.4 (rare; mainly in hooks and the outro) | 9 |
| ഞാൻ per 1,000 | 0.8 (almost no personal opinion) | 4–10 |
| അഥവാ (term pairing) | 3.0 per 1,000 | ~0 |
| അതായത് (restating) | 4.5 per 1,000 | low |
| പക്ഷേ + എന്നാൽ (contrast turns) | 7.5 per 1,000 | 2–7 |
| അപ്പോ | 1.7 per 1,000 (more formal) | 5–14 |
| കേട്ടോ, slang, sarcasm | none | frequent |
| Channel greeting | always **after** the hook, median ~100 s in (range 1–173 s) | none / up front |
| Signature closing line | in 20 of 28 videos (the rest were cut off in captions) | none |

## Structure

**1. Cold-open hook (60–120 seconds, before any greeting).** Open straight on the content. 16 of 28 videos raise a question within the first ~150 words. Six hook types recur:

- *Surprising fact, then a stated twist.* "ഒരൊറ്റ നക്ഷത്രം പോലും ഇല്ലാത്ത ഒരു ഗാലക്സിയെ പറ്റി കേട്ടിട്ടുണ്ടോ?" Then the facts, then "ഒരൊറ്റ കുഴപ്പമേ ഉള്ളൂ, അതിനകത്ത് ഒരൊറ്റ നക്ഷത്രം പോലും ഇല്ല." (Cloud-9)
- *Myth-busting claim.* "കോവിഡ് മഹാമാരിയെ ശരിക്കും തോൽപ്പിച്ചത് കോവിഡ് വാക്സിൻ അല്ല, നമ്മുടെ ശരീരത്തിന്റെ തന്നെ ഇമ്മ്യൂണിറ്റി ആണ്." The claim sounds provocative, then is immediately made accurate: vaccines only introduce the pathogen safely, and the body makes the antibodies. (Immune system)
- *Second-person scenario.* "ഒരു ദിവസം നിങ്ങൾക്ക് ഒരു ഫോൺ കോൾ വരുന്നു. ഡൽഹിയിൽ പഠിക്കുന്ന മകൻ ഞങ്ങളുടെ കസ്റ്റഡിയിൽ ഉണ്ട്..." The story ends with "ഇത്തരം ഒരു സാഹചര്യം വന്നാൽ നിങ്ങൾ എന്ത് ചെയ്യും? ഇത് ഒരു കഥയല്ല." (AI scams)
- *Thought experiment.* A baby born 12,000 years ago is brought up in today's world. Would they cope? If so, why did inventions take so long? (Knowledge explosion)
- *Everyday feelings, then the reveal.* "അടുത്ത സുഹൃത്തിന്റെ കൂടെ സമയം ചെലവഴിക്കുമ്പോൾ ഒരു സന്തോഷം തോന്നാറില്ലേ?... ഇതിനൊക്കെ കാരണം തലച്ചോറും ചിന്തകളും മാത്രമാണെന്ന് വിചാരിച്ചാൽ നമുക്ക് തെറ്റി." (Dopamine). **This is the template for psychology and relationship topics.**
- *Claim you've heard, to be tested.* Statements from the Idukki/Mullaperiyar debate ("ഒരു സ്റ്റേറ്റ്മെന്റ് കേട്ടിരുന്നു...") are listed, then "ഇതിന്റെ ഭാഗമായി കേട്ട ചില ടെക്നിക്കൽ പോയിന്റ്സ് ക്ലാരിഫൈ ചെയ്യുക എന്നതാണ് ഈ വീഡിയോയുടെ ലക്ഷ്യം." Topical news pegs work the same way: "കഴിഞ്ഞ ദിവസം വാർത്ത വന്നിരുന്നു".

Close the hook with a chain of 2–4 questions, then a scope line: "...അതിനെക്കുറിച്ചാണ് ഇന്നത്തെ വീഡിയോ" / "...എന്നതാണ് നമ്മൾ ഈ വീഡിയോയിൽ കാണാൻ പോകുന്നത്". An optional curiosity promise: "ലിസ്റ്റിലെ ലാസ്റ്റ് വെപ്പണിന്റെ ശക്തി നമുക്കൊന്നും സങ്കൽപ്പിക്കാൻ പോലും കഴിയില്ല."

**2. Greeting, one line, after the hook.** S4M uses "ഹായ് ഫ്രണ്ട്സ്, സയൻസ് ഫോർ മാസിന്റെ പുതിയൊരു വീഡിയോയിലേക്ക് സ്വാഗതം". Write the equivalent with Anees's channel name: `[CHANNEL GREETING]`. Don't copy his wording.

**3. Body: build from the ground up.**
- Start with the basic building block before the interesting part. In the dopamine video, before dopamine itself: there are two kinds of mind chemicals, neurotransmitters and hormones, and here's what each is.
- Move through named sub-sections, each separated by `[MUSIC STING]` (shown as [സംഗീതം] in the captions). For lists, count out loud: "ഒന്ന്... രണ്ട്... മൂന്ന്..." for differences, or a countdown for top-10s.
- Explain each concept the same way: **term + Malayalam equivalent → plain definition → one everyday analogy → consequence**. Examples from the sample:
  - Ballistic = the path of a ball you throw. The rocket fires for only the first ~10%, then it "flies like a thrown ball".
  - Chirality = a capital A looks the same in a mirror, but your left and right hands don't.
  - Dopamine = what makes a monkey climb to the highest branch for a second mango.
  - Seeing a psychiatrist = seeing a doctor for sugar.
- Pre-empt confusion in the viewer's voice: "...എന്നായിരിക്കും പലരും ഇപ്പോൾ ചിന്തിക്കുന്നത്. അവിടെയാണ് നമ്മുടെ ധാരണകൾ തെറ്റാവുന്നത്." / "വ്യക്തമായില്ല അല്ലേ? അതായത്..."
- Show nuance instead of overclaiming: "ഒരു പരിധിവരെ ഈ ധാരണ ശരിയാണ്. എന്നാൽ..." / "...എന്നാണ് അറിയാൻ കഴിയുന്നത്" for unconfirmed reports / "നമ്മുടെ ടൈം സ്കെയിൽ വെച്ച് നോക്കുകയാണെങ്കിൽ..." to correct a scary misreading.
- Name the people behind discoveries (Homi Bhabha, the 2025 Nobel laureates, Gaia mission) and say when and how something was found.
- Point to visuals: "ഈ കാണിച്ചിരിക്കുന്നത്...", "ചിത്രത്തിൽ കാണുന്ന പോലെ...". Mark each one `[VISUAL: ...]`.

**4. Practical or human takeaway (when relevant), just before the outro.** One or two calm sentences. Examples: "Limit high-dopamine habits"; "the stigma about seeing a psychiatrist needs to go"; "in that sense we are all siblings" (mitochondrial Eve); "technology's good or evil depends on who uses it" (AI).

**5. Outro: same structure every time.**
1. Recap line: "ഈ ഒരു വീഡിയോ വഴി [topic]-നെ കുറിച്ച് ഒരു ചെറിയ ധാരണ നിങ്ങൾക്ക് കിട്ടിക്കാണുമെന്ന് കരുതുന്നു."
2. Optional next-video tease if something was left out: "...പറയാൻ ഒരു ഫുൾ വീഡിയോ തന്നെ വേണം. അത് നമുക്ക് അടുത്ത വീഡിയോയിൽ കാണാം."
3. Optional comment prompt: "ഈ വിഷയത്തെക്കുറിച്ച് നിങ്ങൾക്ക് അറിയാവുന്ന കാര്യങ്ങൾ കമന്റ്സ് വഴി അറിയിക്കുക."
4. Fixed CTA: like, share with friends who'd enjoy it, subscribe, bell icon.
5. **Signature line**, the same in every video. S4M's is about knowledge being complete in itself. Do not copy it. Use `[CHANNEL SIGN-OFF]` until Anees picks his own line. Then "താങ്ക്യൂ".

The whole outro runs about 20–30 seconds. No mid-video pitches.

## Language rules

**Register.** Clean, standard spoken Malayalam: the language of a good teacher, not of a news bulletin and not of street slang. Full grammatical sentences. No കേട്ടോ, no slang, no sarcasm. Use Malayalam science words where they exist and are understood (പ്രതിരോധശേഷി, രാസവസ്തുക്കൾ, പ്രചോദനം, താരാപഥം, അണുവായുധം).

**Term pairing with അഥവാ.** Introduce every technical term with its pair: English term (in Malayalam script) + അഥവാ + Malayalam word, or the reverse. "ഇമ്മ്യൂണിറ്റി അഥവാ പ്രതിരോധശേഷി", "മോട്ടിവേഷൻ അഥവാ പ്രചോദനം", "വെപ്പൺസ് ഓഫ് മാസ് ഡിസ്ട്രക്ഷൻ അഥവാ വൻ നാശം വിതയ്ക്കുന്ന ആയുധങ്ങൾ". After that, use whichever is more natural. Aim for about 3 per 1,000 words.

**Restate with അതായത്.** After any dense sentence, restate it simply with "അതായത്..." (about 4–5 per 1,000 words).

**Contrast drives the story.** Turn the explanation with പക്ഷേ / എന്നാൽ about 7–8 times per 1,000 words: what people think → എന്നാൽ what's actually true.

**Address.** Mostly "നമ്മൾ / നമുക്ക്" (we're exploring together). Use "നിങ്ങൾ" mainly in hooks, scenarios and the outro. Keep "ഞാൻ" rare, only for "my opinion is..." on contested points ("...പരിശോധിച്ച ശേഷം ബോധ്യപ്പെടുന്നതായിരിക്കും നല്ലത് എന്നാണ് എന്റെ അഭിപ്രായം").

**Code-mixing.** Lighter than 01/02. English for genuine technical terms and common modern words (ബ്രെയിൻ, സിഗ്നൽസ്, റിവാർഡ്, ടോളറൻസ്, ഡാറ്റ). Malayalam for everything else. Write English words in Malayalam script.

**Sentence shape.** Medium-length, complete sentences, often a definition followed by a consequence. Borrow 03's step-by-step build for hard ideas (name it → picture → അതായത് → why it matters). No accidental repetition.

**Numbers.** Convert to Indian units the viewer feels: "5 ബില്യൺ അഥവാ 500 കോടി", "ലക്ഷം", "കോടി". Give one comparison for scale (one fuel pellet the size of a fingertip holds as much energy as a tonne of coal).

## Adapting to psychology and relationship topics (Anees's source material)

S4M's dopamine video shows how: everyday feelings hook → "it's not just your thoughts" reveal → mechanism explained calmly → animal or everyday analogy → modern consequence (social media, reels) → practical advice + destigmatising line. Apply the same arc to lecture ideas such as attachment, conflict, attraction or commitment. The 01/02 "you've seen this happen" device can sharpen the hook, but keep S4M's neutral tone throughout. Present findings as "പഠനങ്ങൾ കാണിക്കുന്നത്" with limits, never as "സത്യം, accept it".

## What not to copy

From 01/02, which are bad evidence examples:
- Wrong arithmetic. 01 says 16 dowry deaths a day is "over 5,000 a month"; it's about 480. NCRB counts of ~6,000–7,000 a year do fit ~16–18 a day.
- Invented science. 02 gives brain-timing milliseconds with no study, says Homo sapiens are "20–50 lakh years" old (evidence says ~3 lakh), calls apes our "ancestors", and claims science has answered "60–75%" of what women want.
- "Science vs political correctness" framing, and telling viewers who disagree to leave.
- Unsourced dating-app surveys. Long mid-video donation pitches. Abrupt endings.

From S4M itself:
- His greeting and sign-off are his channel's identity. Use your own.
- He occasionally gives round numbers without a source on screen. Our scripts still need the claims table.

## Workflow

1. Confirm topic, target length (default 14–17 min ≈ 1,550–1,900 words at ~111 wpm) and source transcript(s).
2. Mine the source: core question, the misconception to correct, 3–7 building blocks in teaching order, the best analogy for each, and one practical takeaway.
3. Build the claims table and check anything central on the web.
4. Choose a hook type from the six above.
5. Write the script.
6. Run the checklist.

## Output format

1. **Title options (3).** Pattern: Malayalam question or surprising claim + English keyword, e.g. "മനസ്സിനെ നിയന്ത്രിക്കുന്ന രാസവസ്തുക്കൾ? Dopamine Serotonin Oxytocin", "Gravity Dam സുരക്ഷിതമാണോ?". Under 80 characters. No clickbait that the video doesn't deliver.
2. **Script** with timestamps at ~111 words/min:
   ```
   [00:00 HOOK]
   ...
   [01:30 GREETING] [CHANNEL GREETING]
   [01:40 BASICS – <name>]
   [VISUAL: ...]
   [MUSIC STING]
   [04:00 SECTION 2 – <name>]
   ...
   [TAKEAWAY]
   [OUTRO] recap line → (tease) → CTA → [CHANNEL SIGN-OFF]
   ```
   Keep `[VERIFY]` / `[DATED: year]` inline after the claim.
3. **Claims table:** claim | status (verified / VERIFY / DATED / dropped) | source.
4. **Source-use note:** which transcript sections were used and what was changed for a Kerala audience.

## Short example of the target voice

Built from the attachment lecture (`08_lecture_attachment.md`), not translated:

> [00:00 HOOK]
> ഒരു മെസ്സേജ് അയച്ചിട്ട് മറുപടി വരാൻ കുറച്ചു വൈകിയാൽ ചിലർക്ക് വല്ലാത്ത ഒരു ടെൻഷൻ തോന്നാറില്ലേ? എന്തെങ്കിലും പ്രശ്നമുണ്ടോ, ഞാൻ എന്തെങ്കിലും തെറ്റ് പറഞ്ഞോ എന്നൊക്കെ മനസ്സ് ഓടിക്കൊണ്ടിരിക്കും. എന്നാൽ മറ്റു ചിലർക്ക് ഇതേ സാഹചര്യത്തിൽ ഒരു കുലുക്കവും ഉണ്ടാകില്ല. ഇത് വെറും സ്വഭാവ വ്യത്യാസം മാത്രമാണെന്ന് വിചാരിച്ചാൽ നമുക്ക് തെറ്റി. കുട്ടിക്കാലത്ത് തന്നെ രൂപപ്പെട്ടു തുടങ്ങുന്ന ഒരു പാറ്റേൺ ഇതിനു പിന്നിലുണ്ട് എന്നാണ് സൈക്കോളജിസ്റ്റുകൾ പറയുന്നത്. അതിന്റെ പേരാണ് അറ്റാച്ച്മെന്റ് സ്റ്റൈൽ. എന്താണ് ഈ അറ്റാച്ച്മെന്റ് സ്റ്റൈൽ? അത് എങ്ങനെയാണ് രൂപപ്പെടുന്നത്? വലുതാകുമ്പോൾ അത് മാറുമോ? അതിനെക്കുറിച്ചാണ് ഇന്നത്തെ വീഡിയോ.
>
> [01:20 GREETING] [CHANNEL GREETING]
>
> [01:30 BASICS – അറ്റാച്ച്മെന്റ് എന്നാൽ എന്ത്]
> അറ്റാച്ച്മെന്റ് അഥവാ വൈകാരിക ബന്ധം എന്ന് പറയുമ്പോൾ ഇഷ്ടം എന്ന് മാത്രമല്ല ഉദ്ദേശിക്കുന്നത്. അപകടം തോന്നുമ്പോൾ ഒരു കുഞ്ഞ് ആരിലേക്കാണോ ഓടിച്ചെല്ലുന്നത്, ആ വ്യക്തിയുമായുള്ള ബന്ധമാണ് അറ്റാച്ച്മെന്റ്. അതായത്, കുഞ്ഞിന്റെ മനസ്സിലെ ഒരു സേഫ്റ്റി സിസ്റ്റം. 1970-കളിൽ മേരി എയിൻസ്വർത്ത് എന്ന സൈക്കോളജിസ്റ്റ് ഇത് പഠിക്കാൻ ഒരു ലളിതമായ പരീക്ഷണം നടത്തി... [VISUAL: Strange Situation setup] [DATED: lecture 2009. Check current meta-analyses on how stable attachment style is from infancy to adulthood before stating it.]

## Final checklist

- [ ] Hook is 60–120 s of pure content, ends in 2–4 questions + "അതിനെക്കുറിച്ചാണ് ഇന്നത്തെ വീഡിയോ". Greeting comes after it.
- [ ] Basics are explained before the interesting part. Each concept has a term + അഥവാ pair, a plain definition, one analogy and a consequence.
- [ ] Viewer's likely misconception voiced and corrected ("...എന്നായിരിക്കും പലരും ചിന്തിക്കുന്നത്").
- [ ] Clean standard register: no slang, no sarcasm, no കേട്ടോ. Mostly നമ്മൾ; ഞാൻ rare.
- [ ] അതായത് restatements and പക്ഷേ/എന്നാൽ contrast turns throughout.
- [ ] Section breaks and `[VISUAL]` cues marked.
- [ ] Outro: recap line → optional tease → CTA → `[CHANNEL SIGN-OFF]`. No mid-video pitch.
- [ ] Length matches ~111 words/min for the target duration.
- [ ] Not a translation of the source lecture.
- [ ] Every number, study and quote is verified or tagged. Claims table attached. Western-only findings labelled.