# QAInsights · Plugin Parade

The 43-second motion mockup counts down the top ten JMeter plugins of 2026. Each character looks toward its plugin name as the score fills in. The last scene directs JMeter users to PerfAtlas.

PerfAtlas ranked 106 plugins over 49 weeks. Median installation reach contributes 60% of the score, change during 2026 contributes 20% and year-over-year change contributes 20%. QAInsights publishes PerfAtlas and develops Feather Wand, which receives a separate editorial honor. [Rankings and methodology, checked December 29, 2026](https://plugins.jmeter.ai/top-jmeter-plugins-2026/)

## Motion mockup at 120 BPM

| Time | Picture | Audio |
| --- | --- | --- |
| 0–2 s | 106 plugins, 49 weeks | Two pitched pops and electric keys |
| 2–4 s | Top 10 JMeter plugins, 2026 | Four-color sweep, horn pickup |
| 4–31 s | #10 through #2, three seconds per plugin | Six beats per rank with a bounce and ticks |
| 31–35 s | Custom Thread Groups gets the crown | Drumroll into a rising chime |
| 35–39 s | Feather Wand, Honorary Plugin of the Year | Feather sweep and sparkle |
| 39–43 s | Explore the rankings at plugins.jmeter.ai | Chord resolves at 41 s and rings out |

The paired icons and [animated load profiles](src/top-plugins-2026/PerformanceArt.tsx) illustrate each use case. At 19 s the PerfMon gauge responds to the soundtrack. At 25 s the line ramps up and holds a target rate for Throughput Shaping Timer. The segmented bars show the published PerfAtlas scores.

## Preview and edit

Use Node 24, FFmpeg and Python with NumPy 2.2.6 and SciPy 1.15.3. Run these commands in `projects/qainsights`. The score script also copies the existing Feather Wand artwork.

```sh
npm ci
python3 score.py
npm run lint
npm run dev
```

Open **PluginParade2026**. The Studio tempo prop retimes the scenes and soundtrack together. The volume prop controls playback level. The 16:9 layout uses a 1920 × 1080 canvas at 60 fps.

Edit [pluginParade](../../shared/motion/content/product.json) in rank order. The composition plays the list in reverse. Use a line break in long names to choose the wrap. The [artwork](src/top-plugins-2026/art.tsx) draws all ten numerals. The [beat grid](src/top-plugins-2026/beats.json) and [arrangement](score.py) share the same downbeats. Rebuild the score after changing either.

## Reproduce the 720p mockup

At the default tempo and volume, render the silent preview and combine it with the lossless source before mastering.

```sh
mkdir -p out
npx remotion render PluginParade2026 out/visual.mp4 --scale=0.6666666666666666 --muted --crf=15 --concurrency=5 --image-format=jpeg --jpeg-quality=99 --x264-preset=fast
ffmpeg -y -i out/visual.mp4 -i public/parade.wav -c copy out/preview.mov
python3 ../../shared/motion/scripts/master.py out/preview.mov out/QAInsights-Plugin-Parade-Mockup-V2.mp4
```
