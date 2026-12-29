"""Stage private fonts and mix the 60 fps VS Code cut at 48 kHz."""
import json
from pathlib import Path
import shutil
import subprocess
import sys

import numpy as np
from scipy.io import wavfile

PROJECT = Path(__file__).resolve().parents[2]
SHARED = PROJECT.parents[1] / 'shared'
MOTION = SHARED / 'motion'
SOUNDS = SHARED / 'audio/v2/renders'
sys.path.insert(0, str(SHARED))
from audio.v2.compose import note, place

TARGET = PROJECT / 'public/vscode/generated'
TARGET.mkdir(exist_ok=True)
RATE = 48000
SAMPLES = RATE // 60

subprocess.run([sys.executable, MOTION / 'scripts/fonts.py'], check=True)
for font in ['CabinetGrotesk-Extrabold.woff2', 'Switzer-Medium.woff2', 'CommitMono-Regular.otf']:
    shutil.copy(MOTION / 'public/fonts' / font, TARGET)
if not all((SOUNDS / name).exists() for name in ('music_drop_90.wav', 'music_calm_loop.wav')):
    subprocess.run([sys.executable, SOUNDS.parent / 'compose.py'], check=True)


def read(path):
    rate, audio = wavfile.read(path)
    if rate != RATE or audio.dtype != np.int16 or audio.shape[1] != 2:
        raise ValueError(f'Expected stereo PCM16 at {RATE} Hz in {path}')
    return audio.astype(float) / 32768


words = json.loads((MOTION / 'content/product.json').read_text())['vscode']['features']
feature_frames = 24
overview = 2700 + len(words) * feature_frames
grafana = overview + 540
downloads = grafana + 300
ending = downloads + 180
chime = ending + 135

# Let the card melody take over the beat, then ease out the drums under the feather.
landing = read(PROJECT / 'public/Landing.wav')
music = read(SOUNDS / 'music_drop_90.wav')[:ending * SAMPLES + len(landing)]
frames = np.arange(len(music)) / SAMPLES
gain = np.interp(frames,
    [0, 165, 190, 1410, 1460, 1630, 1680, 2090, 2190, 2380, 2475, 2490, 2660, 2700,
     overview - 18, overview + 12, downloads, ending - 45, ending, chime - 30, chime + 28],
    [.46, .48, .50, .49, .31, .35, .28, .30, .43, .44, .16, .54, .51, .22,
     .22, .46, .50, .43, .34, .23, 0])
mix = music * gain[:, None]


def cue(frame, name, volume, pan=0):
    sound = read(SOUNDS / (name + '.wav'))
    start = frame * SAMPLES
    length = min(len(sound), len(mix) - start)
    mix[start:start+length] += sound[:length] * volume * np.sqrt([1-pan, 1+pan])


def type_text(frame, text, spacing):
    # Group fast bursts so the tails of the keyboard samples do not pile up.
    last_tap = -10
    for index, char in enumerate(text):
        tap = frame + int(np.ceil(index * spacing))
        if tap - last_tap < 4:
            continue
        name = 'key_space_01' if char == ' ' else 'key_soft_0' + str(1 + index % 8)
        cue(tap, name, .12)
        last_tap = tap


type_text(300, 'Feather Wand', 4)
type_text(544, 'new jmeter', 2)
type_text(632, 'checkout', 4)
type_text(944, 'Open product 42 and add it to the cart.', 2)
type_text(1659, 'Why does Add to cart return 404?', 2)
type_text(1985, 'Move the extractor under Create cart.', 1.5)
type_text(2355, 'smoke', 4)
type_text(grafana + 24, 'http://localhost:3000', 2)
type_text(grafana + 74, '•' * 16, 2)
for click in [260, 482, 618, 828, 924, 1102, 1293, 1373, 1980, 2191, 2448, grafana - 30]:
    cue(click, 'mouse_crisp_01', .55)
for change in [180, 540, 750, 1650, 2310, overview + 300, downloads]:
    cue(change - 9, 'whoosh_short_01', .24)

# Two four-note phrases at the scroll's 150 BPM, using the score's bell and bass.
melody = [293.66, 369.99, 440, 587.33, 493.88, 329.63, 440, 554.37]
cue(2700 - 22, 'whoosh_reverse_01', .40, -.3)
for index, beat in enumerate(range(2700, overview, feature_frames)):
    pitch = melody[index % len(melody)]
    at = (beat + 2) / 60
    pan = .36 * np.sin(index * np.pi / 2)
    bell = note(pitch, 1.6, attack=.012, decay=.21, brightness=.14)
    place(mix, bell, at, .088, pan)
    place(mix, bell, at + .2, .022, -pan)
    if index % 2 == 0:
        place(mix, note(73.42, .8, decay=.12), at, .14)
    if index % 4:
        cue(beat - 4, 'whoosh_short_01', .22, -pan)
    else:
        cue(beat - 10, 'whoosh_soft_01', .34, pan)
cue(overview - 12, 'whoosh_medium_01', .35)
cue(overview, 'magic_glass_01', .085)
for frame, name, level in [
    (0, 'magic_shimmer', .33), (33, 'ui_response', .35),
    (356, 'ui_pop', .33), (490, 'ui_toggle', .36), (690, 'key_enter', .55),
    (838, 'ui_slide', .24), (1112, 'whoosh_soft', .28),
    (1139, 'ui_pop', .24), (1210, 'ui_pop', .24), (1298, 'ui_response', .3),
    (1458, 'build_short', .25), (1528, 'status_error', .36),
    (1743, 'ui_response', .45), (2051, 'ui_pop', .32),
    (2195, 'whoosh_soft', .30), (2247, 'magic_glass', .32),
    (2375, 'ui_slide', .31), (2457, 'build_short', .38),
    (2490, 'impact_thud', .41), (2548, 'status_success', .54),
    (overview + 12, 'ui_pop', .22), (overview + 30, 'ui_pop', .22),
    (overview + 315, 'ui_response', .28), (grafana - 6, 'ui_slide', .28),
    (grafana + 110, 'ui_tick', .24), (grafana + 163, 'ui_tick', .24),
    (downloads + 30, 'brand_signature', .29),
]:
    cue(frame, name + '_01', level)
cue(2519, 'ui_tick_02', .3, -.65)
cue(2526, 'ui_tick_03', .3, .65)
# Let the quieter arrangement resolve to D major on the feather's downbeat.
calm = read(SOUNDS / 'music_calm_loop.wav')
resolution = calm[12*RATE:]
fade = np.interp(np.arange(len(resolution)) / RATE, [0, .012, .12, 1, 2.7], [0, .18, .25, .21, 0])
place(mix, resolution * fade[:, None], chime / 60)
cue(chime - 180, 'ambience_pad_01', .32)
landing_gain = np.interp(frames[ending*SAMPLES:],
                         [ending, ending + 75, chime - 6, chime, chime + 60],
                         [0, .31, .35, .21, .29])
mix[ending*SAMPLES:] += landing * landing_gain[:, None]
wavfile.write(TARGET / 'mix.wav', RATE, np.rint(mix / np.max(abs(mix)) * 30000).astype('<i2'))
