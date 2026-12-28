import { useCurrentFrame } from "remotion";
import { z } from "zod";
import { fitHeadline } from "../../kit/fit";
import { useLayout, useTone } from "../../kit/layout";
import { exitFrames, progress } from "../../kit/motion";
import { product } from "../../kit/product";
import { tokens } from "../../tokens";
import { useFonts } from "../../tokens/fonts";

export const KineticSwapSchema = z.object({
  prefix: z.string().default(product.swap.prefix),
  words: z.array(z.string()).min(1).default(product.swap.words),
  start: z.number().int().default(0),
  hold: z.number().int().positive().default(60),
});
export type KineticSwapProps = z.input<typeof KineticSwapSchema>;

export function KineticSwap(props: KineticSwapProps) {
  const { prefix, words, start, hold } = KineticSwapSchema.parse(props);
  const frame = useCurrentFrame() - start;
  const { shape, room } = useLayout();
  const { gradient } = useTone();
  const fonts = useFonts();
  if (!fonts) return null;
  const { normal } = tokens.duration;
  const fontSize = Math.min(
    ...[prefix, ...words]
      .filter(Boolean)
      .map((text) =>
        fitHeadline(text, fonts.headline, room, tokens.text.swapSize[shape]),
      ),
  );
  return (
    <div
      style={{
        fontFamily: fonts.headline,
        fontSize,
        letterSpacing: tokens.type.headlineTracking,
        lineHeight: tokens.type.headlineLeading,
        textAlign: "center",
        whiteSpace: "nowrap",
      }}
    >
      {prefix}
      <div style={{ display: "grid", perspective: "5em" }}>
        {words.map((word, i) => {
          const t = i ? progress(frame - i * hold, normal) : 1;
          const out =
            i === words.length - 1
              ? 0
              : progress(frame - (i + 1) * hold, exitFrames(normal));
          const turn = 1 - t - out;
          return (
            <div
              key={i}
              style={{
                gridArea: "1 / 1",
                justifySelf: "center",
                padding: "0.05em 0.06em 0.2em",
                opacity: t * (1 - out),
                transform: `translateY(${turn * 60}%) rotateX(${turn * 90}deg)`,
                backgroundImage: gradient,
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {word}
            </div>
          );
        })}
      </div>
    </div>
  );
}
