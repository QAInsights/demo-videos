import { useCurrentFrame } from "remotion";
import { z } from "zod";
import { useLayout } from "../../kit/layout";
import { product } from "../../kit/product";
import { tokens } from "../../tokens";

export const CaptionSchema = z.object({
  words: z
    .array(
      z.object({ text: z.string(), startMs: z.number(), endMs: z.number() }),
    )
    .default(product.caption),
});
export type CaptionProps = z.input<typeof CaptionSchema>;

export function Caption(props: CaptionProps) {
  const { words } = CaptionSchema.parse(props);
  const ms = (useCurrentFrame() * 1000) / tokens.fps;
  const { shape, safe } = useLayout();
  const { caption, tone } = tokens;
  const first = words[0];
  const last = words.at(-1);
  if (!first || !last || ms < first.startMs || ms >= last.endMs) return null;
  return (
    <div
      style={{
        position: "absolute",
        bottom: safe.y,
        left: safe.x,
        width: safe.width,
        zIndex: 3,
        textAlign: "center",
        fontSize: caption.size[shape],
        textWrap: "balance",
        lineHeight: caption.leading,
      }}
    >
      <span
        style={{
          padding: caption.padding,
          borderRadius: caption.radius,
          boxDecorationBreak: "clone",
          WebkitBoxDecorationBreak: "clone",
          background: caption.background,
          color: tone.dark.text,
        }}
      >
        {words.map(({ text, startMs, endMs }, i) => (
          <span
            key={i}
            style={{
              color: ms >= startMs && ms < endMs ? tone.dark.accent : undefined,
            }}
          >
            {text}
          </span>
        ))}
      </span>
    </div>
  );
}
