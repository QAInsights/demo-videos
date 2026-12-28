# Product video asset sources

## Sounds and music

| Assets | Origin and terms |
| --- | --- |
| [Shared audio v1](shared/audio/v1/README.md) | The catalog links each of the eight keyboard takes to its CC0 recording and creator. A1–A4 are independently recorded physical keyboards. The key samples for K1–K10, P1, R1 and D1 come from Unicae Games’ CC0 pack. The catalog identifies synthesis and processing for controls 01–04, S1–S5, F1–F6, P1–P3, R1–R3 and D1–D3. [Checksums](shared/audio/v1/SHA256SUMS) |
| [Feather Wand effects](projects/feather-wand/public/sfx) | The project [sound generator](projects/feather-wand/generate-sfx.mjs) synthesizes tap, launch, send, toggle, chime, success, scroll and four typing sequences for prompt, results, why and rerun. |
| [Feather Wand music and scene cues](projects/feather-wand/public) | Touch.wav is the Feather Wand Touch score. TouchFull.wav and TouchChat.wav are the FullDemo and ChatLaunch arrangements. Landing.wav and PluginSearch.wav accompany the feather landing and plugin search. These are project production assets. Separate distribution terms and original session files for these five masters remain unverified. |
| [MotionStudies](projects/feather-wand/public/motion-studies/mix.wav) | [Mix recipe](projects/feather-wand/src/motion-studies/mix.py) combines Touch, Landing, the [clean Touch intro](projects/feather-wand/src/motion-studies/intro.wav) and v1 cues. |
| [MotionLab](projects/feather-wand/public/motion-lab/soundtrack.flac) | Original synthesized 28-second Touch arrangement with v1 cues 01, 03, S1, S2, S4, S5, F3, P2, R2 and D2. Lossless 48 kHz stereo. |

## Fonts

All bundled font families use the SIL Open Font License 1.1. Include the corresponding copyright and license text when distributing font files.

| Family | Files in [fonts](projects/feather-wand/public/fonts) | License |
| --- | --- | --- |
| [Inter](https://github.com/rsms/inter) | Inter.ttf | [Inter](projects/feather-wand/public/fonts/inter-OFL.txt) |
| [Geist](https://github.com/vercel/geist-font) | Geist.ttf and weights 400, 500, 600, 700 | [Geist](projects/feather-wand/public/fonts/geist-OFL.txt) |
| [Bricolage Grotesque](https://github.com/ateliertriay/bricolage) | Bricolage weights 500, 600, 700, 800 | [Bricolage Grotesque](projects/feather-wand/public/fonts/bricolagegrotesque-OFL.txt) |
| [IBM Plex Mono](https://github.com/IBM/plex) | IBMPlexMono.ttf and Plex.ttf | [IBM Plex](projects/feather-wand/public/fonts/ibmplexmono-OFL.txt) |

## Artwork

The existing icon credits cover [Phosphor](projects/feather-wand/public/icons/LICENSE.txt), [Lucide and Feather](projects/feather-wand/public/demo/Lucide-LICENSE.txt) and [provider and connector marks](projects/feather-wand/public/demo/marks/NOTICE.md). The older ChatLaunch and FullDemo provider lists include the Apple on-device mark from Lobe Icons. Exclude Apple artwork, system sounds and SF fonts from new kit assets. Use product-owned marks or licensed alternatives.
