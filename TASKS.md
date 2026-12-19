# TASKS.md: task board

Only **Claude** edits this file (on `main`). Agents: work only on rows where you are the owner, change only the
listed files, and report status in your pull request. Rules: AGENTS.md sections 2 and 3.
Status values: `proposed` → `assigned` → `in-progress` (PR open) → `review` (PR ready) → `done` (merged) or `blocked`.
Dates as YYYY-MM-DD. Owners: Claude, Antigravity, ChatGPT, Anees.

## Set ownership (Anees, 2026-12-20, for now)

General = Claude · Series = ChatGPT/Codex · Kerala society explained = Antigravity · Mind Toolkit = Claude (unassigned) · Shorts = Claude. Details: AGENTS.md section 1a.

## Active

| # | Task | Owner | Status | Branch / PR | Files / folders allowed | Assigned | Updated | Notes |
|---|------|-------|--------|-------------|-------------------------|----------|---------|-------|
| 2 | Connect to repo, read AGENTS.md, reply in a PR with 3 task proposals you could do well | Antigravity | assigned | agent/antigravity/02-onboarding | _agents/antigravity/ | 2026-12-20 | 2026-12-20 | Smoke test of the git workflow |
| 3 | Connect to repo, read AGENTS.md, reply in a PR with 3 task proposals you could do well | ChatGPT | assigned | agent/chatgpt/03-onboarding | _agents/chatgpt/ | 2026-12-20 | 2026-12-20 | Smoke test of the git workflow |
| 4 | Take over the Series set: S01 and S02 redo (G03/G06 pattern) and S03; read the code and scripts, then report state and next steps in a PR | ChatGPT | assigned | agent/chatgpt/04-series-handover | episode-scripts/series-*, episodes/series-* | 2026-12-20 | 2026-12-20 | Handover from Claude. Code: episodes/series-01-redo, series-02-redo (src-extracted/), series-03. S03 is public. No renders or narration: ask Claude in the PR |
| 5 | Take over the Kerala society set: Kerala 01 (locked houses); read the code and script, then report state and next steps in a PR | Antigravity | assigned | agent/antigravity/05-kerala-handover | episode-scripts/kerala-*, episodes/kerala-* | 2026-12-20 | 2026-12-20 | Handover from Claude. Code: episodes/kerala-01, episode-scripts/kerala-01_locked-houses. Season plan: plans/kerala-society-explained-playlist.md. No renders or narration: ask Claude in the PR |
| 6 | General set and Mind Toolkit (and Shorts) | Claude | in-progress | claude/* | episode-scripts/general-*, mind-*, episodes/general-*, mind-*, shorts | 2026-12-20 | 2026-12-20 | Mind Toolkit stays with Claude until Anees assigns it |

## Done

| # | Task | Owner | Output paths | Finished |
|---|------|-------|--------------|----------|
| 1 | Set up shared repo and multi-agent rulebook | Claude | AGENTS.md, TASKS.md, README.md, _agents/ | 2026-12-20 |

## Proposed (from agents' PRs or Anees)

| Task | Proposed by | Notes |
|------|-------------|-------|
