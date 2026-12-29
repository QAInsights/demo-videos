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
from compose import OUT, RATE, air, effects, note, place, save, time

cue = json.loads((HERE / "src/timeline.json").read_text())
font = "CabinetGrotesk-Extrabold.woff2"
shutil.copyfile(SHARED / "motion/public/fonts" / font, HERE / "public" / font)
shutil.copytree(SHARED / "motion/public/features", HERE / "public/features", dirs_exist_ok=True)
effects()

music = np.zeros((round(cue["duration"] * RATE), 2))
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
for bar in range(int(np.ceil(cue["land"] / 2))):
    at = 2 * bar
    root, *chord = harmony[(bar // 2) % 4]
    for i, pitch in enumerate(chord):
        keys(pitch, at + i * .018, .065, -.63 + .42 * i, 1.36, .18)
    if at >= cue["roll"] - .5:
        continue
    sparse = bar in (1, 6, 7, 14, 16, 22, 25, 27, 29)
    sequence = [2, 1, 3, 2, 1] if bar % 2 else [0, 2, 1, 3, 2]
    for i, delay in enumerate([0, .375, .75, 1.25, 1.75]):
        if sparse and i % 2:
            continue
        keys(chord[sequence[i]] + 12, at + delay, .108 if not i else .067,
             .28 * (-1) ** i, .25 if sparse else .14)
    if at == 2:
        continue
    for beat in ([0] if sparse else [0, .75, 1, 1.5]):
        bass = 440 * 2 ** ((root - 69) / 12)
        place(music, note(bass, .54, .023, .19, .56), at + beat, .31)
    for beat in ([0] if sparse else [0, 1]):
        t = time(.36)
        kick = np.sin(2 * np.pi * (53 * t + 2.65 * (1 - np.exp(-35*t))))
        place(music, kick * np.exp(-14*t), at + beat, .39)
        if not sparse:
            place(music, air(.16, [560, 5500]) * np.exp(-36*time(.16)),
                  at + beat + .5, .061, -.14)
            for offbeat in [.25, .75]:
                place(music, air(.11, [6100, 11200]) * np.exp(-55*time(.11)),
                      at + beat + offbeat, .026, .33)

    if not sparse:
        # Syncopated octave bass and short chord stabs answer the downbeats.
        for beat in [.375, 1.625]:
            place(music, note(2 * bass, .33, .007, .09, .52), at + beat, .146)
        for beat in [.25, 1.125]:
            for i, pitch in enumerate(chord):
                keys(pitch, at + beat + .006*i, .078, -.36 + .24*i, .087, .008)


def swoosh(peak, length, level, pan=0):
    """Pan a low rush and a brighter delayed air layer along each flight."""
    t = time(length)
    phase = t / length
    swell = np.sin(np.pi * phase) ** 3
    wind = air(length, [185, 940]) + .52 * air(length, [1400, 7400]) * phase
    stereo = np.column_stack((wind, np.roll(wind, 15)))
    balance = pan * (2 * phase - 1)
    stereo *= np.sqrt(np.column_stack((1 - balance, 1 + balance)))
    place(foley, stereo * swell[:, None], peak - length/2, level)


def chime(at, pitch, pan):
    """A glassy bell blooms just behind the contact transient."""
    hz = 440 * 2 ** ((pitch - 69) / 12)
    for ratio, level, decay in [(1, .148, .18), (2.003, .049, .1), (3.02, .016, .065)]:
        place(foley, note(hz * ratio, 1.12, .003, decay, .04), at + .009, level, pan)
    keys(pitch + 7, at + .082, .066, -pan, .2)


def type_pop(at, pitch):
    # Muted marimba taps replace the mechanical keyboard samples.
    hz = 440 * 2 ** ((pitch - 69) / 12)
    t = time(.22)
    tone = np.sin(2 * np.pi * hz * (t + .002 * (1 - np.exp(-130*t))))
    place(foley, tone * np.exp(-39*t) * (1 - np.exp(-1100*t)), at, .165, .12)
    place(foley, note(hz * 2.9, .15, .001, .014, .04), at, .038, -.09)


# Save one link, then bury it under a quick run of other bookmarks.
sample("mouse_crisp_02", cue["bookmark"], .76)
chime(cue["bookmark"], 83, 0)
swoosh(1.21, 1.18, .058, .58)
for i, at in enumerate(cue["pile"]):
    pan = .42 * (-1) ** (i + 1)
    sample("ui_pop_01", at, .48, pan)
    sample("whoosh_short_01", at - .15, .37, pan)
sample("impact_thud_01", cue["question"], .68)
keys(64, cue["question"], .2, 0, .4)

for at in [3.14, 6.94, 9.27, 10.61, 12.44, 17.38, 18.79,
           21.64, 26.54, 28.55, 34.07, 37.76, 41.26, 44.88, 45.94,
           48.69, 50.22, 52.89, 54.46, 55.82, 56.92, 59.21, 59.94,
           61.24, cue["roll"] - .39, cue["end"] + .29]:
    swoosh(at, .57, .055 if at in (3.14, 6.94, cue["roll"] - .39) else .038)
    sample("whoosh_soft_01", at - .16, .56)

# Break for the title, rush into the name and bring back the full board.
sample("whoosh_reverse_01", 3.54, 1.2)
swoosh(3.96, .77, .068, .8)
sample("impact_thud_01", 4.02, .78)
for i, pitch in enumerate([64, 71, 76, 78, 80, 83]):
    keys(pitch, 4 + i * .085, .16, -.58 + .22*i, .46)
sample("whoosh_short_01", 7.08, .78)
for i, pitch in enumerate([66, 71, 76, 80]):
    keys(pitch, 7.24 + i * .035, .126, -.5 + i*.32, .27)

for start, end, pan, pitch in [
    ("pickLink", "dropLink", .38, 83),
    ("pickColumn", "dropColumn", -.57, 80),
]:
    sample("mouse_press_01", cue[start], .88, -pan)
    chime(cue[start], pitch, -pan)
    column = start == "pickColumn"
    peak = 39.39 if column else (cue[start] + cue[end]) / 2 + .05
    swoosh(peak, 1.38 if column else .84, .069, pan)
    sample("whoosh_medium_01", peak - .24, .94, pan)
    sample("mouse_release_02", cue[end], .83, pan)
    sample("impact_thud_01", cue[end], .47, pan)
    keys(pitch - 7, cue[end], .18, pan, .35)
    keys(pitch + 5, cue[end] + .06, .092, -pan, .27)
swoosh((cue["pin"] + cue["pinned"]) / 2, .83, .059, .23)
keys(88, cue["pinned"], .19, .23, .42)
for event, pitch in [("add", 81), ("url", 76), ("save", 83), ("pin", 85),
                     ("menu", 81), ("settings", 76), ("domains", 85)]:
    sample("mouse_crisp_02", cue[event], .8, .09)
    chime(cue[event], pitch, .09)

content = json.loads((SHARED / "motion/content/product.json").read_text())["quickLinks"]
name = content["collections"][3]["links"][0][0]
typing_rate = max(9, len(name) / (cue["url"] - cue["name"]))
pattern = [62, 66, 69, 66, 69, 73, 76]
for i in range(len(name)):
    type_pop(cue["name"] + i / typing_rate, pattern[i % len(pattern)])
for at, pitch in [(cue["url"] + .18, 69), (cue["search"], 74), (29.75, 66),
                  (29.93, 69), (cue["escape"], 64), (cue["newTab"], 74),
                  (cue["dismissMenu"] - .12, 66), (cue["closeSettings"], 71)]:
    type_pop(at, pitch)
for at in [12.14, 17.25, 29.98, 44.83]:
    sample("whoosh_short_01", at - .074, .72)
for at, pitch in [(17.31, 76), (30, 81), (45.5, 81), (60.1, 78)]:
    keys(pitch, at, .142, .05, .47)

def swatches(at):
    keys(69, at + .15, .14, 0, .58)
    for i, pitch in enumerate([74, 78, 81]):
        keys(pitch, at + .38 + .15 * i, .125, -.34 + .34 * i, .39)


def peek(at):
    type_pop(at, 78)
    type_pop(at + .09, 85)
    keys(90, at + .11, .11, .14, .31)


def landing(at):
    for i, pitch in enumerate([69, 76, 80, 83, 88]):
        keys(pitch, at + .104 * i, .165 - .017*i, -.33 + .16*i, .82)
    for i, pitch in enumerate([45, 52, 59, 61]):
        keys(pitch, at + .15, .068, -.54 + .36*i, 1.33, .29)


# Lead into the theme changes with three notes as the swatches appear.
title = cue["themeTitle"]
swoosh(title, .58, .054, .25)
swatches(title)

# Each wipe crosses the center on its note. The bunny peeks out on two taps.
theme_notes = [76, 80, 83, 85, 80, 76, 78, 81, 85, 88]
for theme, pitch in zip(cue["themes"], theme_notes, strict=True):
    at = theme["at"]
    swoosh(at, .32, .042, .51)
    keys(pitch, at, .157, -.15, .38)
bunny = cue["bunny"]
swoosh(bunny - .60, .83, .053, .22)
peek(bunny)
type_pop(bunny + 1.19, 81)

# Fit one note per card into the roll, resolving to E before the logo.
melody = [
    76, 78, 81, 85, 83, 81,
    78, 81, 85, 88, 86, 81,
    78, 81, 86, 90, 88, 81,
    76, 80, 83, 85, 88, 85,
    81, 85, 88, 92, 88, 85,
    83, 80, 83, 88, 83, 76,
]
assert len(melody) == len(content["features"])
roll_beat = (cue["rollEnd"] - cue["roll"]) / len(melody)
for i, pitch in enumerate(melody):
    at = cue["roll"] + i * roll_beat
    pan = .27 * (-1)**i
    swoosh(at - .07, .18, .029, -pan)
    sample("whoosh_short_01", at - .14, .39 + (i % 3) * .05, -pan)
    # Let the final E ring through the extra reading time on “and more”.
    hold = cue["end"] - cue["rollEnd"] if i == len(melody) - 1 else 0
    keys(pitch, at, .175, pan, .19 + .42 * hold)
    keys(pitch - 12, at, .10, -pan, .16 + .32 * hold)
    root = harmony[int(at // 4) % len(harmony)][0]
    bass = 440 * 2 ** ((root + 12 - 69) / 12)
    place(music, note(bass, roll_beat, .009, .105), at, .19)
sample("impact_thud_01", cue["land"], .31)
landing(cue["land"])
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

# Render the original instruments on fresh buses, without the bed or samples.
if "--export-cues" in sys.argv:
    for name, seconds, play, args in [
        ("bookmark_chime_01", 2, chime, (0, 83, 0)),
        ("key_marimba_01", .25, type_pop, (0, 69)),
        ("whoosh_flight_01", .84, swoosh, (.42, .84, .069, .38)),
        ("theme_swatches_01", 3.5, swatches, (0,)),
        ("ui_peek_01", 2, peek, (0,)),
        ("logo_landing_01", 5, landing, (0,)),
    ]:
        music = np.zeros((round(seconds * RATE), 2))
        foley = np.zeros_like(music)
        play(*args)
        save(name, music + foley)
        shutil.copyfile(OUT / (name + ".wav"), SHARED / "motion/public/sfx" / (name + ".wav"))
