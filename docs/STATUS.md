# Status

> Updated at the end of every session (project standard, section 7). Newest first.

## Current
- **Phase:** Phase 8 docs wave, 2026-11-27. This PR adds or updates project identity docs for registry project `gazer-switch`.
- **Next step:** After merge, add this project to the Claude Desktop and Codex desktop apps if it is missing, then delete the first-run block in a small PR into `dev` titled `chore: remove first-run UI setup block`.
- **Open PRs:** this Phase 8 docs PR into `dev` (branch `docs/phase8-docs-wave-2026-11-27`).
- **Blockers / needs the user:** none for this docs change.

## Memory IDs / project bag
- HuginnLM domain `infrastructure`, tag `bag`. Bootstrap: GET the bag by id. If the id is missing or unknown, call `recall_recent` with the project's domain and tags `["bag"]`, skip AUTO BAG stubs and any bag marked superseded, and take the newest by `created_at`. Never use `search_memory` to pick a bag. The bag id is not hardcoded here (it goes stale).

## Decisions
| Date | Decision | Why |
|---|---|---|
| 2026-11-27 | Registered repos get `PROJECT.md`, an `AGENTS.md` registry pointer, and `docs/STATUS.md` per the project standard. | Neil, Phase 8 (approved 2026-11-27 2:55 PM ET; Wave 2 started 9:05 PM ET). |

## Session log
### 2026-11-27 — Phase 8 docs wave
- **Changed:** Added or updated `PROJECT.md` from `_registry` `projects.yaml` plus this repo. Added a registry pointer and first-run UI block to `AGENTS.md`. Added `docs/STATUS.md`. No `.env` file. Local config is `config.json`.
- **Next:** first-run UI setup, then remove the first-run block.
