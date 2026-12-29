# QAInsights · Plugin Parade

The 52-second motion mockup counts down the top ten JMeter plugins of 2026. Each character looks toward its plugin name as the score fills in. The final two cards direct viewers to the PerfAtlas article and invite them to share their favorite plugin.

The opening shows the 158 plugins listed in the current PerfAtlas directory. The year-end study ranked 106 plugins with complete 2026 histories. Median installation reach contributes 60% of the score, change during 2026 contributes 20% and year-over-year change contributes 20%. QAInsights publishes PerfAtlas and develops Feather Wand, which receives a separate editorial honor. [Directory](https://plugins.jmeter.ai/) · [Rankings and methodology, checked December 29, 2026](https://plugins.jmeter.ai/top-jmeter-plugins-2026/)

## Motion mockup at 120 BPM

| Time | Picture | Audio |
| --- | --- | --- |
| 0–3 s | Which JMeter plugins led 2026? | Three rising notes, then a tap on the blink |
| 3–4 s | 158 plugins on PerfAtlas | Pitched accent on the cut |
| 4–7 s | Estimated visits to plugins.jmeter.ai, July 1 – December 28 | Six notes as the monthly bars rise |
| 7–9 s | Top 10 JMeter plugins, 2026 | Four-color sweep, snare build |
| 9–36 s | #10 through #2, three seconds per plugin | Each cut has a distinct sound, from a stereo signal exchange to the rising motor at 30 s |
| 36–40 s | Custom Thread Groups gets the crown | Brief pause, bass impact, brass ring and scattered paper |
| 40–44 s | Feather Wand, Honorary Plugin of the Year | The beat returns to full level by 40.82 s as the brush and chimes fade |
| 44–48 s | Explore the rankings, with the full article URL | Ribbon sweep and a low mallet note |
| 48–52 s | What’s your favorite JMeter plugin? Let us know in the comments! | Speech bubble pops in, then winks as the opening theme resolves at 50 s |

The traffic chart sums Cloudflare Web Analytics daily estimates for the plugins.jmeter.ai site and hostname from July 1 through December 28, 2026 UTC. Use `rumPageloadEventsAdaptiveGroups` with `bot: 0` and `sum.visits` for each date. Cloudflare sampled older traffic and returned no rows on five dates. Repeat visits count. The card rounds the six-month sum to 10.8K and shows the partial December period.

The paired icons and [animated load profiles](../../shared/motion/src/components/explain/PerformanceArt.tsx) illustrate each use case. At 24 s the PerfMon gauge responds to the soundtrack. At 30 s the line ramps up and holds a target rate for Throughput Shaping Timer. The segmented bars show the published PerfAtlas scores.

## Preview and edit

Use Node 24, FFmpeg and Python with NumPy 2.2.6 and SciPy 1.15.3. Run these commands in `projects/qainsights`. The score script also copies the existing Feather Wand artwork.

```sh
npm ci --prefix ../../shared/motion
npm ci
python3 score.py
npm run lint
npm run dev
```

Open **PluginParade2026**. The Studio tempo prop retimes the scenes and soundtrack together. The volume prop controls playback level. The 16:9 layout uses a 1920 × 1080 canvas at 60 fps.

Edit [pluginParade](../../shared/motion/content/product.json) in rank order. The composition plays the list in reverse. Use a line break in long names to choose the wrap. The [artwork](../../shared/motion/src/components/explain/RankCharacter.tsx) draws all ten numerals. The [beat grid](src/top-plugins-2026/beats.json) and [arrangement](score.py) share the same downbeats. When changing the rank order, move the corresponding [sound cues](foley.py) and load profiles together. Regenerate the score and render the picture again after audio edits so the animation responds to the new mix.

See [Plugin Parade assets](../../shared/motion/README.md#plugin-parade-assets) for the shared components and cue offsets. Run `python3 score.py --export-cues` to regenerate the standalone effects. If ranks change, update the rank-to-sound mapping in `export_cues` so each catalog ID keeps its original sound.

## Reproduce the 1080p60 mockup

At the default tempo and volume, render at native resolution using PNG frames to preserve the small type. Combine the encoded picture with the lossless soundtrack before mastering.

```sh
mkdir -p out
npx remotion render PluginParade2026 out/visual.mp4 --muted --crf=12 --concurrency=5 --image-format=png --x264-preset=fast
ffmpeg -y -i out/visual.mp4 -i public/parade.wav -c copy out/preview.mov
python3 ../../shared/motion/scripts/master.py out/preview.mov out/QAInsights-Plugin-Parade-V9-1080p60.mp4
```
