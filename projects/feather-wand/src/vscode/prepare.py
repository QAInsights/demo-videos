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
if not (SOUNDS / 'music_drop_90.wav').exists():
    subprocess.run([sys.executable, SOUNDS.parent / 'compose.py'], check=True)


def read(path):
    rate, audio = wavfile.read(path)
    if rate != RATE or audio.dtype != np.int16 or audio.shape[1] != 2:
        raise ValueError(f'Expected stereo PCM16 at {RATE} Hz in {path}')
    return audio.astype(float) / 32768


# Pull the rhythm back during the diagnosis and open space for the final chime.
music = read(SOUNDS / 'music_drop_90.wav')
frames = np.arange(len(music)) / SAMPLES
gain = np.interp(frames,
    [0, 165, 190, 1410, 1460, 1630, 1680, 2090, 2190, 2380, 2475, 2490, 2660, 2740, 4260, 5085, 5120, 5235, 5260, 5398],
    [.46, .48, .50, .49, .31, .35, .28, .30, .43, .44, .16, .54, .51, .39, .50, .50, .27, .20, .06, 0])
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
type_text(4824, 'http://localhost:3000', 2)
type_text(4874, '•' * 16, 2)
for click in [260, 482, 618, 828, 924, 1102, 1293, 1373, 1980, 2191, 2448, 4770]:
    cue(click, 'mouse_crisp_01', .55)
for change in [180, 540, 750, 1650, 2310, 2700, 4260, 4560, 5100]:
    cue(change - 9, 'whoosh_short_01', .24)
for chapter in range(2700, 4260, 390):
    cue(chapter + 15, 'ui_pop_01', .22, -.45)
    cue(chapter + 120, 'ui_tick_02', .23)
    cue(chapter + 225, 'ui_tick_03', .23, .45)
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
    (4272, 'ui_pop', .22), (4290, 'ui_pop', .22), (4575, 'ui_response', .28),
    (4794, 'ui_slide', .28), (4910, 'ui_tick', .24), (4963, 'ui_tick', .24),
    (5158, 'brand_signature', .29),
]:
    cue(frame, name + '_01', level)
cue(2519, 'ui_tick_02', .3, -.65)
cue(2526, 'ui_tick_03', .3, .65)
drift = subprocess.check_output(['ffmpeg','-v','error','-i', MOTION / 'public/drift.flac',
                                 '-ar','48000','-ac','2','-f','f32le','-'])
landing = np.frombuffer(drift, '<f4').reshape(-1, 2)
mix[5100*SAMPLES:] += landing * .34
wavfile.write(TARGET / 'mix.wav', RATE, np.rint(mix / np.max(abs(mix)) * 30000).astype('<i2'))
