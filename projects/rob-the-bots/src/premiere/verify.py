"""Decode the exported film, check the contact frames and compare both channels with the score."""

import argparse
import json
import subprocess as sp
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy.io import wavfile
from scipy.signal import correlate

options = argparse.ArgumentParser()
options.add_argument("video")
options.add_argument("width", type=int, choices=(1920, 3840))
options.add_argument(
    "--film", action="store_true", help="Verify the entire cut, including the editor and flight"
)
opts = options.parse_args()
video = opts.video
edit = json.loads(Path("../nightshot/timing.json").read_text())
fps = edit["fps"]
frame_count = edit["end" if opts.film else "length"]
duration = frame_count / fps
width = opts.width
streams = json.loads(sp.check_output(["ffprobe", "-v", "error", "-show_streams", "-of", "json", video]))[
    "streams"
]
v, a = streams
assert (v["codec_name"], v["width"], v["height"], int(v["nb_frames"]), v["r_frame_rate"]) == (
    "h264",
    width,
    width * 9 // 16,
    frame_count,
    f"{fps}/1",
)
assert v["avg_frame_rate"] == v["r_frame_rate"]
assert (v["color_space"], v["pix_fmt"]) == ("bt709", "yuv420p")
assert (int(a["channels"]), int(a["sample_rate"]), a["codec_name"]) == (2, 48000, "aac")
assert max(abs(float(st["duration"]) - duration) for st in streams) < 0.001
assert max(abs(float(st["start_time"])) for st in streams) < 0.001
print(
    Path(video).name,
    Path(video).stat().st_size,
    v["color_space"],
    v["pix_fmt"],
    v["duration"],
    a["duration"],
    a["sample_rate"],
)
sr, s = wavfile.read("public/film.wav" if opts.film else "public/score.wav")
args = ["ffmpeg", "-v", "error", "-xerror", "-i", video]
decoded = np.frombuffer(sp.check_output(args + ["-vn", "-f", "f32le", "-"]), dtype=np.float32).reshape(
    (-1, 2)
)[: len(s)]
correlation = []
positions = []
timings = [k / 24 for k in (6, 23, 39, 52, 65, 77, 83)]
timings.extend(
    edit[k] / fps
    for k in (
        "climbAt",
        "firstPlant",
        "firstLaunch",
        "secondPlant",
        "secondLaunch",
        "crownAt",
        "land",
        "brand",
    )
)
timings.extend([7.38, 8.45, 9.05])
if opts.film:
    timings.extend(
        edit[key] / fps
        for key in (
            "length",
            "question",
            "picker",
            "pick",
            "style",
            "violet",
            "wink",
            "parts",
            "full",
            "hover",
            "formats",
            "download",
            "lift",
            "wonder",
            "dive",
            "home",
            "tagline",
            "site",
        )
    )
    timings.extend([10.38, 12.64, 13.47, 28.52, 31.66, 35.31])
assert len(s) == round(sr * duration) and len(decoded) == len(s)
for c in range(2):
    for t in timings:
        x = int(sr * t)
        source = s[x - 3600 : x + 4800, c].astype(float)
        track = decoded[x - 3600 - 2400 : x + 4800 + 2400, c].astype(float)
        loc = np.argmax(correlate(track, source, mode="valid", method="fft"))
        positions.append(loc - 2400)
        correlation.append(np.corrcoef(track[loc : loc + len(source)], source)[0, 1])
print(
    len(positions),
    "channels x cues. Peak offset",
    max(abs(np.array(positions))),
    "samples, min correlation",
    round(min(correlation), 4),
)
print("Mono peak", max(abs(decoded.mean(axis=1))), "stereo correlation", np.corrcoef(decoded.T)[1, 0])
assert min(correlation) > 0.9 and max(abs(np.array(positions))) < 200
check = [
    0,
    55,
    138,
    199,
    210,
    224,
    225,
    243,
    267,
    285,
    307,
    323,
    351,
    374,
    375,
    392,
    405,
    415,
    421,
    431,
    440,
    450,
    474,
    599,
]
if opts.film:
    check.extend(
        [
            600,
            626,
            672,
            724,
            796,
            823,
            835,
            840,
            895,
            968,
            969,
            990,
            1024,
            1099,
            1104,
            1129,
            1235,
            1236,
            1265,
            1326,
            1355,
            1356,
            1400,
            1469,
            1470,
            1504,
            1600,
            1679,
            1680,
            1705,
            1728,
            1739,
            1740,
            1776,
            1820,
            1838,
            1842,
            1861,
            1880,
            1915,
            1920,
            1938,
            1956,
            1980,
            2004,
            2034,
            2100,
            2159,
        ]
    )
sheet = Image.new("RGB", (4 * 448, (len(check) + 3) // 4 * 252))
frames = []
with sp.Popen(
    args + ["-an", "-vf", "scale=448:252:flags=fast_bilinear", "-pix_fmt", "rgb24", "-f", "rawvideo", "-"],
    stdout=sp.PIPE,
) as out:
    while True:
        data = out.stdout.read(448 * 252 * 3)
        if not data:
            break
        assert len(data) == 448 * 252 * 3
        n = len(frames)
        if n in check:
            num = check.index(n)
            frame = Image.frombytes("RGB", (448, 252), data)
            ImageDraw.Draw(frame).text((7, 5), str(n), "white", stroke_width=1, stroke_fill="black")
            sheet.paste(frame, (num % 4 * 448, num // 4 * 252))
        frames.append(np.frombuffer(data, np.uint8).reshape(252, 448, 3)[::5, ::5, :].astype(float))
    assert out.wait() == 0
print("Full frame count", len(frames))
checks = Path(__file__).resolve().parents[2] / "out" / "work"
checks.mkdir(exist_ok=True, parents=True)
sheet.save(checks / f"{Path(video).stem}-sheet.png")
f = np.array(frames)
lum = f.mean(axis=(1, 2, 3))
dif = np.abs(np.diff(f, axis=0)).mean(axis=(1, 2, 3))
print("Average brightness range", lum.min(), lum.max(), "highest motion", np.argsort(dif)[-5:] + 1)
assert len(frames) == frame_count and min(lum) > 10 and max(lum) < 150
boundaries = ["climbAt", "crownAt", "land", "length"]
if opts.film:
    boundaries.extend(["picker", "style", "parts", "formats", "lift", "dive", "home", "end"])
start = 0
for name in boundaries:
    end = edit[name]
    moving = np.count_nonzero(dif[start : end - 1] > 0.04)
    print("Frames", start, "to", end - 1, "with movement:", moving)
    assert moving > (end - start) * 0.28, (start, end, moving)
    start = end
print("Verified both picture and audio")
