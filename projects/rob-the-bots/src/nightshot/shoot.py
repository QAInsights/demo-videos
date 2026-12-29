"""Make a resumable set of camera negatives and full-size PNG takes for Remotion."""

import argparse
import json
import shutil
import subprocess
import sys
from pathlib import Path
from time import monotonic

from composite import develop_one
from PIL import Image

here = Path(__file__).resolve().parent
cut = here.parent / "premiere"
edit = json.loads((here / "timing.json").read_text())
step = edit["fps"] // edit["sourceFps"]
assert step * edit["sourceFps"] == edit["fps"]
shots = {
    "street": (0, edit["climbAt"]),
    "stack": (edit["climbAt"], edit["crownAt"]),
    "roof": (edit["crownAt"], edit["length"]),
    "vertigo": (edit["length"], edit["picker"]),
    "lift": (edit["lift"], edit["dive"]),
    "dive": (edit["dive"], edit["home"]),
    "parade": (edit["home"], edit["home"] + edit["fps"]),
    "home": (edit["home"], edit["end"]),
}


def take(shot, profile, frames, dest, width, samples):
    start, end = shots[shot]
    names = [f"{shot}-{f:03d}" for f in range(start, end, step)]
    t = monotonic()
    log = here / "temp" / f"{shot}-{profile}.log"
    args = [
        sys.executable,
        "sequence.py",
        shot,
        "--width",
        str(width),
        "--spp",
        str(samples),
        "--out",
        str(frames),
        "--step",
        str(step),
        "--shutter",
        ".46" if shot == "dive" else ".72",
    ]
    if profile == "uhd":
        args.append("--save")
    print(shot, len(names), "poses", width, "px", samples, "samples", flush=True)
    with log.open("w") as out:
        subprocess.run(args, check=True, stdout=out, stderr=subprocess.STDOUT)
    print(shot, "photography complete in", round(monotonic() - t), "s", flush=True)
    if shot == "parade":
        # This layer is composited beneath the hero pass in linear light.
        return
    for name in names:
        target = dest / (name + ".png")
        if not target.exists():
            develop_one(frames / (name + ".exr"), target)
        with Image.open(target) as photo:
            assert photo.size == (width, width * 9 // 16), name
            assert photo.mode == "RGB", name
            photo.verify()
    print(shot, "verified", len(names), "PNG images in", round(monotonic() - t), "s", flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("profile", choices=["preview", "uhd"])
    parser.add_argument("shots", nargs="*")
    args = parser.parse_args()
    preview = args.profile == "preview"
    (here / "temp").mkdir(exist_ok=True)
    frames = here / "frames" / args.profile
    dest = cut / ("public" if preview else "uhd") / "takes"
    dest.mkdir(parents=True, exist_ok=True)
    if not preview:
        shutil.copytree(
            cut / "public", dest.parent, dirs_exist_ok=True, ignore=shutil.ignore_patterns("takes")
        )
    requested = set(args.shots or shots)
    unknown = requested.difference(shots)
    if unknown:
        parser.error("Unknown shots: " + ", ".join(sorted(unknown)))
    if "home" in requested:
        requested.add("parade")
    for shot in shots:
        if shot not in requested:
            continue
        samples = (8 if shot in ("street", "parade") else 12) if preview else 20
        take(shot, args.profile, frames, dest, 1920 if preview else 3840, samples)
