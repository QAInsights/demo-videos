# Product Video Studio

A collection of independent product videos. Each folder in `projects/` owns its source, brand assets, audio, dependencies and rendering instructions.

Track the [reusable video kit](TODO.md) and check [asset sources and licenses](LICENSES.md).

**Looking for an asset?** Run `node scripts/find.mjs whoosh` or browse [CATALOG.md](CATALOG.md). Agents start at [AGENTS.md](AGENTS.md).

The Ubuntu VM workspace also has staging folders for `raw-videos/`, `references/`, `inspirations/`, `brand-kit/`, shared `assets/`, repeatable `skills/` and `exports/`; each folder has its own README. Lemo-Opuscar usage is documented in [skills/lemo-opuscar.md](skills/lemo-opuscar.md). Search openly licensed audio with `python3 scripts/media_sources.py "whoosh" --download assets/sfx`; Freesound is the default free SFX provider indexed by Openverse, and every download gets a license note.

For the [shared motion gallery](shared/motion/README.md), run `npm ci`, `python3 scripts/fonts.py` and `npm run dev` in `shared/motion` with Node 24. Open **TypeCard** for the approved typography, **Gallery-Wide** for the ten examples or **Teaser-Tall** for a captioned portrait cut. [Audio v2](shared/audio/v2/README.md) includes the generator for effects and full-length music.

## Start a project

1. Create `projects/<product-name>/` and copy [BRIEF.md](BRIEF.md) into it. A brief is enough for the first storyboard. For an existing product, use its brief and render guide.
2. Add your logo, a link to the product source or docs, and one realistic task for the viewer. Mark screenshots as visual references.
3. Add the Remotion source, local assets and lockfile to the product folder. Keep a single Git repository at the workspace root.
4. Run each product's commands inside its own directory. Group multiple videos for one product as separately named compositions.

For reusable typing, controls, transitions and feedback, choose clips from the [shared sound library v1](shared/audio/v1/README.md). Copy the selected WAVs into the product's public assets.

## Preview the example

Use Node.js 24 and npm. From the workspace root run

```sh
cd projects/feather-wand
npm ci
npm run dev
```

Open **EnhancedUI** for the feature clip or **FullDemo** for the launch story. The [Feather Wand guide](projects/feather-wand/README.md) covers timelines, assets and export.

## Creative direction

Use these defaults for short product explainers. Adapt the timing, brand and ending to the brief. A viewer watching muted should still understand the problem, the action and the result.

- **Tell one story.** Start with a recognizable failure or tedious action. Show the consequence, introduce the product, then let the viewer follow one task through to a visible result. Use a real example with consistent names and values.
- **Show how to start.** For an installation walkthrough, show where to search, what to type and which button to click. Carry the file or object created on screen through the demonstration. Give setup, capture and the completed result distinct beats.
- **Redraw the UI.** Check labels, permissions, defaults and interaction order against the product. Rebuild the controls and text as editable layers. Crop to the decision being made. Give the result enough time to read.
- **Make changes visible.** Keep the previous selection until the pointer clicks the new target. Highlight the target on the click, then reveal its settings. Hold the fields and action buttons together before moving on. Show the same view before and after a fix so the difference is obvious.
- **Vary the backdrop.** Try soft paper or a restrained gradient for titles, a fine grid for setup and dark editor panels for contrast. Use patterns to explain the task where possible. Two paths converging on one cart ID can split into two after the fix.
- **Use a clear type hierarchy.** The example pairs Bricolage Grotesque headlines, Geist UI text and IBM Plex Mono commands. Start with the product's own colors. Reserve accent color for the current action or result.
- **Move with intent.** Use a recognizable product mark where it makes a good pointer. Enter from an edge, follow a fast curved path, settle on the target and keep the tip continuous between clicks. Reveal one feature at a time.
- **Keep the feature roll short.** After the result, choose five to seven short names plus “and more” when there are other verified features. Start at 0.4 seconds per card. Scroll one name into place with a matching line icon, gradient title and underline. Give provider and connector grids their own reading time. Trim the list first if the walkthrough feels rushed.
- **Score the action.** Sync clicks to contact and group rapid typing into bursts. Let a short musical phrase follow the cards, with subtle swishes on transitions. Carry the music through the logo descent, ease it back under the landing chime and let the tail fade naturally.
- **Finish with one action.** Show the verified proof point and install path after the payoff. Let the mark resolve into the product name and exact website. Hold the final lockup for reading.

## Feather Wand reference cut

Watch the [approved VS Code film](https://jmeter.ai/videos/Feather-Wand-VS-Code.mp4) for the pacing below. Compare the final 5.25 seconds of the [Agent film](https://jmeter.ai/videos/Feather-Wand-Touch-JMeter.AI.mp4) for the original feather movement and chime.

If your checkout has different timings, use the [source at approval](https://github.com/QAInsights/demo-videos/tree/3e21541332ff8d5b622f067a3dad0f4bbd75ec19/projects/feather-wand/src/vscode). Start with `Film.tsx` for the timeline, `Features.tsx` for the cards, `Setup.tsx` for the pointer and `prepare.py` for the score. When a card count changes, check every later visual and sound cue against the new duration.

| Time | What to look for |
| --- | --- |
| 0:00–0:12.5 | Place “Introducing” above “Feather Wand for VS Code” and ask why both shoppers use cart 42. Search the Marketplace, install and create `checkout.jmx`. |
| 0:12.5–0:24.5 | Give the AI browser instructions, start recording and hold on the three captured requests before replay. |
| 0:24.5–0:45 | Two 404s. Chat explains the wrong ID. Agent proposes moving the extractor. Show approval, then the smoke test with two carts, six requests and zero errors. |
| 0:45–0:48.2 | Seven features and “and more” in two four-note phrases. Eight cards × 24 frames at 60 fps. |
| 0:48.2–1:02.2 | Reuse the provider and connector scenes from [FullDemo](projects/feather-wand/public/demo/checkout.html). The feather clicks Grafana at 0:56.7. Settings follow at 0:57.2. |
| 1:02.2–1:05.2 | A separate count card credits plugin downloads to GitHub Releases. Verify the current number, product and source before reusing a claim. |
| 1:05.2–1:10.45 | The feather descends over continuing music. The [landing sound](projects/feather-wand/public/Landing.wav) chimes at 1:07.45 as JMeter.AI appears. Hold both installation options through the fade. |

## Review and delivery

1. **Storyboard.** Share timed stills for the opening, main interaction, proof and ending. If the target length is flexible, explain any extra time needed for readable steps. For a fixed runtime, cut secondary material first.
2. **Picture.** Inspect frames just before, at and after important clicks. Check the selected row, cursor tip, title and panel contents. Watch the export at normal speed and muted. Verify legibility, duration, frame count and resolution. Default to 1920 × 1080 at 60 fps for widescreen.
3. **Sound.** Preview sound changes in context, starting a few seconds before the transition. After retiming, regenerate the mix and replay the feature roll and ending in the encoded MP4. Check for stacked clicks, sudden drops and clipped tails. Verify 48 kHz stereo and the [mastering targets](AGENTS.md#rules).
4. **Handoff.** Share a versioned MP4 with runtime, review timestamps and the source revision. Identify measured results and illustrative scenes. Once the user locks a cut, use that exact export for publication. Check the published file against it and verify playback, seeking and tab changes where applicable.
5. **YouTube, when requested.** Extract a readable 16:9 still directly from the selected film and give its timestamp. Supply a title, paste-ready description, verified links, chapters, tags, hashtags, pinned comment and upload settings. Time chapters against that export, starting at 00:00 with at least three chapters of ten seconds or more.

Keep editable source, local assets, licenses and lockfiles in Git. Export videos under each project's ignored `out/` directory and share final MP4s separately.
