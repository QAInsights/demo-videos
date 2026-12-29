# Prompticon — Launch Video V3 (`1920×1080` @ 60 fps)

A **50.0-second** (`3,000` frames) Apple-grade product launch film for **Prompticon** (`dosa.dev/prompticon`), built on a single unified seconds-based timeline (`src/timeline.json`) and one continuous dark-mode ChatGPT workspace (`src/WorkspaceStage.tsx`). Every camera zoom, viewport shift, pointer flight, chat scroll, and audio cue derives from the same `cue.*` timestamps—eliminating out-of-sync zooms, clipped text, and jarring cut cards while telling one uninterrupted **5-Day Japan Trip** story.

## Highlights

- **Authentic Prompticon UI**: Dark-mode ChatGPT canvas (`#141518`) with frosted dark glass toolbar chips (`#202227`), paired with faithful pure-white Prompticon extension popup (`SELECT PROFILE` across 12 curated packs), `Complete Explain {{topic}}` modal, and `Search replies` (`Alt+P`) command palette.
- **Synchronized Viewport-Shift Zooms**: During every close-up beat, the browser viewport smoothly shifts right (`left: 220 → 740`) and zooms (`1.18×–1.36×`) as the studio arrow pointer glides onto the exact target pixel center, opening a clean left studio margin for stacked Apple typography with zero UI overlap.
- **Medium-Paced AI Provider SVG Marquee**: Opposing dual-row showcase of 12 crisp AI platform SVGs (`ChatGPT`, `Claude`, `Gemini`, `Grok`, `DeepSeek`, `Perplexity`, `Meta AI`, `GitHub Copilot`, `OpenRouter`, `Mistral`, `Cursor`, `NotebookLM`) over deep studio obsidian with a frosted `100% Client-Side.` privacy bar.
- **Chrome + Firefox End Card**: Luminous pearl studio lockup with side-by-side **Add to Chrome** & **Add to Firefox** pill CTAs and `dosa.dev/prompticon`.
- **Silky 124 BPM Apple-Event Soundtrack**: Custom deterministic Node.js DSP track (`scripts/generate_music.mjs`) featuring warm Rhodes chords, kalimba plucks, rounded sub-bass, and stereo air—paired with frame-exact UI foley mastered to `-14 LUFS / < -1.0 dBTP`.

## Prerequisites

- Node.js 22+ (tested on Node 22 / recommended Node 24)
- Python 3.12+
- FFmpeg (uses Remotion's bundled FFmpeg inside `node_modules/@remotion/compositor-linux-x64-gnu/`)

## Build & Render V3

```sh
# 1. Stage shared fonts (once from repo root)
python3 ../../shared/motion/scripts/fonts.py

# 2. Install deps & official Remotion skills
npm install
npm run skills:install

# 3. Synthesize the 124 BPM Apple-event soundtrack
node scripts/generate_music.mjs

# 4. Lint, bundle, render 1080p60 & master to -14 LUFS / < -1.0 dBTP
npm run lint
npx remotion bundle src/index.tsx --out-dir=out/bundle
npx remotion render out/bundle Prompticon out/Prompticon-Launch-V3-raw.mp4 --codec=h264 --crf=17
PATH="$PWD/node_modules/@remotion/compositor-linux-x64-gnu:$PATH" python3 scripts/master.py out/Prompticon-Launch-V3-raw.mp4 out/Prompticon-Launch-V3.mp4
```

## V3 Timeline (`50.0s` / `3,000` frames @ 60 fps)

| Time | Act / Beat | Motion & Story Beat |
| --- | --- | --- |
| `0:00.0–0:03.6` | Cold Open | Pearl studio, 4 spaced repeated-reply pills, dark composer typing `"Continue"` |
| `0:03.4–0:06.4` | Title Reveal | Velvet obsidian bloom, Prompticon squircle, pure-white wordmark with emerald sheen |
| `0:06.1–0:12.6` | One-Click Reply | Wide Tokyo Days 1–2 → synchronized zoom `1.32×` onto `➡️ Continue` → zoom out to Kyoto/Osaka Days 3–5 |
| `0:12.6–0:18.6` | Long-Press 450 ms | Synchronized zoom `1.34×` onto `👍 Yes` → 450 ms emerald ring & white popover → zoom out to Hakone tips |
| `0:18.6–0:24.3` | 12 Curated Profiles | Click extension icon → authentic white popup (`General → Writer → Student`, 12 packs) → live toolbar morph |
| `0:24.3–0:30.3` | Template Variables | Click `📖 Explain {{topic}}` → crisp white modal over blurred chat types `Japan Rail Pass` & `first-time travelers` |
| `0:30.3–0:35.1` | `Alt + P` Palette | Tactile `Alt + P` keycaps in left studio → white `Search replies` modal filters `"quiz"` → launches Shibuya trivia |
| `0:35.1–0:39.2` | Smart Detection | Toolbar morphs to `A B C D` → synchronized zoom `1.32×` onto `B` → click → zoom out to Shibuya confirmation |
| `0:38.9–0:44.6` | AI Chats & Privacy | Velvet obsidian, opposing medium-paced dual-row 12 AI SVG logo marquee + frosted `100% Client-Side.` bar |
| `0:44.3–0:50.0` | End Card | Pearl studio, logo lockup, side-by-side **Add to Chrome** & **Add to Firefox**, `dosa.dev/prompticon` |
