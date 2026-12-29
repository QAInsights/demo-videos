# Quick Links — Manage bookmarks like Kanban

A 93-second Chrome extension film for people who lose track of saved links. Follow an AI news feed from General to the front of the board, then see it again on the next new tab. Install from the [product page](https://dosa.dev/quicklinks/) or the [Chrome Web Store](https://chromewebstore.google.com/detail/quick-links/jcpngbilapanldphljagkbkjkmkmeiii).

| Time | Picture | Score |
| --- | --- | --- |
| 0–3 | “You saved it.” Check off AI news. Nine bookmarks bury it. “Now where is it?” | Save chime, nine short swishes and pops, then a low accent on the question. |
| 3–7 | Fill the screen with Introducing, then bring in Quick Links letter by letter. | Reverse swell and a stepped chord. |
| 7–9.5 | “Your bookmarks. Kanban style.” Reveal the four Compact collections together, hold, then pull back. | One swish and a rolled chord. |
| 9.5–18 | Click Add bookmark in General, type AI news, paste the URL and click Save. | Chime on each click, muted marimba on each letter. |
| 18–22 | Drag AI news from General to the bottom of News. | Press at 19.5, directional swish and release at 21. |
| 22–28 | Hover over AI news and click its star. Move the pointer aside as the bookmark rises above Hacker News. | Click and chime at 24, swish and landing note at 25.5. |
| 28–34 | Search for AI across collections with Ctrl + K or ⌘ + K. | Two taps and a reading pause. |
| 34–44.5 | Grab the News handle, zoom out and move the entire collection left. | A longer phrase resolves on release. |
| 44.5–48 | Press Ctrl + T or ⌘ + T. Cut to the same board in dark mode with AI news first. | Keyboard cue and a gentle rise. |
| 48–52.25 | Open the AI news menu, hover over Move to… and dismiss with Escape. | Chime at 49.5, swish to the menu item and a soft tap on exit. |
| 52.25–59.5 | Open Settings, show Workspace and turn off Show website domains. | Clicks and chimes at 54 and 58. |
| 59.5–62.5 | Close Settings with Escape and zoom in on the shorter rows. | Tap, swish and resolving note. |
| 62.5–64.5 | “Make it yours.” appears over the blurred board. Three swatches introduce the accent colors as the board comes into focus. | A soft sweep and one note per swatch. |
| 64.5–66 | Shimmer cycles through Amber, Violet and Emerald. | Half-second accents. |
| 66–74 | Tokyo Night, Graphite, Paper, Newspaper, Dusk, Obsidian and Aurora wipe across the same board. Hold Aurora and push in on Dosa AI. | One note per theme. |
| 74–76 | The rabbit peeks over AI Tools and shows “Click to focus” on hover. | A short rising phrase and hover chime. |
| 76–85.72 | Smart Search, Quick Launcher and Child Bookmarks lead the 35 features. | One note and swish per card at 3.6 cards per second. |
| 85.72–87 | Hold “and more” for an extra second. | Let the last E ring out. |
| 87–93 | Four collections frame Add to Chrome and the URL. | Logo lands at 88 seconds on the chime. |

The animated board follows [Quick Links 2.1.29](https://github.com/QAInsights/quick-links/tree/b08a7e0a5c414c2858e47bfdf19c442f5133aa9a). The toolbar, sidebar and favicon crops come from an isolated extension session with sample bookmarks. The paper plane adapts the [motion lab light trail](../feather-wand/src/motion-lab/Camera.tsx) and [curved path](../feather-wand/src/motion-lab/SendStudy.tsx). The pointer and highlights illustrate actions verified in Chromium. The logo comes from the product page. Gmail, Calendar and Drive share the same captured Google favicon on the illustrated board and end card. Inter and the [shared feature icons](../../shared/motion/public/features/) include their license notices. The original score uses the [shared audio kit](../../shared/audio/v2/README.md).

The flight uses the [shared Cobalt plane](../../shared/motion/src/kit/PlanePointer.tsx). For a standard curved click, use `<Cursor plane="cobalt" trail />` or choose another [gradient preset](../../CATALOG.md#cursor).

Edit quickLinks in [product copy](../../shared/motion/content/product.json) for titles and board data. The first News link supplies the bookmark in the opening, form and drag. The nine illustrated cards in LostBookmark.tsx use links from the four collections. Keep one arrival time per card in the timeline’s pile array so the score follows the animation.

Refresh [the dark board, menu and Workspace captures](public/workspace/) and [the theme captures](public/appearance/) to match any bookmark changes. Use Compact layout and Large text at 1680 × 940 with a 3× pixel ratio and check crop positions in Workspace.tsx. Appearance.tsx animates the extension’s rabbit and hover prompt over the Aurora capture.

For timing changes, review src/timeline.json in seconds alongside the camera and pointer in Board.tsx and Flight.tsx, titles in Film.tsx and Launch.tsx and score.py. Each feature pairs a label with an SVG name in the [shared icon index](../../CATALOG.md#feature-icons). Keep one melody note per card in score.py. Both the animation and the score divide the time between roll and rollEnd evenly across the cards. The last card and note extend until end, when the logo transition begins.

Capture with desktop pointer input. Check that `matchMedia("(hover: hover) and (pointer: fine)").matches` is true in the extension tab. In Chromium on a VM without a mouse, launch the isolated capture profile with `--blink-settings=primaryPointerType=4,availablePointerTypes=4,primaryHoverType=2,availableHoverTypes=2`. At rest, only pinned rows show a filled star. Check that copy and menu controls appear on one row when hovered or while its menu is open. Capture the light row actions separately from the dark board and menu.

## Render

From projects/quicklinks use Node 24, FFmpeg and Python with NumPy 2.2.6 and SciPy 1.15.3. The score script prepares the display font, feature icons and 48 kHz mix. See the [shared examples](../../shared/motion/README.md#quick-links-assets) to reuse the visuals and sounds. Run it again after cue changes. Use npm run dev for Studio.

For agent-assisted editing, run `npm run skills:install` to restore the official Remotion skills from the project lockfile. For HTML-in-canvas previews, enable `chrome://flags/#canvas-draw-element` and relaunch Chrome. Remotion enables it automatically for renders.

```sh
npm ci
python3 ../../shared/motion/scripts/fonts.py
python3 score.py
npm run lint
mkdir -p out
npx remotion render QuickLinks out/refined.mp4 --muted --crf=14 --concurrency=5 --image-format=jpeg --jpeg-quality=99 --x264-preset=fast
ffmpeg -y -i out/refined.mp4 -i public/score.wav -c copy out/combined.mov
python3 ../../shared/motion/scripts/master.py out/combined.mov out/Quick-Links-Launch-V10.mp4
```

Check the illustrated opening at 0.35 and 1.75 seconds. The title should lead directly into the first board reveal. Check the mastered picture and sound at 4, 7, 8, 12, 13.5, 17, 21, 24, 25.5, 37, 40.5 and 44.5 seconds. Review the side titles at phone size and check the plane’s tip at each click. Watch the column edges during the reveal and the rise after pinning. Play from 48 seconds through the final fade. Check that the menu dots and domain toggle remain visible at contact and that the board order and filled star match on both sides of the tab transition.
