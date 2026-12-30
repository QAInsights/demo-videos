Read and follow [AGENTS.md](AGENTS.md).

@AGENTS.md

## AI Video Editing Workspace

This repository serves as both the **Product Video Studio** (shared Remotion kit + product demos) and the **AI Video Editing Workspace** (Remotion, HyperFrames, and Lemo-Opuscar).

### Directory Map

| Folder | Purpose |
| --- | --- |
| `raw-videos/` | Unprocessed source clips, screen captures, and raw downloads (contents gitignored) |
| `references/` | Screenshots, docs, data, scripts, and transcripts used for accuracy |
| `inspirations/` | Style notes, pacing references, and chosen film styles |
| `brand-kit/` | Logos, palettes, typography rules, and channel lockups |
| `assets/music/` | Reusable background tracks and musical beds |
| `assets/sfx/` | Reusable sound effects and subtle foley |
| `assets/images/` | Illustrations, textures, backgrounds, and overlays |
| `assets/fonts/` | Openly licensed font files (SIL OFL / Apache 2.0) |
| `skills/` | Installed agent skills (`skills/lemo-opuscar/` for 99 code-rendered film styles) |
| `projects/` | One self-contained folder per video project (including existing product demos) |
| `exports/` | Final rendered MP4s, audio masters, thumbnails, and captions (contents gitignored) |
| `shared/` | Existing shared Remotion motion kit (`shared/motion/`) and audio packs (`shared/audio/`) |
| `scripts/` | Repo utilities: `find.mjs`, `generate.mjs`, `validate.mjs`, and `media-search.py` |

### Installed VM Toolchain

- **FFmpeg & FFprobe 8.1** (static build in `~/.local/opt/ffmpeg`, symlinked into `/opt/pipx/bin/`) — video/audio processing and mastering.
- **yt-dlp** (`/opt/pipx/bin/yt-dlp`) — media downloading for reference footage.
- **Whisper** (`openai-whisper` and `faster-whisper`, CPU-only PyTorch venv in `~/.local/opt/whisper-venv`, `whisper` symlinked into `/opt/pipx/bin/`) — transcripts and `.srt`/`.vtt` captions.
- **Remotion** (`shared/motion/`, React + TypeScript frame-accurate video kit with `npm run dev`, `npm run lint`, `npm run render`).
- **HyperFrames** (global CLI `hyperframes` via npm) — HTML/CSS/JS to deterministic MP4 rendering.
- **Media Search** (`python3 scripts/media-search.py`) — searches openly licensed SFX, music, and images via Openverse (anonymous or OAuth via `OPENVERSE_CLIENT_ID`/`OPENVERSE_CLIENT_SECRET`), Wikimedia Commons (no key), Internet Archive (no key), and optional Freesound (`FREESOUND_API_KEY`).
- **Lemo-Opuscar** (skill in `skills/lemo-opuscar/`, shared 99-style library cloned at `~/lemo-opuscar`) — update with `sh skills/lemo-opuscar/scripts/setup.sh && sh skills/lemo-opuscar/scripts/setup.sh deps`.

### Default Editing Preferences

- **Resolution & Frame Rate**: 1920 × 1080 (1080p) at **60 FPS** for YouTube explainers and product demos (unless a specific style overrides it).
- **Audio & Mastering**: 48 kHz stereo, mastered to **-14 LUFS** integrated with true peak **< -1 dBTP**. Keep pen-drawing, typing, and mechanical SFX subtle so they never distract from narration.
- **Pacing & Clarity**: Follow one clear story arc from problem to payoff. Give actions and results time to breathe and remain understandable even on mute.
- **Licensing & Cleanliness**: Check `node scripts/find.mjs <query>` and [CATALOG.md](CATALOG.md) before creating/downloading assets. Log third-party licenses in [LICENSES.md](LICENSES.md). No Apple sounds, artwork, or proprietary fonts.

### Create a Video Workflow

1. **Create the story** (plain-text narration without timestamps or image cues):
   - Prompt template:
     > I would like to create a [2 minute] video about the topic [topic]. Create an interesting story about the topic. Don't add timestamps or images, etc. Write it in plain text.
2. **Generate voiceover audio**:
   - In Google AI Studio (`https://aistudio.google.com/` → Playground), select **Audio → Gemini Flash TTS**, paste the story into a new dialog, choose your voice in **Speaker settings**, preview, click **Run**, and download the audio file into `projects/<name>/` or `raw-videos/`.
   - Optionally generate captions/timestamps locally: `whisper <audio> --model base --output_format srt --output_dir references/`.
3. **Generate & render the video**:
   - Pick a style from `https://lemomo-ai.github.io/lemo-opuscar/` (e.g., `stick-explainer` for the Stick-figure Explainer style).
   - Run the render in `projects/<name>/` using Lemo-Opuscar (or Remotion / HyperFrames) at **60 FPS, 1080p**, keeping pen-drawing SFX at minimum so narration stays crisp.
   - Verify encoded MP4 picture & audio (`ffprobe` + loudness check), then place the final deliverable in `exports/`.

