"""Render articulated takes on the 60fps edit clock. Cycles samples the rig during the shutter."""

import argparse
import json
import time
from pathlib import Path

import bpy
import numpy as np
from machining import HERE
from photography import Street, setup

edit = json.loads((HERE / "timing.json").read_text())
ranges = {
    "street": (0, edit["climbAt"]),
    "stack": (edit["climbAt"], edit["crownAt"]),
    "roof": (edit["crownAt"], edit["length"]),
    "vertigo": (edit["length"], edit["picker"]),
    "lift": (edit["lift"], edit["dive"]),
    "dive": (edit["dive"], edit["home"]),
    "parade": (edit["home"], edit["home"] + edit["fps"]),
    "home": (edit["home"], edit["end"]),
}


def rig_channels(shot):
    for obj in bpy.context.scene.objects:
        if obj.type in {"EMPTY", "CAMERA"}:
            yield obj, "location"
            yield obj, "rotation_euler"
            yield obj, "scale"
    camera = bpy.context.scene.camera.data
    yield camera, "lens"
    yield camera.dof, "focus_distance"
    for bot in shot.bots:
        for output in bot.eyes[1:]:
            yield output, "default_value"
    yield from getattr(shot, "controls", ())


def animate(rig, channels, frames):
    # Only moving parts need animation data. Sampling in local coordinates
    # lets Cycles track the rigid transforms of the hands, knees and boots.
    poses = []
    for f in frames:
        rig(float(f))
        poses.append([np.atleast_1d(getattr(item, key)).copy() for item, key in channels])
    actions = {}
    for (item, key), values in zip(channels, zip(*poses)):
        values = np.array(values)
        if key == "rotation_euler":
            values = np.unwrap(values, axis=0)
        for index, curve in enumerate(values.T):
            if np.ptp(curve) < 1e-7:
                continue
            target = item.id_data
            if target not in actions:
                action = bpy.data.actions.new(target.name + " performance")
                target.animation_data_create().action = action
                actions[target] = action
            channel = actions[target].fcurves.new(item.path_from_id(key), index=index)
            points = channel.keyframe_points
            points.add(len(frames))
            points.foreach_set("co", np.column_stack((frames, curve)).astype("float32").ravel())
            for p in points:
                p.interpolation = "LINEAR"
            channel.update()
    # The Blender 4.5 legacy fcurve accessor creates a slot on the first
    # channel. Bind that slot explicitly so the scene also plays when reopened.
    for target, action in actions.items():
        target.animation_data.action_slot = action.slots[0]


def render(args):
    start, end = ranges[args.shot]
    scene = setup(args.width, args.spp, args.device, args.shutter)
    scene.render.fps = edit["fps"]
    scene.frame_start, scene.frame_end = start, end - 1
    if args.shot == "street":
        shot = Street(scene, 18)

        def pose(f):
            shot.pose(f * 24 / edit["fps"])
    elif args.shot in ("vertigo", "lift", "dive", "parade", "home"):
        from flight import Flyby, Home, Lift, Parade, Vertigo

        shot = {"vertigo": Vertigo, "lift": Lift, "dive": Flyby, "parade": Parade, "home": Home}[args.shot](
            scene
        )
        pose = shot.pose
    else:
        from highrise import Crown, Stack

        shot = (Stack if args.shot == "stack" else Crown)(scene)
        pose = shot.pose
    if args.shutter or args.save:
        animate(pose, list(rig_channels(shot)), np.arange(start - 1, end + 1))
    if args.save:
        (HERE / "scene").mkdir(exist_ok=True)
        scene.frame_set(start)
        scene.render.filepath = f"//../frames/animation/{args.shot}-###"
        bpy.ops.wm.save_as_mainfile(filepath=str(HERE / "scene" / f"{args.shot}-animated.blend"))
    folder = HERE / args.out
    folder.mkdir(exist_ok=True, parents=True)
    for f in args.frames or range(start, end, args.step):
        output = folder / f"{args.shot}-{f:03d}.exr"
        if output.exists() and not args.replace:
            continue
        started = time.perf_counter()
        scene.frame_set(f)
        if not args.shutter and not args.save:
            pose(float(f))
        # Skip fully transparent sky. Retain the full-size RGBA canvas for
        # registration with the backplate, including a margin for the shutter.
        if args.shot == "home":
            # Projected bounds of Telly's mesh, with margin for the shutter.
            # His shadow and the blue spill are drawn on the parade in post.
            scene.render.use_border = True
            t = f - edit["home"]
            scene.render.border_min_x = 0.455 if t < 18 else 0.355
            scene.render.border_max_x = 0.81 if t < 42 else 0.66
            scene.render.border_min_y = 0.265 if t < 18 else 0.05
            scene.render.border_max_y = 1.0 if t < 18 else (0.78 if t < 42 else 0.59)
        elif args.shot == "parade":
            scene.render.use_border = True
            scene.render.border_max_y = 0.52
        elif args.shot == "lift":
            scene.render.use_border = True
            scene.render.border_min_x = 0.30 if f < edit["lift"] + 81 else 0.0
            scene.render.border_max_x = 0.88 if f < edit["lift"] + 81 else 1.0
        elif args.shot == "vertigo":
            scene.render.use_border = True
            scene.render.border_min_x = 0.24
            scene.render.border_max_x = 0.76
            scene.render.border_max_y = 0.85
        elif args.shot == "stack":
            scene.render.use_border = True
            scene.render.border_max_x = 0.765
        elif args.shot == "roof":
            scene.render.use_border = f >= edit["land"]
            if scene.render.use_border:
                scene.render.border_min_x = 0.475
                scene.render.border_max_y = 0.895
        scene.render.filepath = str(output.with_suffix(".partial.exr"))
        bpy.ops.render.render(write_still=True)
        Path(scene.render.filepath).replace(output)
        print("rendered", output.name, round(time.perf_counter() - started, 2), "s", flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("shot", choices=ranges.keys())
    parser.add_argument("frames", nargs="*", type=int)
    parser.add_argument("--step", type=int, default=1)
    parser.add_argument("--width", type=int, default=1920)
    parser.add_argument("--spp", type=int, default=12)
    parser.add_argument("--shutter", type=float, default=0.43)
    parser.add_argument("--out", default="frames/animation")
    parser.add_argument("--device", choices=["cpu", "gpu"], default="cpu")
    parser.add_argument("--replace", action="store_true")
    parser.add_argument("--save", action="store_true")
    render(parser.parse_args())
