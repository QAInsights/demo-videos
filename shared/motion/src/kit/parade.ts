import { spring } from "remotion";
import { parade as c } from "../tokens/parade";
import { tokens } from "../tokens";
export const pop = (frame: number, duration = c.enter) =>
  spring({
    frame,
    durationInFrames: duration,
    fps: tokens.fps,
    config: tokens.spring.playful,
  });
export const colors = [c.blue, c.red, c.yellow, c.green];
export const spark =
  "M0 -1 Q.08 -.08 1 0 Q.08 .08 0 1 Q-.08 .08 -1 0 Q-.08 -.08 0 -1";
