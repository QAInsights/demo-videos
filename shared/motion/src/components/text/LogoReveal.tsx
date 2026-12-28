import { Img, staticFile, useCurrentFrame } from "remotion";
import { z } from "zod";
import { useLayout, useTone } from "../../kit/layout";
import { enter, progress } from "../../kit/motion";
import { product } from "../../kit/product";
import { tokens } from "../../tokens";

export const LogoRevealSchema = z.object({
  logo: z.string().min(1).default(product.logo),
  start: z.number().int().default(0),
  duration: z.number().int().positive().default(tokens.duration.slow),
  size: z.number().positive().optional(),
});
export type LogoRevealProps = z.input<typeof LogoRevealSchema>;

export function LogoReveal(props: LogoRevealProps) {
  const { logo, start, duration, size } = LogoRevealSchema.parse(props);
  const frame = useCurrentFrame() - start;
  const { shape, room } = useLayout();
  const { gradientDown } = useTone();
  const t = progress(frame, duration);
  const { fast } = tokens.duration;
  return (
    <div
      style={{
        position: "relative",
        scale: 0.85 + 0.15 * enter(frame, duration, "playful"),
      }}
    >
      <Img
        src={staticFile(logo)}
        style={{
          display: "block",
          height: size ?? tokens.text.logoSize[shape],
          maxWidth: room,
          objectFit: "contain",
          clipPath: `inset(0 ${100 * (1 - t)}% 0 0)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: `${t * 100}%`,
          top: 0,
          width: 8,
          height: "100%",
          borderRadius: 4,
          background: gradientDown,
          opacity:
            progress(frame, fast) *
            (1 - progress(frame - duration + fast, fast)),
        }}
      />
    </div>
  );
}
