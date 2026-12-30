# Exports

Temporary review exports and final rendered videos, audio masters, thumbnails, and captions (`.srt`/`.vtt`) when a project does not use its own ignored `out/` directory.

## Conventions
- Use versioned filenames, for example `feather-wand-vscode-v3-1080p60.mp4`.
- Master final audio to roughly `-14 LUFS` integrated loudness with true peak below `-1 dBTP` (48 kHz stereo).
- Note the source revision and runtime in the handoff message.
- Rendered binaries in this folder are gitignored local working files (only this `README.md` is tracked); share final MP4s separately.
