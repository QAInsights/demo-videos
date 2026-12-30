import clock from "./timeline.json";
import { ease, smoothProgress as progress } from "../../../shared/motion/src/kit/smooth";

export { ease, progress };
export const cue = clock;
export const fps = clock.fps;

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export const clamped = (t: number, start: number, duration: number) =>
  progress(t, start, duration);

export const gate = (t: number, start: number, end: number, fade = 0.34) =>
  progress(t, start, fade) * (1 - progress(t, end - fade, fade));

export const pop = (t: number, start: number, duration = 0.42) => {
  const p = progress(t, start, duration);
  if (p <= 0) return 0;
  if (p >= 1) return 1;
  // Gentle tactile settle overshoot (no bounce spam)
  const c1 = 1.25;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2);
};

type Key = [time: number, ...coords: number[]];

export function track(time: number, keys: Key[]) {
  const next = keys.findIndex(([at]) => at > time);
  if (next <= 0) return keys[next === 0 ? 0 : keys.length - 1].slice(1);
  const [at, ...previous] = keys[next - 1];
  const [until, ...target] = keys[next];
  const p = progress(time, at, until - at);
  return previous.map((x, i) => x + (target[i] - x) * p);
}

/** Smooth click press factor (0 = resting, 1 = depressed). NO expanding rings. */
export function clickPress(t: number, clickAt: number, hold = 0.14) {
  if (t < clickAt - 0.04 || t > clickAt + hold + 0.14) return 0;
  if (t < clickAt + 0.03) return clamp01((t - (clickAt - 0.04)) / 0.07);
  if (t < clickAt + hold) return 1;
  return 1 - clamp01((t - (clickAt + hold)) / 0.14);
}
