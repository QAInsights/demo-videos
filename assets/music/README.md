# Music

Cleared reusable background music tracks, beds, and loops used across edits.

## Conventions
- Keep only media with a license that allows video use (prefer CC0, Public Domain, or CC-BY; log attribution in [LICENSES.md](../../LICENSES.md) and save a matching `.license.md` note with source URL, author, license, and download date).
- Use 48 kHz stereo WAV or high-bitrate source audio when available.
- Prefer original generated tracks in `shared/audio/v2/` and `shared/motion/public/` when they fit the edit.
- Search for new tracks with `python3 scripts/media-search.py --source openverse --query "ambient background" --limit 5` (or `--source archive` / `--source wikimedia`; defaults to `--license cc0,pdm,by`) or `python3 scripts/media_sources.py "ambient background" --download assets/music`.
