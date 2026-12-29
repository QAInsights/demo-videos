import { smoothProgress as progress } from "../../../shared/motion/src/kit/smooth";
export {
  ease,
  smoothProgress as progress,
} from "../../../shared/motion/src/kit/smooth";
import content from "../../../shared/motion/content/product.json";
export const copy = content.quickLinks;
export const news = copy.collections[3].links[0];
export { default as cue } from "./timeline.json";

export const gate = (time: number, start: number, end: number, fade = 0.4) =>
  progress(time, start, fade) * (1 - progress(time, end - fade, fade));

type Key = [time: number, ...coordinates: number[]];
export function track(time: number, keys: Key[]) {
  const next = keys.findIndex(([at]) => at > time);
  if (next <= 0) return keys[next === 0 ? 0 : keys.length - 1].slice(1);
  const [at, ...previous] = keys[next - 1];
  const [until, ...target] = keys[next];
  const p = progress(time, at, until - at);
  return previous.map((x, i) => x + (target[i] - x) * p);
}
