# Assets

Reusable stock and media assets shared across video projects.

## Subfolders
- [`music/`](music/README.md) — cleared background tracks, loops, and licensing notes.
- [`sfx/`](sfx/README.md) — sound effects, UI clicks, whooshes, subtle foley, and licensing notes.
- [`images/`](images/README.md) — reusable stills, illustrations, overlays, backgrounds, icons, and textures.
- [`fonts/`](fonts/README.md) — openly licensed font files (`.woff2`, `.ttf`, `.otf`) or download notes with licenses.

## Discovery & Licensing
- Prefer the existing generated libraries in `shared/audio/` and motion components in `shared/motion/` before adding new stock media (`node scripts/find.mjs <query>` or [CATALOG.md](../CATALOG.md)).
- Search external openly licensed audio/images with `python3 scripts/media-search.py` (Openverse, Wikimedia Commons, Internet Archive, and optional Freesound; defaults to `--license cc0,pdm,by`) or `python3 scripts/media_sources.py` (Openverse audio with `.license.md` sidecar notes).
- Record source, license, author, and download date for every third-party file in [LICENSES.md](../LICENSES.md). Never add Apple sounds, artwork, or proprietary fonts.
