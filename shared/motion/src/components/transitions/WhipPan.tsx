import { CameraMotionBlur } from "@remotion/motion-blur";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { z } from "zod";
import { progress } from "../../kit/motion";
import type { Scenes } from "../../kit/scenes";
import { tokens } from "../../tokens";

export const WhipPanSchema = z.object({
  start: z.number().int().default(0),
  duration: z.number().int().positive().default(tokens.duration.normal),
  direction: z.enum(["left", "right"]).default("left"),
});
export type WhipPanProps = z.input<typeof WhipPanSchema> & Scenes;

export function WhipPan({ before, after, ...props }: WhipPanProps) {
  const p = WhipPanSchema.parse(props);
  const frame = useCurrentFrame() - p.start;
  if (frame <= 0) return <AbsoluteFill>{before}</AbsoluteFill>;
  if (frame >= p.duration) return <AbsoluteFill>{after}</AbsoluteFill>;
  return (
    <CameraMotionBlur samples={8} shutterAngle={180}>
      <Pan {...p} before={before} after={after} />
    </CameraMotionBlur>
  );
}

function Pan({
  before,
  after,
  start,
  duration,
  direction,
}: z.output<typeof WhipPanSchema> & Scenes) {
  const t = progress(useCurrentFrame() - start, duration);
  const side = direction === "left" ? 1 : -1;
  return (
    <AbsoluteFill style={{ translate: `${-100 * side * t}% 0` }}>
      <AbsoluteFill>{before}</AbsoluteFill>
      <AbsoluteFill style={{ translate: `${100 * side}% 0` }}>
        {after}
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
