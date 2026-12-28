import { fitTextOnNLines } from "@remotion/layout-utils";
import { spring, useCurrentFrame } from "remotion";
import { z } from "zod";
import { useLayout, useTone } from "../../kit/layout";
import { product } from "../../kit/product";
import { tokens } from "../../tokens";
import { useFonts, type FontSet } from "../../tokens/fonts";

export const HeroTitleSchema = z.object({
  text: z.string().min(1).default(product.tagline),
  highlight: z.string().optional(),
  start: z.number().int().default(0),
  size: z.number().positive().optional(),
  align: z.enum(["center", "left"]).default("center"),
});
export type HeroTitleProps = z.input<typeof HeroTitleSchema>;

const split = (text: string) => text.trim().split(/\s+/);

function highlighted(words: string[], phrase = "") {
  const target = phrase.trim() ? split(phrase) : [];
  const from = words.findIndex(
    (_, i) =>
      target.length > 0 && target.every((word, j) => words[i + j] === word),
  );
  return (i: number) => from >= 0 && i >= from && i < from + target.length;
}

export function HeroTitle(props: HeroTitleProps) {
  const fonts = useFonts();
  return fonts && <Title {...HeroTitleSchema.parse(props)} fonts={fonts} />;
}

function Title({
  text,
  highlight,
  start,
  size,
  align,
  fonts,
}: z.output<typeof HeroTitleSchema> & { fonts: FontSet }) {
  const frame = useCurrentFrame() - start;
  const { shape, safe } = useLayout();
  const { gradient } = useTone();
  const { type } = tokens;
  const words = split(text);
  const isHighlighted = highlighted(words, highlight);
  const { fontSize, lines } = size
    ? { fontSize: size, lines: [words.join(" ")] }
    : fitTextOnNLines({
        text: words.join(" "),
        maxLines: type.headlineLines[shape],
        maxBoxWidth: safe.width,
        fontFamily: fonts.headline,
        letterSpacing: type.headlineTracking,
        maxFontSize: type.headlineSize[shape],
      });
  let index = 0;
  return (
    <div
      style={{
        fontFamily: fonts.headline,
        fontSize,
        fontWeight: 400,
        letterSpacing: type.headlineTracking,
        lineHeight: type.headlineLeading,
        textAlign: align,
        textWrap: "balance",
        whiteSpace: size ? undefined : "nowrap",
      }}
    >
      {lines.map((line, l) => (
        <div key={l}>
          {split(line).map((word, w) => {
            const i = index++;
            const t = spring({
              frame: frame - i * tokens.stagger,
              fps: tokens.fps,
              config: tokens.spring.smooth,
              durationInFrames: tokens.duration.slow,
            });
            return (
              <span key={i}>
                {w > 0 && " "}
                <span
                  style={{
                    display: "inline-block",
                    opacity: t,
                    translate: `0 ${(1 - t) * 0.55}em`,
                    filter: t < 1 ? `blur(${(1 - t) * 0.09}em)` : undefined,
                  }}
                >
                  <span
                    style={
                      isHighlighted(i)
                        ? {
                            padding: "0.14em 0.06em",
                            margin: "-0.14em -0.06em",
                            display: "inline-block",
                            backgroundImage: gradient,
                            backgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                          }
                        : undefined
                    }
                  >
                    {word}
                  </span>
                </span>
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}
