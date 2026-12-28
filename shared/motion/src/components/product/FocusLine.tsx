import type { ReactNode } from "react";
import { useCurrentFrame } from "remotion";
import { z } from "zod";
import { fitRows } from "../../kit/fit";
import { useLayout, useTone } from "../../kit/layout";
import { progress } from "../../kit/motion";
import { product } from "../../kit/product";
import { tokens } from "../../tokens";
import { useFonts } from "../../tokens/fonts";

export const FocusLineSchema = z.object({
  lines: z.array(z.string()).min(1).default(product.output),
  index: z.number().int().min(0).default(2),
  start: z.number().int().default(0),
  duration: z.number().int().positive().default(tokens.duration.slow),
});
export type FocusLineProps = z.input<typeof FocusLineSchema> & {
  /** Wraps each line, for example with an entry animation. */
  renderLine?: (line: string, index: number) => ReactNode;
};

export function FocusLine({
  renderLine = (line) => line,
  ...props
}: FocusLineProps) {
  const { lines, index, start, duration } = FocusLineSchema.parse(props);
  const t = progress(useCurrentFrame() - start, duration);
  const { shape, room, boxCodeSize } = useLayout();
  const { accent } = useTone();
  const fonts = useFonts();
  if (!fonts) return null;
  const { focus, type, window: w } = tokens;
  const fontSize =
    boxCodeSize ?? fitRows(lines, room / focus.scale, type.codeSize[shape]);
  const grown = Math.max(
    1,
    Math.min(
      focus.scale,
      fitRows([lines[index] ?? ""], room, Infinity) / fontSize,
    ),
  );
  const focusedWidth =
    (lines[index]?.length ?? 0) * type.codeAdvance * fontSize * grown;
  return (
    <div
      style={{
        fontFamily: fonts.code,
        fontSize,
        lineHeight: w.codeLeading,
        textAlign: "left",
        whiteSpace: "pre-wrap",
        minWidth: boxCodeSize ? undefined : focusedWidth,
      }}
    >
      {lines.map((line, i) => (
        <div
          key={i}
          style={
            i === index
              ? {
                  position: "relative",
                  color: accent,
                  transformOrigin: "left center",
                  scale: 1 + t * (grown - 1),
                  zIndex: 1,
                }
              : {
                  opacity: 1 - focus.dim * t,
                  filter: t > 0 ? `blur(${focus.blur * t}px)` : undefined,
                }
          }
        >
          {line ? renderLine(line, i) : "\u00a0"}
        </div>
      ))}
    </div>
  );
}
