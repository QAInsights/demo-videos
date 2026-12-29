import content from "../../../shared/motion/content/product.json";
import { tokens } from "../../../shared/motion/src/tokens";
import { smoothProgress as progress } from "../../../shared/motion/src/kit/smooth";
import clock from "./timeline.json";

export {
  ease,
  smoothProgress as progress,
} from "../../../shared/motion/src/kit/smooth";

export const copy = content.prompticon;
export const cue = clock;
export const pt = tokens.prompticon;
export const fonts = tokens.font;
export const fps = tokens.fps;

export const gate = (time: number, start: number, end: number, fade = 0.36) =>
  progress(time, start, fade) * (1 - progress(time, end - fade, fade));

export const exitDuration = (entry: number) => entry * tokens.exitRatio;

type Key = [time: number, ...coordinates: number[]];

export function track(time: number, keys: Key[]) {
  const next = keys.findIndex(([at]) => at > time);
  if (next <= 0) return keys[next === 0 ? 0 : keys.length - 1].slice(1);
  const [at, ...previous] = keys[next - 1];
  const [until, ...target] = keys[next];
  const p = progress(time, at, until - at);
  return previous.map((x, i) => x + (target[i] - x) * p);
}
