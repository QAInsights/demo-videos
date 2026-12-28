import { readFileSync, writeFileSync } from "node:fs";
const [header, ...rows] = readFileSync(process.argv[2], "utf8")
  .trimEnd()
  .split("\n")
  .map((line) => JSON.parse(line));
if (header.version !== 2) throw Error("Use asciicast v2");
// Drop the header, command, environment, input and every field except approved numeric output.
const patterns = [
  /^\d{1,6} requests$/,
  /^Max \d{1,6} ms$/,
  /^\d{1,6} over 200 ms$/,
];
const events = [];
let pending = "";
for (const [time, channel, chunk] of rows) {
  if (channel !== "o") continue;
  if (
    !Number.isFinite(time) ||
    time < 0 ||
    time < (events.at(-1)?.time ?? 0) ||
    typeof chunk !== "string"
  )
    throw Error("Invalid cast");
  const lines = (pending + chunk).split(/\r?\n/);
  pending = lines.pop();
  for (const line of lines) {
    if (!patterns[events.length]?.test(line))
      throw Error("Unexpected report data. Capture discarded.");
    events.push({ time, line });
  }
}
if (pending || events.length !== patterns.length)
  throw Error("Incomplete report");
writeFileSync(
  new URL("../src/example/session.json", import.meta.url),
  JSON.stringify(events, null, 2) + "\n",
);
