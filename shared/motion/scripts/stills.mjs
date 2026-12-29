// Renders ready assets in all three formats. node scripts/stills.mjs [ids...] [--frame=N]
import { mkdirSync, readFileSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";

process.chdir(fileURLToPath(new URL("..", import.meta.url)));
const args = process.argv.slice(2);
const ids = args.filter((arg) => !arg.startsWith("--"));
const frameArg = args.find((arg) => arg.startsWith("--frame="))?.slice(8);
const entries = JSON.parse(readFileSync("../../catalog.json", "utf8")).filter(
  ({ id, kind, status }) =>
    kind !== "sound" && status === "ready" && (!ids.length || ids.includes(id)),
);
if (!entries.length) throw new Error("No ready visual asset matches " + ids);
await import("./assets.mjs");
// Components show their last frame and the rest show the middle, except these.
const frames = {
  AuroraBackdrop: 60,
  BeforeAfter: 68,
  ClickRipple: 5,
  CommentBubble: 126,
  ScoreMeter: 26,
  Cursor: 35,
  FletchCursor: 60,
  SpeechBubble: 38,
  Telly: 18,
  DepthPop: 23,
  FadeThroughBlack: 30,
  FeatureRoll: 24,
  SoftWipe: 8,
  GradientSweep: 22,
  SilkPaperBackdrop: 60,
  IslandBadge: 45,
  DualMarquee: 90,
  RotatingPillStrip: 90,
};
mkdirSync("out/stills", { recursive: true });
mkdirSync("previews", { recursive: true });
const serveUrl = await bundle({
  entryPoint: fileURLToPath(new URL("../src/index.tsx", import.meta.url)),
});
try {
  for (const { id, kind, duration_frames } of entries) {
    const frame = frameArg
      ? Number(frameArg)
      : (frames[id] ??
        (kind === "component"
          ? duration_frames - 1
          : Math.floor(duration_frames / 2)));
    for (const layout of ["Wide", "Square", "Tall"]) {
      const composition = await selectComposition({
        serveUrl,
        id: `${id}-${layout}`,
      });
      const output = `out/stills/${id}-${layout}-${frame}.png`;
      await renderStill({ serveUrl, composition, frame, output });
      if (layout === "Wide" && !frameArg)
        await renderStill({
          serveUrl,
          composition,
          frame,
          output: `previews/${id}.jpg`,
          imageFormat: "jpeg",
          jpegQuality: 85,
          scale: 0.5,
        });
      console.log(output);
    }
  }
} finally {
  rmSync(serveUrl, { recursive: true, force: true });
}
