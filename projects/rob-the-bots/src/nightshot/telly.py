"""Articulated TV robot based on the Telly mascot and its Full Robot parts."""

from functools import lru_cache
from math import cos, pi, radians, sin, sqrt

import bpy
from machining import (
    SIDE,
    UP,
    ZERO,
    ball,
    box,
    calc,
    cylinder,
    enamel,
    extrude,
    feed,
    finish,
    group,
    make_node,
    mix,
    point,
    ramp,
    rim,
    rounded,
    texture,
)
from mathutils import Vector

R = radians


@lru_cache(None)
class Materials:
    def __init__(self):
        self.rubber = finish("Black rubber", "191A1D", 0.06, 0.65)
        self.gasket = finish("Button rubber", "111418", 0, 0.44)
        self.graphite = finish("Graphite anodized aluminium", "35373A", 0.73, 0.31)
        self.slate = finish("Satin steel", "565F64", 0.78, 0.328)
        self.alloy = finish("Knurled aluminium", "A6AAAC", 0.87, 0.265)
        self.shiny = finish("Chrome", "C1C5C8", 0.95, 0.167)
        self.brass = finish("Vintage brass", "B78D52", 0.86, 0.29)
        self.groove = finish("Recess", "0A0B0C", 0.26, 0.52)
        self.porcelain = finish("Cream ink", "DED8C8", 0.08, 0.385)
        self.amber = finish("Amber signal", "FF7720", 0.14, 0.25, 0.45, 3.8)
        t = self.amber.node_tree
        view = make_node(t, "LayerWeight").outputs["Facing"]
        warmth = ramp(t, view, 0.015, 0.43)
        color = mix(t, warmth, (1, 0.53, 0.135, 1), (1, 0.148, 0.008, 1))
        feed(t, t.nodes["Principled BSDF"].inputs["Emission Color"], color)
        feed(
            t, t.nodes["Principled BSDF"].inputs["Emission Strength"], ramp(t, view, 0.006, 0.37, 13.0, 1.34)
        )
        self.yellow = finish("Tungsten", "FFAC52", 0.09, 0.14, 0.32, 6.25)
        self.power = finish("Standby", "81E5FF", 0.29, 0.18, 0.4, 0.92)
        self.pilot = finish("Run", "EBFFA1", 0.0, 0.32, 0, 1.07)


def bolt(parent, m, loc, diam=0.021, angle=0, rot=ZERO):
    part = group("Captive screw", parent, loc, rot)
    cylinder(part, m.groove, ZERO, diam * 0.62, 0.006, 0.001, n=14)
    cylinder(part, m.alloy, (0, -0.0034, 0), diam * 0.48, 0.005, 0.0009, n=12)
    box(
        part,
        m.graphite,
        (0, -0.0063, 0),
        (diam * 0.66, 0.001, diam * 0.132),
        0.00035,
        0.0001,
        (0, angle, 0),
        n=2,
    )
    return part


def screen_material(form, name, brightness):
    mat = bpy.data.materials.new("Smoked screen " + name)
    mat.use_nodes = True
    mat.cycles.emission_sampling = "NONE"
    t = mat.node_tree
    p = t.nodes["Principled BSDF"]
    p.inputs["Base Color"].default_value = (0.003, 0.006, 0.011, 1)
    p.inputs["Metallic"].default_value = 0.14
    p.inputs["Roughness"].default_value = 0.165
    p.inputs["Coat Weight"].default_value = 0.45
    p.inputs["Coat Roughness"].default_value = 0.085
    p.inputs["IOR"].default_value = 1.44
    coords = make_node(t, "TexCoord").outputs["Object"]
    pos = make_node(t, "SeparateXYZ")
    feed(t, pos.inputs[0], coords)
    look = make_node(t, "Value").outputs[0]
    blink = make_node(t, "Value").outputs[0]
    blink.default_value = 1.0
    look.default_value = 0.0
    x = calc(t, "ABSOLUTE", calc(t, "SUBTRACT", pos.outputs[0], look), 0.0)
    x = calc(t, "SUBTRACT", x, 0.128)
    uv = make_node(t, "CombineXYZ")
    feed(t, uv.inputs[0], calc(t, "ADD", 0.5, calc(t, "MULTIPLY", x, 4.38)))
    y = calc(t, "MULTIPLY", calc(t, "DIVIDE", pos.outputs[2], blink), 4.25)
    feed(t, uv.inputs[1], calc(t, "ADD", 0.5, y))

    def panel(pattern):
        return texture(t, "plates/eye-" + pattern + ".png", uv.outputs[0], False, "CLIP")

    if form == "wink":
        right = calc(t, "GREATER_THAN", pos.outputs[0], look)
        diodes = mix(t, right, panel("square"), panel("smile"))
    else:
        diodes = panel(form)
    feed(t, p.inputs["Emission Color"], diodes)
    p.inputs["Emission Strength"].default_value = brightness
    return mat, blink, look


def visor(parent, w, h, r, mat):
    # A gently bowed CRT window. Profile rings let actual light sources glide across it.
    rows = [(0.012, rounded(w - 0.003, h - 0.003, r, 14)), (0.002, rounded(w, h, r, 14))]
    for i in range(22):
        scale = 1 - 0.978 * i / 21
        rows.append((-0.037 * (1 - scale**2.66), rounded(w * scale, h * scale, r * scale, 14)))
    glass = extrude("Curved display", rows, mat)
    return group("Smoked glass", parent, (0, -0.313, 0.021), mesh=glass)


def faceted(parent, mat, loc, w, d, h, form):
    if form == "hex":
        points = [
            (1, 0.53),
            (0.12, 1),
            (-0.12, 1),
            (-1, 0.53),
            (-1, -0.53),
            (-0.12, -1),
            (0.12, -1),
            (1, -0.53),
        ]
    elif form == "shield":
        points = [(1, 0.88), (0.88, 1), (-0.88, 1), (-1, 0.88), (-1, -0.035)]
        points.extend(
            (-(1 - t * t), -0.035 - 0.965 * (1.4 * t - 0.4 * t * t)) for t in [i / 12 for i in range(1, 13)]
        )
        points.extend([(-x, z) for x, z in reversed(points[4:-1])])
    elif form == "dome":
        points = [(cos(i * pi / 21), sin(i * pi / 21) * 1.68 - 0.71) for i in range(22)]
        points += [(-0.96, -0.93), (-0.85, -1), (0.85, -1), (0.96, -0.93)]
    else:
        points = [
            (1, 0.72),
            (0.70, 1),
            (-0.70, 1),
            (-1, 0.72),
            (-1, -0.72),
            (-0.7, -1),
            (0.7, -1),
            (1, -0.72),
        ]
    from machining import profile

    smooth = []
    for i, (x, z) in enumerate(points):
        corners = []
        for other in (points[i - 1], points[(i + 1) % len(points)]):
            dx = other[0] - x
            dz = other[1] - z
            k = min(0.44, 0.116 / sqrt(dx * dx + dz * dz))
            corners.append((x + k * dx, z + k * dz))
        for j in range(6):
            u = j / 5
            smooth.append(
                tuple(
                    (1 - u) ** 2 * a + 2 * u * (1 - u) * b + u * u * c
                    for a, b, c in zip(corners[0], (x, z), corners[1])
                )
            )
    bevel = min(0.042, d * 0.38)
    rows = []
    for y, margin in profile(d, bevel, 7):
        rows.append((y, [(x * (w * 0.5 - margin), z * (h * 0.5 - margin)) for x, z in smooth]))
    mesh = extrude(form, rows, mat)
    return group(form, parent, loc, mesh=mesh)


def dial(parent, m, paint, s, hero):
    joint = group("Speaker housing", parent, (s * 0.39, 0, -0.021), (0, 0, s * pi / 2))
    cylinder(joint, m.gasket, ZERO, 0.159, 0.081, 0.012, n=36)
    cylinder(joint, m.alloy, (0, -0.04, 0), 0.126, 0.036, 0.005, n=36)
    cylinder(joint, paint, (0, -0.067, 0), 0.115, 0.061, 0.015, n=40)
    if not hero:
        cylinder(joint, m.graphite, (0, -0.095, 0), 0.069, 0.016, 0.006)
        return
    cylinder(joint, m.graphite, (0, -0.096, 0), 0.073, 0.011, 0.002)
    rim(joint, m.brass, (0, -0.104, 0), 0.071, 0.0037)
    cylinder(joint, m.rubber, (0, -0.102, 0), 0.057, 0.012, 0.001)
    for i in range(-3, 4):
        w = 2 * sqrt(0.049**2 - (i * 0.0135) ** 2)
        box(joint, m.slate, (0, -0.109, i * 0.0135), (w, 0.004, 0.0055), 0.002, 0.001, n=3)
    for i in range(3):
        a = i * 2 * pi / 3
        bolt(joint, m, (0.092 * cos(a), -0.097, 0.092 * sin(a)), 0.011, a)


class Bot:
    def __init__(self, name, style, color, pattern="square", hero=False, detail=False, brightness=1):
        self.hero = hero
        self.detail = hero or detail
        self.name = name
        self.style = style
        self.m = Materials()
        self.paint = enamel(color, self.detail)
        self.body = group(name)
        self.torso = group("Torso", self.body, (0, 0, 0.738))
        self.head = group("Receiver", self.torso, (0, 0, 0.587))
        self.antenna = []
        self.hands = {}
        self.shoes = {}
        self.legs = {}
        self.arms = {}
        self.eyes = screen_material(pattern, name, brightness)
        self.build_head()
        self.build_body()
        self.build_base()
        for side in (-1, 1):
            self.build_arm(side)

    def build_base(self):
        for side in (-1, 1):
            self.build_boot(side)

    def build_head(self):
        m, p = self.m, self.paint
        head = self.head
        hero = self.hero
        special = self.style in ("hex", "shield", "dome", "block")
        if special:
            width = 0.934 if self.style in ("hex", "dome") else 0.822
            height = 0.786 if self.style in ("shield", "hex") else 0.714
            faceted(head, p, (0, 0.034, 0), width, 0.565, height, self.style)
            faceted(head, m.slate, (0, 0.027, 0), width + 0.006, 0.031, height + 0.002, self.style)
            if self.detail:
                faceted(head, m.graphite, (0, -0.249, 0), width - 0.108, 0.007, height - 0.106, self.style)
                faceted(head, p, (0, -0.253, 0), width - 0.123, 0.007, height - 0.121, self.style)
        else:
            # Two shells split on a service seam, an inset CRT bezel and lower switch rail.
            rr = 0.205 if self.style == "bean" else 0.141 if self.style == "tv" else 0.077
            rear = m.graphite if self.style == "crate" else p
            box(head, rear, (0, 0.112, 0), (0.852, 0.333, 0.603), rr, 0.086, n=11)
            box(head, m.gasket, (0, -0.042, 0), (0.847, 0.038, 0.60), rr, 0.006, n=9)
            box(head, p, (0, -0.157, 0), (0.861, 0.207, 0.616), rr, 0.042, n=12)
            if self.detail:
                box(head, m.alloy, (0, -0.060, 0), (0.853, 0.0068, 0.607), rr, 0.0022, n=11)
                for i in range(8):
                    box(
                        head,
                        m.graphite,
                        ((i - 3.5) * 0.047, 0.107, 0.302),
                        (0.021, 0.104, 0.006),
                        0.003,
                        0.002,
                        n=3,
                    )
        for s in (-1, 1):
            dial(head, m, p, s, self.detail)
        box(head, m.graphite, (0, -0.258, 0.021), (0.766, 0.046, 0.49), 0.142, 0.013, n=10)
        box(head, p, (0, -0.273, 0.021), (0.759, 0.036, 0.483), 0.14, 0.011, n=10)
        box(head, m.brass if hero else m.slate, (0, -0.291, 0.021), (0.725, 0.017, 0.45), 0.134, 0.006, n=10)
        box(head, m.gasket, (0, -0.299, 0.021), (0.709, 0.031, 0.436), 0.123, 0.010, n=12)
        visor(head, 0.677, 0.402, 0.110, self.eyes[0])
        if hero:
            for s in (-1, 1):
                bolt(head, m, (s * 0.314, -0.261, -0.218), 0.020, 0.42 + s * 0.64)
            for i in range(-1, 2):
                cylinder(head, m.groove, (i * 0.043, -0.262, -0.247), 0.0103, 0.003, 0.0006, n=24)
            box(head, m.gasket, (0.182, -0.262, -0.242), (0.118, 0.008, 0.021), 0.008, 0.003)
            box(head, m.yellow, (0.182, -0.268, -0.242), (0.085, 0.005, 0.0075), 0.003, 0.002)
        if self.style in ("tv", "bean", "crate"):
            for s in (-1, 1):
                if self.style == "bean" and s == 1:
                    continue
                a = group("Whip", head, (s * 0.115, 0.006, 0.298))
                self.antenna.append((s, a))
                cylinder(a, m.graphite, (0, 0, 0.015), 0.048, 0.039, 0.007, UP)
                cylinder(a, m.brass, (0, 0, 0.037), 0.036, 0.022, 0.003, UP)
                cylinder(a, m.rubber, (0, 0, 0.066), 0.022, 0.053, 0.004, UP)
                cylinder(a, m.shiny, (0, 0, 0.158), 0.0125, 0.187, 0.002, UP)
                cylinder(a, m.brass, (0, 0, 0.189), 0.015, 0.019, 0.003, UP)
                cylinder(a, m.graphite, (0, 0, 0.255), 0.022, 0.031, 0.003, UP)
                ball(a, m.amber if hero else p, (0, 0, 0.306), 0.052, 48 if hero else 24)
                if hero:
                    rim(a, m.brass, (0, 0, 0.303), 0.052, 0.0024, UP, 32)
                    point("Tungsten bounce", (0, 0.002, 0.306), "FFA12B", 0.28, 0.077, a)
        elif self.style == "dome":
            cylinder(head, m.gasket, (0, 0, 0.356), 0.076, 0.039, 0.007, UP)
            ball(head, p, (0, 0, 0.404), 0.075)
        else:
            box(head, m.porcelain, (0, -0.254, 0.287), (0.182, 0.012, 0.015), 0.006, 0.005)

    def build_body(self):
        p, m = self.paint, self.m
        c = self.torso
        orb = self.style in ("dome", "bean")
        utility = self.style in ("shield", "crate", "block")
        if orb:
            sphere = ball(c, p, (0, 0.01, -0.024), 0.292, 40)
            sphere.scale = (1.05, 0.844, 0.963)
            ring = rim(c, m.graphite, (0, 0.01, -0.045), 0.292, 0.016, UP)
            ring.scale = (1.05, 1, 0.844)
        else:
            r = 0.074 if utility else 0.124
            box(c, m.graphite, (0, 0.01, -0.019), (0.626, 0.417, 0.478), r, 0.094, n=8)
            box(c, p, (0, -0.064, 0.0), (0.622, 0.333, 0.452), r, 0.076, n=10)
            box(c, m.gasket, (0, -0.012, 0.001), (0.625, 0.016, 0.45), r, 0.005, n=9)
        cylinder(c, m.gasket, (0, 0, 0.235), 0.153, 0.099, 0.011, UP)
        cylinder(c, m.alloy, (0, 0, 0.25), 0.129, 0.069, 0.006, UP)
        cylinder(c, m.graphite, (0, 0, 0.281), 0.148, 0.024, 0.004, UP)
        for s in (-1, 1):
            cylinder(c, m.gasket, (s * 0.304, 0, 0.091), 0.106, 0.111, 0.012, SIDE)
            cylinder(c, m.shiny, (s * 0.356, 0, 0.091), 0.072, 0.068, 0.006, SIDE)
            ball(c, m.graphite, (s * 0.160, 0, -0.200), 0.100)
        if utility:
            box(c, m.slate, (0, -0.225, 0.0), (0.486, 0.048, 0.26), 0.066, 0.016)
            box(c, m.gasket, (0, -0.24, 0.0), (0.457, 0.036, 0.231), 0.056, 0.013)
            for j in (-1, 0, 1):
                box(c, m.graphite, (-0.068, -0.256, j * 0.054), (0.216, 0.017, 0.034), 0.009, 0.004)
                box(c, m.slate, (-0.068, -0.264, j * 0.054), (0.20, 0.009, 0.009), 0.003)
                cylinder(c, m.slate, (0.126, -0.256, j * 0.054), 0.022, 0.014)
                cylinder(c, m.amber if j == 0 else m.power, (0.126, -0.265, j * 0.054), 0.015, 0.008)
            for x in (-0.25, 0.25):
                for z in (-0.163, 0.163):
                    bolt(c, m, (x, -0.23, z), 0.018, x + z)
            return
        cylinder(c, m.gasket, (0, -0.22, 0.003), 0.136, 0.055, 0.017, n=56)
        cylinder(c, m.alloy, (0, -0.248, 0.003), 0.112, 0.025, 0.006, n=54)
        cylinder(c, m.graphite, (0, -0.264, 0.003), 0.088, 0.019, 0.005, n=48)
        cylinder(c, m.power, (0, -0.277, 0.003), 0.056, 0.013, 0.006, n=48)
        if self.hero:
            for i in range(-5, 6):
                length = 2 * sqrt(0.055**2 - (0.01055 * i) ** 2)
                box(
                    c,
                    m.slate,
                    (0, -0.2834, 0.003 + 0.01055 * i),
                    (length, 0.0015, 0.0018),
                    0.00056,
                    0.0005,
                    n=3,
                )
            rim(c, m.shiny, (0, -0.280, 0.003), 0.06, 0.0027)
            rim(c, m.slate, (0, -0.274, 0.003), 0.074, 0.0015)
        if self.detail:
            rim(c, m.brass, (0, -0.262, 0.003), 0.104, 0.004)
            for i in range(6):
                a = i * pi / 3 + pi / 6
                cylinder(
                    c, m.groove, (0.098 * cos(a), -0.262, 0.003 + 0.098 * sin(a)), 0.0046, 0.003, 0.0005, n=10
                )
            for s in (-1, 1):
                bolt(c, m, (0.220 * s, -0.23, -0.104), 0.017, s * 0.57)
                bolt(c, m, (0.216 * s, -0.23, 0.114), 0.017, -s * 0.17)
                for j in range(4):
                    box(
                        c,
                        m.gasket,
                        (0.22 * s, -0.232, 0.04 - j * 0.025),
                        (0.072, 0.007, 0.009),
                        0.004,
                        0.002,
                        n=3,
                    )
            for i in range(3):
                box(
                    c,
                    [m.gasket, m.gasket, m.pilot][i],
                    (0.034 * (i - 1), -0.232, -0.161),
                    (0.021, 0.005, 0.005),
                    0.002,
                    0.001,
                )

    def build_arm(self, s):
        p, m = self.paint, self.m
        upper = group("Shoulder", self.torso, (0.404 * s, 0, 0.092))
        ball(upper, p, ZERO, 0.103)
        cylinder(upper, m.slate, (0.088 * s, 0, 0), 0.066, 0.049, 0.006, SIDE)
        cylinder(upper, m.graphite, (0.11 * s, 0, 0), 0.044, 0.017, 0.004, SIDE)
        cylinder(upper, m.graphite, (0, 0, -0.141), 0.069, 0.149, 0.006, UP)
        cylinder(upper, m.alloy, (0, 0, -0.143), 0.058, 0.183, 0.004, UP)
        if self.detail:
            for j in range(4):
                cylinder(upper, m.gasket, (0, 0, -0.107 - 0.028 * j), 0.072, 0.012, 0.002, UP)
            cylinder(upper, m.brass, (0.12 * s, 0, 0), 0.024, 0.012, 0.004, SIDE)
        elbow = group("Elbow", upper, (0, 0, -0.213))
        ball(elbow, m.graphite, ZERO, 0.078)
        cylinder(elbow, m.alloy, (0, 0, -0.061), 0.062, 0.088, 0.006, UP)
        cylinder(elbow, p, (0, 0, -0.138), 0.094, 0.163, 0.023, UP, n=28)
        cylinder(elbow, m.graphite, (0, 0, -0.216), 0.077, 0.049, 0.008, UP)
        if self.detail:
            cylinder(elbow, m.alloy, (0, 0, -0.189), 0.095, 0.013, 0.002, UP)
            cylinder(elbow, m.brass, (0, 0, -0.087), 0.094, 0.008, 0.001, UP)
        hand = group("Wrist", elbow, (0, 0, -0.245))
        self.hands[s] = hand
        self.arms[s] = (upper, elbow)
        self.build_hand(s, hand)

    def build_hand(self, s, hand):
        p, m = self.paint, self.m
        ball(hand, m.rubber, (0, 0, -0.055), 0.087)
        box(hand, p, (s * 0.043, 0, -0.075), (0.122, 0.203, 0.173), 0.044, 0.033)
        for j in (-1, 0, 1):
            box(hand, m.graphite, (-0.023 * s, j * 0.059, -0.136), (0.136, 0.056, 0.086), 0.021, 0.019)
            if self.detail:
                box(hand, m.slate, (-0.076 * s, j * 0.059, -0.104), (0.053, 0.048, 0.060), 0.016, 0.017)
        box(hand, p, (-0.043 * s, -0.078, -0.062), (0.086, 0.096, 0.101), 0.033, 0.03, (0.25, s * 0.28, 0))

    def build_boot(self, s):
        p, m = self.paint, self.m
        hip = group("Thigh pivot", self.body)
        cylinder(hip, m.slate, (0, 0, -0.107), 0.086, 0.192, 0.014, UP)
        cylinder(hip, m.graphite, (0, 0, -0.115), 0.091, 0.074, 0.009, UP)
        knee = group("Knee pivot", self.body)
        ball(knee, m.graphite, ZERO, 0.093)
        cylinder(knee, m.alloy, (s * 0.077, 0, 0), 0.063, 0.045, 0.008, SIDE)
        cylinder(knee, m.gasket, (s * 0.099, 0, 0), 0.034, 0.009, 0.003, SIDE)
        cylinder(knee, m.shiny, (0, 0, -0.131), 0.071, 0.151, 0.005, UP)
        cylinder(knee, m.graphite, (0, 0, -0.108), 0.086, 0.064, 0.008, UP)
        if self.detail:
            for i in range(3):
                cylinder(knee, m.gasket, (0, 0, -0.104 - 0.027 * i), 0.085, 0.013, 0.003, UP)
        self.legs[s] = (hip, knee)
        sole = group("Boot sole", self.body)
        self.shoes[s] = sole
        # Local Y points forward in the shoe's frame after the top rotation.
        shoe = group("Boot", sole, (0, -0.049, 0), UP)
        # The plain sole fills the same contact plane as the individually treaded pair.
        heel = 0.0055 if self.detail else 0.0
        box(shoe, m.rubber, (0, -(0.0705 + heel) * 0.5, 0), (0.279, 0.0705 - heel, 0.411), 0.081, 0.014, n=8)
        box(shoe, m.graphite, (0, -0.069, 0), (0.282, 0.025, 0.416), 0.081, 0.007, n=8)
        box(shoe, p, (0, -0.130, 0), (0.269, 0.142, 0.398), 0.081, 0.045, n=10)
        box(shoe, m.rubber, (0, -0.191, 0.055), (0.229, 0.074, 0.231), 0.073, 0.028, n=7)
        if self.detail:
            box(shoe, m.alloy, (0, -0.082, 0), (0.275, 0.008, 0.403), 0.081, 0.002, n=8)
            box(shoe, m.graphite, (0, -0.127, -0.199), (0.094, 0.017, 0.004), 0.004, 0.0015)
            box(shoe, m.slate, (0, -0.128, -0.202), (0.082, 0.006, 0.002), 0.003, 0.0009)
            box(shoe, m.rubber, (0, -0.048, -0.205), (0.141, 0.014, 0.005), 0.004, 0.002)
            for j in range(7):
                w = 0.188 if j in (0, 6) else 0.24
                box(shoe, m.gasket, (0, -0.006, -0.16 + j * 0.053), (w, 0.012, 0.035), 0.008, 0.003, n=2)
            for j in (-1, 1):
                box(shoe, m.graphite, (j * 0.132, -0.130, -0.048), (0.009, 0.042, 0.097), 0.003, 0.003, n=3)

    def pose(
        self,
        location,
        feet,
        torso=ZERO,
        head=ZERO,
        arms=None,
        lean=0.0,
        scale=1.0,
        yaw=0.0,
        blink=1.0,
        gaze=0.0,
        roll=0.0,
    ):
        self.body.location = location
        self.body.scale = (scale, scale, scale)
        self.body.rotation_euler = (0.0, roll, yaw)
        self.torso.rotation_euler = torso
        self.head.rotation_euler = head
        self.eyes[1].default_value = max(0.045, blink)
        self.eyes[2].default_value = gaze
        for s, antenna in self.antenna:
            antenna.rotation_euler = (lean, s * (0.452 + 0.042 * s) + lean * 0.18, 0)
        for s in (-1, 1):
            upper, elbow = self.arms[s]
            swing, splay, flex = (0, 0.16, 0.30) if arms is None else arms[s]
            upper.rotation_euler = (-swing, -s * splay, 0.06 * s)
            elbow.rotation_euler = (-flex, 0, 0)
            self.hands[s].rotation_euler = (0.18, s * 0.12, -s * 0.27)
        for s, shoe in self.shoes.items():
            sy, sz, pitch = feet[s]
            shoe.location = (s * 0.164, sy, sz)
            shoe.rotation_euler = (pitch, 0, s * 0.066)
            # A two-link knee solution keeps the rubber sole fixed through each planted step.
            hip, knee = self.legs[s]
            h = Vector((s * 0.163, 0, 0.531))
            foot = Vector(shoe.location) + shoe.rotation_euler.to_matrix() @ Vector((0, 0, 0.180))
            v = foot - h
            mid = (h + foot) * 0.5
            joint = mid + Vector((0, v.z, -v.y)).normalized() * sqrt(
                max(0.00002, 0.212**2 - v.length_squared / 4)
            )
            for pivot, top, bottom in ((hip, h, joint), (knee, joint, foot)):
                vec = bottom - top
                pivot.location = top
                pivot.rotation_euler = Vector((0, 0, -1)).rotation_difference(vec).to_euler()
                pivot.scale = (1, 1, vec.length / 0.212)
