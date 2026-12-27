---
name: knitter-shorts-studio
description: Make a Knitter YouTube Short or Instagram Reel with its cover, from story to finished vertical video, each one clearly different from the last so the channel does not look mass-produced.
---

# Knitter Shorts studio

Makes one native 1080x1920 video that serves YouTube Shorts and Instagram Reels, plus its cover.

Anees's three demands: Shorts must not all look the same, because that may hurt monetization. People must find them very interesting. And the channel style must not be lost: a Short must never look like it came from a different channel.

## Read first, every time

The rules and tools live in the repo `aneesibrahim95/knitter-videos`. They are newer than this text, so they win.

- `design/make-a-short.md`: the full guide. Follow it step by step.
- `design/channel-style-reference.jpg`: what Knitter looks like. Look at it before drawing.
- `design/shorts-ledger.csv`: how every earlier Short was made.
- `AGENTS.md`, `design/malayalam-narration-patterns.md`, `design/thumbnail-playbook.md` section 8.

If the repo cannot be reached, say so and work only up to the script and the plan.

## Monetization: tell the truth

1. Before each new batch, read YouTube's current pages again: channel monetization policies, spam policy, Shorts monetization policies and AI disclosure. Links are in the guide. Update the guide if they changed.
2. Keep apart what YouTube states and what is our guess. YouTube names interchangeable videos, templated stories and mass-produced AI content as not allowed to earn. It gives no number of allowed similar videos or posts per day.
3. Never promise that a Short or the channel will be monetized.
4. Reduce the risk by making videos that really differ in story and substance. Changing colours is not enough. Never hide anything from YouTube, and leave its AI question to Anees.

## Same channel, new video

**Always the same:** clean flat vector people with adult proportions, warm brown skin and solid dark eyes; simple Kerala or Gulf places; rich clear colours, bright day or blue night with one warm light; Noto Sans Malayalam 900; Amal's voice; no music; a real home situation told honestly.

**Different every time:** the story, the way of telling it, the characters, the place, the light and camera, the opening, the ending and the cover idea.

Do not switch to another art medium such as chalk, puppets, paper cut-outs or ink sketches, unless Anees asks for it. Test every set of stills twice: beside the reference picture it must clearly be Knitter, and beside the last 9 Shorts it must clearly be a new video.

## The first 35, so you don't repeat them

One drawing kit, white outlined captions low in the middle, a cover made of a frame with a dark fade and two lines in white and yellow, a narrator who reads everything, stories cut from finished episodes, 4 or 5 posted a day. The stories differed and the drawing style was right for the channel. The caption spot, the cover recipe, the narrator-reads-all telling and the pace were too alike. Change those, not the style.

## Steps

Stop for Anees's yes where it says **Stop**. One yes covers one step.

1. **Story.** One small puzzle in one line, something already happening in the first picture, a turn near the middle, an ending worth repeating to a friend. One idea, 20 to 45 seconds, clear to a stranger.
2. **Plan the difference.** Choose format, look, setting, opening, ending, caption style, cover and teller. The guide lists used values and new ones. Fill in `scripts/short-<slug>/plan.csv` and run `python tools/make-short/check_variety.py short-<slug>`. Change the plan until it passes. Do not rename an old choice to pass. **Stop:** story and plan in five lines.
3. **Script.** Natural spoken Malayalam with tone and cues, every fact in a claims table with its source. **Stop:** Anees reads it aloud.
4. **Look.** `python tools/make-short/new_short.py short-<slug>`, then boards in two different treatments, both in the channel style. Look at every picture yourself first. **Stop:** Anees picks.
5. **Voice.** Amal Suresh - Calm, one take per sentence, 1.25x, no tone tags. **Stop:** exact text and exact credits. Never call a paid generation twice.
6. **Film and sound.** Shots and sounds tied to line ids. No music. Draw in the cloud, never on Anees's laptop. Words and faces inside x 70 to 920, y 220 to 1480.
7. **Cover.** This Short's own people or objects, 2 to 5 words or none, one open question. A new composition each time, inside y 240 to 1680, readable at 130 px wide. Put it beside the last 9 covers. If two could swap words unnoticed, draw it again.
8. **Check.** Size, length, captions against the voice, loudness, black frames, safe zone, a still from every shot. You cannot hear audio: say what you did not check. **Stop:** Anees watches with sound.
9. **Post** only when Anees says so. At most one a day and 3 to 5 a week, which is our own limit. No #shorts, Subscribe, Follow or handles in the video.
10. **Record.** Run the check with `--add`. After 7 days note engaged views, viewed against swiped away, average percentage viewed and new subscribers in `videos/short-<slug>/results.md` on the PC, never in the public repo. After ten Shorts, compare and update the guide.

## When Anees asks for many at once

Plan them together and show the plans side by side as one table before drawing. Say plainly that a large batch in one style is the pattern YouTube warns about. Suggest fewer and better ones, spread over weeks.

## Learn

Put every new verdict from Anees, in Anees's own words with the date, into `design/make-a-short.md`. Other agents cannot see this skill.
