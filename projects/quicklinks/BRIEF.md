# Quick Links — Manage bookmarks like Kanban

A 60-second Chrome extension film for people who lose track of saved links. Follow an AI news feed from General to the front of the board, then see it again on the next new tab. Install from the [product page](https://dosa.dev/quicklinks/) or the [Chrome Web Store](https://chromewebstore.google.com/detail/quick-links/jcpngbilapanldphljagkbkjkmkmeiii).

| Time | Picture | Score |
| --- | --- | --- |
| 0–3 | Fly the paper plane to GitHub and drag the bookmark to Dev Productivity. | Bell on contact, panning swoosh and drop. |
| 3–7 | Fill the screen with Introducing, then bring in Quick Links letter by letter. | Reverse swell and a stepped chord. |
| 7–9.5 | Bring the four Compact collections up in sequence. | One pluck per collection. |
| 9.5–18 | Click Add bookmark in General, type AI news, paste the URL and click Save. | Chime on each click, muted marimba on each letter. |
| 18–28 | Drag AI news into News and move it above Hacker News. | Separate press and release cues with directional swishes. |
| 28–34 | Search for AI across collections with Ctrl K. | Two taps and a reading pause. |
| 34–44.5 | Grab the News handle, zoom out and move the entire collection left. | A longer phrase resolves on release. |
| 44.5–50.5 | Ctrl T returns to the same board with AI news first. | Keyboard cue and a gentle rise. |
| 50.5–54 | Six features and “and more” roll under the headline. | Seven notes and short swishes at 120 BPM. |
| 54–60 | Four collections frame Add to Chrome and the URL. | Logo lands at 55 seconds on the chime. |

The animated board follows [Quick Links 2.1.29](https://github.com/QAInsights/quick-links/tree/b08a7e0a5c414c2858e47bfdf19c442f5133aa9a). The toolbar, sidebar and favicon crops come from an isolated extension session with sample bookmarks. The paper plane adapts the [motion lab light trail](../feather-wand/src/motion-lab/Camera.tsx) and [curved path](../feather-wand/src/motion-lab/SendStudy.tsx). The pointer and highlights illustrate actions verified in Chromium. The logo comes from the product page. Inter and Hugeicons carry their licenses in public. The original score uses the [shared audio kit](../../shared/audio/v2/README.md).

Edit quickLinks in [product copy](../../shared/motion/content/product.json) for titles and board data. Keep the ninth developer link and first News link in those positions when replacing the 35 examples. For timing changes, review src/timeline.json in seconds alongside the camera and pointer in Board.tsx and Flight.tsx, titles in Film.tsx and Launch.tsx and score.py.

## Render

From projects/quicklinks use Node 24, FFmpeg and Python with NumPy 2.2.6 and SciPy 1.15.3. The score script prepares the display font and 48 kHz mix. Run it again after cue changes. Use npm run dev for Studio.

```sh
npm ci
python3 ../../shared/motion/scripts/fonts.py
python3 score.py
npm run lint
mkdir -p out
npx remotion render QuickLinks out/refined.mp4 --muted --crf=14 --concurrency=5 --image-format=jpeg --jpeg-quality=99 --x264-preset=fast
ffmpeg -y -i out/refined.mp4 -i public/score.wav -c copy out/combined.mov
python3 ../../shared/motion/scripts/master.py out/combined.mov out/Quick-Links-Launch-V2.mp4
```

Check the mastered picture and sound at 1, 4, 7, 12, 13.5, 17, 21, 25.5, 37, 40.5 and 44.5 seconds. Play the transition from 48 seconds through the final fade.
