import { useCurrentFrame } from "remotion";
import { z } from "zod";
import { useLayout, useTone } from "../../kit/layout";
import { enter } from "../../kit/motion";
import { product } from "../../kit/product";
import { tokens } from "../../tokens";
import { useFonts } from "../../tokens/fonts";

export const IslandBadgeSchema = z.object({
  step: z.string().default(product.chapter.label),
  label: z.string().min(1).default(product.chapter.title),
  start: z.number().int().default(0),
});
export type IslandBadgeProps = z.input<typeof IslandBadgeSchema>;

/** Centered Dynamic-Island frosted chapter pill with step badge and label. */
export function IslandBadge(props: IslandBadgeProps) {
  const { step, label, start } = IslandBadgeSchema.parse(props);
  const frame = useCurrentFrame() - start;
  const { shape, room } = useLayout();
  const { background, text } = useTone();
  const fonts = useFonts();
  if (!fonts) return null;

  const { island, duration } = tokens;
  const p = enter(frame, duration.normal);
  const isLight = background === tokens.tone.light.background;

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        maxWidth: room,
        opacity: p,
        transform: `translateY(${(1 - p) * -14}px) scale(${0.94 + 0.06 * p})`,
      }}
    >
      <div
        style={{
          height: island.height[shape],
          padding: island.padding,
          borderRadius: 999,
          background: isLight ? island.surfaceLight : island.surfaceDark,
          border: `1px solid ${isLight ? island.borderLight : island.borderDark}`,
          boxShadow: island.shadow,
          display: "inline-flex",
          alignItems: "center",
          gap: island.gap,
          maxWidth: room,
        }}
      >
        {step && (
          <span
            style={{
              padding: "0.38em 0.85em",
              borderRadius: 999,
              background: isLight ? island.badgeBg : island.badgeInk,
              color: isLight ? island.badgeInk : island.badgeBg,
              fontFamily: fonts.code,
              fontSize: island.badgeSize[shape],
              fontWeight: 500,
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}
          >
            {step}
          </span>
        )}
        <span
          style={{
            fontFamily: fonts.text,
            fontWeight: 600,
            fontSize: island.labelSize[shape],
            color: text,
            letterSpacing: "-0.02em",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {label}
        </span>
      </div>
    </div>
  );
}
