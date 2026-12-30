# Agentic Calendar 2027 — Launch Film

A 50.0 s (`3000` frames @ `60 fps`, `1920×1080`) Remotion launch film for [Agentic Calendar 2027](https://ai.dosa.dev/calendar/2027).

## Compositions

- `AgenticCalendarFilm` — Full 50.0 s animated launch film with 124 BPM soundtrack + SFX
- `AgenticCalendarStills` — 9 representative `1920×1080` storyboard stills (frames `0..8`)

## Setup

```sh
npm ci
mkdir -p public/fonts public/sfx
cp ../feather-wand/public/fonts/{Bricolage500,Bricolage600,Bricolage700,Bricolage800,Inter,Geist400,Geist500,Geist600,Geist700,IBMPlexMono}.ttf public/fonts/
for f in piano_key_01.wav piano_key_02.wav piano_key_03.wav piano_key_04.wav piano_key_05.wav piano_key_06.wav piano_enter_01.wav paper_feed_01.wav theme_swatches_01.wav plot_points_01.wav ui_pop_01.wav ui_slide_01.wav ui_peek_01.wav ui_toggle_01.wav mouse_crisp_01.wav whoosh_wide_01.wav whoosh_short_01.wav whoosh_soft_01.wav impact_hit_01.wav magic_shimmer_01.wav success_chime_01.wav brand_signature_01.wav build_suction_01.wav; do
  cp "../../shared/motion/public/sfx/$f" "public/sfx/$f"
done
```

## Build Music & Render

```sh
node scripts/generate_music.mjs

# Render lossless-PNG-frame HQ H.264 master
npx remotion render src/index.tsx AgenticCalendarFilm out/raw-hq.mp4 \
  --image-format=png --codec=h264 --x264-preset=slow --crf=12 --pixel-format=yuv420p

# Master audio to -14 LUFS / < -1 dBTP (uses Remotion's bundled ffmpeg if system ffmpeg is absent)
PATH="$PWD/node_modules/@remotion/compositor-linux-x64-gnu:$PATH" \
  python3 ../../shared/motion/scripts/master.py out/raw-hq.mp4 out/agentic-calendar-2027-hq.mp4

# Optional < 20 MB inline web copy
PATH="$PWD/node_modules/@remotion/compositor-linux-x64-gnu:$PATH" \
  ffmpeg -y -i out/agentic-calendar-2027-hq.mp4 \
  -c:v libx264 -preset slow -crf 15.5 -pix_fmt yuv420p -c:a copy -movflags +faststart \
  out/agentic-calendar-2027-web.mp4
```

## Lint

```sh
npm run lint
```
