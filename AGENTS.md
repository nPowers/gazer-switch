# Guidance for AI agents

DOMAIN: infrastructure


## Registry
This project is `gazer-switch` in [`nPowers/_registry`](https://github.com/nPowers/_registry) (`projects.yaml`, current as of `_registry` @ `14240e1`). Canonical path: omitted here because this GitHub repo is public (it is recorded in the private `_registry`). GitHub: `nPowers/gazer-switch`. Linear: UNKNOWN. Fleet rules: the global `AGENTS.md` in your local code root.

<!-- FIRST-RUN: UI PROJECT SETUP (remove this block once done) -->
## First run: add this project to the Claude and Codex desktop apps
Do this in the desktop apps (UI), not the CLI.
1. Check whether this project is already listed. In **Claude Desktop**, look at the Code tab's folder list. In the **Codex app**, look at the sidebar's project list.
2. If it is missing, add it:
   - Claude Desktop: Code tab, then new session, then choose the folder of your local clone of `nPowers/gazer-switch`.
   - Codex app: Add project / Open the folder of your local clone of `nPowers/gazer-switch`. You can also run `codex app` with that folder path.
   - Use project name `gazer-switch`, GitHub repo `nPowers/gazer-switch`, and these instructions: read `AGENTS.md` in this folder first, and the global `AGENTS.md` in your local code root for the fleet rules.
3. Confirm it shows up in both apps.
4. Delete this whole block (from FIRST-RUN to END FIRST-RUN) in a small PR into `dev` titled `chore: remove first-run UI setup block`. Say which apps you added it to.
<!-- END FIRST-RUN -->

Gazer is a Windows utility that watches a webcam for a head turn and sends a short RS-232 command to a USB KVM switch. It is written for 64-bit Python 3.12 or 3.13.

## Safety

- Do not run the live loop, and do not open a camera or a serial port, during automated verification.
- Never change the serial settings: 115200 8N1, DTR/RTS off, no flow control. Send one raw write only. No retries and no baud sweep.
- Startup must remain preview/disarmed. Arm only after calibration, from the Space key or the tray Resume item.
- Closing the preview hides Gazer to the tray when the icon is available. Quit (menu, Q, or Esc) is what releases the camera and the COM port.
- A second launch focuses the running instance. Relaunch is what stops other Gazer processes and starts fresh. Pause must not send a switch command.
- Never overwrite an existing `config.json`. Copy `config.example.json` only when `config.json` is missing.
- The installer may create a Startup shortcut only after a yes answer. That shortcut still starts disarmed.

## Tests

Run `python -m unittest -v` with fake serial and fake cameras only. Tests must not open a real camera or COM port.

`python gaze_switch.py --check` validates the config and imports. It must not open the camera or the COM port.

## Config and local files

`config.json` holds the user's port, camera, and calibration. It is gitignored. Commit only `config.example.json`.

Do not commit `.venv/`, `__pycache__/`, `logs/`, or log files such as `.tray.log`.

## Documentation

Keep the README hardware affiliate links and the Amazon Associate disclosure line unchanged unless the owner asks you to update them.

Last updated by: Grok Bot (Builder) | docs/phase8-docs-wave-2026-11-27 | 2026-11-27 9:14 PM ET | no AGT case
