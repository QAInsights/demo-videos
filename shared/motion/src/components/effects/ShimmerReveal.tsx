import type { ReactNode } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { z } from "zod";
import { CardRoom, useTone } from "../../kit/layout";
import { enter, progress } from "../../kit/motion";
import { tokens } from "../../tokens";

export const ShimmerRevealSchema = z.object({
  start: z.number().int().default(0),
  duration: z.number().int().positive().default(tokens.duration.slow),
  card: z.boolean().default(true),
});
export type ShimmerRevealProps = z.input<typeof ShimmerRevealSchema> & {
  children?: ReactNode;
};

export function ShimmerReveal({ children, ...props }: ShimmerRevealProps) {
  const { start, duration, card } = ShimmerRevealSchema.parse(props);
  const frame = useCurrentFrame() - start;
  const tone = useTone();
  const t = enter(frame, tokens.duration.normal);
  return (
    <div
      style={{
        position: "relative",
        overflow: "hidden",
        borderRadius: tokens.radius.card,
        scale: 0.84 + 0.16 * t,
        opacity: t,
        ...(card && {
          padding: `${tokens.cardPad.y}px ${tokens.cardPad.x}px`,
          background: tone.card,
          boxShadow: tokens.shadow.card,
        }),
      }}
    >
      {card ? <CardRoom>{children}</CardRoom> : children}
      <AbsoluteFill
        style={{
          background: tokens.shine.background,
          backgroundSize: "360% 100%",
          backgroundPosition: `${100 * (1 - progress(frame, duration))}% 0`,
        }}
      />
    </div>
  );
}
