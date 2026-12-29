"""Five blocks to midnight. Original score, CC0 VSCO CE notes and synthesized foley."""

import argparse
import json
import warnings
from contextlib import contextmanager
from functools import lru_cache
from pathlib import Path

import numpy as np
from scipy import signal
from scipy.io import wavfile

warnings.filterwarnings("ignore", category=wavfile.WavFileWarning)
rate = 48000
edit = json.loads((Path(__file__).parent / "../nightshot/timing.json").read_text())
parser = argparse.ArgumentParser()
parser.add_argument(
    "--film", action="store_true", help="Score the whole story, including the editor and flight"
)
parser.add_argument(
    "--sfx", action="store_true", help="Also export the isolated robot effects to the motion kit"
)
args = parser.parse_args()
film = args.film or args.sfx
duration = edit["end" if film else "length"] / edit["fps"]
rng = np.random.default_rng(55630)


def cue(key):
    return edit[key] / edit["fps"]


length = round(duration * rate)
pit = np.zeros((length, 2))
effects = np.zeros_like(pit)
room = np.zeros_like(pit)
TAU = 2 * np.pi


@contextmanager
def isolate(name, at, frames, *, take=True):
    """Capture only the new dry foley, preserving the score's seeded performances."""
    if not args.sfx or not take:
        yield
        return
    start = round(at * rate)
    window = effects[start : start + round(frames * rate / edit["fps"])]
    before = window.copy()
    yield
    clip = window - before
    # Short ramps also let the hover engine stand alone after the initial rise.
    t = np.arange(len(clip)) / rate
    clip *= shape(t, 0.001, 0.12 if name == "hover" else 0.008)[:, None]
    clip *= 23000 / np.abs(clip).max()
    folder = Path(__file__).resolve().parents[4] / "shared/motion/public/sfx"
    wavfile.write(folder / f"robot_{name}_01.wav", rate, clip.astype("int16"))


def time(seconds):
    return np.arange(round(seconds * rate)) / rate


def shape(t, up, down, d=None):
    end = t[-1] if d is None else d
    return np.clip(t / up, 0, 1) * np.clip((end - t) / down, 0, 1)


def filtered(x, cutoff, mode="lowpass", order=2):
    sos = signal.butter(order, cutoff, btype=mode, fs=rate, output="sos")
    return signal.sosfilt(sos, x, axis=0)


def air(t, lo, hi):
    v = filtered(rng.normal(size=len(t)), (lo, hi), "bandpass")
    return v / np.std(v)


def place(target, at, clip, level, pan=0, send=0.15):
    start = round(at * rate)
    end = min(length, start + len(clip))
    if start >= length or end <= 0:
        return
    p = (np.asarray(pan) + 1) * np.pi / 4
    left = clip * np.cos(p)
    right = clip * np.sin(p)
    pair = np.column_stack((left, right))[max(-start, 0) : end - start] * level
    target[max(start, 0) : end] += pair
    room[max(start, 0) : end] += pair * send


# Root pitches measured from the recordings, in MIDI semitones.
roots = {
    "bass": 31,
    "bassA": 38,
    "cell": 43,
    "cello": 57,
    "viola": 62,
    "vp": 69,
    "vn": 69,
    "violin": 76,
    "leg": 76,
    "harp": 62,
    "harphi": 72,
    "horn": 50,
    "hornhi": 57,
    "swell": 60,
    "trumpet": 67,
    "clar": 61.8,
    "flute": 76,
    "bsn": 48,
    "glock": 79,
    "timp": 48.95,
}
seats = {
    "bass": 0.22,
    "bassA": 0.18,
    "cell": 0.34,
    "cello": 0.32,
    "viola": 0.16,
    "vp": 0.26,
    "vn": -0.34,
    "violin": -0.46,
    "leg": -0.31,
    "harp": -0.54,
    "harphi": -0.42,
    "horn": -0.15,
    "hornhi": -0.2,
    "swell": -0.28,
    "trumpet": 0.21,
    "clar": 0.08,
    "flute": 0.25,
    "bsn": 0.28,
    "glock": 0.36,
    "timp": -0.1,
}


@lru_cache(None)
def source(name):
    sr, x = wavfile.read("samples/" + name + ".wav")
    x = x.astype(float)
    if x.ndim == 2:
        x = x.mean(1)
    x /= np.max(np.abs(x))
    onset = max(0, np.argmax(abs(x) > 0.044) - int(0.008 * sr))
    x = x[onset : onset + sr * 4]
    rms = np.sqrt(np.max(np.convolve(x[::10] ** 2, np.ones(150) / 150, "valid")))
    return sr, x * 0.29 / rms


def play(name, at, midi, level, sustain=0.6, pan=None, tail=None, send=0.34, reverse=False):
    sr, x = source(name)
    factor = 2 ** ((midi - roots.get(name, 0)) / 12)
    dur = min(sustain, (len(x) - 1) / sr / factor)
    t = time(dur)
    y = np.interp(t * sr * factor, np.arange(len(x)), x)
    if reverse:
        y = y[::-1]
    fade = min(dur * 0.55, 0.155) if tail is None else tail
    y *= shape(t, 0.003, fade)
    place(pit, at, y, level, seats.get(name, 0) if pan is None else pan, send)


def note(name, at, midi, level, duration=0.56, pan=None):
    play(name, at - 0.019 + rng.uniform(-0.004, 0.004), midi + rng.normal(0, 0.035), level, duration, pan)


def sine(f, t):
    return np.sin(TAU * f * t)


def arc(at, d, lo, hi, vol, left, right, peak=0.48):
    t = time(d)
    x = t / d
    env = np.exp(-(((x - peak) / 0.245) ** 2)) * shape(t, d * 0.12, d * 0.16)
    vel = 0.24 * air(t, 65, 490) + 0.092 * air(t, 680, 4000) + 0.03 * air(t, 6900, 12000)
    phase = TAU * np.cumsum(lo * (hi / lo) ** x) / rate
    woosh = vel + 0.225 * np.sin(phase) + 0.068 * np.sin(2.003 * phase + 0.3)
    place(effects, at, env * woosh, vol, left + (right - left) * x, 0.35)


def boot(at, pan=0, pitch=1, vol=1, weight=1):
    # Heel, toe and the resonant stamped steel shell. Slightly different each hit.
    t = time(0.37)
    thud = 0.8 * np.sin(TAU * pitch * (69 * t + 1.66 * (1 - np.exp(-t / 0.020)))) * np.exp(-26 * t)
    heel = air(t, 190, 700) * 0.27 * np.exp(-74 * t) + air(t, 1300, 6100) * 0.13 * np.exp(-126 * t)
    shell = np.zeros_like(t)
    for hz, level, decay in [
        (286, 0.30, 0.050),
        (532, 0.15, 0.062),
        (864, 0.085, 0.073),
        (2081, 0.075, 0.058),
        (3824, 0.04, 0.048),
    ]:
        shell += level * sine(hz * pitch, t) * np.exp(-t / decay)
    place(effects, at, (weight * thud + heel + shell) * shape(t, 0.001, 0.04), vol, pan, 0.35)
    toe = 0.19 * air(t, 900, 8500) + 0.22 * sine(1562 * pitch, t) + 0.15 * sine(752 * pitch, t)
    place(effects, at + 0.023, toe * np.exp(-t / 0.012) * shape(t, 0.0006, 0.1), vol, pan + 0.03, 0.3)


def motor(at, d, vol, pan, up):
    t = time(d)
    x = t / d
    freq = (np.sin(x * np.pi) * 0.64 + 0.54) * up
    phase = TAU * np.cumsum(freq) / rate
    gear = 0.48 * np.sin(phase + 0.72 * np.sin(phase * 3)) + 0.12 * np.sin(phase * 5.02)
    dust = 0.35 * air(t, 1350, 8700) * (0.5 + 0.5 * np.cos(phase * 0.071))
    place(effects, at, (gear + dust) * np.sin(x * np.pi) ** 1.5 * shape(t, 0.016, 0.02), vol, pan, 0.19)


def peep(at, midi, d, level, pan):
    t = time(d)
    hz = 440 * 2 ** ((midi - 69) / 12)
    v = TAU * hz * (t - 0.0008 * (1 - np.exp(-t / 0.007)))
    osc = (
        (np.sin(v + 0.26 * np.sin(2 * v)) + 0.16 * np.sin(3 * v))
        * np.exp(-2 * t / d)
        * shape(t, 0.009, 0.035)
    )
    place(effects, at, osc, level, pan, 0.33)


# Cool night air. The avenue falls away during the first jump.
t = time(cue("length"))
for pan in (-0.83, 0.83):
    bed = air(t, 48, 215) * 0.024 + air(t, 415, 2280) * 0.005 + air(t, 3200, 7800) * 0.0016
    shift = np.interp(t, [0, 3.42, 3.82, 4.3, 5.7, 6.65, 7.08, 10], [1, 1, 0.3, 0.74, 1, 1.4, 0.4, 0.7])
    place(effects, 0, bed * shift, 1, pan, 0)

# Each step is a beat. The front row gradually accelerates into the leap.
steps = np.array([6, 23, 39, 52, 65, 77, 84]) / 24
bassline = [38, 33, 36, 31, 34, 33]
melody = [(69, 74, 77), (76, 72, 69), (67, 72, 76), (74, 70, 67), (65, 70, 74), (73, 76, 81)]
for i, (at, n, (a, b, c)) in enumerate(zip(steps, bassline, melody)):
    beat = steps[i + 1] - at
    with isolate("step", at, 24, take=i == 0):
        boot(at, (-1) ** (i + 1) * 0.10, 1 + 0.042 * (-1) ** i, 0.42)
    for j, pan in enumerate([-0.72, -0.36, 0.43, 0.8, -0.17, 0.23]):
        boot(at + rng.uniform(-0.029, 0.051), pan, rng.uniform(1.12, 1.65), 0.115 if j < 4 else 0.08, 0.4)
    motor(at - 0.177, 0.176, 0.041, (-1) ** i * 0.33, 440 + 14 * i)
    play("muted", at - 0.01, -2, 0.205, 0.35, send=0.19)
    note("bassA" if n > 34 else "bass", at, n, 0.39, 0.53)
    note("cell", at, n + 12, 0.295, 0.44)
    note("bsn", at, n + 12, 0.12, 0.29)
    note("viola", at, a - 12, 0.108, 0.35)
    note("vp", at + 0.47 * beat, b, 0.18, 0.28)
    note("harp", at + 0.48 * beat, a - 12, 0.13, 0.42)
    if i in (0, 2, 3, 4, 5):
        note("vn", at + 0.46 * beat, b, 0.092, 0.27)
        note("clar", at + 0.45 * beat, b - 12, 0.10, 0.26)
    note("violin", at + 0.74 * beat, c, 0.089, 0.21)
    for j in range(1, 4):
        play(
            "sn2" if j != 2 else "sn1",
            at + beat * j / 4,
            rng.uniform(-1, 1),
            (0.024, 0.041, 0.058)[j - 1],
            0.19,
            pan=-0.32 + 0.17 * j,
        )
# Two LED chirps, then Telly's pickup as he looks up.
with isolate("chirp", 0.33, 16):
    peep(0.33, 81, 0.084, 0.071, -0.11)
    peep(0.448, 86, 0.14, 0.064, 0.09)
for at, m in [(1.63, 62), (1.92, 65), (2.18, 67), (2.46, 70), (2.72, 74), (3.00, 73)]:
    note("hornhi" if m < 69 else "clar", at, m, 0.094, 0.275)
for i in range(10):
    play("sn1" if i % 2 else "sn2", 3.215 + i * 0.023, 0, 0.035 + 0.008 * i, 0.204, pan=0.1)
with isolate("jump", 3.19, 45):
    motor(3.19, 0.24, 0.074, 0.13, 382)
    arc(3.27, 0.67, 116, 720, 0.37, -0.05, 0.33, 0.43)
play("hit", 3.46, 0, 0.22, 1.15)
boot(3.454, 0.0, 0.81, 0.37)
note("cell", 3.485, 50, 0.16, 0.42)
note("hornhi", 3.48, 62, 0.19, 0.5)
note("flute", 3.495, 81, 0.127, 0.4)
for j, n in enumerate([62, 65, 69, 74, 77, 81, 86]):
    note("harp" if j < 3 else "harphi", 3.454 + j * 0.061, n, 0.122, 0.78, 0.1 + 0.065 * j)

# The stack. Pan the moving notes with the orange robot, then let the air take over.
for i, (at, take, pan, n) in enumerate(
    ((cue("firstPlant"), cue("firstLaunch"), -0.49, 55), (cue("secondPlant"), cue("secondLaunch"), -0.14, 57))
):
    boot(at, pan, 1.36 - 0.20 * i, 0.34, 0.67)
    note("bassA", at, n - 19, 0.29, 0.55)
    note("cell", at, n - 7, 0.23, 0.4)
    note("vp", at, n + 12, 0.172, 0.4, pan)
    motor(take - 0.235, 0.241, 0.098, pan, 290 + 92 * i)
    arc(take - 0.158, 0.668, 172, 592 + 42 * i, 0.295, pan, pan + 0.32, 0.45)
    note("horn", take, n - 7, 0.158, 0.36)
    note("vn", take, n + 12, 0.13, 0.31, pan)
    play("rim", take, 3 + i, 0.088, 0.19, pan)
    for j, pitch in enumerate((n + 12, n + 16, n + 19)):
        note("flute", take + 0.084 * j, pitch, 0.086, 0.26, pan + 0.15 * j)
note("harphi", 4.36, 76, 0.12, 0.6, -0.38)
note("clar", 4.52, 72, 0.113, 0.32)
note("harphi", 4.72, 79, 0.114, 0.71, -0.37)
note("glock", cue("secondPlant"), 81, 0.064, 0.72, -0.14)
play("susp", 5.81, 0, 0.114, 1.03, pan=-0.38, reverse=True)
play("hit", 5.826, 3, 0.128, 0.68)
arc(5.72, 1.20, 92, 343, 0.32, -0.31, 0.69, 0.65)
arc(6.155, 0.715, 662, 125, 0.24, -0.68, 0.66, 0.45)
for j, midi in enumerate([57, 61, 64, 67, 69, 73, 76, 79, 81]):
    note("harp" if j < 4 else "harphi", 5.839 + j * 0.069, midi, 0.102, 0.47, -0.28 + j * 0.089)

# Boot contact fires the beacon, resolving D minor into a D major add9.
land = cue("land")
with isolate("landing", land - 0.03, 27):
    boot(land - 0.017, 0.44, 0.88, 0.59, 1.10)
    boot(land + 0.015, 0.51, 1.16, 0.33, 0.6)
play("hit", land - 0.012, -1, 0.39, 2.3)
play("bd", land - 0.011, -2, 0.21, 1.5)
play("crash", land - 0.015, -1, 0.159, 1.86, pan=0.20)
play("timp", land - 0.014, 50, 0.24, 1.26, 0.05)
note("bassA", land, 38, 0.25, 1.42)
note("cell", land, 50, 0.23, 0.91)
note("horn", land, 50, 0.19, 0.48)
for i, midi in enumerate([50, 57, 62, 66]):
    play("swell", land - 0.033 + 0.009 * i, midi, 0.088, 2.86, -0.38 + i * 0.23, 0.96, 0.5)
for i, midi in enumerate([69, 74, 76, 78]):
    play("leg", land + 0.034 + i * 0.013, midi, 0.052, 2.86, -0.57 + i * 0.34, 0.88, 0.53)
for j, (at, m) in enumerate([(0, 62), (0.285, 66), (0.465, 69), (0.94, 76), (1.13, 74)]):
    note("hornhi" if j < 3 else "trumpet", land + at, m, 0.13 if j < 3 else 0.076, 0.46)
    note("harphi", land + at, m + 12, 0.166, 1.14, 0.25 - 0.14 * j)
    note("glock", land + at, m + 12, 0.061, 1.02, 0.39 - 0.18 * j)
arc(land + 0.10, 0.65, 173, 542, 0.13, 0.53, -0.55, 0.45)
for i, midi in enumerate([69, 74, 78, 81, 86]):
    note("harphi", land + 1.53 + 0.080 * i, midi, 0.14, 1.37, -0.50 + 0.16 * i)
peep(land + 1.91, 81, 0.116, 0.065, 0.31)
peep(land + 2.07, 86, 0.24, 0.053, 0.39)
note("glock", land + 2.07, 86, 0.061, 1.2, 0.32)
note("harp", land + 2.07, 62, 0.11, 1.6, -0.23)


def skyline():
    # High above the street, the instruments fall away. The pan follows
    # Telly's glance. A pair of pitched LED chirps rises like a question.
    t = time(cue("picker") - cue("length") + 0.78)
    for side in [-0.85, 0.85]:
        gust = 0.047 * air(t, 89, 227) + 0.012 * air(t, 508, 2160) + 0.0035 * air(t, 2990, 5820)
        wind = shape(t, 0.49, 0.56) * (0.75 + 0.23 * sine(0.46, t + side * 0.21))
        place(effects, 9.42, wind * gust, 1, side, 0.06)
    with isolate("servo", 9.985, 26):
        motor(9.985, 0.43, 0.105, -0.22, 294)
    motor(10.63, 0.47, 0.142, 0.1, 376)
    play("rim", 11.055, -8, 0.175, 0.23)
    peep(10.38, 71, 0.153, 0.159, -0.18)
    q = cue("question")
    with isolate("question", q, 40):
        peep(q + 0.014, 74, 0.163, 0.203, -0.05)
        peep(q + 0.196, 81, 0.28, 0.23, 0.06)
        motor(q + 0.184, 0.45, 0.106, 0.28, 456)
    note("bsn", 11.93, 50, 0.205, 0.32)
    note("cell", 11.93, 38, 0.289, 0.39)
    note("vp", 12.16, 69, 0.21, 0.35)
    note("clar", 12.37, 66, 0.176, 0.52)
    peep(12.64, 78, 0.2, 0.115, -0.09)
    motor(12.89, 0.43, 0.103, -0.15, 339)
    note("harp", 13.12, 57, 0.204, 0.65)
    note("cell", 13.37, 45, 0.24, 0.39)
    play("susp", 13.24, 5, 0.097, 0.74, reverse=True)
    arc(13.47, 0.84, 194, 764, 0.38, 0, -0.25, 0.55)


def selections():
    # Use the same soft press as the video kit, with an individual musical
    # response for each change. None of the pointer moves emit a second click.
    sr, click = wavfile.read("../../../../shared/motion/public/sfx/mouse_soft_01.wav")
    assert sr == rate
    click = click.astype(float).mean(1) / 32768
    gestures = [
        ("pick", 0.12, 74),
        ("violet", -0.03, 78),
        ("wink", 0.35, 81),
        ("full", 0.32, 69),
        ("hover", 0.32, 76),
        ("download", 0.16, 81),
    ]
    for choice, pan, pitch in gestures:
        at = cue(choice)
        place(effects, at, click, 0.78, pan, 0.09)
        note("harphi", at + 0.026, pitch, 0.197, 0.69, pan)
        peep(at + 0.038, pitch, 0.129, 0.082, pan)
    arc(cue("style") - 0.46, 0.51, 158, 475, 0.22, 0.24, 0)
    for i, pitch in enumerate([69, 74, 78]):
        note("harphi", cue("violet") + 0.069 * i, pitch, 0.106, 0.7, -0.23 + 0.2 * i)
    peep(cue("wink") + 0.14, 86, 0.12, 0.142, 0.02)
    note("glock", cue("wink") + 0.14, 86, 0.076, 0.57, 0.1)
    motor(cue("full") + 0.052, 0.26, 0.124, 0, 406)
    boot(cue("full") + 0.256, -0.05, 1.21, 0.3, 0.8)
    motor(cue("hover") + 0.018, 0.31, 0.089, 0.12, 681)
    arc(cue("formats") - 0.38, 0.62, 308, 127, 0.173, 0.11, 0)
    for i, pitch in enumerate([74, 78, 81]):
        note("glock", cue("download") + 0.048 + 0.078 * i, pitch, 0.105, 0.66, -0.22 + 0.24 * i)
        note("harphi", cue("download") + 0.048 + 0.078 * i, pitch, 0.142, 0.74, -0.22 + 0.24 * i)


def workshop():
    # A two-beat pizzicato figure, answered by the harp and woodwinds.
    # Keep the center clear during clicks and vary the orchestration as
    # Telly changes from a face to a full, moving character.
    harmony = [
        (38, 62, 66, 69),
        (33, 61, 64, 69),
        (35, 59, 62, 66),
        (31, 59, 62, 67),
        (38, 62, 66, 69),
        (33, 61, 64, 69),
        (35, 59, 62, 66),
        (30, 58, 61, 66),
        (31, 59, 62, 67),
        (38, 62, 66, 69),
        (40, 64, 67, 71),
        (33, 61, 64, 69),
        (38, 62, 66, 69),
        (31, 59, 62, 67),
        (33, 61, 64, 69),
    ]
    for bar, (root, low, mid, top) in enumerate(harmony):
        at = cue("picker") + bar
        strong = bar in (0, 3, 8, 11, 12, 14)
        bass = "bassA" if root >= 35 else "bass"
        note(bass, at, root, 0.43, 0.65)
        note("cell", at, root + 12, 0.284, 0.49)
        note("viola", at, mid - 12, 0.128, 0.315)
        play("muted", at - 0.009, -4, 0.18, 0.46, send=0.16)
        note("vp", at + 0.246, top, 0.205, 0.29)
        note("harp", at + 0.247, mid, 0.176, 0.453)
        note("vn", at + 0.253, low + 12, 0.092, 0.292)
        note("cell", at + 0.50, root + 19, 0.27, 0.366)
        note("bsn", at + 0.50, root + 19, 0.165, 0.275)
        note("cello", at + 0.499, mid - 12, 0.142, 0.29)
        play("sn2", at + 0.494, -3, 0.098, 0.137, pan=0.16, send=0.17)
        if strong:
            note("bassA", at + 0.5, root + 7, 0.24, 0.37)
            note("harphi", at + 0.371, mid + 12, 0.12, 0.478)
        note("vp", at + 0.749, mid, 0.168, 0.257)
        note("violin", at + 0.746, top, 0.136, 0.265)
        note("harp", at + 0.746, low, 0.152, 0.483)
        for j in (1, 3, 5, 7):
            play(
                "sn1" if j < 5 else "sn2",
                at + j / 8,
                rng.uniform(-1, 2),
                0.034 if j < 7 else 0.058,
                0.104,
                pan=0.29 - 0.07 * j,
            )
        if bar in (1, 3, 5, 6, 8, 10, 12, 13):
            note("clar", at, mid, 0.148, 0.255)
            note("flute", at + 0.246, top + 12, 0.105, 0.335)
            note("clar", at + 0.505, low, 0.105, 0.238)
        if bar in (0, 4, 9, 11, 14):
            for j, pitch in enumerate([low, mid, top, low + 12]):
                note("harphi", at + 0.07 + j * 0.127, pitch, 0.137, 0.68, -0.51 + 0.32 * j)
        if bar in (10, 11, 12, 14):
            play("leg", at - 0.025, mid + 12, 0.064, 1.144, -0.39, 0.39)
            play("leg", at - 0.022, top, 0.064, 1.16, 0.28, 0.44)
    for i in range(9):
        play("sn2" if i % 2 else "sn1", 28.678 + i * 0.034, 0, 0.047 + i * 0.007, 0.163)
    arc(28.52, 0.91, 126, 553, 0.29, 0.1, 0.19, 0.49)


def drive():
    # The two ion bands are related oscillators. Their pitch and stereo
    # position follow the climb, bank, flyby and final low hover.
    at = cue("hover")
    t = time(duration - at)
    clock = t + at
    # The reverse angle picks Telly up at screen right, almost fourteen
    # metres away. Dip the engine at the cut, then follow the approaching bot.
    key = [at, 24.86, 25.24, 26, 28.5, 29, 29.45, 30.18, 30.68, 30.73, 31.34, 31.72, 31.94, 32, 32.64, 33, 36]
    pitch = np.interp(
        clock, key, [84, 219, 153, 134, 111, 193, 169, 151, 338, 333, 293, 209, 92, 205, 121, 143, 139]
    )
    power = np.interp(
        clock,
        key,
        [
            0,
            0.136,
            0.104,
            0.061,
            0.045,
            0.153,
            0.114,
            0.094,
            0.136,
            0.05,
            0.13,
            0.18,
            0.048,
            0.102,
            0.12,
            0.073,
            0.048,
        ],
    )
    pan = np.interp(
        clock,
        key,
        [0.05, 0.02, -0.02, 0, 0.01, 0.21, 0.25, 0.18, -0.61, 0.78, 0.18, -0.56, -0.95, 0.31, -0.02, 0, 0],
    )
    phase = TAU * np.cumsum(pitch * (1 + 0.019 * sine(2, t))) / rate
    hum = np.sin(phase) + 0.49 * np.sin(phase * 2.014) + 0.17 * np.sin(phase * 4.1)
    exhaust = air(t, 71, 374) * 0.43 + air(t, 1013, 4631) * 0.09
    sound = (hum * 0.57 + exhaust) * (0.86 + 0.14 * np.cos(2 * TAU * t))
    with isolate("hover", at, 90):
        place(effects, at, sound * power * shape(t, 0.034, 0.43), 1, pan, 0.17)


def flight():
    at = cue("lift")
    play("hit", at - 0.025, 1, 0.23, 1.44)
    play("susp", at - 0.67, 3, 0.119, 0.65, reverse=True)
    note("bassA", at, 38, 0.375, 0.69)
    note("cell", at, 50, 0.29, 0.62)
    for i, n in enumerate([62, 66, 69, 74, 78]):
        note("harphi", at + 0.045 * i, n, 0.165, 0.84, -0.26 + 0.13 * i)
        play("leg", at - 0.028 + 0.01 * i, n, 0.072, 1.83, -0.64 + 0.29 * i, 0.49)
    # Answer the question with the same chirps, now resolving upward.
    with isolate("answer", cue("wonder"), 37):
        for offset, n, sustain in [(0, 74, 0.166), (0.157, 81, 0.147), (0.327, 86, 0.284)]:
            peep(cue("wonder") + offset, n, sustain, 0.202, 0.22)
    note("hornhi", 29.76, 62, 0.196, 0.55)
    note("trumpet", 30.015, 66, 0.129, 0.351)
    motor(30.025, 0.25, 0.104, 0.18, 468)
    arc(30.086, 0.771, 94, 546, 0.265, 0.22, -0.77, 0.57)
    with isolate("flyby", 30.666, 89):
        arc(30.666, 1.47, 491, 87, 0.242, 0.94, -0.96, 0.7)
    arc(31.861, 0.951, 579, 123, 0.173, 0.39, -0.07, 0.49)
    for i, n in enumerate([86, 81, 78, 76, 74, 69, 66, 62]):
        pan = 0.73 - i * 0.197
        note("harphi", 30.708 + i * 0.125, n, 0.133, 0.539, pan)
        note("flute", 30.718 + i * 0.125, n, 0.081, 0.212, pan)
    for i, n in enumerate([55, 59, 57, 61]):
        downbeat = 30.252 + i * 0.499
        note("hornhi", downbeat, n, 0.19, 0.51)
        note("cell", downbeat, n - 12, 0.275, 0.449)
        play("muted", downbeat - 0.012, -1, 0.167, 0.332)
        note("vn", downbeat + 0.243, n + 12, 0.189, 0.274)
    play("susp", 31.366, 0, 0.10, 0.619, reverse=True)


def homecoming():
    # The two lead robots plant 0.054 steps early and 0.071 steps late.
    for i in range(8):
        at = cue("home") + 0.5 * i
        with isolate("march", at - 0.15, 45, take=i == 0):
            boot(at - 0.027, -0.37, 1.10, 0.28, 0.8)
            boot(at + 0.0355, 0.40, 1.05, 0.245, 0.83)
            for delay, pan in [(-0.131, -0.69), (-0.042, 0.69), (-0.08, 0.28), (0.163, -0.23)]:
                boot(at + delay, pan, rng.uniform(1.24, 1.58), 0.074, 0.4)
        if i < 6:
            play("muted", at - 0.011, -2, 0.147, 0.4)
            note("viola", at, 62, 0.129, 0.345)
            note("vp", at + 0.241, 69, 0.193, 0.31)
            play("sn1", at + 0.244, -2, 0.066, 0.21, pan=-0.27)
    for i, (root, n) in enumerate([(38, 62), (33, 64), (35, 66), (31, 67), (33, 69), (33, 73), (38, 74)]):
        at = cue("home") + 0.5 * i
        note("bassA" if root > 34 else "bass", at, root, 0.39, 0.566)
        note("cell", at, root + 12, 0.26, 0.419)
        note("hornhi" if i < 4 else "trumpet", at, n, 0.147, 0.436)
        note("harphi", at, n + 12, 0.16, 0.81, -0.42 + i * 0.134)
    note("glock", cue("tagline"), 81, 0.08, 0.68, 0.07)
    note("glock", cue("site"), 86, 0.095, 0.82, 0.21)
    play("hit", 34.97, 0, 0.216, 1.0)
    play("crash", 34.982, 0, 0.093, 1.0, 0.25)
    for i, n in enumerate([50, 57, 62, 66]):
        play("swell", 34.954 + i * 0.01, n, 0.115, 1.0, -0.41 + i * 0.264, 0.43)
        play("leg", 34.977 + i * 0.007, n + 12, 0.079, 0.98, 0.47 - i * 0.287, 0.41)
    peep(35.175, 81, 0.113, 0.113, -0.08)
    peep(35.32, 86, 0.281, 0.105, 0.11)
    note("glock", 35.31, 86, 0.068, 0.669, 0.14)


if film:
    opening_rng = rng
    rng = np.random.default_rng(62193)
    skyline()
    workshop()
    selections()
    drive()
    flight()
    homecoming()
    rng = opening_rng
    # Ride the brass and descending harp over the two passes of the motor.
    # Leave the launch hit and the downbeat of the street parade at unity.
    clock = time(duration)
    ride = np.interp(
        clock,
        [29.38, 29.76, 30.56, 30.81, 31.0, 31.52, 31.76, 32.0],
        [0.0, 3.8, 3.8, 0.0, 1.8, 3.1, 1.5, 0.0],
    )
    pit *= 10 ** (ride[:, None] / 20)

# Short building reflections and a stereo tail. Keep the bass centered.
verb = np.zeros_like(pit)
for c in (0, 1):
    t = time(1.47)
    ir = (
        filtered(rng.standard_normal(len(t)), [170, 6200], "bandpass")
        * np.exp(-t * 4.1)
        * shape(t, 0.079, 0.15)
    )
    ir[:1200] = 0
    ir *= 0.65 / np.sqrt(sum(ir * ir))
    for d in [0.047, 0.104, 0.145]:
        ir[round(rate * (d + 0.005 * c))] += 0.232
    verb[:, c] = signal.fftconvolve(room[:, c] + 0.3 * room[:, 1 - c], ir)[:length]
for name, stem in [("pit", pit), ("foley", effects), ("verb", verb)]:
    print(name, np.round(20 * np.log10(np.std(stem)), 1))
mix = filtered(pit * 0.99 + effects * 0.98 + verb * 0.94, 32, "highpass")
mix = np.tanh(mix * 1.65)
mix /= np.max(abs(mix))
mix *= shape(time(duration), 0.042, 0.41 if film else 0.24)[:, None]
for start in range(0, len(mix), rate):
    sec = mix[start : start + rate]
    rms_db = 20 * np.log10(np.std(sec))
    peak_db = 20 * np.log10(abs(sec).max())
    print(start // rate, "RMS", round(rms_db, 1), "peak", round(peak_db, 1))
wavfile.write("public/film.wav" if film else "public/score.wav", rate, (mix * 30500).astype("int16"))
