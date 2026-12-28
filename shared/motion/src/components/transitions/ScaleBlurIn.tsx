import type { ReactNode } from "react";
import { useCurrentFrame } from "remotion";
import { z } from "zod";
import { enter } from "../../kit/motion";
import { tokens } from "../../tokens";

export const ScaleBlurInSchema = z.object({
  start: z.number().int().default(0),
  duration: z.number().int().positive().default(tokens.duration.normal),
  from: z.number().positive().default(0.86),
  blur: z.number().min(0).default(tokens.blur),
});
export type ScaleBlurInProps = z.input<typeof ScaleBlurInSchema> & {
  children?: ReactNode;
};

export function ScaleBlurIn({ children, ...props }: ScaleBlurInProps) {
  const { start, duration, from, blur } = ScaleBlurInSchema.parse(props);
  const t = enter(useCurrentFrame() - start, duration);
  return (
    <div
      style={{
        width: "100%",
        display: "grid",
        justifyItems: "center",
        opacity: t,
        scale: from + (1 - from) * t,
        filter: t < 1 ? `blur(${blur * (1 - t)}px)` : undefined,
      }}
    >
      {children}
    </div>
  );
}
