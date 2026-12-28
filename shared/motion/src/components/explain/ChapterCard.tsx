import { z } from "zod";
import { useLayout, useTone } from "../../kit/layout";
import { product } from "../../kit/product";
import { tokens } from "../../tokens";
import { useFonts } from "../../tokens/fonts";
import { HeroTitle } from "../text/HeroTitle";
import { RiseIn } from "../transitions/RiseIn";

export const ChapterCardSchema = z.object({
  label: z.string().default(product.chapter.label),
  title: z.string().min(1).default(product.chapter.title),
  start: z.number().int().default(0),
});
export type ChapterCardProps = z.input<typeof ChapterCardSchema>;

export function ChapterCard(props: ChapterCardProps) {
  const { label, title, start } = ChapterCardSchema.parse(props);
  const { shape } = useLayout();
  const { accent } = useTone();
  const fonts = useFonts();
  if (!fonts) return null;
  return (
    <div style={{ textAlign: "center" }}>
      {label && (
        <RiseIn start={start}>
          <div
            style={{
              fontFamily: fonts.code,
              fontSize: tokens.text.body[shape],
              color: accent,
              marginBottom: "0.6em",
            }}
          >
            {label}
          </div>
        </RiseIn>
      )}
      <HeroTitle text={title} start={start + tokens.stagger} />
    </div>
  );
}
