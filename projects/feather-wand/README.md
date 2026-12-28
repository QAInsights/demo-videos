# Feather Wand

Run these commands from this folder with Node.js 24 and npm installed.

```sh
npm ci
npm run dev
```

## FullDemo · 1:42.75

Open **FullDemo** in Studio. This timeline combines the original HTML and JavaScript animation with the Remotion install card and the complete Touch soundtrack.

| Frames at 60 fps | Content | Edit in |
| --- | --- | --- |
| 0–2329 | JMX integrity, Chat, Agent, repair and 100 shoppers | `public/demo/opening.html` and `opening.js` |
| 2330–4739 | Recording, correlation, CSV, workload and Grafana | `public/demo/checkout.html` and `checkout.js` |
| 4740–4949 | Download count and installation | **Downloads and installation** in Studio |
| 4950–6164 | Providers, connectors, features and feather drop | `public/demo/checkout.html` and `checkout.js` |

The HTML scenes are source-editable. Reload Studio after changing them. The checkout scene uses its original local clock, 18 seconds behind the full timeline. The mixed 48 kHz stereo audio is in `public/TouchFull.wav`. The two-shopper repair was tested against a local shop. The 100-shopper run and Grafana metrics are illustrative.

```sh
npx remotion render FullDemo out/Full-Demo.mp4 --crf=14 --audio-bitrate=256k
```

## EnhancedUI · 31.75 seconds

1. Open **EnhancedUI** in Remotion Studio to play the complete 31.75-second film. Press Space to play or pause.
2. Open **JMeterWorkspace** for the product demo. Expand the **Headlines** track, select a caption and edit the two text fields in the Inspector. The JMeter layer exposes the thread group name used in search and in the editor.
3. Select **Downloads and Plugins Manager** in **EnhancedUI** to update the download count. The **DemoInstall** composition contains the 3.5-second insert for the full demo. Its count can be set independently.
4. Open **FeatherOutro** to preview the landing on its own. To change the brand and website in the full film, select **Feather landing** on the **EnhancedUI** timeline.
5. Use **Render** in Studio or run the command below for a 1920 × 1080 MP4 at 60 fps. Choose a new filename for each export.

```sh
npx remotion render EnhancedUI out/Enhanced-UI.mp4 --crf=14 --audio-bitrate=256k
```

## ChatLaunch · 35.25 seconds

Open **ChatLaunch** in Studio. The film uses a 30-second Touch arrangement in `TouchChat.wav`, frame-aligned effects in `public/sfx/` and a 5.25-second feather landing with its own audio.

| Frames at 60 fps | Scene |
| --- | --- |
| 0–119 | Fixed Feather Wand logo and title, then Chat mode pill |
| 120–542 | Open Chat, switch from Claude Sonnet to GPT Terra, choose Thinking High and send a request |
| 543–737 | Groovy JSR223 PreProcessor and follow-up suggestions |
| 738–911 | Drop checkout.jtl into the composer and ask which request was slowest |
| 912–1139 | Compare average and maximum elapsed times and errors by request |
| 1140–1349 | Enable Response chime and scroll to Privacy |
| 1350–1589 | Grafana Cloud URL, masked token and Test connection starting the local MCP server |
| 1590–1799 | Two stationary rows of providers and the Feather Wand Free offer |
| 1800–2114 | Feather landing with `Landing.wav` chime |

The model menu and Chat replies are animated examples. The attachment uses the smart summary of the same 360-sample mock-shop run as Last run. It gives per-request averages and maxima and an overall p95. Gesture targets in src/ChatLaunch.tsx use 1920 × 1080 stage coordinates before the camera zoom.

```sh
npx remotion render ChatLaunch out/Chat-Launch.mp4 --crf=14 --audio-bitrate=256k
```

- Edit the typing text and scene-local frame range in `generate-sfx.mjs`, then run `node generate-sfx.mjs`. Commit the regenerated `src/chatCues.json` and 48 kHz stereo effects in `public/sfx/` together. Both use the same key-down frames.
- `node storyboard.mjs` regenerates the scene-by-scene review mockup at out/Chat-Storyboard.html with all assets inlined.
- `node music-analysis.mjs` prints the per-second energy, tempo and beat grid of public/TouchChat.wav.

## Reuse the scenes

- Register a new composition in src/Root.tsx. Use the EnhancedUI composition in src/Composition.tsx as the starting point.
- The JMeter workspace in src/Workspace.tsx uses the plugin's icons and colors. The Last run numbers come from 8 users × 15 iterations × 3 requests against a local mock shop. The mock shop delayed Add to cart to demonstrate navigation from a slow request.
- The pointer and landing are in src/Feather.tsx. Pointer coordinates use the 1680 × 780 workspace before camera movement. The outro includes its own chime and lasts 315 frames at 60 fps.
- The audio, logo, background, fonts and icons are in public. Font and icon licenses are included alongside those assets. Provider and connector artwork is in `public/demo/marks`.

Run `npm run lint` for ESLint and TypeScript checks. See [Remotion documentation](https://www.remotion.dev/docs) and [licensing](https://www.remotion.dev/docs/license/pricing).
