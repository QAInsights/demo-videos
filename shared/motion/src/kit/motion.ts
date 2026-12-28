import { Easing, interpolate, spring } from "remotion";
import { tokens } from "../tokens";

export const exitFrames = (entry: number) =>
  Math.round(entry * tokens.exitRatio);

/** Spring from 0 to 1. Use it for entries. */
export function enter(
  frame: number,
  duration: number = tokens.duration.normal,
  config: keyof typeof tokens.spring = "smooth",
) {
  return spring({
    frame,
    fps: tokens.fps,
    config: tokens.spring[config],
    durationInFrames: duration,
  });
}

/** Eased progress from 0 to 1. Use it for exits and sweeps. */
export function progress(frame: number, duration: number) {
  return interpolate(frame, [0, duration], [0, 1], {
    easing: Easing.bezier(...tokens.ease),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}
