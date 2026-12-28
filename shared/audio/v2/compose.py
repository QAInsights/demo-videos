"""Render the second sound set and music at 48 kHz. Run from any directory."""
from pathlib import Path
import hashlib
import shutil
import numpy as np
from scipy import signal
from scipy.io import wavfile

ROOT = Path(__file__).resolve().parent
OUT = ROOT / 'renders'
OUT.mkdir(exist_ok=True)
RATE = 48000
rng = np.random.default_rng(2027)


def time(seconds):
    return np.arange(round(seconds * RATE)) / RATE


def save(name, audio, peak=.45, loop=False):
    if audio.ndim == 1:
        audio = np.column_stack((audio, audio))
    if not loop:
        n = min(len(audio) // 3, 700)
        audio[-n:] *= np.linspace(1, 0, n)[:, None]
        audio[:48] *= np.linspace(0, 1, 48)[:, None]
    audio = audio * (peak / np.max(abs(audio)))
    wavfile.write(OUT / (name + '.wav'), RATE, np.rint(audio * 32767).astype('<i2'))


def air(seconds, band):
    t = time(seconds)
    filt = signal.butter(2, band, btype='bandpass', fs=RATE, output='sos')
    noise = signal.sosfilt(filt, rng.standard_normal(len(t)))
    return noise / noise.std()


def note(hz, seconds=1, attack=.004, decay=.22, brightness=.24):
    t = time(seconds)
    a = t * 2 * np.pi * hz
    tone = np.sin(a) + brightness * (np.sin(a*2.002) + .44*np.sin(a*3.01)) * np.exp(-9*t)
    return tone * (1-np.exp(-t/attack)) * np.exp(-t/decay)


def place(mix, clip, at, gain=1, pan=0):
    start = int(round(at * RATE))
    stop = min(start + len(clip), len(mix))
    if stop <= start:
        return
    stereo = clip[:, None] if clip.ndim == 1 else clip
    mix[start:stop] += stereo[:stop-start] * (gain*np.sqrt([1-pan, 1+pan]))


def effects():
    names = ['key_soft_0'+str(i) for i in range(1, 9)] + ['key_space_01', 'key_enter_01']
    refs = dict(zip(['K'+str(i) for i in range(1, 11)], names))
    refs.update(dict(S1='whoosh_soft_01', S2='whoosh_medium_01', S3='whoosh_hard_01',
                     S4='whoosh_reverse_01', S5='whoosh_short_01', P1='ui_slide_01',
                     P3='ui_pop_01', R2='ui_response_01', D2='status_success_01'))
    refs['02'] = 'ui_toggle_01'
    for key, name in refs.items():
        shutil.copyfile(next((ROOT.parent/'v1').glob(key+'-*.wav')), OUT/(name+'.wav'))
    _, take = wavfile.read(next((ROOT.parent/'v1').glob('N2-*.wav')))
    save('key_burst_01', take[RATE:RATE+52800].astype(float))
    for n in range(1, 4):
        pitch = .87 + n*.07
        t = time(.09)
        press = (.42*air(.09, [700, 4800]) + note(1190*pitch, .09, .0004, .011))*np.exp(-240*t)
        release = (.33*air(.09, [1200, 7500]) + note(1840*pitch, .09, .0003, .009))*np.exp(-310*t)
        for name, clip in [('press', press), ('release', release)]:
            save(f'mouse_{name}_0{n}', clip)
        for name, level, times in [('soft',.22,[0]),('crisp',.74,[0]),('double',.48,[0,.145])]:
            mix = np.zeros((len(time(times[-1]+.16)), 2))
            for at in times:
                place(mix, press, at, 1, -.09)
                place(mix, release, at+.042, level, .1)
            if name == 'soft':
                mix = signal.sosfilt(signal.butter(2, 2100, fs=RATE, output='sos'),mix,axis=0)
            save(f'mouse_{name}_0{n}', mix)
        save(f'ui_tick_0{n}', note(780*pitch,.12,.001,.014))
    for name, seconds in [('short',.55),('long',2.4),('suction',.82)]:
        t = time(seconds)
        p = t/seconds
        curve = np.sin(np.pi*p)**.36 * p**(4 if name=='suction' else 1)
        hz = 102 * 2**(p*2.7)
        if name == 'suction':
            hz = hz[::-1]
        tone = np.sin(np.cumsum(hz)*2*np.pi/RATE)
        save('build_'+name+'_01', curve*(.53*tone+.21*air(seconds,[260,3500])))
    for name, base, length, edge in [('thud',83,.43,.07),('sub',46,1.25,.02),('hit',61,1.65,.23)]:
        t = time(length)
        a = 2*np.pi*base*(t+.049*(1-np.exp(-48*t)))
        hit = np.sin(a)*np.exp(-t*6/length)+edge*air(length,[100,2400])*np.exp(-18*t)
        save('impact_'+name+'_01',np.tanh(1.25*hit))
    melodies = {
        'ui_copy': [660,990], 'magic_shimmer':[440,660,880,1109,1318],
        'magic_sparkle':[1318,1760,2217], 'magic_glass':[987.77,1480],
        'status_error':[330,294], 'status_progress':[540,588,660,740],
        'brand_signature':[369.99,554.37,659.25,987.77],
    }
    for name, notes in melodies.items():
        mix = np.zeros((len(time(1.8 if name=='brand_signature' else 1.32)),2))
        for i, hz in enumerate(notes):
            at = i*(.083 if name.startswith('magic') else .151)
            guitar = note(hz, 1.28, .007, .31 if len(notes)>2 else .15)
            place(mix,guitar,at,1,.19*(-1)**i)
            place(mix,guitar,at+.145,.14,.45*(-1)**(i+1))
        save(name+'_01',mix)
    t = time(2)
    save('magic_swell_01', (air(2,[250,3400])*.12+note(330,2,.45,1.6))*np.sin(np.pi*t/2)**2)
    save('ambience_room_01',air(6,[75,1100]),.075)
    pad = sum(note(hz,6,.6,5) for hz in [110,164.81,246.94,329.63])
    save('ambience_pad_01',pad*np.sin(np.pi*time(6)/6)**2,.22)


def bed(seconds, calm=False):
    # Eight 120 BPM bars per 16-second phrase. A four-note bell echoes the brand.
    mix = np.zeros((seconds*RATE,2))
    chords = [(45,52,59,61), (40,52,56,66), (42,49,57,64), (38,50,57,61)]
    for bar in range(seconds//2):
        at = 2*bar
        root, *upper = chords[(bar//2)%4]
        def hz(midi):
            return 440*2**((midi-69)/12)
        for i, midi in enumerate(upper):
            voice = note(hz(midi),4,.19,1.32,.09)
            voice *= np.minimum(1,(4-time(4))*2)
            place(mix, voice, at, .18, -.42+i*.42)
            place(mix, note(hz(midi)*1.003,3,.3,.76,.08), at, .08, .42-i*.42)
        for j, step in enumerate([1,0,2,1,2] if bar%2 else [0,2,1,2,0]):
            start = at+[0,.375,.75,1.25,1.75][j]
            if (calm or bar<2) and j%2:
                continue
            bell = note(hz(upper[step]+12),1,.008,.205,.18)
            place(mix,bell,start,.22 if j else .31,.26*(-1)**j)
            place(mix,bell,start+.375,.052,-.4*(-1)**j)
        if calm or bar<2:
            continue
        for pos in [0,.75,1,1.5]:
            place(mix,note(hz(root-12),.49,.012,.245,.34),at+pos,.48)
        for pos in [0,1]:
            t=time(.34)
            kick=np.sin(2*np.pi*(54*t+2.4*(1-np.exp(-34*t))))*np.exp(-15*t)
            place(mix,kick,at+pos,.77)
            place(mix,air(.13,[430,4100])*np.exp(-44*time(.13)),at+pos+.5,.092)
        if bar%8!=7:
            for pos in [.25,.75,1.25,1.75]:
                place(mix,air(.09,[5600,9800])*np.exp(-66*time(.09)),at+pos,.028,.3)
    if calm:
        # Wrap the tails of the final bars onto the next downbeat.
        return np.tanh(mix)
    mix[-RATE:] *= np.linspace(1,0,RATE)[:,None]
    return np.tanh(mix)


if __name__ == '__main__':
    effects()
    for length in [30,60,90]:
        save(f'music_drop_{length}',bed(length),.69)
    # The middle phrase has a full bar of reverb on both sides of the seam.
    save('music_calm_loop',bed(48,True)[16*RATE:32*RATE],.52,loop=True)
    (OUT/'SHA256SUMS').write_text(''.join(
        hashlib.sha256(path.read_bytes()).hexdigest()+'  '+path.name+'\n'
        for path in sorted(OUT.glob('*.wav'))))
