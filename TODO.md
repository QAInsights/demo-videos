# Reusable video kit

The [shared studio](shared/motion/README.md) contains the component gallery and 15-second example. Checked items refer to the new kit. The remaining open check covers older assets.

## Approved assets

- [x] [FeatherDrift](shared/motion/README.md) — five-second end card, Cabinet Grotesk ExtraBold and Manrope Medium, isolated feather cue at 2.85 seconds. The production option ducks the music around the chime.

- [x] [Sound library v1](shared/audio/v1/README.md) — 42 stereo WAVs at 48 kHz. All 42 checksums verified. Add future sounds in a new version.
- [x] [MotionStudies](projects/feather-wand/src/motion-studies/MotionStudies.tsx) — 18.5 seconds with the hero, terminal, feather click, measured result and Agent-style landing. Touch carries the terminal with a soft Enter.
- [x] [MotionLab](projects/feather-wand/src/motion-lab/MotionLab.tsx) — seven four-second shots rendered at 1080p60. [Studio and render instructions](projects/feather-wand/README.md#motionlab--28-seconds)
  - [x] Glide — smooth zoom in and out with tapered ink.
  - [x] Snap — fast zoom, overshoot and fading dots.
  - [x] Follow — moving focus with a light trail.
  - [x] Fan — three file cards spread and restack.
  - [x] Orbit — six provider marks circle the product logo.
  - [x] Cascade — 120 of 360 measured requests exceed 200 ms.
  - [x] Flip — Add to cart peak falls from 232 ms to 10 ms.

## Design tokens

[Values](shared/motion/src/tokens/index.ts) and [responsive styles](shared/motion/src/design.tsx)

- [x] Background — near black `#07070A` and off white `#F5F5F7`.
- [x] Accent — one violet-to-cyan gradient reserved for emphasis.
- [x] Headline and text — Cabinet Grotesk ExtraBold with Switzer Regular and Medium. [TypeCard](shared/motion/src/example/TypeCard.tsx) reproduces the approved 4K still.
- [x] Code — Commit Mono Regular with its OFL notice.
- [x] Frame rate — share one 60 fps setting across the kit. Existing studies already render at 60 fps.
- [x] Smooth spring — damping 200 for text and windows.
- [x] Playful spring — damping 12 for badges, checkmarks and logos.
- [x] Durations — fast 12, normal 24 and slow 45 frames.
- [x] Stagger — 3–5 frames per item.
- [x] Safe area — 8% of width and height on each corresponding side in every layout.

## Motion components

[Gallery scenes](shared/motion/src/example/Gallery.tsx) and [captioned teaser](shared/motion/src/example/Teaser.tsx)

### Text and brand

- [x] **HeroTitle** — Configurable words rise, unblur and settle.
- [x] **KineticSwap** — Flip one word in a sentence through slow, manual and done.
- [x] **GradientSweep** — Light passes across a phrase.
- [x] **BigNumber** — Measured count with a configurable unit.
- [x] **LogoReveal** — A terminal cursor draws the logo.
- [x] **EndCard** — Product name, URL and install command with copy feedback.

### Terminal and pointer

- [x] **TerminalWindow** — Floating window with a slight 3D tilt, shadow and content slot.
- [x] **TypedCommand** — Seeded typing with optional synchronized keys. Two renders of the typing shot produced identical WAVs.
- [x] **OutputStream** — Cascade lines and resolve a spinner into a checkmark.
- [x] **FocusLine** — Enlarge a selected line, dim and blur its siblings.
- [x] **Cursor** — Customizable pointer and click location.
  - [x] Curved path, easing and click squash.
  - [x] [Reusable camera and pointer trail](projects/feather-wand/src/motion-lab/Camera.tsx) with three trail styles.
- [x] **ClickRipple** — Configurable point, timing, radius and color.
  - [x] Expanding ring at the feather click in Pointer and SendStudy.
- [x] **Keycap** — Depress an oversized 3D Enter key on the strike frame.

### Explainers

- [x] **BeforeAfter** — Wipe from three manual steps to one command.
- [x] **FlowDiagram** — Draw links between nodes and send a pulse along each link.
- [x] **Callout** — Connect a label to a detail with a leader line.
- [x] **FeatureGrid** — Stagger individual cards and lift the selected feature.
- [x] **ChapterCard** — Section title and animated headline.
- [x] **Caption** — Burned-in subtitles with word-level timing.

## Entry, exit and transitions

- [x] **RiseIn / LiftOut** — Shared entry and faster exit. Sound is optional.
- [x] **ScaleBlurIn** — Windows and cards with an airy whoosh.
- [x] **ZoomThrough** — Push through the problem into the solution with a riser and impact.
- [x] **WhipPan** — Fast feature montage with motion blur and a sharp whoosh.
- [x] **Morph** — Turn a command into a result card with shimmer.
- [x] **CircleWipe** — Expand from the click with a pop and a short whoosh.
- [x] **FadeThroughBlack** — Dip the music between acts.
- [x] Set exits to about 70% of entry duration. Check scene changes and fast motion using Remotion transitions and motion blur.

## Magic touches

Choose at most two or three for a finished video.

- [x] **Wave** — Enter sends a light ripple across the screen to reveal the next state.
- [x] **Shimmer reveal** — Light crosses the output card as it lands.
- [x] **Particle assemble** — Terminal characters fly together into the logo.
- [x] **Depth pop** — Lift a result in 3D while the terminal blurs.
- [x] **Aurora backdrop** — Looping gradient waves and subtle grain.

## Sound library

The [v2 catalog](shared/audio/v2/README.md) adds 39 sounds and tracks and reuses 20 [frozen v1 cues](shared/audio/v1/README.md). Both v2 builds matched across all 59 WAVs.

- [x] Keyboard — K1–K8 soft keys, K9 Space, K10 Enter and eight natural typing takes.
- [x] Keyboard — Edit and label a dedicated fast burst.
- [x] Mouse — 01 tap.
- [x] Mouse — Complete the soft and crisp pair, separate press and release, and double click.
- [x] Whoosh — S1 soft, S2 wide, S3 hard, S4 reverse and S5 short.
- [x] Whoosh — S2 wide serves as the medium option.
- [x] Fades — F1–F6 Air, Velvet and Bloom in/out pairs.
- [x] Build up — Short riser, long riser and a suction sound before a reveal.
- [x] Impact — Soft thud, deep sub drop and cinematic hit.
- [x] UI — 02 toggle, 03 send pop, 04 scroll ticks, P1–P3 panel opens including a slide, R1–R3 response cues including R2 Warm.
- [x] UI — Isolated tick and copy confirmation.
- [x] Magic — Shimmer, sparkle, glass chime and an airy swell.
- [x] Status — D1–D3 success variations.
- [x] Status — Gentle error and progress ticks.
- [x] Ambience — Room tone and low pad.
- [x] Brand — Create a 1–2 second sonic logo for consistent use across videos.
- [x] Music — 30, 60 and 90 second beds with a clear drop plus a calm explainer loop.
- [x] Use predictable names such as `key_soft_03.wav` and `whoosh_hard_01.wav`. Pick variants with a seed and compare repeat renders.

## Production checks

- [x] **Muted autoplay** — Reviewed the captioned teaser sequence at phone width.
- [x] **Aspect ratios** — Compose native 1:1 and 9:16 layouts alongside 16:9. Reflow terminals and titles for each.
  - [x] Feather Wand studies rendered at 16:9, 1920 × 1080.
- [x] **Phone legibility** — Focus the relevant line and verify text at phone width in all three layouts.
- [x] **Secrets** — Imported numeric report lines only. Five unexpected input cases failed closed.
- [x] **Honesty** — The gallery labels its illustrative terminal. The teaser replays captured report output at original speed.
  - [x] [Measured checkout data](projects/feather-wand/src/motion-studies/timings.json) drives the result count. The [product guide](projects/feather-wand/README.md) identifies illustrative scenes.
- [x] **Real data** — [Sanitized asciinema report](shared/motion/src/example/session.json) replayed with original timestamps.
- [x] **Loudness** — Three teaser masters measured −13.97 LUFS, the gallery −13.98 LUFS and a separate MotionLab master −13.99 LUFS. All peaked below −1 dBTP. A test interval ducked the bed by 9.4 dB.
- [x] **Safety** — Reviewed cuts and screened the rendered MP4 and GIF exports for large rapid luminance changes.
- [x] **New kit licensing** — Recorded sources and excluded Apple sounds, artwork and SF fonts.
- [ ] **Legacy licensing** — Verify separate distribution terms for five older masters and review the Apple provider mark before republishing older cuts.
  - [x] [Source inventory](LICENSES.md) covers shared sounds, project audio, fonts and icon notices.
- [x] **Spin-offs** — Exported the README GIF, thumbnail, 15-second teaser in three layouts and a six-second silent hero loop.
  - [x] Feather Wand Chat has a 4K YouTube thumbnail.
