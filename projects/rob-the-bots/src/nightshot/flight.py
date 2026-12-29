"""Second act. All directions, including the cameras, use the edit clock."""

from math import cos, pi, sin

from blocking import (
    edit,
    finale_camera,
    flyby_camera,
    flyby_position,
    home_position,
    lift_camera,
    pulse,
    ramp,
    recoil,
)
from highrise import character, springboard, track
from machining import UP, ball, box, cylinder, finish, group, light, point, rim, rod
from photography import Street, blink, march_lights
from rooftop import Beacon, terrace
from telly import Bot


class Vertigo:
    """Look over the edge, catch the camera's eye, and shrug."""

    def __init__(self, scene):
        self.scene = scene
        self.lamp = Beacon()
        self.lamp.animate(edit["length"])
        self.bots = [character(0)]

    def pose(self, frame):
        f = frame - edit["length"]
        bot = self.bots[0]
        peek = pulse(f, -26, 61)
        up = ramp(f, 39, 65)
        settle = recoil(f, 64)
        shrug = ramp(f, 84, 112) * (1 - ramp(f, 169, 206))
        tilt = pulse(f, 109, 193)
        scan = ramp(f, 12, 32) - ramp(f, 40, 52)
        compress = 0.054 * peek + 0.031 * pulse(f, 35, 61) + 0.036 * pulse(f, 76, 99)
        arms = {}
        for side in (-1, 1):
            raise_arm = shrug + 0.14 * pulse(f, 107 + side * 6, 138 + side * 6)
            arms[side] = (
                -0.089 - 0.12 * raise_arm,
                0.24 + peek * 0.46 + (1.49 + side * 0.055) * raise_arm,
                0.49 + 0.16 * raise_arm,
            )
        bot.pose(
            (0, 0, -compress),
            {s: (0.028 * s, compress, 0) for s in (-1, 1)},
            torso=(0.187 + 0.21 * peek - 0.416 * up, -0.043 * shrug, -0.04),
            head=(
                0.115 + 0.19 * peek - 0.705 * up - 0.073 * settle + 0.039 * shrug,
                -0.065 * up + 0.22 * tilt,
                0.033 - 0.16 * scan + 0.02 * up,
            ),
            arms=arms,
            lean=0.16 * peek - 0.087 * settle,
            yaw=-0.30 + 0.21 * up,
            blink=blink(f / 2.5, [17.7, 36.1, 72.2, 93.5]),
            gaze=0.007 - 0.035 * scan - 0.01 * up + 0.016 * tilt,
        )
        for side in (-1, 1):
            bot.arms[side][1].rotation_euler.y -= side * 0.40 * shrug
            bot.hands[side].rotation_euler.x -= 0.39 * shrug
            bot.hands[side].rotation_euler.y -= side * 0.26 * shrug
            bot.hands[side].rotation_euler.z += side * 1.06 * shrug
        progress = ramp(f, -32, 237)
        camera = (-1.76 + 1.24 * progress, -5.07 + 0.64 * progress, 6.01 - 0.34 * progress)
        target = (0, 0, 1.36 + 0.12 * up)
        focal = 43.2 + 5.9 * progress + 8.1 * ramp(f, 205, 240)
        track(self.scene, (camera, target, focal), (0, -0.17, 1.45), 3.85)


class Hover(Bot):
    """Violet enamel, three ivory fingers, one wink and three graduated cyan bands."""

    def __init__(self):
        super().__init__("Telly • Hover", "tv", "8C7BF2", "wink", hero=True, brightness=6.5)

    def build_base(self):
        housing = group("Hover drive", self.torso, (0, 0, -0.21))
        m = self.m
        plasma = finish("Hover plasma", "55D8FF", 0.19, 0.21, 0.56, 7.7)
        blue = finish("Ionisation bands", "29B8FF", 0.05, 0.14, 0.22, 5.8)
        for z, r, height, surface in [
            (-0.043, 0.215, 0.088, m.graphite),
            (-0.091, 0.185, 0.061, m.slate),
            (-0.118, 0.237, 0.046, m.alloy),
            (-0.140, 0.225, 0.037, m.graphite),
            (-0.163, 0.198, 0.029, plasma),
            (-0.182, 0.161, 0.018, m.shiny),
        ]:
            cylinder(housing, surface, (0, 0, z), r, height, 0.007, UP, 64)
        for i in range(28):
            a = pi * i / 14
            box(
                housing,
                m.gasket,
                (0.209 * sin(a), -0.209 * cos(a), -0.056),
                (0.016, 0.018, 0.041),
                0.005,
                0.004,
                (0, 0, a),
            )
        self.jets = []
        for index, radius in enumerate((0.142, 0.073)):
            ring = group("Ion band", housing, (0, 0, -0.236 - 0.066 * index))
            rim(ring, blue, (0, 0, 0), radius, 0.011 - 0.003 * index, UP, 64)
            self.jets.append(ring)
        self.glow = point("Hover spill", (0, 0, -0.209), "43C6FF", 7.8, 0.13, housing).data

    def build_hand(self, s, hand):
        if s < 0:
            return super().build_hand(s, hand)
        m = self.m
        ball(hand, m.slate, (0, 0, -0.016), 0.047)
        box(hand, self.paint, (0, 0, -0.099), (0.187, 0.106, 0.163), 0.049, 0.036, n=9)
        cylinder(hand, m.graphite, (0, 0, -0.043), 0.082, 0.058, 0.014, UP)
        cylinder(hand, m.shiny, (0, 0, -0.050), 0.083, 0.012, 0.003, UP)
        for i in (-1, 0, 1):
            joint = (i * 0.058, 0, -0.16)
            tip = (i * 0.079, -0.006, -0.263 + 0.027 * abs(i))
            ball(hand, m.slate, joint, 0.028)
            rod(hand, m.porcelain, joint, tip, 0.022)
            ball(hand, m.porcelain, tip, 0.022)
        ball(hand, m.graphite, (0.083, -0.024, -0.109), 0.042)

    def fly(self, f, location, bank, yaw, pitch, wave, gaze, opening, thrust):
        # Bend the forearm independently so the palm stays upright through the wave.
        arms = {
            -1: (-0.18 - 0.46 * thrust, 0.32 + 0.56 * thrust, 0.48),
            1: (-0.18, 1.32 - 0.64 * thrust, 0.07),
        }
        self.pose(
            location,
            {},
            torso=(pitch, bank, 0.048 * sin(0.09 * f)),
            head=(-0.59 * pitch - 0.058, -0.32 * bank + 0.052 * sin(0.106 * f), 0.038),
            arms=arms,
            lean=0.21 * thrust,
            yaw=yaw,
            gaze=gaze,
            blink=opening,
        )
        _, elbow = self.arms[1]
        elbow.rotation_euler.y = -1.26 + 0.69 * thrust
        self.hands[1].rotation_euler = (0.06, -0.54 + 0.34 * wave, 0.06)
        for i, ring in enumerate(self.jets):
            cycle = sin(0.197 * f - 0.76 * i)
            ring.location.z = -0.237 - 0.068 * i - (0.012 + 0.006 * i) * cycle - (0.054 + 0.079 * i) * thrust
            scale = 1 + (0.054 + 0.03 * i) * cycle
            ring.scale = (scale, scale, 1.0)
        self.glow.energy = 7.8 + 2.2 * sin(0.197 * f) + 9 * thrust


class Lift:
    def __init__(self, scene):
        self.scene = scene
        self.lamp = Beacon()
        self.lamp.animate(edit["length"])
        self.bots = [Hover()]
        self.controls = [(self.bots[0].glow, "energy")]

    def pose(self, frame):
        f = frame - edit["lift"]
        ignite = ramp(f, 0, 24)
        squat = pulse(f, 54, 84)
        rush = max(0, (f - 75) / 27) ** 2
        bank = ramp(f, 66, 91)
        x = 0.068 * sin(f * 0.068) - 3.11 * rush
        y = -0.11 * ignite - 1.70 * rush
        z = -0.051 + 0.254 * ignite + 0.054 * sin(0.12 * f) - 0.142 * squat + 1.21 * rush
        self.bots[0].fly(
            f,
            (x, y, z),
            0.084 * sin(f * 0.086) - 0.34 * bank,
            -0.210 + 0.22 * ignite - 0.68 * bank,
            0.26 - 0.31 * ignite + 0.25 * bank,
            sin(0.166 * f),
            0.014 - 0.032 * bank,
            blink(f / 2.5, [6.0, 27.4]),
            bank,
        )
        track(self.scene, lift_camera(frame), (x, -0.26 + y, 1.28 + z), 3.25)


class Flyby:
    def __init__(self, scene):
        self.scene = scene
        terrace()
        self.bots = [Hover(), character(6), character(2), character(1)]
        self.controls = [(self.bots[0].glow, "energy")]
        self.heights = [springboard(bot) for bot in self.bots[1:]]
        light("West windows", (2.31, -7.4, 4.25), (0, -3.4, 4.7), "FFDEBF", 487, 2.06, 0.95)
        light("East windows", (-4.83, -10.3, 6.03), (-2, -6.2, 3.6), "ACD8FF", 401, 1.48, 0.46)
        light(
            "Warm streetlamp", (-3.4, -8.8, 3.82), (0.07, -4.8, 2.3), "FFEAD7", 507, 1.35, 0.96, 89
        ).visible_glossy = False
        light("Sky rim", (0.28, -2.17, 5.51), (-1, -6.28, 2.41), "A9CCFF", 491, 1.37, 0.47, 89)

    def pose(self, frame):
        f = frame - edit["dive"]
        hero, red, blue, green = self.bots
        x, y, z = flyby_position(frame)
        bank = ramp(f, 16, 63)
        hero.fly(
            f,
            (x, y, z),
            0.40 - 0.82 * bank,
            -0.35 + 0.31 * bank,
            0.64 - 0.65 * bank,
            sin(0.26 * f),
            -0.025,
            1.0,
            0.92 - 0.52 * pulse(f, 31, 85),
        )
        base = self.heights[1] * 0.969
        for i, (bot, pos, scale, level) in enumerate(
            [
                (red, -2.87, 0.94, 0),
                (blue, -0.41, 0.969, 0),
                (green, -0.41, 0.88, base),
            ]
        ):
            turn = ramp(f, 23 - i * 4, 76)
            arms = {s: (0.18, 1.87 + 0.31 * cos(0.217 * f + i + s), 0.46) for s in (-1, 1)}
            bot.pose(
                (pos, 0, level),
                {s: (0.02 * s, 0, 0) for s in (-1, 1)},
                head=(-0.24 + 0.32 * turn if bot != blue else 0, 0, 0.32 - 0.62 * turn if bot != blue else 0),
                arms=arms,
                scale=scale,
                yaw=0.15 if bot != blue else -0.15,
                gaze=0.027 - 0.054 * turn,
                blink=blink(f / 2.5, [7 + i * 3]),
            )
        track(self.scene, flyby_camera(frame), (x, y - 0.21, z + 1.22), 4.67)


def street_lens(scene):
    track(scene, finale_camera(), (0, -0.3, 1.31), 2.16)


class Parade(Street):
    """One seamless pass for the seventeen marching robots behind Telly."""

    def __init__(self, scene):
        super().__init__(scene, 18, conveyor=True)
        light("Counter window", (-3.1, -2.51, 3.32), (-2, 0.2, 1.06), "FFD0AE", 155, 2.2, 1.8)

    def pose(self, frame):
        super().pose((frame - edit["home"]) / edit["fps"])

    def camera(self, f, y):
        street_lens(self.sc)


class Home:
    """Telly's own pass keeps the landing and wave independent of the gait loop."""

    def __init__(self, scene):
        self.scene = scene
        march_lights()
        light("Awning bounce", (-1.66, -3.87, 2.19), (0, 0, 1.16), "DFF1FF", 112, 2.1, 1.24)
        self.bots = [Hover()]
        self.controls = [(self.bots[0].glow, "energy")]

    def pose(self, frame):
        f = frame - edit["home"]
        approach = 1 - ramp(f, 0, 46)
        glance = pulse(f, 58, 134)
        tilt = -0.26 * approach + 0.12 * recoil(f, 37) + 0.045 * sin(f * pi / 30)
        yaw = -0.44 * approach + 0.15 * glance - 0.05
        wave = sin(2 * pi * (f - 9) / 64)
        self.bots[0].fly(
            f,
            home_position(frame),
            tilt,
            yaw,
            0.21 * approach - 0.028 + 0.05 * recoil(f, 42),
            wave,
            -0.022 * approach + 0.012 * glance,
            blink(f / 2.5, [16.8, 53.0, 79.5]),
            0.46 * approach,
        )
        street_lens(self.scene)
