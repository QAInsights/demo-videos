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

## ChatLaunch · 1:20

Open **ChatLaunch** in Studio for the 80-second chat-mode launch film. It uses the same Touch soundtrack as FullDemo, faded out over the last three seconds.

| Frames at 60 fps | Content |
| --- | --- |
| 0–359 | Cold open: quill drop, wordmark and Chat mode pill |
| 360–2159 | Open Chat, pick Claude Sonnet, type the prompt, Groovy reply with code card and follow-up chips |
| 2160–2759 | Settings roll and Response chime toggle |
| 2760–3359 | Connectors: Grafana URL, token and Save |
| 3360–4199 | Provider wall and the Feather Wand Free offer |
| 4200–4799 | Feather landing with chime |

The feather pointer taps the wand tile, the Claude Sonnet row, the send button, the chime toggle and Save. Gesture targets in src/ChatLaunch.tsx use 1920 × 1080 stage coordinates; re-check them against a still if you move the window or restyle the chat.

```sh
npx remotion render ChatLaunch out/Chat-Launch.mp4 --crf=14 --audio-bitrate=256k
```

- `node storyboard.mjs` regenerates the scene-by-scene review mockup at out/Chat-Storyboard.html with all assets inlined.
- `node music-analysis.mjs` prints the per-second energy, tempo and beat grid of public/TouchFull.wav used to time the cuts.

## Reuse the scenes

- Register a new composition in src/Root.tsx. Use the EnhancedUI composition in src/Composition.tsx as the starting point.
- The JMeter workspace in src/Workspace.tsx uses the plugin's icons and colors. The Last run numbers come from 8 users × 15 iterations × 3 requests against a local mock shop. The mock shop delayed Add to cart to demonstrate navigation from a slow request.
- The pointer and landing are in src/Feather.tsx. Pointer coordinates use the 1680 × 780 workspace before camera movement. The outro includes its own chime and lasts 315 frames at 60 fps.
- The audio, logo, background, fonts and icons are in public. Font and icon licenses are included alongside those assets. Provider and connector artwork is in `public/demo/marks`.

Run `npm run lint` for ESLint and TypeScript checks. See [Remotion documentation](https://www.remotion.dev/docs) and [licensing](https://www.remotion.dev/docs/license/pricing).
