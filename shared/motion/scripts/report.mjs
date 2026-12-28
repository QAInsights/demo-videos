import { readFileSync } from "node:fs";
import { setTimeout as pause } from "node:timers/promises";
const path = new URL(
  "../../../projects/feather-wand/src/motion-studies/timings.json",
  import.meta.url,
);
const samples = JSON.parse(readFileSync(path));
const slow = samples.filter((ms) => ms > 200);

// Pace each line of this local report for reading. The test has already run.
console.log(samples.length + " requests");
await pause(480);
console.log("Max " + Math.max(...samples) + " ms");
await pause(480);
console.log(slow.length + " over 200 ms");
