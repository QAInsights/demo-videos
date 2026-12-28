import { useCurrentFrame } from "remotion";
import { z } from "zod";
import { useLayout, useTone } from "../../kit/layout";
import { enter } from "../../kit/motion";
import { center, PointSchema } from "../../kit/point";
import { tokens } from "../../tokens";

export const ClickRippleSchema = z.object({
  point: PointSchema.default(center),
  at: z.number().int().default(0),
  radius: z.number().positive().default(120),
});
export type ClickRippleProps = z.input<typeof ClickRippleSchema>;

export function ClickRipple(props: ClickRippleProps) {
  const { point, at, radius } = ClickRippleSchema.parse(props);
  const { width, height } = useLayout();
  const { accent } = useTone();
  const t = enter(useCurrentFrame() - at, tokens.duration.normal);
  return (
    <div
      style={{
        position: "absolute",
        left: width * point.x - radius,
        top: height * point.y - radius,
        width: 2 * radius,
        height: 2 * radius,
        boxSizing: "border-box",
        scale: t,
        opacity: t > 0 ? 1 - t : 0,
        border: `${tokens.ripple.stroke}px solid ${accent}`,
        borderRadius: "50%",
      }}
    />
  );
}
