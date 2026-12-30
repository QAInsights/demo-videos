# Projects

Individual video projects live here, one self-contained folder per product or video (`projects/<name>/`).

## Existing Projects
Each existing folder (`achu`, `agentic-calendar-2027`, `feather-wand`, `prompticon`, `qainsights`, `quicklinks`, `rob-the-bots`) owns its source, brief, assets, dependencies, and rendering instructions.

## Starting a New Project
1. Create `projects/<name>/` (lowercase letters, digits, and hyphens).
2. Copy [`../BRIEF.md`](../BRIEF.md) into it and add your story, voiceover audio, and references.
3. Build with Remotion (matching existing `projects/`), HyperFrames (HTML -> MP4), or Lemo-Opuscar (`~/lemo-opuscar` styles).
4. Export final renders into `projects/<name>/out/` (gitignored) and copy final deliverables to `exports/` if sharing directly.
