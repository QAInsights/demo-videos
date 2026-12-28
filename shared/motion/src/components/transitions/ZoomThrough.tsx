import { AbsoluteFill, useCurrentFrame } from "remotion";
import { z } from "zod";
import { exitFrames, progress } from "../../kit/motion";
import type { Scenes } from "../../kit/scenes";
import { tokens } from "../../tokens";

export const ZoomThroughSchema = z.object({
  start: z.number().int().default(0),
  duration: z.number().int().positive().default(tokens.duration.normal),
});
export type ZoomThroughProps = z.input<typeof ZoomThroughSchema> & Scenes;

export function ZoomThrough({ before, after, ...props }: ZoomThroughProps) {
  const { start, duration } = ZoomThroughSchema.parse(props);
  const frame = useCurrentFrame() - start;
  const out = progress(frame, exitFrames(duration));
  const t = progress(frame, duration);
  const { through, from, blur } = tokens.zoom;
  // Soft edges while the scene is smaller than the frame, then open past the corners.
  const edge = 100 + 90 * Math.max(0, (t - 0.85) / 0.15);
  return (
    <AbsoluteFill
      style={{ overflow: "hidden", background: tokens.color.night }}
    >
      {out < 1 && (
        <AbsoluteFill
          style={{
            opacity: 1 - out,
            scale: 1 + through * out,
            filter: out > 0 ? `blur(${blur * out}px)` : undefined,
          }}
        >
          {before}
        </AbsoluteFill>
      )}
      {out > 0 && (
        <AbsoluteFill
          style={{
            opacity: out,
            scale: from + (1 - from) * t,
            maskImage:
              t < 1
                ? `radial-gradient(closest-side, black ${edge - 45}%, transparent ${edge}%)`
                : undefined,
            filter: t < 1 ? `blur(${blur * (1 - t)}px)` : undefined,
          }}
        >
          {after}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
}
