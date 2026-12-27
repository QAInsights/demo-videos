import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export function useSeconds() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
}
export function progress(t: number, start: number, duration: number) {
  return interpolate(t, [start, start + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.33, 0, 0.18, 1),
  });
}
export function visible(
  t: number,
  start: number,
  end: number,
  duration = 0.32,
) {
  return (
    progress(t, start, duration) * (1 - progress(t, end - duration, duration))
  );
}
