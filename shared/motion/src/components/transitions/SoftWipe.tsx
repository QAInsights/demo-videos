import { AbsoluteFill, useCurrentFrame } from "remotion";
import { z } from "zod";
import type { Scenes } from "../../kit/scenes";
import { smoothProgress } from "../../kit/smooth";
import { softWipeMask } from "../../kit/softWipe";
import { tokens } from "../../tokens";

export const SoftWipeSchema = z.object({
  start: z.number().int().default(0),
  duration: z.number().int().positive().default(Math.round(tokens.wipe.frames)),
});
export type SoftWipeProps = z.input<typeof SoftWipeSchema> & Scenes;

export function SoftWipe({ before, after, ...props }: SoftWipeProps) {
  const { start, duration } = SoftWipeSchema.parse(props);
  const mix = smoothProgress(useCurrentFrame(), start, duration);
  return (
    <AbsoluteFill>
      {mix < 1 && before}
      <AbsoluteFill
        style={{ maskImage: mix < 1 ? softWipeMask(mix) : undefined }}
      >
        {after}
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
