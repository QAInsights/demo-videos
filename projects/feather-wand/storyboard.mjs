// Render the editable composition itself so changes to the film also reach the storyboard.
import { bundle } from "@remotion/bundler";
import {
  openBrowser,
  renderStill,
  selectComposition,
} from "@remotion/renderer";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const scenes = [
  [99, "Would you ship?"],
  [325, "Install Feather Wand"],
  [464, "Open Feather Wand in JMeter"],
  [512, "Start in Chat"],
  [689, "Choose GPT Terra"],
  [776, "Set Thinking to High"],
  [902, "Question the average"],
  [953, "Choose Attach file…"],
  [1015, "Open checkout.jtl"],
  [1113, "Ask which request exceeded the target"],
  [1320, "Compare maximum response times"],
  [1430, "Reveal the 120 slow requests"],
  [1660, "Ask about the cause"],
  [1732, "Paste the mock shop handler"],
  [1900, "Identify the delay"],
  [2045, "Developer removes the delay"],
  [2175, "Attach the rerun"],
  [2320, "Verify the new maximum in Chat"],
  [2450, "All 360 requests pass"],
  [2545, "Customize more"],
  [2626, "Enable the response chime"],
  [2761, "Review spend limits and privacy"],
  [2922, "Feather Wand Free and providers"],
  [3161, "Find Feather Wand in Plugins Manager"],
  [3280, "Feather descent"],
  [3460, "JMeter.AI"],
];

const root = fileURLToPath(new URL(".", import.meta.url));
const output = join(root, "out", "Chat-Storyboard.html");
const temp = await mkdtemp(join(tmpdir(), "chat-story-"));
try {
  const serveUrl = await bundle({
    entryPoint: join(root, "src/index.ts"),
    outDir: temp,
    rspack: true,
  });
  const browser = await openBrowser("chrome");
  try {
    const options = { serveUrl, puppeteerInstance: browser };
    const composition = await selectComposition({
      ...options,
      id: "ChatLaunch",
    });
    const cards = [];
    for (const [frame, title] of scenes) {
      const { buffer } = await renderStill({
        ...options,
        composition,
        frame,
        imageFormat: "jpeg",
        jpegQuality: 95,
      });
      const seconds = (frame / composition.fps).toFixed(2);
      cards.push(`<figure>
        <figcaption><time>${seconds}s</time> ${title}</figcaption>
        <img alt="${title}" src="data:image/jpeg;base64,${buffer.toString("base64")}">
      </figure>`);
    }
    const duration = composition.durationInFrames / composition.fps;
    await mkdir(join(root, "out"), { recursive: true });
    await writeFile(
      output,
      `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Feather Wand · Chat storyboard</title>
<style>
  body { margin: 4vw auto; width: min(94vw, 1152px); font: 18px system-ui; color: #171a32; background: #f6f7fb }
  h1 { margin-bottom: .25em; letter-spacing: -.04em }
  figure { margin: 3em 0; break-inside: avoid }
  figcaption { margin: 0 0 .8em; font-weight: 600 }
  time { display: inline-block; width: 5em; color: #5845df; font-variant-numeric: tabular-nums }
  img { display: block; width: 100%; border-radius: 16px }
</style>
<h1>Feather Wand · Chat</h1>
${duration} seconds · ${composition.fps} fps · ${composition.width} × ${composition.height}
${cards.join("\n")}
</html>`,
    );
    console.log("Wrote", output);
  } finally {
    await browser.close({ silent: true });
  }
} finally {
  await rm(temp, { recursive: true, force: true });
}
