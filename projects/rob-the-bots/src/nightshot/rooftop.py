"""Rooftop scenery, distant practicals and the aviation beacon on the final mast."""

from math import cos, pi, sin

from blocking import landing, pulse
from blocking import ramp as ease
from machining import (
    UP,
    box,
    calc,
    cylinder,
    feed,
    finish,
    group,
    lathe,
    light,
    linear,
    make_node,
    mix,
    noise,
    point,
    ramp,
    rim,
    rod,
)
from telly import Materials

# Lathe profiles here are specified in height, running from top to bottom.
PROFILE = (pi / 2, 0, 0)


def masonry():
    mat = finish("Limestone coping", "74675C", rough=0.87)
    tree = mat.node_tree
    bsdf = tree.nodes["Principled BSDF"]
    pos = make_node(tree, "NewGeometry").outputs["Position"]
    grain = noise(tree, pos, 145.0, 2.0)
    weather = noise(tree, pos, 2.4, 6.0)
    surface = calc(tree, "ADD", grain, weather)
    color = mix(tree, ramp(tree, surface, 0.48, 1.50), (0.021, 0.017, 0.016, 1), (0.21, 0.167, 0.112, 1))
    feed(tree, bsdf.inputs["Base Color"], color)
    bump = make_node(tree, "Bump")
    bump.inputs["Strength"].default_value = 0.64
    bump.inputs["Distance"].default_value = 0.006
    feed(tree, bump.inputs["Height"], surface)
    feed(tree, bsdf.inputs["Normal"], bump.outputs[0])
    return mat


def water_tank(parent):
    # The outline of a New York rooftop tank sits just outside the key light.
    m = Materials()
    tank = group("Cedar tank", parent, (-6.23, 3.98, 0))
    wood = [
        finish("Stave " + str(i), color, rough=0.75)
        for i, color in enumerate(("57392C", "714A32", "674933", "4D3328", "402D21"))
    ]
    radius = 1.37
    for i in range(60):
        a = i * pi / 30
        box(
            tank,
            wood[(i * i + 3 * i + 7) % 5],
            (radius * sin(a), -radius * cos(a), 2.88),
            (0.142, 0.088, 2.83),
            0.006,
            0.004,
            (0, 0, a),
            n=2,
        )
    for i, z in enumerate([1.53, 1.72, 1.94, 2.28, 2.65, 3.06, 3.56, 4.02, 4.25]):
        rim(tank, m.slate, (0, 0, z), 1.42, 0.026 if i in [0, 8] else 0.018, UP, 72)
    lathe(tank, m.graphite, (0, 0, 4.30), [(0.62, 0.048), (0.025, 1.53), (-0.03, 1.54)], PROFILE, 72)
    rim(tank, m.alloy, (0, 0, 4.30), 1.54, 0.019, UP, 72)
    cylinder(tank, m.slate, (0, 0, 1.40), 1.47, 0.142, 0.015, UP, 72)
    for side in [-1, 1]:
        for other in [-1, 1]:
            x, y = side * 0.94, other * 0.94
            box(tank, m.graphite, (x, y, 0.64), (0.127, 0.127, 1.41), 0.008)
            rod(tank, m.slate, (x, y, 1.33), (-x, y, 0.15), 0.029)
        rod(tank, m.slate, (1.48, -0.18 + side * 0.21, 0), (1.48, -0.18 + side * 0.21, 4.53), 0.025)
    for i in range(15):
        rod(tank, m.slate, (1.48, -0.39, i * 0.3 + 0.12), (1.48, 0.03, i * 0.3 + 0.12), 0.018)
    cylinder(tank, m.slate, (0, 0, 0.5), 0.13, 1.94, 0.012, UP)


def terrace():
    m = Materials()
    roof = group("Masonry parapet")
    stone = masonry()
    box(roof, m.graphite, (-4.24, 2.57, -1.72), (10.26, 6.54, 3.18), 0.018)
    for i in range(8):
        x = 0.33 - i * 1.34
        box(roof, stone, (x, -0.12, -0.102), (1.333, 1.62, 0.204), 0.013)
        box(roof, stone, (x, -0.325, -0.26), (1.333, 1.07, 0.119), 0.008)
        box(roof, m.slate, (x, -0.822, -0.225), (1.337, 0.143, 0.034), 0.004)
        for j in range(3):
            box(roof, stone, (x, -0.377, -0.55 - 0.454 * j), (1.33, 0.79, 0.447), 0.006)
        box(roof, stone, (x, -0.78, -1.03), (0.186, 0.18, 1.38), 0.014)
    box(roof, m.graphite, (-4.29, 3.5, -0.05), (10.31, 5.7, 0.099), 0.006)
    water_tank(roof)
    light("Service door", (-4.80, -1.08, 4.76), (-2.52, 0, 1.58), "FFD5A2", 648, 1.61, 0.73, 71)
    light("River skylight", (-0.1, -3.4, 9), (-2, 0, 2.5), "89AEFA", 820, 8.32, 7.0)
    light("Frosted roof hatch", (3.4, -2.61, 3.56), (-0.93, 0, 2.13), "A4DBFF", 288, 2.6, 1.13, 82)
    light("Window return", (-4.88, -2.56, 1.62), (-2.98, 0, 0.86), "FFC08A", 94, 1.13, 0.56, 58)
    light("Tank kicker", (-4.63, 2.84, 2.84), (-2, 0.1, 2.3), "FF7C41", 425, 0.84, 0.21, 74)
    light("East work light", (1.72, 3.65, 5.56), (-1, 0, 3.25), "95D9FF", 842, 1.5, 0.53, 89)
    light("Windows", (-1.15, -6.85, 2.0), (0, 0, 2.3), "FFE2BE", 142, 2.7, 1.74)
    light("Upper floors", (-4.8, -1.41, 7.04), (0.26, 0, 4.67), "FFC897", 634, 2.17, 1.02, 76)
    light("Uptown", (0.78, -3.1, 7.43), (2.17, 0, 6.49), "FFCB91", 461, 0.87, 1.32, 87)
    light(
        "Mast side", (3.71, 2.5, 8.2), (1.52, 0, 6.52), "9CCFFF", 346, 0.33, 1.03, 91
    ).visible_glossy = False
    light("Tank edge", (-8.53, 5.35, 6.70), (-6.4, 4.0, 3.6), "DCEDFF", 618, 1.27, 0.54, 67)
    light("Access light", (-4.11, 1.6, 0.18), (-6, 3.57, 2.1), "FF9346", 83, 0.41, 0.57, 68)


class Beacon:
    def __init__(self):
        m = Materials()
        mast = group("Aviation obstruction light")
        housing = finish("Bronze weather seal", "746553", 0.78, 0.36, 0.15, wear=0.49)
        brushed = finish("Machined steel", "84888B", 0.84, 0.308, 0.13, wear=0.44)
        cap = finish("Anti-slip steel", "675C50", 0.68, 0.47, 0.04, wear=0.62)
        cylinder(mast, cap, (0, 0, -0.043), 0.558, 0.086, 0.012, UP, 128)
        for r in [0.341, 0.37, 0.399, 0.428, 0.457, 0.486, 0.515, 0.54]:
            rim(mast, m.slate, (0, 0, -0.0025), r, 0.003, UP, 96)
        for z, r, d, material in [
            (-0.086, 0.569, 0.048, brushed),
            (-0.122, 0.543, 0.04, m.graphite),
            (-0.154, 0.498, 0.041, housing),
            (-0.184, 0.395, 0.038, m.slate),
            (-0.505, 0.395, 0.071, m.slate),
            (-0.552, 0.476, 0.049, housing),
            (-0.593, 0.535, 0.045, brushed),
            (-0.637, 0.516, 0.075, m.graphite),
            (-0.68, 0.541, 0.027, brushed),
            (-0.749, 0.49, 0.137, brushed),
            (-0.832, 0.522, 0.052, housing),
            (-0.986, 0.447, 0.297, m.slate),
        ]:
            cylinder(mast, material, (0, 0, z), r, d, 0.007, UP, 96)
        for z in [-0.025, -0.052, -0.151, -0.517, -0.62, -0.706, -0.76, -0.805, -0.88, -0.961, -1.01]:
            radius = (
                0.557
                if z > -0.08
                else 0.493
                if z > -0.2
                else 0.396
                if z > -0.55
                else 0.527
                if z > -0.7
                else 0.49
                if z > -0.85
                else 0.448
            )
            rim(mast, m.brass if z in [-0.052, -0.62] else m.graphite, (0, 0, z), radius, 0.006, UP, 84)
        # A prismatic marine lens, with independent emitters to cast coloured
        # spill onto the shade, the flange, and the underside of Telly's feet.
        glass = finish("Prismatic lens", "4D2114", 0.19, 0.163, 0.78, 4.44)
        p = glass.node_tree.nodes["Principled BSDF"]
        self.color = p.inputs["Emission Color"]
        self.emission = p.inputs["Emission Strength"]
        lens = [(0.157, 0.308)]
        for i in range(14):
            y = 0.151 - 0.022 * i
            lens.extend([(y, 0.311), (y - 0.014, 0.328), (y - 0.021, 0.325)])
        lens.append((-0.162, 0.307))
        lathe(mast, glass, (0, 0, -0.338), lens, PROFILE, 104)
        self.glow = []
        self.strips = []
        for i in range(8):
            a = (i + 0.5) * pi / 4
            x, y = sin(a), -cos(a)
            cylinder(mast, brushed, (0.417 * x, 0.417 * y, -0.354), 0.021, 0.424, 0.002, UP, 16)
            for z in [-0.17, -0.53]:
                cylinder(mast, housing, (0.417 * x, 0.417 * y, z), 0.036, 0.063, 0.002, UP, 6)
            for z in [-0.087, -0.644, -0.748]:
                r = 0.569 if z > -0.1 else 0.516 if z > -0.67 else 0.49
                box(mast, m.shiny, (x * r, y * r, z), (0.039, 0.021, 0.024), 0.004, 0.004, (0, 0, a), n=3)
            self.glow.append(point("Lens spill", (0.35 * x, 0.35 * y, -0.338), "FF4223", 1.0, 0.096).data)
        lathe(
            mast,
            housing,
            (0, 0, -1.09),
            [(0.04, 0.492), (-0.07, 0.516), (-0.92, 0.777), (-1.8, 0.86)],
            PROFILE,
            80,
        )
        for i in range(16):
            a = i * pi / 8
            x, y = sin(a), -cos(a)
            rib = group("Rib", mast, rot=(0, 0, a))
            box(rib, brushed, (0, -0.691, -1.63), (0.071, 0.168, 1.31), 0.013, 0.013, (-0.273, 0, 0))
            box(rib, m.brass, (0, -0.773, -1.63), (0.021, 0.024, 1.30), 0.005, 0.005, (-0.273, 0, 0))
            if i % 2 == 0:
                self.strips.append(
                    light(
                        "Crown flood",
                        (0.96 * x, 0.96 * y, -1.71),
                        (0.53 * x, 0.53 * y, -0.79),
                        "FFB367",
                        24,
                        0.11,
                        0.32,
                        57,
                    ).data
                )
        self.rim = light("Beacon return", (0, -0.89, -0.18), (0, 0, 0.2), "98EFDD", 0, 0.78, 0.19, 84).data
        self.controls = [
            (self.color, "default_value"),
            (self.emission, "default_value"),
            (self.rim, "energy"),
        ]
        for lamp in self.glow + self.strips:
            self.controls.extend([(lamp, "color"), (lamp, "energy")])
        light("West tower", (-3.86, -1.67, 4.21), (0, 0, 0.81), "FFD49E", 637, 1.39, 0.96, 72)
        light("Searchlight", (-7.25, -2.26, 4.97), (-5.4, 0, 2.4), "FFD08E", 327, 1.14, 0.28, 76)
        light("South tower", (-4.37, 3.11, 4.57), (-4, 0, 2.5), "84C3FF", 477, 0.32, 1.31, 71)
        light("Floodlight", (2.42, 2.64, 3.61), (0, 0, 1.05), "94CDFF", 884, 1.56, 0.51, 75)
        light("City blue", (0.32, -0.45, 7.45), (0, 0, 1), "779EF1", 552, 6.12, 6.1)
        light("Top floors", (3.32, -2.93, 1.4), (0, 0, 0.45), "86B9FE", 197, 2.11, 3.43)
        light("Sunset stripe", (-2.48, 2.57, 1.36), (0, 0, 1.41), "FF8540", 242, 0.43, 1.61)
        light("Observation deck", (-0.82, -4.63, 2.1), (0, 0, 0.93), "FFE1B9", 29, 1.18, 0.14)
        light("Window", (-1.31, -4.66, 1.55), (0, 0, 0.88), "FFDFBD", 18, 0.16, 1.46)

    def animate(self, f):
        on = ease(f, landing, landing + 5)
        flash = pulse(f, landing, landing + 17)

        def blend(a, b, t):
            return tuple(x + (y - x) * t for x, y in zip(linear(a), linear(b)))

        c = blend("FF2A0D", "67FFE1", on)
        self.color.default_value = (*c, 1.0)
        self.emission.default_value = 2.5 + 1.4 * on + 8 * flash
        for lamp in self.glow:
            lamp.color = c
            lamp.energy = 0.64 + 1.21 * on + 3.41 * flash
        self.rim.energy = 4.58 * on + 29.0 * flash
        change = ease(f, landing + 5, landing + 22)
        for lamp in self.strips:
            lamp.color = blend("FFC08D", "40E5C6", change)
            lamp.energy = 9.55 + 9 * change + 7.1 * flash
