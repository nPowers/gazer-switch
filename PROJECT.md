<!-- Identity only, from _registry projects.yaml (nPowers/_registry#6; live entry: `$CODE_ROOT/_registry/projects.yaml`) + this repo (read 2026-11-27 9:14 PM ET). Current state lives in the newest real HuginnLM bag, not here. UNVERIFIED = not confirmed in the repo or registry. -->
# Gazer (gazer-switch)
Windows utility that watches a webcam for a head turn and sends an RS-232 command to a USB KVM switch so keyboard and mouse follow the monitor you look toward. It runs locally, does not record video, and has no cloud account.

## Identity
| Field | Value | Source |
|---|---|---|
| Registry name | `gazer-switch` | projects.yaml |
| Repo | `nPowers/gazer-switch` (public). GitHub default `main`; this PR targets `dev` | GitHub |
| Canonical path | Omitted here because this GitHub repo is public; the path is recorded in the private `_registry`. | projects.yaml |
| HuginnLM domain | `infrastructure` | projects.yaml, AGENTS.md |
| Linear project | UNKNOWN | projects.yaml |

## Stack
64-bit Python 3.12 or 3.13, MediaPipe face landmarks, Windows tray app (`gaze_switch.py`). Settings live in `config.json`, copied from `config.example.json` when missing.

## Branch flow
feature branch -> PR into `dev` -> later promote `dev` to `main` (Neil). Only Gatekeeper merges into `dev` when that rule is in force for the repo; otherwise follow the in-repo merge rule if one exists, and never merge unless the user says so.

## Environments
No staging or production URLs are recorded for this repo in `_registry` `projects.yaml` or in a wrangler/deploy doc checked for this wave. Treat live URLs as TODO unless a file in this repo states them.

Agents never deploy.

## Key paths
- `gaze_switch.py`
- `config.example.json`
- `AGENTS.md`
- `docs/`

## Key docs
`README.md`, `PROJECT.md`, `AGENTS.md`, `docs/STATUS.md`, `docs/changelog/`. No `.env` file. Local config is `config.json`.

## Where state lives
HuginnLM domain `infrastructure`, tag `bag`. Bootstrap: GET the bag by id. If the bag id is missing or unknown, call `recall_recent` with the project's domain and tags `["bag"]`, skip AUTO BAG stubs and any bag marked superseded, and take the newest by `created_at`. Never use `search_memory` to pick a bag. The bag id is not hardcoded here (it goes stale). Linear: UNKNOWN.

## Who works on it
Builder opens PRs into the branch named above; Reviewer reviews when that role is in force; Gatekeeper merges when that rule is documented for the repo; Neil promotes to production. Per-agent assignment is UNVERIFIED unless an in-repo file names it.
