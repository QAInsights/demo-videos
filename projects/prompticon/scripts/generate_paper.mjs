/**
 * Generate a bespoke 1920x1080 luminous diagonal silk-wave paper backdrop
 * (projects/prompticon/public/paper.jpg) inspired by Feather Wand's paper.jpg,
 * tuned to Prompticon's fresh Apple palette (alabaster cream, mint-emerald silk,
 * airy glacier sky, subtle pastel lavender, warm ivory + fine organic grain).
 * Pipes raw RGB24 directly to Remotion's bundled FFmpeg for high-quality JPEG.
 */
import { spawnSync } from "node:child_process";
import path from "node:path";

const W = 1920;
const H = 1080;
const rgb = Buffer.allocUnsafe(W * H * 3);

// Deterministic hash grain
function grain(x, y) {
  let h = (x * 374761393 + y * 668265263) >>> 0;
  h = ((h ^ (h >> 13)) * 1274126177) >>> 0;
  return ((h ^ (h >> 16)) / 0xffffffff - 0.5) * 4.2;
}

const smooth = (a, b, x) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

for (let y = 0; y < H; y++) {
  const ny = y / H;
  for (let x = 0; x < W; x++) {
    const nx = x / W;

    // Diagonal sweep coordinate matching Feather Wand's silky upper-left -> lower-right ribbons
    const u = nx * 0.72 + ny * 0.58;
    const warp =
      0.032 * Math.sin(nx * Math.PI * 2.1 - ny * Math.PI * 1.4) +
      0.018 * Math.cos(ny * Math.PI * 3.2 + nx * 1.5);
    const d = u + warp;

    // Soft bright alabaster base (#fcfcfd)
    let r = 250;
    let g = 252;
    let b = 251;

    // Broad luminous diagonal ribbon washes
    // 1. Airy glacier-sky & mint band across upper middle
    const mintBand = Math.exp(-Math.pow((d - 0.54) / 0.24, 2));
    r += mintBand * -28;
    g += mintBand * -2;
    b += mintBand * 2;

    // 2. Crisp icy periwinkle/sky silk fold
    const skyBand = Math.exp(-Math.pow((d - 0.72) / 0.16, 2));
    r += skyBand * -46;
    g += skyBand * -24;
    b += skyBand * 4;

    // 3. Whisper-soft pastel lavender mist fold
    const lavBand = Math.exp(-Math.pow((d - 0.90) / 0.17, 2));
    r += lavBand * -12;
    g += lavBand * -30;
    b += lavBand * -1;

    // 4. Warm pearl/ivory cream toward bottom-right corner
    const cream = smooth(0.86, 1.32, d);
    r += cream * 4;
    g += cream * -8;
    b += cream * -20;

    // Diagonal specular silk ridges (soft folded light lines like Feather Wand)
    const ridges =
      Math.pow(Math.max(0, Math.sin((d - 0.28) * 21.0)), 6) * 0.55 +
      Math.pow(Math.max(0, Math.sin((d - 0.44) * 14.5)), 8) * 0.45 +
      Math.pow(Math.max(0, Math.sin((d - 0.12) * 32.0)), 10) * 0.22;

    const ridgeMask = smooth(0.22, 0.52, d) * (1 - smooth(1.08, 1.35, d) * 0.35);
    const spec = ridges * ridgeMask * 34;

    // Subtle soft valley shadow between folds for silky depth
    const valleys =
      Math.pow(Math.max(0, Math.sin((d - 0.16) * 21.0)), 4) * 0.38;
    const shade = valleys * ridgeMask * 14;

    // Keep upper-left corner luminous pure alabaster white for effortless headline contrast
    const heroLight = 1 - smooth(0.0, 0.55, nx * 0.78 + ny * 0.65);
    const mix = 0.86 * (1 - heroLight * 0.78);

    r = 252 + (r + spec - shade - 252) * mix;
    g = 253 + (g + spec - shade - 253) * mix;
    b = 253 + (b + spec - shade - 253) * mix;

    // Delicate organic paper grain
    const gn = grain(x, y);
    const idx = (y * W + x) * 3;
    rgb[idx] = Math.max(0, Math.min(255, Math.round(r + gn)));
    rgb[idx + 1] = Math.max(0, Math.min(255, Math.round(g + gn)));
    rgb[idx + 2] = Math.max(0, Math.min(255, Math.round(b + gn)));
  }
}

const outPath = path.resolve("public/paper.jpg");
const res = spawnSync(
  "python3",
  [
    "-c",
    `import sys; from PIL import Image; data = sys.stdin.buffer.read(); img = Image.frombytes("RGB", (${W}, ${H}), data); img.save(${JSON.stringify(outPath)}, "JPEG", quality=94, subsampling=0)`,
  ],
  { input: rgb, maxBuffer: 64 * 1024 * 1024 },
);

if (res.status !== 0) {
  console.error("Pillow encode failed:", res.stderr?.toString());
  process.exit(1);
}
console.log(`Generated ${outPath} (${W}x${H}, silky Apple paper texture)`);
