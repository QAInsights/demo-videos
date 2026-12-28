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
| [EndCard](shared/motion/src/components/text/EndCard.tsx) | Closing card with logo, name, URL and a copyable command. | 150 | ready |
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

### EndCard

![EndCard](shared/motion/previews/EndCard.jpg)

Use when: The last shot of a video. Avoid when: The viewer still needs to see a result.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `name` | `string` | `$product.name` | Product name. |
| `url` | `string` | `$product.url` | Address, painted in the accent gradient. |
| `command` | `string` | `$product.commands.install` | Install command. Empty hides it. |
| `tagline` | `string` | `` | Optional line under the name. |
| `logo` | `string` | `$product.logo` | Image path in public. Empty hides it. Children replace it. |
| `start` | `number` | `0` | Local frame when the card enters. |
| `copyAt` | `number` | `90` | Frames after start when the copy icon becomes a check. |
| `sound` | `boolean` | `true` | Play the copy sound. |
| `volume` | `number` | `0.35` | Copy sound volume from 0 to 1. |

## Transitions

| Id | Summary | Frames | Status |
| --- | --- | --- | --- |
| [RiseIn](shared/motion/src/components/transitions/RiseIn.tsx) | Children rise and fade in. | 24 | ready |
| [LiftOut](shared/motion/src/components/transitions/LiftOut.tsx) | Children lift and fade out, about 30% faster than they entered. | 17 | ready |
| [ScaleBlurIn](shared/motion/src/components/transitions/ScaleBlurIn.tsx) | Children scale up out of a blur. | 24 | ready |
| [ZoomThrough](shared/motion/src/moves.tsx) | Camera pushes through one scene into the next. |  | placeholder |
| [WhipPan](shared/motion/src/moves.tsx) | Fast sideways pan with motion blur. |  | placeholder |
| [Morph](shared/motion/src/moves.tsx) | One card changes shape and content into another. |  | placeholder |
| [CircleWipe](shared/motion/src/moves.tsx) | New scene expands in a circle from a point. |  | placeholder |
| [FadeThroughBlack](shared/motion/src/moves.tsx) | Scene fades to black and the next fades up. |  | placeholder |

### RiseIn

![RiseIn](shared/motion/previews/RiseIn.jpg)

Use when: Default entry for small elements. Avoid when: Using HeroTitle, which has its own entry.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `start` | `number` | `0` | Local frame when it begins. |
| `duration` | `number` | `24` | Frames until settled. |
| `distance` | `number` | `64` | Pixels to rise. |

### LiftOut

![LiftOut](shared/motion/previews/LiftOut.jpg)

Use when: Default exit. Avoid when: The next shot continues from the same object. Use Morph.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `start` | `number` | `0` | Local frame when it begins. |
| `duration` | `number` | `17` | Frames until gone. About 30% shorter than RiseIn. |
| `distance` | `number` | `64` | Pixels to lift. |

### ScaleBlurIn

![ScaleBlurIn](shared/motion/previews/ScaleBlurIn.jpg)

Use when: Bringing in a window or card. Avoid when: Animating small text.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `start` | `number` | `0` | Local frame when it begins. |
| `duration` | `number` | `24` | Frames until settled. |
| `from` | `number` | `0.86` | Starting scale. |
| `blur` | `number` | `15` | Starting blur in px. |

## Effects

| Id | Summary | Frames | Status |
| --- | --- | --- | --- |
| [LightWave](shared/motion/src/components/effects/LightWave.tsx) | A beam of light crosses the frame and reveals the next scene. Pass a full Stage as before and as after. | 45 | ready |
| [ShimmerReveal](shared/motion/src/magic.tsx) | Light crosses a card as it lands. Exported as Shimmer today. |  | placeholder |
| [ParticleAssemble](shared/motion/src/magic.tsx) | Characters fly together to form the logo. |  | placeholder |
| [DepthPop](shared/motion/src/magic.tsx) | A result lifts forward in 3D while the background blurs. |  | placeholder |
| [AuroraBackdrop](shared/motion/src/magic.tsx) | Slow looping violet and cyan light with grain. Exported as Aurora today. |  | placeholder |

### LightWave

![LightWave](shared/motion/previews/LightWave.jpg)

Use when: Enter is pressed and the result appears, or one scene becomes another. Avoid when: Two other effects are already in the video.

| Prop | Type | Default | About |
| --- | --- | --- | --- |
| `start` | `number` | `0` | Local frame when it begins. |
| `duration` | `number` | `45` | Frames for the beam to cross. |
| `tilt` | `number` | `12` | Beam angle in degrees, 0 to 40. |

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
| [whoosh_soft_01](shared/motion/public/sfx/whoosh_soft_01.wav) | Soft airy whoosh. | 24 | ready |
| [whoosh_wide_01](shared/motion/public/sfx/whoosh_wide_01.wav) | Medium whoosh with a wide stereo spread. | 33 | ready |
| [whoosh_hard_01](shared/motion/public/sfx/whoosh_hard_01.wav) | Sharp fast whoosh. | 21 | ready |
| [whoosh_reverse_01](shared/motion/public/sfx/whoosh_reverse_01.wav) | Whoosh that builds backwards into a cut. | 30 | ready |
| [whoosh_short_01](shared/motion/public/sfx/whoosh_short_01.wav) | Very short swish. | 12 | ready |
| [ui_pop_01](shared/motion/public/sfx/ui_pop_01.wav) | Small airy pop. | 14 | ready |
| [ui_response_01](shared/motion/public/sfx/ui_response_01.wav) | Warm pluck for a finished response. | 27 | ready |
| [ui_copy_01](shared/motion/public/sfx/ui_copy_01.wav) | Copy confirmation. | 80 | ready |
| [mouse_soft_01](shared/motion/public/sfx/mouse_soft_01.wav) | Soft mouse click. | 10 | ready |
| [build_short_01](shared/motion/public/sfx/build_short_01.wav) | Short riser. | 33 | ready |
| [impact_thud_01](shared/motion/public/sfx/impact_thud_01.wav) | Soft low thud. | 26 | ready |
| [magic_shimmer_01](shared/motion/public/sfx/magic_shimmer_01.wav) | Bright shimmer. | 80 | ready |
| [brand_signature_01](shared/motion/public/sfx/brand_signature_01.wav) | Short sonic logo. | 108 | ready |
| [typing_burst_01](shared/audio/v1/N2-Cherry-KC-1000.wav) | Continuous recorded typing on a real keyboard. | 239 | placeholder |
| [success_chime_01](shared/motion/public/sfx/success_chime_01.wav) | Two-note success chime. | 51 | ready |
| [ui_tick_01](shared/motion/public/sfx/ui_tick_01.wav) | Small dry tap. | 6 | ready |
| error_soft_01 | Soft error cue. No file in the repo yet. |  | placeholder |
| ambience_room_01 | Quiet room tone. No file in the repo yet. |  | placeholder |
| music_calm_01 | Calm looping music bed. No WAV in the repo yet. |  | placeholder |
| music_drop_01 | Energetic music bed with a drop. No WAV in the repo yet. |  | placeholder |
