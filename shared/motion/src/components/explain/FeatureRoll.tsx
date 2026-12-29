import { fitText } from "@remotion/layout-utils";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { z } from "zod";
import content from "../../../content/product.json";
import {
  FeatureStrip,
  featureIconStyle,
  featureSize,
} from "../../kit/FeatureStrip";
import { useLayout } from "../../kit/layout";
import { tokens } from "../../tokens";
import { useFonts } from "../../tokens/fonts";

export const FeatureRollSchema = z.object({
  items: z
    .array(
      z.object({
        label: z.string().min(1),
        icon: z.string().regex(/^[a-zA-Z0-9_-]+$/),
      }),
    )
    .min(1)
    .default(content.quickLinks.features),
  start: z.number().int().default(0),
  duration: z.number().int().positive().default(tokens.roll.duration),
  extraHold: z.number().int().nonnegative().default(tokens.roll.extraHold),
});
export type FeatureRollProps = z.input<typeof FeatureRollSchema>;

export function FeatureRoll(props: FeatureRollProps) {
  const { items, start, duration, extraHold } = FeatureRollSchema.parse(props);
  const frame = useCurrentFrame() - start;
  const { room } = useLayout();
  const fonts = useFonts();
  if (!fonts || frame < 0 || frame >= duration + extraHold) return null;
  const { roll } = tokens;
  const scale = Math.min(1, room / roll.lineWidth);
  const withinWidth = room / scale - roll.icon - roll.gap - roll.size * 0.08;
  const fontSize = (label: string) =>
    Math.min(
      featureSize(label),
      fitText({ text: label, fontFamily: fonts.headline, withinWidth })
        .fontSize,
    );
  return (
    <AbsoluteFill
      style={{
        background: roll.background,
        alignItems: "center",
        justifyContent: "center",
        fontFamily: fonts.headline,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          scale,
        }}
      >
        <FeatureStrip
          items={items}
          frame={frame}
          duration={duration}
          extraHold={extraHold}
          fontSize={fontSize}
          renderIcon={(icon) => (
            <Img
              src={staticFile(`features/${icon}.svg`)}
              style={featureIconStyle}
            />
          )}
        />
      </div>
    </AbsoluteFill>
  );
}
