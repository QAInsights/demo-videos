# Product audio v2

Run `python3 compose.py` with NumPy 2.2.6 and SciPy 1.15.3. This produces 59 stereo PCM16 WAVs at 48 kHz in renders, including 20 named copies of locked cues. From renders, run `sha256sum -c ../SHA256SUMS` to compare with the reference build. The generated manifest checks local renders across platforms.

## Sources

- **Keyboard** uses K1–K10 from [v1](../v1/README.md) and a 1.1 second excerpt of N2, Unicae Games' [CC0 Keyboard Soundpack](https://opengameart.org/content/keyboard-soundpack-1-typing-and-single-keystrokes). Space and Enter are designed variants.
- **Whooshes** use S1 through S5 in order of soft, medium (wide), hard, reverse and short. UI slide, pop, response, success and toggle use P1, P3, R2, D2 and 02. See the v1 credits for each source.
- **All other effects and music** are original synthesis for this workspace in compose.py. This includes the modeled mouse clicks, room tone, impacts, signature and all four tracks. No external music samples. These assets follow the project's distribution terms. The CC0 grant above applies to the source recordings.
- The cues folder contains the example subset and a 224 kbps AAC encode of music_drop_30 made with FFmpeg. To replace the bed, run `ffmpeg -i renders/music_drop_30.wav -c:a aac -b:a 224k cues/bed.m4a`.

The 120 BPM beds drop at four seconds. Loop the calm track every 16 seconds. Place brand_signature_01 under the final landing. Use music under commands with key_enter_01 at submission, or opt into synchronized key taps. Use mouse press and release for drags, and one complete click for taps.
