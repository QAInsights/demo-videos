"""Cinematography, street rig and contact-driven walk."""

from math import cos, pi, radians, sin, sqrt
from pathlib import Path

import bpy
from machining import (
    calc,
    feed,
    finish,
    follow,
    group,
    light,
    load_image,
    make_node,
    mix,
    ramp,
    raw_mesh,
    texture,
)
from telly import Bot

R = radians
FPS = 24


def clamp(v):
    return max(0, min(1, v))


def smooth(x):
    x = clamp(x)
    return x * x * (3 - 2 * x)


def bump(x, start, end):
    return sin(pi * clamp((x - start) / (end - start))) ** 2


def blink(f, frames):
    return 0.06 + 0.94 * min([smooth(abs(f - k) / 1.85) for k in frames] + [1.0])


def setup(width, samples, process, shutter):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    sc.cycles.samples = samples
    sc.cycles.use_denoising = True
    sc.cycles.use_auto_tile = False
    sc.cycles.denoising_input_passes = "RGB_ALBEDO_NORMAL"
    sc.cycles.denoiser = "OPENIMAGEDENOISE"
    sc.cycles.denoising_quality = "HIGH"
    sc.cycles.adaptive_threshold = 0.063 if samples <= 20 else 0.035
    sc.cycles.adaptive_min_samples = max(3, samples // 5)
    sc.cycles.use_adaptive_sampling = samples > 6
    sc.cycles.use_light_tree = True
    sc.cycles.max_bounces = 3
    sc.cycles.diffuse_bounces = 1
    sc.cycles.glossy_bounces = 2
    sc.cycles.transmission_bounces = 1
    sc.cycles.blur_glossy = 0.55
    sc.cycles.sample_clamp_indirect = 4.0
    sc.cycles.seed = 27
    sc.cycles.pixel_filter_type = "BLACKMAN_HARRIS"
    sc.cycles.filter_width = 1.38
    if process == "gpu":
        prefs = bpy.context.preferences.addons["cycles"].preferences
        prefs.compute_device_type = "OPTIX"
        prefs.get_devices()
        for gpu in prefs.devices:
            gpu.use = gpu.type == "OPTIX"
        assert any(d.use for d in prefs.devices)
        sc.cycles.device = "GPU"
    sc.render.resolution_x = width
    sc.render.resolution_y = round(width * 9 / 16)
    sc.render.resolution_percentage = 100
    sc.render.use_persistent_data = True
    sc.render.film_transparent = True
    sc.render.fps = FPS
    sc.render.use_motion_blur = shutter > 0
    sc.render.motion_blur_shutter = shutter
    sc.render.image_settings.file_format = "OPEN_EXR"
    sc.render.image_settings.color_mode = "RGBA"
    sc.render.image_settings.color_depth = "16"
    sc.render.image_settings.exr_codec = "ZIP"
    sc.render.threads_mode = "AUTO"
    sc.world = bpy.data.worlds.new("Fifth Avenue • night")
    sc.world.use_nodes = True
    tree = sc.world.node_tree
    env = make_node(tree, "TexEnvironment")
    env.image = load_image("plates/reflection.hdr")
    mapping = make_node(tree, "Mapping")
    feed(tree, mapping.inputs[0], make_node(tree, "TexCoord").outputs["Generated"])
    mapping.inputs["Rotation"].default_value[2] = R(22)
    feed(tree, env.inputs["Vector"], mapping.outputs[0])
    bg = tree.nodes.get("Background")
    feed(tree, bg.inputs["Color"], env.outputs[0])
    bg.inputs["Strength"].default_value = 0.078
    cam = bpy.data.cameras.new("VistaVision")
    sc.camera = group("Dolly", mesh=cam)
    cam.lens = 44
    cam.sensor_width = 36
    cam.dof.use_dof = True
    cam.dof.aperture_fstop = 2.3
    cam.dof.aperture_blades = 9
    cam.dof.aperture_ratio = 1.49
    return sc


def road(conveyor=False):
    mat = finish("Fifth Avenue asphalt", "393B3F", 0.00, 0.78)
    t = mat.node_tree
    p = t.nodes["Principled BSDF"]
    pos = make_node(t, "NewGeometry").outputs["Position"]
    xy = make_node(t, "SeparateXYZ")
    feed(t, xy.inputs[0], pos)
    x, y = xy.outputs[:2]
    size = make_node(t, "VectorMath")
    size.operation = "SCALE"
    feed(t, size.inputs[0], pos)
    size.inputs["Scale"].default_value = 1 / 3.65
    uv = size.outputs[0]
    advance = None
    if conveyor:
        advance = make_node(t, "Value").outputs[0]
        belt = make_node(t, "CombineXYZ")
        feed(t, belt.inputs[0], calc(t, "DIVIDE", x, 3.65))
        feed(t, belt.inputs[1], calc(t, "SUBTRACT", calc(t, "DIVIDE", y, 0.822), advance))
        uv = belt.outputs[0]

    def surface(file, color=False):
        name = "belt-" + Path(file).stem + ".png" if conveyor else file
        return texture(t, "plates/" + name, uv, color)

    stone = surface("diff.jpg", True)
    rough = surface("rough.jpg")
    nor = surface("nor_gl.jpg")
    chunks = surface("cracked.png")
    norm = make_node(t, "NormalMap")
    norm.space = "OBJECT"
    feed(t, norm.inputs["Color"], nor)
    norm.inputs["Strength"].default_value = 0.86
    feed(t, p.inputs["Normal"], norm.outputs[0])
    # A pair of worn centre lines, with a lane stripe on the opposite edge.
    dist = calc(t, "ABSOLUTE", calc(t, "SUBTRACT", x, -1.708), 0)
    bands = calc(t, "ABSOLUTE", calc(t, "SUBTRACT", dist, 0.104), 0)
    line = ramp(t, bands, 0.048, 0.054, 1, 0)
    white = ramp(t, calc(t, "ABSOLUTE", calc(t, "SUBTRACT", x, 1.992), 0), 0.066, 0.070, 1, 0)
    gaps = calc(t, "LESS_THAN", calc(t, "MODULO", calc(t, "ADD", y, 16.8), 6.45), 3.4)
    dashed = white if conveyor else calc(t, "MULTIPLY", white, gaps)
    base = mix(t, 1, stone, (0.204, 0.235, 0.27, 1), "MULTIPLY")
    yellow = mix(t, calc(t, "MULTIPLY", chunks, line), base, (0.28, 0.145, 0.024, 1))
    result = mix(t, calc(t, "MULTIPLY", chunks, dashed), yellow, (0.37, 0.35, 0.306, 1))
    feed(t, p.inputs["Base Color"], result)
    feed(t, p.inputs["Roughness"], ramp(t, rough, 0.43, 0.95, 0.49, 0.84))
    p.inputs["Specular IOR Level"].default_value = 0.21
    # Match the projected distant intersection by dissolving only the road into the photograph.
    blend = make_node(t, "MixShader")
    feed(t, blend.inputs[0], ramp(t, y, 8.5, 17))
    feed(t, blend.inputs[1], p.outputs[0])
    feed(t, blend.inputs[2], make_node(t, "BsdfTransparent").outputs[0])
    feed(t, t.nodes["Material Output"].inputs["Surface"], blend.outputs[0])
    ground = raw_mesh(
        "Pavement", [(-25, -15, 0), (25, -15, 0), (25, 18, 0), (-25, 18, 0)], [(0, 1, 2, 3)], mat, flat=(0,)
    )
    group("Asphalt", mesh=ground)
    return advance


def march_lights():
    light("Corner streetlamp", (-3.52, -2.36, 4.92), (-0.3, -0.35, 1.45), "FFD7A9", 622, 1.54, 0.81, 51)
    light("Green glass", (4.86, -0.92, 2.36), (0.25, 0, 0.96), "72D8FF", 315, 3.18, 1.7)
    light("Traffic signal", (-4.58, 4.18, 2.3), (-0.26, -0.62, 1.12), "FF6C2A", 362, 0.83, 0.68, 90)
    light("Awning edge", (3.05, 4.6, 4.12), (0.34, -0.43, 1.2), "98DAFF", 779, 1.14, 0.48, 76)
    light("Counter bounce", (0.74, -4.88, 2.83), (0, 0, 1.07), "ACCCFF", 62, 3.45, 1.64)
    light("Window frame", (-1.86, -6.48, 2.37), (0.08, 0, 1.34), "FFC580", 11, 0.23, 1.33)
    light("Shop sill", (-1.86, -6.47, 3.04), (0.08, 0, 1.34), "FFCC99", 9, 1.82, 0.107)
    light("Far shop frame", (3.37, -5.08, 2.08), (0, 0, 1.38), "84D9FF", 21, 0.187, 1.94)
    light("Night sky", (-0.5, 1, 10), (0, 1.95, 0), "659BE0", 355, 10.2, 8.0)
    light("White light", (-1.62, 6.2, 2.04), (0.15, 0, 0.94), "FFE5C5", 78, 1.46, 0.41, 65)


CAST = [
    # name, shell, finish, display, X, Y, scale, offset from leader (in steps), brightness
    ("Telly", "tv", "FF7914", "square", 0, 0, 1, 0, 6.5),
    ("Hex", "hex", "158182", "smile", -1.299, 1.09, 0.915, 0.054, 3.65),
    ("Shield", "shield", "345993", "dot", 1.534, 1.51, 0.914, -0.071, 3.22),
    ("Peach", "dome", "BB323D", "tall", -2.418, 1.88, 0.743, 0.262, 2.575),
    ("Crate", "crate", "D7961E", "bar", 2.92, 2.04, 0.776, 0.083, 2.75),
    ("Bean", "bean", "93948A", "square", 0.86, 3.28, 0.762, 0.159, 1.74),
    ("Arc", "block", "823531", "bar", -0.924, 3.2, 0.741, -0.325, 1.67),
    ("Rust", "shield", "A9843F", "tall", -2.25, 3.83, 0.897, 0.316, 1.80),
    ("Crane", "hex", "257776", "smile", 2.01, 3.85, 0.862, -0.218, 1.98),
    ("Cam", "crate", "CCCCBD", "square", -3.36, 4.68, 0.828, 0.113, 1.35),
    ("Moss", "dome", "66774B", "dot", 3.16, 3.92, 0.81, -0.270, 1.76),
    ("Leaf", "bean", "497D52", "dot", 0.287, 4.44, 0.852, 0.129, 1.2),
    ("Jet", "block", "3F5A6D", "square", 1.23, 4.85, 0.99, -0.089, 1.29),
    ("Dome", "dome", "AF8B37", "smile", -1.26, 4.49, 0.786, 0.255, 1.33),
    ("Rowan", "crate", "94493D", "square", -2.67, 5.31, 0.864, 0.034, 1.47),
    ("Tank", "shield", "31454C", "tall", 2.68, 5.12, 0.96, -0.232, 1.24),
    ("Lock", "dome", "714D7D", "tall", 4.77, 4.45, 0.89, 0.21, 1.96),
    ("Dot", "bean", "DBB173", "dot", 3.31, 5.98, 0.925, -0.094, 1.53),
]


def step_count(f):
    interval = [-11, 6, 23, 39, 52, 65, 77, 87, 97, 107, 117]
    i = max(0, min(len(interval) - 2, sum(f >= k for k in interval) - 1))
    return (i - 1) + (f - interval[i]) / (interval[i + 1] - interval[i])


def step(phase, distance):
    f = phase % 2
    if f <= 1:
        return distance * (f - 0.5), 0, 0
    t = f - 1
    # Heel lift, knee passing, toe first up, and a heel strike.
    pitch = 0.54 * sin(2 * pi * t) * sin(pi * t) ** 0.56
    h = 0.156 * sin(pi * t) ** 1.37 + max(0, pitch) * 0.18
    y = distance * (0.50 + t - 2 * smooth(t))
    return y, h, pitch


def takeoff(f):
    return clamp((f - 83) / 10)


class Street:
    def __init__(self, sc, count, conveyor=False):
        self.sc = sc
        self.bots = []
        self.advance = road(conveyor)
        self.first = 1 if conveyor else 0
        self.controls = [(self.advance, "default_value")] if conveyor else []
        march_lights()
        for i, (name, style, color, eye, x, y, size, offset, bright) in enumerate(
            CAST[self.first : count], self.first
        ):
            self.bots.append(Bot(name, style, color, eye, i == 0, i < 3, bright))

    def pose(self, f):
        beats = step_count(f)
        ground_y = (2.18 - beats) * 0.411
        if self.advance is not None:
            # A full gait repeats after two steps. Advance the road by exactly
            # their length, keeping the character and camera rigs in place.
            self.advance.default_value = f
            beats = 2 * f
            ground_y = 0.0
        for i, bot in enumerate(self.bots, self.first):
            _, _, _, _, x, y, size, offset, _ = CAST[i]
            phase = beats + offset
            contacts = sin(phase * pi)
            swing = cos(phase * pi)
            body_y = y + ground_y
            rise = 0.048 * contacts**2 - 0.013 * bump(phase % 1, 0, 0.28)
            hop = 0.0
            stepwidth = 0.411 / size
            feet = {s: step(phase + (s < 0), stepwidth) for s in (-1, 1)}
            arms = {
                s: (-0.69 * s * swing - 0.128, 0.193 - 0.035 * s * contacts, 0.50 - 0.235 * s * swing)
                for s in (-1, 1)
            }
            torso = (0.039 + 0.023 * cos(phase * pi * 2), -0.070 * contacts, 0.148 * swing)
            head = (
                -0.023 + 0.021 * sin((phase - 0.11) * 2 * pi) + 0.035 * sin(i * 1.71),
                0.03 * contacts + 0.068 * sin(i * 2.29),
                -0.081 * swing - 0.031 * x + 0.113 * sin(i * 2.76),
            )
            gaze = 0.0045 * sin(phase * pi)
            eyes = blink(f, [19 + 9 * i, 58 + 7 * i])
            if i == 0:
                arms = {
                    s: (-0.71 * s * swing - 0.083, 0.264 - 0.032 * s * contacts, 0.60 - 0.279 * s * swing)
                    for s in (-1, 1)
                }
                look = smooth((f - 56) / 12)
                gaze += 0.026 * look - 0.013 * bump(f, 0, 64)
                squat = bump(f, 74, 83.5)
                leap = takeoff(f)
                hop = 2.70 * leap * (2 - leap)
                # The last stride ends in a two-boot plant. The tracking camera
                # continues past the plant while Telly winds up for the jump.
                plant = smooth((f - 74) / 3)
                body_y = (1 - plant) * body_y + plant * ((2.18 - 5) * 0.411 - 0.29 * leap)
                x += 1.07 * leap
                rise = rise * (1 - plant) - 0.136 * squat
                head = (
                    head[0] - 0.29 * look + 0.296 * squat,
                    head[1] - 0.105 * look - 0.073 * bump(f, 4, 57),
                    head[2] + 0.42 * look + 0.062 * bump(f, -18, 59),
                )
                torso = (torso[0] + 0.25 * squat, torso[1], torso[2] + 0.15 * look)
                for s in (-1, 1):
                    if f > 74:
                        # Shorten the final swinging stride without sliding the
                        # planted sole. Drive with the leading arm and tuck a knee.
                        foot = feet[s]
                        if f < 77:
                            offset = ground_y - body_y + (0.064 * plant if s < 0 else 0)
                            feet[s] = (foot[0] + offset, foot[1], foot[2])
                        else:
                            tuck = smooth(leap * 1.58)
                            feet[s] = (
                                (0.2055 if s > 0 else -0.1415) + 0.097 * tuck,
                                (0.038 if s > 0 else 0.166) * tuck,
                                (0.58 if s > 0 else -0.09) * tuck,
                            )
                        spread = smooth((f - 81) / 6.5)
                        wind = smooth((f - 74) / 6)
                        arms[s] = (
                            arms[s][0] * (1 - wind) - 0.91 * squat + (0.28 + 0.44 * s) * spread,
                            0.26 + (0.95 + 0.35 * s) * spread,
                            0.49 - 0.2 * spread,
                        )
            bot.pose(
                (x, body_y, rise * size + hop),
                {s: (y, z - rise, pitch) for s, (y, z, pitch) in feet.items()},
                torso,
                head,
                arms,
                0.021 * sin(2 * pi * (phase - 0.25)),
                size,
                -0.026 * x,
                eyes,
                gaze,
            )
        self.camera(f, ground_y)

    def camera(self, f, y):
        rig = self.sc.camera
        cam = rig.data
        u = clamp(f / 94)
        dist = 5.47 + 0.56 * u
        x = -1.04 + 0.59 * smooth(u)
        h = 1.68 + 0.026 * cos(pi * u)
        rig.location = (x, y - dist, h)
        follow(
            rig,
            rig.location,
            (-0.011 - 0.035 * u + 0.22 * takeoff(f), y, 1.119 + 0.32 * smooth((f - 82) / 9)),
        )
        cam.lens = 37.35
        cam.dof.aperture_fstop = 1.59
        cam.dof.focus_distance = sqrt((dist - 0.226) ** 2 + (x * 0.94) ** 2 + 0.22**2)
        return (x, y, dist)
