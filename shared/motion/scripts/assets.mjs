import { copyFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
process.chdir(fileURLToPath(new URL("..", import.meta.url)));
mkdirSync("public/generated", { recursive: true });
copyFileSync(
  "../../projects/feather-wand/public/feather-wand.png",
  "public/generated/logo.png",
);
