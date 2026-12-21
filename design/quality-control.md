# Knitter quality control

Status: **standing rule** for every set. Approved by Anees on 21 Dec 2026.
No agent may say a cut "works", "flows naturally" or is "ready" until every step below is done, or the gap is reported.

## Why

Series 04 needed seven cuts. A great hook did not rescue a confusing middle (Cut 1). A clear story with no practical help felt incomplete (Cut 5). A useful guide felt static (Cut 6). None of these problems shows up on a contact sheet or in a meter reading. They show up only when someone watches the whole video as a first-time viewer.

## Who can check what

**AI agents cannot hear audio.** Any report that says something was "heard in the mix" must name the person who heard it. The listening half of QC belongs to Anees, or to another native Malayalam listener he names.

| Check | Who | How |
|---|---|---|
| **Full first-time watch.** 1x speed, script closed, no skipping. Note the timecode of the first moment you feel lost, impatient, unconvinced or moved. Afterwards, repeat the opening promise and the practical steps from memory. | Anees | Headphones and a phone speaker |
| **Speech only.** With the picture off, can you follow who is speaking, when it is, the cause and the consequence? Are names, numbers and code-switches pronounced correctly? Is the voice balanced against the effects? Is the first consonant after a silence clear? Do the quiet questions carry? | Anees | Audio only |
| **Picture only.** Prop continuity against the ledger, eye lines, screen direction, clock and light, adult proportions, emotional changes on faces, label timing and readability | Agent | Frames every 0.5 s across each transition, plus a contact sheet at each cue start + 1 s |
| **Words in the mix.** The final mix says the approved words, in order, with nothing missing or doubled | Agent | Speech-to-text on the final mix, compared line by line with the cue ledger |
| **Technical.** Gaps, black frames, A/V duration and sync, voice about -16 LUFS integrated, true peak at or below -1.5 dBTP, no clipping or pumping, SRT cue timing, Malayalam shaping in captions and labels, thumbnail and end screen at 168 px | Agent | ffprobe, ebur128, frame checks |

## Fix the cause, not the symptom

| Symptom | Fix |
|---|---|
| Lost about when or who | Rewrite or reorder the narration. A label is a last resort. |
| Impatient in the middle | Cut the line, or give a person a purposeful action. Moving the camera is not the fix. |
| The guide feels dull | Show people doing the step, and use the exact words. |
| An emotional line rings false | Review the voice take first. Louder effects are not the fix. |
| Unconvinced by a claim | Check the claims table. Simplify the claim or drop it. |

After a fix, watch the affected transitions again, then review the release cut.

## Review log

Keep one log per episode in `scripts/<ep>/review_log.md`:

| Version and timecode | What was seen or heard, and by whom | Likely first-viewer problem | Fix | Rechecked |
|---|---|---|---|---|

## Honest reporting

- State exactly what was checked, on what device, and what remains unchecked.
- A transcript, a contact sheet or a pile of individual clips is not a full watch.
- Never upgrade a partial review into a full one in a later note.

## Release checks

These are separate from the cut review:

1. The exact final MP4, the approved thumbnail, title, description, chapters taken from the final timing, tags, Malayalam SRT, pinned comment and end-screen plan.
2. Uploading privately, publishing, pinning, replacing and deleting are separate actions. Each one needs Anees's authority.
3. Record the actual URL and visibility after each action.
4. Seven days after release, compare where viewers leave against the promise, the first explanation and the guide. Record what was observed separately from hypotheses.
