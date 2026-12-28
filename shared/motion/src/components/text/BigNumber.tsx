import { useCurrentFrame } from "remotion";
import { z } from "zod";
import { fitHeadline } from "../../kit/fit";
import { useLayout, useTone } from "../../kit/layout";
import { progress } from "../../kit/motion";
import { product } from "../../kit/product";
import { tokens } from "../../tokens";
import { useFonts } from "../../tokens/fonts";
import { RiseIn } from "../transitions/RiseIn";

const { peak } = product.numbers;

export const BigNumberSchema = z.object({
  value: z.number().default(peak.value),
  unit: z.string().default(peak.unit),
  label: z.string().default(peak.label),
  decimals: z.number().int().min(0).max(3).default(0),
  start: z.number().int().default(0),
  duration: z.number().int().positive().default(tokens.duration.slow),
  size: z.number().positive().optional(),
});
export type BigNumberProps = z.input<typeof BigNumberSchema>;

const unitScale = 0.42;

export function BigNumber(props: BigNumberProps) {
  const { value, unit, label, decimals, start, duration, size } =
    BigNumberSchema.parse(props);
  const t = progress(useCurrentFrame() - start, duration);
  const { shape, room } = useLayout();
  const { muted } = useTone();
  const fonts = useFonts();
  if (!fonts) return null;
  const format = (n: number) =>
    n.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  const max = tokens.text.numberSize[shape];
  const unitSample = unit && fitHeadline(unit, fonts.headline, room, 1e6);
  // Widths in em, so the number and its unit fit the room together.
  const digitsEm = room / fitHeadline(format(value), fonts.headline, room, 1e6);
  const unitEm = unitSample ? (room / unitSample + 0.2) * unitScale : 0;
  const fontSize = Math.min(size ?? max, room / (digitsEm + unitEm));
  return (
    <div style={{ textAlign: "center" }}>
      <div
        style={{
          fontFamily: fonts.headline,
          fontSize,
          fontVariantNumeric: "tabular-nums",
          letterSpacing: tokens.type.headlineTracking,
          lineHeight: tokens.type.headlineLeading,
          whiteSpace: "nowrap",
        }}
      >
        {format(value * t)}
        {unit && (
          <span
            style={{
              fontSize: `${unitScale}em`,
              letterSpacing: tokens.type.headlineTracking,
              marginLeft: "0.2em",
            }}
          >
            {unit}
          </span>
        )}
      </div>
      {label && (
        <RiseIn start={start + tokens.duration.fast}>
          <div style={{ fontSize: tokens.text.body[shape], color: muted }}>
            {label}
          </div>
        </RiseIn>
      )}
    </div>
  );
}
