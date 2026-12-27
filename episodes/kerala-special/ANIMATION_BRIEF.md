You are taking over the character animation of the Kerala Special (Shajir Talks, "നാട്ടുകാർ എന്ത് വിചാരിക്കും?"). Anees prefers how you draw and build the components, so from now on you own the picture and Claude only renders. Claude will not edit your animation files.

THE JOB
Turn the 52 still pictures of StoryStrip_v8 into a properly ANIMATED video. The last cut (KeralaSpecialV8) was rejected because nothing moved: each line held one frozen picture. That was a gap in the earlier prompt, not your mistake. This time the animation is the task.

READ FIRST
- AGENTS.md
- design/story-and-craft.md
- design/quality-control.md
- design/production-gotchas.md
- episodes/kerala-special/production/cues_timed.tsv (the real voice timing for every line)

FILES
Everything is already in this folder, episodes/kerala-special/remotion-src/: src/rig.js, src/acting_hook.js, src/hook_v9.jsx, preview.html and public/kerala-special_voice_master.flac. You do not need git. Keep the .flac out of git.

THE OLD NOTE IS WRONG
In _agents/chatgpt/NOTES.md, the "Ready for Claude: Kerala special v8 render" entry is out of date. KeralaSpecialV8 was rendered on 22 December and Anees rejected it because nothing moves. Remove that entry and the v8 "ready" line near the top first. Do not ask for a v8 render again.

WHAT ALREADY EXISTS (Claude's first try at the hook, h_01 to h_05)
- src/rig.js: finds the parts inside your v8 SVGs and moves them: heads, eyes, blinks, brows, mouths, arms, cup, book, page turn, the watching crowd, sea, palms, steam, camera.
- src/acting_hook.js: the acting for the five hook shots, timed to the spoken words.
- src/hook_v9.jsx: the Remotion composition KeralaSpecialHookV9.
- preview.html: plays the acting with the voice in a normal browser, with no rendering. It needs no npm install.
Use it, improve it or replace it. It is a starting point, not a standard you must match. If you redraw or rebuild a component so that it moves better, do that, as long as the approved look stays the same.

HOW TO PREVIEW WITHOUT RENDERING
From episodes/kerala-special/remotion-src run:  py -m http.server 8080
Then open http://localhost:8080/preview.html?shot=h_04 (any shot id works). Shots without acting show "not animated yet". Look at every shot in motion before you call it done. Stop the server when you finish.

WHAT GOOD ANIMATION MEANS HERE
1. Every shot has a purposeful action by a person that fits that exact line: a look, a turn, a hand, a sip, a phone put down, a page turned, a step back.
2. Expressions change when the meaning changes, on the word. Use the start and end times in cues_timed.tsv. Hold a reaction while the feeling lands.
3. People blink, breathe and shift their weight at different times. Never move everyone in sync.
4. Limbs stay joined. Hands stay on the cup, book or phone they hold. Nothing slides, stretches or pops.
5. The watching crowd is the main visual idea. It arrives, presses closer, turns out to be us, and shrinks as the story goes on. Its movement must follow that.
6. The guide (w_01 to w_14) is acted out by people doing each step. No static lists.
7. Data shots (d_01 to d_14) build up as the numbers are spoken. The people in them react.
8. Sea, palms and steam are only quiet background life. They do not count as the animation of a shot.
9. Move the camera only when a line gives a reason. No constant zooming or drifting.
10. Cuts and moves between scenes should carry the story on, not just swap pictures.

DO NOT CHANGE
- The script, the voice, the line order or the timings. No re-voicing. Spend no ElevenLabs credits.
- startFrame of each shot. The film is 13,572 frames at 30 fps, 1920x1080. s_01 starts at frame 1122.
- The approved look, colours and characters.
- No music. The voice is the only audio.
- No face, photo, likeness or clip of Shajir or Prithviraj.
- No Gemini or other image generator. Draw in code.
- No badges, chapter slides or thank-you slides. Malayalam text in Noto Sans Malayalam 900, never squeezed.
- Do not render on this laptop, not even stills, and do not run npm install. Do not upload anything.

ORDER OF WORK
Step 1: Animate only the hook, h_01 to h_05 (frames 0 to 1121). Then STOP. Tell Anees how to open the preview and wait for his OK.
Step 2: After his OK, do the rest one chapter at a time: s, m, d, w, e.
Step 3: Make one composition for the whole film, id KeralaSpecialV10, in src/film_v10.jsx. Every pose must be calculated from the frame number only (no CSS animations, timers, Math.random or state carried between frames), because the cloud renders frames out of order.

BEFORE YOU HAND OVER
- All 52 shots have acting. None shows "not animated yet" in the preview.
- check_cues.py still passes.
- Watch it once from start to end in the preview with the voice on, as a first-time viewer. Fix anything that feels frozen, and any broken arm, hand or face.
- In _agents/chatgpt/NOTES.md, under "Ready for Claude", write: the composition id, the entry file, the list of files you changed, and any shot you are unsure about. If Git blocks your commit, say so there and Claude will sync the files.

Start with Step 1. In your first reply, list the main action you plan for each of the five hook shots in one line each, then build them.
