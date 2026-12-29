import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
} from "node:fs";
import { createRequire } from "node:module";
import { extname } from "node:path";
import { pathToFileURL } from "node:url";
import {
  iconFolder,
  kinds,
  readCatalog,
  root,
  toMarkdown,
} from "./catalog.mjs";

const kit = "shared/motion/";
const assetFolders = [kit + "src/components", kit + "public/sfx"];
const fields = [
  "id",
  "kind",
  "path",
  "summary",
  "tags",
  "use_when",
  "avoid_when",
  "props",
  "duration_frames",
  "pairs_with",
  "preview",
  "license",
  "status",
];
const forbidden = [
  [/Math\.random\s*\(/, "Math.random() (use random(seed) from remotion)"],
  [
    /\b(transition|animation)(Name|Duration|Property)?\s*:/,
    "a CSS transition or animation",
  ],
  [/@keyframes/, "a CSS animation"],
  [/#[0-9a-f]{3,8}\b|\brgba?\(|\bhsla?\(/i, "a color outside src/tokens"],
];

const catalog = readCatalog();
const errors = [];
const fail = (id, message) => errors.push(`${id}: ${message}`);
const read = (path) => readFileSync(root + path, "utf8");
const ids = new Set(catalog.map((entry) => entry.id));
const licenses = read("LICENSES.md");
const isVisual = (entry) => !["sound", "icon"].includes(entry.kind);

const seen = new Set();
for (const entry of catalog) {
  const { id } = entry;
  if (seen.has(id)) fail(id, "duplicate id");
  seen.add(id);
  for (const field of fields)
    if (!(field in entry)) fail(id, `missing field "${field}"`);
  for (const field of Object.keys(entry))
    if (!fields.includes(field)) fail(id, `unknown field "${field}"`);
  if (!kinds.includes(entry.kind)) fail(id, `unknown kind "${entry.kind}"`);
  if (!["ready", "placeholder"].includes(entry.status))
    fail(id, `unknown status "${entry.status}"`);
  const planned = entry.path === null && entry.status === "placeholder";
  if (!planned && (!entry.path || !existsSync(root + entry.path)))
    fail(id, `broken path ${entry.path}`);
  if (entry.preview && !existsSync(root + entry.preview))
    fail(id, `broken preview ${entry.preview}`);
  for (const other of entry.pairs_with ?? [])
    if (!ids.has(other)) fail(id, `pairs_with unknown id "${other}"`);
  if (!planned && !entry.license) fail(id, "no license");
  if (!planned && entry.kind === "sound" && !licenses.includes("`" + id + "`"))
    fail(id, "not logged in LICENSES.md");
  if (entry.status !== "ready") continue;
  if (
    !entry.tags?.length ||
    !entry.summary ||
    !entry.use_when ||
    !entry.avoid_when
  )
    fail(id, "ready assets need tags, summary, use_when and avoid_when");
  if (!entry.preview) fail(id, "ready assets need a preview");
  if (entry.kind !== "icon" && !(entry.duration_frames > 0))
    fail(id, "ready assets need duration_frames");
  if (
    entry.kind === "sound" &&
    !/\/[a-z]+(_[a-z]+)+_\d{2}\.wav$/.test(entry.path)
  )
    fail(id, "sound files are named category_variant_NN.wav");
}

const registered = new Set(catalog.map((entry) => entry.path));
if (!existsSync(root + iconFolder + "/LICENSE.txt"))
  fail(iconFolder, "missing icon license");
for (const file of readdirSync(root + iconFolder))
  if (file.endsWith(".svg") && !registered.has(`${iconFolder}/${file}`))
    fail(file, "missing from quickLinks.features");
for (const folder of assetFolders)
  for (const file of readdirSync(root + folder, { recursive: true })) {
    const path = `${folder}/${file.replaceAll("\\", "/")}`;
    if (extname(path) && !registered.has(path))
      fail(path, "not in catalog.json");
  }

if (
  !existsSync(root + "CATALOG.md") ||
  read("CATALOG.md") !== toMarkdown(catalog)
)
  fail("CATALOG.md", "out of date, run node scripts/generate.mjs");

const ready = catalog.filter(
  (entry) =>
    isVisual(entry) &&
    entry.status === "ready" &&
    existsSync(root + entry.path),
);
for (const { id, path } of ready)
  for (const [pattern, what] of forbidden)
    if (pattern.test(read(path))) fail(id, `source contains ${what}`);

if (existsSync(root + kit + "node_modules/zod")) await checkProps();
else
  fail(
    "props",
    "cannot compare with the Zod schemas, run npm ci in shared/motion",
  );

async function checkProps() {
  const require = createRequire(root + kit + "package.json");
  const { build } = createRequire(require.resolve("@remotion/bundler"))(
    "esbuild",
  );
  const product = JSON.parse(read(kit + "content/product.json"));
  const temp = `${root}${kit}node_modules/.cache/validate/`;
  mkdirSync(temp, { recursive: true });
  for (const { id, path, props } of ready) {
    const outfile = temp + id + ".mjs";
    await build({
      entryPoints: [root + path],
      outfile,
      bundle: true,
      format: "esm",
      platform: "node",
      jsx: "automatic",
      packages: "external",
      logLevel: "silent",
    });
    const module = await import(pathToFileURL(outfile) + `?t=${Date.now()}`);
    const schema = module[id + "Schema"];
    if (!module[id] || !schema) {
      fail(id, `source must export ${id} and ${id}Schema`);
      continue;
    }
    const parsed = schema.safeParse({});
    if (!parsed.success) {
      fail(id, "every prop needs a default or must be optional");
      continue;
    }
    const names = Object.keys(schema.shape);
    for (const name of Object.keys(props))
      if (!names.includes(name))
        fail(id, `catalog prop "${name}" is not in the schema`);
    for (const name of names) {
      if (!props[name]) {
        fail(id, `schema prop "${name}" is not in the catalog`);
        continue;
      }
      let value = props[name].default;
      if (typeof value === "string" && value.startsWith("$product."))
        value = value
          .split(".")
          .slice(1)
          .reduce((data, key) => data?.[key], product);
      const actual = parsed.data[name] ?? null;
      if (JSON.stringify(value) !== JSON.stringify(actual))
        fail(
          id,
          `default of "${name}" is ${JSON.stringify(actual)} in the schema`,
        );
    }
  }
  rmSync(temp, { recursive: true, force: true });
}

if (errors.length) {
  console.error(errors.join("\n") + `\n${errors.length} problem(s)`);
  process.exit(1);
}
const count = (status) => catalog.filter((e) => e.status === status).length;
console.log(
  `Catalog OK: ${count("ready")} ready, ${count("placeholder")} placeholder`,
);
