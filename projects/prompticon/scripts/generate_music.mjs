/**
 * Generate a vibrant, upbeat 126 BPM Apple-launch electronic-pop music track
 * (48 kHz 16-bit stereo PCM WAV) into public/music_energetic.wav.
 * Pure Node.js DSP — deterministic, zero external dependencies, runs in <1s.
 */
import fs from "node:fs";
import path from "node:path";

const RATE = 48000;
const BPM = 126;
const BEAT = 60 / BPM; // 0.47619s
const BAR = BEAT * 4; // 1.90476s
const SIXTEENTH = BEAT / 4;
const TOTAL_SECONDS = 52.0;
const SAMPLES = Math.round(TOTAL_SECONDS * RATE);

const L = new Float32Array(SAMPLES);
const R = new Float32Array(SAMPLES);

// Deterministic PRNG for crisp hi-hats, claps & sweeps
let seed = 42197;
function rand() {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 0xffffffff * 2 - 1;
}

const midiHz = (m) => 440 * Math.pow(2, (m - 69) / 12);

// Sidechain envelope (quarter-note pump after beat drop at bar 2)
const DROP_TIME = 2 * BAR;
const FINALE_TIME = 24 * BAR;

function sidechain(t) {
  if (t < DROP_TIME || t >= FINALE_TIME) return 1.0;
  const phase = ((t - DROP_TIME) % BEAT) / BEAT;
  return 0.48 + 0.52 * Math.min(1, phase * 3.1);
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

// --- Synthesized Percussion ---
function kick(at, gain = 0.62) {
  addStereo(at, 0.28, 0, (lt) => {
    const env = Math.exp(-lt * 19);
    const freqEnv = 48 + 115 * Math.exp(-lt * 34);
    const phase = 2 * Math.PI * (48 * lt + (115 / 34) * (1 - Math.exp(-lt * 34)));
    const click = Math.exp(-lt * 320) * 0.35;
    return gain * (Math.sin(phase) * env + click * (rand() * 0.25 + Math.sin(2 * Math.PI * freqEnv * lt) * 0.5));
  });
}

function clapSnare(at, gain = 0.32) {
  // Multi-tap bright clap + punchy tonal body
  const taps = [0, 0.008, 0.017];
  taps.forEach((off, idx) => {
    addStereo(at + off, 0.16, idx === 1 ? 0.18 : -0.18, (lt) => {
      const env = Math.exp(-lt * (idx === 2 ? 22 : 65));
      const n = rand();
      return gain * 0.42 * n * env;
    });
  });
  addStereo(at, 0.14, 0, (lt) => {
    const tone = Math.sin(2 * Math.PI * (195 - 55 * lt * 5) * lt) * Math.exp(-lt * 32);
    const snap = rand() * Math.exp(-lt * 26) * 0.35;
    return gain * (tone * 0.55 + snap);
  });
}

function hatClosed(at, gain = 0.12, pan = 0.25) {
  addStereo(at, 0.045, pan, (lt) => {
    // High-pass-like crisp metallic burst
    const n1 = rand();
    const n2 = rand();
    const env = Math.exp(-lt * 115);
    return gain * (n1 - n2) * 0.65 * env;
  });
}

function hatOpen(at, gain = 0.15, pan = -0.2) {
  addStereo(at, 0.22, pan, (lt) => {
    const env = Math.exp(-lt * 16);
    const shimmer = (rand() - rand()) * 0.6;
    return gain * shimmer * env;
  });
}

function crash(at, gain = 0.24) {
  addStereo(at, 2.2, 0.05, (lt) => {
    const env = Math.exp(-lt * 2.1);
    const l = (rand() - rand()) * 0.55;
    return gain * l * env;
  });
}

function riser(at, dur, gain = 0.26) {
  addStereo(at, dur, 0, (lt) => {
    const p = lt / dur;
    const hz = 190 * Math.pow(2, p * 3.4);
    const sweep = Math.sin(2 * Math.PI * hz * lt * 0.5);
    const noise = (rand() - rand()) * 0.55;
    return gain * Math.pow(p, 2.4) * (noise * 0.72 + sweep * 0.38);
  });
}

// --- Synthesized Melodic Voices ---
function bass(at, midi, dur, gain = 0.34) {
  const f0 = midiHz(midi);
  addStereo(at, dur, 0, (lt) => {
    const env = (1 - Math.exp(-lt * 180)) * Math.exp(-lt * (2.6 / Math.max(dur, 0.18)));
    const s =
      Math.sin(2 * Math.PI * f0 * lt) * 0.85 +
      Math.sin(4 * Math.PI * f0 * lt) * 0.36 * Math.exp(-lt * 10) +
      Math.sin(6 * Math.PI * f0 * lt) * 0.14 * Math.exp(-lt * 18);
    return gain * Math.tanh(s * 1.2) * env;
  }, true);
}

function chordStab(at, midis, dur, gain = 0.115) {
  midis.forEach((m, i) => {
    const f0 = midiHz(m);
    const pan = -0.55 + (i / Math.max(1, midis.length - 1)) * 1.1;
    addStereo(at, dur, pan, (lt) => {
      const env = (1 - Math.exp(-lt * 140)) * Math.exp(-lt * 6.2);
      const detune = 1.003;
      const v =
        Math.sin(2 * Math.PI * f0 * lt) * 0.65 +
        Math.sin(2 * Math.PI * f0 * detune * lt) * 0.45 +
        Math.sin(4 * Math.PI * f0 * lt) * 0.25 * Math.exp(-lt * 11) +
        Math.sin(6 * Math.PI * f0 * lt) * 0.1 * Math.exp(-lt * 16);
      return gain * v * env;
    }, true);
  });
}

function warmPad(at, midis, dur, gain = 0.085) {
  midis.forEach((m, i) => {
    const f0 = midiHz(m);
    const pan = -0.6 + (i / Math.max(1, midis.length - 1)) * 1.2;
    addStereo(at, dur, pan, (lt) => {
      const attack = Math.min(1, lt / 0.18);
      const release = Math.min(1, Math.max(0, (dur - lt) / 0.9));
      const v =
        Math.sin(2 * Math.PI * f0 * lt) * 0.72 +
        Math.sin(2 * Math.PI * f0 * 1.004 * lt) * 0.42 +
        Math.sin(4 * Math.PI * f0 * lt) * 0.16;
      return gain * v * attack * release;
    });
  });
}

function pluck(at, midi, dur, gain = 0.16, pan = 0) {
  const f0 = midiHz(midi);
  addStereo(at, dur, pan, (lt) => {
    const env = (1 - Math.exp(-lt * 260)) * Math.exp(-lt * 10.5);
    const v =
      Math.sin(2 * Math.PI * f0 * lt) +
      0.42 * Math.sin(4 * Math.PI * f0 * lt) * Math.exp(-lt * 18) +
      0.18 * Math.sin(6 * Math.PI * f0 * lt) * Math.exp(-lt * 26);
    return gain * v * env;
  }, true);
}

// Sunny, uplifting Apple-keynote progression in A major: F#m7 -> Dmaj7 -> Amaj7 -> Eadd9
const progression = [
  { root: 42, chord: [57, 61, 64, 68], arp: [69, 73, 76, 80] }, // F#m7
  { root: 38, chord: [54, 57, 61, 64], arp: [69, 73, 78, 81] }, // Dmaj7
  { root: 45, chord: [56, 61, 64, 69], arp: [73, 76, 80, 81] }, // Amaj7
  { root: 40, chord: [56, 59, 64, 66], arp: [71, 76, 78, 83] }, // Eadd9
];

// --- Bars 0–1: Punchy Intro Build -> Slamming into Drop at 3.81s ---
for (let bar = 0; bar < 2; bar++) {
  const barAt = bar * BAR;
  const p = progression[bar];
  for (let s = 0; s < 8; s++) {
    const t = barAt + s * (BEAT / 2);
    pluck(t, p.arp[s % p.arp.length] - (bar === 0 ? 12 : 0), 0.34, 0.12 + bar * 0.03, (s % 2 ? 0.32 : -0.32));
  }
  if (bar === 1) {
    riser(barAt, BAR, 0.34);
    for (let s = 0; s < 16; s++) {
      const accelGain = 0.07 + (s / 15) * 0.24;
      if (s < 8 && s % 2 === 0) clapSnare(barAt + s * SIXTEENTH, accelGain);
      else if (s >= 8) clapSnare(barAt + s * SIXTEENTH, accelGain);
    }
  }
}

// --- Bars 2–23: Full Vibrant Energetic Groove (3.81s -> 45.71s) ---
for (let bar = 2; bar < 24; bar++) {
  const barAt = bar * BAR;
  const idx = (bar - 2) % 4;
  const p = progression[idx];
  const highEnergy = bar >= 10; // extra sparkle line after Profiles begins!
  const isFillBar = bar === 9 || bar === 15 || bar === 21;

  if (bar === 2 || bar === 10 || bar === 16 || bar === 22) {
    crash(barAt, 0.22);
  }

  // 4-on-the-floor punchy kick
  for (let b = 0; b < 4; b++) {
    if (isFillBar && b === 3) continue;
    kick(barAt + b * BEAT, 0.56);
  }

  // Crisp claps/snares on 2 & 4
  clapSnare(barAt + 1 * BEAT, 0.30);
  clapSnare(barAt + 3 * BEAT, 0.31);

  // Crisp driving 16th closed hi-hats + airy off-beat open hats
  for (let s = 0; s < 16; s++) {
    const t = barAt + s * SIXTEENTH;
    if (s % 4 === 2) {
      hatOpen(t, 0.13, -0.22);
    } else {
      hatClosed(t, s % 2 === 0 ? 0.11 : 0.07, s % 2 === 0 ? 0.28 : 0.14);
    }
  }

  // Bouncy octave funk-synth bassline
  const bassPattern = [
    [0, 0, 0.75],
    [0.75, 12, 0.5],
    [1.5, 0, 0.5],
    [2.0, 0, 0.75],
    [2.75, 12, 0.5],
    [3.5, 7, 0.45],
  ];
  for (const [beatOff, semi, durBeats] of bassPattern) {
    bass(barAt + beatOff * BEAT, p.root + semi, durBeats * BEAT, 0.32);
  }

  // Syncopated bright dance-pop chord stabs
  const stabBeats = [0, 0.75, 1.5, 2.5, 3.25];
  for (const sb of stabBeats) {
    chordStab(barAt + sb * BEAT, p.chord, 0.32, 0.095);
  }

  // Sparkling upbeat marimba/pluck melody hook (always moving & cheerful!)
  const melodyIdx = [0, 2, 1, 3, 2, 0, 3, 1];
  for (let s = 0; s < 8; s++) {
    const t = barAt + s * (BEAT / 2);
    const midi = p.arp[melodyIdx[(s + bar) % melodyIdx.length]];
    pluck(t, midi, 0.28, 0.125, (s % 2 ? 0.36 : -0.36));
  }

  // Extra soaring upper-octave shimmer line for the vibrant second act
  if (highEnergy && bar % 2 === 0) {
    pluck(barAt + 0.0 * BEAT, p.arp[3] + 12, 0.45, 0.09, -0.45);
    pluck(barAt + 1.5 * BEAT, p.arp[2] + 12, 0.35, 0.08, 0.45);
    pluck(barAt + 2.5 * BEAT, p.arp[1] + 12, 0.35, 0.085, -0.35);
    pluck(barAt + 3.5 * BEAT, p.arp[3] + 12, 0.4, 0.09, 0.35);
  }

  // Short crisp drum fill + mini-riser transitioning into major scenes
  if (isFillBar) {
    riser(barAt + 2 * BEAT, 2 * BEAT, 0.22);
    clapSnare(barAt + 3 * BEAT, 0.22);
    clapSnare(barAt + 3.25 * BEAT, 0.26);
    clapSnare(barAt + 3.5 * BEAT, 0.30);
    clapSnare(barAt + 3.75 * BEAT, 0.34);
  }
}

// --- Finale (45.71s -> 52.0s): Bright Crash & Warm Uplifting A-Major-9 Swell ---
crash(FINALE_TIME, 0.30);
kick(FINALE_TIME, 0.52);
bass(FINALE_TIME, 33, 4.0, 0.28);
warmPad(FINALE_TIME, [57, 61, 64, 68, 71, 76], 5.6, 0.125);
pluck(FINALE_TIME + 0.05, 81, 1.4, 0.16, -0.3);
pluck(FINALE_TIME + 0.25, 85, 1.4, 0.16, 0.3);
pluck(FINALE_TIME + 0.45, 88, 1.8, 0.18, 0);

// Soft limiter + clean normalization + tail fade
let peak = 0;
for (let i = 0; i < SAMPLES; i++) {
  L[i] = Math.tanh(L[i] * 0.92);
  R[i] = Math.tanh(R[i] * 0.92);
  const a = Math.max(Math.abs(L[i]), Math.abs(R[i]));
  if (a > peak) peak = a;
}
const norm = peak > 0 ? 0.84 / peak : 1;
const fadeStart = Math.round((TOTAL_SECONDS - 1.5) * RATE);
for (let i = 0; i < SAMPLES; i++) {
  let g = norm;
  if (i > fadeStart) g *= Math.max(0, 1 - (i - fadeStart) / (SAMPLES - fadeStart));
  L[i] *= g;
  R[i] *= g;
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
buf.writeUInt16LE(1, 20); // PCM
buf.writeUInt16LE(2, 22); // stereo
buf.writeUInt32LE(RATE, 24);
buf.writeUInt32LE(RATE * 4, 28);
buf.writeUInt16LE(4, 32);
buf.writeUInt16LE(16, 34);
buf.write("data", 36);
buf.writeUInt32LE(dataBytes, 40);

let offset = 44;
for (let i = 0; i < SAMPLES; i++) {
  buf.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(L[i] * 32767))), offset);
  buf.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(R[i] * 32767))), offset + 2);
  offset += 4;
}
fs.writeFileSync(outPath, buf);
console.log(`Generated ${outPath} (${TOTAL_SECONDS}s, ${BPM} BPM, 48 kHz stereo, ${(buf.length / 1024 / 1024).toFixed(2)} MB)`);
