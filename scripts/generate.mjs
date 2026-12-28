import { writeFileSync } from "node:fs";
import { readCatalog, root, toMarkdown } from "./catalog.mjs";

writeFileSync(root + "CATALOG.md", toMarkdown(readCatalog()));
console.log("Wrote CATALOG.md");
