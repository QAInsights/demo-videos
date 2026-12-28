import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export const root = fileURLToPath(new URL("..", import.meta.url));
export const kinds = ["component", "transition", "effect", "sound"];
export const readCatalog = () =>
  JSON.parse(readFileSync(root + "catalog.json", "utf8"));

const titles = {
  component: "Components",
  transition: "Transitions",
  effect: "Effects",
  sound: "Sounds",
};
const cell = (text) => String(text).replaceAll("|", "\\|");

function details(entry) {
  const props = Object.entries(entry.props).map(
    ([name, { type, default: value, about }]) =>
      `| \`${name}\` | \`${cell(type)}\` | ${value === null ? "none" : `\`${cell(value)}\``} | ${cell(about)} |`,
  );
  return [
    `### ${entry.id}`,
    "",
    entry.preview ? `![${entry.id}](${entry.preview})\n` : "",
    `Use when: ${entry.use_when} Avoid when: ${entry.avoid_when}`,
    "",
    ...(props.length
      ? [
          "| Prop | Type | Default | About |",
          "| --- | --- | --- | --- |",
          ...props,
          "",
        ]
      : []),
  ].join("\n");
}

export function toMarkdown(catalog) {
  const out = [
    "# Asset catalog",
    "",
    "Generated from `catalog.json` by `node scripts/generate.mjs`. Do not edit.",
    "",
    "Search it with `node scripts/find.mjs <words>`. A placeholder does not meet the kit rules yet, but its path points to working material to upgrade. No link means it is not built yet.",
    "",
  ];
  for (const kind of kinds) {
    const entries = catalog.filter((entry) => entry.kind === kind);
    if (!entries.length) continue;
    out.push(`## ${titles[kind]}`, "");
    out.push("| Id | Summary | Frames | Status |", "| --- | --- | --- | --- |");
    for (const e of entries)
      out.push(
        `| ${e.path ? `[${e.id}](${e.path})` : e.id} | ${cell(e.summary)} | ${e.duration_frames ?? ""} | ${e.status} |`,
      );
    out.push("");
    if (kind !== "sound")
      for (const e of entries.filter((e) => e.status === "ready"))
        out.push(details(e));
  }
  return (
    out
      .join("\n")
      .replace(/\n{3,}/g, "\n\n")
      .trimEnd() + "\n"
  );
}
