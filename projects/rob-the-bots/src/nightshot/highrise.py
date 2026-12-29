"""Matched action for the two roof jumps and the final landing."""

from math import pi, sin

from blocking import (
    crown_camera,
    first,
    first_lift,
    landing,
    pulse,
    ramp,
    recoil,
    second,
    second_lift,
    stack_camera,
)
from machining import box, follow, rod
from mathutils import Vector
from photography import CAST, blink
from rooftop import Beacon, terrace
from telly import Bot


def character(i):
    name, style, color, eye, *_, brightness = CAST[i]
    return Bot(name, style, color, eye, i == 0, True, brightness)


def track(scene, camera, eyes, aperture):
    location, target, focal = camera
    follow(scene.camera, location, target)
    lens = scene.camera.data
    lens.lens = focal
    lens.dof.aperture_fstop = aperture
    lens.dof.focus_distance = (Vector(eyes) - Vector(location)).length


def springboard(bot):
    # Flat replaceable elastomer caps protect the two faceted head profiles.
    z = 0.357 if bot.style == "block" else 0.393
    y = -0.027
    if bot.style == "hex":
        for side in (-1, 1):
            for depth in (-0.136, 0.136):
                rod(
                    bot.head,
                    bot.m.slate,
                    (side * 0.178, depth, z - 0.092),
                    (side * 0.293, depth, z - 0.008),
                    0.025,
                )
    box(bot.head, bot.m.slate, (0, y, z + 0.001), (0.765, 0.535, 0.028), 0.011, 0.007)
    box(bot.head, bot.m.rubber, (0, y, z + 0.026), (0.754, 0.546, 0.024), 0.01, 0.006)
    return 1.325 + z + 0.038


def support(bot, f, at, lift, x, base, size, height, yaw, weight):
    strain = recoil(f, at) + 0.94 * pulse(f, lift - 18, lift)
    compression = -0.098 * weight * strain + 0.028 * weight * pulse(f, lift - 3, lift + 6)
    arms = {}
    for s in (-1, 1):
        applaud = ramp(f, lift - 6, lift + 10)
        spread = 0.39 + 0.19 * strain + 0.19 * s + 1.47 * applaud
        arms[s] = (0.12 + 0.13 * sin(0.22 * f + s), spread, 0.54 + 0.18 * s)
    eyes = blink(f / 2.5, [(at + 4) / 2.5, (lift + 26) / 2.5])
    feet = {s: (s * 0.02, -compression, 0) for s in (-1, 1)}
    bot.pose(
        (x, 0, base + compression * size),
        feet,
        arms=arms,
        scale=size,
        yaw=yaw,
        blink=eyes,
        gaze=0.018 * (2 * ramp(f, at - 7, lift + 8) - 1),
    )
    return base + (height + compression) * size


def hop_pose(bot, f, position, airborne, bend, impact, rotate, gaze, blink_at, salute=0):
    x, y, z = position
    bob = -0.115 * bend - 0.123 * impact
    arms, feet = {}, {}
    for s in (-1, 1):
        # Raise the forward knee and trail the opposite foot. Both solve
        # back to the same surface before the hip compresses.
        pitch = (0.54 if s < 0 else -0.21) * airborne
        sy = (-0.086 if s > 0 else 0.108) * airborne + 0.028 * s
        sz = (0.175 if s > 0 else 0.075) * airborne - bob
        feet[s] = (sy, sz, pitch)
        spread = 0.24 + 0.28 * bend + 0.54 * impact + (1.38 + 0.42 * s) * airborne
        swing = -0.089 - 0.86 * bend + 0.32 * impact + (0.17 + 0.58 * s) * airborne
        spread += salute * (1.49 if s < 0 else 0.51)
        arms[s] = (swing, spread, 0.49 - 0.23 * airborne + 0.24 * salute)
    windup = 0.29 * bend + 0.25 * impact
    look = ramp(f, second - 1, second_lift) * (1 - ramp(f, 378, 406))
    head = (
        -0.086 + 0.038 * impact - 0.179 * look - 0.045 * airborne,
        -0.055 * impact + 0.063 * sin(0.096 * f) * airborne,
        gaze * 5.1,
    )
    body = (0.047 + windup - 0.087 * airborne, 0.036 * airborne - 0.066 * impact, -0.04 + 0.04 * impact)
    whip = 0.16 * airborne + 0.235 * impact - 0.114 * bend
    bot.pose(
        (x, y, z + bob),
        feet,
        body,
        head,
        arms,
        lean=whip,
        yaw=rotate,
        blink=blink(f / 2.5, [frame / 2.5 for frame in blink_at]),
        gaze=gaze,
        roll=0.14 * airborne,
    )


class Stack:
    def __init__(self, scene):
        self.scene = scene
        terrace()
        self.bots = [character(i) for i in (0, 6, 2, 1)]
        self.heights = [springboard(b) for b in self.bots[1:]]

    def pose(self, f):
        hero, red, blue, green = self.bots
        left, right = -2.87, -0.41
        first_z = support(red, f, first, first_lift, left, 0, 0.94, self.heights[0], 0.125, 1.0)
        base = support(blue, f, second, second_lift, right, 0, 0.969, self.heights[1], -0.156, 0.67)
        second_z = support(green, f, second, second_lift, right, base, 0.88, self.heights[2], 0.19, 0.91)
        # Telly arrives from off the left cornice, clears two heads, then
        # crosses the skyline. Each arc is ballistic up to the cut.
        if f < first:
            u = (f - first + 36) / 36
            x = left - 4.7 * (1 - u)
            z = first_z + 1.52 * 4 * u * (1 - u)
            air = sin(pi * u) ** 1.7
        elif f < first_lift:
            x, z, air = left, first_z, 0.0
        elif f < second:
            u = (f - first_lift) / (second - first_lift)
            x = left + (right - left) * u
            z = first_z * (1 - u) + second_z * u + 1.32 * 4 * u * (1 - u)
            air = sin(pi * u) ** 1.44
        elif f < second_lift:
            x, z, air = right, second_z, 0.0
        else:
            u = (f - second_lift) / (landing - second_lift)
            x = right + 8.4 * u
            z = second_z + 2.86 * 4 * u * (1 - u)
            air = sin(pi * u) ** 1.19
        bend = pulse(f, first_lift - 18, first_lift) + pulse(f, second_lift - 16, second_lift)
        impact = recoil(f, first) + recoil(f, second)
        yaw = 0.36 + 0.26 * air + 0.24 * ramp(f, second_lift, second_lift + 10)
        hop_pose(hero, f, (x, -0.019, z), air, bend, impact, yaw, 0.022, [first + 4, second + 3])
        track(self.scene, stack_camera(f), (x, -0.225, z + 1.26), 2.95)


class Crown:
    def __init__(self, scene):
        self.scene = scene
        self.lamp = Beacon()
        self.controls = self.lamp.controls
        self.bots = [character(0)]

    def pose(self, f):
        bot = self.bots[0]
        self.lamp.animate(f)
        if f < landing:
            u = (f - second_lift) / (landing - second_lift)
            x = -8.4 * (1 - u)
            z = 1.40 * 4 * u * (1 - u)
            air = sin(pi * u) ** 1.19
        else:
            x, z, air = 0, 0, 0
        impact = recoil(f, landing)
        celebrate = ramp(f, landing + 6, landing + 29) * (1 - ramp(f, 513, 552))
        point = ramp(f, 430, 459) * (1 - ramp(f, 495, 532))
        glance = ramp(f, 568, 600)
        yaw = 0.47 - 0.77 * ramp(f, 381, 415)
        gaze = 0.017 * air - 0.036 * point + 0.007 * glance
        hop_pose(bot, f, (x, 0, z), air, 0, impact, yaw, gaze, [406, 420, 503, 570], celebrate)
        bot.torso.rotation_euler.z -= 0.089 * point
        bot.torso.rotation_euler.x += 0.14 * glance
        bot.head.rotation_euler.y += 0.068 * point - 0.091 * pulse(f, 534, 565)
        bot.head.rotation_euler.x += 0.132 * pulse(f, 522, 547) + 0.20 * glance
        bot.head.rotation_euler.z -= 0.17 * point
        bot.arms[-1][0].rotation_euler.y += 0.12 * celebrate * sin(0.2 * (f - 443))
        track(self.scene, crown_camera(f), (x, -0.291, z + 1.25), 2.45)
