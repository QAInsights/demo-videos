"""Stage private fonts and mix the 60 fps VS Code cut at 48 kHz."""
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
TARGET = PROJECT / 'public/vscode/generated'
TARGET.mkdir(exist_ok=True)
RATE = 48000
SAMPLES = RATE // 60

subprocess.run([sys.executable, MOTION / 'scripts/cabinet.py'], check=True)
for font in ['CabinetGrotesk-Extrabold.woff2', 'Switzer-Medium.woff2']:
    shutil.copy(MOTION / 'public/generated' / font, TARGET)
shutil.copy(MOTION / 'public/fonts/CommitMono.otf', TARGET)
if not (SOUNDS / 'music_drop_60.wav').exists():
    subprocess.run([sys.executable, SOUNDS.parent / 'compose.py'], check=True)


def read(path):
    rate, audio = wavfile.read(path)
    if rate != RATE or audio.dtype != np.int16 or audio.shape[1] != 2:
        raise ValueError(f'Expected stereo PCM16 at {RATE} Hz in {path}')
    return audio.astype(float) / 32768


# Pull the rhythm back during the diagnosis and open space for the final chime.
music = read(SOUNDS / 'music_drop_60.wav')
frames = np.arange(len(music)) / SAMPLES
gain = np.interp(frames,
    [0, 225, 250, 1430, 1460, 1670, 1720, 2200, 2280, 2790, 2865, 2880, 3080, 3285, 3320, 3435, 3460, 3598],
    [.46, .48, .50, .49, .31, .35, .28, .30, .43, .44, .16, .54, .51, .50, .27, .20, .06, 0])
mix = music * gain[:, None]


def cue(frame, name, volume, pan=0):
    sound = read(SOUNDS / (name + '.wav'))
    start = frame * SAMPLES
    length = min(len(sound), len(mix) - start)
    mix[start:start+length] += sound[:length] * volume * np.sqrt([1-pan, 1+pan])


def type_text(frame, text, spacing):
    for index, char in enumerate(text):
        name = 'key_space_01' if char == ' ' else 'key_soft_0' + str(1 + index % 8)
        cue(frame + int(np.ceil(index * spacing)), name, .15)


type_text(391, 'Feather Wand', 4)
type_text(664, 'new jmeter', 2)
type_text(1689, 'Why does Add to cart return 404?', 2)
type_text(2045, 'Move the extractor under Create cart.', 1.5)
type_text(2719, 'smoke', 5)
for click in [320, 600, 742, 910, 1109, 2040, 2277, 2819]:
    cue(click, 'mouse_crisp_01', .55)
for change in [240, 660, 1020, 1230, 1680, 2400, 2640, 3120]:
    cue(change - 9, 'whoosh_short_01', .24)
for frame, name, level in [
    (0, 'magic_shimmer', .33), (65, 'ui_response', .35),
    (450, 'ui_pop', .33), (611, 'ui_toggle', .36), (807, 'key_enter', .55),
    (1304, 'ui_slide', .30), (1458, 'build_short', .25),
    (1528, 'status_error', .36), (1773, 'ui_response', .45),
    (2111, 'ui_pop', .32), (2281, 'whoosh_soft', .30),
    (2341, 'magic_glass', .32), (2488, 'ui_tick', .25),
    (2517, 'ui_tick', .25), (2744, 'ui_slide', .31),
    (2847, 'build_short', .38), (2880, 'impact_thud', .41),
    (2938, 'status_success', .54), (3188, 'brand_signature', .34),
]:
    cue(frame, name + '_01', level)
cue(2909, 'ui_tick_02', .3, -.65)
cue(2916, 'ui_tick_03', .3, .65)
drift = subprocess.check_output(['ffmpeg','-v','error','-i', MOTION / 'public/drift.flac',
                                 '-ar','48000','-ac','2','-f','f32le','-'])
landing = np.frombuffer(drift, '<f4').reshape(-1, 2)
mix[3300*SAMPLES:] += landing * .58
wavfile.write(TARGET / 'mix.wav', RATE, np.rint(mix / np.max(abs(mix)) * 30000).astype('<i2'))
