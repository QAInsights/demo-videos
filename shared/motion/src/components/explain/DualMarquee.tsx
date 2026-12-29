import { useCurrentFrame } from "remotion";
import { z } from "zod";
import { useLayout, useTone } from "../../kit/layout";
import { product } from "../../kit/product";
import { tokens } from "../../tokens";
import { useFonts } from "../../tokens/fonts";

const MarqueeItemSchema = z.object({
  title: z.string(),
  subtitle: z.string().default(""),
});

export const DualMarqueeSchema = z.object({
  row1: z.array(MarqueeItemSchema).min(1).default(product.marquee.row1),
  row2: z.array(MarqueeItemSchema).min(1).default(product.marquee.row2),
  speed: z.number().positive().default(tokens.marquee.speed),
});
export type DualMarqueeProps = z.input<typeof DualMarqueeSchema>;

/** Two opposing smoothly scrolling horizontal card rows with soft edge fades. */
export function DualMarquee(props: DualMarqueeProps) {
  const { row1, row2, speed } = DualMarqueeSchema.parse(props);
  const frame = useCurrentFrame();
  const { width, shape } = useLayout();
  const { background, text, muted, outline } = useTone();
  const fonts = useFonts();
  if (!fonts) return null;

  const { marquee, fps } = tokens;
  const isLight = background === tokens.tone.light.background;
  const cardW = marquee.cardWidth[shape];
  const cardH = marquee.cardHeight[shape];
  const gap = marquee.gap;
  const t = frame / fps;

  const span1 = (cardW + gap) * row1.length;
  const span2 = (cardW + gap) * row2.length;
  const offset1 = -((t * speed) % span1);
  const offset2 = -span2 + ((t * speed * 0.88) % span2);

  const surface = isLight ? marquee.surfaceLight : marquee.surfaceDark;

  const renderCard = (
    item: z.infer<typeof MarqueeItemSchema>,
    key: string,
  ) => (
    <div
      key={key}
      style={{
        boxSizing: "border-box",
        width: cardW,
        height: cardH,
        flexShrink: 0,
        borderRadius: marquee.radius,
        background: surface,
        border: `1px solid ${outline}`,
        boxShadow: marquee.shadow,
        padding: "0 24px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 4,
      }}
    >
      <div
        style={{
          fontFamily: fonts.headline,
          fontSize: marquee.titleSize[shape],
          letterSpacing: "-0.025em",
          color: text,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
      >
        {item.title}
      </div>
      {item.subtitle && (
        <div
          style={{
            fontFamily: fonts.code,
            fontSize: marquee.subSize[shape],
            color: muted,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {item.subtitle}
        </div>
      )}
    </div>
  );

  const repeat = (items: z.infer<typeof MarqueeItemSchema>[]) => {
    const minCount = Math.ceil((width * 2) / ((cardW + gap) * items.length)) + 1;
    return Array.from({ length: Math.max(3, minCount) }).flatMap(() => items);
  };

  return (
    <div
      style={{
        width,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        gap,
        maskImage: marquee.edgeFade,
        WebkitMaskImage: marquee.edgeFade,
      }}
    >
      <div style={{ display: "flex", gap, transform: `translateX(${offset1}px)` }}>
        {repeat(row1).map((item, i) => renderCard(item, `r1-${i}-${item.title}`))}
      </div>
      <div style={{ display: "flex", gap, transform: `translateX(${offset2}px)` }}>
        {repeat(row2).map((item, i) => renderCard(item, `r2-${i}-${item.title}`))}
      </div>
    </div>
  );
}
