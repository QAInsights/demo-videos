# Shared motion studio

Keep the workspace folder structure when extracting. Use Node 24 in this directory.

```sh
npm ci
python3 scripts/fonts.py
npm run dev
```

The Python step gets [Cabinet Grotesk ExtraBold](https://www.fontshare.com/fonts/cabinet-grotesk) and [Switzer Regular and Medium](https://www.fontshare.com/fonts/switzer) directly from Fontshare under the [ITF Free Font License](https://www.fontshare.com/licenses). It also gets Commit Mono from its GitHub repository under the OFL. All files land in the gitignored `public/fonts/` and are checked against locked checksums. Shots built on Stage stop with a clear error if they are missing. Keep that directory and local browser bundles private. Without local fonts the gallery and teaser fall back to Funnel Display and Martian Mono.

**TypeCard** shows the locked combination of Cabinet Grotesk ExtraBold for headlines, Switzer Regular for body text, Switzer Medium for the download line and Commit Mono Regular for commands. Export with `npx remotion still TypeCard out/type.png --scale=2` after staging the assets.

**FeatherDrift** is the approved five-second, 1080p60 end card with isolated sound. The feather [drifts and rolls](src/example/drift.ts) until the chime at frame 171 (2.85 s). **FeatherDrift-Production** uses the same picture with music ducked 9.6 dB around the chime. Each composition uses a single stereo mix. To reproduce the approved render with FFmpeg and Python 3, run the following commands. Substitute `FeatherDrift-Production` for the music version.

```sh
npm run render -- FeatherDrift out/card.mp4 --crf=15 --concurrency=4
python3 scripts/master.py out/card.mp4 out/card-master.mp4
```

Choose **Gallery-Wide**, **Gallery-Square** or **Gallery-Tall** for the 30-second component gallery. Each shot lasts three seconds. The [shot list](src/example/Gallery.tsx) pairs the visual components with optional sound cues.

| Start | Example |
| --- | --- |
| 0 s | Kinetic word swap and aurora |
| 3 s | Before and after wipe |
| 6 s | Floating terminal, synchronized typing, output spinner and focus |
| 9 s | Cursor, click, Enter wave and shimmer |
| 12 s | Callout, circle wipe and flow diagram |
| 15 s | Feature grid, whip pan and chapter title |
| 18 s | Command morph, number and gradient sweep |
| 21 s | Zoom and depth pop |
| 24 s | Particle assembly and fade through black |
| 27 s | Cursor reveal and install card |

**Teaser-Wide**, **Teaser-Square** and **Teaser-Tall** show the captioned 15-second story. **HeroLoop** is a silent six-second loop. Source typography and timing are in [design](src/design.tsx) and [tokens](src/tokens/index.ts). Canvas defaults to `cabinet` after setup. Select `funnel`, `expanded` or `schibsted` for the earlier pairings.

**KitDemo** joins catalog assets in one 8.6-second example: HeroTitle, TypedCommand, LightWave and EndCard with sounds. Start from [its source](src/example/KitDemo.tsx) for a new video.

**EndCardStudy** previews the Feather Wand landing in Syne Bold and Manrope Medium. The gallery and teaser fade the music before their end cards. The isolated feather sound follows the descent and lands at frame 79 of the 225-frame study.

## Use with another product

Keep your brief, measurements and logo in `projects/<product>/`. Add a scene in this studio under `src/<product>/` and register it in [the root](src/index.tsx). Import product data as JSON and add a copy step for the product logo in [asset staging](scripts/assets.mjs). Each npm command stages only the files needed by the examples. To use a separate Remotion project, copy the non-example source modules, fonts with licenses and the matching dependencies. Stage the selected sound files under `public/generated/`.

Wrap scenes in Canvas and Safe. Use [brand](src/brand.tsx), [terminal](src/terminal.tsx), [explainers](src/explain.tsx) and [moves](src/moves.tsx) with local Sequence frames. The [effects](src/magic.tsx) gallery demonstrates five options. Pick two or three per finished cut. Particle positions are normalized x and y pairs from an evenly sampled logo mask. The examples use 106 points. TypedCommand plays individual taps by default. Set a stable `seed`, or `sound={false}` to mute it. The teaser uses music and Enter. Pass a narration URL as `voice` to [Music](src/Music.tsx) and set `dips` to the spoken frame ranges, for example `[[60,145]]`. Omitting ranges ducks the full narration cut.

## Update real output

The example replays an asciinema v2 recording of a local summary of [360 measured requests](../../projects/feather-wand/src/motion-studies/timings.json). The report paces its three printed lines. The original run had 360 HTTP successes and 120 Add to cart samples over 200 ms. The timings array contains durations only. Recheck labels and success counts against the JTL when changing runs.

From `scripts/`, use asciinema 2.4 and an untracked local destination for the raw cast.

```sh
asciinema rec -q -c "node report.mjs" --cols 58 --rows 8 ../out/report.cast
node import-cast.mjs ../out/report.cast
```

Create the out directory first. The importer saves only the timestamps and three allowed numeric lines. Unexpected text fails the import. A new report needs its own strict allowlist. Keep input capture disabled. Update [word timings](src/example/captions.json) in milliseconds. Review muted and check that timed text, measured values and labels fit each format. Label accelerated or illustrative material in the shot.

## Export

Use Python 3 and FFmpeg for the two-pass master. Check the measured output of each release against −14 LUFS and a peak below −1 dBTP. Check for quick flashes at cuts and review the focal line at phone width.

```sh
npm run lint
npm run build
npm run render -- Teaser-Wide out/raw.mp4 --crf=17
python3 scripts/master.py out/raw.mp4 out/teaser.mp4
npm run render -- HeroLoop out/hero.mp4 --muted
npx remotion still Teaser-Wide out/thumbnail.png --frame=114
ffmpeg -i out/hero.mp4 -filter_complex "fps=12,scale=640:-1:flags=lanczos,split[a][b];[a]palettegen[p];[b][p]paletteuse=dither=bayer" -loop 0 out/README.gif
```

Use the same mastering command on a rendered MotionLab MP4 to make a separate release copy. Keep the original mix for editing.
