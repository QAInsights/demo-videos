import { measureText } from "@remotion/layout-utils";
import { useCurrentFrame } from "remotion";
import { z } from "zod";
import { useLayout, useTone } from "../../kit/layout";
import { progress } from "../../kit/motion";
import { product } from "../../kit/product";
import { tokens } from "../../tokens";
import { useFonts } from "../../tokens/fonts";

export const FlowDiagramSchema = z.object({
  nodes: z.array(z.string()).min(1).max(5).default(product.steps),
  start: z.number().int().default(0),
  step: z.number().int().positive().default(tokens.duration.normal),
});
export type FlowDiagramProps = z.input<typeof FlowDiagramSchema>;

export function FlowDiagram(props: FlowDiagramProps) {
  const { nodes, start, step } = FlowDiagramSchema.parse(props);
  const frame = useCurrentFrame() - start;
  const { shape, room, safe } = useLayout();
  const { card, outline, text, accent, gradient, gradientDown } = useTone();
  const fonts = useFonts();
  if (!fonts) return null;
  const { flow, duration } = tokens;
  const vertical = shape !== "wide";
  const base = flow.fontSize[shape];
  const widths = nodes.map(
    (node) =>
      measureText({ text: node, fontFamily: fonts.text, fontSize: base })
        .width +
      2 * flow.padX * base +
      4,
  );
  const link = flow.link[shape];
  const links = vertical ? 0 : link * (nodes.length - 1);
  const needed = vertical
    ? Math.max(...widths)
    : widths.reduce((sum, width) => sum + width, links);
  const nodeHeight = base * (flow.leading + 2 * flow.padY) + 4;
  const tall = vertical
    ? nodeHeight * nodes.length + link * (nodes.length - 1)
    : nodeHeight;
  const zoom = Math.min(1, room / needed, safe.height / tall);
  const direction = vertical ? "column" : "row";
  return (
    <div style={{ display: "flex", flexDirection: direction, zoom }}>
      {nodes.map((node, i) => {
        const t = progress(frame - i * step, duration.normal);
        const pulse = progress(frame - i * step - duration.fast, duration.slow);
        return (
          <div
            key={i}
            style={{
              display: "flex",
              flexDirection: direction,
              alignItems: "center",
            }}
          >
            {i > 0 && (
              <div
                style={{
                  position: "relative",
                  height: vertical ? link : flow.line,
                  width: vertical ? flow.line : link,
                }}
              >
                <div
                  style={{
                    height: "100%",
                    background: vertical ? gradientDown : gradient,
                    transformOrigin: "0 0",
                    transform: vertical ? `scaleY(${t})` : `scaleX(${t})`,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: vertical ? "50%" : `${pulse * 100}%`,
                    top: vertical ? `${pulse * 100}%` : "50%",
                    translate: "-50% -50%",
                    width: flow.pulse,
                    height: flow.pulse,
                    borderRadius: "50%",
                    background: text,
                    boxShadow: `0 0 25px ${accent}`,
                    opacity: Math.sin(pulse * Math.PI),
                  }}
                />
              </div>
            )}
            <div
              style={{
                fontFamily: fonts.text,
                fontSize: base,
                padding: `${flow.padY}em ${flow.padX}em`,
                borderRadius: tokens.radius.card,
                background: card,
                border: `2px solid ${outline}`,
                lineHeight: flow.leading,
                whiteSpace: "nowrap",
                opacity: t,
                scale: 0.88 + 0.12 * t,
              }}
            >
              {node}
            </div>
          </div>
        );
      })}
    </div>
  );
}
