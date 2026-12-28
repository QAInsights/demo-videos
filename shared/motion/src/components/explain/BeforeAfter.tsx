import { AbsoluteFill, useCurrentFrame } from "remotion";
import { z } from "zod";
import { useTone } from "../../kit/layout";
import { progress } from "../../kit/motion";
import type { Scenes } from "../../kit/scenes";
import { tokens } from "../../tokens";

export const BeforeAfterSchema = z.object({
  start: z.number().int().default(45),
  duration: z.number().int().positive().default(tokens.duration.slow),
  to: z.number().min(0).max(1).default(1),
});
export type BeforeAfterProps = z.input<typeof BeforeAfterSchema> & Scenes;

export function BeforeAfter({ before, after, ...props }: BeforeAfterProps) {
  const { start, duration, to } = BeforeAfterSchema.parse(props);
  const { background, gradientDown } = useTone();
  const t = progress(useCurrentFrame() - start, duration) * to * 100;
  return (
    <AbsoluteFill>
      {before}
      <AbsoluteFill
        style={{ background, clipPath: `inset(0 ${100 - t}% 0 0)` }}
      >
        {after}
      </AbsoluteFill>
      {t > 0 && t < 100 && (
        <div
          style={{
            position: "absolute",
            left: `${t}%`,
            translate: "-50% 0",
            width: 10,
            height: "100%",
            background: gradientDown,
          }}
        />
      )}
    </AbsoluteFill>
  );
}
