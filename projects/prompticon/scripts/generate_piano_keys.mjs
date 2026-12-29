/**
 * Synthesize gentle, warm felt-piano keystroke SFX (48 kHz 16-bit stereo WAV)
 * into projects/prompticon/public/sfx/:
 *  - piano_key_01.wav .. piano_key_06.wav (A major pentatonic: A4, B4, C#5, E5, F#5, A5)
 *  - piano_enter_01.wav (soft warm E4 + B4 interval for Enter / Alt+P)
 * Pure Node.js DSP — deterministic, zero external deps.
 */
import fs from "node:fs";
import path from "node:path";

const RATE = 48000;
const outDir = path.resolve("public/sfx");
fs.mkdirSync(outDir, { recursive: true });

const midiHz = (m) => 440 * Math.pow(2, (m - 69) / 12);

function writeStereoWav(filename, L, R) {
  const samples = L.length;
  const dataBytes = samples * 4;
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

  let off = 44;
  for (let i = 0; i < samples; i++) {
    buf.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(L[i] * 32767))), off);
    buf.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(R[i] * 32767))), off + 2);
    off += 4;
  }
  const dest = path.join(outDir, filename);
  fs.writeFileSync(dest, buf);
  return dest;
}

function feltNote(bufL, bufR, midi, durSec, gain, pan) {
  const f0 = midiHz(midi);
  const gl = Math.cos(((pan + 1) * Math.PI) / 4);
  const gr = Math.sin(((pan + 1) * Math.PI) / 4);
  const len = Math.min(bufL.length, Math.round(durSec * RATE));

  for (let i = 0; i < len; i++) {
    const t = i / RATE;
    // Soft rounded felt hammer attack (8ms rise) + silky warm decay
    const attack = 1 - Math.exp(-t / 0.008);
    const decay = Math.exp(-t * 7.2) * 0.72 + Math.exp(-t * 2.8) * 0.28;
    const tail = Math.min(1, Math.max(0, (durSec - t) / 0.04));

    // Gentle piano partial structure (slight inharmonic warmth, damped upper harmonics)
    const v =
      Math.sin(2 * Math.PI * f0 * t) * 0.80 +
      Math.sin(2 * Math.PI * f0 * 1.0018 * t) * 0.22 +
      Math.sin(4 * Math.PI * f0 * 1.0007 * t) * 0.24 * Math.exp(-t * 11) +
      Math.sin(6 * Math.PI * f0 * 1.0021 * t) * 0.08 * Math.exp(-t * 18) +
      Math.sin(8 * Math.PI * f0 * 1.004 * t) * 0.025 * Math.exp(-t * 26);

    const s = gain * v * attack * decay * tail;
    bufL[i] += s * gl;
    bufR[i] += s * gr;
  }
}

// 6 delicate felt-piano keystroke notes in A major pentatonic
const notes = [
  { file: "piano_key_01.wav", midi: 69, pan: -0.26 }, // A4
  { file: "piano_key_02.wav", midi: 71, pan: 0.22 },  // B4
  { file: "piano_key_03.wav", midi: 73, pan: -0.18 }, // C#5
  { file: "piano_key_04.wav", midi: 76, pan: 0.28 },  // E5
  { file: "piano_key_05.wav", midi: 78, pan: -0.12 }, // F#5
  { file: "piano_key_06.wav", midi: 81, pan: 0.16 },  // A5
];

for (const n of notes) {
  const dur = 0.42;
  const samples = Math.round(dur * RATE);
  const L = new Float32Array(samples);
  const R = new Float32Array(samples);
  feltNote(L, R, n.midi, dur, 0.56, n.pan);
  writeStereoWav(n.file, L, R);
}

// Gentle two-note warm felt-piano interval for Enter / Alt+P
{
  const dur = 0.65;
  const samples = Math.round(dur * RATE);
  const L = new Float32Array(samples);
  const R = new Float32Array(samples);
  feltNote(L, R, 64, dur, 0.44, -0.2); // E4
  feltNote(L, R, 71, dur, 0.36, 0.24); // B4
  writeStereoWav("piano_enter_01.wav", L, R);
}

console.log(`Generated 7 felt-piano SFX WAVs in ${outDir}`);
