import { useCurrentFrame } from "remotion";
import { z } from "zod";
import { useLayout, useTone } from "../../kit/layout";
import { product } from "../../kit/product";
import { tokens } from "../../tokens";
import { useFonts } from "../../tokens/fonts";

const PillItemSchema = z.object({
  emoji: z.string().default(""),
  label: z.string(),
});

export const RotatingPillStripSchema = z.object({
  items: z
    .array(PillItemSchema)
    .min(1)
    .default(product.prompticon.endStripChips),
  highlight: z.string().default("Customize"),
  speed: z.number().positive().default(tokens.pillStrip.speed),
});
export type RotatingPillStripProps = z.input<typeof RotatingPillStripSchema>;

/** Continuously rotating row of floating reply pills with gentle vertical bob and tilt. */
export function RotatingPillStrip(props: RotatingPillStripProps) {
  const { items, highlight, speed } = RotatingPillStripSchema.parse(props);
  const frame = useCurrentFrame();
  const { width, shape } = useLayout();
  const { background, text, outline, card } = useTone();
  const fonts = useFonts();
  if (!fonts) return null;

  const { pillStrip, fps } = tokens;
  const isLight = background === tokens.tone.light.background;
  const t = frame / fps;
  const pillW = pillStrip.width[shape];
  const pillH = pillStrip.height[shape];
  const gap = pillStrip.gap;
  const loopSpan = items.length * (pillW + gap);
  const scrollX = -((t * speed) % loopSpan);

  const copies = Math.max(3, Math.ceil((width * 2) / loopSpan) + 1);
  const repeated = Array.from({ length: copies }).flatMap(() => items);

  return (
    <div
      style={{
        width,
        height: pillH + pillStrip.bob * 6,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        maskImage: pillStrip.edgeFade,
        WebkitMaskImage: pillStrip.edgeFade,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap,
          transform: `translateX(${scrollX}px)`,
        }}
      >
        {repeated.map((chip, idx) => {
          const isHighlight = Boolean(highlight) && chip.label === highlight;
          const bob = Math.sin(t * 2.1 + idx * 0.85) * pillStrip.bob;
          const tilt = Math.cos(t * 1.6 + idx * 0.7) * pillStrip.tilt;
          return (
            <div
              key={`${chip.label}-${idx}`}
              style={{
                boxSizing: "border-box",
                width: pillW,
                height: pillH,
                flexShrink: 0,
                borderRadius: 999,
                background: isHighlight
                  ? isLight
                    ? pillStrip.highlightBgLight
                    : pillStrip.highlightBgDark
                  : card,
                border: `1.5px solid ${
                  isHighlight ? pillStrip.highlightBorder : outline
                }`,
                color: isHighlight
                  ? isLight
                    ? pillStrip.highlightInkLight
                    : pillStrip.highlightInkDark
                  : text,
                fontFamily: fonts.text,
                fontWeight: isHighlight ? 600 : 500,
                fontSize: pillStrip.fontSize[shape],
                letterSpacing: "-0.02em",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                boxShadow: pillStrip.shadow,
                transform: `translateY(${bob}px) rotate(${tilt}deg)`,
              }}
            >
              {chip.emoji && <span>{chip.emoji}</span>}
              <span>{chip.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
