/**
 * Generate a silky, vibrant, upbeat 124 BPM Apple-event electronic soundtrack
 * (48 kHz 16-bit stereo PCM WAV) into public/music_energetic.wav.
 * Bar-locked seamlessly so Bar 21 lands right at FINALE_TIME (44.245s = cue.endStart),
 * with a gentle percussion taper & continuous warm Rhodes + shimmer + felt-piano
 * bridge flowing smoothly across Platforms -> End Card with ZERO hard seam.
 * Pure Node.js DSP — deterministic, zero external dependencies.
 */
import fs from "node:fs";
import path from "node:path";

const RATE = 48000;
const BPM = 124;
const BEAT = 60 / BPM; // 0.483871s
const BAR = BEAT * 4; // 1.935484s
const SIXTEENTH = BEAT / 4;
const TOTAL_SECONDS = 51.0;
const SAMPLES = Math.round(TOTAL_SECONDS * RATE);

const DROP_TIME = 3.6;
const LIFT_TIME = DROP_TIME + 8 * BAR; // ~19.08s
const PLATFORMS_TIME = DROP_TIME + 18 * BAR; // ~38.44s
const FINALE_TIME = DROP_TIME + 21 * BAR; // 44.24516s (exact downbeat == cue.endStart!)

const L = new Float32Array(SAMPLES);
const R = new Float32Array(SAMPLES);

let seed = 73913;
function rand() {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return (seed / 0xffffffff) * 2 - 1;
}

const midiHz = (m) => 440 * Math.pow(2, (m - 69) / 12);

// Smooth sidechain envelope that gracefully relaxes to 1.0 over the final 2 bars before finale
function sidechain(t) {
  if (t < DROP_TIME || t >= FINALE_TIME) return 1.0;
  const phase = ((t - DROP_TIME) % BEAT) / BEAT;
  const relax = Math.max(0, Math.min(1, (t - (FINALE_TIME - BAR * 1.5)) / (BAR * 1.5)));
  const depth = (t >= PLATFORMS_TIME ? 0.62 : 0.56) + relax * 0.38;
  return depth + (1 - depth) * Math.min(1, Math.pow(phase * 2.5, 0.72));
}

// Smooth percussion taper across final bar before End Card for seamless blending
function drumTaper(t) {
  const taperStart = FINALE_TIME - BAR * 0.85;
  if (t <= taperStart) return 1.0;
  if (t >= FINALE_TIME) return 0.0;
  const p = (t - taperStart) / (FINALE_TIME - taperStart);
  return Math.max(0.18, Math.cos(p * Math.PI * 0.44));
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

function kick(at, gain = 0.54) {
  const g = gain * drumTaper(at);
  addStereo(at, 0.28, 0, (lt) => {
    const env = Math.exp(-lt * 17.5);
    const phase = 2 * Math.PI * (49 * lt + (92 / 36) * (1 - Math.exp(-lt * 36)));
    const body = Math.sin(phase) * env;
    const thump = Math.sin(2 * Math.PI * 165 * lt) * Math.exp(-lt * 70) * 0.24;
    return g * (body + thump);
  });
}

function rimClap(at, gain = 0.22) {
  const g = gain * drumTaper(at);
  const taps = [0, 0.009, 0.019];
  taps.forEach((off, idx) => {
    addStereo(at + off, 0.13, idx === 1 ? 0.22 : -0.22, (lt) => {
      const env = Math.exp(-lt * (idx === 2 ? 28 : 72));
      return g * 0.30 * rand() * env;
    });
  });
  addStereo(at, 0.09, 0, (lt) => {
    const wood = Math.sin(2 * Math.PI * (420 - 120 * lt * 8) * lt) * Math.exp(-lt * 52);
    return g * wood * 0.32;
  });
}

function hatClosed(at, gain = 0.085, pan = 0.24) {
  const g = gain * drumTaper(at);
  let prev = 0;
  addStereo(at, 0.04, pan, (lt) => {
    const n = rand();
    const hp = n - prev * 0.86;
    prev = n;
    return g * hp * Math.exp(-lt * 120);
  });
}

function shaker(at, gain = 0.055, pan = -0.3) {
  const g = gain * drumTaper(at);
  let prev = 0;
  addStereo(at, 0.075, pan, (lt) => {
    const n = rand();
    const hp = n - prev * 0.78;
    prev = n;
    const env = Math.sin(Math.min(1, lt / 0.018) * (Math.PI / 2)) * Math.exp(-lt * 46);
    return g * hp * env;
  });
}

function hatOpen(at, gain = 0.095, pan = -0.24) {
  const g = gain * drumTaper(at);
  let prev = 0;
  addStereo(at, 0.19, pan, (lt) => {
    const n = rand();
    const hp = n - prev * 0.9;
    prev = n;
    return g * hp * Math.exp(-lt * 17);
  });
}

function softCrash(at, gain = 0.14) {
  let prev = 0;
  addStereo(at, 2.4, 0.04, (lt) => {
    const n = rand();
    const hp = n - prev * 0.88;
    prev = n;
    return gain * hp * Math.exp(-lt * 2.0);
  });
}

function silkRiser(at, dur, gain = 0.2) {
  let prev = 0;
  addStereo(at, dur, 0, (lt) => {
    const p = lt / dur;
    const n = rand();
    const hp = n - prev * (0.94 - p * 0.22);
    prev = n;
    const toneHz = 220 * Math.pow(2, p * 2.6);
    const tone = Math.sin(2 * Math.PI * toneHz * lt * 0.5) * 0.22;
    return gain * Math.pow(p, 2.1) * (hp * 0.52 + tone);
  });
}

function subBass(at, midi, dur, gain = 0.28) {
  const f0 = midiHz(midi);
  addStereo(at, dur, 0, (lt) => {
    const attack = 1 - Math.exp(-lt * 120);
    const release = Math.min(1, Math.max(0, (dur - lt) / 0.08));
    const decay = Math.exp(-lt * (1.8 / Math.max(dur, 0.22)));
    const s =
      Math.sin(2 * Math.PI * f0 * lt) * 0.92 +
      Math.sin(4 * Math.PI * f0 * lt) * 0.22 * Math.exp(-lt * 9);
    return gain * Math.tanh(s * 1.08) * attack * release * decay;
  }, true);
}

function chordPad(at, midis, dur, gain = 0.072, sc = true) {
  midis.forEach((m, i) => {
    const f0 = midiHz(m);
    const pan = -0.58 + (i / Math.max(1, midis.length - 1)) * 1.16;
    addStereo(at, dur, pan, (lt) => {
      const attack = 1 - Math.exp(-lt * 58);
      const release = Math.min(1, Math.max(0, (dur - lt) / 0.26));
      const body =
        Math.sin(2 * Math.PI * f0 * lt) * 0.68 +
        Math.sin(2 * Math.PI * f0 * 1.0025 * lt) * 0.34;
      const bell = Math.sin(4 * Math.PI * f0 * lt) * 0.16 * Math.exp(-lt * 9);
      const trem = 0.92 + 0.08 * Math.sin(2 * Math.PI * 3.8 * lt + i);
      return gain * (body + bell) * attack * release * trem;
    }, sc);
  });
}

function shimmerPad(at, midis, dur, gain = 0.064, sc = true) {
  midis.forEach((m, i) => {
    const f0 = midiHz(m);
    const pan = -0.7 + (i / Math.max(1, midis.length - 1)) * 1.4;
    addStereo(at, dur, pan, (lt) => {
      const att = Math.min(1, lt / 0.48);
      const rel = Math.min(1, Math.max(0, (dur - lt) / 1.1));
      const v =
        Math.sin(2 * Math.PI * f0 * lt) * 0.62 +
        Math.sin(2 * Math.PI * f0 * 1.0038 * lt) * 0.36 +
        Math.sin(4 * Math.PI * f0 * lt) * 0.14 * Math.sin(Math.PI * Math.min(1, lt / dur));
      return gain * v * att * rel;
    }, sc);
  });
}

// Gentle warm felt-piano pluck/voice (used for arpeggios, bridge, and finale!)
function feltPiano(at, midi, dur, gain = 0.12, pan = 0, sc = true) {
  const f0 = midiHz(midi);
  addStereo(at, dur, pan, (lt) => {
    const env = (1 - Math.exp(-lt / 0.008)) * (Math.exp(-lt * 6.0) * 0.72 + Math.exp(-lt * 2.2) * 0.28);
    const tail = Math.min(1, Math.max(0, (dur - lt) / 0.08));
    const v =
      Math.sin(2 * Math.PI * f0 * lt) * 0.80 +
      Math.sin(2 * Math.PI * f0 * 1.0018 * lt) * 0.20 +
      Math.sin(4 * Math.PI * f0 * lt) * 0.22 * Math.exp(-lt * 11) +
      Math.sin(6 * Math.PI * f0 * lt) * 0.07 * Math.exp(-lt * 18);
    return gain * v * env * tail;
  }, sc);
}

// Harmonious A-major / F#m9 progressions resolving smoothly onto Amaj9 at finale
const progA = [
  { root: 45, chord: [57, 61, 64, 68, 71], arp: [69, 73, 76, 80] }, // Amaj9
  { root: 42, chord: [57, 61, 64, 68], arp: [69, 73, 76, 81] },     // F#m7
  { root: 38, chord: [54, 57, 61, 64, 69], arp: [73, 76, 78, 81] }, // Dmaj9
  { root: 40, chord: [56, 59, 64, 66, 71], arp: [71, 76, 78, 83] }, // Eadd9
];

const progLift = [
  { root: 42, chord: [61, 64, 68, 73], arp: [73, 76, 80, 85] },     // F#m9
  { root: 38, chord: [57, 61, 64, 69], arp: [74, 78, 81, 85] },     // Dmaj9
  { root: 45, chord: [61, 64, 68, 71], arp: [76, 80, 81, 85] },     // Amaj9
  { root: 40, chord: [59, 64, 66, 71], arp: [76, 78, 83, 88] },     // Eadd9
];

// --- 0.0s -> 3.6s: Crisp Felt-Piano Build -> Drop at 3.60s ---
for (let s = 0; s < 14; s++) {
  const t = s * (BEAT / 2);
  if (t >= DROP_TIME) break;
  const p = progA[t < 1.8 ? 1 : 2];
  const lift = t > 1.8 ? 12 : 0;
  feltPiano(t, p.arp[s % p.arp.length] - (lift === 0 ? 12 : 0), 0.55, 0.09 + (t / DROP_TIME) * 0.04, s % 2 ? 0.32 : -0.32, false);
}
chordPad(0.0, progA[1].chord, 1.85, 0.055, false);
chordPad(1.85, progA[2].chord, 1.85, 0.068, false);
silkRiser(1.6, 2.0, 0.22);

// --- 3.6s -> FINALE_TIME (44.245s): Exactly 21 seamless 124 BPM bars ---
for (let barIdx = 0; barIdx < 21; barIdx++) {
  const barStart = DROP_TIME + barIdx * BAR;
  const isLift = barIdx >= 8 && barIdx < 18;
  const isPlatforms = barIdx >= 18;
  const isBridgeBar = barIdx === 20; // 42.31s -> 44.245s smooth transition into End Card!

  // Force Bar 20 to Eadd9 -> resolves straight to Amaj9 at Bar 21 (FINALE_TIME)!
  const p = isBridgeBar
    ? progLift[3] // Eadd9 dominant resolution
    : isLift || isPlatforms
      ? progLift[barIdx % 4]
      : progA[barIdx % 4];

  if (barIdx === 0 || barIdx === 8 || barIdx === 18) {
    softCrash(barStart, barIdx === 0 ? 0.16 : 0.11);
  }

  for (let b = 0; b < 4; b++) {
    const bt = barStart + b * BEAT;
    if (isBridgeBar && b === 3) continue; // gentle breath right before resolving Amaj9!
    kick(bt, isPlatforms ? 0.44 : 0.50);
  }

  rimClap(barStart + BEAT, 0.19);
  if (!isBridgeBar) rimClap(barStart + 3 * BEAT, 0.20);

  for (let s = 0; s < 16; s++) {
    const st = barStart + s * SIXTEENTH;
    if (s % 4 === 2) hatOpen(st, isLift || isPlatforms ? 0.092 : 0.078, -0.22);
    else hatClosed(st, s % 2 === 0 ? 0.076 : 0.044, s % 2 === 0 ? 0.26 : 0.12);
    if (s % 2 === 1) shaker(st, isLift ? 0.056 : 0.042, -0.32);
  }

  // Smooth bass (sustains gently during final bridge bar)
  if (isBridgeBar) {
    subBass(barStart, 40, BAR * 1.15, 0.24);
  } else {
    const bassPat = [
      [0, 0, 0.85],
      [0.75, 12, 0.45],
      [1.5, 0, 0.55],
      [2.0, 0, 0.85],
      [2.75, 12, 0.45],
      [3.5, 7, 0.42],
    ];
    for (const [bo, semi, dBeats] of bassPat) {
      subBass(barStart + bo * BEAT, p.root + semi, dBeats * BEAT, isPlatforms ? 0.24 : 0.28);
    }
  }

  // Lush continuous Rhodes chord pad (extended overlap across bar 20 -> FINALE_TIME!)
  chordPad(barStart, p.chord, isBridgeBar ? BAR + 1.2 : 2.4 * BEAT, isPlatforms ? 0.064 : 0.072, true);
  if (!isBridgeBar) {
    chordPad(barStart + 2.5 * BEAT, p.chord, 1.55 * BEAT, 0.062, true);
  }

  // Expansive shimmer pad carried seamlessly THROUGH bar 18..20 into End Card!
  if (isPlatforms) {
    shimmerPad(barStart, p.chord, BAR + (isBridgeBar ? 1.8 : 0.55), 0.072, !isBridgeBar);
  }

  // Delicate felt-piano arpeggio hook (ascending bridge in bar 20!)
  if (isBridgeBar) {
    [69, 71, 73, 76, 78, 80].forEach((m, i) => {
      feltPiano(barStart + i * (BAR / 6), m, 1.25, 0.105 + i * 0.008, -0.3 + i * 0.12, false);
    });
  } else {
    const hook = [0, 2, 1, 3, 2, 0, 3, 1];
    for (let s = 0; s < 8; s++) {
      const ht = barStart + s * (BEAT / 2);
      const note = p.arp[hook[(s + barIdx) % hook.length]];
      feltPiano(ht, note, 0.42, isLift ? 0.108 : 0.094, s % 2 ? 0.36 : -0.36, true);
    }
  }

  // Soft upper sparkle during Act III lift & Platforms
  if ((isLift || isPlatforms) && !isBridgeBar && barIdx % 2 === 0) {
    [
      [0.0, 3, -0.46],
      [1.5, 2, 0.46],
      [2.5, 1, -0.34],
      [3.5, 3, 0.34],
    ].forEach(([bo, ni, pan]) => {
      feltPiano(barStart + bo * BEAT, p.arp[ni] + 12, 0.55, 0.065, pan, true);
    });
  }
}

// --- FINALE_TIME (44.245s -> 51.0s): Seamless, warm A-Major-9 resolution ---
// No harsh crash or abrupt silence — overlaps the sustaining Eadd9 shimmer & piano bridge!
subBass(FINALE_TIME, 33, 5.2, 0.23);
shimmerPad(FINALE_TIME - 0.12, [57, 61, 64, 68, 71, 76], 6.4, 0.102, false);
chordPad(FINALE_TIME, [57, 61, 64, 68, 71], 5.4, 0.074, false);
// Continuing gentle felt-piano phrase across the End Card hold
[
  [0.0, 81, 2.2, 0.135, -0.22],
  [0.48, 76, 1.8, 0.115, 0.24],
  [0.97, 80, 1.9, 0.12, -0.14],
  [1.45, 85, 2.6, 0.135, 0.18],
  [2.42, 81, 2.8, 0.11, 0.0],
  [3.38, 76, 2.4, 0.09, -0.18],
].forEach(([off, midi, dur, gain, pan]) => {
  feltPiano(FINALE_TIME + off, midi, dur, gain, pan, false);
});

// Subtle airy stereo ping-pong delay wash
const dL = new Float32Array(SAMPLES);
const dR = new Float32Array(SAMPLES);
const tap1 = Math.round(0.242 * RATE);
const tap2 = Math.round(0.363 * RATE);
for (let i = 0; i < SAMPLES; i++) {
  const sL = i >= tap1 ? R[i - tap1] * 0.14 + (i >= tap2 ? L[i - tap2] * 0.08 : 0) : 0;
  const sR = i >= tap1 ? L[i - tap1] * 0.14 + (i >= tap2 ? R[i - tap2] * 0.08 : 0) : 0;
  dL[i] = L[i] + sL;
  dR[i] = R[i] + sR;
}

// Smooth soft clip + normalize + graceful tail fade
let peak = 0;
for (let i = 0; i < SAMPLES; i++) {
  dL[i] = Math.tanh(dL[i] * 0.88);
  dR[i] = Math.tanh(dR[i] * 0.88);
  const a = Math.max(Math.abs(dL[i]), Math.abs(dR[i]));
  if (a > peak) peak = a;
}
const norm = peak > 0 ? 0.82 / peak : 1;
const fadeStart = Math.round((TOTAL_SECONDS - 2.0) * RATE);
for (let i = 0; i < SAMPLES; i++) {
  let g = norm;
  if (i > fadeStart) g *= Math.max(0, 1 - (i - fadeStart) / (SAMPLES - fadeStart));
  dL[i] *= g;
  dR[i] *= g;
}

const outPath = path.resolve("public/music_energetic.wav");
fs.mkdirSync(path.dirname(outPath), { recursive: true });
const dataBytes = SAMPLES * 4;
const buf = Buffer.alloc(44 + dataBytes);
buf.write("RIFF", 0);
buf.writeUInt32LE(36 + dataBytes, 4);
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
buf.writeUInt32LE(dataBytes, 40);

let offset = 44;
for (let i = 0; i < SAMPLES; i++) {
  buf.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(dL[i] * 32767))), offset);
  buf.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(dR[i] * 32767))), offset + 2);
  offset += 4;
}
fs.writeFileSync(outPath, buf);
console.log(`Generated ${outPath} (FINALE_TIME=${FINALE_TIME.toFixed(3)}s, ${BPM} BPM, 48 kHz stereo)`);
