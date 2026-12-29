"""Plugin Parade. Original electronic score and picture cues at 48 kHz."""
import json
import shutil
import sys
from functools import lru_cache
from pathlib import Path

import numpy as np
from scipy.io import wavfile
from scipy.signal import fftconvolve, sawtooth, butter, sosfilt

HERE = Path(__file__).resolve().parent
SHARED = HERE.parents[1] / "shared"
sys.path.insert(0, str(SHARED / "audio/v2"))
sys.dont_write_bytecode = True
from compose import RATE, air, note, place, time
import foley

if "--export-cues" in sys.argv:
    foley.export_cues()
    sys.exit(0)

grid = json.loads((HERE / "src/top-plugins-2026/beats.json").read_text())
ranking = json.loads((SHARED / "motion/content/product.json").read_text())["pluginParade"]["ranking"]
beat = 60 / grid["bpm"]
winner = grid["countdown"] + (len(ranking) - 1) * grid["perRank"]
resolve = grid["end"] - 4
drums = np.zeros((round(grid["end"] * beat * RATE), 2))
bass = np.zeros_like(drums)
synth = np.zeros_like(drums)
cues = np.zeros_like(drums)
duck = np.ones(len(drums))
tau = 2 * np.pi


def hz(key):
    return 440 * 2 ** ((key - 69) / 12)


def gate(t, hold, attack=.004, release=.042):
    return (1 - np.exp(-t / attack)) * np.exp(-np.maximum(t - hold, 0) / release)


def kick():
    t = time(.43)
    sweep = 48*t + 3.1*(1-np.exp(-58*t)) + 1.3*(1-np.exp(-13*t))
    body = np.tanh(1.33*np.sin(tau*sweep)) * np.exp(-10*t)
    return body + .27*air(.43, [1200, 5900])*np.exp(-360*t)


def snap():
    t = time(.32)
    clicks = sum(np.exp(-np.abs(t-offset)*530) for offset in [.002, .009, .017])
    tone = np.sin(tau*(195*t + .22*(1-np.exp(-120*t)))) * np.exp(-28*t)
    return tone + air(.32, [950, 9600])*(.3*clicks + .43*np.exp(-24*t))


@lru_cache(None)
def low(key, hold):
    t = time(hold + .22)
    phase = tau*hz(key)*(t + .005*(1-np.exp(-96*t)))
    body = np.sin(phase) + .27*np.sin(phase*2) + .14*np.sin(phase*3)
    return np.tanh(1.04*body) * gate(t, hold, .009, .031)


@lru_cache(None)
def pad(chord, hold, bright):
    # Spread the detuned voices across the stereo field, leaving the sub in mono.
    t = time(hold + .55)
    mix = np.zeros((len(t), 2))
    for key in chord:
        for pan in [-.93, -.38, .38, .93]:
            phase = tau*hz(key)*(1 + pan*.008)*t + key*pan
            wave = sawtooth(phase) + .35*np.sin(phase*2)
            place(mix, wave, 0, .54, pan)
    filt = butter(2, 1800 if bright else 720, fs=RATE, output="sos")
    return sosfilt(filt, mix, axis=0) * gate(t, hold, .013, .084)[:, None]


# Bass and wide upper voicings in D major.
G = (31, (55, 62, 66, 69))
A = (33, (57, 61, 64, 71))
Bm = (35, (54, 59, 62, 69))
D = (38, (54, 57, 62, 64))

# Alternate two bass rhythms. Leave a pocket before the second snare.
grooves = [
    [(0, 0, .78), (1.25, 12, .21), (1.75, 0, .41), (2.5, 0, .62), (3.5, 7, .21)],
    [(0, 0, 1.13), (1.5, 7, .23), (2.25, 0, .46), (3.25, 12, .21), (3.75, 0, .17)],
]


def section(start, stop, progression):
    for index, at in enumerate(range(start, stop, 4)):
        yield at, min(4, stop-at), progression[index % len(progression)]


def bars():
    yield from section(0, grid["plugins"], [G, A])
    yield from section(grid["plugins"], grid["visits"], [Bm])
    yield from section(grid["visits"], grid["title"], [D, G])
    yield from section(grid["title"], grid["countdown"], [A])
    yield from section(grid["countdown"], winner-4, [G, A, Bm, D, G, A, D, Bm])
    yield winner-4, 4, A
    yield from section(winner, resolve, [D, G, Bm, A, G, D, A])
    yield resolve, 4, D


kick_sound = kick()
recovery = 1 - .94*np.exp(-np.maximum(time(.5) - .043, 0)*12)
for bar, (start, span, (root, chord)) in enumerate(bars()):
    final = start == resolve
    pickup = start in (winner-4, grid["title"])
    limit = min(span, 2) if pickup else span
    drop = grid["countdown"] <= start < grid["honor"]
    for offset in ([0] if final else [0, 1.75, 2.5, 3.5]):
        if offset >= limit:
            break
        at = (start+offset)*beat
        place(drums, kick_sound, at, .98 if offset == 0 else .84)
        pos = round(at*RATE)
        window = duck[pos:pos+len(recovery)]
        window *= recovery[:len(window)]
    if final:
        place(synth, pad(chord, .85, True), start*beat, .136)
        place(bass, low(root, .96), start*beat, .55)
        break
    for n in range(limit):
        at = (start+n)*beat
        if n % 2:
            place(drums, snap(), at+.006, .52)
            place(drums, snap(), at+.021, .17, .59)
        for j, gain in enumerate([.032, .048, .098, .04]):
            if not drop and j % 2:
                continue
            t = time(.25)
            hat = air(.25, [6300, 15800])*np.exp(-t*(26 if j == 2 else 92))
            place(drums, hat, at + beat*(j*.25 + .041*(j%2)), gain, (-1)**j*.47)
        # Short stereo shaker answers the snare on the swung sixteenths.
        if n % 2:
            for delay, pan in [(.29, -.54), (.8, .54)]:
                t = time(.125)
                brush = air(.125, [4200, 12800])*np.sin(np.pi*t/.125)**3
                place(drums, brush, at+delay*beat-.035, .06, pan)
    for offset, interval, hold in grooves[bar % 2]:
        if offset < limit:
            place(bass, low(root+interval, hold*beat), (start+offset)*beat, .58)
    # An airy chord slides in behind the beat. Keep the melody out of the
    # foreground so the motion cues can lead the countdown.
    pulses = [(0, 1.14), (1.5, .53), (2.75, .84)]
    for offset, hold in pulses if drop else [(0, limit-.2)]:
        if offset < limit:
            place(synth, pad(chord, hold*beat, drop), (start+offset)*beat, .117)
    if not pickup and span == 4:
        swell = pad(chord, beat, False)[::-1]
        place(synth, swell, (start+span)*beat-len(swell)/RATE, .072)


# Make space for each foreground event before summing, especially the
# short silence between the last snare roll and the winner's downbeat.
music_gain = np.ones(len(drums))


def dip(at, hold, gain, attack=.09, release=.31):
    start = max(0, round((at - attack) * RATE))
    stop = min(len(drums), round((at + hold + release) * RATE))
    t = np.arange(start, stop) / RATE - at
    amount = np.interp(t, [-attack, 0, hold, hold + release], [1, gain, gain, 1])
    music_gain[start:stop] *= amount


for arrival in [grid["countdown"], winner]:
    pause = .29 if arrival == winner else .09
    duration = 2 * beat - pause
    t = time(duration)
    rise = air(duration, [780, 8000]) * (t / duration)**2
    place(cues, rise, (arrival - 2) * beat, .13)
    for n in range(8):
        at = (arrival - 2) * beat + duration * n / 8
        place(drums, snap(), at, .065 + .029 * n, n * .06 - .2)

foley.opening(cues, grid, beat)
dip(0, .37, .44)
dip(grid["plugins"] * beat, .16, .74)
dip(grid["visits"] * beat, .38, .61)
for i in range(len(ranking) - 1):
    rank = len(ranking) - i
    at = (grid["countdown"] + i * grid["perRank"]) * beat
    foley.countdown(cues, rank, at)
    dip(at, .87 if rank in (3, 4, 5) else .52, .52 if rank in (4, 7) else .68)

honor = grid["honor"] * beat
foley.victory(cues, winner * beat)
foley.feather(cues, honor)
foley.ribbon(cues, grid["close"] * beat)
foley.answer(cues, resolve * beat)
comments = grid["comments"] * beat
place(cues, foley.sample("ui_pop_01"), comments + .08, .9, .54)
place(cues, foley.strike(69), comments + .4, .32, -.24)
foley.room(cues)
dip(winner * beat, .84, .57)
# Clear the brush attack, then restore the beat as the sparkles fade.
dip(honor - .06, .46, .62, attack=.14, release=.42)
dip(resolve * beat, .34, .68)

# Sidechain the bass and synth to each kick, leaving the graphic cues upfront.
for side in range(2):
    impulse = air(1.1, [280, 7800])*np.exp(-time(1.1)*5.7)
    echo = fftconvolve(synth[:, side], impulse/np.linalg.norm(impulse))
    synth[:, side] += .23*echo[:len(synth)]
music = drums + bass*duck[:, None] + synth*(.33 + .67*duck[:, None])
mix = music * music_gain[:, None] + cues
# Cut the reverb along with the music. Fade back in over the first millisecond.
cut = round(winner * beat * RATE)
gap = round(.26 * RATE)
mix[cut-gap:cut] *= np.interp(
    np.arange(gap), [0, .055 * RATE, gap-1], [1, .012, .012]
)[:, None]
mix[cut:cut+48] *= np.linspace(0, 1, 48)[:, None]
mix = np.tanh(mix * .58)
mix[-RATE:] *= np.linspace(1, 0, RATE)[:, None]
wavfile.write(HERE / "public/parade.wav", RATE, np.rint(mix*31500).astype("<i2"))
shutil.copyfile(HERE.parent / "feather-wand/public/feather-wand.png", HERE / "public/feather-wand.png")
