# Asset catalog

Generated from `catalog.json` by `node scripts/generate.mjs`. Do not edit.

Search it with `node scripts/find.mjs <words>`. A placeholder does not meet the kit rules yet, but its path points to working material to upgrade. No link means it is not built yet.

## Components

| Id | Summary | Frames | Status |
| --- | --- | --- | --- |
| [Stage](shared/motion/src/components/layout/Stage.tsx) | Full-frame background with the 8% safe area, centered content and kit fonts. | 120 | ready |
| [HeroTitle](shared/motion/src/components/text/HeroTitle.tsx) | Big headline that fits the frame. Words rise, sharpen and settle one after another. | 120 | ready |
| [TypedCommand](shared/motion/src/components/product/TypedCommand.tsx) | Types a command with human timing, a caret and one key sound per character, then presses Enter. | 240 | ready |
| [KineticSwap](shared/motion/src/brand.tsx) | Flips one word in a sentence through several options. |  | placeholder |
| [GradientSweep](shared/motion/src/brand.tsx) | Light passes across a phrase. |  | placeholder |
| [BigNumber](shared/motion/src/brand.tsx) | Counts up to one large measured value with a unit. |  | placeholder |
| [LogoReveal](shared/motion/src/brand.tsx) | A cursor bar draws the logo from left to right. |  | placeholder |
| [EndCard](shared/motion/src/brand.tsx) | Closing card with logo, name, URL and a copyable command. |  | placeholder |
| [TerminalWindow](shared/motion/src/terminal.tsx) | Floating terminal window with a slight 3D tilt. |  | placeholder |
| [OutputStream](shared/motion/src/terminal.tsx) | Output lines cascade in and a spinner becomes a checkmark. |  | placeholder |
| [FocusLine](shared/motion/src/terminal.tsx) | Enlarges one line and blurs the rest. |  | placeholder |
| [Cursor](shared/motion/src/terminal.tsx) | Pointer follows a curved path and squashes on click. |  | placeholder |
| [ClickRipple](shared/motion/src/terminal.tsx) | Ring expands from a click point. |  | placeholder |
| [Keycap](shared/motion/src/terminal.tsx) | Oversized 3D key that presses down on a set frame. |  | placeholder |
| [BeforeAfter](shared/motion/src/explain.tsx) | A wipe replaces the old way with the new way. |  | placeholder |
| [FlowDiagram](shared/motion/src/explain.tsx) | Nodes connect in order and a pulse travels the links. |  | placeholder |
| [Callout](shared/motion/src/explain.tsx) | Leader line connects a label to a detail. |  | placeholder |
| [FeatureGrid](shared/motion/src/explain.tsx) | Cards arrive in sequence and one lifts forward. |  | placeholder |
| [ChapterCard](shared/motion/src/brand.tsx) | Section label with a large title. |  | placeholder |
| [Caption](shared/motion/src/explain.tsx) | Burned-in subtitles with word-level highlighting. |  | placeholder |
| BrowserWindow | Browser window with an address bar and a content slot. Not built yet. |  | placeholder |

### Stage

![Stage](shared/motion/previews/Stage.jpg)

Use when: Every new shot. Wrap the content of the scene in it. Avoid when: You are placing a component inside another Stage.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `tone` | `"dark" \| "light"` | `dark` | Near-black or off-white background. Children pick matching accents. |

### HeroTitle

![HeroTitle](shared/motion/previews/HeroTitle.jpg)

Use when: One short statement carries the shot. Two to six words is best. Avoid when: The text is a paragraph or a command. Use Caption or TypedCommand.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `text` | `string` | `$product.tagline` | Headline copy. |
| `highlight` | `string` | none | Word or phrase from text to paint in the accent gradient. |
| `start` | `number` | `0` | Local frame when the first word enters. |
| `size` | `number` | none | Fixed font size in px. Leave out to fit the safe area. |
| `align` | `"center" \| "left"` | `center` | Text alignment. |

### TypedCommand

![TypedCommand](shared/motion/previews/TypedCommand.jpg)

Use when: The viewer should follow a command being entered. Avoid when: The command only needs to be read. Use EndCard.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `command` | `string` | `$product.commands.install` | Command to type. |
| `prompt` | `string` | `$` | Prompt symbol. Empty hides it. |
| `start` | `number` | `0` | Local frame when typing begins. |
| `seed` | `string` | `take` | Changes the rhythm and the key sounds. Same seed, same take. |
| `pace` | `number` | `1` | Time between keys. 0.5 is twice as fast. |
| `enter` | `boolean` | `true` | Play Enter and hide the caret after the last key. |
| `sound` | `boolean` | `true` | Play key sounds. |
| `volume` | `number` | `0.3` | Key sound volume from 0 to 1. |
| `size` | `number` | none | Fixed font size in px. Leave out to fit the safe area. |

## Transitions

| Id | Summary | Frames | Status |
| --- | --- | --- | --- |
| [RiseIn](shared/motion/src/moves.tsx) | Content rises and fades in. |  | placeholder |
| [LiftOut](shared/motion/src/moves.tsx) | Content lifts and fades out about 30% faster than it entered. |  | placeholder |
| [ScaleBlurIn](shared/motion/src/moves.tsx) | Content scales up out of a blur. |  | placeholder |
| [ZoomThrough](shared/motion/src/moves.tsx) | Camera pushes through one scene into the next. |  | placeholder |
| [WhipPan](shared/motion/src/moves.tsx) | Fast sideways pan with motion blur. |  | placeholder |
| [Morph](shared/motion/src/moves.tsx) | One card changes shape and content into another. |  | placeholder |
| [CircleWipe](shared/motion/src/moves.tsx) | New scene expands in a circle from a point. |  | placeholder |
| [FadeThroughBlack](shared/motion/src/moves.tsx) | Scene fades to black and the next fades up. |  | placeholder |

## Effects

| Id | Summary | Frames | Status |
| --- | --- | --- | --- |
| [LightWave](shared/motion/src/magic.tsx) | Ripple of light crosses the frame and reveals the next state. Exported as EnterWave today. |  | placeholder |
| [ShimmerReveal](shared/motion/src/magic.tsx) | Light crosses a card as it lands. Exported as Shimmer today. |  | placeholder |
| [ParticleAssemble](shared/motion/src/magic.tsx) | Characters fly together to form the logo. |  | placeholder |
| [DepthPop](shared/motion/src/magic.tsx) | A result lifts forward in 3D while the background blurs. |  | placeholder |
| [AuroraBackdrop](shared/motion/src/magic.tsx) | Slow looping violet and cyan light with grain. Exported as Aurora today. |  | placeholder |

## Sounds

| Id | Summary | Frames | Status |
| --- | --- | --- | --- |
| [key_soft_01](shared/motion/public/sfx/key_soft_01.wav) | Soft key tap, take 1 of 8. | 3 | ready |
| [key_soft_02](shared/motion/public/sfx/key_soft_02.wav) | Soft key tap, take 2 of 8. | 3 | ready |
| [key_soft_03](shared/motion/public/sfx/key_soft_03.wav) | Soft key tap, take 3 of 8. | 3 | ready |
| [key_soft_04](shared/motion/public/sfx/key_soft_04.wav) | Soft key tap, take 4 of 8. | 3 | ready |
| [key_soft_05](shared/motion/public/sfx/key_soft_05.wav) | Soft key tap, take 5 of 8. | 3 | ready |
| [key_soft_06](shared/motion/public/sfx/key_soft_06.wav) | Soft key tap, take 6 of 8. | 3 | ready |
| [key_soft_07](shared/motion/public/sfx/key_soft_07.wav) | Soft key tap, take 7 of 8. | 3 | ready |
| [key_soft_08](shared/motion/public/sfx/key_soft_08.wav) | Soft key tap, take 8 of 8. | 3 | ready |
| [key_space_01](shared/motion/public/sfx/key_space_01.wav) | Lower, softer spacebar tap. | 3 | ready |
| [key_enter_01](shared/motion/public/sfx/key_enter_01.wav) | Deeper Enter press with a short tail. | 9 | ready |
| [whoosh_soft_01](shared/audio/v1/S1-soft-swoosh.wav) | Soft airy whoosh. | 24 | placeholder |
| [whoosh_wide_01](shared/audio/v1/S2-wide-swoosh.wav) | Medium whoosh with a wide stereo spread. | 33 | placeholder |
| [whoosh_hard_01](shared/audio/v1/S3-hard-swoosh.wav) | Sharp fast whoosh. | 21 | placeholder |
| [whoosh_reverse_01](shared/audio/v1/S4-reverse-swoosh.wav) | Whoosh that builds backwards into a cut. | 30 | placeholder |
| [whoosh_short_01](shared/audio/v1/S5-short-swish.wav) | Very short swish. | 12 | placeholder |
| [ui_pop_01](shared/audio/v1/P3-air-pocket.wav) | Small airy pop. | 14 | placeholder |
| [ui_response_01](shared/audio/v1/R2-warm-pluck.wav) | Warm pluck for a finished response. | 27 | placeholder |
| [ui_copy_01](shared/audio/v2/cues/ui_copy_01.wav) | Copy confirmation. | 80 | placeholder |
| [mouse_soft_01](shared/audio/v2/cues/mouse_soft_01.wav) | Soft mouse click. | 10 | placeholder |
| [build_short_01](shared/audio/v2/cues/build_short_01.wav) | Short riser. | 33 | placeholder |
| [impact_thud_01](shared/audio/v2/cues/impact_thud_01.wav) | Soft low thud. | 26 | placeholder |
| [magic_shimmer_01](shared/audio/v2/cues/magic_shimmer_01.wav) | Bright shimmer. | 80 | placeholder |
| [brand_signature_01](shared/audio/v2/cues/brand_signature_01.wav) | Short sonic logo. | 108 | placeholder |
| [typing_burst_01](shared/audio/v1/N2-Cherry-KC-1000.wav) | Continuous recorded typing on a real keyboard. | 239 | placeholder |
| [success_chime_01](shared/audio/v1/D2-open-fifth.wav) | Two-note success chime. | 51 | placeholder |
| [ui_tick_01](shared/audio/v1/01-tap.wav) | Small dry tap. | 6 | placeholder |
| error_soft_01 | Soft error cue. No file in the repo yet. |  | placeholder |
| ambience_room_01 | Quiet room tone. No file in the repo yet. |  | placeholder |
| music_calm_01 | Calm looping music bed. No WAV in the repo yet. |  | placeholder |
| music_drop_01 | Energetic music bed with a drop. No WAV in the repo yet. |  | placeholder |
