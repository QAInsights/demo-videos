"""Rebuild the 60 fps MotionStudies soundtrack from the checked-in stereo stems."""

import wave
from pathlib import Path

import numpy as np


SOURCE = Path(__file__).resolve().parent
PROJECT = SOURCE.parents[1]
PUBLIC = PROJECT / "public"
LIBRARY = PROJECT.parents[1] / "shared/audio/v1"
SAMPLES_PER_FRAME = 48000 // 60
FRAMES = 1110

# Frame, library clip, gain. Only Enter accompanies the terminal animation.
CUES = [
    (0, "F3-velvet-fade-in", 1.15),
    (449, "K10-enter", 0.67),
    (455, "S1-soft-swoosh", 0.8),
    (495, "03-send", 0.43),
    (597, "S5-short-swish", 0.52),
    (645, "01-tap", 1.23),
    (657, "03-send", 0.73),
    (680, "S1-soft-swoosh", 0.52),
    (709, "R2-warm-pluck", 1.18),
    (895, "S1-soft-swoosh", 0.45),
]


def read(path):
    with wave.open(str(path), "rb") as wav:
        if wav.getparams()[:3] != (2, 2, 48000):
            raise ValueError(f"Expected 48 kHz stereo 16-bit PCM in {path}")
        data = wav.readframes(wav.getnframes())
        return np.frombuffer(data, "<i2").reshape(-1, 2) / 32768


def soundtrack():
    frames = np.arange(SAMPLES_PER_FRAME * FRAMES) / SAMPLES_PER_FRAME
    gain = np.interp(
        frames,
        [0, 8, 164, 188, 450, 635, 657, 700, 728, 860, 905, 995, 1080, 1100, 1109],
        [.26, .38, .40, .39, .39, .29, .31, .28, .39, .42, .35, .38, .13, .025, 0],
    )
    mix = read(PUBLIC / "Touch.wav")[:len(frames)] * gain[:, None]

    # Skip the interaction sounds baked into the first three seconds of Touch.
    intro = read(SOURCE / "intro.wav")
    blend = np.clip((frames[:len(intro)] - 180) / 10, 0, 1)[:, None]
    mix[:len(intro)] = (
        intro * gain[:len(intro), None] * np.cos(blend * np.pi / 2)
        + mix[:len(intro)] * np.sin(blend * np.pi / 2)
    )

    # The chime is 135 frames into the stem. The feather lands at frame 979.
    start = (979 - 135) * SAMPLES_PER_FRAME
    tail = frames[start:]
    landing = read(PUBLIC / "Landing.wav")[:len(tail)]
    mix[start:] *= np.interp(tail, [894, 933, 969], [1, .74, 0])[:, None]
    mix[start:] += landing * np.interp(
        tail, [895, 930, 970, 1060, 1108], [0, .39, .45, .43, 0]
    )[:, None]

    for frame, clip, volume in CUES:
        data = read(LIBRARY / f"{clip}.wav")
        if clip == "K10-enter":
            kernel = np.hanning(14)
            data = np.stack([
                np.convolve(channel, kernel / kernel.sum(), mode="same")
                for channel in data.T
            ], axis=1)
        start = frame * SAMPLES_PER_FRAME
        mix[start:start + len(data)] += data * volume
    mix *= .76 / np.abs(mix).max()
    return np.round(mix * 32767).astype("<i2").tobytes()


if __name__ == "__main__":
    audio = soundtrack()
    with wave.open(str(PUBLIC / "motion-studies/mix.wav"), "wb") as output:
        output.setparams((2, 2, 48000, 0, "NONE", "not compressed"))
        output.writeframes(audio)
