import { Easing, interpolate } from "remotion";

export type Point = { x: number; y: number };
export const soft = Easing.bezier(0.65, 0, 0.25, 1);
export const settle = Easing.bezier(0.17, 0.88, 0.23, 1);
export const phase = (f: number, start: number, end: number, easing = soft) =>
  interpolate(f, [start, end], [0, 1], {
    easing,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const polar = (angle: number, radius: number) => ({
  x: Math.cos(angle) * radius,
  y: Math.sin(angle) * radius,
});
