# Make a Knitter Short, with its cover

For any agent (ChatGPT / Codex, Antigravity, Claude). One 1080x1920 MP4 serves YouTube Shorts and Instagram Reels.
`AGENTS.md` wins over this file, and Anees's words in your chat win over both. On Anees's PC, type `py` where a command says `python`.

**Anees's two demands (27 Dec 2026):** Shorts must not all look the same, because YouTube may treat them as mass-produced and that would hurt monetization. And people must find them very interesting.

**And a third, the same day:** "the channel style should not be lost and should not go like a different kinda channel video entirely".

**The rule that follows:** same channel, new video. The drawing style stays Knitter. The story, the way of telling it, the place, the picture idea and the cover change every time. Changing only colours is not enough. Never try to hide anything from YouTube.

## 1. What YouTube says, and what is only our guess

Read on 27 Dec 2026. These pages change, so read them again before each new batch.

| YouTube says | Page |
|---|---|
| Not allowed to earn: content that feels interchangeable from video to video, templated storylines, the same situation again with the same outcome, AI content from generic templates that looks mass-produced without the creator's own insight. | [Channel monetization policies](https://support.google.com/youtube/answer/1311392?hl=en) |
| Allowed: the same intro and outro when the main part differs, a series in which each video has its own storyline or focus, and automated tools or templates when the result shows your creative vision and gives value. | same page |
| Reviewers look at the main theme, the most viewed and the newest videos, the biggest share of watch time, and titles, thumbnails and descriptions. Monetization can be lost for the whole channel. | same page |
| Using automated tools or AI for high volumes of similar content with minimal changes is spam. A few variations are fine. Its example: many videos with the same music, repetitive AI pictures and an AI script each. The penalty can reach removal of the channel. | [Spam policy](https://support.google.com/youtube/answer/2801973?hl=en) |
| Shorts re-uploaded from other creators, or compilations with nothing original added, do not earn. | [Shorts monetization policies](https://support.google.com/youtube/answer/12504220?hl=en) |
| Realistic AI scenes must be disclosed. Clearly unrealistic content, such as a fully animated video, need not be. Disclosing does not by itself limit reach or earnings. YouTube may add the label itself. | [AI disclosure](https://support.google.com/youtube/answer/14328491?hl=en) |
| From 1 Feb 2027 a new channel needs 1,000 subscribers plus 8,000 qualified watch hours in 365 days, or 20 million qualified Shorts views in 90 days. Shorts ad money needs 10 million qualified Shorts views in the last 90 days. | [Partner Program changes](https://support.google.com/youtube/answer/12843009?hl=en) |

**Our guesses, not YouTube's words:**
- Our limits in section 3 (how many Shorts may share a choice) and the posting pace in section 7. The pages above give no such numbers.
- That a Short made from an existing Knitter video is safe. It is our own work, but the pages do not discuss this case.
- That the licensed narrator voice needs no disclosure. The page does not name this case. Anees answers that question on upload, not the agent.

**No guide can promise monetization.** YouTube decides after people look at the whole channel. Our best defence is real: different stories, checked facts, Anees's own read-aloud and corrections, and art drawn for each video. Keep the scripts, claims tables and drawing code. They show how the work was made.

## 2. How the first 35 were made (22 to 30 Dec 2026)

- **Story:** taken from finished episodes. Whole approved voice takes were joined, so no credits were spent. 25 to 54 seconds each.
- **Picture:** one shared drawing kit, `episodes/shorts/native-v2/kit.js`, with flat vector people, props and colour fades.
- **Captions:** white with a dark outline, always low in the middle.
- **Cover:** a frame of the Short, a dark fade below, two lines of words, white then yellow (`episodes/shorts/native-v2-covers/`).
- **Posting:** 4 or 5 a day for 8 days on YouTube. On Instagram, 18 went up in one night.

**An honest look at them.** `design/shorts-ledger.csv` lists all 35.
- Good: 35 different situations and ten ways of telling. This is what YouTube's rule is mostly about.
- Fine: all 35 share one drawing style and one voice. That is the channel. YouTube allows a series when each video has its own storyline.
- Weak: all 35 share the same caption spot, the same cover recipe and a narrator who reads everything. 14 of 35 end on a moral, and two end on exactly the same sentence. Side by side, the covers look like one template.
- Weak: the pace. A reviewer who opens the newest videos would see mostly these.
- Not known: which of them people liked. Nobody has compared their numbers yet.

So: do not delete them, and do not make the next ones this way.

## 3. What stays Knitter, and what must differ

### Always the same: the channel style

Open `design/channel-style-reference.jpg` first. The frames come from long videos and Shorts that are already public. A new Short must look as if it belongs in that picture.

- **People:** clean flat vector figures with adult proportions, warm brown skin, solid dark eyes, one small nose, soft cheeks, simple hair shapes and a darker side for shadow. Not faceless figures, line drawings, paper dolls, puppets, 3D or realistic faces.
- **Places:** simple Kerala or Gulf places in the same flat shapes, with few objects.
- **Colour:** rich and clear. Bright day, or blue and violet night with one warm light. Never dull, neon or black and white.
- **Words:** Noto Sans Malayalam 900 in captions, signs and covers.
- **Voice and sound:** Amal Suresh - Calm, quiet motivated effects, no music.
- **Heart:** a real home situation, both people understandable, honest facts, something useful at the end.

**Do not switch to another art medium** (chalk, puppets, paper cut-outs, ink sketch, print dots, live footage). An earlier version of this guide suggested that, and it was wrong for this channel. Only Anees can ask for such an experiment.

**Two tests before you show anything:**
1. Put your stills beside the reference picture. Would a subscriber know it is Knitter with the title hidden? If not, bring it back.
2. Put them beside the last 9 Shorts. Could it be mistaken for one of those? If so, change the story, the place or the picture idea, not the drawing style.

### Different every time


Copy `tools/make-short/plan.csv` to `scripts/short-<slug>/plan.csv` and fill in all fields. Then run:

```
python tools/make-short/check_variety.py --report          what we used lately
python tools/make-short/check_variety.py short-<slug>      is this plan different enough
```

The check fails when the plan shares more than 3 of 8 choices with any of the last 3 Shorts, when its format, look, opening or cover was used in more than 2 of the last 9, or when its cover words, first line or last line were used before. Invent new values freely. Do not rename an old choice to pass: that fools the script, not a viewer.

**Start from the story, then pick the way of telling that suits it.** "Used" means in the first 35.

| Choice | Used | Other ways to try |
|---|---|---|
| **format** | one-story, two-sides, same-scene-twice, how-to, myth-check, study, metaphor, habit-explained, inside-the-mind, history | screen-story (all on one phone screen), one-unbroken-shot, object-tells-it (the lunch box, the spare key), one-day-in-six-moments, viewer-guesses-then-answer, overheard-talk (dialogue only), letter-or-voice-note, backwards (the result first, then how it began), one-number-made-visible |
| **look** (light, colours and camera, inside the channel style) | flat-vector-kit | rainy-blue-with-one-lamp, hot-noon-cream, golden-evening, early-morning-mist, top-down view of a table, very close on hands and objects, small figures in one huge place, seen through a window or door, cutaway house, one long street that the camera follows |
| **setting** | homes, mostly at night | bus stop, ration shop, hospital corridor, wedding hall kitchen, train berth, school gate, temple or church or mosque yard, barber shop, paddy field, Gulf lift or labour room |
| **opening** | story-fact, question, dialogue, study-setup, claim, action | sound-and-action before any word, an object that is out of place, a choice the viewer must make, the last moment first |
| **ending** | moral, words-to-say, advice, story-image, fact, question | a small action with no comment, the opening picture again with a new meaning, a line that the other person says |
| **caption** (same typeface) | white-outline-low | dark text on a light plate, speech bubble beside the speaker, higher up when the action is low, on an object in the scene |
| **cover** | frame-dark-fade-two-lines | one object close up, a phone screen only, one word very large, a question written inside the scene (sign, note, calendar), two hands, a wide empty place with one small figure, no words |
| **teller** | narrator-reads-all | the character speaks as "I", two people talk and nobody explains, the narrator talks to the character |

The other ways are ideas. Most are untested with viewers. Show Anees two stills before building it. A caption style or teller may repeat; the check allows three shared choices.

## 4. Make it interesting

1. **One small puzzle.** Write the question the viewer wants answered, in one line. If you cannot, there is no Short yet.
2. **Something is already happening in the first picture,** and the first sentence is under about 3 seconds. No greeting, no "in this video", no background first. The slowest openings of the first 35 explained before anything happened.
3. **A turn near the middle:** the other person's side, a fact against what we believed, or a cost nobody saw.
4. **One idea, 20 to 45 seconds.** Cut what the puzzle does not need. It must make sense to somebody who never saw a Knitter video.
5. **Act it out.** A hand that stops, a plate pushed away, a message typed and deleted.
6. **End on something to repeat to a friend.** A real sentence or a picture beats a moral.
7. **Honest.** Every fact goes in a claims table with its source, as in `design/make-a-video.md` section 2. No invented numbers, no cover the Short does not answer.
8. Same words for both apps: no #shorts, no Subscribe, Follow, bell or arrows, no handle.

These are craft rules from what Anees accepted and rejected. They are not yet proven by our numbers.

## 5. The steps, and where you must stop

| # | Step | Stop for Anees? |
|---|---|---|
| 1 | Story, puzzle and `plan.csv`; the check passes | Yes: story and plan in five lines |
| 2 | `scripts/short-<slug>/script.tsv`, claims in `script.md`, then `python tools/voice-cues/build_cues.py scripts/short-<slug>` | **Yes: Anees reads it aloud** |
| 3 | `python tools/make-short/new_short.py short-<slug>`, then boards in two treatments, both in the channel style | **Yes: pick a look** |
| 4 | Voice, with `tools/make-video/voice_takes.py` | **Yes: exact text and exact credits** |
| 5 | Film, sound, cover | **Yes: watch with sound, see the cover** |
| 6 | Post, then `check_variety.py short-<slug> --add` | **Yes: never publish on your own** |

A new voice for one Short costs about 600 to 700 credits (counted on our two drafts, one per character; check the real number in step 4). Reusing takes from a finished episode is free, but then only whole takes, never cut inside one, and at most one Short in four, because reused lines were written for a long video and open slowly.

`script.tsv` works as for a long video. Malayalam rules: `design/malayalam-narration-patterns.md`. For Shorts, pauses may be shorter: give them in the `pause` column.

## 6. Build it

`episodes/short-<slug>/` and `scripts/short-<slug>/` must have the same name. `new_short.py` makes only the plumbing; the drawing files are empty on purpose.

- `art/look.js`: colours, people and places of this Short, and the caption style. `art/scenes.js`: the shots, tied to line ids, and still boards. `art/thumb.js`: covers. `sfx.py`: quiet sounds tied to line ids, no music.
- Draw in the channel style of section 3. `K` (`episodes/shorts/native-v2/kit.js`) has shape helpers and ready-made people in that style: use them, but give each Short its own characters (age, hair, clothes) and its own place. The newest faces are `face4()` in `episodes/pravasi-04/art/cast.js` and the cast of `episodes/general-22/art/cast.js`; to use them, copy the functions and their helpers into `look.js` (not tried in a Short yet).
- Never draw on Anees's laptop. Commit, then send it to the cloud:

```
python tools/make-video/submit_render.py short-<slug> --boards all
python tools/make-video/submit_render.py short-<slug> --script short-<slug> --voice placeholder --stills mid.5
python tools/make-video/submit_render.py short-<slug> --script short-<slug> --voice videos/short-<slug>/voice/raw-final
python tools/make-video/submit_render.py short-<slug> --thumbs A,B
```

The first two need no paid voice. The log prints `OUTSIDE THE SAFE ZONE` for words that the apps' buttons would cover. Keep words and faces inside x 70 to 920 and y 220 to 1480. Look at every still yourself: hands that miss objects, floating people, cut letters, a dead lower third.

### The cover

- Use this Short's own people and place, never a new face. 2 to 5 everyday words, or none. One open question that is clear without the story.
- It stays in the channel style: the same kind of people, rich colours, Noto Sans Malayalam 900. What changes is the composition and the idea.
- Do not reuse the dark fade with white and yellow lines. The first 35 have it.
- Keep words and faces inside y 240 to 1680, or Instagram's profile grid cuts them. It must read at 130 px wide.
- **Put it beside the last 9 covers.** If you could swap the words between two of them and nobody would notice, draw it again.
- YouTube takes a cover for a Short in Studio (seen 26 Dec 2026). Instagram takes one only while you create the Reel; it could not be changed on the web afterwards.
- `design/thumbnail-playbook.md` section 8 has Anees's verdicts on covers.

## 7. Before and after posting

- 1080x1920, 30 fps, sound about -14.5 LUFS, 20 to 45 seconds, captions match the voice, no black frame. You cannot hear it, so say so. Anees listens.
- **Pace:** at most one a day, and 3 to 5 a week. This is our own limit. It also leaves time to make each one good.
- Title in Malayalam, different from the cover words. No copied description blocks.
- Set the full episode as Related video when there is one.
- After 7 days write down, from Studio: engaged views, viewed against swiped away, average percentage viewed, new subscribers. Keep the numbers in `videos/short-<slug>/results.md` (PC only: the repo is public). After ten Shorts, compare formats and looks, and change section 3 with what you learned. Until then nobody knows which look works.

## 8. Not tested yet

The starter was tested in Claude's cloud with beeps instead of a voice: boards, cover, stills and a full MP4 came out right. It has not run on GitHub's machines or with a real voice. The channel-style rules were added after that test.
