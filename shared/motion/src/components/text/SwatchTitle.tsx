import { AbsoluteFill, useCurrentFrame } from "remotion";
import { z } from "zod";
import content from "../../../content/product.json";
import { fitHeadline } from "../../kit/fit";
import { useLayout } from "../../kit/layout";
import { smoothProgress } from "../../kit/smooth";
import { Swatches } from "../../kit/Swatches";
import { tokens } from "../../tokens";
import { useFonts } from "../../tokens/fonts";

export const SwatchTitleSchema = z.object({
  text: z.string().min(1).default(content.quickLinks.themeTitle),
  colors: z
    .array(z.string().min(1))
    .min(2)
    .max(8)
    .default([...tokens.quickLinksAccents]),
  start: z.number().int().default(0),
});
export type SwatchTitleProps = z.input<typeof SwatchTitleSchema>;

export function SwatchTitle(props: SwatchTitleProps) {
  const { text, colors, start } = SwatchTitleSchema.parse(props);
  const frame = useCurrentFrame() - start;
  const { room } = useLayout();
  const fonts = useFonts();
  if (!fonts) return null;
  const { swatches } = tokens;
  const size = fitHeadline(
    text.replaceAll("|", ""),
    fonts.headline,
    room,
    swatches.titleSize,
  );
  const enter = smoothProgress(frame, 0, swatches.enter);
  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        fontFamily: fonts.headline,
        opacity: enter,
        translate: `0 ${swatches.travel * (1 - enter)}px`,
      }}
    >
      <Swatches text={text} colors={colors} frame={frame} fontSize={size} />
    </AbsoluteFill>
  );
}
