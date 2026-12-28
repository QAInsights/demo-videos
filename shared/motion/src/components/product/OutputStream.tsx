import { useCurrentFrame } from "remotion";
import { z } from "zod";
import { useLayout, useTone } from "../../kit/layout";
import { enter } from "../../kit/motion";
import { product } from "../../kit/product";
import { tokens } from "../../tokens";
import { FocusLine } from "./FocusLine";

export const OutputStreamSchema = z.object({
  lines: z.array(z.string()).min(1).default(product.output),
  start: z.number().int().default(0),
  resolveAt: z.number().int().default(tokens.duration.slow),
  focus: z.number().int().min(0).optional(),
});
export type OutputStreamProps = z.input<typeof OutputStreamSchema>;

export function OutputStream(props: OutputStreamProps) {
  const { lines, start, resolveAt, focus } = OutputStreamSchema.parse(props);
  const frame = useCurrentFrame() - start;
  const { accent } = useTone();
  const { shape, boxCodeSize } = useLayout();
  const { speed } = tokens.spinner;
  const size =
    tokens.spinner.size * (boxCodeSize ?? tokens.type.codeSize[shape]);
  const { normal } = tokens.duration;
  return (
    <div style={{ opacity: frame >= 0 ? 1 : 0 }}>
      <FocusLine
        lines={lines}
        index={focus ?? lines.length}
        start={start + (focus === undefined ? 1e9 : resolveAt)}
        renderLine={(line, i) => {
          const t = enter(frame - i * tokens.stagger, normal);
          return (
            <div
              style={{
                opacity: t,
                translate: `0 ${(1 - t) * (tokens.travel / 2)}px`,
              }}
            >
              {line}
            </div>
          );
        }}
      />
      <svg
        width={size}
        height={size}
        viewBox="0 0 46 46"
        stroke={accent}
        fill="none"
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ display: "block", overflow: "visible" }}
      >
        {frame < resolveAt ? (
          <circle
            cx="23"
            cy="23"
            r="17"
            strokeDasharray="73 34"
            transform={`rotate(${frame * speed} 23 23)`}
          />
        ) : (
          <path
            d="M6 22L19 35L40 10"
            style={{
              transformOrigin: "center",
              scale: enter(frame - resolveAt, normal, "playful"),
            }}
          />
        )}
      </svg>
    </div>
  );
}
