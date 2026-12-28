import { AbsoluteFill, useCurrentFrame } from "remotion";
import { z } from "zod";
import { useLayout, useTone } from "../../kit/layout";
import { progress } from "../../kit/motion";
import { center, PointSchema } from "../../kit/point";
import type { Scenes } from "../../kit/scenes";
import { tokens } from "../../tokens";

export const CircleWipeSchema = z.object({
  start: z.number().int().default(0),
  duration: z.number().int().positive().default(tokens.duration.normal),
  origin: PointSchema.default(center),
});
export type CircleWipeProps = z.input<typeof CircleWipeSchema> & Scenes;

export function CircleWipe({ before, after, ...props }: CircleWipeProps) {
  const { start, duration, origin } = CircleWipeSchema.parse(props);
  const { width, height } = useLayout();
  const { background } = useTone();
  const t = progress(useCurrentFrame() - start, duration);
  const x = origin.x * width;
  const y = origin.y * height;
  const reach = Math.hypot(Math.max(x, width - x), Math.max(y, height - y));
  return (
    <AbsoluteFill>
      {before}
      <AbsoluteFill
        style={{
          background,
          clipPath: `circle(${reach * t}px at ${x}px ${y}px)`,
        }}
      >
        {after}
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
