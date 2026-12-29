"""Photographic backgrounds at infinity, registered to the Blender dolly."""

from math import atan2, hypot

from blocking import (
    crown_camera,
    edit,
    flyby_camera,
    landing,
    lift_camera,
    pulse,
    ramp,
    stack_camera,
)
from develop import disk, frame, linearize, np, plate, vec


def bearing(camera):
    location, target, focal = camera
    x, y, z = (b - a for a, b in zip(location, target))
    return atan2(x, y) * focal / 36, atan2(z, hypot(x, y)) * focal / 36


def skyline(w, h, f):
    # Match the red aviation light from the street plate on the full-size spire.
    returning = f >= edit["dive"]
    yaw, pitch = bearing(flyby_camera(f) if returning else stack_camera(f))
    span = 3420
    left = 151 + (yaw - 0.074) * span
    top = 146 - (pitch - 0.068) * span
    x = left + np.arange(w, dtype=np.float32) * (span / w)
    y = top + np.arange(h, dtype=np.float32) * (span / w)
    scene = linearize(frame(plate("empire7.jpg"), w, h, left, top, span, span * h / w))
    scene *= vec(0.177, 0.149, 0.142)
    dx, dy = x[None, :] - 2742, y[:, None] - 410
    # Darken a single airplane light in the source sky.
    scene *= (1.0 - np.exp(-((dx - 740) ** 2 + (dy + 16) ** 2) / 2400))[:, :, None]
    haze = np.exp(-(((y - 1518) / 797) ** 2))
    scene += haze[:, None, None] * vec(0.020, 0.009, 0.0037) + vec(0.005, 0.0025, 0.0015)
    dist = dx**2 + dy**2
    if returning:
        scene += np.exp(-dist / 96)[:, :, None] * vec(2.12, 3.28, 0.19)
        scene += np.exp(-dist / 3360)[:, :, None] * vec(0.052, 0.087, 0.005)
    else:
        scene += np.exp(-dist / 96)[:, :, None] * vec(0.034, 0.042, 3.28)
        scene += np.exp(-dist / 3360)[:, :, None] * vec(0.003, 0.004, 0.075)
    return disk(scene, w / 714, 1.38)


def river(w, h, f):
    yaw, pitch = bearing(lift_camera(f) if f >= edit["lift"] else crown_camera(f))
    span = 5050
    left = 184 + (yaw + 0.099) * span
    top = 695 - pitch * span
    y = top + np.arange(h, dtype=np.float32) * (span / w)
    scene = linearize(frame(plate("down3.jpg"), w, h, left, top, span, span * h / w))
    scene *= vec(0.081, 0.060, 0.051)
    # Cool skyline fill on the same axis as the blue rim on the model.
    haze = np.exp(-(((y - 2106) / 620) ** 2))
    scene += haze[:, None, None] * vec(0.022, 0.010, 0.004) + vec(0.008, 0.0038, 0.0026)
    return disk(scene, w / 358, 1.39)


def lens_glow(linear, w, h, f):
    # Project the luminous face of the lens onto the sensor.
    camera, target, focal = lift_camera(f) if f >= edit["lift"] else crown_camera(f)
    forward = np.subtract(target, camera)
    forward /= np.linalg.norm(forward)
    right = np.cross(forward, [0, 0, 1])
    right /= np.linalg.norm(right)
    up = np.cross(right, forward)
    direction = np.subtract((0, 0, -0.338), camera)
    scale = focal / 36 / np.dot(forward, direction)
    dx = np.arange(w, dtype=np.float32) / w - 0.5 - scale * np.dot(right, direction)
    dy = (np.arange(h, dtype=np.float32) - h / 2) / w + scale * np.dot(up, direction)
    x2, y2 = dx[None, :] ** 2, dy[:, None] ** 2
    ignite = ramp(f, landing, landing + 5)
    burst = pulse(f, landing, landing + 17)
    color = vec(0.007, 0.025, 0.85) * (1.0 - ignite) + vec(0.69, 1.0, 0.084) * ignite
    glow = np.exp(-x2 / 0.0057 - y2 / 0.0028) * (0.078 + burst * 0.18)
    glow += np.exp(-x2 / 0.083 - y2 / 0.000016) * (0.014 + burst * 0.11)
    linear += glow[:, :, None] * color


def background(w, h, f, shot):
    if shot == "vertigo":
        progress = ramp(f, edit["length"] - 32, edit["picker"] - 3)
        push = ramp(f, edit["picker"] - 35, edit["picker"])
        span = 2620 - 276 * progress - 310 * push
        x = 1450 - 230 * progress - span / 2
        y = 3150 - 285 * progress - span * h / w / 2
        street = linearize(frame(plate("town3.jpg"), w, h, x, y, span, span * h / w))
        street *= vec(0.19, 0.16, 0.153)
        return disk(street + vec(0.008, 0.0037, 0.0022), w / 291, 1.32)
    return skyline(w, h, f) if shot in ("stack", "dive") else river(w, h, f)
