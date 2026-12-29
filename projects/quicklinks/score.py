"""Score the board, lift gestures and feature melody on one 120 BPM grid."""
import json
import shutil
import sys
from pathlib import Path

import numpy as np
from scipy.signal import fftconvolve
from scipy.io import wavfile

HERE = Path(__file__).resolve().parent
SHARED = HERE.parents[1] / "shared"
sys.path.insert(0, str(SHARED / "audio/v2"))
sys.dont_write_bytecode = True
from compose import OUT, RATE, air, effects, note, place, time

cue = json.loads((HERE / "src/timeline.json").read_text())
font = "CabinetGrotesk-Extrabold.woff2"
shutil.copyfile(SHARED / "motion/public/fonts" / font, HERE / "public" / font)
effects()

music = np.zeros((cue["duration"] * RATE, 2))
foley = np.zeros_like(music)


def sample(name, at, level, pan=0):
    rate, clip = wavfile.read(OUT / (name + ".wav"))
    assert rate == RATE
    place(foley, clip.astype(float) / 32768, at, level, pan)


def keys(midi, at, level, pan=0, decay=.28, attack=.005):
    """Soft felt attack, detuned stereo partials and dotted-eighth echoes."""
    hz = 440 * 2 ** ((midi - 69) / 12)
    length = min(6 * decay, 4.8)
    voice = note(hz, length, attack, decay, .18)
    voice *= np.minimum(1, (length - time(length)) * 10)
    place(music, voice, at, level, pan)
    place(music, note(hz * 1.002, length, attack + .008, decay, .06),
          at + .014, level * .36, -pan)
    for offset, gain in [(.375, .13), (.75, .058)]:
        place(music, voice, at + offset, level * gain, -pan)


# Two bars per voicing. Thin the drums for close-ups, the search and the landing.
harmony = [
    (33, 52, 59, 61, 68), (28, 52, 56, 63, 66),
    (30, 49, 57, 64, 68), (26, 50, 57, 61, 64)
]
for bar in range(28):
    at = 2 * bar
    root, *chord = harmony[(bar // 2) % 4]
    for i, pitch in enumerate(chord):
        keys(pitch, at + i * .018, .065, -.63 + .42 * i, 1.36, .18)
    if at >= 50:
        continue
    sparse = bar in (0, 1, 6, 7, 14, 16, 22)
    sequence = [2, 1, 3, 2, 1] if bar % 2 else [0, 2, 1, 3, 2]
    for i, delay in enumerate([0, .375, .75, 1.25, 1.75]):
        if sparse and i % 2:
            continue
        keys(chord[sequence[i]] + 12, at + delay, .108 if not i else .067,
             .28 * (-1) ** i, .25 if sparse else .14)
    if at < 4:
        continue
    for beat in ([0] if sparse else [0, .75, 1, 1.5]):
        bass = 440 * 2 ** ((root - 69) / 12)
        place(music, note(bass, .54, .023, .19, .56), at + beat, .28)
    for beat in ([0] if sparse else [0, 1]):
        t = time(.36)
        kick = np.sin(2 * np.pi * (53 * t + 2.65 * (1 - np.exp(-35*t))))
        place(music, kick * np.exp(-14*t), at + beat, .37)
        if not sparse:
            place(music, air(.16, [560, 5500]) * np.exp(-36*time(.16)),
                  at + beat + .5, .048, -.14)
            for offbeat in [.25, .75]:
                place(music, air(.11, [6100, 11200]) * np.exp(-55*time(.11)),
                      at + beat + offbeat, .019, .33)

# Soft movement cues lead the camera. Each press stays separate from the drop.
for at in [.34, 4.53, 10.23, 12.55, 17.83, 23.28, 28.43, 34.3, 37.87, 45.21, 46.57, 49.99, 54.45]:
    sample("whoosh_soft_01", at - .21, .235 if at < 40 else .29)
for start, end, pan in [
    ("pickGit", "dropGit", -.26), ("pickLink", "dropLink", .27),
    ("reorder", "pin", .13), ("pickColumn", "dropColumn", -.33),
]:
    sample("mouse_press_01", cue[start], .9, -pan)
    sample("whoosh_medium_01", (cue[start] + cue[end]) / 2 - .21, .32, pan)
    sample("mouse_release_02", cue[end], .8, pan)
    sample("impact_thud_01", cue[end], .24, pan)
    sample("ui_pop_01", cue[end] - .06, .32, pan)
for event in ["add", "url", "save"]:
    sample("mouse_crisp_02", cue[event], .92, .09)
for i in range(7):
    sample(f"key_soft_0{i+1}", cue["name"] + i/9, .38)
for at in [cue["url"] + .18, cue["search"], 29.75, 29.93, cue["escape"], cue["newTab"]]:
    sample("key_enter_01", at, .5)
for at in [12.14, 17.25, 29.98, 44.83]:
    sample("whoosh_short_01", at - .074, .26)
for at, pitch in [(5, 76), (17.31, 76), (22, 80), (26.5, 81), (41.5, 80), (45.5, 81)]:
    keys(pitch, at, .124, .05, .47)

# The seven cards resolve on E, with a shared harmonic tail under the logo.
for i, pitch in enumerate([76, 80, 83, 85, 83, 78, 76]):
    at = cue["roll"] + i * cue["beat"]
    pan = .27 * (-1)**i
    sample("whoosh_short_01", at - .165, .18 + (i % 3) * .024, -pan)
    keys(pitch, at, .19, pan, .34)
    keys(pitch - 12, at, .115, -pan, .29)
    place(music, note(110 if i < 3 else 82.41, .51, .009, .15), at, .21)
sample("impact_thud_01", cue["land"], .31)
for i, pitch in enumerate([69, 76, 80, 83, 88]):
    keys(pitch, cue["land"] + .104 * i, .165 - .017*i, -.33 + .16*i, .82)
for i, pitch in enumerate([45, 52, 59, 61]):
    keys(pitch, cue["land"] + .15, .068, -.54 + .36*i, 1.33, .29)
# A short stereo room keeps the attack of each key clear. Keep clicks dry.
for channel in range(2):
    t = time(1.65)
    room = air(1.65, [320, 4800]) * np.exp(-4.4 * t)
    room[:1100] = 0
    room /= np.linalg.norm(room)
    wet = fftconvolve(music[:, channel], room)[:len(music)]
    music[:, channel] += .23 * wet
mix = np.tanh((music + foley) * 1.32)
mix[-RATE:] *= np.linspace(1, 0, RATE)[:, None]
wavfile.write(HERE / "public/score.wav", RATE, np.rint(mix * 32767).astype("<i2"))
