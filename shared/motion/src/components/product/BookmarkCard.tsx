import { useCurrentFrame } from "remotion";
import { z } from "zod";
import content from "../../../content/product.json";
import { BookmarkFace } from "../../kit/BookmarkFace";
import { useLayout } from "../../kit/layout";
import { smoothProgress } from "../../kit/smooth";
import { tokens } from "../../tokens";
import { useFonts } from "../../tokens/fonts";

const [title, url] = content.quickLinks.collections[3].links[0];
export const BookmarkCardSchema = z.object({
  title: z.string().min(1).default(title),
  url: z.string().default(url),
  color: z
    .string()
    .regex(/^#[0-9a-f]{6}$/i)
    .default(tokens.bookmark.accent),
  at: z.number().int().default(tokens.duration.normal),
});
export type BookmarkCardProps = z.input<typeof BookmarkCardSchema>;

export function BookmarkCard(props: BookmarkCardProps) {
  const { at, ...card } = BookmarkCardSchema.parse(props);
  const { room } = useLayout();
  const fonts = useFonts();
  const frame = useCurrentFrame();
  const saved = smoothProgress(
    frame,
    at - tokens.duration.fast,
    tokens.duration.fast,
  );
  if (!fonts) return null;
  return (
    <div style={{ scale: Math.min(1, room / tokens.bookmark.width) }}>
      <BookmarkFace {...card} saved={saved} fontFamily={fonts.text} fit />
    </div>
  );
}
