# Reusable video kit

**Next milestone** — Define the shared tokens, then build HeroTitle, TerminalWindow and TypedCommand against them. Preview each at 16:9, 1:1 and 9:16.

Checked boxes record delivered work. **Partial** means a working example covers part of the requirement. An open component needs a reusable implementation that reads the shared tokens and can be previewed with different product content.

## Approved assets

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

- [ ] Background — near black `#07070A` and off white `#F5F5F7`.
- [ ] Accent — one violet-to-cyan gradient reserved for emphasis.
- [ ] Headline — Inter at 120–200 px for 1080p. Inter is bundled.
- [ ] Code — JetBrains Mono or Geist Mono at 36 px or larger. Include the font license.
- [ ] Frame rate — share one 60 fps setting across the kit. Existing studies already render at 60 fps.
- [ ] Smooth spring — damping 200 for text and windows.
- [ ] Playful spring — damping 12 for badges, checkmarks and logos.
- [ ] Durations — fast 12, normal 24 and slow 45 frames.
- [ ] Stagger — 3–5 frames per item.
- [ ] Safe area — 8% of width and height on each corresponding side in every layout.

## Motion components

### Text and brand

- [ ] **HeroTitle** · Partial — [Hero](projects/feather-wand/src/motion-studies/MotionStudies.tsx) staggers words and scales them into place. Add per-word unblur and configurable copy.
- [ ] **KineticSwap** — Flip one word in a sentence through slow, manual and done.
- [ ] **GradientSweep** · Partial — Hero has gradient text. Animate a light sweep across the phrase.
- [ ] **BigNumber** · Partial — [Cascade](projects/feather-wand/src/motion-lab/Objects.tsx) counts measured samples. Extract the count-up with configurable value and units.
- [ ] **LogoReveal** · Partial — [FeatherLanding](projects/feather-wand/src/Feather.tsx) animates the mark. Build a cursor or line-trace reveal.
- [ ] **EndCard** · Partial — The landing has the name and URL. [ChatInstall](projects/feather-wand/src/Milestone.tsx) has the command. Combine them with copy feedback in a new template.

### Terminal and pointer

- [ ] **TerminalWindow** · Partial — [Terminal](projects/feather-wand/src/motion-studies/MotionStudies.tsx) floats with a shadow. Add slight 3D tilt and a content slot.
- [ ] **TypedCommand** · Partial — Terminal uses measured timings. [Chat typing](projects/feather-wand/generate-sfx.mjs) uses seeded timing and synced audio. Expose arbitrary commands, seed and optional key sounds.
- [ ] **OutputStream** — Cascade lines and resolve a spinner into a checkmark.
- [ ] **FocusLine** · Partial — [SendStudy](projects/feather-wand/src/motion-lab/SendStudy.tsx) zooms and blurs other content. Target an arbitrary terminal line and dim its siblings.
- [ ] **Cursor** · Partial — Extract the gesture from [Pointer](projects/feather-wand/src/Feather.tsx) with a configurable graphic and tip.
  - [x] Curved path, easing and click squash.
  - [x] [Reusable camera and pointer trail](projects/feather-wand/src/motion-lab/Camera.tsx) with three trail styles.
- [ ] **ClickRipple** · Partial — Expose the click point, timing, radius and color separately.
  - [x] Expanding ring at the feather click in Pointer and SendStudy.
- [ ] **Keycap** — Depress an oversized 3D Enter key on the strike frame.

### Explainers

- [ ] **BeforeAfter** · Partial — Flip compares two values. Build a wipe between a multi-step workflow and one command.
- [ ] **FlowDiagram** — Draw links between nodes and send a pulse along each link.
- [ ] **Callout** — Connect a label to a detail with a leader line.
- [ ] **FeatureGrid** · Partial — [ProvidersScene](projects/feather-wand/src/ChatLaunch.tsx) staggers rows. Animate cards individually and lift the selected feature.
- [ ] **ChapterCard** · Partial — The Customize more scene introduces Settings. Generalize the title and section timing.
- [ ] **Caption** — Burn in subtitles with timed word highlighting. The existing [Caption](projects/feather-wand/src/Composition.tsx) edits a headline.

## Entry, exit and transitions

- [ ] **RiseIn / LiftOut** · Partial — MotionStudies has local rise and lift motions. Extract both with optional soft whoosh.
- [ ] **ScaleBlurIn** — Windows and cards with an airy whoosh.
- [ ] **ZoomThrough** — Push through the problem into the solution with a riser and impact.
- [ ] **WhipPan** — Fast feature montage with motion blur and a sharp whoosh.
- [ ] **Morph** — Turn a command into a result card with shimmer.
- [ ] **CircleWipe** · Partial — [Customize](projects/feather-wand/src/ChatLaunch.tsx) expands a circle. Accept a click origin and pair a pop with a whoosh.
- [ ] **FadeThroughBlack** — Dip the music between acts.
- [ ] Set exits to about 70% of entry duration. Check scene changes and fast motion using Remotion transitions and motion blur.

## Magic touches

Choose at most two or three for a finished video.

- [ ] **Wave** — Enter sends a light ripple across the screen to reveal the next state.
- [ ] **Shimmer reveal** · Partial — Fan sweeps light across file cards. Apply it as an output card lands.
- [ ] **Particle assemble** — Terminal characters fly together into the logo.
- [ ] **Depth pop** — Lift a result in 3D while the terminal blurs.
- [ ] **Aurora backdrop** · Partial — The hero moves a gradient background. Add slow waves and subtle anti-banding grain.

## Sound library

IDs refer to the [frozen v1 catalog](shared/audio/v1/README.md). Track new variations here before adding them to a future release.

- [x] Keyboard — K1–K8 soft keys, K9 Space, K10 Enter and eight natural typing takes.
- [ ] Keyboard — Edit and label a dedicated fast burst.
- [x] Mouse — 01 tap.
- [ ] Mouse — Complete the soft and crisp pair, separate press and release, and double click.
- [x] Whoosh — S1 soft, S2 wide, S3 hard, S4 reverse and S5 short.
- [ ] Whoosh — Verify a medium option or add one alongside S2 wide.
- [x] Fades — F1–F6 Air, Velvet and Bloom in/out pairs.
- [ ] Build up — Short riser, long riser and a suction sound before a reveal.
- [ ] Impact — Soft thud, deep sub drop and cinematic hit.
- [x] UI — 02 toggle, 03 send pop, 04 scroll ticks, P1–P3 panel opens including a slide, R1–R3 response cues including R2 Warm.
- [ ] UI — Isolated tick and copy confirmation.
- [ ] Magic — Shimmer, sparkle, glass chime and an airy swell. Audition F1 for the swell.
- [x] Status — D1–D3 success variations.
- [ ] Status — Gentle error and progress ticks.
- [ ] Ambience — Room tone and low pad.
- [ ] Brand — Create a 1–2 second sonic logo for consistent use across videos.
- [ ] Music — 30, 60 and 90 second beds with a clear drop plus a calm explainer loop.
- [ ] Use predictable names such as `key_soft_03.wav` and `whoosh_hard_01.wav`. Pick variants with a seed and compare repeat renders.

## Production checks

- [ ] **Muted autoplay** — Add timed captions and review the complete story muted.
- [ ] **Aspect ratios** — Compose native 1:1 and 9:16 layouts alongside 16:9. Reflow terminals and titles for each.
  - [x] Feather Wand studies rendered at 16:9, 1920 × 1080.
- [ ] **Phone legibility** — Focus the relevant line and verify text at phone width in all three layouts.
- [ ] **Secrets** — Scrub tokens, usernames, hostnames and paths before committing captures or rendering them.
- [ ] **Honesty** — Label illustrative output and accelerated runs on screen whenever used.
  - [x] [Measured checkout data](projects/feather-wand/src/motion-studies/timings.json) drives the result count. The [product guide](projects/feather-wand/README.md) identifies illustrative scenes.
- [ ] **Real data** — Capture a sanitized asciinema session and replay its event timing in Remotion.
- [ ] **Loudness** — Master final cuts near −14 LUFS with true peaks below −1 dBTP and duck music under voice. MotionLab measured −21.5 LUFS and −2.4 dBTP. Check each final export.
- [ ] **Safety** — Review each export for rapid flashing, including transitions.
- [ ] **Licensing** — Confirm legacy master terms and exclude Apple sounds, artwork and SF fonts from new videos. Check older Apple provider artwork before republishing.
  - [x] [Source inventory](LICENSES.md) covers shared sounds, project audio, fonts and icon notices.
- [ ] **Spin-offs** — Plan a silent README GIF, thumbnail, 15-second teaser and looping hero for each launch.
  - [x] Feather Wand Chat has a 4K YouTube thumbnail.
