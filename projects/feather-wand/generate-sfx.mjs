// Synthesize clean 48 kHz 16-bit stereo UI sound effects tuned to D major
// (matching Landing.wav's 587 Hz D5 chime) for ChatLaunch.
// Run: node generate-sfx.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SR = 48000;
const OUT = join(dirname(fileURLToPath(import.meta.url)), "public", "sfx");
mkdirSync(OUT, { recursive: true });

// Deterministic PRNG (Mulberry32) so generated WAVs are 100% reproducible.
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function writeWav(name, left, right = left) {
  const n = left.length;
  const dataLen = n * 4;
  const buf = Buffer.alloc(44 + dataLen);
  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + dataLen, 4);
  buf.write("WAVE", 8);
  buf.write("fmt ", 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20); // PCM
  buf.writeUInt16LE(2, 22); // stereo
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 4, 28);
  buf.writeUInt16LE(4, 32);
  buf.writeUInt16LE(16, 34);
  buf.write("data", 36);
  buf.writeUInt32LE(dataLen, 40);
  for (let i = 0; i < n; i++) {
    const l = Math.max(-1, Math.min(1, left[i]));
    const r = Math.max(-1, Math.min(1, right[i]));
    buf.writeInt16LE(Math.round(l * 32767), 44 + i * 4);
    buf.writeInt16LE(Math.round(r * 32767), 44 + i * 4 + 2);
  }
  writeFileSync(join(OUT, name), buf);
}

// Simple 1-pole lowpass helper
function lowpass(arr, cutoffHz) {
  const rc = 1 / (2 * Math.PI * cutoffHz);
  const dt = 1 / SR;
  const a = dt / (rc + dt);
  const out = new Float32Array(arr.length);
  let y = 0;
  for (let i = 0; i < arr.length; i++) {
    y += a * (arr[i] - y);
    out[i] = y;
  }
  return out;
}

// Simple 1-pole highpass helper
function highpass(arr, cutoffHz) {
  const rc = 1 / (2 * Math.PI * cutoffHz);
  const dt = 1 / SR;
  const a = rc / (rc + dt);
  const out = new Float32Array(arr.length);
  let y = 0;
  let prev = 0;
  for (let i = 0; i < arr.length; i++) {
    y = a * (y + arr[i] - prev);
    prev = arr[i];
    out[i] = y;
  }
  return out;
}

// Add a soft bell/marimba note into a buffer at offsetSec
function addBell(buf, offsetSec, freq, durSec, gain) {
  const start = Math.floor(offsetSec * SR);
  const len = Math.floor(durSec * SR);
  for (let i = 0; i < len && start + i < buf.length; i++) {
    const t = i / SR;
    const attack = Math.min(1, t / 0.008);
    const env1 = Math.exp(-t * 6.5);
    const env2 = Math.exp(-t * 14);
    const env3 = Math.exp(-t * 24);
    const s =
      Math.sin(2 * Math.PI * freq * t) * env1 +
      0.32 * Math.sin(2 * Math.PI * freq * 2 * t) * env2 +
      0.1 * Math.sin(2 * Math.PI * freq * 3 * t) * env3;
    buf[start + i] += s * attack * gain;
  }
}

// 1. tap.wav — crisp tactile pointer click (60ms)
{
  const rand = mulberry32(101);
  const n = Math.floor(0.08 * SR);
  const s = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const body =
      Math.sin(2 * Math.PI * (920 + 600 * Math.exp(-t * 180)) * t) *
      Math.exp(-t * 110);
    const click = (rand() * 2 - 1) * Math.exp(-t * 320) * 0.35;
    s[i] = (body * 0.55 + click) * Math.min(1, t / 0.0015);
  }
  writeWav("tap.wav", lowpass(s, 6500));
}

// 2. launch.wav — airy feather-wand open whoosh + warm D5/A5 sparkle (480ms)
{
  const rand = mulberry32(202);
  const n = Math.floor(0.55 * SR);
  const noise = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const env = Math.sin(Math.PI * Math.min(1, t / 0.36)) ** 1.6;
    noise[i] = (rand() * 2 - 1) * env * 0.16;
  }
  const air = highpass(lowpass(noise, 3200), 600);
  const L = new Float32Array(n);
  const R = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    L[i] = air[i];
    R[i] = air[i] * 0.92;
  }
  addBell(L, 0.02, 587.33, 0.45, 0.24); // D5
  addBell(R, 0.02, 587.33, 0.45, 0.22);
  addBell(L, 0.09, 880.0, 0.42, 0.22); // A5
  addBell(R, 0.09, 880.0, 0.42, 0.26);
  addBell(L, 0.16, 1174.66, 0.36, 0.14); // D6
  addBell(R, 0.16, 1174.66, 0.36, 0.16);
  writeWav("launch.wav", L, R);
}

// 3. send.wav — crisp upward send pop (220ms)
{
  const n = Math.floor(0.24 * SR);
  const s = new Float32Array(n);
  let phase = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const freq = 440 + 440 * (1 - Math.exp(-t * 28)); // A4 -> A5
    phase += (2 * Math.PI * freq) / SR;
    const env = Math.min(1, t / 0.004) * Math.exp(-t * 22);
    s[i] = Math.sin(phase) * env * 0.38;
  }
  writeWav("send.wav", s);
}

// 4. toggle.wav — clean Apple-style switch snap (70ms)
{
  const rand = mulberry32(404);
  const n = Math.floor(0.08 * SR);
  const s = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    // Two closely spaced subtle transients (switch detent)
    const p1 = Math.sin(2 * Math.PI * 1180 * t) * Math.exp(-t * 140) * 0.42;
    const t2 = Math.max(0, t - 0.018);
    const p2 =
      t >= 0.018
        ? Math.sin(2 * Math.PI * 1560 * t2) * Math.exp(-t2 * 130) * 0.36
        : 0;
    const n1 = (rand() * 2 - 1) * Math.exp(-t * 360) * 0.2;
    s[i] = (p1 + p2 + n1) * Math.min(1, t / 0.0012);
  }
  writeWav("toggle.wav", lowpass(s, 7000));
}

// 5. chime.wav — warm Response chime (D5 -> A5 bell harmonic, 850ms)
{
  const n = Math.floor(0.9 * SR);
  const L = new Float32Array(n);
  const R = new Float32Array(n);
  addBell(L, 0.0, 587.33, 0.85, 0.32); // D5
  addBell(R, 0.0, 587.33, 0.85, 0.3);
  addBell(L, 0.11, 880.0, 0.78, 0.3); // A5
  addBell(R, 0.11, 880.0, 0.78, 0.34);
  writeWav("chime.wav", L, R);
}

// 6. success.wav — bright 3-note connected chime (D5 -> F#5 -> A5, 800ms)
{
  const n = Math.floor(0.85 * SR);
  const L = new Float32Array(n);
  const R = new Float32Array(n);
  addBell(L, 0.0, 587.33, 0.7, 0.24); // D5
  addBell(R, 0.0, 587.33, 0.7, 0.22);
  addBell(L, 0.08, 739.99, 0.7, 0.25); // F#5
  addBell(R, 0.08, 739.99, 0.7, 0.26);
  addBell(L, 0.16, 880.0, 0.68, 0.28); // A5
  addBell(R, 0.16, 880.0, 0.68, 0.3);
  writeWav("success.wav", L, R);
}

// 7. scroll.wav — soft satin wheel-roll ticks synced to Settings 3.2s ease-in-out scroll
{
  const rand = mulberry32(707);
  const dur = 3.25;
  const n = Math.floor(dur * SR);
  const s = new Float32Array(n);
  // Subtle filtered air glide + 11 soft detent ticks following ease-in-out density
  const ticks = [0.22, 0.45, 0.72, 1.0, 1.28, 1.56, 1.84, 2.12, 2.42, 2.72, 2.98];
  for (const at of ticks) {
    const start = Math.floor(at * SR);
    const freq = 520 + (at / dur) * 180;
    for (let i = 0; i < Math.floor(0.025 * SR) && start + i < n; i++) {
      const t = i / SR;
      const env = Math.min(1, t / 0.0015) * Math.exp(-t * 210);
      s[start + i] +=
        (Math.sin(2 * Math.PI * freq * t) * 0.2 +
          (rand() * 2 - 1) * 0.12 * Math.exp(-t * 380)) *
        env;
    }
  }
  writeWav("scroll.wav", lowpass(s, 3600));
}

// 8. Typing cadence generator (soft modern laptop keystrokes)
function makeTyping(name, durSec, count, seed) {
  const rand = mulberry32(seed);
  const n = Math.floor((durSec + 0.08) * SR);
  const s = new Float32Array(n);
  for (let k = 0; k < count; k++) {
    const base = (k / count) * durSec;
    const jitter = (rand() - 0.5) * (durSec / count) * 0.45;
    const at = Math.max(0.01, Math.min(durSec - 0.02, base + jitter));
    const start = Math.floor(at * SR);
    const pitch = 720 + rand() * 320;
    const amp = 0.18 + rand() * 0.12;
    for (let i = 0; i < Math.floor(0.028 * SR) && start + i < n; i++) {
      const t = i / SR;
      const env = Math.min(1, t / 0.001) * Math.exp(-t * 220);
      const body = Math.sin(2 * Math.PI * pitch * t) * 0.5;
      const tap = (rand() * 2 - 1) * Math.exp(-t * 420) * 0.65;
      s[start + i] += (body + tap) * env * amp;
    }
  }
  writeWav(name, lowpass(s, 5200));
}

makeTyping("typing-prompt.wav", 2.55, 28, 801);
makeTyping("typing-url.wav", 1.05, 13, 802);
makeTyping("typing-token.wav", 0.78, 10, 803);

console.log("Generated SFX in", OUT);
