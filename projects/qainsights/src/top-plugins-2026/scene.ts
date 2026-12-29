import { spring } from "remotion";
import { parade as c } from "../../../../shared/motion/src/tokens/parade";
import { tokens } from "../../../../shared/motion/src/tokens";
import product from "../../../../shared/motion/content/product.json";
export { smoothProgress as ramp } from "../../../../shared/motion/src/kit/smooth";
export const copy = product.pluginParade;
export const pop = (frame: number, duration = c.enter) =>
  spring({
    frame,
    durationInFrames: duration,
    fps: tokens.fps,
    config: tokens.spring.playful,
  });
export const fitStyle = {
  fontFamily: c.family,
  letterSpacing: "-0.032em",
  fontWeight: 680,
};
