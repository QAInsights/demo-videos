"""Render the finished Remotion picture and master the original stereo score once."""

import argparse
import json
import os
import subprocess
import sys
import wave
from pathlib import Path

from PIL import Image

cut = Path(__file__).resolve().parent
out = cut.parents[1] / "out"
edit = json.loads((cut.parent / "nightshot/timing.json").read_text())


def check_takes(public, width, film=False):
    ranges = {
        "street": (0, edit["climbAt"]),
        "stack": (edit["climbAt"], edit["crownAt"]),
        "roof": (edit["crownAt"], edit["length"]),
    }
    if film:
        ranges.update(
            {
                "vertigo": (edit["length"], edit["picker"]),
                "lift": (edit["lift"], edit["dive"]),
                "dive": (edit["dive"], edit["home"]),
                "home": (edit["home"], edit["end"]),
            }
        )
    step, remainder = divmod(edit["fps"], edit["sourceFps"])
    assert step >= 1 and remainder == 0
    for shot, (start, end) in ranges.items():
        for frame in range(start, end, step):
            path = public / "takes" / f"{shot}-{frame:03d}.png"
            with Image.open(path) as image:
                assert image.size == (width, width * 9 // 16), path
                image.verify()
    # The UHD shoot snapshots assets before the final mix. Both profiles use music.py's live output.
    score = cut / "public" / ("film.wav" if film else "score.wav")
    length = edit["end" if film else "length"]
    with wave.open(str(score)) as audio:
        assert audio.getnchannels() == 2 and audio.getframerate() == 48000
        assert audio.getnframes() * edit["fps"] == length * audio.getframerate()
    return score


def export(profile, film=False):
    hd = profile == "preview"
    public = Path("public" if hd else "uhd")
    name = "1080p" if hd else "4K"
    width = 1920 if hd else 3840
    composition = "TellysBigLeap" if film else "BigLeap"
    score = check_takes(public, width, film)
    picture = out / "work" / (f"film-{name}.mp4" if film else f"blender-{name}.mp4")
    picture.parent.mkdir(parents=True, exist_ok=True)
    mix = picture.with_suffix(".mov")
    version = "V1" if film else "Opening-V2"
    master = out / f"Tellys-Big-Leap-{version}-{name}.mp4"
    crf = 14 if film else (16 if hd else 13)
    command = [
        "node",
        "node_modules/@remotion/cli/remotion-cli.js",
        "render",
        "index.tsx",
        composition,
        picture,
        "--image-format=png",
        "--codec=h264",
        "--pixel-format=yuv420p",
        "--x264-preset=slow",
        "--color-space=bt709",
        f"--crf={crf}",
        "--concurrency=4",
        f"--public-dir={public}",
        f"--scale={width // 1920}",
        "--muted",
        "--overwrite",
    ]
    if hd:
        command.append("--is-production=false")
    with picture.with_suffix(".log").open("w") as log:
        subprocess.run(command, stdout=log, stderr=subprocess.STDOUT, check=True)
    # The Studio composition plays the complete WAV at frame zero. Keep its
    # PCM samples intact until the mastering pass encodes the delivery AAC.
    subprocess.run(
        [
            "ffmpeg",
            "-v",
            "error",
            "-y",
            "-i",
            picture,
            "-i",
            score,
            "-map",
            "0:v",
            "-map",
            "1:a",
            "-c",
            "copy",
            mix,
        ],
        check=True,
    )
    subprocess.run([sys.executable, "../../../../shared/motion/scripts/master.py", mix, master], check=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("profile", choices=("preview", "uhd"))
    parser.add_argument("--film", action="store_true", help="Include the customizer and return flight")
    args = parser.parse_args()
    os.chdir(cut)
    export(args.profile, args.film)
