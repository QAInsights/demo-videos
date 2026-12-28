import { measureText } from "@remotion/layout-utils";
import { useCurrentFrame } from "remotion";
import { z } from "zod";
import { useLayout, useTone } from "../../kit/layout";
import { progress } from "../../kit/motion";
import { center, PointSchema } from "../../kit/point";
import { product } from "../../kit/product";
import { tokens } from "../../tokens";
import { useFonts } from "../../tokens/fonts";

export const CalloutSchema = z.object({
  label: z.string().min(1).default(product.numbers.peak.label),
  point: PointSchema.default(center),
  offset: PointSchema.default({ x: 100, y: -140 }),
  start: z.number().int().default(0),
});
export type CalloutProps = z.input<typeof CalloutSchema>;

export function Callout(props: CalloutProps) {
  const { label, point, offset, start } = CalloutSchema.parse(props);
  const frame = useCurrentFrame() - start;
  const { width, height, shape, safe } = useLayout();
  const fonts = useFonts();
  const { accent } = useTone();
  if (!fonts) return null;
  const { callout, duration } = tokens;
  const t = progress(frame, duration.normal);
  const fontSize = tokens.text.label[shape];
  const lead = callout.elbow + callout.gap;
  const labelWidth = measureText({
    text: label,
    fontFamily: fonts.text,
    fontSize,
  }).width;
  const spare = (side: number) =>
    (side > 0
      ? safe.x + safe.width - width * point.x
      : width * point.x - safe.x) -
    lead -
    labelWidth;
  // Near an edge, use the other side. Otherwise pull the label into the safe area.
  const wanted = offset.x < 0 ? -1 : 1;
  const flip = spare(wanted) < 0 && spare(-wanted) > spare(wanted);
  const side = flip ? -wanted : wanted;
  const reach = Math.max(0, Math.min(Math.abs(offset.x), spare(side)));
  const x = side * reach;
  return (
    <div
      style={{
        position: "absolute",
        left: width * point.x,
        top: height * point.y,
        zIndex: 1,
      }}
    >
      <svg
        style={{ overflow: "visible", position: "absolute" }}
        width="1"
        height="1"
      >
        <path
          d={`M0 0 L${x} ${offset.y} h${side * callout.elbow}`}
          stroke={accent}
          strokeWidth={callout.line}
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - t}
          opacity={t > 0 ? 1 : 0}
          fill="none"
        />
        <circle r={callout.dot * t} fill={accent} />
      </svg>
      <div
        style={{
          position: "absolute",
          left: x + side * lead,
          top: offset.y,
          translate: side < 0 ? "-100% -50%" : "0 -50%",
          whiteSpace: "nowrap",
          fontFamily: fonts.text,
          fontSize,
          opacity: progress(frame - duration.fast, duration.normal),
        }}
      >
        {label}
      </div>
    </div>
  );
}
