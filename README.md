# knitter-videos

Code, scripts, plans and design docs for **Knitter** (youtube.com/@knitterchannel): Malayalam 2D animated explainers
on psychology, behaviour and relationships. Owner: Anees.

**AI agents: read [AGENTS.md](AGENTS.md) first, then [design/make-a-video.md](design/make-a-video.md) to make a video.** Task board: [TASKS.md](TASKS.md).
Working copy: `C:\Users\anees\Desktop\Youtube project\` on Anees's PC, shared by all agents on `main`; isolation is by set folder.

| Folder | What's in it |
|---|---|
| `plans/` | Playlist plans: General top-30, Series 30-episode, Kerala society explained, Mind Toolkit |
| `scripts/<ep>/` | Malayalam narration (.tsv), script.md with claims table, screenplay, design notes, style-frame .tsx |
| `episodes/<ep>/` | Newer episodes: `art/` (JavaScript that draws SVG) and `sfx.py`. Older ones: Remotion project source (`remotion-src/`), assembly/mix scripts, timings, `upload/` (kit, .srt, thumbnail .tsx) |
| `design/` | Start-to-finish guide, brand, style profile, G03/G06 video pattern, thumbnail playbook, narration patterns, channel icon/banner code |
| `skills/` | Claude skill texts used to write scripts and produce videos |
| `style-references/` | Malayalam script style models |
| `tools/` | `make-video/` (voice takes, cloud drawing), `voice-cues/`, shared silhouette-video kit, Remotion Lambda render kit, delivery analysis |
| `_agents/` | Scratch areas for Antigravity and ChatGPT |

## Not in this repo (by design)
Video finals, voice clips, SFX, music, rendered frames and thumbnails (media lives in the PC folder's `videos/` and Claude's cloud
folder), `node_modules`, API keys, English reference transcripts, the Duet research packs (reference only).

## Notes
- Remotion versions are pinned per episode in `package.json`. Some episodes lack `package-lock.json`
  (general-05/06, series-03, mind-01, shorts, series-02-redo): reuse the lock from general-03/04, kerala-01 or series-01-redo.
- `episodes/series-0{1,2}-redo/remotion-src/src-extracted/` were unpacked from the original `src.tgz` backups.
- Renders run in the cloud only. Never render on Anees's laptop.
