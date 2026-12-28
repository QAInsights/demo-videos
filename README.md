# Product Video Studio

A collection of independent product videos. Each folder in `projects/` owns its source, brand assets, audio, dependencies and rendering instructions.

Track the [reusable video kit](TODO.md) and check [asset sources and licenses](LICENSES.md).

**Looking for an asset?** Run `node scripts/find.mjs whoosh` or browse [CATALOG.md](CATALOG.md). Agents start at [AGENTS.md](AGENTS.md).

For the [shared motion gallery](shared/motion/README.md), run `npm ci`, `python3 scripts/fonts.py` and `npm run dev` in `shared/motion` with Node 24. Open **TypeCard** for the approved typography, **Gallery-Wide** for the ten examples or **Teaser-Tall** for a captioned portrait cut. [Audio v2](shared/audio/v2/README.md) includes the generator for effects and full-length music.

## Start a project

1. Create `projects/<product-name>/` and copy [BRIEF.md](BRIEF.md) into it. A brief is enough for the first storyboard. Git tracks the folder once it contains a file.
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

- **Tell one story.** Start with a recognizable failure or tedious action. Show the consequence, introduce the product, then let the viewer follow one task through to a visible result. Use a real example with consistent names and values.
- **Redraw the UI.** Check labels, permissions, defaults and interaction order against the product. Rebuild the controls and text as editable layers. Crop to the decision being made. Give the result enough time to read.
- **Use a clear type hierarchy.** The example pairs Bricolage Grotesque headlines, Geist UI text and IBM Plex Mono commands. Start with the product's own colors. Reserve accent color for the current action or result.
- **Move with intent.** Use a recognizable product mark where it makes a good pointer. Enter from an edge, follow a fast curved path, settle on the target and keep the tip continuous between clicks. Reveal one feature at a time.
- **Let interactions set the rhythm.** Sync light clicks, swishes and typing to the action. Leave a short pause before the main reveal. Use a quiet pulse underneath and a distinct landing cue.
- **Finish with one action.** Show the verified proof point and install path after the payoff. Let the mark resolve into the product name and exact website. Hold the final lockup for reading.

## Review and delivery

Share stills for the opening, main interaction, proof and ending before rendering. Review changes in sound direction as audio first. Check the approved cut at 1920 × 1080, 60 fps with sharp text, full controls, synchronized audio and a readable end card. Record which results were measured and which are examples.

Keep editable source, local assets, licenses and lockfiles in Git. Export videos under each project's ignored `out/` directory and share final MP4s separately.
