"""Prepare the photographic plates, visor dot matrix and a cracked traffic paint mask."""

import math
from pathlib import Path

import cv2 as cv
import numpy as np

cv.setNumThreads(5)


def street():
    im = cv.imread("plates/street1.jpg")
    scale = im.shape[1] / 1350
    mask = np.zeros(im.shape[:2], np.uint8)
    # Exclude pedestrians from the crosswalk and nearby storefronts.
    for x1, y1, x2, y2 in [
        (509, 432, 532, 487),
        (510, 481, 551, 492),
        (981, 448, 1029, 512),
        (1095, 449, 1124, 512),
        (455, 441, 464, 463),
        (479, 440, 506, 458),
        (723, 446, 736, 476),
        (1037, 449, 1049, 465),
        (740, 445, 749, 472),
        (660, 441, 670, 460),
    ]:
        cv.rectangle(
            mask, (round(x1 * scale), round(y1 * scale)), (round(x2 * scale), round(y2 * scale)), 255, -1
        )
    im = cv.inpaint(im, mask, 13, cv.INPAINT_TELEA)

    # Replace the closest crosswalk with neighbouring street texture.
    def patch(x1, y1, x2, y2, dx, dy):
        sx, sy, ex, ey = [int(v * scale) for v in (x1, y1, x2, y2)]
        offset_x, offset_y = round(dx * scale), round(dy * scale)
        source = im[sy + offset_y : ey + offset_y, sx + offset_x : ex + offset_x]
        window = im[sy:ey, sx:ex]
        v, u = np.mgrid[: ey - sy, : ex - sx]
        blend = np.minimum(np.minimum(u, ex - sx - u), np.minimum(v, ey - sy - v))
        blend = np.clip(blend / (scale * 4), 0, 1)[:, :, None]
        window[:] = np.round(source * blend + window * (1 - blend))

    patch(977, 444, 1033, 516, -58, 0)
    patch(1091, 441, 1128, 513, 37, 0)
    patch(1033, 444, 1051, 465, 25, 0)
    patch(453, 438, 467, 463, 12, 0)
    patch(479, 438, 508, 460, 69, 0)
    patch(506, 431, 536, 490, 35, 0)
    cv.imwrite("plates/union-square.png", im[800:3400], [cv.IMWRITE_PNG_COMPRESSION, 2])


def skyline():
    im = cv.imread("plates/union-square.png")
    scale = im.shape[1] / 1350
    # Distant tower photographed by George Bakos. Keep city air in front of the facade.
    crop = cv.imread("plates/empire11.jpg")[:3200, 1325:2016].copy()
    crop[1180:1255, 429:565] = 5
    w, h = round(48.6 * scale), round(208 * scale)
    crop = cv.resize(crop, (w, h), interpolation=cv.INTER_AREA).astype("float32")
    y0, x0 = round(248 * scale) - 800, round(595 * scale - w / 2)
    bg = im[y0 : y0 + h, x0 : x0 + w]
    v, u = np.mgrid[:h, :w]
    level = 248 + 208 * v / h
    width = np.interp(
        level, [248, 307, 337, 341, 346, 350, 362, 375, 388, 431], [1.6, 2, 6, 10, 12, 17, 19, 20, 21, 21]
    )
    opacity = np.clip((width + 1 - abs((u - w / 2) / scale)) / 1.65, 0, 1)
    opacity *= np.clip((414 - level) / 40, 0, 1)
    opacity = np.clip(
        opacity + np.clip((crop.mean(2) - 20) * 0.03, 0, 1) * np.clip((401 - level) / 39, 0, 1), 0, 1
    )
    color = crop * np.float32([0.91, 0.912, 0.946]) + bg * 0.71
    bg[:] = np.clip(bg * (1 - opacity[:, :, None]) + color * opacity[:, :, None], 0, 255)
    cv.circle(im, (int(595 * scale), int(261 * scale) - 800), int(1.5 * scale), (50, 77, 255), -1, cv.LINE_AA)
    cv.imwrite("plates/broadway.png", im, [cv.IMWRITE_PNG_COMPRESSION, 2])


def led():
    # Light from individual phosphor cells falls off at the rim of the glass.
    y, x = np.mgrid[-256:256, -256:256] / 256
    for form in ("square", "dot", "smile", "tall", "bar"):
        if form == "square":
            level = (abs(x / 0.846) ** 3.8 + abs(y / 0.852) ** 3.8) ** (1 / 3.8)
        elif form == "dot":
            level = np.hypot(x, y) / 0.725
        elif form == "tall":
            level = ((x / 0.535) ** 4 + (y / 0.788) ** 4) ** 0.25
        elif form == "smile":
            level = np.hypot(np.maximum(0, abs(x) - 0.566), y - 0.10 + 0.53 * np.cos(2.48 * x)) / 0.211
        else:
            level = ((x / 0.866) ** 6 + (y / 0.316) ** 6) ** (1 / 6)
        matrix = np.exp(-0.49 * (abs(np.sin(x * np.pi * 10)) ** 8 + abs(np.sin(y * np.pi * 11)) ** 8))
        weight = 1 - np.clip((level - 0.78) * 0.83, 0, 0.95)
        core = np.clip((1.046 - level) * 10.0, 0, 1) * matrix * weight
        halo = np.clip(np.exp(-np.maximum(0, level - 1) * 9) * 0.123, 0, 1)
        color = np.stack([0.93 * core + 0.48 * halo, 0.79 * core + 0.26 * halo, 0.44 * core**1.85], axis=-1)
        cv.imwrite("plates/eye-" + form + ".png", (np.clip(color, 0, 1) * 65535).astype(np.uint16))


def road():
    img = cv.imread("plates/diff.jpg").mean(2) / 255
    rng = np.random.default_rng(3120662)

    def field(n):
        x = rng.normal(size=(n, n)).astype(np.float32)
        return cv.resize(x, (img.shape[1], img.shape[0]), interpolation=cv.INTER_CUBIC)

    f = (
        field(37) * 0.23
        + field(133) * 0.38
        + field(390) * 0.42
        + field(1016) * 0.38
        + field(2048) * 0.22
        + field(9) * 0.15
    )
    strength = np.clip((f + 1.12 + 3.05 * (img - 0.3)) * 3, 0, 1) * np.clip(
        0.73 + 0.21 * f + 0.28 * img, 0, 1
    )
    cv.imwrite("plates/cracked.png", (strength * 255).astype("uint8"))


def belt():
    """Tile a two-step length of the original asphalt in the direction of travel."""
    for file in ("diff.jpg", "rough.jpg", "nor_gl.jpg", "cracked.png"):
        img = cv.imread("plates/" + file)
        height = round(img.shape[0] * 0.822 / 3.65)
        y = img.shape[0] // 3
        edge = height // 5
        tile = img[y : y + height].copy()
        weight = (0.5 - 0.5 * np.cos(np.linspace(0, math.pi, edge)))[:, None, None]
        tile[:edge] = img[y + height : y + height + edge] * (1 - weight) + tile[:edge] * weight
        cv.imwrite("plates/belt-" + Path(file).stem + ".png", tile)


def sky():
    hdr = cv.imread("plates/night.hdr", cv.IMREAD_UNCHANGED)
    # Retain the city in specular reflections. Separate lights cast the direct shadows.
    power = np.maximum(hdr.max(axis=2), 0.001)
    ratio = 45 * np.tanh(power / 45) / power
    hdr *= ratio[:, :, None]
    hdr[:, :, 0] *= 1.12
    hdr[:, :, 2] *= 0.86
    cv.imwrite("plates/reflection.hdr", hdr)


if __name__ == "__main__":
    led()
    sky()
    street()
    skyline()
    road()
    belt()
