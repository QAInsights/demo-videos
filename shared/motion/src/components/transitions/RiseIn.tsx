import type { ReactNode } from "react";
import { useCurrentFrame } from "remotion";
import { z } from "zod";
import { enter } from "../../kit/motion";
import { tokens } from "../../tokens";

export const RiseInSchema = z.object({
  start: z.number().int().default(0),
  duration: z.number().int().positive().default(tokens.duration.normal),
  distance: z.number().default(tokens.travel),
});
export type RiseInProps = z.input<typeof RiseInSchema> & {
  children?: ReactNode;
};

export function RiseIn({ children, ...props }: RiseInProps) {
  const { start, duration, distance } = RiseInSchema.parse(props);
  const t = enter(useCurrentFrame() - start, duration);
  return (
    <div style={{ opacity: t, translate: `0 ${distance * (1 - t)}px` }}>
      {children}
    </div>
  );
}
