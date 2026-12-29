"""Optical finishing in linear light, including real Manhattan photographic backgrounds."""

import os

os.environ["OPENCV_IO_ENABLE_OPENEXR"] = "1"
from functools import lru_cache
from math import cos, pi

import cv2 as cv
import numpy as np

cv.setNumThreads(6)


def smooth(u):
    v = max(0, min(1, u))
    return v * v * (3 - 2 * v)


def disk(im, radius, stretch=1.32):
    rx = radius
    ry = radius * stretch
    px, py = int(rx + 2), int(ry + 2)
    y, x = np.mgrid[-py : py + 1, -px : px + 1]
    d = np.hypot(x / rx, y / ry)
    kernel = np.clip((1.04 - d) * radius, 0, 1) * (1.0 + 0.26 * d * d)
    kernel /= kernel.sum()
    return cv.filter2D(im, -1, kernel.astype("float32"))


def blur(im, sigma):
    if sigma < 0.4:
        return im
    n = max(1, round(sigma / 3))
    if n == 1:
        return cv.GaussianBlur(im, (0, 0), sigma)
    h, w = im.shape[:2]
    low = cv.resize(im, (w // n, h // n), interpolation=cv.INTER_AREA)
    return cv.resize(cv.GaussianBlur(low, (0, 0), sigma / n), (w, h))


def vec(*args):
    return np.float32(args)[None, None, :]


def linearize(source):
    x = source.astype(np.float32) / 255.0
    return x**2.35 * (1.0 + 3.2 * x**10)


@lru_cache(6)
def plate(asset):
    return cv.imread("plates/" + asset)


def frame(im, w, h, x, y, width, height):
    m = np.float32([[width / w, 0, x], [0, height / h, y]])
    return cv.warpAffine(
        im, m, (w, h), flags=cv.INTER_LINEAR | cv.WARP_INVERSE_MAP, borderMode=cv.BORDER_REFLECT_101
    )


def street(w, h, f, finale=False):
    photo = plate("broadway.png")
    u = min(1, max(0, f / 94))
    dist = 5.47 + 0.56 * u
    cx = -1.04 + 0.59 * smooth(u)
    ch = 1.68 + 0.026 * cos(pi * u)
    centre = -0.011 - 0.035 * u + 0.22 * min(1, max(0, (f - 83) / 10))
    target = 1.119 + 0.32 * smooth((f - 82) / 9)
    hx = 0.50 - (centre - cx) / dist * 37.35 / 36
    hy = 0.50 - (ch - target) / dist * 37.35 / 36 * 16 / 9
    s = photo.shape[1] / 1350
    vw = (1046 + 47 * u) * s
    vh = vw * 0.638
    if finale:
        # Track with the returning parade. Expose a little more headroom
        # above the intersection for the closing title.
        hx, hy = 0.441, 0.562
        vw = (1120 + 55 * smooth(f / 96)) * s
        vh = vw * 0.638
    x0, y0 = 594 * s - hx * vw, 445 * s - 800 - hy * vh
    if finale:
        photo = cv.warpAffine(
            photo,
            np.float32([[vw / w, 0, x0], [0, vh / h, y0]]),
            (w, h),
            flags=cv.INTER_LINEAR | cv.WARP_INVERSE_MAP,
            borderMode=cv.BORDER_REPLICATE,
        )
    else:
        photo = frame(photo, w, h, x0, y0, vw, vh)
    image = linearize(photo)
    image *= vec(0.145, 0.112, 0.096)
    # Exposure and colour match the distant tower to the street negative.
    x = (x0 + np.arange(w, dtype="float32") * vw / w) / s - 595
    y = (y0 + 800 + np.arange(h, dtype="float32") * vh / h) / s
    spot = np.exp(-((x[None, :] / 25) ** 4 + ((y[:, None] - 319) / 74) ** 8))
    view = np.exp(-0.5 * ((x[None, :] / 96) ** 2 + ((y[:, None] - 339) / 110) ** 2))
    image *= 1.0 + spot[:, :, None] * vec(0.45, 0.66, 1.03)
    image += view[:, :, None] * vec(0.014, 0.006, 0.0022)
    beacon = np.exp(-0.5 * ((x[None, :] / 2.05) ** 2 + ((y[:, None] - 261) / 2.1) ** 2))
    if finale:
        image += beacon[:, :, None] * vec(0.67, 1.2, 0.06)
        image *= np.clip((y[:, None, None] - 137) / 108, 0, 1)
        image += vec(0.006, 0.002, 0.001)
    else:
        image += beacon[:, :, None] * vec(0.006, 0.024, 0.61)
    return disk(image, w / 451, 1.43)


def film(linear, w, h, f, exposure=1.0):
    c = np.maximum(linear, 0) * exposure
    shade = np.exp(-cv.cvtColor(c, cv.COLOR_BGR2GRAY) / 0.123)
    c *= 1.0 + shade[:, :, None] * vec(0.09, 0, -0.053)
    hi = np.maximum(c - 0.48, 0)
    c += blur(hi, 0.0024 * w) * 0.105 + blur(hi, 0.0105 * w) * 0.106 + blur(hi, 0.036 * w) * 0.081
    # Soft shoulder and a very small blue lift in the black point.
    lum = cv.cvtColor(c, cv.COLOR_BGR2GRAY)
    c = c * 0.93 + lum[:, :, None] * 0.07
    c = (c * (2.51 * c + 0.03)) / (c * (2.43 * c + 0.59) + 0.14)
    c = np.clip(c, 0, 1) ** (1 / 2.22)
    x, y = np.linspace(-1.0, 1.0, w, dtype=np.float32), np.linspace(-1.0, 1.0, h, dtype=np.float32)
    r2 = x[None, :] ** 2 + 0.62 * y[:, None] ** 2
    c *= 1.0 - 0.151 * r2[:, :, None]
    c += vec(0.028, 0.017, 0.013) * (1.0 - c) ** 2
    rng = np.random.default_rng(5126 + f)
    grain = rng.standard_normal((h, w), dtype=np.float32)[:, :, None]
    c += grain * 0.004
    return np.clip(c * 255 + 0.5, 0, 255).astype("uint8")
