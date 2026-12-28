import type { ReactNode } from "react";
import { useCurrentFrame } from "remotion";
import { z } from "zod";
import { exitFrames, progress } from "../../kit/motion";
import { tokens } from "../../tokens";

export const LiftOutSchema = z.object({
  start: z.number().int().default(0),
  duration: z
    .number()
    .int()
    .positive()
    .default(exitFrames(tokens.duration.normal)),
  distance: z.number().default(tokens.travel),
});
export type LiftOutProps = z.input<typeof LiftOutSchema> & {
  children?: ReactNode;
};

export function LiftOut({ children, ...props }: LiftOutProps) {
  const { start, duration, distance } = LiftOutSchema.parse(props);
  const t = progress(useCurrentFrame() - start, duration);
  return (
    <div style={{ opacity: 1 - t, translate: `0 ${-distance * t}px` }}>
      {children}
    </div>
  );
}
