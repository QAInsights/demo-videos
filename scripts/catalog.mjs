import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export const root = fileURLToPath(new URL("..", import.meta.url));
export const kinds = ["component", "transition", "effect", "sound", "icon"];
export const iconFolder = "shared/motion/public/features";

export function readCatalog() {
  const catalog = JSON.parse(readFileSync(root + "catalog.json", "utf8"));
  // Keep filenames and labels in sync with the default FeatureRoll.
  const { quickLinks } = JSON.parse(
    readFileSync(root + "shared/motion/content/product.json", "utf8"),
  );
  const icons = quickLinks.features.map(({ label, icon }) => ({
    id: icon,
    kind: "icon",
    path: `${iconFolder}/${icon}.svg`,
    summary: `${label} feature icon (SVG).`,
    tags: ["quicklinks", "feature", "icon", "svg"],
    use_when: "Use in FeatureRoll or a standalone feature card.",
    avoid_when: "A product logo is required.",
    props: {},
    duration_frames: null,
    pairs_with: ["FeatureRoll"],
    preview: `${iconFolder}/${icon}.svg`,
    license: "MIT (Hugeicons)",
    status: "ready",
  }));
  return [...catalog, ...icons];
}

const titles = {
  component: "Components",
  transition: "Transitions",
  effect: "Effects",
  sound: "Sounds",
  icon: "Feature icons",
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
    if (kind === "icon") {
      out.push(
        `Pass the ID as \`icon\` in FeatureRoll. Copy the [MIT notice](${iconFolder}/LICENSE.txt) with the SVGs.`,
        "",
        "| Preview | ID | Description |",
        "| --- | --- | --- |",
      );
      for (const e of entries)
        out.push(
          `| <img src="${e.preview}" width="36" alt=""> | [${e.id}](${e.path}) | ${cell(e.summary)} |`,
        );
      out.push("");
      continue;
    }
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
