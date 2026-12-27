---
name: "malayalam-youtube-script"
description: "Write original Malayalam Knitter scripts: one lived Kerala moment told as a clear story, science at the viewer's why, and a practical guide, in natural spoken Malayalam, from English sources, with a claims table."
---

# Malayalam YouTube Script Writer

Write scripts for Knitter, a Malayalam channel on psychology, behaviour and relationships. The narrator sounds like a knowledgeable person telling one story the viewer has lived, and explaining it calmly. It should not sound like translated English, a newsreader, a lecture or an opinion rant.

**Read first, every time:** `AGENTS.md` §6-§9, `design/story-and-craft.md` (the structure), `design/malayalam-narration-patterns.md` (sentence rules, which win over anything below), and the episode's `scripts/<ep>/worksheet.md`.

## Reference set and weighting

**Primary model for clarity of explanation: Science 4 Mass (Anoop), youtube.com/@science4mass.** Use S4M for how a concept is explained: term, plain meaning, everyday analogy, consequence. Do not use its structure: no greeting, music stings, lecture build-up from the basics, named discoverers or like-and-subscribe outro. Knitter's structure comes from the story (`story-and-craft.md`).

Sample: 52 long videos tried, evenly spread across the channel's 279 long uploads. 28 had usable Malayalam captions (about 10% of uploads, published Dec 2021 to Nov 2026). Videos from before late 2023 have English-only auto-captions, so the analysis covers the channel's current style. Files: `C:\Users\anees\Desktop\Youtube project\style-references\science4mass\`.

**Secondary (relatability devices only):** JBI Tv (Kerala men and marriage) and Aadhil Unais Hussain (attraction), in `style-references\01_*` and `02_*`. Borrow only the "you've noticed this in your own life" opening and the habit of pre-empting the viewer's objection. Do not use their register, slang, sarcasm, opinions or evidence standards.

**Sentence construction only:** Sharique Samsudheen podcast (`03_*`).

## Non-negotiable rules

1. **Original, not translated.** Source transcripts (for example the UCLA 2009 lectures in `Desktop\Youtube project\transcripts\`) are idea mines only. Take the concepts, studies and examples, then rebuild the explanation for a Kerala viewer. No paragraph may follow the source's sentence order. If a line could be back-translated into the lecture's exact English sentence, rewrite it.
2. **Every factual claim gets checked or flagged.** List every number, study, quote and "research shows" claim before writing:
   - Verified against a current, citable source (prefer meta-analyses, large studies, or official data such as NCRB, NFHS or the Census): keep it and record the source.
   - Taken from the source lecture but not re-checked: mark it `[VERIFY]` inline.
   - Older than about 10 years, or from the 2009 lectures where the field has moved on (dating apps, marriage age, divorce rates, replication-crisis social psychology such as ego depletion and power posing): mark it `[DATED: <year>]` and say what needs updating.
   - Disputed or failed to replicate: drop it, or say so plainly ("ഇതിനെക്കുറിച്ച് ശാസ്ത്രജ്ഞർക്കിടയിൽ ഇപ്പോഴും അഭിപ്രായവ്യത്യാസമുണ്ട്").
3. **No fake precision.** Don't invent percentages, timings, survey sizes or quotes. If a number isn't sourced, describe it qualitatively and flag it. Never invent a Kerala statistic to fill the structure.
4. **Kerala context.** Anchor the topic in a Kerala home and in everyday Kerala reality. Swap US examples for Kerala ones, and say when a finding comes only from Western samples.
5. **Respect the viewer's intelligence.** Never talk down, mock, or say "if you believe X, leave". Correct misconceptions by explaining, not by ridicule. Keep correlation, causation and a composite character's inner life distinct. Physiology explains a hurtful act but never excuses it.

## What Science 4 Mass does well (measured, 28 videos)

Use these for explaining. Do not copy the structure: S4M runs 11 to 25 minutes, opens with a greeting and closes with a signature line.

| Feature | Science 4 Mass | Note for Knitter |
|---|---|---|
| Pace | about 111 spoken words per minute | Knitter runs Amal at 1.25x |
| നമ്മൾ / നമുക്ക് | 7.3 / 4.0 per 1,000 words | Same |
| നിങ്ങൾ | 1.4 per 1,000 words | Mainly in the hook and the closing question |
| ഞാൻ | 0.8 per 1,000 words | Same |
| അതായത് | 4.5 per 1,000 words | Use sparingly |
| പക്ഷേ + എന്നാൽ | 7.5 per 1,000 words | Contrast turns |
| കേട്ടോ, slang, sarcasm | none | None |

**How S4M explains a concept:** the term, then a plain definition, then one everyday analogy, then the consequence. For example: dopamine is what makes a monkey climb to the highest branch for a second mango, and seeing a psychiatrist is like seeing a doctor for sugar. To head off confusion, it voices what the viewer is probably thinking: "...എന്നായിരിക്കും പലരും ഇപ്പോൾ ചിന്തിക്കുന്നത്. അവിടെയാണ് നമ്മുടെ ധാരണകൾ തെറ്റാവുന്നത്." To avoid overclaiming, it adds nuance: "ഒരു പരിധിവരെ ഈ ധാരണ ശരിയാണ്. എന്നാൽ..."

**A useful hook pattern:** everyday feelings, then the reveal. "അടുത്ത സുഹൃത്തിന്റെ കൂടെ സമയം ചെലവഴിക്കുമ്പോൾ ഒരു സന്തോഷം തോന്നാറില്ലേ?... ഇതിനൊക്കെ കാരണം തലച്ചോറും ചിന്തകളും മാത്രമാണെന്ന് വിചാരിച്ചാൽ നമുക്ക് തെറ്റി." In Knitter, the hook should be a concrete moment inside a Kerala home rather than a general feeling.

## Language rules

**Register.** Spoken Kerala Malayalam, as `design/malayalam-narration-patterns.md` describes it: the language of a good teacher talking to a friend. Not a news bulletin, and not street slang. No കേട്ടോ, no slang, no sarcasm.

**Show, then name.** Show the thing first, then say "ഇതിനെയാണ് X എന്ന് വിളിക്കുന്നത്". Pair a term with അഥവാ at most about twice per video.

**Restate with അതായത്** after a dense sentence, and only sparingly.

**Contrast drives the story.** Turn the explanation with പക്ഷേ or എന്നാൽ: first what people think, then what is actually true.

**Address.** Mostly "നമ്മൾ / നമുക്ക്" and "-ആറില്ലേ?". Use "നിങ്ങൾ" mainly in hooks, scenarios and the closing question. The narrator rarely says "ഞാൻ".

**Code-mixing.** Use English for terms people actually say in English (emotional flooding, overthinking, Zero Income Test). In `narration.tsv`, write them in Malayalam script. On screen, keep the English a Kerala viewer expects (AGENTS.md §8).

**Sentence shape.** Most sentences should be short enough for one breath. Keep a longer one when its rhythm works aloud. No accidental repetition.

**Explain it plainly** (Anees's comments on General 22, 27 Dec 2026). Check every science and guide line against `design/malayalam-narration-patterns.md`, "Explain it plainly", before Anees sees a script:
- No ratio sentences ("പത്തിൽ എട്ട് പേർ"). Say "മിക്ക പുരുഷന്മാരും". Exact figures stay in the claims table.
- One finding at a time: question, answer, what it means in daily life, then back to the character.
- Name the person (ഭാര്യ, കാമുകി, ഫ്രണ്ട്), never "ആ ഒരാൾ" or "വേറൊരാൾ". No poetic hinting when explaining.
- If a line is still unclear, explain more instead of squeezing it.
- Every piece of advice is announced as a new point, says who it is for, and gives its reason.
- Say പുരുഷന്മാർ, not ആണുങ്ങൾ, in narration.
- When Anees marks one line, fix every similar line.

**Numbers.** Use Indian units the viewer feels (ലക്ഷം, കോടി), written as spoken words in `narration.tsv`. Give one comparison for scale.

## Structure (from `design/story-and-craft.md`)

1. **Promise first.** Before writing, fill in the worksheet's five entries: cover words, title, first spoken line, what changes in the room, and the question that carries the body. The first line pays off the cover and title within 5 s, and it works with the screen off.
2. **Hook.** One lived moment from a Kerala home, in the form that suits it: a line of dialogue, a question to the viewer (`...ആറില്ലേ?`), or a small action. Then the viewer's own question (`നമുക്കും ചിലപ്പോഴൊക്കെ അങ്ങനെ തോന്നാറില്ലേ?`). The hook must raise a puzzle, never summarise the story. No greeting, series talk, citation or list of questions in the first breath.
3. **One reset, then one story in order.** One named composite person or couple. Make every time change clear by voice alone. Play the key scenes out: silence, small actions and the actual words said. No alternate timelines, replays or second endings. At each beat, keep separate what was said, what was heard, what the body did, what the person did, and what it cost the other person. Both people get motives the viewer can understand.
4. **Science at the moment of "why".** Use 3 to 6 findings, said simply (`പഠനങ്ങളിൽ കണ്ടത്...`), with almost no researcher names. Then go straight back to the room. Use a Kerala number only when it is verified and fits, after the story has landed.
5. **Repair inside the story,** with follow-through the viewer can see.
6. **Explicit turn to the viewer** (`ഇനി നമ്മുടെ വീട്ടിൽ...`). Each step gets exact words, a visible action, and a fallback for when the step is too hard. Show how the other person experiences it. Add a safety line where coercion or danger is possible. The helpline is spoken as `ടെലി മനസ്സ്`, with the digits spoken as words.
7. **End** with one specific, answerable question about the viewer's own experience. One plain moral line at most. No sign-off.

**Weak versus strong** (Series 04):

| Weak | Strong |
|---|---|
| കാര്യങ്ങൾ ശരിയായി മനസ്സിലാക്കണം. | മീര ചോദിച്ചത് പാത്രം കഴുകാമോന്നാ. മനു കേട്ടതോ? |
| കുറച്ച് സമയം എടുക്കൂ. | ഇപ്പോ എട്ടര കഴിഞ്ഞു. ഒമ്പത് മണിക്ക് ഞാൻ വരാം. അപ്പോ സംസാരിച്ചാലോ? |
| പങ്കാളിയെ ശ്രദ്ധിച്ച് കേൾക്കണം. | നീ നേരത്തേ പറഞ്ഞത് ഞാൻ മുഴുവൻ കേട്ടില്ല. ബാക്കി പറയാമോ? |

Read every line as the person in the room. If it sounds like a counsellor lecturing during an argument, simplify it. When a pronoun could point to two people or two days, name the person or the time again.

## What not to copy

From 01/02, which are bad evidence examples:
- Wrong arithmetic. 01 says 16 dowry deaths a day is "over 5,000 a month", but it is about 480.
- Invented science. 02 gives brain-timing milliseconds with no study, says Homo sapiens are "20-50 lakh years" old (the evidence says about 3 lakh), calls apes our "ancestors", and claims science has answered "60-75%" of what women want.
- "Science vs political correctness" framing, and telling viewers who disagree to leave.
- Unsourced dating-app surveys, long mid-video donation pitches, and abrupt endings.

From S4M itself:
- His greeting and sign-off are his channel's identity. Knitter uses none.
- He sometimes gives round numbers without a source on screen. Our scripts still need the claims table.

## Workflow

1. Confirm the topic, the set's plan entry and the source material. Target 7 to 8.5 minutes. The runtime has to be earned by clarity and practical value, never padded.
2. Mine the source for the human moment, the misconception, the 3 to 6 findings, and the practical steps with a fallback.
3. Build the claims table and check anything central on the web.
4. Fill in the worksheet's promise and story table.
5. Write the script, then run the checklist.
6. Hand it to Anees for the native read-aloud. Show changed lines together with their neighbours.

## Output format

1. **Promise:** the five entries, with one recommended title (Malayalam first) and cover words.
2. **`narration.tsv`:** `id<TAB>text`, one sentence per row, containing exactly the words to be spoken. Write numbers as spoken words, and use the spoken form wherever it differs from the display form.
3. **`script.md`:**
   - the script, with a line-type label per id (narration, dialogue with the speaker, thought, "heard as"), `[VISUAL: ...]` notes and time markers
   - a display-versus-spoken table
   - a claims table: the claim in plain Malayalam, source and link, population and limits, and status (verified, VERIFY, DATED or dropped)
4. **Source-use note:** which transcript sections were used, and what was changed for a Kerala audience.

## Final checklist

- [ ] The first line pays off the cover and title within 5 s, and works with the screen off.
- [ ] One story in chronological order. Every time change is clear by voice alone. No line presents one person's interpretation as the partner's actual words.
- [ ] Science arrives where the viewer asks why. No researcher names interrupt an emotional exchange.
- [ ] The repair and its follow-through happen inside the story. The turn to the viewer is explicit.
- [ ] Every step has exact words, an action and a fallback. There is a safety line where one is needed.
- [ ] It ends on one answerable question. No greeting, music stings, call to action or sign-off.
- [ ] The narration-patterns checklist is passed. Line types are labelled outside the TTS text.
- [ ] It is not a translation of the source. Every number, study and quote is verified or tagged. Western-only findings are labelled.
