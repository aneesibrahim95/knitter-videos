# Natural Malayalam narration: sentence and delivery patterns

Written 14 Dec 2026 for Anees ("sentence structure needs to be more natural"). Applies to every script from General 05 onward. Companion: skill `malayalam-youtube-script` (the proposed edit adds these rules to it).

## What this is based on (and how strong it is)

| Evidence | What it gives | Limits |
|---|---|---|
| 20 Malayalam auto-caption transcripts: 17 Science 4 Mass long videos (50K–613K views) + JBI Tv, Aadhil Unais (301K), Sharique Samsudheen (636K) | How often each spoken form appears, per 1,000 words, compared with our G05 v1 script | Auto-captions have spelling errors and no punctuation, so sentence length can't be measured from them; only word-form counts |
| Word-timed captions + ffmpeg pause detection, fetched on the laptop for 3 Science 4 Mass videos (dopamine 171K, Y-chromosome Adam 613K, ballistic missiles 579K) and 3 Vaisakhan Thampi talks (personality 481K, dreams 493K, cognitive biases 263K) | Speaking rate, pause length, words between pauses, and which words come right before and after a pause | Clean pause data only for S4M Y-Adam, S4M ballistic and VT personality. The other three had music or hall noise under the voice, so their pause numbers are not used |
| My reading of the transcripts | The example lines below | Judgement, checked against the counts |

No study tells us which Malayalam register keeps YouTube viewers best. This is "what the successful channels actually do", not proof that it causes views. Anees's ear overrides any rule here.

## The diagnosis: why v1 sounded written

Counts per 1,000 words. S4M = mean of 17 videos.

| Feature | S4M | JBI / Aadhil / Sharique | G05 v1 | G05 v2 |
|---|---|---|---|---|
| Present tense finite verb `-ുന്നു` (ആക്രമിക്കുന്നു) | 3.6 | 1.1 / 6.6 / 4.4 | **17.9** | 8.8 (mostly past `-ിരുന്നു`) |
| Verb-nouns ending `-ൽ` as a sentence (കണ്ണുരുട്ടൽ. വാതിലടയ്ക്കൽ.) | 0.0 | 0 / 0.3 / 0 | **9.6** | 1.0 |
| `എന്നത് / എന്നതാണ്` nominaliser | 1.0 | 0 / 0 / 0.3 | **6.0** | 0 |
| `അഥവാ` term pairing | 2.2 | 0 / 0 / 0.1 | **7.2** | 1.0 |
| `നമ്മൾ / നമുക്ക് / നമ്മുടെ` | 17.6 | 16.6 / 15.0 / 37.8 | **6.0** | 10.7 |
| Habitual `-ആറ്` (പറയാറ്, കാണാറുണ്ട്) | 4.6 | 6.0 / 3.7 / 5.5 | **1.2** | 1.9 |
| `അങ്ങനെ` | 3.3 | 7.4 / 4.5 / 3.9 | **0** | 1.0 |
| `ആയിട്ട്` adverbs (സ്വാഭാവികമായിട്ട്) | 7.4 | 29.6 / 19.5 / 9.4 | **0** | 1.0 |
| Words per sentence (our scripts only) | n/a | n/a | 4.8 | 7.0 |

Plain reading: v1 was built like English. Short "X is Y" sentences, English-style commas around asides ("ദേഷ്യം പോലും, അത് മാത്രമായി, ..."), verbs turned into nouns, present tense where speakers use `-ും` or `-ആറുണ്ട്`, and a term pair on every heading. Kerala explainers do the opposite.

## Delivery: how they say it (measured)

| | S4M Y-Adam | S4M ballistic | VT personality (live talk) |
|---|---|---|---|
| Overall rate incl. pauses | 109 wpm | 108 wpm | 132 wpm |
| Words between pauses ≥0.3 s (median / 90th pct) | 10 / 16 | 7 / 11 | 6 / 17 |
| Pauses ≥0.3 s per minute | 10.6 | 15.6 | 15.5 |
| Typical pause (median / 90th pct of pauses ≥0.3 s) | 0.50 / 0.60 s | 0.54 / 0.72 s | 0.43 / 0.72 s |
| Pauses ≥0.8 s | 1% | 3% | 7% |

What it means for us:
1. **They speak in runs of 7–10 words, then a half-second pause.** Our v1 had a sentence (and a 0.6 s clip gap) every 4.8 words. That is the choppy, "slide-like" feel. Fix it in the script: join short sentences so a clip carries 7–12 words; keep the gaps Anees approved (0.6 s normal, 1.0 s before a reveal or after a question, 1.8 s at chapter starts). Those gaps already match S4M's 0.5–0.7 s.
2. **Long dramatic pauses are rare** (1–7% of pauses). Save the 1.0 s and 1.8 s gaps for real beats.
3. **The pause comes before the connector, not after it.** The words most often heard right after a pause are അതായത്, പക്ഷേ, എന്നാൽ, അങ്ങനെ, അതുകൊണ്ട്, അപ്പൊ, ഈ / ആ. So start a sentence or clip with the connector and do not put a comma after it by habit ("പക്ഷേ അതുകൊണ്ട്...", not "പക്ഷേ, അതുകൊണ്ട്...").
4. **Runs end on a finite verb**: ആണ്, ഉണ്ട്, കഴിയും, ആയിരിക്കും, വിളിക്കുന്നത്, നോക്കാം. End sentences on the verb; don't trail a phrase after it.
5. Our rate is already right. Amal at 1.25x with these gaps lands near S4M's ~105–110 words per minute overall.
6. **Kerala set (21 Dec 2026):** chapter-level takes at 1.10x speech-only with contrast holds (0.40–0.85 s, ~4 earned holds up to 1.55 s), measured from a long-form Malayalam storytelling reference (median pause 0.33 s, P90 0.80 s). Details in AGENTS.md §9.
7. **English where Kerala says it in English**, in narration and on screen: `Zero Income Test`, not `പൂജ്യം വരുമാന ടെസ്റ്റ്`.

## The patterns, with real lines

Each pattern: what the channels do (quoted from the auto-captions, light spelling fixes), then G05 v1 → v2.

**P1. General truths take `-ും` or `-ആറുണ്ട്`, not `-ുന്നു`.**
S4M: "ഡോപ്പാമിൻ ഒരു ഫീൽ ഗുഡ് കെമിക്കൽ ആയിട്ടാണ് പൊതുവെ കണക്കാക്കാറ്." / "അത് നമ്മുടെ മനസ്സിൽ സന്തോഷം തരുന്ന ഒരു ഫീൽ ഉണ്ടാക്കും."
v1: "കുറ്റപ്പെടുത്തൽ ആളെ ആക്രമിക്കുന്നു." → v2: "പരാതി ചെയ്ത കാര്യത്തെ കുറിച്ചാണ്, കുറ്റപ്പെടുത്തൽ ആളെ കുറിച്ചും."

**P2. Actions as verbs, not nouns.** Lists of `-ൽ` nouns read like a textbook.
v1: "കണ്ണുരുട്ടൽ. കളിയാക്കുന്ന ചിരി." → v2: "കണ്ണുരുട്ടി കാണിക്കും. കളിയാക്കി ചിരിക്കും."
v1: "വാതിലടയ്ക്കൽ. ഫോണിലേക്ക് മുഖം താഴ്ത്തൽ." → v2: "വാതിൽ വലിച്ചടയ്ക്കും. ഫോണിലേക്ക് മുഖം താഴ്ത്തി ഇരിക്കും. ദിവസങ്ങളോളം ഒരക്ഷരം മിണ്ടില്ല."

**P3. No English-style asides between commas. Modifiers go before the noun.**
v1: "ദേഷ്യം പോലും, അത് മാത്രമായി, ബന്ധം തകർക്കുന്നില്ല..." → v2: "ദേഷ്യം വരുന്നതുകൊണ്ട് മാത്രം ഒരു ബന്ധം തകരണമെന്നില്ല..."
v1: "സ്വന്തം ഭാഗത്തെ തെറ്റ്, ചെറുതാണെങ്കിലും, ഏറ്റെടുക്കുക." → v2: "ചെറുതാണെങ്കിൽ പോലും സ്വന്തം ഭാഗത്തെ തെറ്റ് സമ്മതിക്കുക."

**P4. Say "when you say X, you are doing Y", not "X is a Y".** Drop `എന്നത്`.
S4M: "കെമിക്കൽസ് എന്ന് പറയുമ്പോൾ ... പുറത്തുനിന്നുള്ള കെമിക്കൽസിന്റെ കാര്യമല്ല ഉദ്ദേശിക്കുന്നത്."
v1: "...ശ്രദ്ധയില്ല എന്നത്, ആ മനുഷ്യനെക്കുറിച്ചുള്ള ഒരു വിധിയാണ്." → v2: "...ശ്രദ്ധയില്ല എന്ന് പറയുമ്പോൾ, നമ്മൾ ആ ആളെ തന്നെ ജഡ്ജ് ചെയ്യുകയാണ്."

**P5. Show the thing first, then name it: "ഇതിനെയാണ് X എന്ന് വിളിക്കുന്നത്."** (S4M uses it in nearly every video.)
S4M: "...കൂടുതൽ കുടിക്കേണ്ട ഒരു അവസ്ഥ വരും. ഇതിനെയാണ് ടോളറൻസ് എന്ന് വിളിക്കുന്നത്."
v1: "ഇതിനെ ഫ്ലഡിങ് എന്ന് പറയുന്നു. അഥവാ മനസ്സ് മുങ്ങിപ്പോകൽ. ശരീരം..." → v2: "ശരീരം ഒരു അപകടത്തിൽ പെട്ട പോലെ അലാറം അടിക്കാൻ തുടങ്ങും... ഇതിനെയാണ് ഗോട്ട്മാൻ ഫ്ലഡിങ് എന്ന് വിളിക്കുന്നത്."

**P6. Set up the point with a question to yourself: "...എന്താണെന്ന് വെച്ചാൽ".** About once per 3–4 minutes.
S4M: "പക്ഷേ പ്രശ്നം എന്താണെന്ന് വെച്ചാൽ, ഈ അഡാപ്റ്റീവ് ഇമ്മ്യൂൺ സിസ്റ്റം ആക്ടീവ് ആവാൻ കുറച്ചു സമയം വേണം."
v2 m_03: "പ്രശ്നം എന്താണെന്ന് വെച്ചാൽ, പ്രവചിക്കാനുള്ള ഫോർമുല ഉണ്ടാക്കിയതും അത് ടെസ്റ്റ് ചെയ്തതും ഇതേ ദമ്പതികളിൽ തന്നെയാണ്."

**P7. Pull the viewer in with "-ആറില്ലേ?" and "നമ്മൾ".**
S4M dopamine opens with three: "...ഒരു സന്തോഷം തോന്നാറില്ലേ? ...വീണ്ടും വീണ്ടും കഴിക്കാൻ തോന്നാറില്ലേ? ...ഒരുതരം പേടി തോന്നാറില്ലേ?"
v2 k1_05: "എപ്പോഴും, ഒരിക്കലും, ഈ രണ്ട് വാക്കുകൾ വഴക്കിനിടയിൽ നമ്മൾ പറയാറില്ലേ?"

**P8. Spoken connectors carry the flow.** Use അങ്ങനെ വരുമ്പോൾ, അതുകൊണ്ടുതന്നെ, അതുപോലെതന്നെ, ഇനി നമുക്ക് നോക്കാം, ചുരുക്കി പറഞ്ഞാൽ, ശരിക്കും, അത്രയേ ഉള്ളൂ. Mix പക്ഷേ and എന്നാൽ (S4M uses them equally); don't stack the same one.
S4M: "...അത് മോട്ടോർ ആയി, അത്രയേ ഉള്ളൂ വ്യത്യാസം." / "ചുരുക്കി പറഞ്ഞാൽ..."
v2 k2_04: "ബോൾ തിരിച്ച് അങ്ങോട്ട് എറിയുന്നു, അത്രയേ ഉള്ളൂ." / k2_05: "അങ്ങനെ വരുമ്പോൾ ശബ്ദം കൂടും."

**P9. Use `അഥവാ` once or twice a video, for a genuinely new term.** Vary the rest: "അതായത്", "എന്ന് വെച്ചാൽ", "നമ്മുടെ ഭാഷയിൽ പറഞ്ഞാൽ".
v2: "ഒന്നാമത്തേത് ക്രിട്ടിസിസം, അതായത് കുറ്റപ്പെടുത്തൽ." / "മൂന്നാമത്തേത് കണ്ടെംപ്റ്റ്. നമ്മുടെ ഭാഷയിൽ പറഞ്ഞാൽ, പുച്ഛം."

**P10. Everyday English where Keralites say it in English.** S4M: "ബേസിക്കലി", "സൈഡ് എഫക്ട്", "ഈസിലി അവൈലബിൾ", "ഫീലിംഗ്", "റോൾ". Sanskrit nouns nobody says at home (സന്ദേശം, പ്രവൃത്തി, വിധി, പ്രതികരണം) sound like a news bulletin.
v2: ഫോളോ ചെയ്തു, ജഡ്ജ് ചെയ്യുക, അറ്റാക്ക്, റിയാക്ഷൻ, ടെസ്റ്റ്, ബ്രേക്ക്, വാണിംഗ് സിഗ്നൽ, കൂളായി. Keep Malayalam where it is the everyday word (വഴക്ക്, പുച്ഛം, കുത്തുവാക്ക്, ഹൃദയമിടിപ്പ്).

**P11. Join fragments into 7–12-word sentences with `-ുമ്പോൾ / -ാൽ / -ിട്ട് / -പ്പോൾ`.**
v1: "രാത്രി എട്ട് മണിക്ക് നിഖിൽ വന്നു. കയ്യിൽ മരുന്നില്ല." → v2: "പക്ഷേ രാത്രി എട്ട് മണിക്ക് നിഖിൽ വന്നപ്പോൾ, കയ്യിൽ മരുന്നില്ല."
v1: "നിഖിലും ആശയും. കല്യാണം കഴിഞ്ഞിട്ട് ആറ് വർഷം. ഒരു മോളുണ്ട്." → v2: "നിഖിലിന്റെയും ആശയുടെയും കല്യാണം കഴിഞ്ഞിട്ട് ആറ് വർഷമായി, ഇവർക്ക് ഒരു മോളുണ്ട്."
Keep short fragments only for a deliberate list (k3_02, k4_02) or a punch line.

**P12. Hedge the spoken way, with `-ിട്ടുണ്ടാവും` / `-ആയിരിക്കും`** (VT's most common pre-pause word is ആയിരിക്കും).
v2: "...മാറിക്കഴിഞ്ഞിട്ടുണ്ടാവും." / "...നെഞ്ചിടിപ്പ് കുതിച്ചുകയറുകയായിരിക്കും." / "നിങ്ങൾ ഒരുപക്ഷേ ഇങ്ങനെ ഒരു കാര്യം കേട്ടിട്ടുണ്ടാവും."

**P13. No poetry, no imagery for its own sake.** Plain contrast beats metaphor.
v1: "ഈ നാല് ശീലങ്ങൾ ഒരു ജ്യോത്സ്യനല്ല. ഒരു മുന്നറിയിപ്പ് വിളക്കാണ്." → v2: "ഈ നാല് ശീലങ്ങൾ നോക്കി ഒരു ബന്ധത്തിന്റെ ഭാവി പറയാൻ പറ്റില്ല. ഇതൊരു വാണിംഗ് സിഗ്നൽ മാത്രമാണ്."

## Explain it plainly (Anees's comments on General 22, 27 Dec 2026)

Almost every line Anees marked was a science or guide line, not a story line. Check every science and guide line against this list before Anees sees a script.

1. No ratio sentences ("പത്തിൽ എട്ട് പേർ... പത്തിൽ അഞ്ച് പേർ"). Say "മിക്ക പുരുഷന്മാരും", "പകുതിയിലധികം പേരും". Exact figures stay in the claims table.
2. One finding at a time: the question, the answer, what it means in daily life, then back to the character.
3. Show what an idea looks like before giving the finding. If simple is still unclear, explain more.
4. Name the person (ഭാര്യ, കാമുകി, ഫ്രണ്ട്), never "ആ ഒരാൾ" or "വേറൊരാൾ". No poetic hinting outside story scenes.
5. Announce every new piece of advice as a new point, say who it is for, and give the reason straight after it.
6. Say പുരുഷന്മാർ, not ആണുങ്ങൾ, in narration.
7. Pauses between clips: at least 0.7 s, 0.85 s around dialogue, 1.1 s or more after a question, 1.8 s or more at a chapter turn or before a new piece of advice. This replaces the 0.6 s and 1.0 s gaps above; Anees has still to judge it by ear.
8. When Anees marks one line, fix every similar line in the script.

| Anees's comment | Before | After |
|---|---|---|
| "these kind of sentences are confusing" | പത്ത് ആണുങ്ങളിൽ എട്ട് പേരോളം പറഞ്ഞത് സ്വന്തം പങ്കാളിയെന്നാണ്. പത്ത് സ്ത്രീകളിൽ അഞ്ച് പേരോളമേ അങ്ങനെ പറഞ്ഞുള്ളൂ. | മിക്ക പുരുഷന്മാരും പറഞ്ഞത് ഒരേ ഉത്തരമാണ്, എന്റെ ഭാര്യ, അല്ലെങ്കിൽ എന്റെ കാമുകി. പക്ഷേ സ്ത്രീകളിൽ പകുതിയോളം പേർ പറഞ്ഞത് ഒരു ഫ്രണ്ടിന്റെയോ ബന്ധുവിന്റെയോ പേരാണ്. |
| "just tell who that oraal is. dont try to be poetic here" | പല ആണുങ്ങൾക്കും നഷ്ടപ്പെടുന്നത് ഏറ്റവും അടുപ്പമുള്ള ആ ഒരാളെത്തന്നെയാണ്. | പല പുരുഷന്മാരും പറയുന്നത് ഭാര്യയോടോ കാമുകിയോടോ മാത്രമായിരിക്കും. അതുകൊണ്ട് ആ ബന്ധം പിരിഞ്ഞാൽ, സങ്കടം തുറന്നുപറയാൻ പലർക്കും വേറെ ആരുമുണ്ടാവില്ല. |
| "Simplify. If it needs more defining, do it" | ആ സങ്കടത്തിൽ നിന്ന് പുറത്തുവരാൻ ഒരു വർഷത്തിൽ കൂടുതൽ എടുത്തവർ ആണുങ്ങളിലായിരുന്നു കൂടുതൽ. | ചിലർക്ക് പിരിഞ്ഞ് ഒരു വർഷം കഴിഞ്ഞാലും ആ സങ്കടം മാറില്ല, ഉറക്കം പോലും ശരിയാവില്ല. ഒരു പഠനത്തിൽ കണ്ടത്, ഇങ്ങനെ ഒരു വർഷത്തിലധികം വേദനിക്കുന്നവരിൽ കൂടുതലും പുരുഷന്മാരാണെന്നാണ്. |
| "mark here like you are telling a next point", "Tell why also" | പിരിഞ്ഞുപോയ ആളാണെങ്കിൽ, എത്ര സങ്കടമുണ്ടെങ്കിലും അവർ വേണ്ടെന്ന് പറഞ്ഞാൽ പിന്നെ പുറകെ പോവരുത്. | നാലാമത്തേത് പ്രണയമോ കല്യാണമോ പിരിഞ്ഞവരോടാണ്. എത്ര സങ്കടമുണ്ടെങ്കിലും, പിരിഞ്ഞുപോയ ആൾ വേണ്ടെന്ന് പറഞ്ഞാൽ പിന്നെ പുറകെ പോവരുത്. കാരണം, വേണ്ടെന്ന് പറഞ്ഞിട്ടും പുറകെ ചെന്നാൽ, അവർക്കത് സ്നേഹമായിട്ടല്ല, ശല്യമായിട്ടും പേടിയായിട്ടുമാണ് തോന്നുക. |

## What NOT to copy

- Talking-head fillers (JBI's "ആ ഒരു", repeated "കല്യാണം കഴിക്കാനായിട്ട് വിവാഹം കഴിക്കാനായിട്ട്"; Sharique's "ഓക്കെ", "അപ്പൊ" every line). They are natural on camera and sound like errors in a TTS voice.
- Heavy regional or very casual forms (തന്നെയാ, ട്ടോ, കിട്ടണില്ല). ElevenLabs may misread them, and they narrow the audience.
- S4M's long run-on chains. He gets away with them because a human voice phrases them; TTS reads each clip flat, so we cap at about 12–15 words a sentence.

## Writer's checklist (add to every script)

- [ ] `-ുന്നു` present tense only in story narration; general truths use `-ും` / `-ആറുണ്ട്` / `ആണ്`.
- [ ] No sentence that is just a `-ൽ` verb-noun; no `എന്നത്`.
- [ ] No comma-bracketed asides in the middle of a sentence.
- [ ] Each term is shown before it is named ("ഇതിനെയാണ് X എന്ന് വിളിക്കുന്നത്") where possible; `അഥവാ` at most twice.
- [ ] At least one "-ആറില്ലേ?" or "നമ്മൾ" relatable line per section.
- [ ] Sentences average 7–10 words; fragments only for lists or punch lines.
- [ ] Connectors open sentences. A comma after one only where the reader really pauses.
- [ ] No clipped line that makes the listener guess; pointing words say what they refer to.
- [ ] Every line is labelled narration, dialogue (whose), thought or "heard as" in the production notes, never in the TTS text (Series 04, 21 Dec 2026).
- [ ] Every spoken line has a tone, and the tone fits what the person feels at that moment, and a cue (see "Tone and cues"); `cues.csv` is built.
- [ ] Where a pronoun could point to two people or two days, the person or time is named again.
- [ ] No line only announces that a question is interesting; the question does the work.
- [ ] Advice is something a person can notice, say or do: `കുറച്ച് സമയം എടുക്കൂ` → `ഇപ്പോ എട്ടര കഴിഞ്ഞു. ഒമ്പത് മണിക്ക് ഞാൻ വരാം. അപ്പോ സംസാരിച്ചാലോ?`
- [ ] Spoken form differs from display form where needed (written Tele-MANAS, spoken `ടെലി മനസ്സ്`); both are in the cue ledger.
- [ ] Read it aloud: if Anees would not say it to a friend over tea, rewrite it. Read dialogue as the person in the room: if it sounds like a counsellor lecturing mid-argument, simplify.

## What Anees's own edits show (Shajir script, 22 Dec 2026)

Anees rewrote lines of the Shajir script with ChatGPT before the second recording. This is the best evidence we have of the wording they want, but it is one script. Sources: `read-aloud_v1.md` against `cues_v1.tsv` on the Kerala special branch, and the Series 04 handoff in `_agents/chatgpt/knitter-handoff-v1/`.

| What they changed | Before → after |
|---|---|
| **Finish the thought.** A clipped instruction became a full, clear one, even though it got longer. | `ആ കൂട്ടത്തെ എണ്ണുക.` → `നമ്മളെപ്പറ്റി മോശമായി കരുതുമെന്ന് നമ്മൾ പേടിക്കുന്ന ആ കൂട്ടത്തിലെ ആളുകളുടെ എണ്ണം ഒന്ന് നോക്കുക.` |
| **Close a quoted thought inside the sentence.** In narration, do not leave it hanging as a fragment. | `...ഒറ്റ വാചകത്തിൽ പറഞ്ഞു. ഈ നാട്ടുകാർ എന്ത് വിചാരിക്കും.` → `...ഈ നാട്ടുകാർ എന്ത് വിചാരിക്കുമെന്നുള്ള തോന്നൽ.` |
| **Say what a pointing word refers to.** | `ഈ മുഖംമൂടികളെക്കുറിച്ച് പറഞ്ഞത്.` gained `നമ്മൾ നമ്മളെത്തന്നെ മറച്ചുവെക്കാൻ ഉപയോഗിക്കുന്ന ഈ മുഖംമൂടികളെക്കുറിച്ച്.` |
| **Link the steps.** | `അവരിൽ കൂടുതൽ പേർ...` → `അതിനുശേഷം അവരിൽ കൂടുതൽ പേർ...` |
| **Do not overclaim or accuse.** Use `ഒരു പരിധിവരെ`, `പലപ്പോഴും`, `അത്ര`. | `ഒരു തെറ്റായ ഊഹമാണ്` → `നമ്മുടെ ധാരണയാണ്`; `ഒരു വിലയുണ്ട്` → `ഒരു പരിധിവരെ വിലയുണ്ട്` |
| **Turn the finding towards hope.** | `ആ ഊഹം തിരുത്തിയാൽ ആളുകൾ ചെയ്യുന്നതും മാറും.` → `...ഒപ്റ്റിമിസ്റ്റിക്കായി തിരുത്തിയാൽ, പരിഹരിക്കാവുന്ന പ്രശ്നങ്ങളേ ഉള്ളൂ പലപ്പോഴും നമ്മൾക്ക്.` |
| **Give the exact words to say.** | `...ഇങ്ങനെ ചോദിച്ചുനോക്കൂ.` → `“ജോലിയൊക്കെ എങ്ങനെ പോകുന്നു? ജോലി ഇഷ്ടപ്പെടുന്നുണ്ടോ?” എന്ന് ചോദിക്കുക.` |

Two older rules change because of this:
- **Clear beats short.** Aim for one breath, but keep a longer explaining line when cutting it makes the listener guess. Dialogue stays short.
- **A comma after `അതായത്`, `പക്ഷേ` or `പിന്നെ` is allowed** where the reader really pauses. Anees added these. The measured channels usually run straight on, so it is a choice, not a habit.

## Tone and cues (Anees, 23 Dec 2026: every script from now on)

### Tone

**Anees listened to both versions and chose recording without tone tags (23 Dec 2026).** Keep writing tones as direction for whoever reads, edits or animates the line, but do not send them to ElevenLabs.

`eleven_v4` performs English words in square brackets placed right before the text. The tags are not spoken. Source: ElevenLabs' own v4 guide, read 23 Dec 2026. It says nothing about Malayalam, so check the first voiced hook by ear before voicing the rest.

1. Keep a `tone` column in `script.tsv`. Every line of dialogue, thought or example speech has a tone. Narration has one where the feeling changes; `-` means Amal's normal calm voice.
2. Name how the line **sounds**, not what the person does: `[tired]`, `[hurt]`, `[playful]`, `[quietly]`. `[smiling]` or `[looking away]` are not performed. Plain words, no hyphens.
3. One tone, two at most (`[hurt] [softly]`). If the tone turns inside a line, give each sentence its own: `[surprised] നീ ഒറ്റയ്ക്കോ? [concerned] പേടിച്ചില്ലേ?`
4. We voice one clip per sentence, so a tag does not carry over to the next clip. Repeat it when the feeling continues.
5. Pick the tone from what the person feels at that point in the story, including what they hide. A cold call and a repaired call must sound different.
6. No `[slowly]` or `[pause]`: speed and gaps are set in the edit. No sound-effect, accent or singing tags. Keep narration mild so it stays one narrator.
7. Captions use the clean text, never the tags. Tags count as characters, so include them in the credit estimate.

### Cues

The cue sheet has the same job as the one made for the Shajir video, with a tone column added. It has one row per voice clip.

1. Every line of dialogue, thought or example speech has a cue. Narration has one where the delivery matters.
2. A cue is one short instruction on how the line should land, or what the person is hiding: "Too quick. She has something to say and swallows it." Do not repeat the tone word, and do not describe the picture.
3. Pauses: leave `pause` empty for the house timing (0.7 s, 0.85 s next to a character's line, 1.1 s after a question, 1.8 s at a chapter end). Set it only for a reason: 1.2 to 1.5 s for the few lines that need silence.
4. For the lines that carry the story, also name the word to stress and how loud the line is. From the Series 04 hook: "Tight voice, no shouting. Stress `ഏറ്റവും വലിയ തെറ്റ്`." and "Quiet, unsteady, almost afraid of the answer."
   - **Mark the stressed word only where the wrong stress would change the meaning** (Anees, 23 Dec 2026: "Only some sentences with a scope of misunderstanding needs this"). Test: read the line stressing each word in turn; if one reading says something else, mark the right word in the `stress` column of `script.tsv`, otherwise leave `-`. Usual cases: "too" (-ഉം, കൂടി), മാത്രം, എന്നും, a contrast between two people, and a reply that corrects the other person. Pravasi 01 has 19 in 107 lines.
   - Malayalam has no capital letters, so ElevenLabs' usual way to stress a word does not exist here. `tools/voice-cues/stress_check.py` measures which word stands out in a take. It is a rough guide; a native ear decides.
   - **Do not use `[emphatic] word [calmly]`.** Tested on six lines, 23 Dec 2026: it scored well on the measurement, but Anees rejected it by ear ("B doesn't work"). Reword the line instead, so the grammar carries the stress: `അത് ഫോൺ വെക്കാൻ നേരത്തല്ലേ ചോദിക്കാറ്?` became `അത് ചോദിക്കുന്നത് ഫോൺ വെക്കാന്നേരത്തല്ലേ?` (being tested by ear).
   - **Merge words where speech merges them** (Anees, 23 Dec 2026: "In Malayalam sometimes you merge a few words to make it continuous. That can also be used according to the situation"). His example: `എന്നിട്ടെന്നോടെന്താ പറയാഞ്ഞത്?` Use it mainly in dialogue, not in every line.
5. Strong feeling is held in, never acted big. Amal narrates every character and never imitates a real person. Leave a small pause before a real person's quote.
6. `take`, `cost_credits`, `approval`, `start_s`, `end_s` and `heard_by` stay empty until the voice exists. Never fill them with guesses.
7. Fill `spoken` only when the voice needs a different spelling from the caption.

Build: `python tools/voice-cues/build_cues.py scripts/<folder>`. Worked example: `scripts/pravasi-01_empty-daily-call/`.

## TTS pronunciation fixes (ElevenLabs eleven_v4, verified by ear)

- `B.Com` / `ബികോം` is read as "became". Write **`ബി കോം`** (space, no dot). Spell other letter-abbreviations the same way, one Malayalam word per letter.
- More technical fixes (mix, fonts, captions): `design/production-gotchas.md`.

