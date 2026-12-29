# Rob the Bots · Telly’s Big Leap

Telly gets to the top of the Empire State Building with a little help from the other bots. The viewer gives him a way down using the [Rob the Bots customizer](https://robots.dosa.dev/).

| Time | Picture and sound |
| --- | --- |
| 0–10 s | Orange Telly leads a dry nighttime march, jumps from the red and teal bots and lights the beacon on landing. |
| 10–14 s | An overhead view and a pair of chirps set up Telly's question. |
| 14–29 s | The Robot cursor picks Telly, violet, wink, Full robot and Hover. The download contains one SVG and 256 and 512 px PNGs. |
| 29–36 s | Violet Telly flies past the stack. His thrusters pulse with the returning march as the site address resolves. |

## Edit and render the 1080p review cut

Use Node 24, Python 3.11 and FFmpeg with ffprobe. Start in this project directory. Remotion uses the shared kit's dependencies and lockfile.

```sh
npm ci --prefix ../../shared/motion
ln -s ../../../../shared/motion/node_modules src/premiere/node_modules
python3.11 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
cd src/nightshot
python plates.py
python shoot.py preview
cd ../premiere
python music.py
python music.py --film
node node_modules/@remotion/cli/remotion-cli.js studio index.tsx
```

In Studio, open `TellysBigLeap` and change the `cursor` prop to review the four Fletch packs. The 60 fps edit uses 30 distinct Blender poses per second. Each shot starts on its own first frame in [timing.json](src/nightshot/timing.json). The one-second parade layer repeats behind the four-second homecoming performance.

From `src/premiere`, render the full cut and check it with

```sh
python export.py preview --film
python verify.py ../../out/Tellys-Big-Leap-V1-1080p.mp4 1920 --film
```

Reuse the existing PNG takes for edits to the [walkthrough](src/premiere/editor.tsx), [copy](../../shared/motion/content/product.json) and [visual tokens](../../shared/motion/src/tokens/robots.ts). After changing the [score](src/premiere/music.py), regenerate it with `python music.py --film`. The camera script resumes existing shots. For a new performance, move that shot's cached EXRs from `src/nightshot/frames/preview` and PNGs from `src/premiere/public/takes` aside before shooting it again. A change to the parade also requires compositing the home frames again.

## Reuse a Blender rig

For the four Remotion components and ten isolated sounds, use the [motion kit](../../shared/motion/README.md#rob-the-bots-assets). The 3D rigs live here with the textures, lights, cameras and lens settings that produce their appearance.

After the Python setup and `python plates.py`, run this from `src/nightshot` to save the entire animated lift and render one small lighting check on CPU.

```sh
python sequence.py lift 1776 --save --spp 2 --width 640 --out frames/rig-check
```

Open `scene/lift-animated.blend` in Blender 4.5. The EXR contains the foreground with alpha. The [compositor](src/nightshot/composite.py) adds the city and glow. Use `street 60` in place of `lift 1776` to retrieve the marching group. Keep low-resolution tests under `frames/rig-check` so the 1080p render uses its own cache.

- [Bot](src/nightshot/telly.py) builds the enamel shell, visor, LED eyes, limbs and boots. The [march](src/nightshot/photography.py) lists the shell styles, colors and gait offsets.
- [Hover](src/nightshot/flight.py) replaces the base with ion bands, adds the waving hand and animates the light spill. [Blocking](src/nightshot/blocking.py) controls the return path.
- [Plate preparation](src/nightshot/plates.py) rebuilds the environment from the source photos and textures. Keep the credit files alongside the originals.

## Sources

- The gallery, Telly states and eye choices use the product's MIT-licensed SVGs. The film enlarges the controls and shows twelve gallery entries. [Rob the Bots](https://github.com/QAInsights/robo-mascots/tree/f3db40350127d72c26c4e2cc79650de2263a7b7a)
- Arrow and link art, hotspots and per-pack licenses come from Robot, Neon, Dot Matrix and Mercury. [Fletch](https://github.com/QAInsights/fletch/tree/3510618ce09e2b7212fe37cef243dca56695665a/community)
- The Onest Latin variable font is bundled under the [SIL Open Font License](src/premiere/public/Onest-OFL.txt).
- Five Unsplash photographs supply the street, tower, skyline and aerial views. [Wes Hicks](https://unsplash.com/photos/TDDPRyUe0LI) · [George Bakos](https://unsplash.com/photos/LPUuNy1a6Ps) · [Henry Gressmann](https://unsplash.com/photos/namgLKHnu8M) · [Jason Gooljar](https://unsplash.com/photos/hMWRuaVmnig) · [Matt Nelson](https://unsplash.com/photos/z4X3yABcf5g) · [License](https://unsplash.com/license)
- The paving textures and reflection map use CC0 assets from Poly Haven. [Asphalt 02](https://polyhaven.com/a/asphalt_02) · [Modern Buildings Night](https://polyhaven.com/a/modern_buildings_night)
- The original score uses CC0 instrument samples, synthesized foley and the kit's soft mouse press. [VSCO 2 Community Edition](https://github.com/sgossner/VSCO-2-CE/tree/52ceb8232052f43e60090dbdccc6eff7d0252ac2)
