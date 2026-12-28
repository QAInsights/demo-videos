# Shared sound library v1

42 stereo WAVs, 48 kHz, 16-bit PCM. Clip IDs match the review soundboard. This version is frozen. Put future revisions in a new version directory so an existing cut can always use the same samples.

| IDs | Sounds |
| --- | --- |
| A1–A4 | Apple Keyboard, Magic Keyboard 2 with Enter, MacBook Pro 2018 and 2021 |
| N1–N2 | Laptop and Cherry KC 1000 |
| M2–M3 | Cherry MX Brown and Blue |
| 01–04 | Tap, switch, send and scroll |
| S1–S5 | Soft, wide, hard and reverse swooshes, short swish |
| F1–F6 | Air, Velvet and Bloom fade pairs, each ordered in then out |
| P1–P3 | Panel opening |
| R1–R3 | Response ready |
| D1–D3 | Success |
| K1–K10 | Eight individual keys, Space and Enter |

## Use in Remotion

Copy the chosen WAVs into the product's `public/sfx/` folder. For example, use `staticFile("sfx/S1-soft-swoosh.wav")` for the soft swoosh. Set levels in the composition. Use the recorded typing for a continuous passage at its natural pace. For exact text sync, place individual key sounds on the same frames as the characters. At 60 fps each frame spans 800 samples.

Verify the WAVs from this directory with `shasum -a 256 -c SHA256SUMS` or `sha256sum -c SHA256SUMS`.

## Sources

The following recordings are [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The Apple and mechanical clips use Freesound's HQ MP3 previews. The edits include trimming, rumble removal, equalization, dynamics, stereo balance, fades and level matching. The takes retain their recorded speed.

| ID | Recording and creator |
| --- | --- |
| A1 | [Story Typing Apple Keyboard by codewordduke](https://freesound.org/people/codewordduke/sounds/761029/) |
| A2 | [dh key collection by MinecraftM153 / dhunHERO](https://freesound.org/people/MinecraftM153/sounds/634107/) |
| A3 | [Computer Keyboard Typing by matthews_sounds](https://freesound.org/people/matthews_sounds/sounds/468973/) |
| A4 | [Typing on Laptop Keyboard by justamudkip](https://freesound.org/people/justamudkip/sounds/853601/) |
| N1 | [Typing Soundeffect by johndekale](https://opengameart.org/content/typing-soundeffect) |
| N2 | [Keyboard Soundpack 1 by Unicae Games](https://opengameart.org/content/keyboard-soundpack-1-typing-and-single-keystrokes), Human Typing 006 |
| M2 | [Mechanical Keyboard Cherry MX Brown by majod](https://freesound.org/people/majod/sounds/400167/) |
| M3 | [Typing on a keyboard by SamsterBirdies](https://freesound.org/people/SamsterBirdies/sounds/489424/) |

K1–K10, P1, R1 and D1 also use individual keys from Unicae Games' CC0 pack, with pitch, envelope, filter and timing edits. Space and Enter are designed variations. P1 includes a synthesized slide.

Controls 01–04 are mastered versions of the [Feather Wand effects](../../../projects/feather-wand/generate-sfx.mjs). S1–S5, F1–F6, P2–P3, R2–R3 and D2–D3 are original synthesized effects for this workspace.
