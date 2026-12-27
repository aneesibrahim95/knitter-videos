# Make a Knitter video from start to finish

For any agent (ChatGPT / Codex, Antigravity, Claude) that Anees asks for a new video. It assumes you know nothing about the project.
`AGENTS.md` has the rules and wins over this file. Anees's own words in your chat win over both.
On Anees's Windows PC, type `py` where a command here says `python`.

**What Knitter is:** 7 to 9 minute Malayalam videos in which one invented couple or family lives through a problem the viewer knows, an expert explains why it happens, and the viewer gets words and actions to use at home. All pictures are drawn in code. One voice reads everything.

**Copy the quality of these two, never their story or pictures:** `pravasi-07` (neighbours' gossip) and `kerala-04` (one more year). Read both `scripts/<folder>/script.md` files completely before writing a line.

## The steps, and where you must stop

| # | Step | Result | Stop for Anees? |
|---|---|---|---|
| 1 | Topic and promise | `worksheet.md` | Yes, unless Anees gave the topic. Give one recommendation |
| 2 | Research | `claims.md` | No |
| 3 | Script | `script.tsv`, `read-aloud.md` | **Yes. Anees reads it aloud** |
| 4 | Look | still boards | **Yes** (send it together with step 3) |
| 5 | Voice | one take per clip | **Yes. Exact text and exact credits** |
| 6 | Film and sound | full video | **Yes. Anees watches all of it with sound** |
| 7 | Cover and title | one cover, one title | **Yes** |
| 8 | Upload | scheduled video | **Yes. Never publish on your own** |

A yes covers that step only. "Looks good" about the script is not a yes to spend credits.

## 1. Topic and promise

1. Read `plans/` and `TASKS.md`, and check that no other episode covers the topic. Add your row to `TASKS.md`.
2. Copy `design/episode-worksheet.md` to `scripts/<set>-<NN>_<slug>/worksheet.md` and fill in the promise: cover words, title, first spoken line, what changes in the room, and the question that carries the video.
3. What has worked: marriage and family topics, above all Gulf (pravasi) marriages. General "society" and "mental health" labels have done far worse. Say so if Anees picks a weak topic.

## 2. Research

Search first, write later. Put every fact in `claims.md`: the claim, the source with a link, who was studied, its limits, and whether you opened the source yourself. Prefer reviews and large studies. If you only read about a study somewhere else, write "second-hand". Drop what you cannot trace. Never invent a number, a study or a quote. Recheck helplines on the upload day.

## 3. Script

Read `design/story-and-craft.md`, `design/malayalam-narration-patterns.md` and `skills/malayalam-youtube-script/SKILL.md`. Those files hold the detail. What decides whether Anees accepts it:

- **The hook raises a puzzle.** It does not summarise the story. The viewer must want to know one specific thing.
- **Play the key scenes out:** small actions, silence, the actual words said. Show the loss in a lived scene, not in a list of sacrifices.
- **Nobody is a villain.** Both people have reasons the viewer can understand.
- **Characters keep appearing in the "why" part.** Never go more than about 30 seconds without a person from the story.
- **Explain plainly.** See "Explain it plainly" in the narration patterns. This is where drafts fail most.
- **The guide has 3 or 4 steps.** Each is announced as a new point, says who it is for, gives the exact words to say, and gives the reason.

Files and build:

1. Copy `build/build_script.py`, `intro.md` and `claims.md` from `scripts/kerala-04_one-more-year/`. Rewrite the last two and the chapter list `S` for your story.
2. Write `script.tsv`, one row per line. The columns are explained at the top of `tools/voice-cues/build_cues.py`. Every spoken line needs a tone and a cue.
3. Run `python scripts/<folder>/build/build_script.py`. It writes `cues.csv`, `tts.tsv`, `narration.tsv`, `script.md` and `read-aloud.md`, and prints the length and the cost. Never edit those files by hand. `build/` is ignored by git, so add this one file with `git add -f scripts/<folder>/build/build_script.py`.
4. Check every science and guide line against "Explain it plainly" **before** Anees sees it.
5. Give Anees `read-aloud.md`. When one line is marked, fix every similar line in the script too.

## 4. Look

The art is plain JavaScript that returns SVG. There is no Remotion in the current videos.

- `episodes/<ep>/art/cast.js`: the people. `sets.js`: rooms, props and the still boards. `scenes.js`: every shot. `film.cjs`, `shoot.cjs`, `thumb.cjs`: draw the film, the boards and the cover.
- Start from `episodes/kerala-04/`: copy `art/` and `sfx.py`, rename its functions and tables, then replace the cast, the rooms and the shots with new ones. Faces use `face4()` from `pravasi-04/art/cast.js`. This is the approved look: solid dark eyes, one small nose, small mouth.
- `film.cjs` loads the art of older episodes in nested functions, because names repeat between episodes. Keep that structure. Never edit another episode's art; copy what you need.
- Draw 12 to 16 boards that cover every main place and emotional turn. New clothes, rooms and colours for each story. No curled moustaches. Characters must not look like those of the last episode.
- Never draw them on Anees's laptop. Send them to the cloud:

```
python tools/make-video/submit_render.py <ep> --boards all
```

Look at every picture yourself and fix it before Anees sees it: hands that miss objects, people floating, text outside its box, arms through bodies.

## 5. Voice

1. `python tools/make-video/voice_takes.py <script folder> videos/<ep>/voice/raw-final` shows the cost and spends nothing.
2. Ask Anees for a yes to that text and that number of credits.
3. Run it again with `--max-credits <the approved number>`. It records one take per clip, without tone tags (Anees chose that by ear), and stops at the limit.
4. A wrong line: change `script.tsv`, build, get a yes, then use `--only <ids>`. Record again only lines that Anees marked.

Speech runs at 1.25x with the pitch kept. Never cut a take in the middle. If ElevenLabs reads a word wrongly, respell it in the `spoken` column or reword the line.

## 6. Film and sound

1. In `scenes.js`, a shot is a function of its own time, and a table links narration ids to shots. Never type a time in seconds for a line. Take it from the ids, so that a redone line moves its shot.
2. Before paying for a voice you can already check the shots: `--voice placeholder` uses beeps of about the right length.
3. `sfx.py` makes quiet effects tied to line ids. No music.
4. Leave the right side of the last 6 seconds empty for the end screen.

```
python tools/make-video/submit_render.py <ep> --script <script folder> --voice placeholder --stills mid.5
python tools/make-video/submit_render.py <ep> --script <script folder> --voice videos/<ep>/voice/raw-final --stills mid.5
python tools/make-video/submit_render.py <ep> --script <script folder> --voice videos/<ep>/voice/raw-final
```

The first two give one still per shot. Look at all of them and fix them before the full video. The third gives the finished MP4 and the captions.

Then run `design/quality-control.md`. You cannot vouch for the sound: say what you checked and what only Anees can judge.

### How cloud drawing works

`submit_render.py` sends your last commit and the takes to GitHub, where `.github/workflows/render.yml` draws them. The printed page shows the progress and, at the end, a file called `result` under "Artifacts". Downloading needs a GitHub sign-in. Unzip it into `videos/<ep>/`. It is kept for 3 days. If a job fails, open its log, fix the cause and send it again. If you cannot open the page, ask Anees to download the file or paste the log.

## 7. Cover and title

Read section 8 of `design/thumbnail-playbook.md` first, then the rest. In short:

- Use the video's own characters, clothes and rooms, in a lit scene, with a normal worried expression. No big crying faces, no split screens, no AI images.
- One person or one glance, one situation, one open question that is clear without knowing the story. Approved examples: "ഞാൻ കണ്ടതാ!" (pravasi-07) and "23 വർഷം ഗൾഫിൽ / ഇനി എന്ത് പറയും?" (kerala-04).
- It must look different from the last covers at a glance, and read at 168 px wide.
- Write the title in Malayalam first. It must not repeat the cover words or give away the answer.

`design/thumbnail-kit/thumbs.js` has the approved covers. Draw them with `submit_render.py <ep> --covers k4h3`, or an episode's own `art/thumb.js` with `--thumbs A`.

## 8. Upload

Write `episodes/<ep>/UPLOAD_KIT.md` (copy kerala-04's): title, description, chapters from the final `timings.json`, tags, playlist, pinned comment, end screen. Every video gets one playlist, one video and one Subscribe button on the end screen, plus a pinned comment. Leave YouTube's question about AI for Anees. Schedule or publish only when Anees says so, and report the real link and state afterwards.

## Before you say something is done

- Say what you checked, how, and what is still unchecked.
- Commit only your own folders, push, and add 1 to 3 lines to your `_agents/<name>/NOTES.md`.
- Write new lessons from Anees there too, in Anees's own words with the date. The next agent has no other way to learn them.
