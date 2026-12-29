# Prompticon — Launch Video V2 (`1920×1080` @ 60 fps)

A **50.33-second** (`3,020` frames) high-energy, Apple-keynote launch film for **Prompticon** (`dosa.dev/prompticon`), built with all 14 official Remotion skills installed (`@remotion/transitions`, `spring()`, `interpolate()`, `Easing`), a reusable virtual **Zoom-In / Zoom-Out `<Camera>`**, a general-purpose **5-Day Japan Trip** demo thread, a dedicated **12 Curated Profiles** live switcher scene, dual-row rolling AI provider SVGs, side-by-side **Add to Chrome** & **Add to Firefox** CTAs, and a custom **126 BPM energetic electronic-pop launch track** (`scripts/generate_music.mjs`).

## Prerequisites

- Node.js 22+ (tested on Node 22 / recommended Node 24)
- Python 3.12+
- FFmpeg (uses Remotion's bundled FFmpeg inside `node_modules/@remotion/compositor-linux-x64-gnu/`)

## Build & Render V2

```sh
# 1. Stage shared fonts (once from repo root)
python3 ../../shared/motion/scripts/fonts.py

# 2. Install deps & official Remotion skills
npm install
npm run skills:install

# 3. Synthesize the 126 BPM energetic launch track
node scripts/generate_music.mjs

# 4. Lint, bundle, render 1080p60 & master to -14 LUFS / < -1 dBTP
npm run lint
npx remotion bundle --out-dir=out/bundle
npx remotion render out/bundle Prompticon out/Prompticon-Launch-V2-raw.mp4 --crf=16 --concurrency=4 --image-format=jpeg --jpeg-quality=98 --x264-preset=fast
PATH="$PWD/node_modules/@remotion/compositor-linux-x64-gnu:$PATH" python3 scripts/master.py out/Prompticon-Launch-V2-raw.mp4 out/Prompticon-Launch-V2.mp4
```

## V2 Timeline (`50.33s` / `3,020` frames @ 60 fps)

| Time | Scene | Motion & Story Beat |
| --- | --- | --- |
| `0:00.0–0:03.8` | Cold Open | Obsidian/lime repetitive typing pills + zoom rush into beat drop |
| `0:03.6–0:07.2` | Title Drop | Vibrant lime/cyan **Prompticon** reveal on the 126 BPM drop |
| `0:06.9–0:13.0` | One-Click Reply | Lime punch card → wide Tokyo Days 1–2 → **Zoom IN 1.95×** `➡️ Continue` → **Zoom OUT** Kyoto/Osaka |
| `0:12.7–0:19.0` | Long-Press 450 ms | Dark punch card → **Zoom IN 2.05×** `👍 Yes` hold ring → **Zoom OUT** Hakone tips |
| `0:18.7–0:25.3` | **12 Reply Profiles** | Lime punch card → live morphing `General → Writer → Student → Developer` → **Zoom OUT** all 12 packs |
| `0:25.0–0:31.5` | Template Variables | Dark punch card → **Zoom IN 1.82×** `Explain {{topic}}` → 3D modal types `Japan Rail Pass` & `first-time travelers` |
| `0:31.2–0:36.4` | `Alt + P` Palette | Lime punch card → 3D `Alt + P` keycaps slam → dark-glass palette types `"quiz"` |
| `0:36.1–0:42.2` | Smart Detection | Dark punch card → Shibuya Crossing trivia → **Zoom IN 2.0×** `✦ B` click → **Zoom OUT** confirm |
| `0:41.9–0:46.3` | AI Chats & Privacy | Vibrant dual-row rolling marquee (12 AI provider SVGs) + electric-lime `100% Client-Side.` banner |
| `0:46.0–0:50.3` | End Card | Spring logo lockup, side-by-side **Add to Chrome** & **Add to Firefox**, `dosa.dev/prompticon` |
