# Prompticon — Launch Video V5 (`1920×1080` @ 60 fps)

A **50.0-second** (`3,000` frames) luminous Apple-light launch film for **Prompticon** (`dosa.dev/prompticon`) built on the **A + B + C Hybrid** centered layout: single vertical eye-flow axis (zero left↔right ping-pong), multi-weight **`Geist` (400/500/600/700)** rich markdown typography, **`Bricolage 700`** headlines, **`IBMPlexMono`** badges/URLs, 1.7px Lucide SVG icons (`src/Icons.tsx`), felt-piano keystroke SFX, silk-wave `paper.jpg`, and a bar-aligned 124 BPM soundtrack that bridges seamlessly into the End Card.

## Prerequisites & Font Staging

```sh
# 1. Stage shared studio fonts (once from repo root)
python3 ../../shared/motion/scripts/fonts.py

# 2. Stage multi-weight Geist, Bricolage & IBMPlexMono into gitignored public/fonts/
cp ../feather-wand/public/fonts/{Geist400.ttf,Geist500.ttf,Geist600.ttf,Geist700.ttf,Bricolage700.ttf,IBMPlexMono.ttf} public/fonts/

# 3. Install deps & official Remotion skills
npm install
npm run skills:install

# 4. Generate silk paper backdrop, felt-piano SFX & bar-aligned 124 BPM soundtrack
node scripts/generate_paper.mjs
node scripts/generate_piano_keys.mjs
node scripts/generate_music.mjs

# 5. Lint, bundle, render 1080p60 & master to -14 LUFS / < -1.0 dBTP
npm run lint
npx remotion bundle src/index.tsx --out-dir=out/bundle
npx remotion render out/bundle Prompticon out/Prompticon-Launch-V5-raw.mp4 --codec=h264 --crf=17
PATH="$PWD/node_modules/@remotion/compositor-linux-x64-gnu:$PATH" python3 scripts/master.py out/Prompticon-Launch-V5-raw.mp4 out/Prompticon-Launch-V5.mp4
```

## V5 Highlights

- **A + B + C Hybrid Centered Framing**: Eliminated the side-headline ping-pong completely. Centered `Bricolage 700` headlines (`Concept A`), Dynamic-Island frosted step pills with subtle 3D depth (`Concept B` for Profiles & Smart Detection), and inline contextual `Alt + P` keycaps right above the white Search modal (`Concept C`).
- **Upgraded Demo App Typography**: Multi-weight `Geist` (`400/500/600/700`), rich markdown hierarchy (**Days 1–2 · Tokyo**, **Days 3–5 · Kyoto & Osaka**, **Japan Rail Pass Guide**), slim sidebar (`NK` / `NaveenKumar`), zero `ChatGPT 5` header label, and crisp 1.7px Lucide SVG icons replacing Unicode glyphs.
- **Preserved Favorites**: Silk-wave `public/paper.jpg`, white light-mode UI & white frosted modal/search scrims, bubble-growing `👍 Yes` (no circle ring), in-strip `.cqr-profile-btn` switcher, felt-piano typing SFX, seamless `44.245s` music bridge, dual-row 12 AI SVG marquee, Chrome + Firefox CTAs, and larger rotating bottom strip with `Customize`.
