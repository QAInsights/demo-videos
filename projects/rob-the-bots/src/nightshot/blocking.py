"""Camera tracks and Telly's route. Frame numbers refer to the final edit."""

import json
from math import exp, pi, sin
from pathlib import Path

edit = json.loads(Path(__file__).with_name("timing.json").read_text())
first = edit["firstPlant"]
first_lift = edit["firstLaunch"]
second = edit["secondPlant"]
second_lift = edit["secondLaunch"]
landing = edit["land"]


def ramp(f, start, end):
    u = max(0, min(1, (f - start) / (end - start)))
    return u * u * (3 - 2 * u)


def pulse(f, start, end):
    u = max(0, min(1, (f - start) / (end - start)))
    return sin(u * pi) ** 2


def recoil(f, at):
    t = max(0.0, f - at)
    return 1.76 * sin(t * 0.277) * exp(-t / 8.0)


def stack_camera(f):
    u = (f - edit["climbAt"]) / (edit["crownAt"] - edit["climbAt"])
    rise = ramp(f, first_lift - 10, second - 11)
    launch = ramp(f, second_lift - 7, 380)
    target = (-0.23 + 0.68 * u + 1.18 * launch, 0, 2.46 + 1.01 * rise + 2.30 * launch)
    camera = (-1.06 + 1.58 * u, -13.61 - 1.16 * u, 1.70 + 0.88 * rise + 1.41 * launch)
    return camera, target, 43.8


def crown_camera(f):
    t = (f - edit["crownAt"]) / (edit["length"] - edit["crownAt"])
    arrive = ramp(f, 383, 436)
    glide = ramp(f, 378, 609)
    settle = recoil(f, landing)
    target = (-2.24 + 0.45 * arrive + 0.17 * glide, 0, 1.84 - 0.91 * arrive - 0.019 * settle)
    camera = (-1.43 - 1.96 * t, -11.37 + 1.79 * arrive + 1.38 * glide, 1.06 - 0.42 * arrive + 0.09 * glide)
    return camera, target, 50.5


def lift_camera(frame):
    f = frame - edit["lift"]
    follow = ramp(f, 68, 109)
    y = -7.10 - 0.005 * f
    camera = (-1.78 + 0.013 * f, y, 1.58 - 0.005 * f)
    target = (
        -0.69 + 0.06 * sin(f * 0.037) - 0.96 * follow,
        0,
        1.025 + 0.115 * ramp(f, 0, 37) + 0.28 * follow,
    )
    return camera, target, 49.8


def flyby_camera(frame):
    f = frame - edit["dive"]
    pan = ramp(f, 11, 79)
    dip = ramp(f, 1, 54)
    camera = (0.32 - 0.91 * pan, -13.50 + 0.79 * pan, 1.59 + 0.14 * dip)
    target = (0.99 - 0.96 * pan, 0, 3.53 - 1.12 * dip + 0.41 * pan)
    return camera, target, 44.1


def flyby_position(frame):
    t = (frame - edit["dive"]) / (edit["home"] - edit["dive"])
    # A descending turn in front of the stack, accelerating past the camera.
    x = 5.25 - 7.29 * t - 1.88 * t * t
    y = -1.31 - 7.92 * t * t
    z = 4.55 - 3.73 * sin(2.18 * t)
    return x, y, z


def finale_camera():
    return (-0.32, -7.56, 1.68), (0, 0, 1.84), 37.35


def home_position(frame):
    f = frame - edit["home"]
    descend = 1 - ramp(f, -18, 39)
    x = 1.61 * descend + 0.104 * sin(f * 0.046) - 0.23 * pulse(f, 20, 78)
    y = 0.66 * descend - 0.14 - 0.05 * sin(f * 0.056)
    z = 0.056 + 2.38 * descend - 0.09 * recoil(f, 39) + 0.041 * sin((f - 5) * pi / 15)
    return x, y, z
