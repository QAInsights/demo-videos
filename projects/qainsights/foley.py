"""Hand-scored picture cues for Plugin Parade. Times in seconds unless marked as frames."""
from functools import lru_cache
from pathlib import Path

import numpy as np
from scipy.io import wavfile
from scipy.signal import fftconvolve

from compose import RATE, air, note, place, time

SFX = Path(__file__).resolve().parents[2] / "shared/motion/public/sfx"
FPS = 60
TAU = 2 * np.pi


@lru_cache(None)
def sample(name):
    rate, clip = wavfile.read(SFX / f"{name}.wav")
    if rate != RATE:
        raise ValueError(f"Expected {RATE} Hz for {name}")
    return clip.astype(float) / 32768


def strike(key, decay=.14, metal=False):
    """A mallet on wood or brass. The higher modes die away first."""
    t = time(7 * decay)
    fundamental = 440 * 2 ** ((key - 69) / 12)
    ratios = (1, 1.503, 2.018, 2.71, 4.09, 5.43) if metal else (1, 2.01, 3.94, 6.24)
    sound = np.zeros_like(t)
    for i, ratio in enumerate(ratios):
        phase = TAU * fundamental * ratio * t
        mode = np.sin(phase) * np.exp(-t * (1 + .52 * i) / decay)
        if metal:
            mode *= .79 + .21 * np.cos(TAU * (3 + i) * t)
        sound += mode / (1 + i)
    sound += .38 * air(7 * decay, [780, 6800]) * np.exp(-310 * t)
    return sound * (1 - np.exp(-1800 * t))


def travel(clip, left, right):
    pan = np.linspace(left, right, len(clip))
    return clip[:, None] * np.sqrt(np.column_stack((1 - pan, 1 + pan)))


def brush(duration, band, grain):
    """Individual bristles catch the surface at slightly different times."""
    t = time(duration)
    noise = air(duration, band)
    catches = np.interp(t, t[::grain], np.tanh(noise[::grain]))
    return noise * (1 + .82 * catches) * np.sin(np.pi * t / duration) ** 2


def flyby(mix, at, width, direction=1):
    # Low displacement arrives just before the ribbon, then a high trailing edge.
    t = time(width)
    speed = t / width
    phase = TAU * (245 * t - 88 * t * speed)
    wind = air(width, [130, 1100]) + .4 * np.sin(phase)
    place(mix, travel(wind * np.sin(np.pi * speed)**4, -direction, direction),
          at - .55 * width, .21)
    place(mix, travel(brush(width * .76, [2100, 9700], 175), 0, direction),
          at - .27 * width, .092)


def resonance(mix, at, strength, frequency=48.99):
    # Keep a mid-bass harmonic audible on smaller speakers.
    t = time(1.7)
    phase = TAU * (frequency * t + 3.3 * (1 - np.exp(-42 * t)))
    body = np.sin(phase) + .43 * np.sin(2 * phase) + .28 * np.sin(3 * phase)
    place(mix, body * np.exp(-4.4 * t), at, strength)


def opening(mix, grid, beat):
    # The question goes up a fifth and hangs on the ninth. The closing answer resolves it.
    for frame, key, pan in [(0, 62, -.38), (8, 69, -.1), (16, 76, .45)]:
        place(mix, strike(key, .24), frame / FPS, .42, pan)
    place(mix, travel(brush(.31, [800, 5600], 120), -.7, .7), .01, .10)
    place(mix, sample("key_soft_01"), 103 / FPS, .72, .55)

    count = grid["plugins"] * beat
    place(mix, sample("whoosh_reverse_01"), count - .46, .86)
    place(mix, strike(55, .16), count, .47)
    place(mix, strike(74), count + .083, .26)
    visits = grid["visits"] * beat
    for i, key in enumerate([62, 66, 69, 74, 76, 78]):
        at = visits + (i * grid["visitBarFrames"] + 2) / FPS
        place(mix, strike(key, .085 + i * .014), at, .28, .1 + i * .12)
    title = grid["title"] * beat
    flyby(mix, title, .46)
    resonance(mix, title, .41, 55)
    place(mix, strike(69), title + .27, .32, .1)
    flyby(mix, grid["countdown"] * beat, .32)


def countdown(mix, rank, at):
    # Different materials answer the movement on each card. Leave its last beat free.
    if rank == 10:  # Inter-thread message and acknowledgement
        for delay, key, pan in [(.09, 62, -.87), (.21, 69, -.23), (.32, 74, .87),
                                (.69, 78, .72), (.81, 74, -.55)]:
            place(mix, strike(key, .085), at + delay, .36, pan)
        place(mix, travel(brush(.42, [1250, 5500], 250), -.95, .95), at, .13)
    elif rank == 9:  # File writer: paper feeds, then the carriage locks
        for i, length in enumerate([.25, .21, .16]):
            place(mix, brush(length, [580, 7100], 94), at + i * .116, .145, i * .42 - .4)
        place(mix, sample("key_enter_01"), at + .41, 1.45, .36)
        place(mix, strike(52, .07), at + .43, .32, .35)
    elif rank == 8:  # Five staggered plot points
        for i, key in enumerate([59, 66, 69, 74, 78]):
            place(mix, strike(key, .14), at + .09 + i * .138, .31, -.72 + i * .36)
    elif rank == 7:  # Short, irregular typing gesture, then Enter
        for i, delay in enumerate([.06, .138, .28, .342, .426, .66]):
            key = f"key_soft_0{i+1}" if i < 5 else "key_enter_01"
            place(mix, sample(key), at + delay, 1.29, -.35 + i * .14)
        place(mix, strike(66), at + .68, .29, .4)
    elif rank == 6:  # A single request splits into two parallel paths
        place(mix, strike(50), at + .05, .45)
        for direction, key in [(-1, 69), (1, 76)]:
            place(mix, travel(brush(.36, [680, 4900], 180), 0, direction), at + .09, .1)
            place(mix, strike(key, .18), at + .39, .31, direction * .82)
    elif rank == 5:  # Two paired monitor pulses
        for delay in (.12, .83):
            place(mix, sample("impact_thud_01"), at + delay, .89)
            place(mix, strike(50, .095), at + delay + .115, .35)
            place(mix, note(880, .24, .004, .061), at + delay + .139, .18, .3)
    elif rank == 4:  # Clock catches at the graph's central timeout spike
        for i, frame in enumerate([10, 22, 34, 47]):
            place(mix, sample(f"key_soft_0{i+1}"), at + frame / FPS, 1.34, .24)
        place(mix, strike(59, .115, metal=True), at + 47 / FPS, .38)
    elif rank == 3:  # Throughput motor climbs and holds
        t = time(1.33)
        speed = np.interp(t, [0, .47, .68, .88, 1.33], [65, 146.83, 146.83, 220, 220])
        phase = TAU * np.cumsum(speed) / RATE
        motor = np.tanh(1.7 * np.sin(phase)) + .35 * np.sin(phase * 2)
        motor += .15 * air(1.33, [450, 2700]) * (1 + np.sin(phase / 5))
        place(mix, travel(motor * np.sin(np.pi * t / 1.33), -.63, .6), at + .05, .31)
    elif rank == 2:  # Three suspended tones open into the winner build
        for i, key in enumerate([57, 64, 69]):
            place(mix, strike(key, .34, metal=True), at + .083 + i * .25, .34, i * .56 - .56)


def shimmer(mix, at, keys, gain):
    # Bowed overtones drift apart in stereo, then ring into the room.
    t = time(3.2)
    envelope = (1 - np.exp(-4 * t)) * np.exp(-1.38 * t)
    for i, key in enumerate(keys):
        frequency = 440 * 2 ** ((key - 69) / 12)
        for pan in [-.8, .8]:
            phase = TAU * frequency * t + pan * (3.4 * t + .4 * np.sin(17 * t))
            wave = np.sin(phase) + .27 * np.sin(3 * phase)
            place(mix, wave * envelope, at + .061 * i, gain / (1 + .4 * i), pan)


def victory(mix, winner):
    place(mix, sample("build_suction_01"), winner - 1.11, .89)
    resonance(mix, winner, .72, 36.71)
    place(mix, sample("impact_hit_01"), winner, 1.18)
    place(mix, strike(38, .41), winner + .026, .52)
    shimmer(mix, winner + .19, [62, 69, 78, 86], .18)
    # The crown starts at frame 18. Strike the rim when the spring lands.
    crown = winner + 25 / FPS
    for delay, key, weight, pan in [(0, 62, .53, -.26), (.017, 69, .35, -.2),
                                    (.055, 78, .24, .24), (.13, 86, .16, .65)]:
        place(mix, strike(key, .58, metal=True), crown + delay, weight, pan)
    # Scatter small, dry paper transients out from the crown.
    rng = np.random.default_rng(158)
    for delay in sorted(rng.uniform(.05, 1.55, 68)):
        pan = rng.uniform(-.96, .96)
        clip = brush(rng.uniform(.01, .069), [2400, 11900], 84)
        place(mix, clip, crown + delay, .102 * np.exp(-1.22 * delay), pan)


def feather(mix, honor):
    place(mix, travel(brush(.49, [460, 3900], 147), -.98, -.22), honor - .21, .16)
    place(mix, travel(brush(.62, [2700, 11200], 62), -.52, .64), honor - .08, .091)
    shimmer(mix, honor - .14, [59, 66, 74, 81], .15)
    place(mix, sample("magic_sparkle_01"), honor + .15, .61)
    for i, key in enumerate([69, 74, 78, 81]):
        place(mix, strike(key, .36, metal=True), honor + (16 + 6*i) / FPS, .18, (-1)**i * .54)


def ribbon(mix, close):
    flyby(mix, close, .38)
    place(mix, strike(50, .2), close + .09, .51)


def answer(mix, resolve):
    for delay, key, pan in [(0, 62, -.4), (.135, 69, .4), (.31, 74, 0)]:
        place(mix, strike(key, .31, metal=True), resolve + delay, .39, pan)


def room(mix):
    """A single stereo space for the close sounds, with a short dry lead."""
    for side in range(2):
        impulse = air(1.6, [360, 6800]) * np.exp(-time(1.6) * 5.8)
        impulse[:round(.026 * RATE)] = 0
        tail = fftconvolve(mix[:, side], impulse / np.linalg.norm(impulse))
        mix[:, side] += .19 * tail[:len(mix)]


def export_cues():
    """Print each gesture in isolation with its own room decay and pre-roll."""
    from compose import OUT, save
    import shutil

    def write(name, mix):
        room(mix)
        save(name, mix)
        filename = f"{name}.wav"
        shutil.copyfile(OUT / filename, SFX / filename)

    for rank, name, seconds in [
        (10, "signal_exchange_01", 2),
        (9, "paper_feed_01", 1.5),
        (8, "plot_points_01", 2),
        (7, "typing_submit_01", 2),
        (6, "signal_split_01", 2),
        (5, "monitor_pulse_01", 2),
        (4, "clock_timeout_01", 2),
        (3, "motor_ramp_01", 2),
        (2, "bell_trio_01", 3.5),
    ]:
        mix = np.zeros((round(seconds * RATE), 2))
        countdown(mix, rank, 0)
        write(name, mix)

    for name, play, lead_frames, seconds in [
        ("crown_landing_01", victory, 67, 6),
        ("brush_feather_01", feather, 13, 4),
        ("ribbon_sweep_01", ribbon, 13, 2),
        ("mallet_answer_01", answer, 0, 3),
    ]:
        mix = np.zeros((seconds * RATE, 2))
        play(mix, lead_frames / FPS)
        write(name, mix)
