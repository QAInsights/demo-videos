# Lemo-Opuscar on the Ubuntu VM

Lemo-Opuscar is installed as a local style library at `~/lemo-opuscar`, not as a Claude Code Desktop plugin. Do not commit the library into this repository; it is a large upstream dependency managed by its own setup script.

## Installed pieces

1. Library: `~/lemo-opuscar`, cloned from [lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar).
2. Renderer dependencies: installed by `sh ~/lemo-opuscar/plugin/skills/lemo-opuscar/scripts/setup.sh deps`.
3. Stick-figure style: `~/lemo-opuscar/styles/stick-explainer/STYLE.md`.

## VM notes

- Use `ffmpeg` 7 or newer. On this VM `/usr/local/bin/ffmpeg` is the static 7.x build and takes precedence over Ubuntu's older package.
- The VM renders WebGL in software. Prefix Lemo render commands with `LEMO_ANGLE=swiftshader` when a style uses WebGL or the renderer reports a lost context.
- Core, voice and music dependency tiers are installed in `~/lemo-opuscar/.venv` and `~/lemo-opuscar/node_modules`.

## Before a film

From this repository, create the film folder under `projects/<film-name>/` so the existing video-kit rules, project briefs and review workflow still apply. Then read these files in order:

1. `~/lemo-opuscar/AGENTS.md`
2. `~/lemo-opuscar/DIRECTOR.md`
3. `~/lemo-opuscar/TECHNIQUE.md`
4. `~/lemo-opuscar/styles/<style>/STYLE.md`

Use the upstream library tools from `~/lemo-opuscar` and keep film-specific source in `projects/<film-name>/`. If a style needs its demo source, fetch it only after writing the treatment:

```sh
sh ~/lemo-opuscar/plugin/skills/lemo-opuscar/scripts/setup.sh demo stick-explainer
```

## Stick-figure explainer prompt pattern

```text
Use the stick-figure explainer style from Lemo-Opuscar (slug: stick-explainer) to make a YouTube video with this voiceover and story.
Use 60 FPS and 1080p, and render the video.
Keep pen, drawing and interface sounds minimal so they do not distract from the narration.

Story:
[paste the story]
```

Use the story and voiceover files from `references/` or `raw-videos/`; write the treatment before opening the upstream demo; keep the final export in the project's ignored `out/` folder or the root `exports/` staging folder.
