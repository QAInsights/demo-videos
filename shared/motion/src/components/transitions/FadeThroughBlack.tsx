import { AbsoluteFill, useCurrentFrame } from "remotion";
import { z } from "zod";
import { exitFrames, progress } from "../../kit/motion";
import type { Scenes } from "../../kit/scenes";
import { tokens } from "../../tokens";

const { normal } = tokens.duration;

export const FadeThroughBlackSchema = z.object({
  start: z.number().int().default(0),
  duration: z
    .number()
    .int()
    .positive()
    .default(exitFrames(normal) + normal),
});
export type FadeThroughBlackProps = z.input<typeof FadeThroughBlackSchema> &
  Scenes;

export function FadeThroughBlack({
  before,
  after,
  ...props
}: FadeThroughBlackProps) {
  const { start, duration } = FadeThroughBlackSchema.parse(props);
  const frame = useCurrentFrame() - start;
  const { exitRatio } = tokens;
  const exit = Math.round((duration * exitRatio) / (1 + exitRatio));
  const leaving = frame < exit;
  return (
    <AbsoluteFill style={{ background: tokens.color.night }}>
      <AbsoluteFill
        style={{
          opacity: leaving
            ? 1 - progress(frame, exit)
            : progress(frame - exit, duration - exit),
        }}
      >
        {leaving ? before : after}
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
