"""Develop an animation take into lossless RGB frames on the edit clock."""

import argparse
import json
from pathlib import Path

from develop import cv, film, np, street, vec

edit = json.loads(Path("timing.json").read_text())


def reunion(path, w, h, f):
    """Lay Telly's moving shadow and reflected thruster light on the marching pass."""
    from blocking import finale_camera, home_position

    t = f - edit["home"]
    take = path.with_name(f"parade-{edit['home'] + t % edit['fps']}.exr")
    crowd = cv.imread(str(take), cv.IMREAD_UNCHANGED)
    if crowd is None:
        raise ValueError(f"Missing march plate {take}")
    if crowd.shape[:2] != (h, w):
        crowd = cv.resize(crowd, (w, h), interpolation=cv.INTER_AREA)
    plate = street(w, h, t * 24 / edit["fps"], finale=True)
    scene = crowd[:, :, :3] * 0.146 + plate * (1.0 - crowd[:, :, 3:4])

    cam, target, lens = finale_camera()
    look = np.subtract(target, cam)
    look /= np.linalg.norm(look)
    right = np.cross(look, [0.0, 0.0, 1.0])
    right /= np.linalg.norm(right)
    up = np.cross(right, look)
    x, y, z = home_position(f)
    pt = np.subtract([x, y, 0.0], cam)
    pixels = w * lens / 36 / np.dot(pt, look)
    u = w / 2 + np.dot(pt, right) * pixels
    v = h / 2 - np.dot(pt, up) * pixels
    area = scene[max(0, int(v - 0.34 * pixels)) : int(v + 0.34 * pixels), :, :]
    dx = (np.arange(w, dtype=np.float32) - u) / pixels
    dy = (np.arange(len(area), dtype=np.float32) + int(v - 0.34 * pixels) - v) / (pixels * 0.225)
    dist = dy[:, None] ** 2 + dx[None, :] ** 2
    altitude = max(0, z)
    area *= 1.0 - (0.72 / (1 + 2 * altitude)) * np.exp(-dist[:, :, None] / 0.33)
    pulse = 1.0 + 0.23 * np.sin(t * np.pi / 15)
    # Preserve the asperities of the photographed asphalt in the reflected light.
    roughness = np.clip(1.7 + np.log(np.maximum(area[:, :, 0], 1.0e-5)) * 0.22, 0.48, 1.35)
    spot = np.exp(-dist / (0.053 + 0.08 * altitude))
    halo = np.exp(-dist / 0.25)
    glow = roughness * pulse * (spot + 0.18 * halo) / (1.0 + 4 * altitude) ** 2
    area += glow[:, :, None] * vec(0.19, 0.085, 0.009)
    return scene


def develop_one(p, dest, width=None):
    shot, number = p.stem.split("-")
    f = int(number)
    fg = cv.imread(str(p), cv.IMREAD_UNCHANGED)
    if fg is None or fg.ndim != 3 or fg.shape[2] != 4:
        raise ValueError(f"Invalid scene-linear frame {p}")
    h, w = fg.shape[:2]
    if width and width != w:
        fg = cv.resize(fg, (width, round(width * 9 / 16)), interpolation=cv.INTER_AREA)
        h, w = fg.shape[:2]
    if shot == "street":
        bg = street(w, h, f * 24 / edit["fps"])
    elif shot == "home":
        bg = reunion(p, w, h, f)
    else:
        from panorama import background

        bg = background(w, h, f, shot)
    linear = fg[:, :, :3] * 0.146 + bg * (1 - fg[:, :, 3:4])
    if shot in ("roof", "lift"):
        from panorama import lens_glow

        lens_glow(linear, w, h, f)
    result = film(linear, w, h, f)
    tmp = dest.with_suffix(".part.png")
    if not cv.imwrite(str(tmp), result, [cv.IMWRITE_PNG_COMPRESSION, 2]):
        raise ValueError(f"Could not save {tmp}")
    tmp.replace(dest)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("files", type=Path, nargs="+")
    parser.add_argument("--width", type=int)
    parser.add_argument("--out", type=Path)
    parser.add_argument("--replace", action="store_true")
    args = parser.parse_args()
    if args.out:
        args.out.mkdir(exist_ok=True, parents=True)
    for path in args.files:
        dest = (args.out or path.parent) / (path.stem + ".png")
        if args.replace or not dest.exists():
            develop_one(path, dest, args.width)
            print("developed", dest.name, flush=True)
