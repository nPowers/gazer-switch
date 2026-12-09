---
Agent: Grok Bot (Saga via executor)
Branch: chore/agent-rule-fixes
PR/AGT-id: [AGT-477](https://linear.app/heywrench/issue/AGT-477) + [PR #6](https://github.com/nPowers/gazer-switch/pull/6)
Date (ET): 2026-12-08 21:39 ET
Public: false
---

# Agent-rule fixes

Neil approved these fleet-wide on 2026-12-08 at 9:26 PM ET after a Claude CLI run on stuff.repair (PR #55) missed the root `CLAUDE.md`, skipped the PROJECT LOAD SUMMARY, saved LF files as CRLF and followed a stale CT footer rule. Docs and agent tooling only; no app code changes.

- Added a small root `CLAUDE.md` that points at `AGENTS.md` and carries the load-summary rule.
- `AGENTS.md`: PROJECT LOAD SUMMARY rule at the top, stale `_registry @ 14240e1` pointer replaced, footer set to ET.
- Added `.claude/settings.json` (new file) with a Claude Code SessionStart hook that runs the committed read-only `.claude/hooks/agent-load-context.mjs` (command: `node .claude/hooks/agent-load-context.mjs`).
- Added `.gitattributes` with `* text=auto eol=lf` (plus `*.bat`/`*.cmd eol=crlf`, because a CRLF `.bat` is already committed).
- `PROJECT.md`: removed the stale `_registry @ 14240e1` pointer; it now points at the live `$CODE_ROOT/_registry/projects.yaml` entry.
- `docs/STATUS.md`: removed the stale `_registry @ 14240e1` pointer.
- `git add --renormalize .` changed 1 more file(s) to LF: start_minimized.bat

Last updated by: Grok Bot (Saga) | chore/agent-rule-fixes | 2026-12-08 21:46 ET | [AGT-477](https://linear.app/heywrench/issue/AGT-477)
