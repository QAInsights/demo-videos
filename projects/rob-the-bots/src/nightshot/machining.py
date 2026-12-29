"""Physical materials and a small library of machined parts. All distances are metres."""

from functools import lru_cache
from math import cos, pi, radians, sin
from pathlib import Path

import bpy
from mathutils import Quaternion, Vector

HERE = Path(__file__).resolve().parent
UP = (-pi / 2, 0, 0)
SIDE = (0, 0, pi / 2)
ZERO = (0.0, 0.0, 0.0)


def linear(h):
    return tuple((int(h[i : i + 2], 16) / 255) ** 2.2 for i in (0, 2, 4))


def make_node(tree, kind):
    return tree.nodes.new("ShaderNode" + kind)


def feed(tree, plug, value):
    if isinstance(value, bpy.types.NodeSocket):
        tree.links.new(value, plug)
    else:
        plug.default_value = value


def calc(tree, op, a, b):
    node = make_node(tree, "Math")
    node.operation = op
    feed(tree, node.inputs[0], a)
    feed(tree, node.inputs[1], b)
    return node.outputs[0]


def noise(tree, coordinate, scale, detail=2.0):
    tex = make_node(tree, "TexNoise")
    feed(tree, tex.inputs[0], coordinate)
    tex.inputs["Scale"].default_value = scale
    tex.inputs["Detail"].default_value = detail
    tex.inputs["Roughness"].default_value = 0.63
    return tex.outputs[0]


def mix(tree, amt, a, b, method="MIX"):
    node = make_node(tree, "MixRGB")
    node.blend_type = method
    for i, n in enumerate((amt, a, b)):
        feed(tree, node.inputs[i], n)
    return node.outputs[0]


def ramp(tree, value, low, high, low_val=0.0, high_val=1.0):
    m = make_node(tree, "MapRange")
    for i, v in enumerate((value, low, high, low_val, high_val)):
        feed(tree, m.inputs[i], v)
    return m.outputs[0]


def load_image(path, color=True):
    img = bpy.data.images.load(str(HERE / path), check_existing=True)
    if not color:
        img.colorspace_settings.name = "Non-Color"
    return img


def texture(tree, path, vector, color=True, extend="REPEAT"):
    n = make_node(tree, "TexImage")
    n.image = load_image(path, color)
    n.extension = extend
    feed(tree, n.inputs[0], vector)
    return n.outputs[0]


@lru_cache(None)
def finish(name, hue, metallic=0.0, rough=0.35, coat=0.0, emission=0.0, wear=0.0):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    tree = mat.node_tree
    shader = tree.nodes.get("Principled BSDF")
    color = (*linear(hue), 1)
    mat.diffuse_color = color
    shader.inputs["Base Color"].default_value = color
    shader.inputs["Metallic"].default_value = metallic
    shader.inputs["Roughness"].default_value = rough
    shader.inputs["Coat Weight"].default_value = coat
    shader.inputs["Coat Roughness"].default_value = 0.175
    if emission:
        shader.inputs["Emission Color"].default_value = color
        shader.inputs["Emission Strength"].default_value = emission
        mat.cycles.emission_sampling = "NONE"
    if wear:
        pos = make_node(tree, "TexCoord").outputs["Object"]
        broad = noise(tree, pos, 8, 4)
        fine = noise(tree, pos, 460, 1.25)
        roughness = calc(
            tree,
            "ADD",
            ramp(tree, broad, 0.23, 0.78, rough - 0.08 * wear, rough + 0.09 * wear),
            ramp(tree, fine, 0.23, 0.76, -0.047 * wear, 0.084 * wear),
        )
        feed(tree, shader.inputs["Roughness"], roughness)
        finepaint = calc(tree, "ADD", calc(tree, "MULTIPLY", broad, 0.33), fine)
        # Pitting accumulates on the rolled edges of the powder coat.
        normal = make_node(tree, "TexCoord").outputs["Normal"]
        sep = make_node(tree, "SeparateXYZ")
        feed(tree, sep.inputs[0], normal)
        ax, ay, az = (calc(tree, "ABSOLUTE", s, 0.0) for s in sep.outputs)
        edge = calc(tree, "MAXIMUM", calc(tree, "MAXIMUM", ax, ay), az)
        wear_lines = calc(tree, "ADD", finepaint, ramp(tree, edge, 0.735, 0.97, 0.165, 0))
        wear_lines = calc(
            tree, "ADD", wear_lines, ramp(tree, noise(tree, pos, 49, 2.5), 0.235, 0.795, -0.14, 0.146)
        )
        nicks = ramp(tree, wear_lines, 0.943, 0.989, 0, wear)
        # A few hairline scuffs break the uniform clearcoat and expose the undercoat.
        scratch = make_node(tree, "TexVoronoi")
        scratch.feature = "DISTANCE_TO_EDGE"
        feed(tree, scratch.inputs["Vector"], pos)
        scratch.inputs["Scale"].default_value = 21.0
        line = ramp(tree, scratch.outputs["Distance"], 0.002, 0.028, 1.0, 0.0)
        mask = ramp(tree, noise(tree, pos, 33, 3.25), 0.61, 0.71, 0, wear)
        scuffs = calc(tree, "MULTIPLY", line, mask)
        damage = calc(tree, "MAXIMUM", scuffs, nicks)
        dusty = mix(tree, ramp(tree, broad, 0.25, 0.7, 0, 0.16 * wear), color, (0.055, 0.036, 0.031, 1))
        coatcolor = mix(tree, damage, dusty, (0.128, 0.105, 0.089, 1))
        feed(tree, shader.inputs["Base Color"], coatcolor)
        feed(tree, shader.inputs["Coat Weight"], ramp(tree, damage, 0, 1, coat, 0.018))
        feed(tree, shader.inputs["Metallic"], ramp(tree, damage, 0, 1, metallic, 0.84))
        bump = make_node(tree, "Bump")
        bump.inputs["Strength"].default_value = 0.31 * wear
        bump.inputs["Distance"].default_value = 0.0006
        feed(tree, bump.inputs["Height"], calc(tree, "SUBTRACT", fine, damage))
        feed(tree, shader.inputs["Normal"], bump.outputs[0])
    return mat


def enamel(hue, rich=True):
    return finish("Stove enamel " + hue, hue, 0.37, 0.328, 0.292, 0, 0.95 if rich else 0.0)


# Geometric centre at the origin. Local front axis is -Y, looking towards camera.
def group(name, parent=None, loc=ZERO, rot=ZERO, mesh=None):
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    if parent:
        obj.parent = parent
    obj.location = loc
    obj.rotation_euler = rot
    if mesh is None:
        obj.empty_display_size = 0.052
    return obj


def raw_mesh(name, verts, faces, mat, flat=()):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts, [], faces)
    mesh.materials.append(mat)
    mesh.polygons.foreach_set("use_smooth", [True] * len(faces))
    for i in flat:
        mesh.polygons[i].use_smooth = False
    mesh.update()
    return mesh


def rounded(w, h, r, segments=8):
    a, b = w * 0.5, h * 0.5
    r = max(0.00001, min(a - 0.00001, b - 0.00001, r))
    return [
        (
            sx * (a - r) + r * cos(k * pi / 2 + i * pi / (2 * segments)),
            sz * (b - r) + r * sin(k * pi / 2 + i * pi / (2 * segments)),
        )
        for k, (sx, sz) in enumerate(((1, 1), (-1, 1), (-1, -1), (1, -1)))
        for i in range(segments + 1)
    ]


def extrude(name, rows, mat, closed=False):
    verts = [(x, y, z) for y, ring in rows for x, z in ring]
    count = len(rows[0][1])
    faces = []
    for j in range(len(rows) if closed else len(rows) - 1):
        base = j * count
        link = ((j + 1) % len(rows)) * count
        for i in range(count):
            after = (i + 1) % count
            faces.append((base + i, base + after, link + after, link + i))
    if not closed:
        faces.append(tuple(reversed(range(count))))
        faces.append(tuple(range(len(verts) - count, len(verts))))
    return raw_mesh(name, verts, faces, mat, () if closed else (-2, -1))


def profile(depth, bevel, steps):
    bevel = min(depth * 0.49, bevel)
    if bevel <= 0:
        return [(depth / 2, 0), (-depth / 2, 0)]
    a = [i * pi / (2 * steps) for i in range(steps + 1)]
    back = [(depth / 2 - bevel + bevel * cos(t), bevel * (1 - sin(t))) for t in a]
    return back + [(-y, r) for y, r in reversed(back)]


@lru_cache(None)
def _box(dims, r, bevel, mat, segments):
    w, d, h = dims
    bevel = min(w * 0.48, h * 0.48, r * 0.98, bevel)
    steps = 5 if bevel > 0.014 else 3 if bevel > 0.002 else 2
    return extrude(
        "Casing",
        [
            (y, rounded(w - 2 * offset, h - 2 * offset, r - offset, segments))
            for y, offset in profile(d, bevel, steps)
        ],
        mat,
    )


def box(parent, mat, loc, dims, r=0.01, b=None, rot=ZERO, name="Casing", n=6):
    if b is None:
        b = r
    return group(name, parent, loc, rot, _box(dims, r, b, mat, n))


@lru_cache(None)
def _lathe(rows, mat, n, loop):
    ring = [(cos(i * 2 * pi / n), sin(i * 2 * pi / n)) for i in range(n)]
    return extrude("Machined", [(y, [(x * r, z * r) for x, z in ring]) for y, r in rows], mat, loop)


def lathe(parent, mat, loc, rows, rot=ZERO, n=40, loop=False, name="Bushing"):
    return group(name, parent, loc, rot, _lathe(tuple(rows), mat, n, loop))


def cylinder(parent, mat, loc, r, d, b=0.002, rot=ZERO, n=32, name="Shaft"):
    rings = [(y, r - delta) for y, delta in profile(d, min(r * 0.42, b), 4 if b > 0.004 else 2)]
    return lathe(parent, mat, loc, rings, rot, n, name=name)


def rim(parent, mat, loc, r, bead, rot=ZERO, n=48):
    rings = [(bead * cos(2 * pi * i / 10), r + bead * sin(2 * pi * i / 10)) for i in range(10)]
    return lathe(parent, mat, loc, rings, rot, n, True, "Trim")


def ball(parent, mat, loc, r, n=28):
    rings = [(r * cos(i * pi / (n // 2)), r * sin(i * pi / (n // 2))) for i in range(1, n // 2)]
    return lathe(parent, mat, loc, rings, n=n, name="Ball")


def rod(parent, mat, a, b, r, sides=20):
    a, b = Vector(a), Vector(b)
    v = b - a
    obj = cylinder(parent, mat, tuple((a + b) / 2), r, v.length, min(0.0025, r * 0.13), n=sides)
    obj.rotation_euler = Vector((0, -1, 0)).rotation_difference(v).to_euler()
    return obj


def follow(obj, loc, target, roll=0):
    obj.location = loc
    obj.rotation_euler = (
        (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y") @ Quaternion((0, 0, 1), roll)
    ).to_euler()


def light(name, position, target, hue, watts, size, depth=None, spread=165):
    data = bpy.data.lights.new(name, "AREA")
    data.shape = "RECTANGLE" if depth else "DISK"
    data.size = size
    if depth:
        data.size_y = depth
    data.color = linear(hue)
    data.energy = watts
    data.spread = radians(spread)
    obj = group(name, mesh=data)
    follow(obj, position, target)
    return obj


def point(name, loc, hue, watts, radius, parent=None):
    data = bpy.data.lights.new(name, "POINT")
    data.energy = watts
    data.shadow_soft_size = radius
    data.color = linear(hue)
    return group(name, parent, loc, mesh=data)
