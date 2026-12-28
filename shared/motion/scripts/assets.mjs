import { cpSync, copyFileSync, mkdirSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
process.chdir(fileURLToPath(new URL("..", import.meta.url)));
const out = "public/generated/";
mkdirSync(out, { recursive: true });
cpSync("../audio/v2/cues", out, { recursive: true });
const files = readdirSync("../audio/v1");
const names = {
  K9: "key_space",
  K10: "key_enter",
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
for (let i = 1; i <= 8; i++)
  copyFileSync(
    "../audio/v1/K" + i + "-soft-key-" + i + ".wav",
    out + "key_soft_0" + i + ".wav",
  );
copyFileSync(
  "../../projects/feather-wand/public/feather-wand.png",
  out + "logo.png",
);
