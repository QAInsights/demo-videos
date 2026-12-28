import type { ReactNode } from "react";
import { useCurrentFrame } from "remotion";
import { z } from "zod";
import { fitHeadline } from "../../kit/fit";
import { useLayout, useTone } from "../../kit/layout";
import { progress } from "../../kit/motion";
import { product } from "../../kit/product";
import { tokens } from "../../tokens";
import { useFonts } from "../../tokens/fonts";

export const GradientSweepSchema = z.object({
  text: z.string().min(1).default(product.name),
  start: z.number().int().default(0),
  duration: z.number().int().positive().default(tokens.duration.slow),
});
export type GradientSweepProps = z.input<typeof GradientSweepSchema> & {
  /** Replaces text and keeps its own type style. */
  children?: ReactNode;
};

export function GradientSweep({ children, ...props }: GradientSweepProps) {
  const { text, start, duration } = GradientSweepSchema.parse(props);
  const t = progress(useCurrentFrame() - start, duration);
  const { shape, room } = useLayout();
  const { sweep } = useTone();
  const fonts = useFonts();
  if (!fonts) return null;
  return (
    <div
      style={{
        display: "inline-block",
        padding: "0 0.06em 0.16em",
        backgroundImage: `linear-gradient(105deg, currentColor 32%, ${sweep[0]} 44%, ${sweep[1]} 55%, currentColor 68%)`,
        backgroundSize: "400% 100%",
        backgroundPosition: `${(1 - t) * 100}% 0`,
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
        ...(children
          ? {}
          : {
              fontFamily: fonts.headline,
              fontSize: fitHeadline(
                text,
                fonts.headline,
                room,
                tokens.type.headlineSize[shape],
              ),
              letterSpacing: tokens.type.headlineTracking,
              lineHeight: tokens.type.headlineLeading,
              whiteSpace: "nowrap",
            }),
      }}
    >
      {children ?? text}
    </div>
  );
}
