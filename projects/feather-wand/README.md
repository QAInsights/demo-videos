# Feather Wand

Run these commands from this folder with Node.js 24 and npm installed.

```sh
npm ci
npm run dev
```

## VSCodeCheckout · 70.45 seconds

The [timeline](src/vscode/Film.tsx) starts with Marketplace installation and creation of checkout.jmx. [Recording](src/vscode/RecordCheckout.tsx) shows the AI browser capturing three requests. [Checkout](src/vscode/Checkout.tsx) follows the replay through Chat, Agent review and the smoke test. From 45 to 48.2 seconds, the [feature scroll](src/vscode/Features.tsx) reuses FullDemo’s gradient feature cards at 24 frames per feature. Seven features and “and more” follow two four-note phrases. Edit the list in [product.json](../../shared/motion/content/product.json) and rerun audio preparation to retime the ending. [Setup](src/vscode/Setup.tsx) reuses the product-wide provider and connector slides from [FullDemo](public/demo/checkout.html) at 64.5–70.5 seconds on its local clock, adding 1.5 seconds to each grid. AWS Bedrock is a JMeter plugin option. Clicking the Grafana tile opens the illustrated VS Code settings. The cart IDs and HTTP results come from a two-thread JMeter 5.6.3 run against a local shop. The 23000 card credits plugin JAR downloads on [GitHub Releases](https://github.com/QAInsights/jmeter-ai/releases). The 5.25-second JMeter.AI end card uses [FeatherLanding](src/Feather.tsx) with the [Agent demo chime](public/Landing.wav). The score fades into the calm arrangement on the landing.

Run the first command before opening **VSCodeCheckout** in Studio. It fetches the [Fontshare fonts](../../LICENSES.md#fonts), builds the [v2 sounds](../../shared/audio/v2) and mixes the cues at 48 kHz. Use NumPy 2.2.6, SciPy 1.15.3 and FFmpeg. Render the picture at 1080p60 and master from the original stereo PCM mix.

```sh
python3 src/vscode/prepare.py
npx remotion render VSCodeCheckout out/cart42-video.mp4 --muted --crf=16 --concurrency=5 --x264-preset=fast
ffmpeg -i out/cart42-video.mp4 -i public/vscode/generated/mix.wav -map 0:v -map 1:a -c copy out/cart42.mov
python3 ../../shared/motion/scripts/master.py out/cart42.mov out/Feather-Wand-for-VS-Code.mp4
```

## MotionLab · 28 seconds

Open **MotionLab** in Studio to compare seven four-second effects at 1920 × 1080, 60 fps. Edit the [shot list](src/motion-lab/MotionLab.tsx) to swap the file cards, logos, timings or before-and-after values. The 48 kHz stereo FLAC combines music and cues for this shot order.

| Start frame | Effect |
| ---: | --- |
| 0 | Glide zoom with an ink trail |
| 240 | Snap zoom with fading dots |
| 480 | Follow zoom with a light trail |
| 720 | File fan |
| 960 | Provider orbit |
| 1200 | Result cascade |
| 1440 | Metric flip |

To reuse the camera and trails in another Remotion project, copy [Camera.tsx](src/motion-lab/Camera.tsx) and [motion.ts](src/motion-lab/motion.ts) together. Wrap the content, pointer and `PointerTrail` in one `Zoom`. Pass the same frame-to-position function to the pointer and trail as in [SendStudy](src/motion-lab/SendStudy.tsx).

```sh
npx remotion render MotionLab out/MotionLab.mp4 --crf=14 --audio-bitrate=320k --image-format=jpeg --jpeg-quality=97
```

## MotionStudies · 18.5 seconds

Open **MotionStudies** in Studio for the approved five-shot animation at 1920 × 1080, 60 fps. Edit the overlapping sequences in [MotionStudies.tsx](src/motion-studies/MotionStudies.tsx). The illustrated Chat reply uses [360 measured checkout times](src/motion-studies/timings.json) in milliseconds. All 120 samples above 200 ms were Add to cart requests.

| Shot | Start frame | Sound |
| --- | ---: | --- |
| Title | 0 | Clean Touch intro and F3 |
| Terminal | 164 | Soft K10 Enter at 449 |
| Chat | 452 | Attachment at 495, tap at 645, Send at 657 |
| Result | 665 | R2 Warm response at 709 |
| End card | 895 | Feather lands on the chime at 979 |

Render the picture and mux the approved 48 kHz stereo mix with FFmpeg to keep both streams at exactly 18.5 seconds.

```sh
npx remotion render MotionStudies out/motion-visual.mp4 --muted --crf=14 --concurrency=5 --image-format=jpeg --jpeg-quality=97
ffmpeg -i out/motion-visual.mp4 -i public/motion-studies/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -movflags +faststart out/MotionStudies-final.mp4
```

Studio plays the checked-in mix. To change cue timing or levels, edit [mix.py](src/motion-studies/mix.py) and run `python3 src/motion-studies/mix.py` with NumPy installed. This rebuilds the mix from the local intro, Touch, Landing and [shared v1 clips](../../shared/audio/v1). The approved WAV has SHA-256 `2c0c92dc727f539370fe774b92169fa06d6a254b3adfb4c20148db2820ca5a4c`.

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

## ChatLaunch · 58.75 seconds

Open **ChatLaunch** in Studio. The user asks about one checkout test in read-only Chat, shares two JTL files and pastes the mock shop handler. The developer edits the handler and reruns JMeter. The model picker and replies are animated examples.

| Frames at 60 fps | Scene |
| --- | --- |
| 0–179 | Zero errors. Would you ship? |
| 180–419 | Feather Wand install command for macOS and Linux and the free Chat offer |
| 420–839 | Open Feather Wand, question the 96 ms average and select GPT Terra and Thinking High |
| 840–1349 | Use the paperclip to attach checkout.jtl and compare each request’s maximum to 200 ms |
| 1350–1499 | Highlight the 120 slow Add to cart requests in the original grid |
| 1500–1949 | Ask why, paste Python and identify the 216 ms delay |
| 1950–2069 | Remove the mock delay and rerun with a 200 ms Duration Assertion |
| 2070–2369 | Drop in rerun.jtl and compare 232 ms with 10 ms |
| 2370–2489 | All 360 requests pass |
| 2490–2579 | Flip the “Customize more” switch |
| 2580–2789 | Enable Response chime and scroll to Privacy |
| 2790–2969 | Two stationary rows of providers and the Feather Wand Free offer |
| 2970–3209 | Downloads and JMeter Plugins Manager search |
| 3210–3524 | Feather landing and JMeter.AI |

The original mock-shop run had 360 successful responses. The maximum for Add to cart was 232 ms. The smart JTL summary supplies per-request maxima, and the grid uses individual sample times in file order. A separate run with a 200 ms Duration Assertion under Add to cart failed all 120 samples of that request. After removing the mock delay, its maximum was 10 ms and all 360 samples finished below 200 ms.

Touch runs for all 58.75 seconds. The melody continues across the provider and Plugins Manager cards and resolves on the landing chime. PluginSearch mixes its own audio at 61% in ChatLaunch and at full volume in EnhancedUI. Pointer coordinates in `src/ChatLaunch.tsx` use the 1920 × 1080 stage.

```sh
npx remotion render ChatLaunch out/Chat-Launch.mp4 --crf=14 --audio-bitrate=256k
```

- Edit the typing text and scene-local frame range in `generate-sfx.mjs`, then run `node generate-sfx.mjs`. Commit the regenerated `src/chatCues.json` and 48 kHz stereo effects in `public/sfx/` together. Both use the same key-down frames.
- `node storyboard.mjs` renders 26 stills from the composition into a self-contained review page at `out/Chat-Storyboard.html`. Update the frame list when retiming scenes.
- `node music-analysis.mjs` prints the per-second energy, tempo and beat grid of public/TouchChat.wav.

## Reuse the scenes

- Register a new composition in src/Root.tsx. Use the EnhancedUI composition in src/Composition.tsx as the starting point.
- The JMeter workspace in src/Workspace.tsx uses the plugin's icons and colors. The Last run numbers come from 8 users × 15 iterations × 3 requests against a local mock shop. The mock shop delayed Add to cart to demonstrate navigation from a slow request.
- The pointer and landing are in src/Feather.tsx. Pointer coordinates use the 1680 × 780 workspace before camera movement. The outro includes its own chime and lasts 315 frames at 60 fps.
- The audio, logo, background, fonts and icons are in public. Font and icon licenses are included alongside those assets. Provider and connector artwork is in `public/demo/marks`.

Run `npm run lint` for ESLint and TypeScript checks. See [Remotion documentation](https://www.remotion.dev/docs) and [licensing](https://www.remotion.dev/docs/license/pricing).
