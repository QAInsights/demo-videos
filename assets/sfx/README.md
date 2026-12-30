# Sound Effects (SFX)

Short foley clips, transitions, UI clicks, whooshes, chimes, and ambient effects.

## Conventions
- Prefer CC0, Public Domain, or original synthesized audio; log sources in [LICENSES.md](../../LICENSES.md).
- Existing curated SFX already live in `shared/audio/v1/` and `shared/motion/public/sfx/` — search them first with `node scripts/find.mjs --kind sound`.
- Name new files descriptively: `category_variant_NN.wav` (for example, `whoosh_soft_01.wav`).
- To search and download free SFX: `python3 scripts/media-search.py --source wikimedia --query "whoosh" --limit 5 --download assets/sfx`.
- Keep pen/drawing/mechanical SFX subtle and non-distracting beneath voiceovers.
