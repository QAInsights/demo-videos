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

Keep your brief, measurements and logo in `projects/<product>/`. Add a scene in this studio under `src/<product>/` and register it in [the root](src/index.tsx). Import product data as JSON and add a copy step for the product logo in [asset staging](scripts/assets.mjs). Each npm command stages only the files needed by the examples.

Build new scenes from [the catalog](../../CATALOG.md), starting with Stage. [AGENTS.md](../../AGENTS.md) has the usage rules. Pick two or three magic effects per finished cut. ParticleAssemble samples the logo shape for you. Pass a narration URL as `voice` to [Music](src/kit/Music.tsx) and set `dips` to the spoken frame ranges, for example `[[60,145]]`. Omitting ranges ducks the full narration cut.

## Quick Links assets

From the repo root, run `node scripts/find.mjs --tag quicklinks --ready` or narrow the search with `node scripts/find.mjs --kind icon search`. The [icon index](../../CATALOG.md#feature-icons) previews each SVG. Other projects can copy the selected files into `public/features` with the [MIT notice](public/features/LICENSE.txt) and the selected WAVs into `public/sfx`.

Use these as separate shots at 60 fps. Import each component from its catalog link and [Sfx](src/kit/Sfx.tsx) for audio.

```tsx
<Stage>
  <BookmarkCard title="Release notes" url="example.com/releases" at={60} />
  <Cursor plane="cobalt" trail at={60} />
  <Sfx id="bookmark_chime_01" at={60} />
</Stage>

<Stage>
  <SwatchTitle text="Choose your |palette." />
  <Sfx id="theme_swatches_01" />
</Stage>

<SoftWipe before={lightBoard} after={darkBoard} duration={17} />

<FeatureRoll
  items={[
    { label: "Search", icon: "smart-search" },
    { label: "Launch", icon: "quick-launcher" },
    { label: "and more", icon: "and-more" },
  ]}
  duration={90}
  extraHold={60}
/>
```

The roll above occupies 150 frames. Each card gets 30 frames and the last gets another 60. For an overlay with custom branding, see [Film](../../projects/quicklinks/src/Film.tsx). For camera moves, pass the projected position of the nose in screen pixels to [PlaneTrail](src/kit/PlaneTrail.tsx) as in [Flight](../../projects/quicklinks/src/Flight.tsx).

The [Quick Links brief](../../projects/quicklinks/BRIEF.md) locates the extension captures, pet artwork, full score and timing data. Regenerate the six standalone sounds with `python3 score.py --export-cues` from that project after preparing the kit fonts.

## Plugin Parade assets

Run `node scripts/find.mjs --tag parade --ready` from the repo root. Add `--kind sound` for the 13 stereo cues. The [catalog](../../CATALOG.md) links to the previews and WAVs. In Studio, open the component name with a `-Wide`, `-Square` or `-Tall` suffix.

The [countdown](../../projects/qainsights/BRIEF.md) uses these components at 60 fps. Import the characters, charts and meter from `src/components/explain`, the backdrop from `src/components/effects` and `Sfx` from `src/kit/Sfx`. Each visual starts on its local frame zero. Use a Remotion `Sequence` to place it on the timeline.

```tsx
<Stage tone="light">
  <Sfx id="crown_landing_01" at={0} />
  <Sequence from={67} layout="none">
    <ParadeBackdrop dense />
    <RankCharacter rank={1} />
  </Sequence>
</Stage>
```

The impact lands at frame 67. The crown rings at frame 92. Allow 360 frames for the full sound. For another project, copy the selected WAVs into its `public/sfx` folder. Start `brush_feather_01` and `ribbon_sweep_01` 13 frames before their reveals. Start the nine countdown sounds with their cards. Play `mallet_answer_01` on the closing beat.

| Component | Example | Timing or data |
| --- | --- | --- |
| QuestionCharacter | `<QuestionCharacter />` | The dot blinks at frame 104. |
| RankCharacter | `<RankCharacter rank={3} />` | Ranks 1–10. Use `crown={false}` for a plain first place. |
| PerformanceArt | `<PerformanceArt profile="throughput" />` | Illustrative profiles include CPU, timeout and parallel work. Pair throughput with `motor_ramp_01`. |
| MetricBars | `<MetricBars data={monthlyVisits} stagger={4} />` | Supply a record of short labels and nonnegative values from product content. Include the metric, period and source in the surrounding shot. |
| ScoreMeter | `<ScoreMeter value={score} />` | Use a 0–100 value. Show its exact number beside the 24 segments. |
| ParadeBackdrop | `<ParadeBackdrop variant={2} dense />` | Put the transparent layer behind the subject. |
| CommentBubble | `<CommentBubble winkAt={126} />` | Set the wink in local frames. Pair with `ui_pop_01` at entry. |

Regenerate the isolated WAVs with `python3 score.py --export-cues` in `projects/qainsights` using the [film dependencies](../../projects/qainsights/BRIEF.md#preview-and-edit). The regular `python3 score.py` command builds the full mix, which already includes the effects.

## Rob the Bots assets

From the repo root, run `node scripts/find.mjs --tag robots --ready`. Add `--kind sound` for the ten stereo WAVs. In Studio, open `FletchCursor`, `Telly`, `SpeechBubble` or `LightPool` with a `-Wide`, `-Square` or `-Tall` suffix. The [catalog](../../CATALOG.md) shows the props and previews.

Import `FletchCursor` from `src/components/product`, `LightPool` from `src/components/effects`, `Telly` and `SpeechBubble` from `src/components/explain`, and `Sfx` from `src/kit/Sfx`, using the file named after each component. The following shot uses the default question from [product copy](content/product.json). Place the backdrop first.

```tsx
<Stage>
  <LightPool />
  <Telly pose="original" blinks={[58]} />
  <SpeechBubble />
  <Sfx id="robot_question_01" />
</Stage>
```

Choose `original`, `violet`, `wink`, `full` or `hover` for Telly. The wave and blinks follow the local frame. Use `aside` on the bubble to point toward a subject on the right. For an angled view or moving camera, use the [Blender models and photographic plates](../../projects/rob-the-bots/BRIEF.md#reuse-a-blender-rig).

```tsx
<FletchCursor pack="robot" to={{ x: 0.62, y: 0.7 }} at={60} release={84} />
```

The arrow becomes a hand at frame 52, clicks at 60 and returns at 84. The target uses fractions of the frame. Both drawings scale around their own hotspots. Choose `robot`, `neon`, `dot-matrix` or `mercury`. In a separate project, link or copy [the Fletch directory](public/fletch) into `public/fletch` with the pack licenses. Copy `mouse_soft_01.wav` into `public/sfx` for the default press. Set `sound={false}` when a score supplies the click.

| Isolated effect | Start at 60 fps |
| --- | --- |
| `robot_step_01`, `robot_chirp_01`, `robot_servo_01` | Boot contact, blink or start of a head turn |
| `robot_march_01` | 9 frames before the group beat |
| `robot_jump_01`, `robot_landing_01` | 17 frames before takeoff and 2 before touchdown |
| `robot_question_01`, `robot_answer_01` | First frame of the matching line |
| `robot_hover_01` | Ignition, with a 90-frame rise and fade |
| `robot_flyby_01` | 44 frames before a right-to-left crossing of center |

Use `<Sfx id="robot_jump_01" at={43} />` for takeoff on frame 60. Copy the desired WAVs from [public/sfx](public/sfx) when using a separate public directory. To regenerate the cues, follow the [Python setup](../../projects/rob-the-bots/BRIEF.md#edit-and-render-the-1080p-review-cut) and run `python music.py --sfx` in `projects/rob-the-bots/src/premiere`. This also builds the complete film mix with all cues included.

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
