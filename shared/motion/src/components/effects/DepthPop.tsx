import type { ReactNode } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { z } from "zod";
import { CardRoom, useTone } from "../../kit/layout";
import { progress } from "../../kit/motion";
import { tokens } from "../../tokens";

export const DepthPopSchema = z.object({
  start: z.number().int().default(0),
  duration: z.number().int().positive().default(tokens.duration.normal),
});
export type DepthPopProps = z.input<typeof DepthPopSchema> & {
  /** What the result lifts out of, for example a TerminalWindow. */
  background?: ReactNode;
  children?: ReactNode;
};

export function DepthPop({ background, children, ...props }: DepthPopProps) {
  const { start, duration } = DepthPopSchema.parse(props);
  const { card, outline } = useTone();
  const { depth, radius, shadow } = tokens;
  const t = progress(useCurrentFrame() - start, duration);
  return (
    <div style={{ position: "relative" }}>
      <div
        style={{
          filter: t > 0 ? `blur(${t * depth.blur}px)` : undefined,
          opacity: 1 - depth.dim * t,
          scale: 1 - depth.shrink * t,
        }}
      >
        {background}
      </div>
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          perspective: depth.perspective,
        }}
      >
        <div
          style={{
            flexShrink: 0,
            padding: `${tokens.cardPad.y}px ${tokens.cardPad.x}px`,
            background: card,
            border: `2px solid ${outline}`,
            borderRadius: radius.large,
            boxShadow: shadow.lift,
            transform: `translateZ(${t * depth.z}px) rotateX(${-depth.tilt * (1 - t)}deg)`,
            opacity: t,
          }}
        >
          <CardRoom>{children}</CardRoom>
        </div>
      </AbsoluteFill>
    </div>
  );
}
