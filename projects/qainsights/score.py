"""Plugin Parade. Stereo disco-pop arrangement on the same beat grid as the edit."""
import json
import shutil
import sys
from pathlib import Path

import numpy as np
from scipy.io import wavfile
from scipy.signal import fftconvolve

HERE = Path(__file__).resolve().parent
SHARED = HERE.parents[1] / "shared"
sys.path.insert(0, str(SHARED / "audio/v2"))
sys.dont_write_bytecode = True
from compose import RATE, air, note, place, time

grid = json.loads((HERE / "src/top-plugins-2026/beats.json").read_text())
beat = 60 / grid["bpm"]
drums = np.zeros((round(grid["end"] * beat * RATE), 2))
band = np.zeros_like(drums)
cues = np.zeros_like(drums)
tau = 2 * np.pi


def hz(key):
    return 440 * 2 ** ((key - 69) / 12)


def gate(t, hold, release=.042):
    return np.minimum(1, t / .004) * np.exp(-np.maximum(t - hold, 0) / release)


def kick():
    t = time(.5)
    body = np.sin(tau * (52*t + 2.3*(1-np.exp(-61*t))))
    return np.tanh(1.75*body) * np.exp(-9*t) + .27*air(.5, [1500, 5400])*np.exp(-270*t)


def clap():
    t = time(.35)
    flutter = sum(np.exp(-np.abs(t-hit)*290) for hit in [.006, .014, .023])
    return (air(.35, [900, 8200]) * (.3*flutter + .23*np.exp(-22*t))
            + .4*note(202, .35, decay=.038))


def bass(key, length):
    t = time(length + .22)
    angle = tau * hz(key) * (t + .001*(1-np.exp(-90*t)))
    body = np.sin(angle) + .48*np.sin(2*angle) + .32*np.sin(3*angle)
    slap = np.sin(6*angle) * np.exp(-33*t)
    return np.tanh(1.38*body + .9*slap) * gate(t, length, .026) * np.exp(-1.6*t)


def brass(key, length, detune):
    t = time(length + .24)
    angle = tau*hz(key)*detune*(t - .0016*(1-np.exp(-85*t)) + .00012*np.sin(32*t)*t)
    tone = sum(np.sin(n*angle) / n**1.12 for n in range(1, 10))
    return tone * gate(t, length) * (1-np.exp(-105*t)) * (.62 + .38*np.exp(-13*t))


def keys(key, length):
    t = time(length + .25)
    angle = tau*hz(key)*t
    return (np.sin(angle + 1.7*np.sin(2.002*angle)*np.exp(-15*t)) + .27*np.sin(2*angle)) * gate(t, length) * np.exp(-4*t)


def fly(at, power):
    t = time(.32)
    env = np.sin(np.pi*t/.32)**3
    sound = .14*air(.32, [680, 4800]) + .25*np.sin(tau*(220*t + 800*t*t))
    place(cues, env*sound, at-.16, power, -.45)
    place(cues, env*sound, at-.139, power*.7, .55)


def boing(at, key):
    t = time(.28)
    angle = tau*hz(key)*(t + .009*np.exp(-40*t) - .24*t*t)
    place(cues, np.sin(angle)*gate(t,.012)*np.exp(-4*t), at, .38, -.3)


def bell(at, pitches, gap, volume):
    for i, key in enumerate(pitches):
        place(cues, note(hz(key), 1.45, .003, .33, .32),
              at + i*gap, volume, -.46 + .82*i/len(pitches))


# Bass root and upper voicings in D major, including a dominant pickup to the winner.
D = (38, 57, 61, 66, 73)
G = (31, 59, 62, 66, 69)
A = (33, 57, 61, 64, 71)
Bm = (35, 57, 62, 66, 73)
Em = (40, 59, 62, 67, 74)
Fsm = (42, 57, 61, 64, 69)
ranking = json.loads((SHARED / "motion/content/product.json").read_text())["pluginParade"]["ranking"]
winner = grid["countdown"] + (len(ranking)-1)*grid["perRank"]
resolve = grid["end"] - 4

# Pair harmony, melodic phrase and lead voice. A short last bar lets the
# pickup and final chord land exactly on their cues even between downbeats.
verse = [(G,2,keys), (A,3,brass), (D,0,brass), (Bm,1,keys), (G,2,brass),
         (A,3,brass), (D,0,brass), (Fsm,1,keys), (G,2,brass), (Em,2,keys)]
celebration = [(D,0,brass), (G,2,brass), (Bm,1,keys), (A,3,keys), (G,2,brass)]


def section(start, stop, progression):
    index = 0
    while start < stop:
        yield start, min(4, stop-start), *progression[index % len(progression)]
        start += 4
        index += 1


def bars():
    yield from section(0, winner-4, verse)
    yield winner-4, 4, A, 3, brass
    yield from section(winner, resolve, celebration)
    yield resolve, 4, D, 0, brass


kick_sound = kick()
for start, span, (root, *voicing), _, _ in bars():
    final = start == resolve
    buildup = start == winner-4
    play_until = 2 if buildup else span
    # Four-on-the-floor, doubled handclaps, alternating sixteenths on the shaker.
    for n in range(4):
        at = (start+n)*beat
        if n >= play_until:
            break
        place(drums, kick_sound, at, .72)
        if n%2:
            for pan in [-.42,.42]:
                place(drums, clap(), at + .008*(1+pan), .52, pan)
        if final:
            break
        for j in range(4):
            t = time(.25)
            hat = air(.25, [6200,15500])*np.exp(-t*(29 if j==2 else 89))
            place(drums, hat, at+j*beat/4+.008*(j%2), [.05,.036,.103,.041][j], (-1)**j*.43)
    if buildup:
        for n in range(10):
            place(drums, clap(), (start+2+n*.19)*beat, .16+.045*n, n*.06-.3)
    for offset, interval, duration in [(0,0,.73),(.81,12,.14),(1.5,7,.31),
                                        (2,0,.38),(2.75,12,.2),(3.5,7,.32)]:
        if offset >= play_until or (final and offset):
            break
        place(drums, bass(root+interval, .88 if final else beat*duration),
              (start+offset)*beat, .38)
    for offset in [0,.5,1.5,2.25,3.5]:
        if offset >= play_until or (final and offset):
            break
        for index, pitch in enumerate(voicing):
            place(band, keys(pitch, .73 if final else .12), (start+offset)*beat+index*.006,
                  .16, index*.41-.64)
    if start in [0,grid["title"],grid["countdown"],winner,grid["close"],resolve]:
        t = time(1.45)
        place(band, air(1.45,[4300,14500])*np.exp(-4*t), start*beat, .122, .31)

# A syncopated hook, passed between short horn stabs and bell-like electric keys.
phrases = [
    [(0,74,.54),(.75,73,.26),(1.5,69,.39),(2.5,66,.63),(3.5,69,.28)],
    [(0,71,.74),(1.5,69,.33),(2,66,.73),(3,64,.29),(3.5,62,.36)],
    [(0,67,.63),(.75,69,.28),(1.5,71,.4),(2.75,74,.46),(3.5,71,.3)],
    [(0,69,1.11),(1.5,64,.28),(2.5,69,.25),(3,71,.32),(3.5,73,.38)],
]
for start, span, _, pattern, voice in bars():
    final = start == resolve
    play_until = 2 if start == winner-4 else span
    for offset, pitch, duration in phrases[pattern]:
        if offset >= play_until or (final and offset):
            break
        at = (start+offset)*beat
        length = .76 if final else duration*beat
        if voice is keys:
            place(band, keys(pitch+12,length), at, .245, -.12)
            place(band, keys(pitch+12,length), at+.1875, .06, .58)
        else:
            for pan in [-.44,.44]:
                place(band, brass(pitch,length,1+pan*.008), at, .167, pan)
            place(band, brass(pitch-12,length,1), at, .13, .1)

for i in range(len(ranking)):
    at = (grid["countdown"]+i*grid["perRank"])*beat
    fly(at,.33)
    boing(at+.064,[62,66,67,69,74,73,71,76,76,86][i])
    for tick in range(4):
        place(cues, note(1190+tick*128,.074,.0006,.011), at+.19+tick*.082, .088, tick*.11)

for section in ["title","countdown","honor","close"]:
    fly(grid[section]*beat,.88)
boing(.02,74)
boing(grid["weeks"]*beat,81)
bell(winner*beat+.36,[74,78,81,86,90],.065,.24)
bell(grid["honor"]*beat+.17,[78,81,85,90,93],.103,.18)
bell(resolve*beat,[62,69,74,78,81,86],.085,.24)
_, sparkle = wavfile.read(SHARED / "motion/public/sfx/magic_sparkle_01.wav")
place(cues, sparkle/32768, grid["honor"]*beat+.33, .39)

# A short stereo room keeps the brass and bell trails out of the kick and bass.
mix = drums+band+cues
for side in range(2):
    impulse = air(.62,[380,7100])*np.exp(-time(.62)*8.8)
    echo = fftconvolve((band+cues)[:,side], impulse/np.linalg.norm(impulse))
    mix[:,side] += .145*echo[:len(mix)]
mix = np.tanh(mix*1.04)
mix[-RATE:] *= np.linspace(1,0,RATE)[:,None]
wavfile.write(HERE / "public/parade.wav",RATE,np.rint(mix*31500).astype("<i2"))
shutil.copyfile(HERE.parent / "feather-wand/public/feather-wand.png",HERE / "public/feather-wand.png")
