// Analyze TouchChat.wav: per-second energy, onset envelope, tempo, beat grid.
// Run: node music-analysis.mjs
import { readFileSync } from "node:fs";

const buf = readFileSync(new URL("./public/TouchChat.wav", import.meta.url));
// RIFF header
let off = 12;
let fmt = null;
let dataOff = 0;
let dataLen = 0;
while (off < buf.length - 8) {
  const id = buf.toString("ascii", off, off + 4);
  const size = buf.readUInt32LE(off + 4);
  if (id === "fmt ") {
    fmt = {
      channels: buf.readUInt16LE(off + 10),
      rate: buf.readUInt32LE(off + 12),
      bits: buf.readUInt16LE(off + 22),
    };
  } else if (id === "data") {
    dataOff = off + 8;
    dataLen = size;
    break;
  }
  off += 8 + size + (size % 2);
}
const { channels, rate, bits } = fmt;
const bytes = bits / 8;
const frames = Math.floor(dataLen / (bytes * channels));
const dur = frames / rate;
// mono mixdown
const mono = new Float32Array(frames);
for (let i = 0; i < frames; i++) {
  let s = 0;
  for (let c = 0; c < channels; c++) {
    const p = dataOff + (i * channels + c) * bytes;
    s += bits === 16 ? buf.readInt16LE(p) / 32768 : buf.readInt32LE(p) / 2147483648;
  }
  mono[i] = s / channels;
}
// RMS envelope at 100 Hz (10ms windows)
const hop = Math.floor(rate / 100);
const env = [];
for (let i = 0; i + hop < frames; i += hop) {
  let sum = 0;
  for (let j = i; j < i + hop; j++) sum += mono[j] * mono[j];
  env.push(Math.sqrt(sum / hop));
}
// per-second RMS
console.log("duration_s", dur.toFixed(2), "rate", rate, "channels", channels);
console.log("\nper-second RMS (energy):");
const perSec = [];
for (let s = 0; s < Math.floor(dur); s++) {
  const a = s * 100;
  const b = Math.min(env.length, a + 100);
  let sum = 0;
  for (let i = a; i < b; i++) sum += env[i] * env[i];
  const rms = Math.sqrt(sum / (b - a));
  perSec.push(rms);
}
const maxRms = Math.max(...perSec);
for (let s = 0; s < perSec.length; s++) {
  const bar = "#".repeat(Math.round((perSec[s] / maxRms) * 40));
  console.log(String(s).padStart(3), (perSec[s] / maxRms).toFixed(2), bar);
}
// onset envelope: positive difference of smoothed RMS
const smooth = env.map((_, i) => {
  let sum = 0;
  let n = 0;
  for (let j = Math.max(0, i - 2); j <= Math.min(env.length - 1, i + 2); j++) {
    sum += env[j];
    n++;
  }
  return sum / n;
});
const onset = smooth.map((v, i) => (i ? Math.max(0, v - smooth[i - 1]) : 0));
// tempo via autocorrelation of onset envelope (lag 0.3..1.0s => 60..200 bpm)
const ac = (lag) => {
  let sum = 0;
  for (let i = lag; i < onset.length; i++) sum += onset[i] * onset[i - lag];
  return sum;
};
let best = { bpm: 0, score: -1 };
for (let bpm = 60; bpm <= 180; bpm += 0.5) {
  const lag = Math.round((60 / bpm) * 100);
  const score = ac(lag) + 0.5 * ac(lag * 2);
  if (score > best.score) best = { bpm, score };
}
console.log("\nestimated_tempo_bpm", best.bpm);
const beat = 60 / best.bpm;
// find phase: strongest onset alignment
let bestPhase = 0;
let bestPhaseScore = -1;
for (let ph = 0; ph < beat; ph += 0.01) {
  let sum = 0;
  for (let b = ph; b < dur; b += beat) {
    const idx = Math.round(b * 100);
    if (idx < onset.length) sum += onset[idx];
  }
  if (sum > bestPhaseScore) {
    bestPhaseScore = sum;
    bestPhase = ph;
  }
}
console.log("beat_phase_s", bestPhase.toFixed(2), "beat_period_s", beat.toFixed(3));
console.log("\nbeat grid (s):");
const beats = [];
for (let b = bestPhase; b < dur; b += beat) beats.push(+b.toFixed(2));
console.log(beats.join(" "));
// strong downbeats every 4 beats
console.log("\nbar starts (every 4 beats, s):");
console.log(beats.filter((_, i) => i % 4 === 0).join(" "));
