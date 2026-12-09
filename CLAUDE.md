# CLAUDE.md: gazer-switch

DOMAIN: infrastructure

## Before any edit: PROJECT LOAD SUMMARY

Before any edit, print a PROJECT LOAD SUMMARY: registry key, repo, local path, branch flow, staging/prod, docs read (including this file), and the changelog standard.

- Claude Code prints this repo's `_registry` entry at session start: the SessionStart hook in `.claude/settings.json` runs `.claude/hooks/agent-load-context.mjs` (read-only, reads `$CODE_ROOT/_registry/projects.yaml`). Other tools can run `node .claude/hooks/agent-load-context.mjs` by hand.
- The root `CLAUDE.md` and `AGENTS.md` are the rules files. If a file under `docs/` disagrees with them, the root files win.
- Changelog standard: one dated file per change, `docs/changelog/YYYY-MM-DD-<slug>.md`, with `Agent:`, `Branch:`, `PR/AGT-id:`, `Date (ET):` and `Public:`. Footers: `Last updated by: <agent> | <branch> | YYYY-MM-DD HH:MM ET | <PR or AGT-id>`. Times are Eastern (ET), not CT.

Read [`AGENTS.md`](AGENTS.md) first. It is the source of truth for this repo; this file only adds the load-summary rule above.

Last updated by: Grok Bot (Saga) | chore/agent-rule-fixes | 2026-12-08 21:39 ET | [AGT-477](https://linear.app/heywrench/issue/AGT-477)
