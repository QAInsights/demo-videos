import { parseArgs } from "node:util";
import { kinds, readCatalog } from "./catalog.mjs";

const usage = `Usage: node scripts/find.mjs [words] [--kind ${kinds.join("|")}] [--tag tag] [--ready]`;
let args;
try {
  args = parseArgs({
    allowPositionals: true,
    options: {
      kind: { type: "string" },
      tag: { type: "string" },
      ready: { type: "boolean" },
    },
  });
} catch (error) {
  console.error(error.message + "\n" + usage);
  process.exit(2);
}
const { values, positionals } = args;
const words = positionals.join(" ").toLowerCase().split(/\s+/).filter(Boolean);
if (!words.length && !values.kind && !values.tag && !values.ready) {
  console.error(usage);
  process.exit(2);
}

function score(entry, word) {
  const singular = word.length > 3 ? word.replace(/s$/, "") : word;
  const has = (text) => text.toLowerCase().includes(singular);
  if (entry.id.toLowerCase() === word) return 100;
  if (has(entry.id)) return 20;
  if (entry.tags.some((tag) => tag.toLowerCase() === singular)) return 15;
  if (entry.kind === singular) return 12;
  if (entry.tags.some(has)) return 10;
  if (has(entry.summary)) return 5;
  return has(entry.use_when) ? 2 : 0;
}

const hits = readCatalog()
  .filter((entry) => !values.kind || entry.kind === values.kind)
  .filter((entry) => !values.ready || entry.status === "ready")
  .filter(
    (entry) =>
      !values.tag ||
      entry.tags.some((tag) => tag.toLowerCase() === values.tag.toLowerCase()),
  )
  .map((entry) => ({ entry, scores: words.map((word) => score(entry, word)) }))
  .filter(({ scores }) => scores.every(Boolean))
  .map(({ entry, scores }) => ({
    entry,
    total: scores.reduce((sum, n) => sum + n, entry.status === "ready" ? 1 : 0),
  }))
  .sort((a, b) => b.total - a.total);

for (const { entry } of hits) {
  const mark = entry.status === "ready" ? "" : `  [${entry.status}]`;
  console.log(
    `${entry.id}${mark}\n  ${entry.summary}\n  ${entry.path ?? "not built yet"}`,
  );
}
if (!hits.length) {
  console.error("No match. Try one broader word, or --kind with no words.");
  process.exit(1);
}
