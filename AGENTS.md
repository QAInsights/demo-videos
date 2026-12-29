# Working with the video kit

## Direct a product video

For new films and revisions, read [Creative direction](README.md#creative-direction) and the product's own brief or render guide first. Follow the current request and approved cut over these defaults.

1. Check the source product, supplied references and existing scenes. Find the actual asset when the user points to a shot or sound. Use the [approved Feather Wand edit](README.md#feather-wand-reference-cut) to judge pacing.
2. For a new story, use the [brief](BRIEF.md) to propose a timed sequence and show representative stills. If the user asks to plan first, wait for their go-ahead. For revisions, start from the last approved version and keep decisions already made.
3. Follow one task from a concrete problem through a visible result. Let viewers see the pointer land, the click, then the changed state. Give workflows time to read. Save fast feature cards and integrations for after the payoff.
4. Check the exported picture and sound together, especially after timing changes. Follow [Review and delivery](README.md#review-and-delivery). Give short numbered updates with timestamps for the moments that changed.

## Find an asset first

Search the catalog before you create anything. You should not need to read source files.

```sh
node scripts/find.mjs whoosh              # any words
node scripts/find.mjs --kind transition   # component, transition, effect, sound, icon
node scripts/find.mjs --tag quicklinks    # motion, SVG icons and isolated sounds
node scripts/find.mjs --tag parade --ready # countdown, graphs, characters and sound cues
node scripts/find.mjs --tag robots --ready # Fletch, Telly, speech, lighting and robot sounds
node scripts/find.mjs --tag terminal --ready
```

`CATALOG.md` has the props, defaults and a preview of every ready asset. `catalog.json` also has `use_when`, `avoid_when` and `pairs_with`. The icon index comes from `quickLinks.features` in the product copy. See [Quick Links examples](shared/motion/README.md#quick-links-assets) for the cursor trail, swatches and feature roll.

- `ready` assets follow every rule below. Use them as they are.
- `placeholder` assets do not. If one fits, upgrade it. Do not build a second one.
- A `null` path means nothing is built yet.

For countdowns and editorial videos, see the [Plugin Parade examples and sound timing](shared/motion/README.md#plugin-parade-assets). Use `PerformanceArt` for illustrative traces and `MetricBars` for sourced values. Check the metric, units, dates and coverage against the source before reusing a chart. Keep directory totals, ranked subsets, visits and distinct visitors clearly labeled.

For illustrated pointers, start with [FletchCursor and the robot kit](shared/motion/README.md#rob-the-bots-assets). Place the hotspot with `to`, set `at` to the click frame and use `sound={false}` when the score already contains that click. Use `Telly` for the five editable SVG poses. For 3D shots, [reopen a Blender rig](projects/rob-the-bots/BRIEF.md#reuse-a-blender-rig) and check one pose first. Reuse the cached 1080p takes for changes to copy, cursors or sound.

## Use it

Work in `shared/motion` with Node 24. Run `npm ci` and `python3 scripts/fonts.py` once.

```tsx
<Stage tone="dark">
  <HeroTitle text="One idea per shot." highlight="One idea" />
</Stage>
```

- Every visual asset runs with no props. Its file exports `Name` and `NameSchema`.
- `RiseIn`, `LiftOut` and `ScaleBlurIn` wrap children. Scene changes, `LightWave` and `BeforeAfter` take two full scenes: `<WhipPan before={<Stage>...</Stage>} after={<Stage>...</Stage>} />`.
- Content inside `TerminalWindow`, `BrowserWindow` or a card sizes itself to it. Do not set sizes by hand.
- Points such as `Cursor.to` and `CircleWipe.origin` are fractions of the frame, so one value works in every format.
- Play music with `<Music id="music_drop_01" />` from `src/kit/Music`. It loops, fades out and dips under a voice.
- Play a sound with `<Sfx id="key_enter_01" at={40} />` from `src/kit/Sfx`. It plays files in `public/sfx`.
- `typedCommandTimeline(props)` returns the frame of each key and of Enter, so you can cue what comes next.

## Add or change an asset

1. Reuse an asset, or extend one with a prop. Create a new one only if the search finds nothing close.
2. Put visuals in `src/components/<group>/Name.tsx` and sounds in `public/sfx/category_variant_NN.wav`.
3. Register it in `catalog.json`. Add visuals to `src/previews.tsx`. Log sounds in `LICENSES.md`.
4. Render it with `node scripts/stills.mjs Name`, and mid-animation with `--frame=16`. Look at all three formats in `out/stills`.
5. From the repo root, run `node scripts/generate.mjs`, then `node scripts/validate.mjs`. In `shared/motion`, run `npm run lint`.
6. When sharing a film asset, import the shared implementation back into the film. Record a search tag, usage example and any sound lead-in in the kit README. Rebuild the kit and the original film, then compare representative frames and the regenerated mix with the source cut.

## Visual polish, rendering & handoff

- **Keep one centered focal axis.** Align headlines, `IslandBadge` chapter pills and the demo window vertically; avoid side-by-side headlines that force left↔right eye ping-pong.
- **Fill the UI and spotlight active controls.** Avoid large empty voids inside mock windows. Enlarge active toolbars/strips and zoom deep enough (`1.35×–1.55×`) so controls read clearly. Keep clicks clean (arrow press squash + active control state); skip expanding click rings unless requested.
- **Keep live UI text flat.** Do not apply CSS `perspective()`, `rotateX()` or `rotateY()` to windows containing text — Chromium rasterizes 3D layers and blurs text. Use flat `translate` + `scale` only.
- **Render crisp and verify encoded pixels.** Export from lossless PNG frames (`--image-format=png --codec=h264 --x264-preset=slow --pixel-format=yuv420p`) at `--crf=12..14` (or `--crf=15..16` when targeting a `< 20 MB` inline viewer limit). Inspect 2× zoomed crops extracted from the encoded MP4, not only PNG stills.
- **Score bright UI demos gently.** Prefer pitched felt-piano keystrokes (`piano_key_01..06`, `piano_enter_01`) or `key_marimba_01` over harsh mechanical clicks when the mood is light and modern, and align the music bar boundary to the end-card cue so the outro bridges cleanly.
- **Bundled FFmpeg fallback.** If system `ffmpeg` is absent, prepend Remotion's bundled compositor binary directory (`node_modules/@remotion/compositor-*/`) to `PATH` when running `master.py`.

## Rules

- Product names, copy, commands, numbers and URLs live only in `shared/motion/content/product.json`.
- Colors, fonts, spacing, springs and durations live only in `shared/motion/src/tokens/`.
- Every prop has a type and a default (or is optional) in a Zod schema.
- 60 fps. Animate from `useCurrentFrame`. No CSS animations or transitions.
- Use `random(seed)` from Remotion, never `Math.random()`.
- Everything works in 16:9, 1:1 and 9:16, inside the 8% safe area.
- Exits run at `exitRatio` (0.7) of the entry duration.
- Sounds come from `@remotion/sfx`, CC0 sources or original synthesis owned by this repository. If you cannot get one legitimately, register it as a placeholder and tell the user.
- No Apple sounds, artwork or fonts.
- Master final mixes with `python3 scripts/master.py in.mp4 out.mp4` to about -14 LUFS with a true peak under -1 dBTP.
