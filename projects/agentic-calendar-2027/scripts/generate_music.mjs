/**
 * Generate a warm, upbeat, tactile-editorial 124 BPM soundtrack for
 * Agentic Calendar 2027 (48 kHz 16-bit stereo PCM WAV) into public/music_editorial.wav.
 *
 * Bar-locked seamlessly so Bar 21 lands right at FINALE_TIME (44.145s == cue.endStart),
 * with smooth percussion taper into a warm Rhodes + shimmer + felt-piano outro bridge.
 * Pure Node.js DSP — deterministic, zero external dependencies.
 */
import fs from "node:fs";
import path from "node:path";

const RATE = 48000;
const BPM = 124;
const BEAT = 60 / BPM; // 0.483871s
const BAR = BEAT * 4; // 1.935484s
const TOTAL_SECONDS = 50.5;
const SAMPLES = Math.round(TOTAL_SECONDS * RATE);

const DROP_TIME = 3.5; // exact Title Drop
const LIFT_TIME = DROP_TIME + 8 * BAR; // ~18.98s (Explore 2027)
const DARK_TIME = DROP_TIME + 18.6 * BAR; // ~39.50s (Dark Mode & Exports)
const FINALE_TIME = DROP_TIME + 21 * BAR; // 44.14516s (exact downbeat == cue.endStart)

const L = new Float32Array(SAMPLES);
const R = new Float32Array(SAMPLES);

let seed = 202701;
function rand() {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return (seed / 0xffffffff) * 2 - 1;
}

const midiHz = (m) => 440 * Math.pow(2, (m - 69) / 12);

function sidechain(t) {
  if (t < DROP_TIME || t >= FINALE_TIME) return 1.0;
  const phase = ((t - DROP_TIME) % BEAT) / BEAT;
  const relax = Math.max(0, Math.min(1, (t - (FINALE_TIME - BAR * 1.6)) / (BAR * 1.6)));
  const depth = (t >= DARK_TIME ? 0.66 : 0.60) + relax * 0.34;
  return depth + (1 - depth) * Math.min(1, Math.pow(phase * 2.5, 0.72));
}

function drumTaper(t) {
  const taperStart = FINALE_TIME - BAR * 0.9;
  if (t <= taperStart) return 1.0;
  if (t >= FINALE_TIME) return 0.0;
  const p = (t - taperStart) / (FINALE_TIME - taperStart);
  return Math.max(0.15, Math.cos(p * Math.PI * 0.45));
}

function addStereo(atSec, durationSec, pan, fn, sc = false) {
  const start = Math.round(atSec * RATE);
  const len = Math.round(durationSec * RATE);
  const end = Math.min(SAMPLES, start + len);
  const gl = Math.cos(((pan + 1) * Math.PI) / 4);
  const gr = Math.sin(((pan + 1) * Math.PI) / 4);
  for (let i = Math.max(0, start); i < end; i++) {
    const lt = (i - start) / RATE;
    const t = i / RATE;
    const v = fn(lt) * (sc ? sidechain(t) : 1);
    L[i] += v * gl;
    R[i] += v * gr;
  }
}

function kick(at, gain = 0.48) {
  const g = gain * drumTaper(at);
  addStereo(at, 0.28, 0, (lt) => {
    const env = Math.exp(-lt * 17);
    const phase = 2 * Math.PI * (50 * lt + (88 / 36) * (1 - Math.exp(-lt * 36)));
    return g * (Math.sin(phase) * env + Math.sin(2 * Math.PI * 160 * lt) * Math.exp(-lt * 70) * 0.2);
  });
}

function shaker(at, gain = 0.06, pan = 0.25) {
  const g = gain * drumTaper(at);
  addStereo(at, 0.065, pan, (lt) => g * rand() * Math.exp(-lt * 55));
}

function rim(at, gain = 0.16) {
  const g = gain * drumTaper(at);
  addStereo(at, 0.08, 0.1, (lt) => {
    const wood = Math.sin(2 * Math.PI * (440 - 110 * lt * 9) * lt) * Math.exp(-lt * 56);
    const snap = rand() * Math.exp(-lt * 95) * 0.35;
    return g * (wood + snap);
  });
}

function rhodes(at, dur, midi, gain = 0.075, pan = 0) {
  const f = midiHz(midi);
  addStereo(
    at,
    dur,
    pan,
    (lt) => {
      const att = Math.min(1, lt / 0.012);
      const dec = Math.exp(-lt * 1.45);
      const rel = lt > dur - 0.14 ? Math.max(0, (dur - lt) / 0.14) : 1;
      const tone =
        Math.sin(2 * Math.PI * f * lt) +
        0.22 * Math.sin(2 * Math.PI * f * 2 * lt) * Math.exp(-lt * 4.0) +
        0.06 * Math.sin(2 * Math.PI * f * 3 * lt) * Math.exp(-lt * 8.0);
      return gain * tone * att * dec * rel;
    },
    true,
  );
}

function marimbaPluck(at, midi, gain = 0.09, pan = 0) {
  const f = midiHz(midi);
  addStereo(
    at,
    0.42,
    pan,
    (lt) => {
      const att = Math.min(1, lt / 0.004);
      const env = Math.exp(-lt * 8.5);
      const body =
        Math.sin(2 * Math.PI * f * lt) +
        0.18 * Math.sin(2 * Math.PI * f * 4 * lt) * Math.exp(-lt * 22);
      return gain * body * att * env;
    },
    false,
  );
}

function bass(at, dur, midi, gain = 0.24) {
  const f = midiHz(midi);
  addStereo(
    at,
    dur,
    0,
    (lt) => {
      const att = Math.min(1, lt / 0.01);
      const rel = lt > dur - 0.05 ? Math.max(0, (dur - lt) / 0.05) : 1;
      const env = Math.exp(-lt * 2.2);
      const v = Math.sin(2 * Math.PI * f * lt) + 0.28 * Math.sin(2 * Math.PI * f * 2 * lt) * Math.exp(-lt * 6);
      return gain * v * att * env * rel;
    },
    true,
  );
}

// Uplifting warm F-major editorial progression: Fmaj7 -> Dm7 -> Bbmaj7 -> C6
const chords = [
  { root: 41, notes: [53, 57, 60, 64, 67] }, // Fmaj9
  { root: 38, notes: [50, 53, 57, 60, 64] }, // Dm9
  { root: 46, notes: [58, 62, 65, 69, 72] }, // Bbmaj9
  { root: 48, notes: [55, 60, 64, 67, 74] }, // C6/9
];

// Cold Open (0 - 3.5s): warm sparse felt marimba pulse + soft shimmer pad
for (let i = 0; i < 6; i++) {
  const at = 0.15 + i * 0.54;
  const note = [65, 69, 72, 74, 72, 76][i];
  marimbaPluck(at, note, 0.075, i % 2 === 0 ? -0.3 : 0.3);
}
chords[0].notes.forEach((n, idx) => {
  rhodes(0.05, 3.6, n, 0.036, (idx - 2) * 0.28);
});

// Main groove (21 bars: 3.50s -> 44.145s)
for (let bar = 0; bar < 21; bar++) {
  const bt = DROP_TIME + bar * BAR;
  const ch = chords[bar % chords.length];
  const isLifted = bt >= LIFT_TIME;
  const isDark = bt >= DARK_TIME;

  // Sustained warm Rhodes voicings
  ch.notes.forEach((n, idx) => {
    const shift = isDark ? -12 : 0;
    const midi = idx === 0 && isDark ? n : n + (shift < 0 && n > 64 ? -12 : 0);
    rhodes(bt, BAR * 0.99, midi, isDark ? 0.056 : 0.048, (idx - 2) * 0.32);
  });

  // Warm bass pulse
  bass(bt, BEAT * 1.9, ch.root, isDark ? 0.20 : 0.23);
  if (bar >= 2 && !isDark) {
    bass(bt + BEAT * 2.5, BEAT * 1.2, ch.root + 7, 0.16);
  }

  // Four-on-the-floor gentle editorial kick
  for (let beat = 0; beat < 4; beat++) {
    kick(bt + beat * BEAT, isDark ? 0.38 : 0.46);
    if (beat === 1 || beat === 3) {
      rim(bt + beat * BEAT, isDark ? 0.12 : 0.16);
    }
    // Crisp eighth-note shaker
    shaker(bt + beat * BEAT, 0.036, -0.3);
    shaker(bt + beat * BEAT + BEAT * 0.5, 0.052, 0.32);
  }

  // Playful marimba arpeggio melody
  const pattern = isLifted ? [0, 2, 3, 4, 2, 3, 1, 4] : [0, 2, 4, 2, 1, 3, 4, 2];
  pattern.forEach((noteIdx, step) => {
    const at = bt + step * (BEAT * 0.5);
    if (at >= FINALE_TIME - 0.15) return;
    const midi = ch.notes[noteIdx] + 12;
    const pan = step % 2 === 0 ? -0.38 : 0.38;
    marimbaPluck(at, midi, isDark ? 0.042 : 0.068, pan);
  });
}

// Finale / End Card (44.145s -> 50.5s): resolved warm Fmaj9 swell + sparkling top notes
const endChord = [53, 57, 60, 64, 67, 72, 76];
endChord.forEach((n, idx) => {
  rhodes(FINALE_TIME + idx * 0.045, 5.8, n, 0.055, (idx - 3) * 0.24);
});
bass(FINALE_TIME, 5.5, 41, 0.25);
[77, 81, 84, 88].forEach((n, idx) => {
  marimbaPluck(FINALE_TIME + idx * 0.14, n, 0.075, (idx - 1.5) * 0.32);
});

// Gentle low-pass + soft clip + master fade out
let lpL = 0;
let lpR = 0;
for (let i = 0; i < SAMPLES; i++) {
  const t = i / RATE;
  const fadeOut = t > TOTAL_SECONDS - 1.8 ? Math.max(0, (TOTAL_SECONDS - t) / 1.8) : 1;
  lpL += 0.28 * (L[i] - lpL);
  lpR += 0.28 * (R[i] - lpR);
  L[i] = Math.tanh(lpL * 1.15) * fadeOut;
  R[i] = Math.tanh(lpR * 1.15) * fadeOut;
}

// Write 16-bit PCM stereo WAV
const buf = Buffer.alloc(44 + SAMPLES * 4);
buf.write("RIFF", 0);
buf.writeUInt32LE(36 + SAMPLES * 4, 4);
buf.write("WAVE", 8);
buf.write("fmt ", 12);
buf.writeUInt32LE(16, 16);
buf.writeUInt16LE(1, 20);
buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(RATE, 24);
buf.writeUInt32LE(RATE * 4, 28);
buf.writeUInt16LE(4, 32);
buf.writeUInt16LE(16, 34);
buf.write("data", 36);
buf.writeUInt32LE(SAMPLES * 4, 40);

for (let i = 0; i < SAMPLES; i++) {
  const sL = Math.max(-1, Math.min(1, L[i]));
  const sR = Math.max(-1, Math.min(1, R[i]));
  buf.writeInt16LE(Math.round(sL * 32767), 44 + i * 4);
  buf.writeInt16LE(Math.round(sR * 32767), 44 + i * 4 + 2);
}

const outPath = path.resolve("public/music_editorial.wav");
fs.writeFileSync(outPath, buf);
console.log(
  `Wrote ${outPath} (${TOTAL_SECONDS}s, ${BPM} BPM, FINALE_TIME=${FINALE_TIME.toFixed(3)}s, ${(buf.length / 1e6).toFixed(2)} MB)`,
);
