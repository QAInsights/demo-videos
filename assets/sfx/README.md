# Sound effects

Cleared reusable sound effects, UI clicks, whooshes, chimes, and subtle foley clips.

## Conventions
- Prefer CC0, Public Domain, or original synthesized audio; log sources in [LICENSES.md](../../LICENSES.md) and save a matching `.license.md` note with source URL, author, license, and download date.
- Check `shared/audio/v1/` and `shared/motion/public/sfx/` first (`node scripts/find.mjs --kind sound`); they already contain the approved generated sound library.
- Use predictable names: `category_variant_NN.wav` (for example, `whoosh_soft_01.wav` or `ui_success_01.wav`).
- Search and download free SFX with `python3 scripts/media-search.py --source wikimedia --query "whoosh" --limit 5 --download assets/sfx` (or `--source openverse` / `--source archive`) or `python3 scripts/media_sources.py "whoosh" --download assets/sfx`.
- Keep pen/drawing/mechanical SFX subtle and non-distracting beneath voiceovers.
