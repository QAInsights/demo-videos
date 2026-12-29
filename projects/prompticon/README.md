# Prompticon — Launch Video V4 (`1920×1080` @ 60 fps)

A **50.0-second** (`3,000` frames) luminous Apple-light product launch film for **Prompticon** (`dosa.dev/prompticon`), unified over a bespoke diagonal silk-wave paper backdrop (`public/paper.jpg`) with white light-mode ChatGPT styling, authentic frosted Prompticon UI, subtle felt-piano keystroke SFX, and a bar-aligned 124 BPM soundtrack that bridges seamlessly into the End Card.

## V4 Highlights

- **Bespoke Silk-Wave Paper Backdrop**: `scripts/generate_paper.mjs` renders a luminous `1920×1080` pastel silk-paper backdrop (`public/paper.jpg`) inspired by Feather Wand's `paper.jpg`, unified across every scene.
- **Bright White Light-Mode ChatGPT + White Search/Modal Scrims**: Pure `#ffffff` chat canvas, crisp frosted glass toolbar chips, and airy white frosted blur veils behind `Complete Explain {{topic}}` and `Search replies` (`Alt+P`).
- **Authentic In-Strip Profile Switcher**: Matches `QAInsights/prompticon/content.js`—the `.cqr-profile-btn` (`🌐 ▾`) sits right inside the floating toolbar strip and opens the frosted white profile menu directly upward above the strip (`General → Writer` live preview → `Student`, showing all 12 packs).
- **Bubble-Growing `👍 Yes`**: Replaced the radial progress ring with smooth elastic bubble inflation on the `👍 Yes` pill itself (`scale: 1 → 1.32`) while adjacent chips gently yield.
- **Delicate Felt-Piano Typing Audio**: `scripts/generate_piano_keys.mjs` synthesizes warm A-major-pentatonic felt-piano notes (`piano_key_01..06.wav`, `piano_enter_01.wav`) replacing harsh mechanical typing SFX.
- **Seamless End Card Music Bridge & Rotating Strip**: Bar 20 (`Eadd9` ascending piano + shimmer) resolves smoothly into `Amaj9` right at `44.245s` (`cue.endStart`), paired with a larger continuously rotating bottom strip featuring `👍 Yes`, `👎 No`, `➡️ Continue`, `✨ Customize`, `📝 More detail`, `✂️ Shorter`, `🙏 Thanks`, and `❓ Quiz me`.

## Build & Render V4

```sh
# 1. Stage shared fonts (once from repo root)
python3 ../../shared/motion/scripts/fonts.py

# 2. Install deps & official Remotion skills
npm install
npm run skills:install

# 3. Generate silk paper backdrop, felt-piano SFX & bar-aligned 124 BPM soundtrack
node scripts/generate_paper.mjs
node scripts/generate_piano_keys.mjs
node scripts/generate_music.mjs

# 4. Lint, bundle, render 1080p60 & master to -14 LUFS / < -1.0 dBTP
npm run lint
npx remotion bundle src/index.tsx --out-dir=out/bundle
npx remotion render out/bundle Prompticon out/Prompticon-Launch-V4-raw.mp4 --codec=h264 --crf=17
PATH="$PWD/node_modules/@remotion/compositor-linux-x64-gnu:$PATH" python3 scripts/master.py out/Prompticon-Launch-V4-raw.mp4 out/Prompticon-Launch-V4.mp4
```
