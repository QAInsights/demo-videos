# Product video asset sources

## Catalog sounds

**Rob the Bots.** The [score generator](projects/rob-the-bots/src/premiere/music.py) isolates these repository-owned synthesis cues before mixing the instruments and reverb. Run `python music.py --sfx` in `projects/rob-the-bots/src/premiere` to export the 48 kHz stereo WAVs.

| Id | Source |
| --- | --- |
| `robot_step_01` | Telly's heel and toe |
| `robot_march_01` | Six staggered footfalls |
| `robot_chirp_01` | Opening LED chirps |
| `robot_jump_01` | Launch motor and rising air |
| `robot_landing_01` | Beacon landing |
| `robot_servo_01` | Head turn |
| `robot_question_01` | Rooftop question and shrug |
| `robot_answer_01` | Three-note answer |
| `robot_hover_01` | Hover drive ignition |
| `robot_flyby_01` | Descending pass |

**Plugin Parade.** The [foley generator](projects/qainsights/foley.py) uses original synthesis owned by this repository. Three cues also use the CC0 keyboard recordings listed below. Regenerate these stereo files with `python3 score.py --export-cues` in `projects/qainsights`.

| Id | Source |
| --- | --- |
| `signal_exchange_01` | Countdown rank 10 |
| `paper_feed_01` | Countdown rank 9, Enter (CC0) |
| `plot_points_01` | Countdown rank 8 |
| `typing_submit_01` | Countdown rank 7, Soft keys 01–05 and Enter (CC0) |
| `signal_split_01` | Countdown rank 6 |
| `monitor_pulse_01` | Countdown rank 5 |
| `clock_timeout_01` | Countdown rank 4, Soft keys 01–04 (CC0) |
| `motor_ramp_01` | Countdown rank 3 |
| `bell_trio_01` | Countdown rank 2 |
| `crown_landing_01` | Victory |
| `brush_feather_01` | Feather |
| `ribbon_sweep_01` | Ribbon |
| `mallet_answer_01` | Answer |

`node scripts/validate.mjs` fails if a sound file in [the catalog](CATALOG.md) is missing from these tables.

**CC0 1.0.** All come from [Keyboard Soundpack 1 by Unicae Games](https://opengameart.org/content/keyboard-soundpack-1-typing-and-single-keystrokes), edited as described in the [v1 catalog](shared/audio/v1/README.md).

| Id | Source |
| --- | --- |
| `key_soft_01` | [K1](shared/audio/v1/K1-soft-key-1.wav) |
| `key_soft_02` | [K2](shared/audio/v1/K2-soft-key-2.wav) |
| `key_soft_03` | [K3](shared/audio/v1/K3-soft-key-3.wav) |
| `key_soft_04` | [K4](shared/audio/v1/K4-soft-key-4.wav) |
| `key_soft_05` | [K5](shared/audio/v1/K5-soft-key-5.wav) |
| `key_soft_06` | [K6](shared/audio/v1/K6-soft-key-6.wav) |
| `key_soft_07` | [K7](shared/audio/v1/K7-soft-key-7.wav) |
| `key_soft_08` | [K8](shared/audio/v1/K8-soft-key-8.wav) |
| `key_space_01` | [K9](shared/audio/v1/K9-space.wav), a designed variation |
| `key_enter_01` | [K10](shared/audio/v1/K10-enter.wav), a designed variation |
| `ui_slide_01` | [P1](shared/audio/v1/P1-felt-slide.wav), a key recording with a synthesized slide |
| `typing_burst_01` | [N2](shared/audio/v1/N2-Cherry-KC-1000.wav), 1.1 seconds of Human Typing 006 |

**Original synthesis for this repository.** No external samples. The repository owns these and has approved them for kit videos. No CC0 grant has been made, so do not redistribute them as free sounds.

| Id | Source |
| --- | --- |
| `bookmark_chime_01` | [Quick Links save chime](projects/quicklinks/score.py) |
| `key_marimba_01` | [Quick Links typing pop](projects/quicklinks/score.py) |
| `whoosh_flight_01` | [Quick Links flight swoosh](projects/quicklinks/score.py) |
| `theme_swatches_01` | [Quick Links theme phrase](projects/quicklinks/score.py) |
| `ui_peek_01` | [Quick Links bunny entrance](projects/quicklinks/score.py) |
| `logo_landing_01` | [Quick Links closing chord](projects/quicklinks/score.py) |
| `piano_key_01` | [Prompticon felt-piano keystrokes](projects/prompticon/scripts/generate_piano_keys.mjs) |
| `piano_key_02` | [Prompticon felt-piano keystrokes](projects/prompticon/scripts/generate_piano_keys.mjs) |
| `piano_key_03` | [Prompticon felt-piano keystrokes](projects/prompticon/scripts/generate_piano_keys.mjs) |
| `piano_key_04` | [Prompticon felt-piano keystrokes](projects/prompticon/scripts/generate_piano_keys.mjs) |
| `piano_key_05` | [Prompticon felt-piano keystrokes](projects/prompticon/scripts/generate_piano_keys.mjs) |
| `piano_key_06` | [Prompticon felt-piano keystrokes](projects/prompticon/scripts/generate_piano_keys.mjs) |
| `piano_enter_01` | [Prompticon felt-piano keystrokes](projects/prompticon/scripts/generate_piano_keys.mjs) |
| `whoosh_soft_01` | [S1-soft-swoosh.wav](shared/audio/v1/S1-soft-swoosh.wav) |
| `whoosh_wide_01` | [S2-wide-swoosh.wav](shared/audio/v1/S2-wide-swoosh.wav) |
| `whoosh_hard_01` | [S3-hard-swoosh.wav](shared/audio/v1/S3-hard-swoosh.wav) |
| `whoosh_reverse_01` | [S4-reverse-swoosh.wav](shared/audio/v1/S4-reverse-swoosh.wav) |
| `whoosh_short_01` | [S5-short-swish.wav](shared/audio/v1/S5-short-swish.wav) |
| `ui_pop_01` | [P3-air-pocket.wav](shared/audio/v1/P3-air-pocket.wav) |
| `ui_response_01` | [R2-warm-pluck.wav](shared/audio/v1/R2-warm-pluck.wav) |
| `ui_copy_01` | [ui_copy_01.wav](shared/audio/v2/cues/ui_copy_01.wav) |
| `mouse_soft_01` | [mouse_soft_01.wav](shared/audio/v2/cues/mouse_soft_01.wav) |
| `build_short_01` | [build_short_01.wav](shared/audio/v2/cues/build_short_01.wav) |
| `impact_thud_01` | [impact_thud_01.wav](shared/audio/v2/cues/impact_thud_01.wav) |
| `magic_shimmer_01` | [magic_shimmer_01.wav](shared/audio/v2/cues/magic_shimmer_01.wav) |
| `brand_signature_01` | [brand_signature_01.wav](shared/audio/v2/cues/brand_signature_01.wav) |
| `success_chime_01` | [D2-open-fifth.wav](shared/audio/v1/D2-open-fifth.wav) |
| `ui_tick_01` | [01-tap.wav](shared/audio/v1/01-tap.wav) |
| `ui_toggle_01` | [02-toggle.wav](shared/audio/v1/02-toggle.wav) |
| `mouse_crisp_01` | mouse_crisp_01 in [compose.py](shared/audio/v2/compose.py) |
| `mouse_double_01` | mouse_double_01 in [compose.py](shared/audio/v2/compose.py) |
| `build_long_01` | build_long_01 in [compose.py](shared/audio/v2/compose.py) |
| `build_suction_01` | build_suction_01 in [compose.py](shared/audio/v2/compose.py) |
| `impact_hit_01` | impact_hit_01 in [compose.py](shared/audio/v2/compose.py) |
| `impact_sub_01` | impact_sub_01 in [compose.py](shared/audio/v2/compose.py) |
| `magic_sparkle_01` | magic_sparkle_01 in [compose.py](shared/audio/v2/compose.py) |
| `error_soft_01` | status_error_01 in [compose.py](shared/audio/v2/compose.py) |
| `ambience_room_01` | ambience_room_01 in [compose.py](shared/audio/v2/compose.py) |
| `ambience_pad_01` | ambience_pad_01 in [compose.py](shared/audio/v2/compose.py) |
| `music_calm_01` | music_calm_loop in [compose.py](shared/audio/v2/compose.py) |
| `music_drop_01` | music_drop_30 in [compose.py](shared/audio/v2/compose.py) |

## Sounds and music

The [Rob the Bots score](projects/rob-the-bots/src/premiere/music.py) uses [VSCO 2 Community Edition](https://github.com/sgossner/VSCO-2-CE/tree/52ceb8232052f43e60090dbdccc6eff7d0252ac2) instrument recordings under [CC0](https://github.com/sgossner/VSCO-2-CE/blob/52ceb8232052f43e60090dbdccc6eff7d0252ac2/LICENSE), original robot sounds and the shared `mouse_soft_01` click.

[Plugin Parade](projects/qainsights/score.py) pairs an original electronic instrumental with [synthesized picture cues](projects/qainsights/foley.py), including mallets, brass, paper, brushes and a rising motor. It reuses the shared soft keys 01–05, Enter, reverse whoosh, suction build, thud, hit, sparkle and UI pop listed above. The QAInsights project regenerates the 48 kHz stereo mix from source.

[FeatherDrift](shared/motion/public/drift.flac) uses re-timed synthesized swishes, a soft impact and chimes at 2.85 s. The [production mix](shared/motion/public/drift-production.flac) adds seconds 10–15 from the original v2 `music_calm_loop`. Music falls to 33% level from 2.53–2.80 s, holds through 3.64 s, recovers by 4.14 s and fades out by 4.97 s.

The new [isolated feather cue](shared/motion/public/feather-landing.flac) is original synthesis for Feather Wand, re-rendered from the Agent score's swish, drop, foot and bell functions. Three filtered noise sweeps follow the descent. The landing combines a soft impact with three sine chimes at frame 79 and two 86 ms offsets. This cue uses no backing track or sampled instruments.

The [v2 catalog](shared/audio/v2/README.md) maps the 59 WAVs to the original [synthesis and arrangement](shared/audio/v2/compose.py) and CC0 keyboard recordings. The gallery and teasers use the catalog sounds listed above. The [reference checksums](shared/audio/v2/SHA256SUMS) cover the WAV masters.

The older Touch scoring tools reference [VCSL](https://github.com/sgossner/VCSL/blob/master/LICENSE) and [VSCO 2 Community Edition](https://github.com/sgossner/VSCO-2-CE/blob/master/LICENSE). Both sample libraries use CC0. Verification of each legacy master and its separate distribution terms is still open.

| Assets | Origin and terms |
| --- | --- |
| [Shared audio v1](shared/audio/v1/README.md) | The catalog links each of the eight keyboard takes to its CC0 recording and creator. A1–A4 are independently recorded physical keyboards. The key samples for K1–K10, P1, R1 and D1 come from Unicae Games’ CC0 pack. The catalog identifies synthesis and processing for controls 01–04, S1–S5, F1–F6, P1–P3, R1–R3 and D1–D3. [Checksums](shared/audio/v1/SHA256SUMS) |
| [Feather Wand effects](projects/feather-wand/public/sfx) | The project [sound generator](projects/feather-wand/generate-sfx.mjs) synthesizes tap, launch, send, toggle, chime, success, scroll and four typing sequences for prompt, results, why and rerun. |
| [Feather Wand music and scene cues](projects/feather-wand/public) | Touch.wav is the Feather Wand Touch score. TouchFull.wav and TouchChat.wav are the FullDemo and ChatLaunch arrangements. Landing.wav and PluginSearch.wav accompany the feather landing and plugin search. These are project production assets. Separate distribution terms and original session files for these five masters remain unverified. |
| [MotionStudies](projects/feather-wand/public/motion-studies/mix.wav) | [Mix recipe](projects/feather-wand/src/motion-studies/mix.py) combines Touch, Landing, the [clean Touch intro](projects/feather-wand/src/motion-studies/intro.wav) and v1 cues. |
| [MotionLab](projects/feather-wand/public/motion-lab/soundtrack.flac) | Original synthesized 28-second Touch arrangement with v1 cues 01, 03, S1, S2, S4, S5, F3, P2, R2 and D2. Lossless 48 kHz stereo. |

## Fonts

Rob the Bots bundles Onest Latin under the [SIL Open Font License](projects/rob-the-bots/src/premiere/public/Onest-OFL.txt).

Plugin Parade bundles [DM Sans](https://github.com/google/fonts/tree/main/ofl/dmsans) with its [SIL Open Font License 1.1](projects/qainsights/public/DMSans-OFL.txt).

**TypeCard and the default studio preset** use [Cabinet Grotesk ExtraBold](https://www.fontshare.com/fonts/cabinet-grotesk), [Switzer Regular and Medium](https://www.fontshare.com/fonts/switzer) and [Commit Mono 1.43 Regular](https://github.com/eigilnikolajsen/commit-mono/tree/main/src/fonts/fontlab). FeatherDrift pairs Cabinet Grotesk with Manrope Medium. The [ITF Free Font License](https://www.fontshare.com/licenses) v2 permits commercial video output. Each external editor gets Cabinet Grotesk and Switzer directly from Fontshare via the [local setup script](shared/motion/scripts/fonts.py). Exclude the public/fonts directory and built site from redistributed source archives.

All bundled font families use the SIL Open Font License 1.1. Include the corresponding copyright and license text when distributing font files.

The setup script also downloads Commit Mono, which uses the SIL Open Font License 1.1. The older presets bundle Latin WOFF2 files from Fontsource 5.3.1 with [individual OFL notices](shared/motion/public/legacy-fonts).

- **EndCardStudy** — [Syne Bold](https://fontsource.org/fonts/syne) and [Manrope Medium](https://fontsource.org/fonts/manrope), selected from [Typewolf's free list](https://www.typewolf.com/google-fonts)

- **A** — [Funnel Display](https://fontsource.org/fonts/funnel-display) and [Martian Mono](https://fontsource.org/fonts/martian-mono)
- **B** — [Zalando Sans Expanded](https://fontsource.org/fonts/zalando-sans-expanded) and [Fragment Mono](https://fontsource.org/fonts/fragment-mono)
- **C** — [Schibsted Grotesk](https://fontsource.org/fonts/schibsted-grotesk) and [Azeret Mono](https://fontsource.org/fonts/azeret-mono)

| Family | Files in [fonts](projects/feather-wand/public/fonts) | License |
| --- | --- | --- |
| [Inter](https://github.com/rsms/inter) | Inter.ttf | [Inter](projects/feather-wand/public/fonts/inter-OFL.txt) |
| [Geist](https://github.com/vercel/geist-font) | Geist.ttf and weights 400, 500, 600, 700 | [Geist](projects/feather-wand/public/fonts/geist-OFL.txt) |
| [Bricolage Grotesque](https://github.com/ateliertriay/bricolage) | Bricolage weights 500, 600, 700, 800 | [Bricolage Grotesque](projects/feather-wand/public/fonts/bricolagegrotesque-OFL.txt) |
| [IBM Plex Mono](https://github.com/IBM/plex) | IBMPlexMono.ttf and Plex.ttf | [IBM Plex](projects/feather-wand/public/fonts/ibmplexmono-OFL.txt) |

## Artwork

[Fletch](https://github.com/QAInsights/fletch/tree/3510618ce09e2b7212fe37cef243dca56695665a/community) supplies the CC0 arrow and link drawings and their hotspots. Keep the notices with [Robot](shared/motion/public/fletch/robot/LICENSE.txt), [Dot Matrix](shared/motion/public/fletch/dot-matrix/LICENSE.txt), [Mercury](shared/motion/public/fletch/mercury/LICENSE.txt) and [Neon](shared/motion/public/fletch/neon/LICENSE.txt), which credits Kenney's Cursor Pack.

The five [Telly poses](shared/motion/content/robots) and [customizer artwork](projects/rob-the-bots/src/premiere/public/editor) use [Rob the Bots](https://github.com/QAInsights/robo-mascots/tree/f3db40350127d72c26c4e2cc79650de2263a7b7a) under the [MIT license](shared/motion/content/robots/LICENSE.txt). The original Blender rigs use five New York photographs under the Unsplash License and CC0 Poly Haven asphalt textures and lighting. See [photographers, assets and terms](projects/rob-the-bots/BRIEF.md#sources).

VSCodeCheckout uses Microsoft's [Visual Studio Code icon](https://code.visualstudio.com/assets/branding/code-stable.png) to identify the editor. See the [brand guidelines](https://code.visualstudio.com/brand). The Grafana settings capture renders the [Feather Wand connector component](https://github.com/QAInsights/vscode-feather-wand/blob/main/src/webview/components/settings/ConnectorsSettings.tsx) with sample configuration data.

The Feather Wand example uses the project's [feather](projects/feather-wand/public/feather-wand.png) and a 25 × 25 sample of its alpha mask for particle positions. Replace both for another brand.

The existing icon credits cover [Phosphor](projects/feather-wand/public/icons/LICENSE.txt), [Lucide and Feather](projects/feather-wand/public/demo/Lucide-LICENSE.txt) and [provider and connector marks](projects/feather-wand/public/demo/marks/NOTICE.md). The older ChatLaunch and FullDemo provider lists include the Apple on-device mark from Lobe Icons. Exclude Apple artwork, system sounds and SF fonts from new kit assets. Use product-owned marks or licensed alternatives.

## Feature icons

The [feature SVGs](shared/motion/public/features) use Hugeicons under the [MIT license](shared/motion/public/features/LICENSE.txt). Include the notice when copying icons.
