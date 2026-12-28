import { useCurrentFrame } from "remotion";
import { z } from "zod";
import { fitHeadline } from "../../kit/fit";
import { useLayout, useTone } from "../../kit/layout";
import { enter, progress } from "../../kit/motion";
import { product } from "../../kit/product";
import { tokens } from "../../tokens";
import { useFonts } from "../../tokens/fonts";

export const FeatureGridSchema = z.object({
  items: z
    .array(z.object({ title: z.string(), text: z.string().default("") }))
    .min(1)
    .max(4)
    .default(product.features),
  selected: z.number().int().min(-1).default(1),
  liftAt: z.number().int().default(60),
  start: z.number().int().default(0),
});
export type FeatureGridProps = z.input<typeof FeatureGridSchema>;

export function FeatureGrid(props: FeatureGridProps) {
  const { items, selected, liftAt, start } = FeatureGridSchema.parse(props);
  const frame = useCurrentFrame() - start;
  const { shape, room } = useLayout();
  const { card, outline, accent, muted } = useTone();
  const fonts = useFonts();
  if (!fonts) return null;
  const { grid, duration, radius, shadow, text } = tokens;
  const columns =
    shape === "wide"
      ? items.length
      : shape === "square" && items.length > 3
        ? 2
        : 1;
  const width = room * (1 - grid.lift / grid.perspective);
  const inner =
    (width - grid.gap * (columns - 1)) / columns - 2 * grid.pad.x - 6;
  const titleSize = Math.min(
    ...items
      .flatMap(({ title }) => title.split(" "))
      .map((word) =>
        fitHeadline(word, fonts.headline, inner, text.body[shape] * 1.4),
      ),
  );
  return (
    <div
      style={{
        width,
        display: "grid",
        gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
        gap: grid.gap,
        perspective: grid.perspective,
      }}
    >
      {items.map(({ title, text: body }, i) => {
        const t = enter(frame - i * tokens.stagger, duration.slow);
        const up =
          i === selected ? progress(frame - liftAt, duration.normal) : 0;
        return (
          <div
            key={i}
            style={{
              position: "relative",
              zIndex: up > 0 ? 1 : undefined,
              opacity: t,
              transform: `translate3d(0, ${(1 - t) * grid.rise}px, ${up * grid.lift}px)`,
              padding: `${columns === 1 ? grid.pad.rowY : grid.pad.y}px ${grid.pad.x}px`,
              borderRadius: radius.card,
              background: card,
              border: `3px solid ${outline}`,
              boxShadow: up > 0 ? shadow.lift : undefined,
              textAlign: "center",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: -3,
                borderRadius: radius.card,
                border: `4px solid ${accent}`,
                opacity: up,
              }}
            />
            <div
              style={{
                fontFamily: fonts.headline,
                fontSize: titleSize,
                lineHeight: tokens.type.headlineLeading,
                letterSpacing: tokens.type.headlineTracking,
              }}
            >
              {title}
            </div>
            {body && (
              <div
                style={{
                  marginTop: "0.5em",
                  fontSize: text.label[shape] * 0.8,
                  lineHeight: tokens.caption.leading,
                  color: muted,
                  textWrap: "balance",
                }}
              >
                {body}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
