/**
 * Generate a silky, vibrant, upbeat 124 BPM Apple-event electronic soundtrack
 * (48 kHz 16-bit stereo PCM WAV) into public/music_energetic.wav.
 * Uses warm Rhodes/electric-piano chords, percussive kalimba plucks, rounded
 * kick + sub-octave bass, stereo hats/shakers, and a subtle reverb tail.
 * Pure Node.js DSP — deterministic, zero external dependencies, runs in <1s.
 */
import fs from "node:fs";
import path from "node:path";

const RATE = 48000;
const BPM = 124;
const BEAT = 60 / BPM; // 0.48387s
const BAR = BEAT * 4; // 1.93548s
const SIXTEENTH = BEAT / 4;
const TOTAL_SECONDS = 51.0;
const SAMPLES = Math.round(TOTAL_SECONDS * RATE);

const DROP_TIME = 3.6;
const LIFT_TIME = 18.6;
const PLATFORMS_TIME = 39.2;
const FINALE_TIME = 44.6;

const L = new Float32Array(SAMPLES);
const R = new Float32Array(SAMPLES);

// Deterministic PRNG
let seed = 73913;
function rand() {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return (seed / 0xffffffff) * 2 - 1;
}

const midiHz = (m) => 440 * Math.pow(2, (m - 69) / 12);

// Gentle sidechain pump for silky breathing groove during main acts
function sidechain(t) {
  if (t < DROP_TIME || t >= FINALE_TIME) return 1.0;
  const phase = ((t - DROP_TIME) % BEAT) / BEAT;
  const depth = t >= PLATFORMS_TIME ? 0.62 : 0.56;
  return depth + (1 - depth) * Math.min(1, Math.pow(phase * 2.5, 0.72));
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

// --- Percussion (tight, rounded, refined) ---
function kick(at, gain = 0.54) {
  addStereo(at, 0.28, 0, (lt) => {
    const env = Math.exp(-lt * 17.5);
    const phase = 2 * Math.PI * (49 * lt + (92 / 36) * (1 - Math.exp(-lt * 36)));
    const body = Math.sin(phase) * env;
    const thump = Math.sin(2 * Math.PI * 165 * lt) * Math.exp(-lt * 70) * 0.24;
    return gain * (body + thump);
  });
}

function rimClap(at, gain = 0.22) {
  const taps = [0, 0.009, 0.019];
  taps.forEach((off, idx) => {
    addStereo(at + off, 0.13, idx === 1 ? 0.22 : -0.22, (lt) => {
      const env = Math.exp(-lt * (idx === 2 ? 28 : 72));
      const n = rand();
      return gain * 0.30 * n * env;
    });
  });
  addStereo(at, 0.09, 0, (lt) => {
    const wood = Math.sin(2 * Math.PI * (420 - 120 * lt * 8) * lt) * Math.exp(-lt * 52);
    return gain * wood * 0.32;
  });
}

function hatClosed(at, gain = 0.085, pan = 0.24) {
  let prev = 0;
  addStereo(at, 0.04, pan, (lt) => {
    const n = rand();
    const hp = n - prev * 0.86;
    prev = n;
    return gain * hp * Math.exp(-lt * 120);
  });
}

function shaker(at, gain = 0.055, pan = -0.3) {
  let prev = 0;
  addStereo(at, 0.075, pan, (lt) => {
    const n = rand();
    const hp = n - prev * 0.78;
    prev = n;
    const env = Math.sin(Math.min(1, lt / 0.018) * (Math.PI / 2)) * Math.exp(-lt * 46);
    return gain * hp * env;
  });
}

function hatOpen(at, gain = 0.095, pan = -0.24) {
  let prev = 0;
  addStereo(at, 0.19, pan, (lt) => {
    const n = rand();
    const hp = n - prev * 0.9;
    prev = n;
    return gain * hp * Math.exp(-lt * 17);
  });
}

function softCrash(at, gain = 0.15) {
  let prev = 0;
  addStereo(at, 2.4, 0.04, (lt) => {
    const n = rand();
    const hp = n - prev * 0.88;
    prev = n;
    return gain * hp * Math.exp(-lt * 2.0);
  });
}

function silkRiser(at, dur, gain = 0.22) {
  let prev = 0;
  addStereo(at, dur, 0, (lt) => {
    const p = lt / dur;
    const n = rand();
    const hp = n - prev * (0.94 - p * 0.22);
    prev = n;
    const toneHz = 220 * Math.pow(2, p * 2.8);
    const tone = Math.sin(2 * Math.PI * toneHz * lt * 0.5) * 0.26;
    return gain * Math.pow(p, 2.2) * (hp * 0.56 + tone);
  });
}

// --- Melodic Voices (silky Apple-event Rhodes + kalimba + warm sub) ---
function subBass(at, midi, dur, gain = 0.28) {
  const f0 = midiHz(midi);
  addStereo(at, dur, 0, (lt) => {
    const attack = 1 - Math.exp(-lt * 120);
    const release = Math.min(1, Math.max(0, (dur - lt) / 0.06));
    const decay = Math.exp(-lt * (2.0 / Math.max(dur, 0.2)));
    const s =
      Math.sin(2 * Math.PI * f0 * lt) * 0.92 +
      Math.sin(4 * Math.PI * f0 * lt) * 0.22 * Math.exp(-lt * 9);
    return gain * Math.tanh(s * 1.08) * attack * release * decay;
  }, true);
}

// Warm Rhodes / electric-piano chord pad (soft bell transient + silky sine body)
function chordPad(at, midis, dur, gain = 0.072, sc = true) {
  midis.forEach((m, i) => {
    const f0 = midiHz(m);
    const pan = -0.58 + (i / Math.max(1, midis.length - 1)) * 1.16;
    addStereo(at, dur, pan, (lt) => {
      const attack = 1 - Math.exp(-lt * 65);
      const release = Math.min(1, Math.max(0, (dur - lt) / 0.14));
      const body =
        Math.sin(2 * Math.PI * f0 * lt) * 0.68 +
        Math.sin(2 * Math.PI * f0 * 1.0025 * lt) * 0.34;
      const bell = Math.sin(4 * Math.PI * f0 * lt) * 0.16 * Math.exp(-lt * 10);
      const trem = 0.92 + 0.08 * Math.sin(2 * Math.PI * 3.8 * lt + i);
      return gain * (body + bell) * attack * release * trem;
    }, sc);
  });
}

// Expansive glossy synth shimmer pad (for Platforms & Finale)
function shimmerPad(at, midis, dur, gain = 0.064, sc = true) {
  midis.forEach((m, i) => {
    const f0 = midiHz(m);
    const pan = -0.7 + (i / Math.max(1, midis.length - 1)) * 1.4;
    addStereo(at, dur, pan, (lt) => {
      const att = Math.min(1, lt / 0.38);
      const rel = Math.min(1, Math.max(0, (dur - lt) / 0.85));
      const v =
        Math.sin(2 * Math.PI * f0 * lt) * 0.62 +
        Math.sin(2 * Math.PI * f0 * 1.0038 * lt) * 0.36 +
        Math.sin(4 * Math.PI * f0 * lt) * 0.14 * Math.sin(Math.PI * Math.min(1, lt / dur));
      return gain * v * att * rel;
    }, sc);
  });
}

// Crisp wooden/glass kalimba pluck
function kalimba(at, midi, dur, gain = 0.125, pan = 0, sc = true) {
  const f0 = midiHz(midi);
  addStereo(at, dur, pan, (lt) => {
    const env = (1 - Math.exp(-lt * 420)) * Math.exp(-lt * 11.5);
    const v =
      Math.sin(2 * Math.PI * f0 * lt) * 0.82 +
      Math.sin(4 * Math.PI * f0 * lt) * 0.28 * Math.exp(-lt * 22) +
      Math.sin(6 * Math.PI * f0 * lt) * 0.10 * Math.exp(-lt * 34);
    return gain * v * env;
  }, sc);
}

// Bright, clean, uplifting A-major / F#m9 harmony
const progA = [
  { root: 45, chord: [57, 61, 64, 68, 71], arp: [69, 73, 76, 80] }, // Amaj9
  { root: 42, chord: [57, 61, 64, 68], arp: [69, 73, 76, 81] },     // F#m7
  { root: 38, chord: [54, 57, 61, 64, 69], arp: [73, 76, 78, 81] }, // Dmaj9
  { root: 40, chord: [56, 59, 64, 66, 71], arp: [71, 76, 78, 83] }, // Eadd9
];

// Uplifting inverted progression for Act III lift (Profiles -> Smart Quiz)
const progLift = [
  { root: 42, chord: [61, 64, 68, 73], arp: [73, 76, 80, 85] },     // F#m9
  { root: 38, chord: [57, 61, 64, 69], arp: [74, 78, 81, 85] },     // Dmaj9
  { root: 45, chord: [61, 64, 68, 71], arp: [76, 80, 81, 85] },     // Amaj9
  { root: 40, chord: [59, 64, 66, 71], arp: [76, 78, 83, 88] },     // Eadd9
];

// --- 0.0s -> 3.6s: Crisp Plucked Cold Open Build -> Drop at 3.6s ---
for (let s = 0; s < 14; s++) {
  const t = s * (BEAT / 2);
  if (t >= DROP_TIME) break;
  const p = progA[t < 1.8 ? 1 : 2];
  const lift = t > 1.8 ? 12 : 0;
  kalimba(t, p.arp[s % p.arp.length] - (lift === 0 ? 12 : 0), 0.36, 0.095 + (t / DROP_TIME) * 0.045, s % 2 ? 0.34 : -0.34, false);
}
chordPad(0.0, progA[1].chord, 1.85, 0.055, false);
chordPad(1.85, progA[2].chord, 1.75, 0.068, false);
silkRiser(1.6, 2.0, 0.25);
for (let k = 0; k < 8; k++) {
  const kt = 2.6 + k * (1.0 / 8);
  if (kt < DROP_TIME - 0.06) rimClap(kt, 0.05 + (k / 8) * 0.14);
}

// --- 3.6s -> 44.6s: Full Vibrant Groove aligned to V3 Acts ---
let barStart = DROP_TIME;
let barIdx = 0;
while (barStart < FINALE_TIME - 0.15) {
  const isLift = barStart >= LIFT_TIME && barStart < PLATFORMS_TIME;
  const isPlatforms = barStart >= PLATFORMS_TIME;
  const p = isLift || isPlatforms ? progLift[barIdx % 4] : progA[barIdx % 4];
  const barLen = Math.min(BAR, FINALE_TIME - barStart);

  // Soft section crashes at key scene reveals
  if (
    Math.abs(barStart - DROP_TIME) < 0.05 ||
    Math.abs(barStart - LIFT_TIME) < 0.4 ||
    Math.abs(barStart - PLATFORMS_TIME) < 0.9
  ) {
    if (barIdx === 0 || (barStart - LIFT_TIME >= 0 && barStart - LIFT_TIME < BAR) || (barStart - PLATFORMS_TIME >= 0 && barStart - PLATFORMS_TIME < BAR)) {
      softCrash(barStart, barIdx === 0 ? 0.18 : 0.13);
    }
  }

  // Kick pattern (tight 4-on-the-floor with subtle breathing room on last beat before lifts)
  const preLift = Math.abs(barStart + BAR - LIFT_TIME) < 0.6 || Math.abs(barStart + BAR - PLATFORMS_TIME) < 0.6;
  for (let b = 0; b < 4; b++) {
    const bt = barStart + b * BEAT;
    if (bt >= FINALE_TIME - 0.15) break;
    if (preLift && b === 3) continue;
    kick(bt, isPlatforms ? 0.48 : 0.54);
  }

  // Crisp rim/clap on 2 & 4
  if (barStart + BEAT < FINALE_TIME - 0.1) rimClap(barStart + BEAT, 0.21);
  if (barStart + 3 * BEAT < FINALE_TIME - 0.1 && !preLift) rimClap(barStart + 3 * BEAT, 0.22);

  // Stereo 16th hats + silky shaker pulse
  for (let s = 0; s < 16; s++) {
    const st = barStart + s * SIXTEENTH;
    if (st >= FINALE_TIME - 0.1) break;
    if (s % 4 === 2) {
      hatOpen(st, isLift || isPlatforms ? 0.105 : 0.088, -0.22);
    } else {
      hatClosed(st, s % 2 === 0 ? 0.082 : 0.048, s % 2 === 0 ? 0.28 : 0.12);
    }
    if (s % 2 === 1) shaker(st, isLift ? 0.062 : 0.046, -0.32);
  }

  // Warm rounded octave sub-bass groove
  const bassPat = [
    [0, 0, 0.85],
    [0.75, 12, 0.45],
    [1.5, 0, 0.55],
    [2.0, 0, 0.85],
    [2.75, 12, 0.45],
    [3.5, 7, 0.42],
  ];
  for (const [bo, semi, dBeats] of bassPat) {
    const bt = barStart + bo * BEAT;
    if (bt >= FINALE_TIME - 0.15) break;
    subBass(bt, p.root + semi, Math.min(dBeats * BEAT, FINALE_TIME - bt), isPlatforms ? 0.25 : 0.29);
  }

  // Silky Rhodes chord pad (sustained + gentle rhythmic re-trigger)
  chordPad(barStart, p.chord, Math.min(2.4 * BEAT, barLen), isPlatforms ? 0.058 : 0.072, true);
  if (barLen > 2.6 * BEAT) {
    chordPad(barStart + 2.5 * BEAT, p.chord, barLen - 2.5 * BEAT, 0.062, true);
  }

  // Expansive shimmer pad on Rolling AI Platforms
  if (isPlatforms) {
    shimmerPad(barStart, p.chord, barLen + 0.35, 0.068, true);
  }

  // Sparkling kalimba hook
  const hook = [0, 2, 1, 3, 2, 0, 3, 1];
  for (let s = 0; s < 8; s++) {
    const ht = barStart + s * (BEAT / 2);
    if (ht >= FINALE_TIME - 0.12) break;
    const note = p.arp[hook[(s + barIdx) % hook.length]];
    kalimba(ht, note, 0.30, isLift ? 0.115 : 0.098, s % 2 ? 0.38 : -0.38, true);
  }

  // Upper-octave crystalline sparkle during Act III lift & Platforms
  if ((isLift || isPlatforms) && barIdx % 2 === 0) {
    [
      [0.0, 3, -0.48],
      [1.5, 2, 0.48],
      [2.5, 1, -0.36],
      [3.5, 3, 0.36],
    ].forEach(([bo, ni, pan]) => {
      const nt = barStart + bo * BEAT;
      if (nt < FINALE_TIME - 0.15) kalimba(nt, p.arp[ni] + 12, 0.42, 0.072, pan, true);
    });
  }

  // Smooth mini-riser into major shifts
  if (preLift) {
    silkRiser(barStart + 2 * BEAT, 2 * BEAT, 0.18);
  }

  barStart += BAR;
  barIdx += 1;
}

// --- 44.6s -> 51.0s: Clean, Luminous A-Major-9 Finale for End Card ---
softCrash(FINALE_TIME, 0.22);
kick(FINALE_TIME, 0.46);
subBass(FINALE_TIME, 33, 4.6, 0.24);
shimmerPad(FINALE_TIME, [57, 61, 64, 68, 71, 76], 6.0, 0.105, false);
chordPad(FINALE_TIME, [57, 61, 64, 68, 71], 4.8, 0.072, false);
kalimba(FINALE_TIME + 0.04, 76, 1.8, 0.13, -0.35, false);
kalimba(FINALE_TIME + 0.22, 80, 1.8, 0.13, 0.35, false);
kalimba(FINALE_TIME + 0.40, 81, 2.0, 0.145, -0.15, false);
kalimba(FINALE_TIME + 0.62, 85, 2.2, 0.155, 0.15, false);

// Simple stereo algorithmic delay/reverb wash (subtle air, Apple-grade polish)
const dL = new Float32Array(SAMPLES);
const dR = new Float32Array(SAMPLES);
const tap1 = Math.round(0.242 * RATE); // ~eighth-note ping-pong
const tap2 = Math.round(0.363 * RATE);
for (let i = 0; i < SAMPLES; i++) {
  const sL = i >= tap1 ? R[i - tap1] * 0.14 + (i >= tap2 ? L[i - tap2] * 0.08 : 0) : 0;
  const sR = i >= tap1 ? L[i - tap1] * 0.14 + (i >= tap2 ? R[i - tap2] * 0.08 : 0) : 0;
  dL[i] = L[i] + sL;
  dR[i] = R[i] + sR;
}

// Smooth soft clip + normalize + tail fade
let peak = 0;
for (let i = 0; i < SAMPLES; i++) {
  dL[i] = Math.tanh(dL[i] * 0.88);
  dR[i] = Math.tanh(dR[i] * 0.88);
  const a = Math.max(Math.abs(dL[i]), Math.abs(dR[i]));
  if (a > peak) peak = a;
}
const norm = peak > 0 ? 0.82 / peak : 1;
const fadeStart = Math.round((TOTAL_SECONDS - 1.8) * RATE);
for (let i = 0; i < SAMPLES; i++) {
  let g = norm;
  if (i > fadeStart) g *= Math.max(0, 1 - (i - fadeStart) / (SAMPLES - fadeStart));
  dL[i] *= g;
  dR[i] *= g;
}

// Write 48 kHz 16-bit stereo PCM WAV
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
console.log(
  `Generated ${outPath} (${TOTAL_SECONDS}s, ${BPM} BPM, 48 kHz stereo, ${(buf.length / 1024 / 1024).toFixed(2)} MB)`,
);
