import { cpSync, copyFileSync, mkdirSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
process.chdir(fileURLToPath(new URL("..", import.meta.url)));
const out = "public/generated/";
mkdirSync(out, { recursive: true });
cpSync("../audio/v2/cues", out, { recursive: true });
const files = readdirSync("../audio/v1");
const names = {
  P3: "ui_pop",
  R2: "ui_response",
  S1: "whoosh_soft",
  S3: "whoosh_hard",
  S5: "whoosh_short",
};
for (const [id, name] of Object.entries(names)) {
  const file = files.find((f) => f.startsWith(id + "-"));
  copyFileSync("../audio/v1/" + file, out + name + "_01.wav");
}
copyFileSync(
  "../../projects/feather-wand/public/feather-wand.png",
  out + "logo.png",
);
