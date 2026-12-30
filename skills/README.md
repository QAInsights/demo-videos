# Skills

Reusable AI agent skills installed for video direction, styling, and production.

## Installed Skills
- [`lemo-opuscar/`](lemo-opuscar/SKILL.md) — Lemo-Opuscar film-style toolbox (99 code-rendered film styles, including `stick-explainer` / Stick-figure Explainer). The shared style library clone lives on the VM at `~/lemo-opuscar` (not committed to this repo).

## Installing & Updating Lemo-Opuscar on This VM
```sh
# Pull/update the library in ~/lemo-opuscar and check dependencies
sh skills/lemo-opuscar/scripts/setup.sh

# Install or update core packages (Node deps, Python .venv, Playwright chromium-headless-shell)
sh skills/lemo-opuscar/scripts/setup.sh deps

# Optional tiers (only when needed for a film):
sh skills/lemo-opuscar/scripts/setup.sh deps voice
sh skills/lemo-opuscar/scripts/setup.sh deps music
```
(When using Claude Code CLI/Desktop locally instead of this VM, install/update via `claude plugin marketplace add lemomo-ai/lemo-opuscar`, `claude plugin install lemo-opuscar@lemolab`, and `claude plugin marketplace update lemolab && claude plugin update lemo-opuscar@lemolab`.)
